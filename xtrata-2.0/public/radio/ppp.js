var J2 = Object.defineProperty;
var Q2 = (t, e, n) => e in t ? J2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var lc = (t, e, n) => Q2(t, typeof e != "symbol" ? e + "" : e, n);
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
      function d(S) {
        var N = {
          next: function() {
            var Y = S.shift();
            return { done: Y === void 0, value: Y };
          }
        };
        return r.iterable && (N[Symbol.iterator] = function() {
          return N;
        }), N;
      }
      function h(S) {
        this.map = {}, S instanceof h ? S.forEach(function(N, Y) {
          this.append(Y, N);
        }, this) : Array.isArray(S) ? S.forEach(function(N) {
          if (N.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + N.length);
          this.append(N[0], N[1]);
        }, this) : S && Object.getOwnPropertyNames(S).forEach(function(N) {
          this.append(N, S[N]);
        }, this);
      }
      h.prototype.append = function(S, N) {
        S = c(S), N = a(N);
        var Y = this.map[S];
        this.map[S] = Y ? Y + ", " + N : N;
      }, h.prototype.delete = function(S) {
        delete this.map[c(S)];
      }, h.prototype.get = function(S) {
        return S = c(S), this.has(S) ? this.map[S] : null;
      }, h.prototype.has = function(S) {
        return this.map.hasOwnProperty(c(S));
      }, h.prototype.set = function(S, N) {
        this.map[c(S)] = a(N);
      }, h.prototype.forEach = function(S, N) {
        for (var Y in this.map)
          this.map.hasOwnProperty(Y) && S.call(N, this.map[Y], Y, this);
      }, h.prototype.keys = function() {
        var S = [];
        return this.forEach(function(N, Y) {
          S.push(Y);
        }), d(S);
      }, h.prototype.values = function() {
        var S = [];
        return this.forEach(function(N) {
          S.push(N);
        }), d(S);
      }, h.prototype.entries = function() {
        var S = [];
        return this.forEach(function(N, Y) {
          S.push([Y, N]);
        }), d(S);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function u(S) {
        if (!S._noBody) {
          if (S.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          S.bodyUsed = !0;
        }
      }
      function g(S) {
        return new Promise(function(N, Y) {
          S.onload = function() {
            N(S.result);
          }, S.onerror = function() {
            Y(S.error);
          };
        });
      }
      function b(S) {
        var N = new FileReader(), Y = g(N);
        return N.readAsArrayBuffer(S), Y;
      }
      function v(S) {
        var N = new FileReader(), Y = g(N), P = /charset=([A-Za-z0-9_-]+)/.exec(S.type), ot = P ? P[1] : "utf-8";
        return N.readAsText(S, ot), Y;
      }
      function y(S) {
        for (var N = new Uint8Array(S), Y = new Array(N.length), P = 0; P < N.length; P++)
          Y[P] = String.fromCharCode(N[P]);
        return Y.join("");
      }
      function E(S) {
        if (S.slice)
          return S.slice(0);
        var N = new Uint8Array(S.byteLength);
        return N.set(new Uint8Array(S)), N.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(S) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = S, S ? typeof S == "string" ? this._bodyText = S : r.blob && Blob.prototype.isPrototypeOf(S) ? this._bodyBlob = S : r.formData && FormData.prototype.isPrototypeOf(S) ? this._bodyFormData = S : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) ? this._bodyText = S.toString() : r.arrayBuffer && r.blob && s(S) ? (this._bodyArrayBuffer = E(S.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(S) || i(S)) ? this._bodyArrayBuffer = E(S) : this._bodyText = S = Object.prototype.toString.call(S) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof S == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(S) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var S = u(this);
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
            var S = u(this);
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
          var S = u(this);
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
          return this.text().then(M);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var F = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(S) {
        var N = S.toUpperCase();
        return F.indexOf(N) > -1 ? N : S;
      }
      function I(S, N) {
        if (!(this instanceof I))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        N = N || {};
        var Y = N.body;
        if (S instanceof I) {
          if (S.bodyUsed)
            throw new TypeError("Already read");
          this.url = S.url, this.credentials = S.credentials, N.headers || (this.headers = new h(S.headers)), this.method = S.method, this.mode = S.mode, this.signal = S.signal, !Y && S._bodyInit != null && (Y = S._bodyInit, S.bodyUsed = !0);
        } else
          this.url = String(S);
        if (this.credentials = N.credentials || this.credentials || "same-origin", (N.headers || !this.headers) && (this.headers = new h(N.headers)), this.method = k(N.method || this.method || "GET"), this.mode = N.mode || this.mode || null, this.signal = N.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Q = new AbortController();
            return Q.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && Y)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(Y), (this.method === "GET" || this.method === "HEAD") && (N.cache === "no-store" || N.cache === "no-cache")) {
          var P = /([?&])_=[^&]*/;
          if (P.test(this.url))
            this.url = this.url.replace(P, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ot = /\?/;
            this.url += (ot.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      I.prototype.clone = function() {
        return new I(this, { body: this._bodyInit });
      };
      function M(S) {
        var N = new FormData();
        return S.trim().split("&").forEach(function(Y) {
          if (Y) {
            var P = Y.split("="), ot = P.shift().replace(/\+/g, " "), Q = P.join("=").replace(/\+/g, " ");
            N.append(decodeURIComponent(ot), decodeURIComponent(Q));
          }
        }), N;
      }
      function tt(S) {
        var N = new h(), Y = S.replace(/\r?\n[\t ]+/g, " ");
        return Y.split("\r").map(function(P) {
          return P.indexOf(`
`) === 0 ? P.substr(1, P.length) : P;
        }).forEach(function(P) {
          var ot = P.split(":"), Q = ot.shift().trim();
          if (Q) {
            var Yt = ot.join(":").trim();
            try {
              N.append(Q, Yt);
            } catch (Ut) {
              console.warn("Response " + Ut.message);
            }
          }
        }), N;
      }
      U.call(I.prototype);
      function it(S, N) {
        if (!(this instanceof it))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (N || (N = {}), this.type = "default", this.status = N.status === void 0 ? 200 : N.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = N.statusText === void 0 ? "" : "" + N.statusText, this.headers = new h(N.headers), this.url = N.url || "", this._initBody(S);
      }
      U.call(it.prototype), it.prototype.clone = function() {
        return new it(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, it.error = function() {
        var S = new it(null, { status: 200, statusText: "" });
        return S.ok = !1, S.status = 0, S.type = "error", S;
      };
      var nt = [301, 302, 303, 307, 308];
      it.redirect = function(S, N) {
        if (nt.indexOf(N) === -1)
          throw new RangeError("Invalid status code");
        return new it(null, { status: N, headers: { location: S } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(N, Y) {
          this.message = N, this.name = Y;
          var P = Error(N);
          this.stack = P.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function j(S, N) {
        return new Promise(function(Y, P) {
          var ot = new I(S, N);
          if (ot.signal && ot.signal.aborted)
            return P(new e.DOMException("Aborted", "AbortError"));
          var Q = new XMLHttpRequest();
          function Yt() {
            Q.abort();
          }
          Q.onload = function() {
            var C = {
              statusText: Q.statusText,
              headers: tt(Q.getAllResponseHeaders() || "")
            };
            ot.url.indexOf("file://") === 0 && (Q.status < 200 || Q.status > 599) ? C.status = 200 : C.status = Q.status, C.url = "responseURL" in Q ? Q.responseURL : C.headers.get("X-Request-URL");
            var B = "response" in Q ? Q.response : Q.responseText;
            setTimeout(function() {
              Y(new it(B, C));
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
          function Ut(C) {
            try {
              return C === "" && n.location.href ? n.location.href : C;
            } catch {
              return C;
            }
          }
          if (Q.open(ot.method, Ut(ot.url), !0), ot.credentials === "include" ? Q.withCredentials = !0 : ot.credentials === "omit" && (Q.withCredentials = !1), "responseType" in Q && (r.blob ? Q.responseType = "blob" : r.arrayBuffer && (Q.responseType = "arraybuffer")), N && typeof N.headers == "object" && !(N.headers instanceof h || n.Headers && N.headers instanceof n.Headers)) {
            var rt = [];
            Object.getOwnPropertyNames(N.headers).forEach(function(C) {
              rt.push(c(C)), Q.setRequestHeader(C, a(N.headers[C]));
            }), ot.headers.forEach(function(C, B) {
              rt.indexOf(B) === -1 && Q.setRequestHeader(B, C);
            });
          } else
            ot.headers.forEach(function(C, B) {
              Q.setRequestHeader(B, C);
            });
          ot.signal && (ot.signal.addEventListener("abort", Yt), Q.onreadystatechange = function() {
            Q.readyState === 4 && ot.signal.removeEventListener("abort", Yt);
          }), Q.send(typeof ot._bodyInit > "u" ? null : ot._bodyInit);
        });
      }
      return j.polyfill = !0, n.fetch || (n.fetch = j, n.Headers = h, n.Request = I, n.Response = it), e.Headers = h, e.Request = I, e.Response = it, e.fetch = j, Object.defineProperty(e, "__esModule", { value: !0 }), e;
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
var Na;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Na || (Na = {}));
var Mi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Mi || (Mi = {}));
var S0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(S0 || (S0 = {}));
const oS = "https://api.mainnet.hiro.so", sS = "https://api.testnet.hiro.so", iS = "http://localhost:3999", aS = ["mainnet", "testnet", "devnet", "mocknet"];
let Ba = class {
  constructor(e) {
    this.version = Mi.Mainnet, this.chainId = Na.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Mi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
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
Ba.fromName = (t) => {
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
Ba.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Ba.fromName(t);
let Fl = class extends Ba {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? oS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Mainnet, this.chainId = Na.Mainnet;
  }
}, cS = class extends Ba {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? sS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Testnet, this.chainId = Na.Testnet;
  }
}, Lm = class extends Ba {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? iS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Testnet, this.chainId = Na.Testnet;
  }
};
const lS = Lm, Cm = "xtrata.wallet.bridge.v1", uS = (t) => typeof t == "object" && t !== null && t.protocol === Cm, dS = (t) => uS(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", fS = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class uc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const x0 = 12e4;
class hS {
  constructor(e) {
    lc(this, "pending", /* @__PURE__ */ new Map());
    lc(this, "listenTarget");
    lc(this, "closed", !1);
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
    lc(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !dS(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new uc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new uc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new uc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = fS(), o = { protocol: Cm, kind: "request", id: s, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(s), c(
          new uc(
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
      clearTimeout(e.timer), e.reject(new uc("CLOSED", "Bridge client closed before the reply arrived."));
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
}, Ki = {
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
Object.freeze(Ki);
class qa extends Error {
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
class IS extends qa {
  constructor(e, n = "") {
    super({ code: Ki.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class k0 extends qa {
  constructor(e = "") {
    super({ code: Ki.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class el extends qa {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: Ki.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class A0 extends qa {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: Ki.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class uf extends qa {
  constructor(e) {
    super({ code: Ki.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class Bm extends qa {
  constructor(e) {
    super({ code: Ki.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const E0 = ["debug", "info", "warn", "error", "none"], df = {};
for (let t = 0; t < E0.length; t++) {
  const e = E0[t];
  df[e] = t;
}
class va {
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
    va.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = BS(s, t.toString(), n);
    throw va.error(o), new Error(o);
  }
  if (r)
    return {};
}
function ei(t, e) {
  return Sh(dr(t), e);
}
function dr(t) {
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
function jc(t, e = 8) {
  return (typeof t == "bigint" ? t : dr(t)).toString(16).padStart(e * 2, "0");
}
function Cu(t) {
  return parseInt(t, 16);
}
function Sh(t, e = 16) {
  const n = jc(t, e);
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
function Yi(t) {
  return new TextEncoder().encode(t);
}
function Rc(t) {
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
function Ho(...t) {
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
  return Ho(...t.map((e) => typeof e == "number" ? I0([e]) : e instanceof Array ? I0(e) : e));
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
function _i(t, e, n = 0) {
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
const Ai = {
  number: hf,
  bool: QS,
  bytes: Um,
  hash: tx,
  exists: ex,
  output: nx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const wd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Ao = (t, e) => t << 32 - e | t >>> e, rx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
function qi(t) {
  const e = (r) => t().update(vh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Dm = class extends Om {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ai.hash(e);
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
    Ai.exists(this);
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
    Ai.exists(this), Ai.output(e, this), this.finished = !0;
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
]), Ss = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), xs = new Uint32Array(64);
let Fm = class extends kh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ss[0] | 0, this.B = Ss[1] | 0, this.C = Ss[2] | 0, this.D = Ss[3] | 0, this.E = Ss[4] | 0, this.F = Ss[5] | 0, this.G = Ss[6] | 0, this.H = Ss[7] | 0;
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
      xs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = xs[u - 15], b = xs[u - 2], v = Ao(g, 7) ^ Ao(g, 18) ^ g >>> 3, y = Ao(b, 17) ^ Ao(b, 19) ^ b >>> 10;
      xs[u] = y + xs[u - 7] + v + xs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Ao(c, 6) ^ Ao(c, 11) ^ Ao(c, 25), b = h + g + ix(c, a, d) + cx[u] + xs[u] | 0, y = (Ao(r, 2) ^ Ao(r, 13) ^ Ao(r, 22)) + ax(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    xs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, lx = class extends Fm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ma = qi(() => new Fm());
qi(() => new lx());
const ux = {}, jm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ux
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Xe = BigInt(0), mn = BigInt(1), qs = BigInt(2), xc = BigInt(3), L0 = BigInt(8), sn = Object.freeze({
  a: Xe,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: mn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), C0 = (t, e) => (t + e / qs) / e, nl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = sn, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -mn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = C0(o * t, e), a = C0(-r * t, e);
    let d = Mt(t - c * n - a * s, e), h = Mt(-c * r - a * o, e);
    const u = d > i, g = h > i;
    if (u && (d = e - d), g && (h = e - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: g, k2: h };
  }
}, yo = 32, Pi = 32, Rm = 32, Zl = yo + 1, Jl = 2 * yo + 1;
function T0(t) {
  const { a: e, b: n } = sn, r = Mt(t * t), s = Mt(r * t);
  return Mt(s + e * t + n);
}
const rl = sn.a === Xe;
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
    if (!(e instanceof Me))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(Me.ZERO) ? Qe.ZERO : new Qe(e.x, e.y, mn);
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
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e, a = Mt(s * s), d = Mt(c * c), h = Mt(n * d), u = Mt(o * a), g = Mt(Mt(r * c) * d), b = Mt(Mt(i * s) * a);
    return h === u && g === b;
  }
  negate() {
    return new Qe(this.x, Mt(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = Mt(e * e), o = Mt(n * n), i = Mt(o * o), c = e + o, a = Mt(qs * (Mt(c * c) - s - i)), d = Mt(xc * s), h = Mt(d * d), u = Mt(h - qs * a), g = Mt(d * (a - u) - L0 * i), b = Mt(qs * n * r);
    return new Qe(u, g, b);
  }
  add(e) {
    N0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e;
    if (o === Xe || i === Xe)
      return this;
    if (n === Xe || r === Xe)
      return e;
    const a = Mt(s * s), d = Mt(c * c), h = Mt(n * d), u = Mt(o * a), g = Mt(Mt(r * c) * d), b = Mt(Mt(i * s) * a), v = Mt(u - h), y = Mt(b - g);
    if (v === Xe)
      return y === Xe ? this.double() : Qe.ZERO;
    const E = Mt(v * v), U = Mt(v * E), F = Mt(h * E), k = Mt(y * y - U - qs * F), I = Mt(y * (F - k) - g * U), M = Mt(s * c * v);
    return new Qe(k, I, M);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Qe.ZERO;
    if (typeof e == "bigint" && e === Xe)
      return n;
    let r = _0(e);
    if (r === mn)
      return this;
    if (!rl) {
      let u = n, g = this;
      for (; r > Xe; )
        r & mn && (u = u.add(g)), g = g.double(), r >>= mn;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = nl.splitScalar(r), a = n, d = n, h = this;
    for (; o > Xe || c > Xe; )
      o & mn && (a = a.add(h)), c & mn && (d = d.add(h)), h = h.double(), o >>= mn, c >>= mn;
    return s && (a = a.negate()), i && (d = d.negate()), d = new Qe(Mt(d.x * nl.beta), d.y, d.z), a.add(d);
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
    !n && this.equals(Qe.BASE) && (n = Me.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && pf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Qe.normalizeZ(s), pf.set(n, s)));
    let o = Qe.ZERO, i = Qe.BASE;
    const c = 1 + (rl ? 128 / r : 256 / r), a = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, u = BigInt(r);
    for (let g = 0; g < c; g++) {
      const b = g * a;
      let v = Number(e & d);
      e >>= u, v > a && (v -= h, e += mn);
      const y = b, E = b + Math.abs(v) - 1, U = g % 2 !== 0, F = v < 0;
      v === 0 ? i = i.add(ol(U, s[y])) : o = o.add(ol(F, s[E]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = _0(e), s, o;
    if (rl) {
      const { k1neg: i, k1: c, k2neg: a, k2: d } = nl.splitScalar(r);
      let { p: h, f: u } = this.wNAF(c, n), { p: g, f: b } = this.wNAF(d, n);
      h = ol(i, h), g = ol(a, g), g = new Qe(Mt(g.x * nl.beta), g.y, g.z), s = h.add(g), o = u.add(b);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return Qe.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Qe.ZERO);
    e == null && (e = o ? L0 : Wa(s));
    const i = e, c = Mt(i * i), a = Mt(c * i), d = Mt(n * c), h = Mt(r * a), u = Mt(s * i);
    if (o)
      return Me.ZERO;
    if (u !== mn)
      throw new Error("invZ was invalid");
    return new Me(d, h);
  }
}
Qe.BASE = new Qe(sn.Gx, sn.Gy, mn);
Qe.ZERO = new Qe(Xe, mn, Xe);
function ol(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const pf = /* @__PURE__ */ new WeakMap();
class Me {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, pf.delete(this);
  }
  hasEvenY() {
    return this.y % qs === Xe;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Xr(n ? e : e.subarray(1));
    if (!jl(r))
      throw new Error("Point is not on curve");
    const s = T0(r);
    let o = px(s);
    const i = (o & mn) === mn;
    n ? i && (o = Mt(-o)) : (e[0] & 1) === 1 !== i && (o = Mt(-o));
    const c = new Me(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = Xr(e.subarray(1, yo + 1)), r = Xr(e.subarray(yo + 1, yo * 2 + 1)), s = new Me(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Uo(e), r = n.length, s = n[0];
    if (r === yo)
      return this.fromCompressedHex(n);
    if (r === Zl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Jl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Zl} compressed bytes or ${Jl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return Me.BASE.multiply(Hi(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = Gm(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Eh(Uo(e)), { n: c } = sn, a = r === 2 || r === 3 ? s + c : s, d = Wa(a, c), h = Mt(-i * d, c), u = Mt(o * d, c), g = r & 1 ? "03" : "02", b = Me.fromHex(g + Zs(a)), v = Me.BASE.multiplyAndAddUnsafe(b, h, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return Js(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Zs(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Zs(this.y)}`;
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
    const s = Mt(r * r), o = T0(n);
    if (Mt(s - o) !== Xe)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new Me(this.x, Mt(-this.y));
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
    const s = Qe.fromAffine(this), o = n === Xe || n === mn || this !== Me.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Qe.fromAffine(e).multiplyUnsafe(r), c = o.add(i);
    return c.equals(Qe.ZERO) ? void 0 : c.toAffine();
  }
}
Me.BASE = new Me(sn.Gx, sn.Gy);
Me.ZERO = new Me(Xe, Xe);
function B0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function M0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${_a(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Xr(n), left: t.subarray(e + 2) };
}
function dx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${_a(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = M0(t.subarray(2)), { data: r, left: s } = M0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${_a(s)}`);
  return { r: e, s: r };
}
class Gr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? _a(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Gr(Ql(s.slice(0, 64)), Ql(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = dx(n ? e : Js(e));
    return new Gr(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Ha(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ha(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = sn.n >> mn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Gr(this.r, Mt(-this.s, sn.n)) : this;
  }
  toDERRawBytes() {
    return Js(this.toDERHex());
  }
  toDERHex() {
    const e = B0(dc(this.s)), n = B0(dc(this.r)), r = e.length / 2, s = n.length / 2, o = dc(r), i = dc(s);
    return `30${dc(s + r + 4)}02${i}${n}02${o}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Js(this.toCompactHex());
  }
  toCompactHex() {
    return Zs(this.r) + Zs(this.s);
  }
}
function Ks(...t) {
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
function _a(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += fx[t[n]];
  return e;
}
const hx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Zs(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Xe <= t && t < hx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Pa(t) {
  const e = Js(Zs(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function dc(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Ql(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Js(t) {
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
function Xr(t) {
  return Ql(_a(t));
}
function Uo(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Js(t);
}
function _0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && Ha(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Mt(t, e = sn.P) {
  const n = t % e;
  return n >= Xe ? n : e + n;
}
function Qr(t, e) {
  const { P: n } = sn;
  let r = t;
  for (; e-- > Xe; )
    r *= r, r %= n;
  return r;
}
function px(t) {
  const { P: e } = sn, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, d = a * a * t % e, h = Qr(d, xc) * d % e, u = Qr(h, xc) * d % e, g = Qr(u, qs) * a % e, b = Qr(g, r) * g % e, v = Qr(b, s) * b % e, y = Qr(v, i) * v % e, E = Qr(y, c) * y % e, U = Qr(E, i) * v % e, F = Qr(U, xc) * d % e, k = Qr(F, o) * b % e, I = Qr(k, n) * a % e, M = Qr(I, qs);
  if (M * M % e !== t)
    throw new Error("Cannot find square root");
  return M;
}
function Wa(t, e = sn.P) {
  if (t === Xe || e <= Xe)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = Mt(t, e), r = e, s = Xe, o = mn;
  for (; n !== Xe; ) {
    const c = r / n, a = r % n, d = s - o * c;
    r = n, n = a, s = o, o = d;
  }
  if (r !== mn)
    throw new Error("invert: does not exist");
  return Mt(s, e);
}
function gx(t, e = sn.P) {
  const n = new Array(t.length), r = t.reduce((o, i, c) => i === Xe ? o : (n[c] = o, Mt(o * i, e)), mn), s = Wa(r, e);
  return t.reduceRight((o, i, c) => i === Xe ? o : (n[c] = Mt(o * n[c], e), Mt(o * i, e)), s), n;
}
function yx(t) {
  const e = t.length * 8 - Pi * 8, n = Xr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function Eh(t, e = !1) {
  const n = yx(t);
  if (e)
    return n;
  const { n: r } = sn;
  return n >= r ? n - r : n;
}
let La, vc;
class zm {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return _n.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return vc(this.k, ...e);
  }
  checkSync() {
    if (typeof vc != "function")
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
    return Ks(...n);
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
    return Ks(...n);
  }
}
function Ha(t) {
  return Xe < t && t < sn.n;
}
function jl(t) {
  return Xe < t && t < sn.P;
}
function Vm(t, e, n, r = !0) {
  const { n: s } = sn, o = Eh(t, !0);
  if (!Ha(o))
    return;
  const i = Wa(o, s), c = Me.BASE.multiply(o), a = Mt(c.x, s);
  if (a === Xe)
    return;
  const d = Mt(i * Mt(e + n * a, s), s);
  if (d === Xe)
    return;
  let h = new Gr(a, d), u = (c.x === h.r ? 0 : 2) | Number(c.y & mn);
  return r && h.hasHighS() && (h = h.normalizeS(), u ^= 1), { sig: h, recovery: u };
}
function Hi(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Pi)
      throw new Error("Expected 32 bytes of private key");
    e = Ql(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Pi)
      throw new Error("Expected 32 bytes of private key");
    e = Xr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ha(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function $h(t) {
  return t instanceof Me ? (t.assertValidity(), t) : Me.fromHex(t);
}
function Gm(t) {
  if (t instanceof Gr)
    return t.assertValidity(), t;
  try {
    return Gr.fromDER(t);
  } catch {
    return Gr.fromCompact(t);
  }
}
function zc(t, e = !1) {
  return Me.fromPrivateKey(t).toRawBytes(e);
}
function mx(t, e, n, r = !1) {
  return Me.fromSignature(t, e, n).toRawBytes(r);
}
function P0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Zl || r === Jl : n ? r === Zl * 2 || r === Jl * 2 : t instanceof Me;
}
function Ih(t, e, n = !1) {
  if (P0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!P0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = $h(e);
  return r.assertValidity(), r.multiply(Hi(t)).toRawBytes(n);
}
function Xm(t) {
  const e = t.length > yo ? t.slice(0, yo) : t;
  return Xr(e);
}
function wx(t) {
  const e = Xm(t), n = Mt(e, sn.n);
  return Km(n < Xe ? e : n);
}
function Km(t) {
  return Pa(t);
}
function Ym(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Uo(t), s = Hi(e), o = [Km(s), wx(r)];
  if (n != null) {
    n === !0 && (n = _n.randomBytes(yo));
    const a = Uo(n);
    if (a.length !== yo)
      throw new Error(`sign: Expected ${yo} bytes of extra data`);
    o.push(a);
  }
  const i = Ks(...o), c = Xm(r);
  return { seed: i, m: c, d: s };
}
function qm(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function bx(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Ym(t, e, n.extraEntropy), i = new zm(Rm, Pi);
  await i.reseed(r);
  let c;
  for (; !(c = Vm(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return qm(c, n);
}
function Nu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Ym(t, e, n.extraEntropy), i = new zm(Rm, Pi);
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
    s = Gm(t), e = Uo(e);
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
  const { n: d } = sn, h = Wa(i, d), u = Mt(c * h, d), g = Mt(o * h, d), b = Me.BASE.multiplyAndAddUnsafe(a, u, g);
  return b ? Mt(b.x, d) === o : !1;
}
function tu(t) {
  return Mt(Xr(t), sn.n);
}
class Ua {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Uo(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Xr(n.subarray(0, 32)), s = Xr(n.subarray(32, 64));
    return new Ua(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!jl(e) || !Ha(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Zs(this.r) + Zs(this.s);
  }
  toRawBytes() {
    return Js(this.toHex());
  }
}
function vx(t) {
  return Me.fromPrivateKey(t).toRawX();
}
class Wm {
  constructor(e, n, r = _n.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Uo(e);
    const { x: s, scalar: o } = this.getScalar(Hi(n));
    if (this.px = s, this.d = o, this.rand = Uo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = Me.fromPrivateKey(e), r = n.hasEvenY() ? e : sn.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Pa(e ^ Xr(n));
  }
  finalizeNonce(e) {
    const n = Mt(Xr(e), sn.n);
    if (n === Xe)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new Ua(e.x, Mt(n + r * s, sn.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = _n.taggedHash, i = this.initNonce(n, await o(Xs.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(await o(Xs.nonce, i, r, e)), h = tu(await o(Xs.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
    return await Qm(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = _n.taggedHashSync, i = this.initNonce(n, o(Xs.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(o(Xs.nonce, i, r, e)), h = tu(o(Xs.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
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
  const r = t instanceof Ua, s = r ? t : Ua.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Uo(e),
    P: $h(n)
  };
}
function Jm(t, e, n, r) {
  const s = Me.BASE.multiplyAndAddUnsafe(e, Hi(n), Mt(-r, sn.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function Qm(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Zm(t, e, n), c = tu(await _n.taggedHash(Xs.challenge, Pa(r), i.toRawX(), o));
    return Jm(r, i, s, c);
  } catch {
    return !1;
  }
}
function tw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Zm(t, e, n), c = tu(_n.taggedHashSync(Xs.challenge, Pa(r), i.toRawX(), o));
    return Jm(r, i, s, c);
  } catch (r) {
    if (r instanceof Ah)
      throw r;
    return !1;
  }
}
const Ex = {
  Signature: Ua,
  getPublicKey: vx,
  sign: kx,
  verify: Qm,
  signSync: Ax,
  verifySync: tw
};
Me.BASE._setWindowSize(8);
const Pr = {
  node: jm,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Xs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, sl = {}, _n = {
  bytesToHex: _a,
  hexToBytes: Js,
  concatBytes: Ks,
  mod: Mt,
  invert: Wa,
  isValidPrivateKey(t) {
    try {
      return Hi(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Pa,
  _normalizePrivateKey: Hi,
  hashToPrivateKey: (t) => {
    t = Uo(t);
    const e = Pi + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Mt(Xr(t), sn.n - mn) + mn;
    return Pa(n);
  },
  randomBytes: (t = 32) => {
    if (Pr.web)
      return Pr.web.getRandomValues(new Uint8Array(t));
    if (Pr.node) {
      const { randomBytes: e } = Pr.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => _n.hashToPrivateKey(_n.randomBytes(Pi + 8)),
  precompute(t = 8, e = Me.BASE) {
    const n = e === Me.BASE ? e : new Me(e.x, e.y);
    return n._setWindowSize(t), n.multiply(xc), n;
  },
  sha256: async (...t) => {
    if (Pr.web) {
      const e = await Pr.web.subtle.digest("SHA-256", Ks(...t));
      return new Uint8Array(e);
    } else if (Pr.node) {
      const { createHash: e } = Pr.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Pr.web) {
      const n = await Pr.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Ks(...e), s = await Pr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Pr.node) {
      const { createHmac: n } = Pr.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = sl[t];
    if (n === void 0) {
      const r = await _n.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ks(r, r), sl[t] = n;
    }
    return _n.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof La != "function")
      throw new Ah("sha256Sync is undefined, you need to set it");
    let n = sl[t];
    if (n === void 0) {
      const r = La(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ks(r, r), sl[t] = n;
    }
    return La(n, ...e);
  },
  _JacobianPoint: Qe
};
Object.defineProperties(_n, {
  sha256Sync: {
    configurable: !1,
    get() {
      return La;
    },
    set(t) {
      La || (La = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return vc;
    },
    set(t) {
      vc || (vc = t);
    }
  }
});
const $x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: sn,
  Point: Me,
  Signature: Gr,
  getPublicKey: zc,
  getSharedSecret: Ih,
  recoverPublicKey: mx,
  schnorr: Ex,
  sign: bx,
  signSync: Nu,
  utils: _n,
  verify: xx
}, Symbol.toStringTag, { value: "Module" }));
var Vc = {};
Vc.byteLength = Nx;
var Ix = Vc.toByteArray = Mx, Lx = Vc.fromByteArray = Hx, No = [], eo = [], Cx = typeof Uint8Array < "u" ? Uint8Array : Array, bd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var fa = 0, Tx = bd.length; fa < Tx; ++fa)
  No[fa] = bd[fa], eo[bd.charCodeAt(fa)] = fa;
eo[45] = 62;
eo[95] = 63;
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
    e = eo[t.charCodeAt(a)] << 18 | eo[t.charCodeAt(a + 1)] << 12 | eo[t.charCodeAt(a + 2)] << 6 | eo[t.charCodeAt(a + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = eo[t.charCodeAt(a)] << 2 | eo[t.charCodeAt(a + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = eo[t.charCodeAt(a)] << 10 | eo[t.charCodeAt(a + 1)] << 4 | eo[t.charCodeAt(a + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function _x(t) {
  return No[t >> 18 & 63] + No[t >> 12 & 63] + No[t >> 6 & 63] + No[t & 63];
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
    No[e >> 2] + No[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    No[e >> 10] + No[e >> 4 & 63] + No[e << 2 & 63] + "="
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
    const o = this.createCipher(e, n, r), i = new Uint8Array(Ho(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createDecipher(e, n, r), i = new Uint8Array(Ho(o.update(s), o.final()));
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
  function h(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var v = 0, y = 0, E = 0, U = b.length; E !== U && b[E] === 0; )
      E++, v++;
    for (var F = (U - E) * d + 1 >>> 0, k = new Uint8Array(F); E !== U; ) {
      for (var I = b[E], M = 0, tt = F - 1; (I !== 0 || M < y) && tt !== -1; tt--, M++)
        I += 256 * k[tt] >>> 0, k[tt] = I % i >>> 0, I = I / i >>> 0;
      if (I !== 0)
        throw new Error("Non-zero carry");
      y = M, E++;
    }
    for (var it = F - y; it !== F && k[it] === 0; )
      it++;
    for (var nt = c.repeat(v); it < F; ++it)
      nt += t.charAt(k[it]);
    return nt;
  }
  function u(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var v = 0, y = 0, E = 0; b[v] === c; )
      y++, v++;
    for (var U = (b.length - v) * a + 1 >>> 0, F = new Uint8Array(U); b[v]; ) {
      var k = b.charCodeAt(v);
      if (k > 255)
        return;
      var I = e[k];
      if (I === 255)
        return;
      for (var M = 0, tt = U - 1; (I !== 0 || M < E) && tt !== -1; tt--, M++)
        I += i * F[tt] >>> 0, F[tt] = I % 256 >>> 0, I = I / 256 >>> 0;
      if (I !== 0)
        throw new Error("Non-zero carry");
      E = M, v++;
    }
    for (var it = U - E; it !== U && F[it] === 0; )
      it++;
    for (var nt = new Uint8Array(y + (U - it)), j = y; it !== U; )
      nt[j++] = F[it++];
    return nt;
  }
  function g(b) {
    var v = u(b);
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
    for (let b = 0; b < 16; b++, n += 4)
      al[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = Zx[b], E = Jx[b], U = Lh[b], F = Ch[b], k = qx[b], I = Wx[b];
      for (let M = 0; M < 16; M++) {
        const tt = il(r + H0(b, o, c, d) + al[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = il(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = il(s + H0(v, i, a, h) + al[F[M]] + E, I[M]) + g | 0;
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
const tv = qi(() => new Qx());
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
const mv = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), wv = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, bv = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Sv = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, xv = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), vv = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ke = {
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
}, [kv, Av] = ke.split([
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
].map((t) => BigInt(t))), vs = new Uint32Array(80), ks = new Uint32Array(80);
let Bu = class extends kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      vs[k] = e.getUint32(n), ks[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = vs[k - 15] | 0, M = ks[k - 15] | 0, tt = ke.rotrSH(I, M, 1) ^ ke.rotrSH(I, M, 8) ^ ke.shrSH(I, M, 7), it = ke.rotrSL(I, M, 1) ^ ke.rotrSL(I, M, 8) ^ ke.shrSL(I, M, 7), nt = vs[k - 2] | 0, j = ks[k - 2] | 0, S = ke.rotrSH(nt, j, 19) ^ ke.rotrBH(nt, j, 61) ^ ke.shrSH(nt, j, 6), N = ke.rotrSL(nt, j, 19) ^ ke.rotrBL(nt, j, 61) ^ ke.shrSL(nt, j, 6), Y = ke.add4L(it, N, ks[k - 7], ks[k - 16]), P = ke.add4H(Y, tt, S, vs[k - 7], vs[k - 16]);
      vs[k] = P | 0, ks[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = ke.rotrSH(u, g, 14) ^ ke.rotrSH(u, g, 18) ^ ke.rotrBH(u, g, 41), M = ke.rotrSL(u, g, 14) ^ ke.rotrSL(u, g, 18) ^ ke.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = ke.add5L(F, M, it, Av[k], ks[k]), j = ke.add5H(nt, U, I, tt, kv[k], vs[k]), S = nt | 0, N = ke.rotrSH(r, s, 28) ^ ke.rotrBH(r, s, 34) ^ ke.rotrBH(r, s, 39), Y = ke.rotrSL(r, s, 28) ^ ke.rotrBL(r, s, 34) ^ ke.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = ke.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = ke.add3L(S, Y, ot);
      r = ke.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = ke.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ke.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = ke.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = ke.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = ke.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = ke.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = ke.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = ke.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    vs.fill(0), ks.fill(0);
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
const Lv = qi(() => new Bu());
qi(() => new Ev());
qi(() => new $v());
qi(() => new Iv());
function aw(t) {
  return Ma(t);
}
function Cv(t) {
  return Lv(t);
}
const Tv = 0;
_n.hmacSha256Sync = (t, ...e) => {
  const n = Tu.create(Ma, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Nv() {
  return ne(_n.randomPrivateKey());
}
function Bv(t) {
  const e = Ma(Ma(t));
  return Xx.encode(Ho(t, e).slice(0, t.length + 4));
}
function Mv(t, e) {
  return Bv(Ho(new Uint8Array([t]), e.slice(0, 20)));
}
function cw(t, e = Tv) {
  const n = typeof t == "string" ? qe(t) : t, r = ev(aw(n));
  return Mv(e, r);
}
function lw(t) {
  const e = xh(t);
  return ne(zc(e.slice(0, 32), !0));
}
_n.hmacSha256Sync = (t, ...e) => {
  const n = Tu.create(Ma, t);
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
  return Tu(Ma, t, e);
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
    return Me.fromHex(t).assertValidity(), {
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
  const o = _n.randomPrivateKey(), i = zc(o, !0);
  let c = Ih(o, t, !0);
  c = c.slice(1);
  const a = dw(c), d = _n.randomBytes(16), h = await _v(d, a.encryptionKey, e), u = Ho(d, i, h), g = uw(a.hmacKey, u);
  let b;
  if (!r || r === "hex")
    b = ne(h);
  else if (r === "base64")
    b = Lx(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ne(d),
    ephemeralPK: ne(i),
    cipherText: b,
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
  const c = Ho(o, qe(n), i), a = uw(s.hmacKey, c), d = qe(e.mac);
  if (!Hv(d, a))
    throw new A0("Decryption failed: failure in MAC check");
  const h = await Pv(o, s.encryptionKey, i);
  return e.wasString ? Rc(h) : h;
}
function Fv(t, e) {
  const n = typeof e == "string" ? Yi(e) : e, r = lw(t), s = aw(n), o = Nu(s, t);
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
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? Yi(t) : t, i = await Dv(n.publicKey, o, s, n.cipherTextEncoding);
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
var or = {}, Oa = {}, yr = {};
Object.defineProperty(yr, "__esModule", { value: !0 });
yr.decode = yr.encode = yr.unescape = yr.escape = yr.pad = void 0;
const hw = Vc;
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
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = d, t.clean = h, t.createView = u, t.rotr = g, t.rotl = b, t.byteSwap = v, t.byteSwap32 = y, t.bytesToHex = F, t.hexToBytes = M, t.asyncLoop = it, t.utf8ToBytes = nt, t.bytesToUtf8 = j, t.toBytes = S, t.kdfInputToBytes = N, t.concatBytes = Y, t.checkOpts = P, t.createHasher = Q, t.createOptHasher = Yt, t.createXOFer = Ut, t.randomBytes = rt;
  const e = Pu;
  function n(C) {
    return C instanceof Uint8Array || ArrayBuffer.isView(C) && C.constructor.name === "Uint8Array";
  }
  function r(C) {
    if (!Number.isSafeInteger(C) || C < 0)
      throw new Error("positive integer expected, got " + C);
  }
  function s(C, ...B) {
    if (!n(C))
      throw new Error("Uint8Array expected");
    if (B.length > 0 && !B.includes(C.length))
      throw new Error("Uint8Array expected of length " + B + ", got length=" + C.length);
  }
  function o(C) {
    if (typeof C != "function" || typeof C.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(C.outputLen), r(C.blockLen);
  }
  function i(C, B = !0) {
    if (C.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (B && C.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(C, B) {
    s(C);
    const yt = B.outputLen;
    if (C.length < yt)
      throw new Error("digestInto() expects output buffer of length at least " + yt);
  }
  function a(C) {
    return new Uint8Array(C.buffer, C.byteOffset, C.byteLength);
  }
  function d(C) {
    return new Uint32Array(C.buffer, C.byteOffset, Math.floor(C.byteLength / 4));
  }
  function h(...C) {
    for (let B = 0; B < C.length; B++)
      C[B].fill(0);
  }
  function u(C) {
    return new DataView(C.buffer, C.byteOffset, C.byteLength);
  }
  function g(C, B) {
    return C << 32 - B | C >>> B;
  }
  function b(C, B) {
    return C << B | C >>> 32 - B >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(C) {
    return C << 24 & 4278190080 | C << 8 & 16711680 | C >>> 8 & 65280 | C >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (C) => C : (C) => v(C), t.byteSwapIfBE = t.swap8IfBE;
  function y(C) {
    for (let B = 0; B < C.length; B++)
      C[B] = v(C[B]);
    return C;
  }
  t.swap32IfBE = t.isLE ? (C) => C : y;
  const E = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, (C, B) => B.toString(16).padStart(2, "0"));
  function F(C) {
    if (s(C), E)
      return C.toHex();
    let B = "";
    for (let yt = 0; yt < C.length; yt++)
      B += U[C[yt]];
    return B;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function I(C) {
    if (C >= k._0 && C <= k._9)
      return C - k._0;
    if (C >= k.A && C <= k.F)
      return C - (k.A - 10);
    if (C >= k.a && C <= k.f)
      return C - (k.a - 10);
  }
  function M(C) {
    if (typeof C != "string")
      throw new Error("hex string expected, got " + typeof C);
    if (E)
      return Uint8Array.fromHex(C);
    const B = C.length, yt = B / 2;
    if (B % 2)
      throw new Error("hex string expected, got unpadded hex of length " + B);
    const wt = new Uint8Array(yt);
    for (let Ot = 0, jt = 0; Ot < yt; Ot++, jt += 2) {
      const Vt = I(C.charCodeAt(jt)), At = I(C.charCodeAt(jt + 1));
      if (Vt === void 0 || At === void 0) {
        const gt = C[jt] + C[jt + 1];
        throw new Error('hex string expected, got non-hex character "' + gt + '" at index ' + jt);
      }
      wt[Ot] = Vt * 16 + At;
    }
    return wt;
  }
  const tt = async () => {
  };
  t.nextTick = tt;
  async function it(C, B, yt) {
    let wt = Date.now();
    for (let Ot = 0; Ot < C; Ot++) {
      yt(Ot);
      const jt = Date.now() - wt;
      jt >= 0 && jt < B || (await (0, t.nextTick)(), wt += jt);
    }
  }
  function nt(C) {
    if (typeof C != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(C));
  }
  function j(C) {
    return new TextDecoder().decode(C);
  }
  function S(C) {
    return typeof C == "string" && (C = nt(C)), s(C), C;
  }
  function N(C) {
    return typeof C == "string" && (C = nt(C)), s(C), C;
  }
  function Y(...C) {
    let B = 0;
    for (let wt = 0; wt < C.length; wt++) {
      const Ot = C[wt];
      s(Ot), B += Ot.length;
    }
    const yt = new Uint8Array(B);
    for (let wt = 0, Ot = 0; wt < C.length; wt++) {
      const jt = C[wt];
      yt.set(jt, Ot), Ot += jt.length;
    }
    return yt;
  }
  function P(C, B) {
    if (B !== void 0 && {}.toString.call(B) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(C, B);
  }
  class ot {
  }
  t.Hash = ot;
  function Q(C) {
    const B = (wt) => C().update(S(wt)).digest(), yt = C();
    return B.outputLen = yt.outputLen, B.blockLen = yt.blockLen, B.create = () => C(), B;
  }
  function Yt(C) {
    const B = (wt, Ot) => C(Ot).update(S(wt)).digest(), yt = C({});
    return B.outputLen = yt.outputLen, B.blockLen = yt.blockLen, B.create = (wt) => C(wt), B;
  }
  function Ut(C) {
    const B = (wt, Ot) => C(Ot).update(S(wt)).digest(), yt = C({});
    return B.outputLen = yt.outputLen, B.blockLen = yt.blockLen, B.create = (wt) => C(wt), B;
  }
  t.wrapConstructor = Q, t.wrapConstructorWithOpts = Yt, t.wrapXOFConstructorWithOpts = Ut;
  function rt(C = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(C));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(C));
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
var zr = {}, dn = {}, mr = {};
Object.defineProperty(mr, "__esModule", { value: !0 });
mr.SHA512_IV = mr.SHA384_IV = mr.SHA224_IV = mr.SHA256_IV = mr.HashMD = void 0;
mr.setBigUint64 = mw;
mr.Chi = Gv;
mr.Maj = Xv;
const Eo = os;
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
let Kv = class extends Eo.Hash {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = (0, Eo.createView)(this.buffer);
  }
  update(e) {
    (0, Eo.aexists)(this), e = (0, Eo.toBytes)(e), (0, Eo.abytes)(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = (0, Eo.createView)(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, Eo.aexists)(this), (0, Eo.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Eo.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    mw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, Eo.createView)(e), a = this.outputLen;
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
var he = {};
Object.defineProperty(he, "__esModule", { value: !0 });
he.toBig = he.shrSL = he.shrSH = he.rotrSL = he.rotrSH = he.rotrBL = he.rotrBH = he.rotr32L = he.rotr32H = he.rotlSL = he.rotlSH = he.rotlBL = he.rotlBH = he.add5L = he.add5H = he.add4L = he.add4H = he.add3L = he.add3H = void 0;
he.add = Bw;
he.fromBig = Nh;
he.split = ww;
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
he.toBig = bw;
const Sw = (t, e, n) => t >>> n;
he.shrSH = Sw;
const xw = (t, e, n) => t << 32 - n | e >>> n;
he.shrSL = xw;
const vw = (t, e, n) => t >>> n | e << 32 - n;
he.rotrSH = vw;
const kw = (t, e, n) => t << 32 - n | e >>> n;
he.rotrSL = kw;
const Aw = (t, e, n) => t << 64 - n | e >>> n - 32;
he.rotrBH = Aw;
const Ew = (t, e, n) => t >>> n - 32 | e << 64 - n;
he.rotrBL = Ew;
const $w = (t, e) => e;
he.rotr32H = $w;
const Iw = (t, e) => t;
he.rotr32L = Iw;
const Lw = (t, e, n) => t << n | e >>> 32 - n;
he.rotlSH = Lw;
const Cw = (t, e, n) => e << n | t >>> 32 - n;
he.rotlSL = Cw;
const Tw = (t, e, n) => e << n - 32 | t >>> 64 - n;
he.rotlBH = Tw;
const Nw = (t, e, n) => t << n - 32 | e >>> 64 - n;
he.rotlBL = Nw;
function Bw(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Mw = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
he.add3L = Mw;
const _w = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
he.add3H = _w;
const Pw = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
he.add4L = Pw;
const Hw = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
he.add4H = Hw;
const Uw = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
he.add5L = Uw;
const Ow = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
he.add5H = Ow;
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
he.default = Yv;
Object.defineProperty(dn, "__esModule", { value: !0 });
dn.sha512_224 = dn.sha512_256 = dn.sha384 = dn.sha512 = dn.sha224 = dn.sha256 = dn.SHA512_256 = dn.SHA512_224 = dn.SHA384 = dn.SHA512 = dn.SHA224 = dn.SHA256 = void 0;
const ee = mr, Ae = he, zn = os, qv = /* @__PURE__ */ Uint32Array.from([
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
]), As = /* @__PURE__ */ new Uint32Array(64);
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
      As[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = As[u - 15], b = As[u - 2], v = (0, zn.rotr)(g, 7) ^ (0, zn.rotr)(g, 18) ^ g >>> 3, y = (0, zn.rotr)(b, 17) ^ (0, zn.rotr)(b, 19) ^ b >>> 10;
      As[u] = y + As[u - 7] + v + As[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = (0, zn.rotr)(c, 6) ^ (0, zn.rotr)(c, 11) ^ (0, zn.rotr)(c, 25), b = h + g + (0, ee.Chi)(c, a, d) + qv[u] + As[u] | 0, y = ((0, zn.rotr)(r, 2) ^ (0, zn.rotr)(r, 13) ^ (0, zn.rotr)(r, 22)) + (0, ee.Maj)(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    (0, zn.clean)(As);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, zn.clean)(this.buffer);
  }
};
dn.SHA256 = Bh;
let Dw = class extends Bh {
  constructor() {
    super(28), this.A = ee.SHA224_IV[0] | 0, this.B = ee.SHA224_IV[1] | 0, this.C = ee.SHA224_IV[2] | 0, this.D = ee.SHA224_IV[3] | 0, this.E = ee.SHA224_IV[4] | 0, this.F = ee.SHA224_IV[5] | 0, this.G = ee.SHA224_IV[6] | 0, this.H = ee.SHA224_IV[7] | 0;
  }
};
dn.SHA224 = Dw;
const Fw = Ae.split([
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
].map((t) => BigInt(t))), Wv = Fw[0], Zv = Fw[1], Es = /* @__PURE__ */ new Uint32Array(80), $s = /* @__PURE__ */ new Uint32Array(80);
let Gc = class extends ee.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = ee.SHA512_IV[0] | 0, this.Al = ee.SHA512_IV[1] | 0, this.Bh = ee.SHA512_IV[2] | 0, this.Bl = ee.SHA512_IV[3] | 0, this.Ch = ee.SHA512_IV[4] | 0, this.Cl = ee.SHA512_IV[5] | 0, this.Dh = ee.SHA512_IV[6] | 0, this.Dl = ee.SHA512_IV[7] | 0, this.Eh = ee.SHA512_IV[8] | 0, this.El = ee.SHA512_IV[9] | 0, this.Fh = ee.SHA512_IV[10] | 0, this.Fl = ee.SHA512_IV[11] | 0, this.Gh = ee.SHA512_IV[12] | 0, this.Gl = ee.SHA512_IV[13] | 0, this.Hh = ee.SHA512_IV[14] | 0, this.Hl = ee.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Es[k] = e.getUint32(n), $s[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = Es[k - 15] | 0, M = $s[k - 15] | 0, tt = Ae.rotrSH(I, M, 1) ^ Ae.rotrSH(I, M, 8) ^ Ae.shrSH(I, M, 7), it = Ae.rotrSL(I, M, 1) ^ Ae.rotrSL(I, M, 8) ^ Ae.shrSL(I, M, 7), nt = Es[k - 2] | 0, j = $s[k - 2] | 0, S = Ae.rotrSH(nt, j, 19) ^ Ae.rotrBH(nt, j, 61) ^ Ae.shrSH(nt, j, 6), N = Ae.rotrSL(nt, j, 19) ^ Ae.rotrBL(nt, j, 61) ^ Ae.shrSL(nt, j, 6), Y = Ae.add4L(it, N, $s[k - 7], $s[k - 16]), P = Ae.add4H(Y, tt, S, Es[k - 7], Es[k - 16]);
      Es[k] = P | 0, $s[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = Ae.rotrSH(u, g, 14) ^ Ae.rotrSH(u, g, 18) ^ Ae.rotrBH(u, g, 41), M = Ae.rotrSL(u, g, 14) ^ Ae.rotrSL(u, g, 18) ^ Ae.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = Ae.add5L(F, M, it, Zv[k], $s[k]), j = Ae.add5H(nt, U, I, tt, Wv[k], Es[k]), S = nt | 0, N = Ae.rotrSH(r, s, 28) ^ Ae.rotrBH(r, s, 34) ^ Ae.rotrBH(r, s, 39), Y = Ae.rotrSL(r, s, 28) ^ Ae.rotrBL(r, s, 34) ^ Ae.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = Ae.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ae.add3L(S, Y, ot);
      r = Ae.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ae.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ae.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ae.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ae.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ae.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = Ae.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = Ae.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ae.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    (0, zn.clean)(Es, $s);
  }
  destroy() {
    (0, zn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
dn.SHA512 = Gc;
let jw = class extends Gc {
  constructor() {
    super(48), this.Ah = ee.SHA384_IV[0] | 0, this.Al = ee.SHA384_IV[1] | 0, this.Bh = ee.SHA384_IV[2] | 0, this.Bl = ee.SHA384_IV[3] | 0, this.Ch = ee.SHA384_IV[4] | 0, this.Cl = ee.SHA384_IV[5] | 0, this.Dh = ee.SHA384_IV[6] | 0, this.Dl = ee.SHA384_IV[7] | 0, this.Eh = ee.SHA384_IV[8] | 0, this.El = ee.SHA384_IV[9] | 0, this.Fh = ee.SHA384_IV[10] | 0, this.Fl = ee.SHA384_IV[11] | 0, this.Gh = ee.SHA384_IV[12] | 0, this.Gl = ee.SHA384_IV[13] | 0, this.Hh = ee.SHA384_IV[14] | 0, this.Hl = ee.SHA384_IV[15] | 0;
  }
};
dn.SHA384 = jw;
const ir = /* @__PURE__ */ Uint32Array.from([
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
]), ar = /* @__PURE__ */ Uint32Array.from([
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
let Rw = class extends Gc {
  constructor() {
    super(28), this.Ah = ir[0] | 0, this.Al = ir[1] | 0, this.Bh = ir[2] | 0, this.Bl = ir[3] | 0, this.Ch = ir[4] | 0, this.Cl = ir[5] | 0, this.Dh = ir[6] | 0, this.Dl = ir[7] | 0, this.Eh = ir[8] | 0, this.El = ir[9] | 0, this.Fh = ir[10] | 0, this.Fl = ir[11] | 0, this.Gh = ir[12] | 0, this.Gl = ir[13] | 0, this.Hh = ir[14] | 0, this.Hl = ir[15] | 0;
  }
};
dn.SHA512_224 = Rw;
let zw = class extends Gc {
  constructor() {
    super(32), this.Ah = ar[0] | 0, this.Al = ar[1] | 0, this.Bh = ar[2] | 0, this.Bl = ar[3] | 0, this.Ch = ar[4] | 0, this.Cl = ar[5] | 0, this.Dh = ar[6] | 0, this.Dl = ar[7] | 0, this.Eh = ar[8] | 0, this.El = ar[9] | 0, this.Fh = ar[10] | 0, this.Fl = ar[11] | 0, this.Gh = ar[12] | 0, this.Gl = ar[13] | 0, this.Hh = ar[14] | 0, this.Hl = ar[15] | 0;
  }
};
dn.SHA512_256 = zw;
dn.sha256 = (0, zn.createHasher)(() => new Bh());
dn.sha224 = (0, zn.createHasher)(() => new Dw());
dn.sha512 = (0, zn.createHasher)(() => new Gc());
dn.sha384 = (0, zn.createHasher)(() => new jw());
dn.sha512_256 = (0, zn.createHasher)(() => new zw());
dn.sha512_224 = (0, zn.createHasher)(() => new Rw());
Object.defineProperty(zr, "__esModule", { value: !0 });
zr.sha224 = zr.SHA224 = zr.sha256 = zr.SHA256 = void 0;
const Hu = dn;
zr.SHA256 = Hu.SHA256;
zr.sha256 = Hu.sha256;
zr.SHA224 = Hu.SHA224;
zr.sha224 = Hu.sha224;
const Jv = /* @__PURE__ */ Im($x);
var Da = {};
Object.defineProperty(Da, "__esModule", { value: !0 });
Da.joseToDer = Da.derToJose = void 0;
const Vw = Vc, Gw = yr;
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
  const g = r - a, b = r - h, v = new Uint8Array(g + a + b + h);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-g, 0), d + a), i), i = r;
  for (const y = i; i < y + b; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-b, 0), u + h), i), (0, Gw.escape)((0, Vw.fromByteArray)(v));
}
Da.derToJose = rk;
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
Da.joseToDer = ok;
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
const ak = yw, ck = zr, Rl = Jv, O0 = Da, D0 = es, F0 = os;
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
var Ui = {};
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
Object.defineProperty(Ui, "__esModule", { value: !0 });
Ui.hashSha256Async = Ui.hashSha256 = void 0;
const dk = zr;
function Zw(t) {
  return (0, dk.sha256)(t);
}
Ui.hashSha256 = Zw;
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
Ui.hashSha256Async = fk;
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
Object.defineProperty(Oa, "__esModule", { value: !0 });
Oa.TokenSigner = Oa.createUnsecuredToken = void 0;
const mf = yr, j0 = Mu, pk = es, R0 = Ui;
function wf(t, e) {
  const n = [], r = mf.encode(JSON.stringify(e));
  n.push(r);
  const s = mf.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function gk(t) {
  return wf(t, { typ: "JWT", alg: "none" }) + ".";
}
Oa.createUnsecuredToken = gk;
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
Oa.TokenSigner = yk;
var Uu = {};
Object.defineProperty(Uu, "__esModule", { value: !0 });
Uu.TokenVerifier = void 0;
const mk = yr, z0 = Mu, wk = es, ul = Ui;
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
  Object.defineProperty(t, "__esModule", { value: !0 }), n(Oa, t), n(Uu, t), n(Ou, t), n(es, t), n(Mu, t);
})(or);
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
  const c = (b) => {
    const v = bh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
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
  }), d = or.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [d];
  const h = cw(d);
  return a.iss = xk(h), new or.TokenSigner("ES256k", t).sign(a);
}
async function V0(t, e) {
  const n = Rc(qe(e)), r = JSON.parse(n), s = await fw(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function $k(t) {
  const e = or.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new or.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Ik(t) {
  const e = or.decodeToken(t).payload;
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
  const e = or.decodeToken(t).payload;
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
  const e = or.decodeToken(t).payload;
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
class Qs {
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
    return new Qs(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Qw {
  constructor(e) {
    if (e) {
      const n = new Qs(e);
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
    super(e), this.sessionData || this.setSessionData(new Qs({}));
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
    return this.setSessionData(new Qs({})), !0;
  }
}
class K0 extends Qw {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = ES, !localStorage.getItem(this.key)) {
      const r = new Qs({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new Bm("No session data was found in localStorage");
    const n = JSON.parse(e);
    return Qs.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Qs({})), !0;
  }
}
var Tc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Tc || (Tc = {}));
var ou;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ou || (ou = {}));
Tc.Mainnet;
var Qo;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Qo || (Qo = {}));
var Mo;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Mo || (Mo = {}));
Qo.Mainnet;
const tb = {
  chainId: Tc.Mainnet,
  transactionVersion: Qo.Mainnet,
  peerNetworkId: ou.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Mo.MainnetSingleSig,
    multiSig: Mo.MainnetMultiSig
  },
  client: { baseUrl: Mm }
}, bf = {
  chainId: Tc.Testnet,
  transactionVersion: Qo.Testnet,
  peerNetworkId: ou.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Mo.TestnetSingleSig,
    multiSig: Mo.TestnetMultiSig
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
var co;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(co || (co = {}));
const xd = ["onChainOnly", "offChainOnly", "any"];
xd[0] + "", co.OnChainOnly, xd[1] + "", co.OffChainOnly, xd[2] + "", co.Any, co.OnChainOnly + "", co.OnChainOnly, co.OffChainOnly + "", co.OffChainOnly, co.Any + "", co.Any;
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
const Ei = {
  number: Sf,
  bool: Mk,
  bytes: nb,
  hash: _k,
  exists: Pk,
  output: Hk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const vd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), $o = (t, e) => t << 32 - e | t >>> e, Uk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
function Wi(t) {
  const e = (r) => t().update(Mh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let ob = class extends rb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ei.hash(e);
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
    return Ei.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Ei.exists(this), Ei.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
    Ei.exists(this);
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
    Ei.exists(this), Ei.output(e, this), this.finished = !0;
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
let ib = class extends _h {
  constructor() {
    super(64, 32, 8, !1), this.A = Is[0] | 0, this.B = Is[1] | 0, this.C = Is[2] | 0, this.D = Is[3] | 0, this.E = Is[4] | 0, this.F = Is[5] | 0, this.G = Is[6] | 0, this.H = Is[7] | 0;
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
      Ls[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ls[u - 15], b = Ls[u - 2], v = $o(g, 7) ^ $o(g, 18) ^ g >>> 3, y = $o(b, 17) ^ $o(b, 19) ^ b >>> 10;
      Ls[u] = y + Ls[u - 7] + v + Ls[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = $o(c, 6) ^ $o(c, 11) ^ $o(c, 25), b = h + g + Fk(c, a, d) + Rk[u] + Ls[u] | 0, y = ($o(r, 2) ^ $o(r, 13) ^ $o(r, 22)) + jk(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Ls.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, zk = class extends ib {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ab = Wi(() => new ib());
Wi(() => new zk());
var Zi = {}, Ph = {};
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
    for (let b = i.length - 1; b >= 0; b--)
      if (d < 4) {
        const v = n.indexOf(i[b]) >> d;
        let y = 0;
        b !== 0 && (y = n.indexOf(i[b - 1]));
        const E = 1 + d, U = y % (1 << E) << 5 - E, F = t.c32[v + U];
        d = E, a.unshift(F);
      } else
        d = 0;
    let h = 0;
    for (let b = 0; b < a.length && a[b] === "0"; b++)
      h++;
    a = a.slice(h);
    const u = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), g = u ? u[0].length : 0;
    for (let b = 0; b < g; b++)
      a.unshift(t.c32[0]);
    if (c) {
      const b = c - a.length;
      for (let v = 0; v < b; v++)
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
    let b = 0;
    for (let y = 0; y < h.length && h[y] === "0"; y++)
      b++;
    h = h.slice(b - b % 2);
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
var Oi = {};
Object.defineProperty(Oi, "__esModule", { value: !0 });
Oi.c32checkDecode = Oi.c32checkEncode = void 0;
const cg = zr, lg = os, kc = Ph;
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
  const r = cb(`${n}${e}`), s = (0, kc.c32encode)(`${e}${r}`);
  return `${kc.c32[t]}${s}`;
}
Oi.c32checkEncode = Vk;
function Gk(t) {
  t = (0, kc.c32normalize)(t);
  const e = (0, kc.c32decode)(t.slice(1)), n = t[0], r = kc.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), cb(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Oi.c32checkDecode = Gk;
var lb = {}, Fa = {};
Object.defineProperty(Fa, "__esModule", { value: !0 });
Fa.decode = Fa.encode = void 0;
const su = zr, ug = os, ub = rw, db = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Xk(t, e = "00") {
  const n = typeof t == "string" ? (0, ug.hexToBytes)(t) : t, r = typeof e == "string" ? (0, ug.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, su.sha256)((0, su.sha256)(new Uint8Array([...r, ...n])));
  return ub(db).encode([...r, ...n, ...s.slice(0, 4)]);
}
Fa.encode = Xk;
function Kk(t) {
  const e = ub(db).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, su.sha256)((0, su.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Fa.decode = Kk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Oi, n = Fa, r = os;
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
    const g = n.decode(h), b = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let y;
    return u < 0 ? (y = v, s[v] !== void 0 && (y = s[v])) : y = u, i(y, b);
  }
  t.b58ToC32 = a;
  function d(h, u = -1) {
    const g = c(h), b = g[0], v = g[1];
    let y;
    u < 0 ? (y = b, o[b] !== void 0 && (y = o[b])) : y = u;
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
  const n = Oi;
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
})(Zi);
function Yk(t, e) {
  switch (e = eb(e ?? tb), t) {
    case Zo.P2PKH:
      switch (e.transactionVersion) {
        case Qo.Mainnet:
          return Mo.MainnetSingleSig;
        case Qo.Testnet:
          return Mo.TestnetSingleSig;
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
          return Mo.MainnetMultiSig;
        case Qo.Testnet:
          return Mo.TestnetMultiSig;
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
    for (let b = 0; b < 16; b++, n += 4)
      hl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = Qk[b], E = tA[b], U = Hh[b], F = Uh[b], k = Zk[b], I = Jk[b];
      for (let M = 0; M < 16; M++) {
        const tt = fl(r + dg(b, o, c, d) + hl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = fl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = fl(s + dg(v, i, a, h) + hl[F[M]] + E, I[M]) + g | 0;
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
const nA = Wi(() => new eA()), pl = BigInt(2 ** 32 - 1), xf = BigInt(32);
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
const wA = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), bA = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, SA = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), xA = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, vA = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), kA = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ee = {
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
}, [AA, EA] = Ee.split([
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
].map((t) => BigInt(t))), Cs = new Uint32Array(80), Ts = new Uint32Array(80);
let Du = class extends _h {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Cs[k] = e.getUint32(n), Ts[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = Cs[k - 15] | 0, M = Ts[k - 15] | 0, tt = Ee.rotrSH(I, M, 1) ^ Ee.rotrSH(I, M, 8) ^ Ee.shrSH(I, M, 7), it = Ee.rotrSL(I, M, 1) ^ Ee.rotrSL(I, M, 8) ^ Ee.shrSL(I, M, 7), nt = Cs[k - 2] | 0, j = Ts[k - 2] | 0, S = Ee.rotrSH(nt, j, 19) ^ Ee.rotrBH(nt, j, 61) ^ Ee.shrSH(nt, j, 6), N = Ee.rotrSL(nt, j, 19) ^ Ee.rotrBL(nt, j, 61) ^ Ee.shrSL(nt, j, 6), Y = Ee.add4L(it, N, Ts[k - 7], Ts[k - 16]), P = Ee.add4H(Y, tt, S, Cs[k - 7], Cs[k - 16]);
      Cs[k] = P | 0, Ts[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = Ee.rotrSH(u, g, 14) ^ Ee.rotrSH(u, g, 18) ^ Ee.rotrBH(u, g, 41), M = Ee.rotrSL(u, g, 14) ^ Ee.rotrSL(u, g, 18) ^ Ee.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = Ee.add5L(F, M, it, EA[k], Ts[k]), j = Ee.add5H(nt, U, I, tt, AA[k], Cs[k]), S = nt | 0, N = Ee.rotrSH(r, s, 28) ^ Ee.rotrBH(r, s, 34) ^ Ee.rotrBH(r, s, 39), Y = Ee.rotrSL(r, s, 28) ^ Ee.rotrBL(r, s, 34) ^ Ee.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = Ee.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ee.add3L(S, Y, ot);
      r = Ee.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ee.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ee.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ee.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ee.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ee.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = Ee.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = Ee.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ee.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    Cs.fill(0), Ts.fill(0);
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
Wi(() => new Du());
Wi(() => new $A());
Wi(() => new IA());
Wi(() => new LA());
var iu = { exports: {} };
iu.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", d = "[object Error]", h = "[object Function]", u = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", v = "[object Object]", y = "[object Promise]", E = "[object RegExp]", U = "[object Set]", F = "[object String]", k = "[object Symbol]", I = "[object WeakMap]", M = "[object ArrayBuffer]", tt = "[object DataView]", it = "[object Float32Array]", nt = "[object Float64Array]", j = "[object Int8Array]", S = "[object Int16Array]", N = "[object Int32Array]", Y = "[object Uint8Array]", P = "[object Uint8ClampedArray]", ot = "[object Uint16Array]", Q = "[object Uint32Array]", Yt = /[\\^$.*+?()[\]{}|]/g, Ut = /\w*$/, rt = /^\[object .+?Constructor\]$/, C = /^(?:0|[1-9]\d*)$/, B = {};
  B[o] = B[i] = B[M] = B[tt] = B[c] = B[a] = B[it] = B[nt] = B[j] = B[S] = B[N] = B[g] = B[b] = B[v] = B[E] = B[U] = B[F] = B[k] = B[Y] = B[P] = B[ot] = B[Q] = !0, B[d] = B[h] = B[I] = !1;
  var yt = typeof br == "object" && br && br.Object === Object && br, wt = typeof self == "object" && self && self.Object === Object && self, Ot = yt || wt || Function("return this")(), jt = e && !e.nodeType && e, Vt = jt && !0 && t && !t.nodeType && t, At = Vt && Vt.exports === jt;
  function gt(m, $) {
    return m.set($[0], $[1]), m;
  }
  function $t(m, $) {
    return m.add($), m;
  }
  function pe(m, $) {
    for (var G = -1, z = m ? m.length : 0; ++G < z && $(m[G], G, m) !== !1; )
      ;
    return m;
  }
  function K(m, $) {
    for (var G = -1, z = $.length, Et = m.length; ++G < z; )
      m[Et + G] = $[G];
    return m;
  }
  function A(m, $, G, z) {
    for (var Et = -1, ht = m ? m.length : 0; ++Et < ht; )
      G = $(G, m[Et], Et, m);
    return G;
  }
  function _(m, $) {
    for (var G = -1, z = Array(m); ++G < m; )
      z[G] = $(G);
    return z;
  }
  function H(m, $) {
    return m == null ? void 0 : m[$];
  }
  function J(m) {
    var $ = !1;
    if (m != null && typeof m.toString != "function")
      try {
        $ = !!(m + "");
      } catch {
      }
    return $;
  }
  function at(m) {
    var $ = -1, G = Array(m.size);
    return m.forEach(function(z, Et) {
      G[++$] = [Et, z];
    }), G;
  }
  function bt(m, $) {
    return function(G) {
      return m($(G));
    };
  }
  function It(m) {
    var $ = -1, G = Array(m.size);
    return m.forEach(function(z) {
      G[++$] = z;
    }), G;
  }
  var ct = Array.prototype, et = Function.prototype, Dt = Object.prototype, qt = Ot["__core-js_shared__"], Ke = function() {
    var m = /[^.]+$/.exec(qt && qt.keys && qt.keys.IE_PROTO || "");
    return m ? "Symbol(src)_1." + m : "";
  }(), ae = et.toString, me = Dt.hasOwnProperty, ue = Dt.toString, ce = RegExp(
    "^" + ae.call(me).replace(Yt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), ge = At ? Ot.Buffer : void 0, en = Ot.Symbol, D = Ot.Uint8Array, V = bt(Object.getPrototypeOf, Object), Z = Object.create, R = Dt.propertyIsEnumerable, lt = ct.splice, kt = Object.getOwnPropertySymbols, Ht = ge ? ge.isBuffer : void 0, we = bt(Object.keys, Object), ye = Zr(Ot, "DataView"), vt = Zr(Ot, "Map"), xe = Zr(Ot, "Promise"), Jt = Zr(Ot, "Set"), Qt = Zr(Ot, "WeakMap"), le = Zr(Object, "create"), An = Jr(ye), tr = Jr(vt), T = Jr(xe), q = Jr(Jt), st = Jr(Qt), W = en ? en.prototype : void 0, ut = W ? W.valueOf : void 0;
  function mt(m) {
    var $ = -1, G = m ? m.length : 0;
    for (this.clear(); ++$ < G; ) {
      var z = m[$];
      this.set(z[0], z[1]);
    }
  }
  function Wt() {
    this.__data__ = le ? le(null) : {};
  }
  function Rt(m) {
    return this.has(m) && delete this.__data__[m];
  }
  function oe(m) {
    var $ = this.__data__;
    if (le) {
      var G = $[m];
      return G === r ? void 0 : G;
    }
    return me.call($, m) ? $[m] : void 0;
  }
  function se(m) {
    var $ = this.__data__;
    return le ? $[m] !== void 0 : me.call($, m);
  }
  function be(m, $) {
    var G = this.__data__;
    return G[m] = le && $ === void 0 ? r : $, this;
  }
  mt.prototype.clear = Wt, mt.prototype.delete = Rt, mt.prototype.get = oe, mt.prototype.has = se, mt.prototype.set = be;
  function _e(m) {
    var $ = -1, G = m ? m.length : 0;
    for (this.clear(); ++$ < G; ) {
      var z = m[$];
      this.set(z[0], z[1]);
    }
  }
  function Re() {
    this.__data__ = [];
  }
  function je(m) {
    var $ = this.__data__, G = Pn($, m);
    if (G < 0)
      return !1;
    var z = $.length - 1;
    return G == z ? $.pop() : lt.call($, G, 1), !0;
  }
  function pn(m) {
    var $ = this.__data__, G = Pn($, m);
    return G < 0 ? void 0 : $[G][1];
  }
  function En(m) {
    return Pn(this.__data__, m) > -1;
  }
  function Fn(m, $) {
    var G = this.__data__, z = Pn(G, m);
    return z < 0 ? G.push([m, $]) : G[z][1] = $, this;
  }
  _e.prototype.clear = Re, _e.prototype.delete = je, _e.prototype.get = pn, _e.prototype.has = En, _e.prototype.set = Fn;
  function hn(m) {
    var $ = -1, G = m ? m.length : 0;
    for (this.clear(); ++$ < G; ) {
      var z = m[$];
      this.set(z[0], z[1]);
    }
  }
  function jo() {
    this.__data__ = {
      hash: new mt(),
      map: new (vt || _e)(),
      string: new mt()
    };
  }
  function Cr(m) {
    return So(this, m).delete(m);
  }
  function ai(m) {
    return So(this, m).get(m);
  }
  function Tr(m) {
    return So(this, m).has(m);
  }
  function nc(m, $) {
    return So(this, m).set(m, $), this;
  }
  hn.prototype.clear = jo, hn.prototype.delete = Cr, hn.prototype.get = ai, hn.prototype.has = Tr, hn.prototype.set = nc;
  function xr(m) {
    this.__data__ = new _e(m);
  }
  function He() {
    this.__data__ = new _e();
  }
  function bn(m) {
    return this.__data__.delete(m);
  }
  function na(m) {
    return this.__data__.get(m);
  }
  function Nr(m) {
    return this.__data__.has(m);
  }
  function O(m, $) {
    var G = this.__data__;
    if (G instanceof _e) {
      var z = G.__data__;
      if (!vt || z.length < n - 1)
        return z.push([m, $]), this;
      G = this.__data__ = new hn(z);
    }
    return G.set(m, $), this;
  }
  xr.prototype.clear = He, xr.prototype.delete = bn, xr.prototype.get = na, xr.prototype.has = Nr, xr.prototype.set = O;
  function re(m, $) {
    var G = ls(m) || Vo(m) ? _(m.length, String) : [], z = G.length, Et = !!z;
    for (var ht in m)
      me.call(m, ht) && !(Et && (ht == "length" || ia(ht, z))) && G.push(ht);
    return G;
  }
  function Ge(m, $, G) {
    var z = m[$];
    (!(me.call(m, $) && io(z, G)) || G === void 0 && !($ in m)) && (m[$] = G);
  }
  function Pn(m, $) {
    for (var G = m.length; G--; )
      if (io(m[G][0], $))
        return G;
    return -1;
  }
  function is(m, $) {
    return m && Wr($, ko($), m);
  }
  function Yr(m, $, G, z, Et, ht, Ft) {
    var Gt;
    if (z && (Gt = ht ? z(m, Et, ht, Ft) : z(m)), Gt !== void 0)
      return Gt;
    if (!vo(m))
      return m;
    var Oe = ls(m);
    if (Oe) {
      if (Gt = hr(m), !$)
        return cs(m, Gt);
    } else {
      var Te = Hn(m), $n = Te == h || Te == u;
      if (hi(m))
        return Br(m, $);
      if (Te == v || Te == o || $n && !ht) {
        if (J(m))
          return ht ? m : {};
        if (Gt = Ro($n ? {} : m), !$)
          return _r(m, is(Gt, m));
      } else {
        if (!B[Te])
          return ht ? m : {};
        Gt = xo(m, Te, Yr, $);
      }
    }
    Ft || (Ft = new xr());
    var er = Ft.get(m);
    if (er)
      return er;
    if (Ft.set(m, Gt), !Oe)
      var pi = G ? bo(m) : ko(m);
    return pe(pi || m, function(gi, yi) {
      pi && (yi = gi, gi = m[yi]), Ge(Gt, yi, Yr(gi, $, G, z, yi, m, Ft));
    }), Gt;
  }
  function ra(m) {
    return vo(m) ? Z(m) : {};
  }
  function rc(m, $, G) {
    var z = $(m);
    return ls(m) ? z : K(z, G(m));
  }
  function oa(m) {
    return ue.call(m);
  }
  function ci(m) {
    if (!vo(m) || fi(m))
      return !1;
    var $ = ds(m) || J(m) ? ce : rt;
    return $.test(Jr(m));
  }
  function as(m) {
    if (!an(m))
      return we(m);
    var $ = [];
    for (var G in Object(m))
      me.call(m, G) && G != "constructor" && $.push(G);
    return $;
  }
  function Br(m, $) {
    if ($)
      return m.slice();
    var G = new m.constructor(m.length);
    return m.copy(G), G;
  }
  function Mr(m) {
    var $ = new m.constructor(m.byteLength);
    return new D($).set(new D(m)), $;
  }
  function qr(m, $) {
    var G = $ ? Mr(m.buffer) : m.buffer;
    return new m.constructor(G, m.byteOffset, m.byteLength);
  }
  function oc(m, $, G) {
    var z = $ ? G(at(m), !0) : at(m);
    return A(z, gt, new m.constructor());
  }
  function Ue(m) {
    var $ = new m.constructor(m.source, Ut.exec(m));
    return $.lastIndex = m.lastIndex, $;
  }
  function sa(m, $, G) {
    var z = $ ? G(It(m), !0) : It(m);
    return A(z, $t, new m.constructor());
  }
  function li(m) {
    return ut ? Object(ut.call(m)) : {};
  }
  function ui(m, $) {
    var G = $ ? Mr(m.buffer) : m.buffer;
    return new m.constructor(G, m.byteOffset, m.length);
  }
  function cs(m, $) {
    var G = -1, z = m.length;
    for ($ || ($ = Array(z)); ++G < z; )
      $[G] = m[G];
    return $;
  }
  function Wr(m, $, G, z) {
    G || (G = {});
    for (var Et = -1, ht = $.length; ++Et < ht; ) {
      var Ft = $[Et], Gt = void 0;
      Ge(G, Ft, Gt === void 0 ? m[Ft] : Gt);
    }
    return G;
  }
  function _r(m, $) {
    return Wr(m, di(m), $);
  }
  function bo(m) {
    return rc(m, ko, di);
  }
  function So(m, $) {
    var G = m.__data__;
    return zo($) ? G[typeof $ == "string" ? "string" : "hash"] : G.map;
  }
  function Zr(m, $) {
    var G = H(m, $);
    return ci(G) ? G : void 0;
  }
  var di = kt ? bt(kt, Object) : x, Hn = oa;
  (ye && Hn(new ye(new ArrayBuffer(1))) != tt || vt && Hn(new vt()) != g || xe && Hn(xe.resolve()) != y || Jt && Hn(new Jt()) != U || Qt && Hn(new Qt()) != I) && (Hn = function(m) {
    var $ = ue.call(m), G = $ == v ? m.constructor : void 0, z = G ? Jr(G) : void 0;
    if (z)
      switch (z) {
        case An:
          return tt;
        case tr:
          return g;
        case T:
          return y;
        case q:
          return U;
        case st:
          return I;
      }
    return $;
  });
  function hr(m) {
    var $ = m.length, G = m.constructor($);
    return $ && typeof m[0] == "string" && me.call(m, "index") && (G.index = m.index, G.input = m.input), G;
  }
  function Ro(m) {
    return typeof m.constructor == "function" && !an(m) ? ra(V(m)) : {};
  }
  function xo(m, $, G, z) {
    var Et = m.constructor;
    switch ($) {
      case M:
        return Mr(m);
      case c:
      case a:
        return new Et(+m);
      case tt:
        return qr(m, z);
      case it:
      case nt:
      case j:
      case S:
      case N:
      case Y:
      case P:
      case ot:
      case Q:
        return ui(m, z);
      case g:
        return oc(m, z, G);
      case b:
      case F:
        return new Et(m);
      case E:
        return Ue(m);
      case U:
        return sa(m, z, G);
      case k:
        return li(m);
    }
  }
  function ia(m, $) {
    return $ = $ ?? s, !!$ && (typeof m == "number" || C.test(m)) && m > -1 && m % 1 == 0 && m < $;
  }
  function zo(m) {
    var $ = typeof m;
    return $ == "string" || $ == "number" || $ == "symbol" || $ == "boolean" ? m !== "__proto__" : m === null;
  }
  function fi(m) {
    return !!Ke && Ke in m;
  }
  function an(m) {
    var $ = m && m.constructor, G = typeof $ == "function" && $.prototype || Dt;
    return m === G;
  }
  function Jr(m) {
    if (m != null) {
      try {
        return ae.call(m);
      } catch {
      }
      try {
        return m + "";
      } catch {
      }
    }
    return "";
  }
  function Gn(m) {
    return Yr(m, !0, !0);
  }
  function io(m, $) {
    return m === $ || m !== m && $ !== $;
  }
  function Vo(m) {
    return jn(m) && me.call(m, "callee") && (!R.call(m, "callee") || ue.call(m) == o);
  }
  var ls = Array.isArray;
  function us(m) {
    return m != null && sc(m.length) && !ds(m);
  }
  function jn(m) {
    return fs(m) && us(m);
  }
  var hi = Ht || L;
  function ds(m) {
    var $ = vo(m) ? ue.call(m) : "";
    return $ == h || $ == u;
  }
  function sc(m) {
    return typeof m == "number" && m > -1 && m % 1 == 0 && m <= s;
  }
  function vo(m) {
    var $ = typeof m;
    return !!m && ($ == "object" || $ == "function");
  }
  function fs(m) {
    return !!m && typeof m == "object";
  }
  function ko(m) {
    return us(m) ? re(m) : as(m);
  }
  function x() {
    return [];
  }
  function L() {
    return !1;
  }
  t.exports = Gn;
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
  return Zi.c32address(t.version, t.hash160);
}
const BA = (t) => nA(ab(t)), MA = (t) => ne(BA(t));
_n.hmacSha256Sync = (t, ...e) => {
  const n = sb.create(ab, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function _A(t, e = "mainnet") {
  e = eb(e), t = typeof t == "string" ? qe(t) : t;
  const n = Yk(Zo.P2PKH, e), r = TA(n, MA(t));
  return NA(r);
}
function PA(t, e) {
  const n = or.decodeToken(t), r = n.payload;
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
  const i = new or.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function HA(t, e = null) {
  let n;
  e ? n = PA(t, e) : n = or.decodeToken(t);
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
        return va.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      va.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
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
    const o = or.decodeToken(e).payload;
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
            if (va.warn("Failed decryption of appPrivateKey, will try to use as given"), !_n.isValidPrivateKey(o.private_key))
              throw new el("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await V0(s, a);
          } catch {
            va.info("Failed decryption of coreSessionToken, will try to use as given");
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
      const b = await n(g);
      if (!b.ok)
        u.profile = Object.assign({}, AS);
      else {
        const v = await b.text(), y = JSON.parse(v);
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
var ja;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(ja || (ja = {}));
var Di;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Di || (Di = {}));
var hg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(hg || (hg = {}));
const YA = "https://api.mainnet.hiro.so", qA = "https://api.testnet.hiro.so", WA = "http://localhost:3999", ZA = ["mainnet", "testnet", "devnet", "mocknet"];
class Fi {
  constructor(e) {
    this.version = Di.Mainnet, this.chainId = ja.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Di.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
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
Fi.fromName = (t) => {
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
Fi.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Fi.fromName(t);
class Af extends Fi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? YA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Di.Mainnet, this.chainId = ja.Mainnet;
  }
}
class Ef extends Fi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? qA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Di.Testnet, this.chainId = ja.Testnet;
  }
}
class mb extends Fi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? WA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Di.Testnet, this.chainId = ja.Testnet;
  }
}
const JA = mb;
var ji;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(ji || (ji = {}));
var au;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(au || (au = {}));
ji.Mainnet;
var Ri;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ri || (Ri = {}));
var zi;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(zi || (zi = {}));
Ri.Mainnet;
const QA = {
  chainId: ji.Mainnet,
  transactionVersion: Ri.Mainnet,
  peerNetworkId: au.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: zi.MainnetSingleSig,
    multiSig: zi.MainnetMultiSig
  },
  client: { baseUrl: Mm }
}, $f = {
  chainId: ji.Testnet,
  transactionVersion: Ri.Testnet,
  peerNetworkId: au.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: zi.TestnetSingleSig,
    multiSig: zi.TestnetMultiSig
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
let fn = class {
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
const o3 = 128, s3 = 128, bb = 16, Ni = 32, If = 80, ju = 65, i3 = 32, a3 = 64, cu = 34, c3 = 1 + 16 * 1024 * 1024, l3 = 165, u3 = 16, d3 = 16, f3 = 20, h3 = d3 + 2 + f3, p3 = h3 + 4, g3 = c3 + (l3 + u3 * p3);
var tn;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(tn || (tn = {}));
var Lf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Lf || (Lf = {}));
var Or;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Or || (Or = {}));
const kd = ["onChainOnly", "offChainOnly", "any"];
kd[0] + "", Or.OnChainOnly, kd[1] + "", Or.OffChainOnly, kd[2] + "", Or.Any, Or.OnChainOnly + "", Or.OnChainOnly, Or.OffChainOnly + "", Or.OffChainOnly, Or.Any + "", Or.Any;
var lu;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(lu || (lu = {}));
var yn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(yn || (yn = {}));
var Bn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Bn || (Bn = {}));
var cn;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(cn || (cn = {}));
var vn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(vn || (vn = {}));
var Ac;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Ac || (Ac = {}));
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
var po;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(po || (po = {}));
var yg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(yg || (yg = {}));
let Ru = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, ka = class extends Ru {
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
}, $i = class extends Ru {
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
const Ii = {
  number: Bf,
  bool: y3,
  bytes: Sb,
  hash: m3,
  exists: w3,
  output: b3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ad = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Io = (t, e) => t << 32 - e | t >>> e, S3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
function Ji(t) {
  const e = (r) => t().update(Oh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let vb = class extends xb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ii.hash(e);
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
    return Ii.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Ii.exists(this), Ii.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
    Ii.exists(this);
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
    Ii.exists(this), Ii.output(e, this), this.finished = !0;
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
]), Ns = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Bs = new Uint32Array(64);
let Ab = class extends Dh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ns[0] | 0, this.B = Ns[1] | 0, this.C = Ns[2] | 0, this.D = Ns[3] | 0, this.E = Ns[4] | 0, this.F = Ns[5] | 0, this.G = Ns[6] | 0, this.H = Ns[7] | 0;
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
      Bs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Bs[u - 15], b = Bs[u - 2], v = Io(g, 7) ^ Io(g, 18) ^ g >>> 3, y = Io(b, 17) ^ Io(b, 19) ^ b >>> 10;
      Bs[u] = y + Bs[u - 7] + v + Bs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Io(c, 6) ^ Io(c, 11) ^ Io(c, 25), b = h + g + k3(c, a, d) + E3[u] + Bs[u] | 0, y = (Io(r, 2) ^ Io(r, 13) ^ Io(r, 22)) + A3(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Bs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, $3 = class extends Ab {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Fh = Ji(() => new Ab());
Ji(() => new $3());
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
    for (let b = 0; b < 16; b++, n += 4)
      yl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = N3[b], E = B3[b], U = jh[b], F = Rh[b], k = C3[b], I = T3[b];
      for (let M = 0; M < 16; M++) {
        const tt = gl(r + mg(b, o, c, d) + yl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = gl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = gl(s + mg(v, i, a, h) + yl[F[M]] + E, I[M]) + g | 0;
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
const _3 = Ji(() => new M3()), ml = BigInt(2 ** 32 - 1), Mf = BigInt(32);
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
const W3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Z3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, J3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Q3 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, tE = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), eE = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, $e = {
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
}, [nE, rE] = $e.split([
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
].map((t) => BigInt(t))), Ms = new Uint32Array(80), _s = new Uint32Array(80);
let zu = class extends Dh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ms[k] = e.getUint32(n), _s[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = Ms[k - 15] | 0, M = _s[k - 15] | 0, tt = $e.rotrSH(I, M, 1) ^ $e.rotrSH(I, M, 8) ^ $e.shrSH(I, M, 7), it = $e.rotrSL(I, M, 1) ^ $e.rotrSL(I, M, 8) ^ $e.shrSL(I, M, 7), nt = Ms[k - 2] | 0, j = _s[k - 2] | 0, S = $e.rotrSH(nt, j, 19) ^ $e.rotrBH(nt, j, 61) ^ $e.shrSH(nt, j, 6), N = $e.rotrSL(nt, j, 19) ^ $e.rotrBL(nt, j, 61) ^ $e.shrSL(nt, j, 6), Y = $e.add4L(it, N, _s[k - 7], _s[k - 16]), P = $e.add4H(Y, tt, S, Ms[k - 7], Ms[k - 16]);
      Ms[k] = P | 0, _s[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = $e.rotrSH(u, g, 14) ^ $e.rotrSH(u, g, 18) ^ $e.rotrBH(u, g, 41), M = $e.rotrSL(u, g, 14) ^ $e.rotrSL(u, g, 18) ^ $e.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = $e.add5L(F, M, it, rE[k], _s[k]), j = $e.add5H(nt, U, I, tt, nE[k], Ms[k]), S = nt | 0, N = $e.rotrSH(r, s, 28) ^ $e.rotrBH(r, s, 34) ^ $e.rotrBH(r, s, 39), Y = $e.rotrSL(r, s, 28) ^ $e.rotrBL(r, s, 34) ^ $e.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = $e.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = $e.add3L(S, Y, ot);
      r = $e.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = $e.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = $e.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = $e.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = $e.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = $e.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = $e.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = $e.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = $e.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    Ms.fill(0), _s.fill(0);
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
Ji(() => new zu());
Ji(() => new oE());
const aE = Ji(() => new sE());
Ji(() => new iE());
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
  const e = dr(t);
  if (e > bg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${bg}`);
  if (e < Sg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Sg}`);
  return { type: Ve.Int, value: e };
}, hE = (t) => {
  const e = dr(t);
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
var Pt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Pt || (Pt = {}));
function gE() {
  return {
    type: Pt.Address,
    version: zi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function xg(t) {
  if (t && Ob(t, cu))
    throw new Error(`Memo exceeds maximum length of ${cu} bytes`);
  return { type: Pt.MemoString, content: t };
}
function Vh(t, e) {
  return {
    type: Pt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function _f(t) {
  if (qe(t).byteLength != ju)
    throw Error("Invalid signature");
  return {
    type: Pt.MessageSignature,
    data: t
  };
}
function yE(t, e, n) {
  return typeof t == "string" && (t = BE(t)), typeof n == "string" && (n = xg(n)), {
    type: Pt.Payload,
    payloadType: tn.TokenTransfer,
    recipient: t,
    amount: dr(e),
    memo: n ?? xg("")
  };
}
function mE(t, e, n, r) {
  return typeof e == "string" && (e = wo(e)), typeof n == "string" && (n = wo(n)), {
    type: Pt.Payload,
    payloadType: tn.ContractCall,
    contractAddress: typeof t == "string" ? ii(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function wE(t) {
  return wo(t, 4, 1e5);
}
function vg(t, e, n) {
  return typeof t == "string" && (t = wo(t)), typeof e == "string" && (e = wE(e)), typeof n == "number" ? {
    type: Pt.Payload,
    payloadType: tn.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Pt.Payload,
    payloadType: tn.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function bE() {
  return { type: Pt.Payload, payloadType: tn.PoisonMicroblock };
}
function kg(t, e) {
  if (t.byteLength != Ni)
    throw Error(`Coinbase buffer size must be ${Ni} bytes`);
  return e != null ? {
    type: Pt.Payload,
    payloadType: tn.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Pt.Payload,
    payloadType: tn.Coinbase,
    coinbaseBytes: t
  };
}
function SE(t, e, n) {
  if (t.byteLength != Ni)
    throw Error(`Coinbase buffer size must be ${Ni} bytes`);
  if (n.byteLength != If)
    throw Error(`VRF proof buffer size must be ${If} bytes`);
  return {
    type: Pt.Payload,
    payloadType: tn.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Ve.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function xE(t, e, n, r, s, o, i) {
  return {
    type: Pt.Payload,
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
function wo(t, e, n) {
  const r = e || 1, s = n || o3;
  if (Ob(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Pt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function vE(t, e, n) {
  return {
    type: Pt.Asset,
    address: ii(t),
    contractName: wo(e),
    assetName: wo(n)
  };
}
function ii(t) {
  const e = Zi.c32addressDecode(t);
  return {
    type: Pt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function kE(t, e) {
  const n = ii(t), r = wo(e);
  return {
    type: Pt.Principal,
    prefix: wr.Contract,
    address: n,
    contractName: r
  };
}
function AE(t) {
  const e = ii(t);
  return {
    type: Pt.Principal,
    prefix: wr.Standard,
    address: e
  };
}
function Aa(t, e) {
  return {
    pubKeyEncoding: t,
    type: Pt.TransactionAuthField,
    contents: e
  };
}
function Yo(t) {
  switch (t.type) {
    case Pt.Address:
      return Xc(t);
    case Pt.Principal:
      return Tb(t);
    case Pt.LengthPrefixedString:
      return za(t);
    case Pt.MemoString:
      return $E(t);
    case Pt.Asset:
      return Bb(t);
    case Pt.PostCondition:
      return _b(t);
    case Pt.PublicKey:
      return Uf(t);
    case Pt.LengthPrefixedList:
      return Gh(t);
    case Pt.Payload:
      return Pb(t);
    case Pt.TransactionAuthField:
      return NE(t);
    case Pt.MessageSignature:
      return Xh(t);
  }
}
function Xc(t) {
  const e = [];
  return e.push(qe(jc(t.version, 1))), e.push(qe(t.hash160)), On(e);
}
function Ra(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = Cu(ne(e.readBytes(1))), r = ne(e.readBytes(20));
  return { type: Pt.Address, version: n, hash160: r };
}
function Tb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === wr.Standard || t.prefix === wr.Contract) && e.push(Xc(t.address)), t.prefix === wr.Contract && e.push(za(t.contractName)), On(e);
}
function EE(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = e.readUInt8Enum(wr, (o) => {
    throw new gr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === wr.Origin)
    return { type: Pt.Principal, prefix: n };
  const r = Ra(e);
  if (n === wr.Standard)
    return { type: Pt.Principal, prefix: n, address: r };
  const s = no(e);
  return {
    type: Pt.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function za(t) {
  const e = [], n = Yi(t.content), r = n.byteLength;
  return e.push(qe(jc(r, t.lengthPrefixBytes))), e.push(n), On(e);
}
function no(t, e, n) {
  e = e || 1;
  const r = Lr(t, fn) ? t : new fn(t), s = Cu(ne(r.readBytes(e))), o = Rc(r.readBytes(s));
  return wo(o, e, n ?? 128);
}
function $E(t) {
  const e = [], n = Yi(t.content), r = t4(ne(n), cu * 2);
  return e.push(qe(r)), On(e);
}
function Nb(t) {
  const e = Lr(t, fn) ? t : new fn(t);
  let n = Rc(e.readBytes(cu));
  return n = n.replace(/\u0000*$/, ""), { type: Pt.MemoString, content: n };
}
function Bb(t) {
  const e = [];
  return e.push(Xc(t.address)), e.push(za(t.contractName)), e.push(za(t.assetName)), On(e);
}
function Pf(t) {
  const e = Lr(t, fn) ? t : new fn(t);
  return {
    type: Pt.Asset,
    address: Ra(e),
    contractName: no(e),
    assetName: no(e)
  };
}
function Gh(t) {
  const e = t.values, n = [];
  n.push(qe(jc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Yo(r));
  return On(n);
}
function Mb(t, e, n) {
  const r = Lr(t, fn) ? t : new fn(t), s = Cu(ne(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Pt.Address:
        o.push(Ra(r));
        break;
      case Pt.LengthPrefixedString:
        o.push(no(r));
        break;
      case Pt.MemoString:
        o.push(Nb(r));
        break;
      case Pt.Asset:
        o.push(Pf(r));
        break;
      case Pt.PostCondition:
        o.push(LE(r));
        break;
      case Pt.PublicKey:
        o.push(Of(r));
        break;
      case Pt.TransactionAuthField:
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
  if (e.push(t.conditionType), e.push(Tb(t.principal)), (t.conditionType === yn.Fungible || t.conditionType === yn.NonFungible) && e.push(Bb(t.asset)), t.conditionType === yn.NonFungible && e.push(_o(t.assetName)), e.push(t.conditionCode), t.conditionType === yn.STX || t.conditionType === yn.Fungible || t.conditionType === yn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new ka("The post-condition amount may not be larger than 8 bytes");
    e.push(ei(t.amount, 8));
  }
  return On(e);
}
function LE(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = e.readUInt8Enum(yn, (c) => {
    throw new gr(`Could not read ${c} as PostConditionType`);
  }), r = EE(e);
  let s, o, i;
  switch (n) {
    case yn.STX:
      return s = e.readUInt8Enum(Ac, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Pt.PostCondition,
        conditionType: yn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case yn.Fungible:
      return o = Pf(e), s = e.readUInt8Enum(Ac, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Pt.PostCondition,
        conditionType: yn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case yn.NonFungible:
      o = Pf(e);
      const c = Bo(e);
      return s = e.readUInt8Enum(Cf, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Pt.PostCondition,
        conditionType: yn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case yn.Staking:
      return s = e.readUInt8Enum(Ac, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ne(e.readBytes(8))}`), {
        type: Pt.PostCondition,
        conditionType: yn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case yn.PoX: {
      const a = e.readUInt8Enum(Tf, (d) => {
        throw new gr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Pt.PostCondition,
        conditionType: yn.PoX,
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
      e.push(_o(t.recipient)), e.push(ei(t.amount, 8)), e.push(Yo(t.memo));
      break;
    case tn.ContractCall:
      e.push(Yo(t.contractAddress)), e.push(Yo(t.contractName)), e.push(Yo(t.functionName));
      const n = new Uint8Array(4);
      _i(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(_o(r));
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
      e.push(t.coinbaseBytes), e.push(_o(t.recipient));
      break;
    case tn.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(_o(t.recipient ? Cb(t.recipient) : Lb())), e.push(t.vrfProof);
      break;
    case tn.TenureChange:
      e.push(qe(t.tenureHash)), e.push(qe(t.previousTenureHash)), e.push(qe(t.burnViewHash)), e.push(qe(t.previousTenureEnd)), e.push(_i(new Uint8Array(4), t.previousTenureBlocks)), e.push(KS(new Uint8Array(1), t.cause)), e.push(qe(t.publicKeyHash));
      break;
  }
  return On(e);
}
function CE(t) {
  const e = Lr(t, fn) ? t : new fn(t);
  switch (e.readUInt8Enum(tn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case tn.TokenTransfer:
      const r = Bo(e), s = dr(e.readBytes(8)), o = Nb(e);
      return yE(r, s, o);
    case tn.ContractCall:
      const i = Ra(e), c = no(e), a = no(e), d = [], h = e.readUInt32BE();
      for (let I = 0; I < h; I++) {
        const M = Bo(e);
        d.push(M);
      }
      return mE(i, c, a, d);
    case tn.SmartContract:
      const u = no(e), g = no(e, 4, 1e5);
      return vg(u, g);
    case tn.VersionedSmartContract: {
      const I = e.readUInt8Enum(Lf, (it) => {
        throw new Error(`Cannot recognize ClarityVersion: ${it}`);
      }), M = no(e), tt = no(e, 4, g3);
      return vg(M, tt, I);
    }
    case tn.PoisonMicroblock:
      return bE();
    case tn.Coinbase: {
      const I = e.readBytes(Ni);
      return kg(I);
    }
    case tn.CoinbaseToAltRecipient: {
      const I = e.readBytes(Ni), M = Bo(e);
      return kg(I, M);
    }
    case tn.NakamotoCoinbase: {
      const I = e.readBytes(Ni), M = Bo(e), tt = e.readBytes(If);
      return SE(I, M, tt);
    }
    case tn.TenureChange:
      const b = ne(e.readBytes(20)), v = ne(e.readBytes(20)), y = ne(e.readBytes(20)), E = ne(e.readBytes(32)), U = e.readUInt32BE(), F = e.readUInt8Enum(Nf, (I) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${I}`);
      }), k = ne(e.readBytes(20));
      return xE(b, v, y, E, U, F, k);
  }
}
function Hf(t) {
  const e = Lr(t, fn) ? t : new fn(t);
  return _f(ne(e.readBytes(ju)));
}
function TE(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = e.readUInt8Enum(po, (r) => {
    throw new gr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case po.PublicKeyCompressed:
      return Aa(vn.Compressed, Of(e));
    case po.PublicKeyUncompressed:
      return Aa(vn.Uncompressed, Za(d4(Of(e).data)));
    case po.SignatureCompressed:
      return Aa(vn.Compressed, Hf(e));
    case po.SignatureUncompressed:
      return Aa(vn.Uncompressed, Hf(e));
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
    case Pt.PublicKey:
      e.push(t.pubKeyEncoding === vn.Compressed ? po.PublicKeyCompressed : po.PublicKeyUncompressed), e.push(qe(u4(t.contents.data)));
      break;
    case Pt.MessageSignature:
      e.push(t.pubKeyEncoding === vn.Compressed ? po.SignatureCompressed : po.SignatureUncompressed), e.push(Xh(t.contents));
      break;
  }
  return On(e);
}
function Uf(t) {
  return t.data.slice();
}
function Of(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = e.readUInt8(), r = n === 4 ? a3 : i3;
  return Za(On([n, e.readBytes(r)]));
}
function Kh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === cn.P2PKH || e === cn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === cn.P2WPKH || e === cn.P2WSH || e === cn.P2WSHNonSequential) && !r.map((s) => s.data).every(Ja))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case cn.P2PKH:
      return wl(t, e4(r[0].data));
    case cn.P2WPKH:
      return wl(t, n4(r[0].data));
    case cn.P2SH:
    case cn.P2SHNonSequential:
      return wl(t, r4(n, r.map(Uf)));
    case cn.P2WSH:
    case cn.P2WSHNonSequential:
      return wl(t, o4(n, r.map(Uf)));
  }
}
function wl(t, e) {
  return { type: Pt.Address, version: t, hash160: e };
}
function Yh(t) {
  return Zi.c32address(t.version, t.hash160);
}
function Ag(t) {
  const [e, n, r] = t.split(/\.|::/);
  return vE(e, n, r);
}
function fc(t) {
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
  const e = ii(t);
  return { type: Ve.PrincipalStandard, value: Yh(e) };
}
function _E(t) {
  return { type: Ve.PrincipalStandard, value: Yh(t) };
}
function PE(t, e) {
  const n = ii(t), r = wo(e);
  return Hb(n, r);
}
function Hb(t, e) {
  if (Yi(e.content).byteLength >= 128)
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
function Bo(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new fn(qe(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new fn(t) : e = t;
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
      const s = Ra(e);
      return _E(s);
    case Kn.contract:
      const o = Ra(e), i = no(e);
      return Hb(o, i);
    case Kn.ok:
      return UE(Bo(e));
    case Kn.err:
      return HE(Bo(e));
    case Kn.none:
      return Lb();
    case Kn.some:
      return Cb(Bo(e));
    case Kn.list:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(Bo(e));
      return pE(a);
    case Kn.tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = no(e).content;
        if (E === void 0)
          throw new gr('"content" is undefined');
        h[E] = Bo(e);
      }
      return FE(h);
    case Kn.ascii:
      const u = e.readUInt32BE(), g = DS(e.readBytes(u));
      return OE(g);
    case Kn.utf8:
      const b = e.readUInt32BE(), v = Rc(e.readBytes(b));
      return DE(v);
    default:
      throw new gr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Oo(t, e) {
  return On([zh(t), e]);
}
function jE(t) {
  return new Uint8Array([zh(t.type)]);
}
function RE(t) {
  return t.type === Ve.OptionalNone ? new Uint8Array([zh(t.type)]) : Oo(t.type, _o(t.value));
}
function zE(t) {
  const e = new Uint8Array(4);
  return _i(e, Math.ceil(t.value.length / 2), 0), Oo(t.type, Ho(e, qe(t.value)));
}
function VE(t) {
  const e = Sh(_S(BigInt(t.value), BigInt(s3)), bb);
  return Oo(t.type, e);
}
function GE(t) {
  const e = Sh(BigInt(t.value), bb);
  return Oo(t.type, e);
}
function XE(t) {
  return Oo(t.type, Xc(ii(t.value)));
}
function KE(t) {
  const [e, n] = i4(t.value);
  return Oo(t.type, Ho(Xc(ii(e)), za(wo(n))));
}
function YE(t) {
  return Oo(t.type, _o(t.value));
}
function qE(t) {
  const e = [], n = new Uint8Array(4);
  _i(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = _o(r);
    e.push(s);
  }
  return Oo(t.type, On(e));
}
function WE(t) {
  const e = [], n = new Uint8Array(4);
  _i(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = wo(s);
    e.push(za(o));
    const i = _o(t.value[s]);
    e.push(i);
  }
  return Oo(t.type, On(e));
}
function Ub(t, e) {
  const n = [], r = e == "ascii" ? OS(t.value) : Yi(t.value), s = new Uint8Array(4);
  return _i(s, r.length, 0), n.push(s), n.push(r), Oo(t.type, On(n));
}
function ZE(t) {
  return Ub(t, "ascii");
}
function JE(t) {
  return Ub(t, "utf8");
}
function Df(t) {
  return ne(_o(t));
}
function _o(t) {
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
      throw new ka("Unable to serialize. Invalid Clarity Value.");
  }
}
const QE = (t) => t.length % 2 ? `0${t}` : t, t4 = (t, e) => t.padEnd(e, "0"), Ob = (t, e) => t ? Yi(t).length > e : !1;
function Ff(t) {
  return gb(t);
}
const Nc = (t) => _3(Fh(t)), qh = (t) => ne(aE(t)), e4 = (t) => ne(Nc(t)), n4 = (t) => {
  const e = Nc(t), n = Ho(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Nc(n);
  return ne(r);
}, r4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = On(n), s = Nc(r);
  return ne(s);
}, o4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = On(n), s = Fh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = On(o), c = Nc(i);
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
_n.hmacSha256Sync = (t, ...e) => {
  const n = kb.create(Fh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Za(t) {
  return t = typeof t == "string" ? qe(t) : t, {
    type: Pt.PublicKey,
    data: t
  };
}
function a4(t, e, n = vn.Compressed) {
  const r = zS(e), s = new Gr($0(r.r), $0(r.s)), o = Me.fromSignature(t, s, r.recoveryId), i = n === vn.Compressed;
  return o.toHex(i);
}
function c4(t) {
  return typeof t == "string" ? t : ne(t);
}
const Wh = c4;
function Db(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === RS;
}
function Ja(t) {
  return !Wh(t).startsWith("04");
}
function l4(t) {
  t = xh(t);
  const e = Db(t);
  return ne(zc(t.slice(0, 32), e));
}
function u4(t) {
  return Me.fromHex(Wh(t)).toHex(!0);
}
function d4(t) {
  return Me.fromHex(Wh(t)).toHex(!1);
}
function f4(t, e) {
  t = xh(t);
  const [n, r] = Nu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return jc(r, 1) + Gr.fromHex(n).toCompactHex();
}
function Zh() {
  return {
    type: Pt.MessageSignature,
    data: ne(new Uint8Array(ju))
  };
}
function Fb(t, e, n, r) {
  const s = Kh(0, t, 1, [Za(e)]).hash160, o = Ja(e) ? vn.Compressed : vn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: dr(n),
    fee: dr(r),
    keyEncoding: o,
    signature: Zh()
  };
}
function Bc(t) {
  return "signature" in t;
}
function Eg(t) {
  return t === cn.P2SH || t === cn.P2WSH;
}
function h4(t) {
  return t === cn.P2SHNonSequential || t === cn.P2WSHNonSequential;
}
function $g(t) {
  const e = Ff(t);
  return e.nonce = 0, e.fee = 0, Bc(e) ? e.signature = Zh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function p4(t) {
  const e = [
    t.hashMode,
    qe(t.signer),
    ei(t.nonce, 8),
    ei(t.fee, 8),
    t.keyEncoding,
    Xh(t.signature)
  ];
  return On(e);
}
function g4(t) {
  const e = [
    t.hashMode,
    qe(t.signer),
    ei(t.nonce, 8),
    ei(t.fee, 8)
  ], n = Vh(t.fields);
  e.push(Gh(n));
  const r = new Uint8Array(2);
  return GS(r, t.signaturesRequired, 0), e.push(r), On(e);
}
function y4(t, e) {
  const n = ne(e.readBytes(20)), r = BigInt(`0x${ne(e.readBytes(8))}`), s = BigInt(`0x${ne(e.readBytes(8))}`), o = e.readUInt8Enum(vn, (c) => {
    throw new gr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === cn.P2WPKH && o != vn.Compressed)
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
  const n = ne(e.readBytes(20)), r = BigInt("0x" + ne(e.readBytes(8))), s = BigInt("0x" + ne(e.readBytes(8))), o = Mb(e, Pt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Pt.PublicKey:
        Ja(d.contents.data) || (i = !0);
        break;
      case Pt.MessageSignature:
        if (d.pubKeyEncoding === vn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new $i("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === cn.P2WSH || t === cn.P2WSHNonSequential))
    throw new $i("Uncompressed keys are not allowed in this hash mode");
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
  return Bc(t) ? p4(t) : g4(t);
}
function $d(t) {
  const e = t.readUInt8Enum(cn, (n) => {
    throw new gr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === cn.P2PKH || e === cn.P2WPKH ? y4(e, t) : m4(e, t);
}
function jb(t, e, n, r) {
  const o = t + ne(new Uint8Array([e])) + ne(ei(n, 8)) + ne(ei(r, 8));
  if (qe(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return qh(qe(o));
}
function Rb(t, e, n) {
  const r = 33 + ju, s = Ja(e.data) ? vn.Compressed : vn.Uncompressed, o = t + QE(s.toString(16)) + n, i = qe(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return qh(i);
}
function w4(t, e, n, r, s) {
  const o = jb(t, e, n, r), i = f4(s, o), c = Za(l4(s)), a = Rb(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function zb(t, e, n, r, s, o) {
  const i = jb(t, e, n, r), c = Za(a4(i, o, s)), a = Rb(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function b4() {
  const t = Fb(cn.P2PKH, "", 0, 0);
  return t.signer = gE().hash160, t.keyEncoding = vn.Compressed, t.signature = Zh(), t;
}
function Ig(t, e, n) {
  return Bc(t) ? S4(t, e, n) : x4(t, e, n);
}
function S4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = zb(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = Kh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function x4(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Pt.PublicKey:
        Ja(a.contents.data) || (o = !0), r.push(a.contents);
        break;
      case Pt.MessageSignature:
        a.pubKeyEncoding === vn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = zb(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (Eg(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new $i("Too many signatures");
        break;
    }
  if (Eg(t.hashMode) && i !== t.signaturesRequired || h4(t.hashMode) && i < t.signaturesRequired)
    throw new $i("Incorrect number of signatures");
  if (o && (t.hashMode === cn.P2WSH || t.hashMode === cn.P2WSHNonSequential))
    throw new $i("Uncompressed keys are not allowed in this hash mode");
  const c = Kh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function Vb(t) {
  return {
    authType: Bn.Standard,
    spendingCondition: t
  };
}
function Gb(t, e) {
  return {
    authType: Bn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Fb(cn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Lg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Bn.Standard:
        return Vb($g(t.spendingCondition));
      case Bn.Sponsored:
        return Gb($g(t.spendingCondition), b4());
      default:
        throw new uu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function v4(t, e) {
  switch (t.authType) {
    case Bn.Standard:
      return Ig(t.spendingCondition, e, Bn.Standard);
    case Bn.Sponsored:
      return Ig(t.spendingCondition, e, Bn.Standard);
    default:
      throw new uu("Invalid origin auth type");
  }
}
function k4(t, e) {
  switch (t.authType) {
    case Bn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: dr(e)
      };
      return { ...t, spendingCondition: n };
    case Bn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: dr(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function A4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: dr(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function E4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: dr(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function $4(t, e) {
  const n = {
    ...e,
    nonce: dr(e.nonce),
    fee: dr(e.fee)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function I4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Bn.Standard:
      e.push(Ed(t.spendingCondition));
      break;
    case Bn.Sponsored:
      e.push(Ed(t.spendingCondition)), e.push(Ed(t.sponsorSpendingCondition));
      break;
  }
  return On(e);
}
function L4(t) {
  const e = t.readUInt8Enum(Bn, (r) => {
    throw new gr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Bn.Standard:
      return n = $d(t), Vb(n);
    case Bn.Sponsored:
      n = $d(t);
      const r = $d(t);
      return Gb(n, r);
  }
}
class C4 {
  constructor({ auth: e, payload: n, postConditions: r = Vh([]), postConditionMode: s = lu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = n3(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: dr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Or.Any;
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
    return this.signAndAppend(this.auth.spendingCondition, e, Bn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === Bn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, Bn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = typeof e == "object" && "type" in e ? e : Za(e), r = this.auth.spendingCondition;
    if (r && !Bc(r)) {
      const s = Ja(n.data);
      r.fields.push(Aa(s ? vn.Compressed : vn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = w4(n, r, e.fee, e.nonce, s);
    if (Bc(e))
      e.signature = _f(o);
    else {
      const c = Db(s);
      e.fields.push(Aa(c ? vn.Compressed : vn.Uncompressed, _f(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return qh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Bn.Sponsored)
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
    if (this.auth.authType != Bn.Sponsored)
      throw new uu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = E4(this.auth, e);
  }
  serialize() {
    return ne(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new ka('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new ka('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ka('"auth" is undefined');
    if (this.payload === void 0)
      throw new ka('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return _i(n, this.chainId, 0), e.push(n), e.push(I4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Gh(this.postConditions)), e.push(Pb(this.payload)), On(e);
  }
}
function T4(t) {
  const e = Lr(t, fn) ? t : new fn(t), n = e.readUInt8Enum(Ri, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = L4(e), o = e.readUInt8Enum(Or, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = e.readUInt8Enum(lu, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = Mb(e, Pt.PostCondition), a = CE(e), d = new C4({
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
  const e = dr(t);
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
        type: Pt.PostCondition,
        conditionType: yn.STX,
        principal: t.address === "origin" ? { type: Pt.Principal, prefix: wr.Origin } : fc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Pt.PostCondition,
        conditionType: yn.Fungible,
        principal: t.address === "origin" ? { type: Pt.Principal, prefix: wr.Origin } : fc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount),
        asset: Ag(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Pt.PostCondition,
        conditionType: yn.NonFungible,
        principal: t.address === "origin" ? { type: Pt.Principal, prefix: wr.Origin } : fc(t.address),
        conditionCode: bl(t.condition),
        asset: Ag(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Pt.PostCondition,
        conditionType: yn.Staking,
        principal: t.address === "origin" ? { type: Pt.Principal, prefix: wr.Origin } : fc(t.address),
        conditionCode: bl(t.condition),
        amount: Id(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Pt.PostCondition,
        conditionType: yn.PoX,
        principal: t.address === "origin" ? { type: Pt.Principal, prefix: wr.Origin } : fc(t.address),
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Mc(r);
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
  return Mc(n);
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
function Mc(t) {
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
var lo;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(lo || (lo = {}));
const Ld = ["onChainOnly", "offChainOnly", "any"];
Ld[0] + "", lo.OnChainOnly, Ld[1] + "", lo.OffChainOnly, Ld[2] + "", lo.Any, lo.OnChainOnly + "", lo.OnChainOnly, lo.OffChainOnly + "", lo.OffChainOnly, lo.Any + "", lo.Any;
var Gf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Gf || (Gf = {}));
Gf.Mainnet;
var Mg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Mg || (Mg = {}));
var xi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(xi || (xi = {}));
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
const Td = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Lo = (t, e) => t << 32 - e | t >>> e, G4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
function Qi(t) {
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
    for (let b = 0; b < 16; b++, n += 4)
      xl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = Q4[b], E = t$[b], U = rp[b], F = op[b], k = Z4[b], I = J4[b];
      for (let M = 0; M < 16; M++) {
        const tt = Sl(r + Rg(b, o, c, d) + xl[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = Sl(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = Sl(s + Rg(v, i, a, h) + xl[F[M]] + E, I[M]) + g | 0;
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
Qi(() => new e$());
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
let Qb = class extends np {
  constructor() {
    super(64, 32, 8, !1), this.A = Ps[0] | 0, this.B = Ps[1] | 0, this.C = Ps[2] | 0, this.D = Ps[3] | 0, this.E = Ps[4] | 0, this.F = Ps[5] | 0, this.G = Ps[6] | 0, this.H = Ps[7] | 0;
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
      Hs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Hs[u - 15], b = Hs[u - 2], v = Lo(g, 7) ^ Lo(g, 18) ^ g >>> 3, y = Lo(b, 17) ^ Lo(b, 19) ^ b >>> 10;
      Hs[u] = y + Hs[u - 7] + v + Hs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Lo(c, 6) ^ Lo(c, 11) ^ Lo(c, 25), b = h + g + n$(c, a, d) + o$[u] + Hs[u] | 0, y = (Lo(r, 2) ^ Lo(r, 13) ^ Lo(r, 22)) + r$(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Hs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, s$ = class extends Qb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Qi(() => new Qb());
Qi(() => new s$());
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
const x$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), v$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, k$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), A$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, E$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), $$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ie = {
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
}, [I$, L$] = Ie.split([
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
].map((t) => BigInt(t))), Us = new Uint32Array(80), Os = new Uint32Array(80);
let Gu = class extends np {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Us[k] = e.getUint32(n), Os[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = Us[k - 15] | 0, M = Os[k - 15] | 0, tt = Ie.rotrSH(I, M, 1) ^ Ie.rotrSH(I, M, 8) ^ Ie.shrSH(I, M, 7), it = Ie.rotrSL(I, M, 1) ^ Ie.rotrSL(I, M, 8) ^ Ie.shrSL(I, M, 7), nt = Us[k - 2] | 0, j = Os[k - 2] | 0, S = Ie.rotrSH(nt, j, 19) ^ Ie.rotrBH(nt, j, 61) ^ Ie.shrSH(nt, j, 6), N = Ie.rotrSL(nt, j, 19) ^ Ie.rotrBL(nt, j, 61) ^ Ie.shrSL(nt, j, 6), Y = Ie.add4L(it, N, Os[k - 7], Os[k - 16]), P = Ie.add4H(Y, tt, S, Us[k - 7], Us[k - 16]);
      Us[k] = P | 0, Os[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = Ie.rotrSH(u, g, 14) ^ Ie.rotrSH(u, g, 18) ^ Ie.rotrBH(u, g, 41), M = Ie.rotrSL(u, g, 14) ^ Ie.rotrSL(u, g, 18) ^ Ie.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = Ie.add5L(F, M, it, L$[k], Os[k]), j = Ie.add5H(nt, U, I, tt, I$[k], Us[k]), S = nt | 0, N = Ie.rotrSH(r, s, 28) ^ Ie.rotrBH(r, s, 34) ^ Ie.rotrBH(r, s, 39), Y = Ie.rotrSL(r, s, 28) ^ Ie.rotrBL(r, s, 34) ^ Ie.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = Ie.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ie.add3L(S, Y, ot);
      r = Ie.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Ie.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ie.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ie.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ie.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ie.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = Ie.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = Ie.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Ie.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    Us.fill(0), Os.fill(0);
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
Qi(() => new Gu());
Qi(() => new C$());
Qi(() => new T$());
Qi(() => new N$());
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
  return e.push(Mc(Jh(t.version, 1))), e.push(Mc(t.hash160)), ss(e);
}
function _$(t) {
  const e = [];
  return e.push(t.prefix), e.push(Xu(t.address)), t.prefix === Xf.Contract && e.push(_c(t.contractName)), ss(e);
}
function _c(t) {
  const e = [], n = tp(t.content), r = n.byteLength;
  return e.push(Mc(Jh(r, t.lengthPrefixBytes))), e.push(n), ss(e);
}
function P$(t) {
  const e = [];
  return e.push(Xu(t.address)), e.push(_c(t.contractName)), e.push(_c(t.assetName)), ss(e);
}
function n1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(_$(t.principal)), (t.conditionType === xi.Fungible || t.conditionType === xi.NonFungible) && e.push(P$(t.assetInfo)), t.conditionType === xi.NonFungible && e.push(ni(t.assetName)), e.push(t.conditionCode), t.conditionType === xi.STX || t.conditionType === xi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new e1("The post-condition amount may not be larger than 8 bytes");
    e.push(M4(t.amount, !1, 8));
  }
  return ss(e);
}
function Do(t, e) {
  return ss([t, e]);
}
function H$(t) {
  return new Uint8Array([t.type]);
}
function U$(t) {
  return t.type === Jn.OptionalNone ? new Uint8Array([t.type]) : Do(t.type, ni(t.value));
}
function O$(t) {
  const e = new Uint8Array(4);
  return Vu(e, t.buffer.length, 0), Do(t.type, ep(e, t.buffer));
}
function D$(t) {
  const e = Qh(_4(t.value, BigInt(F4)), Yb);
  return Do(t.type, e);
}
function F$(t) {
  const e = Qh(t.value, Yb);
  return Do(t.type, e);
}
function j$(t) {
  return Do(t.type, Xu(t.address));
}
function R$(t) {
  return Do(t.type, ep(Xu(t.address), _c(t.contractName)));
}
function z$(t) {
  return Do(t.type, ni(t.value));
}
function V$(t) {
  const e = [], n = new Uint8Array(4);
  Vu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = ni(r);
    e.push(s);
  }
  return Do(t.type, ss(e));
}
function G$(t) {
  const e = [], n = new Uint8Array(4);
  Vu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = B$(s);
    e.push(_c(o));
    const i = ni(t.data[s]);
    e.push(i);
  }
  return Do(t.type, ss(e));
}
function r1(t, e) {
  const n = [], r = e == "ascii" ? U4(t.data) : tp(t.data), s = new Uint8Array(4);
  return Vu(s, r.length, 0), n.push(s), n.push(r), Do(t.type, ss(n));
}
function X$(t) {
  return r1(t, "ascii");
}
function K$(t) {
  return r1(t, "utf8");
}
function ni(t) {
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
let Gl, o1, Dr = !1, qf = !1;
const rs = (t, e = "") => () => {
}, W$ = (t, e) => () => {
}, Z$ = "{visibility:hidden}.hydrated{visibility:inherit}", zg = {}, J$ = "http://www.w3.org/2000/svg", Q$ = "http://www.w3.org/1999/xhtml", t5 = (t) => t != null, sp = (t) => (t = typeof t, t === "object" || t === "function");
function s1(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Se = (t, e, ...n) => {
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
}, e5 = {}, n5 = (t) => t && t.$tag$ === e5, r5 = (t, e) => t != null && !sp(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, o5 = (t) => Qa(t).$hostElement$, s5 = (t, e, n) => {
  const r = ur.ce(e, n);
  return t.dispatchEvent(r), r;
}, Vg = /* @__PURE__ */ new WeakMap(), i5 = (t, e, n) => {
  let r = du.get(t);
  $5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, du.set(t, r);
}, a5 = (t, e, n, r) => {
  var s;
  let o = i1(e);
  const i = du.get(o);
  if (t = t.nodeType === 11 ? t : Po, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = Vg.get(t), a;
      if (c || Vg.set(t, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          a = Po.createElement("style"), a.innerHTML = i;
          const d = (s = ur.$nonce$) !== null && s !== void 0 ? s : s1(Po);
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
      e[2] === "-" ? e = e.slice(3) : Kg(Ku, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && ur.rel(t, e, n, !1), r && ur.ael(t, e, r, !1);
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
    i = s.$elm$ = Po.createTextNode(s.$text$);
  else {
    if (Dr || (Dr = s.$tag$ === "svg"), i = s.$elm$ = Po.createElementNS(Dr ? J$ : Q$, s.$tag$), Dr && s.$tag$ === "foreignObject" && (Dr = !1), a1(null, s, Dr), t5(Gl) && i["s-si"] !== Gl && i.classList.add(i["s-si"] = Gl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = ip(t, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? Dr = !1 : i.tagName === "foreignObject" && (Dr = !0);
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
    c == null ? c = e[++s] : a == null ? a = e[--i] : h == null ? h = r[++o] : u == null ? u = r[--d] : kl(c, h) ? (wc(c, h), c = e[++s], h = r[++o]) : kl(a, u) ? (wc(a, u), a = e[--i], u = r[--d]) : kl(c, u) ? (wc(c, u), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++s], u = r[--d]) : kl(a, h) ? (wc(a, h), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], h = r[++o]) : (g = ip(e && e[o], n, o), h = r[++o], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  s > i ? c1(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && l1(e, s, i);
}, kl = (t, e) => t.$tag$ === e.$tag$, wc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (Dr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Dr, a1(t, e, Dr), r !== null && s !== null ? u5(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), c1(n, null, e, s, 0, s.length - 1)) : r !== null && l1(r, 0, r.length - 1), Dr && o === "svg" && (Dr = !1)) : t.$text$ !== i && (n.data = i);
}, d5 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Wf(null, null), s = n5(e) ? e : Se(null, null, e);
  o1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Gl = n["s-sc"], wc(r, s);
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
    Pc(r, t.$hostElement$);
  }
  return null;
}, g5 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = rs("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, f1(n), r(), t.$onReadyResolve$(n), s || d1()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && lp(() => ap(t, !1)), t.$flags$ &= -517;
}, d1 = (t) => {
  f1(Po.documentElement), lp(() => s5(Ku, "appload", { detail: { namespace: q$ } }));
}, y5 = (t, e) => t && t.then ? t.then(e) : e(), f1 = (t) => t.classList.add("hydrated"), m5 = (t, e) => Qa(t).$instanceValues$.get(e), w5 = (t, e, n, r) => {
  const s = Qa(t), o = s.$instanceValues$.get(e), i = s.$flags$, c = s.$lazyInstance$;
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
        ur.jmp(() => {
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
        Pc(a);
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
  if (!(ur.$flags$ & 1)) {
    const e = Qa(t), n = e.$cmpMeta$, r = rs("connectedCallback", n.$tagName$);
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
  ur.$flags$ & 1 || Qa(t);
}, v5 = (t, e = {}) => {
  var n;
  const r = rs(), s = [], o = e.exclude || [], i = Ku.customElements, c = Po.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ Po.createElement("style"), h = [];
  let u, g = !0;
  Object.assign(ur, e), ur.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Po.baseURI).href, t.map((b) => {
    b[1].map((v) => {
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
          u && (clearTimeout(u), u = null), g ? h.push(this) : ur.jmp(() => S5(this));
        }
        disconnectedCallback() {
          ur.jmp(() => x5(this));
        }
        componentOnReady() {
          return Qa(this).$onReadyPromise$;
        }
      };
      y.$lazyBundleId$ = b[0], !o.includes(E) && !i.get(E) && (s.push(E), i.define(E, h1(
        U,
        y,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + Z$, d.setAttribute("data-styles", "");
    const b = (n = ur.$nonce$) !== null && n !== void 0 ? n : s1(Po);
    b != null && d.setAttribute("nonce", b), c.insertBefore(d, a ? a.nextSibling : c.firstChild);
  }
  g = !1, h.length ? h.map((b) => b.connectedCallback()) : ur.jmp(() => u = setTimeout(d1, 30)), r();
}, cp = /* @__PURE__ */ new WeakMap(), Qa = (t) => cp.get(t), k5 = (t, e) => cp.set(e.$lazyInstance$ = t, e), A5 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], cp.set(t, n);
}, Kg = (t, e) => e in t, Pc = (t, e) => (0, console.error)(t, e), Nd = /* @__PURE__ */ new Map(), E5 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = Nd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Nd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => a7).then(i, Pc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Nd.set(s, i), i[r]), Pc);
}, du = /* @__PURE__ */ new Map(), Ku = typeof window < "u" ? window : {}, Po = Ku.document || { head: {} }, ur = {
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
  t.push(n), qf || (qf = !0, ur.$flags$ & 4 ? lp(Zf) : ur.raf(Zf));
}, qg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Pc(n);
    }
  t.length = 0;
}, Zf = () => {
  qg(Yg), qg(g1), (qf = Yg.length > 0) && ur.raf(Zf);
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
}, Kr = (t, e) => B5(t, M5(e)), up = (t, e) => {
  var n = {};
  for (var r in t) y1.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && fu) for (var r of fu(t)) e.indexOf(r) < 0 && m1.call(t, r) && (n[r] = t[r]);
  return n;
};
function dp() {
  return Fu(ns()) || window.StacksProvider || window.BlockstackProvider;
}
function Yu(t) {
  return t ? typeof t == "string" ? Fi.fromName(t) : "version" in t ? t : "url" in t ? new Af({ url: t.url }) : t.transactionVersion === Ri.Mainnet ? new Af({ url: t.client.baseUrl }) : new Ef({ url: t.client.baseUrl }) : new Ef();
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
  let e = fp(t).loadUserData().appPrivateKey, n = or.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function H5(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [ji.Mainnet]: "mainnet", [ji.Testnet]: "testnet" }, c = Yu(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function U5(t) {
  let e = Yu(t.network), n = fp(t.userSession), r = Kr(Sr({}, t), { network: e, userSession: n });
  return Sr({ stxAddress: H5(r) }, r);
}
async function w1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Xb) : n = n.map((r) => ne(n1(r)))), new or.TokenSigner("ES256k", e).signAsync(Kr(Sr({}, t), { postConditions: n }));
}
function b1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Xb) : e = e.map((n) => ne(n1(n)))), or.createUnsecuredToken(Kr(Sr({}, t), { postConditions: e }));
}
var O5 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = qe(c.replace(/^0x/, "")), d = T4(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Kr(Sr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, Kr(Sr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, D5 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: s } = e, o = up(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Df(a) : ne(ni(a)));
  if (hp(s)) {
    let { privateKey: a, publicKey: d } = pp(s), h = Kr(Sr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (h.appDetails = r), w1(h, a);
  }
  let c = Kr(Sr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), b1(c);
}, F5 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = up(e, ["amount", "appDetails", "userSession"]);
  if (hp(s)) {
    let { privateKey: c, publicKey: a } = pp(s), d = Kr(Sr({}, o), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (d.appDetails = r), w1(d, c);
  }
  let i = Kr(Sr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), b1(i);
};
async function S1(t, e, n) {
  let r = await e(Kr(Sr(Sr({}, U5(t)), t), { network: Yu(t.network) }));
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
  return typeof e.type == "string" && typeof n.type == "string" ? Kr(Sr({}, t), { message: Df(e), domain: Df(n) }) : Kr(Sr({}, t), { message: ne(ni(e)), domain: ne(ni(n)) });
}
async function z5(t, e) {
  return new or.TokenSigner("ES256k", e).signAsync(x1(t));
}
async function V5(t) {
  let e = t, { userSession: n } = e, r = up(e, ["userSession"]);
  if (hp(n)) {
    let { privateKey: s, publicKey: o } = pp(n), i = Kr(Sr({}, r), { publicKey: o });
    return z5(i, s);
  }
  return or.createUnsecuredToken(x1(t));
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
    d.callback = (b) => {
      u(), t(n, b);
    }, d.cancelCallback = () => {
      var b;
      u(), (b = n.onCancel) == null || b.call(n);
    }, document.body.appendChild(d);
    let g = (b) => {
      b.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Al = k1(R5), Jg = k1(j5);
function ri(t, e, n) {
  return gp(fr(t, e), n);
}
function fr(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = wn(r);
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
      const r = J5(BigInt(`0x${Pe(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Pe(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Qg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Kc(t, e = 8) {
  return (typeof t == "bigint" ? t : fr(t, !1)).toString(16).padStart(e * 2, "0");
}
function qu(t) {
  return parseInt(t, 16);
}
function gp(t, e = 16) {
  const n = Kc(t, e);
  return wn(n);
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
function Pe(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += Q5[n];
  return e;
}
function wn(t) {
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
function tc(t) {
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
function Dn(t) {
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
  const e = typeof t == "string" ? wn(t) : t;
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
function Vi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Jf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Jf || (Jf = {}));
const l8 = Jf.Mainnet, u8 = 128, d8 = 128, $1 = 16, Bi = 32, Qf = 80, Zu = 65, f8 = 32, h8 = 64, hu = 34;
var Kt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Kt || (Kt = {}));
var Be;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Be || (Be = {}));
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
var oi;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(oi || (oi = {}));
var pr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(pr || (pr = {}));
var Mn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Mn || (Mn = {}));
var ln;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(ln || (ln = {}));
var gu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(gu || (gu = {}));
var kn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(kn || (kn = {}));
var Va;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Va || (Va = {}));
var eh;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(eh || (eh = {}));
var Gi;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Gi || (Gi = {}));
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
const Li = {
  number: nh,
  bool: g8,
  bytes: I1,
  hash: y8,
  exists: m8,
  output: w8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Md = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Co = (t, e) => t << 32 - e | t >>> e, b8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
function ta(t) {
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
    Li.exists(this);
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
    Li.exists(this), Li.output(e, this), this.finished = !0;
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
    for (let b = 0; b < 16; b++, n += 4)
      $l[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, y = $8[b], E = I8[b], U = bp[b], F = Sp[b], k = A8[b], I = E8[b];
      for (let M = 0; M < 16; M++) {
        const tt = El(r + ay(b, o, c, d) + $l[U[M]] + y, k[M]) + u | 0;
        r = u, u = d, d = El(c, 10) | 0, c = o, o = tt;
      }
      for (let M = 0; M < 16; M++) {
        const tt = El(s + ay(v, i, a, h) + $l[F[M]] + E, I[M]) + g | 0;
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
const C8 = ta(() => new L8()), T8 = (t, e, n) => t & e ^ ~t & n, N8 = (t, e, n) => t & e ^ t & n ^ e & n, B8 = new Uint32Array([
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
let N1 = class extends wp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ds[0] | 0, this.B = Ds[1] | 0, this.C = Ds[2] | 0, this.D = Ds[3] | 0, this.E = Ds[4] | 0, this.F = Ds[5] | 0, this.G = Ds[6] | 0, this.H = Ds[7] | 0;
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
      Fs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Fs[u - 15], b = Fs[u - 2], v = Co(g, 7) ^ Co(g, 18) ^ g >>> 3, y = Co(b, 17) ^ Co(b, 19) ^ b >>> 10;
      Fs[u] = y + Fs[u - 7] + v + Fs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Co(c, 6) ^ Co(c, 11) ^ Co(c, 25), b = h + g + T8(c, a, d) + B8[u] + Fs[u] | 0, y = (Co(r, 2) ^ Co(r, 13) ^ Co(r, 22)) + N8(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    Fs.fill(0);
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
const xp = ta(() => new N1());
ta(() => new M8());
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
const q8 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), W8 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Z8 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), J8 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, Q8 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), t6 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Le = {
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
}, [e6, n6] = Le.split([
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
].map((t) => BigInt(t))), js = new Uint32Array(80), Rs = new Uint32Array(80);
class Ju extends wp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: b, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, h, u, g, b, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      js[k] = e.getUint32(n), Rs[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const I = js[k - 15] | 0, M = Rs[k - 15] | 0, tt = Le.rotrSH(I, M, 1) ^ Le.rotrSH(I, M, 8) ^ Le.shrSH(I, M, 7), it = Le.rotrSL(I, M, 1) ^ Le.rotrSL(I, M, 8) ^ Le.shrSL(I, M, 7), nt = js[k - 2] | 0, j = Rs[k - 2] | 0, S = Le.rotrSH(nt, j, 19) ^ Le.rotrBH(nt, j, 61) ^ Le.shrSH(nt, j, 6), N = Le.rotrSL(nt, j, 19) ^ Le.rotrBL(nt, j, 61) ^ Le.shrSL(nt, j, 6), Y = Le.add4L(it, N, Rs[k - 7], Rs[k - 16]), P = Le.add4H(Y, tt, S, js[k - 7], js[k - 16]);
      js[k] = P | 0, Rs[k] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: b, Fl: v, Gh: y, Gl: E, Hh: U, Hl: F } = this;
    for (let k = 0; k < 80; k++) {
      const I = Le.rotrSH(u, g, 14) ^ Le.rotrSH(u, g, 18) ^ Le.rotrBH(u, g, 41), M = Le.rotrSL(u, g, 14) ^ Le.rotrSL(u, g, 18) ^ Le.rotrBL(u, g, 41), tt = u & b ^ ~u & y, it = g & v ^ ~g & E, nt = Le.add5L(F, M, it, n6[k], Rs[k]), j = Le.add5H(nt, U, I, tt, e6[k], js[k]), S = nt | 0, N = Le.rotrSH(r, s, 28) ^ Le.rotrBH(r, s, 34) ^ Le.rotrBH(r, s, 39), Y = Le.rotrSL(r, s, 28) ^ Le.rotrBL(r, s, 34) ^ Le.rotrBL(r, s, 39), P = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = y | 0, F = E | 0, y = b | 0, E = v | 0, b = u | 0, v = g | 0, { h: u, l: g } = Le.add(d | 0, h | 0, j | 0, S | 0), d = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Le.add3L(S, Y, ot);
      r = Le.add3H(Q, j, N, P), s = Q | 0;
    }
    ({ h: r, l: s } = Le.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Le.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Le.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Le.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Le.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: b, l: v } = Le.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: y, l: E } = Le.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: U, l: F } = Le.add(this.Hh | 0, this.Hl | 0, U | 0, F | 0), this.set(r, s, o, i, c, a, d, h, u, g, b, v, y, E, U, F);
  }
  roundClean() {
    js.fill(0), Rs.fill(0);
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
ta(() => new Ju());
ta(() => new r6());
const i6 = ta(() => new o6());
ta(() => new s6());
function M1(t) {
  if (wn(t).byteLength != Zu)
    throw Error("Invalid signature");
  return {
    type: Kt.MessageSignature,
    data: t
  };
}
function bc(t, e) {
  return { type: Kt.Address, version: t, hash160: e };
}
function Ea(t) {
  return Zi.c32address(t.version, t.hash160);
}
function si(t, e, n) {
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
function Yc(t) {
  const e = Zi.c32addressDecode(t);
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
  const n = Yc(t), r = si(e);
  return {
    type: Kt.Principal,
    prefix: Gi.Contract,
    address: n,
    contractName: r
  };
}
function _1(t) {
  const e = Yc(t);
  return {
    type: Kt.Principal,
    prefix: Gi.Standard,
    address: e
  };
}
var xt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(xt || (xt = {}));
function l6(t) {
  if (t.type === xt.PrincipalStandard)
    return Ea(t.address);
  if (t.type === xt.PrincipalContract)
    return `${Ea(t.address)}.${t.contractName.content}`;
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
  const e = Yc(t);
  return { type: xt.PrincipalStandard, address: e };
}
function u6(t) {
  return { type: xt.PrincipalStandard, address: t };
}
function d6(t, e) {
  const n = Yc(t), r = si(e);
  return U1(n, r);
}
function U1(t, e) {
  if (tc(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: xt.PrincipalContract, address: t, contractName: e };
}
function _d(t, e = !1) {
  switch (t.type) {
    case xt.BoolTrue:
      return !0;
    case xt.BoolFalse:
      return !1;
    case xt.Int:
    case xt.UInt:
      return e ? t.value.toString() : t.value;
    case xt.Buffer:
      return `0x${Pe(t.buffer)}`;
    case xt.OptionalNone:
      return null;
    case xt.OptionalSome:
      return Rr(t.value);
    case xt.ResponseErr:
      return Rr(t.value);
    case xt.ResponseOk:
      return Rr(t.value);
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return l6(t);
    case xt.List:
      return t.list.map((r) => Rr(r));
    case xt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = Rr(t.data[r]);
      }), n;
    case xt.StringASCII:
      return t.data;
    case xt.StringUTF8:
      return t.data;
  }
}
function Rr(t) {
  switch (t.type) {
    case xt.ResponseErr:
      return { type: Ys(t), value: _d(t, !0), success: !1 };
    case xt.ResponseOk:
      return { type: Ys(t), value: _d(t, !0), success: !0 };
    default:
      return { type: Ys(t), value: _d(t, !0) };
  }
}
function Ys(t) {
  switch (t.type) {
    case xt.BoolTrue:
    case xt.BoolFalse:
      return "bool";
    case xt.Int:
      return "int";
    case xt.UInt:
      return "uint";
    case xt.Buffer:
      return `(buff ${t.buffer.length})`;
    case xt.OptionalNone:
      return "(optional none)";
    case xt.OptionalSome:
      return `(optional ${Ys(t.value)})`;
    case xt.ResponseErr:
      return `(response UnknownType ${Ys(t.value)})`;
    case xt.ResponseOk:
      return `(response ${Ys(t.value)} UnknownType)`;
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return "principal";
    case xt.List:
      return `(list ${t.list.length} ${t.list.length ? Ys(t.list[0]) : "UnknownType"})`;
    case xt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${Ys(t.data[e])})`).join(" ")})`;
    case xt.StringASCII:
      return `(string-ascii ${A1(t.data).length})`;
    case xt.StringUTF8:
      return `(string-utf8 ${tc(t.data).length})`;
  }
}
const O1 = () => ({ type: xt.BoolTrue }), D1 = () => ({ type: xt.BoolFalse }), f6 = (t) => t ? O1() : D1(), cy = BigInt("0xffffffffffffffffffffffffffffffff"), h6 = BigInt(0), ly = BigInt("0x7fffffffffffffffffffffffffffffff"), uy = BigInt("-170141183460469231731687303715884105728"), p6 = (t) => {
  const e = fr(t, !0);
  if (e > ly)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ly}`);
  if (e < uy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${uy}`);
  return { type: xt.Int, value: e };
}, Yn = (t) => {
  const e = fr(t, !1);
  if (e < h6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > cy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${cy}`);
  return { type: xt.UInt, value: e };
}, vp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: xt.Buffer, buffer: t };
};
function F1() {
  return { type: xt.OptionalNone };
}
function j1(t) {
  return { type: xt.OptionalSome, value: t };
}
function g6(t) {
  return { type: xt.ResponseErr, value: t };
}
function y6(t) {
  return { type: xt.ResponseOk, value: t };
}
function R1(t) {
  return { type: xt.List, list: t };
}
function Ir(t) {
  for (const e in t)
    if (!oI(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: xt.Tuple, data: t };
}
const We = (t) => ({ type: xt.StringASCII, data: t }), m6 = (t) => ({ type: xt.StringUTF8, data: t });
class z1 extends L1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Li.hash(e);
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
    return Li.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    Li.exists(this), Li.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
_n.hmacSha256Sync = (t, ...e) => {
  const n = V1.create(xp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ga(t) {
  return {
    type: Kt.PublicKey,
    data: wn(t)
  };
}
function w6(t, e, n = kn.Compressed) {
  const r = n8(e.data), s = new Gr(Qg(r.r), Qg(r.s)), o = Me.fromSignature(t, s, r.recoveryId), i = n === kn.Compressed;
  return o.toHex(i);
}
function b6(t) {
  return { type: Kt.PublicKey, data: t };
}
function ec(t) {
  return !Pe(t.data).startsWith("04");
}
function yu(t) {
  return t.data.slice();
}
function S6(t) {
  const e = k6(t), n = zc(e.data.slice(0, 32), e.compressed);
  return Ga(Pe(n));
}
function x6(t) {
  const e = typeof t == "string" ? t : Pe(t), n = Me.fromHex(e).toHex(!0);
  return Ga(n);
}
function v6(t) {
  const e = typeof t == "string" ? t : Pe(t), n = Me.fromHex(e).toHex(!1);
  return Ga(n);
}
function oh(t) {
  const e = t.readUInt8(), n = e === 4 ? h8 : f8;
  return b6(Dn([e, t.readBytes(n)]));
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
  const o = Kc(r, 1) + Gr.fromHex(n).toCompactHex();
  return M1(o);
}
function E6(t) {
  return S6(t.data);
}
function $6(t, e, n) {
  return typeof t == "string" && (t = P1(t)), typeof n == "string" && (n = hy(n)), {
    type: Kt.Payload,
    payloadType: Be.TokenTransfer,
    recipient: t,
    amount: fr(e, !1),
    memo: n ?? hy("")
  };
}
function I6(t, e, n, r) {
  return typeof t == "string" && (t = Yc(t)), typeof e == "string" && (e = si(e)), typeof n == "string" && (n = si(n)), {
    type: Kt.Payload,
    payloadType: Be.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function dy(t, e, n) {
  return typeof t == "string" && (t = si(t)), typeof e == "string" && (e = H6(e)), typeof n == "number" ? {
    type: Kt.Payload,
    payloadType: Be.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Kt.Payload,
    payloadType: Be.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function L6() {
  return { type: Kt.Payload, payloadType: Be.PoisonMicroblock };
}
function fy(t, e) {
  if (t.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
  return e != null ? {
    type: Kt.Payload,
    payloadType: Be.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Kt.Payload,
    payloadType: Be.Coinbase,
    coinbaseBytes: t
  };
}
function C6(t, e, n) {
  if (t.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
  if (n.byteLength != Qf)
    throw Error(`VRF proof buffer size must be ${Qf} bytes`);
  return {
    type: Kt.Payload,
    payloadType: Be.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === xt.OptionalSome ? e.value : void 0,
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
    payloadType: Be.TenureChange,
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
    case Be.TokenTransfer:
      e.push(Nn(t.recipient)), e.push(ri(t.amount, !1, 8)), e.push(qo(t.memo));
      break;
    case Be.ContractCall:
      e.push(qo(t.contractAddress)), e.push(qo(t.contractName)), e.push(qo(t.functionName));
      const n = new Uint8Array(4);
      Vi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Nn(r));
      });
      break;
    case Be.SmartContract:
      e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case Be.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case Be.PoisonMicroblock:
      break;
    case Be.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Be.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Nn(t.recipient));
      break;
    case Be.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Nn(t.recipient ? j1(t.recipient) : F1())), e.push(t.vrfProof);
      break;
    case Be.TenureChange:
      e.push(wn(t.tenureHash)), e.push(wn(t.previousTenureHash)), e.push(wn(t.burnViewHash)), e.push(wn(t.previousTenureEnd)), e.push(Vi(new Uint8Array(4), t.previousTenureBlocks)), e.push(a8(new Uint8Array(1), t.cause)), e.push(wn(t.publicKeyHash));
      break;
  }
  return Dn(e);
}
function N6(t) {
  switch (t.readUInt8Enum(Be, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Be.TokenTransfer:
      const n = oo(t), r = fr(t.readBytes(8), !1), s = K1(t);
      return $6(n, r, s);
    case Be.ContractCall:
      const o = Xa(t), i = ro(t), c = ro(t), a = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const I = oo(t);
        a.push(I);
      }
      return I6(o, i, c, a);
    case Be.SmartContract:
      const h = ro(t), u = ro(t, 4, 1e5);
      return dy(h, u);
    case Be.VersionedSmartContract: {
      const k = t.readUInt8Enum(th, (tt) => {
        throw new Error(`Cannot recognize ClarityVersion: ${tt}`);
      }), I = ro(t), M = ro(t, 4, 1e5);
      return dy(I, M, k);
    }
    case Be.PoisonMicroblock:
      return L6();
    case Be.Coinbase: {
      const k = t.readBytes(Bi);
      return fy(k);
    }
    case Be.CoinbaseToAltRecipient: {
      const k = t.readBytes(Bi), I = oo(t);
      return fy(k, I);
    }
    case Be.NakamotoCoinbase: {
      const k = t.readBytes(Bi), I = oo(t), M = t.readBytes(Qf);
      return C6(k, I, M);
    }
    case Be.TenureChange:
      const g = Pe(t.readBytes(20)), b = Pe(t.readBytes(20)), v = Pe(t.readBytes(20)), y = Pe(t.readBytes(32)), E = t.readUInt32BE(), U = t.readUInt8Enum(sh, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), F = Pe(t.readBytes(20));
      return T6(g, b, v, y, E, U, F);
  }
}
class Qu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class vi extends Qu {
  constructor(e) {
    super(e);
  }
}
class Vr extends Qu {
  constructor(e) {
    super(e);
  }
}
class mu extends Qu {
  constructor(e) {
    super(e);
  }
}
class Ci extends Qu {
  constructor(e) {
    super(e);
  }
}
var go;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(go || (go = {}));
function ih(t) {
  return M1(Pe(t.readBytes(Zu)));
}
function $a(t, e) {
  return {
    pubKeyEncoding: t,
    type: Kt.TransactionAuthField,
    contents: e
  };
}
function B6(t) {
  const e = t.readUInt8Enum(go, (n) => {
    throw new Vr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case go.PublicKeyCompressed:
      return $a(kn.Compressed, oh(t));
    case go.PublicKeyUncompressed:
      return $a(kn.Uncompressed, v6(oh(t).data));
    case go.SignatureCompressed:
      return $a(kn.Compressed, ih(t));
    case go.SignatureUncompressed:
      return $a(kn.Uncompressed, ih(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function kp(t) {
  return wn(t.data);
}
function M6(t) {
  const e = [];
  switch (t.contents.type) {
    case Kt.PublicKey:
      e.push(t.pubKeyEncoding === kn.Compressed ? go.PublicKeyCompressed : go.PublicKeyUncompressed), e.push(yu(x6(t.contents.data)));
      break;
    case Kt.MessageSignature:
      e.push(t.pubKeyEncoding === kn.Compressed ? go.SignatureCompressed : go.SignatureUncompressed), e.push(kp(t.contents));
      break;
  }
  return Dn(e);
}
function qo(t) {
  switch (t.type) {
    case Kt.Address:
      return qc(t);
    case Kt.Principal:
      return X1(t);
    case Kt.LengthPrefixedString:
      return Ka(t);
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
  if ((e === ln.SerializeP2PKH || e === ln.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === ln.SerializeP2WPKH || e === ln.SerializeP2WSH || e === ln.SerializeP2WSHNonSequential) && !r.every(ec))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case ln.SerializeP2PKH:
      return bc(t, tI(r[0].data));
    case ln.SerializeP2WPKH:
      return bc(t, eI(r[0].data));
    case ln.SerializeP2SH:
    case ln.SerializeP2SHNonSequential:
      return bc(t, nI(n, r.map(yu)));
    case ln.SerializeP2WSH:
    case ln.SerializeP2WSHNonSequential:
      return bc(t, rI(n, r.map(yu)));
  }
}
function qc(t) {
  const e = [];
  return e.push(wn(Kc(t.version, 1))), e.push(wn(t.hash160)), Dn(e);
}
function Xa(t) {
  const e = qu(Pe(t.readBytes(1))), n = Pe(t.readBytes(20));
  return { type: Kt.Address, version: e, hash160: n };
}
function X1(t) {
  const e = [];
  return e.push(t.prefix), e.push(qc(t.address)), t.prefix === Gi.Contract && e.push(Ka(t.contractName)), Dn(e);
}
function P6(t) {
  const e = t.readUInt8Enum(Gi, (s) => {
    throw new Vr(`Unexpected Principal payload type: ${s}`);
  }), n = Xa(t);
  if (e === Gi.Standard)
    return { type: Kt.Principal, prefix: e, address: n };
  const r = ro(t);
  return {
    type: Kt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ka(t) {
  const e = [], n = tc(t.content), r = n.byteLength;
  return e.push(wn(Kc(r, t.lengthPrefixBytes))), e.push(n), Dn(e);
}
function ro(t, e, n) {
  e = e || 1;
  const r = qu(Pe(t.readBytes(e))), s = yp(t.readBytes(r));
  return si(s, e, n ?? 128);
}
function H6(t) {
  return si(t, 4, 1e5);
}
function hy(t) {
  if (t && Q1(t, hu))
    throw new Error(`Memo exceeds maximum length of ${hu} bytes`);
  return { type: Kt.MemoString, content: t };
}
function U6(t) {
  const e = [], n = tc(t.content), r = Q6(Pe(n), hu * 2);
  return e.push(wn(r)), Dn(e);
}
function K1(t) {
  let e = yp(t.readBytes(hu));
  return e = e.replace(/\u0000*$/, ""), { type: Kt.MemoString, content: e };
}
function Y1(t) {
  const e = [];
  return e.push(qc(t.address)), e.push(Ka(t.contractName)), e.push(Ka(t.assetName)), Dn(e);
}
function ah(t) {
  return {
    type: Kt.AssetInfo,
    address: Xa(t),
    contractName: ro(t),
    assetName: ro(t)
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
  n.push(wn(Kc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(qo(r));
  return Dn(n);
}
function q1(t, e, n) {
  const r = qu(Pe(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Kt.Address:
        s.push(Xa(t));
        break;
      case Kt.LengthPrefixedString:
        s.push(ro(t));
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
  if (e.push(t.conditionType), e.push(X1(t.principal)), (t.conditionType === pr.Fungible || t.conditionType === pr.NonFungible) && e.push(Y1(t.assetInfo)), t.conditionType === pr.NonFungible && e.push(Nn(t.assetName)), e.push(t.conditionCode), t.conditionType === pr.STX || t.conditionType === pr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new vi("The post-condition amount may not be larger than 8 bytes");
    e.push(ri(t.amount, !1, 8));
  }
  return Dn(e);
}
function O6(t) {
  const e = t.readUInt8Enum(pr, (i) => {
    throw new Vr(`Could not read ${i} as PostConditionType`);
  }), n = P6(t);
  let r, s, o;
  switch (e) {
    case pr.STX:
      return r = t.readUInt8Enum(Va, (c) => {
        throw new Vr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Pe(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case pr.Fungible:
      return s = ah(t), r = t.readUInt8Enum(Va, (c) => {
        throw new Vr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Pe(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case pr.NonFungible:
      s = ah(t);
      const i = oo(t);
      return r = t.readUInt8Enum(eh, (c) => {
        throw new Vr(`Could not read ${c} as FungibleConditionCode`);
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
function Fo(t, e) {
  return Dn([t, e]);
}
function D6(t) {
  return new Uint8Array([t.type]);
}
function F6(t) {
  return t.type === xt.OptionalNone ? new Uint8Array([t.type]) : Fo(t.type, Nn(t.value));
}
function j6(t) {
  const e = new Uint8Array(4);
  return Vi(e, t.buffer.length, 0), Fo(t.type, Wu(e, t.buffer));
}
function R6(t) {
  const e = gp(W5(t.value, BigInt(d8)), $1);
  return Fo(t.type, e);
}
function z6(t) {
  const e = gp(t.value, $1);
  return Fo(t.type, e);
}
function V6(t) {
  return Fo(t.type, qc(t.address));
}
function G6(t) {
  return Fo(t.type, Wu(qc(t.address), Ka(t.contractName)));
}
function X6(t) {
  return Fo(t.type, Nn(t.value));
}
function K6(t) {
  const e = [], n = new Uint8Array(4);
  Vi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Nn(r);
    e.push(s);
  }
  return Fo(t.type, Dn(e));
}
function Y6(t) {
  const e = [], n = new Uint8Array(4);
  Vi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = si(s);
    e.push(Ka(o));
    const i = Nn(t.data[s]);
    e.push(i);
  }
  return Fo(t.type, Dn(e));
}
function Z1(t, e) {
  const n = [], r = e == "ascii" ? A1(t.data) : tc(t.data), s = new Uint8Array(4);
  return Vi(s, r.length, 0), n.push(s), n.push(r), Fo(t.type, Dn(n));
}
function q6(t) {
  return Z1(t, "ascii");
}
function W6(t) {
  return Z1(t, "utf8");
}
function Nn(t) {
  switch (t.type) {
    case xt.BoolTrue:
    case xt.BoolFalse:
      return D6(t);
    case xt.OptionalNone:
    case xt.OptionalSome:
      return F6(t);
    case xt.Buffer:
      return j6(t);
    case xt.UInt:
      return z6(t);
    case xt.Int:
      return R6(t);
    case xt.PrincipalStandard:
      return V6(t);
    case xt.PrincipalContract:
      return G6(t);
    case xt.ResponseOk:
    case xt.ResponseErr:
      return X6(t);
    case xt.List:
      return K6(t);
    case xt.Tuple:
      return Y6(t);
    case xt.StringASCII:
      return q6(t);
    case xt.StringUTF8:
      return W6(t);
    default:
      throw new vi("Unable to serialize. Invalid Clarity Value.");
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
class Ec {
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
    const n = this.readBytes(e).slice().reverse(), r = Pe(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Pe(n);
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
function oo(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new Ec(wn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new Ec(t) : e = t;
  switch (e.readUInt8Enum(xt, (r) => {
    throw new Vr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case xt.Int:
      return p6(e.readBytes(16));
    case xt.UInt:
      return Yn(e.readBytes(16));
    case xt.Buffer:
      const r = e.readUInt32BE();
      return vp(e.readBytes(r));
    case xt.BoolTrue:
      return O1();
    case xt.BoolFalse:
      return D1();
    case xt.PrincipalStandard:
      const s = Xa(e);
      return u6(s);
    case xt.PrincipalContract:
      const o = Xa(e), i = ro(e);
      return U1(o, i);
    case xt.ResponseOk:
      return y6(oo(e));
    case xt.ResponseErr:
      return g6(oo(e));
    case xt.OptionalNone:
      return F1();
    case xt.OptionalSome:
      return j1(oo(e));
    case xt.List:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(oo(e));
      return R1(a);
    case xt.Tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = ro(e).content;
        if (E === void 0)
          throw new Vr('"content" is undefined');
        h[E] = oo(e);
      }
      return Ir(h);
    case xt.StringASCII:
      const u = e.readUInt32BE(), g = t8(e.readBytes(u));
      return We(g);
    case xt.StringUTF8:
      const b = e.readUInt32BE(), v = yp(e.readBytes(b));
      return m6(v);
    default:
      throw new Vr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const J6 = (t) => t.length % 2 == 0 ? t : `0${t}`, Q6 = (t, e) => t.padEnd(e, "0"), Q1 = (t, e) => t ? tc(t).length > e : !1;
function ch(t) {
  return gb(t);
}
const Hc = (t) => C8(xp(t)), Ip = (t) => Pe(i6(t)), tI = (t) => Pe(Hc(t)), eI = (t) => {
  const e = Hc(t), n = Wu(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Hc(n);
  return Pe(r);
}, nI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Dn(n), s = Hc(r);
  return Pe(s);
}, rI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Dn(n), s = xp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Dn(o), c = Hc(i);
  return Pe(c);
};
function oI(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function t2(t) {
  const e = Nn(t);
  return `0x${Pe(e)}`;
}
function sI(t) {
  return oo(t);
}
const Ca = (t) => {
  try {
    return Zi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function Lp() {
  return {
    type: Kt.MessageSignature,
    data: Pe(new Uint8Array(Zu))
  };
}
function e2(t, e, n, r) {
  const s = Ap(0, t, 1, [Ga(e)]).hash160, o = ec(Ga(e)) ? kn.Compressed : kn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: fr(n, !1),
    fee: fr(r, !1),
    keyEncoding: o,
    signature: Lp()
  };
}
function Uc(t) {
  return "signature" in t;
}
function gy(t) {
  return t === ln.SerializeP2SH || t === ln.SerializeP2WSH;
}
function iI(t) {
  return t === ln.SerializeP2SHNonSequential || t === ln.SerializeP2WSHNonSequential;
}
function yy(t) {
  const e = ch(t);
  return e.nonce = 0, e.fee = 0, Uc(e) ? e.signature = Lp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function aI(t) {
  const e = [
    t.hashMode,
    wn(t.signer),
    ri(t.nonce, !1, 8),
    ri(t.fee, !1, 8),
    t.keyEncoding,
    kp(t.signature)
  ];
  return Dn(e);
}
function cI(t) {
  const e = [
    t.hashMode,
    wn(t.signer),
    ri(t.nonce, !1, 8),
    ri(t.fee, !1, 8)
  ], n = Ep(t.fields);
  e.push($p(n));
  const r = new Uint8Array(2);
  return s8(r, t.signaturesRequired, 0), e.push(r), Dn(e);
}
function lI(t, e) {
  const n = Pe(e.readBytes(20)), r = BigInt(`0x${Pe(e.readBytes(8))}`), s = BigInt(`0x${Pe(e.readBytes(8))}`), o = e.readUInt8Enum(kn, (c) => {
    throw new Vr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === ln.SerializeP2WPKH && o != kn.Compressed)
    throw new Vr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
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
  const n = Pe(e.readBytes(20)), r = BigInt("0x" + Pe(e.readBytes(8))), s = BigInt("0x" + Pe(e.readBytes(8))), o = q1(e, Kt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Kt.PublicKey:
        ec(d.contents) || (i = !0);
        break;
      case Kt.MessageSignature:
        if (d.pubKeyEncoding === kn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Ci("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === ln.SerializeP2WSH || t === ln.SerializeP2WSHNonSequential))
    throw new Ci("Uncompressed keys are not allowed in this hash mode");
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
  return Uc(t) ? aI(t) : cI(t);
}
function Hd(t) {
  const e = t.readUInt8Enum(ln, (n) => {
    throw new Vr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === ln.SerializeP2PKH || e === ln.SerializeP2WPKH ? lI(e, t) : uI(e, t);
}
function n2(t, e, n, r) {
  const o = t + Pe(new Uint8Array([e])) + Pe(ri(n, !1, 8)) + Pe(ri(r, !1, 8));
  if (wn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ip(wn(o));
}
function r2(t, e, n) {
  const r = 33 + Zu, s = ec(e) ? kn.Compressed : kn.Uncompressed, o = t + J6(s.toString(16)) + n.data, i = wn(o);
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
  const i = n2(t, e, n, r), c = Ga(w6(i, o, s)), a = r2(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function fI() {
  const t = e2(ln.SerializeP2PKH, "", 0, 0);
  return t.signer = _6().hash160, t.keyEncoding = kn.Compressed, t.signature = Lp(), t;
}
function my(t, e, n) {
  return Uc(t) ? hI(t, e, n) : pI(t, e, n);
}
function hI(t, e, n) {
  const { pubKey: r, nextSigHash: s } = o2(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = Ap(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new Ci(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function pI(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Kt.PublicKey:
        ec(a.contents) || (o = !0), r.push(a.contents);
        break;
      case Kt.MessageSignature:
        a.pubKeyEncoding === kn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = o2(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (gy(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new Ci("Too many signatures");
        break;
    }
  if (gy(t.hashMode) && i !== t.signaturesRequired || iI(t.hashMode) && i < t.signaturesRequired)
    throw new Ci("Incorrect number of signatures");
  if (o && (t.hashMode === ln.SerializeP2WSH || t.hashMode === ln.SerializeP2WSHNonSequential))
    throw new Ci("Uncompressed keys are not allowed in this hash mode");
  const c = Ap(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Ci(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function s2(t) {
  return {
    authType: Mn.Standard,
    spendingCondition: t
  };
}
function i2(t, e) {
  return {
    authType: Mn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || e2(ln.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function wy(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Mn.Standard:
        return s2(yy(t.spendingCondition));
      case Mn.Sponsored:
        return i2(yy(t.spendingCondition), fI());
      default:
        throw new mu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function gI(t, e) {
  switch (t.authType) {
    case Mn.Standard:
      return my(t.spendingCondition, e, Mn.Standard);
    case Mn.Sponsored:
      return my(t.spendingCondition, e, Mn.Standard);
    default:
      throw new mu("Invalid origin auth type");
  }
}
function yI(t, e) {
  switch (t.authType) {
    case Mn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: fr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case Mn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: fr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function mI(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: fr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function wI(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: fr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function bI(t, e) {
  const n = {
    ...e,
    nonce: fr(e.nonce, !1),
    fee: fr(e.fee, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function SI(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Mn.Standard:
      e.push(Pd(t.spendingCondition));
      break;
    case Mn.Sponsored:
      e.push(Pd(t.spendingCondition)), e.push(Pd(t.sponsorSpendingCondition));
      break;
  }
  return Dn(e);
}
function xI(t) {
  const e = t.readUInt8Enum(Mn, (r) => {
    throw new Vr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Mn.Standard:
      return n = Hd(t), s2(n);
    case Mn.Sponsored:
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
    amount: fr(n, !1)
  };
}
class kI {
  constructor(e, n, r, s, o, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: fr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? l8, this.postConditionMode = o ?? oi.Deny, this.postConditions = s ?? Ep([]), i)
      this.anchorMode = p8(i);
    else
      switch (r.payloadType) {
        case Be.Coinbase:
        case Be.CoinbaseToAltRecipient:
        case Be.NakamotoCoinbase:
        case Be.PoisonMicroblock:
        case Be.TenureChange:
          this.anchorMode = Ar.OnChainOnly;
          break;
        case Be.ContractCall:
        case Be.SmartContract:
        case Be.VersionedSmartContract:
        case Be.TokenTransfer:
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
    return this.signAndAppend(this.auth.spendingCondition, e, Mn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === Mn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, Mn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = this.auth.spendingCondition;
    if (n && !Uc(n)) {
      const r = ec(e);
      n.fields.push($a(r ? kn.Compressed : kn.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = dI(n, r, e.fee, e.nonce, s);
    return Uc(e) ? e.signature = o : e.fields.push($a(s.data.byteLength === E1 ? kn.Compressed : kn.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return Ip(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Mn.Sponsored)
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
    if (this.auth.authType != Mn.Sponsored)
      throw new mu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = wI(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new vi('"version" is undefined');
    if (this.chainId === void 0)
      throw new vi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new vi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new vi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new vi('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Vi(n, this.chainId, 0), e.push(n), e.push(SI(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push($p(this.postConditions)), e.push(G1(this.payload)), Dn(e);
  }
}
function ki(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new Ec(wn(t.slice(2))) : e = new Ec(wn(t)) : t instanceof Uint8Array ? e = new Ec(t) : e = t;
  const n = e.readUInt8Enum(pu, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = xI(e), o = e.readUInt8Enum(Ar, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(oi, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = q1(e, Kt.PostCondition), a = N6(e);
  return new kI(n, s, a, c, i, o, r);
}
function AI(t, e, n) {
  return vI(_1(t), e, n);
}
const EI = f6, $c = Yn, $I = vp;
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
], td = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), ea = () => {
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
}, l2 = (t) => t ? c2(ea()).some(
  (e) => {
    var n;
    return e.id === t && (td(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, u2 = () => {
  if (typeof window > "u")
    return;
  const t = ea(), e = c2(t).filter(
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
  const e = ea(), n = ts(e, t) ?? (e === window ? void 0 : ts(window, t)) ?? Fu(t);
  if (n)
    return n;
  if (td(t) || l2(t))
    return u2();
}, Ws = (t, e) => {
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
const ed = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Fr = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, _I = (t) => {
  const e = Fr(t);
  if (!e)
    return null;
  const n = ed(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, PI = (t) => {
  const e = Fr(t);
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
}, mo = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, HI = (t) => typeof t == "string" ? ed(t) : a2(Nn(t)), UI = (t) => typeof t == "string" ? ed(t) : a2(W1(t)), OI = (t) => t === oi.Allow ? "allow" : "deny", Oc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return Ca(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = Oc(s, e + 1);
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
    const o = Oc(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && Ca(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Ca(n.testnet) ? n.testnet.trim() : null;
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
}, Xi = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Fr(n == null ? void 0 : n.message) ?? Fr(e.message) ?? Fr(e.error) ?? Fr(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, Ya = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Xi(e);
    if (e.status === "error")
      throw Xi(e.result ?? e);
  }
  return t;
}, uh = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Ya(r);
  } catch (r) {
    throw Xi(r);
  }
}, Tp = () => u2(), Np = () => {
  if (typeof window > "u")
    return;
  const t = ea();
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
  const e = ea();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ts(e, n) ?? (e === window ? void 0 : ts(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Ta = (t) => {
  var r, s;
  const e = ns();
  if (td(e) || l2(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ea() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === Tp();
}, Ud = (t) => {
  const e = PI(t);
  if (!e)
    return null;
  try {
    const n = ki(e).txid();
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
      txRaw: n ? Fr(t) ?? void 0 : void 0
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
      o = Fr(s[c]);
      break;
    }
  const i = Fr(s.txId) || Fr(s.txid) || Fr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Fr(s.txRaw) ?? void 0
    };
  for (const c of by) {
    const a = Ud(s[c]);
    if (a)
      return {
        ...s,
        txId: a,
        txid: a,
        txRaw: Fr(s[c]) ?? void 0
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
}, Ic = (t) => {
  const e = bu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, DI = (t) => {
  const e = bu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, FI = (t) => ({
  ...t,
  fee: mo(t.fee),
  nonce: mo(t.nonce),
  sponsored: t.sponsored === !0
}), jI = (t) => ({
  ...t,
  fee: mo(t.fee),
  nonce: mo(t.nonce),
  sponsored: t.sponsored === !0
}), d2 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => UI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => HI(n)),
    network: wu(t.network),
    address: t.stxAddress,
    fee: mo(t.fee),
    nonce: mo(t.nonce),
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
  amount: mo(t.amount) ?? "0",
  memo: t.memo,
  network: wu(t.network),
  address: t.stxAddress,
  fee: mo(t.fee),
  nonce: mo(t.nonce),
  sponsored: t.sponsored ?? !1
}), f2 = "WALLET_ADDRESS_MISMATCH";
let vy = 9e4;
const zI = 45e3;
let Lc = null;
const dh = (t) => {
  t && (Lc = { address: t, at: Date.now() });
}, VI = () => {
  Lc = null;
}, GI = () => Lc && Date.now() - Lc.at <= zI ? Lc.address : null, XI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, KI = async (t) => {
  VI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Ya(await t.request("wallet_connect")), n = Oc(e);
  return dh(n), n;
}, h2 = async (t, e, n, r) => {
  try {
    return Ya(await t.request(e, n));
  } catch (s) {
    const o = Xi(s);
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
      return Ya(await t.request(e, n));
    } catch (c) {
      throw Xi(c);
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
    return Ws(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  Ws(n, "account-read");
  try {
    const a = Ya(
      await YI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Oc(a), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (a) {
    if (Cp(a))
      throw Xi(a);
    Ws(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (o)
    return dh(o), r(o, "wallet_getAccount");
  let i;
  Ws(n, "account-reconnect");
  try {
    i = Ya(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Xi(a);
  }
  const c = Oc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return dh(c), r(c, "wallet_connect");
}, qI = async (t, e) => {
  if (!Ta(t)) {
    Ws(e.onProgress, "signing-request");
    const a = await uh(
      t,
      "stx_callContract",
      d2(e)
    );
    return Ic(a);
  }
  const n = Tp();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var h;
    s = await p2(n, e.stxAddress, e.onProgress), r = "stx_callContract", Ws(e.onProgress, "signing-request");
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
    return Ic(d);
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
  if (!Ta(t)) {
    const o = await uh(
      t,
      "stx_transferStx",
      xy(e)
    );
    return Ic(o);
  }
  const n = Np();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await uh(
      n,
      "stx_transferStx",
      xy(e)
    );
    return Ic(o);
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
      amount: mo(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: mo(e.fee) } : {}
    },
    e.stxAddress
  );
  return Ic(s);
}, ZI = () => ns(), Bp = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = ns(), e = t ? NI(t) : void 0;
  if (e)
    return e;
  const n = ea() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, JI = (t, e) => {
  const n = Bp(), r = FI(t);
  return Ws(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Ws(t.onProgress, "legacy-request"), Jg(r, e)) : void qI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (lh(s) && !Ta(n)) {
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
  if (Ta(n) && !Np()) {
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
    if (lh(s) && Ta(n)) {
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
    if (lh(s) && !Ta(n)) {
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
function To(t, e) {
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
const zs = /* @__PURE__ */ Uint32Array.from([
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
]), Vs = /* @__PURE__ */ new Uint32Array(64);
class yL extends pL {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = zs[0] | 0, this.B = zs[1] | 0, this.C = zs[2] | 0, this.D = zs[3] | 0, this.E = zs[4] | 0, this.F = zs[5] | 0, this.G = zs[6] | 0, this.H = zs[7] | 0;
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
      Vs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Vs[u - 15], b = Vs[u - 2], v = To(g, 7) ^ To(g, 18) ^ g >>> 3, y = To(b, 17) ^ To(b, 19) ^ b >>> 10;
      Vs[u] = y + Vs[u - 7] + v + Vs[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = To(c, 6) ^ To(c, 11) ^ To(c, 25), b = h + g + fL(c, a, d) + gL[u] + Vs[u] | 0, y = (To(r, 2) ^ To(r, 13) ^ To(r, 22)) + hL(r, s, o) | 0;
      h = d, d = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + y | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, d, h);
  }
  roundClean() {
    fh(Vs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), fh(this.buffer);
  }
}
const mL = /* @__PURE__ */ uL(() => new yL()), m2 = mL, wL = "xtrata.xyz/radio/listening-wallet", bL = "Link a temporary listening wallet for pay-per-play; no spending permission", Er = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && Ca(t), SL = (t) => ({
  domain: Ir({ name: We(wL), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({
    purpose: We(bL),
    main: We(t.main),
    listening: We(t.listening),
    issued: Yn(t.issued)
  })
}), Ty = 1000000n, Jo = 1000000n, Su = 50n, xn = 3000n, so = 300n, hc = 3000n, xL = 50000n, vL = 300n, kL = 200n, rd = 15000n, Vn = (t) => t + Su;
function uo(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Ty}.${(n % Ty).toString().padStart(6, "0")}`;
}
function Fd(t, e = so) {
  return t <= xn ? 0 : Number((t - xn) / Vn(e));
}
function jd(t, e = 0n) {
  const n = Jo - t - e;
  return n > 0n ? n : 0n;
}
function AL(t, e = so) {
  return t > Jo ? "over" : t < xn + Vn(e) ? "empty" : t < xL ? "low" : "ok";
}
const w2 = 10000n, Mp = 1000000n, xu = 3000n, EL = (t, e) => `${t}#gift=${e}`, $L = 100, pc = (t, e = so) => t <= xn ? 0 : Number((t - xn) / Vn(e)), Ny = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), _p = "xtrata.xyz/radio/gifts", By = 40, IL = "Create an Xtrata radio gift player", Kl = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), LL = /^[^\u0000-\u001f\u007f<>]+$/u;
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
const A2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", zd = 3, RL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", zL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", _y = 1, [hh, E2] = A2.split("."), to = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function ph(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function VL(t) {
  return to(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function ti(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function $2(t, e = []) {
  const n = await ti(`/v2/contracts/call-read/${hh}/${E2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: hh, arguments: e.map((r) => "0x" + to(Nn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Rr(oo(n.result));
}
async function GL() {
  const t = await ti(`/v2/contracts/source/${hh}/${E2}?proof=0`);
  if (typeof t.source != "string" || await VL(t.source) !== DL) throw Error("Deployed source does not match the tested helper.");
  if (jL(await $2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function I2(t) {
  return t.startsWith("SP") && Ca(t) && !t.includes(".");
}
async function XL(t) {
  var r;
  if (!I2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await ti(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await ti(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function KL(t) {
  const e = await ti(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function YL(t, e) {
  var s, o;
  const n = await $2("get-owner", [$c(t), $c(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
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
  const e = ki(ph(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || Ea(bc(gu.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || Ea(r.contractAddress) + "." + r.contractName.content !== A2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || to(Nn(r.functionArgs[0])) !== to(Nn($c(t.core))) || to(Nn(r.functionArgs[1])) !== to(Nn($c(t.song))) || to(Nn(r.functionArgs[2])) !== to(Nn($I(ph(t.id)))) || t.amount !== "50" || e.postConditionMode !== oi.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Va.Equal || o.principal.prefix !== 2 || Ea(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || Ea(r.contractAddress) + "." + r.contractName.content !== RL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || to(Nn(r.functionArgs[0])) !== to(Nn($c(t.song))) || typeof t.liked != "boolean" || to(Nn(r.functionArgs[1])) !== to(Nn(EI(t.liked))) || t.amount !== "0" || e.postConditionMode !== oi.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Rr(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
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
        for (const b of g.rows) h.add(b);
        for (const b of g.sent) c.set(b.txId, b);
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
    const b = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: b, kind: "gift", to: r.payer, at: g } : Er(u.sender) && b >= L2 ? { sender: u.sender, left: b, kind: "deposit", to: u.sender, at: g } : { sender: u.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((u, g) => u + g.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && Er(u.recipient) && u.amount > 0n).sort(Py), c = i.reduce((u, g) => u + g.amount, 0n), a = o - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, g) => {
    let b = g;
    for (const v of u) {
      if (b <= 0n) break;
      const y = v.left < b ? v.left : b;
      v.left -= y, b -= y;
    }
    return b;
  };
  for (const u of i) {
    const g = d(s.filter((b) => b.to === u.recipient || !!t.chosen && u.recipient === t.chosen && b.kind === "deposit"), u.amount);
    g > 0n && d(s, g);
  }
  if (d(s, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, g) => u + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const g = `${u.kind}:${u.to ?? ""}`, b = h.get(g);
    b ? (b.amount += u.left, b.newest = Math.max(b.newest, u.at)) : h.set(g, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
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
const ha = 1500n, Yl = [100, 250, 500], iC = (t, e) => BigInt(t) * Vn(e), pa = ["prepared", "signed", "unknown", "pending"], aC = 30 * 6e4, ku = 6e4, ga = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, cC = 3e3, Au = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Vd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function lC(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, a = null, d = null, h = !1, u = !1, g = !1, b = null, v = !1, y = "", E = "", U = 0, F, k = null, I, M = [], tt, it = -1 / 0;
  const nt = /* @__PURE__ */ new Set();
  let j = null, S = !1, N = 0, Y = null, P = null, ot = !1, Q = null, Yt = !1, Ut = null, rt = !1, C = !1, B = !1, yt = !1, wt = !1, Ot = 0, jt = null, Vt = Promise.resolve();
  const At = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? so.toString()), gt = (x) => !!o && !(o.features ?? []).includes(x), $t = (x, L) => `xtrata.ppp.v1.${x}:${L}`, pe = "xtrata.ppp.v1.as-main", K = () => {
    if (t.main()) return;
    const x = t.store.get(pe);
    return x && Er(x) ? x : void 0;
  }, A = () => t.main() ?? K(), _ = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const L = JSON.parse(t.store.get($t("entries", x)) || "[]");
      return Array.isArray(L) ? L : [];
    } catch {
      return [];
    }
  }, H = (x) => {
    const L = [x, ..._(x.address).filter((m) => !(m.txid === x.txid && m.kind === x.kind))].slice(0, 200);
    t.store.set($t("entries", x.address), JSON.stringify(L));
  }, J = (x = o == null ? void 0 : o.address) => !!x && t.store.get($t("on", x)) !== "0", at = (x) => {
    o != null && o.address && t.store.set($t("on", o.address), x ? "1" : "0");
  }, bt = () => _().filter((x) => pa.includes(x.status)), It = () => ce() ? [...bt(), ..._(ue()).filter((x) => pa.includes(x.status))] : bt(), ct = () => et(o == null ? void 0 : o.address), et = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(t.store.get($t("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, Dt = (x, L = o == null ? void 0 : o.address) => {
    L && t.store.set($t("deposit", L), JSON.stringify(x));
  };
  let qt = null;
  const Ke = (x = ku) => {
    const L = t.now();
    qt = { since: qt && L < qt.until ? qt.since : L, until: Math.max((qt == null ? void 0 : qt.until) ?? 0, L + x) };
  }, ae = () => !!qt && t.now() < qt.until && (i === void 0 || i < xn + Vn(At())), me = () => !!ct() || ae(), ue = () => gt("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ce = () => !!(o != null && o.address) && ue() !== o.address, ge = () => ce() ? a && a.for === ue() ? a.value : void 0 : i, en = () => gt("likeFee") ? kL : vL, D = (x) => x !== void 0 && x < xn + en(), V = () => bt().filter((x) => t.now() - x.created > aC && nt.has(x.txid)), Z = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!A() || r === A() && !e.allowed), R = () => Z() && !(o != null && o.linked), lt = () => {
    const x = A();
    return !R() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, kt = (x) => $t("return-to", x), Ht = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const L = t.store.get(kt(x));
    return L && Er(L) && L !== x ? L : void 0;
  }, we = (x = o == null ? void 0 : o.address) => j && j.for === x ? j.res : null;
  function ye() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = Ht();
    if (x) return { to: x, kind: "chosen" };
    const L = we();
    if (L != null && L.ok && L.funder) return { to: L.funder, kind: "funder" };
  }
  const vt = (x) => $t("gift", x);
  function xe() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((Q == null ? void 0 : Q.for) === x) return Q.info;
    try {
      const L = JSON.parse(t.store.get(vt(x)) || "null");
      return L && typeof L.returnTo == "string" && typeof L.treasury == "string" ? L : null;
    } catch {
      return null;
    }
  }
  const Jt = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Qt = null, le = null, An = !1;
  const tr = (x) => $t("award-claim", x), T = (x) => $t("award-send", x), q = (x) => {
    try {
      const L = JSON.parse(t.store.get(T(x)) || "null");
      return L && typeof L.txid == "string" && t.now() - L.at < 2 * 36e5 ? L : null;
    } catch {
      return null;
    }
  }, st = (x) => $t("sent", x), W = (x) => {
    try {
      const L = JSON.parse(t.store.get(st(x)) || "{}");
      return Object.fromEntries(Object.entries(L && typeof L == "object" ? L : {}).filter(([m, $]) => /^\d+$/.test(m) && $ && typeof $.txid == "string" && typeof $.to == "string" && t.now() - Number($.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, ut = (x) => {
    try {
      const L = JSON.parse(t.store.get(tr(x)) || "null");
      return L && typeof L.txid == "string" && t.now() - L.at < 2 * 36e5 ? L : null;
    } catch {
      return null;
    }
  };
  async function mt(x = !1) {
    var Et;
    const L = Jt();
    if (!L || !t.awardStatus || An) return;
    const m = (Qt == null ? void 0 : Qt.for) === L ? Qt : null, $ = m == null ? void 0 : m.view.state, G = $ === "not-a-player" && ((Et = xe()) == null ? void 0 : Et.drop) === "players", z = m ? G ? 2e4 : $ === "off" || $ === "not-a-player" ? 30 * 6e4 : ut(L) || q(L) ? 2e4 : $ === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(m && !x && t.now() - m.at < z)) {
      An = !0;
      try {
        const ht = await t.awardStatus(L);
        if (Qt = { for: L, view: ht, at: t.now() }, ht.state === "claimed" && t.store.set(tr(L), ""), ht.state === "claimed" && ht.holds === !1 && t.store.set(T(L), ""), ht.state === "ready" && t.awardName && (le == null ? void 0 : le.for) !== L)
          try {
            le = { for: L, name: await t.awardName(L), at: t.now() };
          } catch {
            le = { for: L, name: void 0, at: t.now() };
          }
      } catch {
        Qt = { for: L, view: m && m.view.state !== "off" && m.view.state !== "not-a-player" ? { ...m.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        An = !1;
      }
    }
  }
  function Wt() {
    const x = Jt();
    if (!x || (Qt == null ? void 0 : Qt.for) !== x) return null;
    const L = Qt.view;
    if (L.state === "off" || L.state === "not-a-player") return null;
    const m = L.state === "claimed" ? null : ut(x), $ = L.state === "claimed" && L.holds !== !1 ? q(x) : null;
    return { ...L, ...(le == null ? void 0 : le.for) === x ? { name: le.name } : {}, ...m ? { claimTx: m.txid } : {}, ...$ ? { sendTx: $.txid } : {} };
  }
  async function Rt() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x || !t.giftInfo || !((G = e == null ? void 0 : e.gifts) != null && G.enabled) || Yt) return;
    const L = (Q == null ? void 0 : Q.for) === x ? Q : null, m = L ? L.ok ? L.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (L && t.now() - L.at < m) return;
    Yt = !0;
    const $ = xe();
    try {
      const z = await t.giftInfo(x);
      Q = { for: x, info: z, ok: !0, at: t.now() }, t.store.set(vt(x), JSON.stringify(z));
    } catch {
      Q = { for: x, info: $, ok: !1, at: t.now() };
    } finally {
      Yt = !1;
    }
  }
  const oe = (x) => x.reduce((L, m) => pa.includes(m.status) ? L + BigInt(m.amount || "0") + BigInt(m.fee || "0") : L, 0n), se = () => oe(_());
  function be() {
    if (i === void 0) return 0;
    if (_e()) {
      const L = ge() - oe(_(ue())) - BigInt(an.length) * Vn(At());
      return L > 0n ? Fd(L, At()) : 0;
    }
    const x = i - se() - BigInt(an.length) * Vn(At());
    return x > 0n ? Fd(x, At()) : 0;
  }
  function _e() {
    if (!ce() || gt("rootPlay") || i === void 0 || i >= xn + Vn(At())) return !1;
    const x = ge();
    return x !== void 0 && x - oe(_(ue())) >= xn + Vn(At());
  }
  const Re = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", je = "EMPTY — ADD STX TO PLAY";
  function pn() {
    if (!(e != null && e.here)) return null;
    const x = (L, m) => ({ reason: L, text: m });
    switch (Tr()) {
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
        return me() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", ce() ? Re : je);
      case "ready":
        return !J() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : B ? be() < 1 ? x("out", ce() ? Re : je) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const En = () => {
    var x;
    return !!(o != null && o.address) && ce() && !!((x = xe()) != null && x.player);
  };
  function Fn() {
    return En() ? { locked: !0, known: !0 } : null;
  }
  const hn = 3 * 6e4, jo = () => !!xe() && !!t.history && !(o != null && o.linked);
  async function Cr() {
    const x = o.address, L = xe(), { balance: m, nonce: $ } = await t.chain.account(x), G = await t.history(x, !0);
    if (!G.ok) return null;
    const z = Ht(), Et = oC({ self: x, balance: m, inbound: G.inbound, outgoing: G.outgoing, gift: { sender: L.treasury, payer: L.returnTo }, ...z ? { chosen: z } : {} });
    if (!Et.ok) return null;
    const ht = Et.parts.filter((Oe) => Oe.kind === "deposit"), Ft = z && ht.length ? [...Et.parts.filter((Oe) => Oe.kind !== "deposit"), { to: z, kind: "deposit", amount: ht.reduce((Oe, Te) => Oe + Te.amount, 0n), newest: Math.max(...ht.map((Oe) => Oe.newest)) }].sort((Oe, Te) => Oe.newest - Te.newest) : Et.parts, Gt = sC(Ft, hc);
    return { balance: m, nonce: $, parts: Ft, steps: Gt.steps, tooSmall: Gt.tooSmall.length };
  }
  const ai = () => rt ? { state: "unavailable" } : !Ut || t.now() - Ut.at > hn || i !== void 0 && i !== Ut.balance ? { state: "none" } : Ut.plan;
  function Tr() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const x = A();
    if (!R()) {
      if (!x) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : lt() ? "wrong-wallet" : o.state === "known" ? "locked" : !R() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > Jo && !o.backedUp ? "over" : i < xn + Vn(At()) ? _e() ? "ready" : "fund" : "ready" : "loading";
  }
  const nc = () => {
    var x, L, m, $, G;
    return {
      step: Tr(),
      busy: d,
      message: y,
      error: E,
      notice: xr(),
      gate: e,
      main: A(),
      mainConnected: !!t.main(),
      standIn: K(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: Wt(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((z) => z === "over" && (o != null && o.backedUp) ? "ok" : z)(AL(i, At())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Jo && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Fd(i, At()),
      allowance: i === void 0 ? Jo : jd(i, BigInt(((x = ct()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: J(),
      entries: _(),
      depositTxid: ((L = ct()) == null ? void 0 : L.txid) ?? F,
      depositPending: me(),
      arrival: me() ? { since: ((m = ct()) == null ? void 0 : m.at) ?? (qt == null ? void 0 : qt.since) ?? t.now(), graceMs: ku } : null,
      walletOutdated: gt("like"),
      canAnother: !!o && !gt("another"),
      canForget: !!o && !gt("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Q == null ? void 0 : Q.for) === o.address && Q.ok ? !!Q.info : null,
      linkedListening: tt && tt === A() ? M.map((z) => z.listening) : [],
      serverLinked: !!k && I === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: V().length,
      armed: yt,
      queued: an.length,
      solo: R(),
      returnTo: ($ = ye()) == null ? void 0 : $.to,
      returnToKind: (G = ye()) == null ? void 0 : G.kind,
      funderState: (() => {
        const z = we();
        return z ? z.ok ? z.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const z = we();
        return !!z && z.ok && z.distinct > 1;
      })(),
      walletCannotSolo: R() && gt("standalone"),
      walletCannotMulti: gt("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((z) => z !== A() && z !== (o == null ? void 0 : o.linked)),
      creditedTo: R() && (o != null && o.address) && (Y == null ? void 0 : Y.for) === o.address && Y.main ? Y.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get($t("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (P == null ? void 0 : P.for) === o.address && P.unused,
      gift: (() => {
        const z = xe();
        return z ? { player: z.player, from: z.from, source: z.source, amount: z.amount, ...z.drop !== void 0 ? { drop: z.drop } : {} } : null;
      })(),
      giftPlays: xe() ? be() : 0,
      albumFromMain: _e(),
      playCost: Vn(At()),
      giftStop: pn(),
      albumLock: Fn(),
      returnPlan: ai(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: gt("slots"),
      likeFunds: (() => {
        var ht;
        const z = ue();
        if (!z || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Et = ge();
        return { address: z, balance: Et, low: D(Et), album: ce(), pending: !!et(z), txid: (ht = et(z)) == null ? void 0 : ht.txid, main: A() };
      })()
    };
  }, xr = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", He = (x, L = "") => {
    y = x, E = L, t.changed();
  };
  async function bn(x, L) {
    if (!d) {
      d = x, E = "", t.changed();
      try {
        await L();
      } catch (m) {
        const $ = m instanceof Error ? m.message : String(m);
        E = /Cancelled in the listening wallet/.test($) ? "" : $, E || (y = "Not now. Nothing was signed.", wt = !0);
      } finally {
        d = null, await Br(!0);
      }
    }
  }
  const na = () => !!(e != null && e.enabled) && e.here && (R() || !!A() && e.allowed), Nr = () => na() && !lt(), O = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", re = () => {
    if (lt()) throw new Error(O());
  };
  async function Ge() {
    if (!na()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const Pn = (x) => {
    const L = A();
    return x.request("listening.status", L ? { main: L } : void 0);
  };
  async function is(x = !1) {
    o != null && o.address && (!x && t.now() - c < 3e4 || (i = await t.chain.balance(o.address), c = t.now(), await Yr(x)));
  }
  async function Yr(x = !1) {
    const L = ue();
    if (!(!ce() || !L || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (a == null ? void 0 : a.for) === L && t.now() - a.at < 3e4))
      try {
        a = { for: L, value: await t.chain.balance(L), at: t.now() };
      } catch {
      }
  }
  async function ra(x) {
    if ((tt !== x || t.now() - it >= 6e4) && (M = await t.links(x), tt = x, it = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const L = `${x}:${o.address}`;
    I === L && k || (k = M.find((m) => m.listening === o.address) ?? null, I = L);
  }
  async function rc() {
    const x = o == null ? void 0 : o.address;
    if (!R() || !x || o != null && o.linked || !t.funder || S || !i || i <= 0n) return;
    const L = we(x);
    if (L != null && L.ok && L.funder) return;
    const m = L != null && L.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, N - 1), 30 * 6e4);
    if (!(j && j.for === x && t.now() - j.at < m)) {
      S = !0;
      try {
        j = { for: x, res: await t.funder(x), at: t.now() };
      } catch {
        j = { for: x, res: { ok: !1 }, at: t.now() };
      } finally {
        S = !1;
      }
      N = j.res.ok ? 0 : N + 1;
    }
  }
  async function oa() {
    const x = o == null ? void 0 : o.address;
    if (!(!R() || !x || o != null && o.linked || !t.mainOf || ot) && !(Y && Y.for === x && (Y.ok || t.now() - Y.at < 6e4))) {
      ot = !0;
      try {
        Y = { for: x, main: await t.mainOf(x), ok: !0, at: t.now() };
      } catch {
        Y = { for: x, main: null, ok: !1, at: t.now() };
      } finally {
        ot = !1;
      }
    }
  }
  async function ci() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (P == null ? void 0 : P.for) === x) && t.store.get($t("created", x)) !== "1")
      try {
        P = { for: x, unused: await t.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function as() {
    var G;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let L, m = !1;
    const $ = /* @__PURE__ */ new Map();
    for (const z of It())
      try {
        const Et = await t.chain.transaction(z.txid);
        if (!Et) {
          if (nt.add(z.txid), t.now() - z.created > 15 * 6e4 && !$.has(z.address) && $.set(z.address, await t.chain.confirmedNonce(z.address)), L = $.get(z.address), L !== void 0 && L > BigInt(z.nonce)) {
            H({ ...z, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((z.status === "unknown" || z.status === "signed") && z.raw)
            try {
              await t.chain.broadcast(z.raw, z.txid), H({ ...z, status: "pending" });
            } catch (Ft) {
              ga(Ft) && H({ ...z, status: "failed", note: Ft.message, raw: void 0 });
            }
          continue;
        }
        nt.delete(z.txid);
        const ht = String(Et.tx_status);
        if (ht === "success" && Et.canonical !== !1 && Et.is_unanchored === !1) {
          if (H({ ...z, status: "confirmed", confirmedAt: t.now(), actualFee: String(Et.fee_rate ?? z.fee), raw: void 0 }), m = !0, z.kind === "like" && (v = !0, z.status !== "confirmed" && typeof z.liked == "boolean"))
            try {
              (G = t.likeConfirmed) == null || G.call(t, z.song, z.liked);
            } catch {
            }
        } else ht.startsWith("abort_") || ht.startsWith("dropped_") ? H({ ...z, status: "failed", note: ht, raw: void 0 }) : z.status !== "pending" && H({ ...z, status: "pending" });
      } catch {
      }
    for (const z of ce() ? [x, ue()] : [x]) {
      const Et = et(z);
      if (Et)
        try {
          const ht = await t.chain.transaction(Et.txid), Ft = String((ht == null ? void 0 : ht.tx_status) ?? "");
          (Ft === "success" && ht.is_unanchored === !1 || Ft.startsWith("abort_") || Ft.startsWith("dropped_") || !ht && t.now() - Et.at > 2 * 36e5) && (Dt(null, z), Ft === "success" && Ke(2e4), c = -1 / 0, a = null, /on its way/i.test(y) && (y = ""));
        } catch {
        }
    }
    return m;
  }
  async function Br(x = !1) {
    var L;
    try {
      const m = A();
      if ((x || !e || r !== m || t.now() - n > 3e5) && (e = await t.config(m), n = t.now(), r = m), !e.enabled || !e.here || !R() && (!m || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), yt && cs(), t.changed();
        return;
      }
      await Ge(), o = await Pn(s), lt() && o.state === "unlocked" && (jn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Pn(s)), m && e.allowed && await ra(m), (o == null ? void 0 : o.state) !== "unlocked" && qr.clear(), await Ue().catch(() => {
      }), await is(x), await rc(), await oa(), await ci(), await Rt(), await mt(), await as() && await is(!0), await Yr(), await xo(), U = 0;
    } catch {
      U++;
    }
    if (Tr() === "locked" ? ui() : yt && cs(), v) {
      v = !1;
      try {
        (L = t.likesChanged) == null || L.call(t);
      } catch {
      }
    }
    t.changed(), an.length && !io && ds();
  }
  const Mr = (x) => $t("backup-sent", x), qr = /* @__PURE__ */ new Map(), oc = 10 * 6e4;
  async function Ue() {
    if (!t.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || gt("backupProof") || !s) return;
    const x = o.root ?? o.address;
    if (x) {
      if (o.backedUp) {
        if (t.store.get(Mr(x)) === "1") return;
        await t.backups.save(await s.request("listening.backupProof")), t.store.set(Mr(x), "1");
        return;
      }
      if (!(t.now() - (qr.get(x) ?? -1 / 0) < oc)) {
        qr.set(x, t.now());
        try {
          const L = await t.backups.get(x);
          if (!L) return;
          await s.request("listening.restoreBackup", L), o = await Pn(s), o.backedUp && (t.store.set(Mr(x), "1"), y = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (L) {
          throw qr.delete(x), L;
        }
      }
    }
  }
  async function sa(x) {
    const L = o == null ? void 0 : o.root;
    if (!L || o != null && o.slot || !(o != null && o.address) || gt("slots")) return;
    const m = Number(t.store.get($t("slot", L)));
    if (!(!Number.isSafeInteger(m) || m < 1))
      try {
        const { balance: $ } = await t.chain.account(o.address);
        if ($ >= xn + Vn(At())) return;
        await x.request("listening.openSlot", { slot: m }), o = await Pn(x), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function li(x, L) {
    var z;
    re();
    const m = !(o != null && o.address) || J(o.address), $ = o != null && o.linked ? (z = t.nameOf) == null ? void 0 : z.call(t, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: m ? Wr() : void 0, anyPasskey: L, ...A() ? { main: A() } : {}, ...$ ? { label: $ } : {} }), o = await Pn(x), m && (J(o.address) ? await _r() : await x.request("listening.stop")), await sa(x), He(m ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const G = b;
    b = null, G && t.now() - G.at < 12e4 && setTimeout(() => void Br(!0).then(() => fs(G)), 0);
  }
  function ui() {
    yt || d || wt || Ot >= 3 || !s || !(o != null && o.address) || (yt = !0, Vt = (async () => {
      try {
        await li(s, !1), Ot = 0;
      } catch (x) {
        const L = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(L) ? jt || (wt = !0, He("Not now. Nothing was signed.")) : /did not answer/.test(L) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Ot++, E = L);
      } finally {
        yt = !1;
        const x = jt;
        jt = null, x ? await x() : await Br(!0);
      }
    })());
  }
  async function cs(x) {
    yt && (jt = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Vt), x && await x(), t.changed();
  }
  const Wr = () => ({
    fee: At().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: Jo.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function _r() {
    if (!(o != null && o.address)) return !1;
    if (B || (B = await t.tabLock(o.address)), !B)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function bo(x, L) {
    const m = o.address, { balance: $, nonce: G } = L ?? await t.chain.account(m);
    i = $;
    const z = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: $.toString(),
      nonce: G.toString(),
      fee: hc.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (z.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Et = x.mode === "amount" ? x.amount : x.mode === "all" ? $ - hc : $ - Jo - hc, ht = ki(z.raw);
    if (Rr(ht.payload.recipient).value !== x.to || String(ht.payload.amount) !== z.amount || Et !== void 0 && z.amount !== Et.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Ft = {
      id: Vd(),
      address: m,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: z.recipient,
      amount: z.amount,
      fee: z.fee,
      nonce: G.toString(),
      created: t.now(),
      status: "signed",
      raw: z.raw,
      txid: z.txid
    };
    t.validate(Ft), H(Ft);
    try {
      await t.chain.broadcast(z.raw, z.txid), H({ ...Ft, status: "pending" });
    } catch (Gt) {
      throw H({ ...Ft, status: "unknown", note: Gt.message }), Gt;
    }
    return z;
  }
  const So = rd, Zr = hc;
  async function di(x, L, m) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (gt("slots") || gt("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const $ = o.slot ?? 0;
    if (x === L || ![x, L].includes($) || ![x, L].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const G = o.root ?? o.address, z = x === 0 ? G : o.address, Et = L === 0 ? G : o.address, { balance: ht, nonce: Ft } = await t.chain.account(z);
    if (ht < m + Zr + xn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Gt = await s.request("listening.signMove", { from: x, to: L, amount: m.toString(), fee: Zr.toString(), nonce: Ft.toString(), balance: ht.toString() }), Oe = ki(Gt.raw);
    if (Gt.from !== z || Gt.to !== Et || Gt.amount !== m.toString() || Rr(Oe.payload.recipient).value !== Et || String(Oe.payload.amount) !== m.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const Te = {
      id: Vd(),
      address: z,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Et,
      amount: Gt.amount,
      fee: Gt.fee,
      nonce: Ft.toString(),
      created: t.now(),
      status: "signed",
      raw: Gt.raw,
      txid: Gt.txid
    };
    t.validate(Te), H(Te);
    try {
      await t.chain.broadcast(Gt.raw, Gt.txid), H({ ...Te, status: "pending" });
    } catch ($n) {
      throw H({ ...Te, status: "unknown", note: $n.message }), $n;
    }
    return Dt({ txid: Gt.txid, amount: Gt.amount, at: t.now() }, Et), Et === G && G !== o.address ? a = null : c = -1 / 0, Gt;
  }
  let Hn = !1;
  const hr = /* @__PURE__ */ new Map(), Ro = (x) => $t("float", x);
  async function xo() {
    if (Hn || (o == null ? void 0 : o.state) !== "unlocked" || !ce() || gt("move") || gt("rootLike") || !o.address) return;
    const x = o.address;
    if (t.store.get(Ro(x)) === "1") return;
    const L = xe();
    if (!(L != null && L.player) || L.state !== "arrived") return;
    const m = ge();
    if (m === void 0 || i === void 0) return;
    if (!D(m)) {
      t.store.set(Ro(x), "1");
      return;
    }
    if (et(ue()) || us() || It().length || i < So * 4n + xn + Zr) return;
    const $ = hr.get(x);
    if (!($ && ($.n >= 3 || t.now() - $.at < 5 * 6e4))) {
      Hn = !0, hr.set(x, { n: (($ == null ? void 0 : $.n) ?? 0) + 1, at: t.now() });
      try {
        await di(o.slot ?? 0, 0, So), t.store.set(Ro(x), "1");
      } catch (G) {
        console.warn("[radio] likes float not sent yet", G);
      } finally {
        Hn = !1;
      }
    }
  }
  async function ia(x) {
    if (bt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (gt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const L = await Cr().catch(() => null);
    if (!L)
      throw Ut = null, rt = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    rt = !1, i = L.balance;
    const m = { balance: L.balance, nonce: L.nonce };
    if (x === "excess") {
      const ht = Uy(L.parts) ?? Ht();
      if (!ht) throw new Error("Choose where to send the excess first.");
      await bo({ mode: "excess", to: ht, linked: !1 }, m), Ut = null, He("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const $ = L.steps;
    if (!$.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ut && Ut.balance === L.balance && t.now() - Ut.at <= hn && Ut.steps.length === $.length && Ut.steps.every((ht, Ft) => ht.to === $[Ft].to && ht.mode === $[Ft].mode && ht.send === $[Ft].send))) {
      Ut = {
        at: t.now(),
        balance: L.balance,
        steps: $,
        parts: L.parts,
        plan: { state: "ready", steps: $.map((ht) => ({ to: ht.to, kind: ht.kind, send: ht.send.toString() })), kept: L.tooSmall, excess: Uy(L.parts) }
      }, He($.length > 1 ? `This goes back in ${$.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const z = $[0], Et = z.to ?? Ht();
    if (!Et) throw new Error("Choose where to send the rest first.");
    if (z.mode === "amount" && gt("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await bo({ mode: z.mode, to: Et, linked: !1, ...z.mode === "amount" ? { amount: z.send } : {} }, m), Ut = null, $.length === 1 ? (at(!1), He("Returned ✓ Paying is off.")) : He(`Returned ✓ ${$.length - 1} more ${$.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function zo() {
    if (!(o != null && o.unproven)) return;
    const x = await Ge();
    await x.request("listening.prove"), o = await Pn(x);
  }
  const fi = {
    forceRefresh: () => Br(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!t.main() && !(x !== null && !Er(x))) {
        if (x === K()) return Br(!0);
        t.store.set(pe, x ?? ""), E = "", y = "", i = void 0, c = -1 / 0, a = null, await Br(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => bn("Check the listening wallet…", async () => {
      const x = await Ge();
      if (gt("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (bt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      jn(), await x.request("listening.forget"), i = void 0, o = await Pn(x), at(!1), He("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => bn("Waiting for your passkey…", async () => {
      const L = await Ge(), m = !!(x != null && x.another) && !t.main() && !gt("another");
      m && (o == null ? void 0 : o.state) === "unlocked" && await L.request("listening.lock"), await L.request("listening.unlock", { mode: "create", terms: Wr(), ...t.main() ? { main: t.main() } : {}, ...x != null && x.quick && !t.main() ? { quick: !0 } : {}, ...m ? { another: !0 } : {} }), o = await Pn(L), o.address && t.store.set($t("created", o.address), "1"), at(!0), He(R() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await _r();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Vo = t.now() + Gn;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? Ke() : qt = null, t.changed();
    },
    giftSent: (x, L) => {
      !(o != null && o.address) || ct() || (Dt({ txid: x, amount: L.toString(), at: t.now() }), c = -1 / 0, Q = null, Qt && (Qt = { ...Qt, at: -1 / 0 }), He("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (re(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (gt("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Ge()).request("listening.bindSlot", { slot: x, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, L, m, $) => {
      Dt({ txid: m, amount: $.toString(), at: t.now() }, L), Q = null, await fi.openAlbum(x), He("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => bn("Opening…", async () => {
      if (re(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (gt("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || u || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      jn(), await s.request("listening.openSlot", { slot: x }), o = await Pn(s), i = void 0, c = -1 / 0, Ut = null, rt = !1;
      const L = o.root;
      L && x > 0 && t.store.set($t("slot", L), String(x)), He(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const L = () => bn("Waiting for your passkey…", async () => li(await Ge(), x));
      return yt ? x ? gt("cancel") ? (He("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : cs(async () => {
        (Tr() === "locked" || Tr() === "intro") && await L();
      }) : Vt : L();
    },
    link: () => bn("Sign in your wallet…", async () => {
      re();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const L = (await t.links(x)).find((m) => m.listening === o.address);
      if (L)
        await s.request("listening.link", { main: x, issued: L.issued, mainSignature: L.mainSignature });
      else {
        const m = { main: x, listening: o.address, issued: t.now() }, $ = await t.signWithMain(x, SL(m)), G = await s.request("listening.link", { main: x, issued: m.issued, mainSignature: $ });
        await t.saveLink({ ...m, mainSignature: $, listeningSignature: G.listeningSignature }), it = -1 / 0;
      }
      He("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await bn("One more passkey check…", zo), !(o != null && o.unproven)) : !0,
    deposit: () => bn("Approve the deposit in your wallet…", async () => {
      re(), await zo();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ct()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (ae()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await is(!0);
      const L = jd(i ?? 0n);
      if (L <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      F = await t.deposit(x, o.address, L), F && Dt({ txid: F, amount: L.toString(), at: t.now() }), He("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => bn("Approve the top-up in your wallet…", async () => {
      re(), await zo();
      const x = t.main(), L = ue();
      if (!x || !L) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (et(L)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const m = await t.chain.balance(L);
      ce() ? a = { for: L, value: m, at: t.now() } : (i = m, c = t.now());
      const $ = jd(m);
      if ($ <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const G = await t.deposit(x, L, $);
      G && Dt({ txid: G, amount: $.toString(), at: t.now() }, L), He("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => bn("Adding plays…", async () => {
      if (re(), !ce()) throw new Error("Open the album you want to add plays to first.");
      if (!Yl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const L = iC(x, At());
      if (h || u || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (It().length || ct()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await di(0, o.slot ?? 0, L), He("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => bn("Confirm in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      await _r(), await s.request("listening.approveSession", Wr()), at(!0), He("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => bn("Clearing…", async () => {
      for (const x of V())
        await t.chain.transaction(x.txid) || H({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      He("Cleared ✓");
    }),
    switchOff: () => bn("Switching off…", async () => {
      jn(), await (s == null ? void 0 : s.request("listening.stop")), at(!1), He("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => bn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await Ge(), L = await x.request("listening.backup");
      o = await Pn(x);
      const m = o.root ?? o.address;
      L != null && L.proof && m && t.backups && await t.backups.save(L.proof).then(() => t.store.set(Mr(m), "1"), () => {
      }), He("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, L) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (gt("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Ge()).request("listening.signShelf", { action: x, ...L ? { release: L } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, L, m) => {
      var G, z;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (gt("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (m.plays && m.plays !== "0" && gt("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const $ = L ?? {};
      if (((G = $.notes) != null && G.liner || (z = $.songNotes) != null && z.length || $.humanMade) && gt("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await Ge()).request("listening.signEdition", { mode: x, content: L, terms: m });
      } finally {
        d = null, t.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (x, L, m) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (gt("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await Ge()).request("listening.signEditionStatement", { kind: x, content: L, ...m !== void 0 ? { note: m } : {} });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      le = null, await mt(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => bn("Confirm in the listening wallet…", async () => {
      var Ft, Gt, Oe, Te;
      const L = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (gt("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (ut(L)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await _r();
      const m = await t.awardNote(L, x), { balance: $, nonce: G } = await t.chain.account(L);
      if ($ < ha) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Et = await (await Ge()).request("listening.signAward", {
        cls: m.cls,
        number: m.number,
        plays: m.plays,
        record: m.record,
        signature: m.signature,
        fee: ha.toString(),
        nonce: G.toString(),
        balance: $.toString()
      }), ht = ki(Et.raw);
      if (Et.hero !== L || Et.number !== m.number || ((Gt = (Ft = ht.payload) == null ? void 0 : Ft.functionName) == null ? void 0 : Gt.content) !== "claim" || ((Te = (Oe = ht.payload) == null ? void 0 : Oe.contractName) == null ? void 0 : Te.content) !== zL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Et.raw, Et.txid), t.store.set(tr(L), JSON.stringify({ txid: Et.txid, at: t.now() })), c = -1 / 0, Qt && (Qt = { ...Qt, at: -1 / 0 }), He("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => bn("Confirm in the listening wallet…", async () => {
      var Gt, Oe, Te;
      const L = Jt(), m = Wt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if ((m == null ? void 0 : m.state) !== "claimed" || m.inscription === void 0) throw new Error("There is no record to send yet.");
      if (m.holds === !1) throw new Error("This record has already been sent.");
      if (m.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (q(L)) throw new Error("Your record is already on its way.");
      const $ = x.trim();
      if (!Er($)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if ($ === L) throw new Error("That is your player itself. Enter the address to send it to.");
      if (gt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await _r();
      const { balance: G, nonce: z } = await t.chain.account(L);
      if (G < ha) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const ht = await (await Ge()).request("listening.signSendRecord", { inscription: m.inscription, recipient: $, fee: ha.toString(), nonce: z.toString(), balance: G.toString() }), Ft = ki(ht.raw);
      if (ht.from !== L || ht.recipient !== $ || ht.inscription !== m.inscription || ((Oe = (Gt = Ft.payload) == null ? void 0 : Gt.functionName) == null ? void 0 : Oe.content) !== "transfer" || Rr((Te = Ft.payload.functionArgs) == null ? void 0 : Te[2]).value !== $)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(ht.raw, ht.txid), t.store.set(T(L), JSON.stringify({ txid: ht.txid, at: t.now() })), c = -1 / 0, Qt && (Qt = { ...Qt, at: -1 / 0 }), He("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, L) => bn("Confirm in the listening wallet…", async () => {
      var Oe, Te, $n, er;
      const m = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !m) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (W(m)[String(x)]) throw new Error("That is already on its way.");
      const $ = String(L ?? "").trim();
      if (!Er($)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if ($ === m) throw new Error("That is your player itself. Enter the address to send it to.");
      if (gt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || u || g || It().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await _r();
      const { balance: G, nonce: z } = await t.chain.account(m);
      if (G < ha) throw new Error("Your player needs a little STX for the network fee.");
      const ht = await (await Ge()).request("listening.signSendRecord", { inscription: x, recipient: $, fee: ha.toString(), nonce: z.toString(), balance: G.toString() }), Ft = ki(ht.raw);
      if (ht.from !== m || ht.recipient !== $ || ht.inscription !== x || ((Te = (Oe = Ft.payload) == null ? void 0 : Oe.functionName) == null ? void 0 : Te.content) !== "transfer" || Rr(($n = Ft.payload.functionArgs) == null ? void 0 : $n[0]).value !== String(x) || Rr((er = Ft.payload.functionArgs) == null ? void 0 : er[2]).value !== $)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(ht.raw, ht.txid), t.store.set(st(m), JSON.stringify({ ...W(m), [String(x)]: { txid: ht.txid, at: t.now(), to: $ } }));
      const Gt = Wt();
      (Gt == null ? void 0 : Gt.state) === "claimed" && Gt.inscription === x && (t.store.set(T(m), JSON.stringify({ txid: ht.txid, at: t.now() })), Qt && (Qt = { ...Qt, at: -1 / 0 })), c = -1 / 0, He(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = Jt();
      return x ? W(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, L, m = {}) => {
      var z;
      const $ = Jt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if (gt("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const G = String(L ?? "").trim();
      if (!Er(G)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (G === $) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        const ht = await (await Ge()).request("listening.signGive", { release: x, to: G, ...m });
        if (((z = ht == null ? void 0 : ht.request) == null ? void 0 : z.release) !== x || ht.request.to !== G || ht.request.from !== $) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return ht;
      } finally {
        d = null, t.changed();
      }
    },
    lock: () => bn("Locking…", async () => {
      jn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, He("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const L = String(x ?? "").trim();
      if (!(o != null && o.address)) return He("", "Unlock the listening wallet first.");
      if (!Er(L)) return He("", "Enter a standard mainnet address (it starts with SP).");
      if (L === o.address) return He("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(kt(o.address), L), He("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(kt(o.address), ""), t.changed();
    },
    returnFunds: (x) => bn("Check the return in the listening wallet…", async () => {
      if (!Nr()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (jo()) return ia(x);
      const L = ye();
      if (!L) throw new Error(R() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (L.kind !== "linked" && gt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (bt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await bo({ mode: x, to: L.to, linked: L.kind === "linked" }), x === "all" && at(!1), He(x === "all" ? L.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, an = [], Jr = 10, Gn = 30 * 6e4;
  let io = !1, Vo = 0;
  const ls = (x) => t.now() < Vo && (x === "intro" || x === "locked" || x === "link" || x === "fund" && me()), us = () => h || !!d || u || g, jn = () => {
    an.length && (an.length = 0, t.changed());
  };
  async function hi(x) {
    if (!an.some((L) => L.id === x.id) && !_().some((L) => L.id === x.id) && (an.push({ ...x, at: t.now() }), an.length > Jr && an.shift()), us() || bt().length) {
      const L = an.length;
      y = `Queued ${L === 1 ? "this song" : L + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await ds();
  }
  async function ds() {
    if (!io) {
      io = !0;
      try {
        for (; an.length; ) {
          for (; an.length && t.now() - an[0].at > Gn; ) an.shift();
          if (!an.length || us() || await sc(an[0]) === "wait") return;
          an.shift();
        }
      } finally {
        io = !1, t.changed();
      }
    }
  }
  async function sc(x) {
    var L;
    h = !0;
    try {
      await Br();
      const m = Tr();
      if (m === "loading" || ls(m)) return "wait";
      if (m !== "ready" || !J() || !(o != null && o.session) || o.session.playsLeft < 1 || !B) return "done";
      const $ = _e();
      if ($ ? _(ue()).some((Te) => pa.includes(Te.status)) : bt().length) return "wait";
      C || (await t.chain.verify(), C = !0);
      const G = $ ? ue() : o.address, { balance: z, nonce: Et } = await t.chain.account(G);
      $ ? a = { for: G, value: z, at: t.now() } : (i = z, c = t.now());
      const ht = await t.chain.owner(zd, x.song);
      if (ht === G || ht === o.address || ht === A()) return "done";
      const Ft = await s.request("listening.signPlay", {
        core: zd,
        song: x.song,
        receipt: x.id,
        fee: At().toString(),
        nonce: Et.toString(),
        balance: z.toString(),
        ...$ ? { from: "root" } : {}
      }), Gt = {
        id: x.id,
        address: G,
        kind: "play",
        core: zd,
        song: x.song,
        recipient: ht,
        amount: "50",
        fee: At().toString(),
        nonce: Et.toString(),
        created: t.now(),
        status: "signed",
        raw: Ft.raw,
        txid: Ft.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(Gt), H(Gt);
      const Oe = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await t.chain.broadcast(Ft.raw, Ft.txid), H({ ...Gt, status: "pending" }), y = `♪ Paid ${Oe}${$ ? " from your main credits" : ""}`, E = "";
      } catch (Te) {
        H({ ...Gt, status: ga(Te) ? "failed" : "unknown", note: Te.message, ...ga(Te) ? { raw: void 0 } : {} }), E = Te.message;
      }
      return o = await Pn(s), "done";
    } catch (m) {
      const $ = m instanceof Error ? m.message : "payment unavailable";
      return (L = xe()) != null && L.player ? (y = "Payment is taking a moment: " + $, "wait") : (y = "This song played free: " + $, "done");
    } finally {
      h = !1, t.changed();
    }
  }
  function vo(x) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Tr()) || gt("like") ? !1 : (fs(x), !0);
  }
  async function fs(x) {
    const L = x.title ? `“${x.title}”` : `song #${x.song}`, m = (er) => {
      var pi;
      E = er, y = "";
      try {
        (pi = t.likeFailed) == null || pi.call(t, x.song);
      } catch {
      }
      t.changed();
    }, $ = ce(), G = Tr(), z = A(), Et = $ && (G === "fund" || G === "over") ? "ready" : G, ht = R() ? ue() : z;
    if (Et === "locked") {
      b = { ...x, at: t.now() }, He(`Unlock to like ${L}. It sends straight after.`);
      return;
    }
    if (Et === "wrong-wallet") return m(O());
    if (Et === "link") return m("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (R() && gt("standalone")) return m("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Et === "fund") return m("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Et === "over") return m("Return the excess first: the listening wallet holds more than 1 STX.");
    if ($) {
      await Yr(!0);
      const er = ge();
      if (D(er))
        return t.changed(), m(Au);
    }
    if (Et !== "ready" || !ht) return m("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return m("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!B) return m("Pay-per-play is running in another tab. Like from that tab.");
    const Ft = _(ue()).find((er) => er.kind === "like" && er.song === x.song);
    if (Ft && pa.includes(Ft.status))
      return m(`Your last like for ${L} is still on its way. It can change again once it confirms.`);
    if (u) return m("One like at a time: your last one is still being sent.");
    if ((Ft == null ? void 0 : Ft.status) === "confirmed" && t.now() - (Ft.confirmedAt ?? 0) < cC)
      return m(`Your like for ${L} has only just confirmed. Try again in a moment.`);
    let Gt;
    g = !0;
    try {
      Gt = t.likeState ? (await t.likeState(ht, x.song)).by : x.likedBy ?? [];
    } catch {
      Gt = x.likedBy;
    } finally {
      g = !1;
    }
    if (!Gt) return m(`Could not check ${L} right now. Try the heart again.`);
    const Oe = ue(), $n = ((Ft == null ? void 0 : Ft.status) === "confirmed" && typeof Ft.liked == "boolean" && t.now() - (Ft.confirmedAt ?? Ft.created) < 5 * 6e4 ? Ft.liked : void 0) ?? Gt.includes(Oe);
    if (!$n && Gt.some((er) => er !== Oe)) return m(R() ? `${L} was liked from another wallet of yours. Unlike it there.` : `${L} was liked from your main wallet${Gt.includes(z) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await ko({ song: x.song, liked: !$n, title: x.title, artist: x.artist });
  }
  async function ko(x) {
    var $, G, z;
    if (u) {
      He("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const L = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, m = t.wait ?? ((Et) => new Promise((ht) => setTimeout(ht, Et)));
    try {
      He(`${x.liked ? "Liking" : "Unliking"} ${L}…`);
      const Et = t.now() + 12e4;
      for (; h || (ce() ? _(ue()).some(($n) => pa.includes($n.status)) : bt().length); ) {
        if (t.now() > Et) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await m(5e3), await Br(!0);
      }
      if (!ce() && Tr() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const ht = ue(), { balance: Ft, nonce: Gt } = await t.chain.account(ht);
      if (ce() ? a = { for: ht, value: Ft, at: t.now() } : (i = Ft, c = t.now()), D(Ft)) throw new Error(Au);
      const Oe = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: en().toString(),
        nonce: Gt.toString(),
        balance: Ft.toString()
      }), Te = {
        id: Vd(),
        address: ht,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: en().toString(),
        nonce: Gt.toString(),
        created: t.now(),
        status: "signed",
        raw: Oe.raw,
        txid: Oe.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(Te), H(Te);
      try {
        await t.chain.broadcast(Oe.raw, Oe.txid), H({ ...Te, status: "pending" }), y = `${x.liked ? "♥ Liked" : "Unliked"} ${L}`, E = "";
        try {
          ($ = t.likeSent) == null || $.call(t, x.song, x.liked);
        } catch {
        }
      } catch ($n) {
        if (H({ ...Te, status: ga($n) ? "failed" : "unknown", note: $n.message, ...ga($n) ? { raw: void 0 } : {} }), E = $n.message, ga($n)) try {
          (G = t.likeFailed) == null || G.call(t, x.song);
        } catch {
        }
      }
      o = await Pn(s);
    } catch (Et) {
      E = "Like not sent: " + (Et instanceof Error ? Et.message : "the listening wallet is unavailable");
      try {
        (z = t.likeFailed) == null || z.call(t, x.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), ds();
    }
  }
  return { snapshot: nc, refresh: Br, onListened: hi, heart: vo, toggleLike: fs, ...fi };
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
const hC = (t) => t && typeof t.player == "string" && Number.isSafeInteger(t.at) && typeof t.signature == "string" ? { player: t.player, at: t.at, signature: t.signature } : null, pC = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function gC(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !pC(r.id)));
}
const yC = {}, mC = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, wC = (t) => {
  const e = yC;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, bC = (t) => `/hiro/${t}`, SC = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, xC = (t) => {
  const e = wC(t);
  if (e)
    return [SC(e)];
  const n = mC[t];
  return typeof window < "u" ? [`${window.location.origin}${bC(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, vC = {}, Oy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, kC = "xtrata.log.enabled", AC = "xtrata.log.level", EC = "xtrata.log.tags", $C = "xtrata.log.dedupe", Cl = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, IC = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, LC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, CC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, TC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, NC = () => {
  const t = vC ?? {}, e = Cl(kC) ?? t.VITE_LOG_ENABLED, n = Cl(AC) ?? t.VITE_LOG_LEVEL, r = Cl(EC) ?? t.VITE_LOG_TAGS, s = Cl($C) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: IC(e),
    level: LC(n) ?? "warn",
    tags: TC(r),
    dedupe: CC(s)
  };
}, BC = (t, e, n) => !t.enabled || Oy[n] < Oy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), MC = (t, e, n, r) => {
  const s = NC();
  if (!BC(s, e, t) || PC(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, _C = /* @__PURE__ */ new Set();
let Dy = null;
const PC = (t, e, n, r, s) => (Dy !== t && (_C.clear(), Dy = t), !1), HC = (t, e, n) => MC("debug", t, e, n), UC = {}, OC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, DC = (t) => {
  const e = UC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : OC[t];
}, FC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, jC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return FC.test(n) ? n : null;
}, RC = (t) => t.replace(/\/+$/, ""), zC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), Fy = (t) => {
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
}, ya = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, VC = (t) => {
  var a, d;
  let e;
  try {
    e = Rr(sI(t));
  } catch {
    return null;
  }
  const n = ya(e);
  if (!n || n.success === !1)
    return null;
  const r = ya(n.value), s = ya(r == null ? void 0 : r.value), o = ya(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Fy((a = ya(o.name)) == null ? void 0 : a.value), c = Fy((d = ya(o.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : jC(`${i}.${c}`);
}, GC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${RC(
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
  return !(o != null && o.okay) || typeof o.result != "string" ? null : VC(o.result);
}, XC = async (t) => {
  const e = t.address.trim();
  if (!Ca(e))
    return null;
  const n = DC(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of xC(t.network))
    try {
      return await GC({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return HC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: zC(r)
  }), null;
};
function KC(t, e, n = {}) {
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
const Sc = $L, YC = "Create a prefunded Xtrata radio gift batch", qC = (t) => ({
  domain: Ir({ name: We(_p), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({
    purpose: We(YC),
    creator: We(t.creator),
    count: Yn(t.count),
    amount: Yn(BigInt(t.amount)),
    label: We(t.label),
    issued: Yn(t.issued),
    ...t.player ? { player: We(t.player) } : {}
  })
}), N2 = (t, e, n = so) => xn + BigInt(t) * Vn(n) + (e ? rd : 0n), WC = (t, e = so) => Number((Mp - xn - (t ? rd : 0n)) / Vn(e)), B2 = (t, e) => BigInt(t) * (e + xu);
function ZC(t, e, n, r = so) {
  const s = n ? rd : 0n, o = e > xn + s ? e - xn - s : 0n, i = Number(o / Vn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Su,
    fees: BigInt(i) * r,
    reserve: xn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: xu,
    perCopy: e + xu,
    total: B2(t, e)
  };
}
const JC = (t) => t >= w2 && t <= Mp, QC = 90, Xy = [30, 90], tT = "Extend my prefunded Xtrata radio gift batches; no spending permission", eT = (t) => ({
  domain: Ir({ name: We(_p), version: We("1"), "chain-id": Yn(1) }),
  message: Ir({ purpose: We(tT), creator: We(t.creator), batch: We(t.batch), days: Yn(t.days), issued: Yn(t.issued) })
}), Cc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Tl = (t) => typeof t == "string" && Cc.some((e) => e.id === t), Ti = (t) => Cc.find((e) => e.id === t), nT = (t) => Cc.find((e) => t >= e.min) ?? Cc[Cc.length - 1];
function rT(t, e = so) {
  return nT(t <= xn ? 0 : Number((t - xn) / Vn(e)));
}
const M2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], oT = "1000 Players";
function Pp(t = Sc) {
  const e = [];
  for (const n of M2) {
    const r = N2(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${oT} ${String(i).padStart(2, "0")}`, amount: r, deposit: B2(o, r) });
    }
  }
  return e;
}
const Hp = (t = Pp()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: M2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), sT = 23 * 36e5, Ky = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function iT(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < sT ? "unpaid" : "todo";
}
function aT(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: iT(a, n) })).filter((a) => a.state !== "todo").sort((a, d) => Ky(d.state) - Ky(a.state) || d.b.at - a.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Yy(t, e, n = Pp()) {
  var d;
  const r = n.map((h) => aT(h, t, e)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], c = Hp(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = o && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: a, codes: a ? i : [], problems: s };
}
function cT(t, e = Pp()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Hp(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const h = (u = n.tiers) == null ? void 0 : u.find((g) => g.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Ti(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), a = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && c.length === 0;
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
function lT(t, e, n, r, s) {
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
const jr = (t, e, n, r, s) => lT(t, e, async () => await _2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Eu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const wi = "xtrata.radio.gift.incoming.v1", Wy = (t) => "xtrata.radio.gift.mine.v1:" + t, Zy = (t) => "xtrata.radio.gift.batches.v1:" + t, Nt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Cn = (t, e, n = "") => {
  const r = Nt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, gc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, kr = (t) => uo(t).replace(/\.?0+$/, "");
function uT(t) {
  let e = null;
  const n = (T) => [5e3, 1e4, 2e4, 3e4][T] ?? 6e4, r = (() => {
    try {
      const T = new URL(location.href), q = new URLSearchParams(T.hash.slice(1)).get("gift") ?? T.searchParams.get("gift");
      return q !== null && (T.searchParams.delete("gift"), history.replaceState(null, "", T.pathname + (T.search || ""))), Ny(q) ? q : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const T = JSON.parse(t.store.get(wi) || "null");
      return Ny(T == null ? void 0 : T.code) ? T.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(wi, JSON.stringify({ code: o, at: t.now() }));
    let T = 0;
    const q = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (st) => {
      const W = await st.json().catch(() => ({}));
      if (st.status === 404) {
        t.store.set(wi, null), e = { ...e, error: (W == null ? void 0 : W.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!st.ok) throw new Error("busy");
      const ut = W;
      e = { ...e, view: ut, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ut.status) && t.store.set(wi, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void q(), n(T++)));
    });
    q();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const T = e == null ? void 0 : e.view;
    return !(T != null && T.player) || !i() ? null : { player: T.player, from: u(T), plays: pc(BigInt(T.amount)) };
  }, a = () => {
    const T = e == null ? void 0 : e.view;
    return !T || T.player || !i() ? null : { plays: pc(BigInt(T.amount)), from: T.from ? t.who(T.from) : null };
  }, d = () => {
    const T = e == null ? void 0 : e.code;
    if (!T) return [];
    const q = `${location.origin}${location.pathname}#gift=${T}`;
    return [jr("gift-pass-on", "Copy the link to pass on", () => q, "primary", t.changed)];
  }, h = () => {
    e = null, t.store.set(wi, null), t.changed();
  }, u = (T) => T.from ? t.who(T.from) : T.label ? `Xtrata Radio · ${T.label}` : "Xtrata Radio";
  let g = {};
  const b = (T) => {
    if (g.box) return g.box;
    const q = Nt("div", "", "ppp-gift-check");
    g.box = q;
    const st = () => {
      const W = window.turnstile;
      !W || g.rendered || (g.rendered = !0, W.render(q, { sitekey: T, callback: (ut) => {
        g.token = ut, t.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) st();
    else {
      const W = document.createElement("script");
      W.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", W.async = !0, W.onload = st, document.head.append(W);
    }
    return q;
  }, v = (T) => {
    queueMicrotask(() => void T());
  };
  let y;
  async function E(T) {
    var W, ut, mt, Wt, Rt, oe, se, be, _e;
    if (!e || e.claiming || !T.listening) return;
    const q = !!((W = e.view) != null && W.player);
    if (q && !T.root) return;
    e.claiming = !0, e.error = void 0, (ut = t.claiming) == null || ut.call(t, !0), t.changed();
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
      let Re = 0, je = T.listening, pn;
      if (q) {
        const hn = Number((mt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(T.root))) == null ? void 0 : mt.next);
        if (!Number.isSafeInteger(hn) || hn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Re = hn;
        for (let jo = 0; ; jo++) {
          const Cr = await t.album.bind(Re);
          if (je = Cr.address, pn = await st({ wallet: je, binding: Cr }), pn.res.status === 409 && /just taken/.test(((Wt = pn.r) == null ? void 0 : Wt.error) || "") && jo < 5) {
            Re += 1;
            continue;
          }
          break;
        }
      } else pn = await st({ wallet: je });
      const { res: En, r: Fn } = pn;
      if (En.status === 503 && /sending another gift/.test((Fn == null ? void 0 : Fn.error) || "")) {
        e.waiting = !0, (Rt = t.claiming) == null || Rt.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!En.ok) {
        const hn = String((Fn == null ? void 0 : Fn.error) || "");
        if (En.status === 404 || En.status === 410 || En.status === 409 && /already had a gift|brand-new|already have this album/.test(hn))
          throw t.store.set(wi, null), new Error(hn || "This gift cannot be opened.");
        if (En.status === 429 || En.status === 403 || En.status === 400 && !/wallet number/i.test(hn)) throw new Error(hn || `Could not open the gift (${En.status}).`);
        const Cr = /topping up/.test(hn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(hn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(hn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Cr), { retry: !0, slow: /topping up|not paid for yet/.test(hn) });
      }
      e.done = !0, t.store.set(wi, null), q ? await t.album.arrived(Re, je, Fn.txid, BigInt(Fn.amount)) : t.giftSent(Fn.txid, BigInt(Fn.amount));
    } catch (Re) {
      const je = Re, pn = je.name === "TypeError" || je.name === "AbortError" || je.name === "TimeoutError" || /wallet number/i.test(je.message);
      if (je.retry || pn) {
        const En = e.tries ?? 0;
        e.tries = En + 1, e.retry = { text: je.retry ? je.message : "Still sending your gift… the network is slow, trying again." }, (oe = t.claiming) == null || oe.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, je.slow ? 6e4 : n(En));
      } else
        e.error = je.message, (se = t.claiming) == null || se.call(t, !1);
      g.token = void 0;
      try {
        (_e = (be = window.turnstile) == null ? void 0 : be.reset) == null || _e.call(be, g.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let U = null;
  function F(T) {
    if (!T.listening || !T.depositPending || T.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== T.listening || t.now() - U.at > 3e4) {
      const st = T.listening;
      U = { ...(U == null ? void 0 : U.wallet) === st ? U : {}, wallet: st, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(st)).then((W) => {
        var ut, mt;
        (U == null ? void 0 : U.wallet) === st && (U.state = (ut = W == null ? void 0 : W.gift) == null ? void 0 : ut.state, U.problem = ((mt = W == null ? void 0 : W.gift) == null ? void 0 : mt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const q = Nt("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return q.title = `Network reply: ${U.problem}`, [q];
  }
  function k(T, q, st = !1) {
    var oe, se;
    const W = q.player, ut = BigInt(q.amount), mt = st ? [] : [Nt("p", `🎁 ${u(q)} sent you “${W.title}”${W.subtitle ? ` by ${W.subtitle}` : ""}: ${$r(W).length} ${$r(W).length === 1 ? "song" : "songs"} and ${pc(ut).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!T.root && ["fund", "ready", "over", "link"].includes(T.step))) {
      if (st) return mt;
      if (mt.push(Nt("p", T.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : T.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), T.step === "intro") {
        const be = document.createElement("details");
        be.className = "ppp-how";
        const _e = document.createElement("summary");
        _e.textContent = "How does this work?", be.append(_e, Nt("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), mt.push(be);
      }
      return mt;
    }
    if (T.walletCannotAlbums)
      return mt.push(Nt("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), mt;
    const Rt = (se = (oe = T.gate) == null ? void 0 : oe.gifts) == null ? void 0 : se.turnstileSiteKey;
    return Rt && !g.token ? mt.push(Nt("p", "One quick check and it is yours:", "ppp-mute"), b(Rt)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(T)), mt.push(...I(T, "Sending your album…")), mt;
  }
  function I(T, q) {
    const st = [];
    return e.claiming || e.waiting ? st.push(Nt("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : q, "ppp-cyan")) : e.retry && st.push(Nt("p", e.retry.text, "ppp-warn"), Cn("Try now", () => {
      clearTimeout(y), e.retry = void 0, E(T);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? st.push(Nt("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Cn("Forget this gift link here", h, "quiet")) : e.error && st.push(Nt("p", e.error, "ppp-bad"), Cn("Try again", () => {
      e.error = void 0, E(T);
    })), st;
  }
  const M = (T) => {
    var q;
    return !!e && !e.done && !e.error && i() && !!T.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !T.linked && !T.creditedTo && (T.createdHere || T.brandNew || !!((q = e.view) != null && q.player)) && (T.balance ?? 0n) === 0n && !T.entries.length);
  };
  function tt(T, q = {}) {
    var je, pn, En, Fn;
    const st = F(T);
    if (!e || ["off", "elsewhere"].includes(T.step)) return st;
    const W = e.view;
    if (e.error && !W) return [Nt("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!W) return [Nt("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return st;
    if (W.status === "claimed" || W.status === "claiming") return [Nt("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(W.status)) return [Nt("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (W.status === "pending-deposit") return [Nt("p", `🎁 ${u(W)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (W.player) return [...k(T, W, !!q.bare), ...st];
    const ut = !!T.listening && (!(T.createdHere || T.brandNew) || !!T.linked || !!T.creditedTo || (T.balance ?? 0n) > 0n || T.entries.length > 0), mt = ut ? ((je = t.claimNew) == null ? void 0 : je.call(t, T)) ?? null : null, Wt = mt ? ((pn = t.replaceOld) == null ? void 0 : pn.call(t, T)) ?? null : null;
    if (mt && Wt)
      return [
        Nt("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Cn("Replace my old player", Wt, "primary"),
        Cn("Keep both players", mt, "quiet"),
        Cn("Not now", h, "quiet")
      ];
    if (mt)
      return [
        Nt("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Cn("Claim it as a new player", mt, "primary"),
        Cn("Not now", h, "quiet")
      ];
    if (ut)
      return [Nt("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Cn("Forget this gift link here", h, "quiet")];
    const Rt = BigInt(W.amount), oe = pc(Rt).toLocaleString(), se = Nt(
      "p",
      `🎁 ${u(W)} sent you ${kr(Rt)} STX of on-chain music: about ${oe} paid plays.`,
      "ppp-gift"
    ), be = q.bare ? [] : [se], _e = !!T.listening && (T.createdHere || T.brandNew) && !T.linked && !T.creditedTo && T.step === "fund" && (T.balance ?? 1n) === 0n && !T.depositPending && !T.entries.length, Re = (Fn = (En = T.gate) == null ? void 0 : En.gifts) == null ? void 0 : Fn.turnstileSiteKey;
    return _e ? (Re && !g.token ? be.push(Nt("p", "One quick check and it is yours:", "ppp-mute"), b(Re)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(T)), be.push(...I(T, "Sending your gift…"))) : T.step === "intro" ? q.bare || be.push(Nt("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : T.listening && T.linked ? be.push(Nt("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Cn("Forget this gift link here", h, "quiet")) : T.listening && (T.balance ?? 0n) > 0n && be.push(Nt("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Cn("Forget this gift link here", h, "quiet")), be;
  }
  async function it(T, q, st) {
    var W;
    try {
      const ut = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(T));
      if ((W = ut == null ? void 0 : ut.gift) != null && W.returnTo) return { ok: !0, funder: ut.gift.returnTo, txId: ut.gift.txid ?? void 0, amount: ut.gift.amount, distinct: 1 };
    } catch {
      if (st) return { ok: !1 };
    }
    return q();
  }
  const nt = Nt("div", "", "ppp-gift-fold");
  let j = 250000n, S = "", N = "";
  const Y = (T) => {
    try {
      const q = JSON.parse(t.store.get(Wy(T)) || "[]");
      return Array.isArray(q) ? q : [];
    } catch {
      return [];
    }
  }, P = (T, q) => t.store.set(Wy(T), JSON.stringify(q.slice(0, 50)));
  async function ot(T) {
    const q = Y(T);
    for (const st of q)
      if (!(st.view && ["claimed", "refunded", "expired"].includes(st.view.status)))
        try {
          st.view = !st.view || st.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: st.id, ...st.txid ? { txid: st.txid } : {} }) }) : await t.json("/radio/gift?id=" + st.id), st.error = void 0;
        } catch (W) {
          st.error = W.message;
        }
    P(T, q), t.changed();
  }
  async function Q(T) {
    if (S) return;
    S = "Starting your gift…", N = "", t.changed();
    let q = null;
    try {
      q = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: T, amount: j.toString() }) });
      const st = Y(T);
      st.unshift({ id: q.id, code: q.code, amount: j.toString(), at: t.now() }), P(T, st), S = "Approve the gift in your wallet…", t.changed();
      const W = await t.pay(T, q.depositTo, BigInt(q.deposit), q.memo), ut = Y(T), mt = ut.find((Wt) => Wt.id === q.id);
      mt && (mt.txid = W, mt.view = { status: "pending-deposit", amount: j.toString(), source: "friend", from: T, label: "", expires: 0 }), P(T, ut), N = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ot(T);
    } catch (st) {
      N = st.message || "Not sent.";
    } finally {
      S = "", t.changed();
    }
  }
  const Yt = (T) => "xtrata.radio.gift.players.v1:" + T, Ut = (T) => {
    try {
      const q = JSON.parse(t.store.get(Yt(T)) || "[]");
      return Array.isArray(q) ? q.filter((st) => st && /^[0-9a-f]{16}$/.test(st.id)) : [];
    } catch {
      return [];
    }
  };
  async function rt(T, q) {
    var st;
    if (!S) {
      S = "Checking the player…", N = "", t.changed();
      try {
        const W = q.tracks.split(/[\s,]+/).filter(Boolean).map((be) => Number(be.replace(/^#/, ""))), ut = (q.explicit ?? "").split(/[\s,]+/).map((be) => be.replace(/^#/, "")).filter(Boolean).map(Number), mt = b2({ title: q.title.trim(), subtitle: q.subtitle.trim(), tracks: W, cover: (st = q.cover) != null && st.trim() ? Number(q.cover.trim().replace(/^#/, "")) : null, ...ut.length ? { explicit: ut } : {} });
        S = "Sign in your wallet…", t.changed();
        const Wt = { admin: T, hash: S2(mt), issued: t.now() }, Rt = await t.sign(T, CL(Wt));
        S = "Making the player…", t.changed();
        const oe = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: mt, request: Wt, signature: Rt }) }), se = Ut(T).filter((be) => be.id !== oe.id);
        se.unshift({ id: oe.id, title: oe.title, tracks: oe.tracks }), t.store.set(Yt(T), JSON.stringify(se.slice(0, 30))), N = `${oe.existing ? "That player already exists" : "Player made"} ✓ “${oe.title}” · ${oe.tracks} songs. Pick it below for a batch.`;
      } catch (W) {
        N = W.message || "Not made.";
      } finally {
        S = "", t.changed();
      }
    }
  }
  const C = (T, q) => EL(T || location.origin + "/radio.html", q), B = (T) => {
    try {
      const q = JSON.parse(t.store.get(Zy(T)) || "[]");
      return Array.isArray(q) ? q.filter((st) => st && /^[0-9a-f]{16}$/.test(st.id) && Array.isArray(st.codes)) : [];
    } catch {
      return [];
    }
  }, yt = (T, q) => t.store.set(Zy(T), JSON.stringify([...q.filter((st) => st.codes.length), ...q.filter((st) => !st.codes.length)].slice(0, 80))), wt = (T) => !!T.view && T.view.status === "live" && T.view.copies.waiting + T.view.copies.claiming + T.view.copies.refunding === 0, Ot = (T, q) => t.json(T, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(q) });
  let jt = 0;
  async function Vt(T) {
    const q = B(T);
    for (const W of q)
      if (!wt(W))
        try {
          W.view = !W.view || W.view.status === "pending-deposit" ? await Ot("/radio/gift/batch/confirm", { id: W.id, ...W.txid ? { txid: W.txid } : {} }) : await t.json("/radio/gift/batch?id=" + W.id), W.error = void 0;
        } catch (ut) {
          W.error = ut.message;
        }
    try {
      const W = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(T));
      for (const ut of (W == null ? void 0 : W.batches) ?? []) {
        const mt = q.find((Wt) => Wt.id === ut.id);
        if (mt) {
          mt.error || (mt.view = ut);
          continue;
        }
        q.push({ id: ut.id, codes: [], count: ut.count, amount: ut.amount, label: ut.label, player: ut.player, depositTo: "", deposit: ut.deposit, memo: ut.memo, at: 0, view: ut });
      }
    } catch {
    }
    const st = /* @__PURE__ */ new Map();
    for (const W of B(T)) (!st.has(W.id) || W.codes.length > st.get(W.id).codes.length) && st.set(W.id, W);
    for (const W of q) {
      const ut = st.get(W.id);
      ut ? st.set(W.id, { ...ut, view: W.view ?? ut.view, error: W.error, txid: ut.txid ?? W.txid, codes: ut.codes.length >= W.codes.length ? ut.codes : W.codes, depositTo: ut.depositTo || W.depositTo }) : st.set(W.id, W);
    }
    yt(T, [...st.values()]), t.changed();
  }
  async function At(T, q) {
    const st = B(T).find((W) => W.id === q);
    if (!(!st || !st.depositTo || S)) {
      S = "Approve the payment in your wallet…", N = "", t.changed();
      try {
        const W = await t.pay(T, st.depositTo, BigInt(st.deposit), st.memo), ut = B(T), mt = ut.find((Wt) => Wt.id === q);
        mt && (mt.txid = W), yt(T, ut), N = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", S = "", Vt(T);
      } catch (W) {
        N = `${/cancel/i.test(W.message) ? "Payment cancelled." : W.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        S = "", t.changed();
      }
    }
  }
  async function gt(T, q, st, W) {
    if (S) return;
    if (!q.ok) {
      N = q.reason, t.changed();
      return;
    }
    S = "Sign in your wallet…", N = "", t.changed();
    let ut = null;
    try {
      const mt = { creator: T, count: q.count, amount: q.amount.toString(), label: st, issued: t.now(), ...W ? { player: W } : {} }, Wt = await t.sign(T, qC(mt));
      S = "Making your links…", t.changed(), ut = await Ot("/radio/gift/batch", { request: mt, signature: Wt });
      const Rt = B(T);
      Rt.unshift({ id: ut.id, codes: ut.codes, count: q.count, amount: ut.amount, label: st, player: W ?? null, depositTo: ut.depositTo, deposit: ut.deposit, memo: ut.memo, at: t.now() }), yt(T, Rt);
    } catch (mt) {
      N = mt.message || "Not made.", S = "", t.changed();
      return;
    }
    S = "", t.changed(), await At(T, ut.id);
  }
  async function $t(T, q, st) {
    if (!S) {
      S = "Sign in your wallet (nothing is spent)…", N = "", t.changed();
      try {
        const W = { creator: T, batch: q, days: st, issued: t.now() }, ut = await t.sign(T, eT(W));
        S = "Extending…", t.changed();
        const mt = await Ot("/radio/gift/batch/extend", { request: W, signature: ut }), Wt = B(T);
        for (const Rt of (mt == null ? void 0 : mt.batches) ?? []) {
          const oe = Wt.find((se) => se.id === Rt.id);
          oe && (oe.view = Rt, oe.error = void 0);
        }
        yt(T, Wt), N = mt != null && mt.extended ? `Extended ✓ ${mt.extended === 1 ? "That batch has" : `${mt.extended} batches have`} ${st} more days.` : "There was nothing live to extend.";
      } catch (W) {
        N = /cancel/i.test(W.message || "") ? "Cancelled. Nothing changed." : W.message || "Not extended.";
      } finally {
        S = "", t.changed();
      }
    }
  }
  const pe = (T) => Math.max(0, Math.ceil((T - t.now()) / 864e5));
  function K(T, q) {
    const st = q.filter((mt) => {
      var Wt;
      return ((Wt = mt.view) == null ? void 0 : Wt.status) === "live" && mt.view.copies.waiting > 0;
    });
    if (!st.length) return null;
    const W = Math.min(...st.map((mt) => mt.view.expires)), ut = Nt("p", "", "ppp-batch-extend");
    ut.append(Nt("span", `${st.length} live ${st.length === 1 ? "batch" : "batches"} · the first runs out in ${pe(W)} days. Extend ${st.length === 1 ? "it" : "them all"}: `));
    for (const mt of Xy) {
      const Wt = Cn(`+${mt} days`, () => void $t(T, "all", mt), "tiny");
      Wt.disabled = !!S, ut.append(Wt);
    }
    return ut;
  }
  const A = () => _(!!ce.value, ge.value, en.value);
  function _(T, q, st) {
    const W = q === "max" ? WC(T) : Number(q), ut = N2(W, T), mt = Number(st);
    return !Number.isInteger(mt) || mt < 1 || mt > Sc ? { ok: !1, reason: `Make 1 to ${Sc} copies at a time.`, album: T, plays: W, amount: ut, count: mt } : JC(ut) ? { ok: !0, reason: "", album: T, plays: W, amount: ut, count: mt, bill: ZC(mt, ut, T) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: T, plays: W, amount: ut, count: mt };
  }
  const H = () => {
    var T;
    return ((T = t.batchDays) == null ? void 0 : T.call(t)) ?? QC;
  }, J = (T = A()) => {
    if (!T.ok) return T.reason;
    const q = T.bill;
    return `Each copy: ${T.plays.toLocaleString()} paid plays (${kr(q.holders)} to song holders, ${kr(q.fees)} network fees)${T.album ? `, ${kr(q.float)} for the album’s likes` : ""}, ${kr(q.reserve)} kept so a listener can return what is left, + ${kr(q.sendFee)} to send it = ${kr(q.perCopy)} STX. ${T.count} copies = ${kr(q.total)} STX, paid now in one payment. Copies nobody claims within ${H()} days come back to you, and you can extend that at any time.`;
  }, at = (T, q) => q.codes.map((st) => C(T, st)), bt = Nt("input");
  bt.type = "range", bt.min = String(w2), bt.max = String(Mp), bt.step = "10000", bt.value = String(j), bt.setAttribute("aria-label", "Gift amount");
  const It = Nt("p", "", "ppp-gift-amount"), ct = Cn("", () => {
    const T = t.main();
    T && Q(T);
  }, "primary"), et = () => {
    It.textContent = Dt(), ct.textContent = `Gift ${kr(j)} STX`;
  };
  bt.oninput = () => {
    j = BigInt(bt.value), et();
  };
  const Dt = () => `${kr(j)} STX · about ${pc(j).toLocaleString()} paid plays · you pay ${kr(j + xu)} STX with the network fee`;
  et();
  const qt = Nt("input");
  qt.maxLength = 60, qt.placeholder = "Title, e.g. Proof of Sound", qt.setAttribute("aria-label", "Player title");
  const Ke = Nt("input");
  Ke.maxLength = 80, Ke.placeholder = "Artist (optional)", Ke.setAttribute("aria-label", "Player subtitle");
  const ae = Nt("textarea");
  ae.rows = 3, ae.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", ae.setAttribute("aria-label", "Songs");
  const me = Nt("input");
  me.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", me.setAttribute("aria-label", "Explicit songs");
  const ue = Nt("input");
  ue.inputMode = "numeric", ue.placeholder = "Cover inscription number (optional), shown when the album loads", ue.setAttribute("aria-label", "Cover inscription");
  const ce = Nt("select");
  ce.setAttribute("aria-label", "Batch album");
  const ge = Nt("select");
  ge.setAttribute("aria-label", "Plays per copy");
  for (const T of [.../* @__PURE__ */ new Set([50, 100, 250, ...Rd])].sort((q, st) => q - st)) ge.append(gc(`${T.toLocaleString()} plays`, String(T)));
  ge.append(gc("Max (1 STX)", "max")), ge.value = String(Rd[0]);
  const en = Nt("input");
  en.type = "number", en.min = "1", en.max = String(Sc), en.value = "10", en.setAttribute("aria-label", "Copies");
  const D = Nt("input");
  D.maxLength = 40, D.placeholder = "Label, e.g. Opera launch", D.setAttribute("aria-label", "Batch label");
  const V = Nt("p", "", "ppp-mute"), Z = () => {
    V.textContent = J();
  };
  for (const T of [ce, ge, en])
    T.oninput = Z, T.onchange = Z;
  Z();
  let R = null, lt = 0;
  async function kt() {
    lt = t.now();
    try {
      R = cT(await t.json("/radio/giveaway/players"));
    } catch {
      R = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const Ht = (T, q) => {
    var W;
    if (((W = Yy(B(T), t.now()).next) == null ? void 0 : W.n) !== q.n) {
      N = "That batch is already made. Check again.", t.changed();
      return;
    }
    gt(T, _(!1, String(q.plays), String(q.count)), q.label);
  };
  function we(T) {
    var Wt;
    const q = Yy(B(T), t.now()), st = Hp(), W = Nt("div", "", "ppp-drop");
    W.append(
      Nt("p", `The ${st.players.toLocaleString("en-GB")} players (admin) · ${q.done} of ${st.batches} batches live`, "ppp-cyan"),
      Nt("p", `${st.tiers.map((Rt) => `${Rt.count} ${Ti(Rt.id).name}`).join(", ")}. ${st.batches} batches, ${kr(st.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ut = Nt("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Rt of q.steps) {
      const oe = Nt("li"), se = Rt.state === "live" ? "✓" : Rt.state === "touched" ? "!" : Rt.state === "todo" ? "○" : "…";
      if (oe.append(Nt("span", `${se} ${Rt.step.n}. ${Ti(Rt.step.tier).name} · ${Rt.step.count} × ${Rt.step.plays.toLocaleString("en-GB")} plays · ${kr(Rt.step.deposit)} STX`, "t"), Nt("span", Rt.detail, Rt.state === "live" ? "ppp-ok" : Rt.state === "touched" ? "ppp-warn" : "ppp-mute")), Rt.state === "todo" && ((Wt = q.next) == null ? void 0 : Wt.n) === Rt.step.n) {
        const be = Cn("Sign and pay", () => Ht(T, Rt.step), "tiny");
        be.disabled = !!S, oe.append(be);
      }
      if (Rt.state === "unpaid" && Rt.batch) {
        const be = Cn("Pay now", () => void At(T, Rt.batch.id), "tiny");
        be.disabled = !!S, oe.append(be);
      }
      ut.append(oe);
    }
    W.append(ut);
    for (const Rt of q.problems) W.append(Nt("p", Rt, "ppp-warn"));
    q.ready ? W.append(
      Nt("p", `All ${st.batches} batches are live: ${q.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      jr("drop-copy", `Copy the ${q.codes.length.toLocaleString("en-GB")} links`, () => q.codes.join(`
`), "tiny", t.changed)
    ) : W.append(Nt("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - lt > 6e4 && kt(), R && W.append(Nt("p", R.text, R.ok ? "ppp-ok" : "ppp-mute"));
    const mt = Cn("Check again", () => {
      jt = t.now(), Vt(T), kt();
    }, "tiny");
    return mt.disabled = !!S, W.append(mt), W;
  }
  function ye(T, q, st) {
    const W = q.view, ut = W == null ? void 0 : W.copies, mt = q.error ? q.error : !W || W.status === "pending-deposit" ? q.txid ? "payment confirming…" : "waiting for your payment" : `${ut.claimed} of ${W.count} claimed${ut.refunding + ut.refunded ? ` · ${ut.refunded} refunded${ut.refunding ? `, ${ut.refunding} on their way` : ""}` : ""}`, Wt = Nt("li");
    if (Wt.append(Nt("span", `${q.label || "Batch"} · ${q.count} × ${kr(BigInt(q.amount))} STX`, "t"), Nt("span", mt, "ppp-mute")), !q.txid && q.depositTo && (!W || W.status === "pending-deposit") && Wt.append(Cn("Pay now", () => void At(T, q.id), "tiny")), (W == null ? void 0 : W.status) === "live" && ut.waiting > 0) {
      Wt.append(Nt("span", `${pe(W.expires)} days left`, "ppp-mute"));
      for (const Rt of Xy) {
        const oe = Cn(`+${Rt}`, () => void $t(T, q.id, Rt), "tiny");
        oe.title = `Extend this batch by ${Rt} days (a signature, no payment)`, oe.setAttribute("aria-label", `Extend ${q.label || "this batch"} by ${Rt} days`), oe.disabled = !!S, Wt.append(oe);
      }
    }
    if (q.codes.length && (W == null ? void 0 : W.status) === "live") {
      const Rt = at(st, q);
      Wt.append(
        jr("batch-copy:" + q.id, "Copy all links", () => Rt.join(`
`), "tiny", t.changed),
        jr("batch-csv:" + q.id, "Copy as CSV", () => ["copy,link", ...Rt.map((oe, se) => `${se + 1},${oe}`)].join(`
`), "tiny", t.changed)
      );
    } else q.codes.length || Wt.append(Nt("span", "links were made on another device", "ppp-mute"));
    return Wt;
  }
  const vt = Nt("select");
  vt.setAttribute("aria-label", "Plays in each copy");
  for (const T of [.../* @__PURE__ */ new Set([50, 100, 250, ...Rd])].sort((q, st) => q - st)) vt.append(gc(`${T.toLocaleString()} plays`, String(T)));
  vt.value = "50";
  const xe = Nt("input");
  xe.type = "number", xe.min = "1", xe.max = String(Sc), xe.value = "10", xe.setAttribute("aria-label", "How many copies");
  const Jt = Nt("input");
  Jt.maxLength = 40, Jt.placeholder = "A note recipients see, e.g. Launch week (optional)", Jt.setAttribute("aria-label", "Note for recipients");
  const Qt = Nt("p", "", "ppp-mute");
  function le(T, q, st) {
    const W = () => _(!0, vt.value, xe.value), ut = () => {
      Qt.textContent = J(W());
    };
    for (const _e of [vt, xe])
      _e.oninput = ut, _e.onchange = ut;
    ut();
    const mt = () => (Jt.value.trim() || q.title).replace(/[^ -~]/g, "").slice(0, 40), Wt = Cn("Sign, pay and make links", () => {
      gt(T, W(), mt(), q.id);
    }, "primary");
    Wt.disabled = !!S;
    const Rt = (_e, Re) => {
      const je = Nt("label", _e);
      return je.append(Re), je;
    }, oe = [
      Nt("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Rt("Plays in each ", vt),
      Rt("Copies ", xe),
      Jt,
      Qt,
      Wt
    ];
    t.now() - jt > 3e4 && (jt = t.now(), Vt(T));
    const se = B(T).filter((_e) => _e.player === q.id);
    if (se.length) {
      const _e = Nt("ul", "", "ppp-gift-list");
      for (const Re of se.slice(0, 10)) _e.append(ye(T, Re, st));
      oe.push(_e);
    }
    const be = K(T, B(T));
    return be && oe.push(be), S && oe.push(Nt("p", S, "ppp-cyan")), N && oe.push(Nt("p", N, /✓/.test(N) ? "ppp-ok" : "ppp-warn")), oe;
  }
  function An(T) {
    var ut, mt;
    const q = (ut = T.gate) == null ? void 0 : ut.gifts;
    if (!(q != null && q.enabled) || !q.admin || ["off", "elsewhere", "unsupported"].includes(T.step)) return null;
    const st = t.main(), W = [Nt("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!st)
      W.push(Nt("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Cn("Connect Stacks wallet", Eu, "primary"));
    else if (q.admin) {
      const Wt = Nt("div", "", "ppp-gift-admin"), Rt = (Re, je) => {
        const pn = Nt("label", Re);
        return pn.append(je), pn;
      }, oe = Ut(st);
      Wt.append(
        Nt("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        qt,
        Ke,
        ae,
        ue,
        me,
        Cn("Sign and make player", () => void rt(st, { title: qt.value, subtitle: Ke.value, tracks: ae.value, cover: ue.value, explicit: me.value }))
      );
      const se = Cn("Sign, pay and make links", () => {
        gt(st, A(), D.value.trim(), ce.value || void 0);
      });
      se.disabled = !!S;
      const be = ce.value;
      ce.replaceChildren(gc("No album (starter copies)", ""), ...oe.map((Re) => gc(`${Re.title} · ${Re.tracks} songs`, Re.id))), oe.some((Re) => Re.id === be) && (ce.value = be), Z(), Wt.append(
        Nt("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${H()} days unless you extend`, "ppp-cyan"),
        Rt("Album ", ce),
        Rt("Plays each ", ge),
        Rt("Copies ", en),
        D,
        V,
        se
      ), t.now() - jt > 3e4 && (jt = t.now(), Vt(st));
      const _e = B(st);
      if (_e.length) {
        const Re = Nt("ul", "", "ppp-gift-list");
        for (const pn of _e.slice(0, 20)) Re.append(ye(st, pn, ((mt = T.gate) == null ? void 0 : mt.radioUrl) ?? null));
        Wt.append(Re);
        const je = K(st, _e);
        je && Wt.append(je);
      }
      Wt.append(we(st)), W.push(Wt);
    }
    return S && W.push(Nt("p", S, "ppp-cyan")), N && W.push(Nt("p", N, /✓/.test(N) ? "ppp-ok" : "ppp-warn")), nt.replaceChildren(...W), nt;
  }
  return { banner: tt, funder: it, renderFold: An, copies: le, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: h, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: M };
}
const dT = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function fT(t) {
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
const hT = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function pT(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = hT(o);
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
function gT(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const yh = /* @__PURE__ */ new Set(), Dc = (t) => (yh.add(t), () => {
  yh.delete(t);
}), $u = () => {
  for (const t of [...yh])
    try {
      t();
    } catch {
    }
}, Jy = "xtrata:al-thumb:v1:", Up = "-", yc = 96, yT = 24 * 1024 * 1024, Qn = /* @__PURE__ */ new Map(), Qy = /* @__PURE__ */ new Set(), mh = [];
let Xd = !1, Kd;
const Fc = (t, e) => {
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
          r.width = r.height = yc, s.fillStyle = "#143a40", s.fillRect(0, 0, yc, yc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, yc, yc), e(r.toDataURL("image/jpeg", 0.82));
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
async function mT(t) {
  var a, d, h, u, g;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((h = e.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let v = 0;
    for (; ; ) {
      const y = r.slice(v).search(/<img\b/i);
      if (y < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const E = v + y, U = r.indexOf(">", E);
      if (U < 0)
        return r = r.slice(E), null;
      const F = r.slice(E, U + 1), k = F.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const I = F.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (I) return "/inscription/" + I[1];
      v = U + 1;
    }
  }, i = (g = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : g.call(u);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: b, value: v } = await i.read();
    if (b) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const y = o(!1);
    if (y)
      return await i.cancel(), y;
    if (s > yT)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function wT() {
  if (!Xd) {
    Xd = !0;
    try {
      for (; mh.length; ) {
        const t = mh.shift();
        if (!Qn.has(t))
          try {
            const e = await mT(t);
            if (e === null) continue;
            if (!e) {
              Qn.set(t, ""), Fc(t, Up), $u();
              continue;
            }
            const n = await Op(e);
            Qn.set(t, n), n.startsWith("data:image/jpeg") && Fc(t, n), $u();
          } catch {
          }
      }
    } finally {
      Xd = !1;
    }
  }
}
function fo(t, e) {
  if (e && !Qn.get(t) ? (Qn.set(t, e), Op(e).then((r) => {
    r !== e && (Qn.set(t, r), r.startsWith("data:image/jpeg") && Fc(t, r), $u());
  })) : e === "" && !Qn.has(t) && Qn.set(t, ""), Qn.has(t)) return Qn.get(t);
  const n = Fc(t);
  if (n != null) {
    const r = n === Up ? "" : n;
    return Qn.set(t, r), r;
  }
  return Qy.has(t) || (Qy.add(t), mh.push(t), Kd || (Kd = setTimeout(() => {
    Kd = void 0, wT();
  }, 1200))), "";
}
function Nl(t) {
  if (Qn.has(t)) return Qn.get(t);
  const e = Fc(t);
  if (e == null) return null;
  const n = e === Up ? "" : e;
  return Qn.set(t, n), n;
}
const Yd = /* @__PURE__ */ new Map(), qd = /* @__PURE__ */ new Set();
function xa(t) {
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
const ma = 12, bT = 5e3, lr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, wa = (t, e, n = "") => {
  const r = lr("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function ST(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", a = "recent", d = !1, h = ma;
  const u = lr("div", "", "ppp-shelf-box");
  Dc(() => t.changed());
  const g = (P) => "xtrata.radio.shelf.pins.v1:" + P, b = (P) => "xtrata.radio.shelf.recent.v1:" + P, v = (P, ot) => {
    try {
      return JSON.parse(t.store.get(P) || "null") ?? ot;
    } catch {
      return ot;
    }
  }, y = (P) => new Set(v(g(P), []).filter((ot) => Number.isSafeInteger(ot))), E = (P) => {
    const ot = v(b(P), {}), Q = {};
    for (const [Yt, Ut] of Object.entries(ot)) Number.isSafeInteger(Number(Yt)) && typeof Ut == "number" && (Q[Number(Yt)] = Ut);
    return Q;
  };
  async function U(P) {
    if (!s) {
      s = !0, o = !1;
      try {
        const ot = [];
        let Q = 0, Yt = 0;
        for (let Ut = 0; Ut < bT / 100 + 1; Ut++) {
          const rt = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(P)}&after=${Q}&limit=100`);
          if (ot.push(...fT(rt == null ? void 0 : rt.shelf)), Yt = Number(rt == null ? void 0 : rt.total) || ot.length, !(rt != null && rt.next) || !Number.isSafeInteger(rt.next)) break;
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
  }, k = lr("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    c = k.value, h = ma, t.changed();
  };
  const I = lr("select");
  I.setAttribute("aria-label", "Sort albums");
  for (const P of dT) {
    const ot = document.createElement("option");
    ot.value = P.value, ot.textContent = P.label, I.append(ot);
  }
  I.onchange = () => {
    a = I.value, h = ma, t.changed();
  };
  const M = wa("", () => {
    d = !d, h = ma, t.changed();
  }, "tiny"), tt = lr("div", "", "ppp-shelf-tools");
  tt.append(k, I, M);
  const it = lr("div"), nt = lr("div");
  function j(P) {
    const ot = P.step === "off" || P.step === "elsewhere" ? void 0 : P.root;
    if (ot !== e && (e = ot, n = [], r = 0, i = -1 / 0, h = ma), !ot || P.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && U(ot), !n.length)
      return o ? (nt.replaceChildren(lr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), wa("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(nt), u) : null;
    const Q = y(ot), Yt = E(ot), Ut = pT(n.filter((C) => {
      var B;
      return !((B = t.archived) != null && B.call(t, C.player.id));
    }), { query: c, sort: a, pinnedOnly: d, pins: Q, recents: Yt });
    k.value !== c && (k.value = c), I.value = a, M.textContent = d ? "★ Pinned only" : "☆ Pinned only", M.setAttribute("aria-pressed", String(d));
    const rt = [];
    if (P.slot > 0 && rt.push(wa("← My player", () => t.open(0), "quiet")), !Ut.length) rt.push(lr("p", "No album matches that.", "ppp-mute"));
    else {
      const C = lr("ul", "", "ppp-shelf-list");
      for (const B of Ut.slice(0, h)) {
        const yt = lr("li", "", B.slot === P.slot ? "now" : ""), wt = Q.has(B.slot), Ot = wa(wt ? "★" : "☆", () => {
          const _ = new Set(Q);
          wt ? _.delete(B.slot) : _.add(B.slot), t.store.set(g(ot), JSON.stringify([..._])), t.changed();
        }, "tiny");
        Ot.setAttribute("aria-label", wt ? `Unpin ${B.player.title}` : `Pin ${B.player.title}`);
        const jt = [B.player.subtitle, `${$r(B.player).length} ${$r(B.player).length === 1 ? "song" : "songs"}`, B.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Vt = B.slot === P.slot, At = wa(Vt ? "Playing" : "Select", () => {
          t.store.set(b(ot), JSON.stringify(gT({ ...Yt, [B.slot]: t.now() }))), t.open(B.slot);
        }, Vt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        At.disabled = Vt, At.setAttribute("aria-label", Vt ? `${B.player.title}, playing now` : `Open ${B.player.title}`);
        const gt = $r(B.player)[0], $t = B.player.cover ?? (gt == null ? void 0 : gt.id), pe = $t ? fo(String($t)) : "", K = lr("span", "", "ppp-shelf-art");
        if (pe) {
          const _ = document.createElement("img");
          _.src = pe, _.alt = "", _.decoding = "async", K.append(_);
        } else K.textContent = "💿";
        const A = lr("span", "", "ppp-shelf-txt");
        A.append(lr("span", B.player.title, "t"), lr("span", jt, "ppp-mute")), yt.append(Ot, K, A, At), C.append(yt);
      }
      rt.push(C), Ut.length > h && rt.push(wa(`Show more (${Ut.length - h} left)`, () => {
        h += ma, t.changed();
      }, "quiet"));
    }
    return o && rt.push(lr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), it.replaceChildren(...rt), u.firstChild !== tt && u.replaceChildren(tt, it), u;
  }
  return { render: j, invalidate: F, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const P = E(e), ot = [...n].filter((Q) => Q.player).sort((Q, Yt) => (P[Yt.slot] ?? 0) - (P[Q.slot] ?? 0) || Yt.slot - Q.slot)[0];
    return ot ? { slot: ot.slot, title: ot.player.title } : null;
  }, all: () => n };
}
const tm = "http://www.w3.org/2000/svg", xT = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Iu(t = "", e = !1) {
  const n = document.createElementNS(tm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of xT) {
    const o = document.createElementNS(tm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Ce = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Xn = (t, e, n, r = !1) => {
  const s = Ce("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, P2 = (t) => t.toLocaleString(), em = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, vT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function Lu(t, e) {
  const n = Ce("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = Ce("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(Ce("i", "", s < e ? "✓" : String(s + 1)), Ce("span", "", r)), n.append(o);
  }), n;
}
function kT() {
  const t = Ce("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(Ce("span", "tier-disc__mark", "?")), t;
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
}, AT = (t) => t ? `Disc ${t} is yours` : Zn.gift.title, ET = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${P2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", $T = (t) => t ? `${P2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function nm(t, e = !1) {
  const n = Ce("div", "al-now" + (e ? " al-now--big" : "")), r = Ce("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = Ce("div", "al-now__t");
  s.append(Ce("b", "", t.title || "Playing now"), Ce("span", "", t.artist));
  const o = Ce("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Ce("s"), Ce("s"), Ce("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const IT = (t) => t ? `You got a ${t.name} player` : Zn.landed.title;
function LT(t, e = !0) {
  const n = Ce("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(Ce("span", "tier-disc__mark", t.mark)), n;
}
function CT(t) {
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
      const o = Ce("header", "al-top"), i = Ce("a", "al-brand");
      i.href = "/radio", i.append(Iu("al-logo"), Ce("span", "", "Xtrata "), Ce("b", "", "Music")), o.append(i);
      const c = Ce("div", "al-body al-body--welcome"), a = Ce("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        a.append(Ce("p", "al-welcome-wait", Zn.checking));
      else {
        const g = vT(d);
        g >= 0 && a.append(Lu(d === "new" ? em.fresh : em.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? a.append(LT(r.tier)) : d === "gift" || d === "arriving" ? a.append(kT()) : d === "new" && a.append(Iu("al-hero-mark"));
        const b = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (a.append(Ce("h1", "", d === "landed" ? IT(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? AT(r.spot) : v ? Zn.installedNew.title : Zn[d].title)), b && d === "arriving" ? a.append(nm(b, !0)) : a.append(Ce("p", "", d === "gift" ? ET(r.plays, r.from, r.mystery) : d === "landed" ? $T(r.plays) : v ? Zn.installedNew.body : Zn[d].body)), b && d !== "arriving" && a.append(nm(b)), r.status.length) {
          const y = Ce("div", "al-status");
          y.setAttribute("role", "status"), y.append(...r.status), a.append(y);
        }
        if (r.asking) a.append(Ce("p", "al-hint al-hint--ask", Zn.asking));
        else if (d === "back" && r.claimNew) {
          const y = Zn.backClaim;
          a.append(Ce("p", "al-hint", y.body)), r.canStart && r.replaceOld ? a.append(Xn("al-primary", y.replace, r.replaceOld, r.busy), Ce("p", "al-hint", y.replaceHint), Xn("al-link", y.both, r.claimNew, r.busy), Xn("al-link", y.unlock, r.unlock, r.busy)) : r.canStart && a.append(Xn("al-primary", y.primary, r.claimNew, r.busy), Ce("p", "al-hint", y.hint), Xn("al-link", y.unlock, r.unlock, r.busy)), a.append(Xn("al-link", Zn.back.full, r.full));
        } else if (d === "gift") {
          const y = Zn.gift;
          if (r.canStart) {
            const E = Xn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? y.play : y.primary, r.start, r.busy);
            a.append(E, Ce("p", "al-hint", y.hint));
          }
          r.canStart ? a.append(Xn("al-link", y.returning, r.returning, r.busy)) : a.append(Xn("al-link", y.full, r.full));
        } else if (d === "new" && r.installed) {
          const y = Zn.installedNew;
          r.canStart && a.append(Xn("al-primary", y.primary, r.returning, r.busy), Ce("p", "al-hint", y.hint), Xn("al-link", y.fresh, r.start, r.busy)), a.append(Xn("al-link", Zn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const y = Zn[d];
          r.canStart && a.append(Xn("al-primary", y.primary, d === "back" ? r.unlock : r.start, r.busy), Ce("p", "al-hint", y.hint)), r.canStart && a.append(Xn("al-link", y.returning, r.returning, r.busy)), a.append(Xn("al-link", y.full, r.full));
        } else if (d === "landed") {
          if (a.append(Xn("al-primary", (h = r.now) != null && h.playing ? Zn.landed.playing : Zn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            a.append(Ce("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const y of r.albums) {
              const E = Xn("al-album", "", y.run);
              if (y.cover) {
                const F = Ce("img", "al-album__art");
                F.src = y.cover, F.alt = "", E.classList.add("al-album--art"), E.append(F);
              }
              const U = Ce("span", "al-album__t");
              U.append(Ce("b", "", y.title), Ce("span", "", y.by)), E.append(U), a.append(E);
            }
          }
        } else d === "empty" && a.append(Xn("al-primary", Zn.empty.primary, r.restock), Xn("al-link", Zn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(o, c);
    }
  };
}
const TT = 20, NT = ["Album", "Passkey", "Listen"], nr = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, Tn = {
  grid: nr('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: nr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: nr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: nr('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: nr('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: nr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: nr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: nr('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: nr('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: nr('<path d="M6 9l6 6 6-6"/>', 18),
  right: nr('<path d="M9 6l6 6-6 6"/>', 16),
  close: nr('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: nr('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: nr('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: nr('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: nr('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: nr('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function St(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const cr = (t, ...e) => St("button", { type: "button", ...t }, ...e), Bl = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, mc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, BT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, MT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function rm(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function a(S) {
    var Y, P, ot;
    if (!S || !Number.isSafeInteger(S)) return "";
    const N = (ot = (P = (Y = e.radio()) == null ? void 0 : Y.getState) == null ? void 0 : P.call(Y)) == null ? void 0 : ot.albumCover;
    return N != null && N.url && Number(N.tokenId) === S ? N.url : xa(S);
  }
  Dc(() => j());
  function d(S) {
    var Y;
    o = S, S ? c.dataset.sheet = S : delete c.dataset.sheet;
    const N = document.querySelector(".side");
    if (S && S !== "more") {
      for (const Q of MT[S]) {
        const Yt = N == null ? void 0 : N.querySelector(Q);
        Yt && (Yt.open = !0);
      }
      const P = document.getElementById("sheetTitle");
      P && (P.textContent = BT[S]);
      const ot = document.getElementById("sheetExtra");
      ot && ot.replaceChildren(...S === "music" ? [u()] : []), (Y = N == null ? void 0 : N.scrollTo) == null || Y.call(N, { top: 0 });
    }
    j();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (S) => {
    S.key === "Escape" && o && c.dataset.view === "album" && d("");
  });
  const u = () => cr(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    St("span", { class: "al-row-i", html: Tn.radio }),
    St("span", { class: "al-row-t" }, St("b", {}, "Xtrata Radio"), St("small", {}, "Every song on-chain · FM, liked, all")),
    St("span", { class: "al-row-go", html: Tn.right })
  );
  let g = null, b = !1;
  const v = () => {
    var N;
    const S = e.radio();
    b || !(S != null && S.subscribe) || (b = !0, S.subscribe((Y) => {
      g = Y, (s == null ? void 0 : s.mode) === "open" && j();
    }), g = ((N = S.getState) == null ? void 0 : N.call(S)) ?? null);
  };
  r || setInterval(() => {
    var P, ot;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const S = (ot = (P = e.radio()) == null ? void 0 : P.getPosition) == null ? void 0 : ot.call(P), N = t.querySelector(".al-bar > i"), Y = t.querySelectorAll(".al-times span");
    !S || !N || (N.style.width = S.duration ? `${Math.min(100, S.current / S.duration * 100)}%` : "0%", Y.length === 2 && (Y[0].textContent = Bl(S.current || 0), Y[1].textContent = S.duration ? Bl(S.duration) : "–:––"));
  }, 500);
  let y = "", E = null;
  function U(S, N, Y = {}) {
    const P = Y.song || a(S.cover), Q = [P ? St("img", { src: P, alt: Y.song ? "Song artwork" : `${S.title} cover` }) : St("div", { class: "al-cover-fallback" }, St("b", {}, S.title), S.subtitle ? St("span", {}, S.subtitle) : null), Y.paused ? St("span", { class: "al-paused" }, St("i", { html: Tn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Yt = "al-cover" + (N ? "" : " al-cover--small") + (Y.paused ? " is-paused" : "");
    return Y.flip ? (Q.push(St("span", { class: "al-flip", "aria-hidden": "true", html: Tn.flip })), cr({ class: Yt + " is-flippable", "aria-label": Y.flipped ? "Show this song’s artwork" : `Show the ${S.title} cover`, onClick: Y.flip }, ...Q)) : St("div", { class: Yt }, ...Q);
  }
  function F(S) {
    return S.plays === null || S.plays === void 0 ? St("span", { class: "al-chip al-chip--quiet" }, S.playsComing ? "Plays on their way…" : "…") : S.plays === 0 ? St("span", { class: "al-chip al-chip--out" }, S.playsComing ? "Plays on their way…" : "No plays left") : St("span", { class: "al-chip" + (S.plays <= TT ? " al-chip--low" : "") }, `${mc(S.plays, "play", "plays")} left`);
  }
  function k(S) {
    const N = S.player, Y = N.tracks.filter((ot) => !ot.hidden), P = [];
    return S.step !== void 0 && P.push(Lu(NT, S.step)), S.mode === "arrive" && S.from && P.push(St("p", { class: "al-from" }, St("span", { html: Tn.gift }), St("span", {}, St("b", {}, S.from), " sent you an album"))), P.push(U(N, !0)), P.push(St(
      "div",
      { class: "al-intro" },
      St("h1", {}, N.title),
      N.subtitle ? St("p", { class: "al-artist" }, N.subtitle) : null,
      Y.length ? St("p", { class: "al-songline" }, Y.map((ot) => ot.title || `#${ot.id}`).join(" · ")) : null,
      St("span", { class: "al-chip" }, [mc(Y.length, "song", "songs"), S.offered ? mc(S.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), S.status.length && P.push(St("div", { class: "al-status", role: "status" }, ...S.status)), P.push(St("div", { class: "al-grow" })), S.asking ? P.push(St("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : S.primary && P.push(cr({ class: "al-primary", onClick: S.primary.run, disabled: S.busy }, St("span", { html: Tn.playSmall }), S.primary.label)), S.hint && !S.asking && P.push(St("p", { class: "al-hint" }, S.hint)), S.secondary && !S.asking && P.push(cr({ class: "al-link", onClick: S.secondary.run, disabled: S.busy }, S.secondary.label)), P;
  }
  function I(S, N) {
    const { songs: Y, current: P, started: ot, own: Q, out: Yt, waiting: Ut } = N, rt = S.player, C = e.radio(), B = [];
    B.push(St("div", { class: "al-listhead" }, St("span", {}, St("b", {}, rt.title), ` · ${mc(Y.length, "song", "songs")}`), F(S)));
    const yt = a(rt.cover), wt = "album:" + rt.cover;
    yt && !Qn.has(wt) && (Qn.set(wt, yt), Op(yt).then((jt) => {
      jt !== yt && (Qn.set(wt, jt), j());
    }));
    const Ot = yt ? Qn.get(wt) || yt : "";
    return B.push(St("ol", { class: "al-tracks" }, ...Y.map((jt, Vt) => {
      const At = String(jt.id) === P, gt = fo(String(jt.id), At && ot ? Q : void 0);
      return St("li", {}, cr(
        { class: "al-track" + (At ? " is-on" : ""), "aria-label": `Play ${jt.title || "#" + jt.id}`, "aria-current": At ? "true" : void 0, disabled: Yt || Ut, onClick: () => {
          var $t;
          return ($t = C == null ? void 0 : C.playToken) == null ? void 0 : $t.call(C, jt.id);
        } },
        St(
          "span",
          { class: "al-th" + (gt ? "" : " is-blank") },
          gt ? St("img", { src: gt, alt: "", decoding: "async" }) : Ot ? St("img", { src: Ot, alt: "", decoding: "async" }) : null,
          gt ? null : St("span", { class: "al-n" }, String(Vt + 1)),
          At ? St("span", { class: "al-eq", html: Tn.eq }) : null
        ),
        St("span", { class: "al-tt" }, jt.title || `#${jt.id}`, jt.explicit ? St("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), B;
  }
  function M(S) {
    var gt;
    const N = S.player, Y = N.tracks.filter(($t) => !$t.hidden), P = e.radio(), ot = g == null ? void 0 : g.nowPlaying, Q = ot && N.tracks.some(($t) => String($t.id) === String(ot.tokenId)) ? String(ot.tokenId) : null, Yt = Q ? N.tracks.find(($t) => String($t.id) === Q) : null, Ut = S.plays === 0 && !S.playsComing, rt = !!S.playsComing && !S.plays, C = !!(g != null && g.playing) && !!Q, B = g == null ? void 0 : g.heart, yt = Q ? (gt = P == null ? void 0 : P.getPosition) == null ? void 0 : gt.call(P) : null;
    Q && (C || ((yt == null ? void 0 : yt.current) ?? 0) > 0.5) && (y = N.id);
    const wt = !!Q && y === N.id;
    E && E !== Q && (E = null);
    const Ot = wt ? String((ot == null ? void 0 : ot.cover) || "") : "", jt = !!Ot && E === Q, At = [U(N, !Ut, { song: jt ? "" : Ot, paused: wt && !C, flip: Ot ? () => {
      E = E === Q ? null : Q, j();
    } : void 0, flipped: jt })];
    if (At.push(St(
      "div",
      { class: "al-now" },
      St(
        "div",
        { class: "al-now-t" },
        St("div", { class: "al-song" }, Yt ? Yt.title || (ot == null ? void 0 : ot.title) || `#${Yt.id}` : N.title),
        St("div", { class: "al-artist" }, Yt ? Yt.artist || (ot == null ? void 0 : ot.artist) || N.subtitle : N.subtitle || "Press play")
      ),
      Q ? cr({ class: "al-icon" + (B != null && B.liked ? " is-on" : ""), "aria-label": B != null && B.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(B != null && B.liked)), disabled: !!(B != null && B.pending) || !!(B != null && B.locked) || rt, onClick: () => {
        var $t;
        return ($t = P == null ? void 0 : P.toggleLike) == null ? void 0 : $t.call(P);
      }, html: B != null && B.liked ? Tn.heartOn : Tn.heart }) : null
    )), Ut)
      At.push(St(
        "div",
        { class: "al-out" },
        St("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        St("p", { class: "al-out-t" }, "You've played this album out"),
        St("p", { class: "al-out-s" }, "Add plays to keep listening."),
        tt(S, !0)
      ));
    else {
      const $t = yt != null && yt.duration ? Math.min(100, yt.current / yt.duration * 100) : 0;
      At.push(St(
        "div",
        { class: "al-prog" },
        St("div", { class: "al-bar" }, St("i", { style: `width: ${$t}%` })),
        St("div", { class: "al-times" }, St("span", {}, Bl((yt == null ? void 0 : yt.current) || 0)), St("span", {}, yt != null && yt.duration ? Bl(yt.duration) : "–:––"))
      ));
    }
    return At.push(St(
      "div",
      { class: "al-ctl" + (Ut || rt ? " is-off" : "") },
      cr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ut || rt, onClick: () => {
        var $t;
        return ($t = P == null ? void 0 : P.prev) == null ? void 0 : $t.call(P);
      }, html: Tn.prev }),
      cr({ class: "al-play", "aria-label": C ? "Pause" : "Play", disabled: Ut || rt, onClick: () => {
        var $t;
        return ($t = P == null ? void 0 : P.playPause) == null ? void 0 : $t.call(P);
      }, html: C ? Tn.pause : Tn.play }),
      cr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ut || rt, onClick: () => {
        var $t;
        return ($t = P == null ? void 0 : P.next) == null ? void 0 : $t.call(P);
      }, html: Tn.next })
    )), S.status.length && At.push(St("div", { class: "al-status", role: "status" }, ...S.status)), At.push(...I(S, { songs: Y, current: Q, started: wt, own: Ot, out: Ut, waiting: rt })), At.push(St("div", { class: "al-grow" })), At.push(cr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      St("span", {}, "More ", St("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      St("span", { html: Tn.down })
    )), At;
  }
  function tt(S, N) {
    const Y = St("div", { class: "al-topups" + (N ? " al-topups--primary" : "") }), P = N ? [S.topUps[1] ?? S.topUps[0]] : [...S.topUps];
    for (const ot of P) {
      const Q = S.myPlays !== void 0 && S.myPlays >= ot && !S.playsComing && !S.busy;
      Y.append(cr({ class: "al-topup", disabled: !Q, onClick: () => e.topUp(ot) }, N ? `Add ${ot.toLocaleString()} plays` : `+${ot.toLocaleString()}`));
    }
    return N && Y.append(cr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), Y;
  }
  function it(S) {
    const N = S.myPlays !== void 0 && S.myPlays >= (S.topUps[0] ?? 0), Y = St(
      "div",
      { class: "al-card" },
      St("div", { class: "al-card-h" }, St("b", {}, `Add plays to ${S.player.title}`), St("span", { class: "al-mono" }, S.plays === null || S.plays === void 0 ? "" : `${S.plays.toLocaleString()} left`)),
      tt(S, !1),
      St("p", { class: "al-mute al-small" }, S.playsComing ? "Plays are on their way. Add more once they arrive." : S.myPlays === void 0 ? "Checking My player…" : N ? `Moved from My player · ${mc(S.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !N && !S.playsComing && S.myPlays !== void 0 ? cr({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), P = (Q, Yt, Ut, rt) => cr(
      { class: "al-row", onClick: rt },
      St("span", { class: "al-row-i", html: Q }),
      St("span", { class: "al-row-t" }, St("b", {}, Yt), St("small", {}, Ut)),
      St("span", { class: "al-row-go", html: Tn.right })
    ), ot = St(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      P(Tn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, j();
      }),
      i ? St("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return St(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      St("div", { class: "al-sheet-h" }, St("b", {}, "More"), cr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Tn.close })),
      S.mode === "open" ? Y : null,
      St(
        "div",
        { class: "al-rows" },
        P(Tn.grid, "My music", "Your albums and the radio", () => d("music")),
        P(Tn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        S.canMake ? P(Tn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        P(Tn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ot
      )
    );
  }
  function nt(S) {
    var Ut, rt;
    const N = S.player, Y = g == null ? void 0 : g.nowPlaying, P = Y && N.tracks.some((C) => String(C.id) === String(Y.tokenId)) ? String(Y.tokenId) : null, ot = !!(g != null && g.playing) && !!P, Q = P ? (rt = (Ut = e.radio()) == null ? void 0 : Ut.getPosition) == null ? void 0 : rt.call(Ut) : null;
    P && (ot || ((Q == null ? void 0 : Q.current) ?? 0) > 0.5) && (y = N.id);
    const Yt = !!P && y === N.id;
    return I(S, {
      songs: N.tracks.filter((C) => !C.hidden),
      current: P,
      started: Yt,
      own: Yt ? String((Y == null ? void 0 : Y.cover) || "") : "",
      out: S.plays === 0 && !S.playsComing,
      waiting: !!S.playsComing && !S.plays
    });
  }
  function j() {
    const S = s;
    if (r) {
      if (!S || S.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...nt(S));
      return;
    }
    if (!S) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const N = St(
      "header",
      { class: "al-top" },
      St("a", { class: "al-brand", href: "/radio" }, Iu("al-logo"), "Xtrata ", St("b", {}, "Music")),
      S.mode === "open" ? cr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Tn.grid }) : null
    ), Y = St("div", { class: "al-body al-body--" + S.mode }, ...S.mode === "open" ? M(S) : k(S));
    t.replaceChildren(N, Y, ...o === "more" ? [St("div", { class: "al-scrim", onClick: () => d("") }), it(S)] : []);
  }
  return {
    render(S) {
      if (r) {
        s = S, j();
        return;
      }
      const N = !!s;
      s = S, !S && (N || o) && (o = "", delete c.dataset.sheet), S ? c.dataset.view = "album" : delete c.dataset.view, S != null && S.asking ? c.dataset.asking = "1" : delete c.dataset.asking, j();
    },
    sheet: () => o,
    setSheet: d
  };
}
const _T = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", PT = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${_T}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, HT = (t) => PT("source|audio", t), UT = 48 * 1024 * 1024;
function OT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function DT(t) {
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
    var k, I, M;
    const b = "/inscription/" + h, v = await e(b, { signal: u }), y = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (y.startsWith("audio/"))
      return await ((I = v.body) == null ? void 0 : I.cancel()), b;
    if (!y.includes("text/html"))
      throw await ((M = v.body) == null ? void 0 : M.cancel()), new Error("not a song");
    const E = await v.text();
    if (E.length > UT) throw new Error("too large");
    const U = E.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return OT(U[1].replace(/&amp;/g, "&"));
    const F = g === 0 ? HT(E) : null;
    if (F) return a(Number(F), u, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var g;
    c();
    const u = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const b = await a(h, u.signal);
      if (u.signal.aborted) {
        b.startsWith("blob:") && URL.revokeObjectURL(b);
        return;
      }
      if (s = b, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          c(), i({ id: v, state: "error" });
        }
      })), (g = t.quiet) == null || g.call(t), r.src = b, await r.play(), u.signal.aborted) return;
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
const FT = ["Earned", "Claim", "Yours"], jT = ["Connect", "Link", "Name"], on = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Wn = (t, e, n, r = !1) => {
  const s = on("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, om = (t, e, n, r = !1) => {
  const s = Wn("al-album", "", n, r), o = on("span", "al-album__t");
  return o.append(on("b", "", t), on("span", "", e)), s.append(o), s;
}, RT = (t) => `No. ${String(t).padStart(4, "0")}`, zT = (t) => t.main ? t.linked ? 2 : 1 : 0;
function VT(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = on("div", "aw-art");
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
      const a = on("header", "al-top"), d = on("a", "al-brand");
      d.href = "/radio", d.append(Iu("al-logo"), on("span", "", "Xtrata "), on("b", "", "Music")), a.append(d);
      const h = on("div", "al-welcome"), u = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(u === "have" ? Lu(jT, zT(i)) : Lu(FT, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const F = on("div", "tier-disc tier-disc--mid");
        F.dataset.tier = i.tier.id, F.append(on("span", "tier-disc__mark", i.tier.mark)), h.append(F);
      } else if (u !== "have" && u !== "get") {
        const F = o(i);
        F.classList.toggle("aw-art--small", u === "name"), h.append(F);
      }
      const v = u === "ready" ? `Your ${g} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      h.append(on("h1", "", v));
      const y = (F, k = "") => h.append(on("p", k, F)), E = [];
      if (u === "ready")
        y(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), E.push(Wn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), on("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Wn("al-link", "Later", i.later));
      else if (u === "name")
        b ? (y(`Your record will carry ${b} beside your player’s address.`), E.push(Wn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), Wn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (y("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), E.push(
          om("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          om("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Wn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (y("Could not check for a .btc name just now.", "ppp-warn"), E.push(Wn("al-primary", "Check again", i.refresh, i.busy), Wn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), E.push(on("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), E.push(Wn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (y(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), E.push(Wn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? b ? (y(`Found it: ${b}. It goes on your plaque beside your player’s address.`), E.push(Wn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (y(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), E.push(Wn("al-primary", "Check again", i.refresh, i.busy))) : (y(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), E.push(Wn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (y("Connect the Leather or Xverse wallet that holds your .btc name."), E.push(Wn("al-primary", "Connect my wallet", i.connect, i.busy))), E.push(Wn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const F = on("ol", "aw-steps"), k = on("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const I = on("a", "", "Open BNS One ↗");
        I.href = "https://bns.one", I.target = "_blank", I.rel = "noopener", k.append(I);
        const M = on("li");
        M.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", on("span", "ppp-addr-full", i.player), i.copyAddress());
        const tt = on("li", "", "Check again, and your name shows on the preview before you claim.");
        F.append(k, M, tt), h.append(F), E.push(Wn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Wn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (y("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const F = on("p", "al-hint"), k = on("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", F.append(k), h.append(F);
        }
      } else if (y(`${g} record ${RT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), E.push(Wn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const F = on("a", "al-link", "Open it full screen ↗");
        F.href = `/i/${i.inscription}`, F.target = "_blank", F.rel = "noopener", E.push(F);
      }
      if (i.status.length) {
        const F = on("div", "al-status");
        F.setAttribute("role", "status"), F.append(...i.status), h.append(F);
      }
      i.asking ? h.append(on("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...E);
      const U = on("div", "al-body al-body--welcome");
      U.append(h), t.hidden = !1, t.replaceChildren(a, U);
    }
  };
}
const Tt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Un = (t, e, n = "") => {
  const r = Tt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Ml = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), sm = (t) => {
  const e = $r(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function _l(t, e, n = "", r = "") {
  const s = Tt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(Tt("span", e)), s;
}
const Wd = (t) => !!t && Kl(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function GT(t) {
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
  const g = (D, V, Z) => {
    const R = Array.isArray(V) ? V.filter(Kl) : [];
    u = { for: D, ids: new Set(R) }, Z && t.store.set(h(D), R.length ? JSON.stringify(R) : null);
  }, b = () => {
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
  const E = (D, V, Z) => {
    const R = Array.isArray(V) ? V.filter(Wd).map((lt) => ({ ...lt, hidden: !!lt.hidden })) : [];
    d = { for: D, albums: R, fresh: Z }, Z && t.store.set(a(D), JSON.stringify(R));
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
  async function k(D, V = "", Z) {
    const R = t.player();
    if (!R.address || !R.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, o = "", t.changed();
    try {
      const lt = await t.signShelf(D, V), kt = await t.json("/radio/release/shelf", Ml(Z ? { ...lt, fund: Z } : lt));
      return E(R.address, kt == null ? void 0 : kt.albums, !0), Array.isArray(kt == null ? void 0 : kt.archived) && g(R.address, kt.archived, !0), M(kt == null ? void 0 : kt.pay) ? it(R.address, kt.pay) : D === "add" && it(R.address, null, V), !0;
    } catch (lt) {
      return D !== "list" && (o = lt.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const I = (D) => "xtrata.radio.releases.orders.v1:" + D, M = (D) => !!D && /^[0-9a-f]{16}$/.test(D.order) && Kl(D.release) && typeof D.to == "string" && /^\d{1,12}$/.test(D.amount) && typeof D.memo == "string", tt = (D) => {
    if (!D) return {};
    try {
      const V = JSON.parse(t.store.get(I(D)) || "{}");
      return V && typeof V == "object" ? Object.fromEntries(Object.entries(V).filter(([, Z]) => M(Z))) : {};
    } catch {
      return {};
    }
  };
  function it(D, V, Z = (V == null ? void 0 : V.release) ?? "") {
    var lt;
    const R = tt(D);
    V ? R[V.release] = { ...((lt = R[V.release]) == null ? void 0 : lt.order) === V.order ? R[V.release] : {}, ...V } : delete R[Z], t.store.set(I(D), Object.keys(R).length ? JSON.stringify(R) : null);
  }
  const nt = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Map();
  async function S(D, V, Z = !1) {
    var R, lt;
    if (!nt.has(V.order)) {
      nt.add(V.order), j.set(V.order, t.now()), Z && (o = "", t.changed());
      try {
        const kt = await t.json("/radio/release/paid", Ml({ order: V.order, ...V.txid ? { txid: V.txid } : {} }));
        (kt == null ? void 0 : kt.status) === "paid" ? (it(D, null, V.release), V.split && ((R = t.albumArrived) == null || R.call(t)), ((lt = c == null ? void 0 : c.view) == null ? void 0 : lt.id) === V.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", nt.delete(V.order), (d == null ? void 0 : d.for) === D && (d.fresh = !1), t.player().unlocked && await k("list")) : (M(kt) && it(D, { ...V, ...kt }), Z && (kt == null ? void 0 : kt.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (kt) {
        /did not go through|does not pay this order/.test(kt.message || "") && it(D, { ...V, txid: void 0, status: "pending" }), (Z || V.txid) && (o = kt.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        nt.delete(V.order), t.changed();
      }
    }
  }
  async function N(D, V, Z) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        if (Z.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const R = Z.split ? await t.paySplit(D, Z) : await t.pay(D, Z.to, BigInt(Z.amount), Z.memo), lt = { ...Z, txid: R || void 0, status: "confirming" };
        it(V, lt), s = "", S(V, lt);
      } catch (R) {
        o = /cancel/i.test(R.message || "") ? "Payment cancelled. Nothing was sent." : R.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function Y(D) {
    const V = t.player();
    if (P(D) > 0n) {
      if (!await ot(D) || !V.address) return;
    } else if (!await k("add", D.id) || !V.address) return;
    const Z = tt(V.address)[D.id], R = t.main();
    Z && R && await N(R, V.address, Z);
  }
  const P = (D) => {
    var Z, R;
    const V = (R = (Z = D.edition) == null ? void 0 : Z.terms) == null ? void 0 : R.plays;
    return V && /^\d{1,12}$/.test(V) ? BigInt(V) : 0n;
  };
  async function ot(D) {
    const V = t.player();
    if (!V.address || !t.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let Z;
    try {
      Z = await t.album.next(V.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(Z) || Z < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let R = 0; R < 5; R++, Z++) {
      let lt;
      try {
        lt = await t.album.bind(Z);
      } catch (kt) {
        return o = kt.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await k("add", D.id, lt)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Q() {
    if (r || (r = !0, t.json("/radio/release/config").then((V) => {
      e = (V == null ? void 0 : V.enabled) === !0, n = { copies: e && (V == null ? void 0 : V.copies) === !0, sales: e && (V == null ? void 0 : V.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const V = c;
      V.error = "", t.json("/radio/release/view?id=" + V.id).then(
        (Z) => {
          Wd(Z) ? (V.view = Z, delete V.error) : V.error = "This release could not be read.";
        },
        (Z) => {
          V.error = Z.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const D = t.player();
    if (D.address) {
      (d == null ? void 0 : d.for) !== D.address && U(D.address), D.unlocked && !(d != null && d.fresh) && !v && t.now() - y > 6e4 && (y = t.now(), k("list"));
      for (const V of Object.values(tt(D.address)))
        if ((V.txid || V.status === "confirming") && !nt.has(V.order) && t.now() - (j.get(V.order) ?? -1 / 0) > 2e4) {
          const Z = D.address;
          S(Z, V).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const Yt = () => e ? F().filter((D) => !D.hidden) : [];
  function Ut(D, V) {
    const Z = Tt("ol", "", "ppp-rel-songs");
    return D.forEach((R, lt) => {
      const kt = Tt("li");
      kt.append(_l(t.art.song(R.id, !0) || "", String(lt + 1), V), Tt("span", R.title)), Z.append(kt);
    }), Z;
  }
  function rt() {
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Tt("p", `♫ ${c.error}`, "ppp-warn")] : [Tt("p", "♫ Opening this release…", "ppp-mute")];
    const D = c.view, V = Tt("div", "", "ppp-release-in"), Z = Tt("p", "", "ppp-release-in__h"), R = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0");
    Z.append(Tt("b", D.title), Tt("span", `${D.subtitle || t.who(D.artist)} · ${sm(D)}${R > 0n ? ` · ${Wo(R)} STX` : ""}`));
    const lt = $r(D), kt = t.art.cover(D.cover) || (D.cover ? "" : lt[0] && t.art.song(lt[0].id, !0) || ""), Ht = Tt("div", "", "ppp-rel-top");
    Ht.append(_l(kt, "💿", "", "is-cover"), Z), V.append(Ht, Ut(lt.map((vt) => ({ id: vt.id, title: vt.title || `#${vt.id}` })), t.art.cover(D.cover))), V.append(Tt("p", `Released by ${t.who(D.artist)}. ${D.added === 1 ? "1 player has" : `${D.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: we, row: ye } = C(D, "above");
    return V.append(...we), ye.append(Un("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), V.append(ye), s && V.append(Tt("p", s, "ppp-cyan")), o && V.append(Tt("p", o, "ppp-warn")), [V];
  }
  function C(D, V) {
    var we, ye;
    const Z = { lines: [], append(...vt) {
      this.lines.push(...vt);
    } }, R = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0"), lt = t.player(), kt = F().find((vt) => vt.id === D.id), Ht = Tt("div", "", "ppp-award__row");
    if (kt)
      Z.append(Tt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Ht.append(Un("Play it", () => t.open(D), "primary"));
    else if (!lt.address)
      Z.append(Tt("p", `Make your player first (${V}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), V !== "above" && Ht.append(Un("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!lt.unlocked)
      Z.append(Tt("p", "Unlock your player to add this album to it.", "ppp-mute")), V !== "above" && Ht.append(Un("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (R > 0n) {
      const vt = tt(lt.address)[D.id], xe = t.main(), Jt = `${Wo((vt == null ? void 0 : vt.amount) ?? R)} STX`;
      if (vt != null && vt.txid || (vt == null ? void 0 : vt.status) === "confirming") {
        Z.append(Tt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Qt = Un("Check now", () => void S(lt.address, vt, !0));
        Qt.disabled = nt.has(vt.order), Ht.append(Qt);
      } else {
        const Qt = P(D);
        if (Qt > 0n) {
          const le = BigInt((vt == null ? void 0 : vt.amount) ?? R);
          Z.append(Tt("p", `This album costs ${Jt}, paid in one go: ${Wo(le - Qt)} STX goes straight to ${t.who(D.artist)}, and ${Wo(Qt)} STX goes into a new album wallet in your player, as about ${(((ye = (we = D.edition) == null ? void 0 : we.terms) == null ? void 0 : ye.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else Z.append(Tt("p", `This album costs ${Jt}. You pay ${t.who(D.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        if (!n.sales && !vt) Z.append(Tt("p", "Buying is paused right now.", "ppp-warn"));
        else if (vt) {
          if (xe) {
            const An = Un(`Pay ${Jt} from my wallet`, () => void N(xe, lt.address, vt), "primary");
            An.disabled = !!s, Ht.append(An);
          } else vt.split ? (Z.append(Tt("p", "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), Ht.append(Un("Connect Stacks wallet", Eu, "primary"))) : (Z.append(Tt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Ht.append(Un("Connect Stacks wallet", Eu, "primary")));
          if (!vt.split) {
            const An = Tt("div", "", "ppp-rel-pay"), tr = (T, q, st) => {
              const W = Tt("p");
              return W.append(Tt("span", T), Tt("code", q), jr(`order-${st}:${vt.order}`, "Copy", () => q, "tiny", t.changed)), W;
            };
            An.append(tr("Send", Wo(vt.amount) + " STX", "amount"), tr("To", vt.to, "to"), tr("Memo", vt.memo, "memo")), Z.append(An, Tt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const le = Un("I have paid: check", () => void S(lt.address, vt, !0));
          le.disabled = nt.has(vt.order), Ht.append(le);
        } else {
          const le = Un(`Buy · ${Jt}`, () => void Y(D), "primary");
          le.disabled = v || !!s, Ht.append(le);
        }
      }
    } else {
      Z.append(Tt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const vt = Un("Add to my player", () => {
        k("add", D.id).then((xe) => {
          var Jt;
          xe && ((Jt = c == null ? void 0 : c.view) == null ? void 0 : Jt.id) === D.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      vt.disabled = v, Ht.append(vt);
    }
    return { lines: Z.lines, row: Ht };
  }
  function B(D) {
    if (!e) return [Tt("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: V, row: Z } = C(D, "under You");
    return [...V, ...Z.childElementCount ? [Z] : [], ...s ? [Tt("p", s, "ppp-cyan")] : [], ...o ? [Tt("p", o, "ppp-warn")] : []];
  }
  const yt = () => `${s}|${o}|${v}|${JSON.stringify(tt(t.player().address))}|${F().map((D) => D.id + ":" + (D.copy ?? "")).join(",")}`, wt = (D) => {
    const V = F().find((Z) => Z.id === D);
    return V ? V.copy ?? null : void 0;
  };
  let Ot = !1;
  function jt() {
    const D = e ? F() : [];
    if (!D.length) return null;
    const V = Tt("details", "", "ppp-release-manage");
    V.open = Ot, V.ontoggle = () => {
      Ot = V.open;
    };
    const Z = D.filter((lt) => lt.hidden).length;
    V.append(Tt("summary", `Albums I added (${D.length}${Z ? `, ${Z} hidden` : ""})`));
    const R = t.player().unlocked;
    R || V.append(Tt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const lt of D) {
      const kt = Tt("div", "", "ppp-release-row" + (lt.hidden ? " is-hidden" : "")), Ht = Tt("span", "", "ppp-release-row__t");
      Ht.append(Tt("b", lt.title), Tt("span", `${lt.subtitle || t.who(lt.artist)}${lt.hidden ? " · hidden" : ""}`));
      const we = Un(lt.hidden ? "Show" : "Hide", () => void k(lt.hidden ? "show" : "hide", lt.id), "tiny"), ye = Un("Remove", () => void k("remove", lt.id), "tiny");
      we.disabled = ye.disabled = !R || v, kt.append(Ht, we, ye), V.append(kt);
    }
    return V.append(Tt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && V.append(Tt("p", o, "ppp-warn")), V;
  }
  let Vt = null, At = [], gt = null;
  const $t = Tt("input");
  $t.maxLength = 60, $t.placeholder = "Title of the single, EP or album", $t.setAttribute("aria-label", "Release title");
  const pe = Tt("input");
  pe.maxLength = 80, pe.placeholder = "Artist name shown under the title", pe.setAttribute("aria-label", "Artist name");
  const K = Tt("input");
  K.inputMode = "numeric", K.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", K.setAttribute("aria-label", "Cover inscription number");
  const A = Tt("input");
  A.inputMode = "decimal", A.placeholder = "Price in STX, e.g. 2 (0 makes it free)", A.setAttribute("aria-label", "Price in STX");
  let _ = null;
  const H = (D, V, Z = "") => {
    _ = (_ == null ? void 0 : _.id) === D && _.what === V ? null : { id: D, what: V }, (_ == null ? void 0 : _.what) === "price" && (A.value = Z), o = "", t.changed();
  };
  async function J(D, V) {
    if (s) return;
    const Z = UL(A.value);
    if (Z === null || !_L(Z)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const R = { artist: D, release: V.id, price: Z.toString(), issued: t.now() }, lt = await t.sign(D, PL(R));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", Ml({ request: R, signature: lt })), o = Z > 0n ? `Price set ✓ “${V.title}” now costs ${Wo(Z)} STX, paid straight to this wallet.` : `“${V.title}” is free again ✓`, _ = null, It(D, !0);
    } catch (R) {
      o = R.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const at = (D) => `${location.origin}${location.pathname}?release=${D}`;
  function bt(D) {
    Vt = { for: D, loading: !0 }, At = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(D)).then(
      (V) => {
        const Z = Array.isArray(V == null ? void 0 : V.songs) ? V.songs.filter((R) => Number.isSafeInteger(R == null ? void 0 : R.id) && typeof R.title == "string") : null;
        Vt = Z ? { for: D, songs: Z, more: !!V.more } : { for: D, error: "Your songs could not be read right now." };
      },
      (V) => {
        Vt = { for: D, error: V.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function It(D, V = !1) {
    !V && (gt == null ? void 0 : gt.for) === D && t.now() - gt.at < 6e4 || (gt = { for: D, list: (gt == null ? void 0 : gt.for) === D ? gt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(D)).then((Z) => {
      Array.isArray(Z == null ? void 0 : Z.releases) && (gt = { for: D, list: Z.releases.filter(Wd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function ct(D) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const V = K.value.trim().replace(/^#/, ""), Z = b2({ title: $t.value.trim(), subtitle: pe.value.trim(), tracks: [...At], cover: V ? Number(V) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const R = { artist: D, hash: S2(Z), issued: t.now() }, lt = await t.sign(D, BL(R));
        s = "Releasing…", t.changed();
        const kt = await t.json("/radio/release/create", Ml({ definition: Z, request: R, signature: lt }));
        o = `${kt.existing ? "Already released" : "Released"} ✓ “${kt.title}”. Its link is below.`, At = [], $t.value = "", K.value = "", t.audition.stop(), It(D, !0);
      } catch (V) {
        o = V.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const et = () => {
    queueMicrotask(() => t.audition.stop());
  }, Dt = /* @__PURE__ */ new Set();
  function qt(D) {
    const V = At.map((le) => D.find((An) => An.id === le)).filter((le) => !!le), Z = K.value.trim().replace(/^#/, ""), R = /^\d{1,9}$/.test(Z) ? Number(Z) : null, lt = t.art.cover(R), kt = V[0] ? t.art.song(V[0].id, !0) : null, Ht = Tt("div", "", "ppp-release-preview");
    Ht.append(Tt("p", "How it will look", "ppp-featured__h"));
    const we = Tt("p", "", "ppp-release-in__h"), ye = Tt("b", $t.value.trim() || "Untitled"), vt = Tt("span", `${pe.value.trim() || t.who(t.main())} · ${V.length} ${V.length === 1 ? "song" : "songs"}`);
    we.append(ye, vt);
    const xe = Tt("div", "", "ppp-rel-top");
    xe.append(_l(R ? lt : kt || "", "💿", "", "is-cover"), we), Ht.append(xe, Ut(V.map((le) => ({ id: le.id, title: le.title })), lt));
    const Jt = V.filter((le) => t.art.song(le.id, !0) === null).length, Qt = [];
    R && !lt && Qt.push(`Looking for an image in #${R}… If none appears, that inscription is not a picture.`), Jt && Qt.push(`Finding artwork for ${Jt} ${Jt === 1 ? "song" : "songs"}…`), !Jt && V.some((le) => t.art.song(le.id, !1) === "") && Qt.push(`A numbered square is a song with no artwork of its own${lt ? ": it shows the cover, dimmed" : ""}.`);
    for (const le of Qt) Ht.append(Tt("p", le, "ppp-mute"));
    return $t.oninput = () => {
      ye.textContent = $t.value.trim() || "Untitled";
    }, pe.oninput = () => {
      vt.textContent = `${pe.value.trim() || t.who(t.main())} · ${V.length} ${V.length === 1 ? "song" : "songs"}`;
    }, K.onchange = () => t.changed(), Ht;
  }
  function Ke() {
    var Z;
    const D = t.main();
    if (!e || !D)
      return Vt && (Vt = null, At = [], et()), null;
    const V = [Tt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Vt && Vt.for !== D && (Vt = null, At = [], Dt.clear(), et()), !Vt) V.push(Un("Show the songs in my wallet", () => bt(D), "primary"));
    else if (Vt.loading) V.push(Tt("p", "Reading your wallet…", "ppp-cyan"));
    else if (Vt.error) V.push(Tt("p", Vt.error, "ppp-warn"), Un("Try again", () => bt(D)));
    else if (!Vt.songs.length) V.push(Tt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      V.push(Tt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const R = Tt("div", "", "ppp-release-songs");
      for (const Ht of Vt.songs) {
        const we = At.indexOf(Ht.id), ye = Tt("div", "", "ppp-release-song" + (we >= 0 ? " is-on" : "")), vt = t.audition.state(Ht.id);
        vt !== "idle" && Dt.add(Ht.id);
        const xe = Un(vt === "playing" ? "❚❚" : vt === "loading" ? "…" : "▶", () => t.audition.toggle(Ht.id), "ppp-release-hear" + (vt === "playing" ? " is-on" : ""));
        xe.setAttribute("aria-label", vt === "playing" ? `Stop ${Ht.title}` : `Listen to ${Ht.title}`), xe.title = vt === "error" ? "This song could not be played just now" : vt === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Jt = t.art.song(Ht.id, we >= 0 || Dt.has(Ht.id)), Qt = Un("", () => {
          At = we >= 0 ? At.filter((le) => le !== Ht.id) : [...At, Ht.id], t.changed();
        }, "ppp-release-pick");
        Qt.setAttribute("aria-pressed", String(we >= 0)), Qt.append(Tt("i", we >= 0 ? String(we + 1) : "+"), Tt("b", Ht.title), Tt("span", vt === "error" ? "could not play" : `${Ht.artist ? Ht.artist + " · " : ""}#${Ht.id}`, vt === "error" ? "ppp-warn" : "")), ye.append(xe, _l(Jt || "", Jt === "" ? "♪" : "", ""), Qt), R.append(ye);
      }
      V.push(R), Vt.more && V.push(Tt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !pe.value && At.length && (pe.value = ((Z = Vt.songs.find((Ht) => Ht.id === At[0])) == null ? void 0 : Z.artist) || "");
      const lt = At.length === 0 ? "release" : At.length === 1 ? "single" : At.length <= 6 ? "EP" : "album", kt = Un(At.length ? `Sign and release this ${lt} · ${At.length} ${At.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void ct(D), "primary");
      kt.disabled = !At.length || !!s, V.push($t, pe, K), At.length && V.push(qt(Vt.songs)), V.push(kt);
    }
    if (s && V.push(Tt("p", s, "ppp-cyan")), o && !c && V.push(Tt("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), It(D), (gt == null ? void 0 : gt.for) === D && gt.list.length) {
      V.push(Tt("p", "Your releases", "ppp-featured__h"));
      for (const R of gt.list) {
        const lt = Tt("div", "", "ppp-release-row"), kt = Tt("span", "", "ppp-release-row__t"), Ht = BigInt(/^\d{1,12}$/.test(R.price ?? "") ? R.price : "0"), we = Ht > 0n ? ` · ${Wo(Ht)} STX · ${(R.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (kt.append(Tt("b", R.title), Tt("span", `${sm(R)} · added by ${R.added.toLocaleString()} ${R.added === 1 ? "player" : "players"}${we}`)), lt.append(kt, jr("release-link:" + R.id, "Copy link", () => at(R.id), "tiny", t.changed)), n.sales) {
          const vt = Un("Price", () => H(R.id, "price", Ht > 0n ? Wo(Ht) : ""), "tiny");
          vt.setAttribute("aria-expanded", String((_ == null ? void 0 : _.id) === R.id && _.what === "price")), lt.append(vt);
        }
        if (n.copies && t.copies) {
          const vt = Un("Send copies", () => H(R.id, "copies"), "tiny");
          vt.setAttribute("aria-expanded", String((_ == null ? void 0 : _.id) === R.id && _.what === "copies")), lt.append(vt);
        }
        if (V.push(lt), (_ == null ? void 0 : _.id) !== R.id) continue;
        const ye = Tt("div", "", "ppp-release-way");
        if (_.what === "price" && n.sales) {
          const vt = Un("Sign this price", () => void J(D, R), "primary");
          vt.disabled = !!s, ye.append(
            Tt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            A,
            vt
          );
        } else _.what === "copies" && n.copies && t.copies && ye.append(...t.copies(D, { id: R.id, title: R.title }));
        ye.childNodes.length && V.push(ye);
      }
    }
    return V;
  }
  const ae = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(Vt != null && Vt.songs) && !!t.main()), me = () => e ? F() : [];
  return { sync: Q, albums: Yt, banner: rt, manage: jt, fold: Ke, wantsArt: ae, enabled: () => e === !0, all: me, isArchived: (D) => b().has(D) || me().some((V) => V.id === D && V.hidden), putAway: (D, V) => k(V ? "hide" : "show", D), removeAlbum: (D) => k("remove", D), gave: (D, V) => {
    const Z = t.player().address;
    Z && (E(Z, D, !0), Array.isArray(V) && g(Z, V, !0), t.changed());
  }, buyBox: B, buyState: yt, owned: wt, note: () => o, busy: () => v };
}
const Zd = "xtrata.radio.replace.v1", rr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Ko = (t, e, n = "") => {
  const r = rr("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, im = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function XT(t) {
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
  function b(v) {
    var M;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Zd, JSON.stringify(n)));
    const y = [], E = (tt, it) => y.push(rr("p", `Replacing your old player · step ${tt} of 3 · ${it}`, "ppp-cyan")), U = () => Ko("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      y.push(rr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? y.push(rr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Ko("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && y.push(rr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const tt = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return y.push(rr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${tt}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), y.push(Ko("Done", g, "quiet")), y;
    }
    if (!v.listening || n.removed)
      return n.removed ? (E(3, "claim your new player"), y.push(rr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), y.push(Ko("Hide this", g, "quiet")), y) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return E(1, "empty it"), y.push(rr("p", "Unlock your old player so it can be emptied."), Ko("Unlock my old player", t.unlock, "primary"), U()), y;
    const F = t.keepBoth(v), k = (tt) => (E(1, "empty it"), y.push(rr("p", tt, "ppp-warn")), F && y.push(Ko("Keep both players instead", () => {
      g(), F();
    }, "primary")), y.push(U()), y);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return E(1, "empty it"), y.push(rr("p", "Checking what this player has…", "ppp-mute"), U()), y;
    if (s.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return k(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((M = v.award) == null ? void 0 : M.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((tt) => ["prepared", "signed", "unknown", "pending"].includes(String(tt.status))))
      return E(1, "empty it"), y.push(rr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), y;
    if (v.balance === void 0)
      return E(1, "empty it"), y.push(rr("p", "Checking what it holds…", "ppp-mute"), U()), y;
    if (v.balance > t.dust(v))
      return E(1, "empty it"), y.push(rr("p", `It holds ${im(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? y.push(Ko("Send everything back", t.returnAll, "primary")) : y.push(rr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Ko("Connect Stacks wallet", Eu, "primary")), y.push(U()), y;
    E(2, "remove it from this device"), y.push(rr("p", v.balance > 0n ? `Empty ✓ (the ${im(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), y.push(rr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const I = Ko(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (tt) => {
        i = /cancel/i.test((tt == null ? void 0 : tt.message) || "") ? "" : (tt == null ? void 0 : tt.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return I.disabled = c || !!v.busy, y.push(I, U()), i && y.push(rr("p", i, "ppp-warn")), y;
  }
  return { active: d, claiming: h, start: u, stop: g, lines: b };
}
const rn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ba = (t, e, n = "") => {
  const r = rn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, KT = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) });
function YT(t) {
  const e = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const a = (g) => {
    const b = (t.store.get(e(g)) || "").trim();
    return Er(b) && b !== g ? b : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, t.changed();
      try {
        const b = encodeURIComponent(g), [v, y] = await Promise.all([t.json("/radio/release/songs?wallet=" + b), t.json("/radio/release/images?wallet=" + b)]);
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
  async function h(g, b) {
    if (!s) {
      s = g.id, o = "", t.changed();
      try {
        const v = await t.signGive(g.id, b, { title: g.title, copy: g.copy }), y = await t.json("/radio/release/give", KT(v));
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
    const b = t.player();
    if (!b.address) return null;
    const v = b.address, y = [];
    if (y.push(rn("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return y.push(rn("p", "Unlock your player first.", "ppp-warn")), y;
    const E = a(v);
    if (c || (c = rn("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !E) {
      c.value = i;
      const nt = ba("Move to this player", () => {
        const S = i.trim();
        if (!Er(S)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", t.changed();
          return;
        }
        if (S === v) {
          o = "That is this player itself. Enter the other player’s address.", t.changed();
          return;
        }
        t.store.set(e(v), S), i = "", o = "", t.changed();
      }, "tiny"), j = rn("div", "", "ppp-pick");
      return j.append(c, " ", nt), y.push(j), o && y.push(rn("p", o, "ppp-warn")), y;
    }
    const U = rn("p", "Moving to ", "");
    if (U.append(rn("code", E, "ppp-addr-full"), " ", ba("Change", () => {
      t.store.set(e(v), null), t.changed();
    }, "tiny")), y.push(U), !g) return y;
    const F = t.busy() || !!s, k = t.copies();
    y.push(rn("p", "1 · Your copies of editions", "ppp-cyan")), k.length || y.push(rn("p", "This player has no copies of editions.", "ppp-mute"));
    for (const nt of k) {
      const j = rn("p", `${nt.title} · No. ${nt.copy} `, "");
      if (nt.plays) j.append(rn("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const S = ba(s === nt.id ? "Confirm in the box below…" : "Give to that player", () => void h(nt, E), "tiny");
        S.disabled = F, j.append(S);
      }
      y.push(j);
    }
    y.push(rn("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const I = t.sent(), M = t.record(), tt = (nt, j) => {
      const S = rn("p", `#${nt} · ${j} `, ""), N = I[String(nt)];
      if (N) {
        S.append(rn("span", N.to === E ? "on its way ✓ " : `sent to ${N.to} `, "ppp-ok"));
        const Y = rn("a", "tx");
        Y.href = t.explorer(N.txid), Y.target = "_blank", Y.rel = "noopener", S.append(Y);
      } else {
        const Y = ba("Send", () => void t.sendInscription(nt, E), "tiny");
        Y.disabled = F, S.append(Y);
      }
      return S;
    };
    if (!n || n.for !== v || r) y.push(rn("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) y.push(rn("p", n.error, "ppp-warn"), ba("Try again", () => void d(v), "tiny"));
    else {
      const nt = n.view;
      nt.songs.length && y.push(rn("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const j of nt.songs) y.push(tt(j.id, `${j.title || "Song"} (song)`));
      for (const j of nt.images) j !== M && y.push(tt(j, "image"));
      nt.more && y.push(rn("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    M !== null && y.push(tt(M, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && M === null && y.push(rn("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), y.push(rn("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), y.push(rn("p", "3 · Last, the STX", "ppp-cyan"));
    const it = t.linked();
    if (it) y.push(rn("p", `This player is linked to ${it}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (t.returnTo() === E) y.push(rn("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      y.push(rn("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const nt = ba("Send returns to that player", () => t.setReturnTo(E), "tiny");
      nt.disabled = F, y.push(nt);
    }
    return y.push(rn("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && y.push(rn("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), y;
  }
  return { body: u };
}
const Lt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, qn = (t, e, n, r) => {
  const s = Lt("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, qT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Pl = (t) => String(t).padStart(2, "0"), am = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), WT = (t) => t <= 8 ? 1 : 2;
function ZT(t) {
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
}, JT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Jd = (t, e, n) => Math.min(n, Math.max(e, t)), QT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, Hl = (t) => Math.cos(t * Math.PI / 180) > 0;
function H2(t) {
  const e = t.layout === "shop", n = Lt("section", e ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", e ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, a = "", d = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let u = h(), g = h(), b = 0, v = 0, y = null;
  function E() {
    if (!y) return;
    const A = u, { body: _, zoom: H, faces: J } = y;
    if (H.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, y.cd) {
      _.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, _.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const at = -178 * A.lid;
      J.lid && (J.lid.style.transform = `translateZ(6px) rotateY(${at.toFixed(2)}deg)`);
      const bt = Hl(A.yaw), It = Hl(A.yaw + at);
      U(J.tray, bt), U(J.rear, !bt), U(J.out, It && (A.lid > 0.02 || bt)), U(J.in, !It && A.lid > 0.02);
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
    b = 0;
    const _ = v ? Math.min(0.05, (A - v) / 1e3) : 1 / 60;
    v = A;
    const H = JT() ? 1 : 1 - Math.exp(-_ * 9);
    let J = !1;
    for (const at of Object.keys(u)) {
      const bt = g[at] - u[at];
      Math.abs(bt) < (at === "zoom" || at === "lid" || at === "rec" || at === "shift" ? 1e-3 : 0.05) ? u[at] = g[at] : (u[at] += bt * H, J = !0);
    }
    E(), J ? b = requestAnimationFrame(F) : v = 0;
  }
  const k = () => {
    b || (v = 0, b = requestAnimationFrame(F));
  }, I = () => {
    u = { ...g }, E();
  };
  function M(A) {
    const _ = /* @__PURE__ */ new Map();
    let H = null, J = !1, at = 0;
    const bt = () => {
      const [et, Dt] = [..._.values()];
      return et && Dt ? Math.hypot(et.x - Dt.x, et.y - Dt.y) : 0;
    }, It = () => {
      const [et] = [..._.values()];
      H = { x: et.x, y: et.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: bt(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", (et) => {
      _.set(et.pointerId, { x: et.clientX, y: et.clientY }), _.size === 1 && (J = !1), It();
    }), A.addEventListener("pointermove", (et) => {
      if (!_.has(et.pointerId) || !H) return;
      if (_.set(et.pointerId, { x: et.clientX, y: et.clientY }), _.size >= 2) {
        const Ke = bt();
        H.dist > 0 && (g.zoom = Jd(H.zoom * (Ke / H.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), J = !0, I());
        return;
      }
      const Dt = et.clientX - H.x, qt = et.clientY - H.y;
      if (!(!J && Math.hypot(Dt, qt) < 6)) {
        if (!J) {
          J = !0;
          try {
            A.setPointerCapture(et.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = H.panX + Dt, g.panY = H.panY + qt) : (g.yaw = H.yaw + Dt * 0.6, et.pointerType === "mouse" && (g.pitch = Jd(H.pitch - qt * 0.3, -35, 35))), I();
      }
    });
    const ct = (et) => {
      if (_.delete(et.pointerId), _.size) {
        It();
        return;
      }
      if (H = null, J) {
        it();
        return;
      }
      if (et.pointerType !== "mouse") {
        const Dt = Date.now();
        Dt - at < 320 ? (tt(g.zoom > 1.02 ? 1 : 2.2), at = 0, J = !0) : at = Dt;
      }
    };
    A.addEventListener("pointerup", ct), A.addEventListener("pointercancel", ct), A.addEventListener("click", (et) => {
      J && (et.stopPropagation(), et.preventDefault(), J = !1);
    }, !0), A.addEventListener("dblclick", (et) => {
      et.preventDefault(), tt(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", (et) => {
      et.ctrlKey && (et.preventDefault(), g.zoom = Jd(g.zoom * Math.exp(-et.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), I());
    }, { passive: !1 });
  }
  function tt(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), k();
  }
  function it() {
    const A = S();
    if (!A) return;
    const _ = !Hl(g.yaw);
    _ && o !== "back" ? (o = "back", Ot(A)) : !_ && o === "back" && (o = "front", Ot(A));
  }
  const nt = (A, _, H) => (_ ? A.style.backgroundImage = `url("${_.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${qT(H)} 45% 32%)`, A), j = (A, _) => nt(Lt("span", _), t.art(A), A.id), S = () => s ? t.albums().find((A) => A.key === s) : void 0;
  function N(A) {
    const _ = qn(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => ot(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), H = Lt("span", "rk-sp-band");
    return H.append(Lt("span", "rk-sp-t", A.title), ...A.by ? [Lt("span", "rk-sp-b", A.by)] : []), _.append(j(A, "rk-sp-art"), H), _.setAttribute("aria-expanded", String(s === A.key)), _;
  }
  function Y(A) {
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
    return A.badge && H.append(Lt("span", "rk-fc-badge", A.badge)), _.append(H, Lt("b", "rk-fc-t", A.title), ...A.by ? [Lt("span", "rk-fc-b", A.by)] : [], ...A.tag ? [Lt("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [Lt("span", "rk-fc-mark", A.mark)] : []), _.setAttribute("aria-haspopup", "dialog"), _;
  }
  function ot(A) {
    if (A === null || s === A) {
      s = null, gt(!0);
      return;
    }
    s = A, o = "front", c = !1, d = !0, u = h(), g = h(), gt(!0), requestAnimationFrame(e ? () => {
      var _;
      return (_ = n.querySelector(".rk-out .rk-close")) == null ? void 0 : _.focus({ preventScroll: !0 });
    } : () => {
      var _;
      return (_ = n.querySelector(".rk-out")) == null ? void 0 : _.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function Q(A, _) {
    const H = Lt("div", `rk-rear ${_}`);
    H.append(Lt("b", "rk-rear-t", A.title), Lt("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const J = Lt("ol", "rk-songs"), at = WT(A.songs.length);
    J.style.setProperty("--cols", String(at)), J.style.setProperty("--rows", String(Math.ceil(A.songs.length / at))), A.songs.forEach((ct, et) => {
      const Dt = Lt("li"), qt = qn("rk-song", "", () => t.play(A, ct.id), `Play ${ct.title}`);
      qt.dataset.song = String(ct.id), qt.append(Lt("span", "rk-n", Pl(et + 1)), Lt("span", "rk-st", ct.title)), Dt.append(qt), J.append(Dt);
    });
    const bt = Lt("div", "rk-rear-f"), It = Lt("span", "rk-bars");
    It.setAttribute("aria-hidden", "true");
    for (const ct of ZT(A.id)) {
      const et = Lt("i");
      et.style.width = `${ct}px`, It.append(et);
    }
    return bt.append(Lt("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), It), H.append(J, bt), H;
  }
  function Yt(A) {
    const _ = qn("rk-cdisc", "", () => t.play(A), `Play ${A.title}`), H = nt(Lt("span", "rk-cdisc-face"), t.art(A), A.id);
    return H.append(Lt("b", "rk-cdisc-t", A.title), Lt("span", "rk-cdisc-b", A.by), Lt("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Lt("span", "rk-hub")), _.append(H), _;
  }
  function Ut(A) {
    const _ = Lt("div", "rk-book"), H = Lt("div", "rk-book-h");
    H.append(Lt("b", "", A.title), Lt("span", "", A.by));
    const J = Lt("div", "rk-tiles");
    return J.style.setProperty("--cols", String(am(A.songs.length))), J.style.setProperty("--rows", String(Math.ceil(A.songs.length / am(A.songs.length)))), A.songs.forEach((at, bt) => {
      const It = qn("rk-tile", "", () => t.play(A, at.id), `Play ${at.title}`);
      It.dataset.song = String(at.id);
      const ct = Lt("span", "rk-tile-art"), et = t.songArt(at.id);
      et ? nt(ct, et, A.id) : (nt(ct, t.art(A), A.id), ct.append(Lt("span", "rk-tile-no", Pl(bt + 1)))), ct.append(Lt("span", "rk-tile-now", "▶ PLAYING")), It.append(ct, Lt("span", "rk-tile-t", `${Pl(bt + 1)} · ${at.title}`)), J.append(It);
    }), _.append(H, J), _;
  }
  function rt(A) {
    const _ = Lt("div", "rk-stage rk-cdstage"), H = Lt("div", "rk-zoom"), J = Lt("div", "rk-case"), at = Lt("div", "rk-face rk-tray");
    at.append(Yt(A));
    const bt = Q(A, "rk-face rk-cd-rear"), It = Lt("div", "rk-lid"), ct = Lt("div", "rk-face rk-lid-out");
    ct.append(j(A, "rk-front-art"), Lt("span", "rk-hinge")), A.copy && ct.append(Lt("span", "rk-sticker", `${A.copy} · CD`)), ct.addEventListener("click", () => wt(A, "open"));
    const et = Lt("div", "rk-face rk-lid-in");
    return et.append(Ut(A)), It.append(ct, et), J.append(at, bt, It), H.append(J), _.append(H), M(_), y = { stage: _, zoom: H, body: J, faces: { tray: at, rear: bt, lid: It, out: ct, in: et }, cd: !0 }, _;
  }
  function C(A) {
    const _ = Lt("div", "rk-stage rk-lpstage"), H = Lt("div", "rk-zoom"), J = Lt("div", "rk-lpwrap"), at = Lt("div", "rk-jacket"), bt = qn("rk-rec", "", () => t.play(A), `Play ${A.title}`), It = Lt("span", "rk-rec-spin");
    It.append(nt(Lt("span", "rk-rec-label"), t.art(A), A.id), Lt("span", "rk-rec-hole")), bt.append(It);
    const ct = Lt("div", "rk-face rk-jk-front");
    ct.append(j(A, "rk-front-art")), A.copy && ct.append(Lt("span", "rk-sticker", `${A.copy} · Vinyl`)), ct.addEventListener("click", () => wt(A, o === "out" ? "front" : "out"));
    const et = Q(A, "rk-face rk-jk-back");
    return at.append(bt, ct, et), J.append(at), H.append(J), _.append(H), M(_), y = { stage: _, zoom: H, body: at, faces: { front: ct, back: et, rec: bt, wrap: J }, cd: !1 }, _;
  }
  function B(A) {
    const _ = Lt("div", "rk-acts"), H = A.format === "cd", J = [qn("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(A))];
    A.playing && J.push(qn("rk-btn", "Back to the radio", () => t.stop(A)));
    const at = qn("rk-btn", o === "back" ? "Front" : "Turn over", () => wt(A, o === "back" ? "front" : "back"));
    if (H ? J.push(qn("rk-btn", o === "open" ? "Close case" : "Open case", () => wt(A, o === "open" ? "front" : "open")), at) : J.push(qn("rk-btn", o === "out" ? "Record back in" : "Take record out", () => wt(A, o === "out" ? "front" : "out")), at), !e) {
      const et = qn("rk-btn", "Put away", () => {
        s = null, t.archive(A, !0), gt(!0);
      });
      et.disabled = t.busy(), J.push(et);
    }
    _.append(...J);
    const bt = [];
    if (H && o === "open") {
      const et = Lt("div", "rk-parts");
      et.setAttribute("role", "group"), et.setAttribute("aria-label", "What to look at");
      const Dt = [["book", "Booklet"], ["disc", "Disc"], ...cm() ? [["both", "Both"]] : []];
      for (const [qt, Ke] of Dt) {
        const ae = qn("rk-part", Ke, () => {
          i = qt, yt(), Ot(A);
        });
        ae.setAttribute("aria-pressed", String(i === qt)), et.append(ae);
      }
      bt.push(et);
    }
    bt.push(_, Lt("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const It = H ? o === "open" : o === "out", ct = A.songs.filter((et) => {
      var Dt;
      return (Dt = A.songNotes) == null ? void 0 : Dt[et.id];
    });
    if (It && (A.liner || ct.length)) {
      const et = Lt("div", "rk-words");
      if (et.append(Lt("h4", "rk-words-h", H ? "In the booklet" : "On the inner sleeve")), A.liner) for (const Dt of A.liner.split(/\n{2,}/)) et.append(Lt("p", "rk-liner", Dt));
      if (ct.length) {
        const Dt = Lt("ol", "rk-snotes");
        for (const qt of ct) {
          const Ke = Lt("li");
          Ke.dataset.song = String(qt.id), Ke.append(Lt("b", "", `${Pl(A.songs.indexOf(qt) + 1)} · ${qt.title}`), Lt("p", "", A.songNotes[qt.id])), Dt.append(Ke);
        }
        et.append(Dt);
      }
      bt.push(et);
    }
    return bt;
  }
  function yt() {
    const A = S();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = QT(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, k();
  }
  function wt(A, _) {
    _ === "open" && o !== "open" && (i = cm() ? "both" : "book"), o = _, yt(), Ot(A);
  }
  function Ot(A, _) {
    const H = n.querySelector(".rk-out");
    if (!H) return;
    H.dataset.view = o, H.dataset.part = i, H.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((at) => at.remove());
    const J = H.querySelector(".rk-detail") ?? H.querySelector(".rk-close");
    for (const at of B(A)) H.insertBefore(at, J);
    Vt();
  }
  function jt(A) {
    var J;
    const _ = Lt("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${e ? " rk-sheet" : ""}`);
    d = !1, _.dataset.view = o, _.dataset.part = i, e && (_.setAttribute("role", "dialog"), _.setAttribute("aria-modal", "true"), _.setAttribute("aria-label", A.title));
    const H = (J = t.detail) == null ? void 0 : J.call(t, A);
    return H && H.classList.add("rk-detail"), _.append(
      A.format === "cd" ? rt(A) : C(A),
      ...B(A),
      ...H ? [H] : [],
      qn("rk-close", "✕", () => {
        s = null, gt(!0);
      }, e ? "Back to the shelves" : "Put it back on the rack")
    ), e && _.addEventListener("keydown", (at) => {
      at.key === "Escape" && (s = null, gt(!0));
    }), _;
  }
  function Vt() {
    const A = t.now(), _ = S(), H = !!(_ != null && _.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((J) => J.classList.toggle("is-now", !!(_ != null && _.playing) && Number(J.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((J) => J.classList.toggle("is-spin", H));
  }
  function At(A) {
    const _ = Lt("div", "rk-arc");
    if (!A.length)
      return _.append(Lt("p", "rk-mute", "Nothing put away.")), _;
    for (const H of A) {
      const J = Lt("div", "rk-arc-row"), at = Lt("span", "rk-arc-t");
      at.append(Lt("b", "", H.title), Lt("small", "", [H.by, H.format === "vinyl" ? "Vinyl" : "", H.copy].filter(Boolean).join(" · "))), J.append(j(H, "rk-arc-art"), at, qn("rk-btn", "Back on the rack", () => t.archive(H, !1))), H.removable && J.append(qn("rk-btn rk-rm", "Remove", () => t.remove(H), `Remove ${H.title} from your player`));
      for (const bt of J.querySelectorAll("button")) bt.disabled = t.busy();
      _.append(J);
    }
    return _.append(Lt("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), _;
  }
  function gt(A = !1) {
    var ce, ge, en, D, V;
    const _ = t.albums(), H = s ? _.find((Z) => Z.key === s) : void 0, J = JSON.stringify([_.map((Z) => [Z.key, Z.archived, Z.playing, Z.copy, Z.format, Z.tag, Z.badge, Z.mark, !!Z.liner, Z.songNotes ? Object.keys(Z.songNotes).length : 0, !!t.art(Z)]), s, H == null ? void 0 : H.songs.map((Z) => !!t.songArt(Z.id)), c, t.note(), t.busy(), _.length ? "" : ((ce = t.empty) == null ? void 0 : ce.call(t)) ?? ""]), at = ((ge = t.stamp) == null ? void 0 : ge.call(t)) ?? "";
    if (!A && J === a) {
      if (at !== r && H) {
        r = at;
        const Z = n.querySelector(".rk-out .rk-detail"), R = (en = t.detail) == null ? void 0 : en.call(t, H);
        R && R.classList.add("rk-detail"), Z && R ? Z.replaceWith(R) : Z ? Z.remove() : R && ((D = n.querySelector(".rk-out .rk-close")) == null || D.before(R));
      }
      Vt();
      return;
    }
    a = J, r = at;
    const bt = _.filter((Z) => !Z.archived), It = _.filter((Z) => Z.archived);
    s && !bt.some((Z) => Z.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), y = null;
    const ct = [], et = Lt("div", "rk-head"), Dt = t.heading === void 0 ? "Your albums" : t.heading;
    if (Dt && et.append(Lt("h3", "rk-h", Dt)), !e && (It.length || c)) {
      const Z = qn("rk-arc-btn", `Archived (${It.length})`, () => {
        c = !c, s = null, gt(!0);
      });
      Z.setAttribute("aria-expanded", String(c)), et.append(Z);
    }
    et.childElementCount && ct.push(et);
    const qt = t.note();
    qt && ct.push(Lt("p", "rk-warn", qt)), c && ct.push(At(It));
    const Ke = bt.filter((Z) => Z.format === "cd"), ae = bt.filter((Z) => Z.format === "vinyl");
    bt.length || ct.push(Lt("p", "rk-mute", ((V = t.empty) == null ? void 0 : V.call(t)) ?? (It.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const me = (Z, R, lt, kt) => {
      if (!R.length) return;
      const Ht = Lt("div", `rk-shelf ${kt}`);
      Ht.setAttribute("role", "list"), Ht.setAttribute("aria-label", Z);
      for (const ye of R) {
        const vt = lt(ye);
        vt.setAttribute("role", "listitem"), Ht.append(vt);
      }
      ct.push(Lt("p", "rk-lab", `${Z} · ${R.length.toLocaleString()}`), Ht);
      const we = R.find((ye) => ye.key === s);
      we && ct.push(jt(we));
    };
    e ? (me("CDs", Ke, P, "rk-faces"), me("Vinyl", ae, P, "rk-faces rk-faces--lp")) : (me("CDs", Ke, N, "rk-cds"), me("Vinyl", ae, Y, "rk-crate")), e && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const ue = [...n.querySelectorAll(".rk-shelf")].map((Z) => Z.scrollLeft);
    n.replaceChildren(...ct), [...n.querySelectorAll(".rk-shelf")].forEach((Z, R) => {
      ue[R] && (Z.scrollLeft = ue[R]);
    }), y && (E(), JSON.stringify(u) !== JSON.stringify(g) && k()), Vt();
  }
  function $t() {
    return !e && !t.albums().length ? null : (gt(), n);
  }
  return { render: $t, takeOut: (A) => ot(A), current: () => s };
}
const lm = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], um = "xtrata.radio.shop.format.v1", dm = "xtrata.radio.shop.human.v1", tN = 6e4, eN = { single: "Single", ep: "EP", album: "Album" }, Fe = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, fm = (t) => Number.isSafeInteger(t) && t >= 0;
function nN(t) {
  const e = t == null ? void 0 : t.edition, n = e == null ? void 0 : e.content, r = e == null ? void 0 : e.terms;
  return !t || typeof t.id != "string" || typeof t.title != "string" || !Array.isArray(t.tracks) || !t.tracks.length || typeof t.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !fm(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![e.sold, e.reserved, e.remaining].every(fm) || typeof e.name != "string" ? null : { ...t, createdAt: Number(t.createdAt) || 0, edition: { ...e, soldOut: !!e.soldOut || e.sold >= n.size } };
}
const rN = (t) => t.edition.terms.inShop !== !1 && !(t.edition.terms.status === "ended" && !t.edition.soldOut && t.edition.terms.endedReason !== "sold-out"), oN = (t) => t.edition.terms.status === "on-sale" && !t.edition.soldOut, hm = (t) => BigInt(t.edition.terms.price) === 0n ? "Free" : `${Wo(t.edition.terms.price)} STX`, pm = (t) => {
  const e = t.edition.terms.plays;
  return e && /^\d{1,12}$/.test(e) ? BigInt(e) : 0n;
};
function sN(t, e) {
  const n = [...t];
  return e === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : e === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function iN(t) {
  let e = { items: null, at: -1 / 0, error: "" }, n = !1, r = t.store.get(um) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = t.store.get(dm) === "1", c = (() => {
    try {
      const rt = new URLSearchParams(location.search), C = rt.get("release");
      return C && rt.get("buy") === "1" ? C : null;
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
        e = { items: rt.editions.map(nN).filter((C) => !!C && rN(C)), at: Date.now(), error: "" };
      } catch {
        e = { items: e.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, t.changed();
      }
    }
  }
  const h = (rt) => {
    var C;
    return [rt.title, rt.subtitle, t.who(rt.artist), ((C = rt.edition.content.notes) == null ? void 0 : C.genre) ?? "", rt.edition.name].join(" ").toLowerCase();
  }, u = () => {
    const rt = e.items ?? [], C = s.trim().toLowerCase();
    return sN(rt.filter((B) => B.edition.content.format === r && (!i || !!B.edition.human) && (!C || C.split(/\s+/).every((yt) => h(B).includes(yt)))), o);
  }, g = (rt) => {
    if (t.owned(rt.id) !== void 0) return "In your rack";
    if (rt.edition.soldOut) return "Sold out";
    if (rt.edition.terms.status === "paused") return "Not on sale";
    if (rt.edition.remaining <= 5) return rt.edition.remaining === 0 ? "Being bought" : `${rt.edition.remaining} left`;
  }, b = (rt) => {
    var yt, wt;
    const C = t.owned(rt.id), B = rt.edition.content.size;
    return {
      key: "e:" + rt.id,
      id: rt.id,
      title: rt.title,
      by: rt.subtitle || t.who(rt.artist),
      format: rt.edition.content.format,
      songs: $r(rt).map((Ot) => ({ id: Ot.id, title: Ot.title || `#${Ot.id}` })),
      ...typeof C == "number" ? { copy: `No. ${C} of ${B.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: t.playing(rt),
      tag: hm(rt) + (pm(rt) > 0n ? " · plays incl." : ""),
      ...g(rt) ? { badge: g(rt) } : {},
      ...rt.edition.human ? { mark: "Human made" } : {},
      ...(yt = rt.edition.content.notes) != null && yt.liner ? { liner: rt.edition.content.notes.liner } : {},
      ...(wt = rt.edition.content.songNotes) != null && wt.length ? { songNotes: Object.fromEntries(rt.edition.content.songNotes.map((Ot) => [Ot.id, Ot.note])) } : {}
    };
  }, v = () => (a.clear(), u().map((rt) => (a.set("e:" + rt.id, rt), b(rt))));
  function y(rt) {
    var gt, $t;
    const C = a.get(rt.key);
    if (!C) return null;
    const B = C.edition, yt = B.content.size, wt = Fe("div", "", "shp-deal");
    if (wt.append(Fe("p", [B.name, B.content.format === "vinyl" ? "Vinyl" : "CD", eN[B.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), wt.append(Fe("h3", C.title, "shp-t")), wt.append(Fe("p", `Released by ${C.subtitle ? `${C.subtitle} · ` : ""}${t.who(C.artist)}`, "shp-by")), B.human) {
      const pe = Fe("details", "", "shp-human"), K = B.human.how === "declared" && B.human.at ? ` · declared later, ${new Date(B.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      pe.append(Fe("summary", `✋ Human made${K}`), Fe("p", `Declared and signed by the artist. ${B.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), wt.append(pe);
    }
    const Ot = Fe("p", "", "shp-price");
    Ot.append(Fe("b", hm(C))), pm(C) > 0n && Ot.append(Fe("span", ` + about ${(B.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), wt.append(Ot);
    const jt = B.soldOut ? `Sold out · all ${yt.toLocaleString()} copies have gone` : `${B.sold.toLocaleString()} of ${yt.toLocaleString()} sold · ${B.remaining.toLocaleString()} left${B.reserved ? ` (${B.reserved.toLocaleString()} being paid for)` : ""}`;
    wt.append(Fe("p", jt, B.soldOut ? "shp-count is-out" : "shp-count"));
    const Vt = t.owned(C.id);
    if (B.terms.status === "paused" && Vt === void 0) wt.append(Fe("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Vt !== void 0 || oN(C)) {
      const pe = Fe("div", "", "shp-buy");
      pe.append(...t.buyBox(C)), wt.append(pe);
    }
    const At = B.content.notes ?? {};
    if ((gt = B.shopNote) != null && gt.text) {
      const pe = Fe("div", "", "shp-words shp-note");
      pe.append(Fe("h4", "From the artist"), ...B.shopNote.text.split(/\n{2,}/).map((K) => Fe("p", K))), wt.append(pe);
    }
    if (At.genre && wt.append(Fe("p", At.genre, "shp-genre")), At.description) {
      const pe = Fe("div", "", "shp-words");
      pe.append(Fe("h4", "About it"), ...At.description.split(/\n{2,}/).map((K) => Fe("p", K))), wt.append(pe);
    }
    if (At.credits) {
      const pe = Fe("div", "", "shp-words");
      pe.append(Fe("h4", "Credits"), ...At.credits.split(/\n+/).map((K) => Fe("p", K))), wt.append(pe);
    }
    return (At.liner || ($t = B.content.songNotes) != null && $t.length) && wt.append(Fe("p", B.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), wt;
  }
  const E = H2({
    layout: "shop",
    heading: null,
    albums: v,
    art: (rt) => {
      const C = a.get(rt.key);
      return C ? t.coverArt(C) : "";
    },
    songArt: t.songArt,
    now: t.now,
    play: (rt, C) => {
      const B = a.get(rt.key);
      B && t.play(B, C);
    },
    stop: (rt) => {
      const C = a.get(rt.key);
      C && t.stop(C);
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
  }), U = Fe("div", "", "shp"), F = Fe("div", "", "shp-top"), k = Fe("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), I = Fe("div", "", "shp-fmt");
  I.setAttribute("role", "tablist"), I.setAttribute("aria-label", "Shelves");
  const M = (rt) => {
    const C = Fe("button", "", "shp-fmt-b");
    return C.type = "button", C.setAttribute("role", "tab"), C.dataset.f = rt, C.onclick = () => {
      r !== rt && (r = rt, t.store.set(um, rt), E.takeOut(null), Q(), t.changed());
    }, C;
  }, tt = M("cd"), it = M("vinyl");
  I.append(tt, it);
  const nt = Fe("div", "", "shp-find"), j = Fe("input");
  j.type = "search", j.placeholder = "Search the shop", j.autocomplete = "off", j.spellcheck = !1, j.setAttribute("aria-label", "Search the shop"), j.oninput = () => {
    s = j.value, E.takeOut(null), t.changed();
  };
  const S = Fe("select");
  S.setAttribute("aria-label", "Sort");
  for (const [rt, C] of lm) {
    const B = Fe("option", C);
    B.value = rt, S.append(B);
  }
  S.onchange = () => {
    var rt;
    o = ((rt = lm.find(([C]) => C === S.value)) == null ? void 0 : rt[0]) ?? "new", t.changed();
  };
  const N = Fe("label", "", "shp-hm"), Y = Fe("input");
  Y.type = "checkbox", Y.checked = i, Y.onchange = () => {
    i = Y.checked, t.store.set(dm, i ? "1" : null), E.takeOut(null), Q(), t.changed();
  }, N.append(Y, document.createTextNode(" Human made only")), N.title = "Only editions whose artist declared and signed that the music is human made", nt.append(j, S);
  const P = Fe("a", "Walk into the 3D record shop ↗", "shp-walk");
  P.href = t.walkUrl, P.target = "_blank", P.rel = "noopener", F.append(k, I, nt, N);
  const ot = Fe("div", "", "shp-body");
  U.append(F, ot, P);
  function Q() {
    const rt = e.items ?? [], C = (B) => rt.filter((yt) => yt.edition.content.format === B && (!i || !!yt.edition.human)).length;
    tt.textContent = e.items ? `CDs · ${C("cd")}` : "CDs", it.textContent = e.items ? `Vinyl · ${C("vinyl")}` : "Vinyl";
    for (const B of [tt, it]) B.setAttribute("aria-selected", String(B.dataset.f === r));
  }
  function Yt(rt) {
    if (!rt)
      return E.current() && E.takeOut(null), U;
    if (!n && Date.now() - e.at > (e.error ? 15e3 : tN) && d(), c && e.items) {
      const B = e.items.find((yt) => yt.id === c);
      if (c = null, B) {
        r = B.edition.content.format, s = "", j.value = "", Q();
        const yt = E.render();
        yt && ot.firstChild !== yt && ot.replaceChildren(yt), E.takeOut("e:" + B.id);
      }
    }
    Q();
    const C = E.render();
    return C && ot.firstChild !== C && ot.replaceChildren(C), U;
  }
  return { render: Yt, wants: () => !!c };
}
const gm = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, aN = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, cN = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, ym = { cd: "CD", vinyl: "Vinyl" }, Qd = 1e4, bi = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, tf = 500, lN = 1e3, ef = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, nf = "v1", uN = 10000n, dN = (t) => Number(t / Vn(so)), ft = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, gn = (t, e, n, r) => {
  const s = ft("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, fN = 5 * 6e4, Ul = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), hN = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", mm = { single: "Single", ep: "EP", album: "Album" }, Si = (t) => {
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
}, wm = (t) => t === "0" ? "" : Si(t).replace(/ STX$/, ""), rf = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= uN ? r.toString() : null;
}, Gs = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, pN = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, of = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), sf = (t) => `about ${dN(BigInt(t)).toLocaleString()} plays`;
function gN(t, e) {
  let n, r = null, s = null, o = null, i = !1, c = !1, a = !1, d = !1, h = null, u = -1 / 0, g = !1, b, v = "closed", y = of(), E = null, U = "", F = "", k = "", I = null, M = !1, tt = !1, it = 0, nt = "";
  Dc(() => {
    r != null && r.length && (it++, $t());
  });
  const j = () => {
    it++, $t();
  }, S = (K) => {
    K !== b && (b = K, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: K } })));
  };
  async function N(K) {
    var at, bt, It, ct;
    if (g) return;
    g = !0, tt || (tt = !0, e.json("/radio/release/config").then((et) => {
      M = (et == null ? void 0 : et.playsIncluded) === !0, it++, e.changed();
    }, () => {
      tt = !1;
    }));
    const [A, _, H, J] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(K)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(K)}`),
      h ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(K)}`) : Promise.resolve(null)
    ]);
    if (g = !1, K === n) {
      if (u = e.now(), A.status === "fulfilled" && Array.isArray((at = A.value) == null ? void 0 : at.songs) ? (r = A.value.songs.filter((et) => Number.isSafeInteger(et == null ? void 0 : et.id) && typeof (et == null ? void 0 : et.title) == "string").map((et) => ({ id: et.id, title: et.title, artist: typeof et.artist == "string" ? et.artist : "" })), i = !1) : i = !0, _.status === "fulfilled" && Array.isArray((bt = _.value) == null ? void 0 : bt.releases) ? (s = _.value.releases, c = !1) : c = !0, H.status === "fulfilled" && H.value) {
        const et = /* @__PURE__ */ new Map();
        for (const Dt of Array.isArray((It = H.value) == null ? void 0 : It.tracks) ? H.value.tracks : []) {
          const qt = Number(Dt == null ? void 0 : Dt.id);
          Number.isSafeInteger(qt) && et.set(qt, { plays: Number.isFinite(Dt == null ? void 0 : Dt.paid_plays) ? Dt.paid_plays : null, likes: Number.isFinite(Dt == null ? void 0 : Dt.onchain_likes) ? Dt.onchain_likes : null });
        }
        h = et, a = !1;
      } else H.status === "rejected" && (a = !0);
      J.status === "fulfilled" && J.value ? Array.isArray((ct = J.value) == null ? void 0 : ct.images) ? (o = J.value.images.filter((et) => Number.isSafeInteger(et)), d = !1) : d = !0 : J.status === "rejected" && (d = !0), it++, e.changed();
    }
  }
  const Y = () => {
    u = -1 / 0, e.changed();
  }, P = (K) => /Cancelled in the listening wallet|cancel/i.test((K == null ? void 0 : K.message) ?? "");
  async function ot(K, A) {
    var _;
    if (!U) {
      if (!e.signEdition) {
        k = "Signing is not available here.", j();
        return;
      }
      U = K, k = "", F = "", j();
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
    const K = y, A = Number(K.size), _ = K.free ? "0" : Ol(K.price), H = (It) => (k = It, j(), null);
    if (!K.tracks.length) return H("Choose at least one song.");
    if (!K.title.trim()) return H("Give it a title.");
    if (K.cover === null) return H("Choose a cover.");
    if (!Number.isSafeInteger(A) || A < 1 || A > Qd) return H(`Copies: 1 to ${Qd.toLocaleString()}.`);
    if (_ === null) return H("A price is free, or 0.1 to 1,000 STX.");
    const J = M && K.withPlays && _ !== "0" ? rf(K.plays) : "0";
    if (J === null || J !== "0" && BigInt(J) >= BigInt(_)) return H("Plays included: at least 0.01 STX, and less than the price.");
    const at = Object.fromEntries(["genre", "description", "credits"].map((It) => [It, K[It].trim()]).filter(([, It]) => It));
    if (K.liner.trim() && (at.liner = K.liner.trim()), K.liner.trim().length > bi.liner) return H(`Liner notes: up to ${bi.liner.toLocaleString()} characters.`);
    const bt = K.tracks.filter((It) => (K.songNotes[It] ?? "").trim()).map((It) => ({ id: It, note: K.songNotes[It].trim() }));
    return bt.some((It) => It.note.length > tf) ? H(`A song note: up to ${tf} characters.`) : {
      draft: {
        artist: n,
        title: K.title.trim(),
        format: K.format,
        tracks: K.tracks,
        cover: K.cover,
        explicit: [],
        size: A,
        notes: at,
        ...bt.length ? { songNotes: bt } : {},
        ...K.human ? { humanMade: nf } : {}
      },
      terms: { price: _, status: K.start, inShop: K.inShop, ...J !== "0" ? { plays: J } : {} }
    };
  }
  async function Yt() {
    const K = Q();
    if (!(!K || U)) {
      U = "Checking your edition…", k = "", j();
      try {
        E = await e.json("/radio/release/edition/prepare", Ul({ draft: K.draft })), v = "review";
      } catch (A) {
        k = (A == null ? void 0 : A.message) || "Your edition could not be checked just now.";
      } finally {
        U = "", j();
      }
    }
  }
  async function Ut() {
    var H;
    const K = Q();
    if (!K || !E) return;
    const A = E.content, _ = await ot("Waiting for your player…", async () => {
      var at;
      (at = e.show) == null || at.call(e, "you");
      const J = await e.signEdition("create", A, K.terms);
      return U = "Saving your edition…", j(), e.json("/radio/release/edition/create", Ul({ content: J.content, signature: J.signature, terms: J.terms, termsSignature: J.termsSignature }));
    });
    if (!_) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    F = `Made ✓ ${((H = _ == null ? void 0 : _.edition) == null ? void 0 : H.label) ?? E.name}. ${K.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", y = of(), E = null, Y();
  }
  async function rt(K, A) {
    var bt, It;
    const _ = K.edition, H = { price: _.terms.price, status: _.terms.status, inShop: _.terms.inShop, ..._.terms.plays && _.terms.plays !== "0" ? { plays: _.terms.plays } : {}, ...A };
    H.plays === "0" && delete H.plays;
    const J = await ot("Waiting for your player…", async () => {
      var et;
      (et = e.show) == null || et.call(e, "you");
      const ct = await e.signEdition("terms", _.content, H);
      return U = "Saving…", j(), e.json("/radio/release/edition/terms", Ul({ request: ct.terms, signature: ct.termsSignature }));
    });
    if (!J) return;
    I = null;
    const at = ((It = (bt = J == null ? void 0 : J.edition) == null ? void 0 : bt.terms) == null ? void 0 : It.status) ?? H.status;
    F = at === "ended" ? `${_.label} has ended. No more copies will be sold.` : `Saved ✓ ${_.label}: ${Si(H.price)}, ${at === "on-sale" ? "on sale" : "paused"}${H.inShop ? ", in the shop" : ""}.`, Y();
  }
  async function C(K, A, _) {
    const H = K.edition;
    if (!e.signStatement) {
      k = "Signing is not available here.", j();
      return;
    }
    await ot("Waiting for your player…", async () => {
      var bt;
      (bt = e.show) == null || bt.call(e, "you");
      const at = await e.signStatement(A, H.content, _);
      return U = "Saving…", j(), e.json(A === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", Ul({ request: at.request, signature: at.signature }));
    }) && (I = null, F = A === "human" ? `Declared ✓ ${H.label} is human made, for good.` : _ ? `Saved ✓ The shop note for ${H.label} is up.` : `Saved ✓ The shop note for ${H.label} is gone.`, Y());
  }
  function B(K) {
    const A = ft("span", "mst-art"), _ = K ? fo(String(K)) : "";
    if (_) {
      const H = document.createElement("img");
      H.src = _, H.alt = "", H.decoding = "async", A.append(H);
    }
    return A;
  }
  function yt(K) {
    const A = ft("li", "mst-song"), _ = gn("mst-play", "", () => e.play(K.id));
    _.setAttribute("aria-label", `Play ${K.title}`);
    const H = ft("span", "mst-txt");
    H.append(ft("b", "", K.title), ft("small", "", [K.artist, `#${K.id}`].filter(Boolean).join(" · ")));
    const J = h == null ? void 0 : h.get(K.id), at = ft("span", "mst-stats");
    return h && J ? (at.append(ft("span", "", J.plays === null ? "▶ –" : `▶ ${J.plays.toLocaleString()}`), ft("span", "", J.likes === null ? "♥ –" : `♥ ${J.likes.toLocaleString()}`)), at.title = `${J.plays === null ? "Paid plays unavailable" : Gs(J.plays, "paid play")} · ${J.likes === null ? "likes unavailable" : Gs(J.likes, "like")}`) : (a || h) && at.append(ft("span", "mst-mute", "Plays unavailable")), _.append(B(K.id), H, at), A.append(_), A;
  }
  function wt(K) {
    var at;
    const A = ft("li", "mst-rel"), _ = ft("span", "mst-txt"), H = K.tracks.length;
    _.append(ft("b", "", K.title), ft("small", "", `${hN(H)} · ${Gs(H, "song")}`));
    const J = ft("span", "mst-facts");
    return J.append(ft("span", "mst-price", Si(K.price))), K.price !== "0" && J.append(ft("span", "", `${Gs(K.sold, "sold", "sold")}`)), J.append(ft("span", "", `In ${Gs(K.added, "player")}`)), A.append(B(K.cover ?? ((at = K.tracks[0]) == null ? void 0 : at.id)), _, J), A;
  }
  function Ot(K) {
    var qt, Ke;
    const A = K.edition, _ = A.content, H = A.terms, J = ft("li", "mst-ed");
    J.dataset.ed = K.id;
    const at = ft("div", "mst-rel"), bt = ft("span", "mst-txt");
    bt.append(ft("b", "", _.title), ft("small", "", `${A.name} · ${ym[_.format]} · ${mm[_.kind]} · ${Gs(_.tracks.length, "song")}`));
    const It = ft("span", "mst-facts");
    It.append(ft("span", "mst-price", Si(H.price)), ft("span", "", `${A.sold.toLocaleString()} of ${_.size.toLocaleString()} sold`));
    const ct = H.status === "ended" ? pN[H.endedReason ?? "artist"] : H.status === "on-sale" ? H.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (H.plays && H.plays !== "0" && It.append(ft("span", "", `+ ${sf(H.plays)}`)), A.human && It.append(ft("span", "mst-human", A.human.how === "declared" ? "Human made · declared later" : "Human made")), It.append(ft("span", `mst-state mst-${H.status}`, ct)), at.append(B(_.cover), bt, It), J.append(at), (qt = A.shopNote) != null && qt.text && H.status !== "ended" && J.append(ft("p", "mst-note", `Shop note: “${A.shopNote.text}”`)), H.status === "ended") return J;
    const et = ft("div", "mst-acts"), Dt = !!U;
    if ((I == null ? void 0 : I.id) === K.id && I.step === "price") {
      const ae = ft("label", "mst-inline"), me = ft("input", "mst-in");
      me.inputMode = "decimal", me.value = I.price, me.dataset.k = `price-${K.id}`, me.placeholder = "0 = free", me.setAttribute("aria-label", "New price in STX (0 for free)"), me.oninput = () => {
        I && (I.price = me.value);
      }, ae.append(me, ft("span", "mst-unit", "STX"));
      const ue = [];
      if (M || H.plays && H.plays !== "0") {
        const ce = ft("label", "mst-inline"), ge = ft("input", "mst-in");
        ge.inputMode = "decimal", ge.value = I.plays, ge.dataset.k = `plays-${K.id}`, ge.placeholder = "0 = album only", ge.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), ge.oninput = () => {
          I && (I.plays = ge.value);
        }, ce.append(ft("span", "mst-unit", "of it as plays"), ge, ft("span", "mst-unit", "STX")), ue.push(ce);
      }
      et.append(ae, ...ue, gn("mst-go", "Sign new price", () => {
        const ce = (I == null ? void 0 : I.price.trim()) ?? "", ge = ce === "" || ce === "0" ? "0" : Ol(ce);
        if (ge === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", j();
          return;
        }
        const en = (I == null ? void 0 : I.plays.trim()) ?? "", D = !ue.length || en === "" || en === "0" || ge === "0" ? "0" : rf(en);
        if (D === null || D !== "0" && BigInt(D) >= BigInt(ge)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", j();
          return;
        }
        rt(K, { price: ge, plays: D });
      }, `save-${K.id}`), gn("mst-ghost", "Keep it", () => {
        I = null, j();
      }));
    } else if ((I == null ? void 0 : I.id) === K.id && I.step === "human")
      et.append(
        ft("span", "mst-warn", `Declare it human made, for good? ${ef[nf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        gn("mst-go", "Declare human made", () => void C(K, "human"), `human-${K.id}`),
        gn("mst-ghost", "Not now", () => {
          I = null, j();
        })
      );
    else if ((I == null ? void 0 : I.id) === K.id && I.step === "note") {
      const ae = ft("textarea", "mst-in");
      ae.maxLength = lN, ae.value = I.note ?? "", ae.dataset.k = `note-${K.id}`, ae.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", ae.setAttribute("aria-label", "Shop note"), ae.oninput = () => {
        I && (I.note = ae.value);
      }, et.append(
        ae,
        gn("mst-go", (I.note ?? "").trim() || !A.shopNote ? "Sign note" : "Take the note away", () => void C(K, "note", ((I == null ? void 0 : I.note) ?? "").trim()), `note-save-${K.id}`),
        gn("mst-ghost", "Keep it", () => {
          I = null, j();
        })
      );
    } else (I == null ? void 0 : I.id) === K.id && I.step === "end" ? et.append(
      ft("span", "mst-warn", `End it for good? The ${A.remaining.toLocaleString()} unsold ${A.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      gn("mst-danger", "End for good", () => void rt(K, { status: "ended" })),
      gn("mst-ghost", "Keep it", () => {
        I = null, j();
      })
    ) : et.append(
      gn("mst-ghost", "Change price", () => {
        I = { id: K.id, step: "price", price: wm(H.price) || "0", plays: H.plays && H.plays !== "0" ? wm(H.plays) : "0" }, k = "", j();
      }, `price-open-${K.id}`),
      gn("mst-ghost", H.status === "on-sale" ? "Pause" : "Put on sale", () => void rt(K, { status: H.status === "on-sale" ? "paused" : "on-sale" })),
      gn("mst-ghost", H.inShop ? "Take out of shop" : "Put in shop", () => void rt(K, { inShop: !H.inShop })),
      gn("mst-ghost", (Ke = A.shopNote) != null && Ke.text ? "Change shop note" : "Add shop note", () => {
        var ae;
        I = { id: K.id, step: "note", price: "", plays: "", note: ((ae = A.shopNote) == null ? void 0 : ae.text) ?? "" }, k = "", j();
      }, `note-open-${K.id}`),
      ...A.human ? [] : [gn("mst-ghost", "Declare human made…", () => {
        I = { id: K.id, step: "human", price: "", plays: "" }, k = "", j();
      }, `human-open-${K.id}`)],
      gn("mst-ghost mst-end", "End…", () => {
        I = { id: K.id, step: "end", price: "", plays: "" }, k = "", j();
      })
    );
    for (const ae of et.querySelectorAll("button")) ae.disabled = Dt;
    return J.append(et), J;
  }
  function jt(K, A, _) {
    const H = ft("div", "mst-f"), J = ft("span", "mst-fl", K);
    return H.append(J, _), A && H.append(ft("small", "mst-hint", A)), H;
  }
  function Vt(K, A, _ = "", H = !1) {
    const J = ft(H ? "textarea" : "input", "mst-in");
    return J.maxLength = A, J.value = String(y[K]), J.placeholder = _, J.dataset.k = `d-${K}`, J.oninput = () => {
      y[K] = J.value;
    }, J;
  }
  function At(K, A) {
    const _ = ft("div", "mst-seg");
    _.setAttribute("role", "radiogroup");
    for (const [H, J] of A) {
      const at = gn("mst-segb", J, () => {
        y[K] = H, j();
      }, `d-${K}-${H}`);
      at.setAttribute("role", "radio"), at.setAttribute("aria-checked", String(y[K] === H)), _.append(at);
    }
    return _;
  }
  function gt() {
    var en, D, V, Z;
    const K = ft("section", "mst-make");
    if (K.setAttribute("aria-label", "Make an edition"), v === "review" && E) {
      const R = E.content, lt = y, kt = lt.free ? "Free" : Si(Ol(lt.price) ?? "x");
      K.append(ft("h4", "mst-mh", "Check your edition"));
      const Ht = ft("div", "mst-rel"), we = ft("span", "mst-txt");
      we.append(ft("b", "", R.title), ft("small", "", `${E.name} · ${ym[R.format]} · ${mm[R.kind]}`)), Ht.append(B(R.cover), we);
      const ye = ft("ol", "mst-tl");
      for (const Jt of R.tracks) ye.append(ft("li", "", ((en = r == null ? void 0 : r.find((Qt) => Qt.id === Jt)) == null ? void 0 : en.title) ?? `#${Jt}`));
      const vt = ft("ul", "mst-sum");
      for (const Jt of [
        `${R.size.toLocaleString()} ${R.size === 1 ? "copy" : "copies"}, numbered 1 to ${R.size.toLocaleString()}. One per player.`,
        (() => {
          const Qt = M && lt.withPlays && !lt.free ? rf(lt.plays) : null;
          return `${kt === "Free" ? "Free" : Qt ? `${kt} each: ${Si((BigInt(Ol(lt.price) ?? "0") - BigInt(Qt)).toString())} paid straight to this player, and ${Si(Qt)} into the buyer's player as ${sf(Qt)} of this album` : `${kt} each, paid straight to this player`}. ${lt.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${lt.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        R.art.length ? `Includes ${Gs(R.art.length, "piece")} of artwork this player holds.` : "",
        R.notes.liner || (D = R.songNotes) != null && D.length ? `Printed in it: ${[R.notes.liner ? "liner notes" : "", (V = R.songNotes) != null && V.length ? Gs(R.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        R.humanMade ? `You declare it human made. ${ef[R.humanMade]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) vt.append(ft("li", "", Jt));
      K.append(Ht, ye, vt, ft("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const xe = ft("div", "mst-acts");
      return xe.append(gn("mst-go", "Sign in my player", () => void Ut(), "sign"), gn("mst-ghost", "Back", () => {
        v = "form", E = null, k = "", j();
      })), K.append(xe), K;
    }
    K.append(ft("h4", "mst-mh", "New edition"));
    const A = ft("ol", "mst-pick");
    for (const R of r ?? []) {
      const lt = y.tracks.indexOf(R.id), kt = gn(`mst-pk${lt >= 0 ? " on" : ""}`, "", () => {
        y.tracks = lt >= 0 ? y.tracks.filter((we) => we !== R.id) : [...y.tracks, R.id], y.cover !== null && !y.tracks.includes(y.cover) && !(o ?? []).includes(y.cover) && (y.cover = null), y.cover === null && y.tracks.length && !(o ?? []).length && (y.cover = y.tracks[0]), k = "", j();
      }, `pick-${R.id}`);
      kt.setAttribute("aria-pressed", String(lt >= 0)), kt.append(ft("span", "mst-no", lt >= 0 ? String(lt + 1) : "+"), B(R.id), ft("span", "mst-pkt", R.title));
      const Ht = ft("li");
      Ht.append(kt), A.append(Ht);
    }
    K.append(jt("Songs", "Tap them in the order they play. Tap again to take one out.", A)), K.append(jt("Title", "", Vt("title", 60, "Name of the release"))), K.append(jt("Format", "CD and vinyl are separate editions, each numbered on its own.", At("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const _ = ft("div", "mst-covers"), H = [.../* @__PURE__ */ new Set([...y.tracks, ...o ?? []])];
    for (const R of H) {
      const lt = gn(`mst-cv${y.cover === R ? " on" : ""}`, "", () => {
        y.cover = R, k = "", j();
      }, `cover-${R}`);
      lt.setAttribute("aria-pressed", String(y.cover === R)), lt.setAttribute("aria-label", y.tracks.includes(R) ? `Cover: the artwork of song #${R}` : `Cover: image #${R}`), lt.append(B(R), ft("small", "", `#${R}`)), _.append(lt);
    }
    const J = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : H.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    K.append(jt("Cover", J, _));
    const at = Vt("size", 5);
    at.inputMode = "numeric", K.append(jt("Copies", `1 to ${Qd.toLocaleString()}. Each copy is numbered. Fixed for good.`, at));
    const bt = ft("div", "mst-inline"), It = ft("label", "mst-check"), ct = ft("input");
    if (ct.type = "checkbox", ct.checked = y.free, ct.dataset.k = "d-free", ct.onchange = () => {
      y.free = ct.checked, j();
    }, It.append(ct, document.createTextNode(" Free")), !y.free) {
      const R = Vt("price", 12, "1");
      R.inputMode = "decimal", bt.append(R, ft("span", "mst-unit", "STX"));
    }
    if (bt.append(It), K.append(jt("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", bt)), M && !y.free) {
      const R = ft("div", "mst-f"), lt = ft("label", "mst-check"), kt = ft("input");
      if (kt.type = "checkbox", kt.checked = y.withPlays, kt.dataset.k = "d-withPlays", kt.onchange = () => {
        y.withPlays = kt.checked, j();
      }, lt.append(kt, document.createTextNode(" Include plays with each copy")), R.append(lt), y.withPlays) {
        const Ht = ft("div", "mst-inline"), we = Vt("plays", 12, "0.1");
        we.inputMode = "decimal", Ht.append(we, ft("span", "mst-unit", "STX of each price")), R.append(Ht, ft("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${sf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else R.append(ft("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      K.append(R);
    }
    const et = ft("details", "mst-more");
    et.dataset.k = "d-more", et.append(
      ft("summary", "", "Notes (optional)"),
      jt("Genre", "", Vt("genre", bi.genre, "e.g. Chiptune")),
      jt("About it", "", Vt("description", bi.description, "A few words for the shop", !0)),
      jt("Credits", "", Vt("credits", bi.credits, "Who made it", !0))
    ), (y.genre || y.description || y.credits) && (et.open = !0), K.append(et);
    const Dt = ft("details", "mst-more");
    Dt.dataset.k = "d-words";
    const qt = Vt("liner", bi.liner, y.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    qt.rows = 6, Dt.append(
      ft("summary", "", "Words on the record (optional)"),
      jt("Liner notes", `Up to ${bi.liner.toLocaleString()} characters. Paragraphs are kept.`, qt)
    );
    for (const R of y.tracks) {
      const lt = ft("textarea", "mst-in");
      lt.maxLength = tf, lt.rows = 2, lt.value = y.songNotes[R] ?? "", lt.dataset.k = `d-sn-${R}`, lt.placeholder = "Its story, or a line of its words", lt.oninput = () => {
        y.songNotes[R] = lt.value;
      }, Dt.append(jt(`${y.tracks.indexOf(R) + 1}. ${((Z = r == null ? void 0 : r.find((kt) => kt.id === R)) == null ? void 0 : Z.title) ?? `#${R}`}`, "", lt));
    }
    y.tracks.length || Dt.append(ft("small", "mst-hint", "Choose songs above to add a note to each.")), Dt.append(ft("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (y.liner || Object.values(y.songNotes).some((R) => R.trim())) && (Dt.open = !0), K.append(Dt);
    const Ke = ft("label", "mst-check"), ae = ft("input");
    ae.type = "checkbox", ae.checked = y.human, ae.dataset.k = "d-human", ae.onchange = () => {
      y.human = ae.checked;
    }, Ke.append(ae, document.createTextNode(" This music is human made")), K.append(jt("Human made", `${ef[nf]} Signed with the edition, shown in the shop, and fixed for good.`, Ke));
    const me = ft("label", "mst-check"), ue = ft("input");
    ue.type = "checkbox", ue.checked = y.inShop, ue.dataset.k = "d-shop", ue.onchange = () => {
      y.inShop = ue.checked;
    }, me.append(ue, document.createTextNode(" List it in the Xtrata record shop")), K.append(jt("Start", "", At("start", [["on-sale", "On sale"], ["paused", "Paused"]])), me);
    const ce = ft("div", "mst-acts"), ge = gn("mst-go", "Check edition", () => void Yt(), "check");
    return ge.disabled = !!U, ce.append(ge, gn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", j();
    })), K.append(ce), K;
  }
  function $t() {
    const K = JSON.stringify([it, n, !!r, i, c]);
    if (K === nt && t.childElementCount) return;
    nt = K;
    const A = document.activeElement, _ = A && t.contains(A) ? A.dataset.k : void 0, H = A instanceof HTMLInputElement || A instanceof HTMLTextAreaElement ? [A.selectionStart, A.selectionEnd] : null, J = [...t.querySelectorAll("details[data-k]")].filter((ct) => ct.open).map((ct) => ct.dataset.k), at = [];
    if (at.push(ft("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const ct = ft("p", "mst-warn", "Your masters could not be read just now. ");
      ct.append(gn("mst-again", "Try again", Y)), at.push(ct);
    } else if (r) {
      const ct = ft("ol", "mst-songs");
      for (const et of r) ct.append(yt(et));
      at.push(ft("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), ct);
    }
    if (at.push(ft("h3", "mst-h", "Your editions")), U && at.push(ft("p", "mst-work", U)), k && at.push(ft("p", "mst-warn", k)), F && !U && at.push(ft("p", "mst-ok", F)), v !== "closed" && (r != null && r.length)) at.push(gt());
    else if (r != null && r.length) {
      const ct = gn("mst-go mst-new", "Make an edition", () => {
        v = "form", F = "", k = "", (o === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((et) => {
          o = Array.isArray(et == null ? void 0 : et.images) ? et.images : [], d = !Array.isArray(et == null ? void 0 : et.images);
        }, () => {
          d = !0;
        }).finally(j), j();
      }, "new");
      e.signEdition || (ct.disabled = !0), at.push(ct);
    }
    const bt = (s ?? []).filter((ct) => ct.edition), It = (s ?? []).filter((ct) => !ct.edition);
    if (c && !s) at.push(ft("p", "mst-warn", "Your editions could not be read just now."));
    else if (bt.length) {
      const ct = ft("ol", "mst-eds");
      for (const et of bt) ct.append(Ot(et));
      at.push(ct);
    } else s && v === "closed" && at.push(ft("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (It.length) {
      const ct = ft("ol", "mst-rels");
      for (const et of It) ct.append(wt(et));
      at.push(ft("h3", "mst-h", "Earlier releases"), ct);
    }
    t.replaceChildren(...at);
    for (const ct of J) {
      const et = t.querySelector(`details[data-k="${ct}"]`);
      et && (et.open = !0);
    }
    if (_) {
      const ct = t.querySelector(`[data-k="${CSS.escape(_)}"]`);
      if (ct == null || ct.focus(), H && (ct instanceof HTMLInputElement || ct instanceof HTMLTextAreaElement))
        try {
          ct.setSelectionRange(H[0], H[1]);
        } catch {
        }
    }
  }
  function pe(K) {
    if (K !== n && (n = K, r = null, s = null, o = null, i = c = d = !1, u = -1 / 0, v = "closed", y = of(), E = null, I = null, F = k = "", it++, t.replaceChildren()), !K) {
      S(!1);
      return;
    }
    !g && !U && e.now() - u > fN && N(K), S(!!(r != null && r.length)), r != null && r.length && $t();
  }
  return { render: pe };
}
const yN = [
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
function mN(t) {
  for (const [e, n] of yN) if (n.test(t)) return e;
  return null;
}
const U2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), O2 = (t) => /Android/.test(t);
function wN(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : U2(e) ? "x-safari-" + n.href : O2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const bN = (t) => U2(t) ? "Safari" : O2(t) ? "Chrome" : "your browser", Sa = "Xtrata Music player", SN = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function bm(t, e = (n) => n) {
  var o, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: Sa, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of s) {
    const d = t.standIn === a && SN.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${Sa} · ${e(a)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: Sa, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Sa, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Sa, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Sa, detail: "Open on this device." });
    }
  return r;
}
const af = "xtrata.radio.novice", D2 = "xtrata.radio.novice.previewed.v1", Sm = 6 * 6e4;
function xN(t, e) {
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
const vN = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, xm = (t) => vN.test(t ?? ""), kN = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, AN = {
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
}, EN = (t, e) => AN[t] ?? e;
function $N(t, e) {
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
const IN = "Make your player once, with Face ID or your fingerprint, and the music starts.", LN = "Checking your player…", wh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function F2(t) {
  try {
    const e = JSON.parse(t.get(D2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function CN(t, e) {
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
function TN(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const NN = [100, 250, 500, 1e3], BN = (t, e = so) => BigInt(t) * Vn(e);
function MN(t, e = so, n = 0n) {
  const r = Jo - t - n;
  return r > 0n ? Number(r / Vn(e)) : 0;
}
function _N(t, e = so, n = 0n) {
  const r = t === void 0 ? 0 : MN(t, e, n);
  return NN.map((s) => ({ plays: s, stx: BN(s, e), fits: t !== void 0 && s <= r }));
}
const PN = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, HN = (t) => PN[t.unit](t.amount), Sn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, ql = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function UN(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${ql(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${ql(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${ql(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function ON(t) {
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
    var b;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const c = _N(i.balance, i.fee, i.incoming);
    s(c);
    const a = TN(i.switches);
    (b = a.find((v) => v.id === r)) != null && b.on || (r = "stx");
    const d = [], h = Sn("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(Sn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${ql(i.playsLeft, "play", "plays")} left.`));
    const u = UN(i.done);
    if (u && d.push(Sn("p", "ppp-restock__done", u)), i.arriving)
      d.push(Sn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Sn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(Sn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = Sn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const U of c) {
        const F = Sn("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        F.type = "button", F.disabled = !U.fits, F.setAttribute("aria-pressed", String(U.plays === n)), F.append(Sn("b", "", U.plays.toLocaleString()), Sn("span", "", "plays")), F.onclick = () => {
          n = U.plays, o();
        }, v.append(F);
      }
      d.push(v);
      const y = Sn("div", "ppp-restock__ways");
      y.setAttribute("role", "group"), y.setAttribute("aria-label", "How to pay");
      for (const U of a) {
        const F = Sn("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        F.type = "button", F.disabled = !U.on, F.setAttribute("aria-pressed", String(U.id === r)), F.append(Sn("b", "", U.label), Sn("span", "", U.on ? U.blurb : "Soon")), F.onclick = () => {
          r = U.id, o();
        }, y.append(F);
      }
      d.push(y);
      const E = c.find((U) => U.plays === n);
      if (E && r === "stx") {
        const U = Sn("div", "ppp-restock__pay"), F = HN({ unit: "microSTX", amount: E.stx }), k = Sn("p", "ppp-restock__amount");
        k.append("Send ", Sn("b", "", F), " to your player:"), U.append(k, Sn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const I = Sn("div", "ppp-restock__row");
        I.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => uo(E.stx), "")), U.append(I), U.append(Sn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(U);
      }
    }
    d.push(Sn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = Sn("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => e == null ? void 0 : e.close(), d.push(g), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = Sn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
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
const ho = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), DN = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function FN(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: DN(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function jN(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = ho(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function RN(t, e, n = "", r = 60) {
  const s = ho(e).split(/\s+/).filter(Boolean), o = ho(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = ho(c.artist), d = ho(c.title), h = String(c.id);
    if (o && a !== o) continue;
    let u = 0, g = !0;
    for (const b of s) {
      const v = b.replace(/^#/, "");
      if (d.includes(b)) u += d.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(v) && h === v) u += 0;
      else if (a.includes(b)) u += 2;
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
const Hr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, vm = 12, zN = 14, km = (t) => [...t.trim()].length <= zN;
function VN(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Hr("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Hr("div", "hint"), d = Hr("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), h = Hr("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const u = Hr("div", "likesTools");
  u.append(c), e.artistsMount ? (t.replaceChildren(u, a, h), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, a, d, h), c.oninput = () => {
    s = c.value, b();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", b(), e.load().then((v) => {
      n = v, r = "ready", b();
    }, () => {
      r = "failed", b();
    }));
  }
  function b() {
    const v = e.locked();
    if (c.disabled = v, v) {
      if (a.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", e.leaveAlbum) {
        const I = Hr("button", "find-back", "Back to My player");
        I.type = "button", I.onclick = () => e.leaveAlbum(), a.append(" ", I);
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
      const I = Hr("button", "", "Try again");
      I.type = "button", I.onclick = () => {
        r = "idle", g();
      }, a.append(I), d.replaceChildren(), h.replaceChildren();
      return;
    }
    const y = jN(n), E = (I, M, tt, it = "", nt = "") => {
      const j = Hr("button", "find-chip" + (nt ? " " + nt : "") + (M ? " is-on" : ""), I);
      return j.type = "button", j.setAttribute("aria-pressed", String(M)), it && (j.title = it), j.onclick = tt, j;
    }, U = (I, M, tt = "") => E(M, ho(I.name) === ho(o), () => {
      var it;
      o = ho(I.name) === ho(o) ? "" : I.name, b(), o && e.artistsMount && ((it = t.scrollIntoView) == null || it.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${I.name}’s ${I.songs === 1 ? "song" : `${I.songs} songs`}`, tt);
    if (e.grid) {
      const I = y.filter((it) => km(it.name)), M = y.filter((it) => !km(it.name)), tt = i ? M : M.filter((it) => ho(it.name) === ho(o));
      d.replaceChildren(
        ...I.map((it) => U(it, it.name)),
        ...M.length ? [E(i ? "Fewer artists" : `${M.length} more ${M.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, b();
        }, "", "find-more")] : [],
        ...tt.map((it) => U(it, `${it.name} · ${it.songs}`, "find-chip--long"))
      );
    } else {
      const I = i ? y : y.slice(0, vm);
      d.replaceChildren(
        ...I.map((M) => U(M, `${M.name} · ${M.songs}`)),
        ...y.length > vm ? [E(i ? "Fewer artists" : `All ${y.length} artists`, !1, () => {
          i = !i, b();
        })] : []
      );
    }
    const F = RN(n, s, o), k = e.current();
    h.replaceChildren(...F.songs.map((I) => {
      var it, nt;
      const M = Hr("li", "lrow" + (I.id === k ? " now" : "")), tt = Hr("button", "lt", I.title);
      if (tt.type = "button", tt.title = `Play “${I.title}”${I.artist ? ` by ${I.artist}` : ""}`, tt.onclick = () => e.play(I.id), (it = e.explicit) != null && it.call(e, I.id)) {
        const j = Hr("span", "exp", "E");
        j.title = "Explicit lyrics: only plays when you choose it", tt.append(" ", j);
      }
      if ((nt = e.liked) != null && nt.call(e, I.id)) {
        const j = Hr("span", "find-liked", "♥");
        j.title = "You like this song", j.setAttribute("role", "img"), j.setAttribute("aria-label", "Liked"), M.append(tt, j);
      } else M.append(tt);
      return M.append(Hr("span", "find-by", `${I.artist ? I.artist + " · " : ""}#${I.id}`)), M;
    })), a.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${y.length.toLocaleString()} artists. Search, or pick an artist.` : F.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : F.total > F.songs.length ? `Showing ${F.songs.length} of ${F.total.toLocaleString()}. Type more to narrow it down.` : `${F.total} ${F.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: b };
}
function GN(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const Am = (t, e, n) => g2(m2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), XN = 317, KN = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, YN = 15 * 6e4, qN = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function lf(t, e) {
  return t.standalone ? null : e ? "prompt" : qN(t) ? "ios" : null;
}
const Ia = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function WN(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function ZN(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Ur = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, JN = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function QN(t, e, n = "safari") {
  const r = ZN(n), s = Ur("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Ia.title);
  const o = Ur("div", "a2hs-card"), i = Ur("div", "a2hs-head"), c = Ur("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = Ur("div");
  a.append(Ur("h2", "", Ia.title), Ur("p", "", Ia.body)), i.append(c, a);
  const d = Ur("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const v = Ur("li");
    v.append(Ur("i", "", String(b + 1)), Ur("span", "", g)), d.append(v);
  });
  const h = Ur("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(JN(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Ur("button", "a2hs-close", Ia.close);
  return u.type = "button", u.onclick = e, o.append(i, d, u), s.append(o, h), s.onclick = (g) => {
    g.target === s && e();
  }, s;
}
function t7(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : lf(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", Ia.label), t.button.title = Ia.label, t.button.onclick = () => {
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
    i === "ios" && !n && (n = QN(t.icon, s, WN(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : lf(t.env(), !!e) };
}
const Em = document.getElementById("ppp");
Em && e7(Em);
function e7(t) {
  var Yp, qp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = vS(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const w = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), f = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${w.status}).`);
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
      var w;
      const p = (await c("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((w = p == null ? void 0 : p.find((f) => f.listening === l)) == null ? void 0 : w.main) ?? null;
    },
    saveLink: async (l) => {
      await c("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((dt, Ct) => {
        i.addEventListener("load", () => dt(), { once: !0 }), setTimeout(() => Ct(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const w = new hS({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), X = (dt, Ct) => f.has(dt) ? w.request(dt, Ct) : Promise.race([
        w.request(dt, Ct),
        new Promise((Bt, de) => setTimeout(() => de(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await X("listening.status"), { request: X };
    },
    chain: {
      verify: GL,
      balance: KL,
      account: XL,
      owner: YL,
      broadcast: qL,
      transaction: WL,
      confirmedNonce: async (l) => {
        const p = await ti(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, w) => new Promise((f, X) => Ay({
      recipient: p,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Fl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (dt) => f(dt.txId || ""),
      onCancel: () => X(new Error("Deposit cancelled. Nothing was sent.")),
      onError: X
    })),
    validate: ZL,
    tabLock: (l) => new Promise((p) => {
      const w = navigator.locks;
      if (!(w != null && w.request)) {
        p(!0);
        return;
      }
      w.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (f) => {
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
    changed: () => ve(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, w;
      return y.funder(l, () => tC(l, ti), !!((w = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (l) => {
        var p;
        return hC((p = await c("/radio/listening-wallet/backup?player=" + encodeURIComponent(l))) == null ? void 0 : p.backup);
      },
      save: async (l) => {
        await c("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
      }
    },
    giftInfo: async (l) => {
      const p = await c("/radio/gift/for?wallet=" + encodeURIComponent(l)), w = p == null ? void 0 : p.gift;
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
      const w = await c("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (w == null ? void 0 : w.record) != "string" || typeof (w == null ? void 0 : w.signature) != "string" || !Number.isSafeInteger(w == null ? void 0 : w.cls) || !Number.isSafeInteger(w == null ? void 0 : w.number) || !Number.isSafeInteger(w == null ? void 0 : w.plays)) throw new Error("Unreadable award note.");
      return { cls: w.cls, number: w.number, plays: w.plays, record: w.record, signature: w.signature, name: typeof w.name == "string" ? w.name : null };
    },
    history: (l, p) => rC(l, (w) => ti(w), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const w = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), f = Array.isArray(w == null ? void 0 : w.rows) ? w.rows.find((X) => (X == null ? void 0 : X.id) === p) : null;
      if (!f || typeof f.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: f.liked, by: Array.isArray(f.by) ? f.by.filter((X) => typeof X == "string") : f.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => Mr(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, w, f, X, dt) => new Promise((Ct, Bt) => Ay({
    recipient: f,
    amount: X.toString(),
    memo: dt,
    stxAddress: w,
    network: new Fl(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (de) => Ct(de.txId || ""),
    onCancel: () => Bt(new Error(p)),
    onError: Bt
  })), h = (l, p) => new Promise((w, f) => {
    const [X, dt] = p.split.contract.split(".");
    JI({
      contractAddress: X,
      contractName: dt,
      functionName: "send-many",
      functionArgs: HL({ ...p.split, memo: p.memo }),
      postConditionMode: oi.Deny,
      postConditions: [AI(l, Va.Equal, BigInt(p.amount))],
      network: new Fl(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (Ct) => w(Ct.txId || ""),
      onCancel: () => f(new Error("Payment cancelled. Nothing was sent.")),
      onError: f
    });
  }), u = (l) => y.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, g = (l) => u(l) && l.canForget ? () => {
    b.start(l), ve(a.snapshot());
  } : null, b = XT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => u(l),
    who: (l) => Ue(l),
    changed: () => ve(a.snapshot()),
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
  }), v = () => ({ quick: !!y.incomingStarter(), ...b.claiming() ? { another: !0 } : {} }), y = uT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, w, f) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, w, f),
    sign: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => u(l),
    replaceOld: (l) => g(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, w, f) => {
      M.invalidate(), await a.albumArriving(l, p, w, f);
    } },
    who: (l) => Ue(l),
    changed: () => ve(a.snapshot()),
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
  }, k = document.getElementById("mastersBox"), I = k ? gN(k, {
    json: c,
    now: Date.now,
    changed: () => ve(a.snapshot()),
    signEdition: (l, p, w) => a.signEdition(l, p, w),
    signStatement: (l, p, w) => a.signEditionStatement(l, p, w),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, M = ST({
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
    changed: () => ve(a.snapshot()),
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
  }, it = xN(location.search, tt);
  it.on && (document.documentElement.dataset.novice = it.preview ? "preview" : "1");
  const nt = (l) => it.on && l.solo, j = it.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), S = j ? document.getElementById("album") : null, N = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, Y = S ? rm(S, N) : null, P = GT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Od({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, w, f) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, w, f),
    paySplit: h,
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      M.invalidate(), ve(a.snapshot());
    },
    copies: (l, p) => {
      var w;
      return y.copies(l, p, ((w = a.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => An(l, !0),
    who: (l) => Ue(l),
    art: { song: (l, p) => p && fo(String(l)) || Nl(String(l)), cover: (l) => xa(l) },
    audition: DT({
      changed: () => ve(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => ve(a.snapshot()),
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
  }), ot = YT({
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
      var p, w;
      return { id: l.id, title: l.title, copy: l.copy, plays: !!((w = (p = l.edition) == null ? void 0 : p.terms) != null && w.plays) && l.edition.terms.plays !== "0" };
    }),
    sendInscription: (l, p) => a.sendInscription(l, p),
    sent: () => a.sentInscriptions(),
    signGive: (l, p, w) => a.signGive(l, p, w),
    gave: (l, p) => P.gave(l, p),
    returnTo: () => {
      const l = a.snapshot();
      return l.returnToKind === "chosen" ? l.returnTo : void 0;
    },
    linked: () => a.snapshot().linked,
    setReturnTo: (l) => a.setReturnAddress(l),
    busy: () => !!a.snapshot().busy,
    changed: () => ve(a.snapshot()),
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
  }), Q = S ? VT(S) : null, Yt = "xtrata.radio.award.later.v1";
  let Ut = "ready", rt = !1, C = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Yt) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), B = !1;
  const yt = "xtrata.radio.tier.v1";
  let wt = (() => {
    const l = tt.get(yt);
    return Tl(l) ? Ti(l) : null;
  })();
  const Ot = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function jt(l) {
    var X;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let dt = null;
      try {
        dt = l.gift && !l.gift.player && l.gift.drop === "players" ? rT(BigInt(l.gift.amount)) : null;
      } catch {
        dt = null;
      }
      ((X = l.award) == null ? void 0 : X.state) === "claimed" && l.award.holds === !1 && (dt = null), ((dt == null ? void 0 : dt.id) ?? null) !== ((wt == null ? void 0 : wt.id) ?? null) && (wt = dt, tt.set(yt, dt ? dt.id : null));
    }
    const p = document.documentElement;
    wt ? p.dataset.tier = wt.id : delete p.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let f = w.querySelector(".ppp-tier");
    if (!wt) {
      f == null || f.remove();
      return;
    }
    f || (f = O("span", "", "ppp-tier"), w.append(f)), f.dataset.tier = wt.id, f.textContent = `${wt.mark} ${wt.name.toUpperCase()} PLAYER`, f.title = `A ${wt.name} player from the Xtrata Music giveaway`;
  }
  const Vt = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), At = document.getElementById("a2hs");
  At && t7({
    button: At,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Vt })
  });
  let gt = it.on ? XN : null, $t = !1, pe = 0, K = "";
  it.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : KN(l == null ? void 0 : l.song) ? l.song : gt;
    p !== gt && !$t && (gt = p, ve(a.snapshot()));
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
    var f, X, dt;
    if (!$t || gt === null) return !1;
    if (Date.now() - pe > YN || l.step === "ready")
      return l.step !== "ready" && ($t = !1), !1;
    const p = (X = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : X.call(f), w = Number((dt = p == null ? void 0 : p.nowPlaying) == null ? void 0 : dt.tokenId);
    return Date.now() - pe < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== gt ? ($t = !1, !1) : !0;
  };
  function H() {
    const l = window.XtrataRadio;
    if (!(gt === null || !(l != null && l.playToken))) {
      $t = !0, pe = Date.now(), a.holdFirstPlay(), ve(a.snapshot());
      try {
        l.playToken(gt);
      } catch {
        $t = !1;
      }
    }
  }
  const J = () => {
    var f, X;
    if (!$t || gt === null) return null;
    const l = (X = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : X.call(f), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === gt ? l.nowPlaying : null, w = id.get(gt);
    return { title: (p == null ? void 0 : p.title) || (w == null ? void 0 : w.title) || "", artist: (p == null ? void 0 : p.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${gt}`, playing: !!(l != null && l.playing) };
  }, at = it.on && S ? CT(S) : null, bt = Date.now();
  let It = !1, ct = null, et = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Dt = () => {
    et = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    ve(a.snapshot());
  }, qt = (l, p) => {
    var dt;
    if (!at || p || et) return null;
    if (!l.gate || l.step === "loading" || (It = !0), !It) return Date.now() - bt < 1e4 ? "checking" : null;
    if (!nt(l) || b.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return y.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((dt = l.gift) != null && dt.player), X = f && !l.entries.some((Ct) => Ct.kind === "play");
    return l.step === "fund" && X ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (ct === "landed" || ct === "arriving" && (X || $t)) ? "landed" : l.step === "loading" && ct !== "checking" ? ct : null;
  };
  let Ke = !1;
  const ae = (() => {
    try {
      return GN(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function me(l, p, w = [], f) {
    if (!at) return;
    const X = f !== void 0 ? f : qt(l, p);
    if (ct = X, delete document.documentElement.dataset.noviceBoot, !X) {
      at.render(null, p);
      return;
    }
    const dt = [...w];
    X === "arriving" && l.arrival && dt.push(gi(l.arrival)), l.step === "unsupported" ? dt.push(O("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && dt.push(O("p", l.error, "ppp-warn"));
    const Ct = X === "gift" ? y.incomingStarter() : null;
    Ct && (gt === null || ae) && !Ke && l.step === "intro" && !l.busy && !l.armed && !l.error && !qr && (Ke = !0, a.create({ quick: !0, ...b.claiming() ? { another: !0 } : {} })), at.render({
      mode: X,
      status: dt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !qr,
      plays: Ct ? Ct.plays : X === "landed" ? l.playsLeft : null,
      from: (Ct == null ? void 0 : Ct.from) ?? null,
      tier: wt,
      mystery: Ot,
      spot: A,
      installed: Vt,
      intro: Ct && gt !== null && !ae && l.step === "intro" ? { ready: !0 } : null,
      now: J(),
      albums: X === "landed" ? ye.map((Bt) => ({ title: Bt.title, by: Bt.subtitle, cover: xa(Bt.cover), run: () => {
        Dt(), An(Bt, !0);
      } })) : [],
      claimNew: X === "back" ? u(l) : null,
      replaceOld: X === "back" ? g(l) : null,
      start: () => {
        Ct && gt !== null && !ae && H(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => ge(),
      full: () => {
        var Ze, Ne, te;
        const Bt = window.XtrataRadio, de = X === "landed" && !((Ne = (Ze = Bt == null ? void 0 : Bt.getState) == null ? void 0 : Ze.call(Bt)) != null && Ne.playing);
        $t = !1, Dt(), de && ((te = Bt == null ? void 0 : Bt.playPause) == null || te.call(Bt));
      }
    });
  }
  at && setTimeout(() => {
    It || ve(a.snapshot());
  }, 10100), Dc(() => {
    (at != null && at.showing() || document.documentElement.dataset.asking || P.wantsArt()) && ve(a.snapshot());
  });
  const ce = ON({
    input: () => {
      var X, dt, Ct, Bt;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (X = l.likeFunds) == null ? void 0 : X.balance };
      if (!p.address) return null;
      const w = l.slot === 0 ? l.entries : [], f = w.filter((de) => de.kind === "play" && de.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : He(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((dt = l.gate) == null ? void 0 : dt.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((Ct = l.gate) == null ? void 0 : Ct.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((de) => de.recipient)).size, likes: w.filter((de) => de.kind === "like" && de.status === "confirmed" && de.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Bt = l.likeFunds) != null && Bt.pending)
      };
    },
    copyButton: (l, p, w, f) => jr(l, p, w, f, () => {
      ve(a.snapshot());
    })
  }), ge = () => {
    if (!a.snapshot().unproven) {
      ce.open();
      return;
    }
    a.prove().then((l) => {
      l && ce.open();
    });
  }, en = document.getElementById("albumList"), D = en ? rm(en, N, { list: !0 }) : null, V = "xtrata.radio.album.last.v1", Z = () => {
    try {
      const l = JSON.parse(localStorage.getItem(V) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let R = "";
  const lt = (l) => {
    const p = JSON.stringify(l);
    if (p !== R) {
      R = p;
      try {
        localStorage.setItem(V, p);
      } catch {
      }
    }
  };
  let kt = null;
  window.XtrataRadioLikeHandler = (l) => {
    var w;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (w = a.snapshot().likeFunds) != null && w.album && (Cr = !0), Wr();
    const p = _r(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let Ht;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const we = (l) => {
    var w, f;
    const p = window.XtrataRadioListeningIdentity();
    p !== Ht && (Ht = p, (f = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || f.call(w));
  };
  let ye = [], vt = 0, xe = !1, Jt = null;
  const Qt = (l) => {
    var p, w;
    xe || !((w = (p = l.gate) == null ? void 0 : p.gifts) != null && w.enabled) || Date.now() - vt < 6e4 || (vt = Date.now(), c("/radio/gift/featured").then((f) => {
      ye = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((X) => X && typeof X.id == "string" && typeof X.title == "string" && Array.isArray(X.tracks) && X.tracks.length > 0).slice(0, 6), xe = !0, ye.length && ve(a.snapshot());
    }).catch(() => {
    }));
  }, le = (l) => {
    var p;
    return Jt && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? Jt : null;
  }, An = (l, p = !1) => {
    var f, X;
    Jt = l, ve(a.snapshot());
    const w = l && p ? $r(l)[0] : null;
    w && ((X = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || X.call(f, w.id));
  }, tr = /* @__PURE__ */ new Map(), T = () => {
    var de, Ze, Ne, te, Ye, Xt, ze, ie, In;
    const l = a.snapshot(), p = [], w = /* @__PURE__ */ new Set(), f = (Zt) => $r(Zt).map((De) => ({ id: De.id, title: De.title })), X = (Zt) => {
      var ps, ao;
      const De = (ps = Zt == null ? void 0 : Zt.edition) == null ? void 0 : ps.content, Ln = typeof ((ao = De == null ? void 0 : De.notes) == null ? void 0 : ao.liner) == "string" && De.notes.liner ? De.notes.liner : "", Rn = Array.isArray(De == null ? void 0 : De.songNotes) ? De.songNotes.filter((zt) => Number.isSafeInteger(zt == null ? void 0 : zt.id) && typeof (zt == null ? void 0 : zt.note) == "string") : [];
      return { ...Ln ? { liner: Ln } : {}, ...Rn.length ? { songNotes: Object.fromEntries(Rn.map((zt) => [zt.id, zt.note])) } : {} };
    };
    tr.clear();
    const dt = l.slot === 0 && !((de = l.gift) != null && de.player);
    for (const Zt of ye)
      w.add(Zt.id), tr.set(Zt.id, Zt), p.push({ key: "f:" + Zt.id, id: Zt.id, title: Zt.title, by: Zt.subtitle, format: "cd", songs: f(Zt), removable: !1, archived: P.isArchived(Zt.id), playing: dt && (Jt == null ? void 0 : Jt.id) === Zt.id });
    const Ct = new Set(M.all().map((Zt) => {
      var De;
      return (De = Zt.player) == null ? void 0 : De.id;
    }).filter(Boolean)), Bt = new Map(P.all().map((Zt) => [Zt.id, Zt]));
    for (const Zt of P.all()) {
      if (w.has(Zt.id) || Ct.has(Zt.id)) continue;
      w.add(Zt.id), tr.set(Zt.id, Zt);
      const De = (Ne = (Ze = Zt.edition) == null ? void 0 : Ze.content) == null ? void 0 : Ne.size;
      p.push({
        key: "r:" + Zt.id,
        id: Zt.id,
        title: Zt.title,
        by: Zt.subtitle || Ue(Zt.artist),
        format: ((Ye = (te = Zt.edition) == null ? void 0 : te.content) == null ? void 0 : Ye.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(Zt),
        ...X(Zt),
        ...Zt.copy ? { copy: De ? `No. ${Zt.copy} of ${De.toLocaleString()}` : `No. ${Zt.copy}` } : {},
        removable: !0,
        archived: P.isArchived(Zt.id),
        playing: dt && (Jt == null ? void 0 : Jt.id) === Zt.id
      });
    }
    for (const Zt of M.all()) {
      const De = Zt.player;
      if (!De) continue;
      tr.set("s:" + Zt.slot, De);
      const Ln = Bt.get(De.id), Rn = (ze = (Xt = Ln == null ? void 0 : Ln.edition) == null ? void 0 : Xt.content) == null ? void 0 : ze.size;
      p.push({
        key: "s:" + Zt.slot,
        id: De.id,
        title: De.title,
        by: De.subtitle,
        format: ((In = (ie = Ln == null ? void 0 : Ln.edition) == null ? void 0 : ie.content) == null ? void 0 : In.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(De),
        ...X(Ln),
        ...Ln != null && Ln.copy ? { copy: Rn ? `No. ${Ln.copy} of ${Rn.toLocaleString()}` : `No. ${Ln.copy}` } : {},
        removable: !1,
        archived: P.isArchived(De.id),
        playing: l.slot === Zt.slot
      });
    }
    return p;
  }, q = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), st = (l) => {
    var p, w;
    l && ((w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l));
  }, W = H2({
    albums: T,
    songArt: (l) => fo(String(l)) || Nl(String(l)) || "",
    now: () => {
      var w, f, X;
      const l = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w), p = Number((X = l == null ? void 0 : l.nowPlaying) == null ? void 0 : X.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var f;
      const p = tr.get(l.key.startsWith("s:") ? l.key : l.id), w = p ? (f = $r(p)[0]) == null ? void 0 : f.id : void 0;
      return (p == null ? void 0 : p.cover) != null && xa(p.cover) || ((p == null ? void 0 : p.cover) != null ? fo(String(p.cover)) : "") || (w ? fo(String(w)) : "");
    },
    play: (l, p) => {
      const w = a.snapshot();
      if (l.key.startsWith("s:")) {
        const dt = Number(l.key.slice(2));
        if (w.slot === dt) {
          st(p), q();
          return;
        }
        Promise.resolve(a.openAlbum(dt)).then(() => {
          const Ct = a.snapshot();
          if (Ct.slot !== dt || Ct.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => st(p), 300), q();
        });
        return;
      }
      const f = tr.get(l.id);
      if (!f) return;
      const X = () => {
        if (l.playing && !p) {
          q();
          return;
        }
        An(f, !p), st(p), q();
      };
      w.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && X();
      }) : X();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : An(null);
    },
    archive: (l, p) => void P.putAway(l.id, p),
    remove: (l) => void P.removeAlbum(l.id),
    note: () => P.note(),
    busy: () => P.busy()
  }), ut = document.getElementById("shopBox"), mt = () => document.documentElement.getAttribute("data-tab");
  let Wt = !1;
  const Rt = ut ? iN({
    json: c,
    who: (l) => Ue(l),
    coverArt: (l) => {
      var w;
      const p = (w = $r(l)[0]) == null ? void 0 : w.id;
      return l.cover != null && xa(l.cover) || (l.cover != null ? fo(String(l.cover)) : "") || (p ? fo(String(p)) : "");
    },
    songArt: (l) => fo(String(l)) || Nl(String(l)) || "",
    now: () => {
      var w, f, X;
      const l = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w), p = Number((X = l == null ? void 0 : l.nowPlaying) == null ? void 0 : X.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    playing: (l) => {
      var w;
      const p = a.snapshot();
      return p.slot === 0 && !((w = p.gift) != null && w.player) && (Jt == null ? void 0 : Jt.id) === l.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (l, p) => {
      const w = () => {
        if (!p && (Jt == null ? void 0 : Jt.id) === l.id) {
          q();
          return;
        }
        An(l, !p), st(p);
      };
      a.snapshot().slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && w();
      }) : w();
    },
    stop: () => An(null),
    buyBox: (l) => P.buyBox(l),
    buyState: () => P.buyState(),
    owned: (l) => P.owned(l),
    changed: () => ve(a.snapshot()),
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
  }) : null, oe = () => {
    if (!Rt || !ut) return;
    const l = Rt.render(mt() === "shop");
    ut.firstChild !== l && ut.replaceChildren(l), Rt.wants() && mt() !== "shop" && !Wt && (Wt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => ve(a.snapshot())), Rt && ((Yp = document.querySelector("#tabs [data-t=shop]")) == null || Yp.removeAttribute("hidden"));
  let se = wh(), be = null;
  const _e = (l) => {
    const p = it.preview && !qr && l.step === "intro" ? y.incomingAlbum() : null;
    return p ? (se = cf(se, { kind: "offer", album: p.player.id, already: F2(tt).includes(p.player.id) }), Dl(se) ? p.player : null) : (se = cf(se, { kind: "withdraw" }), null);
  }, Re = (l) => {
    const p = se.phase;
    se = cf(se, l), se.phase !== p && (se.album && (se.phase === "playing" || se.phase === "done") && CN(tt, se.album), ve(a.snapshot()));
  };
  setInterval(() => {
    se.phase === "playing" && Re({ kind: "tick", at: Date.now() });
  }, 5e3);
  let je = "", pn, En = !1, Fn = !1, hn;
  const jo = (l, p) => {
    var Zt, De, Ln, Rn, ps, ao, zt, Je, nn, sr;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const f = p.depositPending && l.step === "fund" && ((Zt = l.giftStop) == null ? void 0 : Zt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, X = be, dt = _(l), Ct = f ? nt(l) ? EN(f.reason, f.text) : f.text : null, Bt = X || dt ? null : Ct ?? (e && (!((De = l.gate) != null && De.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), de = l.slot === 0 && !((Ln = l.gift) != null && Ln.player) && !l.entries.some((gs) => gs.kind === "play"), Ze = !!at && !et && nt(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && de), Ne = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || Ze, te = !!Bt && !Ne, Ye = te ? null : Bt;
    te !== hn && ((Rn = w.setSample) == null || Rn.call(w, te), hn = te), Ye && Ye !== pn && (w.setGiftStop(Ye), pn = Ye);
    const Xt = l.step === "off" || l.step === "elsewhere" ? null : ((ps = l.gift) == null ? void 0 : ps.player) ?? X ?? le(l) ?? null, ze = Xt ? Xt.id + ":" + Xt.cover + ":" + Xt.tracks.map((gs) => gs.id).join(",") : "";
    ze !== je && (w.setGiftPlayer(Xt ? { id: Xt.id, title: Xt.title, subtitle: Xt.subtitle, tracks: $r(Xt).map((gs) => gs.id), hidden: ((ao = TL(Xt)) == null ? void 0 : ao.id) ?? null, cover: Xt.cover } : null), je = ze), Ye !== pn && (w.setGiftStop(Ye), pn = Ye);
    const ie = !dt && (f == null ? void 0 : f.reason) === "arriving";
    ie !== Fn && ((zt = w.setGiftWait) == null || zt.call(w, ie), Fn = ie);
    const In = !!Xt && (!!X || !!((Je = l.albumLock) != null && Je.locked));
    In !== En && ((nn = w.setGiftLock) == null || nn.call(w, In), En = In), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((sr = w.forgetWallets) == null || sr.call(w));
  };
  let Cr = !1;
  const ai = /* @__PURE__ */ new Map(), Tr = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let w = ai.get(l.listening);
    return w === void 0 && (w = Date.now(), ai.set(l.listening, w)), Date.now() - w < ku ? w : null;
  }, nc = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && ai.has(l.listening), xr = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", He = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > xn ? Number((l - xn) / p) : 0;
  }, bn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), na = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Nr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, O = (l, p = "", w = "") => {
    const f = document.createElement(l);
    return p && (f.textContent = p), w && (f.className = w), f;
  }, re = (l, p, w = "") => {
    const f = O("button", l, w);
    return f.type = "button", f.onclick = p, f;
  }, Ge = (l, p) => {
    const w = O("a", l);
    return w.href = p, w.target = "_blank", w.rel = "noopener", w;
  }, Pn = 6, is = 20;
  let Yr = !1, ra = !1;
  const rc = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Dc(() => {
    ra && ve(a.snapshot());
  });
  let oa = null, ci = location.hash === "#give";
  ci && history.replaceState(null, "", location.pathname + location.search);
  let as = !1;
  const Br = KC((l) => XC({ address: l, network: "mainnet" }), () => ve(a.snapshot())), Mr = (l) => Br.get(l), qr = mN(navigator.userAgent), oc = (l, p) => {
    const w = navigator.userAgent, f = bN(w), X = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, dt = [O("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${it.on ? "player" : "listening wallet"}${p ? it.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Ct = O("div", "", "ppp-open-row"), Bt = wN(X, w);
    if (Bt) {
      const de = O("a", `Open in ${f}`, "primary ppp-open-in");
      de.href = Bt, de.dataset.homeAction = "radio:open-in-browser", Ct.append(de);
    }
    return Ct.append(jr("copy-page-link", "Copy link", () => X, Bt ? "" : "primary", () => ve(a.snapshot()))), dt.push(Ct, O("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), dt;
  }, Ue = (l) => Mr(l) ?? xr(l), sa = (l) => l.slice(0, 2).map(Ue).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), li = /* @__PURE__ */ new Map();
  let ui = !1;
  const cs = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Wr = () => {
    ui || (ui = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const w = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(w) && li.set(w, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      ve(a.snapshot());
    }).catch(() => {
      ui = !1;
    }));
  }, _r = (l, p) => {
    const w = li.get(l), f = Gy(l, [w == null ? void 0 : w.title, p == null ? void 0 : p.title].find((dt) => !cs(dt)) || ""), X = zy(l, (w == null ? void 0 : w.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: f, artist: X };
  }, bo = (l) => {
    const { title: p, artist: w } = _r(l.song, l);
    return p ? `“${p}”${w ? ` — ${w}` : ""}` : `Song #${l.song}${w ? ` — ${w}` : ""}`;
  }, So = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Zr = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function di(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function Hn(l, p, w = "", f) {
    const X = O("dt", l), dt = O("dd", p, w);
    return f && dt.append(" ", f), [X, dt];
  }
  const hr = document.getElementById("ppp-top"), Ro = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, xo = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, ia = () => {
    var p, w;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      xo();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((w = l.giftStop) == null ? void 0 : w.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      ge();
      return;
    }
    Ro();
  };
  hr && (hr.onclick = ia);
  const zo = (l, p, w, f = "") => l.standIn && !l.mainConnected ? re(`Connect ${Ue(l.standIn)} to add STX`, xo, f) : re(p, w, f), fi = (l) => {
    a.useLinked(l).then(() => Ro());
  };
  let an = null;
  const Jr = () => {
    const l = bm(a.snapshot(), Ue);
    return l.length ? an || (an = new Promise((p) => {
      var Ne;
      const w = O("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const X = (te) => {
        f = te, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), an = null, p(f);
      }), w.addEventListener("click", (te) => {
        te.target === w && X(null);
      });
      const dt = (te, Ye, Xt, ze, ie = !1) => {
        const In = O("button", "", "ppp-connect__opt " + Xt);
        return In.type = "button", In.disabled = ie, In.onclick = ze, In.append(O("b", te), O("span", Ye)), In;
      }, Ct = O("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Ct.id = "ppp-connect-title";
      const Bt = l.map((te) => dt(te.label, te.detail, "is-music", () => {
        if (X("music"), te.action === "linked" && te.main) {
          fi(te.main);
          return;
        }
        const Ye = bm(a.snapshot(), Ue).find((Xt) => Xt.action !== "linked");
        (Ye == null ? void 0 : Ye.action) === "create" ? a.create() : (Ye == null ? void 0 : Ye.action) === "unlock" && a.unlock(), Ro();
      }, !!te.disabled)), de = dt("Xverse or Leather", "If you already use one.", "is-stacks", () => X("stacks")), Ze = re("Cancel", () => X(null), "quiet ppp-connect__cancel");
      w.append(Ct, ...Bt, de, Ze), document.body.appendChild(w), w.showModal(), (Ne = Bt.find((te) => !te.disabled)) == null || Ne.focus();
    }), an) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = Jr;
  const Gn = document.getElementById("playerId");
  let io = 0, Vo = "";
  Gn && (Gn.onclick = async () => {
    const l = Gn.dataset.address;
    if (!l) return;
    const p = await _2(l);
    io = Date.now(), Gn.classList.toggle("is-copied", p), Gn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - io >= 1400 && (Gn.classList.remove("is-copied"), Vo = "", ls(a.snapshot()));
    }, 1500);
  });
  function ls(l) {
    if (!Gn) return;
    const p = gm(l);
    if (Gn.hidden = !p, !p) {
      delete Gn.dataset.address, Vo = "";
      return;
    }
    if (Date.now() - io < 1400) return;
    const w = Mr(p), f = w ? cN(w) : aN(p);
    if (f + p === Vo) return;
    Vo = f + p, Gn.dataset.address = p, Gn.classList.toggle("is-name", !!w), Gn.querySelector(".who-t").textContent = f;
    const X = `Your player${w ? ` · ${w}` : ""} · ${p}. Tap to copy the address.`;
    Gn.title = X, Gn.setAttribute("aria-label", X);
  }
  function us(l) {
    if (ls(l), !hr) return;
    const p = (X, dt, Ct) => {
      hr.hidden = !1, hr.className = "ppp-top" + (dt ? " is-" + dt : ""), hr.replaceChildren(O("span", "", "dot"), document.createTextNode(X)), hr.title = Ct;
    }, w = (X) => {
      p("", "on", "Every play counts for the song’s owner");
      const dt = O("span");
      dt.append(`${X.toLocaleString()} plays`, O("span", " left", "ppp-top-left")), hr.append(dt);
    }, f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        hr.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        hr.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${Ue(l.linked)}`, "warn", `This device's listening wallet belongs to ${Ue(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((X) => X.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return l.phrase ? p("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && f > 0 && !l.giftStop ? w(f) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const jn = document.getElementById("pppNudge"), hi = document.getElementById("onair");
  (qp = jn == null ? void 0 : jn.querySelector("button")) == null || qp.addEventListener("click", () => ia());
  const ds = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, sc = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, vo = document.getElementById("claimCard");
  let fs = !1, ko = 0, x = 0;
  function L(l) {
    if (!vo) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !fs && (fs = !0, c("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (ko = f.free, x = f.total, L(a.snapshot()));
    }).catch(() => {
    })), vo.hidden = !(p && ko > 0);
    const w = vo.querySelector(".claim-n");
    w && ko > 0 && (w.textContent = `${ko.toLocaleString()} of ${x.toLocaleString()} left`);
  }
  const m = document.getElementById("youStatus");
  function $(l) {
    if (!m || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    m.dataset.on = w ? "1" : "0";
    const X = m.querySelector("b"), dt = m.querySelector(".you-status__t > span");
    !X || !dt || (X.textContent = w ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", dt.textContent = w ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function G(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, X = l.step === "elsewhere" && !e, dt = w || f || X ? "" : ds[l.step] ?? "", Ct = w ? "on" : X ? "free" : dt ? "off" : "";
    Ct ? document.documentElement.dataset.ppp = Ct : delete document.documentElement.dataset.ppp, hi && (hi.hidden = !Ct || Ct === "free", hi.querySelector(".onair-sub").textContent = w ? `${p.toLocaleString()} plays left` : "Plays off"), jn && (jn.hidden = Ct !== "off" && Ct !== "free", jn.classList.toggle("is-free", Ct === "free"), Ct === "free" ? (jn.querySelector(".nudge-t").textContent = "You’re on the free player", jn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", jn.querySelector("button").textContent = "Get a player") : Ct === "off" && (jn.querySelector(".nudge-t").textContent = dt, jn.querySelector(".nudge-s").textContent = nt(l) && l.step === "intro" ? IN : "Until then you hear the first 30 seconds of each song.", jn.querySelector("button").textContent = sc[l.step] ?? "Start"));
  }
  let z = "";
  function Et(l) {
    var dt;
    let p = t.querySelector(".ppp-move");
    if (!p) {
      const Ct = t.querySelector(".ppp-wallets");
      if (!Ct) return;
      p = document.createElement("details"), p.className = "ppp-fold ppp-move", p.append(O("summary", "⇄ Move to another player"), O("div", "", "ppp-move-body")), Ct.after(p);
    }
    p.ontoggle ?? (p.ontoggle = () => ve(a.snapshot()));
    const w = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (p.hidden = !w, !w) return;
    const f = p.querySelector(".ppp-move-body"), X = ot.body(p.open);
    f.contains(document.activeElement) && ((dt = document.activeElement) == null ? void 0 : dt.tagName) === "INPUT" || f.replaceChildren(...X ?? []);
  }
  function ht(l) {
    const p = O("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(O("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(O("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = O("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = z, w.oninput = () => {
      z = w.value;
    };
    const f = re(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(w.value), z = "";
    }, "tiny");
    return p.append(w, " ", f), l.returnToKind === "chosen" && p.append(" ", re("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const Ft = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function Gt() {
    const l = O("p", Ft + " ", "ppp-mute");
    return l.append(Ge("Xverse", "https://www.xverse.app/download"), " · ", Ge("Leather", "https://leather.io/install-extension")), l;
  }
  let Oe = "";
  const Te = (l) => {
    const p = document.documentElement, w = l.solo && !l.main ? l.listening ? xr(l.listening) : "new" : "", f = gC() ? "1" : "", X = l.standIn && !l.mainConnected ? Ue(l.standIn) : "";
    `${w}|${f}|${X}` !== Oe && (Oe = `${w}|${f}|${X}`, w ? p.dataset.pppSolo = w : delete p.dataset.pppSolo, X ? p.dataset.pppAs = X : delete p.dataset.pppAs, f ? p.dataset.pppWalletInstalled = f : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => ve(a.snapshot()), l);
  function $n(l, p = "") {
    const w = O("div", "", "ppp-topup"), f = er(l);
    w.append(O("span", "Add plays from My player: ", "ppp-mute"));
    for (const X of Yl) {
      const dt = re(`+${X.toLocaleString()}`, () => void a.topUpAlbum(X), p);
      dt.disabled = f === void 0 || f < X || l.depositPending || !!l.busy, w.append(dt);
    }
    return f !== void 0 && f < Yl[0] && w.append(O("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const er = (l) => {
    var f;
    const p = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (p === void 0 || !l.playCost) return;
    const w = p - xn - 6000n;
    return w > 0n ? Number(w / l.playCost) : 0;
  };
  function pi(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Cr = !1), p.low && !Cr) return [];
    const w = O("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const X = O("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && X.append(Ge("View", Nr(p.txid))), w.append(X), [w];
    }
    w.append(O("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(O("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(O("p", p.address, "ppp-addr-full"));
    const f = O("div", "", "ppp-open-row");
    if (f.append(jr("copy-likes-address", "Copy address", () => p.address, "primary", () => ve(a.snapshot()))), p.main && !l.solo) {
      const X = Jo - (p.balance ?? 0n);
      X > 0n && f.append(zo(l, `Pay ${uo(X)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return w.append(f), w.append(O("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const gi = (l) => {
    const p = O("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const w = O("p", "", "ppp-wait-t"), f = O("div", "", "ppp-wait-track");
    return f.append(O("div", "", "ppp-wait-fill")), p.append(w, f), yi(p), p;
  };
  function yi(l) {
    const p = Number(l.dataset.since), w = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - p), X = l.querySelector(".ppp-wait-fill"), dt = l.querySelector(".ppp-wait-t");
    if (f < w) {
      const Ct = Math.ceil((w - f) / 1e3);
      X.style.width = Math.max(4, Math.min(95, f / w * 100)).toFixed(0) + "%", dt.textContent = `Loading your plays · ${Ct}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / w * 100)));
    } else
      X.style.width = "", dt.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Dp = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Dp = 0;
      return;
    }
    l.forEach(yi), ++Dp % 10 === 0 && ve(a.snapshot());
  }, 1e3);
  let od = null;
  function R2(l) {
    if (l.step === "loading" && od !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!y.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    w !== od && (od = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function ve(l) {
    var n0, r0, o0, s0, i0, a0, c0, l0, u0, d0, f0, h0, p0, g0, y0, m0, w0;
    if (P.sync(), kt && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const pt = kt;
      kt = null, l.root === pt.root && l.slot !== pt.slot && a.openAlbum(pt.slot);
    }
    const p = y.inProgress(l), w = Tr(l), f = p && l.step === "fund" ? { ...l, depositPending: !0 } : w !== null ? { ...l, depositPending: !0, arrival: { since: w, graceMs: ku } } : l, X = f.error === Au;
    if (we(), Qt(l), jt(l), be = _e(l), jo(l, f), R2(f), Te(f), !p && y.inProgress(l)) return;
    if (us(f), I == null || I.render(gm(f)), oe(), G(f), L(f), $(f), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? it.on ? LN : "Checking your listening wallet…" : it.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = f.step === "off", t.hidden) {
      me(f, !1);
      return;
    }
    const [dt, Ct] = di(f), Bt = s(".ppp-state");
    Bt.textContent = dt, Bt.className = "ppp-state" + (Ct ? " ppp-state--" + Ct : ""), Bt.hidden = !dt;
    const de = !!f.busy || f.armed, Ze = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (de || !["intro", "loading"].includes(f.step));
    o.hidden = !Ze, o.classList.toggle("ppp-frame--rest", !de && !as);
    const Ne = s(".ppp-frame-label");
    Ne.hidden = !0;
    const te = uC(f) ?? oa;
    oa = te;
    const Ye = "xtrata.radio.ppp.heard.v1", Xt = (() => {
      try {
        return localStorage.getItem(Ye) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Xt && f.entries.some((pt) => pt.kind === "play"))
      try {
        localStorage.setItem(Ye, "1");
      } catch {
      }
    const ze = Xt || f.slot > 0 && ((((n0 = f.likeFunds) == null ? void 0 : n0.balance) ?? 0n) > 0n || M.count() > 1), ie = nt(f), In = !ie && fC({ ...f, heard: ze }, te);
    s(".ppp-badge").hidden = !In;
    const Zt = s(".ppp-steps"), De = s(".ppp-stage");
    Zt.hidden = De.hidden = !In, te && In && (Zt.replaceChildren(...gh(f.solo).map((pt, _t) => {
      const fe = O("li", "", _t < te.at ? "done" : _t === te.at ? te.blocked ? "now blocked" : "now" : "");
      return fe.append(O("span", _t < te.at ? "✓" : String(_t + 1), "n"), pt), _t === te.at && fe.setAttribute("aria-current", "step"), fe;
    })), De.textContent = te.caption, De.className = "ppp-stage " + (te.at >= gh(f.solo).length ? "ppp-ok" : te.blocked ? "ppp-bad" : "ppp-cyan"));
    const Ln = s(".ppp-facts"), Rn = [];
    f.main && ((r0 = f.gate) != null && r0.here) && !f.solo && Rn.push(...Hn("Your wallet", Ue(f.main), "ppp-addr-short"));
    const ps = () => {
      if (!f.listening) return;
      const pt = jr("copy-listening", "Copy", () => f.listening || "", "tiny", () => ve(a.snapshot()));
      Rn.push(...Hn(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", xr(f.listening), "ppp-addr-short", pt));
    };
    if (f.linked || ps(), f.listening && f.step !== "intro")
      if (f.linked)
        Rn.push(...Hn("Credited to", `${Ue(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), ps();
      else if (f.solo) {
        f.creditedTo && Rn.push(...Hn("Credited to", `${Ue(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const pt = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${Ue(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Rn.push(...Hn("Returns go to", f.gift ? pt : f.returnTo && !Mr(f.returnTo) ? pt.replace(xr(f.returnTo), f.returnTo) : pt, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Rn.push(...Hn("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((o0 = f.gate) != null && o0.here)) {
      const pt = f.linkedListening.map((_t) => xr(_t) + (_t === f.listening ? " (this one)" : "")).join(", ");
      Rn.push(...Hn(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", pt, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const pt = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Rn.push(...Hn("Balance", `${uo(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, pt));
    }
    const ao = f.entries.find((pt) => pt.kind === "play");
    ao && Wr(), ao && Rn.push(...Hn("Last paid song", `${bo(ao)} → ${Ue(ao.recipient)}`, So[ao.status] || "")), Ln.replaceChildren(...Rn), Ln.hidden = !Rn.length;
    const zt = [], Je = [], nn = [], sr = [], gs = Vn(BigInt(((s0 = f.gate) == null ? void 0 : s0.limits.playFee) ?? "300")), Wp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${uo(Su)} STX to the song holder, plus a ${uo(gs - Su)} STX network fee.`, Zp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (zt.push(O("p", "Pay artists as you listen.")), (i0 = f.gate) != null && i0.radioUrl) {
          const _t = O("p");
          _t.append(Ge("Open the pay-per-play radio →", f.gate.radioUrl)), zt.push(_t);
        }
        Je.push(O("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const _t = [f.linked, ...f.others];
          zt.push(O("p", _t.length > 1 ? `This device has listening wallets for ${sa(_t)}.` : `This device has a listening wallet for ${Ue(f.linked)}.`)), Je.push(O("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), _t.slice(0, 3).forEach((fe, un) => nn.push(re(`Open ${Ue(fe)}`, () => fi(fe), un === 0 ? "primary" : "")));
        } else
          zt.push(O("p", "Connect your wallet to pay artists as you listen.")), Je.push(O("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        zt.push(O("p", `This device's listening wallet belongs to ${Ue(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Je.push(O("p", `You are connected as ${Ue(f.main)}. Switch to the linked wallet to continue listening.`)), Je.push(O("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), nn.push(re("Switch wallet", xo, "primary"));
        break;
      case "not-invited":
        zt.push(O("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        zt.push(O("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        zt.push(O("p", "Every play counts for the song’s owner, on-chain.")), Je.push(O("p", Wp)), Je.push(O("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Je.push(O("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (zt.push(O("p", `This device already has a listening wallet for ${sa(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Je.push(O("p", `Otherwise, set up a new listening wallet for ${Ue(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && Je.push(O("p", `This is the listening wallet for ${Ue(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && Je.push(O("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const pt = y.liveGift();
        nn.push(re(pt ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${Ue(f.main)}` : "Start listening", () => void a.create(b.claiming() ? { another: !0 } : void 0), "primary")), !pt && !f.solo && f.main && f.others.length && nn.push(re("Switch wallet", xo)), !pt && f.solo && nn.push(re("I have a Stacks wallet", xo)), nn.push(re("I already have a listening wallet", () => void a.unlock(!0))), pt && nn.push(re("Not now", () => y.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (zt.push(O("p", "Locked.", "ppp-mute")), nn.push(re("Unlock", () => void a.unlock(), "primary"))), f.standIn ? sr.push(re("Use a different listening wallet", () => void Jr().then((_t) => {
          _t === "stacks" && xo();
        }), "quiet")) : sr.push(re("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        zt.push(O("p", `Link to ${Ue(f.main)} · free`)), Je.push(O("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Je.push(O("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), nn.push(re(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        zt.push(O("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && zt.push(gi(f.arrival)) : nc(f) ? zt.push(O("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (a0 = f.gift) != null && a0.player ? zt.push(O("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? zt.push(O("p", "No plays left · add plays to keep counting", "ppp-bad")) : zt.push(O("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / gs)).toLocaleString()} plays`)), f.entries.length && Je.push(O("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && Je.push(O("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? Je.push(O("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? Je.push(O("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (Je.push(O("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Je.push(O("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && nn.push(jr("copy-address", "Copy my address", () => f.listening || "", "primary", () => ve(a.snapshot())))) : Je.push(O("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const _t = O("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          _t.append(Ge("View", Nr(f.depositTxid))), zt.push(_t);
        } else f.allowance > 0n && !f.solo && !f.depositPending && nn.push(zo(f, `Deposit ${uo(f.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        f.phrase ? (zt.push(O("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), zt.push(O("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), nn.push(re("Back up my player · 24 words", () => void a.backup(), "primary"))) : (zt.push(O("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), zt.push(O("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), f.solo && !f.returnTo && (zt.push(O("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), zt.push(ht(f))), (!f.solo || f.returnTo) && nn.push(re("Return excess", () => void a.returnFunds("excess"), f.phrase ? "" : "primary"), re("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((c0 = f.giftStop) == null ? void 0 : c0.reason) !== "off") {
          const _t = Math.min(f.session.playsLeft, f.playsLeft);
          zt.push(O("p", `${_t.toLocaleString()} plays left`, "ppp-ok")), Je.push(O("p", Wp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), nn.push(re("Switch off", () => void a.switchOff()));
        } else
          zt.push(O("p", "Switch on music support to listen.", "ppp-mute")), nn.push(re("Switch plays on", () => void a.switchOn(), "primary"));
        f.queued && zt.push(O("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && zt.push(O("p", "Running low on plays", "ppp-warn")), f.aboveTarget && zt.push(O("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? zt.push(O("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && nn.push(zo(f, `Top up ${uo(f.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const pt = f.step === "fund", _t = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      pt ? nn.unshift(re("Add plays", () => ge(), "primary")) : _t ? nn.push(re("Add plays", () => ge(), "primary")) : f.step === "ready" && sr.push(re("Add plays", () => ge(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && Je.push(O("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && Je.push(ht(f)), Je.push(Gt()), f.slot === 0 && f.step === "ready" && f.entries.some((pt) => pt.kind === "play" && pt.status === "confirmed"))) {
      const pt = O("p", "New to Stacks? ", "ppp-mute");
      pt.append(Ge("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), zt.push(pt);
    }
    if (f.walletOutdated && Je.push(O("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (zt.push(O("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), nn.push(re("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && sr.push(re(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${Ue(f.returnTo)}`, () => void a.returnFunds("all"), "quiet")), f.slot > 0 && ((l0 = f.gift) != null && l0.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && sr.push($n(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && sr.push(re(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && sr.push(re("Lock", () => void a.lock(), "quiet")), Ze && !de && sr.push(re(as ? "Hide listening wallet box" : "Show listening wallet box", () => {
      as = !as, ve(a.snapshot());
    }, "quiet")), [...nn, ...sr].forEach((pt) => pt.disabled = Zp), Zp && (nn.length = 0), !ie && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((u0 = f.gift) != null && u0.player)) {
      const pt = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", _t = zt.at(0);
      f.step === "ready" && _t ? _t.append(O("span", ` · ${bn(f.balance)} STX`, pt)) : zt.push(O("p", `Balance ${bn(f.balance)} STX`, pt));
    }
    if (ie) {
      for (const fe of [...nn, ...sr]) {
        const un = kN[fe.textContent ?? ""];
        un && (fe.textContent = un);
      }
      for (let fe = zt.length - 1; fe >= 0; fe--) xm(zt[fe].textContent) && Je.unshift(...zt.splice(fe, 1));
      for (let fe = nn.length - 1; fe >= 0; fe--) xm(nn[fe].textContent) && sr.unshift(...nn.splice(fe, 1));
      const pt = f.entries.some((fe) => fe.kind === "play"), _t = $N(f.step, { played: pt, arriving: f.depositPending });
      _t.length && zt.length && _t.shift(), zt.push(..._t.map((fe) => O("p", fe, "ppp-mute")));
    }
    if ((d0 = f.gift) != null && d0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const pt = O("p", "", "ppp-gift");
      pt.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && pt.append(" · ", f.gift.player.subtitle);
      const _t = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? O("span", " · plays on their way", "ppp-warn") : O("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      _t && pt.append(_t);
      const fe = (f0 = zt.at(0)) == null ? void 0 : f0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && fe && /STX/.test(fe.textContent ?? "") && fe.remove(), zt.unshift(pt), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          zt.splice(1, 0, O("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), $n(f, "primary"));
        else {
          const un = O("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          un.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), un.append(Ge("Xverse", "https://www.xverse.app/download"), " and ", Ge("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), zt.splice(1, 0, un);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const pt = f.returnPlan, _t = O("div", "", "ppp-pick");
      _t.append(O("p", pt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const fe = O("ul", "", "ppp-gift-list");
      pt.steps.forEach((un, cc) => {
        const bs = un.kind === "gift" ? "the unused gift" : un.kind === "deposit" ? "what was added to it" : "the rest", vr = O("li");
        vr.append(O("span", `${cc + 1}. ${uo(BigInt(un.send))} STX · ${bs}`, "t"), O("span", un.to ? ` → ${Ue(un.to)}` : " → choose an address below", un.to ? "ppp-mute" : "ppp-warn")), fe.append(vr);
      }), _t.append(fe), pt.kept && _t.append(O("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), pt.steps.some((un) => !un.to) && _t.append(ht(f)), _t.append(re(pt.steps.length > 1 ? `Confirm part 1 of ${pt.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), zt.push(_t);
    }
    const ys = z2(f), Go = j ? ys : null, aa = qt(f, !!Go), W2 = aa === "gift" || aa === "arriving" || aa === "new", ad = Go ? null : b.lines(l), cd = ad && !b.claiming() ? ad : [...ad ?? [], ...y.banner(l, { bare: !!Go || aa === "gift" || aa === "arriving" })], Zc = qr && (y.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? oc(qr, y.pendingCode()) : [];
    Go || (zt.unshift(...cd), zt.push(...pi(f)), zt.unshift(...Zc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && zt.unshift(O("p", `This is ${Ue(f.creditedTo)}'s listening wallet. Plays and likes count for ${Ue(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...zt);
    const ld = document.querySelector(".ppp-switch");
    if (ld) {
      const pt = M.latest(), _t = f.slot > 0, fe = ["fund", "ready", "over"].includes(f.step) && (_t || !!pt);
      if (ld.hidden = !fe, fe) {
        const un = (vr, Qc, tl, pd) => {
          const da = re("", pd, "ppp-tab");
          return da.setAttribute("aria-pressed", String(tl)), da.append(O("span", vr, "tt"), O("span", Qc === void 0 ? "…" : `${He(Qc).toLocaleString()} plays`, "ts")), da.disabled = !!f.busy, da;
        }, cc = _t ? ((p0 = (h0 = f.gift) == null ? void 0 : h0.player) == null ? void 0 : p0.title) ?? "Album" : pt.title, bs = re("View all albums" + (M.count() > 1 ? ` (${M.count()})` : ""), () => {
          if (Wc()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const vr = document.querySelector(".ppp-shelf");
          vr && (vr.hidden = !1, vr.open = !vr.open, bs.setAttribute("aria-expanded", String(vr.open)), vr.open && requestAnimationFrame(() => vr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        bs.setAttribute("aria-expanded", String(!!((g0 = document.querySelector(".ppp-shelf")) != null && g0.open))), ld.replaceChildren(
          un("🎧 My player", _t ? (y0 = f.likeFunds) == null ? void 0 : y0.balance : f.balance, !_t, () => {
            _t && a.openAlbum(0);
          }),
          un("💿 " + cc, _t ? f.balance : void 0, _t, () => {
            !_t && pt && a.openAlbum(pt.slot);
          }),
          bs
        );
      }
    }
    const ms = M.render(f), ca = document.querySelector(".ppp-shelf"), la = Wc() ? document.getElementById("shelfBox") : null;
    if (la)
      M.count() > 6 ? la.dataset.many = "1" : delete la.dataset.many, ms ? la.firstChild !== ms && la.replaceChildren(ms) : la.replaceChildren(), ca && (ca.hidden = !0), F(!!ms);
    else if (ca) {
      ca.hidden = !ms;
      const pt = ca.querySelector("summary");
      pt && (pt.textContent = M.count() > 0 ? `♪ My albums (${M.count()})` : "♪ My albums");
      const _t = ca.querySelector(".ppp-shelf-body");
      ms && _t && !_t.contains(ms) && _t.replaceChildren(ms);
    }
    const ac = y.renderFold(l);
    if (s(".ppp-gifts").hidden = !ac, ac && !s(".ppp-gift-body").contains(ac) && s(".ppp-gift-body").replaceChildren(ac), ac && ci) {
      ci = !1;
      const pt = s(".ppp-gifts");
      pt.open = !0, requestAnimationFrame(() => pt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const ws = document.querySelector("#ppp .ppp-featured"), Jc = Wc() ? document.getElementById("rackBox") : null, mi = f.step === "ready" ? W.render() : null;
    Jc ? (mi ? Jc.firstChild !== mi && Jc.replaceChildren(mi) : Jc.replaceChildren(), ws && (ws.hidden = !0, ws.firstChild && ws.replaceChildren())) : ws && (ws.hidden = !mi, mi && ws.firstChild !== mi && ws.replaceChildren(mi));
    const ud = document.querySelector("#ppp .ppp-release-in-slot");
    if (ud) {
      const pt = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : P.banner();
      ud.hidden = !pt.length, ud.replaceChildren(...pt);
    }
    const ua = document.querySelector("#ppp .ppp-release");
    if (ua) {
      const pt = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : P.fold();
      if (ua.hidden = !pt, pt) {
        const _t = document.activeElement instanceof HTMLElement && ua.contains(document.activeElement) ? document.activeElement : null, fe = ((m0 = ua.querySelector(".ppp-release-songs")) == null ? void 0 : m0.scrollTop) ?? 0;
        (w0 = ua.querySelector(".ppp-release-body")) == null || w0.replaceChildren(...pt);
        const un = ua.querySelector(".ppp-release-songs");
        un && fe && (un.scrollTop = fe), _t && _t.isConnected && document.activeElement !== _t && _t.focus({ preventScroll: !0 });
      }
    }
    Y2(f);
    const dd = document.querySelector("#ppp .ppp-yours");
    if (dd) {
      const pt = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      dd.hidden = !pt;
      const _t = dd.querySelector(".ppp-yours-body");
      if (pt && _t && _t.getAttribute("data-for") !== f.listening) {
        _t.setAttribute("data-for", f.listening);
        const fe = (pd, ...da) => {
          const b0 = O("details", "", "ppp-yours-item");
          return b0.append(O("summary", pd), ...da), b0;
        }, un = O("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        un.append(O("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const cc = O("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), bs = O("p");
        bs.append(Ge("Find a name at BNS One →", "https://bns.one"));
        const vr = O("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Qc = O("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), tl = O("p");
        tl.append(Ge("See the giveaway →", "https://xtrata.xyz/giveaway")), _t.replaceChildren(
          fe("Give your player a name", un, cc, O("p", f.listening, "ppp-addr-full"), jr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => ve(a.snapshot())), bs),
          fe("Link it to a wallet you already have", vr),
          fe("Bring a friend in", Qc, tl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...Je), s(".ppp-actions").replaceChildren(...nn), s(".ppp-actions2").replaceChildren(...sr);
    const fd = f.busy || f.message || "", Jp = s(".ppp-msg"), hd = fd && zt.some((pt) => (pt.textContent ?? "").startsWith(fd.replace(/[.✓\s]+$/, ""))) ? "" : fd, Qp = !hd && !f.error ? f.notice : X && !hd ? f.error : "";
    Jp.textContent = hd || Qp, Jp.classList.toggle("is-warn", !!Qp), s(".ppp-err").textContent = X ? "" : f.error;
    const Z2 = f.entries.filter((pt) => pt.kind === "play");
    s(".ppp-recent").hidden = !f.entries.length, s(".ppp-recent-list").replaceChildren(...Z2.slice(0, 5).map((pt) => {
      const _t = O("li"), fe = pt.status === "confirmed" ? "ok" : pt.status === "failed" ? "bad" : "warn";
      return _t.append(O("span", "", "d " + fe), O("span", bo(pt), "t"), O("span", na(pt.created), "ppp-mute")), pt.txid && _t.append(Ge("tx", Nr(pt.txid))), _t;
    })), K2(f), s(".ppp-wallets").hidden = !(Ln.childElementCount || sr.length), Et(f), s(".ppp-more").hidden = !Je.length;
    const t0 = s(".ppp-history");
    t0.hidden = !f.entries.length, f.entries.length && Wr(), t0.replaceChildren(O("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((pt) => {
      const _t = O("div", "", "ppp-row"), fe = pt.kind === "play" ? [O("span", bo(pt), "ppp-song"), O("span", ` · ${uo(BigInt(pt.amount))} STX to ${Ue(pt.recipient)}`, "ppp-mute")] : pt.kind === "like" ? [O("span", `${pt.liked ? "♥ Liked" : "Unliked"} ${bo(pt)}`, "ppp-song"), O("span", ` · for ${f.linked ? Ue(f.linked) : "this listening wallet"}`, "ppp-mute")] : [O("span", `Returned ${uo(BigInt(pt.amount))} STX`, "ppp-song"), O("span", ` to ${Ue(pt.recipient)}`, "ppp-mute")];
      return _t.append(
        O("span", Zr[pt.status] || pt.status, "ppp-status " + (So[pt.status] || "")),
        ...fe,
        O("span", ` · ${new Date(pt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), pt.txid && _t.append(Ge("tx ↗", Nr(pt.txid))), _t;
    })), Y == null || Y.render(Go ? sd(f, Go, [...Zc, ...cd]) : null), me(f, !!Go, W2 ? [...Zc, ...cd] : Zc, aa), X2(f, !!Go || !!(at != null && at.showing())), q2(f, Go), ce.isOpen() && ce.refresh(), Vp();
    const e0 = (ys == null ? void 0 : ys.mode) === "open" ? null : le(f);
    D == null || D.render((ys == null ? void 0 : ys.mode) === "open" ? sd(f, ys, []) : e0 ? { ...sd(f, { mode: "open", player: e0 }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Wc() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function z2(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && lt({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = y.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const w = Z();
    return w && (l.step === "locked" || kt && l.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const V2 = (l, p, w, f, X) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: w, ...X ? { b: X } : {}, p: String(f), s: Am(_y, p, w) })}`;
  function G2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? rt ? "making" : null : p.state === "claimed" ? rt && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || C || l.step === "link" && Ut !== "have" ? null : Ut === "making" || Ut === "yours" ? "ready" : Ut;
  }
  function X2(l, p) {
    if (!Q) return;
    const w = l.award, f = w != null && w.cls && Tl(w.cls) ? Ti(w.cls) : null, X = l.slot === 0 ? l.listening : l.root, dt = p || !w || !f || !X || w.number === void 0 ? null : G2(l);
    if (!dt || !w || !f || !X) {
      Q.render(null, p);
      return;
    }
    dt === "have" && l.linked && !B && (B = !0, a.awardRefresh());
    const Ct = typeof w.name == "string" && w.name ? w.name : null, Bt = [];
    l.error && Bt.push(O("p", l.error, "ppp-warn"));
    const de = (Ze) => {
      Ut = Ze, Ze === "name" && (rt = !0), ve(a.snapshot());
    };
    Q.render({
      screen: dt,
      tier: f,
      number: w.number,
      need: w.need ?? 0,
      player: X,
      name: w.name,
      inscription: w.inscription,
      art: dt === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : V2(f, w.number, X, w.need ?? 0, Ct),
      claimLink: w.claimTx ? Nr(w.claimTx) : void 0,
      status: Bt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Ue(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => jr("award-player-address", "Copy my player’s address", () => X, "tiny", () => ve(a.snapshot())),
      go: de,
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
        C = !0;
        try {
          localStorage.setItem(Yt, String(Date.now()));
        } catch {
        }
        ve(a.snapshot());
      },
      done: () => {
        rt = !1, Ut = "ready", ve(a.snapshot());
      }
    }, p);
  }
  function K2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const w = document.documentElement, f = l.entries.filter((Bt) => Bt.kind === "play" && !["failed", "cancelled"].includes(Bt.status)), X = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && f.length > 0;
    if (ra = X, p.hidden = !X, !X) {
      p.replaceChildren();
      return;
    }
    Wr();
    const dt = O("ol");
    for (const Bt of f.slice(0, Yr ? is : Pn)) {
      const { title: de, artist: Ze } = _r(Bt.song, Bt), Ne = de || `Song #${Bt.song}`, te = O("li", "", "ppp-paid__row"), Ye = O("span", "", "ppp-paid__art"), Xt = fo(String(Bt.song));
      if (Xt) {
        const ie = document.createElement("img");
        ie.src = Xt, ie.alt = "", ie.decoding = "async", Ye.append(ie);
      } else
        Ye.textContent = "♪", Ye.setAttribute("aria-hidden", "true");
      const ze = O("span", "", "ppp-paid__t");
      if (ze.append(O("b", Ne), O("span", [Ze, rc(Bt.created)].filter(Boolean).join(" · "))), te.append(Ye, ze), Bt.status === "confirmed" && Bt.txid) {
        const ie = Ge("Receipt", Nr(Bt.txid));
        ie.className = "ppp-paid__r", ie.setAttribute("aria-label", `Receipt for ${Ne}`), te.append(ie);
      } else te.append(O("span", Bt.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      dt.append(te);
    }
    const Ct = [O("h4", "Who you have paid"), dt];
    if (f.length > Pn) {
      const Bt = re(Yr ? "Show fewer" : `Show more (${Math.min(f.length, is) - Pn})`, () => {
        Yr = !Yr, ve(a.snapshot());
      }, "ppp-paid__more");
      Ct.push(Bt);
    }
    Ct.push(O("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...Ct);
  }
  let Fp = !1;
  function Y2(l) {
    var Ye;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const w = l.award, f = l.slot === 0 ? l.listening : l.root, X = w != null && w.cls && Tl(w.cls) ? Ti(w.cls) : null, dt = !!w && !!X && !!f && ["ready", "fund", "over"].includes(l.step) && !(w.state === "unavailable" && w.number === void 0);
    if (p.hidden = !dt, !dt || !w || !X || !f) {
      p.replaceChildren();
      return;
    }
    const Ct = JSON.stringify([w, f, !!l.busy]);
    if (p.getAttribute("data-sig") === Ct) return;
    p.setAttribute("data-sig", Ct);
    const Bt = (Xt) => {
      const ze = O("p", "", "ppp-award__h");
      return ze.append(O("b", `${X.mark} Music Hero award`), O("span", Xt)), ze;
    }, de = `No. ${String(w.number ?? 0).padStart(4, "0")}`, Ze = (Xt) => {
      const ze = O("div", "", "ppp-award__art"), ie = document.createElement("iframe");
      return ie.src = Xt, ie.title = `${X.name} record`, ie.setAttribute("sandbox", "allow-scripts"), ie.setAttribute("loading", "lazy"), ze.append(ie), ze;
    }, Ne = [];
    let te = null;
    if (w.state === "claimed") {
      te = O("details", "", "ppp-award__fold"), te.open = Fp, te.ontoggle = () => {
        Fp = te.open;
      };
      const Xt = O("summary");
      if (Xt.append(Bt(`${X.name} record · ${de}`)), te.append(Xt), w.inscription !== void 0 && Ne.push(Ze(`/i/${w.inscription}`)), Ne.push(O("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${X.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const ze = O("p");
        ze.append(Ge("Open it full screen ↗", `/i/${w.inscription}`)), Ne.push(ze);
      }
      if (w.sendTx) {
        const ze = O("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        ze.append(Ge("View", Nr(w.sendTx))), Ne.push(ze);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const ze = O("details", "", "ppp-award__send"), ie = document.createElement("input");
        ie.type = "text", ie.placeholder = "SP… address to send it to", ie.autocomplete = "off", ie.spellcheck = !1, ie.setAttribute("aria-label", "Address to send your record to");
        const In = re("Send my record…", () => void a.sendAward(ie.value), "");
        In.disabled = !!l.busy, ze.append(
          O("summary", "Send this record to someone"),
          O("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ie,
          In
        ), Ne.push(ze);
      }
    } else if (w.claimTx) {
      Ne.push(Bt(`${X.name} record · ${de}`));
      const Xt = O("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Xt.append(Ge("View", Nr(w.claimTx))), Ne.push(Xt);
    } else if (w.state === "ready") {
      Ne.push(Bt(`${X.name} record · ${de}`));
      const Xt = typeof w.name == "string" && w.name ? w.name : null, ze = new URLSearchParams({ n: String(w.number), a: f, ...Xt ? { b: Xt } : {}, p: String(w.need), s: Am(_y, w.number, f) });
      Ne.push(Ze(`/awards/${X.id}#${ze}`)), Ne.push(O("p", `Your ${X.name} record is ready. You have paid artists for ${(Ye = w.need) == null ? void 0 : Ye.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ie = O("div", "", "ppp-award__row");
      Xt ? (Ne.push(O("p", `Its plaque will carry ${Xt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ie.append(re("Claim my record", () => {
        rt = !0, a.claimAward("auto");
      }, "primary"), re("Use my address only", () => {
        rt = !0, a.claimAward("none");
      }, "quiet"))) : w.name === null ? (Ne.push(O("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ie.append(re("Claim my record", () => {
        rt = !0, a.claimAward("none");
      }, "primary"), re("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Ne.push(O("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ie.append(re("Check for a name again", () => void a.awardRefresh(), "primary"), re("Claim with my address only", () => void a.claimAward("none"), "quiet"))), ie.querySelectorAll("button").forEach((In) => {
        In.disabled = !!l.busy;
      }), Ne.push(ie, O("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      Ne.push(Bt(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const Xt = O("div", "", "ppp-award__bar"), ze = document.createElement("i");
      ze.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, Xt.append(ze);
      const ie = w.need - w.have;
      Ne.push(Xt, O("p", `${ie.toLocaleString()} more ${ie === 1 ? "play" : "plays"} and your ${X.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ne.push(Bt(`${X.name} record · ${de}`)), Ne.push(O("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    te ? (te.append(...Ne), p.replaceChildren(te)) : p.replaceChildren(...Ne);
  }
  function q2(l, p) {
    var Bt;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!p && (Q != null && Q.showing()) && ((Bt = l.award) != null && Bt.cls) && Tl(l.award.cls) && (l.busy || l.armed)) {
      const de = Ti(l.award.cls), Ze = O("span", "", "ppp-skin__t");
      Ze.append(O("b", `${de.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), O("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(O("span", de.mark, "ppp-skin__art ppp-skin__art--none"), Ze);
      return;
    }
    const f = !!p && (!!l.busy || l.armed);
    if (w.hidden = !f, !f || !p) {
      w.replaceChildren();
      return;
    }
    const X = xa(p.player.cover), dt = X ? O("img", "", "ppp-skin__art") : O("span", "♪", "ppp-skin__art ppp-skin__art--none");
    X && (dt.src = X, dt.alt = "");
    const Ct = O("span", "", "ppp-skin__t");
    Ct.append(O("b", p.player.title), O("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), w.replaceChildren(dt, Ct);
  }
  function sd(l, p, w) {
    var de, Ze, Ne, te, Ye;
    const f = !!l.busy || l.armed, X = [...w];
    l.depositPending && l.arrival && X.push(gi(l.arrival)), l.error ? X.push(O("p", l.error, l.error === Au ? "ppp-warn" : "ppp-bad")) : l.message && !f ? X.push(O("p", l.message, "ppp-cyan")) : l.notice && X.push(O("p", l.notice, "ppp-warn")), p.mode === "open" && Cr && ((de = l.likeFunds) != null && de.album) && l.likeFunds.low && !l.likeFunds.pending && X.push(O("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let dt = "Kept on this device with Face ID or your passkey. No app or account needed.", Ct = null, Bt = null;
    if (p.mode === "locked")
      Ct = { label: "Continue listening", run: () => {
        kt = Z(), a.unlock();
      } }, Bt = { label: "Use a different passkey", run: () => {
        kt = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Dl(se) && se.album === p.player.id) {
        const Xt = window.XtrataRadio, ze = $r(p.player)[0], ie = se.phase === "playing";
        Ct = { label: ie && !!((Ne = (Ze = Xt == null ? void 0 : Xt.getState) == null ? void 0 : Ze.call(Xt)) != null && Ne.playing) ? "Pause" : ie ? "Carry on" : "Play the first song", run: () => {
          var Zt, De;
          ie ? (Zt = Xt == null ? void 0 : Xt.playPause) == null || Zt.call(Xt) : ze && ((De = Xt == null ? void 0 : Xt.playToken) == null || De.call(Xt, ze.id));
        } }, Bt = { label: "Make my player and hear it all", run: () => void a.create() }, dt = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Xt = se.phase === "done" && se.album === p.player.id;
        Xt && !X.length && X.push(O("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Ct = { label: Xt ? "Keep listening" : "Open album", run: () => void a.create() }, Bt = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (Ct = { label: "Open album", run: () => void a.unlock() }, Bt = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? X.push(O("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : X.length || X.push(O("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: p.mode,
      player: p.player,
      from: p.from,
      offered: p.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: p.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: p.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: X,
      primary: Ct,
      secondary: Bt,
      hint: Ct ? dt : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: er(l),
      topUps: Yl,
      canMake: !!((Ye = (te = l.gate) == null ? void 0 : te.gifts) != null && Ye.admin)
    };
  }
  const hs = document.getElementById("findBox"), jp = document.getElementById("findBody"), ic = hs && jp ? VN(jp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => FN(l == null ? void 0 : l.tracks, (p, w) => ({ title: Gy(p, cs(w.title) ? "" : w.title), artist: zy(p, w.artist || "") }))),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l);
    },
    current: () => {
      var p, w, f, X;
      const l = Number((X = (f = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : f.nowPlaying) == null ? void 0 : X.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = a.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, w;
      return !!((w = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && w.call(p, l));
    },
    liked: (l) => zp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => E(0)
  }) : null;
  hs == null || hs.addEventListener("toggle", () => {
    hs.open && (ic == null || ic.load());
  });
  let Rp = "";
  const zp = () => {
    var p, w, f;
    const l = (f = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((X) => Number(X == null ? void 0 : X.tokenId)).filter(Number.isSafeInteger) : []);
  }, Vp = () => {
    var p, w, f, X, dt;
    if (!ic || !(hs != null && hs.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((dt = (X = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w)) == null ? void 0 : X.nowPlaying) == null ? void 0 : dt.tokenId) ?? ""}|${[...zp()].sort((Ct, Bt) => Ct - Bt).join(",")}`;
    l !== Rp && (Rp = l, ic.refresh());
  }, id = /* @__PURE__ */ new Map();
  let Gp = !1, Xp = "";
  const Kp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const w = p == null ? void 0 : p.nowPlaying;
      w && Number.isSafeInteger(Number(w.tokenId)) && id.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 });
      const f = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (f !== Xp && (Xp = f, W.render(), oe()), Vp(), $t) {
        const X = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        X !== K && (K = X, ve(a.snapshot()));
      }
      if (Dl(se)) {
        const X = !!(p != null && p.playing);
        Re({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: X, at: Date.now() }), X !== Gp && (Gp = X, ve(a.snapshot()));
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
    if (Dl(se) && Re({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Wr();
      const w = _r(p.song, id.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const n7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", r7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, o7 = () => r7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, s7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, i7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', j2 = class {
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
    const t = o7(), e = s7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Se("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Se("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Se("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Se("div", { class: "flex flex-col space-y-[10px]" }, Se("div", { class: "flex items-center" }, Se("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Se("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Se("span", { class: "sr-only" }, "Close popup"), Se("img", { src: n7 }))), r ? Se("p", null, "Select the wallet you want to connect to.") : Se("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && Se("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Se("div", { class: "mt-6" }, Se("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Se("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Se("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Se("div", { class: "aspect-square basis-9 overflow-hidden" }, Se("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Se("div", { class: "flex-1" }, Se("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Se("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Se("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Se("div", { class: "mt-6" }, r ? Se("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Se("div", { class: "mb-5 flex justify-between" }, Se("p", { class: "text-sm font-medium" }, "Recommended wallets"), Se("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Se("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Se("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Se("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Se("p", null, "What is a wallet? ", Se("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Se("ul", { class: "space-y-3" }, n.map((o) => Se("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Se("div", { class: "aspect-square basis-9 overflow-hidden" }, Se("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Se("div", { class: "flex-1" }, Se("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Se("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && Se("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return o5(this);
  }
};
j2.style = i7;
const a7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: j2
}, Symbol.toStringTag, { value: "Module" }));

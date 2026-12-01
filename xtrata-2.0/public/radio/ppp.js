var tS = Object.defineProperty;
var eS = (t, e, n) => e in t ? tS(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var dc = (t, e, n) => eS(t, typeof e != "symbol" ? e + "" : e, n);
var br = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Lm(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Cm(t) {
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
      function s(x) {
        return x && DataView.prototype.isPrototypeOf(x);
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
        ], i = ArrayBuffer.isView || function(x) {
          return x && o.indexOf(Object.prototype.toString.call(x)) > -1;
        };
      function c(x) {
        if (typeof x != "string" && (x = String(x)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(x) || x === "")
          throw new TypeError('Invalid character in header field name: "' + x + '"');
        return x.toLowerCase();
      }
      function a(x) {
        return typeof x != "string" && (x = String(x)), x;
      }
      function u(x) {
        var B = {
          next: function() {
            var Y = x.shift();
            return { done: Y === void 0, value: Y };
          }
        };
        return r.iterable && (B[Symbol.iterator] = function() {
          return B;
        }), B;
      }
      function h(x) {
        this.map = {}, x instanceof h ? x.forEach(function(B, Y) {
          this.append(Y, B);
        }, this) : Array.isArray(x) ? x.forEach(function(B) {
          if (B.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + B.length);
          this.append(B[0], B[1]);
        }, this) : x && Object.getOwnPropertyNames(x).forEach(function(B) {
          this.append(B, x[B]);
        }, this);
      }
      h.prototype.append = function(x, B) {
        x = c(x), B = a(B);
        var Y = this.map[x];
        this.map[x] = Y ? Y + ", " + B : B;
      }, h.prototype.delete = function(x) {
        delete this.map[c(x)];
      }, h.prototype.get = function(x) {
        return x = c(x), this.has(x) ? this.map[x] : null;
      }, h.prototype.has = function(x) {
        return this.map.hasOwnProperty(c(x));
      }, h.prototype.set = function(x, B) {
        this.map[c(x)] = a(B);
      }, h.prototype.forEach = function(x, B) {
        for (var Y in this.map)
          this.map.hasOwnProperty(Y) && x.call(B, this.map[Y], Y, this);
      }, h.prototype.keys = function() {
        var x = [];
        return this.forEach(function(B, Y) {
          x.push(Y);
        }), u(x);
      }, h.prototype.values = function() {
        var x = [];
        return this.forEach(function(B) {
          x.push(B);
        }), u(x);
      }, h.prototype.entries = function() {
        var x = [];
        return this.forEach(function(B, Y) {
          x.push([Y, B]);
        }), u(x);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function d(x) {
        if (!x._noBody) {
          if (x.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          x.bodyUsed = !0;
        }
      }
      function g(x) {
        return new Promise(function(B, Y) {
          x.onload = function() {
            B(x.result);
          }, x.onerror = function() {
            Y(x.error);
          };
        });
      }
      function b(x) {
        var B = new FileReader(), Y = g(B);
        return B.readAsArrayBuffer(x), Y;
      }
      function v(x) {
        var B = new FileReader(), Y = g(B), O = /charset=([A-Za-z0-9_-]+)/.exec(x.type), ot = O ? O[1] : "utf-8";
        return B.readAsText(x, ot), Y;
      }
      function m(x) {
        for (var B = new Uint8Array(x), Y = new Array(B.length), O = 0; O < B.length; O++)
          Y[O] = String.fromCharCode(B[O]);
        return Y.join("");
      }
      function L(x) {
        if (x.slice)
          return x.slice(0);
        var B = new Uint8Array(x.byteLength);
        return B.set(new Uint8Array(x)), B.buffer;
      }
      function U() {
        return this.bodyUsed = !1, this._initBody = function(x) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = x, x ? typeof x == "string" ? this._bodyText = x : r.blob && Blob.prototype.isPrototypeOf(x) ? this._bodyBlob = x : r.formData && FormData.prototype.isPrototypeOf(x) ? this._bodyFormData = x : r.searchParams && URLSearchParams.prototype.isPrototypeOf(x) ? this._bodyText = x.toString() : r.arrayBuffer && r.blob && s(x) ? (this._bodyArrayBuffer = L(x.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(x) || i(x)) ? this._bodyArrayBuffer = L(x) : this._bodyText = x = Object.prototype.toString.call(x) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof x == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(x) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var x = d(this);
          if (x)
            return x;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var x = d(this);
            return x || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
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
          var x = d(this);
          if (x)
            return x;
          if (this._bodyBlob)
            return v(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(m(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(P);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var j = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(x) {
        var B = x.toUpperCase();
        return j.indexOf(B) > -1 ? B : x;
      }
      function N(x, B) {
        if (!(this instanceof N))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        B = B || {};
        var Y = B.body;
        if (x instanceof N) {
          if (x.bodyUsed)
            throw new TypeError("Already read");
          this.url = x.url, this.credentials = x.credentials, B.headers || (this.headers = new h(x.headers)), this.method = x.method, this.mode = x.mode, this.signal = x.signal, !Y && x._bodyInit != null && (Y = x._bodyInit, x.bodyUsed = !0);
        } else
          this.url = String(x);
        if (this.credentials = B.credentials || this.credentials || "same-origin", (B.headers || !this.headers) && (this.headers = new h(B.headers)), this.method = A(B.method || this.method || "GET"), this.mode = B.mode || this.mode || null, this.signal = B.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Q = new AbortController();
            return Q.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && Y)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(Y), (this.method === "GET" || this.method === "HEAD") && (B.cache === "no-store" || B.cache === "no-cache")) {
          var O = /([?&])_=[^&]*/;
          if (O.test(this.url))
            this.url = this.url.replace(O, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ot = /\?/;
            this.url += (ot.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      N.prototype.clone = function() {
        return new N(this, { body: this._bodyInit });
      };
      function P(x) {
        var B = new FormData();
        return x.trim().split("&").forEach(function(Y) {
          if (Y) {
            var O = Y.split("="), ot = O.shift().replace(/\+/g, " "), Q = O.join("=").replace(/\+/g, " ");
            B.append(decodeURIComponent(ot), decodeURIComponent(Q));
          }
        }), B;
      }
      function tt(x) {
        var B = new h(), Y = x.replace(/\r?\n[\t ]+/g, " ");
        return Y.split("\r").map(function(O) {
          return O.indexOf(`
`) === 0 ? O.substr(1, O.length) : O;
        }).forEach(function(O) {
          var ot = O.split(":"), Q = ot.shift().trim();
          if (Q) {
            var zt = ot.join(":").trim();
            try {
              B.append(Q, zt);
            } catch (Ut) {
              console.warn("Response " + Ut.message);
            }
          }
        }), B;
      }
      U.call(N.prototype);
      function st(x, B) {
        if (!(this instanceof st))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (B || (B = {}), this.type = "default", this.status = B.status === void 0 ? 200 : B.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = B.statusText === void 0 ? "" : "" + B.statusText, this.headers = new h(B.headers), this.url = B.url || "", this._initBody(x);
      }
      U.call(st.prototype), st.prototype.clone = function() {
        return new st(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, st.error = function() {
        var x = new st(null, { status: 200, statusText: "" });
        return x.ok = !1, x.status = 0, x.type = "error", x;
      };
      var et = [301, 302, 303, 307, 308];
      st.redirect = function(x, B) {
        if (et.indexOf(B) === -1)
          throw new RangeError("Invalid status code");
        return new st(null, { status: B, headers: { location: x } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(B, Y) {
          this.message = B, this.name = Y;
          var O = Error(B);
          this.stack = O.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function G(x, B) {
        return new Promise(function(Y, O) {
          var ot = new N(x, B);
          if (ot.signal && ot.signal.aborted)
            return O(new e.DOMException("Aborted", "AbortError"));
          var Q = new XMLHttpRequest();
          function zt() {
            Q.abort();
          }
          Q.onload = function() {
            var T = {
              statusText: Q.statusText,
              headers: tt(Q.getAllResponseHeaders() || "")
            };
            ot.url.indexOf("file://") === 0 && (Q.status < 200 || Q.status > 599) ? T.status = 200 : T.status = Q.status, T.url = "responseURL" in Q ? Q.responseURL : T.headers.get("X-Request-URL");
            var M = "response" in Q ? Q.response : Q.responseText;
            setTimeout(function() {
              Y(new st(M, T));
            }, 0);
          }, Q.onerror = function() {
            setTimeout(function() {
              O(new TypeError("Network request failed"));
            }, 0);
          }, Q.ontimeout = function() {
            setTimeout(function() {
              O(new TypeError("Network request timed out"));
            }, 0);
          }, Q.onabort = function() {
            setTimeout(function() {
              O(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Ut(T) {
            try {
              return T === "" && n.location.href ? n.location.href : T;
            } catch {
              return T;
            }
          }
          if (Q.open(ot.method, Ut(ot.url), !0), ot.credentials === "include" ? Q.withCredentials = !0 : ot.credentials === "omit" && (Q.withCredentials = !1), "responseType" in Q && (r.blob ? Q.responseType = "blob" : r.arrayBuffer && (Q.responseType = "arraybuffer")), B && typeof B.headers == "object" && !(B.headers instanceof h || n.Headers && B.headers instanceof n.Headers)) {
            var Ft = [];
            Object.getOwnPropertyNames(B.headers).forEach(function(T) {
              Ft.push(c(T)), Q.setRequestHeader(T, a(B.headers[T]));
            }), ot.headers.forEach(function(T, M) {
              Ft.indexOf(M) === -1 && Q.setRequestHeader(M, T);
            });
          } else
            ot.headers.forEach(function(T, M) {
              Q.setRequestHeader(M, T);
            });
          ot.signal && (ot.signal.addEventListener("abort", zt), Q.onreadystatechange = function() {
            Q.readyState === 4 && ot.signal.removeEventListener("abort", zt);
          }), Q.send(typeof ot._bodyInit > "u" ? null : ot._bodyInit);
        });
      }
      return G.polyfill = !0, n.fetch || (n.fetch = G, n.Headers = h, n.Request = N, n.Response = st), e.Headers = h, e.Request = N, e.Response = st, e.fetch = G, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : br);
})();
const nS = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function rS(t, e) {
  const n = {};
  return Object.assign(n, nS, e), await fetch(t, n);
}
function oS(t) {
  let e = rS, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function sS(...t) {
  const { fetchLib: e, middlewares: n } = oS(t);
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
var Ba;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ba || (Ba = {}));
var _i;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(_i || (_i = {}));
var S0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(S0 || (S0 = {}));
const iS = "https://api.mainnet.hiro.so", aS = "https://api.testnet.hiro.so", cS = "http://localhost:3999", lS = ["mainnet", "testnet", "devnet", "mocknet"];
let Ma = class {
  constructor(e) {
    this.version = _i.Mainnet, this.chainId = Ba.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === _i.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? sS();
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
Ma.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Rl();
    case "testnet":
      return new uS();
    case "devnet":
      return new dS();
    case "mocknet":
      return new Tm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${lS.join(", ")}`);
  }
};
Ma.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Ma.fromName(t);
let Rl = class extends Ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? iS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Mainnet, this.chainId = Ba.Mainnet;
  }
}, uS = class extends Ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? aS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Testnet, this.chainId = Ba.Testnet;
  }
}, Tm = class extends Ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? cS,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Testnet, this.chainId = Ba.Testnet;
  }
};
const dS = Tm, Nm = "xtrata.wallet.bridge.v1", fS = (t) => typeof t == "object" && t !== null && t.protocol === Nm, hS = (t) => fS(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", pS = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class fc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const x0 = 12e4;
class gS {
  constructor(e) {
    dc(this, "pending", /* @__PURE__ */ new Map());
    dc(this, "listenTarget");
    dc(this, "closed", !1);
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
    dc(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !hS(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new fc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new fc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new fc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = pS(), o = { protocol: Nm, kind: "request", id: s, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(s), c(
          new fc(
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
      clearTimeout(e.timer), e.reject(new fc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const yS = ["SP", "SM"], mS = ["ST", "SN"], wS = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return yS.includes(n) ? "mainnet" : mS.includes(n) ? "testnet" : null;
}, bS = () => {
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
}, SS = () => typeof window > "u" || !window.localStorage ? bS() : window.localStorage, yd = "xtrata.v15.1.wallet.session", v0 = "mainnet", Jl = { isConnected: !1 }, xS = (t) => t.address ? wS(t.address) ?? t.network : t.network, Bm = (t) => !t.isConnected || !t.address ? { ...Jl } : xS(t) !== v0 ? { ...Jl } : {
  isConnected: !0,
  address: t.address,
  network: v0,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, vS = (t) => {
  if (!t)
    return { ...Jl };
  try {
    const e = JSON.parse(t);
    return Bm(e);
  } catch {
    return { ...Jl };
  }
}, kS = (t) => {
  const e = Bm(t);
  return JSON.stringify(e);
}, AS = (t) => {
  const e = SS();
  return {
    load: () => vS(e.getItem(yd)),
    save: (n) => {
      e.setItem(yd, kS(n));
    },
    clear: () => {
      e.removeItem(yd);
    }
  };
}, ES = "https://browser.blockstack.org/auth", $S = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Mm = ["store_write"], IS = "blockstack-session", LS = {
  logLevel: "debug"
}, Yi = {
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
Object.freeze(Yi);
class Wa extends Error {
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
class CS extends Wa {
  constructor(e, n = "") {
    super({ code: Yi.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class k0 extends Wa {
  constructor(e = "") {
    super({ code: Yi.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class rl extends Wa {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: Yi.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class A0 extends Wa {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: Yi.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class df extends Wa {
  constructor(e) {
    super({ code: Yi.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class _m extends Wa {
  constructor(e) {
    super({ code: Yi.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const E0 = ["debug", "info", "warn", "error", "none"], ff = {};
for (let t = 0; t < E0.length; t++) {
  const e = E0[t];
  ff[e] = t;
}
class Aa {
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
    return ff[LS.logLevel] <= ff[e];
  }
}
function TS() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function NS() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function md(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function BS() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function MS() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function _S(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function Sh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = MS(), s) {
      const o = s[t];
      if (o)
        return o;
    }
  } catch (o) {
    Aa.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = _S(s, t.toString(), n);
    throw Aa.error(o), new Error(o);
  }
  if (r)
    return {};
}
function si(t, e) {
  return xh(dr(t), e);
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
  if (Tr(t, Uint8Array))
    return BigInt(`0x${ee(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function PS(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function $0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function zc(t, e = 8) {
  return (typeof t == "bigint" ? t : dr(t)).toString(16).padStart(e * 2, "0");
}
function Nu(t) {
  return parseInt(t, 16);
}
function xh(t, e = 16) {
  const n = zc(t, e);
  return Ye(n);
}
function HS(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function US(t, e) {
  return t & BigInt(1) << e;
}
function hf(t) {
  return OS(BigInt(`0x${ee(t)}`), BigInt(t.byteLength * 8));
}
function OS(t, e) {
  return US(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const DS = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ee(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += DS[n];
  return e;
}
function Ye(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = PS(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function qi(t) {
  return new TextEncoder().encode(t);
}
function Vc(t) {
  return new TextDecoder().decode(t);
}
function FS(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function jS(t) {
  return String.fromCharCode.apply(null, t);
}
function RS(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function I0(t) {
  if (t.some(RS))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Oo(...t) {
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
  return Oo(...t.map((e) => typeof e == "number" ? I0([e]) : e instanceof Array ? I0(e) : e));
}
function Tr(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const Pm = "https://api.mainnet.hiro.so", Hm = "https://api.testnet.hiro.so", Um = "http://localhost:3999", zS = "https://hub.blockstack.org", VS = 33, wd = 32;
function GS(t) {
  if (t.length < wd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + wd * 2), r = t.slice(2 + wd * 2);
  return {
    recoveryId: Nu(e),
    r: n,
    s: r
  };
}
function vh(t) {
  const e = typeof t == "string" ? Ye(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function XS(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function KS(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function YS(t, e) {
  return t[e];
}
function qS(t, e, n = 0) {
  return t[n] = e, t;
}
function WS(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Pi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const ZS = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function JS(t, e) {
  const n = {};
  return Object.assign(n, ZS, e), await fetch(t, n);
}
function QS(t) {
  let e = JS, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function tx(...t) {
  const { fetchLib: e, middlewares: n } = QS(t);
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
class Om {
  constructor(e = Mm.slice(), n = ((c) => (c = Sh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = ES) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function pf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function ex(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Dm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function nx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  pf(t.outputLen), pf(t.blockLen);
}
function rx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function ox(t, e) {
  Dm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ai = {
  number: pf,
  bool: ex,
  bytes: Dm,
  hash: nx,
  exists: rx,
  output: ox
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const bd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), $o = (t, e) => t << 32 - e | t >>> e, sx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!sx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ix(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function kh(t) {
  if (typeof t == "string" && (t = ix(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Fm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Wi(t) {
  const e = (r) => t().update(kh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let jm = class extends Fm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ai.hash(e);
    const r = kh(n);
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
const Bu = (t, e, n) => new jm(t, e).update(n).digest();
Bu.create = (t, e) => new jm(t, e);
function ax(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
let Ah = class extends Fm {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = bd(this.buffer);
  }
  update(e) {
    Ai.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = kh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = bd(e);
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
    for (let d = i; d < s; d++)
      n[d] = 0;
    ax(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = bd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const cx = (t, e, n) => t & e ^ ~t & n, lx = (t, e, n) => t & e ^ t & n ^ e & n, ux = new Uint32Array([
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
]), ks = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), As = new Uint32Array(64);
let Rm = class extends Ah {
  constructor() {
    super(64, 32, 8, !1), this.A = ks[0] | 0, this.B = ks[1] | 0, this.C = ks[2] | 0, this.D = ks[3] | 0, this.E = ks[4] | 0, this.F = ks[5] | 0, this.G = ks[6] | 0, this.H = ks[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      As[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = As[d - 15], b = As[d - 2], v = $o(g, 7) ^ $o(g, 18) ^ g >>> 3, m = $o(b, 17) ^ $o(b, 19) ^ b >>> 10;
      As[d] = m + As[d - 7] + v + As[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = $o(c, 6) ^ $o(c, 11) ^ $o(c, 25), b = h + g + cx(c, a, u) + ux[d] + As[d] | 0, m = ($o(r, 2) ^ $o(r, 13) ^ $o(r, 22)) + lx(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    As.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, dx = class extends Rm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const _a = Wi(() => new Rm());
Wi(() => new dx());
const fx = {}, zm = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Ge = BigInt(0), bn = BigInt(1), Qs = BigInt(2), kc = BigInt(3), L0 = BigInt(8), an = Object.freeze({
  a: Ge,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: bn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), C0 = (t, e) => (t + e / Qs) / e, ol = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = an, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -bn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = C0(o * t, e), a = C0(-r * t, e);
    let u = Bt(t - c * n - a * s, e), h = Bt(-c * r - a * o, e);
    const d = u > i, g = h > i;
    if (d && (u = e - u), g && (h = e - h), u > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: d, k1: u, k2neg: g, k2: h };
  }
}, wo = 32, Hi = 32, Vm = 32, Ql = wo + 1, tu = 2 * wo + 1;
function T0(t) {
  const { a: e, b: n } = an, r = Bt(t * t), s = Bt(r * t);
  return Bt(s + e * t + n);
}
const sl = an.a === Ge;
class Eh extends Error {
  constructor(e) {
    super(e);
  }
}
function N0(t) {
  if (!(t instanceof Je))
    throw new TypeError("JacobianPoint expected");
}
class Je {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof Ne))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(Ne.ZERO) ? Je.ZERO : new Je(e.x, e.y, bn);
  }
  static toAffineBatch(e) {
    const n = mx(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return Je.toAffineBatch(e).map(Je.fromAffine);
  }
  equals(e) {
    N0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e, a = Bt(s * s), u = Bt(c * c), h = Bt(n * u), d = Bt(o * a), g = Bt(Bt(r * c) * u), b = Bt(Bt(i * s) * a);
    return h === d && g === b;
  }
  negate() {
    return new Je(this.x, Bt(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = Bt(e * e), o = Bt(n * n), i = Bt(o * o), c = e + o, a = Bt(Qs * (Bt(c * c) - s - i)), u = Bt(kc * s), h = Bt(u * u), d = Bt(h - Qs * a), g = Bt(u * (a - d) - L0 * i), b = Bt(Qs * n * r);
    return new Je(d, g, b);
  }
  add(e) {
    N0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e;
    if (o === Ge || i === Ge)
      return this;
    if (n === Ge || r === Ge)
      return e;
    const a = Bt(s * s), u = Bt(c * c), h = Bt(n * u), d = Bt(o * a), g = Bt(Bt(r * c) * u), b = Bt(Bt(i * s) * a), v = Bt(d - h), m = Bt(b - g);
    if (v === Ge)
      return m === Ge ? this.double() : Je.ZERO;
    const L = Bt(v * v), U = Bt(v * L), j = Bt(h * L), A = Bt(m * m - U - Qs * j), N = Bt(m * (j - A) - g * U), P = Bt(s * c * v);
    return new Je(A, N, P);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Je.ZERO;
    if (typeof e == "bigint" && e === Ge)
      return n;
    let r = _0(e);
    if (r === bn)
      return this;
    if (!sl) {
      let d = n, g = this;
      for (; r > Ge; )
        r & bn && (d = d.add(g)), g = g.double(), r >>= bn;
      return d;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = ol.splitScalar(r), a = n, u = n, h = this;
    for (; o > Ge || c > Ge; )
      o & bn && (a = a.add(h)), c & bn && (u = u.add(h)), h = h.double(), o >>= bn, c >>= bn;
    return s && (a = a.negate()), i && (u = u.negate()), u = new Je(Bt(u.x * ol.beta), u.y, u.z), a.add(u);
  }
  precomputeWindow(e) {
    const n = sl ? 128 / e + 1 : 256 / e + 1, r = [];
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
    !n && this.equals(Je.BASE) && (n = Ne.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && gf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Je.normalizeZ(s), gf.set(n, s)));
    let o = Je.ZERO, i = Je.BASE;
    const c = 1 + (sl ? 128 / r : 256 / r), a = 2 ** (r - 1), u = BigInt(2 ** r - 1), h = 2 ** r, d = BigInt(r);
    for (let g = 0; g < c; g++) {
      const b = g * a;
      let v = Number(e & u);
      e >>= d, v > a && (v -= h, e += bn);
      const m = b, L = b + Math.abs(v) - 1, U = g % 2 !== 0, j = v < 0;
      v === 0 ? i = i.add(il(U, s[m])) : o = o.add(il(j, s[L]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = _0(e), s, o;
    if (sl) {
      const { k1neg: i, k1: c, k2neg: a, k2: u } = ol.splitScalar(r);
      let { p: h, f: d } = this.wNAF(c, n), { p: g, f: b } = this.wNAF(u, n);
      h = il(i, h), g = il(a, g), g = new Je(Bt(g.x * ol.beta), g.y, g.z), s = h.add(g), o = d.add(b);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return Je.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Je.ZERO);
    e == null && (e = o ? L0 : Za(s));
    const i = e, c = Bt(i * i), a = Bt(c * i), u = Bt(n * c), h = Bt(r * a), d = Bt(s * i);
    if (o)
      return Ne.ZERO;
    if (d !== bn)
      throw new Error("invZ was invalid");
    return new Ne(u, h);
  }
}
Je.BASE = new Je(an.Gx, an.Gy, bn);
Je.ZERO = new Je(Ge, bn, Ge);
function il(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const gf = /* @__PURE__ */ new WeakMap();
class Ne {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, gf.delete(this);
  }
  hasEvenY() {
    return this.y % Qs === Ge;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Kr(n ? e : e.subarray(1));
    if (!zl(r))
      throw new Error("Point is not on curve");
    const s = T0(r);
    let o = yx(s);
    const i = (o & bn) === bn;
    n ? i && (o = Bt(-o)) : (e[0] & 1) === 1 !== i && (o = Bt(-o));
    const c = new Ne(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = Kr(e.subarray(1, wo + 1)), r = Kr(e.subarray(wo + 1, wo * 2 + 1)), s = new Ne(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Do(e), r = n.length, s = n[0];
    if (r === wo)
      return this.fromCompressedHex(n);
    if (r === Ql && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === tu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Ql} compressed bytes or ${tu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return Ne.BASE.multiply(Ui(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = Km(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = $h(Do(e)), { n: c } = an, a = r === 2 || r === 3 ? s + c : s, u = Za(a, c), h = Bt(-i * u, c), d = Bt(o * u, c), g = r & 1 ? "03" : "02", b = Ne.fromHex(g + ei(a)), v = Ne.BASE.multiplyAndAddUnsafe(b, h, d);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return ni(this.toHex(e));
  }
  toHex(e = !1) {
    const n = ei(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${ei(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!zl(n) || !zl(r))
      throw new Error(e);
    const s = Bt(r * r), o = T0(n);
    if (Bt(s - o) !== Ge)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new Ne(this.x, Bt(-this.y));
  }
  double() {
    return Je.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Je.fromAffine(this).add(Je.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Je.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = Je.fromAffine(this), o = n === Ge || n === bn || this !== Ne.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Je.fromAffine(e).multiplyUnsafe(r), c = o.add(i);
    return c.equals(Je.ZERO) ? void 0 : c.toAffine();
  }
}
Ne.BASE = new Ne(an.Gx, an.Gy);
Ne.ZERO = new Ne(Ge, Ge);
function B0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function M0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Pa(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Kr(n), left: t.subarray(e + 2) };
}
function hx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${Pa(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = M0(t.subarray(2)), { data: r, left: s } = M0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Pa(s)}`);
  return { r: e, s: r };
}
class Xr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Pa(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Xr(eu(s.slice(0, 64)), eu(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = hx(n ? e : ni(e));
    return new Xr(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Ua(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ua(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = an.n >> bn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Xr(this.r, Bt(-this.s, an.n)) : this;
  }
  toDERRawBytes() {
    return ni(this.toDERHex());
  }
  toDERHex() {
    const e = B0(hc(this.s)), n = B0(hc(this.r)), r = e.length / 2, s = n.length / 2, o = hc(r), i = hc(s);
    return `30${hc(s + r + 4)}02${i}${n}02${o}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return ni(this.toCompactHex());
  }
  toCompactHex() {
    return ei(this.r) + ei(this.s);
  }
}
function Zs(...t) {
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
const px = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Pa(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += px[t[n]];
  return e;
}
const gx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function ei(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Ge <= t && t < gx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Ha(t) {
  const e = ni(ei(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function hc(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function eu(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function ni(t) {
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
function Kr(t) {
  return eu(Pa(t));
}
function Do(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : ni(t);
}
function _0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && Ua(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Bt(t, e = an.P) {
  const n = t % e;
  return n >= Ge ? n : e + n;
}
function to(t, e) {
  const { P: n } = an;
  let r = t;
  for (; e-- > Ge; )
    r *= r, r %= n;
  return r;
}
function yx(t) {
  const { P: e } = an, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, u = a * a * t % e, h = to(u, kc) * u % e, d = to(h, kc) * u % e, g = to(d, Qs) * a % e, b = to(g, r) * g % e, v = to(b, s) * b % e, m = to(v, i) * v % e, L = to(m, c) * m % e, U = to(L, i) * v % e, j = to(U, kc) * u % e, A = to(j, o) * b % e, N = to(A, n) * a % e, P = to(N, Qs);
  if (P * P % e !== t)
    throw new Error("Cannot find square root");
  return P;
}
function Za(t, e = an.P) {
  if (t === Ge || e <= Ge)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = Bt(t, e), r = e, s = Ge, o = bn;
  for (; n !== Ge; ) {
    const c = r / n, a = r % n, u = s - o * c;
    r = n, n = a, s = o, o = u;
  }
  if (r !== bn)
    throw new Error("invert: does not exist");
  return Bt(s, e);
}
function mx(t, e = an.P) {
  const n = new Array(t.length), r = t.reduce((o, i, c) => i === Ge ? o : (n[c] = o, Bt(o * i, e)), bn), s = Za(r, e);
  return t.reduceRight((o, i, c) => i === Ge ? o : (n[c] = Bt(o * n[c], e), Bt(o * i, e)), s), n;
}
function wx(t) {
  const e = t.length * 8 - Hi * 8, n = Kr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function $h(t, e = !1) {
  const n = wx(t);
  if (e)
    return n;
  const { n: r } = an;
  return n >= r ? n - r : n;
}
let Ca, Ac;
class Gm {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return Hn.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return Ac(this.k, ...e);
  }
  checkSync() {
    if (typeof Ac != "function")
      throw new Eh("hmacSha256Sync needs to be set");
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
    return Zs(...n);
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
    return Zs(...n);
  }
}
function Ua(t) {
  return Ge < t && t < an.n;
}
function zl(t) {
  return Ge < t && t < an.P;
}
function Xm(t, e, n, r = !0) {
  const { n: s } = an, o = $h(t, !0);
  if (!Ua(o))
    return;
  const i = Za(o, s), c = Ne.BASE.multiply(o), a = Bt(c.x, s);
  if (a === Ge)
    return;
  const u = Bt(i * Bt(e + n * a, s), s);
  if (u === Ge)
    return;
  let h = new Xr(a, u), d = (c.x === h.r ? 0 : 2) | Number(c.y & bn);
  return r && h.hasHighS() && (h = h.normalizeS(), d ^= 1), { sig: h, recovery: d };
}
function Ui(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Hi)
      throw new Error("Expected 32 bytes of private key");
    e = eu(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Hi)
      throw new Error("Expected 32 bytes of private key");
    e = Kr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ua(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function Ih(t) {
  return t instanceof Ne ? (t.assertValidity(), t) : Ne.fromHex(t);
}
function Km(t) {
  if (t instanceof Xr)
    return t.assertValidity(), t;
  try {
    return Xr.fromDER(t);
  } catch {
    return Xr.fromCompact(t);
  }
}
function Gc(t, e = !1) {
  return Ne.fromPrivateKey(t).toRawBytes(e);
}
function bx(t, e, n, r = !1) {
  return Ne.fromSignature(t, e, n).toRawBytes(r);
}
function P0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Ql || r === tu : n ? r === Ql * 2 || r === tu * 2 : t instanceof Ne;
}
function Lh(t, e, n = !1) {
  if (P0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!P0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Ih(e);
  return r.assertValidity(), r.multiply(Ui(t)).toRawBytes(n);
}
function Ym(t) {
  const e = t.length > wo ? t.slice(0, wo) : t;
  return Kr(e);
}
function Sx(t) {
  const e = Ym(t), n = Bt(e, an.n);
  return qm(n < Ge ? e : n);
}
function qm(t) {
  return Ha(t);
}
function Wm(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Do(t), s = Ui(e), o = [qm(s), Sx(r)];
  if (n != null) {
    n === !0 && (n = Hn.randomBytes(wo));
    const a = Do(n);
    if (a.length !== wo)
      throw new Error(`sign: Expected ${wo} bytes of extra data`);
    o.push(a);
  }
  const i = Zs(...o), c = Ym(r);
  return { seed: i, m: c, d: s };
}
function Zm(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function xx(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Wm(t, e, n.extraEntropy), i = new Gm(Vm, Hi);
  await i.reseed(r);
  let c;
  for (; !(c = Xm(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Zm(c, n);
}
function Mu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Wm(t, e, n.extraEntropy), i = new Gm(Vm, Hi);
  i.reseedSync(r);
  let c;
  for (; !(c = Xm(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Zm(c, n);
}
const vx = { strict: !0 };
function kx(t, e, n, r = vx) {
  let s;
  try {
    s = Km(t), e = Do(e);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = $h(e);
  let a;
  try {
    a = Ih(n);
  } catch {
    return !1;
  }
  const { n: u } = an, h = Za(i, u), d = Bt(c * h, u), g = Bt(o * h, u), b = Ne.BASE.multiplyAndAddUnsafe(a, d, g);
  return b ? Bt(b.x, u) === o : !1;
}
function nu(t) {
  return Bt(Kr(t), an.n);
}
class Oa {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Do(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Kr(n.subarray(0, 32)), s = Kr(n.subarray(32, 64));
    return new Oa(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!zl(e) || !Ua(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return ei(this.r) + ei(this.s);
  }
  toRawBytes() {
    return ni(this.toHex());
  }
}
function Ax(t) {
  return Ne.fromPrivateKey(t).toRawX();
}
class Jm {
  constructor(e, n, r = Hn.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Do(e);
    const { x: s, scalar: o } = this.getScalar(Ui(n));
    if (this.px = s, this.d = o, this.rand = Do(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = Ne.fromPrivateKey(e), r = n.hasEvenY() ? e : an.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Ha(e ^ Kr(n));
  }
  finalizeNonce(e) {
    const n = Bt(Kr(e), an.n);
    if (n === Ge)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new Oa(e.x, Bt(n + r * s, an.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = Hn.taggedHash, i = this.initNonce(n, await o(qs.aux, s)), { R: c, rx: a, k: u } = this.finalizeNonce(await o(qs.nonce, i, r, e)), h = nu(await o(qs.challenge, a, r, e)), d = this.finalizeSig(c, u, h, n);
    return await ew(d, e, r) || this.error(), d;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = Hn.taggedHashSync, i = this.initNonce(n, o(qs.aux, s)), { R: c, rx: a, k: u } = this.finalizeNonce(o(qs.nonce, i, r, e)), h = nu(o(qs.challenge, a, r, e)), d = this.finalizeSig(c, u, h, n);
    return nw(d, e, r) || this.error(), d;
  }
}
async function Ex(t, e, n) {
  return new Jm(t, e, n).calc();
}
function $x(t, e, n) {
  return new Jm(t, e, n).calcSync();
}
function Qm(t, e, n) {
  const r = t instanceof Oa, s = r ? t : Oa.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Do(e),
    P: Ih(n)
  };
}
function tw(t, e, n, r) {
  const s = Ne.BASE.multiplyAndAddUnsafe(e, Ui(n), Bt(-r, an.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function ew(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Qm(t, e, n), c = nu(await Hn.taggedHash(qs.challenge, Ha(r), i.toRawX(), o));
    return tw(r, i, s, c);
  } catch {
    return !1;
  }
}
function nw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Qm(t, e, n), c = nu(Hn.taggedHashSync(qs.challenge, Ha(r), i.toRawX(), o));
    return tw(r, i, s, c);
  } catch (r) {
    if (r instanceof Eh)
      throw r;
    return !1;
  }
}
const Ix = {
  Signature: Oa,
  getPublicKey: Ax,
  sign: Ex,
  verify: ew,
  signSync: $x,
  verifySync: nw
};
Ne.BASE._setWindowSize(8);
const Ur = {
  node: zm,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, qs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, al = {}, Hn = {
  bytesToHex: Pa,
  hexToBytes: ni,
  concatBytes: Zs,
  mod: Bt,
  invert: Za,
  isValidPrivateKey(t) {
    try {
      return Ui(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ha,
  _normalizePrivateKey: Ui,
  hashToPrivateKey: (t) => {
    t = Do(t);
    const e = Hi + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Bt(Kr(t), an.n - bn) + bn;
    return Ha(n);
  },
  randomBytes: (t = 32) => {
    if (Ur.web)
      return Ur.web.getRandomValues(new Uint8Array(t));
    if (Ur.node) {
      const { randomBytes: e } = Ur.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Hn.hashToPrivateKey(Hn.randomBytes(Hi + 8)),
  precompute(t = 8, e = Ne.BASE) {
    const n = e === Ne.BASE ? e : new Ne(e.x, e.y);
    return n._setWindowSize(t), n.multiply(kc), n;
  },
  sha256: async (...t) => {
    if (Ur.web) {
      const e = await Ur.web.subtle.digest("SHA-256", Zs(...t));
      return new Uint8Array(e);
    } else if (Ur.node) {
      const { createHash: e } = Ur.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Ur.web) {
      const n = await Ur.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Zs(...e), s = await Ur.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Ur.node) {
      const { createHmac: n } = Ur.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = al[t];
    if (n === void 0) {
      const r = await Hn.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Zs(r, r), al[t] = n;
    }
    return Hn.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof Ca != "function")
      throw new Eh("sha256Sync is undefined, you need to set it");
    let n = al[t];
    if (n === void 0) {
      const r = Ca(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Zs(r, r), al[t] = n;
    }
    return Ca(n, ...e);
  },
  _JacobianPoint: Je
};
Object.defineProperties(Hn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Ca;
    },
    set(t) {
      Ca || (Ca = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Ac;
    },
    set(t) {
      Ac || (Ac = t);
    }
  }
});
const Lx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: an,
  Point: Ne,
  Signature: Xr,
  getPublicKey: Gc,
  getSharedSecret: Lh,
  recoverPublicKey: bx,
  schnorr: Ix,
  sign: xx,
  signSync: Mu,
  utils: Hn,
  verify: kx
}, Symbol.toStringTag, { value: "Module" }));
var Xc = {};
Xc.byteLength = Mx;
var Cx = Xc.toByteArray = Px, Tx = Xc.fromByteArray = Ox, Mo = [], no = [], Nx = typeof Uint8Array < "u" ? Uint8Array : Array, Sd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var pa = 0, Bx = Sd.length; pa < Bx; ++pa)
  Mo[pa] = Sd[pa], no[Sd.charCodeAt(pa)] = pa;
no[45] = 62;
no[95] = 63;
function rw(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function Mx(t) {
  var e = rw(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function _x(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function Px(t) {
  var e, n = rw(t), r = n[0], s = n[1], o = new Nx(_x(t, r, s)), i = 0, c = s > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    e = no[t.charCodeAt(a)] << 18 | no[t.charCodeAt(a + 1)] << 12 | no[t.charCodeAt(a + 2)] << 6 | no[t.charCodeAt(a + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = no[t.charCodeAt(a)] << 2 | no[t.charCodeAt(a + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = no[t.charCodeAt(a)] << 10 | no[t.charCodeAt(a + 1)] << 4 | no[t.charCodeAt(a + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function Hx(t) {
  return Mo[t >> 18 & 63] + Mo[t >> 12 & 63] + Mo[t >> 6 & 63] + Mo[t & 63];
}
function Ux(t, e, n) {
  for (var r, s = [], o = e; o < n; o += 3)
    r = (t[o] << 16 & 16711680) + (t[o + 1] << 8 & 65280) + (t[o + 2] & 255), s.push(Hx(r));
  return s.join("");
}
function Ox(t) {
  for (var e, n = t.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(Ux(t, i, i + o > c ? c : i + o));
  return r === 1 ? (e = t[n - 1], s.push(
    Mo[e >> 2] + Mo[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    Mo[e >> 10] + Mo[e >> 4 & 63] + Mo[e << 2 & 63] + "="
  )), s.join("");
}
function Dx() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Fx = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function jx() {
  if (Dx())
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
    throw new Error(Fx);
  }
}
class Rx {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createCipher(e, n, r), i = new Uint8Array(Oo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createDecipher(e, n, r), i = new Uint8Array(Oo(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class zx {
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
async function ow() {
  const t = await jx();
  return t.name === "subtleCrypto" ? new zx(t.lib) : new Rx(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function Vx(t) {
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
  var i = t.length, c = t.charAt(0), a = Math.log(i) / Math.log(256), u = Math.log(256) / Math.log(i);
  function h(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var v = 0, m = 0, L = 0, U = b.length; L !== U && b[L] === 0; )
      L++, v++;
    for (var j = (U - L) * u + 1 >>> 0, A = new Uint8Array(j); L !== U; ) {
      for (var N = b[L], P = 0, tt = j - 1; (N !== 0 || P < m) && tt !== -1; tt--, P++)
        N += 256 * A[tt] >>> 0, A[tt] = N % i >>> 0, N = N / i >>> 0;
      if (N !== 0)
        throw new Error("Non-zero carry");
      m = P, L++;
    }
    for (var st = j - m; st !== j && A[st] === 0; )
      st++;
    for (var et = c.repeat(v); st < j; ++st)
      et += t.charAt(A[st]);
    return et;
  }
  function d(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var v = 0, m = 0, L = 0; b[v] === c; )
      m++, v++;
    for (var U = (b.length - v) * a + 1 >>> 0, j = new Uint8Array(U); b[v]; ) {
      var A = b.charCodeAt(v);
      if (A > 255)
        return;
      var N = e[A];
      if (N === 255)
        return;
      for (var P = 0, tt = U - 1; (N !== 0 || P < L) && tt !== -1; tt--, P++)
        N += i * j[tt] >>> 0, j[tt] = N % 256 >>> 0, N = N / 256 >>> 0;
      if (N !== 0)
        throw new Error("Non-zero carry");
      L = P, v++;
    }
    for (var st = U - L; st !== U && j[st] === 0; )
      st++;
    for (var et = new Uint8Array(m + (U - st)), G = m; st !== U; )
      et[G++] = j[st++];
    return et;
  }
  function g(b) {
    var v = d(b);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: d,
    decode: g
  };
}
var sw = Vx;
const Gx = sw, Xx = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Kx = Gx(Xx);
const Yx = /* @__PURE__ */ Lm(Kx), qx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), iw = Uint8Array.from({ length: 16 }, (t, e) => e), Wx = iw.map((t) => (9 * t + 5) % 16);
let Ch = [iw], Th = [Wx];
for (let t = 0; t < 4; t++)
  for (let e of [Ch, Th])
    e.push(e[t].map((n) => qx[n]));
const aw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Zx = Ch.map((t, e) => t.map((n) => aw[e][n])), Jx = Th.map((t, e) => t.map((n) => aw[e][n])), Qx = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), tv = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), cl = (t, e) => t << e | t >>> 32 - e;
function H0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const ll = new Uint32Array(16);
let ev = class extends Ah {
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
      ll[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, h = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, m = Qx[b], L = tv[b], U = Ch[b], j = Th[b], A = Zx[b], N = Jx[b];
      for (let P = 0; P < 16; P++) {
        const tt = cl(r + H0(b, o, c, u) + ll[U[P]] + m, A[P]) + d | 0;
        r = d, d = u, u = cl(c, 10) | 0, c = o, o = tt;
      }
      for (let P = 0; P < 16; P++) {
        const tt = cl(s + H0(v, i, a, h) + ll[j[P]] + L, N[P]) + g | 0;
        s = g, g = h, h = cl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const nv = Wi(() => new ev());
function rv(t) {
  return nv(t);
}
const ul = BigInt(2 ** 32 - 1), yf = BigInt(32);
function cw(t, e = !1) {
  return e ? { h: Number(t & ul), l: Number(t >> yf & ul) } : { h: Number(t >> yf & ul) | 0, l: Number(t & ul) | 0 };
}
function ov(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = cw(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const sv = (t, e) => BigInt(t >>> 0) << yf | BigInt(e >>> 0), iv = (t, e, n) => t >>> n, av = (t, e, n) => t << 32 - n | e >>> n, cv = (t, e, n) => t >>> n | e << 32 - n, lv = (t, e, n) => t << 32 - n | e >>> n, uv = (t, e, n) => t << 64 - n | e >>> n - 32, dv = (t, e, n) => t >>> n - 32 | e << 64 - n, fv = (t, e) => e, hv = (t, e) => t, pv = (t, e, n) => t << n | e >>> 32 - n, gv = (t, e, n) => e << n | t >>> 32 - n, yv = (t, e, n) => e << n - 32 | t >>> 64 - n, mv = (t, e, n) => t << n - 32 | e >>> 64 - n;
function wv(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const bv = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Sv = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, xv = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), vv = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, kv = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Av = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ve = {
  fromBig: cw,
  split: ov,
  toBig: sv,
  shrSH: iv,
  shrSL: av,
  rotrSH: cv,
  rotrSL: lv,
  rotrBH: uv,
  rotrBL: dv,
  rotr32H: fv,
  rotr32L: hv,
  rotlSH: pv,
  rotlSL: gv,
  rotlBH: yv,
  rotlBL: mv,
  add: wv,
  add3L: bv,
  add3H: Sv,
  add4L: xv,
  add4H: vv,
  add5H: Av,
  add5L: kv
}, [Ev, $v] = ve.split([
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
].map((t) => BigInt(t))), Es = new Uint32Array(80), $s = new Uint32Array(80);
let _u = class extends Ah {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Es[A] = e.getUint32(n), $s[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Es[A - 15] | 0, P = $s[A - 15] | 0, tt = ve.rotrSH(N, P, 1) ^ ve.rotrSH(N, P, 8) ^ ve.shrSH(N, P, 7), st = ve.rotrSL(N, P, 1) ^ ve.rotrSL(N, P, 8) ^ ve.shrSL(N, P, 7), et = Es[A - 2] | 0, G = $s[A - 2] | 0, x = ve.rotrSH(et, G, 19) ^ ve.rotrBH(et, G, 61) ^ ve.shrSH(et, G, 6), B = ve.rotrSL(et, G, 19) ^ ve.rotrBL(et, G, 61) ^ ve.shrSL(et, G, 6), Y = ve.add4L(st, B, $s[A - 7], $s[A - 16]), O = ve.add4H(Y, tt, x, Es[A - 7], Es[A - 16]);
      Es[A] = O | 0, $s[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = ve.rotrSH(d, g, 14) ^ ve.rotrSH(d, g, 18) ^ ve.rotrBH(d, g, 41), P = ve.rotrSL(d, g, 14) ^ ve.rotrSL(d, g, 18) ^ ve.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = ve.add5L(j, P, st, $v[A], $s[A]), G = ve.add5H(et, U, N, tt, Ev[A], Es[A]), x = et | 0, B = ve.rotrSH(r, s, 28) ^ ve.rotrBH(r, s, 34) ^ ve.rotrBH(r, s, 39), Y = ve.rotrSL(r, s, 28) ^ ve.rotrBL(r, s, 34) ^ ve.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = ve.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = ve.add3L(x, Y, ot);
      r = ve.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = ve.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ve.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = ve.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = ve.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = ve.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = ve.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = ve.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = ve.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    Es.fill(0), $s.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Iv = class extends _u {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Lv = class extends _u {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Cv = class extends _u {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Tv = Wi(() => new _u());
Wi(() => new Iv());
Wi(() => new Lv());
Wi(() => new Cv());
function lw(t) {
  return _a(t);
}
function Nv(t) {
  return Tv(t);
}
const Bv = 0;
Hn.hmacSha256Sync = (t, ...e) => {
  const n = Bu.create(_a, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Mv() {
  return ee(Hn.randomPrivateKey());
}
function _v(t) {
  const e = _a(_a(t));
  return Yx.encode(Oo(t, e).slice(0, t.length + 4));
}
function Pv(t, e) {
  return _v(Oo(new Uint8Array([t]), e.slice(0, 20)));
}
function uw(t, e = Bv) {
  const n = typeof t == "string" ? Ye(t) : t, r = rv(lw(n));
  return Pv(e, r);
}
function dw(t) {
  const e = vh(t);
  return ee(Gc(e.slice(0, 32), !0));
}
Hn.hmacSha256Sync = (t, ...e) => {
  const n = Bu.create(_a, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var ru;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(ru || (ru = {}));
async function Hv(t, e, n) {
  return await (await ow()).encrypt("aes-256-cbc", e, t, n);
}
async function Uv(t, e, n) {
  return await (await ow()).decrypt("aes-256-cbc", e, t, n);
}
function fw(t, e) {
  return Bu(_a, t, e);
}
function Ov(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function hw(t) {
  const e = Nv(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function Dv(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function Fv(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: ru.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: ru.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !Dv(t))
    return e;
  try {
    return Ne.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function jv(t, e, n, r) {
  const s = Fv(t);
  if (!s.result)
    throw s;
  const o = Hn.randomPrivateKey(), i = Gc(o, !0);
  let c = Lh(o, t, !0);
  c = c.slice(1);
  const a = hw(c), u = Hn.randomBytes(16), h = await Hv(u, a.encryptionKey, e), d = Oo(u, i, h), g = fw(a.hmacKey, d);
  let b;
  if (!r || r === "hex")
    b = ee(h);
  else if (r === "base64")
    b = Tx(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ee(u),
    ephemeralPK: ee(i),
    cipherText: b,
    mac: ee(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function pw(t, e) {
  if (!e.ephemeralPK)
    throw new A0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = Lh(t, n, !0);
  r = r.slice(1);
  const s = hw(r), o = Ye(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Ye(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = Cx(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const c = Oo(o, Ye(n), i), a = fw(s.hmacKey, c), u = Ye(e.mac);
  if (!Ov(u, a))
    throw new A0("Decryption failed: failure in MAC check");
  const h = await Uv(o, s.encryptionKey, i);
  return e.wasString ? Vc(h) : h;
}
function Rv(t, e) {
  const n = typeof e == "string" ? qi(e) : e, r = dw(t), s = lw(n), o = Mu(s, t);
  return {
    signature: ee(o),
    publicKey: r
  };
}
async function zv(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = dw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? qi(t) : t, i = await jv(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = Rv(r, c), u = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(u);
  }
  return c;
}
function Vv(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return pw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var or = {}, Da = {}, yr = {};
Object.defineProperty(yr, "__esModule", { value: !0 });
yr.decode = yr.encode = yr.unescape = yr.escape = yr.pad = void 0;
const gw = Xc;
function Nh(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
yr.pad = Nh;
function yw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
yr.escape = yw;
function mw(t) {
  return Nh(t).replace(/-/g, "+").replace(/_/g, "/");
}
yr.unescape = mw;
function Gv(t) {
  return yw((0, gw.fromByteArray)(new TextEncoder().encode(t)));
}
yr.encode = Gv;
function Xv(t) {
  return new TextDecoder().decode((0, gw.toByteArray)(Nh(mw(t))));
}
yr.decode = Xv;
var Pu = {}, Hu = {}, ww = {}, as = {}, Uu = {};
Object.defineProperty(Uu, "__esModule", { value: !0 });
Uu.crypto = void 0;
Uu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = u, t.clean = h, t.createView = d, t.rotr = g, t.rotl = b, t.byteSwap = v, t.byteSwap32 = m, t.bytesToHex = j, t.hexToBytes = P, t.asyncLoop = st, t.utf8ToBytes = et, t.bytesToUtf8 = G, t.toBytes = x, t.kdfInputToBytes = B, t.concatBytes = Y, t.checkOpts = O, t.createHasher = Q, t.createOptHasher = zt, t.createXOFer = Ut, t.randomBytes = Ft;
  const e = Uu;
  function n(T) {
    return T instanceof Uint8Array || ArrayBuffer.isView(T) && T.constructor.name === "Uint8Array";
  }
  function r(T) {
    if (!Number.isSafeInteger(T) || T < 0)
      throw new Error("positive integer expected, got " + T);
  }
  function s(T, ...M) {
    if (!n(T))
      throw new Error("Uint8Array expected");
    if (M.length > 0 && !M.includes(T.length))
      throw new Error("Uint8Array expected of length " + M + ", got length=" + T.length);
  }
  function o(T) {
    if (typeof T != "function" || typeof T.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(T.outputLen), r(T.blockLen);
  }
  function i(T, M = !0) {
    if (T.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (M && T.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(T, M) {
    s(T);
    const it = M.outputLen;
    if (T.length < it)
      throw new Error("digestInto() expects output buffer of length at least " + it);
  }
  function a(T) {
    return new Uint8Array(T.buffer, T.byteOffset, T.byteLength);
  }
  function u(T) {
    return new Uint32Array(T.buffer, T.byteOffset, Math.floor(T.byteLength / 4));
  }
  function h(...T) {
    for (let M = 0; M < T.length; M++)
      T[M].fill(0);
  }
  function d(T) {
    return new DataView(T.buffer, T.byteOffset, T.byteLength);
  }
  function g(T, M) {
    return T << 32 - M | T >>> M;
  }
  function b(T, M) {
    return T << M | T >>> 32 - M >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(T) {
    return T << 24 & 4278190080 | T << 8 & 16711680 | T >>> 8 & 65280 | T >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (T) => T : (T) => v(T), t.byteSwapIfBE = t.swap8IfBE;
  function m(T) {
    for (let M = 0; M < T.length; M++)
      T[M] = v(T[M]);
    return T;
  }
  t.swap32IfBE = t.isLE ? (T) => T : m;
  const L = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", U = /* @__PURE__ */ Array.from({ length: 256 }, (T, M) => M.toString(16).padStart(2, "0"));
  function j(T) {
    if (s(T), L)
      return T.toHex();
    let M = "";
    for (let it = 0; it < T.length; it++)
      M += U[T[it]];
    return M;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function N(T) {
    if (T >= A._0 && T <= A._9)
      return T - A._0;
    if (T >= A.A && T <= A.F)
      return T - (A.A - 10);
    if (T >= A.a && T <= A.f)
      return T - (A.a - 10);
  }
  function P(T) {
    if (typeof T != "string")
      throw new Error("hex string expected, got " + typeof T);
    if (L)
      return Uint8Array.fromHex(T);
    const M = T.length, it = M / 2;
    if (M % 2)
      throw new Error("hex string expected, got unpadded hex of length " + M);
    const bt = new Uint8Array(it);
    for (let Lt = 0, Ct = 0; Lt < it; Lt++, Ct += 2) {
      const pe = N(T.charCodeAt(Ct)), Yt = N(T.charCodeAt(Ct + 1));
      if (pe === void 0 || Yt === void 0) {
        const yt = T[Ct] + T[Ct + 1];
        throw new Error('hex string expected, got non-hex character "' + yt + '" at index ' + Ct);
      }
      bt[Lt] = pe * 16 + Yt;
    }
    return bt;
  }
  const tt = async () => {
  };
  t.nextTick = tt;
  async function st(T, M, it) {
    let bt = Date.now();
    for (let Lt = 0; Lt < T; Lt++) {
      it(Lt);
      const Ct = Date.now() - bt;
      Ct >= 0 && Ct < M || (await (0, t.nextTick)(), bt += Ct);
    }
  }
  function et(T) {
    if (typeof T != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(T));
  }
  function G(T) {
    return new TextDecoder().decode(T);
  }
  function x(T) {
    return typeof T == "string" && (T = et(T)), s(T), T;
  }
  function B(T) {
    return typeof T == "string" && (T = et(T)), s(T), T;
  }
  function Y(...T) {
    let M = 0;
    for (let bt = 0; bt < T.length; bt++) {
      const Lt = T[bt];
      s(Lt), M += Lt.length;
    }
    const it = new Uint8Array(M);
    for (let bt = 0, Lt = 0; bt < T.length; bt++) {
      const Ct = T[bt];
      it.set(Ct, Lt), Lt += Ct.length;
    }
    return it;
  }
  function O(T, M) {
    if (M !== void 0 && {}.toString.call(M) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(T, M);
  }
  class ot {
  }
  t.Hash = ot;
  function Q(T) {
    const M = (bt) => T().update(x(bt)).digest(), it = T();
    return M.outputLen = it.outputLen, M.blockLen = it.blockLen, M.create = () => T(), M;
  }
  function zt(T) {
    const M = (bt, Lt) => T(Lt).update(x(bt)).digest(), it = T({});
    return M.outputLen = it.outputLen, M.blockLen = it.blockLen, M.create = (bt) => T(bt), M;
  }
  function Ut(T) {
    const M = (bt, Lt) => T(Lt).update(x(bt)).digest(), it = T({});
    return M.outputLen = it.outputLen, M.blockLen = it.blockLen, M.create = (bt) => T(bt), M;
  }
  t.wrapConstructor = Q, t.wrapConstructorWithOpts = zt, t.wrapXOFConstructorWithOpts = Ut;
  function Ft(T = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(T));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(T));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(as);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = as;
  class n extends e.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(o);
      const c = (0, e.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, u = new Uint8Array(a);
      u.set(c.length > a ? o.create().update(c).digest() : c);
      for (let h = 0; h < u.length; h++)
        u[h] ^= 54;
      this.iHash.update(u), this.oHash = o.create();
      for (let h = 0; h < u.length; h++)
        u[h] ^= 106;
      this.oHash.update(u), (0, e.clean)(u);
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
      const { oHash: i, iHash: c, finished: a, destroyed: u, blockLen: h, outputLen: d } = this;
      return o = o, o.finished = a, o.destroyed = u, o.blockLen = h, o.outputLen = d, o.oHash = i._cloneInto(o.oHash), o.iHash = c._cloneInto(o.iHash), o;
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
})(ww);
var Vr = {}, fn = {}, mr = {};
Object.defineProperty(mr, "__esModule", { value: !0 });
mr.SHA512_IV = mr.SHA384_IV = mr.SHA224_IV = mr.SHA256_IV = mr.HashMD = void 0;
mr.setBigUint64 = bw;
mr.Chi = Kv;
mr.Maj = Yv;
const Io = as;
function bw(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
function Kv(t, e, n) {
  return t & e ^ ~t & n;
}
function Yv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let qv = class extends Io.Hash {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = (0, Io.createView)(this.buffer);
  }
  update(e) {
    (0, Io.aexists)(this), e = (0, Io.toBytes)(e), (0, Io.abytes)(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = (0, Io.createView)(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, Io.aexists)(this), (0, Io.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Io.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    bw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, Io.createView)(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
mr.HashMD = qv;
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
he.add = _w;
he.fromBig = Bh;
he.split = Sw;
const dl = /* @__PURE__ */ BigInt(2 ** 32 - 1), mf = /* @__PURE__ */ BigInt(32);
function Bh(t, e = !1) {
  return e ? { h: Number(t & dl), l: Number(t >> mf & dl) } : { h: Number(t >> mf & dl) | 0, l: Number(t & dl) | 0 };
}
function Sw(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: c } = Bh(t[o], e);
    [r[o], s[o]] = [i, c];
  }
  return [r, s];
}
const xw = (t, e) => BigInt(t >>> 0) << mf | BigInt(e >>> 0);
he.toBig = xw;
const vw = (t, e, n) => t >>> n;
he.shrSH = vw;
const kw = (t, e, n) => t << 32 - n | e >>> n;
he.shrSL = kw;
const Aw = (t, e, n) => t >>> n | e << 32 - n;
he.rotrSH = Aw;
const Ew = (t, e, n) => t << 32 - n | e >>> n;
he.rotrSL = Ew;
const $w = (t, e, n) => t << 64 - n | e >>> n - 32;
he.rotrBH = $w;
const Iw = (t, e, n) => t >>> n - 32 | e << 64 - n;
he.rotrBL = Iw;
const Lw = (t, e) => e;
he.rotr32H = Lw;
const Cw = (t, e) => t;
he.rotr32L = Cw;
const Tw = (t, e, n) => t << n | e >>> 32 - n;
he.rotlSH = Tw;
const Nw = (t, e, n) => e << n | t >>> 32 - n;
he.rotlSL = Nw;
const Bw = (t, e, n) => e << n - 32 | t >>> 64 - n;
he.rotlBH = Bw;
const Mw = (t, e, n) => t << n - 32 | e >>> 64 - n;
he.rotlBL = Mw;
function _w(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Pw = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
he.add3L = Pw;
const Hw = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
he.add3H = Hw;
const Uw = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
he.add4L = Uw;
const Ow = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
he.add4H = Ow;
const Dw = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
he.add5L = Dw;
const Fw = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
he.add5H = Fw;
const Wv = {
  fromBig: Bh,
  split: Sw,
  toBig: xw,
  shrSH: vw,
  shrSL: kw,
  rotrSH: Aw,
  rotrSL: Ew,
  rotrBH: $w,
  rotrBL: Iw,
  rotr32H: Lw,
  rotr32L: Cw,
  rotlSH: Tw,
  rotlSL: Nw,
  rotlBH: Bw,
  rotlBL: Mw,
  add: _w,
  add3L: Pw,
  add3H: Hw,
  add4L: Uw,
  add4H: Ow,
  add5H: Fw,
  add5L: Dw
};
he.default = Wv;
Object.defineProperty(fn, "__esModule", { value: !0 });
fn.sha512_224 = fn.sha512_256 = fn.sha384 = fn.sha512 = fn.sha224 = fn.sha256 = fn.SHA512_256 = fn.SHA512_224 = fn.SHA384 = fn.SHA512 = fn.SHA224 = fn.SHA256 = void 0;
const te = mr, ke = he, Vn = as, Zv = /* @__PURE__ */ Uint32Array.from([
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
]), Is = /* @__PURE__ */ new Uint32Array(64);
let Mh = class extends te.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = te.SHA256_IV[0] | 0, this.B = te.SHA256_IV[1] | 0, this.C = te.SHA256_IV[2] | 0, this.D = te.SHA256_IV[3] | 0, this.E = te.SHA256_IV[4] | 0, this.F = te.SHA256_IV[5] | 0, this.G = te.SHA256_IV[6] | 0, this.H = te.SHA256_IV[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      Is[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Is[d - 15], b = Is[d - 2], v = (0, Vn.rotr)(g, 7) ^ (0, Vn.rotr)(g, 18) ^ g >>> 3, m = (0, Vn.rotr)(b, 17) ^ (0, Vn.rotr)(b, 19) ^ b >>> 10;
      Is[d] = m + Is[d - 7] + v + Is[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = (0, Vn.rotr)(c, 6) ^ (0, Vn.rotr)(c, 11) ^ (0, Vn.rotr)(c, 25), b = h + g + (0, te.Chi)(c, a, u) + Zv[d] + Is[d] | 0, m = ((0, Vn.rotr)(r, 2) ^ (0, Vn.rotr)(r, 13) ^ (0, Vn.rotr)(r, 22)) + (0, te.Maj)(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    (0, Vn.clean)(Is);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Vn.clean)(this.buffer);
  }
};
fn.SHA256 = Mh;
let jw = class extends Mh {
  constructor() {
    super(28), this.A = te.SHA224_IV[0] | 0, this.B = te.SHA224_IV[1] | 0, this.C = te.SHA224_IV[2] | 0, this.D = te.SHA224_IV[3] | 0, this.E = te.SHA224_IV[4] | 0, this.F = te.SHA224_IV[5] | 0, this.G = te.SHA224_IV[6] | 0, this.H = te.SHA224_IV[7] | 0;
  }
};
fn.SHA224 = jw;
const Rw = ke.split([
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
].map((t) => BigInt(t))), Jv = Rw[0], Qv = Rw[1], Ls = /* @__PURE__ */ new Uint32Array(80), Cs = /* @__PURE__ */ new Uint32Array(80);
let Kc = class extends te.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = te.SHA512_IV[0] | 0, this.Al = te.SHA512_IV[1] | 0, this.Bh = te.SHA512_IV[2] | 0, this.Bl = te.SHA512_IV[3] | 0, this.Ch = te.SHA512_IV[4] | 0, this.Cl = te.SHA512_IV[5] | 0, this.Dh = te.SHA512_IV[6] | 0, this.Dl = te.SHA512_IV[7] | 0, this.Eh = te.SHA512_IV[8] | 0, this.El = te.SHA512_IV[9] | 0, this.Fh = te.SHA512_IV[10] | 0, this.Fl = te.SHA512_IV[11] | 0, this.Gh = te.SHA512_IV[12] | 0, this.Gl = te.SHA512_IV[13] | 0, this.Hh = te.SHA512_IV[14] | 0, this.Hl = te.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ls[A] = e.getUint32(n), Cs[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Ls[A - 15] | 0, P = Cs[A - 15] | 0, tt = ke.rotrSH(N, P, 1) ^ ke.rotrSH(N, P, 8) ^ ke.shrSH(N, P, 7), st = ke.rotrSL(N, P, 1) ^ ke.rotrSL(N, P, 8) ^ ke.shrSL(N, P, 7), et = Ls[A - 2] | 0, G = Cs[A - 2] | 0, x = ke.rotrSH(et, G, 19) ^ ke.rotrBH(et, G, 61) ^ ke.shrSH(et, G, 6), B = ke.rotrSL(et, G, 19) ^ ke.rotrBL(et, G, 61) ^ ke.shrSL(et, G, 6), Y = ke.add4L(st, B, Cs[A - 7], Cs[A - 16]), O = ke.add4H(Y, tt, x, Ls[A - 7], Ls[A - 16]);
      Ls[A] = O | 0, Cs[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = ke.rotrSH(d, g, 14) ^ ke.rotrSH(d, g, 18) ^ ke.rotrBH(d, g, 41), P = ke.rotrSL(d, g, 14) ^ ke.rotrSL(d, g, 18) ^ ke.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = ke.add5L(j, P, st, Qv[A], Cs[A]), G = ke.add5H(et, U, N, tt, Jv[A], Ls[A]), x = et | 0, B = ke.rotrSH(r, s, 28) ^ ke.rotrBH(r, s, 34) ^ ke.rotrBH(r, s, 39), Y = ke.rotrSL(r, s, 28) ^ ke.rotrBL(r, s, 34) ^ ke.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = ke.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = ke.add3L(x, Y, ot);
      r = ke.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = ke.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ke.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = ke.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = ke.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = ke.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = ke.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = ke.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = ke.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    (0, Vn.clean)(Ls, Cs);
  }
  destroy() {
    (0, Vn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
fn.SHA512 = Kc;
let zw = class extends Kc {
  constructor() {
    super(48), this.Ah = te.SHA384_IV[0] | 0, this.Al = te.SHA384_IV[1] | 0, this.Bh = te.SHA384_IV[2] | 0, this.Bl = te.SHA384_IV[3] | 0, this.Ch = te.SHA384_IV[4] | 0, this.Cl = te.SHA384_IV[5] | 0, this.Dh = te.SHA384_IV[6] | 0, this.Dl = te.SHA384_IV[7] | 0, this.Eh = te.SHA384_IV[8] | 0, this.El = te.SHA384_IV[9] | 0, this.Fh = te.SHA384_IV[10] | 0, this.Fl = te.SHA384_IV[11] | 0, this.Gh = te.SHA384_IV[12] | 0, this.Gl = te.SHA384_IV[13] | 0, this.Hh = te.SHA384_IV[14] | 0, this.Hl = te.SHA384_IV[15] | 0;
  }
};
fn.SHA384 = zw;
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
let Vw = class extends Kc {
  constructor() {
    super(28), this.Ah = ir[0] | 0, this.Al = ir[1] | 0, this.Bh = ir[2] | 0, this.Bl = ir[3] | 0, this.Ch = ir[4] | 0, this.Cl = ir[5] | 0, this.Dh = ir[6] | 0, this.Dl = ir[7] | 0, this.Eh = ir[8] | 0, this.El = ir[9] | 0, this.Fh = ir[10] | 0, this.Fl = ir[11] | 0, this.Gh = ir[12] | 0, this.Gl = ir[13] | 0, this.Hh = ir[14] | 0, this.Hl = ir[15] | 0;
  }
};
fn.SHA512_224 = Vw;
let Gw = class extends Kc {
  constructor() {
    super(32), this.Ah = ar[0] | 0, this.Al = ar[1] | 0, this.Bh = ar[2] | 0, this.Bl = ar[3] | 0, this.Ch = ar[4] | 0, this.Cl = ar[5] | 0, this.Dh = ar[6] | 0, this.Dl = ar[7] | 0, this.Eh = ar[8] | 0, this.El = ar[9] | 0, this.Fh = ar[10] | 0, this.Fl = ar[11] | 0, this.Gh = ar[12] | 0, this.Gl = ar[13] | 0, this.Hh = ar[14] | 0, this.Hl = ar[15] | 0;
  }
};
fn.SHA512_256 = Gw;
fn.sha256 = (0, Vn.createHasher)(() => new Mh());
fn.sha224 = (0, Vn.createHasher)(() => new jw());
fn.sha512 = (0, Vn.createHasher)(() => new Kc());
fn.sha384 = (0, Vn.createHasher)(() => new zw());
fn.sha512_256 = (0, Vn.createHasher)(() => new Gw());
fn.sha512_224 = (0, Vn.createHasher)(() => new Vw());
Object.defineProperty(Vr, "__esModule", { value: !0 });
Vr.sha224 = Vr.SHA224 = Vr.sha256 = Vr.SHA256 = void 0;
const Ou = fn;
Vr.SHA256 = Ou.SHA256;
Vr.sha256 = Ou.sha256;
Vr.SHA224 = Ou.SHA224;
Vr.sha224 = Ou.sha224;
const tk = /* @__PURE__ */ Cm(Lx);
var Fa = {};
Object.defineProperty(Fa, "__esModule", { value: !0 });
Fa.joseToDer = Fa.derToJose = void 0;
const Xw = Xc, Kw = yr;
function xd(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const ek = {
  ES256: xd(256),
  ES384: xd(384),
  ES512: xd(521)
};
function Yw(t) {
  const e = ek[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const ou = 128, qw = 0, nk = 32, rk = 16, ok = 2, Ww = rk | nk | qw << 6, su = ok | qw << 6;
function Zw(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Xw.toByteArray)((0, Kw.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function sk(t, e) {
  const n = Zw(t), r = Yw(e), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Ww)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (ou | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== su)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (o - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${o - i - 2}" available`);
  if (s < a)
    throw new Error(`"r" specified length of "${a}", max of "${s}" is acceptable`);
  const u = i;
  if (i += a, n[i++] !== su)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (o - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${o - i}"`);
  if (s < h)
    throw new Error(`"s" specified length of "${h}", max of "${s}" is acceptable`);
  const d = i;
  if (i += h, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - a, b = r - h, v = new Uint8Array(g + a + b + h);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(u + Math.max(-g, 0), u + a), i), i = r;
  for (const m = i; i < m + b; ++i)
    v[i] = 0;
  return v.set(n.subarray(d + Math.max(-b, 0), d + h), i), (0, Kw.escape)((0, Xw.fromByteArray)(v));
}
Fa.derToJose = sk;
function U0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= ou && --r, r;
}
function ik(t, e) {
  t = Zw(t);
  const n = Yw(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = U0(t, 0, n), o = U0(t, n, t.length), i = n - s, c = n - o, a = 2 + i + 1 + 1 + c, u = a < ou, h = new Uint8Array((u ? 2 : 3) + a);
  let d = 0;
  return h[d++] = Ww, u ? h[d++] = a : (h[d++] = ou | 1, h[d++] = a & 255), h[d++] = su, h[d++] = i, s < 0 ? (h[d++] = 0, h.set(t.subarray(0, n), d), d += n) : (h.set(t.subarray(s, n), d), d += n - s), h[d++] = su, h[d++] = c, o < 0 ? (h[d++] = 0, h.set(t.subarray(n), d)) : h.set(t.subarray(n + o), d), h;
}
Fa.joseToDer = ik;
var os = {};
Object.defineProperty(os, "__esModule", { value: !0 });
os.InvalidTokenError = os.MissingParametersError = void 0;
class ak extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
os.MissingParametersError = ak;
class ck extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
os.InvalidTokenError = ck;
Object.defineProperty(Hu, "__esModule", { value: !0 });
Hu.SECP256K1Client = void 0;
const lk = ww, uk = Vr, Vl = tk, O0 = Fa, D0 = os, F0 = as;
Vl.utils.hmacSha256Sync = (t, ...e) => {
  const n = lk.hmac.create(uk.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Jw {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, F0.bytesToHex)(Vl.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new D0.MissingParametersError("a signing input hash and private key are all required");
    const s = Vl.signSync(e, n.slice(0, 64), {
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
    return Vl.verify(n, e, r, { strict: !1 });
  }
}
Hu.SECP256K1Client = Jw;
Jw.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = Hu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(Pu);
var Oi = {};
const dk = /* @__PURE__ */ Cm(zm);
var fk = br && br.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        u(r.next(h));
      } catch (d) {
        i(d);
      }
    }
    function a(h) {
      try {
        u(r.throw(h));
      } catch (d) {
        i(d);
      }
    }
    function u(h) {
      h.done ? o(h.value) : s(h.value).then(c, a);
    }
    u((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Oi, "__esModule", { value: !0 });
Oi.hashSha256Async = Oi.hashSha256 = void 0;
const hk = Vr;
function Qw(t) {
  return (0, hk.sha256)(t);
}
Oi.hashSha256 = Qw;
function pk(t) {
  return fk(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = dk;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Qw(t));
    }
  });
}
Oi.hashSha256Async = pk;
var gk = br && br.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        u(r.next(h));
      } catch (d) {
        i(d);
      }
    }
    function a(h) {
      try {
        u(r.throw(h));
      } catch (d) {
        i(d);
      }
    }
    function u(h) {
      h.done ? o(h.value) : s(h.value).then(c, a);
    }
    u((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Da, "__esModule", { value: !0 });
Da.TokenSigner = Da.createUnsecuredToken = void 0;
const wf = yr, j0 = Pu, yk = os, R0 = Oi;
function bf(t, e) {
  const n = [], r = wf.encode(JSON.stringify(e));
  n.push(r);
  const s = wf.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function mk(t) {
  return bf(t, { typ: "JWT", alg: "none" }) + ".";
}
Da.createUnsecuredToken = mk;
class wk {
  constructor(e, n) {
    if (!(e && n))
      throw new yk.MissingParametersError("a signing algorithm and private key are required");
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
    const s = this.header(r), o = bf(e, s), i = (0, R0.hashSha256)(o);
    return this.createWithSignedHash(e, n, s, o, i);
  }
  signAsync(e, n = !1, r = {}) {
    return gk(this, void 0, void 0, function* () {
      const s = this.header(r), o = bf(e, s), i = yield (0, R0.hashSha256Async)(o);
      return this.createWithSignedHash(e, n, s, o, i);
    });
  }
  createWithSignedHash(e, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [wf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [s, i].join(".");
  }
}
Da.TokenSigner = wk;
var Du = {};
Object.defineProperty(Du, "__esModule", { value: !0 });
Du.TokenVerifier = void 0;
const bk = yr, z0 = Pu, Sk = os, fl = Oi;
class xk {
  constructor(e, n) {
    if (!(e && n))
      throw new Sk.MissingParametersError("a signing algorithm and public key are required");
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
      return (0, fl.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, fl.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), bk.encode(e.payload)].join(".");
    let s = !0;
    const o = (i) => (e.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, fl.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, fl.hashSha256)(r);
      return o(i);
    }
  }
}
Du.TokenVerifier = xk;
var Fu = {};
Object.defineProperty(Fu, "__esModule", { value: !0 });
Fu.decodeToken = void 0;
const hl = yr;
function vk(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(hl.decode(e[0])), r = JSON.parse(hl.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = hl.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(hl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Fu.decodeToken = vk;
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
  Object.defineProperty(t, "__esModule", { value: !0 }), n(Da, t), n(Du, t), n(Fu, t), n(os, t), n(Pu, t);
})(or);
function kk(t) {
  return `did:btc-addr:${t}`;
}
function Ak(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new k0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new k0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function tb(t) {
  if (t)
    return Ak(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const Ek = "1.4.0";
function $k() {
  return Mv();
}
function Ik(t, e, n, r = Mm.slice(), s, o = TS().getTime(), i = {}) {
  const c = (b) => {
    const v = Sh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: BS(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: Ek,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), u = or.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [u];
  const h = uw(u);
  return a.iss = kk(h), new or.TokenSigner("ES256k", t).sign(a);
}
async function V0(t, e) {
  const n = Vc(Ye(e)), r = JSON.parse(n), s = await pw(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function Lk(t) {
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
function Ck(t) {
  const e = or.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = tb(e.iss);
  if (n.length === 1) {
    if (uw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Tk(t) {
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
function Nk(t) {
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
function Bk(t) {
  const e = [
    Nk(t),
    Tk(t),
    Lk(t),
    Ck(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const G0 = "1.0.0";
class ri {
  constructor(e) {
    this.version = G0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== G0)
      throw new df(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new ri(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class eb {
  constructor(e) {
    if (e) {
      const n = new ri(e);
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
class X0 extends eb {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new ri({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new _m("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new ri({})), !0;
  }
}
class K0 extends eb {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = IS, !localStorage.getItem(this.key)) {
      const r = new ri({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new _m("No session data was found in localStorage");
    const n = JSON.parse(e);
    return ri.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new ri({})), !0;
  }
}
var Bc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Bc || (Bc = {}));
var iu;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(iu || (iu = {}));
Bc.Mainnet;
var ns;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(ns || (ns = {}));
var Po;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Po || (Po = {}));
ns.Mainnet;
const nb = {
  chainId: Bc.Mainnet,
  transactionVersion: ns.Mainnet,
  peerNetworkId: iu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Po.MainnetSingleSig,
    multiSig: Po.MainnetMultiSig
  },
  client: { baseUrl: Pm }
}, Sf = {
  chainId: Bc.Testnet,
  transactionVersion: ns.Testnet,
  peerNetworkId: iu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Po.TestnetSingleSig,
    multiSig: Po.TestnetMultiSig
  },
  client: { baseUrl: Hm }
}, Gl = {
  ...Sf,
  addressVersion: { ...Sf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Um }
}, Mk = {
  ...Gl,
  addressVersion: { ...Gl.addressVersion },
  client: { ...Gl.client }
};
function _k(t) {
  switch (t) {
    case "mainnet":
      return nb;
    case "testnet":
      return Sf;
    case "devnet":
      return Gl;
    case "mocknet":
      return Mk;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function rb(t) {
  return typeof t == "string" ? _k(t) : t;
}
var Y0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Y0 || (Y0 = {}));
var q0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(q0 || (q0 = {}));
var fo;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(fo || (fo = {}));
const vd = ["onChainOnly", "offChainOnly", "any"];
vd[0] + "", fo.OnChainOnly, vd[1] + "", fo.OffChainOnly, vd[2] + "", fo.Any, fo.OnChainOnly + "", fo.OnChainOnly, fo.OffChainOnly + "", fo.OffChainOnly, fo.Any + "", fo.Any;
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
var ts;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ts || (ts = {}));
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
function xf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Pk(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function ob(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Hk(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  xf(t.outputLen), xf(t.blockLen);
}
function Uk(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Ok(t, e) {
  ob(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ei = {
  number: xf,
  bool: Pk,
  bytes: ob,
  hash: Hk,
  exists: Uk,
  output: Ok
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const kd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Lo = (t, e) => t << 32 - e | t >>> e, Dk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Dk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Fk(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function _h(t) {
  if (typeof t == "string" && (t = Fk(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let sb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Zi(t) {
  const e = (r) => t().update(_h(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let ib = class extends sb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ei.hash(e);
    const r = _h(n);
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
const ab = (t, e, n) => new ib(t, e).update(n).digest();
ab.create = (t, e) => new ib(t, e);
function jk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
let Ph = class extends sb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = kd(this.buffer);
  }
  update(e) {
    Ei.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = _h(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = kd(e);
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
    for (let d = i; d < s; d++)
      n[d] = 0;
    jk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = kd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const Rk = (t, e, n) => t & e ^ ~t & n, zk = (t, e, n) => t & e ^ t & n ^ e & n, Vk = new Uint32Array([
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
]), Ts = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ns = new Uint32Array(64);
let cb = class extends Ph {
  constructor() {
    super(64, 32, 8, !1), this.A = Ts[0] | 0, this.B = Ts[1] | 0, this.C = Ts[2] | 0, this.D = Ts[3] | 0, this.E = Ts[4] | 0, this.F = Ts[5] | 0, this.G = Ts[6] | 0, this.H = Ts[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      Ns[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ns[d - 15], b = Ns[d - 2], v = Lo(g, 7) ^ Lo(g, 18) ^ g >>> 3, m = Lo(b, 17) ^ Lo(b, 19) ^ b >>> 10;
      Ns[d] = m + Ns[d - 7] + v + Ns[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = Lo(c, 6) ^ Lo(c, 11) ^ Lo(c, 25), b = h + g + Rk(c, a, u) + Vk[d] + Ns[d] | 0, m = (Lo(r, 2) ^ Lo(r, 13) ^ Lo(r, 22)) + zk(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    Ns.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Gk = class extends cb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const lb = Zi(() => new cb());
Zi(() => new Gk());
var Ji = {}, Hh = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = as;
  t.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let a = [], u = 0;
    for (let b = i.length - 1; b >= 0; b--)
      if (u < 4) {
        const v = n.indexOf(i[b]) >> u;
        let m = 0;
        b !== 0 && (m = n.indexOf(i[b - 1]));
        const L = 1 + u, U = m % (1 << L) << 5 - L, j = t.c32[v + U];
        u = L, a.unshift(j);
      } else
        u = 0;
    let h = 0;
    for (let b = 0; b < a.length && a[b] === "0"; b++)
      h++;
    a = a.slice(h);
    const d = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), g = d ? d[0].length : 0;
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
    const a = i.match(`^${t.c32[0]}*`), u = a ? a[0].length : 0;
    let h = [], d = 0, g = 0;
    for (let m = i.length - 1; m >= 0; m--) {
      g === 4 && (h.unshift(n[d]), g = 0, d = 0);
      const U = (t.c32.indexOf(i[m]) << g) + d, j = n[U % 16];
      if (g += 1, d = U >> 4, d > 1 << g)
        throw new Error("Panic error in decoding.");
      h.unshift(j);
    }
    h.unshift(n[d]), h.length % 2 === 1 && h.unshift("0");
    let b = 0;
    for (let m = 0; m < h.length && h[m] === "0"; m++)
      b++;
    h = h.slice(b - b % 2);
    let v = h.join("");
    for (let m = 0; m < u; m++)
      v = `00${v}`;
    if (c) {
      const m = c * 2 - v.length;
      for (let L = 0; L < m; L += 2)
        v = `00${v}`;
    }
    return v;
  }
  t.c32decode = o;
})(Hh);
var Di = {};
Object.defineProperty(Di, "__esModule", { value: !0 });
Di.c32checkDecode = Di.c32checkEncode = void 0;
const cg = Vr, lg = as, Ec = Hh;
function ub(t) {
  const e = (0, cg.sha256)((0, cg.sha256)((0, lg.hexToBytes)(t)));
  return (0, lg.bytesToHex)(e.slice(0, 4));
}
function Xk(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = ub(`${n}${e}`), s = (0, Ec.c32encode)(`${e}${r}`);
  return `${Ec.c32[t]}${s}`;
}
Di.c32checkEncode = Xk;
function Kk(t) {
  t = (0, Ec.c32normalize)(t);
  const e = (0, Ec.c32decode)(t.slice(1)), n = t[0], r = Ec.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), ub(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Di.c32checkDecode = Kk;
var db = {}, ja = {};
Object.defineProperty(ja, "__esModule", { value: !0 });
ja.decode = ja.encode = void 0;
const au = Vr, ug = as, fb = sw, hb = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Yk(t, e = "00") {
  const n = typeof t == "string" ? (0, ug.hexToBytes)(t) : t, r = typeof e == "string" ? (0, ug.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, au.sha256)((0, au.sha256)(new Uint8Array([...r, ...n])));
  return fb(hb).encode([...r, ...n, ...s.slice(0, 4)]);
}
ja.encode = Yk;
function qk(t) {
  const e = fb(hb).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, au.sha256)((0, au.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
ja.decode = qk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Di, n = ja, r = as;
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
  function i(h, d) {
    if (!d.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, e.c32checkEncode)(h, d)}`;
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
  function a(h, d = -1) {
    const g = n.decode(h), b = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let m;
    return d < 0 ? (m = v, s[v] !== void 0 && (m = s[v])) : m = d, i(m, b);
  }
  t.b58ToC32 = a;
  function u(h, d = -1) {
    const g = c(h), b = g[0], v = g[1];
    let m;
    d < 0 ? (m = b, o[b] !== void 0 && (m = o[b])) : m = d;
    let L = m.toString(16);
    return L.length === 1 && (L = `0${L}`), n.encode(v, L);
  }
  t.c32ToB58 = u;
})(db);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = Hh;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = Di;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = db;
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
})(Ji);
function Wk(t, e) {
  switch (e = rb(e ?? nb), t) {
    case ts.P2PKH:
      switch (e.transactionVersion) {
        case ns.Mainnet:
          return Po.MainnetSingleSig;
        case ns.Testnet:
          return Po.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case ts.P2SH:
    case ts.P2SHNonSequential:
    case ts.P2WPKH:
    case ts.P2WSH:
    case ts.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case ns.Mainnet:
          return Po.MainnetMultiSig;
        case ns.Testnet:
          return Po.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const Zk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), pb = Uint8Array.from({ length: 16 }, (t, e) => e), Jk = pb.map((t) => (9 * t + 5) % 16);
let Uh = [pb], Oh = [Jk];
for (let t = 0; t < 4; t++)
  for (let e of [Uh, Oh])
    e.push(e[t].map((n) => Zk[n]));
const gb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Qk = Uh.map((t, e) => t.map((n) => gb[e][n])), tA = Oh.map((t, e) => t.map((n) => gb[e][n])), eA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), nA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), pl = (t, e) => t << e | t >>> 32 - e;
function dg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const gl = new Uint32Array(16);
let rA = class extends Ph {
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
      gl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, h = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, m = eA[b], L = nA[b], U = Uh[b], j = Oh[b], A = Qk[b], N = tA[b];
      for (let P = 0; P < 16; P++) {
        const tt = pl(r + dg(b, o, c, u) + gl[U[P]] + m, A[P]) + d | 0;
        r = d, d = u, u = pl(c, 10) | 0, c = o, o = tt;
      }
      for (let P = 0; P < 16; P++) {
        const tt = pl(s + dg(v, i, a, h) + gl[j[P]] + L, N[P]) + g | 0;
        s = g, g = h, h = pl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    gl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const oA = Zi(() => new rA()), yl = BigInt(2 ** 32 - 1), vf = BigInt(32);
function yb(t, e = !1) {
  return e ? { h: Number(t & yl), l: Number(t >> vf & yl) } : { h: Number(t >> vf & yl) | 0, l: Number(t & yl) | 0 };
}
function sA(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = yb(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const iA = (t, e) => BigInt(t >>> 0) << vf | BigInt(e >>> 0), aA = (t, e, n) => t >>> n, cA = (t, e, n) => t << 32 - n | e >>> n, lA = (t, e, n) => t >>> n | e << 32 - n, uA = (t, e, n) => t << 32 - n | e >>> n, dA = (t, e, n) => t << 64 - n | e >>> n - 32, fA = (t, e, n) => t >>> n - 32 | e << 64 - n, hA = (t, e) => e, pA = (t, e) => t, gA = (t, e, n) => t << n | e >>> 32 - n, yA = (t, e, n) => e << n | t >>> 32 - n, mA = (t, e, n) => e << n - 32 | t >>> 64 - n, wA = (t, e, n) => t << n - 32 | e >>> 64 - n;
function bA(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const SA = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), xA = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, vA = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), kA = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, AA = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), EA = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ae = {
  fromBig: yb,
  split: sA,
  toBig: iA,
  shrSH: aA,
  shrSL: cA,
  rotrSH: lA,
  rotrSL: uA,
  rotrBH: dA,
  rotrBL: fA,
  rotr32H: hA,
  rotr32L: pA,
  rotlSH: gA,
  rotlSL: yA,
  rotlBH: mA,
  rotlBL: wA,
  add: bA,
  add3L: SA,
  add3H: xA,
  add4L: vA,
  add4H: kA,
  add5H: EA,
  add5L: AA
}, [$A, IA] = Ae.split([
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
].map((t) => BigInt(t))), Bs = new Uint32Array(80), Ms = new Uint32Array(80);
let ju = class extends Ph {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Bs[A] = e.getUint32(n), Ms[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Bs[A - 15] | 0, P = Ms[A - 15] | 0, tt = Ae.rotrSH(N, P, 1) ^ Ae.rotrSH(N, P, 8) ^ Ae.shrSH(N, P, 7), st = Ae.rotrSL(N, P, 1) ^ Ae.rotrSL(N, P, 8) ^ Ae.shrSL(N, P, 7), et = Bs[A - 2] | 0, G = Ms[A - 2] | 0, x = Ae.rotrSH(et, G, 19) ^ Ae.rotrBH(et, G, 61) ^ Ae.shrSH(et, G, 6), B = Ae.rotrSL(et, G, 19) ^ Ae.rotrBL(et, G, 61) ^ Ae.shrSL(et, G, 6), Y = Ae.add4L(st, B, Ms[A - 7], Ms[A - 16]), O = Ae.add4H(Y, tt, x, Bs[A - 7], Bs[A - 16]);
      Bs[A] = O | 0, Ms[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = Ae.rotrSH(d, g, 14) ^ Ae.rotrSH(d, g, 18) ^ Ae.rotrBH(d, g, 41), P = Ae.rotrSL(d, g, 14) ^ Ae.rotrSL(d, g, 18) ^ Ae.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = Ae.add5L(j, P, st, IA[A], Ms[A]), G = Ae.add5H(et, U, N, tt, $A[A], Bs[A]), x = et | 0, B = Ae.rotrSH(r, s, 28) ^ Ae.rotrBH(r, s, 34) ^ Ae.rotrBH(r, s, 39), Y = Ae.rotrSL(r, s, 28) ^ Ae.rotrBL(r, s, 34) ^ Ae.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = Ae.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ae.add3L(x, Y, ot);
      r = Ae.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = Ae.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ae.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ae.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = Ae.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = Ae.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = Ae.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = Ae.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = Ae.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    Bs.fill(0), Ms.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, LA = class extends ju {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, CA = class extends ju {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, TA = class extends ju {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Zi(() => new ju());
Zi(() => new LA());
Zi(() => new CA());
Zi(() => new TA());
var cu = { exports: {} };
cu.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", u = "[object Error]", h = "[object Function]", d = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", v = "[object Object]", m = "[object Promise]", L = "[object RegExp]", U = "[object Set]", j = "[object String]", A = "[object Symbol]", N = "[object WeakMap]", P = "[object ArrayBuffer]", tt = "[object DataView]", st = "[object Float32Array]", et = "[object Float64Array]", G = "[object Int8Array]", x = "[object Int16Array]", B = "[object Int32Array]", Y = "[object Uint8Array]", O = "[object Uint8ClampedArray]", ot = "[object Uint16Array]", Q = "[object Uint32Array]", zt = /[\\^$.*+?()[\]{}|]/g, Ut = /\w*$/, Ft = /^\[object .+?Constructor\]$/, T = /^(?:0|[1-9]\d*)$/, M = {};
  M[o] = M[i] = M[P] = M[tt] = M[c] = M[a] = M[st] = M[et] = M[G] = M[x] = M[B] = M[g] = M[b] = M[v] = M[L] = M[U] = M[j] = M[A] = M[Y] = M[O] = M[ot] = M[Q] = !0, M[u] = M[h] = M[N] = !1;
  var it = typeof br == "object" && br && br.Object === Object && br, bt = typeof self == "object" && self && self.Object === Object && self, Lt = it || bt || Function("return this")(), Ct = e && !e.nodeType && e, pe = Ct && !0 && t && !t.nodeType && t, Yt = pe && pe.exports === Ct;
  function yt(y, I) {
    return y.set(I[0], I[1]), y;
  }
  function mt(y, I) {
    return y.add(I), y;
  }
  function ge(y, I) {
    for (var V = -1, R = y ? y.length : 0; ++V < R && I(y[V], V, y) !== !1; )
      ;
    return y;
  }
  function z(y, I) {
    for (var V = -1, R = I.length, kt = y.length; ++V < R; )
      y[kt + V] = I[V];
    return y;
  }
  function k(y, I, V, R) {
    for (var kt = -1, dt = y ? y.length : 0; ++kt < dt; )
      V = I(V, y[kt], kt, y);
    return V;
  }
  function D(y, I) {
    for (var V = -1, R = Array(y); ++V < y; )
      R[V] = I(V);
    return R;
  }
  function H(y, I) {
    return y == null ? void 0 : y[I];
  }
  function W(y) {
    var I = !1;
    if (y != null && typeof y.toString != "function")
      try {
        I = !!(y + "");
      } catch {
      }
    return I;
  }
  function Z(y) {
    var I = -1, V = Array(y.size);
    return y.forEach(function(R, kt) {
      V[++I] = [kt, R];
    }), V;
  }
  function St(y, I) {
    return function(V) {
      return y(I(V));
    };
  }
  function At(y) {
    var I = -1, V = Array(y.size);
    return y.forEach(function(R) {
      V[++I] = R;
    }), V;
  }
  var ct = Array.prototype, nt = Function.prototype, Ot = Object.prototype, Zt = Lt["__core-js_shared__"], ze = function() {
    var y = /[^.]+$/.exec(Zt && Zt.keys && Zt.keys.IE_PROTO || "");
    return y ? "Symbol(src)_1." + y : "";
  }(), re = nt.toString, Se = Ot.hasOwnProperty, ue = Ot.toString, ce = RegExp(
    "^" + re.call(Se).replace(zt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), le = Yt ? Lt.Buffer : void 0, en = Lt.Symbol, nn = Lt.Uint8Array, er = St(Object.getPrototypeOf, Object), Wt = Object.create, $ = Ot.propertyIsEnumerable, _ = ct.splice, J = Object.getOwnPropertySymbols, at = le ? le.isBuffer : void 0, wt = St(Object.keys, Object), Dt = Jr(Lt, "DataView"), _t = Jr(Lt, "Map"), se = Jr(Lt, "Promise"), Xt = Jr(Lt, "Set"), ut = Jr(Lt, "WeakMap"), Ve = Jr(Object, "create"), Xe = Qr(Dt), Qe = Qr(_t), E = Qr(se), K = Qr(Xt), rt = Qr(ut), q = en ? en.prototype : void 0, lt = q ? q.valueOf : void 0;
  function gt(y) {
    var I = -1, V = y ? y.length : 0;
    for (this.clear(); ++I < V; ) {
      var R = y[I];
      this.set(R[0], R[1]);
    }
  }
  function qt() {
    this.__data__ = Ve ? Ve(null) : {};
  }
  function jt(y) {
    return this.has(y) && delete this.__data__[y];
  }
  function oe(y) {
    var I = this.__data__;
    if (Ve) {
      var V = I[y];
      return V === r ? void 0 : V;
    }
    return Se.call(I, y) ? I[y] : void 0;
  }
  function ie(y) {
    var I = this.__data__;
    return Ve ? I[y] !== void 0 : Se.call(I, y);
  }
  function ye(y, I) {
    var V = this.__data__;
    return V[y] = Ve && I === void 0 ? r : I, this;
  }
  gt.prototype.clear = qt, gt.prototype.delete = jt, gt.prototype.get = oe, gt.prototype.has = ie, gt.prototype.set = ye;
  function Be(y) {
    var I = -1, V = y ? y.length : 0;
    for (this.clear(); ++I < V; ) {
      var R = y[I];
      this.set(R[0], R[1]);
    }
  }
  function De() {
    this.__data__ = [];
  }
  function Oe(y) {
    var I = this.__data__, V = Un(I, y);
    if (V < 0)
      return !1;
    var R = I.length - 1;
    return V == R ? I.pop() : _.call(I, V, 1), !0;
  }
  function yn(y) {
    var I = this.__data__, V = Un(I, y);
    return V < 0 ? void 0 : I[V][1];
  }
  function Ln(y) {
    return Un(this.__data__, y) > -1;
  }
  function jn(y, I) {
    var V = this.__data__, R = Un(V, y);
    return R < 0 ? V.push([y, I]) : V[R][1] = I, this;
  }
  Be.prototype.clear = De, Be.prototype.delete = Oe, Be.prototype.get = yn, Be.prototype.has = Ln, Be.prototype.set = jn;
  function pn(y) {
    var I = -1, V = y ? y.length : 0;
    for (this.clear(); ++I < V; ) {
      var R = y[I];
      this.set(R[0], R[1]);
    }
  }
  function zo() {
    this.__data__ = {
      hash: new gt(),
      map: new (_t || Be)(),
      string: new gt()
    };
  }
  function Nr(y) {
    return vo(this, y).delete(y);
  }
  function di(y) {
    return vo(this, y).get(y);
  }
  function Br(y) {
    return vo(this, y).has(y);
  }
  function rc(y, I) {
    return vo(this, y).set(y, I), this;
  }
  pn.prototype.clear = zo, pn.prototype.delete = Nr, pn.prototype.get = di, pn.prototype.has = Br, pn.prototype.set = rc;
  function xr(y) {
    this.__data__ = new Be(y);
  }
  function _e() {
    this.__data__ = new Be();
  }
  function xn(y) {
    return this.__data__.delete(y);
  }
  function ra(y) {
    return this.__data__.get(y);
  }
  function Mr(y) {
    return this.__data__.has(y);
  }
  function F(y, I) {
    var V = this.__data__;
    if (V instanceof Be) {
      var R = V.__data__;
      if (!_t || R.length < n - 1)
        return R.push([y, I]), this;
      V = this.__data__ = new pn(R);
    }
    return V.set(y, I), this;
  }
  xr.prototype.clear = _e, xr.prototype.delete = xn, xr.prototype.get = ra, xr.prototype.has = Mr, xr.prototype.set = F;
  function ne(y, I) {
    var V = fs(y) || Xo(y) ? D(y.length, String) : [], R = V.length, kt = !!R;
    for (var dt in y)
      Se.call(y, dt) && !(kt && (dt == "length" || aa(dt, R))) && V.push(dt);
    return V;
  }
  function Fe(y, I, V) {
    var R = y[I];
    (!(Se.call(y, I) && co(R, V)) || V === void 0 && !(I in y)) && (y[I] = V);
  }
  function Un(y, I) {
    for (var V = y.length; V--; )
      if (co(y[V][0], I))
        return V;
    return -1;
  }
  function ls(y, I) {
    return y && Zr(I, Eo(I), y);
  }
  function qr(y, I, V, R, kt, dt, Pt) {
    var Rt;
    if (R && (Rt = dt ? R(y, kt, dt, Pt) : R(y)), Rt !== void 0)
      return Rt;
    if (!Ao(y))
      return y;
    var me = fs(y);
    if (me) {
      if (Rt = hr(y), !I)
        return ds(y, Rt);
    } else {
      var we = On(y), vn = we == h || we == d;
      if (mi(y))
        return _r(y, I);
      if (we == v || we == o || vn && !dt) {
        if (W(y))
          return dt ? y : {};
        if (Rt = Vo(vn ? {} : y), !I)
          return vr(y, ls(Rt, y));
      } else {
        if (!M[we])
          return dt ? y : {};
        Rt = ko(y, we, qr, I);
      }
    }
    Pt || (Pt = new xr());
    var gn = Pt.get(y);
    if (gn)
      return gn;
    if (Pt.set(y, Rt), !me)
      var Hr = V ? xo(y) : Eo(y);
    return ge(Hr || y, function(Ko, Yo) {
      Hr && (Yo = Ko, Ko = y[Yo]), Fe(Rt, Yo, qr(Ko, I, V, R, Yo, y, Pt));
    }), Rt;
  }
  function oa(y) {
    return Ao(y) ? Wt(y) : {};
  }
  function oc(y, I, V) {
    var R = I(y);
    return fs(y) ? R : z(R, V(y));
  }
  function sa(y) {
    return ue.call(y);
  }
  function fi(y) {
    if (!Ao(y) || yi(y))
      return !1;
    var I = ps(y) || W(y) ? ce : Ft;
    return I.test(Qr(y));
  }
  function us(y) {
    if (!cn(y))
      return wt(y);
    var I = [];
    for (var V in Object(y))
      Se.call(y, V) && V != "constructor" && I.push(V);
    return I;
  }
  function _r(y, I) {
    if (I)
      return y.slice();
    var V = new y.constructor(y.length);
    return y.copy(V), V;
  }
  function Pr(y) {
    var I = new y.constructor(y.byteLength);
    return new nn(I).set(new nn(y)), I;
  }
  function Wr(y, I) {
    var V = I ? Pr(y.buffer) : y.buffer;
    return new y.constructor(V, y.byteOffset, y.byteLength);
  }
  function sc(y, I, V) {
    var R = I ? V(Z(y), !0) : Z(y);
    return k(R, yt, new y.constructor());
  }
  function Pe(y) {
    var I = new y.constructor(y.source, Ut.exec(y));
    return I.lastIndex = y.lastIndex, I;
  }
  function ia(y, I, V) {
    var R = I ? V(At(y), !0) : At(y);
    return k(R, mt, new y.constructor());
  }
  function hi(y) {
    return lt ? Object(lt.call(y)) : {};
  }
  function pi(y, I) {
    var V = I ? Pr(y.buffer) : y.buffer;
    return new y.constructor(V, y.byteOffset, y.length);
  }
  function ds(y, I) {
    var V = -1, R = y.length;
    for (I || (I = Array(R)); ++V < R; )
      I[V] = y[V];
    return I;
  }
  function Zr(y, I, V, R) {
    V || (V = {});
    for (var kt = -1, dt = I.length; ++kt < dt; ) {
      var Pt = I[kt], Rt = void 0;
      Fe(V, Pt, Rt === void 0 ? y[Pt] : Rt);
    }
    return V;
  }
  function vr(y, I) {
    return Zr(y, gi(y), I);
  }
  function xo(y) {
    return oc(y, Eo, gi);
  }
  function vo(y, I) {
    var V = y.__data__;
    return Go(I) ? V[typeof I == "string" ? "string" : "hash"] : V.map;
  }
  function Jr(y, I) {
    var V = H(y, I);
    return fi(V) ? V : void 0;
  }
  var gi = J ? St(J, Object) : S, On = sa;
  (Dt && On(new Dt(new ArrayBuffer(1))) != tt || _t && On(new _t()) != g || se && On(se.resolve()) != m || Xt && On(new Xt()) != U || ut && On(new ut()) != N) && (On = function(y) {
    var I = ue.call(y), V = I == v ? y.constructor : void 0, R = V ? Qr(V) : void 0;
    if (R)
      switch (R) {
        case Xe:
          return tt;
        case Qe:
          return g;
        case E:
          return m;
        case K:
          return U;
        case rt:
          return N;
      }
    return I;
  });
  function hr(y) {
    var I = y.length, V = y.constructor(I);
    return I && typeof y[0] == "string" && Se.call(y, "index") && (V.index = y.index, V.input = y.input), V;
  }
  function Vo(y) {
    return typeof y.constructor == "function" && !cn(y) ? oa(er(y)) : {};
  }
  function ko(y, I, V, R) {
    var kt = y.constructor;
    switch (I) {
      case P:
        return Pr(y);
      case c:
      case a:
        return new kt(+y);
      case tt:
        return Wr(y, R);
      case st:
      case et:
      case G:
      case x:
      case B:
      case Y:
      case O:
      case ot:
      case Q:
        return pi(y, R);
      case g:
        return sc(y, R, V);
      case b:
      case j:
        return new kt(y);
      case L:
        return Pe(y);
      case U:
        return ia(y, R, V);
      case A:
        return hi(y);
    }
  }
  function aa(y, I) {
    return I = I ?? s, !!I && (typeof y == "number" || T.test(y)) && y > -1 && y % 1 == 0 && y < I;
  }
  function Go(y) {
    var I = typeof y;
    return I == "string" || I == "number" || I == "symbol" || I == "boolean" ? y !== "__proto__" : y === null;
  }
  function yi(y) {
    return !!ze && ze in y;
  }
  function cn(y) {
    var I = y && y.constructor, V = typeof I == "function" && I.prototype || Ot;
    return y === V;
  }
  function Qr(y) {
    if (y != null) {
      try {
        return re.call(y);
      } catch {
      }
      try {
        return y + "";
      } catch {
      }
    }
    return "";
  }
  function Xn(y) {
    return qr(y, !0, !0);
  }
  function co(y, I) {
    return y === I || y !== y && I !== I;
  }
  function Xo(y) {
    return Rn(y) && Se.call(y, "callee") && (!$.call(y, "callee") || ue.call(y) == o);
  }
  var fs = Array.isArray;
  function hs(y) {
    return y != null && ic(y.length) && !ps(y);
  }
  function Rn(y) {
    return gs(y) && hs(y);
  }
  var mi = at || C;
  function ps(y) {
    var I = Ao(y) ? ue.call(y) : "";
    return I == h || I == d;
  }
  function ic(y) {
    return typeof y == "number" && y > -1 && y % 1 == 0 && y <= s;
  }
  function Ao(y) {
    var I = typeof y;
    return !!y && (I == "object" || I == "function");
  }
  function gs(y) {
    return !!y && typeof y == "object";
  }
  function Eo(y) {
    return hs(y) ? ne(y) : us(y);
  }
  function S() {
    return [];
  }
  function C() {
    return !1;
  }
  t.exports = Xn;
})(cu, cu.exports);
var NA = cu.exports;
const mb = /* @__PURE__ */ Lm(NA);
var kf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(kf || (kf = {}));
function BA(t, e) {
  return { type: kf.Address, version: t, hash160: e };
}
function MA(t) {
  return Ji.c32address(t.version, t.hash160);
}
const _A = (t) => oA(lb(t)), PA = (t) => ee(_A(t));
Hn.hmacSha256Sync = (t, ...e) => {
  const n = ab.create(lb, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function HA(t, e = "mainnet") {
  e = rb(e), t = typeof t == "string" ? Ye(t) : t;
  const n = Wk(ts.P2PKH, e), r = BA(n, PA(t));
  return MA(r);
}
function UA(t, e) {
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
  const s = r.issuer.publicKey, o = HA(s);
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
function OA(t, e = null) {
  let n;
  e ? n = UA(t, e) : n = or.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const fg = "_blockstackDidCheckEchoReply", DA = "echoReply", FA = "authContinuation";
function jA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function RA() {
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
  const n = jA(t.location.search), r = n[DA];
  if (r) {
    t[fg] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const o = n[FA];
      t.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Af {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new Om();
    else
      throw new CS("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new K0(e.sessionOptions) : this.store = new K0() : e ? this.store = new X0(e.sessionOptions) : this.store = new X0();
  }
  makeAuthRequestToken(e, n, r, s, o, i = NS().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new df("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), s = s || a.scopes, o = o || a.appDomain, Ik(e, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = $k();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = Sh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (RA())
        return Aa.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      Aa.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = tx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new rl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = or.decodeToken(e).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Bk(e))
      throw new rl("Invalid authentication response.");
    let c = o.private_key, a = o.core_token;
    if (md(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await V0(s, o.private_key);
          } catch {
            if (Aa.warn("Failed decryption of appPrivateKey, will try to use as given"), !Hn.isValidPrivateKey(o.private_key))
              throw new rl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await V0(s, a);
          } catch {
            Aa.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new rl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let u = zS, h;
    md(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (u = o.hubUrl), md(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const d = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: tb(o.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: e,
      hubUrl: u,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, g = o.profile_url;
    if (!d.profile && g) {
      const b = await n(g);
      if (!b.ok)
        d.profile = Object.assign({}, $S);
      else {
        const v = await b.text(), m = JSON.parse(v);
        d.profile = OA(m[0].token);
      }
    } else
      d.profile = o.profile;
    return r.userData = d, this.store.setSessionData(r), d;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new df("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), zv(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Vv(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
Af.prototype.makeAuthRequest = Af.prototype.makeAuthRequestToken;
const zA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], VA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = zA(), n = t.filter((r) => e.find((o) => o.id === r.id) ? !1 : !!Ru(r.id));
  return e.concat(n);
}, Ru = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), wb = "STX_PROVIDER", ss = () => typeof window > "u" ? null : window.localStorage.getItem(wb), GA = (t) => {
  typeof window < "u" && window.localStorage.setItem(wb, t);
}, XA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function KA(t, e) {
  const n = {};
  return Object.assign(n, XA, e), await fetch(t, n);
}
function YA(t) {
  let e = KA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function qA(...t) {
  const { fetchLib: e, middlewares: n } = YA(t);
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
var Ra;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ra || (Ra = {}));
var Fi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Fi || (Fi = {}));
var hg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(hg || (hg = {}));
const WA = "https://api.mainnet.hiro.so", ZA = "https://api.testnet.hiro.so", JA = "http://localhost:3999", QA = ["mainnet", "testnet", "devnet", "mocknet"];
class ji {
  constructor(e) {
    this.version = Fi.Mainnet, this.chainId = Ra.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Fi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? qA();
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
ji.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Ef();
    case "testnet":
      return new $f();
    case "devnet":
      return new t3();
    case "mocknet":
      return new bb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${QA.join(", ")}`);
  }
};
ji.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : ji.fromName(t);
class Ef extends ji {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? WA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Fi.Mainnet, this.chainId = Ra.Mainnet;
  }
}
class $f extends ji {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? ZA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Fi.Testnet, this.chainId = Ra.Testnet;
  }
}
class bb extends ji {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? JA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Fi.Testnet, this.chainId = Ra.Testnet;
  }
}
const t3 = bb;
var Ri;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Ri || (Ri = {}));
var lu;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(lu || (lu = {}));
Ri.Mainnet;
var zi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(zi || (zi = {}));
var Vi;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Vi || (Vi = {}));
zi.Mainnet;
const e3 = {
  chainId: Ri.Mainnet,
  transactionVersion: zi.Mainnet,
  peerNetworkId: lu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Vi.MainnetSingleSig,
    multiSig: Vi.MainnetMultiSig
  },
  client: { baseUrl: Pm }
}, If = {
  chainId: Ri.Testnet,
  transactionVersion: zi.Testnet,
  peerNetworkId: lu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Vi.TestnetSingleSig,
    multiSig: Vi.TestnetMultiSig
  },
  client: { baseUrl: Hm }
}, Xl = {
  ...If,
  addressVersion: { ...If.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Um }
}, n3 = {
  ...Xl,
  addressVersion: { ...Xl.addressVersion },
  client: { ...Xl.client }
};
function r3(t) {
  switch (t) {
    case "mainnet":
      return e3;
    case "testnet":
      return If;
    case "devnet":
      return Xl;
    case "mocknet":
      return n3;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function o3(t) {
  return typeof t == "string" ? r3(t) : t;
}
function s3(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const pg = /* @__PURE__ */ new Map();
function Sb(t, e) {
  const n = pg.get(t);
  if (n !== void 0)
    return n(e);
  const r = s3(t);
  return pg.set(t, r), Sb(t, e);
}
let hn = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Ye(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return WS(this.readBytes(4), 0);
  }
  readUInt8() {
    return YS(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return XS(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = ee(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = ee(n);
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
    if (Sb(e, r))
      return r;
    throw n(r);
  }
};
const i3 = 128, a3 = 128, xb = 16, Bi = 32, Lf = 80, zu = 65, c3 = 32, l3 = 64, uu = 34, u3 = 1 + 16 * 1024 * 1024, d3 = 165, f3 = 16, h3 = 16, p3 = 20, g3 = h3 + 2 + p3, y3 = g3 + 4, m3 = u3 + (d3 + f3 * y3);
var tn;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(tn || (tn = {}));
var Cf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Cf || (Cf = {}));
var Fr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Fr || (Fr = {}));
const Ad = ["onChainOnly", "offChainOnly", "any"];
Ad[0] + "", Fr.OnChainOnly, Ad[1] + "", Fr.OffChainOnly, Ad[2] + "", Fr.Any, Fr.OnChainOnly + "", Fr.OnChainOnly, Fr.OffChainOnly + "", Fr.OffChainOnly, Fr.Any + "", Fr.Any;
var du;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(du || (du = {}));
var wn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(wn || (wn = {}));
var _n;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(_n || (_n = {}));
var ln;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ln || (ln = {}));
var $n;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})($n || ($n = {}));
var $c;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})($c || ($c = {}));
var Tf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(Tf || (Tf = {}));
var Nf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(Nf || (Nf = {}));
var wr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(wr || (wr = {}));
var gg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(gg || (gg = {}));
var Bf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Bf || (Bf = {}));
var yo;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(yo || (yo = {}));
var yg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(yg || (yg = {}));
let Vu = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ea = class extends Vu {
  constructor(e) {
    super(e);
  }
}, gr = class extends Vu {
  constructor(e) {
    super(e);
  }
}, fu = class extends Vu {
  constructor(e) {
    super(e);
  }
}, $i = class extends Vu {
  constructor(e) {
    super(e);
  }
};
function Mf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function w3(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function vb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function b3(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Mf(t.outputLen), Mf(t.blockLen);
}
function S3(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function x3(t, e) {
  vb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ii = {
  number: Mf,
  bool: w3,
  bytes: vb,
  hash: b3,
  exists: S3,
  output: x3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ed = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Co = (t, e) => t << 32 - e | t >>> e, v3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!v3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function k3(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Dh(t) {
  if (typeof t == "string" && (t = k3(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let kb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Qi(t) {
  const e = (r) => t().update(Dh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Ab = class extends kb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Ii.hash(e);
    const r = Dh(n);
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
const Eb = (t, e, n) => new Ab(t, e).update(n).digest();
Eb.create = (t, e) => new Ab(t, e);
function A3(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
let Fh = class extends kb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Ed(this.buffer);
  }
  update(e) {
    Ii.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Dh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Ed(e);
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
    for (let d = i; d < s; d++)
      n[d] = 0;
    A3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Ed(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const E3 = (t, e, n) => t & e ^ ~t & n, $3 = (t, e, n) => t & e ^ t & n ^ e & n, I3 = new Uint32Array([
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
let $b = class extends Fh {
  constructor() {
    super(64, 32, 8, !1), this.A = _s[0] | 0, this.B = _s[1] | 0, this.C = _s[2] | 0, this.D = _s[3] | 0, this.E = _s[4] | 0, this.F = _s[5] | 0, this.G = _s[6] | 0, this.H = _s[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      Ps[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ps[d - 15], b = Ps[d - 2], v = Co(g, 7) ^ Co(g, 18) ^ g >>> 3, m = Co(b, 17) ^ Co(b, 19) ^ b >>> 10;
      Ps[d] = m + Ps[d - 7] + v + Ps[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = Co(c, 6) ^ Co(c, 11) ^ Co(c, 25), b = h + g + E3(c, a, u) + I3[d] + Ps[d] | 0, m = (Co(r, 2) ^ Co(r, 13) ^ Co(r, 22)) + $3(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    Ps.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, L3 = class extends $b {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const jh = Qi(() => new $b());
Qi(() => new L3());
const C3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Ib = Uint8Array.from({ length: 16 }, (t, e) => e), T3 = Ib.map((t) => (9 * t + 5) % 16);
let Rh = [Ib], zh = [T3];
for (let t = 0; t < 4; t++)
  for (let e of [Rh, zh])
    e.push(e[t].map((n) => C3[n]));
const Lb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), N3 = Rh.map((t, e) => t.map((n) => Lb[e][n])), B3 = zh.map((t, e) => t.map((n) => Lb[e][n])), M3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), _3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ml = (t, e) => t << e | t >>> 32 - e;
function mg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const wl = new Uint32Array(16);
let P3 = class extends Fh {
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
      wl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, h = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, m = M3[b], L = _3[b], U = Rh[b], j = zh[b], A = N3[b], N = B3[b];
      for (let P = 0; P < 16; P++) {
        const tt = ml(r + mg(b, o, c, u) + wl[U[P]] + m, A[P]) + d | 0;
        r = d, d = u, u = ml(c, 10) | 0, c = o, o = tt;
      }
      for (let P = 0; P < 16; P++) {
        const tt = ml(s + mg(v, i, a, h) + wl[j[P]] + L, N[P]) + g | 0;
        s = g, g = h, h = ml(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    wl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const H3 = Qi(() => new P3()), bl = BigInt(2 ** 32 - 1), _f = BigInt(32);
function Cb(t, e = !1) {
  return e ? { h: Number(t & bl), l: Number(t >> _f & bl) } : { h: Number(t >> _f & bl) | 0, l: Number(t & bl) | 0 };
}
function U3(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Cb(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const O3 = (t, e) => BigInt(t >>> 0) << _f | BigInt(e >>> 0), D3 = (t, e, n) => t >>> n, F3 = (t, e, n) => t << 32 - n | e >>> n, j3 = (t, e, n) => t >>> n | e << 32 - n, R3 = (t, e, n) => t << 32 - n | e >>> n, z3 = (t, e, n) => t << 64 - n | e >>> n - 32, V3 = (t, e, n) => t >>> n - 32 | e << 64 - n, G3 = (t, e) => e, X3 = (t, e) => t, K3 = (t, e, n) => t << n | e >>> 32 - n, Y3 = (t, e, n) => e << n | t >>> 32 - n, q3 = (t, e, n) => e << n - 32 | t >>> 64 - n, W3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Z3(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const J3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Q3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, tE = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), eE = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, nE = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), rE = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ee = {
  fromBig: Cb,
  split: U3,
  toBig: O3,
  shrSH: D3,
  shrSL: F3,
  rotrSH: j3,
  rotrSL: R3,
  rotrBH: z3,
  rotrBL: V3,
  rotr32H: G3,
  rotr32L: X3,
  rotlSH: K3,
  rotlSL: Y3,
  rotlBH: q3,
  rotlBL: W3,
  add: Z3,
  add3L: J3,
  add3H: Q3,
  add4L: tE,
  add4H: eE,
  add5H: rE,
  add5L: nE
}, [oE, sE] = Ee.split([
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
].map((t) => BigInt(t))), Hs = new Uint32Array(80), Us = new Uint32Array(80);
let Gu = class extends Fh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Hs[A] = e.getUint32(n), Us[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Hs[A - 15] | 0, P = Us[A - 15] | 0, tt = Ee.rotrSH(N, P, 1) ^ Ee.rotrSH(N, P, 8) ^ Ee.shrSH(N, P, 7), st = Ee.rotrSL(N, P, 1) ^ Ee.rotrSL(N, P, 8) ^ Ee.shrSL(N, P, 7), et = Hs[A - 2] | 0, G = Us[A - 2] | 0, x = Ee.rotrSH(et, G, 19) ^ Ee.rotrBH(et, G, 61) ^ Ee.shrSH(et, G, 6), B = Ee.rotrSL(et, G, 19) ^ Ee.rotrBL(et, G, 61) ^ Ee.shrSL(et, G, 6), Y = Ee.add4L(st, B, Us[A - 7], Us[A - 16]), O = Ee.add4H(Y, tt, x, Hs[A - 7], Hs[A - 16]);
      Hs[A] = O | 0, Us[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = Ee.rotrSH(d, g, 14) ^ Ee.rotrSH(d, g, 18) ^ Ee.rotrBH(d, g, 41), P = Ee.rotrSL(d, g, 14) ^ Ee.rotrSL(d, g, 18) ^ Ee.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = Ee.add5L(j, P, st, sE[A], Us[A]), G = Ee.add5H(et, U, N, tt, oE[A], Hs[A]), x = et | 0, B = Ee.rotrSH(r, s, 28) ^ Ee.rotrBH(r, s, 34) ^ Ee.rotrBH(r, s, 39), Y = Ee.rotrSL(r, s, 28) ^ Ee.rotrBL(r, s, 34) ^ Ee.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = Ee.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ee.add3L(x, Y, ot);
      r = Ee.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = Ee.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ee.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ee.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = Ee.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = Ee.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = Ee.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = Ee.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = Ee.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    Hs.fill(0), Us.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, iE = class extends Gu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, aE = class extends Gu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, cE = class extends Gu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Qi(() => new Gu());
Qi(() => new iE());
const lE = Qi(() => new aE());
Qi(() => new cE());
var Re;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Re || (Re = {}));
var Yn;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(Yn || (Yn = {}));
function Vh(t) {
  return Yn[t];
}
const uE = () => ({ type: Re.BoolTrue }), dE = () => ({ type: Re.BoolFalse }), fE = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Re.Buffer, value: ee(t) };
}, wg = BigInt("0xffffffffffffffffffffffffffffffff"), hE = BigInt(0), bg = BigInt("0x7fffffffffffffffffffffffffffffff"), Sg = BigInt("-170141183460469231731687303715884105728"), pE = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = hf(Ye(t))), Tr(t, Uint8Array) && (t = hf(t));
  const e = dr(t);
  if (e > bg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${bg}`);
  if (e < Sg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Sg}`);
  return { type: Re.Int, value: e };
}, gE = (t) => {
  const e = dr(t);
  if (e < hE)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > wg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${wg}`);
  return { type: Re.UInt, value: e };
};
function yE(t) {
  return { type: Re.List, value: t };
}
function Tb() {
  return { type: Re.OptionalNone };
}
function Nb(t) {
  return { type: Re.OptionalSome, value: t };
}
var Ht;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Ht || (Ht = {}));
function mE() {
  return {
    type: Ht.Address,
    version: Vi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function xg(t) {
  if (t && Fb(t, uu))
    throw new Error(`Memo exceeds maximum length of ${uu} bytes`);
  return { type: Ht.MemoString, content: t };
}
function Gh(t, e) {
  return {
    type: Ht.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function Pf(t) {
  if (Ye(t).byteLength != zu)
    throw Error("Invalid signature");
  return {
    type: Ht.MessageSignature,
    data: t
  };
}
function wE(t, e, n) {
  return typeof t == "string" && (t = _E(t)), typeof n == "string" && (n = xg(n)), {
    type: Ht.Payload,
    payloadType: tn.TokenTransfer,
    recipient: t,
    amount: dr(e),
    memo: n ?? xg("")
  };
}
function bE(t, e, n, r) {
  return typeof e == "string" && (e = So(e)), typeof n == "string" && (n = So(n)), {
    type: Ht.Payload,
    payloadType: tn.ContractCall,
    contractAddress: typeof t == "string" ? ui(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function SE(t) {
  return So(t, 4, 1e5);
}
function vg(t, e, n) {
  return typeof t == "string" && (t = So(t)), typeof e == "string" && (e = SE(e)), typeof n == "number" ? {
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
function xE() {
  return { type: Ht.Payload, payloadType: tn.PoisonMicroblock };
}
function kg(t, e) {
  if (t.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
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
function vE(t, e, n) {
  if (t.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
  if (n.byteLength != Lf)
    throw Error(`VRF proof buffer size must be ${Lf} bytes`);
  return {
    type: Ht.Payload,
    payloadType: tn.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Re.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function kE(t, e, n, r, s, o, i) {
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
function So(t, e, n) {
  const r = e || 1, s = n || i3;
  if (Fb(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ht.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function AE(t, e, n) {
  return {
    type: Ht.Asset,
    address: ui(t),
    contractName: So(e),
    assetName: So(n)
  };
}
function ui(t) {
  const e = Ji.c32addressDecode(t);
  return {
    type: Ht.Address,
    version: e[0],
    hash160: e[1]
  };
}
function EE(t, e) {
  const n = ui(t), r = So(e);
  return {
    type: Ht.Principal,
    prefix: wr.Contract,
    address: n,
    contractName: r
  };
}
function $E(t) {
  const e = ui(t);
  return {
    type: Ht.Principal,
    prefix: wr.Standard,
    address: e
  };
}
function $a(t, e) {
  return {
    pubKeyEncoding: t,
    type: Ht.TransactionAuthField,
    contents: e
  };
}
function Jo(t) {
  switch (t.type) {
    case Ht.Address:
      return Yc(t);
    case Ht.Principal:
      return Bb(t);
    case Ht.LengthPrefixedString:
      return Va(t);
    case Ht.MemoString:
      return LE(t);
    case Ht.Asset:
      return _b(t);
    case Ht.PostCondition:
      return Hb(t);
    case Ht.PublicKey:
      return Of(t);
    case Ht.LengthPrefixedList:
      return Xh(t);
    case Ht.Payload:
      return Ub(t);
    case Ht.TransactionAuthField:
      return ME(t);
    case Ht.MessageSignature:
      return Kh(t);
  }
}
function Yc(t) {
  const e = [];
  return e.push(Ye(zc(t.version, 1))), e.push(Ye(t.hash160)), Dn(e);
}
function za(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = Nu(ee(e.readBytes(1))), r = ee(e.readBytes(20));
  return { type: Ht.Address, version: n, hash160: r };
}
function Bb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === wr.Standard || t.prefix === wr.Contract) && e.push(Yc(t.address)), t.prefix === wr.Contract && e.push(Va(t.contractName)), Dn(e);
}
function IE(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = e.readUInt8Enum(wr, (o) => {
    throw new gr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === wr.Origin)
    return { type: Ht.Principal, prefix: n };
  const r = za(e);
  if (n === wr.Standard)
    return { type: Ht.Principal, prefix: n, address: r };
  const s = oo(e);
  return {
    type: Ht.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Va(t) {
  const e = [], n = qi(t.content), r = n.byteLength;
  return e.push(Ye(zc(r, t.lengthPrefixBytes))), e.push(n), Dn(e);
}
function oo(t, e, n) {
  e = e || 1;
  const r = Tr(t, hn) ? t : new hn(t), s = Nu(ee(r.readBytes(e))), o = Vc(r.readBytes(s));
  return So(o, e, n ?? 128);
}
function LE(t) {
  const e = [], n = qi(t.content), r = n4(ee(n), uu * 2);
  return e.push(Ye(r)), Dn(e);
}
function Mb(t) {
  const e = Tr(t, hn) ? t : new hn(t);
  let n = Vc(e.readBytes(uu));
  return n = n.replace(/\u0000*$/, ""), { type: Ht.MemoString, content: n };
}
function _b(t) {
  const e = [];
  return e.push(Yc(t.address)), e.push(Va(t.contractName)), e.push(Va(t.assetName)), Dn(e);
}
function Hf(t) {
  const e = Tr(t, hn) ? t : new hn(t);
  return {
    type: Ht.Asset,
    address: za(e),
    contractName: oo(e),
    assetName: oo(e)
  };
}
function Xh(t) {
  const e = t.values, n = [];
  n.push(Ye(zc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Jo(r));
  return Dn(n);
}
function Pb(t, e, n) {
  const r = Tr(t, hn) ? t : new hn(t), s = Nu(ee(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Ht.Address:
        o.push(za(r));
        break;
      case Ht.LengthPrefixedString:
        o.push(oo(r));
        break;
      case Ht.MemoString:
        o.push(Mb(r));
        break;
      case Ht.Asset:
        o.push(Hf(r));
        break;
      case Ht.PostCondition:
        o.push(TE(r));
        break;
      case Ht.PublicKey:
        o.push(Df(r));
        break;
      case Ht.TransactionAuthField:
        o.push(BE(r));
        break;
    }
  return Gh(o, n);
}
function CE(t) {
  return ee(Hb(t));
}
function Hb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(Bb(t.principal)), (t.conditionType === wn.Fungible || t.conditionType === wn.NonFungible) && e.push(_b(t.asset)), t.conditionType === wn.NonFungible && e.push(Ho(t.assetName)), e.push(t.conditionCode), t.conditionType === wn.STX || t.conditionType === wn.Fungible || t.conditionType === wn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new Ea("The post-condition amount may not be larger than 8 bytes");
    e.push(si(t.amount, 8));
  }
  return Dn(e);
}
function TE(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = e.readUInt8Enum(wn, (c) => {
    throw new gr(`Could not read ${c} as PostConditionType`);
  }), r = IE(e);
  let s, o, i;
  switch (n) {
    case wn.STX:
      return s = e.readUInt8Enum($c, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ee(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case wn.Fungible:
      return o = Hf(e), s = e.readUInt8Enum($c, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ee(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case wn.NonFungible:
      o = Hf(e);
      const c = _o(e);
      return s = e.readUInt8Enum(Tf, (a) => {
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
      return s = e.readUInt8Enum($c, (a) => {
        throw new gr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${ee(e.readBytes(8))}`), {
        type: Ht.PostCondition,
        conditionType: wn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case wn.PoX: {
      const a = e.readUInt8Enum(Nf, (u) => {
        throw new gr(`Could not read ${u} as PoxConditionCode`);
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
function Ub(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case tn.TokenTransfer:
      e.push(Ho(t.recipient)), e.push(si(t.amount, 8)), e.push(Jo(t.memo));
      break;
    case tn.ContractCall:
      e.push(Jo(t.contractAddress)), e.push(Jo(t.contractName)), e.push(Jo(t.functionName));
      const n = new Uint8Array(4);
      Pi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Ho(r));
      });
      break;
    case tn.SmartContract:
      e.push(Jo(t.contractName)), e.push(Jo(t.codeBody));
      break;
    case tn.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Jo(t.contractName)), e.push(Jo(t.codeBody));
      break;
    case tn.PoisonMicroblock:
      break;
    case tn.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case tn.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Ho(t.recipient));
      break;
    case tn.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Ho(t.recipient ? Nb(t.recipient) : Tb())), e.push(t.vrfProof);
      break;
    case tn.TenureChange:
      e.push(Ye(t.tenureHash)), e.push(Ye(t.previousTenureHash)), e.push(Ye(t.burnViewHash)), e.push(Ye(t.previousTenureEnd)), e.push(Pi(new Uint8Array(4), t.previousTenureBlocks)), e.push(qS(new Uint8Array(1), t.cause)), e.push(Ye(t.publicKeyHash));
      break;
  }
  return Dn(e);
}
function NE(t) {
  const e = Tr(t, hn) ? t : new hn(t);
  switch (e.readUInt8Enum(tn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case tn.TokenTransfer:
      const r = _o(e), s = dr(e.readBytes(8)), o = Mb(e);
      return wE(r, s, o);
    case tn.ContractCall:
      const i = za(e), c = oo(e), a = oo(e), u = [], h = e.readUInt32BE();
      for (let N = 0; N < h; N++) {
        const P = _o(e);
        u.push(P);
      }
      return bE(i, c, a, u);
    case tn.SmartContract:
      const d = oo(e), g = oo(e, 4, 1e5);
      return vg(d, g);
    case tn.VersionedSmartContract: {
      const N = e.readUInt8Enum(Cf, (st) => {
        throw new Error(`Cannot recognize ClarityVersion: ${st}`);
      }), P = oo(e), tt = oo(e, 4, m3);
      return vg(P, tt, N);
    }
    case tn.PoisonMicroblock:
      return xE();
    case tn.Coinbase: {
      const N = e.readBytes(Bi);
      return kg(N);
    }
    case tn.CoinbaseToAltRecipient: {
      const N = e.readBytes(Bi), P = _o(e);
      return kg(N, P);
    }
    case tn.NakamotoCoinbase: {
      const N = e.readBytes(Bi), P = _o(e), tt = e.readBytes(Lf);
      return vE(N, P, tt);
    }
    case tn.TenureChange:
      const b = ee(e.readBytes(20)), v = ee(e.readBytes(20)), m = ee(e.readBytes(20)), L = ee(e.readBytes(32)), U = e.readUInt32BE(), j = e.readUInt8Enum(Bf, (N) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${N}`);
      }), A = ee(e.readBytes(20));
      return kE(b, v, m, L, U, j, A);
  }
}
function Uf(t) {
  const e = Tr(t, hn) ? t : new hn(t);
  return Pf(ee(e.readBytes(zu)));
}
function BE(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = e.readUInt8Enum(yo, (r) => {
    throw new gr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case yo.PublicKeyCompressed:
      return $a($n.Compressed, Df(e));
    case yo.PublicKeyUncompressed:
      return $a($n.Uncompressed, Ja(h4(Df(e).data)));
    case yo.SignatureCompressed:
      return $a($n.Compressed, Uf(e));
    case yo.SignatureUncompressed:
      return $a($n.Uncompressed, Uf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Kh(t) {
  return Ye(t.data);
}
function ME(t) {
  const e = [];
  switch (t.contents.type) {
    case Ht.PublicKey:
      e.push(t.pubKeyEncoding === $n.Compressed ? yo.PublicKeyCompressed : yo.PublicKeyUncompressed), e.push(Ye(f4(t.contents.data)));
      break;
    case Ht.MessageSignature:
      e.push(t.pubKeyEncoding === $n.Compressed ? yo.SignatureCompressed : yo.SignatureUncompressed), e.push(Kh(t.contents));
      break;
  }
  return Dn(e);
}
function Of(t) {
  return t.data.slice();
}
function Df(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = e.readUInt8(), r = n === 4 ? l3 : c3;
  return Ja(Dn([n, e.readBytes(r)]));
}
function Yh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === ln.P2PKH || e === ln.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === ln.P2WPKH || e === ln.P2WSH || e === ln.P2WSHNonSequential) && !r.map((s) => s.data).every(Qa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case ln.P2PKH:
      return Sl(t, r4(r[0].data));
    case ln.P2WPKH:
      return Sl(t, o4(r[0].data));
    case ln.P2SH:
    case ln.P2SHNonSequential:
      return Sl(t, s4(n, r.map(Of)));
    case ln.P2WSH:
    case ln.P2WSHNonSequential:
      return Sl(t, i4(n, r.map(Of)));
  }
}
function Sl(t, e) {
  return { type: Ht.Address, version: t, hash160: e };
}
function qh(t) {
  return Ji.c32address(t.version, t.hash160);
}
function Ag(t) {
  const [e, n, r] = t.split(/\.|::/);
  return AE(e, n, r);
}
function pc(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return EE(e, n);
  } else
    return $E(t);
}
function _E(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return UE(e, n);
  } else
    return PE(t);
}
function PE(t) {
  const e = ui(t);
  return { type: Re.PrincipalStandard, value: qh(e) };
}
function HE(t) {
  return { type: Re.PrincipalStandard, value: qh(t) };
}
function UE(t, e) {
  const n = ui(t), r = So(e);
  return Ob(n, r);
}
function Ob(t, e) {
  if (qi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Re.PrincipalContract,
    value: `${qh(t)}.${e.content}`
  };
}
function OE(t) {
  return { type: Re.ResponseErr, value: t };
}
function DE(t) {
  return { type: Re.ResponseOk, value: t };
}
const FE = (t) => ({ type: Re.StringASCII, value: t }), jE = (t) => ({ type: Re.StringUTF8, value: t });
function RE(t) {
  for (const e in t)
    if (!a4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Re.Tuple, value: t };
}
function _o(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new hn(Ye(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new hn(t) : e = t;
  switch (e.readUInt8Enum(Yn, (r) => {
    throw new gr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Yn.int:
      return pE(hf(e.readBytes(16)));
    case Yn.uint:
      return gE(e.readBytes(16));
    case Yn.buffer:
      const r = e.readUInt32BE();
      return fE(e.readBytes(r));
    case Yn.true:
      return uE();
    case Yn.false:
      return dE();
    case Yn.address:
      const s = za(e);
      return HE(s);
    case Yn.contract:
      const o = za(e), i = oo(e);
      return Ob(o, i);
    case Yn.ok:
      return DE(_o(e));
    case Yn.err:
      return OE(_o(e));
    case Yn.none:
      return Tb();
    case Yn.some:
      return Nb(_o(e));
    case Yn.list:
      const c = e.readUInt32BE(), a = [];
      for (let m = 0; m < c; m++)
        a.push(_o(e));
      return yE(a);
    case Yn.tuple:
      const u = e.readUInt32BE(), h = {};
      for (let m = 0; m < u; m++) {
        const L = oo(e).content;
        if (L === void 0)
          throw new gr('"content" is undefined');
        h[L] = _o(e);
      }
      return RE(h);
    case Yn.ascii:
      const d = e.readUInt32BE(), g = jS(e.readBytes(d));
      return FE(g);
    case Yn.utf8:
      const b = e.readUInt32BE(), v = Vc(e.readBytes(b));
      return jE(v);
    default:
      throw new gr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Fo(t, e) {
  return Dn([Vh(t), e]);
}
function zE(t) {
  return new Uint8Array([Vh(t.type)]);
}
function VE(t) {
  return t.type === Re.OptionalNone ? new Uint8Array([Vh(t.type)]) : Fo(t.type, Ho(t.value));
}
function GE(t) {
  const e = new Uint8Array(4);
  return Pi(e, Math.ceil(t.value.length / 2), 0), Fo(t.type, Oo(e, Ye(t.value)));
}
function XE(t) {
  const e = xh(HS(BigInt(t.value), BigInt(a3)), xb);
  return Fo(t.type, e);
}
function KE(t) {
  const e = xh(BigInt(t.value), xb);
  return Fo(t.type, e);
}
function YE(t) {
  return Fo(t.type, Yc(ui(t.value)));
}
function qE(t) {
  const [e, n] = c4(t.value);
  return Fo(t.type, Oo(Yc(ui(e)), Va(So(n))));
}
function WE(t) {
  return Fo(t.type, Ho(t.value));
}
function ZE(t) {
  const e = [], n = new Uint8Array(4);
  Pi(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = Ho(r);
    e.push(s);
  }
  return Fo(t.type, Dn(e));
}
function JE(t) {
  const e = [], n = new Uint8Array(4);
  Pi(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = So(s);
    e.push(Va(o));
    const i = Ho(t.value[s]);
    e.push(i);
  }
  return Fo(t.type, Dn(e));
}
function Db(t, e) {
  const n = [], r = e == "ascii" ? FS(t.value) : qi(t.value), s = new Uint8Array(4);
  return Pi(s, r.length, 0), n.push(s), n.push(r), Fo(t.type, Dn(n));
}
function QE(t) {
  return Db(t, "ascii");
}
function t4(t) {
  return Db(t, "utf8");
}
function Ff(t) {
  return ee(Ho(t));
}
function Ho(t) {
  switch (t.type) {
    case Re.BoolTrue:
    case Re.BoolFalse:
      return zE(t);
    case Re.OptionalNone:
    case Re.OptionalSome:
      return VE(t);
    case Re.Buffer:
      return GE(t);
    case Re.UInt:
      return KE(t);
    case Re.Int:
      return XE(t);
    case Re.PrincipalStandard:
      return YE(t);
    case Re.PrincipalContract:
      return qE(t);
    case Re.ResponseOk:
    case Re.ResponseErr:
      return WE(t);
    case Re.List:
      return ZE(t);
    case Re.Tuple:
      return JE(t);
    case Re.StringASCII:
      return QE(t);
    case Re.StringUTF8:
      return t4(t);
    default:
      throw new Ea("Unable to serialize. Invalid Clarity Value.");
  }
}
const e4 = (t) => t.length % 2 ? `0${t}` : t, n4 = (t, e) => t.padEnd(e, "0"), Fb = (t, e) => t ? qi(t).length > e : !1;
function jf(t) {
  return mb(t);
}
const Mc = (t) => H3(jh(t)), Wh = (t) => ee(lE(t)), r4 = (t) => ee(Mc(t)), o4 = (t) => {
  const e = Mc(t), n = Oo(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Mc(n);
  return ee(r);
}, s4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Dn(n), s = Mc(r);
  return ee(s);
}, i4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Dn(n), s = jh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Dn(o), c = Mc(i);
  return ee(c);
};
function a4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function c4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
Hn.hmacSha256Sync = (t, ...e) => {
  const n = Eb.create(jh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ja(t) {
  return t = typeof t == "string" ? Ye(t) : t, {
    type: Ht.PublicKey,
    data: t
  };
}
function l4(t, e, n = $n.Compressed) {
  const r = GS(e), s = new Xr($0(r.r), $0(r.s)), o = Ne.fromSignature(t, s, r.recoveryId), i = n === $n.Compressed;
  return o.toHex(i);
}
function u4(t) {
  return typeof t == "string" ? t : ee(t);
}
const Zh = u4;
function jb(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === VS;
}
function Qa(t) {
  return !Zh(t).startsWith("04");
}
function d4(t) {
  t = vh(t);
  const e = jb(t);
  return ee(Gc(t.slice(0, 32), e));
}
function f4(t) {
  return Ne.fromHex(Zh(t)).toHex(!0);
}
function h4(t) {
  return Ne.fromHex(Zh(t)).toHex(!1);
}
function p4(t, e) {
  t = vh(t);
  const [n, r] = Mu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return zc(r, 1) + Xr.fromHex(n).toCompactHex();
}
function Jh() {
  return {
    type: Ht.MessageSignature,
    data: ee(new Uint8Array(zu))
  };
}
function Rb(t, e, n, r) {
  const s = Yh(0, t, 1, [Ja(e)]).hash160, o = Qa(e) ? $n.Compressed : $n.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: dr(n),
    fee: dr(r),
    keyEncoding: o,
    signature: Jh()
  };
}
function _c(t) {
  return "signature" in t;
}
function Eg(t) {
  return t === ln.P2SH || t === ln.P2WSH;
}
function g4(t) {
  return t === ln.P2SHNonSequential || t === ln.P2WSHNonSequential;
}
function $g(t) {
  const e = jf(t);
  return e.nonce = 0, e.fee = 0, _c(e) ? e.signature = Jh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function y4(t) {
  const e = [
    t.hashMode,
    Ye(t.signer),
    si(t.nonce, 8),
    si(t.fee, 8),
    t.keyEncoding,
    Kh(t.signature)
  ];
  return Dn(e);
}
function m4(t) {
  const e = [
    t.hashMode,
    Ye(t.signer),
    si(t.nonce, 8),
    si(t.fee, 8)
  ], n = Gh(t.fields);
  e.push(Xh(n));
  const r = new Uint8Array(2);
  return KS(r, t.signaturesRequired, 0), e.push(r), Dn(e);
}
function w4(t, e) {
  const n = ee(e.readBytes(20)), r = BigInt(`0x${ee(e.readBytes(8))}`), s = BigInt(`0x${ee(e.readBytes(8))}`), o = e.readUInt8Enum($n, (c) => {
    throw new gr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === ln.P2WPKH && o != $n.Compressed)
    throw new gr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Uf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function b4(t, e) {
  const n = ee(e.readBytes(20)), r = BigInt("0x" + ee(e.readBytes(8))), s = BigInt("0x" + ee(e.readBytes(8))), o = Pb(e, Ht.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const u of o)
    switch (u.contents.type) {
      case Ht.PublicKey:
        Qa(u.contents.data) || (i = !0);
        break;
      case Ht.MessageSignature:
        if (u.pubKeyEncoding === $n.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new $i("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === ln.P2WSH || t === ln.P2WSHNonSequential))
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
function $d(t) {
  return _c(t) ? y4(t) : m4(t);
}
function Id(t) {
  const e = t.readUInt8Enum(ln, (n) => {
    throw new gr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === ln.P2PKH || e === ln.P2WPKH ? w4(e, t) : b4(e, t);
}
function zb(t, e, n, r) {
  const o = t + ee(new Uint8Array([e])) + ee(si(n, 8)) + ee(si(r, 8));
  if (Ye(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Wh(Ye(o));
}
function Vb(t, e, n) {
  const r = 33 + zu, s = Qa(e.data) ? $n.Compressed : $n.Uncompressed, o = t + e4(s.toString(16)) + n, i = Ye(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Wh(i);
}
function S4(t, e, n, r, s) {
  const o = zb(t, e, n, r), i = p4(s, o), c = Ja(d4(s)), a = Vb(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function Gb(t, e, n, r, s, o) {
  const i = zb(t, e, n, r), c = Ja(l4(i, o, s)), a = Vb(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function x4() {
  const t = Rb(ln.P2PKH, "", 0, 0);
  return t.signer = mE().hash160, t.keyEncoding = $n.Compressed, t.signature = Jh(), t;
}
function Ig(t, e, n) {
  return _c(t) ? v4(t, e, n) : k4(t, e, n);
}
function v4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = Gb(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = Yh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function k4(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Ht.PublicKey:
        Qa(a.contents.data) || (o = !0), r.push(a.contents);
        break;
      case Ht.MessageSignature:
        a.pubKeyEncoding === $n.Uncompressed && (o = !0);
        const { pubKey: u, nextSigHash: h } = Gb(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (Eg(t.hashMode) && (s = h), r.push(u), i += 1, i === 65536)
          throw new $i("Too many signatures");
        break;
    }
  if (Eg(t.hashMode) && i !== t.signaturesRequired || g4(t.hashMode) && i < t.signaturesRequired)
    throw new $i("Incorrect number of signatures");
  if (o && (t.hashMode === ln.P2WSH || t.hashMode === ln.P2WSHNonSequential))
    throw new $i("Uncompressed keys are not allowed in this hash mode");
  const c = Yh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function Xb(t) {
  return {
    authType: _n.Standard,
    spendingCondition: t
  };
}
function Kb(t, e) {
  return {
    authType: _n.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Rb(ln.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Lg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case _n.Standard:
        return Xb($g(t.spendingCondition));
      case _n.Sponsored:
        return Kb($g(t.spendingCondition), x4());
      default:
        throw new fu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function A4(t, e) {
  switch (t.authType) {
    case _n.Standard:
      return Ig(t.spendingCondition, e, _n.Standard);
    case _n.Sponsored:
      return Ig(t.spendingCondition, e, _n.Standard);
    default:
      throw new fu("Invalid origin auth type");
  }
}
function E4(t, e) {
  switch (t.authType) {
    case _n.Standard:
      const n = {
        ...t.spendingCondition,
        fee: dr(e)
      };
      return { ...t, spendingCondition: n };
    case _n.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: dr(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function $4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: dr(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function I4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: dr(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function L4(t, e) {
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
function C4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case _n.Standard:
      e.push($d(t.spendingCondition));
      break;
    case _n.Sponsored:
      e.push($d(t.spendingCondition)), e.push($d(t.sponsorSpendingCondition));
      break;
  }
  return Dn(e);
}
function T4(t) {
  const e = t.readUInt8Enum(_n, (r) => {
    throw new gr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case _n.Standard:
      return n = Id(t), Xb(n);
    case _n.Sponsored:
      n = Id(t);
      const r = Id(t);
      return Kb(n, r);
  }
}
class N4 {
  constructor({ auth: e, payload: n, postConditions: r = Gh([]), postConditionMode: s = du.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = o3(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: dr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Fr.Any;
  }
  signBegin() {
    const e = jf(this);
    return e.auth = Lg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = jf(this);
    return e.auth = Lg(e.auth), e.txid();
  }
  verifyOrigin() {
    return A4(this.auth, this.verifyBegin());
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
    const n = typeof e == "object" && "type" in e ? e : Ja(e), r = this.auth.spendingCondition;
    if (r && !_c(r)) {
      const s = Qa(n.data);
      r.fields.push($a(s ? $n.Compressed : $n.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = S4(n, r, e.fee, e.nonce, s);
    if (_c(e))
      e.signature = Pf(o);
    else {
      const c = jb(s);
      e.fields.push($a(c ? $n.Compressed : $n.Uncompressed, Pf(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Wh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != _n.Sponsored)
      throw new fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = L4(this.auth, e);
  }
  setFee(e) {
    this.auth = E4(this.auth, e);
  }
  setNonce(e) {
    this.auth = $4(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != _n.Sponsored)
      throw new fu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = I4(this.auth, e);
  }
  serialize() {
    return ee(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Ea('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Ea('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Ea('"auth" is undefined');
    if (this.payload === void 0)
      throw new Ea('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Pi(n, this.chainId, 0), e.push(n), e.push(C4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Xh(this.postConditions)), e.push(Ub(this.payload)), Dn(e);
  }
}
function B4(t) {
  const e = Tr(t, hn) ? t : new hn(t), n = e.readUInt8Enum(zi, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = T4(e), o = e.readUInt8Enum(Fr, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = e.readUInt8Enum(du, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = Pb(e, Ht.PostCondition), a = NE(e), u = new N4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return u.anchorMode = o, u;
}
const Cg = BigInt("18446744073709551615");
function Ld(t) {
  const e = dr(t);
  if (e < 0n || e > Cg)
    throw new RangeError(`Post-condition amount must be between 0 and ${Cg} (u64 max), received: ${e}`);
  return e;
}
var Rf;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(Rf || (Rf = {}));
var zf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(zf || (zf = {}));
function M4(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.STX,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : pc(t.address),
        conditionCode: xl(t.condition),
        amount: Ld(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.Fungible,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : pc(t.address),
        conditionCode: xl(t.condition),
        amount: Ld(t.amount),
        asset: Ag(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.NonFungible,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : pc(t.address),
        conditionCode: xl(t.condition),
        asset: Ag(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.Staking,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : pc(t.address),
        conditionCode: xl(t.condition),
        amount: Ld(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Ht.PostCondition,
        conditionType: wn.PoX,
        principal: t.address === "origin" ? { type: Ht.Principal, prefix: wr.Origin } : pc(t.address),
        conditionCode: _4(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function xl(t) {
  return Rf[t];
}
function _4(t) {
  return zf[t];
}
function Yb(t) {
  const e = M4(t);
  return CE(e);
}
function P4(t, e, n) {
  return tp(qb(t), n);
}
function qb(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Pc(r);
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
    return BigInt(`0x${O4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Qh(t, e = 8) {
  return (typeof t == "bigint" ? t : qb(t)).toString(16).padStart(e * 2, "0");
}
function tp(t, e = 16) {
  const n = Qh(t, e);
  return Pc(n);
}
function H4(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const U4 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function O4(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += U4[n];
  return e;
}
function Pc(t) {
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
function ep(t) {
  return new TextEncoder().encode(t);
}
function D4(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function F4(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Tg(t) {
  if (t.some(F4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function np(...t) {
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
function cs(t) {
  return np(...t.map((e) => typeof e == "number" ? Tg([e]) : e instanceof Array ? Tg(e) : e));
}
function Xu(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Vf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Vf || (Vf = {}));
Vf.Mainnet;
const j4 = 128, R4 = 128, Wb = 16;
var Gf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Gf || (Gf = {}));
var Ng;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ng || (Ng = {}));
var Bg;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Bg || (Bg = {}));
var ho;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(ho || (ho = {}));
const Cd = ["onChainOnly", "offChainOnly", "any"];
Cd[0] + "", ho.OnChainOnly, Cd[1] + "", ho.OffChainOnly, Cd[2] + "", ho.Any, ho.OnChainOnly + "", ho.OnChainOnly, ho.OffChainOnly + "", ho.OffChainOnly, ho.Any + "", ho.Any;
var Xf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Xf || (Xf = {}));
Xf.Mainnet;
var Mg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Mg || (Mg = {}));
var vi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(vi || (vi = {}));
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
var Kf;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Kf || (Kf = {}));
var Fg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Fg || (Fg = {}));
var jg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(jg || (jg = {}));
function Yf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function z4(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Zb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function V4(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Yf(t.outputLen), Yf(t.blockLen);
}
function G4(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function X4(t, e) {
  Zb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Td = {
  number: Yf,
  bool: z4,
  bytes: Zb,
  hash: V4,
  exists: G4,
  output: X4
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Nd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), To = (t, e) => t << 32 - e | t >>> e, K4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!K4)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Y4(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Jb(t) {
  if (typeof t == "string" && (t = Y4(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let q4 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ta(t) {
  const e = (r) => t().update(Jb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function W4(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
let rp = class extends q4 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Nd(this.buffer);
  }
  update(e) {
    Td.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Jb(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Nd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Td.exists(this), Td.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    W4(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Nd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const Z4 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Qb = Uint8Array.from({ length: 16 }, (t, e) => e), J4 = Qb.map((t) => (9 * t + 5) % 16);
let op = [Qb], sp = [J4];
for (let t = 0; t < 4; t++)
  for (let e of [op, sp])
    e.push(e[t].map((n) => Z4[n]));
const t1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Q4 = op.map((t, e) => t.map((n) => t1[e][n])), t$ = sp.map((t, e) => t.map((n) => t1[e][n])), e$ = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), n$ = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), vl = (t, e) => t << e | t >>> 32 - e;
function Rg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const kl = new Uint32Array(16);
let r$ = class extends rp {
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
      kl[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, h = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, m = e$[b], L = n$[b], U = op[b], j = sp[b], A = Q4[b], N = t$[b];
      for (let P = 0; P < 16; P++) {
        const tt = vl(r + Rg(b, o, c, u) + kl[U[P]] + m, A[P]) + d | 0;
        r = d, d = u, u = vl(c, 10) | 0, c = o, o = tt;
      }
      for (let P = 0; P < 16; P++) {
        const tt = vl(s + Rg(v, i, a, h) + kl[j[P]] + L, N[P]) + g | 0;
        s = g, g = h, h = vl(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    kl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ta(() => new r$());
const o$ = (t, e, n) => t & e ^ ~t & n, s$ = (t, e, n) => t & e ^ t & n ^ e & n, i$ = new Uint32Array([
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
let e1 = class extends rp {
  constructor() {
    super(64, 32, 8, !1), this.A = Os[0] | 0, this.B = Os[1] | 0, this.C = Os[2] | 0, this.D = Os[3] | 0, this.E = Os[4] | 0, this.F = Os[5] | 0, this.G = Os[6] | 0, this.H = Os[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      Ds[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ds[d - 15], b = Ds[d - 2], v = To(g, 7) ^ To(g, 18) ^ g >>> 3, m = To(b, 17) ^ To(b, 19) ^ b >>> 10;
      Ds[d] = m + Ds[d - 7] + v + Ds[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = To(c, 6) ^ To(c, 11) ^ To(c, 25), b = h + g + o$(c, a, u) + i$[d] + Ds[d] | 0, m = (To(r, 2) ^ To(r, 13) ^ To(r, 22)) + s$(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    Ds.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, a$ = class extends e1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ta(() => new e1());
ta(() => new a$());
const Al = BigInt(2 ** 32 - 1), qf = BigInt(32);
function n1(t, e = !1) {
  return e ? { h: Number(t & Al), l: Number(t >> qf & Al) } : { h: Number(t >> qf & Al) | 0, l: Number(t & Al) | 0 };
}
function c$(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = n1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const l$ = (t, e) => BigInt(t >>> 0) << qf | BigInt(e >>> 0), u$ = (t, e, n) => t >>> n, d$ = (t, e, n) => t << 32 - n | e >>> n, f$ = (t, e, n) => t >>> n | e << 32 - n, h$ = (t, e, n) => t << 32 - n | e >>> n, p$ = (t, e, n) => t << 64 - n | e >>> n - 32, g$ = (t, e, n) => t >>> n - 32 | e << 64 - n, y$ = (t, e) => e, m$ = (t, e) => t, w$ = (t, e, n) => t << n | e >>> 32 - n, b$ = (t, e, n) => e << n | t >>> 32 - n, S$ = (t, e, n) => e << n - 32 | t >>> 64 - n, x$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function v$(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const k$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), A$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, E$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), $$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, I$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), L$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, $e = {
  fromBig: n1,
  split: c$,
  toBig: l$,
  shrSH: u$,
  shrSL: d$,
  rotrSH: f$,
  rotrSL: h$,
  rotrBH: p$,
  rotrBL: g$,
  rotr32H: y$,
  rotr32L: m$,
  rotlSH: w$,
  rotlSL: b$,
  rotlBH: S$,
  rotlBL: x$,
  add: v$,
  add3L: k$,
  add3H: A$,
  add4L: E$,
  add4H: $$,
  add5H: L$,
  add5L: I$
}, [C$, T$] = $e.split([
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
].map((t) => BigInt(t))), Fs = new Uint32Array(80), js = new Uint32Array(80);
let Ku = class extends rp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Fs[A] = e.getUint32(n), js[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Fs[A - 15] | 0, P = js[A - 15] | 0, tt = $e.rotrSH(N, P, 1) ^ $e.rotrSH(N, P, 8) ^ $e.shrSH(N, P, 7), st = $e.rotrSL(N, P, 1) ^ $e.rotrSL(N, P, 8) ^ $e.shrSL(N, P, 7), et = Fs[A - 2] | 0, G = js[A - 2] | 0, x = $e.rotrSH(et, G, 19) ^ $e.rotrBH(et, G, 61) ^ $e.shrSH(et, G, 6), B = $e.rotrSL(et, G, 19) ^ $e.rotrBL(et, G, 61) ^ $e.shrSL(et, G, 6), Y = $e.add4L(st, B, js[A - 7], js[A - 16]), O = $e.add4H(Y, tt, x, Fs[A - 7], Fs[A - 16]);
      Fs[A] = O | 0, js[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = $e.rotrSH(d, g, 14) ^ $e.rotrSH(d, g, 18) ^ $e.rotrBH(d, g, 41), P = $e.rotrSL(d, g, 14) ^ $e.rotrSL(d, g, 18) ^ $e.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = $e.add5L(j, P, st, T$[A], js[A]), G = $e.add5H(et, U, N, tt, C$[A], Fs[A]), x = et | 0, B = $e.rotrSH(r, s, 28) ^ $e.rotrBH(r, s, 34) ^ $e.rotrBH(r, s, 39), Y = $e.rotrSL(r, s, 28) ^ $e.rotrBL(r, s, 34) ^ $e.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = $e.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = $e.add3L(x, Y, ot);
      r = $e.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = $e.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = $e.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = $e.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = $e.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = $e.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = $e.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = $e.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = $e.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    Fs.fill(0), js.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, N$ = class extends Ku {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, B$ = class extends Ku {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, M$ = class extends Ku {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ta(() => new Ku());
ta(() => new N$());
ta(() => new B$());
ta(() => new M$());
function _$(t, e, n) {
  const s = j4;
  if (W$(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Gf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Qn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Qn || (Qn = {}));
let P$ = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, r1 = class extends P$ {
  constructor(e) {
    super(e);
  }
};
function Yu(t) {
  const e = [];
  return e.push(Pc(Qh(t.version, 1))), e.push(Pc(t.hash160)), cs(e);
}
function H$(t) {
  const e = [];
  return e.push(t.prefix), e.push(Yu(t.address)), t.prefix === Kf.Contract && e.push(Hc(t.contractName)), cs(e);
}
function Hc(t) {
  const e = [], n = ep(t.content), r = n.byteLength;
  return e.push(Pc(Qh(r, t.lengthPrefixBytes))), e.push(n), cs(e);
}
function U$(t) {
  const e = [];
  return e.push(Yu(t.address)), e.push(Hc(t.contractName)), e.push(Hc(t.assetName)), cs(e);
}
function o1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(H$(t.principal)), (t.conditionType === vi.Fungible || t.conditionType === vi.NonFungible) && e.push(U$(t.assetInfo)), t.conditionType === vi.NonFungible && e.push(ii(t.assetName)), e.push(t.conditionCode), t.conditionType === vi.STX || t.conditionType === vi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new r1("The post-condition amount may not be larger than 8 bytes");
    e.push(P4(t.amount, !1, 8));
  }
  return cs(e);
}
function jo(t, e) {
  return cs([t, e]);
}
function O$(t) {
  return new Uint8Array([t.type]);
}
function D$(t) {
  return t.type === Qn.OptionalNone ? new Uint8Array([t.type]) : jo(t.type, ii(t.value));
}
function F$(t) {
  const e = new Uint8Array(4);
  return Xu(e, t.buffer.length, 0), jo(t.type, np(e, t.buffer));
}
function j$(t) {
  const e = tp(H4(t.value, BigInt(R4)), Wb);
  return jo(t.type, e);
}
function R$(t) {
  const e = tp(t.value, Wb);
  return jo(t.type, e);
}
function z$(t) {
  return jo(t.type, Yu(t.address));
}
function V$(t) {
  return jo(t.type, np(Yu(t.address), Hc(t.contractName)));
}
function G$(t) {
  return jo(t.type, ii(t.value));
}
function X$(t) {
  const e = [], n = new Uint8Array(4);
  Xu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = ii(r);
    e.push(s);
  }
  return jo(t.type, cs(e));
}
function K$(t) {
  const e = [], n = new Uint8Array(4);
  Xu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = _$(s);
    e.push(Hc(o));
    const i = ii(t.data[s]);
    e.push(i);
  }
  return jo(t.type, cs(e));
}
function s1(t, e) {
  const n = [], r = e == "ascii" ? D4(t.data) : ep(t.data), s = new Uint8Array(4);
  return Xu(s, r.length, 0), n.push(s), n.push(r), jo(t.type, cs(n));
}
function Y$(t) {
  return s1(t, "ascii");
}
function q$(t) {
  return s1(t, "utf8");
}
function ii(t) {
  switch (t.type) {
    case Qn.BoolTrue:
    case Qn.BoolFalse:
      return O$(t);
    case Qn.OptionalNone:
    case Qn.OptionalSome:
      return D$(t);
    case Qn.Buffer:
      return F$(t);
    case Qn.UInt:
      return R$(t);
    case Qn.Int:
      return j$(t);
    case Qn.PrincipalStandard:
      return z$(t);
    case Qn.PrincipalContract:
      return V$(t);
    case Qn.ResponseOk:
    case Qn.ResponseErr:
      return G$(t);
    case Qn.List:
      return X$(t);
    case Qn.Tuple:
      return K$(t);
    case Qn.StringASCII:
      return Y$(t);
    case Qn.StringUTF8:
      return q$(t);
    default:
      throw new r1("Unable to serialize. Invalid Clarity Value.");
  }
}
const W$ = (t, e) => t ? ep(t).length > e : !1, Z$ = "connect-ui";
let Kl, i1, jr = !1, Wf = !1;
const is = (t, e = "") => () => {
}, J$ = (t, e) => () => {
}, Q$ = "{visibility:hidden}.hydrated{visibility:inherit}", zg = {}, t5 = "http://www.w3.org/2000/svg", e5 = "http://www.w3.org/1999/xhtml", n5 = (t) => t != null, ip = (t) => (t = typeof t, t === "object" || t === "function");
function a1(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const be = (t, e, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (u) => {
    for (let h = 0; h < u.length; h++)
      r = u[h], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !ip(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Zf(null, r) : r), o = s);
  };
  if (c(n), e) {
    const u = e.className || e.class;
    u && (e.class = typeof u != "object" ? u : Object.keys(u).filter((h) => u[h]).join(" "));
  }
  const a = Zf(t, null);
  return a.$attrs$ = e, i.length > 0 && (a.$children$ = i), a;
}, Zf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, r5 = {}, o5 = (t) => t && t.$tag$ === r5, s5 = (t, e) => t != null && !ip(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, i5 = (t) => tc(t).$hostElement$, a5 = (t, e, n) => {
  const r = ur.ce(e, n);
  return t.dispatchEvent(r), r;
}, Vg = /* @__PURE__ */ new WeakMap(), c5 = (t, e, n) => {
  let r = hu.get(t);
  L5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, hu.set(t, r);
}, l5 = (t, e, n, r) => {
  var s;
  let o = c1(e);
  const i = hu.get(o);
  if (t = t.nodeType === 11 ? t : Uo, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = Vg.get(t), a;
      if (c || Vg.set(t, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          a = Uo.createElement("style"), a.innerHTML = i;
          const u = (s = ur.$nonce$) !== null && s !== void 0 ? s : a1(Uo);
          u != null && a.setAttribute("nonce", u), t.insertBefore(a, t.querySelector("link"));
        }
        c && c.add(o);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return o;
}, u5 = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = is("attachStyles", e.$tagName$), o = l5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, c1 = (t, e) => "sc-" + t.$tagName$, Gg = (t, e, n, r, s, o) => {
  if (n !== r) {
    let i = Kg(t, e), c = e.toLowerCase();
    if (e === "class") {
      const a = t.classList, u = Xg(n), h = Xg(r);
      a.remove(...u.filter((d) => d && !h.includes(d))), a.add(...h.filter((d) => d && !u.includes(d)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Kg(qu, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && ur.rel(t, e, n, !1), r && ur.ael(t, e, r, !1);
    else {
      const a = ip(r);
      if ((i || a && r !== null) && !s)
        try {
          if (t.tagName.includes("-"))
            t[e] = r;
          else {
            const u = r ?? "";
            e === "list" ? i = !1 : (n == null || t[e] != u) && (t[e] = u);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || t.getAttribute(e) === "") && t.removeAttribute(e) : (!i || o & 4 || s) && !a && (r = r === !0 ? "" : r, t.setAttribute(e, r));
    }
  }
}, d5 = /\s/, Xg = (t) => t ? t.split(d5) : [], l1 = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, o = t && t.$attrs$ || zg, i = e.$attrs$ || zg;
  for (r in o)
    r in i || Gg(s, r, o[r], void 0, n, e.$flags$);
  for (r in i)
    Gg(s, r, o[r], i[r], n, e.$flags$);
}, ap = (t, e, n, r) => {
  const s = e.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = Uo.createTextNode(s.$text$);
  else {
    if (jr || (jr = s.$tag$ === "svg"), i = s.$elm$ = Uo.createElementNS(jr ? t5 : e5, s.$tag$), jr && s.$tag$ === "foreignObject" && (jr = !1), l1(null, s, jr), n5(Kl) && i["s-si"] !== Kl && i.classList.add(i["s-si"] = Kl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = ap(t, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? jr = !1 : i.tagName === "foreignObject" && (jr = !0);
  }
  return i;
}, u1 = (t, e, n, r, s, o) => {
  let i = t, c;
  for (i.shadowRoot && i.tagName === i1 && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = ap(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, e)));
}, d1 = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, f5 = (t, e, n, r) => {
  let s = 0, o = 0, i = e.length - 1, c = e[0], a = e[i], u = r.length - 1, h = r[0], d = r[u], g;
  for (; s <= i && o <= u; )
    c == null ? c = e[++s] : a == null ? a = e[--i] : h == null ? h = r[++o] : d == null ? d = r[--u] : El(c, h) ? (Sc(c, h), c = e[++s], h = r[++o]) : El(a, d) ? (Sc(a, d), a = e[--i], d = r[--u]) : El(c, d) ? (Sc(c, d), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++s], d = r[--u]) : El(a, h) ? (Sc(a, h), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], h = r[++o]) : (g = ap(e && e[o], n, o), h = r[++o], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  s > i ? u1(t, r[u + 1] == null ? null : r[u + 1].$elm$, n, r, o, u) : o > u && d1(e, s, i);
}, El = (t, e) => t.$tag$ === e.$tag$, Sc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (jr = o === "svg" ? !0 : o === "foreignObject" ? !1 : jr, l1(t, e, jr), r !== null && s !== null ? f5(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), u1(n, null, e, s, 0, s.length - 1)) : r !== null && d1(r, 0, r.length - 1), jr && o === "svg" && (jr = !1)) : t.$text$ !== i && (n.data = i);
}, h5 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Zf(null, null), s = o5(e) ? e : be(null, null, e);
  i1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Kl = n["s-sc"], Sc(r, s);
}, f1 = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, cp = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return f1(t, t.$ancestorComponent$), T5(() => p5(t, e));
}, p5 = (t, e) => {
  const n = is("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), w5(s, () => g5(t, r, e));
}, g5 = async (t, e, n) => {
  const r = t.$hostElement$, s = is("update", t.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && u5(t);
  const i = is("render", t.$cmpMeta$.$tagName$);
  y5(t, e), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], a = () => m5(t);
    c.length === 0 ? a() : (Promise.all(c).then(a), t.$flags$ |= 4, c.length = 0);
  }
}, y5 = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, h5(t, e);
  } catch (r) {
    Uc(r, t.$hostElement$);
  }
  return null;
}, m5 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = is("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, p1(n), r(), t.$onReadyResolve$(n), s || h1()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && up(() => cp(t, !1)), t.$flags$ &= -517;
}, h1 = (t) => {
  p1(Uo.documentElement), up(() => a5(qu, "appload", { detail: { namespace: Z$ } }));
}, w5 = (t, e) => t && t.then ? t.then(e) : e(), p1 = (t) => t.classList.add("hydrated"), b5 = (t, e) => tc(t).$instanceValues$.get(e), S5 = (t, e, n, r) => {
  const s = tc(t), o = s.$instanceValues$.get(e), i = s.$flags$, c = s.$lazyInstance$;
  n = s5(n, r.$members$[e][0]);
  const a = Number.isNaN(o) && Number.isNaN(n), u = n !== o && !a;
  (!(i & 8) || o === void 0) && u && (s.$instanceValues$.set(e, n), c && (i & 18) === 2 && cp(s, !1));
}, g1 = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return b5(this, o);
        },
        set(c) {
          S5(this, o, c, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, a) {
        ur.jmp(() => {
          const u = o.get(i);
          if (this.hasOwnProperty(u))
            a = this[u], delete this[u];
          else if (s.hasOwnProperty(u) && typeof this[u] == "number" && this[u] == a)
            return;
          this[u] = a === null && typeof this[u] == "boolean" ? !1 : a;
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
}, x5 = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = I5(n), s.then) {
        const a = J$();
        s = await s, a();
      }
      s.isProxied || (g1(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = is("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (a) {
        Uc(a);
      }
      e.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const a = c1(n);
      if (!hu.has(a)) {
        const u = is("registerStyles", n.$tagName$);
        c5(a, c, !!(n.$flags$ & 1)), u();
      }
    }
  }
  const o = e.$ancestorComponent$, i = () => cp(e, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, v5 = (t) => {
  if (!(ur.$flags$ & 1)) {
    const e = tc(t), n = e.$cmpMeta$, r = is("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            f1(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && t.hasOwnProperty(s)) {
          const i = t[s];
          delete t[s], t[s] = i;
        }
      }), x5(t, e, n);
    }
    r();
  }
}, k5 = (t) => {
  ur.$flags$ & 1 || tc(t);
}, A5 = (t, e = {}) => {
  var n;
  const r = is(), s = [], o = e.exclude || [], i = qu.customElements, c = Uo.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), u = /* @__PURE__ */ Uo.createElement("style"), h = [];
  let d, g = !0;
  Object.assign(ur, e), ur.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Uo.baseURI).href, t.map((b) => {
    b[1].map((v) => {
      const m = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      m.$members$ = v[2];
      const L = m.$tagName$, U = class extends HTMLElement {
        // StencilLazyHost
        constructor(j) {
          super(j), j = this, $5(j, m), m.$flags$ & 1 && j.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          d && (clearTimeout(d), d = null), g ? h.push(this) : ur.jmp(() => v5(this));
        }
        disconnectedCallback() {
          ur.jmp(() => k5(this));
        }
        componentOnReady() {
          return tc(this).$onReadyPromise$;
        }
      };
      m.$lazyBundleId$ = b[0], !o.includes(L) && !i.get(L) && (s.push(L), i.define(L, g1(
        U,
        m,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    u.innerHTML = s + Q$, u.setAttribute("data-styles", "");
    const b = (n = ur.$nonce$) !== null && n !== void 0 ? n : a1(Uo);
    b != null && u.setAttribute("nonce", b), c.insertBefore(u, a ? a.nextSibling : c.firstChild);
  }
  g = !1, h.length ? h.map((b) => b.connectedCallback()) : ur.jmp(() => d = setTimeout(h1, 30)), r();
}, lp = /* @__PURE__ */ new WeakMap(), tc = (t) => lp.get(t), E5 = (t, e) => lp.set(e.$lazyInstance$ = t, e), $5 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], lp.set(t, n);
}, Kg = (t, e) => e in t, Uc = (t, e) => (0, console.error)(t, e), Bd = /* @__PURE__ */ new Map(), I5 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = Bd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Bd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => l7).then(i, Uc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Bd.set(s, i), i[r]), Uc);
}, hu = /* @__PURE__ */ new Map(), qu = typeof window < "u" ? window : {}, Uo = qu.document || { head: {} }, ur = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, y1 = (t) => Promise.resolve(t), L5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Yg = [], m1 = [], C5 = (t, e) => (n) => {
  t.push(n), Wf || (Wf = !0, ur.$flags$ & 4 ? up(Jf) : ur.raf(Jf));
}, qg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Uc(n);
    }
  t.length = 0;
}, Jf = () => {
  qg(Yg), qg(m1), (Wf = Yg.length > 0) && ur.raf(Jf);
}, up = (t) => y1().then(t), T5 = /* @__PURE__ */ C5(m1), N5 = () => y1(), B5 = (t, e) => typeof window > "u" ? Promise.resolve() : N5().then(() => A5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var M5 = Object.defineProperty, _5 = Object.defineProperties, P5 = Object.getOwnPropertyDescriptors, pu = Object.getOwnPropertySymbols, w1 = Object.prototype.hasOwnProperty, b1 = Object.prototype.propertyIsEnumerable, Wg = (t, e, n) => e in t ? M5(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, Sr = (t, e) => {
  for (var n in e || (e = {})) w1.call(e, n) && Wg(t, n, e[n]);
  if (pu) for (var n of pu(e)) b1.call(e, n) && Wg(t, n, e[n]);
  return t;
}, Yr = (t, e) => _5(t, P5(e)), dp = (t, e) => {
  var n = {};
  for (var r in t) w1.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && pu) for (var r of pu(t)) e.indexOf(r) < 0 && b1.call(t, r) && (n[r] = t[r]);
  return n;
};
function fp() {
  return Ru(ss()) || window.StacksProvider || window.BlockstackProvider;
}
function Wu(t) {
  return t ? typeof t == "string" ? ji.fromName(t) : "version" in t ? t : "url" in t ? new Ef({ url: t.url }) : t.transactionVersion === zi.Mainnet ? new Ef({ url: t.client.baseUrl }) : new $f({ url: t.client.baseUrl }) : new $f();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var H5 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(H5 || {}), U5 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(U5 || {}), hp = (t) => {
  let e = t;
  if (!e) {
    let n = new Om(["store_write"], document.location.href);
    e = new Af({ appConfig: n });
  }
  return e;
};
function pp(t) {
  try {
    return hp(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var gp = (t) => {
  let e = hp(t).loadUserData().appPrivateKey, n = or.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function O5(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Ri.Mainnet]: "mainnet", [Ri.Testnet]: "testnet" }, c = Wu(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function D5(t) {
  let e = Wu(t.network), n = hp(t.userSession), r = Yr(Sr({}, t), { network: e, userSession: n });
  return Sr({ stxAddress: O5(r) }, r);
}
async function S1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Yb) : n = n.map((r) => ee(o1(r)))), new or.TokenSigner("ES256k", e).signAsync(Yr(Sr({}, t), { postConditions: n }));
}
function x1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Yb) : e = e.map((n) => ee(o1(n)))), or.createUnsecuredToken(Yr(Sr({}, t), { postConditions: e }));
}
var F5 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = Ye(c.replace(/^0x/, "")), u = B4(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Yr(Sr({}, i), { stacksTransaction: u }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, Yr(Sr({}, i), { stacksTransaction: u }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, j5 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: s } = e, o = dp(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Ff(a) : ee(ii(a)));
  if (pp(s)) {
    let { privateKey: a, publicKey: u } = gp(s), h = Yr(Sr({}, o), { functionArgs: i, txType: "contract_call", publicKey: u });
    return r && (h.appDetails = r), S1(h, a);
  }
  let c = Yr(Sr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), x1(c);
}, R5 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = dp(e, ["amount", "appDetails", "userSession"]);
  if (pp(s)) {
    let { privateKey: c, publicKey: a } = gp(s), u = Yr(Sr({}, o), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (u.appDetails = r), S1(u, c);
  }
  let i = Yr(Sr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), x1(i);
};
async function v1(t, e, n) {
  let r = await e(Yr(Sr(Sr({}, D5(t)), t), { network: Wu(t.network) }));
  return F5({ token: r, options: t }, n);
}
function z5(t, e = fp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return v1(t, j5, e);
}
function V5(t, e = fp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return v1(t, R5, e);
}
function k1(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Yr(Sr({}, t), { message: Ff(e), domain: Ff(n) }) : Yr(Sr({}, t), { message: ee(ii(e)), domain: ee(ii(n)) });
}
async function G5(t, e) {
  return new or.TokenSigner("ES256k", e).signAsync(k1(t));
}
async function X5(t) {
  let e = t, { userSession: n } = e, r = dp(e, ["userSession"]);
  if (pp(n)) {
    let { privateKey: s, publicKey: o } = gp(n), i = Yr(Sr({}, r), { publicKey: o });
    return G5(i, s);
  }
  return or.createUnsecuredToken(k1(t));
}
var K5 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(K5 || {}), A1 = "asigna-stx", Zg = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === A1 && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(q5(t, e), "*");
}), Y5 = { authenticationRequest: async (t) => Zg(t, "authenticationRequest"), transactionRequest: async (t) => Zg(t, "transactionRequest") }, q5 = (t, e) => ({ source: A1, [e]: t }), W5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Y5);
};
W5();
var Z5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function E1(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let o = ss(), i = fp();
    if (o && i) return t(n, i);
    if (typeof window > "u") return;
    B5();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : Z5, a = VA(c), u = document.createElement("connect-modal");
    u.defaultProviders = c, u.installedProviders = a, u.persistSelection = e;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let d = () => {
      u.remove(), document.body.style.overflow = h;
    };
    u.callback = (b) => {
      d(), t(n, b);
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
var $l = E1(V5), Jg = E1(z5);
function ai(t, e, n) {
  return yp(fr(t, e), n);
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
      const r = t8(BigInt(`0x${Me(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Me(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Qg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function qc(t, e = 8) {
  return (typeof t == "bigint" ? t : fr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Zu(t) {
  return parseInt(t, 16);
}
function yp(t, e = 16) {
  const n = qc(t, e);
  return Sn(n);
}
function J5(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function Q5(t, e) {
  return t & BigInt(1) << e;
}
function t8(t, e) {
  return Q5(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const e8 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Me(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += e8[n];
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
function ec(t) {
  return new TextEncoder().encode(t);
}
function mp(t) {
  return new TextDecoder().decode(t);
}
function $1(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function n8(t) {
  return String.fromCharCode.apply(null, t);
}
function r8(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function ty(t) {
  if (t.some(r8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Ju(...t) {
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
function Fn(t) {
  return Ju(...t.map((e) => typeof e == "number" ? ty([e]) : e instanceof Array ? ty(e) : e));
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
const I1 = 33, Md = 32;
function o8(t) {
  if (t.length < Md * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + Md * 2), r = t.slice(2 + Md * 2);
  return {
    recoveryId: Zu(e),
    r: n,
    s: r
  };
}
function s8(t) {
  const e = typeof t == "string" ? Sn(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function i8(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function a8(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function c8(t, e) {
  return t[e];
}
function l8(t, e, n = 0) {
  return t[n] = e, t;
}
function u8(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Gi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Qf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Qf || (Qf = {}));
const d8 = Qf.Mainnet, f8 = 128, h8 = 128, L1 = 16, Mi = 32, th = 80, Qu = 65, p8 = 32, g8 = 64, gu = 34;
var Kt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Kt || (Kt = {}));
var Te;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Te || (Te = {}));
var eh;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(eh || (eh = {}));
var Er;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Er || (Er = {}));
const Yl = ["onChainOnly", "offChainOnly", "any"], oy = {
  [Yl[0]]: Er.OnChainOnly,
  [Yl[1]]: Er.OffChainOnly,
  [Yl[2]]: Er.Any,
  [Er.OnChainOnly]: Er.OnChainOnly,
  [Er.OffChainOnly]: Er.OffChainOnly,
  [Er.Any]: Er.Any
};
function y8(t) {
  if (t in oy)
    return oy[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Yl.join(", ")}`);
}
var yu;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(yu || (yu = {}));
yu.Mainnet;
var ci;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(ci || (ci = {}));
var pr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(pr || (pr = {}));
var Pn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Pn || (Pn = {}));
var un;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(un || (un = {}));
var mu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(mu || (mu = {}));
var In;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(In || (In = {}));
var Ga;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Ga || (Ga = {}));
var nh;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(nh || (nh = {}));
var Xi;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Xi || (Xi = {}));
var sy;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(sy || (sy = {}));
var iy;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(iy || (iy = {}));
function rh(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function m8(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function C1(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function w8(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  rh(t.outputLen), rh(t.blockLen);
}
function b8(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function S8(t, e) {
  C1(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Li = {
  number: rh,
  bool: m8,
  bytes: C1,
  hash: w8,
  exists: b8,
  output: S8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const _d = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), No = (t, e) => t << 32 - e | t >>> e, x8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!x8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function v8(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function wp(t) {
  if (typeof t == "string" && (t = v8(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let T1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ea(t) {
  const e = (r) => t().update(wp(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function k8(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
class bp extends T1 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = _d(this.buffer);
  }
  update(e) {
    Li.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = wp(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = _d(e);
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
    for (let d = i; d < s; d++)
      n[d] = 0;
    k8(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = _d(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const A8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), N1 = Uint8Array.from({ length: 16 }, (t, e) => e), E8 = N1.map((t) => (9 * t + 5) % 16);
let Sp = [N1], xp = [E8];
for (let t = 0; t < 4; t++)
  for (let e of [Sp, xp])
    e.push(e[t].map((n) => A8[n]));
const B1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), $8 = Sp.map((t, e) => t.map((n) => B1[e][n])), I8 = xp.map((t, e) => t.map((n) => B1[e][n])), L8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), C8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Il = (t, e) => t << e | t >>> 32 - e;
function ay(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const Ll = new Uint32Array(16);
class T8 extends bp {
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
      Ll[b] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, u = this.h3 | 0, h = u, d = this.h4 | 0, g = d;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, m = L8[b], L = C8[b], U = Sp[b], j = xp[b], A = $8[b], N = I8[b];
      for (let P = 0; P < 16; P++) {
        const tt = Il(r + ay(b, o, c, u) + Ll[U[P]] + m, A[P]) + d | 0;
        r = d, d = u, u = Il(c, 10) | 0, c = o, o = tt;
      }
      for (let P = 0; P < 16; P++) {
        const tt = Il(s + ay(v, i, a, h) + Ll[j[P]] + L, N[P]) + g | 0;
        s = g, g = h, h = Il(a, 10) | 0, a = i, i = tt;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + u + g | 0, this.h3 + d + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    Ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const N8 = ea(() => new T8()), B8 = (t, e, n) => t & e ^ ~t & n, M8 = (t, e, n) => t & e ^ t & n ^ e & n, _8 = new Uint32Array([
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
let M1 = class extends bp {
  constructor() {
    super(64, 32, 8, !1), this.A = Rs[0] | 0, this.B = Rs[1] | 0, this.C = Rs[2] | 0, this.D = Rs[3] | 0, this.E = Rs[4] | 0, this.F = Rs[5] | 0, this.G = Rs[6] | 0, this.H = Rs[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      zs[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = zs[d - 15], b = zs[d - 2], v = No(g, 7) ^ No(g, 18) ^ g >>> 3, m = No(b, 17) ^ No(b, 19) ^ b >>> 10;
      zs[d] = m + zs[d - 7] + v + zs[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = No(c, 6) ^ No(c, 11) ^ No(c, 25), b = h + g + B8(c, a, u) + _8[d] + zs[d] | 0, m = (No(r, 2) ^ No(r, 13) ^ No(r, 22)) + M8(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    zs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class P8 extends M1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const vp = ea(() => new M1());
ea(() => new P8());
const Cl = BigInt(2 ** 32 - 1), oh = BigInt(32);
function _1(t, e = !1) {
  return e ? { h: Number(t & Cl), l: Number(t >> oh & Cl) } : { h: Number(t >> oh & Cl) | 0, l: Number(t & Cl) | 0 };
}
function H8(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = _1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const U8 = (t, e) => BigInt(t >>> 0) << oh | BigInt(e >>> 0), O8 = (t, e, n) => t >>> n, D8 = (t, e, n) => t << 32 - n | e >>> n, F8 = (t, e, n) => t >>> n | e << 32 - n, j8 = (t, e, n) => t << 32 - n | e >>> n, R8 = (t, e, n) => t << 64 - n | e >>> n - 32, z8 = (t, e, n) => t >>> n - 32 | e << 64 - n, V8 = (t, e) => e, G8 = (t, e) => t, X8 = (t, e, n) => t << n | e >>> 32 - n, K8 = (t, e, n) => e << n | t >>> 32 - n, Y8 = (t, e, n) => e << n - 32 | t >>> 64 - n, q8 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function W8(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Z8 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), J8 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Q8 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), t6 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, e6 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), n6 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, Ie = {
  fromBig: _1,
  split: H8,
  toBig: U8,
  shrSH: O8,
  shrSL: D8,
  rotrSH: F8,
  rotrSL: j8,
  rotrBH: R8,
  rotrBL: z8,
  rotr32H: V8,
  rotr32L: G8,
  rotlSH: X8,
  rotlSL: K8,
  rotlBH: Y8,
  rotlBL: q8,
  add: W8,
  add3L: Z8,
  add3H: J8,
  add4L: Q8,
  add4H: t6,
  add5H: n6,
  add5L: e6
}, [r6, o6] = Ie.split([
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
].map((t) => BigInt(t))), Vs = new Uint32Array(80), Gs = new Uint32Array(80);
class td extends bp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: u, El: h, Fh: d, Fl: g, Gh: b, Gl: v, Hh: m, Hl: L } = this;
    return [e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, u, h, d, g, b, v, m, L) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = u | 0, this.El = h | 0, this.Fh = d | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = L | 0;
  }
  process(e, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Vs[A] = e.getUint32(n), Gs[A] = e.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const N = Vs[A - 15] | 0, P = Gs[A - 15] | 0, tt = Ie.rotrSH(N, P, 1) ^ Ie.rotrSH(N, P, 8) ^ Ie.shrSH(N, P, 7), st = Ie.rotrSL(N, P, 1) ^ Ie.rotrSL(N, P, 8) ^ Ie.shrSL(N, P, 7), et = Vs[A - 2] | 0, G = Gs[A - 2] | 0, x = Ie.rotrSH(et, G, 19) ^ Ie.rotrBH(et, G, 61) ^ Ie.shrSH(et, G, 6), B = Ie.rotrSL(et, G, 19) ^ Ie.rotrBL(et, G, 61) ^ Ie.shrSL(et, G, 6), Y = Ie.add4L(st, B, Gs[A - 7], Gs[A - 16]), O = Ie.add4H(Y, tt, x, Vs[A - 7], Vs[A - 16]);
      Vs[A] = O | 0, Gs[A] = Y | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: u, Dl: h, Eh: d, El: g, Fh: b, Fl: v, Gh: m, Gl: L, Hh: U, Hl: j } = this;
    for (let A = 0; A < 80; A++) {
      const N = Ie.rotrSH(d, g, 14) ^ Ie.rotrSH(d, g, 18) ^ Ie.rotrBH(d, g, 41), P = Ie.rotrSL(d, g, 14) ^ Ie.rotrSL(d, g, 18) ^ Ie.rotrBL(d, g, 41), tt = d & b ^ ~d & m, st = g & v ^ ~g & L, et = Ie.add5L(j, P, st, o6[A], Gs[A]), G = Ie.add5H(et, U, N, tt, r6[A], Vs[A]), x = et | 0, B = Ie.rotrSH(r, s, 28) ^ Ie.rotrBH(r, s, 34) ^ Ie.rotrBH(r, s, 39), Y = Ie.rotrSL(r, s, 28) ^ Ie.rotrBL(r, s, 34) ^ Ie.rotrBL(r, s, 39), O = r & o ^ r & c ^ o & c, ot = s & i ^ s & a ^ i & a;
      U = m | 0, j = L | 0, m = b | 0, L = v | 0, b = d | 0, v = g | 0, { h: d, l: g } = Ie.add(u | 0, h | 0, G | 0, x | 0), u = c | 0, h = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Q = Ie.add3L(x, Y, ot);
      r = Ie.add3H(Q, G, B, O), s = Q | 0;
    }
    ({ h: r, l: s } = Ie.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ie.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = Ie.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: u, l: h } = Ie.add(this.Dh | 0, this.Dl | 0, u | 0, h | 0), { h: d, l: g } = Ie.add(this.Eh | 0, this.El | 0, d | 0, g | 0), { h: b, l: v } = Ie.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: m, l: L } = Ie.add(this.Gh | 0, this.Gl | 0, m | 0, L | 0), { h: U, l: j } = Ie.add(this.Hh | 0, this.Hl | 0, U | 0, j | 0), this.set(r, s, o, i, c, a, u, h, d, g, b, v, m, L, U, j);
  }
  roundClean() {
    Vs.fill(0), Gs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class s6 extends td {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class i6 extends td {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class a6 extends td {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
ea(() => new td());
ea(() => new s6());
const c6 = ea(() => new i6());
ea(() => new a6());
function P1(t) {
  if (Sn(t).byteLength != Qu)
    throw Error("Invalid signature");
  return {
    type: Kt.MessageSignature,
    data: t
  };
}
function xc(t, e) {
  return { type: Kt.Address, version: t, hash160: e };
}
function Ci(t) {
  return Ji.c32address(t.version, t.hash160);
}
function li(t, e, n) {
  const r = e || 1, s = n || f8;
  if (e2(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Kt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Wc(t) {
  const e = Ji.c32addressDecode(t);
  return {
    type: Kt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function l6(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return u6(e, n);
  } else
    return H1(t);
}
function u6(t, e) {
  const n = Wc(t), r = li(e);
  return {
    type: Kt.Principal,
    prefix: Xi.Contract,
    address: n,
    contractName: r
  };
}
function H1(t) {
  const e = Wc(t);
  return {
    type: Kt.Principal,
    prefix: Xi.Standard,
    address: e
  };
}
var vt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(vt || (vt = {}));
function d6(t) {
  if (t.type === vt.PrincipalStandard)
    return Ci(t.address);
  if (t.type === vt.PrincipalContract)
    return `${Ci(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function U1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return h6(e, n);
  } else
    return O1(t);
}
function O1(t) {
  const e = Wc(t);
  return { type: vt.PrincipalStandard, address: e };
}
function f6(t) {
  return { type: vt.PrincipalStandard, address: t };
}
function h6(t, e) {
  const n = Wc(t), r = li(e);
  return D1(n, r);
}
function D1(t, e) {
  if (ec(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: vt.PrincipalContract, address: t, contractName: e };
}
function Pd(t, e = !1) {
  switch (t.type) {
    case vt.BoolTrue:
      return !0;
    case vt.BoolFalse:
      return !1;
    case vt.Int:
    case vt.UInt:
      return e ? t.value.toString() : t.value;
    case vt.Buffer:
      return `0x${Me(t.buffer)}`;
    case vt.OptionalNone:
      return null;
    case vt.OptionalSome:
      return Ir(t.value);
    case vt.ResponseErr:
      return Ir(t.value);
    case vt.ResponseOk:
      return Ir(t.value);
    case vt.PrincipalStandard:
    case vt.PrincipalContract:
      return d6(t);
    case vt.List:
      return t.list.map((r) => Ir(r));
    case vt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = Ir(t.data[r]);
      }), n;
    case vt.StringASCII:
      return t.data;
    case vt.StringUTF8:
      return t.data;
  }
}
function Ir(t) {
  switch (t.type) {
    case vt.ResponseErr:
      return { type: Js(t), value: Pd(t, !0), success: !1 };
    case vt.ResponseOk:
      return { type: Js(t), value: Pd(t, !0), success: !0 };
    default:
      return { type: Js(t), value: Pd(t, !0) };
  }
}
function Js(t) {
  switch (t.type) {
    case vt.BoolTrue:
    case vt.BoolFalse:
      return "bool";
    case vt.Int:
      return "int";
    case vt.UInt:
      return "uint";
    case vt.Buffer:
      return `(buff ${t.buffer.length})`;
    case vt.OptionalNone:
      return "(optional none)";
    case vt.OptionalSome:
      return `(optional ${Js(t.value)})`;
    case vt.ResponseErr:
      return `(response UnknownType ${Js(t.value)})`;
    case vt.ResponseOk:
      return `(response ${Js(t.value)} UnknownType)`;
    case vt.PrincipalStandard:
    case vt.PrincipalContract:
      return "principal";
    case vt.List:
      return `(list ${t.list.length} ${t.list.length ? Js(t.list[0]) : "UnknownType"})`;
    case vt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${Js(t.data[e])})`).join(" ")})`;
    case vt.StringASCII:
      return `(string-ascii ${$1(t.data).length})`;
    case vt.StringUTF8:
      return `(string-utf8 ${ec(t.data).length})`;
  }
}
const F1 = () => ({ type: vt.BoolTrue }), j1 = () => ({ type: vt.BoolFalse }), p6 = (t) => t ? F1() : j1(), cy = BigInt("0xffffffffffffffffffffffffffffffff"), g6 = BigInt(0), ly = BigInt("0x7fffffffffffffffffffffffffffffff"), uy = BigInt("-170141183460469231731687303715884105728"), y6 = (t) => {
  const e = fr(t, !0);
  if (e > ly)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ly}`);
  if (e < uy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${uy}`);
  return { type: vt.Int, value: e };
}, qn = (t) => {
  const e = fr(t, !1);
  if (e < g6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > cy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${cy}`);
  return { type: vt.UInt, value: e };
}, kp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: vt.Buffer, buffer: t };
};
function R1() {
  return { type: vt.OptionalNone };
}
function z1(t) {
  return { type: vt.OptionalSome, value: t };
}
function m6(t) {
  return { type: vt.ResponseErr, value: t };
}
function w6(t) {
  return { type: vt.ResponseOk, value: t };
}
function V1(t) {
  return { type: vt.List, list: t };
}
function Cr(t) {
  for (const e in t)
    if (!iI(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: vt.Tuple, data: t };
}
const qe = (t) => ({ type: vt.StringASCII, data: t }), b6 = (t) => ({ type: vt.StringUTF8, data: t });
class G1 extends T1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Li.hash(e);
    const r = wp(n);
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
const X1 = (t, e, n) => new G1(t, e).update(n).digest();
X1.create = (t, e) => new G1(t, e);
Hn.hmacSha256Sync = (t, ...e) => {
  const n = X1.create(vp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Xa(t) {
  return {
    type: Kt.PublicKey,
    data: Sn(t)
  };
}
function S6(t, e, n = In.Compressed) {
  const r = o8(e.data), s = new Xr(Qg(r.r), Qg(r.s)), o = Ne.fromSignature(t, s, r.recoveryId), i = n === In.Compressed;
  return o.toHex(i);
}
function x6(t) {
  return { type: Kt.PublicKey, data: t };
}
function nc(t) {
  return !Me(t.data).startsWith("04");
}
function wu(t) {
  return t.data.slice();
}
function v6(t) {
  const e = E6(t), n = Gc(e.data.slice(0, 32), e.compressed);
  return Xa(Me(n));
}
function k6(t) {
  const e = typeof t == "string" ? t : Me(t), n = Ne.fromHex(e).toHex(!0);
  return Xa(n);
}
function A6(t) {
  const e = typeof t == "string" ? t : Me(t), n = Ne.fromHex(e).toHex(!1);
  return Xa(n);
}
function sh(t) {
  const e = t.readUInt8(), n = e === 4 ? g8 : p8;
  return x6(Fn([e, t.readBytes(n)]));
}
function E6(t) {
  const e = s8(t), n = e.length == I1;
  return { data: e, compressed: n };
}
function $6(t, e) {
  const [n, r] = Mu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = qc(r, 1) + Xr.fromHex(n).toCompactHex();
  return P1(o);
}
function I6(t) {
  return v6(t.data);
}
function L6(t, e, n) {
  return typeof t == "string" && (t = U1(t)), typeof n == "string" && (n = hy(n)), {
    type: Kt.Payload,
    payloadType: Te.TokenTransfer,
    recipient: t,
    amount: fr(e, !1),
    memo: n ?? hy("")
  };
}
function C6(t, e, n, r) {
  return typeof t == "string" && (t = Wc(t)), typeof e == "string" && (e = li(e)), typeof n == "string" && (n = li(n)), {
    type: Kt.Payload,
    payloadType: Te.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function dy(t, e, n) {
  return typeof t == "string" && (t = li(t)), typeof e == "string" && (e = O6(e)), typeof n == "number" ? {
    type: Kt.Payload,
    payloadType: Te.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Kt.Payload,
    payloadType: Te.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function T6() {
  return { type: Kt.Payload, payloadType: Te.PoisonMicroblock };
}
function fy(t, e) {
  if (t.byteLength != Mi)
    throw Error(`Coinbase buffer size must be ${Mi} bytes`);
  return e != null ? {
    type: Kt.Payload,
    payloadType: Te.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Kt.Payload,
    payloadType: Te.Coinbase,
    coinbaseBytes: t
  };
}
function N6(t, e, n) {
  if (t.byteLength != Mi)
    throw Error(`Coinbase buffer size must be ${Mi} bytes`);
  if (n.byteLength != th)
    throw Error(`VRF proof buffer size must be ${th} bytes`);
  return {
    type: Kt.Payload,
    payloadType: Te.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === vt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var ih;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(ih || (ih = {}));
function B6(t, e, n, r, s, o, i) {
  return {
    type: Kt.Payload,
    payloadType: Te.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function K1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Te.TokenTransfer:
      e.push(Mn(t.recipient)), e.push(ai(t.amount, !1, 8)), e.push(Qo(t.memo));
      break;
    case Te.ContractCall:
      e.push(Qo(t.contractAddress)), e.push(Qo(t.contractName)), e.push(Qo(t.functionName));
      const n = new Uint8Array(4);
      Gi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Mn(r));
      });
      break;
    case Te.SmartContract:
      e.push(Qo(t.contractName)), e.push(Qo(t.codeBody));
      break;
    case Te.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Qo(t.contractName)), e.push(Qo(t.codeBody));
      break;
    case Te.PoisonMicroblock:
      break;
    case Te.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Te.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Mn(t.recipient));
      break;
    case Te.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Mn(t.recipient ? z1(t.recipient) : R1())), e.push(t.vrfProof);
      break;
    case Te.TenureChange:
      e.push(Sn(t.tenureHash)), e.push(Sn(t.previousTenureHash)), e.push(Sn(t.burnViewHash)), e.push(Sn(t.previousTenureEnd)), e.push(Gi(new Uint8Array(4), t.previousTenureBlocks)), e.push(l8(new Uint8Array(1), t.cause)), e.push(Sn(t.publicKeyHash));
      break;
  }
  return Fn(e);
}
function M6(t) {
  switch (t.readUInt8Enum(Te, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Te.TokenTransfer:
      const n = io(t), r = fr(t.readBytes(8), !1), s = q1(t);
      return L6(n, r, s);
    case Te.ContractCall:
      const o = Ka(t), i = so(t), c = so(t), a = [], u = t.readUInt32BE();
      for (let A = 0; A < u; A++) {
        const N = io(t);
        a.push(N);
      }
      return C6(o, i, c, a);
    case Te.SmartContract:
      const h = so(t), d = so(t, 4, 1e5);
      return dy(h, d);
    case Te.VersionedSmartContract: {
      const A = t.readUInt8Enum(eh, (tt) => {
        throw new Error(`Cannot recognize ClarityVersion: ${tt}`);
      }), N = so(t), P = so(t, 4, 1e5);
      return dy(N, P, A);
    }
    case Te.PoisonMicroblock:
      return T6();
    case Te.Coinbase: {
      const A = t.readBytes(Mi);
      return fy(A);
    }
    case Te.CoinbaseToAltRecipient: {
      const A = t.readBytes(Mi), N = io(t);
      return fy(A, N);
    }
    case Te.NakamotoCoinbase: {
      const A = t.readBytes(Mi), N = io(t), P = t.readBytes(th);
      return N6(A, N, P);
    }
    case Te.TenureChange:
      const g = Me(t.readBytes(20)), b = Me(t.readBytes(20)), v = Me(t.readBytes(20)), m = Me(t.readBytes(32)), L = t.readUInt32BE(), U = t.readUInt8Enum(ih, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), j = Me(t.readBytes(20));
      return B6(g, b, v, m, L, U, j);
  }
}
class ed extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class ki extends ed {
  constructor(e) {
    super(e);
  }
}
class Gr extends ed {
  constructor(e) {
    super(e);
  }
}
class bu extends ed {
  constructor(e) {
    super(e);
  }
}
class Ti extends ed {
  constructor(e) {
    super(e);
  }
}
var mo;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(mo || (mo = {}));
function ah(t) {
  return P1(Me(t.readBytes(Qu)));
}
function Ia(t, e) {
  return {
    pubKeyEncoding: t,
    type: Kt.TransactionAuthField,
    contents: e
  };
}
function _6(t) {
  const e = t.readUInt8Enum(mo, (n) => {
    throw new Gr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case mo.PublicKeyCompressed:
      return Ia(In.Compressed, sh(t));
    case mo.PublicKeyUncompressed:
      return Ia(In.Uncompressed, A6(sh(t).data));
    case mo.SignatureCompressed:
      return Ia(In.Compressed, ah(t));
    case mo.SignatureUncompressed:
      return Ia(In.Uncompressed, ah(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function Ap(t) {
  return Sn(t.data);
}
function P6(t) {
  const e = [];
  switch (t.contents.type) {
    case Kt.PublicKey:
      e.push(t.pubKeyEncoding === In.Compressed ? mo.PublicKeyCompressed : mo.PublicKeyUncompressed), e.push(wu(k6(t.contents.data)));
      break;
    case Kt.MessageSignature:
      e.push(t.pubKeyEncoding === In.Compressed ? mo.SignatureCompressed : mo.SignatureUncompressed), e.push(Ap(t.contents));
      break;
  }
  return Fn(e);
}
function Qo(t) {
  switch (t.type) {
    case Kt.Address:
      return Zc(t);
    case Kt.Principal:
      return Y1(t);
    case Kt.LengthPrefixedString:
      return Ya(t);
    case Kt.MemoString:
      return D6(t);
    case Kt.AssetInfo:
      return W1(t);
    case Kt.PostCondition:
      return J1(t);
    case Kt.PublicKey:
      return wu(t);
    case Kt.LengthPrefixedList:
      return Ip(t);
    case Kt.Payload:
      return K1(t);
    case Kt.TransactionAuthField:
      return P6(t);
    case Kt.MessageSignature:
      return Ap(t);
  }
}
function H6() {
  return {
    type: Kt.Address,
    version: mu.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Ep(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === un.SerializeP2PKH || e === un.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === un.SerializeP2WPKH || e === un.SerializeP2WSH || e === un.SerializeP2WSHNonSequential) && !r.every(nc))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case un.SerializeP2PKH:
      return xc(t, nI(r[0].data));
    case un.SerializeP2WPKH:
      return xc(t, rI(r[0].data));
    case un.SerializeP2SH:
    case un.SerializeP2SHNonSequential:
      return xc(t, oI(n, r.map(wu)));
    case un.SerializeP2WSH:
    case un.SerializeP2WSHNonSequential:
      return xc(t, sI(n, r.map(wu)));
  }
}
function Zc(t) {
  const e = [];
  return e.push(Sn(qc(t.version, 1))), e.push(Sn(t.hash160)), Fn(e);
}
function Ka(t) {
  const e = Zu(Me(t.readBytes(1))), n = Me(t.readBytes(20));
  return { type: Kt.Address, version: e, hash160: n };
}
function Y1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Zc(t.address)), t.prefix === Xi.Contract && e.push(Ya(t.contractName)), Fn(e);
}
function U6(t) {
  const e = t.readUInt8Enum(Xi, (s) => {
    throw new Gr(`Unexpected Principal payload type: ${s}`);
  }), n = Ka(t);
  if (e === Xi.Standard)
    return { type: Kt.Principal, prefix: e, address: n };
  const r = so(t);
  return {
    type: Kt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ya(t) {
  const e = [], n = ec(t.content), r = n.byteLength;
  return e.push(Sn(qc(r, t.lengthPrefixBytes))), e.push(n), Fn(e);
}
function so(t, e, n) {
  e = e || 1;
  const r = Zu(Me(t.readBytes(e))), s = mp(t.readBytes(r));
  return li(s, e, n ?? 128);
}
function O6(t) {
  return li(t, 4, 1e5);
}
function hy(t) {
  if (t && e2(t, gu))
    throw new Error(`Memo exceeds maximum length of ${gu} bytes`);
  return { type: Kt.MemoString, content: t };
}
function D6(t) {
  const e = [], n = ec(t.content), r = eI(Me(n), gu * 2);
  return e.push(Sn(r)), Fn(e);
}
function q1(t) {
  let e = mp(t.readBytes(gu));
  return e = e.replace(/\u0000*$/, ""), { type: Kt.MemoString, content: e };
}
function W1(t) {
  const e = [];
  return e.push(Zc(t.address)), e.push(Ya(t.contractName)), e.push(Ya(t.assetName)), Fn(e);
}
function ch(t) {
  return {
    type: Kt.AssetInfo,
    address: Ka(t),
    contractName: so(t),
    assetName: so(t)
  };
}
function $p(t, e) {
  return {
    type: Kt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function Ip(t) {
  const e = t.values, n = [];
  n.push(Sn(qc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Qo(r));
  return Fn(n);
}
function Z1(t, e, n) {
  const r = Zu(Me(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Kt.Address:
        s.push(Ka(t));
        break;
      case Kt.LengthPrefixedString:
        s.push(so(t));
        break;
      case Kt.MemoString:
        s.push(q1(t));
        break;
      case Kt.AssetInfo:
        s.push(ch(t));
        break;
      case Kt.PostCondition:
        s.push(F6(t));
        break;
      case Kt.PublicKey:
        s.push(sh(t));
        break;
      case Kt.TransactionAuthField:
        s.push(_6(t));
        break;
    }
  return $p(s, n);
}
function J1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(Y1(t.principal)), (t.conditionType === pr.Fungible || t.conditionType === pr.NonFungible) && e.push(W1(t.assetInfo)), t.conditionType === pr.NonFungible && e.push(Mn(t.assetName)), e.push(t.conditionCode), t.conditionType === pr.STX || t.conditionType === pr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new ki("The post-condition amount may not be larger than 8 bytes");
    e.push(ai(t.amount, !1, 8));
  }
  return Fn(e);
}
function F6(t) {
  const e = t.readUInt8Enum(pr, (i) => {
    throw new Gr(`Could not read ${i} as PostConditionType`);
  }), n = U6(t);
  let r, s, o;
  switch (e) {
    case pr.STX:
      return r = t.readUInt8Enum(Ga, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Me(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case pr.Fungible:
      return s = ch(t), r = t.readUInt8Enum(Ga, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Me(t.readBytes(8))}`), {
        type: Kt.PostCondition,
        conditionType: pr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case pr.NonFungible:
      s = ch(t);
      const i = io(t);
      return r = t.readUInt8Enum(nh, (c) => {
        throw new Gr(`Could not read ${c} as FungibleConditionCode`);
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
function Ro(t, e) {
  return Fn([t, e]);
}
function j6(t) {
  return new Uint8Array([t.type]);
}
function R6(t) {
  return t.type === vt.OptionalNone ? new Uint8Array([t.type]) : Ro(t.type, Mn(t.value));
}
function z6(t) {
  const e = new Uint8Array(4);
  return Gi(e, t.buffer.length, 0), Ro(t.type, Ju(e, t.buffer));
}
function V6(t) {
  const e = yp(J5(t.value, BigInt(h8)), L1);
  return Ro(t.type, e);
}
function G6(t) {
  const e = yp(t.value, L1);
  return Ro(t.type, e);
}
function X6(t) {
  return Ro(t.type, Zc(t.address));
}
function K6(t) {
  return Ro(t.type, Ju(Zc(t.address), Ya(t.contractName)));
}
function Y6(t) {
  return Ro(t.type, Mn(t.value));
}
function q6(t) {
  const e = [], n = new Uint8Array(4);
  Gi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Mn(r);
    e.push(s);
  }
  return Ro(t.type, Fn(e));
}
function W6(t) {
  const e = [], n = new Uint8Array(4);
  Gi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = li(s);
    e.push(Ya(o));
    const i = Mn(t.data[s]);
    e.push(i);
  }
  return Ro(t.type, Fn(e));
}
function Q1(t, e) {
  const n = [], r = e == "ascii" ? $1(t.data) : ec(t.data), s = new Uint8Array(4);
  return Gi(s, r.length, 0), n.push(s), n.push(r), Ro(t.type, Fn(n));
}
function Z6(t) {
  return Q1(t, "ascii");
}
function J6(t) {
  return Q1(t, "utf8");
}
function Mn(t) {
  switch (t.type) {
    case vt.BoolTrue:
    case vt.BoolFalse:
      return j6(t);
    case vt.OptionalNone:
    case vt.OptionalSome:
      return R6(t);
    case vt.Buffer:
      return z6(t);
    case vt.UInt:
      return G6(t);
    case vt.Int:
      return V6(t);
    case vt.PrincipalStandard:
      return X6(t);
    case vt.PrincipalContract:
      return K6(t);
    case vt.ResponseOk:
    case vt.ResponseErr:
      return Y6(t);
    case vt.List:
      return q6(t);
    case vt.Tuple:
      return W6(t);
    case vt.StringASCII:
      return Z6(t);
    case vt.StringUTF8:
      return J6(t);
    default:
      throw new ki("Unable to serialize. Invalid Clarity Value.");
  }
}
function Q6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const py = /* @__PURE__ */ new Map();
function t2(t, e) {
  const n = py.get(t);
  if (n !== void 0)
    return n(e);
  const r = Q6(t);
  return py.set(t, r), t2(t, e);
}
class Ic {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return u8(this.readBytes(4), 0);
  }
  readUInt8() {
    return c8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return i8(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Me(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Me(n);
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
    if (t2(e, r))
      return r;
    throw n(r);
  }
}
function io(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new Ic(Sn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new Ic(t) : e = t;
  switch (e.readUInt8Enum(vt, (r) => {
    throw new Gr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case vt.Int:
      return y6(e.readBytes(16));
    case vt.UInt:
      return qn(e.readBytes(16));
    case vt.Buffer:
      const r = e.readUInt32BE();
      return kp(e.readBytes(r));
    case vt.BoolTrue:
      return F1();
    case vt.BoolFalse:
      return j1();
    case vt.PrincipalStandard:
      const s = Ka(e);
      return f6(s);
    case vt.PrincipalContract:
      const o = Ka(e), i = so(e);
      return D1(o, i);
    case vt.ResponseOk:
      return w6(io(e));
    case vt.ResponseErr:
      return m6(io(e));
    case vt.OptionalNone:
      return R1();
    case vt.OptionalSome:
      return z1(io(e));
    case vt.List:
      const c = e.readUInt32BE(), a = [];
      for (let m = 0; m < c; m++)
        a.push(io(e));
      return V1(a);
    case vt.Tuple:
      const u = e.readUInt32BE(), h = {};
      for (let m = 0; m < u; m++) {
        const L = so(e).content;
        if (L === void 0)
          throw new Gr('"content" is undefined');
        h[L] = io(e);
      }
      return Cr(h);
    case vt.StringASCII:
      const d = e.readUInt32BE(), g = n8(e.readBytes(d));
      return qe(g);
    case vt.StringUTF8:
      const b = e.readUInt32BE(), v = mp(e.readBytes(b));
      return b6(v);
    default:
      throw new Gr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const tI = (t) => t.length % 2 == 0 ? t : `0${t}`, eI = (t, e) => t.padEnd(e, "0"), e2 = (t, e) => t ? ec(t).length > e : !1;
function lh(t) {
  return mb(t);
}
const Oc = (t) => N8(vp(t)), Lp = (t) => Me(c6(t)), nI = (t) => Me(Oc(t)), rI = (t) => {
  const e = Oc(t), n = Ju(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Oc(n);
  return Me(r);
}, oI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Fn(n), s = Oc(r);
  return Me(s);
}, sI = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Fn(n), s = vp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Fn(o), c = Oc(i);
  return Me(c);
};
function iI(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function n2(t) {
  const e = Mn(t);
  return `0x${Me(e)}`;
}
function aI(t) {
  return io(t);
}
const Ta = (t) => {
  try {
    return Ji.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function Cp() {
  return {
    type: Kt.MessageSignature,
    data: Me(new Uint8Array(Qu))
  };
}
function r2(t, e, n, r) {
  const s = Ep(0, t, 1, [Xa(e)]).hash160, o = nc(Xa(e)) ? In.Compressed : In.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: fr(n, !1),
    fee: fr(r, !1),
    keyEncoding: o,
    signature: Cp()
  };
}
function Dc(t) {
  return "signature" in t;
}
function gy(t) {
  return t === un.SerializeP2SH || t === un.SerializeP2WSH;
}
function cI(t) {
  return t === un.SerializeP2SHNonSequential || t === un.SerializeP2WSHNonSequential;
}
function yy(t) {
  const e = lh(t);
  return e.nonce = 0, e.fee = 0, Dc(e) ? e.signature = Cp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function lI(t) {
  const e = [
    t.hashMode,
    Sn(t.signer),
    ai(t.nonce, !1, 8),
    ai(t.fee, !1, 8),
    t.keyEncoding,
    Ap(t.signature)
  ];
  return Fn(e);
}
function uI(t) {
  const e = [
    t.hashMode,
    Sn(t.signer),
    ai(t.nonce, !1, 8),
    ai(t.fee, !1, 8)
  ], n = $p(t.fields);
  e.push(Ip(n));
  const r = new Uint8Array(2);
  return a8(r, t.signaturesRequired, 0), e.push(r), Fn(e);
}
function dI(t, e) {
  const n = Me(e.readBytes(20)), r = BigInt(`0x${Me(e.readBytes(8))}`), s = BigInt(`0x${Me(e.readBytes(8))}`), o = e.readUInt8Enum(In, (c) => {
    throw new Gr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === un.SerializeP2WPKH && o != In.Compressed)
    throw new Gr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = ah(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function fI(t, e) {
  const n = Me(e.readBytes(20)), r = BigInt("0x" + Me(e.readBytes(8))), s = BigInt("0x" + Me(e.readBytes(8))), o = Z1(e, Kt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const u of o)
    switch (u.contents.type) {
      case Kt.PublicKey:
        nc(u.contents) || (i = !0);
        break;
      case Kt.MessageSignature:
        if (u.pubKeyEncoding === In.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Ti("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === un.SerializeP2WSH || t === un.SerializeP2WSHNonSequential))
    throw new Ti("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function Hd(t) {
  return Dc(t) ? lI(t) : uI(t);
}
function Ud(t) {
  const e = t.readUInt8Enum(un, (n) => {
    throw new Gr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === un.SerializeP2PKH || e === un.SerializeP2WPKH ? dI(e, t) : fI(e, t);
}
function o2(t, e, n, r) {
  const o = t + Me(new Uint8Array([e])) + Me(ai(n, !1, 8)) + Me(ai(r, !1, 8));
  if (Sn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Lp(Sn(o));
}
function s2(t, e, n) {
  const r = 33 + Qu, s = nc(e) ? In.Compressed : In.Uncompressed, o = t + tI(s.toString(16)) + n.data, i = Sn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Lp(i);
}
function hI(t, e, n, r, s) {
  const o = o2(t, e, n, r), i = $6(s, o), c = I6(s), a = s2(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function i2(t, e, n, r, s, o) {
  const i = o2(t, e, n, r), c = Xa(S6(i, o, s)), a = s2(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function pI() {
  const t = r2(un.SerializeP2PKH, "", 0, 0);
  return t.signer = H6().hash160, t.keyEncoding = In.Compressed, t.signature = Cp(), t;
}
function my(t, e, n) {
  return Dc(t) ? gI(t, e, n) : yI(t, e, n);
}
function gI(t, e, n) {
  const { pubKey: r, nextSigHash: s } = i2(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = Ep(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new Ti(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function yI(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Kt.PublicKey:
        nc(a.contents) || (o = !0), r.push(a.contents);
        break;
      case Kt.MessageSignature:
        a.pubKeyEncoding === In.Uncompressed && (o = !0);
        const { pubKey: u, nextSigHash: h } = i2(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (gy(t.hashMode) && (s = h), r.push(u), i += 1, i === 65536)
          throw new Ti("Too many signatures");
        break;
    }
  if (gy(t.hashMode) && i !== t.signaturesRequired || cI(t.hashMode) && i < t.signaturesRequired)
    throw new Ti("Incorrect number of signatures");
  if (o && (t.hashMode === un.SerializeP2WSH || t.hashMode === un.SerializeP2WSHNonSequential))
    throw new Ti("Uncompressed keys are not allowed in this hash mode");
  const c = Ep(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Ti(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function a2(t) {
  return {
    authType: Pn.Standard,
    spendingCondition: t
  };
}
function c2(t, e) {
  return {
    authType: Pn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || r2(un.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function wy(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Pn.Standard:
        return a2(yy(t.spendingCondition));
      case Pn.Sponsored:
        return c2(yy(t.spendingCondition), pI());
      default:
        throw new bu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function mI(t, e) {
  switch (t.authType) {
    case Pn.Standard:
      return my(t.spendingCondition, e, Pn.Standard);
    case Pn.Sponsored:
      return my(t.spendingCondition, e, Pn.Standard);
    default:
      throw new bu("Invalid origin auth type");
  }
}
function wI(t, e) {
  switch (t.authType) {
    case Pn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: fr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case Pn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: fr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function bI(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: fr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function SI(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: fr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function xI(t, e) {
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
function vI(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Pn.Standard:
      e.push(Hd(t.spendingCondition));
      break;
    case Pn.Sponsored:
      e.push(Hd(t.spendingCondition)), e.push(Hd(t.sponsorSpendingCondition));
      break;
  }
  return Fn(e);
}
function kI(t) {
  const e = t.readUInt8Enum(Pn, (r) => {
    throw new Gr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Pn.Standard:
      return n = Ud(t), a2(n);
    case Pn.Sponsored:
      n = Ud(t);
      const r = Ud(t);
      return c2(n, r);
  }
}
function AI(t, e, n) {
  return typeof t == "string" && (t = l6(t)), {
    type: Kt.PostCondition,
    conditionType: pr.STX,
    principal: t,
    conditionCode: e,
    amount: fr(n, !1)
  };
}
class EI {
  constructor(e, n, r, s, o, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: fr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? d8, this.postConditionMode = o ?? ci.Deny, this.postConditions = s ?? $p([]), i)
      this.anchorMode = y8(i);
    else
      switch (r.payloadType) {
        case Te.Coinbase:
        case Te.CoinbaseToAltRecipient:
        case Te.NakamotoCoinbase:
        case Te.PoisonMicroblock:
        case Te.TenureChange:
          this.anchorMode = Er.OnChainOnly;
          break;
        case Te.ContractCall:
        case Te.SmartContract:
        case Te.VersionedSmartContract:
        case Te.TokenTransfer:
          this.anchorMode = Er.Any;
          break;
      }
  }
  signBegin() {
    const e = lh(this);
    return e.auth = wy(e.auth), e.txid();
  }
  verifyBegin() {
    const e = lh(this);
    return e.auth = wy(e.auth), e.txid();
  }
  verifyOrigin() {
    return mI(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, Pn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === Pn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, Pn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = this.auth.spendingCondition;
    if (n && !Dc(n)) {
      const r = nc(e);
      n.fields.push(Ia(r ? In.Compressed : In.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = hI(n, r, e.fee, e.nonce, s);
    return Dc(e) ? e.signature = o : e.fields.push(Ia(s.data.byteLength === I1 ? In.Compressed : In.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return Lp(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Pn.Sponsored)
      throw new bu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = xI(this.auth, e);
  }
  setFee(e) {
    this.auth = wI(this.auth, e);
  }
  setNonce(e) {
    this.auth = bI(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != Pn.Sponsored)
      throw new bu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = SI(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new ki('"version" is undefined');
    if (this.chainId === void 0)
      throw new ki('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ki('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new ki('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new ki('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Gi(n, this.chainId, 0), e.push(n), e.push(vI(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Ip(this.postConditions)), e.push(K1(this.payload)), Fn(e);
  }
}
function Ws(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new Ic(Sn(t.slice(2))) : e = new Ic(Sn(t)) : t instanceof Uint8Array ? e = new Ic(t) : e = t;
  const n = e.readUInt8Enum(yu, (u) => {
    throw new Error(`Could not parse ${u} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = kI(e), o = e.readUInt8Enum(Er, (u) => {
    throw new Error(`Could not parse ${u} as AnchorMode`);
  }), i = e.readUInt8Enum(ci, (u) => {
    throw new Error(`Could not parse ${u} as PostConditionMode`);
  }), c = Z1(e, Kt.PostCondition), a = M6(e);
  return new EI(n, s, a, c, i, o, r);
}
function $I(t, e, n) {
  return AI(H1(t), e, n);
}
const II = p6, Lc = qn, LI = kp;
const l2 = (t) => {
  let e = "";
  for (const n of t)
    e += n.toString(16).padStart(2, "0");
  return e;
}, CI = /* @__PURE__ */ new Set([4001, -31001]), TI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], NI = ["result", "data", "payload", "response", "params"], by = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], nd = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), na = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, rs = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, BI = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), u2 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => BI(o, r)) === s
  );
}, d2 = (t) => t ? u2(na()).some(
  (e) => {
    var n;
    return e.id === t && (nd(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, f2 = () => {
  if (typeof window > "u")
    return;
  const t = na(), e = u2(t).filter(
    (n) => {
      var r;
      return nd(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = rs(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of TI) {
    const r = rs(t, n) ?? (t === window ? void 0 : rs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, MI = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = na(), n = rs(e, t) ?? (e === window ? void 0 : rs(window, t)) ?? Ru(t);
  if (n)
    return n;
  if (nd(t) || d2(t))
    return f2();
}, ti = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, _I = ["blockstack-session", "blockstack"], PI = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of _I) {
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
PI();
const rd = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Rr = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, HI = (t) => {
  const e = Rr(t);
  if (!e)
    return null;
  const n = rd(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, UI = (t) => {
  const e = Rr(t);
  if (!e)
    return null;
  const n = rd(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Su = (t, e = "mainnet") => {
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
      return Su(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Su(r, e);
  }
  return e;
}, bo = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, OI = (t) => typeof t == "string" ? rd(t) : l2(Mn(t)), DI = (t) => typeof t == "string" ? rd(t) : l2(J1(t)), FI = (t) => t === ci.Allow ? "allow" : "deny", Fc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return Ta(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = Fc(s, e + 1);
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
    const o = Fc(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && Ta(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Ta(n.testnet) ? n.testnet.trim() : null;
}, uh = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, Tp = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && CI.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Ki = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Rr(n == null ? void 0 : n.message) ?? Rr(e.message) ?? Rr(e.error) ?? Rr(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, qa = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Ki(e);
    if (e.status === "error")
      throw Ki(e.result ?? e);
  }
  return t;
}, dh = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return qa(r);
  } catch (r) {
    throw Ki(r);
  }
}, Np = () => f2(), Bp = () => {
  if (typeof window > "u")
    return;
  const t = na();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = rs(t, e) ?? (t === window ? void 0 : rs(window, e));
    if (n)
      return n;
  }
}, Sy = () => {
  if (typeof window > "u")
    return;
  const t = Bp();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = na();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = rs(e, n) ?? (e === window ? void 0 : rs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Na = (t) => {
  var r, s;
  const e = ss();
  if (nd(e) || d2(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = na() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === Np();
}, Od = (t) => {
  const e = UI(t);
  if (!e)
    return null;
  try {
    const n = Ws(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, xu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = Od(t), r = HI(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Rr(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const c of t) {
      const a = xu(c, e + 1);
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
    if (Od(s[c])) {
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
  for (const c of by) {
    const a = Od(s[c]);
    if (a)
      return {
        ...s,
        txId: a,
        txid: a,
        txRaw: Rr(s[c]) ?? void 0
      };
  }
  for (const c of NI) {
    const a = s[c], u = xu(a, e + 1);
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
}, Cc = (t) => {
  const e = xu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, jI = (t) => {
  const e = xu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, RI = (t) => ({
  ...t,
  fee: bo(t.fee),
  nonce: bo(t.nonce),
  sponsored: t.sponsored === !0
}), zI = (t) => ({
  ...t,
  fee: bo(t.fee),
  nonce: bo(t.nonce),
  sponsored: t.sponsored === !0
}), h2 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => DI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => OI(n)),
    network: Su(t.network),
    address: t.stxAddress,
    fee: bo(t.fee),
    nonce: bo(t.nonce),
    sponsored: t.sponsored ?? !1,
    postConditionMode: FI(t.postConditionMode),
    postConditions: e
  };
}, VI = (t) => {
  const e = h2(t);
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
  amount: bo(t.amount) ?? "0",
  memo: t.memo,
  network: Su(t.network),
  address: t.stxAddress,
  fee: bo(t.fee),
  nonce: bo(t.nonce),
  sponsored: t.sponsored ?? !1
}), p2 = "WALLET_ADDRESS_MISMATCH";
let vy = 9e4;
const GI = 45e3;
let Tc = null;
const fh = (t) => {
  t && (Tc = { address: t, at: Date.now() });
}, XI = () => {
  Tc = null;
}, KI = () => Tc && Date.now() - Tc.at <= GI ? Tc.address : null, YI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, qI = async (t) => {
  XI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = qa(await t.request("wallet_connect")), n = Fc(e);
  return fh(n), n;
}, g2 = async (t, e, n, r) => {
  try {
    return qa(await t.request(e, n));
  } catch (s) {
    const o = Ki(s);
    if (!YI(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: o.message
    });
    let i = null;
    try {
      i = await qI(t);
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
        { code: i ? p2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return qa(await t.request(e, n));
    } catch (c) {
      throw Ki(c);
    }
  }
};
let ky = 3e4;
const WI = (t, e) => {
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
}, y2 = async (t, e, n) => {
  const r = (a, u) => {
    if (e && a !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${u}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: p2 }
      );
    return a;
  }, s = KI();
  if (s)
    return ti(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ti(n, "account-read");
  try {
    const a = qa(
      await WI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Fc(a), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (a) {
    if (Tp(a))
      throw Ki(a);
    ti(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (o)
    return fh(o), r(o, "wallet_getAccount");
  let i;
  ti(n, "account-reconnect");
  try {
    i = qa(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Ki(a);
  }
  const c = Fc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return fh(c), r(c, "wallet_connect");
}, ZI = async (t, e) => {
  if (!Na(t)) {
    ti(e.onProgress, "signing-request");
    const a = await dh(
      t,
      "stx_callContract",
      h2(e)
    );
    return Cc(a);
  }
  const n = Np();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var h;
    s = await y2(n, e.stxAddress, e.onProgress), r = "stx_callContract", ti(e.onProgress, "signing-request");
    const a = VI(e);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: ss(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((h = a.postConditions) == null ? void 0 : h.length) ?? 0,
      expectedAddress: e.stxAddress,
      activeAddress: s
    });
    const u = await g2(
      n,
      "stx_callContract",
      a,
      e.stxAddress ?? s
    );
    return Cc(u);
  };
  let i;
  const c = new Promise((a, u) => {
    i = setTimeout(() => {
      u(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              vy / 1e3
            )}s (provider=${ss() ?? "unknown"}, expected=${e.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${e.contractAddress}.${e.contractName}::${e.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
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
}, JI = async (t, e) => {
  if (!Na(t)) {
    const o = await dh(
      t,
      "stx_transferStx",
      xy(e)
    );
    return Cc(o);
  }
  const n = Bp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await dh(
      n,
      "stx_transferStx",
      xy(e)
    );
    return Cc(o);
  }
  const r = Np();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await y2(r, e.stxAddress);
  const s = await g2(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: bo(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: bo(e.fee) } : {}
    },
    e.stxAddress
  );
  return Cc(s);
}, QI = () => ss(), Mp = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = ss(), e = t ? MI(t) : void 0;
  if (e)
    return e;
  const n = na() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, tL = (t, e) => {
  const n = Mp(), r = RI(t);
  return ti(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ti(t.onProgress, "legacy-request"), Jg(r, e)) : void ZI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (uh(s) && !Na(n)) {
      Jg(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), Tp(s)) {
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
  const n = Mp(), r = zI({
    ...t,
    onFinish: (s) => {
      var o;
      (o = t.onFinish) == null || o.call(t, jI(s));
    }
  });
  if (!n || typeof n.request != "function")
    return $l(r, e);
  if (Na(n) && !Bp()) {
    const s = Sy();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: ss(),
        route: "legacy-transaction-request"
      }), $l(r, s);
  }
  return void JI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (uh(s) && Na(n)) {
      const c = Sy();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: ss(),
          route: "legacy-transaction-request"
        }), $l(r, c);
        return;
      }
    }
    if (uh(s) && !Na(n)) {
      $l(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), Tp(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, eL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Ey = (t) => n2(t).replace(/^0x/, ""), $y = "This wallet cannot sign messages. Try Xverse or Leather.", Iy = (t) => typeof (t == null ? void 0 : t.request) == "function", Ly = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", nL = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, rL = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function oL(t, e) {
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
async function sL(t, e) {
  const n = await X5({
    domain: e.domain,
    message: e.message,
    network: Wu(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? eL()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Dd(t) {
  var s, o;
  const e = QI() || "", n = /xverse/i.test(e);
  let r = Mp();
  if (n && !Ly(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (Ly(r))
    try {
      return await sL(r, t);
    } catch (i) {
      if (n || !Iy(r) || !rL(i)) throw i;
    }
  if (!n && Iy(r))
    try {
      return await oL(r, t);
    } catch (i) {
      throw nL(i) ? new Error($y) : i;
    }
  throw new Error($y);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function iL(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function od(t, ...e) {
  if (!iL(t))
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
function aL(t, e) {
  od(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function hh(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Fd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function Bo(t, e) {
  return t << 32 - e | t >>> e;
}
const cL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", lL = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function m2(t) {
  if (od(t), cL)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += lL[t[n]];
  return e;
}
function uL(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function w2(t) {
  return typeof t == "string" && (t = uL(t)), od(t), t;
}
class dL {
}
function fL(t) {
  const e = (r) => t().update(w2(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function hL(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, u = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + u, c, r);
}
function pL(t, e, n) {
  return t & e ^ ~t & n;
}
function gL(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class yL extends dL {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = Fd(this.buffer);
  }
  update(e) {
    Cy(this), e = w2(e), od(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Fd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Cy(this), aL(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, hh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let d = i; d < s; d++)
      n[d] = 0;
    hL(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Fd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const u = a / 4, h = this.get();
    if (u > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < u; d++)
      c.setUint32(4 * d, h[d], o);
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
const Xs = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), mL = /* @__PURE__ */ Uint32Array.from([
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
]), Ks = /* @__PURE__ */ new Uint32Array(64);
class wL extends yL {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Xs[0] | 0, this.B = Xs[1] | 0, this.C = Xs[2] | 0, this.D = Xs[3] | 0, this.E = Xs[4] | 0, this.F = Xs[5] | 0, this.G = Xs[6] | 0, this.H = Xs[7] | 0;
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
    for (let d = 0; d < 16; d++, n += 4)
      Ks[d] = e.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const g = Ks[d - 15], b = Ks[d - 2], v = Bo(g, 7) ^ Bo(g, 18) ^ g >>> 3, m = Bo(b, 17) ^ Bo(b, 19) ^ b >>> 10;
      Ks[d] = m + Ks[d - 7] + v + Ks[d - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: u, H: h } = this;
    for (let d = 0; d < 64; d++) {
      const g = Bo(c, 6) ^ Bo(c, 11) ^ Bo(c, 25), b = h + g + pL(c, a, u) + mL[d] + Ks[d] | 0, m = (Bo(r, 2) ^ Bo(r, 13) ^ Bo(r, 22)) + gL(r, s, o) | 0;
      h = u, u = a, a = c, c = i + b | 0, i = o, o = s, s = r, r = b + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, u = u + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, a, u, h);
  }
  roundClean() {
    hh(Ks);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), hh(this.buffer);
  }
}
const bL = /* @__PURE__ */ fL(() => new wL()), b2 = bL, SL = "xtrata.xyz/radio/listening-wallet", xL = "Link a temporary listening wallet for pay-per-play; no spending permission", $r = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && Ta(t), vL = (t) => ({
  domain: Cr({ name: qe(SL), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({
    purpose: qe(xL),
    main: qe(t.main),
    listening: qe(t.listening),
    issued: qn(t.issued)
  })
}), Ty = 1000000n, es = 1000000n, vu = 50n, En = 3000n, ao = 300n, gc = 3000n, kL = 50000n, AL = 300n, EL = 200n, sd = 15000n, Gn = (t) => t + vu;
function ro(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Ty}.${(n % Ty).toString().padStart(6, "0")}`;
}
function jd(t, e = ao) {
  return t <= En ? 0 : Number((t - En) / Gn(e));
}
function Rd(t, e = 0n) {
  const n = es - t - e;
  return n > 0n ? n : 0n;
}
function $L(t, e = ao) {
  return t > es ? "over" : t < En + Gn(e) ? "empty" : t < kL ? "low" : "ok";
}
const S2 = 10000n, _p = 1000000n, ku = 3000n, IL = (t, e) => `${t}#gift=${e}`, LL = 100, yc = (t, e = ao) => t <= En ? 0 : Number((t - En) / Gn(e)), Ny = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), Pp = "xtrata.xyz/radio/gifts", By = 40, CL = "Create an Xtrata radio gift player", ql = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), TL = /^[^\u0000-\u001f\u007f<>]+$/u;
function My(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && TL.test(t) : !n;
}
function x2(t) {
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
const v2 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return m2(b2(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, NL = (t) => ({
  domain: Cr({ name: qe(Pp), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({
    purpose: qe(CL),
    admin: qe(t.admin),
    player: qe(t.hash),
    issued: qn(t.issued)
  })
}), Lr = (t) => t.tracks.filter((e) => !e.hidden), BL = (t) => t.tracks.find((e) => e.hidden) ?? null, zd = [300, 500, 1e3], k2 = "xtrata.xyz/music/release", ML = "Release music on Xtrata Music; no spending permission", _L = (t) => ({
  domain: Cr({ name: qe(k2), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({ purpose: qe(ML), artist: qe(t.artist), release: qe(t.hash), issued: qn(t.issued) })
}), PL = "Set the price of my release on Xtrata Music; no spending permission", A2 = 100000n, E2 = 1000000000n, HL = (t) => t === 0n || t >= A2 && t <= E2, UL = (t) => ({
  domain: Cr({ name: qe(k2), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({ purpose: qe(PL), artist: qe(t.artist), release: qe(t.release), price: qn(BigInt(t.price)), issued: qn(t.issued) })
});
function OL(t) {
  const e = (n, r, s) => Cr({ to: O1(n), ustx: qn(BigInt(r)), memo: kp(new TextEncoder().encode(s)) });
  return [V1([e(t.artist, t.artistAmount, t.memo), e(t.playsTo, t.plays, t.playsMemo)])];
}
const uo = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, DL = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, FL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", jL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", RL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function zL(t) {
  var n, r, s, o;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((s = e["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = e["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || RL.some((i, c) => {
    var a;
    return ((a = e["core-" + (c + 1)]) == null ? void 0 : a.value) !== FL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const $2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Vd = 3, VL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", GL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", _y = 1, [ph, I2] = $2.split("."), eo = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function gh(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function XL(t) {
  return eo(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function oi(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function L2(t, e = []) {
  const n = await oi(`/v2/contracts/call-read/${ph}/${I2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: ph, arguments: e.map((r) => "0x" + eo(Mn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Ir(io(n.result));
}
async function KL() {
  const t = await oi(`/v2/contracts/source/${ph}/${I2}?proof=0`);
  if (typeof t.source != "string" || await XL(t.source) !== jL) throw Error("Deployed source does not match the tested helper.");
  if (zL(await L2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function C2(t) {
  return t.startsWith("SP") && Ta(t) && !t.includes(".");
}
async function YL(t) {
  var r;
  if (!C2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await oi(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await oi(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function qL(t) {
  const e = await oi(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function WL(t, e) {
  var s, o;
  const n = await L2("get-owner", [Lc(t), Lc(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !C2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function ZL(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: gh(t), signal: AbortSignal.timeout(15e3) });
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
async function JL(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function QL(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = Ws(gh(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || Ci(xc(mu.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || Ci(r.contractAddress) + "." + r.contractName.content !== $2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || eo(Mn(r.functionArgs[0])) !== eo(Mn(Lc(t.core))) || eo(Mn(r.functionArgs[1])) !== eo(Mn(Lc(t.song))) || eo(Mn(r.functionArgs[2])) !== eo(Mn(LI(gh(t.id)))) || t.amount !== "50" || e.postConditionMode !== ci.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Ga.Equal || o.principal.prefix !== 2 || Ci(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || Ci(r.contractAddress) + "." + r.contractName.content !== VL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || eo(Mn(r.functionArgs[0])) !== eo(Mn(Lc(t.song))) || typeof t.liked != "boolean" || eo(Mn(r.functionArgs[1])) !== eo(Mn(II(t.liked))) || t.amount !== "0" || e.postConditionMode !== ci.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Ir(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
const T2 = 100000n, tC = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function eC(t, e) {
  const n = t.filter((s) => !s || typeof s.sender != "string" || s.sender === e || !$r(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= T2).sort(tC);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Tl = 50;
function Au(t) {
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
async function nC(t, e, n = 4) {
  if (!$r(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${Tl}&offset=${i}`, s = Au(await e(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Tl);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Tl ? s : Au(await e(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = eC(c.transfers, t);
      if (a.ok && a.funder) return o > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (o === 0) return a;
      o = Math.max(0, o - Tl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Wo = 50, rC = 6, oC = 20, Py = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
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
    const a = Number(i.block_height), u = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(u)) return null;
    r.push({ recipient: c.recipient_address, amount: BigInt(c.amount), txId: i.tx_id, blockHeight: a, txIndex: u });
  }
  return { total: n.total, sent: r, rows: s };
}
async function sC(t, e, n) {
  if (!$r(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (a) => {
      s.add(`${a.txId}:${a.txIndex}:${a.transferType ?? ""}`), r.set(`${a.txId}:${a.txIndex}:${a.sender}:${a.amount}`, a);
    }, i = Au(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Wo}&offset=0`));
    if (!i || i.total > rC * Wo) return { ok: !1 };
    i.transfers.forEach(o);
    for (let a = Wo; a < i.total; a += Wo) {
      const u = Au(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Wo}&offset=${a}`));
      if (!u || !u.transfers.length) return { ok: !1 };
      u.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const a = (d) => `/extended/v1/address/${t}/transactions?limit=${Wo}&offset=${d}`, u = Hy(await e(a(0)), t);
      if (!u || u.total > oC * Wo) return { ok: !1 };
      const h = new Set(u.rows);
      for (const d of u.sent) c.set(d.txId, d);
      for (let d = Wo; d < u.total; d += Wo) {
        const g = Hy(await e(a(d)), t);
        if (!g || !g.rows.length) return { ok: !1 };
        for (const b of g.rows) h.add(b);
        for (const b of g.sent) c.set(b.txId, b);
      }
      if (h.size !== u.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...c.values()] };
  } catch {
    return { ok: !1 };
  }
}
function iC(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...t.inbound].filter((d) => d && typeof d.sender == "string" && d.sender !== e && /^\d+$/.test(d.amount) && BigInt(d.amount) > 0n).sort(Py).map((d, g) => {
    const b = BigInt(d.amount);
    return r && d.sender === r.sender ? { sender: d.sender, left: b, kind: "gift", to: r.payer, at: g } : $r(d.sender) && b >= T2 ? { sender: d.sender, left: b, kind: "deposit", to: d.sender, at: g } : { sender: d.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((d, g) => d + g.left, 0n), i = [...t.outgoing].filter((d) => d && d.recipient !== e && $r(d.recipient) && d.amount > 0n).sort(Py), c = i.reduce((d, g) => d + g.amount, 0n), a = o - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const u = (d, g) => {
    let b = g;
    for (const v of d) {
      if (b <= 0n) break;
      const m = v.left < b ? v.left : b;
      v.left -= m, b -= m;
    }
    return b;
  };
  for (const d of i) {
    const g = u(s.filter((b) => b.to === d.recipient || !!t.chosen && d.recipient === t.chosen && b.kind === "deposit"), d.amount);
    g > 0n && u(s, g);
  }
  if (u(s, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((d, g) => d + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const d of s) {
    if (d.left <= 0n) continue;
    const g = `${d.kind}:${d.to ?? ""}`, b = h.get(g);
    b ? (b.amount += d.left, b.newest = Math.max(b.newest, d.at)) : h.set(g, { to: d.to, kind: d.kind, amount: d.left, newest: d.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((d, g) => d.newest - g.newest),
    hasTopUp: s.some((d) => d.kind === "deposit")
  };
}
function aC(t, e) {
  const n = t.filter((u) => u.kind === "deposit").sort((u, h) => u.newest - h.newest), r = t.find((u) => u.kind === "gift"), s = t.filter((u) => u.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((u, h) => u + h.amount, 0n), i = [], c = [], a = o > e;
  return n.forEach((u, h) => {
    if (u.amount <= e) {
      c.push(u);
      return;
    }
    const d = h === n.length - 1 && !a;
    i.push({ to: u.to, kind: "deposit", mode: d ? "all" : "amount", send: u.amount - e });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - e }) : (r && c.push(r), c.push(...s)), { steps: i, tooSmall: c };
}
function Uy(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const ga = 1500n, Oy = 3000n, Dy = 6000n, Wl = [100, 250, 500], cC = (t, e) => BigInt(t) * Gn(e), ya = ["prepared", "signed", "unknown", "pending"], lC = 30 * 6e4, Eu = 6e4, ma = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, uC = 3e3, $u = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Gd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function dC(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, a = null, u = null, h = !1, d = !1, g = !1, b = null, v = !1, m = "", L = "", U = 0, j, A = null, N, P = [], tt, st = -1 / 0;
  const et = /* @__PURE__ */ new Set();
  let G = null, x = !1, B = 0, Y = null, O = null, ot = !1, Q = null, zt = !1, Ut = null, Ft = !1, T = !1, M = !1, it = !1, bt = !1, Lt = 0, Ct = null, pe = Promise.resolve();
  const Yt = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? ao.toString()), yt = (S) => !!o && !(o.features ?? []).includes(S), mt = (S, C) => `xtrata.ppp.v1.${S}:${C}`, ge = "xtrata.ppp.v1.as-main", z = () => {
    if (t.main()) return;
    const S = t.store.get(ge);
    return S && $r(S) ? S : void 0;
  }, k = () => t.main() ?? z(), D = (S = o == null ? void 0 : o.address) => {
    if (!S) return [];
    try {
      const C = JSON.parse(t.store.get(mt("entries", S)) || "[]");
      return Array.isArray(C) ? C : [];
    } catch {
      return [];
    }
  }, H = (S) => {
    const C = [S, ...D(S.address).filter((y) => !(y.txid === S.txid && y.kind === S.kind))].slice(0, 200);
    t.store.set(mt("entries", S.address), JSON.stringify(C));
  }, W = (S = o == null ? void 0 : o.address) => !!S && t.store.get(mt("on", S)) !== "0", Z = (S) => {
    o != null && o.address && t.store.set(mt("on", o.address), S ? "1" : "0");
  }, St = () => D().filter((S) => ya.includes(S.status)), At = () => ce() ? [...St(), ...D(ue()).filter((S) => ya.includes(S.status))] : St(), ct = () => nt(o == null ? void 0 : o.address), nt = (S) => {
    if (!S) return null;
    try {
      return JSON.parse(t.store.get(mt("deposit", S)) || "null");
    } catch {
      return null;
    }
  }, Ot = (S, C = o == null ? void 0 : o.address) => {
    C && t.store.set(mt("deposit", C), JSON.stringify(S));
  };
  let Zt = null;
  const ze = (S = Eu) => {
    const C = t.now();
    Zt = { since: Zt && C < Zt.until ? Zt.since : C, until: Math.max((Zt == null ? void 0 : Zt.until) ?? 0, C + S) };
  }, re = () => !!Zt && t.now() < Zt.until && (i === void 0 || i < En + Gn(Yt())), Se = () => !!ct() || re(), ue = () => yt("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ce = () => !!(o != null && o.address) && ue() !== o.address, le = () => ce() ? a && a.for === ue() ? a.value : void 0 : i, en = () => yt("likeFee") ? EL : AL, nn = (S) => S !== void 0 && S < En + en(), er = () => St().filter((S) => t.now() - S.created > lC && et.has(S.txid)), Wt = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!k() || r === k() && !e.allowed), $ = () => Wt() && !(o != null && o.linked), _ = () => {
    const S = k();
    return !$() && !!S && !!(o != null && o.linked) && o.linked !== S;
  }, J = (S) => mt("return-to", S), at = (S = o == null ? void 0 : o.address) => {
    if (!S) return;
    const C = t.store.get(J(S));
    return C && $r(C) && C !== S ? C : void 0;
  }, wt = (S = o == null ? void 0 : o.address) => G && G.for === S ? G.res : null;
  function Dt() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const S = at();
    if (S) return { to: S, kind: "chosen" };
    const C = wt();
    if (C != null && C.ok && C.funder) return { to: C.funder, kind: "funder" };
  }
  const _t = (S) => mt("gift", S);
  function se() {
    const S = o == null ? void 0 : o.address;
    if (!S) return null;
    if ((Q == null ? void 0 : Q.for) === S) return Q.info;
    try {
      const C = JSON.parse(t.store.get(_t(S)) || "null");
      return C && typeof C.returnTo == "string" && typeof C.treasury == "string" ? C : null;
    } catch {
      return null;
    }
  }
  const Xt = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let ut = null, Ve = null, Xe = !1;
  const Qe = (S) => mt("award-claim", S), E = (S) => mt("award-send", S), K = (S) => {
    try {
      const C = JSON.parse(t.store.get(E(S)) || "null");
      return C && typeof C.txid == "string" && t.now() - C.at < 2 * 36e5 ? C : null;
    } catch {
      return null;
    }
  }, rt = (S) => mt("sent", S), q = (S) => {
    try {
      const C = JSON.parse(t.store.get(rt(S)) || "{}");
      return Object.fromEntries(Object.entries(C && typeof C == "object" ? C : {}).filter(([y, I]) => /^\d+$/.test(y) && I && typeof I.txid == "string" && typeof I.to == "string" && t.now() - Number(I.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, lt = (S) => {
    try {
      const C = JSON.parse(t.store.get(Qe(S)) || "null");
      return C && typeof C.txid == "string" && t.now() - C.at < 2 * 36e5 ? C : null;
    } catch {
      return null;
    }
  };
  async function gt(S = !1) {
    var kt;
    const C = Xt();
    if (!C || !t.awardStatus || Xe) return;
    const y = (ut == null ? void 0 : ut.for) === C ? ut : null, I = y == null ? void 0 : y.view.state, V = I === "not-a-player" && ((kt = se()) == null ? void 0 : kt.drop) === "players", R = y ? V ? 2e4 : I === "off" || I === "not-a-player" ? 30 * 6e4 : lt(C) || K(C) ? 2e4 : I === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(y && !S && t.now() - y.at < R)) {
      Xe = !0;
      try {
        const dt = await t.awardStatus(C);
        if (ut = { for: C, view: dt, at: t.now() }, dt.state === "claimed" && t.store.set(Qe(C), ""), dt.state === "claimed" && dt.holds === !1 && t.store.set(E(C), ""), dt.state === "ready" && t.awardName && (Ve == null ? void 0 : Ve.for) !== C)
          try {
            Ve = { for: C, name: await t.awardName(C), at: t.now() };
          } catch {
            Ve = { for: C, name: void 0, at: t.now() };
          }
      } catch {
        ut = { for: C, view: y && y.view.state !== "off" && y.view.state !== "not-a-player" ? { ...y.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        Xe = !1;
      }
    }
  }
  function qt() {
    const S = Xt();
    if (!S || (ut == null ? void 0 : ut.for) !== S) return null;
    const C = ut.view;
    if (C.state === "off" || C.state === "not-a-player") return null;
    const y = C.state === "claimed" ? null : lt(S), I = C.state === "claimed" && C.holds !== !1 ? K(S) : null;
    return { ...C, ...(Ve == null ? void 0 : Ve.for) === S ? { name: Ve.name } : {}, ...y ? { claimTx: y.txid } : {}, ...I ? { sendTx: I.txid } : {} };
  }
  async function jt() {
    var V;
    const S = o == null ? void 0 : o.address;
    if (!S || !t.giftInfo || !((V = e == null ? void 0 : e.gifts) != null && V.enabled) || zt) return;
    const C = (Q == null ? void 0 : Q.for) === S ? Q : null, y = C ? C.ok ? C.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (C && t.now() - C.at < y) return;
    zt = !0;
    const I = se();
    try {
      const R = await t.giftInfo(S);
      Q = { for: S, info: R, ok: !0, at: t.now() }, t.store.set(_t(S), JSON.stringify(R));
    } catch {
      Q = { for: S, info: I, ok: !1, at: t.now() };
    } finally {
      zt = !1;
    }
  }
  const oe = (S) => S.reduce((C, y) => ya.includes(y.status) ? C + BigInt(y.amount || "0") + BigInt(y.fee || "0") : C, 0n), ie = () => oe(D());
  function ye() {
    if (i === void 0) return 0;
    if (Be()) {
      const C = le() - oe(D(ue())) - BigInt(cn.length) * Gn(Yt());
      return C > 0n ? jd(C, Yt()) : 0;
    }
    const S = i - ie() - BigInt(cn.length) * Gn(Yt());
    return S > 0n ? jd(S, Yt()) : 0;
  }
  function Be() {
    if (!ce() || yt("rootPlay") || i === void 0 || i >= En + Gn(Yt())) return !1;
    const S = le();
    return S !== void 0 && S - oe(D(ue())) >= En + Gn(Yt());
  }
  const De = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Oe = "EMPTY — ADD STX TO PLAY";
  function yn() {
    if (!(e != null && e.here)) return null;
    const S = (C, y) => ({ reason: C, text: y });
    switch (Br()) {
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
        return Se() ? S("arriving", "YOUR PLAYS ARE ARRIVING") : S("out", ce() ? De : Oe);
      case "ready":
        return !W() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? S("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : M ? ye() < 1 ? S("out", ce() ? De : Oe) : null : S("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Ln = () => {
    var S;
    return !!(o != null && o.address) && ce() && !!((S = se()) != null && S.player);
  };
  function jn() {
    return Ln() ? { locked: !0, known: !0 } : null;
  }
  const pn = 3 * 6e4, zo = () => !!se() && !!t.history && !(o != null && o.linked);
  async function Nr() {
    const S = o.address, C = se(), { balance: y, nonce: I } = await t.chain.account(S), V = await t.history(S, !0);
    if (!V.ok) return null;
    const R = at(), kt = iC({ self: S, balance: y, inbound: V.inbound, outgoing: V.outgoing, gift: { sender: C.treasury, payer: C.returnTo }, ...R ? { chosen: R } : {} });
    if (!kt.ok) return null;
    const dt = kt.parts.filter((me) => me.kind === "deposit"), Pt = R && dt.length ? [...kt.parts.filter((me) => me.kind !== "deposit"), { to: R, kind: "deposit", amount: dt.reduce((me, we) => me + we.amount, 0n), newest: Math.max(...dt.map((me) => me.newest)) }].sort((me, we) => me.newest - we.newest) : kt.parts, Rt = aC(Pt, gc);
    return { balance: y, nonce: I, parts: Pt, steps: Rt.steps, tooSmall: Rt.tooSmall.length };
  }
  const di = () => Ft ? { state: "unavailable" } : !Ut || t.now() - Ut.at > pn || i !== void 0 && i !== Ut.balance ? { state: "none" } : Ut.plan;
  function Br() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const S = k();
    if (!$()) {
      if (!S) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : _() ? "wrong-wallet" : o.state === "known" ? "locked" : !$() && o.linked !== S ? "link" : i === void 0 ? "loading" : i > es && !o.backedUp ? "over" : i < En + Gn(Yt()) ? Be() ? "ready" : "fund" : "ready" : "loading";
  }
  const rc = () => {
    var S, C, y, I, V;
    return {
      step: Br(),
      busy: u,
      message: m,
      error: L,
      notice: xr(),
      gate: e,
      main: k(),
      mainConnected: !!t.main(),
      standIn: z(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: qt(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((R) => R === "over" && (o != null && o.backedUp) ? "ok" : R)($L(i, Yt())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > es && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : jd(i, Yt()),
      allowance: i === void 0 ? es : Rd(i, BigInt(((S = ct()) == null ? void 0 : S.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: W(),
      entries: D(),
      depositTxid: ((C = ct()) == null ? void 0 : C.txid) ?? j,
      depositPending: Se(),
      arrival: Se() ? { since: ((y = ct()) == null ? void 0 : y.at) ?? (Zt == null ? void 0 : Zt.since) ?? t.now(), graceMs: Eu } : null,
      walletOutdated: yt("like"),
      canAnother: !!o && !yt("another"),
      canForget: !!o && !yt("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Q == null ? void 0 : Q.for) === o.address && Q.ok ? !!Q.info : null,
      linkedListening: tt && tt === k() ? P.map((R) => R.listening) : [],
      serverLinked: !!A && N === `${k()}:${o == null ? void 0 : o.address}`,
      stuck: er().length,
      armed: it,
      queued: cn.length,
      solo: $(),
      returnTo: (I = Dt()) == null ? void 0 : I.to,
      returnToKind: (V = Dt()) == null ? void 0 : V.kind,
      funderState: (() => {
        const R = wt();
        return R ? R.ok ? R.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const R = wt();
        return !!R && R.ok && R.distinct > 1;
      })(),
      walletCannotSolo: $() && yt("standalone"),
      walletCannotMulti: yt("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((R) => R !== k() && R !== (o == null ? void 0 : o.linked)),
      creditedTo: $() && (o != null && o.address) && (Y == null ? void 0 : Y.for) === o.address && Y.main ? Y.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get(mt("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (O == null ? void 0 : O.for) === o.address && O.unused,
      gift: (() => {
        const R = se();
        return R ? { player: R.player, from: R.from, source: R.source, amount: R.amount, ...R.drop !== void 0 ? { drop: R.drop } : {} } : null;
      })(),
      giftPlays: se() ? ye() : 0,
      albumFromMain: Be(),
      playCost: Gn(Yt()),
      giftStop: yn(),
      albumLock: jn(),
      returnPlan: di(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: yt("slots"),
      likeFunds: (() => {
        var dt;
        const R = ue();
        if (!R || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const kt = le();
        return { address: R, balance: kt, low: nn(kt), album: ce(), pending: !!nt(R), txid: (dt = nt(R)) == null ? void 0 : dt.txid, main: k() };
      })()
    };
  }, xr = () => U ? U < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", _e = (S, C = "") => {
    m = S, L = C, t.changed();
  };
  async function xn(S, C) {
    if (!u) {
      u = S, L = "", t.changed();
      try {
        await C();
      } catch (y) {
        const I = y instanceof Error ? y.message : String(y);
        L = /Cancelled in the listening wallet/.test(I) ? "" : I, L || (m = "Not now. Nothing was signed.", bt = !0);
      } finally {
        u = null, await _r(!0);
      }
    }
  }
  const ra = () => !!(e != null && e.enabled) && e.here && ($() || !!k() && e.allowed), Mr = () => ra() && !_(), F = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", ne = () => {
    if (_()) throw new Error(F());
  };
  async function Fe() {
    if (!ra()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const Un = (S) => {
    const C = k();
    return S.request("listening.status", C ? { main: C } : void 0);
  };
  async function ls(S = !1) {
    o != null && o.address && (!S && t.now() - c < 3e4 || (i = await t.chain.balance(o.address), c = t.now(), await qr(S)));
  }
  async function qr(S = !1) {
    const C = ue();
    if (!(!ce() || !C || (o == null ? void 0 : o.state) !== "unlocked") && !(!S && (a == null ? void 0 : a.for) === C && t.now() - a.at < 3e4))
      try {
        a = { for: C, value: await t.chain.balance(C), at: t.now() };
      } catch {
      }
  }
  async function oa(S) {
    if ((tt !== S || t.now() - st >= 6e4) && (P = await t.links(S), tt = S, st = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === S) return;
    const C = `${S}:${o.address}`;
    N === C && A || (A = P.find((y) => y.listening === o.address) ?? null, N = C);
  }
  async function oc() {
    const S = o == null ? void 0 : o.address;
    if (!$() || !S || o != null && o.linked || !t.funder || x || !i || i <= 0n) return;
    const C = wt(S);
    if (C != null && C.ok && C.funder) return;
    const y = C != null && C.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, B - 1), 30 * 6e4);
    if (!(G && G.for === S && t.now() - G.at < y)) {
      x = !0;
      try {
        G = { for: S, res: await t.funder(S), at: t.now() };
      } catch {
        G = { for: S, res: { ok: !1 }, at: t.now() };
      } finally {
        x = !1;
      }
      B = G.res.ok ? 0 : B + 1;
    }
  }
  async function sa() {
    const S = o == null ? void 0 : o.address;
    if (!(!$() || !S || o != null && o.linked || !t.mainOf || ot) && !(Y && Y.for === S && (Y.ok || t.now() - Y.at < 6e4))) {
      ot = !0;
      try {
        Y = { for: S, main: await t.mainOf(S), ok: !0, at: t.now() };
      } catch {
        Y = { for: S, main: null, ok: !1, at: t.now() };
      } finally {
        ot = !1;
      }
    }
  }
  async function fi() {
    const S = o == null ? void 0 : o.address;
    if (!(!S || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (O == null ? void 0 : O.for) === S) && t.store.get(mt("created", S)) !== "1")
      try {
        O = { for: S, unused: await t.chain.confirmedNonce(S) === 0n };
      } catch {
      }
  }
  async function us() {
    var V;
    const S = o == null ? void 0 : o.address;
    if (!S) return !1;
    let C, y = !1;
    const I = /* @__PURE__ */ new Map();
    for (const R of At())
      try {
        const kt = await t.chain.transaction(R.txid);
        if (!kt) {
          if (et.add(R.txid), t.now() - R.created > 15 * 6e4 && !I.has(R.address) && I.set(R.address, await t.chain.confirmedNonce(R.address)), C = I.get(R.address), C !== void 0 && C > BigInt(R.nonce)) {
            H({ ...R, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((R.status === "unknown" || R.status === "signed") && R.raw)
            try {
              await t.chain.broadcast(R.raw, R.txid), H({ ...R, status: "pending" });
            } catch (Pt) {
              ma(Pt) && H({ ...R, status: "failed", note: Pt.message, raw: void 0 });
            }
          continue;
        }
        et.delete(R.txid);
        const dt = String(kt.tx_status);
        if (dt === "success" && kt.canonical !== !1 && kt.is_unanchored === !1) {
          if (H({ ...R, status: "confirmed", confirmedAt: t.now(), actualFee: String(kt.fee_rate ?? R.fee), raw: void 0 }), y = !0, R.kind === "like" && (v = !0, R.status !== "confirmed" && typeof R.liked == "boolean"))
            try {
              (V = t.likeConfirmed) == null || V.call(t, R.song, R.liked);
            } catch {
            }
        } else dt.startsWith("abort_") || dt.startsWith("dropped_") ? H({ ...R, status: "failed", note: dt, raw: void 0 }) : R.status !== "pending" && H({ ...R, status: "pending" });
      } catch {
      }
    for (const R of ce() ? [S, ue()] : [S]) {
      const kt = nt(R);
      if (kt)
        try {
          const dt = await t.chain.transaction(kt.txid), Pt = String((dt == null ? void 0 : dt.tx_status) ?? "");
          (Pt === "success" && dt.is_unanchored === !1 || Pt.startsWith("abort_") || Pt.startsWith("dropped_") || !dt && t.now() - kt.at > 2 * 36e5) && (Ot(null, R), Pt === "success" && ze(2e4), c = -1 / 0, a = null, /on its way/i.test(m) && (m = ""));
        } catch {
        }
    }
    return y;
  }
  async function _r(S = !1) {
    var C;
    try {
      const y = k();
      if ((S || !e || r !== y || t.now() - n > 3e5) && (e = await t.config(y), n = t.now(), r = y), !e.enabled || !e.here || !$() && (!y || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), it && ds(), t.changed();
        return;
      }
      await Fe(), o = await Un(s), _() && o.state === "unlocked" && (Rn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Un(s)), y && e.allowed && await oa(y), (o == null ? void 0 : o.state) !== "unlocked" && Wr.clear(), await Pe().catch(() => {
      }), await ls(S), await oc(), await sa(), await fi(), await jt(), await gt(), await us() && await ls(!0), await qr(), await ko(), U = 0;
    } catch {
      U++;
    }
    if (Br() === "locked" ? pi() : it && ds(), v) {
      v = !1;
      try {
        (C = t.likesChanged) == null || C.call(t);
      } catch {
      }
    }
    t.changed(), cn.length && !co && ps();
  }
  const Pr = (S) => mt("backup-sent", S), Wr = /* @__PURE__ */ new Map(), sc = 10 * 6e4;
  async function Pe() {
    if (!t.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || yt("backupProof") || !s) return;
    const S = o.root ?? o.address;
    if (S) {
      if (o.backedUp) {
        if (t.store.get(Pr(S)) === "1") return;
        await t.backups.save(await s.request("listening.backupProof")), t.store.set(Pr(S), "1");
        return;
      }
      if (!(t.now() - (Wr.get(S) ?? -1 / 0) < sc)) {
        Wr.set(S, t.now());
        try {
          const C = await t.backups.get(S);
          if (!C) return;
          await s.request("listening.restoreBackup", C), o = await Un(s), o.backedUp && (t.store.set(Pr(S), "1"), m = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (C) {
          throw Wr.delete(S), C;
        }
      }
    }
  }
  async function ia(S) {
    const C = o == null ? void 0 : o.root;
    if (!C || o != null && o.slot || !(o != null && o.address) || yt("slots")) return;
    const y = Number(t.store.get(mt("slot", C)));
    if (!(!Number.isSafeInteger(y) || y < 1))
      try {
        const { balance: I } = await t.chain.account(o.address);
        if (I >= En + Gn(Yt())) return;
        await S.request("listening.openSlot", { slot: y }), o = await Un(S), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function hi(S, C) {
    var R;
    ne();
    const y = !(o != null && o.address) || W(o.address), I = o != null && o.linked ? (R = t.nameOf) == null ? void 0 : R.call(t, o.linked) : void 0;
    await S.request("listening.unlock", { mode: "unlock", terms: y ? Zr() : void 0, anyPasskey: C, ...k() ? { main: k() } : {}, ...I ? { label: I } : {} }), o = await Un(S), y && (W(o.address) ? await vr() : await S.request("listening.stop")), await ia(S), _e(y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const V = b;
    b = null, V && t.now() - V.at < 12e4 && setTimeout(() => void _r(!0).then(() => gs(V)), 0);
  }
  function pi() {
    it || u || bt || Lt >= 3 || !s || !(o != null && o.address) || (it = !0, pe = (async () => {
      try {
        await hi(s, !1), Lt = 0;
      } catch (S) {
        const C = S instanceof Error ? S.message : String(S);
        /Cancelled in the listening wallet/.test(C) ? Ct || (bt = !0, _e("Not now. Nothing was signed.")) : /did not answer/.test(C) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Lt++, L = C);
      } finally {
        it = !1;
        const S = Ct;
        Ct = null, S ? await S() : await _r(!0);
      }
    })());
  }
  async function ds(S) {
    it && (Ct = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await pe), S && await S(), t.changed();
  }
  const Zr = () => ({
    fee: Yt().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: es.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function vr() {
    if (!(o != null && o.address)) return !1;
    if (M || (M = await t.tabLock(o.address)), !M)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function xo(S, C) {
    const y = o.address, { balance: I, nonce: V } = C ?? await t.chain.account(y);
    i = I;
    const R = await s.request("listening.prepareReturn", {
      mode: S.mode,
      balance: I.toString(),
      nonce: V.toString(),
      fee: gc.toString(),
      ...S.amount !== void 0 ? { amount: S.amount.toString() } : {},
      ...S.linked ? {} : { destination: S.to }
    });
    if (R.recipient !== S.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const kt = S.mode === "amount" ? S.amount : S.mode === "all" ? I - gc : I - es - gc, dt = Ws(R.raw);
    if (Ir(dt.payload.recipient).value !== S.to || String(dt.payload.amount) !== R.amount || kt !== void 0 && R.amount !== kt.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Pt = {
      id: Gd(),
      address: y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: R.recipient,
      amount: R.amount,
      fee: R.fee,
      nonce: V.toString(),
      created: t.now(),
      status: "signed",
      raw: R.raw,
      txid: R.txid
    };
    t.validate(Pt), H(Pt);
    try {
      await t.chain.broadcast(R.raw, R.txid), H({ ...Pt, status: "pending" });
    } catch (Rt) {
      throw H({ ...Pt, status: "unknown", note: Rt.message }), Rt;
    }
    return R;
  }
  const vo = sd, Jr = gc;
  async function gi(S, C, y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (yt("slots") || yt("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const I = o.slot ?? 0;
    if (S === C || ![S, C].includes(I) || ![S, C].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const V = o.root ?? o.address, R = S === 0 ? V : o.address, kt = C === 0 ? V : o.address, { balance: dt, nonce: Pt } = await t.chain.account(R);
    if (dt < y + Jr + En) throw new Error(S === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Rt = await s.request("listening.signMove", { from: S, to: C, amount: y.toString(), fee: Jr.toString(), nonce: Pt.toString(), balance: dt.toString() }), me = Ws(Rt.raw);
    if (Rt.from !== R || Rt.to !== kt || Rt.amount !== y.toString() || Ir(me.payload.recipient).value !== kt || String(me.payload.amount) !== y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const we = {
      id: Gd(),
      address: R,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: kt,
      amount: Rt.amount,
      fee: Rt.fee,
      nonce: Pt.toString(),
      created: t.now(),
      status: "signed",
      raw: Rt.raw,
      txid: Rt.txid
    };
    t.validate(we), H(we);
    try {
      await t.chain.broadcast(Rt.raw, Rt.txid), H({ ...we, status: "pending" });
    } catch (vn) {
      throw H({ ...we, status: "unknown", note: vn.message }), vn;
    }
    return Ot({ txid: Rt.txid, amount: Rt.amount, at: t.now() }, kt), kt === V && V !== o.address ? a = null : c = -1 / 0, Rt;
  }
  let On = !1;
  const hr = /* @__PURE__ */ new Map(), Vo = (S) => mt("float", S);
  async function ko() {
    if (On || (o == null ? void 0 : o.state) !== "unlocked" || !ce() || yt("move") || yt("rootLike") || !o.address) return;
    const S = o.address;
    if (t.store.get(Vo(S)) === "1") return;
    const C = se();
    if (!(C != null && C.player) || C.state !== "arrived") return;
    const y = le();
    if (y === void 0 || i === void 0) return;
    if (!nn(y)) {
      t.store.set(Vo(S), "1");
      return;
    }
    if (nt(ue()) || hs() || At().length || i < vo * 4n + En + Jr) return;
    const I = hr.get(S);
    if (!(I && (I.n >= 3 || t.now() - I.at < 5 * 6e4))) {
      On = !0, hr.set(S, { n: ((I == null ? void 0 : I.n) ?? 0) + 1, at: t.now() });
      try {
        await gi(o.slot ?? 0, 0, vo), t.store.set(Vo(S), "1");
      } catch (V) {
        console.warn("[radio] likes float not sent yet", V);
      } finally {
        On = !1;
      }
    }
  }
  async function aa(S) {
    if (St().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (yt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const C = await Nr().catch(() => null);
    if (!C)
      throw Ut = null, Ft = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Ft = !1, i = C.balance;
    const y = { balance: C.balance, nonce: C.nonce };
    if (S === "excess") {
      const dt = Uy(C.parts) ?? at();
      if (!dt) throw new Error("Choose where to send the excess first.");
      await xo({ mode: "excess", to: dt, linked: !1 }, y), Ut = null, _e("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const I = C.steps;
    if (!I.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ut && Ut.balance === C.balance && t.now() - Ut.at <= pn && Ut.steps.length === I.length && Ut.steps.every((dt, Pt) => dt.to === I[Pt].to && dt.mode === I[Pt].mode && dt.send === I[Pt].send))) {
      Ut = {
        at: t.now(),
        balance: C.balance,
        steps: I,
        parts: C.parts,
        plan: { state: "ready", steps: I.map((dt) => ({ to: dt.to, kind: dt.kind, send: dt.send.toString() })), kept: C.tooSmall, excess: Uy(C.parts) }
      }, _e(I.length > 1 ? `This goes back in ${I.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const R = I[0], kt = R.to ?? at();
    if (!kt) throw new Error("Choose where to send the rest first.");
    if (R.mode === "amount" && yt("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await xo({ mode: R.mode, to: kt, linked: !1, ...R.mode === "amount" ? { amount: R.send } : {} }, y), Ut = null, I.length === 1 ? (Z(!1), _e("Returned ✓ Paying is off.")) : _e(`Returned ✓ ${I.length - 1} more ${I.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function Go() {
    if (!(o != null && o.unproven)) return;
    const S = await Fe();
    await S.request("listening.prove"), o = await Un(S);
  }
  const yi = {
    forceRefresh: () => _r(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (S) => {
      if (!t.main() && !(S !== null && !$r(S))) {
        if (S === z()) return _r(!0);
        t.store.set(ge, S ?? ""), L = "", m = "", i = void 0, c = -1 / 0, a = null, await _r(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => xn("Check the listening wallet…", async () => {
      const S = await Fe();
      if (yt("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (St().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Rn(), await S.request("listening.forget"), i = void 0, o = await Un(S), Z(!1), _e("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (S) => xn("Waiting for your passkey…", async () => {
      const C = await Fe(), y = !!(S != null && S.another) && !t.main() && !yt("another");
      y && (o == null ? void 0 : o.state) === "unlocked" && await C.request("listening.lock"), await C.request("listening.unlock", { mode: "create", terms: Zr(), ...t.main() ? { main: t.main() } : {}, ...S != null && S.quick && !t.main() ? { quick: !0 } : {}, ...y ? { another: !0 } : {} }), o = await Un(C), o.address && t.store.set(mt("created", o.address), "1"), Z(!0), _e($() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await vr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Xo = t.now() + Xn;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (S) => {
      S ? ze() : Zt = null, t.changed();
    },
    giftSent: (S, C) => {
      !(o != null && o.address) || ct() || (Ot({ txid: S, amount: C.toString(), at: t.now() }), c = -1 / 0, Q = null, ut && (ut = { ...ut, at: -1 / 0 }), _e("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (S) => {
      if (ne(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (yt("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Fe()).request("listening.bindSlot", { slot: S, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (S, C, y, I) => {
      Ot({ txid: y, amount: I.toString(), at: t.now() }, C), Q = null, await yi.openAlbum(S), _e("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (S) => xn("Opening…", async () => {
      if (ne(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (yt("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || d || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === S) return;
      Rn(), await s.request("listening.openSlot", { slot: S }), o = await Un(s), i = void 0, c = -1 / 0, Ut = null, Ft = !1;
      const C = o.root;
      C && S > 0 && t.store.set(mt("slot", C), String(S)), _e(S === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (S = !1) => {
      const C = () => xn("Waiting for your passkey…", async () => hi(await Fe(), S));
      return it ? S ? yt("cancel") ? (_e("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : ds(async () => {
        (Br() === "locked" || Br() === "intro") && await C();
      }) : pe : C();
    },
    link: () => xn("Sign in your wallet…", async () => {
      ne();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const C = (await t.links(S)).find((y) => y.listening === o.address);
      if (C)
        await s.request("listening.link", { main: S, issued: C.issued, mainSignature: C.mainSignature });
      else {
        const y = { main: S, listening: o.address, issued: t.now() }, I = await t.signWithMain(S, vL(y)), V = await s.request("listening.link", { main: S, issued: y.issued, mainSignature: I });
        await t.saveLink({ ...y, mainSignature: I, listeningSignature: V.listeningSignature }), st = -1 / 0;
      }
      _e("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await xn("One more passkey check…", Go), !(o != null && o.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      ne(), await Go();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ct()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (re()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await ls(!0);
      const C = Rd(i ?? 0n);
      if (C <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      j = await t.deposit(S, o.address, C), j && Ot({ txid: j, amount: C.toString(), at: t.now() }), _e("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      ne(), await Go();
      const S = t.main(), C = ue();
      if (!S || !C) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (nt(C)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const y = await t.chain.balance(C);
      ce() ? a = { for: C, value: y, at: t.now() } : (i = y, c = t.now());
      const I = Rd(y);
      if (I <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const V = await t.deposit(S, C, I);
      V && Ot({ txid: V, amount: I.toString(), at: t.now() }, C), _e("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (S) => xn("Adding plays…", async () => {
      if (ne(), !ce()) throw new Error("Open the album you want to add plays to first.");
      if (!Wl.includes(S)) throw new Error("Choose one of the amounts offered.");
      const C = cC(S, Yt());
      if (h || d || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (At().length || ct()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await gi(0, o.slot ?? 0, C), _e("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!Mr()) throw new Error("Connect your wallet first.");
      await vr(), await s.request("listening.approveSession", Zr()), Z(!0), _e("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const S of er())
        await t.chain.transaction(S.txid) || H({ ...S, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      _e("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Rn(), await (s == null ? void 0 : s.request("listening.stop")), Z(!1), _e("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const S = await Fe(), C = await S.request("listening.backup");
      o = await Un(S);
      const y = o.root ?? o.address;
      C != null && C.proof && y && t.backups && await t.backups.save(C.proof).then(() => t.store.set(Pr(y), "1"), () => {
      }), _e("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (S, C) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (yt("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Fe()).request("listening.signShelf", { action: S, ...C ? { release: C } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (S, C, y) => {
      var V, R;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (yt("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (y.plays && y.plays !== "0" && yt("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const I = C ?? {};
      if (((V = I.notes) != null && V.liner || (R = I.songNotes) != null && R.length || I.humanMade) && yt("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", L = "", t.changed();
      try {
        return await (await Fe()).request("listening.signEdition", { mode: S, content: C, terms: y });
      } finally {
        u = null, t.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (S, C, y) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (yt("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", L = "", t.changed();
      try {
        return await (await Fe()).request("listening.signEditionStatement", { kind: S, content: C, ...y !== void 0 ? { note: y } : {} });
      } finally {
        u = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      Ve = null, await gt(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var Pt, Rt, me, we;
      const C = Xt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !C) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (yt("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (lt(C)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || d || g || At().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await vr();
      const y = await t.awardNote(C, S), { balance: I, nonce: V } = await t.chain.account(C);
      if (I < ga) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const kt = await (await Fe()).request("listening.signAward", {
        cls: y.cls,
        number: y.number,
        plays: y.plays,
        record: y.record,
        signature: y.signature,
        fee: ga.toString(),
        nonce: V.toString(),
        balance: I.toString()
      }), dt = Ws(kt.raw);
      if (kt.hero !== C || kt.number !== y.number || ((Rt = (Pt = dt.payload) == null ? void 0 : Pt.functionName) == null ? void 0 : Rt.content) !== "claim" || ((we = (me = dt.payload) == null ? void 0 : me.contractName) == null ? void 0 : we.content) !== GL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(kt.raw, kt.txid), t.store.set(Qe(C), JSON.stringify({ txid: kt.txid, at: t.now() })), c = -1 / 0, ut && (ut = { ...ut, at: -1 / 0 }), _e("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var Rt, me, we;
      const C = Xt(), y = qt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !C) throw new Error("Unlock your player first.");
      if ((y == null ? void 0 : y.state) !== "claimed" || y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (y.holds === !1) throw new Error("This record has already been sent.");
      if (y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (K(C)) throw new Error("Your record is already on its way.");
      const I = S.trim();
      if (!$r(I)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (I === C) throw new Error("That is your player itself. Enter the address to send it to.");
      if (yt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || d || g || At().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await vr();
      const { balance: V, nonce: R } = await t.chain.account(C);
      if (V < ga) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const dt = await (await Fe()).request("listening.signSendRecord", { inscription: y.inscription, recipient: I, fee: ga.toString(), nonce: R.toString(), balance: V.toString() }), Pt = Ws(dt.raw);
      if (dt.from !== C || dt.recipient !== I || dt.inscription !== y.inscription || ((me = (Rt = Pt.payload) == null ? void 0 : Rt.functionName) == null ? void 0 : me.content) !== "transfer" || Ir((we = Pt.payload.functionArgs) == null ? void 0 : we[2]).value !== I)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(dt.raw, dt.txid), t.store.set(E(C), JSON.stringify({ txid: dt.txid, at: t.now() })), c = -1 / 0, ut && (ut = { ...ut, at: -1 / 0 }), _e("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (S, C) => xn("Confirm in the listening wallet…", async () => {
      var me, we, vn, gn;
      const y = Xt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(S) || S < 0) throw new Error("That cannot be sent.");
      if (q(y)[String(S)]) throw new Error("That is already on its way.");
      const I = String(C ?? "").trim();
      if (!$r(I)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (I === y) throw new Error("That is your player itself. Enter the address to send it to.");
      if (yt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || d || g || At().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await vr();
      const { balance: V, nonce: R } = await t.chain.account(y);
      if (V < ga) throw new Error("Your player needs a little STX for the network fee.");
      const dt = await (await Fe()).request("listening.signSendRecord", { inscription: S, recipient: I, fee: ga.toString(), nonce: R.toString(), balance: V.toString() }), Pt = Ws(dt.raw);
      if (dt.from !== y || dt.recipient !== I || dt.inscription !== S || ((we = (me = Pt.payload) == null ? void 0 : me.functionName) == null ? void 0 : we.content) !== "transfer" || Ir((vn = Pt.payload.functionArgs) == null ? void 0 : vn[0]).value !== String(S) || Ir((gn = Pt.payload.functionArgs) == null ? void 0 : gn[2]).value !== I)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(dt.raw, dt.txid), t.store.set(rt(y), JSON.stringify({ ...q(y), [String(S)]: { txid: dt.txid, at: t.now(), to: I } }));
      const Rt = qt();
      (Rt == null ? void 0 : Rt.state) === "claimed" && Rt.inscription === S && (t.store.set(E(y), JSON.stringify({ txid: dt.txid, at: t.now() })), ut && (ut = { ...ut, at: -1 / 0 })), c = -1 / 0, _e(`#${S} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (S, C) => {
      var R, kt, dt, Pt, Rt;
      const y = Xt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first (under You).");
      if (yt("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      if (h || d || g || At().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      const I = BigInt(S.amount), V = S.split ? Dy : Oy;
      u = "Confirm in the listening wallet…", L = "", t.changed();
      try {
        await vr();
        const { balance: me, nonce: we } = await t.chain.account(y);
        if (me < I + V) {
          const ca = (ac) => ro(ac).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${ca(me)} STX: this costs ${ca(I)} STX plus a ${ca(V)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const gn = await (await Fe()).request("listening.signPurchase", {
          order: S.order,
          ...C ? { title: C } : {},
          to: S.to,
          amount: S.amount,
          memo: S.memo,
          ...S.split ? { split: S.split } : {},
          fee: V.toString(),
          nonce: we.toString(),
          balance: me.toString()
        }), Hr = Ws(gn.raw), Ko = gn.from === y && gn.to === S.to && gn.amount === S.amount, Yo = S.split ? ((kt = (R = Hr.payload) == null ? void 0 : R.functionName) == null ? void 0 : kt.content) === "send-many" && `${Ci(Hr.payload.contractAddress)}.${(dt = Hr.payload.contractName) == null ? void 0 : dt.content}` === S.split.contract : Ir((Pt = Hr.payload) == null ? void 0 : Pt.recipient).value === S.to && String((Rt = Hr.payload) == null ? void 0 : Rt.amount) === S.amount;
        if (!Ko || !Yo) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await t.chain.broadcast(gn.raw, gn.txid), c = -1 / 0, gn.txid;
      } finally {
        u = null, t.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => le(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!Xt() && !yt("payFromPlayer"),
    purchaseFee: (S) => S ? Dy : Oy,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const S = Xt();
      return S ? q(S) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (S, C, y = {}) => {
      var R;
      const I = Xt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if (yt("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const V = String(C ?? "").trim();
      if (!$r(V)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (V === I) throw new Error("That is your player itself. Enter the player to give it to.");
      if (u) throw new Error("Your player is busy. Try again in a moment.");
      u = "Confirm in the listening wallet…", L = "", t.changed();
      try {
        const dt = await (await Fe()).request("listening.signGive", { release: S, to: V, ...y });
        if (((R = dt == null ? void 0 : dt.request) == null ? void 0 : R.release) !== S || dt.request.to !== V || dt.request.from !== I) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return dt;
      } finally {
        u = null, t.changed();
      }
    },
    lock: () => xn("Locking…", async () => {
      Rn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, _e("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (S) => {
      const C = String(S ?? "").trim();
      if (!(o != null && o.address)) return _e("", "Unlock the listening wallet first.");
      if (!$r(C)) return _e("", "Enter a standard mainnet address (it starts with SP).");
      if (C === o.address) return _e("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(J(o.address), C), _e("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(J(o.address), ""), t.changed();
    },
    returnFunds: (S) => xn("Check the return in the listening wallet…", async () => {
      if (!Mr()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (zo()) return aa(S);
      const C = Dt();
      if (!C) throw new Error($() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (C.kind !== "linked" && yt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (St().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await xo({ mode: S, to: C.to, linked: C.kind === "linked" }), S === "all" && Z(!1), _e(S === "all" ? C.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, cn = [], Qr = 10, Xn = 30 * 6e4;
  let co = !1, Xo = 0;
  const fs = (S) => t.now() < Xo && (S === "intro" || S === "locked" || S === "link" || S === "fund" && Se()), hs = () => h || !!u || d || g, Rn = () => {
    cn.length && (cn.length = 0, t.changed());
  };
  async function mi(S) {
    if (!cn.some((C) => C.id === S.id) && !D().some((C) => C.id === S.id) && (cn.push({ ...S, at: t.now() }), cn.length > Qr && cn.shift()), hs() || St().length) {
      const C = cn.length;
      m = `Queued ${C === 1 ? "this song" : C + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await ps();
  }
  async function ps() {
    if (!co) {
      co = !0;
      try {
        for (; cn.length; ) {
          for (; cn.length && t.now() - cn[0].at > Xn; ) cn.shift();
          if (!cn.length || hs() || await ic(cn[0]) === "wait") return;
          cn.shift();
        }
      } finally {
        co = !1, t.changed();
      }
    }
  }
  async function ic(S) {
    var C;
    h = !0;
    try {
      await _r();
      const y = Br();
      if (y === "loading" || fs(y)) return "wait";
      if (y !== "ready" || !W() || !(o != null && o.session) || o.session.playsLeft < 1 || !M) return "done";
      const I = Be();
      if (I ? D(ue()).some((we) => ya.includes(we.status)) : St().length) return "wait";
      T || (await t.chain.verify(), T = !0);
      const V = I ? ue() : o.address, { balance: R, nonce: kt } = await t.chain.account(V);
      I ? a = { for: V, value: R, at: t.now() } : (i = R, c = t.now());
      const dt = await t.chain.owner(Vd, S.song);
      if (dt === V || dt === o.address || dt === k()) return "done";
      const Pt = await s.request("listening.signPlay", {
        core: Vd,
        song: S.song,
        receipt: S.id,
        fee: Yt().toString(),
        nonce: kt.toString(),
        balance: R.toString(),
        ...I ? { from: "root" } : {}
      }), Rt = {
        id: S.id,
        address: V,
        kind: "play",
        core: Vd,
        song: S.song,
        recipient: dt,
        amount: "50",
        fee: Yt().toString(),
        nonce: kt.toString(),
        created: t.now(),
        status: "signed",
        raw: Pt.raw,
        txid: Pt.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(Rt), H(Rt);
      const me = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`;
      try {
        await t.chain.broadcast(Pt.raw, Pt.txid), H({ ...Rt, status: "pending" }), m = `♪ Paid ${me}${I ? " from your main credits" : ""}`, L = "";
      } catch (we) {
        H({ ...Rt, status: ma(we) ? "failed" : "unknown", note: we.message, ...ma(we) ? { raw: void 0 } : {} }), L = we.message;
      }
      return o = await Un(s), "done";
    } catch (y) {
      const I = y instanceof Error ? y.message : "payment unavailable";
      return (C = se()) != null && C.player ? (m = "Payment is taking a moment: " + I, "wait") : (m = "This song played free: " + I, "done");
    } finally {
      h = !1, t.changed();
    }
  }
  function Ao(S) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Br()) || yt("like") ? !1 : (gs(S), !0);
  }
  async function gs(S) {
    const C = S.title ? `“${S.title}”` : `song #${S.song}`, y = (gn) => {
      var Hr;
      L = gn, m = "";
      try {
        (Hr = t.likeFailed) == null || Hr.call(t, S.song);
      } catch {
      }
      t.changed();
    }, I = ce(), V = Br(), R = k(), kt = I && (V === "fund" || V === "over") ? "ready" : V, dt = $() ? ue() : R;
    if (kt === "locked") {
      b = { ...S, at: t.now() }, _e(`Unlock to like ${C}. It sends straight after.`);
      return;
    }
    if (kt === "wrong-wallet") return y(F());
    if (kt === "link") return y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if ($() && yt("standalone")) return y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (kt === "fund") return y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (kt === "over") return y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (I) {
      await qr(!0);
      const gn = le();
      if (nn(gn))
        return t.changed(), y($u);
    }
    if (kt !== "ready" || !dt) return y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!M) return y("Pay-per-play is running in another tab. Like from that tab.");
    const Pt = D(ue()).find((gn) => gn.kind === "like" && gn.song === S.song);
    if (Pt && ya.includes(Pt.status))
      return y(`Your last like for ${C} is still on its way. It can change again once it confirms.`);
    if (d) return y("One like at a time: your last one is still being sent.");
    if ((Pt == null ? void 0 : Pt.status) === "confirmed" && t.now() - (Pt.confirmedAt ?? 0) < uC)
      return y(`Your like for ${C} has only just confirmed. Try again in a moment.`);
    let Rt;
    g = !0;
    try {
      Rt = t.likeState ? (await t.likeState(dt, S.song)).by : S.likedBy ?? [];
    } catch {
      Rt = S.likedBy;
    } finally {
      g = !1;
    }
    if (!Rt) return y(`Could not check ${C} right now. Try the heart again.`);
    const me = ue(), vn = ((Pt == null ? void 0 : Pt.status) === "confirmed" && typeof Pt.liked == "boolean" && t.now() - (Pt.confirmedAt ?? Pt.created) < 5 * 6e4 ? Pt.liked : void 0) ?? Rt.includes(me);
    if (!vn && Rt.some((gn) => gn !== me)) return y($() ? `${C} was liked from another wallet of yours. Unlike it there.` : `${C} was liked from your main wallet${Rt.includes(R) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await Eo({ song: S.song, liked: !vn, title: S.title, artist: S.artist });
  }
  async function Eo(S) {
    var I, V, R;
    if (d) {
      _e("Still sending your last like. Try again in a moment.");
      return;
    }
    d = !0;
    const C = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`, y = t.wait ?? ((kt) => new Promise((dt) => setTimeout(dt, kt)));
    try {
      _e(`${S.liked ? "Liking" : "Unliking"} ${C}…`);
      const kt = t.now() + 12e4;
      for (; h || (ce() ? D(ue()).some((vn) => ya.includes(vn.status)) : St().length); ) {
        if (t.now() > kt) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await y(5e3), await _r(!0);
      }
      if (!ce() && Br() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const dt = ue(), { balance: Pt, nonce: Rt } = await t.chain.account(dt);
      if (ce() ? a = { for: dt, value: Pt, at: t.now() } : (i = Pt, c = t.now()), nn(Pt)) throw new Error($u);
      const me = await s.request("listening.signLike", {
        song: S.song,
        liked: S.liked,
        fee: en().toString(),
        nonce: Rt.toString(),
        balance: Pt.toString()
      }), we = {
        id: Gd(),
        address: dt,
        kind: "like",
        core: 0,
        song: S.song,
        liked: S.liked,
        recipient: "",
        amount: "0",
        fee: en().toString(),
        nonce: Rt.toString(),
        created: t.now(),
        status: "signed",
        raw: me.raw,
        txid: me.txid,
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(we), H(we);
      try {
        await t.chain.broadcast(me.raw, me.txid), H({ ...we, status: "pending" }), m = `${S.liked ? "♥ Liked" : "Unliked"} ${C}`, L = "";
        try {
          (I = t.likeSent) == null || I.call(t, S.song, S.liked);
        } catch {
        }
      } catch (vn) {
        if (H({ ...we, status: ma(vn) ? "failed" : "unknown", note: vn.message, ...ma(vn) ? { raw: void 0 } : {} }), L = vn.message, ma(vn)) try {
          (V = t.likeFailed) == null || V.call(t, S.song);
        } catch {
        }
      }
      o = await Un(s);
    } catch (kt) {
      L = "Like not sent: " + (kt instanceof Error ? kt.message : "the listening wallet is unavailable");
      try {
        (R = t.likeFailed) == null || R.call(t, S.song);
      } catch {
      }
    } finally {
      d = !1, t.changed(), ps();
    }
  }
  return { snapshot: rc, refresh: _r, onListened: mi, heart: Ao, toggleLike: gs, ...yi };
}
const N2 = ["Connect", "Passkey", "Link & fund", "Listen"], B2 = ["Passkey", "Add 1 STX", "Listen"], yh = (t) => t ? B2 : N2;
function fC(t) {
  if (t.solo) return hC(t);
  const e = N2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function hC(t) {
  const e = B2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function pC(t, e) {
  return !e || e.at >= yh(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const gC = (t) => t && typeof t.player == "string" && Number.isSafeInteger(t.at) && typeof t.signature == "string" ? { player: t.player, at: t.at, signature: t.signature } : null, yC = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function mC(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !yC(r.id)));
}
const wC = {}, bC = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, SC = (t) => {
  const e = wC;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, xC = (t) => `/hiro/${t}`, vC = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, kC = (t) => {
  const e = SC(t);
  if (e)
    return [vC(e)];
  const n = bC[t];
  return typeof window < "u" ? [`${window.location.origin}${xC(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, AC = {}, Fy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, EC = "xtrata.log.enabled", $C = "xtrata.log.level", IC = "xtrata.log.tags", LC = "xtrata.log.dedupe", Nl = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, CC = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, TC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, NC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, BC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, MC = () => {
  const t = AC ?? {}, e = Nl(EC) ?? t.VITE_LOG_ENABLED, n = Nl($C) ?? t.VITE_LOG_LEVEL, r = Nl(IC) ?? t.VITE_LOG_TAGS, s = Nl(LC) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: CC(e),
    level: TC(n) ?? "warn",
    tags: BC(r),
    dedupe: NC(s)
  };
}, _C = (t, e, n) => !t.enabled || Fy[n] < Fy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), PC = (t, e, n, r) => {
  const s = MC();
  if (!_C(s, e, t) || UC(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, HC = /* @__PURE__ */ new Set();
let jy = null;
const UC = (t, e, n, r, s) => (jy !== t && (HC.clear(), jy = t), !1), OC = (t, e, n) => PC("debug", t, e, n), DC = {}, FC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, jC = (t) => {
  const e = DC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : FC[t];
}, RC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, zC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return RC.test(n) ? n : null;
}, VC = (t) => t.replace(/\/+$/, ""), GC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), Ry = (t) => {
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
}, wa = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, XC = (t) => {
  var a, u;
  let e;
  try {
    e = Ir(aI(t));
  } catch {
    return null;
  }
  const n = wa(e);
  if (!n || n.success === !1)
    return null;
  const r = wa(n.value), s = wa(r == null ? void 0 : r.value), o = wa(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Ry((a = wa(o.name)) == null ? void 0 : a.value), c = Ry((u = wa(o.namespace)) == null ? void 0 : u.value);
  return !i || !c ? null : zC(`${i}.${c}`);
}, KC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${VC(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [n2(U1(t.address))]
    }),
    signal: t.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : XC(o.result);
}, YC = async (t) => {
  const e = t.address.trim();
  if (!Ta(e))
    return null;
  const n = jC(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of kC(t.network))
    try {
      return await KC({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return OC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: GC(r)
  }), null;
};
function qC(t, e, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (c, a) => {
    a.pending = !0, a.failedAt = void 0, Promise.resolve().then(() => t(c)).then((u) => {
      a.pending = !1, u && (a.name = u, e());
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
const zy = Object.freeze({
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
}), Vy = Object.freeze({ 139: "melophonic" });
function Gy(t, e = "") {
  const n = String(t);
  return Object.hasOwn(zy, n) ? zy[n] : Object.hasOwn(Vy, n) ? Vy[n] : e;
}
const Xy = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Ky(t, e = "") {
  return Object.hasOwn(Xy, String(t)) ? Xy[String(t)] : e;
}
const vc = LL, WC = "Create a prefunded Xtrata radio gift batch", ZC = (t) => ({
  domain: Cr({ name: qe(Pp), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({
    purpose: qe(WC),
    creator: qe(t.creator),
    count: qn(t.count),
    amount: qn(BigInt(t.amount)),
    label: qe(t.label),
    issued: qn(t.issued),
    ...t.player ? { player: qe(t.player) } : {}
  })
}), M2 = (t, e, n = ao) => En + BigInt(t) * Gn(n) + (e ? sd : 0n), JC = (t, e = ao) => Number((_p - En - (t ? sd : 0n)) / Gn(e)), _2 = (t, e) => BigInt(t) * (e + ku);
function QC(t, e, n, r = ao) {
  const s = n ? sd : 0n, o = e > En + s ? e - En - s : 0n, i = Number(o / Gn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * vu,
    fees: BigInt(i) * r,
    reserve: En,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: ku,
    perCopy: e + ku,
    total: _2(t, e)
  };
}
const tT = (t) => t >= S2 && t <= _p, eT = 90, Yy = [30, 90], nT = "Extend my prefunded Xtrata radio gift batches; no spending permission", rT = (t) => ({
  domain: Cr({ name: qe(Pp), version: qe("1"), "chain-id": qn(1) }),
  message: Cr({ purpose: qe(nT), creator: qe(t.creator), batch: qe(t.batch), days: qn(t.days), issued: qn(t.issued) })
}), Nc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Bl = (t) => typeof t == "string" && Nc.some((e) => e.id === t), Ni = (t) => Nc.find((e) => e.id === t), oT = (t) => Nc.find((e) => t >= e.min) ?? Nc[Nc.length - 1];
function sT(t, e = ao) {
  return oT(t <= En ? 0 : Number((t - En) / Gn(e)));
}
const P2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], iT = "1000 Players";
function Hp(t = vc) {
  const e = [];
  for (const n of P2) {
    const r = M2(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${iT} ${String(i).padStart(2, "0")}`, amount: r, deposit: _2(o, r) });
    }
  }
  return e;
}
const Up = (t = Hp()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: P2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), aT = 23 * 36e5, qy = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function cT(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < aT ? "unpaid" : "todo";
}
function lT(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: cT(a, n) })).filter((a) => a.state !== "todo").sort((a, u) => qy(u.state) - qy(a.state) || u.b.at - a.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Wy(t, e, n = Hp()) {
  var u;
  const r = n.map((h) => lT(h, t, e)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], c = Up(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = o && new Set(i).size === c;
  return { steps: r, next: ((u = r.find((h) => h.state === "todo")) == null ? void 0 : u.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: a, codes: a ? i : [], problems: s };
}
function uT(t, e = Hp()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Up(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((u) => {
    var d;
    const h = (d = n.tiers) == null ? void 0 : d.find((g) => g.plays === u.plays);
    return { ...u, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((u) => `${u.got} ${Ni(u.id).name}`).join(", "), c = (n.tiers ?? []).filter((u) => !r.tiers.some((h) => h.plays === u.plays)), a = n.total === r.players && s === 0 && !!n.tiers && o.every((u) => u.got === u.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((u, h) => u + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Zy = 1800, Xd = /* @__PURE__ */ new Map();
async function H2(t) {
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
function dT(t, e, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = t, (() => {
    const c = Xd.get(t), a = !!c && c.until > Date.now();
    o.textContent = a ? c.label : e, o.classList.toggle("is-done", a && c.ok), o.classList.toggle("is-failed", a && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      Xd.set(t, { ...c, until: Date.now() + Zy });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === t && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Xd.delete(t), s();
      }, Zy + 50);
    }
  }, o;
}
const zr = (t, e, n, r, s) => dT(t, e, async () => await H2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Iu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const bi = "xtrata.radio.gift.incoming.v1", Jy = (t) => "xtrata.radio.gift.mine.v1:" + t, Qy = (t) => "xtrata.radio.gift.batches.v1:" + t, Tt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Nn = (t, e, n = "") => {
  const r = Tt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, mc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, Ar = (t) => ro(t).replace(/\.?0+$/, "");
function fT(t) {
  let e = null;
  const n = (E) => [5e3, 1e4, 2e4, 3e4][E] ?? 6e4, r = (() => {
    try {
      const E = new URL(location.href), K = new URLSearchParams(E.hash.slice(1)).get("gift") ?? E.searchParams.get("gift");
      return K !== null && (E.searchParams.delete("gift"), history.replaceState(null, "", E.pathname + (E.search || ""))), Ny(K) ? K : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const E = JSON.parse(t.store.get(bi) || "null");
      return Ny(E == null ? void 0 : E.code) ? E.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(bi, JSON.stringify({ code: o, at: t.now() }));
    let E = 0;
    const K = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (rt) => {
      const q = await rt.json().catch(() => ({}));
      if (rt.status === 404) {
        t.store.set(bi, null), e = { ...e, error: (q == null ? void 0 : q.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!rt.ok) throw new Error("busy");
      const lt = q;
      e = { ...e, view: lt, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(lt.status) && t.store.set(bi, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void K(), n(E++)));
    });
    K();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const E = e == null ? void 0 : e.view;
    return !(E != null && E.player) || !i() ? null : { player: E.player, from: d(E), plays: yc(BigInt(E.amount)) };
  }, a = () => {
    const E = e == null ? void 0 : e.view;
    return !E || E.player || !i() ? null : { plays: yc(BigInt(E.amount)), from: E.from ? t.who(E.from) : null };
  }, u = () => {
    const E = e == null ? void 0 : e.code;
    if (!E) return [];
    const K = `${location.origin}${location.pathname}#gift=${E}`;
    return [zr("gift-pass-on", "Copy the link to pass on", () => K, "primary", t.changed)];
  }, h = () => {
    e = null, t.store.set(bi, null), t.changed();
  }, d = (E) => E.from ? t.who(E.from) : E.label ? `Xtrata Radio · ${E.label}` : "Xtrata Radio";
  let g = {};
  const b = (E) => {
    if (g.box) return g.box;
    const K = Tt("div", "", "ppp-gift-check");
    g.box = K;
    const rt = () => {
      const q = window.turnstile;
      !q || g.rendered || (g.rendered = !0, q.render(K, { sitekey: E, callback: (lt) => {
        g.token = lt, t.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) rt();
    else {
      const q = document.createElement("script");
      q.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", q.async = !0, q.onload = rt, document.head.append(q);
    }
    return K;
  }, v = (E) => {
    queueMicrotask(() => void E());
  };
  let m;
  async function L(E) {
    var q, lt, gt, qt, jt, oe, ie, ye, Be;
    if (!e || e.claiming || !E.listening) return;
    const K = !!((q = e.view) != null && q.player);
    if (K && !E.root) return;
    e.claiming = !0, e.error = void 0, (lt = t.claiming) == null || lt.call(t, !0), t.changed();
    const rt = async (De) => {
      const Oe = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: g.token, ...De })
      });
      return { res: Oe, r: await Oe.json().catch(() => ({})) };
    };
    try {
      let De = 0, Oe = E.listening, yn;
      if (K) {
        const pn = Number((gt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(E.root))) == null ? void 0 : gt.next);
        if (!Number.isSafeInteger(pn) || pn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        De = pn;
        for (let zo = 0; ; zo++) {
          const Nr = await t.album.bind(De);
          if (Oe = Nr.address, yn = await rt({ wallet: Oe, binding: Nr }), yn.res.status === 409 && /just taken/.test(((qt = yn.r) == null ? void 0 : qt.error) || "") && zo < 5) {
            De += 1;
            continue;
          }
          break;
        }
      } else yn = await rt({ wallet: Oe });
      const { res: Ln, r: jn } = yn;
      if (Ln.status === 503 && /sending another gift/.test((jn == null ? void 0 : jn.error) || "")) {
        e.waiting = !0, (jt = t.claiming) == null || jt.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!Ln.ok) {
        const pn = String((jn == null ? void 0 : jn.error) || "");
        if (Ln.status === 404 || Ln.status === 410 || Ln.status === 409 && /already had a gift|brand-new|already have this album/.test(pn))
          throw t.store.set(bi, null), new Error(pn || "This gift cannot be opened.");
        if (Ln.status === 429 || Ln.status === 403 || Ln.status === 400 && !/wallet number/i.test(pn)) throw new Error(pn || `Could not open the gift (${Ln.status}).`);
        const Nr = /topping up/.test(pn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(pn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(pn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Nr), { retry: !0, slow: /topping up|not paid for yet/.test(pn) });
      }
      e.done = !0, t.store.set(bi, null), K ? await t.album.arrived(De, Oe, jn.txid, BigInt(jn.amount)) : t.giftSent(jn.txid, BigInt(jn.amount));
    } catch (De) {
      const Oe = De, yn = Oe.name === "TypeError" || Oe.name === "AbortError" || Oe.name === "TimeoutError" || /wallet number/i.test(Oe.message);
      if (Oe.retry || yn) {
        const Ln = e.tries ?? 0;
        e.tries = Ln + 1, e.retry = { text: Oe.retry ? Oe.message : "Still sending your gift… the network is slow, trying again." }, (oe = t.claiming) == null || oe.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, Oe.slow ? 6e4 : n(Ln));
      } else
        e.error = Oe.message, (ie = t.claiming) == null || ie.call(t, !1);
      g.token = void 0;
      try {
        (Be = (ye = window.turnstile) == null ? void 0 : ye.reset) == null || Be.call(ye, g.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let U = null;
  function j(E) {
    if (!E.listening || !E.depositPending || E.step !== "fund")
      return U = null, [];
    if (!U || U.wallet !== E.listening || t.now() - U.at > 3e4) {
      const rt = E.listening;
      U = { ...(U == null ? void 0 : U.wallet) === rt ? U : {}, wallet: rt, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(rt)).then((q) => {
        var lt, gt;
        (U == null ? void 0 : U.wallet) === rt && (U.state = (lt = q == null ? void 0 : q.gift) == null ? void 0 : lt.state, U.problem = ((gt = q == null ? void 0 : q.gift) == null ? void 0 : gt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(U.state === "sending" && U.problem)) return [];
    const K = Tt("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return K.title = `Network reply: ${U.problem}`, [K];
  }
  function A(E, K, rt = !1) {
    var oe, ie;
    const q = K.player, lt = BigInt(K.amount), gt = rt ? [] : [Tt("p", `🎁 ${d(K)} sent you “${q.title}”${q.subtitle ? ` by ${q.subtitle}` : ""}: ${Lr(q).length} ${Lr(q).length === 1 ? "song" : "songs"} and ${yc(lt).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!E.root && ["fund", "ready", "over", "link"].includes(E.step))) {
      if (rt) return gt;
      if (gt.push(Tt("p", E.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : E.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), E.step === "intro") {
        const ye = document.createElement("details");
        ye.className = "ppp-how";
        const Be = document.createElement("summary");
        Be.textContent = "How does this work?", ye.append(Be, Tt("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), gt.push(ye);
      }
      return gt;
    }
    if (E.walletCannotAlbums)
      return gt.push(Tt("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), gt;
    const jt = (ie = (oe = E.gate) == null ? void 0 : oe.gifts) == null ? void 0 : ie.turnstileSiteKey;
    return jt && !g.token ? gt.push(Tt("p", "One quick check and it is yours:", "ppp-mute"), b(jt)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => L(E)), gt.push(...N(E, "Sending your album…")), gt;
  }
  function N(E, K) {
    const rt = [];
    return e.claiming || e.waiting ? rt.push(Tt("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : K, "ppp-cyan")) : e.retry && rt.push(Tt("p", e.retry.text, "ppp-warn"), Nn("Try now", () => {
      clearTimeout(m), e.retry = void 0, L(E);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? rt.push(Tt("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...u(), Nn("Forget this gift link here", h, "quiet")) : e.error && rt.push(Tt("p", e.error, "ppp-bad"), Nn("Try again", () => {
      e.error = void 0, L(E);
    })), rt;
  }
  const P = (E) => {
    var K;
    return !!e && !e.done && !e.error && i() && !!E.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !E.linked && !E.creditedTo && (E.createdHere || E.brandNew || !!((K = e.view) != null && K.player)) && (E.balance ?? 0n) === 0n && !E.entries.length);
  };
  function tt(E, K = {}) {
    var Oe, yn, Ln, jn;
    const rt = j(E);
    if (!e || ["off", "elsewhere"].includes(E.step)) return rt;
    const q = e.view;
    if (e.error && !q) return [Tt("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!q) return [Tt("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return rt;
    if (q.status === "claimed" || q.status === "claiming") return [Tt("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(q.status)) return [Tt("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (q.status === "pending-deposit") return [Tt("p", `🎁 ${d(q)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (q.player) return [...A(E, q, !!K.bare), ...rt];
    const lt = !!E.listening && (!(E.createdHere || E.brandNew) || !!E.linked || !!E.creditedTo || (E.balance ?? 0n) > 0n || E.entries.length > 0), gt = lt ? ((Oe = t.claimNew) == null ? void 0 : Oe.call(t, E)) ?? null : null, qt = gt ? ((yn = t.replaceOld) == null ? void 0 : yn.call(t, E)) ?? null : null;
    if (gt && qt)
      return [
        Tt("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Nn("Replace my old player", qt, "primary"),
        Nn("Keep both players", gt, "quiet"),
        Nn("Not now", h, "quiet")
      ];
    if (gt)
      return [
        Tt("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Nn("Claim it as a new player", gt, "primary"),
        Nn("Not now", h, "quiet")
      ];
    if (lt)
      return [Tt("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), Nn("Forget this gift link here", h, "quiet")];
    const jt = BigInt(q.amount), oe = yc(jt).toLocaleString(), ie = Tt(
      "p",
      `🎁 ${d(q)} sent you ${Ar(jt)} STX of on-chain music: about ${oe} paid plays.`,
      "ppp-gift"
    ), ye = K.bare ? [] : [ie], Be = !!E.listening && (E.createdHere || E.brandNew) && !E.linked && !E.creditedTo && E.step === "fund" && (E.balance ?? 1n) === 0n && !E.depositPending && !E.entries.length, De = (jn = (Ln = E.gate) == null ? void 0 : Ln.gifts) == null ? void 0 : jn.turnstileSiteKey;
    return Be ? (De && !g.token ? ye.push(Tt("p", "One quick check and it is yours:", "ppp-mute"), b(De)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => L(E)), ye.push(...N(E, "Sending your gift…"))) : E.step === "intro" ? K.bare || ye.push(Tt("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : E.listening && E.linked ? ye.push(Tt("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), Nn("Forget this gift link here", h, "quiet")) : E.listening && (E.balance ?? 0n) > 0n && ye.push(Tt("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...u(), Nn("Forget this gift link here", h, "quiet")), ye;
  }
  async function st(E, K, rt) {
    var q;
    try {
      const lt = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(E));
      if ((q = lt == null ? void 0 : lt.gift) != null && q.returnTo) return { ok: !0, funder: lt.gift.returnTo, txId: lt.gift.txid ?? void 0, amount: lt.gift.amount, distinct: 1 };
    } catch {
      if (rt) return { ok: !1 };
    }
    return K();
  }
  const et = Tt("div", "", "ppp-gift-fold");
  let G = 250000n, x = "", B = "";
  const Y = (E) => {
    try {
      const K = JSON.parse(t.store.get(Jy(E)) || "[]");
      return Array.isArray(K) ? K : [];
    } catch {
      return [];
    }
  }, O = (E, K) => t.store.set(Jy(E), JSON.stringify(K.slice(0, 50)));
  async function ot(E) {
    const K = Y(E);
    for (const rt of K)
      if (!(rt.view && ["claimed", "refunded", "expired"].includes(rt.view.status)))
        try {
          rt.view = !rt.view || rt.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: rt.id, ...rt.txid ? { txid: rt.txid } : {} }) }) : await t.json("/radio/gift?id=" + rt.id), rt.error = void 0;
        } catch (q) {
          rt.error = q.message;
        }
    O(E, K), t.changed();
  }
  async function Q(E) {
    if (x) return;
    x = "Starting your gift…", B = "", t.changed();
    let K = null;
    try {
      K = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: E, amount: G.toString() }) });
      const rt = Y(E);
      rt.unshift({ id: K.id, code: K.code, amount: G.toString(), at: t.now() }), O(E, rt), x = "Approve the gift in your wallet…", t.changed();
      const q = await t.pay(E, K.depositTo, BigInt(K.deposit), K.memo), lt = Y(E), gt = lt.find((qt) => qt.id === K.id);
      gt && (gt.txid = q, gt.view = { status: "pending-deposit", amount: G.toString(), source: "friend", from: E, label: "", expires: 0 }), O(E, lt), B = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ot(E);
    } catch (rt) {
      B = rt.message || "Not sent.";
    } finally {
      x = "", t.changed();
    }
  }
  const zt = (E) => "xtrata.radio.gift.players.v1:" + E, Ut = (E) => {
    try {
      const K = JSON.parse(t.store.get(zt(E)) || "[]");
      return Array.isArray(K) ? K.filter((rt) => rt && /^[0-9a-f]{16}$/.test(rt.id)) : [];
    } catch {
      return [];
    }
  };
  async function Ft(E, K) {
    var rt;
    if (!x) {
      x = "Checking the player…", B = "", t.changed();
      try {
        const q = K.tracks.split(/[\s,]+/).filter(Boolean).map((ye) => Number(ye.replace(/^#/, ""))), lt = (K.explicit ?? "").split(/[\s,]+/).map((ye) => ye.replace(/^#/, "")).filter(Boolean).map(Number), gt = x2({ title: K.title.trim(), subtitle: K.subtitle.trim(), tracks: q, cover: (rt = K.cover) != null && rt.trim() ? Number(K.cover.trim().replace(/^#/, "")) : null, ...lt.length ? { explicit: lt } : {} });
        x = "Sign in your wallet…", t.changed();
        const qt = { admin: E, hash: v2(gt), issued: t.now() }, jt = await t.sign(E, NL(qt));
        x = "Making the player…", t.changed();
        const oe = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: gt, request: qt, signature: jt }) }), ie = Ut(E).filter((ye) => ye.id !== oe.id);
        ie.unshift({ id: oe.id, title: oe.title, tracks: oe.tracks }), t.store.set(zt(E), JSON.stringify(ie.slice(0, 30))), B = `${oe.existing ? "That player already exists" : "Player made"} ✓ “${oe.title}” · ${oe.tracks} songs. Pick it below for a batch.`;
      } catch (q) {
        B = q.message || "Not made.";
      } finally {
        x = "", t.changed();
      }
    }
  }
  const T = (E, K) => IL(E || location.origin + "/radio.html", K), M = (E) => {
    try {
      const K = JSON.parse(t.store.get(Qy(E)) || "[]");
      return Array.isArray(K) ? K.filter((rt) => rt && /^[0-9a-f]{16}$/.test(rt.id) && Array.isArray(rt.codes)) : [];
    } catch {
      return [];
    }
  }, it = (E, K) => t.store.set(Qy(E), JSON.stringify([...K.filter((rt) => rt.codes.length), ...K.filter((rt) => !rt.codes.length)].slice(0, 80))), bt = (E) => !!E.view && E.view.status === "live" && E.view.copies.waiting + E.view.copies.claiming + E.view.copies.refunding === 0, Lt = (E, K) => t.json(E, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(K) });
  let Ct = 0;
  async function pe(E) {
    const K = M(E);
    for (const q of K)
      if (!bt(q))
        try {
          q.view = !q.view || q.view.status === "pending-deposit" ? await Lt("/radio/gift/batch/confirm", { id: q.id, ...q.txid ? { txid: q.txid } : {} }) : await t.json("/radio/gift/batch?id=" + q.id), q.error = void 0;
        } catch (lt) {
          q.error = lt.message;
        }
    try {
      const q = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(E));
      for (const lt of (q == null ? void 0 : q.batches) ?? []) {
        const gt = K.find((qt) => qt.id === lt.id);
        if (gt) {
          gt.error || (gt.view = lt);
          continue;
        }
        K.push({ id: lt.id, codes: [], count: lt.count, amount: lt.amount, label: lt.label, player: lt.player, depositTo: "", deposit: lt.deposit, memo: lt.memo, at: 0, view: lt });
      }
    } catch {
    }
    const rt = /* @__PURE__ */ new Map();
    for (const q of M(E)) (!rt.has(q.id) || q.codes.length > rt.get(q.id).codes.length) && rt.set(q.id, q);
    for (const q of K) {
      const lt = rt.get(q.id);
      lt ? rt.set(q.id, { ...lt, view: q.view ?? lt.view, error: q.error, txid: lt.txid ?? q.txid, codes: lt.codes.length >= q.codes.length ? lt.codes : q.codes, depositTo: lt.depositTo || q.depositTo }) : rt.set(q.id, q);
    }
    it(E, [...rt.values()]), t.changed();
  }
  async function Yt(E, K) {
    const rt = M(E).find((q) => q.id === K);
    if (!(!rt || !rt.depositTo || x)) {
      x = "Approve the payment in your wallet…", B = "", t.changed();
      try {
        const q = await t.pay(E, rt.depositTo, BigInt(rt.deposit), rt.memo), lt = M(E), gt = lt.find((qt) => qt.id === K);
        gt && (gt.txid = q), it(E, lt), B = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", x = "", pe(E);
      } catch (q) {
        B = `${/cancel/i.test(q.message) ? "Payment cancelled." : q.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        x = "", t.changed();
      }
    }
  }
  async function yt(E, K, rt, q) {
    if (x) return;
    if (!K.ok) {
      B = K.reason, t.changed();
      return;
    }
    x = "Sign in your wallet…", B = "", t.changed();
    let lt = null;
    try {
      const gt = { creator: E, count: K.count, amount: K.amount.toString(), label: rt, issued: t.now(), ...q ? { player: q } : {} }, qt = await t.sign(E, ZC(gt));
      x = "Making your links…", t.changed(), lt = await Lt("/radio/gift/batch", { request: gt, signature: qt });
      const jt = M(E);
      jt.unshift({ id: lt.id, codes: lt.codes, count: K.count, amount: lt.amount, label: rt, player: q ?? null, depositTo: lt.depositTo, deposit: lt.deposit, memo: lt.memo, at: t.now() }), it(E, jt);
    } catch (gt) {
      B = gt.message || "Not made.", x = "", t.changed();
      return;
    }
    x = "", t.changed(), await Yt(E, lt.id);
  }
  async function mt(E, K, rt) {
    if (!x) {
      x = "Sign in your wallet (nothing is spent)…", B = "", t.changed();
      try {
        const q = { creator: E, batch: K, days: rt, issued: t.now() }, lt = await t.sign(E, rT(q));
        x = "Extending…", t.changed();
        const gt = await Lt("/radio/gift/batch/extend", { request: q, signature: lt }), qt = M(E);
        for (const jt of (gt == null ? void 0 : gt.batches) ?? []) {
          const oe = qt.find((ie) => ie.id === jt.id);
          oe && (oe.view = jt, oe.error = void 0);
        }
        it(E, qt), B = gt != null && gt.extended ? `Extended ✓ ${gt.extended === 1 ? "That batch has" : `${gt.extended} batches have`} ${rt} more days.` : "There was nothing live to extend.";
      } catch (q) {
        B = /cancel/i.test(q.message || "") ? "Cancelled. Nothing changed." : q.message || "Not extended.";
      } finally {
        x = "", t.changed();
      }
    }
  }
  const ge = (E) => Math.max(0, Math.ceil((E - t.now()) / 864e5));
  function z(E, K) {
    const rt = K.filter((gt) => {
      var qt;
      return ((qt = gt.view) == null ? void 0 : qt.status) === "live" && gt.view.copies.waiting > 0;
    });
    if (!rt.length) return null;
    const q = Math.min(...rt.map((gt) => gt.view.expires)), lt = Tt("p", "", "ppp-batch-extend");
    lt.append(Tt("span", `${rt.length} live ${rt.length === 1 ? "batch" : "batches"} · the first runs out in ${ge(q)} days. Extend ${rt.length === 1 ? "it" : "them all"}: `));
    for (const gt of Yy) {
      const qt = Nn(`+${gt} days`, () => void mt(E, "all", gt), "tiny");
      qt.disabled = !!x, lt.append(qt);
    }
    return lt;
  }
  const k = () => D(!!ce.value, le.value, en.value);
  function D(E, K, rt) {
    const q = K === "max" ? JC(E) : Number(K), lt = M2(q, E), gt = Number(rt);
    return !Number.isInteger(gt) || gt < 1 || gt > vc ? { ok: !1, reason: `Make 1 to ${vc} copies at a time.`, album: E, plays: q, amount: lt, count: gt } : tT(lt) ? { ok: !0, reason: "", album: E, plays: q, amount: lt, count: gt, bill: QC(gt, lt, E) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: E, plays: q, amount: lt, count: gt };
  }
  const H = () => {
    var E;
    return ((E = t.batchDays) == null ? void 0 : E.call(t)) ?? eT;
  }, W = (E = k()) => {
    if (!E.ok) return E.reason;
    const K = E.bill;
    return `Each copy: ${E.plays.toLocaleString()} paid plays (${Ar(K.holders)} to song holders, ${Ar(K.fees)} network fees)${E.album ? `, ${Ar(K.float)} for the album’s likes` : ""}, ${Ar(K.reserve)} kept so a listener can return what is left, + ${Ar(K.sendFee)} to send it = ${Ar(K.perCopy)} STX. ${E.count} copies = ${Ar(K.total)} STX, paid now in one payment. Copies nobody claims within ${H()} days come back to you, and you can extend that at any time.`;
  }, Z = (E, K) => K.codes.map((rt) => T(E, rt)), St = Tt("input");
  St.type = "range", St.min = String(S2), St.max = String(_p), St.step = "10000", St.value = String(G), St.setAttribute("aria-label", "Gift amount");
  const At = Tt("p", "", "ppp-gift-amount"), ct = Nn("", () => {
    const E = t.main();
    E && Q(E);
  }, "primary"), nt = () => {
    At.textContent = Ot(), ct.textContent = `Gift ${Ar(G)} STX`;
  };
  St.oninput = () => {
    G = BigInt(St.value), nt();
  };
  const Ot = () => `${Ar(G)} STX · about ${yc(G).toLocaleString()} paid plays · you pay ${Ar(G + ku)} STX with the network fee`;
  nt();
  const Zt = Tt("input");
  Zt.maxLength = 60, Zt.placeholder = "Title, e.g. Proof of Sound", Zt.setAttribute("aria-label", "Player title");
  const ze = Tt("input");
  ze.maxLength = 80, ze.placeholder = "Artist (optional)", ze.setAttribute("aria-label", "Player subtitle");
  const re = Tt("textarea");
  re.rows = 3, re.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", re.setAttribute("aria-label", "Songs");
  const Se = Tt("input");
  Se.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", Se.setAttribute("aria-label", "Explicit songs");
  const ue = Tt("input");
  ue.inputMode = "numeric", ue.placeholder = "Cover inscription number (optional), shown when the album loads", ue.setAttribute("aria-label", "Cover inscription");
  const ce = Tt("select");
  ce.setAttribute("aria-label", "Batch album");
  const le = Tt("select");
  le.setAttribute("aria-label", "Plays per copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...zd])].sort((K, rt) => K - rt)) le.append(mc(`${E.toLocaleString()} plays`, String(E)));
  le.append(mc("Max (1 STX)", "max")), le.value = String(zd[0]);
  const en = Tt("input");
  en.type = "number", en.min = "1", en.max = String(vc), en.value = "10", en.setAttribute("aria-label", "Copies");
  const nn = Tt("input");
  nn.maxLength = 40, nn.placeholder = "Label, e.g. Opera launch", nn.setAttribute("aria-label", "Batch label");
  const er = Tt("p", "", "ppp-mute"), Wt = () => {
    er.textContent = W();
  };
  for (const E of [ce, le, en])
    E.oninput = Wt, E.onchange = Wt;
  Wt();
  let $ = null, _ = 0;
  async function J() {
    _ = t.now();
    try {
      $ = uT(await t.json("/radio/giveaway/players"));
    } catch {
      $ = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const at = (E, K) => {
    var q;
    if (((q = Wy(M(E), t.now()).next) == null ? void 0 : q.n) !== K.n) {
      B = "That batch is already made. Check again.", t.changed();
      return;
    }
    yt(E, D(!1, String(K.plays), String(K.count)), K.label);
  };
  function wt(E) {
    var qt;
    const K = Wy(M(E), t.now()), rt = Up(), q = Tt("div", "", "ppp-drop");
    q.append(
      Tt("p", `The ${rt.players.toLocaleString("en-GB")} players (admin) · ${K.done} of ${rt.batches} batches live`, "ppp-cyan"),
      Tt("p", `${rt.tiers.map((jt) => `${jt.count} ${Ni(jt.id).name}`).join(", ")}. ${rt.batches} batches, ${Ar(rt.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const lt = Tt("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const jt of K.steps) {
      const oe = Tt("li"), ie = jt.state === "live" ? "✓" : jt.state === "touched" ? "!" : jt.state === "todo" ? "○" : "…";
      if (oe.append(Tt("span", `${ie} ${jt.step.n}. ${Ni(jt.step.tier).name} · ${jt.step.count} × ${jt.step.plays.toLocaleString("en-GB")} plays · ${Ar(jt.step.deposit)} STX`, "t"), Tt("span", jt.detail, jt.state === "live" ? "ppp-ok" : jt.state === "touched" ? "ppp-warn" : "ppp-mute")), jt.state === "todo" && ((qt = K.next) == null ? void 0 : qt.n) === jt.step.n) {
        const ye = Nn("Sign and pay", () => at(E, jt.step), "tiny");
        ye.disabled = !!x, oe.append(ye);
      }
      if (jt.state === "unpaid" && jt.batch) {
        const ye = Nn("Pay now", () => void Yt(E, jt.batch.id), "tiny");
        ye.disabled = !!x, oe.append(ye);
      }
      lt.append(oe);
    }
    q.append(lt);
    for (const jt of K.problems) q.append(Tt("p", jt, "ppp-warn"));
    K.ready ? q.append(
      Tt("p", `All ${rt.batches} batches are live: ${K.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      zr("drop-copy", `Copy the ${K.codes.length.toLocaleString("en-GB")} links`, () => K.codes.join(`
`), "tiny", t.changed)
    ) : q.append(Tt("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - _ > 6e4 && J(), $ && q.append(Tt("p", $.text, $.ok ? "ppp-ok" : "ppp-mute"));
    const gt = Nn("Check again", () => {
      Ct = t.now(), pe(E), J();
    }, "tiny");
    return gt.disabled = !!x, q.append(gt), q;
  }
  function Dt(E, K, rt) {
    const q = K.view, lt = q == null ? void 0 : q.copies, gt = K.error ? K.error : !q || q.status === "pending-deposit" ? K.txid ? "payment confirming…" : "waiting for your payment" : `${lt.claimed} of ${q.count} claimed${lt.refunding + lt.refunded ? ` · ${lt.refunded} refunded${lt.refunding ? `, ${lt.refunding} on their way` : ""}` : ""}`, qt = Tt("li");
    if (qt.append(Tt("span", `${K.label || "Batch"} · ${K.count} × ${Ar(BigInt(K.amount))} STX`, "t"), Tt("span", gt, "ppp-mute")), !K.txid && K.depositTo && (!q || q.status === "pending-deposit") && qt.append(Nn("Pay now", () => void Yt(E, K.id), "tiny")), (q == null ? void 0 : q.status) === "live" && lt.waiting > 0) {
      qt.append(Tt("span", `${ge(q.expires)} days left`, "ppp-mute"));
      for (const jt of Yy) {
        const oe = Nn(`+${jt}`, () => void mt(E, K.id, jt), "tiny");
        oe.title = `Extend this batch by ${jt} days (a signature, no payment)`, oe.setAttribute("aria-label", `Extend ${K.label || "this batch"} by ${jt} days`), oe.disabled = !!x, qt.append(oe);
      }
    }
    if (K.codes.length && (q == null ? void 0 : q.status) === "live") {
      const jt = Z(rt, K);
      qt.append(
        zr("batch-copy:" + K.id, "Copy all links", () => jt.join(`
`), "tiny", t.changed),
        zr("batch-csv:" + K.id, "Copy as CSV", () => ["copy,link", ...jt.map((oe, ie) => `${ie + 1},${oe}`)].join(`
`), "tiny", t.changed)
      );
    } else K.codes.length || qt.append(Tt("span", "links were made on another device", "ppp-mute"));
    return qt;
  }
  const _t = Tt("select");
  _t.setAttribute("aria-label", "Plays in each copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...zd])].sort((K, rt) => K - rt)) _t.append(mc(`${E.toLocaleString()} plays`, String(E)));
  _t.value = "50";
  const se = Tt("input");
  se.type = "number", se.min = "1", se.max = String(vc), se.value = "10", se.setAttribute("aria-label", "How many copies");
  const Xt = Tt("input");
  Xt.maxLength = 40, Xt.placeholder = "A note recipients see, e.g. Launch week (optional)", Xt.setAttribute("aria-label", "Note for recipients");
  const ut = Tt("p", "", "ppp-mute");
  function Ve(E, K, rt) {
    const q = () => D(!0, _t.value, se.value), lt = () => {
      ut.textContent = W(q());
    };
    for (const Be of [_t, se])
      Be.oninput = lt, Be.onchange = lt;
    lt();
    const gt = () => (Xt.value.trim() || K.title).replace(/[^ -~]/g, "").slice(0, 40), qt = Nn("Sign, pay and make links", () => {
      yt(E, q(), gt(), K.id);
    }, "primary");
    qt.disabled = !!x;
    const jt = (Be, De) => {
      const Oe = Tt("label", Be);
      return Oe.append(De), Oe;
    }, oe = [
      Tt("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      jt("Plays in each ", _t),
      jt("Copies ", se),
      Xt,
      ut,
      qt
    ];
    t.now() - Ct > 3e4 && (Ct = t.now(), pe(E));
    const ie = M(E).filter((Be) => Be.player === K.id);
    if (ie.length) {
      const Be = Tt("ul", "", "ppp-gift-list");
      for (const De of ie.slice(0, 10)) Be.append(Dt(E, De, rt));
      oe.push(Be);
    }
    const ye = z(E, M(E));
    return ye && oe.push(ye), x && oe.push(Tt("p", x, "ppp-cyan")), B && oe.push(Tt("p", B, /✓/.test(B) ? "ppp-ok" : "ppp-warn")), oe;
  }
  function Xe(E) {
    var lt, gt;
    const K = (lt = E.gate) == null ? void 0 : lt.gifts;
    if (!(K != null && K.enabled) || !K.admin || ["off", "elsewhere", "unsupported"].includes(E.step)) return null;
    const rt = t.main(), q = [Tt("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!rt)
      q.push(Tt("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Nn("Connect Stacks wallet", Iu, "primary"));
    else if (K.admin) {
      const qt = Tt("div", "", "ppp-gift-admin"), jt = (De, Oe) => {
        const yn = Tt("label", De);
        return yn.append(Oe), yn;
      }, oe = Ut(rt);
      qt.append(
        Tt("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Zt,
        ze,
        re,
        ue,
        Se,
        Nn("Sign and make player", () => void Ft(rt, { title: Zt.value, subtitle: ze.value, tracks: re.value, cover: ue.value, explicit: Se.value }))
      );
      const ie = Nn("Sign, pay and make links", () => {
        yt(rt, k(), nn.value.trim(), ce.value || void 0);
      });
      ie.disabled = !!x;
      const ye = ce.value;
      ce.replaceChildren(mc("No album (starter copies)", ""), ...oe.map((De) => mc(`${De.title} · ${De.tracks} songs`, De.id))), oe.some((De) => De.id === ye) && (ce.value = ye), Wt(), qt.append(
        Tt("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${H()} days unless you extend`, "ppp-cyan"),
        jt("Album ", ce),
        jt("Plays each ", le),
        jt("Copies ", en),
        nn,
        er,
        ie
      ), t.now() - Ct > 3e4 && (Ct = t.now(), pe(rt));
      const Be = M(rt);
      if (Be.length) {
        const De = Tt("ul", "", "ppp-gift-list");
        for (const yn of Be.slice(0, 20)) De.append(Dt(rt, yn, ((gt = E.gate) == null ? void 0 : gt.radioUrl) ?? null));
        qt.append(De);
        const Oe = z(rt, Be);
        Oe && qt.append(Oe);
      }
      qt.append(wt(rt)), q.push(qt);
    }
    return x && q.push(Tt("p", x, "ppp-cyan")), B && q.push(Tt("p", B, /✓/.test(B) ? "ppp-ok" : "ppp-warn")), et.replaceChildren(...q), et;
  }
  return { banner: tt, funder: st, renderFold: Xe, copies: Ve, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: h, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: P };
}
const hT = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function pT(t) {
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
const gT = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function yT(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = gT(o);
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
function mT(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const mh = /* @__PURE__ */ new Set(), jc = (t) => (mh.add(t), () => {
  mh.delete(t);
}), Lu = () => {
  for (const t of [...mh])
    try {
      t();
    } catch {
    }
}, tm = "xtrata:al-thumb:v1:", Op = "-", wc = 96, wT = 24 * 1024 * 1024, tr = /* @__PURE__ */ new Map(), em = /* @__PURE__ */ new Set(), wh = [];
let Kd = !1, Yd;
const Rc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(tm + t);
    window.localStorage.setItem(tm + t, e);
  } catch {
  }
  return null;
};
function Dp(t) {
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
          r.width = r.height = wc, s.fillStyle = "#143a40", s.fillRect(0, 0, wc, wc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, wc, wc), e(r.toDataURL("image/jpeg", 0.82));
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
async function bT(t) {
  var a, u, h, d, g;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((u = e.body) == null ? void 0 : u.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((h = e.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let v = 0;
    for (; ; ) {
      const m = r.slice(v).search(/<img\b/i);
      if (m < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const L = v + m, U = r.indexOf(">", L);
      if (U < 0)
        return r = r.slice(L), null;
      const j = r.slice(L, U + 1), A = j.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const N = j.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (N) return "/inscription/" + N[1];
      v = U + 1;
    }
  }, i = (g = (d = e.body) == null ? void 0 : d.getReader) == null ? void 0 : g.call(d);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: b, value: v } = await i.read();
    if (b) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const m = o(!1);
    if (m)
      return await i.cancel(), m;
    if (s > wT)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function ST() {
  if (!Kd) {
    Kd = !0;
    try {
      for (; wh.length; ) {
        const t = wh.shift();
        if (!tr.has(t))
          try {
            const e = await bT(t);
            if (e === null) continue;
            if (!e) {
              tr.set(t, ""), Rc(t, Op), Lu();
              continue;
            }
            const n = await Dp(e);
            tr.set(t, n), n.startsWith("data:image/jpeg") && Rc(t, n), Lu();
          } catch {
          }
      }
    } finally {
      Kd = !1;
    }
  }
}
function po(t, e) {
  if (e && !tr.get(t) ? (tr.set(t, e), Dp(e).then((r) => {
    r !== e && (tr.set(t, r), r.startsWith("data:image/jpeg") && Rc(t, r), Lu());
  })) : e === "" && !tr.has(t) && tr.set(t, ""), tr.has(t)) return tr.get(t);
  const n = Rc(t);
  if (n != null) {
    const r = n === Op ? "" : n;
    return tr.set(t, r), r;
  }
  return em.has(t) || (em.add(t), wh.push(t), Yd || (Yd = setTimeout(() => {
    Yd = void 0, ST();
  }, 1200))), "";
}
function Ml(t) {
  if (tr.has(t)) return tr.get(t);
  const e = Rc(t);
  if (e == null) return null;
  const n = e === Op ? "" : e;
  return tr.set(t, n), n;
}
const qd = /* @__PURE__ */ new Map(), Wd = /* @__PURE__ */ new Set();
function ka(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : qd.has(t) ? qd.get(t) : (Wd.has(t) || (Wd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, s, o, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = e.body) == null ? void 0 : s.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((o = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    qd.set(t, e), Lu();
  }).catch(() => {
    Wd.delete(t);
  })), "");
}
const ba = 12, xT = 5e3, lr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Sa = (t, e, n = "") => {
  const r = lr("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function vT(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", a = "recent", u = !1, h = ba;
  const d = lr("div", "", "ppp-shelf-box");
  jc(() => t.changed());
  const g = (O) => "xtrata.radio.shelf.pins.v1:" + O, b = (O) => "xtrata.radio.shelf.recent.v1:" + O, v = (O, ot) => {
    try {
      return JSON.parse(t.store.get(O) || "null") ?? ot;
    } catch {
      return ot;
    }
  }, m = (O) => new Set(v(g(O), []).filter((ot) => Number.isSafeInteger(ot))), L = (O) => {
    const ot = v(b(O), {}), Q = {};
    for (const [zt, Ut] of Object.entries(ot)) Number.isSafeInteger(Number(zt)) && typeof Ut == "number" && (Q[Number(zt)] = Ut);
    return Q;
  };
  async function U(O) {
    if (!s) {
      s = !0, o = !1;
      try {
        const ot = [];
        let Q = 0, zt = 0;
        for (let Ut = 0; Ut < xT / 100 + 1; Ut++) {
          const Ft = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(O)}&after=${Q}&limit=100`);
          if (ot.push(...pT(Ft == null ? void 0 : Ft.shelf)), zt = Number(Ft == null ? void 0 : Ft.total) || ot.length, !(Ft != null && Ft.next) || !Number.isSafeInteger(Ft.next)) break;
          Q = Ft.next;
        }
        O === e && (n = ot, r = zt, i = t.now());
      } catch {
        o = !0;
      } finally {
        s = !1, t.changed();
      }
    }
  }
  const j = () => {
    i = -1 / 0;
  }, A = lr("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    c = A.value, h = ba, t.changed();
  };
  const N = lr("select");
  N.setAttribute("aria-label", "Sort albums");
  for (const O of hT) {
    const ot = document.createElement("option");
    ot.value = O.value, ot.textContent = O.label, N.append(ot);
  }
  N.onchange = () => {
    a = N.value, h = ba, t.changed();
  };
  const P = Sa("", () => {
    u = !u, h = ba, t.changed();
  }, "tiny"), tt = lr("div", "", "ppp-shelf-tools");
  tt.append(A, N, P);
  const st = lr("div"), et = lr("div");
  function G(O) {
    const ot = O.step === "off" || O.step === "elsewhere" ? void 0 : O.root;
    if (ot !== e && (e = ot, n = [], r = 0, i = -1 / 0, h = ba), !ot || O.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && U(ot), !n.length)
      return o ? (et.replaceChildren(lr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Sa("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), d.replaceChildren(et), d) : null;
    const Q = m(ot), zt = L(ot), Ut = yT(n.filter((T) => {
      var M;
      return !((M = t.archived) != null && M.call(t, T.player.id));
    }), { query: c, sort: a, pinnedOnly: u, pins: Q, recents: zt });
    A.value !== c && (A.value = c), N.value = a, P.textContent = u ? "★ Pinned only" : "☆ Pinned only", P.setAttribute("aria-pressed", String(u));
    const Ft = [];
    if (O.slot > 0 && Ft.push(Sa("← My player", () => t.open(0), "quiet")), !Ut.length) Ft.push(lr("p", "No album matches that.", "ppp-mute"));
    else {
      const T = lr("ul", "", "ppp-shelf-list");
      for (const M of Ut.slice(0, h)) {
        const it = lr("li", "", M.slot === O.slot ? "now" : ""), bt = Q.has(M.slot), Lt = Sa(bt ? "★" : "☆", () => {
          const D = new Set(Q);
          bt ? D.delete(M.slot) : D.add(M.slot), t.store.set(g(ot), JSON.stringify([...D])), t.changed();
        }, "tiny");
        Lt.setAttribute("aria-label", bt ? `Unpin ${M.player.title}` : `Pin ${M.player.title}`);
        const Ct = [M.player.subtitle, `${Lr(M.player).length} ${Lr(M.player).length === 1 ? "song" : "songs"}`, M.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), pe = M.slot === O.slot, Yt = Sa(pe ? "Playing" : "Select", () => {
          t.store.set(b(ot), JSON.stringify(mT({ ...zt, [M.slot]: t.now() }))), t.open(M.slot);
        }, pe ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Yt.disabled = pe, Yt.setAttribute("aria-label", pe ? `${M.player.title}, playing now` : `Open ${M.player.title}`);
        const yt = Lr(M.player)[0], mt = M.player.cover ?? (yt == null ? void 0 : yt.id), ge = mt ? po(String(mt)) : "", z = lr("span", "", "ppp-shelf-art");
        if (ge) {
          const D = document.createElement("img");
          D.src = ge, D.alt = "", D.decoding = "async", z.append(D);
        } else z.textContent = "💿";
        const k = lr("span", "", "ppp-shelf-txt");
        k.append(lr("span", M.player.title, "t"), lr("span", Ct, "ppp-mute")), it.append(Lt, z, k, Yt), T.append(it);
      }
      Ft.push(T), Ut.length > h && Ft.push(Sa(`Show more (${Ut.length - h} left)`, () => {
        h += ba, t.changed();
      }, "quiet"));
    }
    return o && Ft.push(lr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), st.replaceChildren(...Ft), d.firstChild !== tt && d.replaceChildren(tt, st), d;
  }
  return { render: G, invalidate: j, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const O = L(e), ot = [...n].filter((Q) => Q.player).sort((Q, zt) => (O[zt.slot] ?? 0) - (O[Q.slot] ?? 0) || zt.slot - Q.slot)[0];
    return ot ? { slot: ot.slot, title: ot.player.title } : null;
  }, all: () => n };
}
const nm = "http://www.w3.org/2000/svg", kT = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Cu(t = "", e = !1) {
  const n = document.createElementNS(nm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of kT) {
    const o = document.createElementNS(nm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Le = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Kn = (t, e, n, r = !1) => {
  const s = Le("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, U2 = (t) => t.toLocaleString(), rm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, AT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function Tu(t, e) {
  const n = Le("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = Le("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(Le("i", "", s < e ? "✓" : String(s + 1)), Le("span", "", r)), n.append(o);
  }), n;
}
function ET() {
  const t = Le("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(Le("span", "tier-disc__mark", "?")), t;
}
const Jn = {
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
}, $T = (t) => t ? `Disc ${t} is yours` : Jn.gift.title, IT = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${U2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", LT = (t) => t ? `${U2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function om(t, e = !1) {
  const n = Le("div", "al-now" + (e ? " al-now--big" : "")), r = Le("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = Le("div", "al-now__t");
  s.append(Le("b", "", t.title || "Playing now"), Le("span", "", t.artist));
  const o = Le("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Le("s"), Le("s"), Le("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const CT = (t) => t ? `You got a ${t.name} player` : Jn.landed.title;
function TT(t, e = !0) {
  const n = Le("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(Le("span", "tier-disc__mark", t.mark)), n;
}
function NT(t) {
  const e = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var h, d;
      if (!r) {
        n && !s && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n = !1, delete e.dataset.welcome;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.welcome = r.mode, r.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const o = Le("header", "al-top"), i = Le("a", "al-brand");
      i.href = "/radio", i.append(Cu("al-logo"), Le("span", "", "Xtrata "), Le("b", "", "Music")), o.append(i);
      const c = Le("div", "al-body al-body--welcome"), a = Le("div", "al-welcome"), u = r.mode;
      if (u === "checking")
        a.append(Le("p", "al-welcome-wait", Jn.checking));
      else {
        const g = AT(u);
        g >= 0 && a.append(Tu(u === "new" ? rm.fresh : rm.gift, g)), r.tier && (u === "landed" || u === "back" || u === "empty") ? a.append(TT(r.tier)) : u === "gift" || u === "arriving" ? a.append(ET()) : u === "new" && a.append(Cu("al-hero-mark"));
        const b = r.now && (u === "gift" || u === "arriving" || u === "landed") ? r.now : null, v = u === "new" && !!r.installed;
        if (a.append(Le("h1", "", u === "landed" ? CT(r.tier) : u === "back" && r.tier ? `Your ${r.tier.name} player` : u === "gift" ? $T(r.spot) : v ? Jn.installedNew.title : Jn[u].title)), b && u === "arriving" ? a.append(om(b, !0)) : a.append(Le("p", "", u === "gift" ? IT(r.plays, r.from, r.mystery) : u === "landed" ? LT(r.plays) : v ? Jn.installedNew.body : Jn[u].body)), b && u !== "arriving" && a.append(om(b)), r.status.length) {
          const m = Le("div", "al-status");
          m.setAttribute("role", "status"), m.append(...r.status), a.append(m);
        }
        if (r.asking) a.append(Le("p", "al-hint al-hint--ask", Jn.asking));
        else if (u === "back" && r.claimNew) {
          const m = Jn.backClaim;
          a.append(Le("p", "al-hint", m.body)), r.canStart && r.replaceOld ? a.append(Kn("al-primary", m.replace, r.replaceOld, r.busy), Le("p", "al-hint", m.replaceHint), Kn("al-link", m.both, r.claimNew, r.busy), Kn("al-link", m.unlock, r.unlock, r.busy)) : r.canStart && a.append(Kn("al-primary", m.primary, r.claimNew, r.busy), Le("p", "al-hint", m.hint), Kn("al-link", m.unlock, r.unlock, r.busy)), a.append(Kn("al-link", Jn.back.full, r.full));
        } else if (u === "gift") {
          const m = Jn.gift;
          if (r.canStart) {
            const L = Kn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? m.play : m.primary, r.start, r.busy);
            a.append(L, Le("p", "al-hint", m.hint));
          }
          r.canStart ? a.append(Kn("al-link", m.returning, r.returning, r.busy)) : a.append(Kn("al-link", m.full, r.full));
        } else if (u === "new" && r.installed) {
          const m = Jn.installedNew;
          r.canStart && a.append(Kn("al-primary", m.primary, r.returning, r.busy), Le("p", "al-hint", m.hint), Kn("al-link", m.fresh, r.start, r.busy)), a.append(Kn("al-link", Jn.new.full, r.full));
        } else if (u === "new" || u === "back") {
          const m = Jn[u];
          r.canStart && a.append(Kn("al-primary", m.primary, u === "back" ? r.unlock : r.start, r.busy), Le("p", "al-hint", m.hint)), r.canStart && a.append(Kn("al-link", m.returning, r.returning, r.busy)), a.append(Kn("al-link", m.full, r.full));
        } else if (u === "landed") {
          if (a.append(Kn("al-primary", (h = r.now) != null && h.playing ? Jn.landed.playing : Jn.landed.primary, r.full)), (d = r.albums) != null && d.length && !r.now) {
            a.append(Le("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const m of r.albums) {
              const L = Kn("al-album", "", m.run);
              if (m.cover) {
                const j = Le("img", "al-album__art");
                j.src = m.cover, j.alt = "", L.classList.add("al-album--art"), L.append(j);
              }
              const U = Le("span", "al-album__t");
              U.append(Le("b", "", m.title), Le("span", "", m.by)), L.append(U), a.append(L);
            }
          }
        } else u === "empty" && a.append(Kn("al-primary", Jn.empty.primary, r.restock), Kn("al-link", Jn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(o, c);
    }
  };
}
const BT = 20, MT = ["Album", "Passkey", "Listen"], nr = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, Bn = {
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
function xt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const cr = (t, ...e) => xt("button", { type: "button", ...t }, ...e), _l = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, bc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, _T = { music: "My music", device: "This device", gifts: "Albums (admin)" }, PT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function sm(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function a(x) {
    var Y, O, ot;
    if (!x || !Number.isSafeInteger(x)) return "";
    const B = (ot = (O = (Y = e.radio()) == null ? void 0 : Y.getState) == null ? void 0 : O.call(Y)) == null ? void 0 : ot.albumCover;
    return B != null && B.url && Number(B.tokenId) === x ? B.url : ka(x);
  }
  jc(() => G());
  function u(x) {
    var Y;
    o = x, x ? c.dataset.sheet = x : delete c.dataset.sheet;
    const B = document.querySelector(".side");
    if (x && x !== "more") {
      for (const Q of PT[x]) {
        const zt = B == null ? void 0 : B.querySelector(Q);
        zt && (zt.open = !0);
      }
      const O = document.getElementById("sheetTitle");
      O && (O.textContent = _T[x]);
      const ot = document.getElementById("sheetExtra");
      ot && ot.replaceChildren(...x === "music" ? [d()] : []), (Y = B == null ? void 0 : B.scrollTo) == null || Y.call(B, { top: 0 });
    }
    G();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => u("")), r || document.addEventListener("keydown", (x) => {
    x.key === "Escape" && o && c.dataset.view === "album" && u("");
  });
  const d = () => cr(
    { class: "al-row", onClick: () => {
      u(""), e.openPlayer();
    } },
    xt("span", { class: "al-row-i", html: Bn.radio }),
    xt("span", { class: "al-row-t" }, xt("b", {}, "Xtrata Radio"), xt("small", {}, "Every song on-chain · FM, liked, all")),
    xt("span", { class: "al-row-go", html: Bn.right })
  );
  let g = null, b = !1;
  const v = () => {
    var B;
    const x = e.radio();
    b || !(x != null && x.subscribe) || (b = !0, x.subscribe((Y) => {
      g = Y, (s == null ? void 0 : s.mode) === "open" && G();
    }), g = ((B = x.getState) == null ? void 0 : B.call(x)) ?? null);
  };
  r || setInterval(() => {
    var O, ot;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const x = (ot = (O = e.radio()) == null ? void 0 : O.getPosition) == null ? void 0 : ot.call(O), B = t.querySelector(".al-bar > i"), Y = t.querySelectorAll(".al-times span");
    !x || !B || (B.style.width = x.duration ? `${Math.min(100, x.current / x.duration * 100)}%` : "0%", Y.length === 2 && (Y[0].textContent = _l(x.current || 0), Y[1].textContent = x.duration ? _l(x.duration) : "–:––"));
  }, 500);
  let m = "", L = null;
  function U(x, B, Y = {}) {
    const O = Y.song || a(x.cover), Q = [O ? xt("img", { src: O, alt: Y.song ? "Song artwork" : `${x.title} cover` }) : xt("div", { class: "al-cover-fallback" }, xt("b", {}, x.title), x.subtitle ? xt("span", {}, x.subtitle) : null), Y.paused ? xt("span", { class: "al-paused" }, xt("i", { html: Bn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], zt = "al-cover" + (B ? "" : " al-cover--small") + (Y.paused ? " is-paused" : "");
    return Y.flip ? (Q.push(xt("span", { class: "al-flip", "aria-hidden": "true", html: Bn.flip })), cr({ class: zt + " is-flippable", "aria-label": Y.flipped ? "Show this song’s artwork" : `Show the ${x.title} cover`, onClick: Y.flip }, ...Q)) : xt("div", { class: zt }, ...Q);
  }
  function j(x) {
    return x.plays === null || x.plays === void 0 ? xt("span", { class: "al-chip al-chip--quiet" }, x.playsComing ? "Plays on their way…" : "…") : x.plays === 0 ? xt("span", { class: "al-chip al-chip--out" }, x.playsComing ? "Plays on their way…" : "No plays left") : xt("span", { class: "al-chip" + (x.plays <= BT ? " al-chip--low" : "") }, `${bc(x.plays, "play", "plays")} left`);
  }
  function A(x) {
    const B = x.player, Y = B.tracks.filter((ot) => !ot.hidden), O = [];
    return x.step !== void 0 && O.push(Tu(MT, x.step)), x.mode === "arrive" && x.from && O.push(xt("p", { class: "al-from" }, xt("span", { html: Bn.gift }), xt("span", {}, xt("b", {}, x.from), " sent you an album"))), O.push(U(B, !0)), O.push(xt(
      "div",
      { class: "al-intro" },
      xt("h1", {}, B.title),
      B.subtitle ? xt("p", { class: "al-artist" }, B.subtitle) : null,
      Y.length ? xt("p", { class: "al-songline" }, Y.map((ot) => ot.title || `#${ot.id}`).join(" · ")) : null,
      xt("span", { class: "al-chip" }, [bc(Y.length, "song", "songs"), x.offered ? bc(x.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), x.status.length && O.push(xt("div", { class: "al-status", role: "status" }, ...x.status)), O.push(xt("div", { class: "al-grow" })), x.asking ? O.push(xt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : x.primary && O.push(cr({ class: "al-primary", onClick: x.primary.run, disabled: x.busy }, xt("span", { html: Bn.playSmall }), x.primary.label)), x.hint && !x.asking && O.push(xt("p", { class: "al-hint" }, x.hint)), x.secondary && !x.asking && O.push(cr({ class: "al-link", onClick: x.secondary.run, disabled: x.busy }, x.secondary.label)), O;
  }
  function N(x, B) {
    const { songs: Y, current: O, started: ot, own: Q, out: zt, waiting: Ut } = B, Ft = x.player, T = e.radio(), M = [];
    M.push(xt("div", { class: "al-listhead" }, xt("span", {}, xt("b", {}, Ft.title), ` · ${bc(Y.length, "song", "songs")}`), j(x)));
    const it = a(Ft.cover), bt = "album:" + Ft.cover;
    it && !tr.has(bt) && (tr.set(bt, it), Dp(it).then((Ct) => {
      Ct !== it && (tr.set(bt, Ct), G());
    }));
    const Lt = it ? tr.get(bt) || it : "";
    return M.push(xt("ol", { class: "al-tracks" }, ...Y.map((Ct, pe) => {
      const Yt = String(Ct.id) === O, yt = po(String(Ct.id), Yt && ot ? Q : void 0);
      return xt("li", {}, cr(
        { class: "al-track" + (Yt ? " is-on" : ""), "aria-label": `Play ${Ct.title || "#" + Ct.id}`, "aria-current": Yt ? "true" : void 0, disabled: zt || Ut, onClick: () => {
          var mt;
          return (mt = T == null ? void 0 : T.playToken) == null ? void 0 : mt.call(T, Ct.id);
        } },
        xt(
          "span",
          { class: "al-th" + (yt ? "" : " is-blank") },
          yt ? xt("img", { src: yt, alt: "", decoding: "async" }) : Lt ? xt("img", { src: Lt, alt: "", decoding: "async" }) : null,
          yt ? null : xt("span", { class: "al-n" }, String(pe + 1)),
          Yt ? xt("span", { class: "al-eq", html: Bn.eq }) : null
        ),
        xt("span", { class: "al-tt" }, Ct.title || `#${Ct.id}`, Ct.explicit ? xt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), M;
  }
  function P(x) {
    var yt;
    const B = x.player, Y = B.tracks.filter((mt) => !mt.hidden), O = e.radio(), ot = g == null ? void 0 : g.nowPlaying, Q = ot && B.tracks.some((mt) => String(mt.id) === String(ot.tokenId)) ? String(ot.tokenId) : null, zt = Q ? B.tracks.find((mt) => String(mt.id) === Q) : null, Ut = x.plays === 0 && !x.playsComing, Ft = !!x.playsComing && !x.plays, T = !!(g != null && g.playing) && !!Q, M = g == null ? void 0 : g.heart, it = Q ? (yt = O == null ? void 0 : O.getPosition) == null ? void 0 : yt.call(O) : null;
    Q && (T || ((it == null ? void 0 : it.current) ?? 0) > 0.5) && (m = B.id);
    const bt = !!Q && m === B.id;
    L && L !== Q && (L = null);
    const Lt = bt ? String((ot == null ? void 0 : ot.cover) || "") : "", Ct = !!Lt && L === Q, Yt = [U(B, !Ut, { song: Ct ? "" : Lt, paused: bt && !T, flip: Lt ? () => {
      L = L === Q ? null : Q, G();
    } : void 0, flipped: Ct })];
    if (Yt.push(xt(
      "div",
      { class: "al-now" },
      xt(
        "div",
        { class: "al-now-t" },
        xt("div", { class: "al-song" }, zt ? zt.title || (ot == null ? void 0 : ot.title) || `#${zt.id}` : B.title),
        xt("div", { class: "al-artist" }, zt ? zt.artist || (ot == null ? void 0 : ot.artist) || B.subtitle : B.subtitle || "Press play")
      ),
      Q ? cr({ class: "al-icon" + (M != null && M.liked ? " is-on" : ""), "aria-label": M != null && M.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(M != null && M.liked)), disabled: !!(M != null && M.pending) || !!(M != null && M.locked) || Ft, onClick: () => {
        var mt;
        return (mt = O == null ? void 0 : O.toggleLike) == null ? void 0 : mt.call(O);
      }, html: M != null && M.liked ? Bn.heartOn : Bn.heart }) : null
    )), Ut)
      Yt.push(xt(
        "div",
        { class: "al-out" },
        xt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        xt("p", { class: "al-out-t" }, "You've played this album out"),
        xt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        tt(x, !0)
      ));
    else {
      const mt = it != null && it.duration ? Math.min(100, it.current / it.duration * 100) : 0;
      Yt.push(xt(
        "div",
        { class: "al-prog" },
        xt("div", { class: "al-bar" }, xt("i", { style: `width: ${mt}%` })),
        xt("div", { class: "al-times" }, xt("span", {}, _l((it == null ? void 0 : it.current) || 0)), xt("span", {}, it != null && it.duration ? _l(it.duration) : "–:––"))
      ));
    }
    return Yt.push(xt(
      "div",
      { class: "al-ctl" + (Ut || Ft ? " is-off" : "") },
      cr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ut || Ft, onClick: () => {
        var mt;
        return (mt = O == null ? void 0 : O.prev) == null ? void 0 : mt.call(O);
      }, html: Bn.prev }),
      cr({ class: "al-play", "aria-label": T ? "Pause" : "Play", disabled: Ut || Ft, onClick: () => {
        var mt;
        return (mt = O == null ? void 0 : O.playPause) == null ? void 0 : mt.call(O);
      }, html: T ? Bn.pause : Bn.play }),
      cr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ut || Ft, onClick: () => {
        var mt;
        return (mt = O == null ? void 0 : O.next) == null ? void 0 : mt.call(O);
      }, html: Bn.next })
    )), x.status.length && Yt.push(xt("div", { class: "al-status", role: "status" }, ...x.status)), Yt.push(...N(x, { songs: Y, current: Q, started: bt, own: Lt, out: Ut, waiting: Ft })), Yt.push(xt("div", { class: "al-grow" })), Yt.push(cr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => u(o === "more" ? "" : "more") },
      xt("span", {}, "More ", xt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      xt("span", { html: Bn.down })
    )), Yt;
  }
  function tt(x, B) {
    const Y = xt("div", { class: "al-topups" + (B ? " al-topups--primary" : "") }), O = B ? [x.topUps[1] ?? x.topUps[0]] : [...x.topUps];
    for (const ot of O) {
      const Q = x.myPlays !== void 0 && x.myPlays >= ot && !x.playsComing && !x.busy;
      Y.append(cr({ class: "al-topup", disabled: !Q, onClick: () => e.topUp(ot) }, B ? `Add ${ot.toLocaleString()} plays` : `+${ot.toLocaleString()}`));
    }
    return B && Y.append(cr({ class: "al-link", onClick: () => u("more") }, "Other amounts")), Y;
  }
  function st(x) {
    const B = x.myPlays !== void 0 && x.myPlays >= (x.topUps[0] ?? 0), Y = xt(
      "div",
      { class: "al-card" },
      xt("div", { class: "al-card-h" }, xt("b", {}, `Add plays to ${x.player.title}`), xt("span", { class: "al-mono" }, x.plays === null || x.plays === void 0 ? "" : `${x.plays.toLocaleString()} left`)),
      tt(x, !1),
      xt("p", { class: "al-mute al-small" }, x.playsComing ? "Plays are on their way. Add more once they arrive." : x.myPlays === void 0 ? "Checking My player…" : B ? `Moved from My player · ${bc(x.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !B && !x.playsComing && x.myPlays !== void 0 ? cr({ class: "al-link", onClick: () => {
        u(""), e.openPlayer();
      } }, "Open My player") : null
    ), O = (Q, zt, Ut, Ft) => cr(
      { class: "al-row", onClick: Ft },
      xt("span", { class: "al-row-i", html: Q }),
      xt("span", { class: "al-row-t" }, xt("b", {}, zt), xt("small", {}, Ut)),
      xt("span", { class: "al-row-go", html: Bn.right })
    ), ot = xt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      O(Bn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, G();
      }),
      i ? xt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return xt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      xt("div", { class: "al-sheet-h" }, xt("b", {}, "More"), cr({ class: "al-icon", "aria-label": "Close", onClick: () => u(""), html: Bn.close })),
      x.mode === "open" ? Y : null,
      xt(
        "div",
        { class: "al-rows" },
        O(Bn.grid, "My music", "Your albums and the radio", () => u("music")),
        O(Bn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          u(""), e.openPlayer();
        }),
        x.canMake ? O(Bn.gift, "Albums (admin)", "Make an album and fund copies", () => u("gifts")) : null,
        O(Bn.device, "This device", "Backup, history, Stacks wallet, returns", () => u("device")),
        ot
      )
    );
  }
  function et(x) {
    var Ut, Ft;
    const B = x.player, Y = g == null ? void 0 : g.nowPlaying, O = Y && B.tracks.some((T) => String(T.id) === String(Y.tokenId)) ? String(Y.tokenId) : null, ot = !!(g != null && g.playing) && !!O, Q = O ? (Ft = (Ut = e.radio()) == null ? void 0 : Ut.getPosition) == null ? void 0 : Ft.call(Ut) : null;
    O && (ot || ((Q == null ? void 0 : Q.current) ?? 0) > 0.5) && (m = B.id);
    const zt = !!O && m === B.id;
    return N(x, {
      songs: B.tracks.filter((T) => !T.hidden),
      current: O,
      started: zt,
      own: zt ? String((Y == null ? void 0 : Y.cover) || "") : "",
      out: x.plays === 0 && !x.playsComing,
      waiting: !!x.playsComing && !x.plays
    });
  }
  function G() {
    const x = s;
    if (r) {
      if (!x || x.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...et(x));
      return;
    }
    if (!x) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const B = xt(
      "header",
      { class: "al-top" },
      xt("a", { class: "al-brand", href: "/radio" }, Cu("al-logo"), "Xtrata ", xt("b", {}, "Music")),
      x.mode === "open" ? cr({ class: "al-icon", "aria-label": "My music", onClick: () => u("music"), html: Bn.grid }) : null
    ), Y = xt("div", { class: "al-body al-body--" + x.mode }, ...x.mode === "open" ? P(x) : A(x));
    t.replaceChildren(B, Y, ...o === "more" ? [xt("div", { class: "al-scrim", onClick: () => u("") }), st(x)] : []);
  }
  return {
    render(x) {
      if (r) {
        s = x, G();
        return;
      }
      const B = !!s;
      s = x, !x && (B || o) && (o = "", delete c.dataset.sheet), x ? c.dataset.view = "album" : delete c.dataset.view, x != null && x.asking ? c.dataset.asking = "1" : delete c.dataset.asking, G();
    },
    sheet: () => o,
    setSheet: u
  };
}
const HT = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", UT = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${HT}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, OT = (t) => UT("source|audio", t), DT = 48 * 1024 * 1024;
function FT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function jT(t) {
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
  async function a(h, d, g = 0) {
    var A, N, P;
    const b = "/inscription/" + h, v = await e(b, { signal: d }), m = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((A = v.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (m.startsWith("audio/"))
      return await ((N = v.body) == null ? void 0 : N.cancel()), b;
    if (!m.includes("text/html"))
      throw await ((P = v.body) == null ? void 0 : P.cancel()), new Error("not a song");
    const L = await v.text();
    if (L.length > DT) throw new Error("too large");
    const U = L.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (U) return FT(U[1].replace(/&amp;/g, "&"));
    const j = g === 0 ? OT(L) : null;
    if (j) return a(Number(j), d, 1);
    throw new Error("no audio");
  }
  async function u(h) {
    var g;
    c();
    const d = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const b = await a(h, d.signal);
      if (d.signal.aborted) {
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
      })), (g = t.quiet) == null || g.call(t), r.src = b, await r.play(), d.signal.aborted) return;
      i({ id: h, state: "playing" });
    } catch {
      if (d.signal.aborted) return;
      c(), i({ id: h, state: "error" });
    }
  }
  return {
    state: (h) => (n == null ? void 0 : n.id) === h ? n.state : "idle",
    toggle: (h) => {
      (n == null ? void 0 : n.id) === h && n.state !== "error" ? (c(), i(null)) : u(h);
    },
    stop: () => {
      n && (c(), i(null));
    }
  };
}
const RT = ["Earned", "Claim", "Yours"], zT = ["Connect", "Link", "Name"], sn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Zn = (t, e, n, r = !1) => {
  const s = sn("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, im = (t, e, n, r = !1) => {
  const s = Zn("al-album", "", n, r), o = sn("span", "al-album__t");
  return o.append(sn("b", "", t), sn("span", "", e)), s.append(o), s;
}, VT = (t) => `No. ${String(t).padStart(4, "0")}`, GT = (t) => t.main ? t.linked ? 2 : 1 : 0;
function XT(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = sn("div", "aw-art");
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
      const a = sn("header", "al-top"), u = sn("a", "al-brand");
      u.href = "/radio", u.append(Cu("al-logo"), sn("span", "", "Xtrata "), sn("b", "", "Music")), a.append(u);
      const h = sn("div", "al-welcome"), d = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(d === "have" ? Tu(zT, GT(i)) : Tu(RT, d === "making" ? 2 : d === "yours" ? 3 : 1)), d === "making") {
        const j = sn("div", "tier-disc tier-disc--mid");
        j.dataset.tier = i.tier.id, j.append(sn("span", "tier-disc__mark", i.tier.mark)), h.append(j);
      } else if (d !== "have" && d !== "get") {
        const j = o(i);
        j.classList.toggle("aw-art--small", d === "name"), h.append(j);
      }
      const v = d === "ready" ? `Your ${g} record is ready` : d === "name" ? "Put your name on it?" : d === "have" ? "Use the name in your wallet" : d === "get" ? "Get a .btc name" : d === "making" ? "Making your record" : "It’s yours";
      h.append(sn("h1", "", v));
      const m = (j, A = "") => h.append(sn("p", A, j)), L = [];
      if (d === "ready")
        m(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), L.push(Zn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), sn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Zn("al-link", "Later", i.later));
      else if (d === "name")
        b ? (m(`Your record will carry ${b} beside your player’s address.`), L.push(Zn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), Zn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (m("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), L.push(
          im("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          im("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Zn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (m("Could not check for a .btc name just now.", "ppp-warn"), L.push(Zn("al-primary", "Check again", i.refresh, i.busy), Zn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), L.push(sn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), L.push(Zn("al-link", "Later", i.later));
      else if (d === "have")
        i.main ? !i.linked && i.canLink ? (m(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), L.push(Zn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? b ? (m(`Found it: ${b}. It goes on your plaque beside your player’s address.`), L.push(Zn("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (m(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), L.push(Zn("al-primary", "Check again", i.refresh, i.busy))) : (m(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), L.push(Zn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (m("Connect the Leather or Xverse wallet that holds your .btc name."), L.push(Zn("al-primary", "Connect my wallet", i.connect, i.busy))), L.push(Zn("al-link", "Back", () => i.go("name")));
      else if (d === "get") {
        const j = sn("ol", "aw-steps"), A = sn("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const N = sn("a", "", "Open BNS One ↗");
        N.href = "https://bns.one", N.target = "_blank", N.rel = "noopener", A.append(N);
        const P = sn("li");
        P.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", sn("span", "ppp-addr-full", i.player), i.copyAddress());
        const tt = sn("li", "", "Check again, and your name shows on the preview before you claim.");
        j.append(A, P, tt), h.append(j), L.push(Zn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Zn("al-link", "Back", () => i.go("name")));
      } else if (d === "making") {
        if (m("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const j = sn("p", "al-hint"), A = sn("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", j.append(A), h.append(j);
        }
      } else if (m(`${g} record ${VT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), L.push(Zn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const j = sn("a", "al-link", "Open it full screen ↗");
        j.href = `/i/${i.inscription}`, j.target = "_blank", j.rel = "noopener", L.push(j);
      }
      if (i.status.length) {
        const j = sn("div", "al-status");
        j.setAttribute("role", "status"), j.append(...i.status), h.append(j);
      }
      i.asking ? h.append(sn("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...L);
      const U = sn("div", "al-body al-body--welcome");
      U.append(h), t.hidden = !1, t.replaceChildren(a, U);
    }
  };
}
const It = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, kn = (t, e, n = "") => {
  const r = It("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Pl = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), am = (t) => {
  const e = Lr(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function Hl(t, e, n = "", r = "") {
  const s = It("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(It("span", e)), s;
}
const Zd = (t) => !!t && ql(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function KT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const $ = new URLSearchParams(location.search).get("release");
      return ql($) ? $ : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = ($) => "xtrata.radio.releases.shelf.v1:" + $;
  let u = null;
  const h = ($) => "xtrata.radio.rack.archived.v1:" + $;
  let d = null;
  const g = ($, _, J) => {
    const at = Array.isArray(_) ? _.filter(ql) : [];
    d = { for: $, ids: new Set(at) }, J && t.store.set(h($), at.length ? JSON.stringify(at) : null);
  }, b = () => {
    const $ = t.player().address;
    if (!$) return /* @__PURE__ */ new Set();
    if ((d == null ? void 0 : d.for) !== $)
      try {
        g($, JSON.parse(t.store.get(h($)) || "[]"), !1);
      } catch {
        g($, [], !1);
      }
    return d.ids;
  };
  let v = !1, m = -1 / 0;
  const L = ($, _, J) => {
    const at = Array.isArray(_) ? _.filter(Zd).map((wt) => ({ ...wt, hidden: !!wt.hidden })) : [];
    u = { for: $, albums: at, fresh: J }, J && t.store.set(a($), JSON.stringify(at));
  }, U = ($) => {
    try {
      L($, JSON.parse(t.store.get(a($)) || "[]"), !1);
    } catch {
      L($, [], !1);
    }
  }, j = () => {
    const $ = t.player().address;
    return $ && (u == null ? void 0 : u.for) === $ ? u.albums : [];
  };
  async function A($, _ = "", J) {
    const at = t.player();
    if (!at.address || !at.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, o = "", t.changed();
    try {
      const wt = await t.signShelf($, _), Dt = await t.json("/radio/release/shelf", Pl(J ? { ...wt, fund: J } : wt));
      return L(at.address, Dt == null ? void 0 : Dt.albums, !0), Array.isArray(Dt == null ? void 0 : Dt.archived) && g(at.address, Dt.archived, !0), P(Dt == null ? void 0 : Dt.pay) ? st(at.address, Dt.pay) : $ === "add" && st(at.address, null, _), !0;
    } catch (wt) {
      return $ !== "list" && (o = wt.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const N = ($) => "xtrata.radio.releases.orders.v1:" + $, P = ($) => !!$ && /^[0-9a-f]{16}$/.test($.order) && ql($.release) && typeof $.to == "string" && /^\d{1,12}$/.test($.amount) && typeof $.memo == "string", tt = ($) => {
    if (!$) return {};
    try {
      const _ = JSON.parse(t.store.get(N($)) || "{}");
      return _ && typeof _ == "object" ? Object.fromEntries(Object.entries(_).filter(([, J]) => P(J))) : {};
    } catch {
      return {};
    }
  };
  function st($, _, J = (_ == null ? void 0 : _.release) ?? "") {
    var wt;
    const at = tt($);
    _ ? at[_.release] = { ...((wt = at[_.release]) == null ? void 0 : wt.order) === _.order ? at[_.release] : {}, ..._ } : delete at[J], t.store.set(N($), Object.keys(at).length ? JSON.stringify(at) : null);
  }
  const et = /* @__PURE__ */ new Set(), G = /* @__PURE__ */ new Map();
  async function x($, _, J = !1) {
    var at, wt;
    if (!et.has(_.order)) {
      et.add(_.order), G.set(_.order, t.now()), J && (o = "", t.changed());
      try {
        const Dt = await t.json("/radio/release/paid", Pl({ order: _.order, ..._.txid ? { txid: _.txid } : {} }));
        (Dt == null ? void 0 : Dt.status) === "paid" ? (st($, null, _.release), _.split && ((at = t.albumArrived) == null || at.call(t)), ((wt = c == null ? void 0 : c.view) == null ? void 0 : wt.id) === _.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", et.delete(_.order), (u == null ? void 0 : u.for) === $ && (u.fresh = !1), t.player().unlocked && await A("list")) : (P(Dt) && st($, { ..._, ...Dt }), J && (Dt == null ? void 0 : Dt.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Dt) {
        /did not go through|does not pay this order/.test(Dt.message || "") && st($, { ..._, txid: void 0, status: "pending" }), (J || _.txid) && (o = Dt.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        et.delete(_.order), t.changed();
      }
    }
  }
  async function B($, _, J) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        if (J.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const at = J.split ? await t.paySplit($, J) : await t.pay($, J.to, BigInt(J.amount), J.memo), wt = { ...J, txid: at || void 0, status: "confirming" };
        st(_, wt), s = "", x(_, wt);
      } catch (at) {
        o = /cancel/i.test(at.message || "") ? "Payment cancelled. Nothing was sent." : at.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function Y($, _, J) {
    if (!(s || !t.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", t.changed();
      try {
        const at = await t.playerPay.pay(_, J), wt = { ..._, txid: at || void 0, status: "confirming" };
        st($, wt), s = "", x($, wt);
      } catch (at) {
        o = /cancel/i.test(at.message || "") ? "Payment cancelled. Nothing was paid." : at.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function O($) {
    const _ = t.player();
    if (zt($) > 0n) {
      if (!await Ut($) || !_.address) return;
    } else if (!await A("add", $.id) || !_.address) return;
    const J = tt(_.address)[$.id];
    J && await Y(_.address, J, $.title);
  }
  const ot = ($, _) => {
    const J = t.playerPay;
    if (!(J != null && J.can())) return null;
    const at = J.balance(), wt = $ + J.fee(_);
    return at === void 0 ? { ok: !0 } : at >= wt ? { ok: !0 } : { ok: !1, has: at, needs: wt };
  };
  async function Q($) {
    const _ = t.player();
    if (zt($) > 0n) {
      if (!await Ut($) || !_.address) return;
    } else if (!await A("add", $.id) || !_.address) return;
    const J = tt(_.address)[$.id], at = t.main();
    J && at && await B(at, _.address, J);
  }
  const zt = ($) => {
    var J, at;
    const _ = (at = (J = $.edition) == null ? void 0 : J.terms) == null ? void 0 : at.plays;
    return _ && /^\d{1,12}$/.test(_) ? BigInt(_) : 0n;
  };
  async function Ut($) {
    const _ = t.player();
    if (!_.address || !t.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let J;
    try {
      J = await t.album.next(_.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(J) || J < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let at = 0; at < 5; at++, J++) {
      let wt;
      try {
        wt = await t.album.bind(J);
      } catch (Dt) {
        return o = Dt.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await A("add", $.id, wt)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Ft() {
    if (r || (r = !0, t.json("/radio/release/config").then((_) => {
      e = (_ == null ? void 0 : _.enabled) === !0, n = { copies: e && (_ == null ? void 0 : _.copies) === !0, sales: e && (_ == null ? void 0 : _.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const _ = c;
      _.error = "", t.json("/radio/release/view?id=" + _.id).then(
        (J) => {
          Zd(J) ? (_.view = J, delete _.error) : _.error = "This release could not be read.";
        },
        (J) => {
          _.error = J.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const $ = t.player();
    if ($.address) {
      (u == null ? void 0 : u.for) !== $.address && U($.address), $.unlocked && !(u != null && u.fresh) && !v && t.now() - m > 6e4 && (m = t.now(), A("list"));
      for (const _ of Object.values(tt($.address)))
        if ((_.txid || _.status === "confirming") && !et.has(_.order) && t.now() - (G.get(_.order) ?? -1 / 0) > 2e4) {
          const J = $.address;
          x(J, _).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const T = () => e ? j().filter(($) => !$.hidden) : [];
  function M($, _) {
    const J = It("ol", "", "ppp-rel-songs");
    return $.forEach((at, wt) => {
      const Dt = It("li");
      Dt.append(Hl(t.art.song(at.id, !0) || "", String(wt + 1), _), It("span", at.title)), J.append(Dt);
    }), J;
  }
  function it() {
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [It("p", `♫ ${c.error}`, "ppp-warn")] : [It("p", "♫ Opening this release…", "ppp-mute")];
    const $ = c.view, _ = It("div", "", "ppp-release-in"), J = It("p", "", "ppp-release-in__h"), at = BigInt(/^\d{1,12}$/.test($.price ?? "") ? $.price : "0");
    J.append(It("b", $.title), It("span", `${$.subtitle || t.who($.artist)} · ${am($)}${at > 0n ? ` · ${uo(at)} STX` : ""}`));
    const wt = Lr($), Dt = t.art.cover($.cover) || ($.cover ? "" : wt[0] && t.art.song(wt[0].id, !0) || ""), _t = It("div", "", "ppp-rel-top");
    _t.append(Hl(Dt, "💿", "", "is-cover"), J), _.append(_t, M(wt.map((ut) => ({ id: ut.id, title: ut.title || `#${ut.id}` })), t.art.cover($.cover))), _.append(It("p", `Released by ${t.who($.artist)}. ${$.added === 1 ? "1 player has" : `${$.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: se, row: Xt } = bt($, "above");
    return _.append(...se), Xt.append(kn("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), _.append(Xt), s && _.append(It("p", s, "ppp-cyan")), o && _.append(It("p", o, "ppp-warn")), [_];
  }
  function bt($, _) {
    var se, Xt;
    const J = { lines: [], append(...ut) {
      this.lines.push(...ut);
    } }, at = BigInt(/^\d{1,12}$/.test($.price ?? "") ? $.price : "0"), wt = t.player(), Dt = j().find((ut) => ut.id === $.id), _t = It("div", "", "ppp-award__row");
    if (Dt)
      J.append(It("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), _t.append(kn("Play it", () => t.open($), "primary"));
    else if (!wt.address)
      J.append(It("p", `Make your player first (${_}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), _ !== "above" && _t.append(kn("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!wt.unlocked)
      J.append(It("p", "Unlock your player to add this album to it.", "ppp-mute")), _ !== "above" && _t.append(kn("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (at > 0n) {
      const ut = tt(wt.address)[$.id], Ve = t.main(), Xe = `${uo((ut == null ? void 0 : ut.amount) ?? at)} STX`;
      if (ut != null && ut.txid || (ut == null ? void 0 : ut.status) === "confirming") {
        J.append(It("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Qe = kn("Check now", () => void x(wt.address, ut, !0));
        Qe.disabled = et.has(ut.order), _t.append(Qe);
      } else {
        const Qe = zt($);
        if (Qe > 0n) {
          const K = BigInt((ut == null ? void 0 : ut.amount) ?? at);
          J.append(It("p", `This album costs ${Xe}, paid in one go: ${uo(K - Qe)} STX goes straight to ${t.who($.artist)}, and ${uo(Qe)} STX goes into a new album wallet in your player, as about ${(((Xt = (se = $.edition) == null ? void 0 : se.terms) == null ? void 0 : Xt.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else J.append(It("p", `This album costs ${Xe}. You pay ${t.who($.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const E = ot(BigInt((ut == null ? void 0 : ut.amount) ?? at), Qe > 0n || !!(ut != null && ut.split));
        if (E && !E.ok && J.append(It("p", `Your player has ${uo(E.has)} STX: not enough for ${Xe} and the network fee (${uo(E.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !ut) J.append(It("p", "Buying is paused right now.", "ppp-warn"));
        else if (ut) {
          if (E != null && E.ok) {
            const rt = kn(`Pay ${Xe} from my player`, () => void Y(wt.address, ut, $.title), "primary");
            rt.disabled = !!s, _t.append(rt);
          }
          if (Ve) {
            const rt = kn(`Pay ${Xe} from my wallet`, () => void B(Ve, wt.address, ut), E != null && E.ok ? "" : "primary");
            rt.disabled = !!s, _t.append(rt);
          } else ut.split ? (J.append(It("p", E != null && E.ok ? "Or connect a Stacks wallet (Xverse or Leather): one approval pays the artist and your album wallet together." : "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), _t.append(kn("Connect Stacks wallet", Iu, E != null && E.ok ? "" : "primary"))) : (J.append(It("p", E != null && E.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), _t.append(kn("Connect Stacks wallet", Iu, E != null && E.ok ? "" : "primary")));
          if (!ut.split) {
            const rt = It("div", "", "ppp-rel-pay"), q = (lt, gt, qt) => {
              const jt = It("p");
              return jt.append(It("span", lt), It("code", gt), zr(`order-${qt}:${ut.order}`, "Copy", () => gt, "tiny", t.changed)), jt;
            };
            rt.append(q("Send", uo(ut.amount) + " STX", "amount"), q("To", ut.to, "to"), q("Memo", ut.memo, "memo")), J.append(rt, It("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const K = kn("I have paid: check", () => void x(wt.address, ut, !0));
          K.disabled = et.has(ut.order), _t.append(K);
        } else {
          if (E != null && E.ok) {
            const rt = kn(`Buy · ${Xe} from my player`, () => void O($), "primary");
            rt.disabled = v || !!s, _t.append(rt);
          }
          const K = kn(E != null && E.ok ? "Pay from a Stacks wallet" : `Buy · ${Xe}`, () => void Q($), E != null && E.ok ? "" : "primary");
          K.disabled = v || !!s, _t.append(K);
        }
      }
    } else {
      J.append(It("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const ut = kn("Add to my player", () => {
        A("add", $.id).then((Ve) => {
          var Xe;
          Ve && ((Xe = c == null ? void 0 : c.view) == null ? void 0 : Xe.id) === $.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      ut.disabled = v, _t.append(ut);
    }
    return { lines: J.lines, row: _t };
  }
  function Lt($) {
    if (!e) return [It("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: _, row: J } = bt($, "under You");
    return [..._, ...J.childElementCount ? [J] : [], ...s ? [It("p", s, "ppp-cyan")] : [], ...o ? [It("p", o, "ppp-warn")] : []];
  }
  const Ct = () => {
    var $;
    return `${s}|${o}|${v}|${($ = t.playerPay) != null && $.can() ? String(t.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(tt(t.player().address))}|${j().map((_) => _.id + ":" + (_.copy ?? "")).join(",")}`;
  }, pe = ($) => {
    const _ = j().find((J) => J.id === $);
    return _ ? _.copy ?? null : void 0;
  };
  let Yt = !1;
  function yt() {
    const $ = e ? j() : [];
    if (!$.length) return null;
    const _ = It("details", "", "ppp-release-manage");
    _.open = Yt, _.ontoggle = () => {
      Yt = _.open;
    };
    const J = $.filter((wt) => wt.hidden).length;
    _.append(It("summary", `Albums I added (${$.length}${J ? `, ${J} hidden` : ""})`));
    const at = t.player().unlocked;
    at || _.append(It("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const wt of $) {
      const Dt = It("div", "", "ppp-release-row" + (wt.hidden ? " is-hidden" : "")), _t = It("span", "", "ppp-release-row__t");
      _t.append(It("b", wt.title), It("span", `${wt.subtitle || t.who(wt.artist)}${wt.hidden ? " · hidden" : ""}`));
      const se = kn(wt.hidden ? "Show" : "Hide", () => void A(wt.hidden ? "show" : "hide", wt.id), "tiny"), Xt = kn("Remove", () => void A("remove", wt.id), "tiny");
      se.disabled = Xt.disabled = !at || v, Dt.append(_t, se, Xt), _.append(Dt);
    }
    return _.append(It("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && _.append(It("p", o, "ppp-warn")), _;
  }
  let mt = null, ge = [], z = null;
  const k = It("input");
  k.maxLength = 60, k.placeholder = "Title of the single, EP or album", k.setAttribute("aria-label", "Release title");
  const D = It("input");
  D.maxLength = 80, D.placeholder = "Artist name shown under the title", D.setAttribute("aria-label", "Artist name");
  const H = It("input");
  H.inputMode = "numeric", H.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", H.setAttribute("aria-label", "Cover inscription number");
  const W = It("input");
  W.inputMode = "decimal", W.placeholder = "Price in STX, e.g. 2 (0 makes it free)", W.setAttribute("aria-label", "Price in STX");
  let Z = null;
  const St = ($, _, J = "") => {
    Z = (Z == null ? void 0 : Z.id) === $ && Z.what === _ ? null : { id: $, what: _ }, (Z == null ? void 0 : Z.what) === "price" && (W.value = J), o = "", t.changed();
  };
  async function At($, _) {
    if (s) return;
    const J = DL(W.value);
    if (J === null || !HL(J)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const at = { artist: $, release: _.id, price: J.toString(), issued: t.now() }, wt = await t.sign($, UL(at));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", Pl({ request: at, signature: wt })), o = J > 0n ? `Price set ✓ “${_.title}” now costs ${uo(J)} STX, paid straight to this wallet.` : `“${_.title}” is free again ✓`, Z = null, Ot($, !0);
    } catch (at) {
      o = at.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const ct = ($) => `${location.origin}${location.pathname}?release=${$}`;
  function nt($) {
    mt = { for: $, loading: !0 }, ge = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent($)).then(
      (_) => {
        const J = Array.isArray(_ == null ? void 0 : _.songs) ? _.songs.filter((at) => Number.isSafeInteger(at == null ? void 0 : at.id) && typeof at.title == "string") : null;
        mt = J ? { for: $, songs: J, more: !!_.more } : { for: $, error: "Your songs could not be read right now." };
      },
      (_) => {
        mt = { for: $, error: _.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function Ot($, _ = !1) {
    !_ && (z == null ? void 0 : z.for) === $ && t.now() - z.at < 6e4 || (z = { for: $, list: (z == null ? void 0 : z.for) === $ ? z.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent($)).then((J) => {
      Array.isArray(J == null ? void 0 : J.releases) && (z = { for: $, list: J.releases.filter(Zd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function Zt($) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const _ = H.value.trim().replace(/^#/, ""), J = x2({ title: k.value.trim(), subtitle: D.value.trim(), tracks: [...ge], cover: _ ? Number(_) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const at = { artist: $, hash: v2(J), issued: t.now() }, wt = await t.sign($, _L(at));
        s = "Releasing…", t.changed();
        const Dt = await t.json("/radio/release/create", Pl({ definition: J, request: at, signature: wt }));
        o = `${Dt.existing ? "Already released" : "Released"} ✓ “${Dt.title}”. Its link is below.`, ge = [], k.value = "", H.value = "", t.audition.stop(), Ot($, !0);
      } catch (_) {
        o = _.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const ze = () => {
    queueMicrotask(() => t.audition.stop());
  }, re = /* @__PURE__ */ new Set();
  function Se($) {
    const _ = ge.map((E) => $.find((K) => K.id === E)).filter((E) => !!E), J = H.value.trim().replace(/^#/, ""), at = /^\d{1,9}$/.test(J) ? Number(J) : null, wt = t.art.cover(at), Dt = _[0] ? t.art.song(_[0].id, !0) : null, _t = It("div", "", "ppp-release-preview");
    _t.append(It("p", "How it will look", "ppp-featured__h"));
    const se = It("p", "", "ppp-release-in__h"), Xt = It("b", k.value.trim() || "Untitled"), ut = It("span", `${D.value.trim() || t.who(t.main())} · ${_.length} ${_.length === 1 ? "song" : "songs"}`);
    se.append(Xt, ut);
    const Ve = It("div", "", "ppp-rel-top");
    Ve.append(Hl(at ? wt : Dt || "", "💿", "", "is-cover"), se), _t.append(Ve, M(_.map((E) => ({ id: E.id, title: E.title })), wt));
    const Xe = _.filter((E) => t.art.song(E.id, !0) === null).length, Qe = [];
    at && !wt && Qe.push(`Looking for an image in #${at}… If none appears, that inscription is not a picture.`), Xe && Qe.push(`Finding artwork for ${Xe} ${Xe === 1 ? "song" : "songs"}…`), !Xe && _.some((E) => t.art.song(E.id, !1) === "") && Qe.push(`A numbered square is a song with no artwork of its own${wt ? ": it shows the cover, dimmed" : ""}.`);
    for (const E of Qe) _t.append(It("p", E, "ppp-mute"));
    return k.oninput = () => {
      Xt.textContent = k.value.trim() || "Untitled";
    }, D.oninput = () => {
      ut.textContent = `${D.value.trim() || t.who(t.main())} · ${_.length} ${_.length === 1 ? "song" : "songs"}`;
    }, H.onchange = () => t.changed(), _t;
  }
  function ue() {
    var J;
    const $ = t.main();
    if (!e || !$)
      return mt && (mt = null, ge = [], ze()), null;
    const _ = [It("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (mt && mt.for !== $ && (mt = null, ge = [], re.clear(), ze()), !mt) _.push(kn("Show the songs in my wallet", () => nt($), "primary"));
    else if (mt.loading) _.push(It("p", "Reading your wallet…", "ppp-cyan"));
    else if (mt.error) _.push(It("p", mt.error, "ppp-warn"), kn("Try again", () => nt($)));
    else if (!mt.songs.length) _.push(It("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      _.push(It("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const at = It("div", "", "ppp-release-songs");
      for (const _t of mt.songs) {
        const se = ge.indexOf(_t.id), Xt = It("div", "", "ppp-release-song" + (se >= 0 ? " is-on" : "")), ut = t.audition.state(_t.id);
        ut !== "idle" && re.add(_t.id);
        const Ve = kn(ut === "playing" ? "❚❚" : ut === "loading" ? "…" : "▶", () => t.audition.toggle(_t.id), "ppp-release-hear" + (ut === "playing" ? " is-on" : ""));
        Ve.setAttribute("aria-label", ut === "playing" ? `Stop ${_t.title}` : `Listen to ${_t.title}`), Ve.title = ut === "error" ? "This song could not be played just now" : ut === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Xe = t.art.song(_t.id, se >= 0 || re.has(_t.id)), Qe = kn("", () => {
          ge = se >= 0 ? ge.filter((E) => E !== _t.id) : [...ge, _t.id], t.changed();
        }, "ppp-release-pick");
        Qe.setAttribute("aria-pressed", String(se >= 0)), Qe.append(It("i", se >= 0 ? String(se + 1) : "+"), It("b", _t.title), It("span", ut === "error" ? "could not play" : `${_t.artist ? _t.artist + " · " : ""}#${_t.id}`, ut === "error" ? "ppp-warn" : "")), Xt.append(Ve, Hl(Xe || "", Xe === "" ? "♪" : "", ""), Qe), at.append(Xt);
      }
      _.push(at), mt.more && _.push(It("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !D.value && ge.length && (D.value = ((J = mt.songs.find((_t) => _t.id === ge[0])) == null ? void 0 : J.artist) || "");
      const wt = ge.length === 0 ? "release" : ge.length === 1 ? "single" : ge.length <= 6 ? "EP" : "album", Dt = kn(ge.length ? `Sign and release this ${wt} · ${ge.length} ${ge.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Zt($), "primary");
      Dt.disabled = !ge.length || !!s, _.push(k, D, H), ge.length && _.push(Se(mt.songs)), _.push(Dt);
    }
    if (s && _.push(It("p", s, "ppp-cyan")), o && !c && _.push(It("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), Ot($), (z == null ? void 0 : z.for) === $ && z.list.length) {
      _.push(It("p", "Your releases", "ppp-featured__h"));
      for (const at of z.list) {
        const wt = It("div", "", "ppp-release-row"), Dt = It("span", "", "ppp-release-row__t"), _t = BigInt(/^\d{1,12}$/.test(at.price ?? "") ? at.price : "0"), se = _t > 0n ? ` · ${uo(_t)} STX · ${(at.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Dt.append(It("b", at.title), It("span", `${am(at)} · added by ${at.added.toLocaleString()} ${at.added === 1 ? "player" : "players"}${se}`)), wt.append(Dt, zr("release-link:" + at.id, "Copy link", () => ct(at.id), "tiny", t.changed)), n.sales) {
          const ut = kn("Price", () => St(at.id, "price", _t > 0n ? uo(_t) : ""), "tiny");
          ut.setAttribute("aria-expanded", String((Z == null ? void 0 : Z.id) === at.id && Z.what === "price")), wt.append(ut);
        }
        if (n.copies && t.copies) {
          const ut = kn("Send copies", () => St(at.id, "copies"), "tiny");
          ut.setAttribute("aria-expanded", String((Z == null ? void 0 : Z.id) === at.id && Z.what === "copies")), wt.append(ut);
        }
        if (_.push(wt), (Z == null ? void 0 : Z.id) !== at.id) continue;
        const Xt = It("div", "", "ppp-release-way");
        if (Z.what === "price" && n.sales) {
          const ut = kn("Sign this price", () => void At($, at), "primary");
          ut.disabled = !!s, Xt.append(
            It("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            W,
            ut
          );
        } else Z.what === "copies" && n.copies && t.copies && Xt.append(...t.copies($, { id: at.id, title: at.title }));
        Xt.childNodes.length && _.push(Xt);
      }
    }
    return _;
  }
  const ce = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(mt != null && mt.songs) && !!t.main()), le = () => e ? j() : [];
  return { sync: Ft, albums: T, banner: it, manage: yt, fold: ue, wantsArt: ce, enabled: () => e === !0, all: le, isArchived: ($) => b().has($) || le().some((_) => _.id === $ && _.hidden), putAway: ($, _) => A(_ ? "hide" : "show", $), removeAlbum: ($) => A("remove", $), gave: ($, _) => {
    const J = t.player().address;
    J && (L(J, $, !0), Array.isArray(_) && g(J, _, !0), t.changed());
  }, buyBox: Lt, buyState: Ct, owned: pe, note: () => o, busy: () => v };
}
const Jd = "xtrata.radio.replace.v1", rr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Zo = (t, e, n = "") => {
  const r = rr("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, cm = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function YT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(Jd) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(Jd, v ? JSON.stringify(v) : null), t.changed();
  };
  let s = null, o = !1, i = "", c = !1;
  function a(v) {
    o || (s == null ? void 0 : s.for) === v && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, t.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (m) => {
        s = { for: v, n: Number.isSafeInteger(m == null ? void 0 : m.total) ? m.total : null, at: Date.now() };
      },
      () => {
        s = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, t.changed();
    }));
  }
  const u = () => !!n, h = () => !!(n != null && n.removed);
  function d(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function b(v) {
    var P;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Jd, JSON.stringify(n)));
    const m = [], L = (tt, st) => m.push(rr("p", `Replacing your old player · step ${tt} of 3 · ${st}`, "ppp-cyan")), U = () => Zo("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      m.push(rr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? m.push(rr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Zo("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && m.push(rr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const tt = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return m.push(rr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${tt}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), m.push(Zo("Done", g, "quiet")), m;
    }
    if (!v.listening || n.removed)
      return n.removed ? (L(3, "claim your new player"), m.push(rr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), m.push(Zo("Hide this", g, "quiet")), m) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return L(1, "empty it"), m.push(rr("p", "Unlock your old player so it can be emptied."), Zo("Unlock my old player", t.unlock, "primary"), U()), m;
    const j = t.keepBoth(v), A = (tt) => (L(1, "empty it"), m.push(rr("p", tt, "ppp-warn")), j && m.push(Zo("Keep both players instead", () => {
      g(), j();
    }, "primary")), m.push(U()), m);
    if (v.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return L(1, "empty it"), m.push(rr("p", "Checking what this player has…", "ppp-mute"), U()), m;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((P = v.award) == null ? void 0 : P.state) === "claimed" && v.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((tt) => ["prepared", "signed", "unknown", "pending"].includes(String(tt.status))))
      return L(1, "empty it"), m.push(rr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), U()), m;
    if (v.balance === void 0)
      return L(1, "empty it"), m.push(rr("p", "Checking what it holds…", "ppp-mute"), U()), m;
    if (v.balance > t.dust(v))
      return L(1, "empty it"), m.push(rr("p", `It holds ${cm(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? m.push(Zo("Send everything back", t.returnAll, "primary")) : m.push(rr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Zo("Connect Stacks wallet", Iu, "primary")), m.push(U()), m;
    L(2, "remove it from this device"), m.push(rr("p", v.balance > 0n ? `Empty ✓ (the ${cm(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), m.push(rr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const N = Zo(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (tt) => {
        i = /cancel/i.test((tt == null ? void 0 : tt.message) || "") ? "" : (tt == null ? void 0 : tt.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return N.disabled = c || !!v.busy, m.push(N, U()), i && m.push(rr("p", i, "ppp-warn")), m;
  }
  return { active: u, claiming: h, start: d, stop: g, lines: b };
}
const on = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, xa = (t, e, n = "") => {
  const r = on("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, qT = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) });
function WT(t) {
  const e = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const a = (g) => {
    const b = (t.store.get(e(g)) || "").trim();
    return $r(b) && b !== g ? b : "";
  };
  async function u(g) {
    if (!r) {
      r = !0, t.changed();
      try {
        const b = encodeURIComponent(g), [v, m] = await Promise.all([t.json("/radio/release/songs?wallet=" + b), t.json("/radio/release/images?wallet=" + b)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(m == null ? void 0 : m.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: v.songs.filter((L) => Number.isSafeInteger(L == null ? void 0 : L.id)).map((L) => ({ id: L.id, title: String(L.title ?? "") })),
          images: m.images.filter((L) => Number.isSafeInteger(L)),
          more: !!v.more || !!m.more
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
        const v = await t.signGive(g.id, b, { title: g.title, copy: g.copy }), m = await t.json("/radio/release/give", qT(v));
        t.gave(m == null ? void 0 : m.albums, m == null ? void 0 : m.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (v) {
        const m = (v == null ? void 0 : v.message) || "";
        o = /cancel/i.test(m) ? "" : m || "It was not given. Try again.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  function d(g) {
    const b = t.player();
    if (!b.address) return null;
    const v = b.address, m = [];
    if (m.push(on("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return m.push(on("p", "Unlock your player first.", "ppp-warn")), m;
    const L = a(v);
    if (c || (c = on("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !L) {
      c.value = i;
      const et = xa("Move to this player", () => {
        const x = i.trim();
        if (!$r(x)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", t.changed();
          return;
        }
        if (x === v) {
          o = "That is this player itself. Enter the other player’s address.", t.changed();
          return;
        }
        t.store.set(e(v), x), i = "", o = "", t.changed();
      }, "tiny"), G = on("div", "", "ppp-pick");
      return G.append(c, " ", et), m.push(G), o && m.push(on("p", o, "ppp-warn")), m;
    }
    const U = on("p", "Moving to ", "");
    if (U.append(on("code", L, "ppp-addr-full"), " ", xa("Change", () => {
      t.store.set(e(v), null), t.changed();
    }, "tiny")), m.push(U), !g) return m;
    const j = t.busy() || !!s, A = t.copies();
    m.push(on("p", "1 · Your copies of editions", "ppp-cyan")), A.length || m.push(on("p", "This player has no copies of editions.", "ppp-mute"));
    for (const et of A) {
      const G = on("p", `${et.title} · No. ${et.copy} `, "");
      if (et.plays) G.append(on("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const x = xa(s === et.id ? "Confirm in the box below…" : "Give to that player", () => void h(et, L), "tiny");
        x.disabled = j, G.append(x);
      }
      m.push(G);
    }
    m.push(on("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || u(v));
    const N = t.sent(), P = t.record(), tt = (et, G) => {
      const x = on("p", `#${et} · ${G} `, ""), B = N[String(et)];
      if (B) {
        x.append(on("span", B.to === L ? "on its way ✓ " : `sent to ${B.to} `, "ppp-ok"));
        const Y = on("a", "tx");
        Y.href = t.explorer(B.txid), Y.target = "_blank", Y.rel = "noopener", x.append(Y);
      } else {
        const Y = xa("Send", () => void t.sendInscription(et, L), "tiny");
        Y.disabled = j, x.append(Y);
      }
      return x;
    };
    if (!n || n.for !== v || r) m.push(on("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) m.push(on("p", n.error, "ppp-warn"), xa("Try again", () => void u(v), "tiny"));
    else {
      const et = n.view;
      et.songs.length && m.push(on("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const G of et.songs) m.push(tt(G.id, `${G.title || "Song"} (song)`));
      for (const G of et.images) G !== P && m.push(tt(G, "image"));
      et.more && m.push(on("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    P !== null && m.push(tt(P, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && P === null && m.push(on("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), m.push(on("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), m.push(on("p", "3 · Last, the STX", "ppp-cyan"));
    const st = t.linked();
    if (st) m.push(on("p", `This player is linked to ${st}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (t.returnTo() === L) m.push(on("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      m.push(on("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const et = xa("Send returns to that player", () => t.setReturnTo(L), "tiny");
      et.disabled = j, m.push(et);
    }
    return m.push(on("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && m.push(on("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), m;
  }
  return { body: d };
}
const Et = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Wn = (t, e, n, r) => {
  const s = Et("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, ZT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Ul = (t) => String(t).padStart(2, "0"), lm = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), JT = (t) => t <= 8 ? 1 : 2;
function QT(t) {
  let e = [...t].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const um = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, tN = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Qd = (t, e, n) => Math.min(n, Math.max(e, t)), eN = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, Ol = (t) => Math.cos(t * Math.PI / 180) > 0;
function O2(t) {
  const e = t.layout === "shop", n = Et("section", e ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", e ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, a = "", u = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let d = h(), g = h(), b = 0, v = 0, m = null;
  function L() {
    if (!m) return;
    const k = d, { body: D, zoom: H, faces: W } = m;
    if (H.style.transform = `translate(${k.panX.toFixed(1)}px, ${k.panY.toFixed(1)}px) scale(${k.zoom.toFixed(3)})`, m.cd) {
      D.style.transformOrigin = `${(50 - 50 * k.lid).toFixed(2)}% 50%`, D.style.transform = `translateX(${(k.shift * 100).toFixed(2)}%) rotateX(${k.pitch.toFixed(2)}deg) rotateY(${k.yaw.toFixed(2)}deg)`;
      const Z = -178 * k.lid;
      W.lid && (W.lid.style.transform = `translateZ(6px) rotateY(${Z.toFixed(2)}deg)`);
      const St = Ol(k.yaw), At = Ol(k.yaw + Z);
      U(W.tray, St), U(W.rear, !St), U(W.out, At && (k.lid > 0.02 || St)), U(W.in, !At && k.lid > 0.02);
    } else {
      D.style.transform = `rotateX(${k.pitch.toFixed(2)}deg) rotateY(${k.yaw.toFixed(2)}deg)`;
      const Z = Ol(k.yaw);
      U(W.front, Z), U(W.back, !Z), W.rec && (W.rec.style.transform = `translateX(${(k.rec * 100).toFixed(2)}%) translateZ(0)`), W.wrap && (W.wrap.style.transform = `translateX(${(-40 * Math.max(0, k.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const U = (k, D) => {
    if (!k) return;
    const H = D ? "" : "hidden";
    k.style.visibility !== H && (k.style.visibility = H);
  };
  function j(k) {
    b = 0;
    const D = v ? Math.min(0.05, (k - v) / 1e3) : 1 / 60;
    v = k;
    const H = tN() ? 1 : 1 - Math.exp(-D * 9);
    let W = !1;
    for (const Z of Object.keys(d)) {
      const St = g[Z] - d[Z];
      Math.abs(St) < (Z === "zoom" || Z === "lid" || Z === "rec" || Z === "shift" ? 1e-3 : 0.05) ? d[Z] = g[Z] : (d[Z] += St * H, W = !0);
    }
    L(), W ? b = requestAnimationFrame(j) : v = 0;
  }
  const A = () => {
    b || (v = 0, b = requestAnimationFrame(j));
  }, N = () => {
    d = { ...g }, L();
  };
  function P(k) {
    const D = /* @__PURE__ */ new Map();
    let H = null, W = !1, Z = 0;
    const St = () => {
      const [nt, Ot] = [...D.values()];
      return nt && Ot ? Math.hypot(nt.x - Ot.x, nt.y - Ot.y) : 0;
    }, At = () => {
      const [nt] = [...D.values()];
      H = { x: nt.x, y: nt.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: St(), zoom: g.zoom };
    };
    k.addEventListener("pointerdown", (nt) => {
      D.set(nt.pointerId, { x: nt.clientX, y: nt.clientY }), D.size === 1 && (W = !1), At();
    }), k.addEventListener("pointermove", (nt) => {
      if (!D.has(nt.pointerId) || !H) return;
      if (D.set(nt.pointerId, { x: nt.clientX, y: nt.clientY }), D.size >= 2) {
        const ze = St();
        H.dist > 0 && (g.zoom = Qd(H.zoom * (ze / H.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), W = !0, N());
        return;
      }
      const Ot = nt.clientX - H.x, Zt = nt.clientY - H.y;
      if (!(!W && Math.hypot(Ot, Zt) < 6)) {
        if (!W) {
          W = !0;
          try {
            k.setPointerCapture(nt.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = H.panX + Ot, g.panY = H.panY + Zt) : (g.yaw = H.yaw + Ot * 0.6, nt.pointerType === "mouse" && (g.pitch = Qd(H.pitch - Zt * 0.3, -35, 35))), N();
      }
    });
    const ct = (nt) => {
      if (D.delete(nt.pointerId), D.size) {
        At();
        return;
      }
      if (H = null, W) {
        st();
        return;
      }
      if (nt.pointerType !== "mouse") {
        const Ot = Date.now();
        Ot - Z < 320 ? (tt(g.zoom > 1.02 ? 1 : 2.2), Z = 0, W = !0) : Z = Ot;
      }
    };
    k.addEventListener("pointerup", ct), k.addEventListener("pointercancel", ct), k.addEventListener("click", (nt) => {
      W && (nt.stopPropagation(), nt.preventDefault(), W = !1);
    }, !0), k.addEventListener("dblclick", (nt) => {
      nt.preventDefault(), tt(g.zoom > 1.02 ? 1 : 2.2);
    }), k.addEventListener("wheel", (nt) => {
      nt.ctrlKey && (nt.preventDefault(), g.zoom = Qd(g.zoom * Math.exp(-nt.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), N());
    }, { passive: !1 });
  }
  function tt(k) {
    g.zoom = k, k === 1 && (g.panX = 0, g.panY = 0), A();
  }
  function st() {
    const k = x();
    if (!k) return;
    const D = !Ol(g.yaw);
    D && o !== "back" ? (o = "back", Lt(k)) : !D && o === "back" && (o = "front", Lt(k));
  }
  const et = (k, D, H) => (D ? k.style.backgroundImage = `url("${D.replace(/"/g, "%22")}")` : k.style.backgroundColor = `hsl(${ZT(H)} 45% 32%)`, k), G = (k, D) => et(Et("span", D), t.art(k), k.id), x = () => s ? t.albums().find((k) => k.key === s) : void 0;
  function B(k) {
    const D = Wn(`rk-sp${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`, "", () => ot(k.key), `${k.title}${k.by ? ", " + k.by : ""}${k.playing ? ", playing now" : ""}`), H = Et("span", "rk-sp-band");
    return H.append(Et("span", "rk-sp-t", k.title), ...k.by ? [Et("span", "rk-sp-b", k.by)] : []), D.append(G(k, "rk-sp-art"), H), D.setAttribute("aria-expanded", String(s === k.key)), D;
  }
  function Y(k) {
    const D = Wn(`rk-lp${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`, "", () => ot(k.key), `${k.title}${k.by ? ", " + k.by : ""}, vinyl${k.playing ? ", playing now" : ""}`);
    return D.append(G(k, "rk-lp-art")), D.setAttribute("aria-expanded", String(s === k.key)), D;
  }
  function O(k) {
    const D = Wn(
      `rk-fc rk-fc--${k.format}${k.playing ? " is-on" : ""}${s === k.key ? " is-out" : ""}`,
      "",
      () => ot(k.key),
      [k.title, k.by, k.format === "vinyl" ? "vinyl" : "CD", k.tag, k.badge].filter(Boolean).join(", ")
    ), H = G(k, "rk-fc-art");
    return k.badge && H.append(Et("span", "rk-fc-badge", k.badge)), D.append(H, Et("b", "rk-fc-t", k.title), ...k.by ? [Et("span", "rk-fc-b", k.by)] : [], ...k.tag ? [Et("span", "rk-fc-tag", k.tag)] : [], ...k.mark ? [Et("span", "rk-fc-mark", k.mark)] : []), D.setAttribute("aria-haspopup", "dialog"), D;
  }
  function ot(k) {
    if (k === null || s === k) {
      s = null, yt(!0);
      return;
    }
    s = k, o = "front", c = !1, u = !0, d = h(), g = h(), yt(!0), requestAnimationFrame(e ? () => {
      var D;
      return (D = n.querySelector(".rk-out .rk-close")) == null ? void 0 : D.focus({ preventScroll: !0 });
    } : () => {
      var D;
      return (D = n.querySelector(".rk-out")) == null ? void 0 : D.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function Q(k, D) {
    const H = Et("div", `rk-rear ${D}`);
    H.append(Et("b", "rk-rear-t", k.title), Et("span", "rk-rear-b", [k.by, `${k.songs.length} ${k.songs.length === 1 ? "song" : "songs"}`, k.copy].filter(Boolean).join(" · ")));
    const W = Et("ol", "rk-songs"), Z = JT(k.songs.length);
    W.style.setProperty("--cols", String(Z)), W.style.setProperty("--rows", String(Math.ceil(k.songs.length / Z))), k.songs.forEach((ct, nt) => {
      const Ot = Et("li"), Zt = Wn("rk-song", "", () => t.play(k, ct.id), `Play ${ct.title}`);
      Zt.dataset.song = String(ct.id), Zt.append(Et("span", "rk-n", Ul(nt + 1)), Et("span", "rk-st", ct.title)), Ot.append(Zt), W.append(Ot);
    });
    const St = Et("div", "rk-rear-f"), At = Et("span", "rk-bars");
    At.setAttribute("aria-hidden", "true");
    for (const ct of QT(k.id)) {
      const nt = Et("i");
      nt.style.width = `${ct}px`, At.append(nt);
    }
    return St.append(Et("span", "rk-mark", k.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), At), H.append(W, St), H;
  }
  function zt(k) {
    const D = Wn("rk-cdisc", "", () => t.play(k), `Play ${k.title}`), H = et(Et("span", "rk-cdisc-face"), t.art(k), k.id);
    return H.append(Et("b", "rk-cdisc-t", k.title), Et("span", "rk-cdisc-b", k.by), Et("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Et("span", "rk-hub")), D.append(H), D;
  }
  function Ut(k) {
    const D = Et("div", "rk-book"), H = Et("div", "rk-book-h");
    H.append(Et("b", "", k.title), Et("span", "", k.by));
    const W = Et("div", "rk-tiles");
    return W.style.setProperty("--cols", String(lm(k.songs.length))), W.style.setProperty("--rows", String(Math.ceil(k.songs.length / lm(k.songs.length)))), k.songs.forEach((Z, St) => {
      const At = Wn("rk-tile", "", () => t.play(k, Z.id), `Play ${Z.title}`);
      At.dataset.song = String(Z.id);
      const ct = Et("span", "rk-tile-art"), nt = t.songArt(Z.id);
      nt ? et(ct, nt, k.id) : (et(ct, t.art(k), k.id), ct.append(Et("span", "rk-tile-no", Ul(St + 1)))), ct.append(Et("span", "rk-tile-now", "▶ PLAYING")), At.append(ct, Et("span", "rk-tile-t", `${Ul(St + 1)} · ${Z.title}`)), W.append(At);
    }), D.append(H, W), D;
  }
  function Ft(k) {
    const D = Et("div", "rk-stage rk-cdstage"), H = Et("div", "rk-zoom"), W = Et("div", "rk-case"), Z = Et("div", "rk-face rk-tray");
    Z.append(zt(k));
    const St = Q(k, "rk-face rk-cd-rear"), At = Et("div", "rk-lid"), ct = Et("div", "rk-face rk-lid-out");
    ct.append(G(k, "rk-front-art"), Et("span", "rk-hinge")), k.copy && ct.append(Et("span", "rk-sticker", `${k.copy} · CD`)), ct.addEventListener("click", () => bt(k, "open"));
    const nt = Et("div", "rk-face rk-lid-in");
    return nt.append(Ut(k)), At.append(ct, nt), W.append(Z, St, At), H.append(W), D.append(H), P(D), m = { stage: D, zoom: H, body: W, faces: { tray: Z, rear: St, lid: At, out: ct, in: nt }, cd: !0 }, D;
  }
  function T(k) {
    const D = Et("div", "rk-stage rk-lpstage"), H = Et("div", "rk-zoom"), W = Et("div", "rk-lpwrap"), Z = Et("div", "rk-jacket"), St = Wn("rk-rec", "", () => t.play(k), `Play ${k.title}`), At = Et("span", "rk-rec-spin");
    At.append(et(Et("span", "rk-rec-label"), t.art(k), k.id), Et("span", "rk-rec-hole")), St.append(At);
    const ct = Et("div", "rk-face rk-jk-front");
    ct.append(G(k, "rk-front-art")), k.copy && ct.append(Et("span", "rk-sticker", `${k.copy} · Vinyl`)), ct.addEventListener("click", () => bt(k, o === "out" ? "front" : "out"));
    const nt = Q(k, "rk-face rk-jk-back");
    return Z.append(St, ct, nt), W.append(Z), H.append(W), D.append(H), P(D), m = { stage: D, zoom: H, body: Z, faces: { front: ct, back: nt, rec: St, wrap: W }, cd: !1 }, D;
  }
  function M(k) {
    const D = Et("div", "rk-acts"), H = k.format === "cd", W = [Wn("rk-play", k.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(k))];
    k.playing && W.push(Wn("rk-btn", "Back to the radio", () => t.stop(k)));
    const Z = Wn("rk-btn", o === "back" ? "Front" : "Turn over", () => bt(k, o === "back" ? "front" : "back"));
    if (H ? W.push(Wn("rk-btn", o === "open" ? "Close case" : "Open case", () => bt(k, o === "open" ? "front" : "open")), Z) : W.push(Wn("rk-btn", o === "out" ? "Record back in" : "Take record out", () => bt(k, o === "out" ? "front" : "out")), Z), !e) {
      const nt = Wn("rk-btn", "Put away", () => {
        s = null, t.archive(k, !0), yt(!0);
      });
      nt.disabled = t.busy(), W.push(nt);
    }
    D.append(...W);
    const St = [];
    if (H && o === "open") {
      const nt = Et("div", "rk-parts");
      nt.setAttribute("role", "group"), nt.setAttribute("aria-label", "What to look at");
      const Ot = [["book", "Booklet"], ["disc", "Disc"], ...um() ? [["both", "Both"]] : []];
      for (const [Zt, ze] of Ot) {
        const re = Wn("rk-part", ze, () => {
          i = Zt, it(), Lt(k);
        });
        re.setAttribute("aria-pressed", String(i === Zt)), nt.append(re);
      }
      St.push(nt);
    }
    St.push(D, Et("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const At = H ? o === "open" : o === "out", ct = k.songs.filter((nt) => {
      var Ot;
      return (Ot = k.songNotes) == null ? void 0 : Ot[nt.id];
    });
    if (At && (k.liner || ct.length)) {
      const nt = Et("div", "rk-words");
      if (nt.append(Et("h4", "rk-words-h", H ? "In the booklet" : "On the inner sleeve")), k.liner) for (const Ot of k.liner.split(/\n{2,}/)) nt.append(Et("p", "rk-liner", Ot));
      if (ct.length) {
        const Ot = Et("ol", "rk-snotes");
        for (const Zt of ct) {
          const ze = Et("li");
          ze.dataset.song = String(Zt.id), ze.append(Et("b", "", `${Ul(k.songs.indexOf(Zt) + 1)} · ${Zt.title}`), Et("p", "", k.songNotes[Zt.id])), Ot.append(ze);
        }
        nt.append(Ot);
      }
      St.push(nt);
    }
    return St;
  }
  function it() {
    const k = x();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = eN(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (k == null ? void 0 : k.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, A();
  }
  function bt(k, D) {
    D === "open" && o !== "open" && (i = um() ? "both" : "book"), o = D, it(), Lt(k);
  }
  function Lt(k, D) {
    const H = n.querySelector(".rk-out");
    if (!H) return;
    H.dataset.view = o, H.dataset.part = i, H.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((Z) => Z.remove());
    const W = H.querySelector(".rk-detail") ?? H.querySelector(".rk-close");
    for (const Z of M(k)) H.insertBefore(Z, W);
    pe();
  }
  function Ct(k) {
    var W;
    const D = Et("div", `rk-out rk-${k.format}${u ? " is-enter" : ""}${e ? " rk-sheet" : ""}`);
    u = !1, D.dataset.view = o, D.dataset.part = i, e && (D.setAttribute("role", "dialog"), D.setAttribute("aria-modal", "true"), D.setAttribute("aria-label", k.title));
    const H = (W = t.detail) == null ? void 0 : W.call(t, k);
    return H && H.classList.add("rk-detail"), D.append(
      k.format === "cd" ? Ft(k) : T(k),
      ...M(k),
      ...H ? [H] : [],
      Wn("rk-close", "✕", () => {
        s = null, yt(!0);
      }, e ? "Back to the shelves" : "Put it back on the rack")
    ), e && D.addEventListener("keydown", (Z) => {
      Z.key === "Escape" && (s = null, yt(!0));
    }), D;
  }
  function pe() {
    const k = t.now(), D = x(), H = !!(D != null && D.playing) && k.playing;
    n.querySelectorAll("[data-song]").forEach((W) => W.classList.toggle("is-now", !!(D != null && D.playing) && Number(W.dataset.song) === k.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((W) => W.classList.toggle("is-spin", H));
  }
  function Yt(k) {
    const D = Et("div", "rk-arc");
    if (!k.length)
      return D.append(Et("p", "rk-mute", "Nothing put away.")), D;
    for (const H of k) {
      const W = Et("div", "rk-arc-row"), Z = Et("span", "rk-arc-t");
      Z.append(Et("b", "", H.title), Et("small", "", [H.by, H.format === "vinyl" ? "Vinyl" : "", H.copy].filter(Boolean).join(" · "))), W.append(G(H, "rk-arc-art"), Z, Wn("rk-btn", "Back on the rack", () => t.archive(H, !1))), H.removable && W.append(Wn("rk-btn rk-rm", "Remove", () => t.remove(H), `Remove ${H.title} from your player`));
      for (const St of W.querySelectorAll("button")) St.disabled = t.busy();
      D.append(W);
    }
    return D.append(Et("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), D;
  }
  function yt(k = !1) {
    var ce, le, en, nn, er;
    const D = t.albums(), H = s ? D.find((Wt) => Wt.key === s) : void 0, W = JSON.stringify([D.map((Wt) => [Wt.key, Wt.archived, Wt.playing, Wt.copy, Wt.format, Wt.tag, Wt.badge, Wt.mark, !!Wt.liner, Wt.songNotes ? Object.keys(Wt.songNotes).length : 0, !!t.art(Wt)]), s, H == null ? void 0 : H.songs.map((Wt) => !!t.songArt(Wt.id)), c, t.note(), t.busy(), D.length ? "" : ((ce = t.empty) == null ? void 0 : ce.call(t)) ?? ""]), Z = ((le = t.stamp) == null ? void 0 : le.call(t)) ?? "";
    if (!k && W === a) {
      if (Z !== r && H) {
        r = Z;
        const Wt = n.querySelector(".rk-out .rk-detail"), $ = (en = t.detail) == null ? void 0 : en.call(t, H);
        $ && $.classList.add("rk-detail"), Wt && $ ? Wt.replaceWith($) : Wt ? Wt.remove() : $ && ((nn = n.querySelector(".rk-out .rk-close")) == null || nn.before($));
      }
      pe();
      return;
    }
    a = W, r = Z;
    const St = D.filter((Wt) => !Wt.archived), At = D.filter((Wt) => Wt.archived);
    s && !St.some((Wt) => Wt.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), m = null;
    const ct = [], nt = Et("div", "rk-head"), Ot = t.heading === void 0 ? "Your albums" : t.heading;
    if (Ot && nt.append(Et("h3", "rk-h", Ot)), !e && (At.length || c)) {
      const Wt = Wn("rk-arc-btn", `Archived (${At.length})`, () => {
        c = !c, s = null, yt(!0);
      });
      Wt.setAttribute("aria-expanded", String(c)), nt.append(Wt);
    }
    nt.childElementCount && ct.push(nt);
    const Zt = t.note();
    Zt && ct.push(Et("p", "rk-warn", Zt)), c && ct.push(Yt(At));
    const ze = St.filter((Wt) => Wt.format === "cd"), re = St.filter((Wt) => Wt.format === "vinyl");
    St.length || ct.push(Et("p", "rk-mute", ((er = t.empty) == null ? void 0 : er.call(t)) ?? (At.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const Se = (Wt, $, _, J) => {
      if (!$.length) return;
      const at = Et("div", `rk-shelf ${J}`);
      at.setAttribute("role", "list"), at.setAttribute("aria-label", Wt);
      for (const Dt of $) {
        const _t = _(Dt);
        _t.setAttribute("role", "listitem"), at.append(_t);
      }
      ct.push(Et("p", "rk-lab", `${Wt} · ${$.length.toLocaleString()}`), at);
      const wt = $.find((Dt) => Dt.key === s);
      wt && ct.push(Ct(wt));
    };
    e ? (Se("CDs", ze, O, "rk-faces"), Se("Vinyl", re, O, "rk-faces rk-faces--lp")) : (Se("CDs", ze, B, "rk-cds"), Se("Vinyl", re, Y, "rk-crate")), e && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const ue = [...n.querySelectorAll(".rk-shelf")].map((Wt) => Wt.scrollLeft);
    n.replaceChildren(...ct), [...n.querySelectorAll(".rk-shelf")].forEach((Wt, $) => {
      ue[$] && (Wt.scrollLeft = ue[$]);
    }), m && (L(), JSON.stringify(d) !== JSON.stringify(g) && A()), pe();
  }
  function mt() {
    return !e && !t.albums().length ? null : (yt(), n);
  }
  return { render: mt, takeOut: (k) => ot(k), current: () => s };
}
const dm = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], fm = "xtrata.radio.shop.format.v1", hm = "xtrata.radio.shop.human.v1", nN = 6e4, rN = { single: "Single", ep: "EP", album: "Album" }, Ue = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, pm = (t) => Number.isSafeInteger(t) && t >= 0;
function oN(t) {
  const e = t == null ? void 0 : t.edition, n = e == null ? void 0 : e.content, r = e == null ? void 0 : e.terms;
  return !t || typeof t.id != "string" || typeof t.title != "string" || !Array.isArray(t.tracks) || !t.tracks.length || typeof t.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !pm(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![e.sold, e.reserved, e.remaining].every(pm) || typeof e.name != "string" ? null : { ...t, createdAt: Number(t.createdAt) || 0, edition: { ...e, soldOut: !!e.soldOut || e.sold >= n.size } };
}
const sN = (t) => t.edition.terms.inShop !== !1 && !(t.edition.terms.status === "ended" && !t.edition.soldOut && t.edition.terms.endedReason !== "sold-out"), iN = (t) => t.edition.terms.status === "on-sale" && !t.edition.soldOut, gm = (t) => BigInt(t.edition.terms.price) === 0n ? "Free" : `${uo(t.edition.terms.price)} STX`, ym = (t) => {
  const e = t.edition.terms.plays;
  return e && /^\d{1,12}$/.test(e) ? BigInt(e) : 0n;
};
function aN(t, e) {
  const n = [...t];
  return e === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : e === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function cN(t) {
  let e = { items: null, at: -1 / 0, error: "" }, n = !1, r = t.store.get(fm) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = t.store.get(hm) === "1", c = (() => {
    try {
      const T = new URLSearchParams(location.search), M = T.get("release");
      return M && T.get("buy") === "1" ? M : null;
    } catch {
      return null;
    }
  })();
  const a = /* @__PURE__ */ new Map();
  let u = null;
  async function h() {
    if (!n) {
      n = !0;
      try {
        const T = await t.json("/radio/release/shop");
        if (!Array.isArray(T == null ? void 0 : T.editions)) throw new Error("unreadable");
        e = { items: T.editions.map(oN).filter((M) => !!M && sN(M)), at: Date.now(), error: "" };
      } catch {
        e = { items: e.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, t.changed();
      }
    }
  }
  const d = (T) => {
    var M;
    return [T.title, T.subtitle, t.who(T.artist), ((M = T.edition.content.notes) == null ? void 0 : M.genre) ?? "", T.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const T = e.items ?? [], M = s.trim().toLowerCase();
    return aN(T.filter((it) => it.edition.content.format === r && (!i || !!it.edition.human) && (!M || M.split(/\s+/).every((bt) => d(it).includes(bt)))), o);
  }, b = (T) => {
    if (t.owned(T.id) !== void 0) return "In your rack";
    if (T.edition.soldOut) return "Sold out";
    if (T.edition.terms.status === "paused") return "Not on sale";
    if (T.edition.remaining <= 5) return T.edition.remaining === 0 ? "Being bought" : `${T.edition.remaining} left`;
  }, v = (T) => {
    var bt, Lt;
    const M = t.owned(T.id), it = T.edition.content.size;
    return {
      key: "e:" + T.id,
      id: T.id,
      title: T.title,
      by: T.subtitle || t.who(T.artist),
      format: T.edition.content.format,
      songs: Lr(T).map((Ct) => ({ id: Ct.id, title: Ct.title || `#${Ct.id}` })),
      ...typeof M == "number" ? { copy: `No. ${M} of ${it.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: t.playing(T),
      tag: gm(T) + (ym(T) > 0n ? " · plays incl." : ""),
      ...b(T) ? { badge: b(T) } : {},
      ...T.edition.human ? { mark: "Human made" } : {},
      ...(bt = T.edition.content.notes) != null && bt.liner ? { liner: T.edition.content.notes.liner } : {},
      ...(Lt = T.edition.content.songNotes) != null && Lt.length ? { songNotes: Object.fromEntries(T.edition.content.songNotes.map((Ct) => [Ct.id, Ct.note])) } : {}
    };
  }, m = () => (a.clear(), g().map((T) => (a.set("e:" + T.id, T), v(T))));
  function L(T) {
    var mt, ge;
    const M = a.get(T.key);
    if (!M) return null;
    const it = M.edition, bt = it.content.size, Lt = Ue("div", "", "shp-deal");
    if (Lt.append(Ue("p", [it.name, it.content.format === "vinyl" ? "Vinyl" : "CD", rN[it.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Lt.append(Ue("h3", M.title, "shp-t")), Lt.append(Ue("p", `Released by ${M.subtitle ? `${M.subtitle} · ` : ""}${t.who(M.artist)}`, "shp-by")), it.human) {
      const z = Ue("details", "", "shp-human"), k = it.human.how === "declared" && it.human.at ? ` · declared later, ${new Date(it.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      z.append(Ue("summary", `✋ Human made${k}`), Ue("p", `Declared and signed by the artist. ${it.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Lt.append(z);
    }
    const Ct = Ue("p", "", "shp-price");
    Ct.append(Ue("b", gm(M))), ym(M) > 0n && Ct.append(Ue("span", ` + about ${(it.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Lt.append(Ct);
    const pe = it.soldOut ? `Sold out · all ${bt.toLocaleString()} copies have gone` : `${it.sold.toLocaleString()} of ${bt.toLocaleString()} sold · ${it.remaining.toLocaleString()} left${it.reserved ? ` (${it.reserved.toLocaleString()} being paid for)` : ""}`;
    Lt.append(Ue("p", pe, it.soldOut ? "shp-count is-out" : "shp-count"));
    const Yt = t.owned(M.id);
    if (it.terms.status === "paused" && Yt === void 0) Lt.append(Ue("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Yt !== void 0 || iN(M)) {
      const z = Ue("div", "", "shp-buy");
      z.append(...t.buyBox(M)), Lt.append(z);
    }
    const yt = it.content.notes ?? {};
    if ((mt = it.shopNote) != null && mt.text) {
      const z = Ue("div", "", "shp-words shp-note");
      z.append(Ue("h4", "From the artist"), ...it.shopNote.text.split(/\n{2,}/).map((k) => Ue("p", k))), Lt.append(z);
    }
    if (yt.genre && Lt.append(Ue("p", yt.genre, "shp-genre")), yt.description) {
      const z = Ue("div", "", "shp-words");
      z.append(Ue("h4", "About it"), ...yt.description.split(/\n{2,}/).map((k) => Ue("p", k))), Lt.append(z);
    }
    if (yt.credits) {
      const z = Ue("div", "", "shp-words");
      z.append(Ue("h4", "Credits"), ...yt.credits.split(/\n+/).map((k) => Ue("p", k))), Lt.append(z);
    }
    return (yt.liner || (ge = it.content.songNotes) != null && ge.length) && Lt.append(Ue("p", it.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Lt;
  }
  const U = O2({
    layout: "shop",
    heading: null,
    albums: m,
    art: (T) => {
      const M = a.get(T.key);
      return M ? t.coverArt(M) : "";
    },
    songArt: t.songArt,
    now: t.now,
    play: (T, M) => {
      const it = a.get(T.key);
      it && t.play(it, M);
    },
    stop: (T) => {
      const M = a.get(T.key);
      M && t.stop(M);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: L,
    stamp: () => `${t.buyState()}|${e.at}`,
    empty: () => e.items ? e.error ? e.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : e.error || "Opening the shop…"
  }), j = Ue("div", "", "shp"), A = Ue("div", "", "shp-top"), N = Ue("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), P = Ue("div", "", "shp-fmt");
  P.setAttribute("role", "tablist"), P.setAttribute("aria-label", "Shelves");
  const tt = (T) => {
    const M = Ue("button", "", "shp-fmt-b");
    return M.type = "button", M.setAttribute("role", "tab"), M.dataset.f = T, M.onclick = () => {
      r !== T && (r = T, t.store.set(fm, T), U.takeOut(null), zt(), t.changed());
    }, M;
  }, st = tt("cd"), et = tt("vinyl");
  P.append(st, et);
  const G = Ue("div", "", "shp-find"), x = Ue("input");
  x.type = "search", x.placeholder = "Search the shop", x.autocomplete = "off", x.spellcheck = !1, x.setAttribute("aria-label", "Search the shop"), x.oninput = () => {
    s = x.value, U.takeOut(null), t.changed();
  };
  const B = Ue("select");
  B.setAttribute("aria-label", "Sort");
  for (const [T, M] of dm) {
    const it = Ue("option", M);
    it.value = T, B.append(it);
  }
  B.onchange = () => {
    var T;
    o = ((T = dm.find(([M]) => M === B.value)) == null ? void 0 : T[0]) ?? "new", t.changed();
  };
  const Y = Ue("label", "", "shp-hm"), O = Ue("input");
  O.type = "checkbox", O.checked = i, O.onchange = () => {
    i = O.checked, t.store.set(hm, i ? "1" : null), U.takeOut(null), zt(), t.changed();
  }, Y.append(O, document.createTextNode(" Human made only")), Y.title = "Only editions whose artist declared and signed that the music is human made", G.append(x, B);
  const ot = Ue("a", "Walk into the 3D record shop ↗", "shp-walk");
  ot.href = t.walkUrl, ot.target = "_blank", ot.rel = "noopener", A.append(N, P, G, Y);
  const Q = Ue("div", "", "shp-body");
  j.append(A, Q, ot);
  function zt() {
    const T = e.items ?? [], M = (it) => T.filter((bt) => bt.edition.content.format === it && (!i || !!bt.edition.human)).length;
    st.textContent = e.items ? `CDs · ${M("cd")}` : "CDs", et.textContent = e.items ? `Vinyl · ${M("vinyl")}` : "Vinyl";
    for (const it of [st, et]) it.setAttribute("aria-selected", String(it.dataset.f === r));
  }
  function Ut(T) {
    if (!T) {
      const it = U.current();
      return it && (u = it, U.takeOut(null)), j;
    }
    if (u) {
      const it = u;
      u = null, (a.has(it) || g().some((bt) => "e:" + bt.id === it)) && (U.render(), U.takeOut(it));
    }
    if (!n && Date.now() - e.at > (e.error ? 15e3 : nN) && h(), c && e.items) {
      const it = e.items.find((bt) => bt.id === c);
      if (c = null, it) {
        r = it.edition.content.format, s = "", x.value = "", zt();
        const bt = U.render();
        bt && Q.firstChild !== bt && Q.replaceChildren(bt), U.takeOut("e:" + it.id);
      }
    }
    zt();
    const M = U.render();
    return M && Q.firstChild !== M && Q.replaceChildren(M), j;
  }
  return { render: Ut, wants: () => !!c };
}
const mm = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, lN = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, uN = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, wm = { cd: "CD", vinyl: "Vinyl" }, tf = 1e4, Si = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, ef = 500, dN = 1e3, nf = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, rf = "v1", fN = 10000n, hN = (t) => Number(t / Gn(ao)), ht = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, mn = (t, e, n, r) => {
  const s = ht("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, pN = 5 * 6e4, Dl = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), gN = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", bm = { single: "Single", ep: "EP", album: "Album" }, xi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Fl = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= A2 && r <= E2 ? r.toString() : null;
}, Sm = (t) => t === "0" ? "" : xi(t).replace(/ STX$/, ""), of = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= fN ? r.toString() : null;
}, Ys = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, yN = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, sf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), af = (t) => `about ${hN(BigInt(t)).toLocaleString()} plays`;
function mN(t, e) {
  let n, r = null, s = null, o = null, i = !1, c = !1, a = !1, u = !1, h = null, d = -1 / 0, g = !1, b, v = "closed", m = sf(), L = null, U = "", j = "", A = "", N = null, P = !1, tt = !1, st = 0, et = "";
  jc(() => {
    r != null && r.length && (st++, mt());
  });
  const G = () => {
    st++, mt();
  }, x = (z) => {
    z !== b && (b = z, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: z } })));
  };
  async function B(z) {
    var Z, St, At, ct;
    if (g) return;
    g = !0, tt || (tt = !0, e.json("/radio/release/config").then((nt) => {
      P = (nt == null ? void 0 : nt.playsIncluded) === !0, st++, e.changed();
    }, () => {
      tt = !1;
    }));
    const [k, D, H, W] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(z)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(z)}`),
      h ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(z)}`) : Promise.resolve(null)
    ]);
    if (g = !1, z === n) {
      if (d = e.now(), k.status === "fulfilled" && Array.isArray((Z = k.value) == null ? void 0 : Z.songs) ? (r = k.value.songs.filter((nt) => Number.isSafeInteger(nt == null ? void 0 : nt.id) && typeof (nt == null ? void 0 : nt.title) == "string").map((nt) => ({ id: nt.id, title: nt.title, artist: typeof nt.artist == "string" ? nt.artist : "" })), i = !1) : i = !0, D.status === "fulfilled" && Array.isArray((St = D.value) == null ? void 0 : St.releases) ? (s = D.value.releases, c = !1) : c = !0, H.status === "fulfilled" && H.value) {
        const nt = /* @__PURE__ */ new Map();
        for (const Ot of Array.isArray((At = H.value) == null ? void 0 : At.tracks) ? H.value.tracks : []) {
          const Zt = Number(Ot == null ? void 0 : Ot.id);
          Number.isSafeInteger(Zt) && nt.set(Zt, { plays: Number.isFinite(Ot == null ? void 0 : Ot.paid_plays) ? Ot.paid_plays : null, likes: Number.isFinite(Ot == null ? void 0 : Ot.onchain_likes) ? Ot.onchain_likes : null });
        }
        h = nt, a = !1;
      } else H.status === "rejected" && (a = !0);
      W.status === "fulfilled" && W.value ? Array.isArray((ct = W.value) == null ? void 0 : ct.images) ? (o = W.value.images.filter((nt) => Number.isSafeInteger(nt)), u = !1) : u = !0 : W.status === "rejected" && (u = !0), st++, e.changed();
    }
  }
  const Y = () => {
    d = -1 / 0, e.changed();
  }, O = (z) => /Cancelled in the listening wallet|cancel/i.test((z == null ? void 0 : z.message) ?? "");
  async function ot(z, k) {
    var D;
    if (!U) {
      if (!e.signEdition) {
        A = "Signing is not available here.", G();
        return;
      }
      U = z, A = "", j = "", G();
      try {
        return await k();
      } catch (H) {
        A = O(H) ? "Not signed. Nothing changed." : (H == null ? void 0 : H.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        U = "", (D = e.show) == null || D.call(e, "masters"), G();
      }
    }
  }
  function Q() {
    const z = m, k = Number(z.size), D = z.free ? "0" : Fl(z.price), H = (At) => (A = At, G(), null);
    if (!z.tracks.length) return H("Choose at least one song.");
    if (!z.title.trim()) return H("Give it a title.");
    if (z.cover === null) return H("Choose a cover.");
    if (!Number.isSafeInteger(k) || k < 1 || k > tf) return H(`Copies: 1 to ${tf.toLocaleString()}.`);
    if (D === null) return H("A price is free, or 0.1 to 1,000 STX.");
    const W = P && z.withPlays && D !== "0" ? of(z.plays) : "0";
    if (W === null || W !== "0" && BigInt(W) >= BigInt(D)) return H("Plays included: at least 0.01 STX, and less than the price.");
    const Z = Object.fromEntries(["genre", "description", "credits"].map((At) => [At, z[At].trim()]).filter(([, At]) => At));
    if (z.liner.trim() && (Z.liner = z.liner.trim()), z.liner.trim().length > Si.liner) return H(`Liner notes: up to ${Si.liner.toLocaleString()} characters.`);
    const St = z.tracks.filter((At) => (z.songNotes[At] ?? "").trim()).map((At) => ({ id: At, note: z.songNotes[At].trim() }));
    return St.some((At) => At.note.length > ef) ? H(`A song note: up to ${ef} characters.`) : {
      draft: {
        artist: n,
        title: z.title.trim(),
        format: z.format,
        tracks: z.tracks,
        cover: z.cover,
        explicit: [],
        size: k,
        notes: Z,
        ...St.length ? { songNotes: St } : {},
        ...z.human ? { humanMade: rf } : {}
      },
      terms: { price: D, status: z.start, inShop: z.inShop, ...W !== "0" ? { plays: W } : {} }
    };
  }
  async function zt() {
    const z = Q();
    if (!(!z || U)) {
      U = "Checking your edition…", A = "", G();
      try {
        L = await e.json("/radio/release/edition/prepare", Dl({ draft: z.draft })), v = "review";
      } catch (k) {
        A = (k == null ? void 0 : k.message) || "Your edition could not be checked just now.";
      } finally {
        U = "", G();
      }
    }
  }
  async function Ut() {
    var H;
    const z = Q();
    if (!z || !L) return;
    const k = L.content, D = await ot("Waiting for your player…", async () => {
      var Z;
      (Z = e.show) == null || Z.call(e, "you");
      const W = await e.signEdition("create", k, z.terms);
      return U = "Saving your edition…", G(), e.json("/radio/release/edition/create", Dl({ content: W.content, signature: W.signature, terms: W.terms, termsSignature: W.termsSignature }));
    });
    if (!D) {
      A && /changed since|would now be/.test(A) && (v = "form");
      return;
    }
    j = `Made ✓ ${((H = D == null ? void 0 : D.edition) == null ? void 0 : H.label) ?? L.name}. ${z.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", m = sf(), L = null, Y();
  }
  async function Ft(z, k) {
    var St, At;
    const D = z.edition, H = { price: D.terms.price, status: D.terms.status, inShop: D.terms.inShop, ...D.terms.plays && D.terms.plays !== "0" ? { plays: D.terms.plays } : {}, ...k };
    H.plays === "0" && delete H.plays;
    const W = await ot("Waiting for your player…", async () => {
      var nt;
      (nt = e.show) == null || nt.call(e, "you");
      const ct = await e.signEdition("terms", D.content, H);
      return U = "Saving…", G(), e.json("/radio/release/edition/terms", Dl({ request: ct.terms, signature: ct.termsSignature }));
    });
    if (!W) return;
    N = null;
    const Z = ((At = (St = W == null ? void 0 : W.edition) == null ? void 0 : St.terms) == null ? void 0 : At.status) ?? H.status;
    j = Z === "ended" ? `${D.label} has ended. No more copies will be sold.` : `Saved ✓ ${D.label}: ${xi(H.price)}, ${Z === "on-sale" ? "on sale" : "paused"}${H.inShop ? ", in the shop" : ""}.`, Y();
  }
  async function T(z, k, D) {
    const H = z.edition;
    if (!e.signStatement) {
      A = "Signing is not available here.", G();
      return;
    }
    await ot("Waiting for your player…", async () => {
      var St;
      (St = e.show) == null || St.call(e, "you");
      const Z = await e.signStatement(k, H.content, D);
      return U = "Saving…", G(), e.json(k === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", Dl({ request: Z.request, signature: Z.signature }));
    }) && (N = null, j = k === "human" ? `Declared ✓ ${H.label} is human made, for good.` : D ? `Saved ✓ The shop note for ${H.label} is up.` : `Saved ✓ The shop note for ${H.label} is gone.`, Y());
  }
  function M(z) {
    const k = ht("span", "mst-art"), D = z ? po(String(z)) : "";
    if (D) {
      const H = document.createElement("img");
      H.src = D, H.alt = "", H.decoding = "async", k.append(H);
    }
    return k;
  }
  function it(z) {
    const k = ht("li", "mst-song"), D = mn("mst-play", "", () => e.play(z.id));
    D.setAttribute("aria-label", `Play ${z.title}`);
    const H = ht("span", "mst-txt");
    H.append(ht("b", "", z.title), ht("small", "", [z.artist, `#${z.id}`].filter(Boolean).join(" · ")));
    const W = h == null ? void 0 : h.get(z.id), Z = ht("span", "mst-stats");
    return h && W ? (Z.append(ht("span", "", W.plays === null ? "▶ –" : `▶ ${W.plays.toLocaleString()}`), ht("span", "", W.likes === null ? "♥ –" : `♥ ${W.likes.toLocaleString()}`)), Z.title = `${W.plays === null ? "Paid plays unavailable" : Ys(W.plays, "paid play")} · ${W.likes === null ? "likes unavailable" : Ys(W.likes, "like")}`) : (a || h) && Z.append(ht("span", "mst-mute", "Plays unavailable")), D.append(M(z.id), H, Z), k.append(D), k;
  }
  function bt(z) {
    var Z;
    const k = ht("li", "mst-rel"), D = ht("span", "mst-txt"), H = z.tracks.length;
    D.append(ht("b", "", z.title), ht("small", "", `${gN(H)} · ${Ys(H, "song")}`));
    const W = ht("span", "mst-facts");
    return W.append(ht("span", "mst-price", xi(z.price))), z.price !== "0" && W.append(ht("span", "", `${Ys(z.sold, "sold", "sold")}`)), W.append(ht("span", "", `In ${Ys(z.added, "player")}`)), k.append(M(z.cover ?? ((Z = z.tracks[0]) == null ? void 0 : Z.id)), D, W), k;
  }
  function Lt(z) {
    var Zt, ze;
    const k = z.edition, D = k.content, H = k.terms, W = ht("li", "mst-ed");
    W.dataset.ed = z.id;
    const Z = ht("div", "mst-rel"), St = ht("span", "mst-txt");
    St.append(ht("b", "", D.title), ht("small", "", `${k.name} · ${wm[D.format]} · ${bm[D.kind]} · ${Ys(D.tracks.length, "song")}`));
    const At = ht("span", "mst-facts");
    At.append(ht("span", "mst-price", xi(H.price)), ht("span", "", `${k.sold.toLocaleString()} of ${D.size.toLocaleString()} sold`));
    const ct = H.status === "ended" ? yN[H.endedReason ?? "artist"] : H.status === "on-sale" ? H.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (H.plays && H.plays !== "0" && At.append(ht("span", "", `+ ${af(H.plays)}`)), k.human && At.append(ht("span", "mst-human", k.human.how === "declared" ? "Human made · declared later" : "Human made")), At.append(ht("span", `mst-state mst-${H.status}`, ct)), Z.append(M(D.cover), St, At), W.append(Z), (Zt = k.shopNote) != null && Zt.text && H.status !== "ended" && W.append(ht("p", "mst-note", `Shop note: “${k.shopNote.text}”`)), H.status === "ended") return W;
    const nt = ht("div", "mst-acts"), Ot = !!U;
    if ((N == null ? void 0 : N.id) === z.id && N.step === "price") {
      const re = ht("label", "mst-inline"), Se = ht("input", "mst-in");
      Se.inputMode = "decimal", Se.value = N.price, Se.dataset.k = `price-${z.id}`, Se.placeholder = "0 = free", Se.setAttribute("aria-label", "New price in STX (0 for free)"), Se.oninput = () => {
        N && (N.price = Se.value);
      }, re.append(Se, ht("span", "mst-unit", "STX"));
      const ue = [];
      if (P || H.plays && H.plays !== "0") {
        const ce = ht("label", "mst-inline"), le = ht("input", "mst-in");
        le.inputMode = "decimal", le.value = N.plays, le.dataset.k = `plays-${z.id}`, le.placeholder = "0 = album only", le.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), le.oninput = () => {
          N && (N.plays = le.value);
        }, ce.append(ht("span", "mst-unit", "of it as plays"), le, ht("span", "mst-unit", "STX")), ue.push(ce);
      }
      nt.append(re, ...ue, mn("mst-go", "Sign new price", () => {
        const ce = (N == null ? void 0 : N.price.trim()) ?? "", le = ce === "" || ce === "0" ? "0" : Fl(ce);
        if (le === null) {
          A = "A price is free (0), or 0.1 to 1,000 STX.", G();
          return;
        }
        const en = (N == null ? void 0 : N.plays.trim()) ?? "", nn = !ue.length || en === "" || en === "0" || le === "0" ? "0" : of(en);
        if (nn === null || nn !== "0" && BigInt(nn) >= BigInt(le)) {
          A = "Plays included: at least 0.01 STX, and less than the price.", G();
          return;
        }
        Ft(z, { price: le, plays: nn });
      }, `save-${z.id}`), mn("mst-ghost", "Keep it", () => {
        N = null, G();
      }));
    } else if ((N == null ? void 0 : N.id) === z.id && N.step === "human")
      nt.append(
        ht("span", "mst-warn", `Declare it human made, for good? ${nf[rf]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        mn("mst-go", "Declare human made", () => void T(z, "human"), `human-${z.id}`),
        mn("mst-ghost", "Not now", () => {
          N = null, G();
        })
      );
    else if ((N == null ? void 0 : N.id) === z.id && N.step === "note") {
      const re = ht("textarea", "mst-in");
      re.maxLength = dN, re.value = N.note ?? "", re.dataset.k = `note-${z.id}`, re.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", re.setAttribute("aria-label", "Shop note"), re.oninput = () => {
        N && (N.note = re.value);
      }, nt.append(
        re,
        mn("mst-go", (N.note ?? "").trim() || !k.shopNote ? "Sign note" : "Take the note away", () => void T(z, "note", ((N == null ? void 0 : N.note) ?? "").trim()), `note-save-${z.id}`),
        mn("mst-ghost", "Keep it", () => {
          N = null, G();
        })
      );
    } else (N == null ? void 0 : N.id) === z.id && N.step === "end" ? nt.append(
      ht("span", "mst-warn", `End it for good? The ${k.remaining.toLocaleString()} unsold ${k.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      mn("mst-danger", "End for good", () => void Ft(z, { status: "ended" })),
      mn("mst-ghost", "Keep it", () => {
        N = null, G();
      })
    ) : nt.append(
      mn("mst-ghost", "Change price", () => {
        N = { id: z.id, step: "price", price: Sm(H.price) || "0", plays: H.plays && H.plays !== "0" ? Sm(H.plays) : "0" }, A = "", G();
      }, `price-open-${z.id}`),
      mn("mst-ghost", H.status === "on-sale" ? "Pause" : "Put on sale", () => void Ft(z, { status: H.status === "on-sale" ? "paused" : "on-sale" })),
      mn("mst-ghost", H.inShop ? "Take out of shop" : "Put in shop", () => void Ft(z, { inShop: !H.inShop })),
      mn("mst-ghost", (ze = k.shopNote) != null && ze.text ? "Change shop note" : "Add shop note", () => {
        var re;
        N = { id: z.id, step: "note", price: "", plays: "", note: ((re = k.shopNote) == null ? void 0 : re.text) ?? "" }, A = "", G();
      }, `note-open-${z.id}`),
      ...k.human ? [] : [mn("mst-ghost", "Declare human made…", () => {
        N = { id: z.id, step: "human", price: "", plays: "" }, A = "", G();
      }, `human-open-${z.id}`)],
      mn("mst-ghost mst-end", "End…", () => {
        N = { id: z.id, step: "end", price: "", plays: "" }, A = "", G();
      })
    );
    for (const re of nt.querySelectorAll("button")) re.disabled = Ot;
    return W.append(nt), W;
  }
  function Ct(z, k, D) {
    const H = ht("div", "mst-f"), W = ht("span", "mst-fl", z);
    return H.append(W, D), k && H.append(ht("small", "mst-hint", k)), H;
  }
  function pe(z, k, D = "", H = !1) {
    const W = ht(H ? "textarea" : "input", "mst-in");
    return W.maxLength = k, W.value = String(m[z]), W.placeholder = D, W.dataset.k = `d-${z}`, W.oninput = () => {
      m[z] = W.value;
    }, W;
  }
  function Yt(z, k) {
    const D = ht("div", "mst-seg");
    D.setAttribute("role", "radiogroup");
    for (const [H, W] of k) {
      const Z = mn("mst-segb", W, () => {
        m[z] = H, G();
      }, `d-${z}-${H}`);
      Z.setAttribute("role", "radio"), Z.setAttribute("aria-checked", String(m[z] === H)), D.append(Z);
    }
    return D;
  }
  function yt() {
    var en, nn, er, Wt;
    const z = ht("section", "mst-make");
    if (z.setAttribute("aria-label", "Make an edition"), v === "review" && L) {
      const $ = L.content, _ = m, J = _.free ? "Free" : xi(Fl(_.price) ?? "x");
      z.append(ht("h4", "mst-mh", "Check your edition"));
      const at = ht("div", "mst-rel"), wt = ht("span", "mst-txt");
      wt.append(ht("b", "", $.title), ht("small", "", `${L.name} · ${wm[$.format]} · ${bm[$.kind]}`)), at.append(M($.cover), wt);
      const Dt = ht("ol", "mst-tl");
      for (const Xt of $.tracks) Dt.append(ht("li", "", ((en = r == null ? void 0 : r.find((ut) => ut.id === Xt)) == null ? void 0 : en.title) ?? `#${Xt}`));
      const _t = ht("ul", "mst-sum");
      for (const Xt of [
        `${$.size.toLocaleString()} ${$.size === 1 ? "copy" : "copies"}, numbered 1 to ${$.size.toLocaleString()}. One per player.`,
        (() => {
          const ut = P && _.withPlays && !_.free ? of(_.plays) : null;
          return `${J === "Free" ? "Free" : ut ? `${J} each: ${xi((BigInt(Fl(_.price) ?? "0") - BigInt(ut)).toString())} paid straight to this player, and ${xi(ut)} into the buyer's player as ${af(ut)} of this album` : `${J} each, paid straight to this player`}. ${_.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${_.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        $.art.length ? `Includes ${Ys($.art.length, "piece")} of artwork this player holds.` : "",
        $.notes.liner || (nn = $.songNotes) != null && nn.length ? `Printed in it: ${[$.notes.liner ? "liner notes" : "", (er = $.songNotes) != null && er.length ? Ys($.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        $.humanMade ? `You declare it human made. ${nf[$.humanMade]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) _t.append(ht("li", "", Xt));
      z.append(at, Dt, _t, ht("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const se = ht("div", "mst-acts");
      return se.append(mn("mst-go", "Sign in my player", () => void Ut(), "sign"), mn("mst-ghost", "Back", () => {
        v = "form", L = null, A = "", G();
      })), z.append(se), z;
    }
    z.append(ht("h4", "mst-mh", "New edition"));
    const k = ht("ol", "mst-pick");
    for (const $ of r ?? []) {
      const _ = m.tracks.indexOf($.id), J = mn(`mst-pk${_ >= 0 ? " on" : ""}`, "", () => {
        m.tracks = _ >= 0 ? m.tracks.filter((wt) => wt !== $.id) : [...m.tracks, $.id], m.cover !== null && !m.tracks.includes(m.cover) && !(o ?? []).includes(m.cover) && (m.cover = null), m.cover === null && m.tracks.length && !(o ?? []).length && (m.cover = m.tracks[0]), A = "", G();
      }, `pick-${$.id}`);
      J.setAttribute("aria-pressed", String(_ >= 0)), J.append(ht("span", "mst-no", _ >= 0 ? String(_ + 1) : "+"), M($.id), ht("span", "mst-pkt", $.title));
      const at = ht("li");
      at.append(J), k.append(at);
    }
    z.append(Ct("Songs", "Tap them in the order they play. Tap again to take one out.", k)), z.append(Ct("Title", "", pe("title", 60, "Name of the release"))), z.append(Ct("Format", "CD and vinyl are separate editions, each numbered on its own.", Yt("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const D = ht("div", "mst-covers"), H = [.../* @__PURE__ */ new Set([...m.tracks, ...o ?? []])];
    for (const $ of H) {
      const _ = mn(`mst-cv${m.cover === $ ? " on" : ""}`, "", () => {
        m.cover = $, A = "", G();
      }, `cover-${$}`);
      _.setAttribute("aria-pressed", String(m.cover === $)), _.setAttribute("aria-label", m.tracks.includes($) ? `Cover: the artwork of song #${$}` : `Cover: image #${$}`), _.append(M($), ht("small", "", `#${$}`)), D.append(_);
    }
    const W = u ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : H.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    z.append(Ct("Cover", W, D));
    const Z = pe("size", 5);
    Z.inputMode = "numeric", z.append(Ct("Copies", `1 to ${tf.toLocaleString()}. Each copy is numbered. Fixed for good.`, Z));
    const St = ht("div", "mst-inline"), At = ht("label", "mst-check"), ct = ht("input");
    if (ct.type = "checkbox", ct.checked = m.free, ct.dataset.k = "d-free", ct.onchange = () => {
      m.free = ct.checked, G();
    }, At.append(ct, document.createTextNode(" Free")), !m.free) {
      const $ = pe("price", 12, "1");
      $.inputMode = "decimal", St.append($, ht("span", "mst-unit", "STX"));
    }
    if (St.append(At), z.append(Ct("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", St)), P && !m.free) {
      const $ = ht("div", "mst-f"), _ = ht("label", "mst-check"), J = ht("input");
      if (J.type = "checkbox", J.checked = m.withPlays, J.dataset.k = "d-withPlays", J.onchange = () => {
        m.withPlays = J.checked, G();
      }, _.append(J, document.createTextNode(" Include plays with each copy")), $.append(_), m.withPlays) {
        const at = ht("div", "mst-inline"), wt = pe("plays", 12, "0.1");
        wt.inputMode = "decimal", at.append(wt, ht("span", "mst-unit", "STX of each price")), $.append(at, ht("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${af("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else $.append(ht("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      z.append($);
    }
    const nt = ht("details", "mst-more");
    nt.dataset.k = "d-more", nt.append(
      ht("summary", "", "Notes (optional)"),
      Ct("Genre", "", pe("genre", Si.genre, "e.g. Chiptune")),
      Ct("About it", "", pe("description", Si.description, "A few words for the shop", !0)),
      Ct("Credits", "", pe("credits", Si.credits, "Who made it", !0))
    ), (m.genre || m.description || m.credits) && (nt.open = !0), z.append(nt);
    const Ot = ht("details", "mst-more");
    Ot.dataset.k = "d-words";
    const Zt = pe("liner", Si.liner, m.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    Zt.rows = 6, Ot.append(
      ht("summary", "", "Words on the record (optional)"),
      Ct("Liner notes", `Up to ${Si.liner.toLocaleString()} characters. Paragraphs are kept.`, Zt)
    );
    for (const $ of m.tracks) {
      const _ = ht("textarea", "mst-in");
      _.maxLength = ef, _.rows = 2, _.value = m.songNotes[$] ?? "", _.dataset.k = `d-sn-${$}`, _.placeholder = "Its story, or a line of its words", _.oninput = () => {
        m.songNotes[$] = _.value;
      }, Ot.append(Ct(`${m.tracks.indexOf($) + 1}. ${((Wt = r == null ? void 0 : r.find((J) => J.id === $)) == null ? void 0 : Wt.title) ?? `#${$}`}`, "", _));
    }
    m.tracks.length || Ot.append(ht("small", "mst-hint", "Choose songs above to add a note to each.")), Ot.append(ht("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (m.liner || Object.values(m.songNotes).some(($) => $.trim())) && (Ot.open = !0), z.append(Ot);
    const ze = ht("label", "mst-check"), re = ht("input");
    re.type = "checkbox", re.checked = m.human, re.dataset.k = "d-human", re.onchange = () => {
      m.human = re.checked;
    }, ze.append(re, document.createTextNode(" This music is human made")), z.append(Ct("Human made", `${nf[rf]} Signed with the edition, shown in the shop, and fixed for good.`, ze));
    const Se = ht("label", "mst-check"), ue = ht("input");
    ue.type = "checkbox", ue.checked = m.inShop, ue.dataset.k = "d-shop", ue.onchange = () => {
      m.inShop = ue.checked;
    }, Se.append(ue, document.createTextNode(" List it in the Xtrata record shop")), z.append(Ct("Start", "", Yt("start", [["on-sale", "On sale"], ["paused", "Paused"]])), Se);
    const ce = ht("div", "mst-acts"), le = mn("mst-go", "Check edition", () => void zt(), "check");
    return le.disabled = !!U, ce.append(le, mn("mst-ghost", "Cancel", () => {
      v = "closed", A = "", G();
    })), z.append(ce), z;
  }
  function mt() {
    const z = JSON.stringify([st, n, !!r, i, c]);
    if (z === et && t.childElementCount) return;
    et = z;
    const k = document.activeElement, D = k && t.contains(k) ? k.dataset.k : void 0, H = k instanceof HTMLInputElement || k instanceof HTMLTextAreaElement ? [k.selectionStart, k.selectionEnd] : null, W = [...t.querySelectorAll("details[data-k]")].filter((ct) => ct.open).map((ct) => ct.dataset.k), Z = [];
    if (Z.push(ht("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const ct = ht("p", "mst-warn", "Your masters could not be read just now. ");
      ct.append(mn("mst-again", "Try again", Y)), Z.push(ct);
    } else if (r) {
      const ct = ht("ol", "mst-songs");
      for (const nt of r) ct.append(it(nt));
      Z.push(ht("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), ct);
    }
    if (Z.push(ht("h3", "mst-h", "Your editions")), U && Z.push(ht("p", "mst-work", U)), A && Z.push(ht("p", "mst-warn", A)), j && !U && Z.push(ht("p", "mst-ok", j)), v !== "closed" && (r != null && r.length)) Z.push(yt());
    else if (r != null && r.length) {
      const ct = mn("mst-go mst-new", "Make an edition", () => {
        v = "form", j = "", A = "", (o === null || u) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((nt) => {
          o = Array.isArray(nt == null ? void 0 : nt.images) ? nt.images : [], u = !Array.isArray(nt == null ? void 0 : nt.images);
        }, () => {
          u = !0;
        }).finally(G), G();
      }, "new");
      e.signEdition || (ct.disabled = !0), Z.push(ct);
    }
    const St = (s ?? []).filter((ct) => ct.edition), At = (s ?? []).filter((ct) => !ct.edition);
    if (c && !s) Z.push(ht("p", "mst-warn", "Your editions could not be read just now."));
    else if (St.length) {
      const ct = ht("ol", "mst-eds");
      for (const nt of St) ct.append(Lt(nt));
      Z.push(ct);
    } else s && v === "closed" && Z.push(ht("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (At.length) {
      const ct = ht("ol", "mst-rels");
      for (const nt of At) ct.append(bt(nt));
      Z.push(ht("h3", "mst-h", "Earlier releases"), ct);
    }
    t.replaceChildren(...Z);
    for (const ct of W) {
      const nt = t.querySelector(`details[data-k="${ct}"]`);
      nt && (nt.open = !0);
    }
    if (D) {
      const ct = t.querySelector(`[data-k="${CSS.escape(D)}"]`);
      if (ct == null || ct.focus(), H && (ct instanceof HTMLInputElement || ct instanceof HTMLTextAreaElement))
        try {
          ct.setSelectionRange(H[0], H[1]);
        } catch {
        }
    }
  }
  function ge(z) {
    if (z !== n && (n = z, r = null, s = null, o = null, i = c = u = !1, d = -1 / 0, v = "closed", m = sf(), L = null, N = null, j = A = "", st++, t.replaceChildren()), !z) {
      x(!1);
      return;
    }
    !g && !U && e.now() - d > pN && B(z), x(!!(r != null && r.length)), r != null && r.length && mt();
  }
  return { render: ge };
}
const wN = [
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
function bN(t) {
  for (const [e, n] of wN) if (n.test(t)) return e;
  return null;
}
const D2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), F2 = (t) => /Android/.test(t);
function SN(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : D2(e) ? "x-safari-" + n.href : F2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const xN = (t) => D2(t) ? "Safari" : F2(t) ? "Chrome" : "your browser", va = "Xtrata Music player", vN = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function xm(t, e = (n) => n) {
  var o, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: va, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of s) {
    const u = t.standIn === a && vN.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${va} · ${e(a)}`,
      detail: u ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: va, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: va, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: va, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: va, detail: "Open on this device." });
    }
  return r;
}
const cf = "xtrata.radio.novice", j2 = "xtrata.radio.novice.previewed.v1", vm = 6 * 6e4;
function kN(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(cf, r), n = r;
    else {
      if (r === "0")
        return e.set(cf, null), { on: !1, preview: !1 };
      n = e.get(cf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const AN = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, km = (t) => AN.test(t ?? ""), EN = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, $N = {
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
}, IN = (t, e) => $N[t] ?? e;
function LN(t, e) {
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
const CN = "Make your player once, with Face ID or your fingerprint, and the music starts.", TN = "Checking your player…", bh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function R2(t) {
  try {
    const e = JSON.parse(t.get(j2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function NN(t, e) {
  const n = R2(t).filter((r) => r !== e);
  n.push(e), t.set(j2, JSON.stringify(n.slice(-50)));
}
function lf(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...bh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : bh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > vm ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > vm ? { ...t, phase: "done" } : t;
  }
}
const jl = (t) => t.phase === "open" || t.phase === "playing";
function BN(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const MN = [100, 250, 500, 1e3], _N = (t, e = ao) => BigInt(t) * Gn(e);
function PN(t, e = ao, n = 0n) {
  const r = es - t - n;
  return r > 0n ? Number(r / Gn(e)) : 0;
}
function HN(t, e = ao, n = 0n) {
  const r = t === void 0 ? 0 : PN(t, e, n);
  return MN.map((s) => ({ plays: s, stx: _N(s, e), fits: t !== void 0 && s <= r }));
}
const UN = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, ON = (t) => UN[t.unit](t.amount), An = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Zl = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function DN(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Zl(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Zl(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Zl(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function FN(t) {
  let e = null, n = 0, r = "stx";
  const s = (i) => {
    var a;
    if (i.some((u) => u.plays === n && u.fits)) return;
    const c = i.filter((u) => u.fits);
    n = ((a = c.find((u) => {
      var h;
      return u.plays === ((h = i[1]) == null ? void 0 : h.plays);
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
    const c = HN(i.balance, i.fee, i.incoming);
    s(c);
    const a = BN(i.switches);
    (b = a.find((v) => v.id === r)) != null && b.on || (r = "stx");
    const u = [], h = An("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", u.push(h), u.push(An("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Zl(i.playsLeft, "play", "plays")} left.`));
    const d = DN(i.done);
    if (d && u.push(An("p", "ppp-restock__done", d)), i.arriving)
      u.push(An("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      u.push(An("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      u.push(An("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = An("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const U of c) {
        const j = An("button", "ppp-restock__pack" + (U.plays === n ? " is-on" : ""));
        j.type = "button", j.disabled = !U.fits, j.setAttribute("aria-pressed", String(U.plays === n)), j.append(An("b", "", U.plays.toLocaleString()), An("span", "", "plays")), j.onclick = () => {
          n = U.plays, o();
        }, v.append(j);
      }
      u.push(v);
      const m = An("div", "ppp-restock__ways");
      m.setAttribute("role", "group"), m.setAttribute("aria-label", "How to pay");
      for (const U of a) {
        const j = An("button", "ppp-restock__way" + (U.id === r ? " is-on" : ""));
        j.type = "button", j.disabled = !U.on, j.setAttribute("aria-pressed", String(U.id === r)), j.append(An("b", "", U.label), An("span", "", U.on ? U.blurb : "Soon")), j.onclick = () => {
          r = U.id, o();
        }, m.append(j);
      }
      u.push(m);
      const L = c.find((U) => U.plays === n);
      if (L && r === "stx") {
        const U = An("div", "ppp-restock__pay"), j = ON({ unit: "microSTX", amount: L.stx }), A = An("p", "ppp-restock__amount");
        A.append("Send ", An("b", "", j), " to your player:"), U.append(A, An("p", "ppp-addr-full ppp-restock__addr", i.address));
        const N = An("div", "ppp-restock__row");
        N.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => ro(L.stx), "")), U.append(N), U.append(An("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), u.push(U);
      }
    }
    u.push(An("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = An("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => e == null ? void 0 : e.close(), u.push(g), e.replaceChildren(...u);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = An("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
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
const go = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), jN = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function RN(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: jN(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function zN(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = go(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function VN(t, e, n = "", r = 60) {
  const s = go(e).split(/\s+/).filter(Boolean), o = go(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = go(c.artist), u = go(c.title), h = String(c.id);
    if (o && a !== o) continue;
    let d = 0, g = !0;
    for (const b of s) {
      const v = b.replace(/^#/, "");
      if (u.includes(b)) d += u.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(v) && h === v) d += 0;
      else if (a.includes(b)) d += 2;
      else if (/^\d+$/.test(v) && h.startsWith(v)) d += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: c, rank: d });
  }
  return i.sort((c, a) => c.rank - a.rank || c.s.id - a.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const Or = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Am = 12, GN = 14, Em = (t) => [...t.trim()].length <= GN;
function XN(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Or("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Or("div", "hint"), u = Or("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), h = Or("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const d = Or("div", "likesTools");
  d.append(c), e.artistsMount ? (t.replaceChildren(d, a, h), e.artistsMount.replaceChildren(u)) : t.replaceChildren(d, a, u, h), c.oninput = () => {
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
        const N = Or("button", "find-back", "Back to My player");
        N.type = "button", N.onclick = () => e.leaveAlbum(), a.append(" ", N);
      }
      u.replaceChildren(), h.replaceChildren();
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
      const N = Or("button", "", "Try again");
      N.type = "button", N.onclick = () => {
        r = "idle", g();
      }, a.append(N), u.replaceChildren(), h.replaceChildren();
      return;
    }
    const m = zN(n), L = (N, P, tt, st = "", et = "") => {
      const G = Or("button", "find-chip" + (et ? " " + et : "") + (P ? " is-on" : ""), N);
      return G.type = "button", G.setAttribute("aria-pressed", String(P)), st && (G.title = st), G.onclick = tt, G;
    }, U = (N, P, tt = "") => L(P, go(N.name) === go(o), () => {
      var st;
      o = go(N.name) === go(o) ? "" : N.name, b(), o && e.artistsMount && ((st = t.scrollIntoView) == null || st.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${N.name}’s ${N.songs === 1 ? "song" : `${N.songs} songs`}`, tt);
    if (e.grid) {
      const N = m.filter((st) => Em(st.name)), P = m.filter((st) => !Em(st.name)), tt = i ? P : P.filter((st) => go(st.name) === go(o));
      u.replaceChildren(
        ...N.map((st) => U(st, st.name)),
        ...P.length ? [L(i ? "Fewer artists" : `${P.length} more ${P.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, b();
        }, "", "find-more")] : [],
        ...tt.map((st) => U(st, `${st.name} · ${st.songs}`, "find-chip--long"))
      );
    } else {
      const N = i ? m : m.slice(0, Am);
      u.replaceChildren(
        ...N.map((P) => U(P, `${P.name} · ${P.songs}`)),
        ...m.length > Am ? [L(i ? "Fewer artists" : `All ${m.length} artists`, !1, () => {
          i = !i, b();
        })] : []
      );
    }
    const j = VN(n, s, o), A = e.current();
    h.replaceChildren(...j.songs.map((N) => {
      var st, et;
      const P = Or("li", "lrow" + (N.id === A ? " now" : "")), tt = Or("button", "lt", N.title);
      if (tt.type = "button", tt.title = `Play “${N.title}”${N.artist ? ` by ${N.artist}` : ""}`, tt.onclick = () => e.play(N.id), (st = e.explicit) != null && st.call(e, N.id)) {
        const G = Or("span", "exp", "E");
        G.title = "Explicit lyrics: only plays when you choose it", tt.append(" ", G);
      }
      if ((et = e.liked) != null && et.call(e, N.id)) {
        const G = Or("span", "find-liked", "♥");
        G.title = "You like this song", G.setAttribute("role", "img"), G.setAttribute("aria-label", "Liked"), P.append(tt, G);
      } else P.append(tt);
      return P.append(Or("span", "find-by", `${N.artist ? N.artist + " · " : ""}#${N.id}`)), P;
    })), a.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${m.length.toLocaleString()} artists. Search, or pick an artist.` : j.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : j.total > j.songs.length ? `Showing ${j.songs.length} of ${j.total.toLocaleString()}. Type more to narrow it down.` : `${j.total} ${j.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: b };
}
function KN(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const $m = (t, e, n) => m2(b2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), YN = 317, qN = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, WN = 15 * 6e4, ZN = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function uf(t, e) {
  return t.standalone ? null : e ? "prompt" : ZN(t) ? "ios" : null;
}
const La = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function JN(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function QN(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Dr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, t7 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function e7(t, e, n = "safari") {
  const r = QN(n), s = Dr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", La.title);
  const o = Dr("div", "a2hs-card"), i = Dr("div", "a2hs-head"), c = Dr("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = Dr("div");
  a.append(Dr("h2", "", La.title), Dr("p", "", La.body)), i.append(c, a);
  const u = Dr("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const v = Dr("li");
    v.append(Dr("i", "", String(b + 1)), Dr("span", "", g)), u.append(v);
  });
  const h = Dr("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(t7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const d = Dr("button", "a2hs-close", La.close);
  return d.type = "button", d.onclick = e, o.append(i, u, d), s.append(o, h), s.onclick = (g) => {
    g.target === s && e();
  }, s;
}
function n7(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : uf(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", La.label), t.button.title = La.label, t.button.onclick = () => {
    var c;
    const i = uf(t.env(), !!e);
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
    i === "ios" && !n && (n = e7(t.icon, s, JN(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : uf(t.env(), !!e) };
}
const Im = document.getElementById("ppp");
Im && r7(Im);
function r7(t) {
  var Yp, qp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = AS(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const w = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), f = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${w.status}).`);
    return f;
  }, a = dC({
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
      const p = new Promise((ft, $t) => {
        i.addEventListener("load", () => ft(), { once: !0 }), setTimeout(() => $t(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const w = new gS({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set([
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
        "listening.forget"
      ]), X = (ft, $t) => f.has(ft) ? w.request(ft, $t) : Promise.race([
        w.request(ft, $t),
        new Promise((Nt, de) => setTimeout(() => de(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await X("listening.status"), { request: X };
    },
    chain: {
      verify: KL,
      balance: qL,
      account: YL,
      owner: WL,
      broadcast: ZL,
      transaction: JL,
      confirmedNonce: async (l) => {
        const p = await oi(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Dd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, w) => new Promise((f, X) => Ay({
      recipient: p,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Rl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ft) => f(ft.txId || ""),
      onCancel: () => X(new Error("Deposit cancelled. Nothing was sent.")),
      onError: X
    })),
    validate: QL,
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
    changed: () => xe(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, w;
      return m.funder(l, () => nC(l, oi), !!((w = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (l) => {
        var p;
        return gC((p = await c("/radio/listening-wallet/backup?player=" + encodeURIComponent(l))) == null ? void 0 : p.backup);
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
    history: (l, p) => sC(l, (w) => oi(w), p),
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
    nameOf: (l) => Pr(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), u = (l, p, w, f, X, ft) => new Promise(($t, Nt) => Ay({
    recipient: f,
    amount: X.toString(),
    memo: ft,
    stxAddress: w,
    network: new Rl(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (de) => $t(de.txId || ""),
    onCancel: () => Nt(new Error(p)),
    onError: Nt
  })), h = (l, p) => new Promise((w, f) => {
    const [X, ft] = p.split.contract.split(".");
    tL({
      contractAddress: X,
      contractName: ft,
      functionName: "send-many",
      functionArgs: OL({ ...p.split, memo: p.memo }),
      postConditionMode: ci.Deny,
      postConditions: [$I(l, Ga.Equal, BigInt(p.amount))],
      network: new Rl(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: ($t) => w($t.txId || ""),
      onCancel: () => f(new Error("Payment cancelled. Nothing was sent.")),
      onError: f
    });
  }), d = (l) => m.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, g = (l) => d(l) && l.canForget ? () => {
    b.start(l), xe(a.snapshot());
  } : null, b = YT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => d(l),
    who: (l) => Pe(l),
    changed: () => xe(a.snapshot()),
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
  }), v = () => ({ quick: !!m.incomingStarter(), ...b.claiming() ? { another: !0 } : {} }), m = fT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, w, f) => u("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, w, f),
    sign: (l, p) => Dd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => d(l),
    replaceOld: (l) => g(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, w, f) => {
      P.invalidate(), await a.albumArriving(l, p, w, f);
    } },
    who: (l) => Pe(l),
    changed: () => xe(a.snapshot()),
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
  }), L = (l) => {
    Promise.resolve(a.openAlbum(l)).then(() => {
      if (!Jc()) return;
      const p = a.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let U;
  const j = (l) => {
    l !== U && (U = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, A = document.getElementById("mastersBox"), N = A ? mN(A, {
    json: c,
    now: Date.now,
    changed: () => xe(a.snapshot()),
    signEdition: (l, p, w) => a.signEdition(l, p, w),
    signStatement: (l, p, w) => a.signEditionStatement(l, p, w),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, P = vT({
    json: c,
    open: L,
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
    changed: () => xe(a.snapshot()),
    archived: (l) => O.isArchived(l)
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
  }, st = kN(location.search, tt);
  st.on && (document.documentElement.dataset.novice = st.preview ? "preview" : "1");
  const et = (l) => st.on && l.solo, G = st.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), x = G ? document.getElementById("album") : null, B = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, Y = x ? sm(x, B) : null, O = KT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Dd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, w, f) => u("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, w, f),
    paySplit: h,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => a.canPayFromPlayer(),
      balance: () => a.ownBalance(),
      fee: (l) => a.purchaseFee(l),
      pay: async (l, p) => {
        const w = document.documentElement.getAttribute("data-tab") === "shop";
        w && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await a.payFromPlayer(l, p);
        } finally {
          w && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      P.invalidate(), xe(a.snapshot());
    },
    copies: (l, p) => {
      var w;
      return m.copies(l, p, ((w = a.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => Xe(l, !0),
    who: (l) => Pe(l),
    art: { song: (l, p) => p && po(String(l)) || Ml(String(l)), cover: (l) => ka(l) },
    audition: jT({
      changed: () => xe(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => xe(a.snapshot()),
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
  }), ot = WT({
    json: c,
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    record: () => {
      const l = a.snapshot().award;
      return (l == null ? void 0 : l.state) === "claimed" && l.holds === !0 && !l.sendTx && Number.isSafeInteger(l.inscription) ? l.inscription : null;
    },
    copies: () => O.all().filter((l) => Number.isSafeInteger(l.copy) && !!l.edition).map((l) => {
      var p, w;
      return { id: l.id, title: l.title, copy: l.copy, plays: !!((w = (p = l.edition) == null ? void 0 : p.terms) != null && w.plays) && l.edition.terms.plays !== "0" };
    }),
    sendInscription: (l, p) => a.sendInscription(l, p),
    sent: () => a.sentInscriptions(),
    signGive: (l, p, w) => a.signGive(l, p, w),
    gave: (l, p) => O.gave(l, p),
    returnTo: () => {
      const l = a.snapshot();
      return l.returnToKind === "chosen" ? l.returnTo : void 0;
    },
    linked: () => a.snapshot().linked,
    setReturnTo: (l) => a.setReturnAddress(l),
    busy: () => !!a.snapshot().busy,
    changed: () => xe(a.snapshot()),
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
  }), Q = x ? XT(x) : null, zt = "xtrata.radio.award.later.v1";
  let Ut = "ready", Ft = !1, T = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(zt) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), M = !1;
  const it = "xtrata.radio.tier.v1";
  let bt = (() => {
    const l = tt.get(it);
    return Bl(l) ? Ni(l) : null;
  })();
  const Lt = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Ct(l) {
    var X;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ft = null;
      try {
        ft = l.gift && !l.gift.player && l.gift.drop === "players" ? sT(BigInt(l.gift.amount)) : null;
      } catch {
        ft = null;
      }
      ((X = l.award) == null ? void 0 : X.state) === "claimed" && l.award.holds === !1 && (ft = null), ((ft == null ? void 0 : ft.id) ?? null) !== ((bt == null ? void 0 : bt.id) ?? null) && (bt = ft, tt.set(it, ft ? ft.id : null));
    }
    const p = document.documentElement;
    bt ? p.dataset.tier = bt.id : delete p.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let f = w.querySelector(".ppp-tier");
    if (!bt) {
      f == null || f.remove();
      return;
    }
    f || (f = F("span", "", "ppp-tier"), w.append(f)), f.dataset.tier = bt.id, f.textContent = `${bt.mark} ${bt.name.toUpperCase()} PLAYER`, f.title = `A ${bt.name} player from the Xtrata Music giveaway`;
  }
  const pe = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), Yt = document.getElementById("a2hs");
  Yt && n7({
    button: Yt,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: pe })
  });
  let yt = st.on ? YN : null, mt = !1, ge = 0, z = "";
  st.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : qN(l == null ? void 0 : l.song) ? l.song : yt;
    p !== yt && !mt && (yt = p, xe(a.snapshot()));
  }).catch(() => {
  });
  const k = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), D = (l) => {
    var f, X, ft;
    if (!mt || yt === null) return !1;
    if (Date.now() - ge > WN || l.step === "ready")
      return l.step !== "ready" && (mt = !1), !1;
    const p = (X = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : X.call(f), w = Number((ft = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ft.tokenId);
    return Date.now() - ge < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== yt ? (mt = !1, !1) : !0;
  };
  function H() {
    const l = window.XtrataRadio;
    if (!(yt === null || !(l != null && l.playToken))) {
      mt = !0, ge = Date.now(), a.holdFirstPlay(), xe(a.snapshot());
      try {
        l.playToken(yt);
      } catch {
        mt = !1;
      }
    }
  }
  const W = () => {
    var f, X;
    if (!mt || yt === null) return null;
    const l = (X = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : X.call(f), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === yt ? l.nowPlaying : null, w = ad.get(yt);
    return { title: (p == null ? void 0 : p.title) || (w == null ? void 0 : w.title) || "", artist: (p == null ? void 0 : p.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${yt}`, playing: !!(l != null && l.playing) };
  }, Z = st.on && x ? NT(x) : null, St = Date.now();
  let At = !1, ct = null, nt = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Ot = () => {
    nt = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    xe(a.snapshot());
  }, Zt = (l, p) => {
    var ft;
    if (!Z || p || nt) return null;
    if (!l.gate || l.step === "loading" || (At = !0), !At) return Date.now() - St < 1e4 ? "checking" : null;
    if (!et(l) || b.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return m.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((ft = l.gift) != null && ft.player), X = f && !l.entries.some(($t) => $t.kind === "play");
    return l.step === "fund" && X ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (ct === "landed" || ct === "arriving" && (X || mt)) ? "landed" : l.step === "loading" && ct !== "checking" ? ct : null;
  };
  let ze = !1;
  const re = (() => {
    try {
      return KN(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function Se(l, p, w = [], f) {
    if (!Z) return;
    const X = f !== void 0 ? f : Zt(l, p);
    if (ct = X, delete document.documentElement.dataset.noviceBoot, !X) {
      Z.render(null, p);
      return;
    }
    const ft = [...w];
    X === "arriving" && l.arrival && ft.push(Ko(l.arrival)), l.step === "unsupported" ? ft.push(F("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ft.push(F("p", l.error, "ppp-warn"));
    const $t = X === "gift" ? m.incomingStarter() : null;
    $t && (yt === null || re) && !ze && l.step === "intro" && !l.busy && !l.armed && !l.error && !Wr && (ze = !0, a.create({ quick: !0, ...b.claiming() ? { another: !0 } : {} })), Z.render({
      mode: X,
      status: ft,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !Wr,
      plays: $t ? $t.plays : X === "landed" ? l.playsLeft : null,
      from: ($t == null ? void 0 : $t.from) ?? null,
      tier: bt,
      mystery: Lt,
      spot: k,
      installed: pe,
      intro: $t && yt !== null && !re && l.step === "intro" ? { ready: !0 } : null,
      now: W(),
      albums: X === "landed" ? Dt.map((Nt) => ({ title: Nt.title, by: Nt.subtitle, cover: ka(Nt.cover), run: () => {
        Ot(), Xe(Nt, !0);
      } })) : [],
      claimNew: X === "back" ? d(l) : null,
      replaceOld: X === "back" ? g(l) : null,
      start: () => {
        $t && yt !== null && !re && H(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => le(),
      full: () => {
        var We, Ce, Qt;
        const Nt = window.XtrataRadio, de = X === "landed" && !((Ce = (We = Nt == null ? void 0 : Nt.getState) == null ? void 0 : We.call(Nt)) != null && Ce.playing);
        mt = !1, Ot(), de && ((Qt = Nt == null ? void 0 : Nt.playPause) == null || Qt.call(Nt));
      }
    });
  }
  Z && setTimeout(() => {
    At || xe(a.snapshot());
  }, 10100), jc(() => {
    (Z != null && Z.showing() || document.documentElement.dataset.asking || O.wantsArt()) && xe(a.snapshot());
  });
  const ce = FN({
    input: () => {
      var X, ft, $t, Nt;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (X = l.likeFunds) == null ? void 0 : X.balance };
      if (!p.address) return null;
      const w = l.slot === 0 ? l.entries : [], f = w.filter((de) => de.kind === "play" && de.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : _e(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ft = l.gate) == null ? void 0 : ft.limits.playFee) ?? "300"),
        address: p.address,
        switches: (($t = l.gate) == null ? void 0 : $t.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((de) => de.recipient)).size, likes: w.filter((de) => de.kind === "like" && de.status === "confirmed" && de.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Nt = l.likeFunds) != null && Nt.pending)
      };
    },
    copyButton: (l, p, w, f) => zr(l, p, w, f, () => {
      xe(a.snapshot());
    })
  }), le = () => {
    if (!a.snapshot().unproven) {
      ce.open();
      return;
    }
    a.prove().then((l) => {
      l && ce.open();
    });
  }, en = document.getElementById("albumList"), nn = en ? sm(en, B, { list: !0 }) : null, er = "xtrata.radio.album.last.v1", Wt = () => {
    try {
      const l = JSON.parse(localStorage.getItem(er) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let $ = "";
  const _ = (l) => {
    const p = JSON.stringify(l);
    if (p !== $) {
      $ = p;
      try {
        localStorage.setItem(er, p);
      } catch {
      }
    }
  };
  let J = null;
  window.XtrataRadioLikeHandler = (l) => {
    var w;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (w = a.snapshot().likeFunds) != null && w.album && (Nr = !0), Zr();
    const p = vr(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let at;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const wt = (l) => {
    var w, f;
    const p = window.XtrataRadioListeningIdentity();
    p !== at && (at = p, (f = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || f.call(w));
  };
  let Dt = [], _t = 0, se = !1, Xt = null;
  const ut = (l) => {
    var p, w;
    se || !((w = (p = l.gate) == null ? void 0 : p.gifts) != null && w.enabled) || Date.now() - _t < 6e4 || (_t = Date.now(), c("/radio/gift/featured").then((f) => {
      Dt = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((X) => X && typeof X.id == "string" && typeof X.title == "string" && Array.isArray(X.tracks) && X.tracks.length > 0).slice(0, 6), se = !0, Dt.length && xe(a.snapshot());
    }).catch(() => {
    }));
  }, Ve = (l) => {
    var p;
    return Xt && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? Xt : null;
  }, Xe = (l, p = !1) => {
    var f, X;
    Xt = l, xe(a.snapshot());
    const w = l && p ? Lr(l)[0] : null;
    w && ((X = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || X.call(f, w.id));
  }, Qe = /* @__PURE__ */ new Map(), E = () => {
    var de, We, Ce, Qt, Ke, Gt, je, ae, Cn;
    const l = a.snapshot(), p = [], w = /* @__PURE__ */ new Set(), f = (Jt) => Lr(Jt).map((He) => ({ id: He.id, title: He.title })), X = (Jt) => {
      var ms, lo;
      const He = (ms = Jt == null ? void 0 : Jt.edition) == null ? void 0 : ms.content, Tn = typeof ((lo = He == null ? void 0 : He.notes) == null ? void 0 : lo.liner) == "string" && He.notes.liner ? He.notes.liner : "", zn = Array.isArray(He == null ? void 0 : He.songNotes) ? He.songNotes.filter((Vt) => Number.isSafeInteger(Vt == null ? void 0 : Vt.id) && typeof (Vt == null ? void 0 : Vt.note) == "string") : [];
      return { ...Tn ? { liner: Tn } : {}, ...zn.length ? { songNotes: Object.fromEntries(zn.map((Vt) => [Vt.id, Vt.note])) } : {} };
    };
    Qe.clear();
    const ft = l.slot === 0 && !((de = l.gift) != null && de.player);
    for (const Jt of Dt)
      w.add(Jt.id), Qe.set(Jt.id, Jt), p.push({ key: "f:" + Jt.id, id: Jt.id, title: Jt.title, by: Jt.subtitle, format: "cd", songs: f(Jt), removable: !1, archived: O.isArchived(Jt.id), playing: ft && (Xt == null ? void 0 : Xt.id) === Jt.id });
    const $t = new Set(P.all().map((Jt) => {
      var He;
      return (He = Jt.player) == null ? void 0 : He.id;
    }).filter(Boolean)), Nt = new Map(O.all().map((Jt) => [Jt.id, Jt]));
    for (const Jt of O.all()) {
      if (w.has(Jt.id) || $t.has(Jt.id)) continue;
      w.add(Jt.id), Qe.set(Jt.id, Jt);
      const He = (Ce = (We = Jt.edition) == null ? void 0 : We.content) == null ? void 0 : Ce.size;
      p.push({
        key: "r:" + Jt.id,
        id: Jt.id,
        title: Jt.title,
        by: Jt.subtitle || Pe(Jt.artist),
        format: ((Ke = (Qt = Jt.edition) == null ? void 0 : Qt.content) == null ? void 0 : Ke.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(Jt),
        ...X(Jt),
        ...Jt.copy ? { copy: He ? `No. ${Jt.copy} of ${He.toLocaleString()}` : `No. ${Jt.copy}` } : {},
        removable: !0,
        archived: O.isArchived(Jt.id),
        playing: ft && (Xt == null ? void 0 : Xt.id) === Jt.id
      });
    }
    for (const Jt of P.all()) {
      const He = Jt.player;
      if (!He) continue;
      Qe.set("s:" + Jt.slot, He);
      const Tn = Nt.get(He.id), zn = (je = (Gt = Tn == null ? void 0 : Tn.edition) == null ? void 0 : Gt.content) == null ? void 0 : je.size;
      p.push({
        key: "s:" + Jt.slot,
        id: He.id,
        title: He.title,
        by: He.subtitle,
        format: ((Cn = (ae = Tn == null ? void 0 : Tn.edition) == null ? void 0 : ae.content) == null ? void 0 : Cn.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(He),
        ...X(Tn),
        ...Tn != null && Tn.copy ? { copy: zn ? `No. ${Tn.copy} of ${zn.toLocaleString()}` : `No. ${Tn.copy}` } : {},
        removable: !1,
        archived: O.isArchived(He.id),
        playing: l.slot === Jt.slot
      });
    }
    return p;
  }, K = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), rt = (l) => {
    var p, w;
    l && ((w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l));
  }, q = O2({
    albums: E,
    songArt: (l) => po(String(l)) || Ml(String(l)) || "",
    now: () => {
      var w, f, X;
      const l = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w), p = Number((X = l == null ? void 0 : l.nowPlaying) == null ? void 0 : X.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var f;
      const p = Qe.get(l.key.startsWith("s:") ? l.key : l.id), w = p ? (f = Lr(p)[0]) == null ? void 0 : f.id : void 0;
      return (p == null ? void 0 : p.cover) != null && ka(p.cover) || ((p == null ? void 0 : p.cover) != null ? po(String(p.cover)) : "") || (w ? po(String(w)) : "");
    },
    play: (l, p) => {
      const w = a.snapshot();
      if (l.key.startsWith("s:")) {
        const ft = Number(l.key.slice(2));
        if (w.slot === ft) {
          rt(p), K();
          return;
        }
        Promise.resolve(a.openAlbum(ft)).then(() => {
          const $t = a.snapshot();
          if ($t.slot !== ft || $t.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => rt(p), 300), K();
        });
        return;
      }
      const f = Qe.get(l.id);
      if (!f) return;
      const X = () => {
        if (l.playing && !p) {
          K();
          return;
        }
        Xe(f, !p), rt(p), K();
      };
      w.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && X();
      }) : X();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : Xe(null);
    },
    archive: (l, p) => void O.putAway(l.id, p),
    remove: (l) => void O.removeAlbum(l.id),
    note: () => O.note(),
    busy: () => O.busy()
  }), lt = document.getElementById("shopBox"), gt = () => document.documentElement.getAttribute("data-tab");
  let qt = !1;
  const jt = lt ? cN({
    json: c,
    who: (l) => Pe(l),
    coverArt: (l) => {
      var w;
      const p = (w = Lr(l)[0]) == null ? void 0 : w.id;
      return l.cover != null && ka(l.cover) || (l.cover != null ? po(String(l.cover)) : "") || (p ? po(String(p)) : "");
    },
    songArt: (l) => po(String(l)) || Ml(String(l)) || "",
    now: () => {
      var w, f, X;
      const l = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w), p = Number((X = l == null ? void 0 : l.nowPlaying) == null ? void 0 : X.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    playing: (l) => {
      var w;
      const p = a.snapshot();
      return p.slot === 0 && !((w = p.gift) != null && w.player) && (Xt == null ? void 0 : Xt.id) === l.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (l, p) => {
      const w = () => {
        if (!p && (Xt == null ? void 0 : Xt.id) === l.id) {
          K();
          return;
        }
        Xe(l, !p), rt(p);
      };
      a.snapshot().slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && w();
      }) : w();
    },
    stop: () => Xe(null),
    buyBox: (l) => O.buyBox(l),
    buyState: () => O.buyState(),
    owned: (l) => O.owned(l),
    changed: () => xe(a.snapshot()),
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
    if (!jt || !lt) return;
    const l = jt.render(gt() === "shop");
    lt.firstChild !== l && lt.replaceChildren(l), jt.wants() && gt() !== "shop" && !qt && (qt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => xe(a.snapshot())), jt && ((Yp = document.querySelector("#tabs [data-t=shop]")) == null || Yp.removeAttribute("hidden"));
  let ie = bh(), ye = null;
  const Be = (l) => {
    const p = st.preview && !Wr && l.step === "intro" ? m.incomingAlbum() : null;
    return p ? (ie = lf(ie, { kind: "offer", album: p.player.id, already: R2(tt).includes(p.player.id) }), jl(ie) ? p.player : null) : (ie = lf(ie, { kind: "withdraw" }), null);
  }, De = (l) => {
    const p = ie.phase;
    ie = lf(ie, l), ie.phase !== p && (ie.album && (ie.phase === "playing" || ie.phase === "done") && NN(tt, ie.album), xe(a.snapshot()));
  };
  setInterval(() => {
    ie.phase === "playing" && De({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Oe = "", yn, Ln = !1, jn = !1, pn;
  const zo = (l, p) => {
    var Jt, He, Tn, zn, ms, lo, Vt, Ze, rn, sr;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const f = p.depositPending && l.step === "fund" && ((Jt = l.giftStop) == null ? void 0 : Jt.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, X = ye, ft = D(l), $t = f ? et(l) ? IN(f.reason, f.text) : f.text : null, Nt = X || ft ? null : $t ?? (e && (!((He = l.gate) != null && He.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), de = l.slot === 0 && !((Tn = l.gift) != null && Tn.player) && !l.entries.some((ws) => ws.kind === "play"), We = !!Z && !nt && et(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && de), Ce = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || We, Qt = !!Nt && !Ce, Ke = Qt ? null : Nt;
    Qt !== pn && ((zn = w.setSample) == null || zn.call(w, Qt), pn = Qt), Ke && Ke !== yn && (w.setGiftStop(Ke), yn = Ke);
    const Gt = l.step === "off" || l.step === "elsewhere" ? null : ((ms = l.gift) == null ? void 0 : ms.player) ?? X ?? Ve(l) ?? null, je = Gt ? Gt.id + ":" + Gt.cover + ":" + Gt.tracks.map((ws) => ws.id).join(",") : "";
    je !== Oe && (w.setGiftPlayer(Gt ? { id: Gt.id, title: Gt.title, subtitle: Gt.subtitle, tracks: Lr(Gt).map((ws) => ws.id), hidden: ((lo = BL(Gt)) == null ? void 0 : lo.id) ?? null, cover: Gt.cover } : null), Oe = je), Ke !== yn && (w.setGiftStop(Ke), yn = Ke);
    const ae = !ft && (f == null ? void 0 : f.reason) === "arriving";
    ae !== jn && ((Vt = w.setGiftWait) == null || Vt.call(w, ae), jn = ae);
    const Cn = !!Gt && (!!X || !!((Ze = l.albumLock) != null && Ze.locked));
    Cn !== Ln && ((rn = w.setGiftLock) == null || rn.call(w, Cn), Ln = Cn), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((sr = w.forgetWallets) == null || sr.call(w));
  };
  let Nr = !1;
  const di = /* @__PURE__ */ new Map(), Br = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let w = di.get(l.listening);
    return w === void 0 && (w = Date.now(), di.set(l.listening, w)), Date.now() - w < Eu ? w : null;
  }, rc = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && di.has(l.listening), xr = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", _e = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > En ? Number((l - En) / p) : 0;
  }, xn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), ra = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Mr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, F = (l, p = "", w = "") => {
    const f = document.createElement(l);
    return p && (f.textContent = p), w && (f.className = w), f;
  }, ne = (l, p, w = "") => {
    const f = F("button", l, w);
    return f.type = "button", f.onclick = p, f;
  }, Fe = (l, p) => {
    const w = F("a", l);
    return w.href = p, w.target = "_blank", w.rel = "noopener", w;
  }, Un = 6, ls = 20;
  let qr = !1, oa = !1;
  const oc = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  jc(() => {
    oa && xe(a.snapshot());
  });
  let sa = null, fi = location.hash === "#give";
  fi && history.replaceState(null, "", location.pathname + location.search);
  let us = !1;
  const _r = qC((l) => YC({ address: l, network: "mainnet" }), () => xe(a.snapshot())), Pr = (l) => _r.get(l), Wr = bN(navigator.userAgent), sc = (l, p) => {
    const w = navigator.userAgent, f = xN(w), X = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ft = [F("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${st.on ? "player" : "listening wallet"}${p ? st.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], $t = F("div", "", "ppp-open-row"), Nt = SN(X, w);
    if (Nt) {
      const de = F("a", `Open in ${f}`, "primary ppp-open-in");
      de.href = Nt, de.dataset.homeAction = "radio:open-in-browser", $t.append(de);
    }
    return $t.append(zr("copy-page-link", "Copy link", () => X, Nt ? "" : "primary", () => xe(a.snapshot()))), ft.push($t, F("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), ft;
  }, Pe = (l) => Pr(l) ?? xr(l), ia = (l) => l.slice(0, 2).map(Pe).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), hi = /* @__PURE__ */ new Map();
  let pi = !1;
  const ds = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Zr = () => {
    pi || (pi = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const w = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(w) && hi.set(w, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      xe(a.snapshot());
    }).catch(() => {
      pi = !1;
    }));
  }, vr = (l, p) => {
    const w = hi.get(l), f = Ky(l, [w == null ? void 0 : w.title, p == null ? void 0 : p.title].find((ft) => !ds(ft)) || ""), X = Gy(l, (w == null ? void 0 : w.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: f, artist: X };
  }, xo = (l) => {
    const { title: p, artist: w } = vr(l.song, l);
    return p ? `“${p}”${w ? ` — ${w}` : ""}` : `Song #${l.song}${w ? ` — ${w}` : ""}`;
  }, vo = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Jr = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function gi(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function On(l, p, w = "", f) {
    const X = F("dt", l), ft = F("dd", p, w);
    return f && ft.append(" ", f), [X, ft];
  }
  const hr = document.getElementById("ppp-top"), Vo = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, ko = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, aa = () => {
    var p, w;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      ko();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((w = l.giftStop) == null ? void 0 : w.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      le();
      return;
    }
    Vo();
  };
  hr && (hr.onclick = aa);
  const Go = (l, p, w, f = "") => l.standIn && !l.mainConnected ? ne(`Connect ${Pe(l.standIn)} to add STX`, ko, f) : ne(p, w, f), yi = (l) => {
    a.useLinked(l).then(() => Vo());
  };
  let cn = null;
  const Qr = () => {
    const l = xm(a.snapshot(), Pe);
    return l.length ? cn || (cn = new Promise((p) => {
      var Ce;
      const w = F("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const X = (Qt) => {
        f = Qt, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), cn = null, p(f);
      }), w.addEventListener("click", (Qt) => {
        Qt.target === w && X(null);
      });
      const ft = (Qt, Ke, Gt, je, ae = !1) => {
        const Cn = F("button", "", "ppp-connect__opt " + Gt);
        return Cn.type = "button", Cn.disabled = ae, Cn.onclick = je, Cn.append(F("b", Qt), F("span", Ke)), Cn;
      }, $t = F("h2", "Connect to Xtrata Music", "ppp-connect__title");
      $t.id = "ppp-connect-title";
      const Nt = l.map((Qt) => ft(Qt.label, Qt.detail, "is-music", () => {
        if (X("music"), Qt.action === "linked" && Qt.main) {
          yi(Qt.main);
          return;
        }
        const Ke = xm(a.snapshot(), Pe).find((Gt) => Gt.action !== "linked");
        (Ke == null ? void 0 : Ke.action) === "create" ? a.create() : (Ke == null ? void 0 : Ke.action) === "unlock" && a.unlock(), Vo();
      }, !!Qt.disabled)), de = ft("Xverse or Leather", "If you already use one.", "is-stacks", () => X("stacks")), We = ne("Cancel", () => X(null), "quiet ppp-connect__cancel");
      w.append($t, ...Nt, de, We), document.body.appendChild(w), w.showModal(), (Ce = Nt.find((Qt) => !Qt.disabled)) == null || Ce.focus();
    }), cn) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = Qr;
  const Xn = document.getElementById("playerId");
  let co = 0, Xo = "";
  Xn && (Xn.onclick = async () => {
    const l = Xn.dataset.address;
    if (!l) return;
    const p = await H2(l);
    co = Date.now(), Xn.classList.toggle("is-copied", p), Xn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - co >= 1400 && (Xn.classList.remove("is-copied"), Xo = "", fs(a.snapshot()));
    }, 1500);
  });
  function fs(l) {
    if (!Xn) return;
    const p = mm(l);
    if (Xn.hidden = !p, !p) {
      delete Xn.dataset.address, Xo = "";
      return;
    }
    if (Date.now() - co < 1400) return;
    const w = Pr(p), f = w ? uN(w) : lN(p);
    if (f + p === Xo) return;
    Xo = f + p, Xn.dataset.address = p, Xn.classList.toggle("is-name", !!w), Xn.querySelector(".who-t").textContent = f;
    const X = `Your player${w ? ` · ${w}` : ""} · ${p}. Tap to copy the address.`;
    Xn.title = X, Xn.setAttribute("aria-label", X);
  }
  function hs(l) {
    if (fs(l), !hr) return;
    const p = (X, ft, $t) => {
      hr.hidden = !1, hr.className = "ppp-top" + (ft ? " is-" + ft : ""), hr.replaceChildren(F("span", "", "dot"), document.createTextNode(X)), hr.title = $t;
    }, w = (X) => {
      p("", "on", "Every play counts for the song’s owner");
      const ft = F("span");
      ft.append(`${X.toLocaleString()} plays`, F("span", " left", "ppp-top-left")), hr.append(ft);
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
        return p(`Connect ${Pe(l.linked)}`, "warn", `This device's listening wallet belongs to ${Pe(l.linked)}. Connect that wallet to pay artists or like songs.`);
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
  const Rn = document.getElementById("pppNudge"), mi = document.getElementById("onair");
  (qp = Rn == null ? void 0 : Rn.querySelector("button")) == null || qp.addEventListener("click", () => aa());
  const ps = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, ic = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, Ao = document.getElementById("claimCard");
  let gs = !1, Eo = 0, S = 0;
  function C(l) {
    if (!Ao) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !gs && (gs = !0, c("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (Eo = f.free, S = f.total, C(a.snapshot()));
    }).catch(() => {
    })), Ao.hidden = !(p && Eo > 0);
    const w = Ao.querySelector(".claim-n");
    w && Eo > 0 && (w.textContent = `${Eo.toLocaleString()} of ${S.toLocaleString()} left`);
  }
  const y = document.getElementById("youStatus");
  function I(l) {
    if (!y || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    y.dataset.on = w ? "1" : "0";
    const X = y.querySelector("b"), ft = y.querySelector(".you-status__t > span");
    !X || !ft || (X.textContent = w ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", ft.textContent = w ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function V(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, X = l.step === "elsewhere" && !e, ft = w || f || X ? "" : ps[l.step] ?? "", $t = w ? "on" : X ? "free" : ft ? "off" : "";
    $t ? document.documentElement.dataset.ppp = $t : delete document.documentElement.dataset.ppp, mi && (mi.hidden = !$t || $t === "free", mi.querySelector(".onair-sub").textContent = w ? `${p.toLocaleString()} plays left` : "Plays off"), Rn && (Rn.hidden = $t !== "off" && $t !== "free", Rn.classList.toggle("is-free", $t === "free"), $t === "free" ? (Rn.querySelector(".nudge-t").textContent = "You’re on the free player", Rn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Rn.querySelector("button").textContent = "Get a player") : $t === "off" && (Rn.querySelector(".nudge-t").textContent = ft, Rn.querySelector(".nudge-s").textContent = et(l) && l.step === "intro" ? CN : "Until then you hear the first 30 seconds of each song.", Rn.querySelector("button").textContent = ic[l.step] ?? "Start"));
  }
  let R = "";
  function kt(l) {
    var ft;
    let p = t.querySelector(".ppp-move");
    if (!p) {
      const $t = t.querySelector(".ppp-wallets");
      if (!$t) return;
      p = document.createElement("details"), p.className = "ppp-fold ppp-move", p.append(F("summary", "⇄ Move to another player"), F("div", "", "ppp-move-body")), $t.after(p);
    }
    p.ontoggle ?? (p.ontoggle = () => xe(a.snapshot()));
    const w = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (p.hidden = !w, !w) return;
    const f = p.querySelector(".ppp-move-body"), X = ot.body(p.open);
    f.contains(document.activeElement) && ((ft = document.activeElement) == null ? void 0 : ft.tagName) === "INPUT" || f.replaceChildren(...X ?? []);
  }
  function dt(l) {
    const p = F("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(F("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(F("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = F("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = R, w.oninput = () => {
      R = w.value;
    };
    const f = ne(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(w.value), R = "";
    }, "tiny");
    return p.append(w, " ", f), l.returnToKind === "chosen" && p.append(" ", ne("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const Pt = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function Rt() {
    const l = F("p", Pt + " ", "ppp-mute");
    return l.append(Fe("Xverse", "https://www.xverse.app/download"), " · ", Fe("Leather", "https://leather.io/install-extension")), l;
  }
  let me = "";
  const we = (l) => {
    const p = document.documentElement, w = l.solo && !l.main ? l.listening ? xr(l.listening) : "new" : "", f = mC() ? "1" : "", X = l.standIn && !l.mainConnected ? Pe(l.standIn) : "";
    `${w}|${f}|${X}` !== me && (me = `${w}|${f}|${X}`, w ? p.dataset.pppSolo = w : delete p.dataset.pppSolo, X ? p.dataset.pppAs = X : delete p.dataset.pppAs, f ? p.dataset.pppWalletInstalled = f : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => xe(a.snapshot()), l);
  function vn(l, p = "") {
    const w = F("div", "", "ppp-topup"), f = gn(l);
    w.append(F("span", "Add plays from My player: ", "ppp-mute"));
    for (const X of Wl) {
      const ft = ne(`+${X.toLocaleString()}`, () => void a.topUpAlbum(X), p);
      ft.disabled = f === void 0 || f < X || l.depositPending || !!l.busy, w.append(ft);
    }
    return f !== void 0 && f < Wl[0] && w.append(F("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const gn = (l) => {
    var f;
    const p = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (p === void 0 || !l.playCost) return;
    const w = p - En - 6000n;
    return w > 0n ? Number(w / l.playCost) : 0;
  };
  function Hr(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Nr = !1), p.low && !Nr) return [];
    const w = F("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const X = F("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && X.append(Fe("View", Mr(p.txid))), w.append(X), [w];
    }
    w.append(F("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(F("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(F("p", p.address, "ppp-addr-full"));
    const f = F("div", "", "ppp-open-row");
    if (f.append(zr("copy-likes-address", "Copy address", () => p.address, "primary", () => xe(a.snapshot()))), p.main && !l.solo) {
      const X = es - (p.balance ?? 0n);
      X > 0n && f.append(Go(l, `Pay ${ro(X)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return w.append(f), w.append(F("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const Ko = (l) => {
    const p = F("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const w = F("p", "", "ppp-wait-t"), f = F("div", "", "ppp-wait-track");
    return f.append(F("div", "", "ppp-wait-fill")), p.append(w, f), Yo(p), p;
  };
  function Yo(l) {
    const p = Number(l.dataset.since), w = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - p), X = l.querySelector(".ppp-wait-fill"), ft = l.querySelector(".ppp-wait-t");
    if (f < w) {
      const $t = Math.ceil((w - f) / 1e3);
      X.style.width = Math.max(4, Math.min(95, f / w * 100)).toFixed(0) + "%", ft.textContent = `Loading your plays · ${$t}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / w * 100)));
    } else
      X.style.width = "", ft.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let ca = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      ca = 0;
      return;
    }
    l.forEach(Yo), ++ca % 10 === 0 && xe(a.snapshot());
  }, 1e3);
  let ac = null;
  function V2(l) {
    if (l.step === "loading" && ac !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!m.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    w !== ac && (ac = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function xe(l) {
    var n0, r0, o0, s0, i0, a0, c0, l0, u0, d0, f0, h0, p0, g0, y0, m0, w0;
    if (O.sync(), J && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const pt = J;
      J = null, l.root === pt.root && l.slot !== pt.slot && a.openAlbum(pt.slot);
    }
    const p = m.inProgress(l), w = Br(l), f = p && l.step === "fund" ? { ...l, depositPending: !0 } : w !== null ? { ...l, depositPending: !0, arrival: { since: w, graceMs: Eu } } : l, X = f.error === $u;
    if (wt(), ut(l), Ct(l), ye = Be(l), zo(l, f), V2(f), we(f), !p && m.inProgress(l)) return;
    if (hs(f), N == null || N.render(mm(f)), oe(), V(f), C(f), I(f), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? st.on ? TN : "Checking your listening wallet…" : st.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = f.step === "off", t.hidden) {
      Se(f, !1);
      return;
    }
    const [ft, $t] = gi(f), Nt = s(".ppp-state");
    Nt.textContent = ft, Nt.className = "ppp-state" + ($t ? " ppp-state--" + $t : ""), Nt.hidden = !ft;
    const de = !!f.busy || f.armed, We = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (de || !["intro", "loading"].includes(f.step));
    o.hidden = !We, o.classList.toggle("ppp-frame--rest", !de && !us);
    const Ce = s(".ppp-frame-label");
    Ce.hidden = !0;
    const Qt = fC(f) ?? sa;
    sa = Qt;
    const Ke = "xtrata.radio.ppp.heard.v1", Gt = (() => {
      try {
        return localStorage.getItem(Ke) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Gt && f.entries.some((pt) => pt.kind === "play"))
      try {
        localStorage.setItem(Ke, "1");
      } catch {
      }
    const je = Gt || f.slot > 0 && ((((n0 = f.likeFunds) == null ? void 0 : n0.balance) ?? 0n) > 0n || P.count() > 1), ae = et(f), Cn = !ae && pC({ ...f, heard: je }, Qt);
    s(".ppp-badge").hidden = !Cn;
    const Jt = s(".ppp-steps"), He = s(".ppp-stage");
    Jt.hidden = He.hidden = !Cn, Qt && Cn && (Jt.replaceChildren(...yh(f.solo).map((pt, Mt) => {
      const fe = F("li", "", Mt < Qt.at ? "done" : Mt === Qt.at ? Qt.blocked ? "now blocked" : "now" : "");
      return fe.append(F("span", Mt < Qt.at ? "✓" : String(Mt + 1), "n"), pt), Mt === Qt.at && fe.setAttribute("aria-current", "step"), fe;
    })), He.textContent = Qt.caption, He.className = "ppp-stage " + (Qt.at >= yh(f.solo).length ? "ppp-ok" : Qt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Tn = s(".ppp-facts"), zn = [];
    f.main && ((r0 = f.gate) != null && r0.here) && !f.solo && zn.push(...On("Your wallet", Pe(f.main), "ppp-addr-short"));
    const ms = () => {
      if (!f.listening) return;
      const pt = zr("copy-listening", "Copy", () => f.listening || "", "tiny", () => xe(a.snapshot()));
      zn.push(...On(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", xr(f.listening), "ppp-addr-short", pt));
    };
    if (f.linked || ms(), f.listening && f.step !== "intro")
      if (f.linked)
        zn.push(...On("Credited to", `${Pe(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), ms();
      else if (f.solo) {
        f.creditedTo && zn.push(...On("Credited to", `${Pe(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const pt = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${Pe(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        zn.push(...On("Returns go to", f.gift ? pt : f.returnTo && !Pr(f.returnTo) ? pt.replace(xr(f.returnTo), f.returnTo) : pt, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else zn.push(...On("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((o0 = f.gate) != null && o0.here)) {
      const pt = f.linkedListening.map((Mt) => xr(Mt) + (Mt === f.listening ? " (this one)" : "")).join(", ");
      zn.push(...On(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", pt, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const pt = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      zn.push(...On("Balance", `${ro(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, pt));
    }
    const lo = f.entries.find((pt) => pt.kind === "play");
    lo && Zr(), lo && zn.push(...On("Last paid song", `${xo(lo)} → ${Pe(lo.recipient)}`, vo[lo.status] || "")), Tn.replaceChildren(...zn), Tn.hidden = !zn.length;
    const Vt = [], Ze = [], rn = [], sr = [], ws = Gn(BigInt(((s0 = f.gate) == null ? void 0 : s0.limits.playFee) ?? "300")), Wp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${ro(vu)} STX to the song holder, plus a ${ro(ws - vu)} STX network fee.`, Zp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (Vt.push(F("p", "Pay artists as you listen.")), (i0 = f.gate) != null && i0.radioUrl) {
          const Mt = F("p");
          Mt.append(Fe("Open the pay-per-play radio →", f.gate.radioUrl)), Vt.push(Mt);
        }
        Ze.push(F("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const Mt = [f.linked, ...f.others];
          Vt.push(F("p", Mt.length > 1 ? `This device has listening wallets for ${ia(Mt)}.` : `This device has a listening wallet for ${Pe(f.linked)}.`)), Ze.push(F("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Mt.slice(0, 3).forEach((fe, dn) => rn.push(ne(`Open ${Pe(fe)}`, () => yi(fe), dn === 0 ? "primary" : "")));
        } else
          Vt.push(F("p", "Connect your wallet to pay artists as you listen.")), Ze.push(F("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Vt.push(F("p", `This device's listening wallet belongs to ${Pe(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Ze.push(F("p", `You are connected as ${Pe(f.main)}. Switch to the linked wallet to continue listening.`)), Ze.push(F("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), rn.push(ne("Switch wallet", ko, "primary"));
        break;
      case "not-invited":
        Vt.push(F("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Vt.push(F("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Vt.push(F("p", "Every play counts for the song’s owner, on-chain.")), Ze.push(F("p", Wp)), Ze.push(F("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Ze.push(F("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (Vt.push(F("p", `This device already has a listening wallet for ${ia(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Ze.push(F("p", `Otherwise, set up a new listening wallet for ${Pe(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && Ze.push(F("p", `This is the listening wallet for ${Pe(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && Ze.push(F("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const pt = m.liveGift();
        rn.push(ne(pt ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${Pe(f.main)}` : "Start listening", () => void a.create(b.claiming() ? { another: !0 } : void 0), "primary")), !pt && !f.solo && f.main && f.others.length && rn.push(ne("Switch wallet", ko)), !pt && f.solo && rn.push(ne("I have a Stacks wallet", ko)), rn.push(ne("I already have a listening wallet", () => void a.unlock(!0))), pt && rn.push(ne("Not now", () => m.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (Vt.push(F("p", "Locked.", "ppp-mute")), rn.push(ne("Unlock", () => void a.unlock(), "primary"))), f.standIn ? sr.push(ne("Use a different listening wallet", () => void Qr().then((Mt) => {
          Mt === "stacks" && ko();
        }), "quiet")) : sr.push(ne("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        Vt.push(F("p", `Link to ${Pe(f.main)} · free`)), Ze.push(F("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Ze.push(F("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), rn.push(ne(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        Vt.push(F("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && Vt.push(Ko(f.arrival)) : rc(f) ? Vt.push(F("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (a0 = f.gift) != null && a0.player ? Vt.push(F("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? Vt.push(F("p", "No plays left · add plays to keep counting", "ppp-bad")) : Vt.push(F("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / ws)).toLocaleString()} plays`)), f.entries.length && Ze.push(F("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && Ze.push(F("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? Ze.push(F("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? Ze.push(F("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (Ze.push(F("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Ze.push(F("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && rn.push(zr("copy-address", "Copy my address", () => f.listening || "", "primary", () => xe(a.snapshot())))) : Ze.push(F("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const Mt = F("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Mt.append(Fe("View", Mr(f.depositTxid))), Vt.push(Mt);
        } else f.allowance > 0n && !f.solo && !f.depositPending && rn.push(Go(f, `Deposit ${ro(f.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        f.phrase ? (Vt.push(F("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), Vt.push(F("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), rn.push(ne("Back up my player · 24 words", () => void a.backup(), "primary"))) : (Vt.push(F("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), Vt.push(F("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), f.solo && !f.returnTo && (Vt.push(F("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Vt.push(dt(f))), (!f.solo || f.returnTo) && rn.push(ne("Return excess", () => void a.returnFunds("excess"), f.phrase ? "" : "primary"), ne("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((c0 = f.giftStop) == null ? void 0 : c0.reason) !== "off") {
          const Mt = Math.min(f.session.playsLeft, f.playsLeft);
          Vt.push(F("p", `${Mt.toLocaleString()} plays left`, "ppp-ok")), Ze.push(F("p", Wp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), rn.push(ne("Switch off", () => void a.switchOff()));
        } else
          Vt.push(F("p", "Switch on music support to listen.", "ppp-mute")), rn.push(ne("Switch plays on", () => void a.switchOn(), "primary"));
        f.queued && Vt.push(F("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && Vt.push(F("p", "Running low on plays", "ppp-warn")), f.aboveTarget && Vt.push(F("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? Vt.push(F("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && rn.push(Go(f, `Top up ${ro(f.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const pt = f.step === "fund", Mt = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      pt ? rn.unshift(ne("Add plays", () => le(), "primary")) : Mt ? rn.push(ne("Add plays", () => le(), "primary")) : f.step === "ready" && sr.push(ne("Add plays", () => le(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && Ze.push(F("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && Ze.push(dt(f)), Ze.push(Rt()), f.slot === 0 && f.step === "ready" && f.entries.some((pt) => pt.kind === "play" && pt.status === "confirmed"))) {
      const pt = F("p", "New to Stacks? ", "ppp-mute");
      pt.append(Fe("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Vt.push(pt);
    }
    if (f.walletOutdated && Ze.push(F("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (Vt.push(F("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), rn.push(ne("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && sr.push(ne(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${Pe(f.returnTo)}`, () => void a.returnFunds("all"), "quiet")), f.slot > 0 && ((l0 = f.gift) != null && l0.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && sr.push(vn(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && sr.push(ne(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && sr.push(ne("Lock", () => void a.lock(), "quiet")), We && !de && sr.push(ne(us ? "Hide listening wallet box" : "Show listening wallet box", () => {
      us = !us, xe(a.snapshot());
    }, "quiet")), [...rn, ...sr].forEach((pt) => pt.disabled = Zp), Zp && (rn.length = 0), !ae && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((u0 = f.gift) != null && u0.player)) {
      const pt = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", Mt = Vt.at(0);
      f.step === "ready" && Mt ? Mt.append(F("span", ` · ${xn(f.balance)} STX`, pt)) : Vt.push(F("p", `Balance ${xn(f.balance)} STX`, pt));
    }
    if (ae) {
      for (const fe of [...rn, ...sr]) {
        const dn = EN[fe.textContent ?? ""];
        dn && (fe.textContent = dn);
      }
      for (let fe = Vt.length - 1; fe >= 0; fe--) km(Vt[fe].textContent) && Ze.unshift(...Vt.splice(fe, 1));
      for (let fe = rn.length - 1; fe >= 0; fe--) km(rn[fe].textContent) && sr.unshift(...rn.splice(fe, 1));
      const pt = f.entries.some((fe) => fe.kind === "play"), Mt = LN(f.step, { played: pt, arriving: f.depositPending });
      Mt.length && Vt.length && Mt.shift(), Vt.push(...Mt.map((fe) => F("p", fe, "ppp-mute")));
    }
    if ((d0 = f.gift) != null && d0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const pt = F("p", "", "ppp-gift");
      pt.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && pt.append(" · ", f.gift.player.subtitle);
      const Mt = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? F("span", " · plays on their way", "ppp-warn") : F("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Mt && pt.append(Mt);
      const fe = (f0 = Vt.at(0)) == null ? void 0 : f0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && fe && /STX/.test(fe.textContent ?? "") && fe.remove(), Vt.unshift(pt), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          Vt.splice(1, 0, F("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), vn(f, "primary"));
        else {
          const dn = F("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          dn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), dn.append(Fe("Xverse", "https://www.xverse.app/download"), " and ", Fe("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Vt.splice(1, 0, dn);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const pt = f.returnPlan, Mt = F("div", "", "ppp-pick");
      Mt.append(F("p", pt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const fe = F("ul", "", "ppp-gift-list");
      pt.steps.forEach((dn, uc) => {
        const vs = dn.kind === "gift" ? "the unused gift" : dn.kind === "deposit" ? "what was added to it" : "the rest", kr = F("li");
        kr.append(F("span", `${uc + 1}. ${ro(BigInt(dn.send))} STX · ${vs}`, "t"), F("span", dn.to ? ` → ${Pe(dn.to)}` : " → choose an address below", dn.to ? "ppp-mute" : "ppp-warn")), fe.append(kr);
      }), Mt.append(fe), pt.kept && Mt.append(F("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), pt.steps.some((dn) => !dn.to) && Mt.append(dt(f)), Mt.append(ne(pt.steps.length > 1 ? `Confirm part 1 of ${pt.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), Vt.push(Mt);
    }
    const bs = G2(f), qo = G ? bs : null, la = Zt(f, !!qo), J2 = la === "gift" || la === "arriving" || la === "new", cd = qo ? null : b.lines(l), ld = cd && !b.claiming() ? cd : [...cd ?? [], ...m.banner(l, { bare: !!qo || la === "gift" || la === "arriving" })], Qc = Wr && (m.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? sc(Wr, m.pendingCode()) : [];
    qo || (Vt.unshift(...ld), Vt.push(...Hr(f)), Vt.unshift(...Qc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && Vt.unshift(F("p", `This is ${Pe(f.creditedTo)}'s listening wallet. Plays and likes count for ${Pe(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Vt);
    const ud = document.querySelector(".ppp-switch");
    if (ud) {
      const pt = P.latest(), Mt = f.slot > 0, fe = ["fund", "ready", "over"].includes(f.step) && (Mt || !!pt);
      if (ud.hidden = !fe, fe) {
        const dn = (kr, el, nl, gd) => {
          const ha = ne("", gd, "ppp-tab");
          return ha.setAttribute("aria-pressed", String(nl)), ha.append(F("span", kr, "tt"), F("span", el === void 0 ? "…" : `${_e(el).toLocaleString()} plays`, "ts")), ha.disabled = !!f.busy, ha;
        }, uc = Mt ? ((p0 = (h0 = f.gift) == null ? void 0 : h0.player) == null ? void 0 : p0.title) ?? "Album" : pt.title, vs = ne("View all albums" + (P.count() > 1 ? ` (${P.count()})` : ""), () => {
          if (Jc()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const kr = document.querySelector(".ppp-shelf");
          kr && (kr.hidden = !1, kr.open = !kr.open, vs.setAttribute("aria-expanded", String(kr.open)), kr.open && requestAnimationFrame(() => kr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        vs.setAttribute("aria-expanded", String(!!((g0 = document.querySelector(".ppp-shelf")) != null && g0.open))), ud.replaceChildren(
          dn("🎧 My player", Mt ? (y0 = f.likeFunds) == null ? void 0 : y0.balance : f.balance, !Mt, () => {
            Mt && a.openAlbum(0);
          }),
          dn("💿 " + uc, Mt ? f.balance : void 0, Mt, () => {
            !Mt && pt && a.openAlbum(pt.slot);
          }),
          vs
        );
      }
    }
    const Ss = P.render(f), ua = document.querySelector(".ppp-shelf"), da = Jc() ? document.getElementById("shelfBox") : null;
    if (da)
      P.count() > 6 ? da.dataset.many = "1" : delete da.dataset.many, Ss ? da.firstChild !== Ss && da.replaceChildren(Ss) : da.replaceChildren(), ua && (ua.hidden = !0), j(!!Ss);
    else if (ua) {
      ua.hidden = !Ss;
      const pt = ua.querySelector("summary");
      pt && (pt.textContent = P.count() > 0 ? `♪ My albums (${P.count()})` : "♪ My albums");
      const Mt = ua.querySelector(".ppp-shelf-body");
      Ss && Mt && !Mt.contains(Ss) && Mt.replaceChildren(Ss);
    }
    const lc = m.renderFold(l);
    if (s(".ppp-gifts").hidden = !lc, lc && !s(".ppp-gift-body").contains(lc) && s(".ppp-gift-body").replaceChildren(lc), lc && fi) {
      fi = !1;
      const pt = s(".ppp-gifts");
      pt.open = !0, requestAnimationFrame(() => pt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const xs = document.querySelector("#ppp .ppp-featured"), tl = Jc() ? document.getElementById("rackBox") : null, wi = f.step === "ready" ? q.render() : null;
    tl ? (wi ? tl.firstChild !== wi && tl.replaceChildren(wi) : tl.replaceChildren(), xs && (xs.hidden = !0, xs.firstChild && xs.replaceChildren())) : xs && (xs.hidden = !wi, wi && xs.firstChild !== wi && xs.replaceChildren(wi));
    const dd = document.querySelector("#ppp .ppp-release-in-slot");
    if (dd) {
      const pt = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : O.banner();
      dd.hidden = !pt.length, dd.replaceChildren(...pt);
    }
    const fa = document.querySelector("#ppp .ppp-release");
    if (fa) {
      const pt = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : O.fold();
      if (fa.hidden = !pt, pt) {
        const Mt = document.activeElement instanceof HTMLElement && fa.contains(document.activeElement) ? document.activeElement : null, fe = ((m0 = fa.querySelector(".ppp-release-songs")) == null ? void 0 : m0.scrollTop) ?? 0;
        (w0 = fa.querySelector(".ppp-release-body")) == null || w0.replaceChildren(...pt);
        const dn = fa.querySelector(".ppp-release-songs");
        dn && fe && (dn.scrollTop = fe), Mt && Mt.isConnected && document.activeElement !== Mt && Mt.focus({ preventScroll: !0 });
      }
    }
    W2(f);
    const fd = document.querySelector("#ppp .ppp-yours");
    if (fd) {
      const pt = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      fd.hidden = !pt;
      const Mt = fd.querySelector(".ppp-yours-body");
      if (pt && Mt && Mt.getAttribute("data-for") !== f.listening) {
        Mt.setAttribute("data-for", f.listening);
        const fe = (gd, ...ha) => {
          const b0 = F("details", "", "ppp-yours-item");
          return b0.append(F("summary", gd), ...ha), b0;
        }, dn = F("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        dn.append(F("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const uc = F("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), vs = F("p");
        vs.append(Fe("Find a name at BNS One →", "https://bns.one"));
        const kr = F("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), el = F("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), nl = F("p");
        nl.append(Fe("See the giveaway →", "https://xtrata.xyz/giveaway")), Mt.replaceChildren(
          fe("Give your player a name", dn, uc, F("p", f.listening, "ppp-addr-full"), zr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => xe(a.snapshot())), vs),
          fe("Link it to a wallet you already have", kr),
          fe("Bring a friend in", el, nl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...Ze), s(".ppp-actions").replaceChildren(...rn), s(".ppp-actions2").replaceChildren(...sr);
    const hd = f.busy || f.message || "", Jp = s(".ppp-msg"), pd = hd && Vt.some((pt) => (pt.textContent ?? "").startsWith(hd.replace(/[.✓\s]+$/, ""))) ? "" : hd, Qp = !pd && !f.error ? f.notice : X && !pd ? f.error : "";
    Jp.textContent = pd || Qp, Jp.classList.toggle("is-warn", !!Qp), s(".ppp-err").textContent = X ? "" : f.error;
    const Q2 = f.entries.filter((pt) => pt.kind === "play");
    s(".ppp-recent").hidden = !f.entries.length, s(".ppp-recent-list").replaceChildren(...Q2.slice(0, 5).map((pt) => {
      const Mt = F("li"), fe = pt.status === "confirmed" ? "ok" : pt.status === "failed" ? "bad" : "warn";
      return Mt.append(F("span", "", "d " + fe), F("span", xo(pt), "t"), F("span", ra(pt.created), "ppp-mute")), pt.txid && Mt.append(Fe("tx", Mr(pt.txid))), Mt;
    })), q2(f), s(".ppp-wallets").hidden = !(Tn.childElementCount || sr.length), kt(f), s(".ppp-more").hidden = !Ze.length;
    const t0 = s(".ppp-history");
    t0.hidden = !f.entries.length, f.entries.length && Zr(), t0.replaceChildren(F("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((pt) => {
      const Mt = F("div", "", "ppp-row"), fe = pt.kind === "play" ? [F("span", xo(pt), "ppp-song"), F("span", ` · ${ro(BigInt(pt.amount))} STX to ${Pe(pt.recipient)}`, "ppp-mute")] : pt.kind === "like" ? [F("span", `${pt.liked ? "♥ Liked" : "Unliked"} ${xo(pt)}`, "ppp-song"), F("span", ` · for ${f.linked ? Pe(f.linked) : "this listening wallet"}`, "ppp-mute")] : [F("span", `Returned ${ro(BigInt(pt.amount))} STX`, "ppp-song"), F("span", ` to ${Pe(pt.recipient)}`, "ppp-mute")];
      return Mt.append(
        F("span", Jr[pt.status] || pt.status, "ppp-status " + (vo[pt.status] || "")),
        ...fe,
        F("span", ` · ${new Date(pt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), pt.txid && Mt.append(Fe("tx ↗", Mr(pt.txid))), Mt;
    })), Y == null || Y.render(qo ? id(f, qo, [...Qc, ...ld]) : null), Se(f, !!qo, J2 ? [...Qc, ...ld] : Qc, la), Y2(f, !!qo || !!(Z != null && Z.showing())), Z2(f, qo), ce.isOpen() && ce.refresh(), Vp();
    const e0 = (bs == null ? void 0 : bs.mode) === "open" ? null : Ve(f);
    nn == null || nn.render((bs == null ? void 0 : bs.mode) === "open" ? id(f, bs, []) : e0 ? { ...id(f, { mode: "open", player: e0 }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Jc() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function G2(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && _({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = m.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const w = Wt();
    return w && (l.step === "locked" || J && l.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const X2 = (l, p, w, f, X) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: w, ...X ? { b: X } : {}, p: String(f), s: $m(_y, p, w) })}`;
  function K2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? Ft ? "making" : null : p.state === "claimed" ? Ft && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || T || l.step === "link" && Ut !== "have" ? null : Ut === "making" || Ut === "yours" ? "ready" : Ut;
  }
  function Y2(l, p) {
    if (!Q) return;
    const w = l.award, f = w != null && w.cls && Bl(w.cls) ? Ni(w.cls) : null, X = l.slot === 0 ? l.listening : l.root, ft = p || !w || !f || !X || w.number === void 0 ? null : K2(l);
    if (!ft || !w || !f || !X) {
      Q.render(null, p);
      return;
    }
    ft === "have" && l.linked && !M && (M = !0, a.awardRefresh());
    const $t = typeof w.name == "string" && w.name ? w.name : null, Nt = [];
    l.error && Nt.push(F("p", l.error, "ppp-warn"));
    const de = (We) => {
      Ut = We, We === "name" && (Ft = !0), xe(a.snapshot());
    };
    Q.render({
      screen: ft,
      tier: f,
      number: w.number,
      need: w.need ?? 0,
      player: X,
      name: w.name,
      inscription: w.inscription,
      art: ft === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : X2(f, w.number, X, w.need ?? 0, $t),
      claimLink: w.claimTx ? Mr(w.claimTx) : void 0,
      status: Nt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Pe(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => zr("award-player-address", "Copy my player’s address", () => X, "tiny", () => xe(a.snapshot())),
      go: de,
      claim: (We) => {
        Ft = !0, a.claimAward(We);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var We;
        return (We = document.getElementById("radio-wallet-connect")) == null ? void 0 : We.click();
      },
      link: () => void a.link(),
      later: () => {
        T = !0;
        try {
          localStorage.setItem(zt, String(Date.now()));
        } catch {
        }
        xe(a.snapshot());
      },
      done: () => {
        Ft = !1, Ut = "ready", xe(a.snapshot());
      }
    }, p);
  }
  function q2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const w = document.documentElement, f = l.entries.filter((Nt) => Nt.kind === "play" && !["failed", "cancelled"].includes(Nt.status)), X = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && f.length > 0;
    if (oa = X, p.hidden = !X, !X) {
      p.replaceChildren();
      return;
    }
    Zr();
    const ft = F("ol");
    for (const Nt of f.slice(0, qr ? ls : Un)) {
      const { title: de, artist: We } = vr(Nt.song, Nt), Ce = de || `Song #${Nt.song}`, Qt = F("li", "", "ppp-paid__row"), Ke = F("span", "", "ppp-paid__art"), Gt = po(String(Nt.song));
      if (Gt) {
        const ae = document.createElement("img");
        ae.src = Gt, ae.alt = "", ae.decoding = "async", Ke.append(ae);
      } else
        Ke.textContent = "♪", Ke.setAttribute("aria-hidden", "true");
      const je = F("span", "", "ppp-paid__t");
      if (je.append(F("b", Ce), F("span", [We, oc(Nt.created)].filter(Boolean).join(" · "))), Qt.append(Ke, je), Nt.status === "confirmed" && Nt.txid) {
        const ae = Fe("Receipt", Mr(Nt.txid));
        ae.className = "ppp-paid__r", ae.setAttribute("aria-label", `Receipt for ${Ce}`), Qt.append(ae);
      } else Qt.append(F("span", Nt.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ft.append(Qt);
    }
    const $t = [F("h4", "Who you have paid"), ft];
    if (f.length > Un) {
      const Nt = ne(qr ? "Show fewer" : `Show more (${Math.min(f.length, ls) - Un})`, () => {
        qr = !qr, xe(a.snapshot());
      }, "ppp-paid__more");
      $t.push(Nt);
    }
    $t.push(F("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...$t);
  }
  let Fp = !1;
  function W2(l) {
    var Ke;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const w = l.award, f = l.slot === 0 ? l.listening : l.root, X = w != null && w.cls && Bl(w.cls) ? Ni(w.cls) : null, ft = !!w && !!X && !!f && ["ready", "fund", "over"].includes(l.step) && !(w.state === "unavailable" && w.number === void 0);
    if (p.hidden = !ft, !ft || !w || !X || !f) {
      p.replaceChildren();
      return;
    }
    const $t = JSON.stringify([w, f, !!l.busy]);
    if (p.getAttribute("data-sig") === $t) return;
    p.setAttribute("data-sig", $t);
    const Nt = (Gt) => {
      const je = F("p", "", "ppp-award__h");
      return je.append(F("b", `${X.mark} Music Hero award`), F("span", Gt)), je;
    }, de = `No. ${String(w.number ?? 0).padStart(4, "0")}`, We = (Gt) => {
      const je = F("div", "", "ppp-award__art"), ae = document.createElement("iframe");
      return ae.src = Gt, ae.title = `${X.name} record`, ae.setAttribute("sandbox", "allow-scripts"), ae.setAttribute("loading", "lazy"), je.append(ae), je;
    }, Ce = [];
    let Qt = null;
    if (w.state === "claimed") {
      Qt = F("details", "", "ppp-award__fold"), Qt.open = Fp, Qt.ontoggle = () => {
        Fp = Qt.open;
      };
      const Gt = F("summary");
      if (Gt.append(Nt(`${X.name} record · ${de}`)), Qt.append(Gt), w.inscription !== void 0 && Ce.push(We(`/i/${w.inscription}`)), Ce.push(F("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${X.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const je = F("p");
        je.append(Fe("Open it full screen ↗", `/i/${w.inscription}`)), Ce.push(je);
      }
      if (w.sendTx) {
        const je = F("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        je.append(Fe("View", Mr(w.sendTx))), Ce.push(je);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const je = F("details", "", "ppp-award__send"), ae = document.createElement("input");
        ae.type = "text", ae.placeholder = "SP… address to send it to", ae.autocomplete = "off", ae.spellcheck = !1, ae.setAttribute("aria-label", "Address to send your record to");
        const Cn = ne("Send my record…", () => void a.sendAward(ae.value), "");
        Cn.disabled = !!l.busy, je.append(
          F("summary", "Send this record to someone"),
          F("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ae,
          Cn
        ), Ce.push(je);
      }
    } else if (w.claimTx) {
      Ce.push(Nt(`${X.name} record · ${de}`));
      const Gt = F("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Gt.append(Fe("View", Mr(w.claimTx))), Ce.push(Gt);
    } else if (w.state === "ready") {
      Ce.push(Nt(`${X.name} record · ${de}`));
      const Gt = typeof w.name == "string" && w.name ? w.name : null, je = new URLSearchParams({ n: String(w.number), a: f, ...Gt ? { b: Gt } : {}, p: String(w.need), s: $m(_y, w.number, f) });
      Ce.push(We(`/awards/${X.id}#${je}`)), Ce.push(F("p", `Your ${X.name} record is ready. You have paid artists for ${(Ke = w.need) == null ? void 0 : Ke.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ae = F("div", "", "ppp-award__row");
      Gt ? (Ce.push(F("p", `Its plaque will carry ${Gt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ae.append(ne("Claim my record", () => {
        Ft = !0, a.claimAward("auto");
      }, "primary"), ne("Use my address only", () => {
        Ft = !0, a.claimAward("none");
      }, "quiet"))) : w.name === null ? (Ce.push(F("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ae.append(ne("Claim my record", () => {
        Ft = !0, a.claimAward("none");
      }, "primary"), ne("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Ce.push(F("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ae.append(ne("Check for a name again", () => void a.awardRefresh(), "primary"), ne("Claim with my address only", () => void a.claimAward("none"), "quiet"))), ae.querySelectorAll("button").forEach((Cn) => {
        Cn.disabled = !!l.busy;
      }), Ce.push(ae, F("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      Ce.push(Nt(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const Gt = F("div", "", "ppp-award__bar"), je = document.createElement("i");
      je.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, Gt.append(je);
      const ae = w.need - w.have;
      Ce.push(Gt, F("p", `${ae.toLocaleString()} more ${ae === 1 ? "play" : "plays"} and your ${X.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ce.push(Nt(`${X.name} record · ${de}`)), Ce.push(F("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    Qt ? (Qt.append(...Ce), p.replaceChildren(Qt)) : p.replaceChildren(...Ce);
  }
  function Z2(l, p) {
    var Nt;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!p && (Q != null && Q.showing()) && ((Nt = l.award) != null && Nt.cls) && Bl(l.award.cls) && (l.busy || l.armed)) {
      const de = Ni(l.award.cls), We = F("span", "", "ppp-skin__t");
      We.append(F("b", `${de.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), F("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(F("span", de.mark, "ppp-skin__art ppp-skin__art--none"), We);
      return;
    }
    const f = !!p && (!!l.busy || l.armed);
    if (w.hidden = !f, !f || !p) {
      w.replaceChildren();
      return;
    }
    const X = ka(p.player.cover), ft = X ? F("img", "", "ppp-skin__art") : F("span", "♪", "ppp-skin__art ppp-skin__art--none");
    X && (ft.src = X, ft.alt = "");
    const $t = F("span", "", "ppp-skin__t");
    $t.append(F("b", p.player.title), F("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), w.replaceChildren(ft, $t);
  }
  function id(l, p, w) {
    var de, We, Ce, Qt, Ke;
    const f = !!l.busy || l.armed, X = [...w];
    l.depositPending && l.arrival && X.push(Ko(l.arrival)), l.error ? X.push(F("p", l.error, l.error === $u ? "ppp-warn" : "ppp-bad")) : l.message && !f ? X.push(F("p", l.message, "ppp-cyan")) : l.notice && X.push(F("p", l.notice, "ppp-warn")), p.mode === "open" && Nr && ((de = l.likeFunds) != null && de.album) && l.likeFunds.low && !l.likeFunds.pending && X.push(F("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ft = "Kept on this device with Face ID or your passkey. No app or account needed.", $t = null, Nt = null;
    if (p.mode === "locked")
      $t = { label: "Continue listening", run: () => {
        J = Wt(), a.unlock();
      } }, Nt = { label: "Use a different passkey", run: () => {
        J = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && jl(ie) && ie.album === p.player.id) {
        const Gt = window.XtrataRadio, je = Lr(p.player)[0], ae = ie.phase === "playing";
        $t = { label: ae && !!((Ce = (We = Gt == null ? void 0 : Gt.getState) == null ? void 0 : We.call(Gt)) != null && Ce.playing) ? "Pause" : ae ? "Carry on" : "Play the first song", run: () => {
          var Jt, He;
          ae ? (Jt = Gt == null ? void 0 : Gt.playPause) == null || Jt.call(Gt) : je && ((He = Gt == null ? void 0 : Gt.playToken) == null || He.call(Gt, je.id));
        } }, Nt = { label: "Make my player and hear it all", run: () => void a.create() }, ft = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Gt = ie.phase === "done" && ie.album === p.player.id;
        Gt && !X.length && X.push(F("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), $t = { label: Gt ? "Keep listening" : "Open album", run: () => void a.create() }, Nt = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? ($t = { label: "Open album", run: () => void a.unlock() }, Nt = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? X.push(F("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : X.length || X.push(F("p", "Opening your album…", "ppp-cyan"));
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
      primary: $t,
      secondary: Nt,
      hint: $t ? ft : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: gn(l),
      topUps: Wl,
      canMake: !!((Ke = (Qt = l.gate) == null ? void 0 : Qt.gifts) != null && Ke.admin)
    };
  }
  const ys = document.getElementById("findBox"), jp = document.getElementById("findBody"), cc = ys && jp ? XN(jp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => RN(l == null ? void 0 : l.tracks, (p, w) => ({ title: Ky(p, ds(w.title) ? "" : w.title), artist: Gy(p, w.artist || "") }))),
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
    leaveAlbum: () => L(0)
  }) : null;
  ys == null || ys.addEventListener("toggle", () => {
    ys.open && (cc == null || cc.load());
  });
  let Rp = "";
  const zp = () => {
    var p, w, f;
    const l = (f = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((X) => Number(X == null ? void 0 : X.tokenId)).filter(Number.isSafeInteger) : []);
  }, Vp = () => {
    var p, w, f, X, ft;
    if (!cc || !(ys != null && ys.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((ft = (X = (f = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : f.call(w)) == null ? void 0 : X.nowPlaying) == null ? void 0 : ft.tokenId) ?? ""}|${[...zp()].sort(($t, Nt) => $t - Nt).join(",")}`;
    l !== Rp && (Rp = l, cc.refresh());
  }, ad = /* @__PURE__ */ new Map();
  let Gp = !1, Xp = "";
  const Kp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const w = p == null ? void 0 : p.nowPlaying;
      w && Number.isSafeInteger(Number(w.tokenId)) && ad.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 });
      const f = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (f !== Xp && (Xp = f, q.render(), oe()), Vp(), mt) {
        const X = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        X !== z && (z = X, xe(a.snapshot()));
      }
      if (jl(ie)) {
        const X = !!(p != null && p.playing);
        De({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: X, at: Date.now() }), X !== Gp && (Gp = X, xe(a.snapshot()));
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
    if (jl(ie) && De({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Zr();
      const w = vr(p.song, ad.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const o7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", s7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, i7 = () => s7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, a7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, c7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', z2 = class {
  constructor(t) {
    E5(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && GA(t), this.callback(Ru(t));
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
    var r, s, o, i, c, a, u, h, d, g;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (i = (o = t.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (a = (c = t.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(t)) !== null && a !== void 0 ? a : t.webUrl : n === "Android" ? (h = (u = t.googlePlayStoreUrl) !== null && u !== void 0 ? u : this.getBrowserUrl(t)) !== null && h !== void 0 ? h : t.webUrl : (g = (d = this.getBrowserUrl(t)) !== null && d !== void 0 ? d : t.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(t);
  }
  render() {
    const t = i7(), e = a7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return be("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, be("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), be("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, be("div", { class: "flex flex-col space-y-[10px]" }, be("div", { class: "flex items-center" }, be("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), be("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, be("span", { class: "sr-only" }, "Close popup"), be("img", { src: o7 }))), r ? be("p", null, "Select the wallet you want to connect to.") : be("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && be("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && be("div", { class: "mt-6" }, be("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), be("ul", { class: "space-y-3" }, this.installedProviders.map((o) => be("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, be("div", { class: "aspect-square basis-9 overflow-hidden" }, be("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), be("div", { class: "flex-1" }, be("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && be("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), be("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && be("div", { class: "mt-6" }, r ? be("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : be("div", { class: "mb-5 flex justify-between" }, be("p", { class: "text-sm font-medium" }, "Recommended wallets"), be("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, be("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, be("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), be("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), be("p", null, "What is a wallet? ", be("span", { class: "align-text-bottom text-[9px]" }, "↗")))), be("ul", { class: "space-y-3" }, n.map((o) => be("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, be("div", { class: "aspect-square basis-9 overflow-hidden" }, be("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), be("div", { class: "flex-1" }, be("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && be("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && be("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return i5(this);
  }
};
z2.style = c7;
const l7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: z2
}, Symbol.toStringTag, { value: "Module" }));

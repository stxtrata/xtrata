var q2 = Object.defineProperty;
var Y2 = (t, e, n) => e in t ? q2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var ac = (t, e, n) => Y2(t, typeof e != "symbol" ? e + "" : e, n);
var mr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function vm(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function km(t) {
  if (t.__esModule) return t;
  var e = t.default;
  if (typeof e == "function") {
    var n = function r() {
      return this instanceof r ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    n.prototype = e.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(t).forEach(function(r) {
    var o = Object.getOwnPropertyDescriptor(t, r);
    Object.defineProperty(n, r, o.get ? o : {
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
      typeof mr < "u" && mr || {}, r = {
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
      function o(b) {
        return b && DataView.prototype.isPrototypeOf(b);
      }
      if (r.arrayBuffer)
        var s = [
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
          return b && s.indexOf(Object.prototype.toString.call(b)) > -1;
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
        var B = {
          next: function() {
            var K = b.shift();
            return { done: K === void 0, value: K };
          }
        };
        return r.iterable && (B[Symbol.iterator] = function() {
          return B;
        }), B;
      }
      function h(b) {
        this.map = {}, b instanceof h ? b.forEach(function(B, K) {
          this.append(K, B);
        }, this) : Array.isArray(b) ? b.forEach(function(B) {
          if (B.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + B.length);
          this.append(B[0], B[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(B) {
          this.append(B, b[B]);
        }, this);
      }
      h.prototype.append = function(b, B) {
        b = c(b), B = a(B);
        var K = this.map[b];
        this.map[b] = K ? K + ", " + B : B;
      }, h.prototype.delete = function(b) {
        delete this.map[c(b)];
      }, h.prototype.get = function(b) {
        return b = c(b), this.has(b) ? this.map[b] : null;
      }, h.prototype.has = function(b) {
        return this.map.hasOwnProperty(c(b));
      }, h.prototype.set = function(b, B) {
        this.map[c(b)] = a(B);
      }, h.prototype.forEach = function(b, B) {
        for (var K in this.map)
          this.map.hasOwnProperty(K) && b.call(B, this.map[K], K, this);
      }, h.prototype.keys = function() {
        var b = [];
        return this.forEach(function(B, K) {
          b.push(K);
        }), d(b);
      }, h.prototype.values = function() {
        var b = [];
        return this.forEach(function(B) {
          b.push(B);
        }), d(b);
      }, h.prototype.entries = function() {
        var b = [];
        return this.forEach(function(B, K) {
          b.push([K, B]);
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
        return new Promise(function(B, K) {
          b.onload = function() {
            B(b.result);
          }, b.onerror = function() {
            K(b.error);
          };
        });
      }
      function w(b) {
        var B = new FileReader(), K = g(B);
        return B.readAsArrayBuffer(b), K;
      }
      function v(b) {
        var B = new FileReader(), K = g(B), P = /charset=([A-Za-z0-9_-]+)/.exec(b.type), ot = P ? P[1] : "utf-8";
        return B.readAsText(b, ot), K;
      }
      function y(b) {
        for (var B = new Uint8Array(b), K = new Array(B.length), P = 0; P < B.length; P++)
          K[P] = String.fromCharCode(B[P]);
        return K.join("");
      }
      function E(b) {
        if (b.slice)
          return b.slice(0);
        var B = new Uint8Array(b.byteLength);
        return B.set(new Uint8Array(b)), B.buffer;
      }
      function H() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && o(b) ? (this._bodyArrayBuffer = E(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = E(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
          return this.text().then(N);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var O = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(b) {
        var B = b.toUpperCase();
        return O.indexOf(B) > -1 ? B : b;
      }
      function C(b, B) {
        if (!(this instanceof C))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        B = B || {};
        var K = B.body;
        if (b instanceof C) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, B.headers || (this.headers = new h(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !K && b._bodyInit != null && (K = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = B.credentials || this.credentials || "same-origin", (B.headers || !this.headers) && (this.headers = new h(B.headers)), this.method = k(B.method || this.method || "GET"), this.mode = B.mode || this.mode || null, this.signal = B.signal || this.signal || function() {
          if ("AbortController" in n) {
            var M = new AbortController();
            return M.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && K)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(K), (this.method === "GET" || this.method === "HEAD") && (B.cache === "no-store" || B.cache === "no-cache")) {
          var P = /([?&])_=[^&]*/;
          if (P.test(this.url))
            this.url = this.url.replace(P, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ot = /\?/;
            this.url += (ot.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      C.prototype.clone = function() {
        return new C(this, { body: this._bodyInit });
      };
      function N(b) {
        var B = new FormData();
        return b.trim().split("&").forEach(function(K) {
          if (K) {
            var P = K.split("="), ot = P.shift().replace(/\+/g, " "), M = P.join("=").replace(/\+/g, " ");
            B.append(decodeURIComponent(ot), decodeURIComponent(M));
          }
        }), B;
      }
      function J(b) {
        var B = new h(), K = b.replace(/\r?\n[\t ]+/g, " ");
        return K.split("\r").map(function(P) {
          return P.indexOf(`
`) === 0 ? P.substr(1, P.length) : P;
        }).forEach(function(P) {
          var ot = P.split(":"), M = ot.shift().trim();
          if (M) {
            var ct = ot.join(":").trim();
            try {
              B.append(M, ct);
            } catch (ft) {
              console.warn("Response " + ft.message);
            }
          }
        }), B;
      }
      H.call(C.prototype);
      function rt(b, B) {
        if (!(this instanceof rt))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (B || (B = {}), this.type = "default", this.status = B.status === void 0 ? 200 : B.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = B.statusText === void 0 ? "" : "" + B.statusText, this.headers = new h(B.headers), this.url = B.url || "", this._initBody(b);
      }
      H.call(rt.prototype), rt.prototype.clone = function() {
        return new rt(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, rt.error = function() {
        var b = new rt(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var Z = [301, 302, 303, 307, 308];
      rt.redirect = function(b, B) {
        if (Z.indexOf(B) === -1)
          throw new RangeError("Invalid status code");
        return new rt(null, { status: B, headers: { location: b } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(B, K) {
          this.message = B, this.name = K;
          var P = Error(B);
          this.stack = P.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function R(b, B) {
        return new Promise(function(K, P) {
          var ot = new C(b, B);
          if (ot.signal && ot.signal.aborted)
            return P(new e.DOMException("Aborted", "AbortError"));
          var M = new XMLHttpRequest();
          function ct() {
            M.abort();
          }
          M.onload = function() {
            var _ = {
              statusText: M.statusText,
              headers: J(M.getAllResponseHeaders() || "")
            };
            ot.url.indexOf("file://") === 0 && (M.status < 200 || M.status > 599) ? _.status = 200 : _.status = M.status, _.url = "responseURL" in M ? M.responseURL : _.headers.get("X-Request-URL");
            var G = "response" in M ? M.response : M.responseText;
            setTimeout(function() {
              K(new rt(G, _));
            }, 0);
          }, M.onerror = function() {
            setTimeout(function() {
              P(new TypeError("Network request failed"));
            }, 0);
          }, M.ontimeout = function() {
            setTimeout(function() {
              P(new TypeError("Network request timed out"));
            }, 0);
          }, M.onabort = function() {
            setTimeout(function() {
              P(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function ft(_) {
            try {
              return _ === "" && n.location.href ? n.location.href : _;
            } catch {
              return _;
            }
          }
          if (M.open(ot.method, ft(ot.url), !0), ot.credentials === "include" ? M.withCredentials = !0 : ot.credentials === "omit" && (M.withCredentials = !1), "responseType" in M && (r.blob ? M.responseType = "blob" : r.arrayBuffer && (M.responseType = "arraybuffer")), B && typeof B.headers == "object" && !(B.headers instanceof h || n.Headers && B.headers instanceof n.Headers)) {
            var St = [];
            Object.getOwnPropertyNames(B.headers).forEach(function(_) {
              St.push(c(_)), M.setRequestHeader(_, a(B.headers[_]));
            }), ot.headers.forEach(function(_, G) {
              St.indexOf(G) === -1 && M.setRequestHeader(G, _);
            });
          } else
            ot.headers.forEach(function(_, G) {
              M.setRequestHeader(G, _);
            });
          ot.signal && (ot.signal.addEventListener("abort", ct), M.onreadystatechange = function() {
            M.readyState === 4 && ot.signal.removeEventListener("abort", ct);
          }), M.send(typeof ot._bodyInit > "u" ? null : ot._bodyInit);
        });
      }
      return R.polyfill = !0, n.fetch || (n.fetch = R, n.Headers = h, n.Request = C, n.Response = rt), e.Headers = h, e.Request = C, e.Response = rt, e.fetch = R, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : mr);
})();
const W2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Z2(t, e) {
  const n = {};
  return Object.assign(n, W2, e), await fetch(t, n);
}
function J2(t) {
  let e = Z2, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function Q2(...t) {
  const { fetchLib: e, middlewares: n } = J2(t);
  return async (o, s) => {
    let i = { url: o, init: s ?? {} };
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
var Ia;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ia || (Ia = {}));
var Ii;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ii || (Ii = {}));
var m0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(m0 || (m0 = {}));
const tx = "https://api.mainnet.hiro.so", ex = "https://api.testnet.hiro.so", nx = "http://localhost:3999", rx = ["mainnet", "testnet", "devnet", "mocknet"];
let La = class {
  constructor(e) {
    this.version = Ii.Mainnet, this.chainId = Ia.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ii.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, o) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(o)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, o) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${o}?proof=0`, this.getMapEntryUrl = (n, r, o) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${o}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? Q2();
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
La.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Ul();
    case "testnet":
      return new ox();
    case "devnet":
      return new sx();
    case "mocknet":
      return new Am();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${rx.join(", ")}`);
  }
};
La.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : La.fromName(t);
let Ul = class extends La {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? tx,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ii.Mainnet, this.chainId = Ia.Mainnet;
  }
}, ox = class extends La {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? ex,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ii.Testnet, this.chainId = Ia.Testnet;
  }
}, Am = class extends La {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? nx,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ii.Testnet, this.chainId = Ia.Testnet;
  }
};
const sx = Am, Em = "xtrata.wallet.bridge.v1", ix = (t) => typeof t == "object" && t !== null && t.protocol === Em, ax = (t) => ix(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", cx = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class cc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const w0 = 12e4;
class lx {
  constructor(e) {
    ac(this, "pending", /* @__PURE__ */ new Map());
    ac(this, "listenTarget");
    ac(this, "closed", !1);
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
    ac(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !ax(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new cc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new cc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new cc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const o = cx(), s = { protocol: Em, kind: "request", id: o, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(o), c(
          new cc(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? w0}ms.`
          )
        );
      }, this.options.timeoutMs ?? w0);
      this.pending.set(o, { resolve: i, reject: c, timer: a }), r.postMessage(s, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new cc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const ux = ["SP", "SM"], dx = ["ST", "SN"], fx = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return ux.includes(n) ? "mainnet" : dx.includes(n) ? "testnet" : null;
}, hx = () => {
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
}, px = () => typeof window > "u" || !window.localStorage ? hx() : window.localStorage, fd = "xtrata.v15.1.wallet.session", b0 = "mainnet", Kl = { isConnected: !1 }, gx = (t) => t.address ? fx(t.address) ?? t.network : t.network, $m = (t) => !t.isConnected || !t.address ? { ...Kl } : gx(t) !== b0 ? { ...Kl } : {
  isConnected: !0,
  address: t.address,
  network: b0,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, yx = (t) => {
  if (!t)
    return { ...Kl };
  try {
    const e = JSON.parse(t);
    return $m(e);
  } catch {
    return { ...Kl };
  }
}, mx = (t) => {
  const e = $m(t);
  return JSON.stringify(e);
}, wx = (t) => {
  const e = px();
  return {
    load: () => yx(e.getItem(fd)),
    save: (n) => {
      e.setItem(fd, mx(n));
    },
    clear: () => {
      e.removeItem(fd);
    }
  };
}, bx = "https://browser.blockstack.org/auth", xx = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Im = ["store_write"], Sx = "blockstack-session", vx = {
  logLevel: "debug"
}, ji = {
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
Object.freeze(ji);
class Ga extends Error {
  constructor(e) {
    super();
    let n = e.message, r = `Error Code: ${e.code}`, o = this.stack;
    if (o)
      r += `Stack Trace:
${o}`;
    else
      try {
        throw new Error();
      } catch (s) {
        o = s.stack;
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
class kx extends Ga {
  constructor(e, n = "") {
    super({ code: ji.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class x0 extends Ga {
  constructor(e = "") {
    super({ code: ji.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class tl extends Ga {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: ji.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class S0 extends Ga {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: ji.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class af extends Ga {
  constructor(e) {
    super({ code: ji.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class Lm extends Ga {
  constructor(e) {
    super({ code: ji.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const v0 = ["debug", "info", "warn", "error", "none"], cf = {};
for (let t = 0; t < v0.length; t++) {
  const e = v0[t];
  cf[e] = t;
}
class wa {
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
    return cf[vx.logLevel] <= cf[e];
  }
}
function Ax() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Ex() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function hd(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((o) => parseInt(o, 10)), r = e.split(".").map((o) => parseInt(o, 10));
  for (let o = 0; o < e.length; o++)
    if (o >= t.length && r.push(0), n[o] < r[o])
      return !1;
  return !0;
}
function $x() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Ix() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function Lx(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function yh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let o;
  try {
    if (o = Ix(), o) {
      const s = o[t];
      if (s)
        return s;
    }
  } catch (s) {
    wa.error(`Error getting object '${t}' from global scope '${o}': ${s}`);
  }
  if (e) {
    const s = Lx(o, t.toString(), n);
    throw wa.error(s), new Error(s);
  }
  if (r)
    return {};
}
function ti(t, e) {
  return mh(ur(t), e);
}
function ur(t) {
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
  if (Ir(t, Uint8Array))
    return BigInt(`0x${oe(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Cx(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function k0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Dc(t, e = 8) {
  return (typeof t == "bigint" ? t : ur(t)).toString(16).padStart(e * 2, "0");
}
function $u(t) {
  return parseInt(t, 16);
}
function mh(t, e = 16) {
  const n = Dc(t, e);
  return Ge(n);
}
function Tx(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function Bx(t, e) {
  return t & BigInt(1) << e;
}
function lf(t) {
  return Nx(BigInt(`0x${oe(t)}`), BigInt(t.byteLength * 8));
}
function Nx(t, e) {
  return Bx(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const Mx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function oe(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += Mx[n];
  return e;
}
function Ge(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = Cx(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, o = t.slice(r, r + 2), s = Number.parseInt(o, 16);
    if (Number.isNaN(s) || s < 0)
      throw new Error("Invalid byte sequence");
    e[n] = s;
  }
  return e;
}
function Ri(t) {
  return new TextEncoder().encode(t);
}
function Fc(t) {
  return new TextDecoder().decode(t);
}
function _x(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function Px(t) {
  return String.fromCharCode.apply(null, t);
}
function Hx(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function A0(t) {
  if (t.some(Hx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Mo(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, o) => r + o.length, 0), n = new Uint8Array(e);
  for (let r = 0, o = 0; r < t.length; r++) {
    const s = t[r];
    n.set(s, o), o += s.length;
  }
  return n;
}
function Pn(t) {
  return Mo(...t.map((e) => typeof e == "number" ? A0([e]) : e instanceof Array ? A0(e) : e));
}
function Ir(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const Cm = "https://api.mainnet.hiro.so", Tm = "https://api.testnet.hiro.so", Bm = "http://localhost:3999", Ux = "https://hub.blockstack.org", Ox = 33, pd = 32;
function Dx(t) {
  if (t.length < pd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + pd * 2), r = t.slice(2 + pd * 2);
  return {
    recoveryId: $u(e),
    r: n,
    s: r
  };
}
function wh(t) {
  const e = typeof t == "string" ? Ge(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function Fx(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function jx(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function Rx(t, e) {
  return t[e];
}
function zx(t, e, n = 0) {
  return t[n] = e, t;
}
function Vx(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Li(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const Gx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Xx(t, e) {
  const n = {};
  return Object.assign(n, Gx, e), await fetch(t, n);
}
function Kx(t) {
  let e = Xx, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function qx(...t) {
  const { fetchLib: e, middlewares: n } = Kx(t);
  return async (o, s) => {
    let i = { url: o, init: s ?? {} };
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
class Nm {
  constructor(e = Im.slice(), n = ((c) => (c = yh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", o = "/manifest.json", s = void 0, i = bx) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = o, this.coreNode = s, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function uf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Yx(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Mm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Wx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  uf(t.outputLen), uf(t.blockLen);
}
function Zx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Jx(t, e) {
  Mm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const wi = {
  number: uf,
  bool: Yx,
  bytes: Mm,
  hash: Wx,
  exists: Zx,
  output: Jx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const gd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), So = (t, e) => t << 32 - e | t >>> e, Qx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Qx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function tS(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function bh(t) {
  if (typeof t == "string" && (t = tS(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let _m = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function zi(t) {
  const e = (r) => t().update(bh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Pm = class extends _m {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, wi.hash(e);
    const r = bh(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, s = new Uint8Array(o);
    s.set(r.length > o ? e.create().update(r).digest() : r);
    for (let i = 0; i < s.length; i++)
      s[i] ^= 54;
    this.iHash.update(s), this.oHash = e.create();
    for (let i = 0; i < s.length; i++)
      s[i] ^= 106;
    this.oHash.update(s), s.fill(0);
  }
  update(e) {
    return wi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    wi.exists(this), wi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Iu = (t, e, n) => new Pm(t, e).update(n).digest();
Iu.create = (t, e) => new Pm(t, e);
function eS(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let xh = class extends _m {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = gd(this.buffer);
  }
  update(e) {
    wi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = bh(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = gd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    wi.exists(this), wi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    eS(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = gd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.length = o, e.pos = c, e.finished = s, e.destroyed = i, o % n && e.buffer.set(r), e;
  }
};
const nS = (t, e, n) => t & e ^ ~t & n, rS = (t, e, n) => t & e ^ t & n ^ e & n, oS = new Uint32Array([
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
]), Ss = new Uint32Array(64);
let Hm = class extends xh {
  constructor() {
    super(64, 32, 8, !1), this.A = xs[0] | 0, this.B = xs[1] | 0, this.C = xs[2] | 0, this.D = xs[3] | 0, this.E = xs[4] | 0, this.F = xs[5] | 0, this.G = xs[6] | 0, this.H = xs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ss[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ss[u - 15], w = Ss[u - 2], v = So(g, 7) ^ So(g, 18) ^ g >>> 3, y = So(w, 17) ^ So(w, 19) ^ w >>> 10;
      Ss[u] = y + Ss[u - 7] + v + Ss[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = So(c, 6) ^ So(c, 11) ^ So(c, 25), w = h + g + nS(c, a, d) + oS[u] + Ss[u] | 0, y = (So(r, 2) ^ So(r, 13) ^ So(r, 22)) + rS(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    Ss.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, sS = class extends Hm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ca = zi(() => new Hm());
zi(() => new sS());
const iS = {}, Um = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: iS
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const je = BigInt(0), wn = BigInt(1), qs = BigInt(2), bc = BigInt(3), E0 = BigInt(8), an = Object.freeze({
  a: je,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: wn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), $0 = (t, e) => (t + e / qs) / e, el = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = an, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -wn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), o = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), s = n, i = BigInt("0x100000000000000000000000000000000"), c = $0(s * t, e), a = $0(-r * t, e);
    let d = _t(t - c * n - a * o, e), h = _t(-c * r - a * s, e);
    const u = d > i, g = h > i;
    if (u && (d = e - d), g && (h = e - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: g, k2: h };
  }
}, ho = 32, Ci = 32, Om = 32, ql = ho + 1, Yl = 2 * ho + 1;
function I0(t) {
  const { a: e, b: n } = an, r = _t(t * t), o = _t(r * t);
  return _t(o + e * t + n);
}
const nl = an.a === je;
class Sh extends Error {
  constructor(e) {
    super(e);
  }
}
function L0(t) {
  if (!(t instanceof Ye))
    throw new TypeError("JacobianPoint expected");
}
class Ye {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof Be))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(Be.ZERO) ? Ye.ZERO : new Ye(e.x, e.y, wn);
  }
  static toAffineBatch(e) {
    const n = dS(e.map((r) => r.z));
    return e.map((r, o) => r.toAffine(n[o]));
  }
  static normalizeZ(e) {
    return Ye.toAffineBatch(e).map(Ye.fromAffine);
  }
  equals(e) {
    L0(e);
    const { x: n, y: r, z: o } = this, { x: s, y: i, z: c } = e, a = _t(o * o), d = _t(c * c), h = _t(n * d), u = _t(s * a), g = _t(_t(r * c) * d), w = _t(_t(i * o) * a);
    return h === u && g === w;
  }
  negate() {
    return new Ye(this.x, _t(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, o = _t(e * e), s = _t(n * n), i = _t(s * s), c = e + s, a = _t(qs * (_t(c * c) - o - i)), d = _t(bc * o), h = _t(d * d), u = _t(h - qs * a), g = _t(d * (a - u) - E0 * i), w = _t(qs * n * r);
    return new Ye(u, g, w);
  }
  add(e) {
    L0(e);
    const { x: n, y: r, z: o } = this, { x: s, y: i, z: c } = e;
    if (s === je || i === je)
      return this;
    if (n === je || r === je)
      return e;
    const a = _t(o * o), d = _t(c * c), h = _t(n * d), u = _t(s * a), g = _t(_t(r * c) * d), w = _t(_t(i * o) * a), v = _t(u - h), y = _t(w - g);
    if (v === je)
      return y === je ? this.double() : Ye.ZERO;
    const E = _t(v * v), H = _t(v * E), O = _t(h * E), k = _t(y * y - H - qs * O), C = _t(y * (O - k) - g * H), N = _t(o * c * v);
    return new Ye(k, C, N);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Ye.ZERO;
    if (typeof e == "bigint" && e === je)
      return n;
    let r = B0(e);
    if (r === wn)
      return this;
    if (!nl) {
      let u = n, g = this;
      for (; r > je; )
        r & wn && (u = u.add(g)), g = g.double(), r >>= wn;
      return u;
    }
    let { k1neg: o, k1: s, k2neg: i, k2: c } = el.splitScalar(r), a = n, d = n, h = this;
    for (; s > je || c > je; )
      s & wn && (a = a.add(h)), c & wn && (d = d.add(h)), h = h.double(), s >>= wn, c >>= wn;
    return o && (a = a.negate()), i && (d = d.negate()), d = new Ye(_t(d.x * el.beta), d.y, d.z), a.add(d);
  }
  precomputeWindow(e) {
    const n = nl ? 128 / e + 1 : 256 / e + 1, r = [];
    let o = this, s = o;
    for (let i = 0; i < n; i++) {
      s = o, r.push(s);
      for (let c = 1; c < 2 ** (e - 1); c++)
        s = s.add(o), r.push(s);
      o = s.double();
    }
    return r;
  }
  wNAF(e, n) {
    !n && this.equals(Ye.BASE) && (n = Be.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let o = n && df.get(n);
    o || (o = this.precomputeWindow(r), n && r !== 1 && (o = Ye.normalizeZ(o), df.set(n, o)));
    let s = Ye.ZERO, i = Ye.BASE;
    const c = 1 + (nl ? 128 / r : 256 / r), a = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, u = BigInt(r);
    for (let g = 0; g < c; g++) {
      const w = g * a;
      let v = Number(e & d);
      e >>= u, v > a && (v -= h, e += wn);
      const y = w, E = w + Math.abs(v) - 1, H = g % 2 !== 0, O = v < 0;
      v === 0 ? i = i.add(rl(H, o[y])) : s = s.add(rl(O, o[E]));
    }
    return { p: s, f: i };
  }
  multiply(e, n) {
    let r = B0(e), o, s;
    if (nl) {
      const { k1neg: i, k1: c, k2neg: a, k2: d } = el.splitScalar(r);
      let { p: h, f: u } = this.wNAF(c, n), { p: g, f: w } = this.wNAF(d, n);
      h = rl(i, h), g = rl(a, g), g = new Ye(_t(g.x * el.beta), g.y, g.z), o = h.add(g), s = u.add(w);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      o = i, s = c;
    }
    return Ye.normalizeZ([o, s])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: o } = this, s = this.equals(Ye.ZERO);
    e == null && (e = s ? E0 : Xa(o));
    const i = e, c = _t(i * i), a = _t(c * i), d = _t(n * c), h = _t(r * a), u = _t(o * i);
    if (s)
      return Be.ZERO;
    if (u !== wn)
      throw new Error("invZ was invalid");
    return new Be(d, h);
  }
}
Ye.BASE = new Ye(an.Gx, an.Gy, wn);
Ye.ZERO = new Ye(je, wn, je);
function rl(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const df = /* @__PURE__ */ new WeakMap();
class Be {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, df.delete(this);
  }
  hasEvenY() {
    return this.y % qs === je;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = zr(n ? e : e.subarray(1));
    if (!Ol(r))
      throw new Error("Point is not on curve");
    const o = I0(r);
    let s = uS(o);
    const i = (s & wn) === wn;
    n ? i && (s = _t(-s)) : (e[0] & 1) === 1 !== i && (s = _t(-s));
    const c = new Be(r, s);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = zr(e.subarray(1, ho + 1)), r = zr(e.subarray(ho + 1, ho * 2 + 1)), o = new Be(n, r);
    return o.assertValidity(), o;
  }
  static fromHex(e) {
    const n = _o(e), r = n.length, o = n[0];
    if (r === ho)
      return this.fromCompressedHex(n);
    if (r === ql && (o === 2 || o === 3))
      return this.fromCompressedHex(n);
    if (r === Yl && o === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${ql} compressed bytes or ${Yl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return Be.BASE.multiply(Ti(e));
  }
  static fromSignature(e, n, r) {
    const { r: o, s } = jm(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = vh(_o(e)), { n: c } = an, a = r === 2 || r === 3 ? o + c : o, d = Xa(a, c), h = _t(-i * d, c), u = _t(s * d, c), g = r & 1 ? "03" : "02", w = Be.fromHex(g + Ws(a)), v = Be.BASE.multiplyAndAddUnsafe(w, h, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return Zs(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Ws(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Ws(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!Ol(n) || !Ol(r))
      throw new Error(e);
    const o = _t(r * r), s = I0(n);
    if (_t(o - s) !== je)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new Be(this.x, _t(-this.y));
  }
  double() {
    return Ye.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Ye.fromAffine(this).add(Ye.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Ye.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const o = Ye.fromAffine(this), s = n === je || n === wn || this !== Be.BASE ? o.multiplyUnsafe(n) : o.multiply(n), i = Ye.fromAffine(e).multiplyUnsafe(r), c = s.add(i);
    return c.equals(Ye.ZERO) ? void 0 : c.toAffine();
  }
}
Be.BASE = new Be(an.Gx, an.Gy);
Be.ZERO = new Be(je, je);
function C0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function T0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ta(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: zr(n), left: t.subarray(e + 2) };
}
function aS(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${Ta(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = T0(t.subarray(2)), { data: r, left: o } = T0(n);
  if (o.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ta(o)}`);
  return { r: e, s: r };
}
class Rr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const o = n ? Ta(e) : e;
    if (o.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Rr(Wl(o.slice(0, 64)), Wl(o.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s: o } = aS(n ? e : Zs(e));
    return new Rr(r, o);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Na(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Na(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = an.n >> wn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Rr(this.r, _t(-this.s, an.n)) : this;
  }
  toDERRawBytes() {
    return Zs(this.toDERHex());
  }
  toDERHex() {
    const e = C0(lc(this.s)), n = C0(lc(this.r)), r = e.length / 2, o = n.length / 2, s = lc(r), i = lc(o);
    return `30${lc(o + r + 4)}02${i}${n}02${s}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Zs(this.toCompactHex());
  }
  toCompactHex() {
    return Ws(this.r) + Ws(this.s);
  }
}
function Xs(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, o) => r + o.length, 0), n = new Uint8Array(e);
  for (let r = 0, o = 0; r < t.length; r++) {
    const s = t[r];
    n.set(s, o), o += s.length;
  }
  return n;
}
const cS = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ta(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += cS[t[n]];
  return e;
}
const lS = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Ws(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(je <= t && t < lS))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Ba(t) {
  const e = Zs(Ws(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function lc(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Wl(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Zs(t) {
  if (typeof t != "string")
    throw new TypeError("hexToBytes: expected string, got " + typeof t);
  if (t.length % 2)
    throw new Error("hexToBytes: received invalid unpadded hex" + t.length);
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, o = t.slice(r, r + 2), s = Number.parseInt(o, 16);
    if (Number.isNaN(s) || s < 0)
      throw new Error("Invalid byte sequence");
    e[n] = s;
  }
  return e;
}
function zr(t) {
  return Wl(Ta(t));
}
function _o(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Zs(t);
}
function B0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && Na(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function _t(t, e = an.P) {
  const n = t % e;
  return n >= je ? n : e + n;
}
function Wr(t, e) {
  const { P: n } = an;
  let r = t;
  for (; e-- > je; )
    r *= r, r %= n;
  return r;
}
function uS(t) {
  const { P: e } = an, n = BigInt(6), r = BigInt(11), o = BigInt(22), s = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, d = a * a * t % e, h = Wr(d, bc) * d % e, u = Wr(h, bc) * d % e, g = Wr(u, qs) * a % e, w = Wr(g, r) * g % e, v = Wr(w, o) * w % e, y = Wr(v, i) * v % e, E = Wr(y, c) * y % e, H = Wr(E, i) * v % e, O = Wr(H, bc) * d % e, k = Wr(O, s) * w % e, C = Wr(k, n) * a % e, N = Wr(C, qs);
  if (N * N % e !== t)
    throw new Error("Cannot find square root");
  return N;
}
function Xa(t, e = an.P) {
  if (t === je || e <= je)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = _t(t, e), r = e, o = je, s = wn;
  for (; n !== je; ) {
    const c = r / n, a = r % n, d = o - s * c;
    r = n, n = a, o = s, s = d;
  }
  if (r !== wn)
    throw new Error("invert: does not exist");
  return _t(o, e);
}
function dS(t, e = an.P) {
  const n = new Array(t.length), r = t.reduce((s, i, c) => i === je ? s : (n[c] = s, _t(s * i, e)), wn), o = Xa(r, e);
  return t.reduceRight((s, i, c) => i === je ? s : (n[c] = _t(s * n[c], e), _t(s * i, e)), o), n;
}
function fS(t) {
  const e = t.length * 8 - Ci * 8, n = zr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function vh(t, e = !1) {
  const n = fS(t);
  if (e)
    return n;
  const { n: r } = an;
  return n >= r ? n - r : n;
}
let Aa, xc;
class Dm {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return Nn.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return xc(this.k, ...e);
  }
  checkSync() {
    if (typeof xc != "function")
      throw new Sh("hmacSha256Sync needs to be set");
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
    return Xs(...n);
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
    return Xs(...n);
  }
}
function Na(t) {
  return je < t && t < an.n;
}
function Ol(t) {
  return je < t && t < an.P;
}
function Fm(t, e, n, r = !0) {
  const { n: o } = an, s = vh(t, !0);
  if (!Na(s))
    return;
  const i = Xa(s, o), c = Be.BASE.multiply(s), a = _t(c.x, o);
  if (a === je)
    return;
  const d = _t(i * _t(e + n * a, o), o);
  if (d === je)
    return;
  let h = new Rr(a, d), u = (c.x === h.r ? 0 : 2) | Number(c.y & wn);
  return r && h.hasHighS() && (h = h.normalizeS(), u ^= 1), { sig: h, recovery: u };
}
function Ti(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Ci)
      throw new Error("Expected 32 bytes of private key");
    e = Wl(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Ci)
      throw new Error("Expected 32 bytes of private key");
    e = zr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!Na(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function kh(t) {
  return t instanceof Be ? (t.assertValidity(), t) : Be.fromHex(t);
}
function jm(t) {
  if (t instanceof Rr)
    return t.assertValidity(), t;
  try {
    return Rr.fromDER(t);
  } catch {
    return Rr.fromCompact(t);
  }
}
function jc(t, e = !1) {
  return Be.fromPrivateKey(t).toRawBytes(e);
}
function hS(t, e, n, r = !1) {
  return Be.fromSignature(t, e, n).toRawBytes(r);
}
function N0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === ql || r === Yl : n ? r === ql * 2 || r === Yl * 2 : t instanceof Be;
}
function Ah(t, e, n = !1) {
  if (N0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!N0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = kh(e);
  return r.assertValidity(), r.multiply(Ti(t)).toRawBytes(n);
}
function Rm(t) {
  const e = t.length > ho ? t.slice(0, ho) : t;
  return zr(e);
}
function pS(t) {
  const e = Rm(t), n = _t(e, an.n);
  return zm(n < je ? e : n);
}
function zm(t) {
  return Ba(t);
}
function Vm(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = _o(t), o = Ti(e), s = [zm(o), pS(r)];
  if (n != null) {
    n === !0 && (n = Nn.randomBytes(ho));
    const a = _o(n);
    if (a.length !== ho)
      throw new Error(`sign: Expected ${ho} bytes of extra data`);
    s.push(a);
  }
  const i = Xs(...s), c = Rm(r);
  return { seed: i, m: c, d: o };
}
function Gm(t, e) {
  const { sig: n, recovery: r } = t, { der: o, recovered: s } = Object.assign({ canonical: !0, der: !0 }, e), i = o ? n.toDERRawBytes() : n.toCompactRawBytes();
  return s ? [i, r] : i;
}
async function gS(t, e, n = {}) {
  const { seed: r, m: o, d: s } = Vm(t, e, n.extraEntropy), i = new Dm(Om, Ci);
  await i.reseed(r);
  let c;
  for (; !(c = Fm(await i.generate(), o, s, n.canonical)); )
    await i.reseed();
  return Gm(c, n);
}
function Lu(t, e, n = {}) {
  const { seed: r, m: o, d: s } = Vm(t, e, n.extraEntropy), i = new Dm(Om, Ci);
  i.reseedSync(r);
  let c;
  for (; !(c = Fm(i.generateSync(), o, s, n.canonical)); )
    i.reseedSync();
  return Gm(c, n);
}
const yS = { strict: !0 };
function mS(t, e, n, r = yS) {
  let o;
  try {
    o = jm(t), e = _o(e);
  } catch {
    return !1;
  }
  const { r: s, s: i } = o;
  if (r.strict && o.hasHighS())
    return !1;
  const c = vh(e);
  let a;
  try {
    a = kh(n);
  } catch {
    return !1;
  }
  const { n: d } = an, h = Xa(i, d), u = _t(c * h, d), g = _t(s * h, d), w = Be.BASE.multiplyAndAddUnsafe(a, u, g);
  return w ? _t(w.x, d) === s : !1;
}
function Zl(t) {
  return _t(zr(t), an.n);
}
class Ma {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = _o(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = zr(n.subarray(0, 32)), o = zr(n.subarray(32, 64));
    return new Ma(r, o);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Ol(e) || !Na(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Ws(this.r) + Ws(this.s);
  }
  toRawBytes() {
    return Zs(this.toHex());
  }
}
function wS(t) {
  return Be.fromPrivateKey(t).toRawX();
}
class Xm {
  constructor(e, n, r = Nn.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = _o(e);
    const { x: o, scalar: s } = this.getScalar(Ti(n));
    if (this.px = o, this.d = s, this.rand = _o(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = Be.fromPrivateKey(e), r = n.hasEvenY() ? e : an.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Ba(e ^ zr(n));
  }
  finalizeNonce(e) {
    const n = _t(zr(e), an.n);
    if (n === je)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: o, scalar: s } = this.getScalar(n);
    return { R: r, rx: o, k: s };
  }
  finalizeSig(e, n, r, o) {
    return new Ma(e.x, _t(n + r * o, an.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: o } = this, s = Nn.taggedHash, i = this.initNonce(n, await s(Gs.aux, o)), { R: c, rx: a, k: d } = this.finalizeNonce(await s(Gs.nonce, i, r, e)), h = Zl(await s(Gs.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
    return await Ym(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: o } = this, s = Nn.taggedHashSync, i = this.initNonce(n, s(Gs.aux, o)), { R: c, rx: a, k: d } = this.finalizeNonce(s(Gs.nonce, i, r, e)), h = Zl(s(Gs.challenge, a, r, e)), u = this.finalizeSig(c, d, h, n);
    return Wm(u, e, r) || this.error(), u;
  }
}
async function bS(t, e, n) {
  return new Xm(t, e, n).calc();
}
function xS(t, e, n) {
  return new Xm(t, e, n).calcSync();
}
function Km(t, e, n) {
  const r = t instanceof Ma, o = r ? t : Ma.fromHex(t);
  return r && o.assertValidity(), {
    ...o,
    m: _o(e),
    P: kh(n)
  };
}
function qm(t, e, n, r) {
  const o = Be.BASE.multiplyAndAddUnsafe(e, Ti(n), _t(-r, an.n));
  return !(!o || !o.hasEvenY() || o.x !== t);
}
async function Ym(t, e, n) {
  try {
    const { r, s: o, m: s, P: i } = Km(t, e, n), c = Zl(await Nn.taggedHash(Gs.challenge, Ba(r), i.toRawX(), s));
    return qm(r, i, o, c);
  } catch {
    return !1;
  }
}
function Wm(t, e, n) {
  try {
    const { r, s: o, m: s, P: i } = Km(t, e, n), c = Zl(Nn.taggedHashSync(Gs.challenge, Ba(r), i.toRawX(), s));
    return qm(r, i, o, c);
  } catch (r) {
    if (r instanceof Sh)
      throw r;
    return !1;
  }
}
const SS = {
  Signature: Ma,
  getPublicKey: wS,
  sign: bS,
  verify: Ym,
  signSync: xS,
  verifySync: Wm
};
Be.BASE._setWindowSize(8);
const Nr = {
  node: Um,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Gs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, ol = {}, Nn = {
  bytesToHex: Ta,
  hexToBytes: Zs,
  concatBytes: Xs,
  mod: _t,
  invert: Xa,
  isValidPrivateKey(t) {
    try {
      return Ti(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ba,
  _normalizePrivateKey: Ti,
  hashToPrivateKey: (t) => {
    t = _o(t);
    const e = Ci + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = _t(zr(t), an.n - wn) + wn;
    return Ba(n);
  },
  randomBytes: (t = 32) => {
    if (Nr.web)
      return Nr.web.getRandomValues(new Uint8Array(t));
    if (Nr.node) {
      const { randomBytes: e } = Nr.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Nn.hashToPrivateKey(Nn.randomBytes(Ci + 8)),
  precompute(t = 8, e = Be.BASE) {
    const n = e === Be.BASE ? e : new Be(e.x, e.y);
    return n._setWindowSize(t), n.multiply(bc), n;
  },
  sha256: async (...t) => {
    if (Nr.web) {
      const e = await Nr.web.subtle.digest("SHA-256", Xs(...t));
      return new Uint8Array(e);
    } else if (Nr.node) {
      const { createHash: e } = Nr.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Nr.web) {
      const n = await Nr.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Xs(...e), o = await Nr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(o);
    } else if (Nr.node) {
      const { createHmac: n } = Nr.node, r = n("sha256", t);
      return e.forEach((o) => r.update(o)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = ol[t];
    if (n === void 0) {
      const r = await Nn.sha256(Uint8Array.from(t, (o) => o.charCodeAt(0)));
      n = Xs(r, r), ol[t] = n;
    }
    return Nn.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof Aa != "function")
      throw new Sh("sha256Sync is undefined, you need to set it");
    let n = ol[t];
    if (n === void 0) {
      const r = Aa(Uint8Array.from(t, (o) => o.charCodeAt(0)));
      n = Xs(r, r), ol[t] = n;
    }
    return Aa(n, ...e);
  },
  _JacobianPoint: Ye
};
Object.defineProperties(Nn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Aa;
    },
    set(t) {
      Aa || (Aa = t);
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
const vS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: an,
  Point: Be,
  Signature: Rr,
  getPublicKey: jc,
  getSharedSecret: Ah,
  recoverPublicKey: hS,
  schnorr: SS,
  sign: gS,
  signSync: Lu,
  utils: Nn,
  verify: mS
}, Symbol.toStringTag, { value: "Module" }));
var Rc = {};
Rc.byteLength = IS;
var kS = Rc.toByteArray = CS, AS = Rc.fromByteArray = NS, Lo = [], Jr = [], ES = typeof Uint8Array < "u" ? Uint8Array : Array, yd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var ca = 0, $S = yd.length; ca < $S; ++ca)
  Lo[ca] = yd[ca], Jr[yd.charCodeAt(ca)] = ca;
Jr[45] = 62;
Jr[95] = 63;
function Zm(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function IS(t) {
  var e = Zm(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function LS(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function CS(t) {
  var e, n = Zm(t), r = n[0], o = n[1], s = new ES(LS(t, r, o)), i = 0, c = o > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    e = Jr[t.charCodeAt(a)] << 18 | Jr[t.charCodeAt(a + 1)] << 12 | Jr[t.charCodeAt(a + 2)] << 6 | Jr[t.charCodeAt(a + 3)], s[i++] = e >> 16 & 255, s[i++] = e >> 8 & 255, s[i++] = e & 255;
  return o === 2 && (e = Jr[t.charCodeAt(a)] << 2 | Jr[t.charCodeAt(a + 1)] >> 4, s[i++] = e & 255), o === 1 && (e = Jr[t.charCodeAt(a)] << 10 | Jr[t.charCodeAt(a + 1)] << 4 | Jr[t.charCodeAt(a + 2)] >> 2, s[i++] = e >> 8 & 255, s[i++] = e & 255), s;
}
function TS(t) {
  return Lo[t >> 18 & 63] + Lo[t >> 12 & 63] + Lo[t >> 6 & 63] + Lo[t & 63];
}
function BS(t, e, n) {
  for (var r, o = [], s = e; s < n; s += 3)
    r = (t[s] << 16 & 16711680) + (t[s + 1] << 8 & 65280) + (t[s + 2] & 255), o.push(TS(r));
  return o.join("");
}
function NS(t) {
  for (var e, n = t.length, r = n % 3, o = [], s = 16383, i = 0, c = n - r; i < c; i += s)
    o.push(BS(t, i, i + s > c ? c : i + s));
  return r === 1 ? (e = t[n - 1], o.push(
    Lo[e >> 2] + Lo[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], o.push(
    Lo[e >> 10] + Lo[e >> 4 & 63] + Lo[e << 2 & 63] + "="
  )), o.join("");
}
function MS() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const _S = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function PS() {
  if (MS())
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
    throw new Error(_S);
  }
}
class HS {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, o) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const s = this.createCipher(e, n, r), i = new Uint8Array(Mo(s.update(o), s.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, o) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const s = this.createDecipher(e, n, r), i = new Uint8Array(Mo(s.update(o), s.final()));
    return Promise.resolve(i);
  }
}
class US {
  constructor(e) {
    this.subtleCrypto = e;
  }
  async encrypt(e, n, r, o) {
    let s, i;
    if (e === "aes-128-cbc")
      s = "AES-CBC", i = 128;
    else if (e === "aes-256-cbc")
      s = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const c = await this.subtleCrypto.importKey("raw", n, { name: s, length: i }, !1, ["encrypt"]), a = await this.subtleCrypto.encrypt({ name: s, iv: r }, c, o);
    return new Uint8Array(a);
  }
  async decrypt(e, n, r, o) {
    let s, i;
    if (e === "aes-128-cbc")
      s = "AES-CBC", i = 128;
    else if (e === "aes-256-cbc")
      s = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const c = await this.subtleCrypto.importKey("raw", n, { name: s, length: i }, !1, ["decrypt"]), a = await this.subtleCrypto.decrypt({ name: s, iv: r }, c, o);
    return new Uint8Array(a);
  }
}
async function Jm() {
  const t = await PS();
  return t.name === "subtleCrypto" ? new US(t.lib) : new HS(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function OS(t) {
  if (t.length >= 255)
    throw new TypeError("Alphabet too long");
  for (var e = new Uint8Array(256), n = 0; n < e.length; n++)
    e[n] = 255;
  for (var r = 0; r < t.length; r++) {
    var o = t.charAt(r), s = o.charCodeAt(0);
    if (e[s] !== 255)
      throw new TypeError(o + " is ambiguous");
    e[s] = r;
  }
  var i = t.length, c = t.charAt(0), a = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function h(w) {
    if (w instanceof Uint8Array || (ArrayBuffer.isView(w) ? w = new Uint8Array(w.buffer, w.byteOffset, w.byteLength) : Array.isArray(w) && (w = Uint8Array.from(w))), !(w instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (w.length === 0)
      return "";
    for (var v = 0, y = 0, E = 0, H = w.length; E !== H && w[E] === 0; )
      E++, v++;
    for (var O = (H - E) * d + 1 >>> 0, k = new Uint8Array(O); E !== H; ) {
      for (var C = w[E], N = 0, J = O - 1; (C !== 0 || N < y) && J !== -1; J--, N++)
        C += 256 * k[J] >>> 0, k[J] = C % i >>> 0, C = C / i >>> 0;
      if (C !== 0)
        throw new Error("Non-zero carry");
      y = N, E++;
    }
    for (var rt = O - y; rt !== O && k[rt] === 0; )
      rt++;
    for (var Z = c.repeat(v); rt < O; ++rt)
      Z += t.charAt(k[rt]);
    return Z;
  }
  function u(w) {
    if (typeof w != "string")
      throw new TypeError("Expected String");
    if (w.length === 0)
      return new Uint8Array();
    for (var v = 0, y = 0, E = 0; w[v] === c; )
      y++, v++;
    for (var H = (w.length - v) * a + 1 >>> 0, O = new Uint8Array(H); w[v]; ) {
      var k = w.charCodeAt(v);
      if (k > 255)
        return;
      var C = e[k];
      if (C === 255)
        return;
      for (var N = 0, J = H - 1; (C !== 0 || N < E) && J !== -1; J--, N++)
        C += i * O[J] >>> 0, O[J] = C % 256 >>> 0, C = C / 256 >>> 0;
      if (C !== 0)
        throw new Error("Non-zero carry");
      E = N, v++;
    }
    for (var rt = H - E; rt !== H && O[rt] === 0; )
      rt++;
    for (var Z = new Uint8Array(y + (H - rt)), R = y; rt !== H; )
      Z[R++] = O[rt++];
    return Z;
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
var Qm = OS;
const DS = Qm, FS = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var jS = DS(FS);
const RS = /* @__PURE__ */ vm(jS), zS = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), tw = Uint8Array.from({ length: 16 }, (t, e) => e), VS = tw.map((t) => (9 * t + 5) % 16);
let Eh = [tw], $h = [VS];
for (let t = 0; t < 4; t++)
  for (let e of [Eh, $h])
    e.push(e[t].map((n) => zS[n]));
const ew = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), GS = Eh.map((t, e) => t.map((n) => ew[e][n])), XS = $h.map((t, e) => t.map((n) => ew[e][n])), KS = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), qS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), sl = (t, e) => t << e | t >>> 32 - e;
function M0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const il = new Uint32Array(16);
let YS = class extends xh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: o, h4: s } = this;
    return [e, n, r, o, s];
  }
  set(e, n, r, o, s) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = o | 0, this.h4 = s | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      il[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = KS[w], E = qS[w], H = Eh[w], O = $h[w], k = GS[w], C = XS[w];
      for (let N = 0; N < 16; N++) {
        const J = sl(r + M0(w, s, c, d) + il[H[N]] + y, k[N]) + u | 0;
        r = u, u = d, d = sl(c, 10) | 0, c = s, s = J;
      }
      for (let N = 0; N < 16; N++) {
        const J = sl(o + M0(v, i, a, h) + il[O[N]] + E, C[N]) + g | 0;
        o = g, g = h, h = sl(a, 10) | 0, a = i, i = J;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const WS = zi(() => new YS());
function ZS(t) {
  return WS(t);
}
const al = BigInt(2 ** 32 - 1), ff = BigInt(32);
function nw(t, e = !1) {
  return e ? { h: Number(t & al), l: Number(t >> ff & al) } : { h: Number(t >> ff & al) | 0, l: Number(t & al) | 0 };
}
function JS(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = nw(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const QS = (t, e) => BigInt(t >>> 0) << ff | BigInt(e >>> 0), tv = (t, e, n) => t >>> n, ev = (t, e, n) => t << 32 - n | e >>> n, nv = (t, e, n) => t >>> n | e << 32 - n, rv = (t, e, n) => t << 32 - n | e >>> n, ov = (t, e, n) => t << 64 - n | e >>> n - 32, sv = (t, e, n) => t >>> n - 32 | e << 64 - n, iv = (t, e) => e, av = (t, e) => t, cv = (t, e, n) => t << n | e >>> 32 - n, lv = (t, e, n) => e << n | t >>> 32 - n, uv = (t, e, n) => e << n - 32 | t >>> 64 - n, dv = (t, e, n) => t << n - 32 | e >>> 64 - n;
function fv(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const hv = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), pv = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, gv = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), yv = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, mv = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), wv = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, xe = {
  fromBig: nw,
  split: JS,
  toBig: QS,
  shrSH: tv,
  shrSL: ev,
  rotrSH: nv,
  rotrSL: rv,
  rotrBH: ov,
  rotrBL: sv,
  rotr32H: iv,
  rotr32L: av,
  rotlSH: cv,
  rotlSL: lv,
  rotlBH: uv,
  rotlBL: dv,
  add: fv,
  add3L: hv,
  add3H: pv,
  add4L: gv,
  add4H: yv,
  add5H: wv,
  add5L: mv
}, [bv, xv] = xe.split([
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
let Cu = class extends xh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      vs[k] = e.getUint32(n), ks[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = vs[k - 15] | 0, N = ks[k - 15] | 0, J = xe.rotrSH(C, N, 1) ^ xe.rotrSH(C, N, 8) ^ xe.shrSH(C, N, 7), rt = xe.rotrSL(C, N, 1) ^ xe.rotrSL(C, N, 8) ^ xe.shrSL(C, N, 7), Z = vs[k - 2] | 0, R = ks[k - 2] | 0, b = xe.rotrSH(Z, R, 19) ^ xe.rotrBH(Z, R, 61) ^ xe.shrSH(Z, R, 6), B = xe.rotrSL(Z, R, 19) ^ xe.rotrBL(Z, R, 61) ^ xe.shrSL(Z, R, 6), K = xe.add4L(rt, B, ks[k - 7], ks[k - 16]), P = xe.add4H(K, J, b, vs[k - 7], vs[k - 16]);
      vs[k] = P | 0, ks[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = xe.rotrSH(u, g, 14) ^ xe.rotrSH(u, g, 18) ^ xe.rotrBH(u, g, 41), N = xe.rotrSL(u, g, 14) ^ xe.rotrSL(u, g, 18) ^ xe.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = xe.add5L(O, N, rt, xv[k], ks[k]), R = xe.add5H(Z, H, C, J, bv[k], vs[k]), b = Z | 0, B = xe.rotrSH(r, o, 28) ^ xe.rotrBH(r, o, 34) ^ xe.rotrBH(r, o, 39), K = xe.rotrSL(r, o, 28) ^ xe.rotrBL(r, o, 34) ^ xe.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = xe.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = xe.add3L(b, K, ot);
      r = xe.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = xe.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = xe.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = xe.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = xe.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = xe.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = xe.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = xe.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = xe.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    vs.fill(0), ks.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Sv = class extends Cu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, vv = class extends Cu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, kv = class extends Cu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Av = zi(() => new Cu());
zi(() => new Sv());
zi(() => new vv());
zi(() => new kv());
function rw(t) {
  return Ca(t);
}
function Ev(t) {
  return Av(t);
}
const $v = 0;
Nn.hmacSha256Sync = (t, ...e) => {
  const n = Iu.create(Ca, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Iv() {
  return oe(Nn.randomPrivateKey());
}
function Lv(t) {
  const e = Ca(Ca(t));
  return RS.encode(Mo(t, e).slice(0, t.length + 4));
}
function Cv(t, e) {
  return Lv(Mo(new Uint8Array([t]), e.slice(0, 20)));
}
function ow(t, e = $v) {
  const n = typeof t == "string" ? Ge(t) : t, r = ZS(rw(n));
  return Cv(e, r);
}
function sw(t) {
  const e = wh(t);
  return oe(jc(e.slice(0, 32), !0));
}
Nn.hmacSha256Sync = (t, ...e) => {
  const n = Iu.create(Ca, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var Jl;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(Jl || (Jl = {}));
async function Tv(t, e, n) {
  return await (await Jm()).encrypt("aes-256-cbc", e, t, n);
}
async function Bv(t, e, n) {
  return await (await Jm()).decrypt("aes-256-cbc", e, t, n);
}
function iw(t, e) {
  return Iu(Ca, t, e);
}
function Nv(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function aw(t) {
  const e = Ev(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function Mv(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function _v(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Jl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Jl.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !Mv(t))
    return e;
  try {
    return Be.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Pv(t, e, n, r) {
  const o = _v(t);
  if (!o.result)
    throw o;
  const s = Nn.randomPrivateKey(), i = jc(s, !0);
  let c = Ah(s, t, !0);
  c = c.slice(1);
  const a = aw(c), d = Nn.randomBytes(16), h = await Tv(d, a.encryptionKey, e), u = Mo(d, i, h), g = iw(a.hmacKey, u);
  let w;
  if (!r || r === "hex")
    w = oe(h);
  else if (r === "base64")
    w = AS(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: oe(d),
    ephemeralPK: oe(i),
    cipherText: w,
    mac: oe(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function cw(t, e) {
  if (!e.ephemeralPK)
    throw new S0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = Ah(t, n, !0);
  r = r.slice(1);
  const o = aw(r), s = Ge(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Ge(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = kS(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const c = Mo(s, Ge(n), i), a = iw(o.hmacKey, c), d = Ge(e.mac);
  if (!Nv(d, a))
    throw new S0("Decryption failed: failure in MAC check");
  const h = await Bv(s, o.encryptionKey, i);
  return e.wasString ? Fc(h) : h;
}
function Hv(t, e) {
  const n = typeof e == "string" ? Ri(e) : e, r = sw(t), o = rw(n), s = Lu(o, t);
  return {
    signature: oe(s),
    publicKey: r
  };
}
async function Uv(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = sw(n.privateKey);
  }
  const o = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", s = typeof t == "string" ? Ri(t) : t, i = await Pv(n.publicKey, s, o, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = Hv(r, c), d = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Ov(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return cw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var er = {}, _a = {}, pr = {};
Object.defineProperty(pr, "__esModule", { value: !0 });
pr.decode = pr.encode = pr.unescape = pr.escape = pr.pad = void 0;
const lw = Rc;
function Ih(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
pr.pad = Ih;
function uw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
pr.escape = uw;
function dw(t) {
  return Ih(t).replace(/-/g, "+").replace(/_/g, "/");
}
pr.unescape = dw;
function Dv(t) {
  return uw((0, lw.fromByteArray)(new TextEncoder().encode(t)));
}
pr.encode = Dv;
function Fv(t) {
  return new TextDecoder().decode((0, lw.toByteArray)(Ih(dw(t))));
}
pr.decode = Fv;
var Tu = {}, Bu = {}, fw = {}, rs = {}, Nu = {};
Object.defineProperty(Nu, "__esModule", { value: !0 });
Nu.crypto = void 0;
Nu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = o, t.ahash = s, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = d, t.clean = h, t.createView = u, t.rotr = g, t.rotl = w, t.byteSwap = v, t.byteSwap32 = y, t.bytesToHex = O, t.hexToBytes = N, t.asyncLoop = rt, t.utf8ToBytes = Z, t.bytesToUtf8 = R, t.toBytes = b, t.kdfInputToBytes = B, t.concatBytes = K, t.checkOpts = P, t.createHasher = M, t.createOptHasher = ct, t.createXOFer = ft, t.randomBytes = St;
  const e = Nu;
  function n(_) {
    return _ instanceof Uint8Array || ArrayBuffer.isView(_) && _.constructor.name === "Uint8Array";
  }
  function r(_) {
    if (!Number.isSafeInteger(_) || _ < 0)
      throw new Error("positive integer expected, got " + _);
  }
  function o(_, ...G) {
    if (!n(_))
      throw new Error("Uint8Array expected");
    if (G.length > 0 && !G.includes(_.length))
      throw new Error("Uint8Array expected of length " + G + ", got length=" + _.length);
  }
  function s(_) {
    if (typeof _ != "function" || typeof _.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(_.outputLen), r(_.blockLen);
  }
  function i(_, G = !0) {
    if (_.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (G && _.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(_, G) {
    o(_);
    const Et = G.outputLen;
    if (_.length < Et)
      throw new Error("digestInto() expects output buffer of length at least " + Et);
  }
  function a(_) {
    return new Uint8Array(_.buffer, _.byteOffset, _.byteLength);
  }
  function d(_) {
    return new Uint32Array(_.buffer, _.byteOffset, Math.floor(_.byteLength / 4));
  }
  function h(..._) {
    for (let G = 0; G < _.length; G++)
      _[G].fill(0);
  }
  function u(_) {
    return new DataView(_.buffer, _.byteOffset, _.byteLength);
  }
  function g(_, G) {
    return _ << 32 - G | _ >>> G;
  }
  function w(_, G) {
    return _ << G | _ >>> 32 - G >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(_) {
    return _ << 24 & 4278190080 | _ << 8 & 16711680 | _ >>> 8 & 65280 | _ >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (_) => _ : (_) => v(_), t.byteSwapIfBE = t.swap8IfBE;
  function y(_) {
    for (let G = 0; G < _.length; G++)
      _[G] = v(_[G]);
    return _;
  }
  t.swap32IfBE = t.isLE ? (_) => _ : y;
  const E = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", H = /* @__PURE__ */ Array.from({ length: 256 }, (_, G) => G.toString(16).padStart(2, "0"));
  function O(_) {
    if (o(_), E)
      return _.toHex();
    let G = "";
    for (let Et = 0; Et < _.length; Et++)
      G += H[_[Et]];
    return G;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function C(_) {
    if (_ >= k._0 && _ <= k._9)
      return _ - k._0;
    if (_ >= k.A && _ <= k.F)
      return _ - (k.A - 10);
    if (_ >= k.a && _ <= k.f)
      return _ - (k.a - 10);
  }
  function N(_) {
    if (typeof _ != "string")
      throw new Error("hex string expected, got " + typeof _);
    if (E)
      return Uint8Array.fromHex(_);
    const G = _.length, Et = G / 2;
    if (G % 2)
      throw new Error("hex string expected, got unpadded hex of length " + G);
    const Dt = new Uint8Array(Et);
    for (let Tt = 0, jt = 0; Tt < Et; Tt++, jt += 2) {
      const Wt = C(_.charCodeAt(jt)), Pt = C(_.charCodeAt(jt + 1));
      if (Wt === void 0 || Pt === void 0) {
        const yt = _[jt] + _[jt + 1];
        throw new Error('hex string expected, got non-hex character "' + yt + '" at index ' + jt);
      }
      Dt[Tt] = Wt * 16 + Pt;
    }
    return Dt;
  }
  const J = async () => {
  };
  t.nextTick = J;
  async function rt(_, G, Et) {
    let Dt = Date.now();
    for (let Tt = 0; Tt < _; Tt++) {
      Et(Tt);
      const jt = Date.now() - Dt;
      jt >= 0 && jt < G || (await (0, t.nextTick)(), Dt += jt);
    }
  }
  function Z(_) {
    if (typeof _ != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(_));
  }
  function R(_) {
    return new TextDecoder().decode(_);
  }
  function b(_) {
    return typeof _ == "string" && (_ = Z(_)), o(_), _;
  }
  function B(_) {
    return typeof _ == "string" && (_ = Z(_)), o(_), _;
  }
  function K(..._) {
    let G = 0;
    for (let Dt = 0; Dt < _.length; Dt++) {
      const Tt = _[Dt];
      o(Tt), G += Tt.length;
    }
    const Et = new Uint8Array(G);
    for (let Dt = 0, Tt = 0; Dt < _.length; Dt++) {
      const jt = _[Dt];
      Et.set(jt, Tt), Tt += jt.length;
    }
    return Et;
  }
  function P(_, G) {
    if (G !== void 0 && {}.toString.call(G) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(_, G);
  }
  class ot {
  }
  t.Hash = ot;
  function M(_) {
    const G = (Dt) => _().update(b(Dt)).digest(), Et = _();
    return G.outputLen = Et.outputLen, G.blockLen = Et.blockLen, G.create = () => _(), G;
  }
  function ct(_) {
    const G = (Dt, Tt) => _(Tt).update(b(Dt)).digest(), Et = _({});
    return G.outputLen = Et.outputLen, G.blockLen = Et.blockLen, G.create = (Dt) => _(Dt), G;
  }
  function ft(_) {
    const G = (Dt, Tt) => _(Tt).update(b(Dt)).digest(), Et = _({});
    return G.outputLen = Et.outputLen, G.blockLen = Et.blockLen, G.create = (Dt) => _(Dt), G;
  }
  t.wrapConstructor = M, t.wrapConstructorWithOpts = ct, t.wrapXOFConstructorWithOpts = ft;
  function St(_ = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(_));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(_));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(rs);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = rs;
  class n extends e.Hash {
    constructor(s, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(s);
      const c = (0, e.toBytes)(i);
      if (this.iHash = s.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, d = new Uint8Array(a);
      d.set(c.length > a ? s.create().update(c).digest() : c);
      for (let h = 0; h < d.length; h++)
        d[h] ^= 54;
      this.iHash.update(d), this.oHash = s.create();
      for (let h = 0; h < d.length; h++)
        d[h] ^= 106;
      this.oHash.update(d), (0, e.clean)(d);
    }
    update(s) {
      return (0, e.aexists)(this), this.iHash.update(s), this;
    }
    digestInto(s) {
      (0, e.aexists)(this), (0, e.abytes)(s, this.outputLen), this.finished = !0, this.iHash.digestInto(s), this.oHash.update(s), this.oHash.digestInto(s), this.destroy();
    }
    digest() {
      const s = new Uint8Array(this.oHash.outputLen);
      return this.digestInto(s), s;
    }
    _cloneInto(s) {
      s || (s = Object.create(Object.getPrototypeOf(this), {}));
      const { oHash: i, iHash: c, finished: a, destroyed: d, blockLen: h, outputLen: u } = this;
      return s = s, s.finished = a, s.destroyed = d, s.blockLen = h, s.outputLen = u, s.oHash = i._cloneInto(s.oHash), s.iHash = c._cloneInto(s.iHash), s;
    }
    clone() {
      return this._cloneInto();
    }
    destroy() {
      this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
    }
  }
  t.HMAC = n;
  const r = (o, s, i) => new n(o, s).update(i).digest();
  t.hmac = r, t.hmac.create = (o, s) => new n(o, s);
})(fw);
var Fr = {}, hn = {}, gr = {};
Object.defineProperty(gr, "__esModule", { value: !0 });
gr.SHA512_IV = gr.SHA384_IV = gr.SHA224_IV = gr.SHA256_IV = gr.HashMD = void 0;
gr.setBigUint64 = hw;
gr.Chi = jv;
gr.Maj = Rv;
const vo = rs;
function hw(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function jv(t, e, n) {
  return t & e ^ ~t & n;
}
function Rv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let zv = class extends vo.Hash {
  constructor(e, n, r, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(e), this.view = (0, vo.createView)(this.buffer);
  }
  update(e) {
    (0, vo.aexists)(this), e = (0, vo.toBytes)(e), (0, vo.abytes)(e);
    const { view: n, buffer: r, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = (0, vo.createView)(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, vo.aexists)(this), (0, vo.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, vo.clean)(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    hw(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = (0, vo.createView)(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.destroyed = i, e.finished = s, e.length = o, e.pos = c, o % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
};
gr.HashMD = zv;
gr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
gr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
gr.SHA384_IV = Uint32Array.from([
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
gr.SHA512_IV = Uint32Array.from([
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
var ye = {};
Object.defineProperty(ye, "__esModule", { value: !0 });
ye.toBig = ye.shrSL = ye.shrSH = ye.rotrSL = ye.rotrSH = ye.rotrBL = ye.rotrBH = ye.rotr32L = ye.rotr32H = ye.rotlSL = ye.rotlSH = ye.rotlBL = ye.rotlBH = ye.add5L = ye.add5H = ye.add4L = ye.add4H = ye.add3L = ye.add3H = void 0;
ye.add = Lw;
ye.fromBig = Lh;
ye.split = pw;
const cl = /* @__PURE__ */ BigInt(2 ** 32 - 1), hf = /* @__PURE__ */ BigInt(32);
function Lh(t, e = !1) {
  return e ? { h: Number(t & cl), l: Number(t >> hf & cl) } : { h: Number(t >> hf & cl) | 0, l: Number(t & cl) | 0 };
}
function pw(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), o = new Uint32Array(n);
  for (let s = 0; s < n; s++) {
    const { h: i, l: c } = Lh(t[s], e);
    [r[s], o[s]] = [i, c];
  }
  return [r, o];
}
const gw = (t, e) => BigInt(t >>> 0) << hf | BigInt(e >>> 0);
ye.toBig = gw;
const yw = (t, e, n) => t >>> n;
ye.shrSH = yw;
const mw = (t, e, n) => t << 32 - n | e >>> n;
ye.shrSL = mw;
const ww = (t, e, n) => t >>> n | e << 32 - n;
ye.rotrSH = ww;
const bw = (t, e, n) => t << 32 - n | e >>> n;
ye.rotrSL = bw;
const xw = (t, e, n) => t << 64 - n | e >>> n - 32;
ye.rotrBH = xw;
const Sw = (t, e, n) => t >>> n - 32 | e << 64 - n;
ye.rotrBL = Sw;
const vw = (t, e) => e;
ye.rotr32H = vw;
const kw = (t, e) => t;
ye.rotr32L = kw;
const Aw = (t, e, n) => t << n | e >>> 32 - n;
ye.rotlSH = Aw;
const Ew = (t, e, n) => e << n | t >>> 32 - n;
ye.rotlSL = Ew;
const $w = (t, e, n) => e << n - 32 | t >>> 64 - n;
ye.rotlBH = $w;
const Iw = (t, e, n) => t << n - 32 | e >>> 64 - n;
ye.rotlBL = Iw;
function Lw(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const Cw = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
ye.add3L = Cw;
const Tw = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
ye.add3H = Tw;
const Bw = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
ye.add4L = Bw;
const Nw = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0;
ye.add4H = Nw;
const Mw = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0);
ye.add5L = Mw;
const _w = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0;
ye.add5H = _w;
const Vv = {
  fromBig: Lh,
  split: pw,
  toBig: gw,
  shrSH: yw,
  shrSL: mw,
  rotrSH: ww,
  rotrSL: bw,
  rotrBH: xw,
  rotrBL: Sw,
  rotr32H: vw,
  rotr32L: kw,
  rotlSH: Aw,
  rotlSL: Ew,
  rotlBH: $w,
  rotlBL: Iw,
  add: Lw,
  add3L: Cw,
  add3H: Tw,
  add4L: Bw,
  add4H: Nw,
  add5H: _w,
  add5L: Mw
};
ye.default = Vv;
Object.defineProperty(hn, "__esModule", { value: !0 });
hn.sha512_224 = hn.sha512_256 = hn.sha384 = hn.sha512 = hn.sha224 = hn.sha256 = hn.SHA512_256 = hn.SHA512_224 = hn.SHA384 = hn.SHA512 = hn.SHA224 = hn.SHA256 = void 0;
const re = gr, Se = ye, Fn = rs, Gv = /* @__PURE__ */ Uint32Array.from([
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
let Ch = class extends re.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = re.SHA256_IV[0] | 0, this.B = re.SHA256_IV[1] | 0, this.C = re.SHA256_IV[2] | 0, this.D = re.SHA256_IV[3] | 0, this.E = re.SHA256_IV[4] | 0, this.F = re.SHA256_IV[5] | 0, this.G = re.SHA256_IV[6] | 0, this.H = re.SHA256_IV[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      As[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = As[u - 15], w = As[u - 2], v = (0, Fn.rotr)(g, 7) ^ (0, Fn.rotr)(g, 18) ^ g >>> 3, y = (0, Fn.rotr)(w, 17) ^ (0, Fn.rotr)(w, 19) ^ w >>> 10;
      As[u] = y + As[u - 7] + v + As[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = (0, Fn.rotr)(c, 6) ^ (0, Fn.rotr)(c, 11) ^ (0, Fn.rotr)(c, 25), w = h + g + (0, re.Chi)(c, a, d) + Gv[u] + As[u] | 0, y = ((0, Fn.rotr)(r, 2) ^ (0, Fn.rotr)(r, 13) ^ (0, Fn.rotr)(r, 22)) + (0, re.Maj)(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    (0, Fn.clean)(As);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Fn.clean)(this.buffer);
  }
};
hn.SHA256 = Ch;
let Pw = class extends Ch {
  constructor() {
    super(28), this.A = re.SHA224_IV[0] | 0, this.B = re.SHA224_IV[1] | 0, this.C = re.SHA224_IV[2] | 0, this.D = re.SHA224_IV[3] | 0, this.E = re.SHA224_IV[4] | 0, this.F = re.SHA224_IV[5] | 0, this.G = re.SHA224_IV[6] | 0, this.H = re.SHA224_IV[7] | 0;
  }
};
hn.SHA224 = Pw;
const Hw = Se.split([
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
].map((t) => BigInt(t))), Xv = Hw[0], Kv = Hw[1], Es = /* @__PURE__ */ new Uint32Array(80), $s = /* @__PURE__ */ new Uint32Array(80);
let zc = class extends re.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = re.SHA512_IV[0] | 0, this.Al = re.SHA512_IV[1] | 0, this.Bh = re.SHA512_IV[2] | 0, this.Bl = re.SHA512_IV[3] | 0, this.Ch = re.SHA512_IV[4] | 0, this.Cl = re.SHA512_IV[5] | 0, this.Dh = re.SHA512_IV[6] | 0, this.Dl = re.SHA512_IV[7] | 0, this.Eh = re.SHA512_IV[8] | 0, this.El = re.SHA512_IV[9] | 0, this.Fh = re.SHA512_IV[10] | 0, this.Fl = re.SHA512_IV[11] | 0, this.Gh = re.SHA512_IV[12] | 0, this.Gl = re.SHA512_IV[13] | 0, this.Hh = re.SHA512_IV[14] | 0, this.Hl = re.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Es[k] = e.getUint32(n), $s[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Es[k - 15] | 0, N = $s[k - 15] | 0, J = Se.rotrSH(C, N, 1) ^ Se.rotrSH(C, N, 8) ^ Se.shrSH(C, N, 7), rt = Se.rotrSL(C, N, 1) ^ Se.rotrSL(C, N, 8) ^ Se.shrSL(C, N, 7), Z = Es[k - 2] | 0, R = $s[k - 2] | 0, b = Se.rotrSH(Z, R, 19) ^ Se.rotrBH(Z, R, 61) ^ Se.shrSH(Z, R, 6), B = Se.rotrSL(Z, R, 19) ^ Se.rotrBL(Z, R, 61) ^ Se.shrSL(Z, R, 6), K = Se.add4L(rt, B, $s[k - 7], $s[k - 16]), P = Se.add4H(K, J, b, Es[k - 7], Es[k - 16]);
      Es[k] = P | 0, $s[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = Se.rotrSH(u, g, 14) ^ Se.rotrSH(u, g, 18) ^ Se.rotrBH(u, g, 41), N = Se.rotrSL(u, g, 14) ^ Se.rotrSL(u, g, 18) ^ Se.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = Se.add5L(O, N, rt, Kv[k], $s[k]), R = Se.add5H(Z, H, C, J, Xv[k], Es[k]), b = Z | 0, B = Se.rotrSH(r, o, 28) ^ Se.rotrBH(r, o, 34) ^ Se.rotrBH(r, o, 39), K = Se.rotrSL(r, o, 28) ^ Se.rotrBL(r, o, 34) ^ Se.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Se.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = Se.add3L(b, K, ot);
      r = Se.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = Se.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = Se.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = Se.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Se.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Se.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Se.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Se.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = Se.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    (0, Fn.clean)(Es, $s);
  }
  destroy() {
    (0, Fn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
hn.SHA512 = zc;
let Uw = class extends zc {
  constructor() {
    super(48), this.Ah = re.SHA384_IV[0] | 0, this.Al = re.SHA384_IV[1] | 0, this.Bh = re.SHA384_IV[2] | 0, this.Bl = re.SHA384_IV[3] | 0, this.Ch = re.SHA384_IV[4] | 0, this.Cl = re.SHA384_IV[5] | 0, this.Dh = re.SHA384_IV[6] | 0, this.Dl = re.SHA384_IV[7] | 0, this.Eh = re.SHA384_IV[8] | 0, this.El = re.SHA384_IV[9] | 0, this.Fh = re.SHA384_IV[10] | 0, this.Fl = re.SHA384_IV[11] | 0, this.Gh = re.SHA384_IV[12] | 0, this.Gl = re.SHA384_IV[13] | 0, this.Hh = re.SHA384_IV[14] | 0, this.Hl = re.SHA384_IV[15] | 0;
  }
};
hn.SHA384 = Uw;
const sr = /* @__PURE__ */ Uint32Array.from([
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
]), ir = /* @__PURE__ */ Uint32Array.from([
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
let Ow = class extends zc {
  constructor() {
    super(28), this.Ah = sr[0] | 0, this.Al = sr[1] | 0, this.Bh = sr[2] | 0, this.Bl = sr[3] | 0, this.Ch = sr[4] | 0, this.Cl = sr[5] | 0, this.Dh = sr[6] | 0, this.Dl = sr[7] | 0, this.Eh = sr[8] | 0, this.El = sr[9] | 0, this.Fh = sr[10] | 0, this.Fl = sr[11] | 0, this.Gh = sr[12] | 0, this.Gl = sr[13] | 0, this.Hh = sr[14] | 0, this.Hl = sr[15] | 0;
  }
};
hn.SHA512_224 = Ow;
let Dw = class extends zc {
  constructor() {
    super(32), this.Ah = ir[0] | 0, this.Al = ir[1] | 0, this.Bh = ir[2] | 0, this.Bl = ir[3] | 0, this.Ch = ir[4] | 0, this.Cl = ir[5] | 0, this.Dh = ir[6] | 0, this.Dl = ir[7] | 0, this.Eh = ir[8] | 0, this.El = ir[9] | 0, this.Fh = ir[10] | 0, this.Fl = ir[11] | 0, this.Gh = ir[12] | 0, this.Gl = ir[13] | 0, this.Hh = ir[14] | 0, this.Hl = ir[15] | 0;
  }
};
hn.SHA512_256 = Dw;
hn.sha256 = (0, Fn.createHasher)(() => new Ch());
hn.sha224 = (0, Fn.createHasher)(() => new Pw());
hn.sha512 = (0, Fn.createHasher)(() => new zc());
hn.sha384 = (0, Fn.createHasher)(() => new Uw());
hn.sha512_256 = (0, Fn.createHasher)(() => new Dw());
hn.sha512_224 = (0, Fn.createHasher)(() => new Ow());
Object.defineProperty(Fr, "__esModule", { value: !0 });
Fr.sha224 = Fr.SHA224 = Fr.sha256 = Fr.SHA256 = void 0;
const Mu = hn;
Fr.SHA256 = Mu.SHA256;
Fr.sha256 = Mu.sha256;
Fr.SHA224 = Mu.SHA224;
Fr.sha224 = Mu.sha224;
const qv = /* @__PURE__ */ km(vS);
var Pa = {};
Object.defineProperty(Pa, "__esModule", { value: !0 });
Pa.joseToDer = Pa.derToJose = void 0;
const Fw = Rc, jw = pr;
function md(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const Yv = {
  ES256: md(256),
  ES384: md(384),
  ES512: md(521)
};
function Rw(t) {
  const e = Yv[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const Ql = 128, zw = 0, Wv = 32, Zv = 16, Jv = 2, Vw = Zv | Wv | zw << 6, tu = Jv | zw << 6;
function Gw(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Fw.toByteArray)((0, jw.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function Qv(t, e) {
  const n = Gw(t), r = Rw(e), o = r + 1, s = n.length;
  let i = 0;
  if (n[i++] !== Vw)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (Ql | 1) && (c = n[i++]), s - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${s - i}" remaining`);
  if (n[i++] !== tu)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (s - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${s - i - 2}" available`);
  if (o < a)
    throw new Error(`"r" specified length of "${a}", max of "${o}" is acceptable`);
  const d = i;
  if (i += a, n[i++] !== tu)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (s - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${s - i}"`);
  if (o < h)
    throw new Error(`"s" specified length of "${h}", max of "${o}" is acceptable`);
  const u = i;
  if (i += h, i !== s)
    throw new Error(`Expected to consume entire array, but "${s - i}" bytes remain`);
  const g = r - a, w = r - h, v = new Uint8Array(g + a + w + h);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-g, 0), d + a), i), i = r;
  for (const y = i; i < y + w; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-w, 0), u + h), i), (0, jw.escape)((0, Fw.fromByteArray)(v));
}
Pa.derToJose = Qv;
function _0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= Ql && --r, r;
}
function tk(t, e) {
  t = Gw(t);
  const n = Rw(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const o = _0(t, 0, n), s = _0(t, n, t.length), i = n - o, c = n - s, a = 2 + i + 1 + 1 + c, d = a < Ql, h = new Uint8Array((d ? 2 : 3) + a);
  let u = 0;
  return h[u++] = Vw, d ? h[u++] = a : (h[u++] = Ql | 1, h[u++] = a & 255), h[u++] = tu, h[u++] = i, o < 0 ? (h[u++] = 0, h.set(t.subarray(0, n), u), u += n) : (h.set(t.subarray(o, n), u), u += n - o), h[u++] = tu, h[u++] = c, s < 0 ? (h[u++] = 0, h.set(t.subarray(n), u)) : h.set(t.subarray(n + s), u), h;
}
Pa.joseToDer = tk;
var ts = {};
Object.defineProperty(ts, "__esModule", { value: !0 });
ts.InvalidTokenError = ts.MissingParametersError = void 0;
class ek extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
ts.MissingParametersError = ek;
class nk extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
ts.InvalidTokenError = nk;
Object.defineProperty(Bu, "__esModule", { value: !0 });
Bu.SECP256K1Client = void 0;
const rk = fw, ok = Fr, Dl = qv, P0 = Pa, H0 = ts, U0 = rs;
Dl.utils.hmacSha256Sync = (t, ...e) => {
  const n = rk.hmac.create(ok.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Xw {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, U0.bytesToHex)(Dl.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new H0.MissingParametersError("a signing input hash and private key are all required");
    const o = Dl.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, U0.bytesToHex)(o);
    if (r === "jose")
      return (0, P0.derToJose)(o, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, P0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new H0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Dl.verify(n, e, r, { strict: !1 });
  }
}
Bu.SECP256K1Client = Xw;
Xw.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = Bu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(Tu);
var Bi = {};
const sk = /* @__PURE__ */ km(Um);
var ik = mr && mr.__awaiter || function(t, e, n, r) {
  function o(s) {
    return s instanceof n ? s : new n(function(i) {
      i(s);
    });
  }
  return new (n || (n = Promise))(function(s, i) {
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
      h.done ? s(h.value) : o(h.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Bi, "__esModule", { value: !0 });
Bi.hashSha256Async = Bi.hashSha256 = void 0;
const ak = Fr;
function Kw(t) {
  return (0, ak.sha256)(t);
}
Bi.hashSha256 = Kw;
function ck(t) {
  return ik(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = sk;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Kw(t));
    }
  });
}
Bi.hashSha256Async = ck;
var lk = mr && mr.__awaiter || function(t, e, n, r) {
  function o(s) {
    return s instanceof n ? s : new n(function(i) {
      i(s);
    });
  }
  return new (n || (n = Promise))(function(s, i) {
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
      h.done ? s(h.value) : o(h.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(_a, "__esModule", { value: !0 });
_a.TokenSigner = _a.createUnsecuredToken = void 0;
const pf = pr, O0 = Tu, uk = ts, D0 = Bi;
function gf(t, e) {
  const n = [], r = pf.encode(JSON.stringify(e));
  n.push(r);
  const o = pf.encode(JSON.stringify(t));
  return n.push(o), n.join(".");
}
function dk(t) {
  return gf(t, { typ: "JWT", alg: "none" }) + ".";
}
_a.createUnsecuredToken = dk;
class fk {
  constructor(e, n) {
    if (!(e && n))
      throw new uk.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !O0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = O0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const o = this.header(r), s = gf(e, o), i = (0, D0.hashSha256)(s);
    return this.createWithSignedHash(e, n, o, s, i);
  }
  signAsync(e, n = !1, r = {}) {
    return lk(this, void 0, void 0, function* () {
      const o = this.header(r), s = gf(e, o), i = yield (0, D0.hashSha256Async)(s);
      return this.createWithSignedHash(e, n, o, s, i);
    });
  }
  createWithSignedHash(e, n, r, o, s) {
    const i = this.cryptoClient.signHash(s, this.rawPrivateKey);
    return n ? {
      header: [pf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [o, i].join(".");
  }
}
_a.TokenSigner = fk;
var _u = {};
Object.defineProperty(_u, "__esModule", { value: !0 });
_u.TokenVerifier = void 0;
const hk = pr, F0 = Tu, pk = ts, ll = Bi;
class gk {
  constructor(e, n) {
    if (!(e && n))
      throw new pk.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !F0.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = F0.cryptoClients[e], this.rawPublicKey = n;
  }
  verify(e) {
    return typeof e == "string" ? this.verifyCompact(e, !1) : typeof e == "object" ? this.verifyExpanded(e, !1) : !1;
  }
  verifyAsync(e) {
    return typeof e == "string" ? this.verifyCompact(e, !0) : typeof e == "object" ? this.verifyExpanded(e, !0) : Promise.resolve(!1);
  }
  verifyCompact(e, n) {
    const r = e.split("."), o = r[0] + "." + r[1], s = (i) => {
      const c = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, c, this.rawPublicKey);
    };
    if (n)
      return (0, ll.hashSha256Async)(o).then((i) => s(i));
    {
      const i = (0, ll.hashSha256)(o);
      return s(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), hk.encode(e.payload)].join(".");
    let o = !0;
    const s = (i) => (e.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (o = !1);
    }), o);
    if (n)
      return (0, ll.hashSha256Async)(r).then((i) => s(i));
    {
      const i = (0, ll.hashSha256)(r);
      return s(i);
    }
  }
}
_u.TokenVerifier = gk;
var Pu = {};
Object.defineProperty(Pu, "__esModule", { value: !0 });
Pu.decodeToken = void 0;
const ul = pr;
function yk(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(ul.decode(e[0])), r = JSON.parse(ul.decode(e[1])), o = e[2];
    return {
      header: n,
      payload: r,
      signature: o
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = ul.decode(e));
    const n = [];
    return t.header.map((r) => {
      const o = JSON.parse(ul.decode(r));
      n.push(o);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Pu.decodeToken = yk;
(function(t) {
  var e = mr && mr.__createBinding || (Object.create ? function(r, o, s, i) {
    i === void 0 && (i = s);
    var c = Object.getOwnPropertyDescriptor(o, s);
    (!c || ("get" in c ? !o.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return o[s];
    } }), Object.defineProperty(r, i, c);
  } : function(r, o, s, i) {
    i === void 0 && (i = s), r[i] = o[s];
  }), n = mr && mr.__exportStar || function(r, o) {
    for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(o, s) && e(o, r, s);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(_a, t), n(_u, t), n(Pu, t), n(ts, t), n(Tu, t);
})(er);
function mk(t) {
  return `did:btc-addr:${t}`;
}
function wk(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new x0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new x0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function qw(t) {
  if (t)
    return wk(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const bk = "1.4.0";
function xk() {
  return Iv();
}
function Sk(t, e, n, r = Im.slice(), o, s = Ax().getTime(), i = {}) {
  const c = (w) => {
    const v = yh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${w}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), o || (o = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: $x(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(s / 1e3),
    iss: null,
    public_keys: [],
    domain_name: o,
    manifest_uri: n,
    redirect_uri: e,
    version: bk,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = er.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [d];
  const h = ow(d);
  return a.iss = mk(h), new er.TokenSigner("ES256k", t).sign(a);
}
async function j0(t, e) {
  const n = Fc(Ge(e)), r = JSON.parse(n), o = await cw(t, r);
  if (typeof o != "string")
    throw new Error("Unable to correctly decrypt private key");
  return o;
}
function vk(t) {
  const e = er.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new er.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function kk(t) {
  const e = er.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = qw(e.iss);
  if (n.length === 1) {
    if (ow(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Ak(t) {
  const e = er.decodeToken(t).payload;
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
function Ek(t) {
  const e = er.decodeToken(t).payload;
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
function $k(t) {
  const e = [
    Ek(t),
    Ak(t),
    vk(t),
    kk(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const R0 = "1.0.0";
class Js {
  constructor(e) {
    this.version = R0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== R0)
      throw new af(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new Js(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Yw {
  constructor(e) {
    if (e) {
      const n = new Js(e);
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
class z0 extends Yw {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new Js({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Lm("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Js({})), !0;
  }
}
class V0 extends Yw {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = Sx, !localStorage.getItem(this.key)) {
      const r = new Js({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new Lm("No session data was found in localStorage");
    const n = JSON.parse(e);
    return Js.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Js({})), !0;
  }
}
var Lc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Lc || (Lc = {}));
var eu;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(eu || (eu = {}));
Lc.Mainnet;
var Jo;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Jo || (Jo = {}));
var To;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(To || (To = {}));
Jo.Mainnet;
const Ww = {
  chainId: Lc.Mainnet,
  transactionVersion: Jo.Mainnet,
  peerNetworkId: eu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: To.MainnetSingleSig,
    multiSig: To.MainnetMultiSig
  },
  client: { baseUrl: Cm }
}, yf = {
  chainId: Lc.Testnet,
  transactionVersion: Jo.Testnet,
  peerNetworkId: eu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: To.TestnetSingleSig,
    multiSig: To.TestnetMultiSig
  },
  client: { baseUrl: Tm }
}, Fl = {
  ...yf,
  addressVersion: { ...yf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Bm }
}, Ik = {
  ...Fl,
  addressVersion: { ...Fl.addressVersion },
  client: { ...Fl.client }
};
function Lk(t) {
  switch (t) {
    case "mainnet":
      return Ww;
    case "testnet":
      return yf;
    case "devnet":
      return Fl;
    case "mocknet":
      return Ik;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function Zw(t) {
  return typeof t == "string" ? Lk(t) : t;
}
var G0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(G0 || (G0 = {}));
var X0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(X0 || (X0 = {}));
var so;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(so || (so = {}));
const wd = ["onChainOnly", "offChainOnly", "any"];
wd[0] + "", so.OnChainOnly, wd[1] + "", so.OffChainOnly, wd[2] + "", so.Any, so.OnChainOnly + "", so.OnChainOnly, so.OffChainOnly + "", so.OffChainOnly, so.Any + "", so.Any;
var K0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(K0 || (K0 = {}));
var q0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(q0 || (q0 = {}));
var Y0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Y0 || (Y0 = {}));
var Wo;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Wo || (Wo = {}));
var W0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(W0 || (W0 = {}));
var Z0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Z0 || (Z0 = {}));
var J0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(J0 || (J0 = {}));
var Q0;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(Q0 || (Q0 = {}));
var tg;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(tg || (tg = {}));
var eg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(eg || (eg = {}));
var ng;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(ng || (ng = {}));
var rg;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(rg || (rg = {}));
var og;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(og || (og = {}));
function mf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Ck(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Jw(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Tk(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  mf(t.outputLen), mf(t.blockLen);
}
function Bk(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Nk(t, e) {
  Jw(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const bi = {
  number: mf,
  bool: Ck,
  bytes: Jw,
  hash: Tk,
  exists: Bk,
  output: Nk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const bd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ko = (t, e) => t << 32 - e | t >>> e, Mk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Mk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function _k(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Th(t) {
  if (typeof t == "string" && (t = _k(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Qw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Vi(t) {
  const e = (r) => t().update(Th(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let tb = class extends Qw {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, bi.hash(e);
    const r = Th(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, s = new Uint8Array(o);
    s.set(r.length > o ? e.create().update(r).digest() : r);
    for (let i = 0; i < s.length; i++)
      s[i] ^= 54;
    this.iHash.update(s), this.oHash = e.create();
    for (let i = 0; i < s.length; i++)
      s[i] ^= 106;
    this.oHash.update(s), s.fill(0);
  }
  update(e) {
    return bi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    bi.exists(this), bi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const eb = (t, e, n) => new tb(t, e).update(n).digest();
eb.create = (t, e) => new tb(t, e);
function Pk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Bh = class extends Qw {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = bd(this.buffer);
  }
  update(e) {
    bi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = Th(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = bd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    bi.exists(this), bi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    Pk(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = bd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.length = o, e.pos = c, e.finished = s, e.destroyed = i, o % n && e.buffer.set(r), e;
  }
};
const Hk = (t, e, n) => t & e ^ ~t & n, Uk = (t, e, n) => t & e ^ t & n ^ e & n, Ok = new Uint32Array([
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
let nb = class extends Bh {
  constructor() {
    super(64, 32, 8, !1), this.A = Is[0] | 0, this.B = Is[1] | 0, this.C = Is[2] | 0, this.D = Is[3] | 0, this.E = Is[4] | 0, this.F = Is[5] | 0, this.G = Is[6] | 0, this.H = Is[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ls[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ls[u - 15], w = Ls[u - 2], v = ko(g, 7) ^ ko(g, 18) ^ g >>> 3, y = ko(w, 17) ^ ko(w, 19) ^ w >>> 10;
      Ls[u] = y + Ls[u - 7] + v + Ls[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = ko(c, 6) ^ ko(c, 11) ^ ko(c, 25), w = h + g + Hk(c, a, d) + Ok[u] + Ls[u] | 0, y = (ko(r, 2) ^ ko(r, 13) ^ ko(r, 22)) + Uk(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    Ls.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Dk = class extends nb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const rb = Vi(() => new nb());
Vi(() => new Dk());
var Gi = {}, Nh = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = rs;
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
        const E = 1 + d, H = y % (1 << E) << 5 - E, O = t.c32[v + H];
        d = E, a.unshift(O);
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
  function o(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  t.c32normalize = o;
  function s(i, c) {
    if (i = o(i), !i.match(`^[${t.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const a = i.match(`^${t.c32[0]}*`), d = a ? a[0].length : 0;
    let h = [], u = 0, g = 0;
    for (let y = i.length - 1; y >= 0; y--) {
      g === 4 && (h.unshift(n[u]), g = 0, u = 0);
      const H = (t.c32.indexOf(i[y]) << g) + u, O = n[H % 16];
      if (g += 1, u = H >> 4, u > 1 << g)
        throw new Error("Panic error in decoding.");
      h.unshift(O);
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
  t.c32decode = s;
})(Nh);
var Ni = {};
Object.defineProperty(Ni, "__esModule", { value: !0 });
Ni.c32checkDecode = Ni.c32checkEncode = void 0;
const sg = Fr, ig = rs, Sc = Nh;
function ob(t) {
  const e = (0, sg.sha256)((0, sg.sha256)((0, ig.hexToBytes)(t)));
  return (0, ig.bytesToHex)(e.slice(0, 4));
}
function Fk(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = ob(`${n}${e}`), o = (0, Sc.c32encode)(`${e}${r}`);
  return `${Sc.c32[t]}${o}`;
}
Ni.c32checkEncode = Fk;
function jk(t) {
  t = (0, Sc.c32normalize)(t);
  const e = (0, Sc.c32decode)(t.slice(1)), n = t[0], r = Sc.c32.indexOf(n), o = e.slice(-8);
  let s = r.toString(16);
  if (s.length === 1 && (s = `0${s}`), ob(`${s}${e.substring(0, e.length - 8)}`) !== o)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Ni.c32checkDecode = jk;
var sb = {}, Ha = {};
Object.defineProperty(Ha, "__esModule", { value: !0 });
Ha.decode = Ha.encode = void 0;
const nu = Fr, ag = rs, ib = Qm, ab = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Rk(t, e = "00") {
  const n = typeof t == "string" ? (0, ag.hexToBytes)(t) : t, r = typeof e == "string" ? (0, ag.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const o = (0, nu.sha256)((0, nu.sha256)(new Uint8Array([...r, ...n])));
  return ib(ab).encode([...r, ...n, ...o.slice(0, 4)]);
}
Ha.encode = Rk;
function zk(t) {
  const e = ib(ab).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), o = (0, nu.sha256)((0, nu.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((s, i) => {
    if (s !== o[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Ha.decode = zk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Ni, n = Ha, r = rs;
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
  const o = {};
  o[0] = t.versions.mainnet.p2pkh, o[5] = t.versions.mainnet.p2sh, o[111] = t.versions.testnet.p2pkh, o[196] = t.versions.testnet.p2sh;
  const s = {};
  s[t.versions.mainnet.p2pkh] = 0, s[t.versions.mainnet.p2sh] = 5, s[t.versions.testnet.p2pkh] = 111, s[t.versions.testnet.p2sh] = 196;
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
    return u < 0 ? (y = v, o[v] !== void 0 && (y = o[v])) : y = u, i(y, w);
  }
  t.b58ToC32 = a;
  function d(h, u = -1) {
    const g = c(h), w = g[0], v = g[1];
    let y;
    u < 0 ? (y = w, s[w] !== void 0 && (y = s[w])) : y = u;
    let E = y.toString(16);
    return E.length === 1 && (E = `0${E}`), n.encode(v, E);
  }
  t.c32ToB58 = d;
})(sb);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = Nh;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = Ni;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = sb;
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
})(Gi);
function Vk(t, e) {
  switch (e = Zw(e ?? Ww), t) {
    case Wo.P2PKH:
      switch (e.transactionVersion) {
        case Jo.Mainnet:
          return To.MainnetSingleSig;
        case Jo.Testnet:
          return To.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case Wo.P2SH:
    case Wo.P2SHNonSequential:
    case Wo.P2WPKH:
    case Wo.P2WSH:
    case Wo.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Jo.Mainnet:
          return To.MainnetMultiSig;
        case Jo.Testnet:
          return To.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const Gk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), cb = Uint8Array.from({ length: 16 }, (t, e) => e), Xk = cb.map((t) => (9 * t + 5) % 16);
let Mh = [cb], _h = [Xk];
for (let t = 0; t < 4; t++)
  for (let e of [Mh, _h])
    e.push(e[t].map((n) => Gk[n]));
const lb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Kk = Mh.map((t, e) => t.map((n) => lb[e][n])), qk = _h.map((t, e) => t.map((n) => lb[e][n])), Yk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Wk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), dl = (t, e) => t << e | t >>> 32 - e;
function cg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const fl = new Uint32Array(16);
let Zk = class extends Bh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: o, h4: s } = this;
    return [e, n, r, o, s];
  }
  set(e, n, r, o, s) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = o | 0, this.h4 = s | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      fl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = Yk[w], E = Wk[w], H = Mh[w], O = _h[w], k = Kk[w], C = qk[w];
      for (let N = 0; N < 16; N++) {
        const J = dl(r + cg(w, s, c, d) + fl[H[N]] + y, k[N]) + u | 0;
        r = u, u = d, d = dl(c, 10) | 0, c = s, s = J;
      }
      for (let N = 0; N < 16; N++) {
        const J = dl(o + cg(v, i, a, h) + fl[O[N]] + E, C[N]) + g | 0;
        o = g, g = h, h = dl(a, 10) | 0, a = i, i = J;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    fl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Jk = Vi(() => new Zk()), hl = BigInt(2 ** 32 - 1), wf = BigInt(32);
function ub(t, e = !1) {
  return e ? { h: Number(t & hl), l: Number(t >> wf & hl) } : { h: Number(t >> wf & hl) | 0, l: Number(t & hl) | 0 };
}
function Qk(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = ub(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const tA = (t, e) => BigInt(t >>> 0) << wf | BigInt(e >>> 0), eA = (t, e, n) => t >>> n, nA = (t, e, n) => t << 32 - n | e >>> n, rA = (t, e, n) => t >>> n | e << 32 - n, oA = (t, e, n) => t << 32 - n | e >>> n, sA = (t, e, n) => t << 64 - n | e >>> n - 32, iA = (t, e, n) => t >>> n - 32 | e << 64 - n, aA = (t, e) => e, cA = (t, e) => t, lA = (t, e, n) => t << n | e >>> 32 - n, uA = (t, e, n) => e << n | t >>> 32 - n, dA = (t, e, n) => e << n - 32 | t >>> 64 - n, fA = (t, e, n) => t << n - 32 | e >>> 64 - n;
function hA(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const pA = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), gA = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, yA = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), mA = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, wA = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), bA = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, ve = {
  fromBig: ub,
  split: Qk,
  toBig: tA,
  shrSH: eA,
  shrSL: nA,
  rotrSH: rA,
  rotrSL: oA,
  rotrBH: sA,
  rotrBL: iA,
  rotr32H: aA,
  rotr32L: cA,
  rotlSH: lA,
  rotlSL: uA,
  rotlBH: dA,
  rotlBL: fA,
  add: hA,
  add3L: pA,
  add3H: gA,
  add4L: yA,
  add4H: mA,
  add5H: bA,
  add5L: wA
}, [xA, SA] = ve.split([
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
let Hu = class extends Bh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Cs[k] = e.getUint32(n), Ts[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Cs[k - 15] | 0, N = Ts[k - 15] | 0, J = ve.rotrSH(C, N, 1) ^ ve.rotrSH(C, N, 8) ^ ve.shrSH(C, N, 7), rt = ve.rotrSL(C, N, 1) ^ ve.rotrSL(C, N, 8) ^ ve.shrSL(C, N, 7), Z = Cs[k - 2] | 0, R = Ts[k - 2] | 0, b = ve.rotrSH(Z, R, 19) ^ ve.rotrBH(Z, R, 61) ^ ve.shrSH(Z, R, 6), B = ve.rotrSL(Z, R, 19) ^ ve.rotrBL(Z, R, 61) ^ ve.shrSL(Z, R, 6), K = ve.add4L(rt, B, Ts[k - 7], Ts[k - 16]), P = ve.add4H(K, J, b, Cs[k - 7], Cs[k - 16]);
      Cs[k] = P | 0, Ts[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = ve.rotrSH(u, g, 14) ^ ve.rotrSH(u, g, 18) ^ ve.rotrBH(u, g, 41), N = ve.rotrSL(u, g, 14) ^ ve.rotrSL(u, g, 18) ^ ve.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = ve.add5L(O, N, rt, SA[k], Ts[k]), R = ve.add5H(Z, H, C, J, xA[k], Cs[k]), b = Z | 0, B = ve.rotrSH(r, o, 28) ^ ve.rotrBH(r, o, 34) ^ ve.rotrBH(r, o, 39), K = ve.rotrSL(r, o, 28) ^ ve.rotrBL(r, o, 34) ^ ve.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = ve.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = ve.add3L(b, K, ot);
      r = ve.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = ve.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = ve.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = ve.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = ve.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = ve.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = ve.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = ve.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = ve.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    Cs.fill(0), Ts.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, vA = class extends Hu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, kA = class extends Hu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, AA = class extends Hu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Vi(() => new Hu());
Vi(() => new vA());
Vi(() => new kA());
Vi(() => new AA());
var ru = { exports: {} };
ru.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", o = 9007199254740991, s = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", d = "[object Error]", h = "[object Function]", u = "[object GeneratorFunction]", g = "[object Map]", w = "[object Number]", v = "[object Object]", y = "[object Promise]", E = "[object RegExp]", H = "[object Set]", O = "[object String]", k = "[object Symbol]", C = "[object WeakMap]", N = "[object ArrayBuffer]", J = "[object DataView]", rt = "[object Float32Array]", Z = "[object Float64Array]", R = "[object Int8Array]", b = "[object Int16Array]", B = "[object Int32Array]", K = "[object Uint8Array]", P = "[object Uint8ClampedArray]", ot = "[object Uint16Array]", M = "[object Uint32Array]", ct = /[\\^$.*+?()[\]{}|]/g, ft = /\w*$/, St = /^\[object .+?Constructor\]$/, _ = /^(?:0|[1-9]\d*)$/, G = {};
  G[s] = G[i] = G[N] = G[J] = G[c] = G[a] = G[rt] = G[Z] = G[R] = G[b] = G[B] = G[g] = G[w] = G[v] = G[E] = G[H] = G[O] = G[k] = G[K] = G[P] = G[ot] = G[M] = !0, G[d] = G[h] = G[C] = !1;
  var Et = typeof mr == "object" && mr && mr.Object === Object && mr, Dt = typeof self == "object" && self && self.Object === Object && self, Tt = Et || Dt || Function("return this")(), jt = e && !e.nodeType && e, Wt = jt && !0 && t && !t.nodeType && t, Pt = Wt && Wt.exports === jt;
  function yt(S, L) {
    return S.set(L[0], L[1]), S;
  }
  function Mt(S, L) {
    return S.add(L), S;
  }
  function Q(S, L) {
    for (var z = -1, lt = S ? S.length : 0; ++z < lt && L(S[z], z, S) !== !1; )
      ;
    return S;
  }
  function $t(S, L) {
    for (var z = -1, lt = L.length, ie = S.length; ++z < lt; )
      S[ie + z] = L[z];
    return S;
  }
  function A(S, L, z, lt) {
    for (var ie = -1, le = S ? S.length : 0; ++ie < le; )
      z = L(z, S[ie], ie, S);
    return z;
  }
  function T(S, L) {
    for (var z = -1, lt = Array(S); ++z < S; )
      lt[z] = L(z);
    return lt;
  }
  function V(S, L) {
    return S == null ? void 0 : S[L];
  }
  function nt(S) {
    var L = !1;
    if (S != null && typeof S.toString != "function")
      try {
        L = !!(S + "");
      } catch {
      }
    return L;
  }
  function ht(S) {
    var L = -1, z = Array(S.size);
    return S.forEach(function(lt, ie) {
      z[++L] = [ie, lt];
    }), z;
  }
  function It(S, L) {
    return function(z) {
      return S(L(z));
    };
  }
  function Ut(S) {
    var L = -1, z = Array(S.size);
    return S.forEach(function(lt) {
      z[++L] = lt;
    }), z;
  }
  var st = Array.prototype, ut = Function.prototype, Qt = Object.prototype, te = Tt["__core-js_shared__"], tn = function() {
    var S = /[^.]+$/.exec(te && te.keys && te.keys.IE_PROTO || "");
    return S ? "Symbol(src)_1." + S : "";
  }(), We = ut.toString, At = Qt.hasOwnProperty, qt = Qt.toString, Zt = RegExp(
    "^" + We.call(At).replace(ct, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), Ue = Pt ? Tt.Buffer : void 0, Ze = Tt.Symbol, D = Tt.Uint8Array, F = It(Object.getPrototypeOf, Object), Y = Object.create, tt = Qt.propertyIsEnumerable, vt = st.splice, Rt = Object.getOwnPropertySymbols, Xt = Ue ? Ue.isBuffer : void 0, Re = It(Object.keys, Object), Ie = Kr(Tt, "DataView"), kt = Kr(Tt, "Map"), _e = Kr(Tt, "Promise"), ae = Kr(Tt, "Set"), fe = Kr(Tt, "WeakMap"), he = Kr(Object, "create"), En = qr(Ie), Jn = qr(kt), I = qr(_e), X = qr(ae), et = qr(fe), q = Ze ? Ze.prototype : void 0, dt = q ? q.valueOf : void 0;
  function wt(S) {
    var L = -1, z = S ? S.length : 0;
    for (this.clear(); ++L < z; ) {
      var lt = S[L];
      this.set(lt[0], lt[1]);
    }
  }
  function Jt() {
    this.__data__ = he ? he(null) : {};
  }
  function Vt(S) {
    return this.has(S) && delete this.__data__[S];
  }
  function ce(S) {
    var L = this.__data__;
    if (he) {
      var z = L[S];
      return z === r ? void 0 : z;
    }
    return At.call(L, S) ? L[S] : void 0;
  }
  function ue(S) {
    var L = this.__data__;
    return he ? L[S] !== void 0 : At.call(L, S);
  }
  function me(S, L) {
    var z = this.__data__;
    return z[S] = he && L === void 0 ? r : L, this;
  }
  wt.prototype.clear = Jt, wt.prototype.delete = Vt, wt.prototype.get = ce, wt.prototype.has = ue, wt.prototype.set = me;
  function Ne(S) {
    var L = -1, z = S ? S.length : 0;
    for (this.clear(); ++L < z; ) {
      var lt = S[L];
      this.set(lt[0], lt[1]);
    }
  }
  function Oe() {
    this.__data__ = [];
  }
  function He(S) {
    var L = this.__data__, z = On(L, S);
    if (z < 0)
      return !1;
    var lt = L.length - 1;
    return z == lt ? L.pop() : vt.call(L, z, 1), !0;
  }
  function yn(S) {
    var L = this.__data__, z = On(L, S);
    return z < 0 ? void 0 : L[z][1];
  }
  function $n(S) {
    return On(this.__data__, S) > -1;
  }
  function Un(S, L) {
    var z = this.__data__, lt = On(z, S);
    return lt < 0 ? z.push([S, L]) : z[lt][1] = L, this;
  }
  Ne.prototype.clear = Oe, Ne.prototype.delete = He, Ne.prototype.get = yn, Ne.prototype.has = $n, Ne.prototype.set = Un;
  function gn(S) {
    var L = -1, z = S ? S.length : 0;
    for (this.clear(); ++L < z; ) {
      var lt = S[L];
      this.set(lt[0], lt[1]);
    }
  }
  function Oo() {
    this.__data__ = {
      hash: new wt(),
      map: new (kt || Ne)(),
      string: new wt()
    };
  }
  function Lr(S) {
    return bo(this, S).delete(S);
  }
  function ii(S) {
    return bo(this, S).get(S);
  }
  function Cr(S) {
    return bo(this, S).has(S);
  }
  function Ja(S, L) {
    return bo(this, S).set(S, L), this;
  }
  gn.prototype.clear = Oo, gn.prototype.delete = Lr, gn.prototype.get = ii, gn.prototype.has = Cr, gn.prototype.set = Ja;
  function br(S) {
    this.__data__ = new Ne(S);
  }
  function Pe() {
    this.__data__ = new Ne();
  }
  function xn(S) {
    return this.__data__.delete(S);
  }
  function Wi(S) {
    return this.__data__.get(S);
  }
  function Tr(S) {
    return this.__data__.has(S);
  }
  function U(S, L) {
    var z = this.__data__;
    if (z instanceof Ne) {
      var lt = z.__data__;
      if (!kt || lt.length < n - 1)
        return lt.push([S, L]), this;
      z = this.__data__ = new gn(lt);
    }
    return z.set(S, L), this;
  }
  br.prototype.clear = Pe, br.prototype.delete = xn, br.prototype.get = Wi, br.prototype.has = Tr, br.prototype.set = U;
  function se(S, L) {
    var z = xo(S) || us(S) ? T(S.length, String) : [], lt = z.length, ie = !!lt;
    for (var le in S)
      At.call(S, le) && !(ie && (le == "length" || ta(le, lt))) && z.push(le);
    return z;
  }
  function ze(S, L, z) {
    var lt = S[L];
    (!(At.call(S, L) && Yr(lt, z)) || z === void 0 && !(L in S)) && (S[L] = z);
  }
  function On(S, L) {
    for (var z = S.length; z--; )
      if (Yr(S[z][0], L))
        return z;
    return -1;
  }
  function ss(S, L) {
    return S && Xr(L, at(L), S);
  }
  function Gr(S, L, z, lt, ie, le, en) {
    var nn;
    if (lt && (nn = le ? lt(S, ie, le, en) : lt(S)), nn !== void 0)
      return nn;
    if (!$(S))
      return S;
    var ds = xo(S);
    if (ds) {
      if (nn = nr(S), !L)
        return ci(S, nn);
    } else {
      var fs = Rn(S), ec = fs == h || fs == u;
      if (Ro(S))
        return Br(S, L);
      if (fs == v || fs == s || ec && !le) {
        if (nt(S))
          return le ? S : {};
        if (nn = cs(ec ? {} : S), !L)
          return Fo(S, ss(nn, S));
      } else {
        if (!G[fs])
          return le ? S : {};
        nn = cn(S, fs, Gr, L);
      }
    }
    en || (en = new br());
    var nc = en.get(S);
    if (nc)
      return nc;
    if (en.set(S, nn), !ds)
      var qc = z ? wo(S) : at(S);
    return Q(qc || S, function(li, ui) {
      qc && (ui = li, li = S[ui]), ze(nn, ui, Gr(li, L, z, lt, ui, S, en));
    }), nn;
  }
  function Zi(S) {
    return $(S) ? Y(S) : {};
  }
  function Qa(S, L, z) {
    var lt = L(S);
    return xo(S) ? lt : $t(lt, z(S));
  }
  function Ji(S) {
    return qt.call(S);
  }
  function ai(S) {
    if (!$(S) || jo(S))
      return !1;
    var L = na(S) || nt(S) ? Zt : St;
    return L.test(qr(S));
  }
  function is(S) {
    if (!oo(S))
      return Re(S);
    var L = [];
    for (var z in Object(S))
      At.call(S, z) && z != "constructor" && L.push(z);
    return L;
  }
  function Br(S, L) {
    if (L)
      return S.slice();
    var z = new S.constructor(S.length);
    return S.copy(z), z;
  }
  function yo(S) {
    var L = new S.constructor(S.byteLength);
    return new D(L).set(new D(S)), L;
  }
  function mo(S, L) {
    var z = L ? yo(S.buffer) : S.buffer;
    return new S.constructor(z, S.byteOffset, S.byteLength);
  }
  function tc(S, L, z) {
    var lt = L ? z(ht(S), !0) : ht(S);
    return A(lt, yt, new S.constructor());
  }
  function Le(S) {
    var L = new S.constructor(S.source, ft.exec(S));
    return L.lastIndex = S.lastIndex, L;
  }
  function as(S, L, z) {
    var lt = L ? z(Ut(S), !0) : Ut(S);
    return A(lt, Mt, new S.constructor());
  }
  function ro(S) {
    return dt ? Object(dt.call(S)) : {};
  }
  function Do(S, L) {
    var z = L ? yo(S.buffer) : S.buffer;
    return new S.constructor(z, S.byteOffset, S.length);
  }
  function ci(S, L) {
    var z = -1, lt = S.length;
    for (L || (L = Array(lt)); ++z < lt; )
      L[z] = S[z];
    return L;
  }
  function Xr(S, L, z, lt) {
    z || (z = {});
    for (var ie = -1, le = L.length; ++ie < le; ) {
      var en = L[ie], nn = void 0;
      ze(z, en, nn === void 0 ? S[en] : nn);
    }
    return z;
  }
  function Fo(S, L) {
    return Xr(S, Qi(S), L);
  }
  function wo(S) {
    return Qa(S, at, Qi);
  }
  function bo(S, L) {
    var z = S.__data__;
    return ls(L) ? z[typeof L == "string" ? "string" : "hash"] : z.map;
  }
  function Kr(S, L) {
    var z = V(S, L);
    return ai(z) ? z : void 0;
  }
  var Qi = Rt ? It(Rt, Object) : zt, Rn = Ji;
  (Ie && Rn(new Ie(new ArrayBuffer(1))) != J || kt && Rn(new kt()) != g || _e && Rn(_e.resolve()) != y || ae && Rn(new ae()) != H || fe && Rn(new fe()) != C) && (Rn = function(S) {
    var L = qt.call(S), z = L == v ? S.constructor : void 0, lt = z ? qr(z) : void 0;
    if (lt)
      switch (lt) {
        case En:
          return J;
        case Jn:
          return g;
        case I:
          return y;
        case X:
          return H;
        case et:
          return C;
      }
    return L;
  });
  function nr(S) {
    var L = S.length, z = S.constructor(L);
    return L && typeof S[0] == "string" && At.call(S, "index") && (z.index = S.index, z.input = S.input), z;
  }
  function cs(S) {
    return typeof S.constructor == "function" && !oo(S) ? Zi(F(S)) : {};
  }
  function cn(S, L, z, lt) {
    var ie = S.constructor;
    switch (L) {
      case N:
        return yo(S);
      case c:
      case a:
        return new ie(+S);
      case J:
        return mo(S, lt);
      case rt:
      case Z:
      case R:
      case b:
      case B:
      case K:
      case P:
      case ot:
      case M:
        return Do(S, lt);
      case g:
        return tc(S, lt, z);
      case w:
      case O:
        return new ie(S);
      case E:
        return Le(S);
      case H:
        return as(S, lt, z);
      case k:
        return ro(S);
    }
  }
  function ta(S, L) {
    return L = L ?? o, !!L && (typeof S == "number" || _.test(S)) && S > -1 && S % 1 == 0 && S < L;
  }
  function ls(S) {
    var L = typeof S;
    return L == "string" || L == "number" || L == "symbol" || L == "boolean" ? S !== "__proto__" : S === null;
  }
  function jo(S) {
    return !!tn && tn in S;
  }
  function oo(S) {
    var L = S && S.constructor, z = typeof L == "function" && L.prototype || Qt;
    return S === z;
  }
  function qr(S) {
    if (S != null) {
      try {
        return We.call(S);
      } catch {
      }
      try {
        return S + "";
      } catch {
      }
    }
    return "";
  }
  function Dn(S) {
    return Gr(S, !0, !0);
  }
  function Yr(S, L) {
    return S === L || S !== S && L !== L;
  }
  function us(S) {
    return rr(S) && At.call(S, "callee") && (!tt.call(S, "callee") || qt.call(S) == s);
  }
  var xo = Array.isArray;
  function ea(S) {
    return S != null && x(S.length) && !na(S);
  }
  function rr(S) {
    return W(S) && ea(S);
  }
  var Ro = Xt || it;
  function na(S) {
    var L = $(S) ? qt.call(S) : "";
    return L == h || L == u;
  }
  function x(S) {
    return typeof S == "number" && S > -1 && S % 1 == 0 && S <= o;
  }
  function $(S) {
    var L = typeof S;
    return !!S && (L == "object" || L == "function");
  }
  function W(S) {
    return !!S && typeof S == "object";
  }
  function at(S) {
    return ea(S) ? se(S) : is(S);
  }
  function zt() {
    return [];
  }
  function it() {
    return !1;
  }
  t.exports = Dn;
})(ru, ru.exports);
var EA = ru.exports;
const db = /* @__PURE__ */ vm(EA);
var bf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(bf || (bf = {}));
function $A(t, e) {
  return { type: bf.Address, version: t, hash160: e };
}
function IA(t) {
  return Gi.c32address(t.version, t.hash160);
}
const LA = (t) => Jk(rb(t)), CA = (t) => oe(LA(t));
Nn.hmacSha256Sync = (t, ...e) => {
  const n = eb.create(rb, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function TA(t, e = "mainnet") {
  e = Zw(e), t = typeof t == "string" ? Ge(t) : t;
  const n = Vk(Wo.P2PKH, e), r = $A(n, CA(t));
  return IA(r);
}
function BA(t, e) {
  const n = er.decodeToken(t), r = n.payload;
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
  const o = r.issuer.publicKey, s = TA(o);
  if (e !== o) {
    if (e !== s) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new er.TokenVerifier(n.header.alg, o);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function NA(t, e = null) {
  let n;
  e ? n = BA(t, e) : n = er.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const o = n.payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    o.hasOwnProperty("claim") && (r = o.claim);
  }
  return r;
}
const lg = "_blockstackDidCheckEchoReply", MA = "echoReply", _A = "authContinuation";
function PA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [o, s] = r.split("=");
    return n[o] = s ? decodeURIComponent(s.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function HA() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[lg];
  if (typeof e == "boolean")
    return e;
  const n = PA(t.location.search), r = n[MA];
  if (r) {
    t[lg] = !0;
    const o = `echo-reply-${r}`;
    return t.localStorage.setItem(o, "success"), t.setTimeout(() => {
      const s = n[_A];
      t.location.href = s;
    }, 10), !0;
  }
  return !1;
}
class xf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new Nm();
    else
      throw new kx("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new V0(e.sessionOptions) : this.store = new V0() : e ? this.store = new z0(e.sessionOptions) : this.store = new z0();
  }
  makeAuthRequestToken(e, n, r, o, s, i = Ex().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new af("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), o = o || a.scopes, s = s || a.appDomain, Sk(e, n, r, o, s, i, c);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = xk();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = yh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (HA())
        return wa.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      wa.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = qx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new tl("Existing user session found.");
    const o = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const s = er.decodeToken(e).payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await $k(e))
      throw new tl("Invalid authentication response.");
    let c = s.private_key, a = s.core_token;
    if (hd(s.version, "1.1.0"))
      if (o !== void 0 && o != null) {
        if (s.private_key !== void 0 && s.private_key !== null)
          try {
            c = await j0(o, s.private_key);
          } catch {
            if (wa.warn("Failed decryption of appPrivateKey, will try to use as given"), !Nn.isValidPrivateKey(s.private_key))
              throw new tl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await j0(o, a);
          } catch {
            wa.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new tl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Ux, h;
    hd(s.version, "1.2.0") && s.hubUrl !== null && s.hubUrl !== void 0 && (d = s.hubUrl), hd(s.version, "1.3.0") && s.associationToken !== null && s.associationToken !== void 0 && (h = s.associationToken);
    const u = {
      profile: s.profile,
      email: s.email,
      decentralizedID: s.iss,
      identityAddress: qw(s.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: s.appPrivateKeyFromWalletSalt,
      coreNode: s.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, g = s.profile_url;
    if (!u.profile && g) {
      const w = await n(g);
      if (!w.ok)
        u.profile = Object.assign({}, xx);
      else {
        const v = await w.text(), y = JSON.parse(v);
        u.profile = NA(y[0].token);
      }
    } else
      u.profile = s.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new af("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Uv(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Ov(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
xf.prototype.makeAuthRequest = xf.prototype.makeAuthRequestToken;
const UA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], OA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = UA(), n = t.filter((r) => e.find((s) => s.id === r.id) ? !1 : !!Uu(r.id));
  return e.concat(n);
}, Uu = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), fb = "STX_PROVIDER", es = () => typeof window > "u" ? null : window.localStorage.getItem(fb), DA = (t) => {
  typeof window < "u" && window.localStorage.setItem(fb, t);
}, FA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function jA(t, e) {
  const n = {};
  return Object.assign(n, FA, e), await fetch(t, n);
}
function RA(t) {
  let e = jA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function zA(...t) {
  const { fetchLib: e, middlewares: n } = RA(t);
  return async (o, s) => {
    let i = { url: o, init: s ?? {} };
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
var Ua;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ua || (Ua = {}));
var Mi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Mi || (Mi = {}));
var ug;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ug || (ug = {}));
const VA = "https://api.mainnet.hiro.so", GA = "https://api.testnet.hiro.so", XA = "http://localhost:3999", KA = ["mainnet", "testnet", "devnet", "mocknet"];
class _i {
  constructor(e) {
    this.version = Mi.Mainnet, this.chainId = Ua.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Mi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, o) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(o)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, o) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${o}?proof=0`, this.getMapEntryUrl = (n, r, o) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${o}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? zA();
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
_i.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Sf();
    case "testnet":
      return new vf();
    case "devnet":
      return new qA();
    case "mocknet":
      return new hb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${KA.join(", ")}`);
  }
};
_i.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : _i.fromName(t);
class Sf extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? VA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Mainnet, this.chainId = Ua.Mainnet;
  }
}
class vf extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? GA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Testnet, this.chainId = Ua.Testnet;
  }
}
class hb extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? XA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Mi.Testnet, this.chainId = Ua.Testnet;
  }
}
const qA = hb;
var Pi;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Pi || (Pi = {}));
var ou;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ou || (ou = {}));
Pi.Mainnet;
var Hi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Hi || (Hi = {}));
var Ui;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ui || (Ui = {}));
Hi.Mainnet;
const YA = {
  chainId: Pi.Mainnet,
  transactionVersion: Hi.Mainnet,
  peerNetworkId: ou.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ui.MainnetSingleSig,
    multiSig: Ui.MainnetMultiSig
  },
  client: { baseUrl: Cm }
}, kf = {
  chainId: Pi.Testnet,
  transactionVersion: Hi.Testnet,
  peerNetworkId: ou.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ui.TestnetSingleSig,
    multiSig: Ui.TestnetMultiSig
  },
  client: { baseUrl: Tm }
}, jl = {
  ...kf,
  addressVersion: { ...kf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Bm }
}, WA = {
  ...jl,
  addressVersion: { ...jl.addressVersion },
  client: { ...jl.client }
};
function ZA(t) {
  switch (t) {
    case "mainnet":
      return YA;
    case "testnet":
      return kf;
    case "devnet":
      return jl;
    case "mocknet":
      return WA;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function JA(t) {
  return typeof t == "string" ? ZA(t) : t;
}
function QA(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const dg = /* @__PURE__ */ new Map();
function pb(t, e) {
  const n = dg.get(t);
  if (n !== void 0)
    return n(e);
  const r = QA(t);
  return dg.set(t, r), pb(t, e);
}
let pn = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Ge(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return Vx(this.readBytes(4), 0);
  }
  readUInt8() {
    return Rx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Fx(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = oe(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = oe(n);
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
    if (pb(e, r))
      return r;
    throw n(r);
  }
};
const t3 = 128, e3 = 128, gb = 16, Ei = 32, Af = 80, Ou = 65, n3 = 32, r3 = 64, su = 34, o3 = 1 + 16 * 1024 * 1024, s3 = 165, i3 = 16, a3 = 16, c3 = 20, l3 = a3 + 2 + c3, u3 = l3 + 4, d3 = o3 + (s3 + i3 * u3);
var Je;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Je || (Je = {}));
var Ef;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Ef || (Ef = {}));
var Pr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Pr || (Pr = {}));
const xd = ["onChainOnly", "offChainOnly", "any"];
xd[0] + "", Pr.OnChainOnly, xd[1] + "", Pr.OffChainOnly, xd[2] + "", Pr.Any, Pr.OnChainOnly + "", Pr.OnChainOnly, Pr.OffChainOnly + "", Pr.OffChainOnly, Pr.Any + "", Pr.Any;
var iu;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(iu || (iu = {}));
var mn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(mn || (mn = {}));
var Tn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Tn || (Tn = {}));
var ln;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ln || (ln = {}));
var kn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(kn || (kn = {}));
var vc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(vc || (vc = {}));
var $f;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})($f || ($f = {}));
var If;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(If || (If = {}));
var yr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(yr || (yr = {}));
var fg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(fg || (fg = {}));
var Lf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Lf || (Lf = {}));
var uo;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(uo || (uo = {}));
var hg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(hg || (hg = {}));
let Du = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, ba = class extends Du {
  constructor(e) {
    super(e);
  }
}, hr = class extends Du {
  constructor(e) {
    super(e);
  }
}, au = class extends Du {
  constructor(e) {
    super(e);
  }
}, xi = class extends Du {
  constructor(e) {
    super(e);
  }
};
function Cf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function f3(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function yb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function h3(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Cf(t.outputLen), Cf(t.blockLen);
}
function p3(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function g3(t, e) {
  yb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Si = {
  number: Cf,
  bool: f3,
  bytes: yb,
  hash: h3,
  exists: p3,
  output: g3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Sd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Ao = (t, e) => t << 32 - e | t >>> e, y3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!y3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function m3(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Ph(t) {
  if (typeof t == "string" && (t = m3(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let mb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Xi(t) {
  const e = (r) => t().update(Ph(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let wb = class extends mb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, Si.hash(e);
    const r = Ph(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, s = new Uint8Array(o);
    s.set(r.length > o ? e.create().update(r).digest() : r);
    for (let i = 0; i < s.length; i++)
      s[i] ^= 54;
    this.iHash.update(s), this.oHash = e.create();
    for (let i = 0; i < s.length; i++)
      s[i] ^= 106;
    this.oHash.update(s), s.fill(0);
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
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const bb = (t, e, n) => new wb(t, e).update(n).digest();
bb.create = (t, e) => new wb(t, e);
function w3(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Hh = class extends mb {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Sd(this.buffer);
  }
  update(e) {
    Si.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = Ph(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Sd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Si.exists(this), Si.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    w3(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Sd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.length = o, e.pos = c, e.finished = s, e.destroyed = i, o % n && e.buffer.set(r), e;
  }
};
const b3 = (t, e, n) => t & e ^ ~t & n, x3 = (t, e, n) => t & e ^ t & n ^ e & n, S3 = new Uint32Array([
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
]), Ns = new Uint32Array(64);
let xb = class extends Hh {
  constructor() {
    super(64, 32, 8, !1), this.A = Bs[0] | 0, this.B = Bs[1] | 0, this.C = Bs[2] | 0, this.D = Bs[3] | 0, this.E = Bs[4] | 0, this.F = Bs[5] | 0, this.G = Bs[6] | 0, this.H = Bs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ns[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ns[u - 15], w = Ns[u - 2], v = Ao(g, 7) ^ Ao(g, 18) ^ g >>> 3, y = Ao(w, 17) ^ Ao(w, 19) ^ w >>> 10;
      Ns[u] = y + Ns[u - 7] + v + Ns[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Ao(c, 6) ^ Ao(c, 11) ^ Ao(c, 25), w = h + g + b3(c, a, d) + S3[u] + Ns[u] | 0, y = (Ao(r, 2) ^ Ao(r, 13) ^ Ao(r, 22)) + x3(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    Ns.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, v3 = class extends xb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Uh = Xi(() => new xb());
Xi(() => new v3());
const k3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Sb = Uint8Array.from({ length: 16 }, (t, e) => e), A3 = Sb.map((t) => (9 * t + 5) % 16);
let Oh = [Sb], Dh = [A3];
for (let t = 0; t < 4; t++)
  for (let e of [Oh, Dh])
    e.push(e[t].map((n) => k3[n]));
const vb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), E3 = Oh.map((t, e) => t.map((n) => vb[e][n])), $3 = Dh.map((t, e) => t.map((n) => vb[e][n])), I3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), L3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), pl = (t, e) => t << e | t >>> 32 - e;
function pg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const gl = new Uint32Array(16);
let C3 = class extends Hh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: o, h4: s } = this;
    return [e, n, r, o, s];
  }
  set(e, n, r, o, s) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = o | 0, this.h4 = s | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      gl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = I3[w], E = L3[w], H = Oh[w], O = Dh[w], k = E3[w], C = $3[w];
      for (let N = 0; N < 16; N++) {
        const J = pl(r + pg(w, s, c, d) + gl[H[N]] + y, k[N]) + u | 0;
        r = u, u = d, d = pl(c, 10) | 0, c = s, s = J;
      }
      for (let N = 0; N < 16; N++) {
        const J = pl(o + pg(v, i, a, h) + gl[O[N]] + E, C[N]) + g | 0;
        o = g, g = h, h = pl(a, 10) | 0, a = i, i = J;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    gl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const T3 = Xi(() => new C3()), yl = BigInt(2 ** 32 - 1), Tf = BigInt(32);
function kb(t, e = !1) {
  return e ? { h: Number(t & yl), l: Number(t >> Tf & yl) } : { h: Number(t >> Tf & yl) | 0, l: Number(t & yl) | 0 };
}
function B3(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = kb(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const N3 = (t, e) => BigInt(t >>> 0) << Tf | BigInt(e >>> 0), M3 = (t, e, n) => t >>> n, _3 = (t, e, n) => t << 32 - n | e >>> n, P3 = (t, e, n) => t >>> n | e << 32 - n, H3 = (t, e, n) => t << 32 - n | e >>> n, U3 = (t, e, n) => t << 64 - n | e >>> n - 32, O3 = (t, e, n) => t >>> n - 32 | e << 64 - n, D3 = (t, e) => e, F3 = (t, e) => t, j3 = (t, e, n) => t << n | e >>> 32 - n, R3 = (t, e, n) => e << n | t >>> 32 - n, z3 = (t, e, n) => e << n - 32 | t >>> 64 - n, V3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function G3(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const X3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), K3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, q3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Y3 = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, W3 = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), Z3 = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, ke = {
  fromBig: kb,
  split: B3,
  toBig: N3,
  shrSH: M3,
  shrSL: _3,
  rotrSH: P3,
  rotrSL: H3,
  rotrBH: U3,
  rotrBL: O3,
  rotr32H: D3,
  rotr32L: F3,
  rotlSH: j3,
  rotlSL: R3,
  rotlBH: z3,
  rotlBL: V3,
  add: G3,
  add3L: X3,
  add3H: K3,
  add4L: q3,
  add4H: Y3,
  add5H: Z3,
  add5L: W3
}, [J3, Q3] = ke.split([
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
let Fu = class extends Hh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ms[k] = e.getUint32(n), _s[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Ms[k - 15] | 0, N = _s[k - 15] | 0, J = ke.rotrSH(C, N, 1) ^ ke.rotrSH(C, N, 8) ^ ke.shrSH(C, N, 7), rt = ke.rotrSL(C, N, 1) ^ ke.rotrSL(C, N, 8) ^ ke.shrSL(C, N, 7), Z = Ms[k - 2] | 0, R = _s[k - 2] | 0, b = ke.rotrSH(Z, R, 19) ^ ke.rotrBH(Z, R, 61) ^ ke.shrSH(Z, R, 6), B = ke.rotrSL(Z, R, 19) ^ ke.rotrBL(Z, R, 61) ^ ke.shrSL(Z, R, 6), K = ke.add4L(rt, B, _s[k - 7], _s[k - 16]), P = ke.add4H(K, J, b, Ms[k - 7], Ms[k - 16]);
      Ms[k] = P | 0, _s[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = ke.rotrSH(u, g, 14) ^ ke.rotrSH(u, g, 18) ^ ke.rotrBH(u, g, 41), N = ke.rotrSL(u, g, 14) ^ ke.rotrSL(u, g, 18) ^ ke.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = ke.add5L(O, N, rt, Q3[k], _s[k]), R = ke.add5H(Z, H, C, J, J3[k], Ms[k]), b = Z | 0, B = ke.rotrSH(r, o, 28) ^ ke.rotrBH(r, o, 34) ^ ke.rotrBH(r, o, 39), K = ke.rotrSL(r, o, 28) ^ ke.rotrBL(r, o, 34) ^ ke.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = ke.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = ke.add3L(b, K, ot);
      r = ke.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = ke.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = ke.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = ke.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = ke.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = ke.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = ke.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = ke.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = ke.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    Ms.fill(0), _s.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, tE = class extends Fu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, eE = class extends Fu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, nE = class extends Fu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Xi(() => new Fu());
Xi(() => new tE());
const rE = Xi(() => new eE());
Xi(() => new nE());
var Fe;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Fe || (Fe = {}));
var Vn;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(Vn || (Vn = {}));
function Fh(t) {
  return Vn[t];
}
const oE = () => ({ type: Fe.BoolTrue }), sE = () => ({ type: Fe.BoolFalse }), iE = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Fe.Buffer, value: oe(t) };
}, gg = BigInt("0xffffffffffffffffffffffffffffffff"), aE = BigInt(0), yg = BigInt("0x7fffffffffffffffffffffffffffffff"), mg = BigInt("-170141183460469231731687303715884105728"), cE = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = lf(Ge(t))), Ir(t, Uint8Array) && (t = lf(t));
  const e = ur(t);
  if (e > yg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${yg}`);
  if (e < mg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${mg}`);
  return { type: Fe.Int, value: e };
}, lE = (t) => {
  const e = ur(t);
  if (e < aE)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > gg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${gg}`);
  return { type: Fe.UInt, value: e };
};
function uE(t) {
  return { type: Fe.List, value: t };
}
function Ab() {
  return { type: Fe.OptionalNone };
}
function Eb(t) {
  return { type: Fe.OptionalSome, value: t };
}
var Ot;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Ot || (Ot = {}));
function dE() {
  return {
    type: Ot.Address,
    version: Ui.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function wg(t) {
  if (t && _b(t, su))
    throw new Error(`Memo exceeds maximum length of ${su} bytes`);
  return { type: Ot.MemoString, content: t };
}
function jh(t, e) {
  return {
    type: Ot.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function Bf(t) {
  if (Ge(t).byteLength != Ou)
    throw Error("Invalid signature");
  return {
    type: Ot.MessageSignature,
    data: t
  };
}
function fE(t, e, n) {
  return typeof t == "string" && (t = LE(t)), typeof n == "string" && (n = wg(n)), {
    type: Ot.Payload,
    payloadType: Je.TokenTransfer,
    recipient: t,
    amount: ur(e),
    memo: n ?? wg("")
  };
}
function hE(t, e, n, r) {
  return typeof e == "string" && (e = go(e)), typeof n == "string" && (n = go(n)), {
    type: Ot.Payload,
    payloadType: Je.ContractCall,
    contractAddress: typeof t == "string" ? si(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function pE(t) {
  return go(t, 4, 1e5);
}
function bg(t, e, n) {
  return typeof t == "string" && (t = go(t)), typeof e == "string" && (e = pE(e)), typeof n == "number" ? {
    type: Ot.Payload,
    payloadType: Je.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Ot.Payload,
    payloadType: Je.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function gE() {
  return { type: Ot.Payload, payloadType: Je.PoisonMicroblock };
}
function xg(t, e) {
  if (t.byteLength != Ei)
    throw Error(`Coinbase buffer size must be ${Ei} bytes`);
  return e != null ? {
    type: Ot.Payload,
    payloadType: Je.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Ot.Payload,
    payloadType: Je.Coinbase,
    coinbaseBytes: t
  };
}
function yE(t, e, n) {
  if (t.byteLength != Ei)
    throw Error(`Coinbase buffer size must be ${Ei} bytes`);
  if (n.byteLength != Af)
    throw Error(`VRF proof buffer size must be ${Af} bytes`);
  return {
    type: Ot.Payload,
    payloadType: Je.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Fe.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function mE(t, e, n, r, o, s, i) {
  return {
    type: Ot.Payload,
    payloadType: Je.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: o,
    cause: s,
    publicKeyHash: i
  };
}
function go(t, e, n) {
  const r = e || 1, o = n || t3;
  if (_b(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: Ot.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: o
  };
}
function wE(t, e, n) {
  return {
    type: Ot.Asset,
    address: si(t),
    contractName: go(e),
    assetName: go(n)
  };
}
function si(t) {
  const e = Gi.c32addressDecode(t);
  return {
    type: Ot.Address,
    version: e[0],
    hash160: e[1]
  };
}
function bE(t, e) {
  const n = si(t), r = go(e);
  return {
    type: Ot.Principal,
    prefix: yr.Contract,
    address: n,
    contractName: r
  };
}
function xE(t) {
  const e = si(t);
  return {
    type: Ot.Principal,
    prefix: yr.Standard,
    address: e
  };
}
function xa(t, e) {
  return {
    pubKeyEncoding: t,
    type: Ot.TransactionAuthField,
    contents: e
  };
}
function Ko(t) {
  switch (t.type) {
    case Ot.Address:
      return Vc(t);
    case Ot.Principal:
      return $b(t);
    case Ot.LengthPrefixedString:
      return Da(t);
    case Ot.MemoString:
      return vE(t);
    case Ot.Asset:
      return Lb(t);
    case Ot.PostCondition:
      return Tb(t);
    case Ot.PublicKey:
      return _f(t);
    case Ot.LengthPrefixedList:
      return Rh(t);
    case Ot.Payload:
      return Bb(t);
    case Ot.TransactionAuthField:
      return IE(t);
    case Ot.MessageSignature:
      return zh(t);
  }
}
function Vc(t) {
  const e = [];
  return e.push(Ge(Dc(t.version, 1))), e.push(Ge(t.hash160)), Pn(e);
}
function Oa(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = $u(oe(e.readBytes(1))), r = oe(e.readBytes(20));
  return { type: Ot.Address, version: n, hash160: r };
}
function $b(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === yr.Standard || t.prefix === yr.Contract) && e.push(Vc(t.address)), t.prefix === yr.Contract && e.push(Da(t.contractName)), Pn(e);
}
function SE(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = e.readUInt8Enum(yr, (s) => {
    throw new hr(`Unexpected Principal payload type: ${s}`);
  });
  if (n === yr.Origin)
    return { type: Ot.Principal, prefix: n };
  const r = Oa(e);
  if (n === yr.Standard)
    return { type: Ot.Principal, prefix: n, address: r };
  const o = Qr(e);
  return {
    type: Ot.Principal,
    prefix: n,
    address: r,
    contractName: o
  };
}
function Da(t) {
  const e = [], n = Ri(t.content), r = n.byteLength;
  return e.push(Ge(Dc(r, t.lengthPrefixBytes))), e.push(n), Pn(e);
}
function Qr(t, e, n) {
  e = e || 1;
  const r = Ir(t, pn) ? t : new pn(t), o = $u(oe(r.readBytes(e))), s = Fc(r.readBytes(o));
  return go(s, e, n ?? 128);
}
function vE(t) {
  const e = [], n = Ri(t.content), r = WE(oe(n), su * 2);
  return e.push(Ge(r)), Pn(e);
}
function Ib(t) {
  const e = Ir(t, pn) ? t : new pn(t);
  let n = Fc(e.readBytes(su));
  return n = n.replace(/\u0000*$/, ""), { type: Ot.MemoString, content: n };
}
function Lb(t) {
  const e = [];
  return e.push(Vc(t.address)), e.push(Da(t.contractName)), e.push(Da(t.assetName)), Pn(e);
}
function Nf(t) {
  const e = Ir(t, pn) ? t : new pn(t);
  return {
    type: Ot.Asset,
    address: Oa(e),
    contractName: Qr(e),
    assetName: Qr(e)
  };
}
function Rh(t) {
  const e = t.values, n = [];
  n.push(Ge(Dc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Ko(r));
  return Pn(n);
}
function Cb(t, e, n) {
  const r = Ir(t, pn) ? t : new pn(t), o = $u(oe(r.readBytes(4))), s = [];
  for (let i = 0; i < o; i++)
    switch (e) {
      case Ot.Address:
        s.push(Oa(r));
        break;
      case Ot.LengthPrefixedString:
        s.push(Qr(r));
        break;
      case Ot.MemoString:
        s.push(Ib(r));
        break;
      case Ot.Asset:
        s.push(Nf(r));
        break;
      case Ot.PostCondition:
        s.push(AE(r));
        break;
      case Ot.PublicKey:
        s.push(Pf(r));
        break;
      case Ot.TransactionAuthField:
        s.push($E(r));
        break;
    }
  return jh(s, n);
}
function kE(t) {
  return oe(Tb(t));
}
function Tb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push($b(t.principal)), (t.conditionType === mn.Fungible || t.conditionType === mn.NonFungible) && e.push(Lb(t.asset)), t.conditionType === mn.NonFungible && e.push(Bo(t.assetName)), e.push(t.conditionCode), t.conditionType === mn.STX || t.conditionType === mn.Fungible || t.conditionType === mn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new ba("The post-condition amount may not be larger than 8 bytes");
    e.push(ti(t.amount, 8));
  }
  return Pn(e);
}
function AE(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = e.readUInt8Enum(mn, (c) => {
    throw new hr(`Could not read ${c} as PostConditionType`);
  }), r = SE(e);
  let o, s, i;
  switch (n) {
    case mn.STX:
      return o = e.readUInt8Enum(vc, (a) => {
        throw new hr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${oe(e.readBytes(8))}`), {
        type: Ot.PostCondition,
        conditionType: mn.STX,
        principal: r,
        conditionCode: o,
        amount: i
      };
    case mn.Fungible:
      return s = Nf(e), o = e.readUInt8Enum(vc, (a) => {
        throw new hr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${oe(e.readBytes(8))}`), {
        type: Ot.PostCondition,
        conditionType: mn.Fungible,
        principal: r,
        conditionCode: o,
        amount: i,
        asset: s
      };
    case mn.NonFungible:
      s = Nf(e);
      const c = Co(e);
      return o = e.readUInt8Enum($f, (a) => {
        throw new hr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Ot.PostCondition,
        conditionType: mn.NonFungible,
        principal: r,
        conditionCode: o,
        asset: s,
        assetName: c
      };
    case mn.Staking:
      return o = e.readUInt8Enum(vc, (a) => {
        throw new hr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${oe(e.readBytes(8))}`), {
        type: Ot.PostCondition,
        conditionType: mn.Staking,
        principal: r,
        conditionCode: o,
        amount: i
      };
    case mn.PoX: {
      const a = e.readUInt8Enum(If, (d) => {
        throw new hr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ot.PostCondition,
        conditionType: mn.PoX,
        principal: r,
        conditionCode: a
      };
    }
  }
}
function Bb(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Je.TokenTransfer:
      e.push(Bo(t.recipient)), e.push(ti(t.amount, 8)), e.push(Ko(t.memo));
      break;
    case Je.ContractCall:
      e.push(Ko(t.contractAddress)), e.push(Ko(t.contractName)), e.push(Ko(t.functionName));
      const n = new Uint8Array(4);
      Li(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Bo(r));
      });
      break;
    case Je.SmartContract:
      e.push(Ko(t.contractName)), e.push(Ko(t.codeBody));
      break;
    case Je.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Ko(t.contractName)), e.push(Ko(t.codeBody));
      break;
    case Je.PoisonMicroblock:
      break;
    case Je.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Je.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Bo(t.recipient));
      break;
    case Je.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Bo(t.recipient ? Eb(t.recipient) : Ab())), e.push(t.vrfProof);
      break;
    case Je.TenureChange:
      e.push(Ge(t.tenureHash)), e.push(Ge(t.previousTenureHash)), e.push(Ge(t.burnViewHash)), e.push(Ge(t.previousTenureEnd)), e.push(Li(new Uint8Array(4), t.previousTenureBlocks)), e.push(zx(new Uint8Array(1), t.cause)), e.push(Ge(t.publicKeyHash));
      break;
  }
  return Pn(e);
}
function EE(t) {
  const e = Ir(t, pn) ? t : new pn(t);
  switch (e.readUInt8Enum(Je, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Je.TokenTransfer:
      const r = Co(e), o = ur(e.readBytes(8)), s = Ib(e);
      return fE(r, o, s);
    case Je.ContractCall:
      const i = Oa(e), c = Qr(e), a = Qr(e), d = [], h = e.readUInt32BE();
      for (let C = 0; C < h; C++) {
        const N = Co(e);
        d.push(N);
      }
      return hE(i, c, a, d);
    case Je.SmartContract:
      const u = Qr(e), g = Qr(e, 4, 1e5);
      return bg(u, g);
    case Je.VersionedSmartContract: {
      const C = e.readUInt8Enum(Ef, (rt) => {
        throw new Error(`Cannot recognize ClarityVersion: ${rt}`);
      }), N = Qr(e), J = Qr(e, 4, d3);
      return bg(N, J, C);
    }
    case Je.PoisonMicroblock:
      return gE();
    case Je.Coinbase: {
      const C = e.readBytes(Ei);
      return xg(C);
    }
    case Je.CoinbaseToAltRecipient: {
      const C = e.readBytes(Ei), N = Co(e);
      return xg(C, N);
    }
    case Je.NakamotoCoinbase: {
      const C = e.readBytes(Ei), N = Co(e), J = e.readBytes(Af);
      return yE(C, N, J);
    }
    case Je.TenureChange:
      const w = oe(e.readBytes(20)), v = oe(e.readBytes(20)), y = oe(e.readBytes(20)), E = oe(e.readBytes(32)), H = e.readUInt32BE(), O = e.readUInt8Enum(Lf, (C) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${C}`);
      }), k = oe(e.readBytes(20));
      return mE(w, v, y, E, H, O, k);
  }
}
function Mf(t) {
  const e = Ir(t, pn) ? t : new pn(t);
  return Bf(oe(e.readBytes(Ou)));
}
function $E(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = e.readUInt8Enum(uo, (r) => {
    throw new hr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case uo.PublicKeyCompressed:
      return xa(kn.Compressed, Pf(e));
    case uo.PublicKeyUncompressed:
      return xa(kn.Uncompressed, Ka(a4(Pf(e).data)));
    case uo.SignatureCompressed:
      return xa(kn.Compressed, Mf(e));
    case uo.SignatureUncompressed:
      return xa(kn.Uncompressed, Mf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function zh(t) {
  return Ge(t.data);
}
function IE(t) {
  const e = [];
  switch (t.contents.type) {
    case Ot.PublicKey:
      e.push(t.pubKeyEncoding === kn.Compressed ? uo.PublicKeyCompressed : uo.PublicKeyUncompressed), e.push(Ge(i4(t.contents.data)));
      break;
    case Ot.MessageSignature:
      e.push(t.pubKeyEncoding === kn.Compressed ? uo.SignatureCompressed : uo.SignatureUncompressed), e.push(zh(t.contents));
      break;
  }
  return Pn(e);
}
function _f(t) {
  return t.data.slice();
}
function Pf(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = e.readUInt8(), r = n === 4 ? r3 : n3;
  return Ka(Pn([n, e.readBytes(r)]));
}
function Vh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === ln.P2PKH || e === ln.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === ln.P2WPKH || e === ln.P2WSH || e === ln.P2WSHNonSequential) && !r.map((o) => o.data).every(qa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case ln.P2PKH:
      return ml(t, ZE(r[0].data));
    case ln.P2WPKH:
      return ml(t, JE(r[0].data));
    case ln.P2SH:
    case ln.P2SHNonSequential:
      return ml(t, QE(n, r.map(_f)));
    case ln.P2WSH:
    case ln.P2WSHNonSequential:
      return ml(t, t4(n, r.map(_f)));
  }
}
function ml(t, e) {
  return { type: Ot.Address, version: t, hash160: e };
}
function Gh(t) {
  return Gi.c32address(t.version, t.hash160);
}
function Sg(t) {
  const [e, n, r] = t.split(/\.|::/);
  return wE(e, n, r);
}
function uc(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return bE(e, n);
  } else
    return xE(t);
}
function LE(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return BE(e, n);
  } else
    return CE(t);
}
function CE(t) {
  const e = si(t);
  return { type: Fe.PrincipalStandard, value: Gh(e) };
}
function TE(t) {
  return { type: Fe.PrincipalStandard, value: Gh(t) };
}
function BE(t, e) {
  const n = si(t), r = go(e);
  return Nb(n, r);
}
function Nb(t, e) {
  if (Ri(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Fe.PrincipalContract,
    value: `${Gh(t)}.${e.content}`
  };
}
function NE(t) {
  return { type: Fe.ResponseErr, value: t };
}
function ME(t) {
  return { type: Fe.ResponseOk, value: t };
}
const _E = (t) => ({ type: Fe.StringASCII, value: t }), PE = (t) => ({ type: Fe.StringUTF8, value: t });
function HE(t) {
  for (const e in t)
    if (!e4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Fe.Tuple, value: t };
}
function Co(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new pn(Ge(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new pn(t) : e = t;
  switch (e.readUInt8Enum(Vn, (r) => {
    throw new hr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Vn.int:
      return cE(lf(e.readBytes(16)));
    case Vn.uint:
      return lE(e.readBytes(16));
    case Vn.buffer:
      const r = e.readUInt32BE();
      return iE(e.readBytes(r));
    case Vn.true:
      return oE();
    case Vn.false:
      return sE();
    case Vn.address:
      const o = Oa(e);
      return TE(o);
    case Vn.contract:
      const s = Oa(e), i = Qr(e);
      return Nb(s, i);
    case Vn.ok:
      return ME(Co(e));
    case Vn.err:
      return NE(Co(e));
    case Vn.none:
      return Ab();
    case Vn.some:
      return Eb(Co(e));
    case Vn.list:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(Co(e));
      return uE(a);
    case Vn.tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = Qr(e).content;
        if (E === void 0)
          throw new hr('"content" is undefined');
        h[E] = Co(e);
      }
      return HE(h);
    case Vn.ascii:
      const u = e.readUInt32BE(), g = Px(e.readBytes(u));
      return _E(g);
    case Vn.utf8:
      const w = e.readUInt32BE(), v = Fc(e.readBytes(w));
      return PE(v);
    default:
      throw new hr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Po(t, e) {
  return Pn([Fh(t), e]);
}
function UE(t) {
  return new Uint8Array([Fh(t.type)]);
}
function OE(t) {
  return t.type === Fe.OptionalNone ? new Uint8Array([Fh(t.type)]) : Po(t.type, Bo(t.value));
}
function DE(t) {
  const e = new Uint8Array(4);
  return Li(e, Math.ceil(t.value.length / 2), 0), Po(t.type, Mo(e, Ge(t.value)));
}
function FE(t) {
  const e = mh(Tx(BigInt(t.value), BigInt(e3)), gb);
  return Po(t.type, e);
}
function jE(t) {
  const e = mh(BigInt(t.value), gb);
  return Po(t.type, e);
}
function RE(t) {
  return Po(t.type, Vc(si(t.value)));
}
function zE(t) {
  const [e, n] = n4(t.value);
  return Po(t.type, Mo(Vc(si(e)), Da(go(n))));
}
function VE(t) {
  return Po(t.type, Bo(t.value));
}
function GE(t) {
  const e = [], n = new Uint8Array(4);
  Li(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const o = Bo(r);
    e.push(o);
  }
  return Po(t.type, Pn(e));
}
function XE(t) {
  const e = [], n = new Uint8Array(4);
  Li(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = go(o);
    e.push(Da(s));
    const i = Bo(t.value[o]);
    e.push(i);
  }
  return Po(t.type, Pn(e));
}
function Mb(t, e) {
  const n = [], r = e == "ascii" ? _x(t.value) : Ri(t.value), o = new Uint8Array(4);
  return Li(o, r.length, 0), n.push(o), n.push(r), Po(t.type, Pn(n));
}
function KE(t) {
  return Mb(t, "ascii");
}
function qE(t) {
  return Mb(t, "utf8");
}
function Hf(t) {
  return oe(Bo(t));
}
function Bo(t) {
  switch (t.type) {
    case Fe.BoolTrue:
    case Fe.BoolFalse:
      return UE(t);
    case Fe.OptionalNone:
    case Fe.OptionalSome:
      return OE(t);
    case Fe.Buffer:
      return DE(t);
    case Fe.UInt:
      return jE(t);
    case Fe.Int:
      return FE(t);
    case Fe.PrincipalStandard:
      return RE(t);
    case Fe.PrincipalContract:
      return zE(t);
    case Fe.ResponseOk:
    case Fe.ResponseErr:
      return VE(t);
    case Fe.List:
      return GE(t);
    case Fe.Tuple:
      return XE(t);
    case Fe.StringASCII:
      return KE(t);
    case Fe.StringUTF8:
      return qE(t);
    default:
      throw new ba("Unable to serialize. Invalid Clarity Value.");
  }
}
const YE = (t) => t.length % 2 ? `0${t}` : t, WE = (t, e) => t.padEnd(e, "0"), _b = (t, e) => t ? Ri(t).length > e : !1;
function Uf(t) {
  return db(t);
}
const Cc = (t) => T3(Uh(t)), Xh = (t) => oe(rE(t)), ZE = (t) => oe(Cc(t)), JE = (t) => {
  const e = Cc(t), n = Mo(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Cc(n);
  return oe(r);
}, QE = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((s) => {
    n.push(s.length), n.push(s);
  }), n.push(80 + e.length), n.push(174);
  const r = Pn(n), o = Cc(r);
  return oe(o);
}, t4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Pn(n), o = Uh(r), s = [];
  s.push(0), s.push(o.length), s.push(o);
  const i = Pn(s), c = Cc(i);
  return oe(c);
};
function e4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function n4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
Nn.hmacSha256Sync = (t, ...e) => {
  const n = bb.create(Uh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ka(t) {
  return t = typeof t == "string" ? Ge(t) : t, {
    type: Ot.PublicKey,
    data: t
  };
}
function r4(t, e, n = kn.Compressed) {
  const r = Dx(e), o = new Rr(k0(r.r), k0(r.s)), s = Be.fromSignature(t, o, r.recoveryId), i = n === kn.Compressed;
  return s.toHex(i);
}
function o4(t) {
  return typeof t == "string" ? t : oe(t);
}
const Kh = o4;
function Pb(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === Ox;
}
function qa(t) {
  return !Kh(t).startsWith("04");
}
function s4(t) {
  t = wh(t);
  const e = Pb(t);
  return oe(jc(t.slice(0, 32), e));
}
function i4(t) {
  return Be.fromHex(Kh(t)).toHex(!0);
}
function a4(t) {
  return Be.fromHex(Kh(t)).toHex(!1);
}
function c4(t, e) {
  t = wh(t);
  const [n, r] = Lu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Dc(r, 1) + Rr.fromHex(n).toCompactHex();
}
function qh() {
  return {
    type: Ot.MessageSignature,
    data: oe(new Uint8Array(Ou))
  };
}
function Hb(t, e, n, r) {
  const o = Vh(0, t, 1, [Ka(e)]).hash160, s = qa(e) ? kn.Compressed : kn.Uncompressed;
  return {
    hashMode: t,
    signer: o,
    nonce: ur(n),
    fee: ur(r),
    keyEncoding: s,
    signature: qh()
  };
}
function Tc(t) {
  return "signature" in t;
}
function vg(t) {
  return t === ln.P2SH || t === ln.P2WSH;
}
function l4(t) {
  return t === ln.P2SHNonSequential || t === ln.P2WSHNonSequential;
}
function kg(t) {
  const e = Uf(t);
  return e.nonce = 0, e.fee = 0, Tc(e) ? e.signature = qh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function u4(t) {
  const e = [
    t.hashMode,
    Ge(t.signer),
    ti(t.nonce, 8),
    ti(t.fee, 8),
    t.keyEncoding,
    zh(t.signature)
  ];
  return Pn(e);
}
function d4(t) {
  const e = [
    t.hashMode,
    Ge(t.signer),
    ti(t.nonce, 8),
    ti(t.fee, 8)
  ], n = jh(t.fields);
  e.push(Rh(n));
  const r = new Uint8Array(2);
  return jx(r, t.signaturesRequired, 0), e.push(r), Pn(e);
}
function f4(t, e) {
  const n = oe(e.readBytes(20)), r = BigInt(`0x${oe(e.readBytes(8))}`), o = BigInt(`0x${oe(e.readBytes(8))}`), s = e.readUInt8Enum(kn, (c) => {
    throw new hr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === ln.P2WPKH && s != kn.Compressed)
    throw new hr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Mf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    keyEncoding: s,
    signature: i
  };
}
function h4(t, e) {
  const n = oe(e.readBytes(20)), r = BigInt("0x" + oe(e.readBytes(8))), o = BigInt("0x" + oe(e.readBytes(8))), s = Cb(e, Ot.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of s)
    switch (d.contents.type) {
      case Ot.PublicKey:
        qa(d.contents.data) || (i = !0);
        break;
      case Ot.MessageSignature:
        if (d.pubKeyEncoding === kn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new xi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === ln.P2WSH || t === ln.P2WSHNonSequential))
    throw new xi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    fields: s,
    signaturesRequired: a
  };
}
function vd(t) {
  return Tc(t) ? u4(t) : d4(t);
}
function kd(t) {
  const e = t.readUInt8Enum(ln, (n) => {
    throw new hr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === ln.P2PKH || e === ln.P2WPKH ? f4(e, t) : h4(e, t);
}
function Ub(t, e, n, r) {
  const s = t + oe(new Uint8Array([e])) + oe(ti(n, 8)) + oe(ti(r, 8));
  if (Ge(s).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Xh(Ge(s));
}
function Ob(t, e, n) {
  const r = 33 + Ou, o = qa(e.data) ? kn.Compressed : kn.Uncompressed, s = t + YE(o.toString(16)) + n, i = Ge(s);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Xh(i);
}
function p4(t, e, n, r, o) {
  const s = Ub(t, e, n, r), i = c4(o, s), c = Ka(s4(o)), a = Ob(s, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function Db(t, e, n, r, o, s) {
  const i = Ub(t, e, n, r), c = Ka(r4(i, s, o)), a = Ob(i, c, s);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function g4() {
  const t = Hb(ln.P2PKH, "", 0, 0);
  return t.signer = dE().hash160, t.keyEncoding = kn.Compressed, t.signature = qh(), t;
}
function Ag(t, e, n) {
  return Tc(t) ? y4(t, e, n) : m4(t, e, n);
}
function y4(t, e, n) {
  const { pubKey: r, nextSigHash: o } = Db(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), s = Vh(0, t.hashMode, 1, [r]).hash160;
  if (s !== t.signer)
    throw new xi(`Signer hash does not equal hash of public key(s): ${s} != ${t.signer}`);
  return o;
}
function m4(t, e, n) {
  const r = [];
  let o = e, s = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Ot.PublicKey:
        qa(a.contents.data) || (s = !0), r.push(a.contents);
        break;
      case Ot.MessageSignature:
        a.pubKeyEncoding === kn.Uncompressed && (s = !0);
        const { pubKey: d, nextSigHash: h } = Db(o, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (vg(t.hashMode) && (o = h), r.push(d), i += 1, i === 65536)
          throw new xi("Too many signatures");
        break;
    }
  if (vg(t.hashMode) && i !== t.signaturesRequired || l4(t.hashMode) && i < t.signaturesRequired)
    throw new xi("Incorrect number of signatures");
  if (s && (t.hashMode === ln.P2WSH || t.hashMode === ln.P2WSHNonSequential))
    throw new xi("Uncompressed keys are not allowed in this hash mode");
  const c = Vh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new xi(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return o;
}
function Fb(t) {
  return {
    authType: Tn.Standard,
    spendingCondition: t
  };
}
function jb(t, e) {
  return {
    authType: Tn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Hb(ln.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Eg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Tn.Standard:
        return Fb(kg(t.spendingCondition));
      case Tn.Sponsored:
        return jb(kg(t.spendingCondition), g4());
      default:
        throw new au("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function w4(t, e) {
  switch (t.authType) {
    case Tn.Standard:
      return Ag(t.spendingCondition, e, Tn.Standard);
    case Tn.Sponsored:
      return Ag(t.spendingCondition, e, Tn.Standard);
    default:
      throw new au("Invalid origin auth type");
  }
}
function b4(t, e) {
  switch (t.authType) {
    case Tn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: ur(e)
      };
      return { ...t, spendingCondition: n };
    case Tn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: ur(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function x4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: ur(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function S4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: ur(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function v4(t, e) {
  const n = {
    ...e,
    nonce: ur(e.nonce),
    fee: ur(e.fee)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function k4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Tn.Standard:
      e.push(vd(t.spendingCondition));
      break;
    case Tn.Sponsored:
      e.push(vd(t.spendingCondition)), e.push(vd(t.sponsorSpendingCondition));
      break;
  }
  return Pn(e);
}
function A4(t) {
  const e = t.readUInt8Enum(Tn, (r) => {
    throw new hr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Tn.Standard:
      return n = kd(t), Fb(n);
    case Tn.Sponsored:
      n = kd(t);
      const r = kd(t);
      return jb(n, r);
  }
}
class E4 {
  constructor({ auth: e, payload: n, postConditions: r = jh([]), postConditionMode: o = iu.Deny, transactionVersion: s, chainId: i, network: c = "mainnet" }) {
    c = JA(c), this.transactionVersion = s ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: ur(n.amount)
    } : this.payload = n, this.postConditionMode = o, this.postConditions = r, this.anchorMode = Pr.Any;
  }
  signBegin() {
    const e = Uf(this);
    return e.auth = Eg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Uf(this);
    return e.auth = Eg(e.auth), e.txid();
  }
  verifyOrigin() {
    return w4(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, Tn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === Tn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, Tn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = typeof e == "object" && "type" in e ? e : Ka(e), r = this.auth.spendingCondition;
    if (r && !Tc(r)) {
      const o = qa(n.data);
      r.fields.push(xa(o ? kn.Compressed : kn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, o) {
    const { nextSig: s, nextSigHash: i } = p4(n, r, e.fee, e.nonce, o);
    if (Tc(e))
      e.signature = Bf(s);
    else {
      const c = Pb(o);
      e.fields.push(xa(c ? kn.Compressed : kn.Uncompressed, Bf(s)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Xh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Tn.Sponsored)
      throw new au("Cannot sponsor sign a non-sponsored transaction");
    this.auth = v4(this.auth, e);
  }
  setFee(e) {
    this.auth = b4(this.auth, e);
  }
  setNonce(e) {
    this.auth = x4(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != Tn.Sponsored)
      throw new au("Cannot sponsor sign a non-sponsored transaction");
    this.auth = S4(this.auth, e);
  }
  serialize() {
    return oe(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new ba('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new ba('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ba('"auth" is undefined');
    if (this.payload === void 0)
      throw new ba('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Li(n, this.chainId, 0), e.push(n), e.push(k4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Rh(this.postConditions)), e.push(Bb(this.payload)), Pn(e);
  }
}
function $4(t) {
  const e = Ir(t, pn) ? t : new pn(t), n = e.readUInt8Enum(Hi, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = e.readUInt32BE(), o = A4(e), s = e.readUInt8Enum(Pr, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = e.readUInt8Enum(iu, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = Cb(e, Ot.PostCondition), a = EE(e), d = new E4({
    transactionVersion: n,
    chainId: r,
    auth: o,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = s, d;
}
const $g = BigInt("18446744073709551615");
function Ad(t) {
  const e = ur(t);
  if (e < 0n || e > $g)
    throw new RangeError(`Post-condition amount must be between 0 and ${$g} (u64 max), received: ${e}`);
  return e;
}
var Of;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(Of || (Of = {}));
var Df;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Df || (Df = {}));
function I4(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Ot.PostCondition,
        conditionType: mn.STX,
        principal: t.address === "origin" ? { type: Ot.Principal, prefix: yr.Origin } : uc(t.address),
        conditionCode: wl(t.condition),
        amount: Ad(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Ot.PostCondition,
        conditionType: mn.Fungible,
        principal: t.address === "origin" ? { type: Ot.Principal, prefix: yr.Origin } : uc(t.address),
        conditionCode: wl(t.condition),
        amount: Ad(t.amount),
        asset: Sg(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Ot.PostCondition,
        conditionType: mn.NonFungible,
        principal: t.address === "origin" ? { type: Ot.Principal, prefix: yr.Origin } : uc(t.address),
        conditionCode: wl(t.condition),
        asset: Sg(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Ot.PostCondition,
        conditionType: mn.Staking,
        principal: t.address === "origin" ? { type: Ot.Principal, prefix: yr.Origin } : uc(t.address),
        conditionCode: wl(t.condition),
        amount: Ad(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Ot.PostCondition,
        conditionType: mn.PoX,
        principal: t.address === "origin" ? { type: Ot.Principal, prefix: yr.Origin } : uc(t.address),
        conditionCode: L4(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function wl(t) {
  return Of[t];
}
function L4(t) {
  return Df[t];
}
function Rb(t) {
  const e = I4(t);
  return kE(e);
}
function C4(t, e, n) {
  return Wh(zb(t), n);
}
function zb(t, e) {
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
    return BigInt(`0x${N4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Yh(t, e = 8) {
  return (typeof t == "bigint" ? t : zb(t)).toString(16).padStart(e * 2, "0");
}
function Wh(t, e = 16) {
  const n = Yh(t, e);
  return Bc(n);
}
function T4(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const B4 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function N4(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += B4[n];
  return e;
}
function Bc(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const o = r * 2, s = e.slice(o, o + 2), i = Number.parseInt(s, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function Zh(t) {
  return new TextEncoder().encode(t);
}
function M4(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function _4(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Ig(t) {
  if (t.some(_4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Jh(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, o) => r + o.length, 0), n = new Uint8Array(e);
  for (let r = 0, o = 0; r < t.length; r++) {
    const s = t[r];
    n.set(s, o), o += s.length;
  }
  return n;
}
function os(t) {
  return Jh(...t.map((e) => typeof e == "number" ? Ig([e]) : e instanceof Array ? Ig(e) : e));
}
function ju(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Ff;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ff || (Ff = {}));
Ff.Mainnet;
const P4 = 128, H4 = 128, Vb = 16;
var jf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(jf || (jf = {}));
var Lg;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Lg || (Lg = {}));
var Cg;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Cg || (Cg = {}));
var io;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(io || (io = {}));
const Ed = ["onChainOnly", "offChainOnly", "any"];
Ed[0] + "", io.OnChainOnly, Ed[1] + "", io.OffChainOnly, Ed[2] + "", io.Any, io.OnChainOnly + "", io.OnChainOnly, io.OffChainOnly + "", io.OffChainOnly, io.Any + "", io.Any;
var Rf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Rf || (Rf = {}));
Rf.Mainnet;
var Tg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Tg || (Tg = {}));
var gi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(gi || (gi = {}));
var Bg;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Bg || (Bg = {}));
var Ng;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Ng || (Ng = {}));
var Mg;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Mg || (Mg = {}));
var _g;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(_g || (_g = {}));
var Pg;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Pg || (Pg = {}));
var Hg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Hg || (Hg = {}));
var zf;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(zf || (zf = {}));
var Ug;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Ug || (Ug = {}));
var Og;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Og || (Og = {}));
function Vf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function U4(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Gb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function O4(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Vf(t.outputLen), Vf(t.blockLen);
}
function D4(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function F4(t, e) {
  Gb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const $d = {
  number: Vf,
  bool: U4,
  bytes: Gb,
  hash: O4,
  exists: D4,
  output: F4
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Id = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Eo = (t, e) => t << 32 - e | t >>> e, j4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!j4)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function R4(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Xb(t) {
  if (typeof t == "string" && (t = R4(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let z4 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ki(t) {
  const e = (r) => t().update(Xb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function V4(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Qh = class extends z4 {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Id(this.buffer);
  }
  update(e) {
    $d.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = Xb(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Id(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    $d.exists(this), $d.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    V4(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Id(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.length = o, e.pos = c, e.finished = s, e.destroyed = i, o % n && e.buffer.set(r), e;
  }
};
const G4 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Kb = Uint8Array.from({ length: 16 }, (t, e) => e), X4 = Kb.map((t) => (9 * t + 5) % 16);
let tp = [Kb], ep = [X4];
for (let t = 0; t < 4; t++)
  for (let e of [tp, ep])
    e.push(e[t].map((n) => G4[n]));
const qb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), K4 = tp.map((t, e) => t.map((n) => qb[e][n])), q4 = ep.map((t, e) => t.map((n) => qb[e][n])), Y4 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), W4 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), bl = (t, e) => t << e | t >>> 32 - e;
function Dg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const xl = new Uint32Array(16);
let Z4 = class extends Qh {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: o, h4: s } = this;
    return [e, n, r, o, s];
  }
  set(e, n, r, o, s) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = o | 0, this.h4 = s | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      xl[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = Y4[w], E = W4[w], H = tp[w], O = ep[w], k = K4[w], C = q4[w];
      for (let N = 0; N < 16; N++) {
        const J = bl(r + Dg(w, s, c, d) + xl[H[N]] + y, k[N]) + u | 0;
        r = u, u = d, d = bl(c, 10) | 0, c = s, s = J;
      }
      for (let N = 0; N < 16; N++) {
        const J = bl(o + Dg(v, i, a, h) + xl[O[N]] + E, C[N]) + g | 0;
        o = g, g = h, h = bl(a, 10) | 0, a = i, i = J;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    xl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Ki(() => new Z4());
const J4 = (t, e, n) => t & e ^ ~t & n, Q4 = (t, e, n) => t & e ^ t & n ^ e & n, t$ = new Uint32Array([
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
let Yb = class extends Qh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ps[0] | 0, this.B = Ps[1] | 0, this.C = Ps[2] | 0, this.D = Ps[3] | 0, this.E = Ps[4] | 0, this.F = Ps[5] | 0, this.G = Ps[6] | 0, this.H = Ps[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Hs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Hs[u - 15], w = Hs[u - 2], v = Eo(g, 7) ^ Eo(g, 18) ^ g >>> 3, y = Eo(w, 17) ^ Eo(w, 19) ^ w >>> 10;
      Hs[u] = y + Hs[u - 7] + v + Hs[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Eo(c, 6) ^ Eo(c, 11) ^ Eo(c, 25), w = h + g + J4(c, a, d) + t$[u] + Hs[u] | 0, y = (Eo(r, 2) ^ Eo(r, 13) ^ Eo(r, 22)) + Q4(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    Hs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, e$ = class extends Yb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Ki(() => new Yb());
Ki(() => new e$());
const Sl = BigInt(2 ** 32 - 1), Gf = BigInt(32);
function Wb(t, e = !1) {
  return e ? { h: Number(t & Sl), l: Number(t >> Gf & Sl) } : { h: Number(t >> Gf & Sl) | 0, l: Number(t & Sl) | 0 };
}
function n$(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = Wb(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const r$ = (t, e) => BigInt(t >>> 0) << Gf | BigInt(e >>> 0), o$ = (t, e, n) => t >>> n, s$ = (t, e, n) => t << 32 - n | e >>> n, i$ = (t, e, n) => t >>> n | e << 32 - n, a$ = (t, e, n) => t << 32 - n | e >>> n, c$ = (t, e, n) => t << 64 - n | e >>> n - 32, l$ = (t, e, n) => t >>> n - 32 | e << 64 - n, u$ = (t, e) => e, d$ = (t, e) => t, f$ = (t, e, n) => t << n | e >>> 32 - n, h$ = (t, e, n) => e << n | t >>> 32 - n, p$ = (t, e, n) => e << n - 32 | t >>> 64 - n, g$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function y$(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const m$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), w$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, b$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), x$ = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, S$ = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), v$ = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, Ae = {
  fromBig: Wb,
  split: n$,
  toBig: r$,
  shrSH: o$,
  shrSL: s$,
  rotrSH: i$,
  rotrSL: a$,
  rotrBH: c$,
  rotrBL: l$,
  rotr32H: u$,
  rotr32L: d$,
  rotlSH: f$,
  rotlSL: h$,
  rotlBH: p$,
  rotlBL: g$,
  add: y$,
  add3L: m$,
  add3H: w$,
  add4L: b$,
  add4H: x$,
  add5H: v$,
  add5L: S$
}, [k$, A$] = Ae.split([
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
let Ru = class extends Qh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Us[k] = e.getUint32(n), Os[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Us[k - 15] | 0, N = Os[k - 15] | 0, J = Ae.rotrSH(C, N, 1) ^ Ae.rotrSH(C, N, 8) ^ Ae.shrSH(C, N, 7), rt = Ae.rotrSL(C, N, 1) ^ Ae.rotrSL(C, N, 8) ^ Ae.shrSL(C, N, 7), Z = Us[k - 2] | 0, R = Os[k - 2] | 0, b = Ae.rotrSH(Z, R, 19) ^ Ae.rotrBH(Z, R, 61) ^ Ae.shrSH(Z, R, 6), B = Ae.rotrSL(Z, R, 19) ^ Ae.rotrBL(Z, R, 61) ^ Ae.shrSL(Z, R, 6), K = Ae.add4L(rt, B, Os[k - 7], Os[k - 16]), P = Ae.add4H(K, J, b, Us[k - 7], Us[k - 16]);
      Us[k] = P | 0, Os[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = Ae.rotrSH(u, g, 14) ^ Ae.rotrSH(u, g, 18) ^ Ae.rotrBH(u, g, 41), N = Ae.rotrSL(u, g, 14) ^ Ae.rotrSL(u, g, 18) ^ Ae.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = Ae.add5L(O, N, rt, A$[k], Os[k]), R = Ae.add5H(Z, H, C, J, k$[k], Us[k]), b = Z | 0, B = Ae.rotrSH(r, o, 28) ^ Ae.rotrBH(r, o, 34) ^ Ae.rotrBH(r, o, 39), K = Ae.rotrSL(r, o, 28) ^ Ae.rotrBL(r, o, 34) ^ Ae.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Ae.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = Ae.add3L(b, K, ot);
      r = Ae.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = Ae.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = Ae.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = Ae.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ae.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ae.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Ae.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Ae.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = Ae.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    Us.fill(0), Os.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, E$ = class extends Ru {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, $$ = class extends Ru {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, I$ = class extends Ru {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ki(() => new Ru());
Ki(() => new E$());
Ki(() => new $$());
Ki(() => new I$());
function L$(t, e, n) {
  const o = P4;
  if (V$(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: jf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: o
  };
}
var Wn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Wn || (Wn = {}));
let C$ = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Zb = class extends C$ {
  constructor(e) {
    super(e);
  }
};
function zu(t) {
  const e = [];
  return e.push(Bc(Yh(t.version, 1))), e.push(Bc(t.hash160)), os(e);
}
function T$(t) {
  const e = [];
  return e.push(t.prefix), e.push(zu(t.address)), t.prefix === zf.Contract && e.push(Nc(t.contractName)), os(e);
}
function Nc(t) {
  const e = [], n = Zh(t.content), r = n.byteLength;
  return e.push(Bc(Yh(r, t.lengthPrefixBytes))), e.push(n), os(e);
}
function B$(t) {
  const e = [];
  return e.push(zu(t.address)), e.push(Nc(t.contractName)), e.push(Nc(t.assetName)), os(e);
}
function Jb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(T$(t.principal)), (t.conditionType === gi.Fungible || t.conditionType === gi.NonFungible) && e.push(B$(t.assetInfo)), t.conditionType === gi.NonFungible && e.push(ei(t.assetName)), e.push(t.conditionCode), t.conditionType === gi.STX || t.conditionType === gi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new Zb("The post-condition amount may not be larger than 8 bytes");
    e.push(C4(t.amount, !1, 8));
  }
  return os(e);
}
function Ho(t, e) {
  return os([t, e]);
}
function N$(t) {
  return new Uint8Array([t.type]);
}
function M$(t) {
  return t.type === Wn.OptionalNone ? new Uint8Array([t.type]) : Ho(t.type, ei(t.value));
}
function _$(t) {
  const e = new Uint8Array(4);
  return ju(e, t.buffer.length, 0), Ho(t.type, Jh(e, t.buffer));
}
function P$(t) {
  const e = Wh(T4(t.value, BigInt(H4)), Vb);
  return Ho(t.type, e);
}
function H$(t) {
  const e = Wh(t.value, Vb);
  return Ho(t.type, e);
}
function U$(t) {
  return Ho(t.type, zu(t.address));
}
function O$(t) {
  return Ho(t.type, Jh(zu(t.address), Nc(t.contractName)));
}
function D$(t) {
  return Ho(t.type, ei(t.value));
}
function F$(t) {
  const e = [], n = new Uint8Array(4);
  ju(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const o = ei(r);
    e.push(o);
  }
  return Ho(t.type, os(e));
}
function j$(t) {
  const e = [], n = new Uint8Array(4);
  ju(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = L$(o);
    e.push(Nc(s));
    const i = ei(t.data[o]);
    e.push(i);
  }
  return Ho(t.type, os(e));
}
function Qb(t, e) {
  const n = [], r = e == "ascii" ? M4(t.data) : Zh(t.data), o = new Uint8Array(4);
  return ju(o, r.length, 0), n.push(o), n.push(r), Ho(t.type, os(n));
}
function R$(t) {
  return Qb(t, "ascii");
}
function z$(t) {
  return Qb(t, "utf8");
}
function ei(t) {
  switch (t.type) {
    case Wn.BoolTrue:
    case Wn.BoolFalse:
      return N$(t);
    case Wn.OptionalNone:
    case Wn.OptionalSome:
      return M$(t);
    case Wn.Buffer:
      return _$(t);
    case Wn.UInt:
      return H$(t);
    case Wn.Int:
      return P$(t);
    case Wn.PrincipalStandard:
      return U$(t);
    case Wn.PrincipalContract:
      return O$(t);
    case Wn.ResponseOk:
    case Wn.ResponseErr:
      return D$(t);
    case Wn.List:
      return F$(t);
    case Wn.Tuple:
      return j$(t);
    case Wn.StringASCII:
      return R$(t);
    case Wn.StringUTF8:
      return z$(t);
    default:
      throw new Zb("Unable to serialize. Invalid Clarity Value.");
  }
}
const V$ = (t, e) => t ? Zh(t).length > e : !1, G$ = "connect-ui";
let Rl, t1, Hr = !1, Xf = !1;
const ns = (t, e = "") => () => {
}, X$ = (t, e) => () => {
}, K$ = "{visibility:hidden}.hydrated{visibility:inherit}", Fg = {}, q$ = "http://www.w3.org/2000/svg", Y$ = "http://www.w3.org/1999/xhtml", W$ = (t) => t != null, np = (t) => (t = typeof t, t === "object" || t === "function");
function e1(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const we = (t, e, ...n) => {
  let r = null, o = !1, s = !1;
  const i = [], c = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((o = typeof t != "function" && !np(r)) && (r = String(r)), o && s ? i[i.length - 1].$text$ += r : i.push(o ? Kf(null, r) : r), s = o);
  };
  if (c(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const a = Kf(t, null);
  return a.$attrs$ = e, i.length > 0 && (a.$children$ = i), a;
}, Kf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, Z$ = {}, J$ = (t) => t && t.$tag$ === Z$, Q$ = (t, e) => t != null && !np(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, t5 = (t) => Ya(t).$hostElement$, e5 = (t, e, n) => {
  const r = lr.ce(e, n);
  return t.dispatchEvent(r), r;
}, jg = /* @__PURE__ */ new WeakMap(), n5 = (t, e, n) => {
  let r = cu.get(t);
  v5 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, cu.set(t, r);
}, r5 = (t, e, n, r) => {
  var o;
  let s = n1(e);
  const i = cu.get(s);
  if (t = t.nodeType === 11 ? t : No, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = jg.get(t), a;
      if (c || jg.set(t, c = /* @__PURE__ */ new Set()), !c.has(s)) {
        {
          a = No.createElement("style"), a.innerHTML = i;
          const d = (o = lr.$nonce$) !== null && o !== void 0 ? o : e1(No);
          d != null && a.setAttribute("nonce", d), t.insertBefore(a, t.querySelector("link"));
        }
        c && c.add(s);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return s;
}, o5 = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, o = ns("attachStyles", e.$tagName$), s = r5(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = s, n.classList.add(s + "-h")), o();
}, n1 = (t, e) => "sc-" + t.$tagName$, Rg = (t, e, n, r, o, s) => {
  if (n !== r) {
    let i = Vg(t, e), c = e.toLowerCase();
    if (e === "class") {
      const a = t.classList, d = zg(n), h = zg(r);
      a.remove(...d.filter((u) => u && !h.includes(u))), a.add(...h.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Vg(Vu, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && lr.rel(t, e, n, !1), r && lr.ael(t, e, r, !1);
    else {
      const a = np(r);
      if ((i || a && r !== null) && !o)
        try {
          if (t.tagName.includes("-"))
            t[e] = r;
          else {
            const d = r ?? "";
            e === "list" ? i = !1 : (n == null || t[e] != d) && (t[e] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || t.getAttribute(e) === "") && t.removeAttribute(e) : (!i || s & 4 || o) && !a && (r = r === !0 ? "" : r, t.setAttribute(e, r));
    }
  }
}, s5 = /\s/, zg = (t) => t ? t.split(s5) : [], r1 = (t, e, n, r) => {
  const o = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, s = t && t.$attrs$ || Fg, i = e.$attrs$ || Fg;
  for (r in s)
    r in i || Rg(o, r, s[r], void 0, n, e.$flags$);
  for (r in i)
    Rg(o, r, s[r], i[r], n, e.$flags$);
}, rp = (t, e, n, r) => {
  const o = e.$children$[n];
  let s = 0, i, c;
  if (o.$text$ !== null)
    i = o.$elm$ = No.createTextNode(o.$text$);
  else {
    if (Hr || (Hr = o.$tag$ === "svg"), i = o.$elm$ = No.createElementNS(Hr ? q$ : Y$, o.$tag$), Hr && o.$tag$ === "foreignObject" && (Hr = !1), r1(null, o, Hr), W$(Rl) && i["s-si"] !== Rl && i.classList.add(i["s-si"] = Rl), o.$children$)
      for (s = 0; s < o.$children$.length; ++s)
        c = rp(t, o, s), c && i.appendChild(c);
    o.$tag$ === "svg" ? Hr = !1 : i.tagName === "foreignObject" && (Hr = !0);
  }
  return i;
}, o1 = (t, e, n, r, o, s) => {
  let i = t, c;
  for (i.shadowRoot && i.tagName === t1 && (i = i.shadowRoot); o <= s; ++o)
    r[o] && (c = rp(null, n, o), c && (r[o].$elm$ = c, i.insertBefore(c, e)));
}, s1 = (t, e, n, r, o) => {
  for (; e <= n; ++e)
    (r = t[e]) && (o = r.$elm$, o.remove());
}, i5 = (t, e, n, r) => {
  let o = 0, s = 0, i = e.length - 1, c = e[0], a = e[i], d = r.length - 1, h = r[0], u = r[d], g;
  for (; o <= i && s <= d; )
    c == null ? c = e[++o] : a == null ? a = e[--i] : h == null ? h = r[++s] : u == null ? u = r[--d] : vl(c, h) ? (yc(c, h), c = e[++o], h = r[++s]) : vl(a, u) ? (yc(a, u), a = e[--i], u = r[--d]) : vl(c, u) ? (yc(c, u), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++o], u = r[--d]) : vl(a, h) ? (yc(a, h), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], h = r[++s]) : (g = rp(e && e[s], n, s), h = r[++s], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  o > i ? o1(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, s, d) : s > d && s1(e, o, i);
}, vl = (t, e) => t.$tag$ === e.$tag$, yc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, o = e.$children$, s = e.$tag$, i = e.$text$;
  i === null ? (Hr = s === "svg" ? !0 : s === "foreignObject" ? !1 : Hr, r1(t, e, Hr), r !== null && o !== null ? i5(n, r, e, o) : o !== null ? (t.$text$ !== null && (n.textContent = ""), o1(n, null, e, o, 0, o.length - 1)) : r !== null && s1(r, 0, r.length - 1), Hr && s === "svg" && (Hr = !1)) : t.$text$ !== i && (n.data = i);
}, a5 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Kf(null, null), o = J$(e) ? e : we(null, null, e);
  t1 = n.tagName, o.$tag$ = null, o.$flags$ |= 4, t.$vnode$ = o, o.$elm$ = r.$elm$ = n.shadowRoot || n, Rl = n["s-sc"], yc(r, o);
}, i1 = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, op = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return i1(t, t.$ancestorComponent$), A5(() => c5(t, e));
}, c5 = (t, e) => {
  const n = ns("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let o;
  return n(), f5(o, () => l5(t, r, e));
}, l5 = async (t, e, n) => {
  const r = t.$hostElement$, o = ns("update", t.$cmpMeta$.$tagName$), s = r["s-rc"];
  n && o5(t);
  const i = ns("render", t.$cmpMeta$.$tagName$);
  u5(t, e), s && (s.map((c) => c()), r["s-rc"] = void 0), i(), o();
  {
    const c = r["s-p"], a = () => d5(t);
    c.length === 0 ? a() : (Promise.all(c).then(a), t.$flags$ |= 4, c.length = 0);
  }
}, u5 = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, a5(t, e);
  } catch (r) {
    Mc(r, t.$hostElement$);
  }
  return null;
}, d5 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = ns("postUpdate", e), o = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, c1(n), r(), t.$onReadyResolve$(n), o || a1()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && ip(() => op(t, !1)), t.$flags$ &= -517;
}, a1 = (t) => {
  c1(No.documentElement), ip(() => e5(Vu, "appload", { detail: { namespace: G$ } }));
}, f5 = (t, e) => t && t.then ? t.then(e) : e(), c1 = (t) => t.classList.add("hydrated"), h5 = (t, e) => Ya(t).$instanceValues$.get(e), p5 = (t, e, n, r) => {
  const o = Ya(t), s = o.$instanceValues$.get(e), i = o.$flags$, c = o.$lazyInstance$;
  n = Q$(n, r.$members$[e][0]);
  const a = Number.isNaN(s) && Number.isNaN(n), d = n !== s && !a;
  (!(i & 8) || s === void 0) && d && (o.$instanceValues$.set(e, n), c && (i & 18) === 2 && op(o, !1));
}, l1 = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), o = t.prototype;
    if (r.map(([s, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(o, s, {
        get() {
          return h5(this, s);
        },
        set(c) {
          p5(this, s, c, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const s = /* @__PURE__ */ new Map();
      o.attributeChangedCallback = function(i, c, a) {
        lr.jmp(() => {
          const d = s.get(i);
          if (this.hasOwnProperty(d))
            a = this[d], delete this[d];
          else if (o.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == a)
            return;
          this[d] = a === null && typeof this[d] == "boolean" ? !1 : a;
        });
      }, t.observedAttributes = r.filter(
        ([i, c]) => c[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, c]) => {
        const a = c[1] || i;
        return s.set(a, i), a;
      });
    }
  }
  return t;
}, g5 = async (t, e, n, r, o) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, o = S5(n), o.then) {
        const a = X$();
        o = await o, a();
      }
      o.isProxied || (l1(
        o,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), o.isProxied = !0);
      const c = ns("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new o(e);
      } catch (a) {
        Mc(a);
      }
      e.$flags$ &= -9, c();
    }
    if (o.style) {
      let c = o.style;
      const a = n1(n);
      if (!cu.has(a)) {
        const d = ns("registerStyles", n.$tagName$);
        n5(a, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const s = e.$ancestorComponent$, i = () => op(e, !0);
  s && s["s-rc"] ? s["s-rc"].push(i) : i();
}, y5 = (t) => {
  if (!(lr.$flags$ & 1)) {
    const e = Ya(t), n = e.$cmpMeta$, r = ns("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let o = t;
        for (; o = o.parentNode || o.host; )
          if (o["s-p"]) {
            i1(e, e.$ancestorComponent$ = o);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([o, [s]]) => {
        if (s & 31 && t.hasOwnProperty(o)) {
          const i = t[o];
          delete t[o], t[o] = i;
        }
      }), g5(t, e, n);
    }
    r();
  }
}, m5 = (t) => {
  lr.$flags$ & 1 || Ya(t);
}, w5 = (t, e = {}) => {
  var n;
  const r = ns(), o = [], s = e.exclude || [], i = Vu.customElements, c = No.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ No.createElement("style"), h = [];
  let u, g = !0;
  Object.assign(lr, e), lr.$resourcesUrl$ = new URL(e.resourcesUrl || "./", No.baseURI).href, t.map((w) => {
    w[1].map((v) => {
      const y = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      y.$members$ = v[2];
      const E = y.$tagName$, H = class extends HTMLElement {
        // StencilLazyHost
        constructor(O) {
          super(O), O = this, x5(O, y), y.$flags$ & 1 && O.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), g ? h.push(this) : lr.jmp(() => y5(this));
        }
        disconnectedCallback() {
          lr.jmp(() => m5(this));
        }
        componentOnReady() {
          return Ya(this).$onReadyPromise$;
        }
      };
      y.$lazyBundleId$ = w[0], !s.includes(E) && !i.get(E) && (o.push(E), i.define(E, l1(
        H,
        y,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = o + K$, d.setAttribute("data-styles", "");
    const w = (n = lr.$nonce$) !== null && n !== void 0 ? n : e1(No);
    w != null && d.setAttribute("nonce", w), c.insertBefore(d, a ? a.nextSibling : c.firstChild);
  }
  g = !1, h.length ? h.map((w) => w.connectedCallback()) : lr.jmp(() => u = setTimeout(a1, 30)), r();
}, sp = /* @__PURE__ */ new WeakMap(), Ya = (t) => sp.get(t), b5 = (t, e) => sp.set(e.$lazyInstance$ = t, e), x5 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], sp.set(t, n);
}, Vg = (t, e) => e in t, Mc = (t, e) => (0, console.error)(t, e), Ld = /* @__PURE__ */ new Map(), S5 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), o = t.$lazyBundleId$, s = Ld.get(o);
  if (s)
    return s[r];
  {
    const i = (c) => (Ld.set(o, c), c[r]);
    switch (o) {
      case "connect-modal":
        return Promise.resolve().then(() => eB).then(i, Mc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${o}.entry.js`
  ).then((i) => (Ld.set(o, i), i[r]), Mc);
}, cu = /* @__PURE__ */ new Map(), Vu = typeof window < "u" ? window : {}, No = Vu.document || { head: {} }, lr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, u1 = (t) => Promise.resolve(t), v5 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Gg = [], d1 = [], k5 = (t, e) => (n) => {
  t.push(n), Xf || (Xf = !0, lr.$flags$ & 4 ? ip(qf) : lr.raf(qf));
}, Xg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Mc(n);
    }
  t.length = 0;
}, qf = () => {
  Xg(Gg), Xg(d1), (Xf = Gg.length > 0) && lr.raf(qf);
}, ip = (t) => u1().then(t), A5 = /* @__PURE__ */ k5(d1), E5 = () => u1(), $5 = (t, e) => typeof window > "u" ? Promise.resolve() : E5().then(() => w5([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var I5 = Object.defineProperty, L5 = Object.defineProperties, C5 = Object.getOwnPropertyDescriptors, lu = Object.getOwnPropertySymbols, f1 = Object.prototype.hasOwnProperty, h1 = Object.prototype.propertyIsEnumerable, Kg = (t, e, n) => e in t ? I5(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, wr = (t, e) => {
  for (var n in e || (e = {})) f1.call(e, n) && Kg(t, n, e[n]);
  if (lu) for (var n of lu(e)) h1.call(e, n) && Kg(t, n, e[n]);
  return t;
}, Vr = (t, e) => L5(t, C5(e)), ap = (t, e) => {
  var n = {};
  for (var r in t) f1.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && lu) for (var r of lu(t)) e.indexOf(r) < 0 && h1.call(t, r) && (n[r] = t[r]);
  return n;
};
function cp() {
  return Uu(es()) || window.StacksProvider || window.BlockstackProvider;
}
function Gu(t) {
  return t ? typeof t == "string" ? _i.fromName(t) : "version" in t ? t : "url" in t ? new Sf({ url: t.url }) : t.transactionVersion === Hi.Mainnet ? new Sf({ url: t.client.baseUrl }) : new vf({ url: t.client.baseUrl }) : new vf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var T5 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(T5 || {}), B5 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(B5 || {}), lp = (t) => {
  let e = t;
  if (!e) {
    let n = new Nm(["store_write"], document.location.href);
    e = new xf({ appConfig: n });
  }
  return e;
};
function up(t) {
  try {
    return lp(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var dp = (t) => {
  let e = lp(t).loadUserData().appPrivateKey, n = er.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function N5(t) {
  var e;
  let { stxAddress: n, userSession: r, network: o } = t;
  if (n) return n;
  if (!r || !o) return;
  let s = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Pi.Mainnet]: "mainnet", [Pi.Testnet]: "testnet" }, c = Gu(o);
  return s == null ? void 0 : s[i[c.chainId]];
}
function M5(t) {
  let e = Gu(t.network), n = lp(t.userSession), r = Vr(wr({}, t), { network: e, userSession: n });
  return wr({ stxAddress: N5(r) }, r);
}
async function p1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Rb) : n = n.map((r) => oe(Jb(r)))), new er.TokenSigner("ES256k", e).signAsync(Vr(wr({}, t), { postConditions: n }));
}
function g1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Rb) : e = e.map((n) => oe(Jb(n)))), er.createUnsecuredToken(Vr(wr({}, t), { postConditions: e }));
}
var _5 = async ({ token: t, options: e }, n) => {
  var r, o, s;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = Ge(c.replace(/^0x/, "")), d = $4(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Vr(wr({}, i), { stacksTransaction: d }));
      return;
    }
    (o = e.onFinish) == null || o.call(e, Vr(wr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (s = e.onCancel) == null || s.call(e);
  }
}, P5 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: o } = e, s = ap(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Hf(a) : oe(ei(a)));
  if (up(o)) {
    let { privateKey: a, publicKey: d } = dp(o), h = Vr(wr({}, s), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (h.appDetails = r), p1(h, a);
  }
  let c = Vr(wr({}, s), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), g1(c);
}, H5 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: o } = e, s = ap(e, ["amount", "appDetails", "userSession"]);
  if (up(o)) {
    let { privateKey: c, publicKey: a } = dp(o), d = Vr(wr({}, s), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (d.appDetails = r), p1(d, c);
  }
  let i = Vr(wr({}, s), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), g1(i);
};
async function y1(t, e, n) {
  let r = await e(Vr(wr(wr({}, M5(t)), t), { network: Gu(t.network) }));
  return _5({ token: r, options: t }, n);
}
function U5(t, e = cp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return y1(t, P5, e);
}
function O5(t, e = cp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return y1(t, H5, e);
}
function m1(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Vr(wr({}, t), { message: Hf(e), domain: Hf(n) }) : Vr(wr({}, t), { message: oe(ei(e)), domain: oe(ei(n)) });
}
async function D5(t, e) {
  return new er.TokenSigner("ES256k", e).signAsync(m1(t));
}
async function F5(t) {
  let e = t, { userSession: n } = e, r = ap(e, ["userSession"]);
  if (up(n)) {
    let { privateKey: o, publicKey: s } = dp(n), i = Vr(wr({}, r), { publicKey: s });
    return D5(i, o);
  }
  return er.createUnsecuredToken(m1(t));
}
var j5 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(j5 || {}), w1 = "asigna-stx", qg = (t, e) => new Promise((n) => {
  function r(o) {
    o.data.source === w1 && o.data[e] && (n(o.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(z5(t, e), "*");
}), R5 = { authenticationRequest: async (t) => qg(t, "authenticationRequest"), transactionRequest: async (t) => qg(t, "transactionRequest") }, z5 = (t, e) => ({ source: w1, [e]: t }), V5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = R5);
};
V5();
var G5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function b1(t, e = !0) {
  return function(n, r) {
    var o;
    if (r) return t(n, r);
    let s = es(), i = cp();
    if (s && i) return t(n, i);
    if (typeof window > "u") return;
    $5();
    let c = (o = n == null ? void 0 : n.defaultProviders) != null ? o : G5, a = OA(c), d = document.createElement("connect-modal");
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
var kl = b1(O5), Yg = b1(U5);
function ni(t, e, n) {
  return fp(dr(t, e), n);
}
function dr(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = bn(r);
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
      const r = q5(BigInt(`0x${Me(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Me(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Wg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Gc(t, e = 8) {
  return (typeof t == "bigint" ? t : dr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Xu(t) {
  return parseInt(t, 16);
}
function fp(t, e = 16) {
  const n = Gc(t, e);
  return bn(n);
}
function X5(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function K5(t, e) {
  return t & BigInt(1) << e;
}
function q5(t, e) {
  return K5(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const Y5 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Me(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += Y5[n];
  return e;
}
function bn(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t;
  const e = t.length % 2 ? `0${t}` : t, n = new Uint8Array(e.length / 2);
  for (let r = 0; r < n.length; r++) {
    const o = r * 2, s = e.slice(o, o + 2), i = Number.parseInt(s, 16);
    if (Number.isNaN(i) || i < 0)
      throw new Error("Invalid byte sequence");
    n[r] = i;
  }
  return n;
}
function Wa(t) {
  return new TextEncoder().encode(t);
}
function hp(t) {
  return new TextDecoder().decode(t);
}
function x1(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function W5(t) {
  return String.fromCharCode.apply(null, t);
}
function Z5(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Zg(t) {
  if (t.some(Z5))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Ku(...t) {
  if (!t.every((r) => r instanceof Uint8Array))
    throw new Error("Uint8Array list expected");
  if (t.length === 1)
    return t[0];
  const e = t.reduce((r, o) => r + o.length, 0), n = new Uint8Array(e);
  for (let r = 0, o = 0; r < t.length; r++) {
    const s = t[r];
    n.set(s, o), o += s.length;
  }
  return n;
}
function Hn(t) {
  return Ku(...t.map((e) => typeof e == "number" ? Zg([e]) : e instanceof Array ? Zg(e) : e));
}
var Jg;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Jg || (Jg = {}));
var Qg;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Qg || (Qg = {}));
var ty;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ty || (ty = {}));
const S1 = 33, Cd = 32;
function J5(t) {
  if (t.length < Cd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + Cd * 2), r = t.slice(2 + Cd * 2);
  return {
    recoveryId: Xu(e),
    r: n,
    s: r
  };
}
function Q5(t) {
  const e = typeof t == "string" ? bn(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function t8(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function e8(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function n8(t, e) {
  return t[e];
}
function r8(t, e, n = 0) {
  return t[n] = e, t;
}
function o8(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Oi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Yf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Yf || (Yf = {}));
const s8 = Yf.Mainnet, i8 = 128, a8 = 128, v1 = 16, $i = 32, Wf = 80, qu = 65, c8 = 32, l8 = 64, uu = 34;
var Yt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Yt || (Yt = {}));
var Te;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Te || (Te = {}));
var Zf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Zf || (Zf = {}));
var kr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(kr || (kr = {}));
const zl = ["onChainOnly", "offChainOnly", "any"], ey = {
  [zl[0]]: kr.OnChainOnly,
  [zl[1]]: kr.OffChainOnly,
  [zl[2]]: kr.Any,
  [kr.OnChainOnly]: kr.OnChainOnly,
  [kr.OffChainOnly]: kr.OffChainOnly,
  [kr.Any]: kr.Any
};
function u8(t) {
  if (t in ey)
    return ey[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${zl.join(", ")}`);
}
var du;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(du || (du = {}));
du.Mainnet;
var ri;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(ri || (ri = {}));
var fr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(fr || (fr = {}));
var Bn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Bn || (Bn = {}));
var un;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(un || (un = {}));
var fu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(fu || (fu = {}));
var An;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(An || (An = {}));
var Fa;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Fa || (Fa = {}));
var Jf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Jf || (Jf = {}));
var Di;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Di || (Di = {}));
var ny;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(ny || (ny = {}));
var ry;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(ry || (ry = {}));
function Qf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function d8(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function k1(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function f8(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Qf(t.outputLen), Qf(t.blockLen);
}
function h8(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function p8(t, e) {
  k1(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const vi = {
  number: Qf,
  bool: d8,
  bytes: k1,
  hash: f8,
  exists: h8,
  output: p8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Td = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), $o = (t, e) => t << 32 - e | t >>> e, g8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!g8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function y8(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function pp(t) {
  if (typeof t == "string" && (t = y8(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let A1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function qi(t) {
  const e = (r) => t().update(pp(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function m8(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
class gp extends A1 {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Td(this.buffer);
  }
  update(e) {
    vi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = pp(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Td(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    vi.exists(this), vi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    m8(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Td(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.length = o, e.pos = c, e.finished = s, e.destroyed = i, o % n && e.buffer.set(r), e;
  }
}
const w8 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), E1 = Uint8Array.from({ length: 16 }, (t, e) => e), b8 = E1.map((t) => (9 * t + 5) % 16);
let yp = [E1], mp = [b8];
for (let t = 0; t < 4; t++)
  for (let e of [yp, mp])
    e.push(e[t].map((n) => w8[n]));
const $1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), x8 = yp.map((t, e) => t.map((n) => $1[e][n])), S8 = mp.map((t, e) => t.map((n) => $1[e][n])), v8 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), k8 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Al = (t, e) => t << e | t >>> 32 - e;
function oy(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const El = new Uint32Array(16);
class A8 extends gp {
  constructor() {
    super(64, 20, 8, !0), this.h0 = 1732584193, this.h1 = -271733879, this.h2 = -1732584194, this.h3 = 271733878, this.h4 = -1009589776;
  }
  get() {
    const { h0: e, h1: n, h2: r, h3: o, h4: s } = this;
    return [e, n, r, o, s];
  }
  set(e, n, r, o, s) {
    this.h0 = e | 0, this.h1 = n | 0, this.h2 = r | 0, this.h3 = o | 0, this.h4 = s | 0;
  }
  process(e, n) {
    for (let w = 0; w < 16; w++, n += 4)
      El[w] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, h = d, u = this.h4 | 0, g = u;
    for (let w = 0; w < 5; w++) {
      const v = 4 - w, y = v8[w], E = k8[w], H = yp[w], O = mp[w], k = x8[w], C = S8[w];
      for (let N = 0; N < 16; N++) {
        const J = Al(r + oy(w, s, c, d) + El[H[N]] + y, k[N]) + u | 0;
        r = u, u = d, d = Al(c, 10) | 0, c = s, s = J;
      }
      for (let N = 0; N < 16; N++) {
        const J = Al(o + oy(v, i, a, h) + El[O[N]] + E, C[N]) + g | 0;
        o = g, g = h, h = Al(a, 10) | 0, a = i, i = J;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    El.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const E8 = qi(() => new A8()), $8 = (t, e, n) => t & e ^ ~t & n, I8 = (t, e, n) => t & e ^ t & n ^ e & n, L8 = new Uint32Array([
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
let I1 = class extends gp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ds[0] | 0, this.B = Ds[1] | 0, this.C = Ds[2] | 0, this.D = Ds[3] | 0, this.E = Ds[4] | 0, this.F = Ds[5] | 0, this.G = Ds[6] | 0, this.H = Ds[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Fs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Fs[u - 15], w = Fs[u - 2], v = $o(g, 7) ^ $o(g, 18) ^ g >>> 3, y = $o(w, 17) ^ $o(w, 19) ^ w >>> 10;
      Fs[u] = y + Fs[u - 7] + v + Fs[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = $o(c, 6) ^ $o(c, 11) ^ $o(c, 25), w = h + g + $8(c, a, d) + L8[u] + Fs[u] | 0, y = ($o(r, 2) ^ $o(r, 13) ^ $o(r, 22)) + I8(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    Fs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class C8 extends I1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const wp = qi(() => new I1());
qi(() => new C8());
const $l = BigInt(2 ** 32 - 1), th = BigInt(32);
function L1(t, e = !1) {
  return e ? { h: Number(t & $l), l: Number(t >> th & $l) } : { h: Number(t >> th & $l) | 0, l: Number(t & $l) | 0 };
}
function T8(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = L1(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const B8 = (t, e) => BigInt(t >>> 0) << th | BigInt(e >>> 0), N8 = (t, e, n) => t >>> n, M8 = (t, e, n) => t << 32 - n | e >>> n, _8 = (t, e, n) => t >>> n | e << 32 - n, P8 = (t, e, n) => t << 32 - n | e >>> n, H8 = (t, e, n) => t << 64 - n | e >>> n - 32, U8 = (t, e, n) => t >>> n - 32 | e << 64 - n, O8 = (t, e) => e, D8 = (t, e) => t, F8 = (t, e, n) => t << n | e >>> 32 - n, j8 = (t, e, n) => e << n | t >>> 32 - n, R8 = (t, e, n) => e << n - 32 | t >>> 64 - n, z8 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function V8(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const G8 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), X8 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, K8 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), q8 = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, Y8 = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), W8 = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, Ee = {
  fromBig: L1,
  split: T8,
  toBig: B8,
  shrSH: N8,
  shrSL: M8,
  rotrSH: _8,
  rotrSL: P8,
  rotrBH: H8,
  rotrBL: U8,
  rotr32H: O8,
  rotr32L: D8,
  rotlSH: F8,
  rotlSL: j8,
  rotlBH: R8,
  rotlBL: z8,
  add: V8,
  add3L: G8,
  add3H: X8,
  add4L: K8,
  add4H: q8,
  add5H: W8,
  add5L: Y8
}, [Z8, J8] = Ee.split([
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
class Yu extends gp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: h, Fh: u, Fl: g, Gh: w, Gl: v, Hh: y, Hl: E } = this;
    return [e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, h, u, g, w, v, y, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = w | 0, this.Gl = v | 0, this.Hh = y | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      js[k] = e.getUint32(n), Rs[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = js[k - 15] | 0, N = Rs[k - 15] | 0, J = Ee.rotrSH(C, N, 1) ^ Ee.rotrSH(C, N, 8) ^ Ee.shrSH(C, N, 7), rt = Ee.rotrSL(C, N, 1) ^ Ee.rotrSL(C, N, 8) ^ Ee.shrSL(C, N, 7), Z = js[k - 2] | 0, R = Rs[k - 2] | 0, b = Ee.rotrSH(Z, R, 19) ^ Ee.rotrBH(Z, R, 61) ^ Ee.shrSH(Z, R, 6), B = Ee.rotrSL(Z, R, 19) ^ Ee.rotrBL(Z, R, 61) ^ Ee.shrSL(Z, R, 6), K = Ee.add4L(rt, B, Rs[k - 7], Rs[k - 16]), P = Ee.add4H(K, J, b, js[k - 7], js[k - 16]);
      js[k] = P | 0, Rs[k] = K | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: h, Eh: u, El: g, Fh: w, Fl: v, Gh: y, Gl: E, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const C = Ee.rotrSH(u, g, 14) ^ Ee.rotrSH(u, g, 18) ^ Ee.rotrBH(u, g, 41), N = Ee.rotrSL(u, g, 14) ^ Ee.rotrSL(u, g, 18) ^ Ee.rotrBL(u, g, 41), J = u & w ^ ~u & y, rt = g & v ^ ~g & E, Z = Ee.add5L(O, N, rt, J8[k], Rs[k]), R = Ee.add5H(Z, H, C, J, Z8[k], js[k]), b = Z | 0, B = Ee.rotrSH(r, o, 28) ^ Ee.rotrBH(r, o, 34) ^ Ee.rotrBH(r, o, 39), K = Ee.rotrSL(r, o, 28) ^ Ee.rotrBL(r, o, 34) ^ Ee.rotrBL(r, o, 39), P = r & s ^ r & c ^ s & c, ot = o & i ^ o & a ^ i & a;
      H = y | 0, O = E | 0, y = w | 0, E = v | 0, w = u | 0, v = g | 0, { h: u, l: g } = Ee.add(d | 0, h | 0, R | 0, b | 0), d = c | 0, h = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const M = Ee.add3L(b, K, ot);
      r = Ee.add3H(M, R, B, P), o = M | 0;
    }
    ({ h: r, l: o } = Ee.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = Ee.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = Ee.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: h } = Ee.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: g } = Ee.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: w, l: v } = Ee.add(this.Fh | 0, this.Fl | 0, w | 0, v | 0), { h: y, l: E } = Ee.add(this.Gh | 0, this.Gl | 0, y | 0, E | 0), { h: H, l: O } = Ee.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, o, s, i, c, a, d, h, u, g, w, v, y, E, H, O);
  }
  roundClean() {
    js.fill(0), Rs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class Q8 extends Yu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class t6 extends Yu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class e6 extends Yu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
qi(() => new Yu());
qi(() => new Q8());
const n6 = qi(() => new t6());
qi(() => new e6());
function C1(t) {
  if (bn(t).byteLength != qu)
    throw Error("Invalid signature");
  return {
    type: Yt.MessageSignature,
    data: t
  };
}
function mc(t, e) {
  return { type: Yt.Address, version: t, hash160: e };
}
function Sa(t) {
  return Gi.c32address(t.version, t.hash160);
}
function oi(t, e, n) {
  const r = e || 1, o = n || i8;
  if (Y1(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: Yt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: o
  };
}
function Xc(t) {
  const e = Gi.c32addressDecode(t);
  return {
    type: Yt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function r6(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return o6(e, n);
  } else
    return T1(t);
}
function o6(t, e) {
  const n = Xc(t), r = oi(e);
  return {
    type: Yt.Principal,
    prefix: Di.Contract,
    address: n,
    contractName: r
  };
}
function T1(t) {
  const e = Xc(t);
  return {
    type: Yt.Principal,
    prefix: Di.Standard,
    address: e
  };
}
var xt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(xt || (xt = {}));
function s6(t) {
  if (t.type === xt.PrincipalStandard)
    return Sa(t.address);
  if (t.type === xt.PrincipalContract)
    return `${Sa(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function B1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return a6(e, n);
  } else
    return N1(t);
}
function N1(t) {
  const e = Xc(t);
  return { type: xt.PrincipalStandard, address: e };
}
function i6(t) {
  return { type: xt.PrincipalStandard, address: t };
}
function a6(t, e) {
  const n = Xc(t), r = oi(e);
  return M1(n, r);
}
function M1(t, e) {
  if (Wa(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: xt.PrincipalContract, address: t, contractName: e };
}
function Bd(t, e = !1) {
  switch (t.type) {
    case xt.BoolTrue:
      return !0;
    case xt.BoolFalse:
      return !1;
    case xt.Int:
    case xt.UInt:
      return e ? t.value.toString() : t.value;
    case xt.Buffer:
      return `0x${Me(t.buffer)}`;
    case xt.OptionalNone:
      return null;
    case xt.OptionalSome:
      return Dr(t.value);
    case xt.ResponseErr:
      return Dr(t.value);
    case xt.ResponseOk:
      return Dr(t.value);
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return s6(t);
    case xt.List:
      return t.list.map((r) => Dr(r));
    case xt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = Dr(t.data[r]);
      }), n;
    case xt.StringASCII:
      return t.data;
    case xt.StringUTF8:
      return t.data;
  }
}
function Dr(t) {
  switch (t.type) {
    case xt.ResponseErr:
      return { type: Ks(t), value: Bd(t, !0), success: !1 };
    case xt.ResponseOk:
      return { type: Ks(t), value: Bd(t, !0), success: !0 };
    default:
      return { type: Ks(t), value: Bd(t, !0) };
  }
}
function Ks(t) {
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
      return `(optional ${Ks(t.value)})`;
    case xt.ResponseErr:
      return `(response UnknownType ${Ks(t.value)})`;
    case xt.ResponseOk:
      return `(response ${Ks(t.value)} UnknownType)`;
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return "principal";
    case xt.List:
      return `(list ${t.list.length} ${t.list.length ? Ks(t.list[0]) : "UnknownType"})`;
    case xt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${Ks(t.data[e])})`).join(" ")})`;
    case xt.StringASCII:
      return `(string-ascii ${x1(t.data).length})`;
    case xt.StringUTF8:
      return `(string-utf8 ${Wa(t.data).length})`;
  }
}
const _1 = () => ({ type: xt.BoolTrue }), P1 = () => ({ type: xt.BoolFalse }), c6 = (t) => t ? _1() : P1(), sy = BigInt("0xffffffffffffffffffffffffffffffff"), l6 = BigInt(0), iy = BigInt("0x7fffffffffffffffffffffffffffffff"), ay = BigInt("-170141183460469231731687303715884105728"), u6 = (t) => {
  const e = dr(t, !0);
  if (e > iy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${iy}`);
  if (e < ay)
    throw new RangeError(`Cannot construct clarity integer form value less than ${ay}`);
  return { type: xt.Int, value: e };
}, Gn = (t) => {
  const e = dr(t, !1);
  if (e < l6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > sy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${sy}`);
  return { type: xt.UInt, value: e };
}, bp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: xt.Buffer, buffer: t };
};
function H1() {
  return { type: xt.OptionalNone };
}
function U1(t) {
  return { type: xt.OptionalSome, value: t };
}
function d6(t) {
  return { type: xt.ResponseErr, value: t };
}
function f6(t) {
  return { type: xt.ResponseOk, value: t };
}
function O1(t) {
  return { type: xt.List, list: t };
}
function $r(t) {
  for (const e in t)
    if (!tI(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: xt.Tuple, data: t };
}
const Xe = (t) => ({ type: xt.StringASCII, data: t }), h6 = (t) => ({ type: xt.StringUTF8, data: t });
class D1 extends A1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, vi.hash(e);
    const r = pp(n);
    if (this.iHash = e.create(), typeof this.iHash.update != "function")
      throw new TypeError("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
    const o = this.blockLen, s = new Uint8Array(o);
    s.set(r.length > o ? e.create().update(r).digest() : r);
    for (let i = 0; i < s.length; i++)
      s[i] ^= 54;
    this.iHash.update(s), this.oHash = e.create();
    for (let i = 0; i < s.length; i++)
      s[i] ^= 106;
    this.oHash.update(s), s.fill(0);
  }
  update(e) {
    return vi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    vi.exists(this), vi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const F1 = (t, e, n) => new D1(t, e).update(n).digest();
F1.create = (t, e) => new D1(t, e);
Nn.hmacSha256Sync = (t, ...e) => {
  const n = F1.create(wp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function ja(t) {
  return {
    type: Yt.PublicKey,
    data: bn(t)
  };
}
function p6(t, e, n = An.Compressed) {
  const r = J5(e.data), o = new Rr(Wg(r.r), Wg(r.s)), s = Be.fromSignature(t, o, r.recoveryId), i = n === An.Compressed;
  return s.toHex(i);
}
function g6(t) {
  return { type: Yt.PublicKey, data: t };
}
function Za(t) {
  return !Me(t.data).startsWith("04");
}
function hu(t) {
  return t.data.slice();
}
function y6(t) {
  const e = b6(t), n = jc(e.data.slice(0, 32), e.compressed);
  return ja(Me(n));
}
function m6(t) {
  const e = typeof t == "string" ? t : Me(t), n = Be.fromHex(e).toHex(!0);
  return ja(n);
}
function w6(t) {
  const e = typeof t == "string" ? t : Me(t), n = Be.fromHex(e).toHex(!1);
  return ja(n);
}
function eh(t) {
  const e = t.readUInt8(), n = e === 4 ? l8 : c8;
  return g6(Hn([e, t.readBytes(n)]));
}
function b6(t) {
  const e = Q5(t), n = e.length == S1;
  return { data: e, compressed: n };
}
function x6(t, e) {
  const [n, r] = Lu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const s = Gc(r, 1) + Rr.fromHex(n).toCompactHex();
  return C1(s);
}
function S6(t) {
  return y6(t.data);
}
function v6(t, e, n) {
  return typeof t == "string" && (t = B1(t)), typeof n == "string" && (n = uy(n)), {
    type: Yt.Payload,
    payloadType: Te.TokenTransfer,
    recipient: t,
    amount: dr(e, !1),
    memo: n ?? uy("")
  };
}
function k6(t, e, n, r) {
  return typeof t == "string" && (t = Xc(t)), typeof e == "string" && (e = oi(e)), typeof n == "string" && (n = oi(n)), {
    type: Yt.Payload,
    payloadType: Te.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function cy(t, e, n) {
  return typeof t == "string" && (t = oi(t)), typeof e == "string" && (e = N6(e)), typeof n == "number" ? {
    type: Yt.Payload,
    payloadType: Te.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Yt.Payload,
    payloadType: Te.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function A6() {
  return { type: Yt.Payload, payloadType: Te.PoisonMicroblock };
}
function ly(t, e) {
  if (t.byteLength != $i)
    throw Error(`Coinbase buffer size must be ${$i} bytes`);
  return e != null ? {
    type: Yt.Payload,
    payloadType: Te.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Yt.Payload,
    payloadType: Te.Coinbase,
    coinbaseBytes: t
  };
}
function E6(t, e, n) {
  if (t.byteLength != $i)
    throw Error(`Coinbase buffer size must be ${$i} bytes`);
  if (n.byteLength != Wf)
    throw Error(`VRF proof buffer size must be ${Wf} bytes`);
  return {
    type: Yt.Payload,
    payloadType: Te.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === xt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var nh;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(nh || (nh = {}));
function $6(t, e, n, r, o, s, i) {
  return {
    type: Yt.Payload,
    payloadType: Te.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: o,
    cause: s,
    publicKeyHash: i
  };
}
function j1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Te.TokenTransfer:
      e.push(Cn(t.recipient)), e.push(ni(t.amount, !1, 8)), e.push(qo(t.memo));
      break;
    case Te.ContractCall:
      e.push(qo(t.contractAddress)), e.push(qo(t.contractName)), e.push(qo(t.functionName));
      const n = new Uint8Array(4);
      Oi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Cn(r));
      });
      break;
    case Te.SmartContract:
      e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case Te.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(qo(t.contractName)), e.push(qo(t.codeBody));
      break;
    case Te.PoisonMicroblock:
      break;
    case Te.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Te.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Cn(t.recipient));
      break;
    case Te.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Cn(t.recipient ? U1(t.recipient) : H1())), e.push(t.vrfProof);
      break;
    case Te.TenureChange:
      e.push(bn(t.tenureHash)), e.push(bn(t.previousTenureHash)), e.push(bn(t.burnViewHash)), e.push(bn(t.previousTenureEnd)), e.push(Oi(new Uint8Array(4), t.previousTenureBlocks)), e.push(r8(new Uint8Array(1), t.cause)), e.push(bn(t.publicKeyHash));
      break;
  }
  return Hn(e);
}
function I6(t) {
  switch (t.readUInt8Enum(Te, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Te.TokenTransfer:
      const n = eo(t), r = dr(t.readBytes(8), !1), o = z1(t);
      return v6(n, r, o);
    case Te.ContractCall:
      const s = Ra(t), i = to(t), c = to(t), a = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const C = eo(t);
        a.push(C);
      }
      return k6(s, i, c, a);
    case Te.SmartContract:
      const h = to(t), u = to(t, 4, 1e5);
      return cy(h, u);
    case Te.VersionedSmartContract: {
      const k = t.readUInt8Enum(Zf, (J) => {
        throw new Error(`Cannot recognize ClarityVersion: ${J}`);
      }), C = to(t), N = to(t, 4, 1e5);
      return cy(C, N, k);
    }
    case Te.PoisonMicroblock:
      return A6();
    case Te.Coinbase: {
      const k = t.readBytes($i);
      return ly(k);
    }
    case Te.CoinbaseToAltRecipient: {
      const k = t.readBytes($i), C = eo(t);
      return ly(k, C);
    }
    case Te.NakamotoCoinbase: {
      const k = t.readBytes($i), C = eo(t), N = t.readBytes(Wf);
      return E6(k, C, N);
    }
    case Te.TenureChange:
      const g = Me(t.readBytes(20)), w = Me(t.readBytes(20)), v = Me(t.readBytes(20)), y = Me(t.readBytes(32)), E = t.readUInt32BE(), H = t.readUInt8Enum(nh, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), O = Me(t.readBytes(20));
      return $6(g, w, v, y, E, H, O);
  }
}
class Wu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class yi extends Wu {
  constructor(e) {
    super(e);
  }
}
class jr extends Wu {
  constructor(e) {
    super(e);
  }
}
class pu extends Wu {
  constructor(e) {
    super(e);
  }
}
class ki extends Wu {
  constructor(e) {
    super(e);
  }
}
var fo;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(fo || (fo = {}));
function rh(t) {
  return C1(Me(t.readBytes(qu)));
}
function va(t, e) {
  return {
    pubKeyEncoding: t,
    type: Yt.TransactionAuthField,
    contents: e
  };
}
function L6(t) {
  const e = t.readUInt8Enum(fo, (n) => {
    throw new jr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case fo.PublicKeyCompressed:
      return va(An.Compressed, eh(t));
    case fo.PublicKeyUncompressed:
      return va(An.Uncompressed, w6(eh(t).data));
    case fo.SignatureCompressed:
      return va(An.Compressed, rh(t));
    case fo.SignatureUncompressed:
      return va(An.Uncompressed, rh(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function xp(t) {
  return bn(t.data);
}
function C6(t) {
  const e = [];
  switch (t.contents.type) {
    case Yt.PublicKey:
      e.push(t.pubKeyEncoding === An.Compressed ? fo.PublicKeyCompressed : fo.PublicKeyUncompressed), e.push(hu(m6(t.contents.data)));
      break;
    case Yt.MessageSignature:
      e.push(t.pubKeyEncoding === An.Compressed ? fo.SignatureCompressed : fo.SignatureUncompressed), e.push(xp(t.contents));
      break;
  }
  return Hn(e);
}
function qo(t) {
  switch (t.type) {
    case Yt.Address:
      return Kc(t);
    case Yt.Principal:
      return R1(t);
    case Yt.LengthPrefixedString:
      return za(t);
    case Yt.MemoString:
      return M6(t);
    case Yt.AssetInfo:
      return V1(t);
    case Yt.PostCondition:
      return X1(t);
    case Yt.PublicKey:
      return hu(t);
    case Yt.LengthPrefixedList:
      return kp(t);
    case Yt.Payload:
      return j1(t);
    case Yt.TransactionAuthField:
      return C6(t);
    case Yt.MessageSignature:
      return xp(t);
  }
}
function T6() {
  return {
    type: Yt.Address,
    version: fu.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Sp(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === un.SerializeP2PKH || e === un.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === un.SerializeP2WPKH || e === un.SerializeP2WSH || e === un.SerializeP2WSHNonSequential) && !r.every(Za))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case un.SerializeP2PKH:
      return mc(t, W6(r[0].data));
    case un.SerializeP2WPKH:
      return mc(t, Z6(r[0].data));
    case un.SerializeP2SH:
    case un.SerializeP2SHNonSequential:
      return mc(t, J6(n, r.map(hu)));
    case un.SerializeP2WSH:
    case un.SerializeP2WSHNonSequential:
      return mc(t, Q6(n, r.map(hu)));
  }
}
function Kc(t) {
  const e = [];
  return e.push(bn(Gc(t.version, 1))), e.push(bn(t.hash160)), Hn(e);
}
function Ra(t) {
  const e = Xu(Me(t.readBytes(1))), n = Me(t.readBytes(20));
  return { type: Yt.Address, version: e, hash160: n };
}
function R1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Kc(t.address)), t.prefix === Di.Contract && e.push(za(t.contractName)), Hn(e);
}
function B6(t) {
  const e = t.readUInt8Enum(Di, (o) => {
    throw new jr(`Unexpected Principal payload type: ${o}`);
  }), n = Ra(t);
  if (e === Di.Standard)
    return { type: Yt.Principal, prefix: e, address: n };
  const r = to(t);
  return {
    type: Yt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function za(t) {
  const e = [], n = Wa(t.content), r = n.byteLength;
  return e.push(bn(Gc(r, t.lengthPrefixBytes))), e.push(n), Hn(e);
}
function to(t, e, n) {
  e = e || 1;
  const r = Xu(Me(t.readBytes(e))), o = hp(t.readBytes(r));
  return oi(o, e, n ?? 128);
}
function N6(t) {
  return oi(t, 4, 1e5);
}
function uy(t) {
  if (t && Y1(t, uu))
    throw new Error(`Memo exceeds maximum length of ${uu} bytes`);
  return { type: Yt.MemoString, content: t };
}
function M6(t) {
  const e = [], n = Wa(t.content), r = Y6(Me(n), uu * 2);
  return e.push(bn(r)), Hn(e);
}
function z1(t) {
  let e = hp(t.readBytes(uu));
  return e = e.replace(/\u0000*$/, ""), { type: Yt.MemoString, content: e };
}
function V1(t) {
  const e = [];
  return e.push(Kc(t.address)), e.push(za(t.contractName)), e.push(za(t.assetName)), Hn(e);
}
function oh(t) {
  return {
    type: Yt.AssetInfo,
    address: Ra(t),
    contractName: to(t),
    assetName: to(t)
  };
}
function vp(t, e) {
  return {
    type: Yt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function kp(t) {
  const e = t.values, n = [];
  n.push(bn(Gc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(qo(r));
  return Hn(n);
}
function G1(t, e, n) {
  const r = Xu(Me(t.readBytes(4))), o = [];
  for (let s = 0; s < r; s++)
    switch (e) {
      case Yt.Address:
        o.push(Ra(t));
        break;
      case Yt.LengthPrefixedString:
        o.push(to(t));
        break;
      case Yt.MemoString:
        o.push(z1(t));
        break;
      case Yt.AssetInfo:
        o.push(oh(t));
        break;
      case Yt.PostCondition:
        o.push(_6(t));
        break;
      case Yt.PublicKey:
        o.push(eh(t));
        break;
      case Yt.TransactionAuthField:
        o.push(L6(t));
        break;
    }
  return vp(o, n);
}
function X1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(R1(t.principal)), (t.conditionType === fr.Fungible || t.conditionType === fr.NonFungible) && e.push(V1(t.assetInfo)), t.conditionType === fr.NonFungible && e.push(Cn(t.assetName)), e.push(t.conditionCode), t.conditionType === fr.STX || t.conditionType === fr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new yi("The post-condition amount may not be larger than 8 bytes");
    e.push(ni(t.amount, !1, 8));
  }
  return Hn(e);
}
function _6(t) {
  const e = t.readUInt8Enum(fr, (i) => {
    throw new jr(`Could not read ${i} as PostConditionType`);
  }), n = B6(t);
  let r, o, s;
  switch (e) {
    case fr.STX:
      return r = t.readUInt8Enum(Fa, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), s = BigInt(`0x${Me(t.readBytes(8))}`), {
        type: Yt.PostCondition,
        conditionType: fr.STX,
        principal: n,
        conditionCode: r,
        amount: s
      };
    case fr.Fungible:
      return o = oh(t), r = t.readUInt8Enum(Fa, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), s = BigInt(`0x${Me(t.readBytes(8))}`), {
        type: Yt.PostCondition,
        conditionType: fr.Fungible,
        principal: n,
        conditionCode: r,
        amount: s,
        assetInfo: o
      };
    case fr.NonFungible:
      o = oh(t);
      const i = eo(t);
      return r = t.readUInt8Enum(Jf, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Yt.PostCondition,
        conditionType: fr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: o,
        assetName: i
      };
  }
}
function Uo(t, e) {
  return Hn([t, e]);
}
function P6(t) {
  return new Uint8Array([t.type]);
}
function H6(t) {
  return t.type === xt.OptionalNone ? new Uint8Array([t.type]) : Uo(t.type, Cn(t.value));
}
function U6(t) {
  const e = new Uint8Array(4);
  return Oi(e, t.buffer.length, 0), Uo(t.type, Ku(e, t.buffer));
}
function O6(t) {
  const e = fp(X5(t.value, BigInt(a8)), v1);
  return Uo(t.type, e);
}
function D6(t) {
  const e = fp(t.value, v1);
  return Uo(t.type, e);
}
function F6(t) {
  return Uo(t.type, Kc(t.address));
}
function j6(t) {
  return Uo(t.type, Ku(Kc(t.address), za(t.contractName)));
}
function R6(t) {
  return Uo(t.type, Cn(t.value));
}
function z6(t) {
  const e = [], n = new Uint8Array(4);
  Oi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const o = Cn(r);
    e.push(o);
  }
  return Uo(t.type, Hn(e));
}
function V6(t) {
  const e = [], n = new Uint8Array(4);
  Oi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = oi(o);
    e.push(za(s));
    const i = Cn(t.data[o]);
    e.push(i);
  }
  return Uo(t.type, Hn(e));
}
function K1(t, e) {
  const n = [], r = e == "ascii" ? x1(t.data) : Wa(t.data), o = new Uint8Array(4);
  return Oi(o, r.length, 0), n.push(o), n.push(r), Uo(t.type, Hn(n));
}
function G6(t) {
  return K1(t, "ascii");
}
function X6(t) {
  return K1(t, "utf8");
}
function Cn(t) {
  switch (t.type) {
    case xt.BoolTrue:
    case xt.BoolFalse:
      return P6(t);
    case xt.OptionalNone:
    case xt.OptionalSome:
      return H6(t);
    case xt.Buffer:
      return U6(t);
    case xt.UInt:
      return D6(t);
    case xt.Int:
      return O6(t);
    case xt.PrincipalStandard:
      return F6(t);
    case xt.PrincipalContract:
      return j6(t);
    case xt.ResponseOk:
    case xt.ResponseErr:
      return R6(t);
    case xt.List:
      return z6(t);
    case xt.Tuple:
      return V6(t);
    case xt.StringASCII:
      return G6(t);
    case xt.StringUTF8:
      return X6(t);
    default:
      throw new yi("Unable to serialize. Invalid Clarity Value.");
  }
}
function K6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const dy = /* @__PURE__ */ new Map();
function q1(t, e) {
  const n = dy.get(t);
  if (n !== void 0)
    return n(e);
  const r = K6(t);
  return dy.set(t, r), q1(t, e);
}
class kc {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return o8(this.readBytes(4), 0);
  }
  readUInt8() {
    return n8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return t8(this.readBytes(2), 0);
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
    if (q1(e, r))
      return r;
    throw n(r);
  }
}
function eo(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new kc(bn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new kc(t) : e = t;
  switch (e.readUInt8Enum(xt, (r) => {
    throw new jr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case xt.Int:
      return u6(e.readBytes(16));
    case xt.UInt:
      return Gn(e.readBytes(16));
    case xt.Buffer:
      const r = e.readUInt32BE();
      return bp(e.readBytes(r));
    case xt.BoolTrue:
      return _1();
    case xt.BoolFalse:
      return P1();
    case xt.PrincipalStandard:
      const o = Ra(e);
      return i6(o);
    case xt.PrincipalContract:
      const s = Ra(e), i = to(e);
      return M1(s, i);
    case xt.ResponseOk:
      return f6(eo(e));
    case xt.ResponseErr:
      return d6(eo(e));
    case xt.OptionalNone:
      return H1();
    case xt.OptionalSome:
      return U1(eo(e));
    case xt.List:
      const c = e.readUInt32BE(), a = [];
      for (let y = 0; y < c; y++)
        a.push(eo(e));
      return O1(a);
    case xt.Tuple:
      const d = e.readUInt32BE(), h = {};
      for (let y = 0; y < d; y++) {
        const E = to(e).content;
        if (E === void 0)
          throw new jr('"content" is undefined');
        h[E] = eo(e);
      }
      return $r(h);
    case xt.StringASCII:
      const u = e.readUInt32BE(), g = W5(e.readBytes(u));
      return Xe(g);
    case xt.StringUTF8:
      const w = e.readUInt32BE(), v = hp(e.readBytes(w));
      return h6(v);
    default:
      throw new jr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const q6 = (t) => t.length % 2 == 0 ? t : `0${t}`, Y6 = (t, e) => t.padEnd(e, "0"), Y1 = (t, e) => t ? Wa(t).length > e : !1;
function sh(t) {
  return db(t);
}
const _c = (t) => E8(wp(t)), Ap = (t) => Me(n6(t)), W6 = (t) => Me(_c(t)), Z6 = (t) => {
  const e = _c(t), n = Ku(new Uint8Array([0]), new Uint8Array([e.length]), e), r = _c(n);
  return Me(r);
}, J6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((s) => {
    n.push(s.length), n.push(s);
  }), n.push(80 + e.length), n.push(174);
  const r = Hn(n), o = _c(r);
  return Me(o);
}, Q6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Hn(n), o = wp(r), s = [];
  s.push(0), s.push(o.length), s.push(o);
  const i = Hn(s), c = _c(i);
  return Me(c);
};
function tI(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function W1(t) {
  const e = Cn(t);
  return `0x${Me(e)}`;
}
function eI(t) {
  return eo(t);
}
const Ea = (t) => {
  try {
    return Gi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function Ep() {
  return {
    type: Yt.MessageSignature,
    data: Me(new Uint8Array(qu))
  };
}
function Z1(t, e, n, r) {
  const o = Sp(0, t, 1, [ja(e)]).hash160, s = Za(ja(e)) ? An.Compressed : An.Uncompressed;
  return {
    hashMode: t,
    signer: o,
    nonce: dr(n, !1),
    fee: dr(r, !1),
    keyEncoding: s,
    signature: Ep()
  };
}
function Pc(t) {
  return "signature" in t;
}
function fy(t) {
  return t === un.SerializeP2SH || t === un.SerializeP2WSH;
}
function nI(t) {
  return t === un.SerializeP2SHNonSequential || t === un.SerializeP2WSHNonSequential;
}
function hy(t) {
  const e = sh(t);
  return e.nonce = 0, e.fee = 0, Pc(e) ? e.signature = Ep() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function rI(t) {
  const e = [
    t.hashMode,
    bn(t.signer),
    ni(t.nonce, !1, 8),
    ni(t.fee, !1, 8),
    t.keyEncoding,
    xp(t.signature)
  ];
  return Hn(e);
}
function oI(t) {
  const e = [
    t.hashMode,
    bn(t.signer),
    ni(t.nonce, !1, 8),
    ni(t.fee, !1, 8)
  ], n = vp(t.fields);
  e.push(kp(n));
  const r = new Uint8Array(2);
  return e8(r, t.signaturesRequired, 0), e.push(r), Hn(e);
}
function sI(t, e) {
  const n = Me(e.readBytes(20)), r = BigInt(`0x${Me(e.readBytes(8))}`), o = BigInt(`0x${Me(e.readBytes(8))}`), s = e.readUInt8Enum(An, (c) => {
    throw new jr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === un.SerializeP2WPKH && s != An.Compressed)
    throw new jr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = rh(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    keyEncoding: s,
    signature: i
  };
}
function iI(t, e) {
  const n = Me(e.readBytes(20)), r = BigInt("0x" + Me(e.readBytes(8))), o = BigInt("0x" + Me(e.readBytes(8))), s = G1(e, Yt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of s)
    switch (d.contents.type) {
      case Yt.PublicKey:
        Za(d.contents) || (i = !0);
        break;
      case Yt.MessageSignature:
        if (d.pubKeyEncoding === An.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new ki("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === un.SerializeP2WSH || t === un.SerializeP2WSHNonSequential))
    throw new ki("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    fields: s,
    signaturesRequired: a
  };
}
function Nd(t) {
  return Pc(t) ? rI(t) : oI(t);
}
function Md(t) {
  const e = t.readUInt8Enum(un, (n) => {
    throw new jr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === un.SerializeP2PKH || e === un.SerializeP2WPKH ? sI(e, t) : iI(e, t);
}
function J1(t, e, n, r) {
  const s = t + Me(new Uint8Array([e])) + Me(ni(n, !1, 8)) + Me(ni(r, !1, 8));
  if (bn(s).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ap(bn(s));
}
function Q1(t, e, n) {
  const r = 33 + qu, o = Za(e) ? An.Compressed : An.Uncompressed, s = t + q6(o.toString(16)) + n.data, i = bn(s);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Ap(i);
}
function aI(t, e, n, r, o) {
  const s = J1(t, e, n, r), i = x6(o, s), c = S6(o), a = Q1(s, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function t2(t, e, n, r, o, s) {
  const i = J1(t, e, n, r), c = ja(p6(i, s, o)), a = Q1(i, c, s);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function cI() {
  const t = Z1(un.SerializeP2PKH, "", 0, 0);
  return t.signer = T6().hash160, t.keyEncoding = An.Compressed, t.signature = Ep(), t;
}
function py(t, e, n) {
  return Pc(t) ? lI(t, e, n) : uI(t, e, n);
}
function lI(t, e, n) {
  const { pubKey: r, nextSigHash: o } = t2(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), s = Sp(0, t.hashMode, 1, [r]).hash160;
  if (s !== t.signer)
    throw new ki(`Signer hash does not equal hash of public key(s): ${s} != ${t.signer}`);
  return o;
}
function uI(t, e, n) {
  const r = [];
  let o = e, s = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Yt.PublicKey:
        Za(a.contents) || (s = !0), r.push(a.contents);
        break;
      case Yt.MessageSignature:
        a.pubKeyEncoding === An.Uncompressed && (s = !0);
        const { pubKey: d, nextSigHash: h } = t2(o, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (fy(t.hashMode) && (o = h), r.push(d), i += 1, i === 65536)
          throw new ki("Too many signatures");
        break;
    }
  if (fy(t.hashMode) && i !== t.signaturesRequired || nI(t.hashMode) && i < t.signaturesRequired)
    throw new ki("Incorrect number of signatures");
  if (s && (t.hashMode === un.SerializeP2WSH || t.hashMode === un.SerializeP2WSHNonSequential))
    throw new ki("Uncompressed keys are not allowed in this hash mode");
  const c = Sp(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new ki(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return o;
}
function e2(t) {
  return {
    authType: Bn.Standard,
    spendingCondition: t
  };
}
function n2(t, e) {
  return {
    authType: Bn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Z1(un.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function gy(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case Bn.Standard:
        return e2(hy(t.spendingCondition));
      case Bn.Sponsored:
        return n2(hy(t.spendingCondition), cI());
      default:
        throw new pu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function dI(t, e) {
  switch (t.authType) {
    case Bn.Standard:
      return py(t.spendingCondition, e, Bn.Standard);
    case Bn.Sponsored:
      return py(t.spendingCondition, e, Bn.Standard);
    default:
      throw new pu("Invalid origin auth type");
  }
}
function fI(t, e) {
  switch (t.authType) {
    case Bn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: dr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case Bn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: dr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function hI(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: dr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function pI(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: dr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function gI(t, e) {
  const n = {
    ...e,
    nonce: dr(e.nonce, !1),
    fee: dr(e.fee, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function yI(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case Bn.Standard:
      e.push(Nd(t.spendingCondition));
      break;
    case Bn.Sponsored:
      e.push(Nd(t.spendingCondition)), e.push(Nd(t.sponsorSpendingCondition));
      break;
  }
  return Hn(e);
}
function mI(t) {
  const e = t.readUInt8Enum(Bn, (r) => {
    throw new jr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case Bn.Standard:
      return n = Md(t), e2(n);
    case Bn.Sponsored:
      n = Md(t);
      const r = Md(t);
      return n2(n, r);
  }
}
function wI(t, e, n) {
  return typeof t == "string" && (t = r6(t)), {
    type: Yt.PostCondition,
    conditionType: fr.STX,
    principal: t,
    conditionCode: e,
    amount: dr(n, !1)
  };
}
class bI {
  constructor(e, n, r, o, s, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: dr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? s8, this.postConditionMode = s ?? ri.Deny, this.postConditions = o ?? vp([]), i)
      this.anchorMode = u8(i);
    else
      switch (r.payloadType) {
        case Te.Coinbase:
        case Te.CoinbaseToAltRecipient:
        case Te.NakamotoCoinbase:
        case Te.PoisonMicroblock:
        case Te.TenureChange:
          this.anchorMode = kr.OnChainOnly;
          break;
        case Te.ContractCall:
        case Te.SmartContract:
        case Te.VersionedSmartContract:
        case Te.TokenTransfer:
          this.anchorMode = kr.Any;
          break;
      }
  }
  signBegin() {
    const e = sh(this);
    return e.auth = gy(e.auth), e.txid();
  }
  verifyBegin() {
    const e = sh(this);
    return e.auth = gy(e.auth), e.txid();
  }
  verifyOrigin() {
    return dI(this.auth, this.verifyBegin());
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
    const n = this.auth.spendingCondition;
    if (n && !Pc(n)) {
      const r = Za(e);
      n.fields.push(va(r ? An.Compressed : An.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, o) {
    const { nextSig: s, nextSigHash: i } = aI(n, r, e.fee, e.nonce, o);
    return Pc(e) ? e.signature = s : e.fields.push(va(o.data.byteLength === S1 ? An.Compressed : An.Uncompressed, s)), i;
  }
  txid() {
    const e = this.serialize();
    return Ap(e);
  }
  setSponsor(e) {
    if (this.auth.authType != Bn.Sponsored)
      throw new pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = gI(this.auth, e);
  }
  setFee(e) {
    this.auth = fI(this.auth, e);
  }
  setNonce(e) {
    this.auth = hI(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != Bn.Sponsored)
      throw new pu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = pI(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new yi('"version" is undefined');
    if (this.chainId === void 0)
      throw new yi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new yi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new yi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new yi('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Oi(n, this.chainId, 0), e.push(n), e.push(yI(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(kp(this.postConditions)), e.push(j1(this.payload)), Hn(e);
  }
}
function mi(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new kc(bn(t.slice(2))) : e = new kc(bn(t)) : t instanceof Uint8Array ? e = new kc(t) : e = t;
  const n = e.readUInt8Enum(du, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), o = mI(e), s = e.readUInt8Enum(kr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(ri, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = G1(e, Yt.PostCondition), a = I6(e);
  return new bI(n, o, a, c, i, s, r);
}
function xI(t, e, n) {
  return wI(T1(t), e, n);
}
const SI = c6, Ac = Gn, vI = bp;
const r2 = (t) => {
  let e = "";
  for (const n of t)
    e += n.toString(16).padStart(2, "0");
  return e;
}, kI = /* @__PURE__ */ new Set([4001, -31001]), AI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], EI = ["result", "data", "payload", "response", "params"], yy = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Zu = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Yi = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, Qo = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, $I = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), o2 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, o) => !!(r != null && r.id) && n.findIndex((s) => $I(s, r)) === o
  );
}, s2 = (t) => t ? o2(Yi()).some(
  (e) => {
    var n;
    return e.id === t && (Zu(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, i2 = () => {
  if (typeof window > "u")
    return;
  const t = Yi(), e = o2(t).filter(
    (n) => {
      var r;
      return Zu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = Qo(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of AI) {
    const r = Qo(t, n) ?? (t === window ? void 0 : Qo(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, II = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Yi(), n = Qo(e, t) ?? (e === window ? void 0 : Qo(window, t)) ?? Uu(t);
  if (n)
    return n;
  if (Zu(t) || s2(t))
    return i2();
}, Ys = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, LI = ["blockstack-session", "blockstack"], CI = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of LI) {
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
CI();
const Ju = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Ur = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, TI = (t) => {
  const e = Ur(t);
  if (!e)
    return null;
  const n = Ju(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, BI = (t) => {
  const e = Ur(t);
  if (!e)
    return null;
  const n = Ju(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, gu = (t, e = "mainnet") => {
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
      return gu(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return gu(r, e);
  }
  return e;
}, po = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, NI = (t) => typeof t == "string" ? Ju(t) : r2(Cn(t)), MI = (t) => typeof t == "string" ? Ju(t) : r2(X1(t)), _I = (t) => t === ri.Allow ? "allow" : "deny", Hc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const o = t.trim();
    return Ea(o) ? o : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const o of t) {
      const s = Hc(o, e + 1);
      if (s)
        return s;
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
  for (const o of r) {
    if (!(o in n))
      continue;
    const s = Hc(n[o], e + 1);
    if (s)
      return s;
  }
  return typeof n.mainnet == "string" && Ea(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && Ea(n.testnet) ? n.testnet.trim() : null;
}, ih = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, $p = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && kI.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Fi = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Ur(n == null ? void 0 : n.message) ?? Ur(e.message) ?? Ur(e.error) ?? Ur(t) ?? "Wallet provider request failed.", o = new Error(r);
  return o.code = (n == null ? void 0 : n.code) ?? e.code, o.data = (n == null ? void 0 : n.data) ?? e.data, o;
}, Va = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Fi(e);
    if (e.status === "error")
      throw Fi(e.result ?? e);
  }
  return t;
}, ah = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Va(r);
  } catch (r) {
    throw Fi(r);
  }
}, Ip = () => i2(), Lp = () => {
  if (typeof window > "u")
    return;
  const t = Yi();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Qo(t, e) ?? (t === window ? void 0 : Qo(window, e));
    if (n)
      return n;
  }
}, my = () => {
  if (typeof window > "u")
    return;
  const t = Lp();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Yi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Qo(e, n) ?? (e === window ? void 0 : Qo(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, $a = (t) => {
  var r, o;
  const e = es();
  if (Zu(e) || s2(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Yi() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((o = n.xverseProviders) == null ? void 0 : o.StacksProvider) || t === Ip();
}, _d = (t) => {
  const e = BI(t);
  if (!e)
    return null;
  try {
    const n = mi(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, yu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = _d(t), r = TI(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Ur(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const c of t) {
      const a = yu(c, e + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const o = t;
  let s = null;
  for (const c of yy)
    if (_d(o[c])) {
      s = Ur(o[c]);
      break;
    }
  const i = Ur(o.txId) || Ur(o.txid) || Ur(o.transactionId);
  if (i)
    return {
      ...o,
      txId: i,
      txid: i,
      txRaw: s ?? Ur(o.txRaw) ?? void 0
    };
  for (const c of yy) {
    const a = _d(o[c]);
    if (a)
      return {
        ...o,
        txId: a,
        txid: a,
        txRaw: Ur(o[c]) ?? void 0
      };
  }
  for (const c of EI) {
    const a = o[c], d = yu(a, e + 1);
    if (d)
      return {
        ...o,
        ...a && typeof a == "object" ? a : {},
        ...d,
        txId: d.txId,
        txid: d.txid ?? d.txId
      };
  }
  return null;
}, Ec = (t) => {
  const e = yu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, PI = (t) => {
  const e = yu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, HI = (t) => ({
  ...t,
  fee: po(t.fee),
  nonce: po(t.nonce),
  sponsored: t.sponsored === !0
}), UI = (t) => ({
  ...t,
  fee: po(t.fee),
  nonce: po(t.nonce),
  sponsored: t.sponsored === !0
}), a2 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => MI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => NI(n)),
    network: gu(t.network),
    address: t.stxAddress,
    fee: po(t.fee),
    nonce: po(t.nonce),
    sponsored: t.sponsored ?? !1,
    postConditionMode: _I(t.postConditionMode),
    postConditions: e
  };
}, OI = (t) => {
  const e = a2(t);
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
}, wy = (t) => ({
  recipient: t.recipient,
  amount: po(t.amount) ?? "0",
  memo: t.memo,
  network: gu(t.network),
  address: t.stxAddress,
  fee: po(t.fee),
  nonce: po(t.nonce),
  sponsored: t.sponsored ?? !1
}), c2 = "WALLET_ADDRESS_MISMATCH";
let by = 9e4;
const DI = 45e3;
let $c = null;
const ch = (t) => {
  t && ($c = { address: t, at: Date.now() });
}, FI = () => {
  $c = null;
}, jI = () => $c && Date.now() - $c.at <= DI ? $c.address : null, RI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, zI = async (t) => {
  FI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Va(await t.request("wallet_connect")), n = Hc(e);
  return ch(n), n;
}, l2 = async (t, e, n, r) => {
  try {
    return Va(await t.request(e, n));
  } catch (o) {
    const s = Fi(o);
    if (!RI(s))
      throw s;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: s.message
    });
    let i = null;
    try {
      i = await zI(t);
    } catch (c) {
      throw console.info("[wallet:xverse-preflight]", {
        stage: "RECOVERY_RECONNECT_FAILED",
        message: c instanceof Error ? c.message : String(c)
      }), s;
    }
    if (!i || r && i !== r)
      throw Object.assign(
        new Error(
          i ? `Xverse reconnected as ${i}, not the expected ${r}. Switch back to that account and retry.` : s.message
        ),
        { code: i ? c2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return Va(await t.request(e, n));
    } catch (c) {
      throw Fi(c);
    }
  }
};
let xy = 3e4;
const VI = (t, e) => {
  let n;
  const r = new Promise((o, s) => {
    n = setTimeout(() => {
      s(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${xy / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, xy);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, u2 = async (t, e, n) => {
  const r = (a, d) => {
    if (e && a !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: c2 }
      );
    return a;
  }, o = jI();
  if (o)
    return Ys(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: o }), r(o, "cached-session");
  let s = null;
  Ys(n, "account-read");
  try {
    const a = Va(
      await VI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    s = Hc(a), console.info("[wallet:xverse-preflight]", {
      stage: s ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: s
    });
  } catch (a) {
    if ($p(a))
      throw Fi(a);
    Ys(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (s)
    return ch(s), r(s, "wallet_getAccount");
  let i;
  Ys(n, "account-reconnect");
  try {
    i = Va(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Fi(a);
  }
  const c = Hc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return ch(c), r(c, "wallet_connect");
}, GI = async (t, e) => {
  if (!$a(t)) {
    Ys(e.onProgress, "signing-request");
    const a = await ah(
      t,
      "stx_callContract",
      a2(e)
    );
    return Ec(a);
  }
  const n = Ip();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", o;
  const s = async () => {
    var h;
    o = await u2(n, e.stxAddress, e.onProgress), r = "stx_callContract", Ys(e.onProgress, "signing-request");
    const a = OI(e);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: es(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((h = a.postConditions) == null ? void 0 : h.length) ?? 0,
      expectedAddress: e.stxAddress,
      activeAddress: o
    });
    const d = await l2(
      n,
      "stx_callContract",
      a,
      e.stxAddress ?? o
    );
    return Ec(d);
  };
  let i;
  const c = new Promise((a, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              by / 1e3
            )}s (provider=${es() ?? "unknown"}, expected=${e.stxAddress ?? "none"}, active=${o ?? "unknown"}, call=${e.contractAddress}.${e.contractName}::${e.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, by);
  });
  try {
    return await Promise.race([s(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, XI = async (t, e) => {
  if (!$a(t)) {
    const s = await ah(
      t,
      "stx_transferStx",
      wy(e)
    );
    return Ec(s);
  }
  const n = Lp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const s = await ah(
      n,
      "stx_transferStx",
      wy(e)
    );
    return Ec(s);
  }
  const r = Ip();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await u2(r, e.stxAddress);
  const o = await l2(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: po(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: po(e.fee) } : {}
    },
    e.stxAddress
  );
  return Ec(o);
}, KI = () => es(), Cp = () => {
  var r, o;
  if (typeof window > "u")
    return;
  const t = es(), e = t ? II(t) : void 0;
  if (e)
    return e;
  const n = Yi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((o = n.xverseProviders) == null ? void 0 : o.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, qI = (t, e) => {
  const n = Cp(), r = HI(t);
  return Ys(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Ys(t.onProgress, "legacy-request"), Yg(r, e)) : void GI(n, t).then((o) => {
    var s;
    (s = t.onFinish) == null || s.call(t, o);
  }).catch((o) => {
    var s, i;
    if (ih(o) && !$a(n)) {
      Yg(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", o), $p(o)) {
      (s = t.onCancel) == null || s.call(t);
      return;
    }
    if (t.onError) {
      t.onError(o);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, Sy = (t, e) => {
  const n = Cp(), r = UI({
    ...t,
    onFinish: (o) => {
      var s;
      (s = t.onFinish) == null || s.call(t, PI(o));
    }
  });
  if (!n || typeof n.request != "function")
    return kl(r, e);
  if ($a(n) && !Lp()) {
    const o = my();
    if (o)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: es(),
        route: "legacy-transaction-request"
      }), kl(r, o);
  }
  return void XI(n, t).then((o) => {
    var s;
    (s = t.onFinish) == null || s.call(t, o);
  }).catch((o) => {
    var s, i;
    if (ih(o) && $a(n)) {
      const c = my();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: es(),
          route: "legacy-transaction-request"
        }), kl(r, c);
        return;
      }
    }
    if (ih(o) && !$a(n)) {
      kl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", o), $p(o)) {
      (s = t.onCancel) == null || s.call(t);
      return;
    }
    if (t.onError) {
      t.onError(o);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, YI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), vy = (t) => W1(t).replace(/^0x/, ""), ky = "This wallet cannot sign messages. Try Xverse or Leather.", Ay = (t) => typeof (t == null ? void 0 : t.request) == "function", Ey = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", WI = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, ZI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function JI(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: vy(e.message),
    domain: vy(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function QI(t, e) {
  const n = await F5({
    domain: e.domain,
    message: e.message,
    network: Gu(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? YI()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Pd(t) {
  var o, s;
  const e = KI() || "", n = /xverse/i.test(e);
  let r = Cp();
  if (n && !Ey(r)) {
    const i = window;
    r = ((o = i.XverseProviders) == null ? void 0 : o.StacksProvider) ?? ((s = i.xverseProviders) == null ? void 0 : s.StacksProvider);
  }
  if (Ey(r))
    try {
      return await QI(r, t);
    } catch (i) {
      if (n || !Ay(r) || !ZI(i)) throw i;
    }
  if (!n && Ay(r))
    try {
      return await JI(r, t);
    } catch (i) {
      throw WI(i) ? new Error(ky) : i;
    }
  throw new Error(ky);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function tL(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Qu(t, ...e) {
  if (!tL(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function $y(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function eL(t, e) {
  Qu(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function lh(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Hd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function Io(t, e) {
  return t << 32 - e | t >>> e;
}
const nL = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", rL = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function d2(t) {
  if (Qu(t), nL)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += rL[t[n]];
  return e;
}
function oL(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function f2(t) {
  return typeof t == "string" && (t = oL(t)), Qu(t), t;
}
class sL {
}
function iL(t) {
  const e = (r) => t().update(f2(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function aL(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function cL(t, e, n) {
  return t & e ^ ~t & n;
}
function lL(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class uL extends sL {
  constructor(e, n, r, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(e), this.view = Hd(this.buffer);
  }
  update(e) {
    $y(this), e = f2(e), Qu(e);
    const { view: n, buffer: r, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Hd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    $y(this), eL(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, lh(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    aL(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Hd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, h[u], s);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: o, finished: s, destroyed: i, pos: c } = this;
    return e.destroyed = i, e.finished = s, e.length = o, e.pos = c, o % n && e.buffer.set(r), e;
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
]), dL = /* @__PURE__ */ Uint32Array.from([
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
class fL extends uL {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = zs[0] | 0, this.B = zs[1] | 0, this.C = zs[2] | 0, this.D = zs[3] | 0, this.E = zs[4] | 0, this.F = zs[5] | 0, this.G = zs[6] | 0, this.H = zs[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: o, E: s, F: i, G: c, H: a } = this;
    return [e, n, r, o, s, i, c, a];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = o | 0, this.E = s | 0, this.F = i | 0, this.G = c | 0, this.H = a | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Vs[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Vs[u - 15], w = Vs[u - 2], v = Io(g, 7) ^ Io(g, 18) ^ g >>> 3, y = Io(w, 17) ^ Io(w, 19) ^ w >>> 10;
      Vs[u] = y + Vs[u - 7] + v + Vs[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const g = Io(c, 6) ^ Io(c, 11) ^ Io(c, 25), w = h + g + cL(c, a, d) + dL[u] + Vs[u] | 0, y = (Io(r, 2) ^ Io(r, 13) ^ Io(r, 22)) + lL(r, o, s) | 0;
      h = d, d = a, a = c, c = i + w | 0, i = s, s = o, o = r, r = w + y | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, o, s, i, c, a, d, h);
  }
  roundClean() {
    lh(Vs);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), lh(this.buffer);
  }
}
const hL = /* @__PURE__ */ iL(() => new fL()), h2 = hL, pL = "xtrata.xyz/radio/listening-wallet", gL = "Link a temporary listening wallet for pay-per-play; no spending permission", Ar = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && Ea(t), yL = (t) => ({
  domain: $r({ name: Xe(pL), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({
    purpose: Xe(gL),
    main: Xe(t.main),
    listening: Xe(t.listening),
    issued: Gn(t.issued)
  })
}), Iy = 1000000n, Zo = 1000000n, mu = 50n, vn = 3000n, no = 300n, dc = 3000n, mL = 50000n, wL = 300n, bL = 200n, td = 15000n, jn = (t) => t + mu;
function ao(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Iy}.${(n % Iy).toString().padStart(6, "0")}`;
}
function Ud(t, e = no) {
  return t <= vn ? 0 : Number((t - vn) / jn(e));
}
function Od(t, e = 0n) {
  const n = Zo - t - e;
  return n > 0n ? n : 0n;
}
function xL(t, e = no) {
  return t > Zo ? "over" : t < vn + jn(e) ? "empty" : t < mL ? "low" : "ok";
}
const p2 = 10000n, Tp = 1000000n, wu = 3000n, SL = (t, e) => `${t}#gift=${e}`, vL = 100, fc = (t, e = no) => t <= vn ? 0 : Number((t - vn) / jn(e)), Ly = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), Bp = "xtrata.xyz/radio/gifts", Cy = 40, kL = "Create an Xtrata radio gift player", Vl = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), AL = /^[^\u0000-\u001f\u007f<>]+$/u;
function Ty(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && AL.test(t) : !n;
}
function g2(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!Ty(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!Ty(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > Cy) throw new Error(`A player holds 1 to ${Cy} songs.`);
  const e = /* @__PURE__ */ new Set();
  for (const o of t.tracks) {
    if (!Number.isSafeInteger(o) || o < 1) throw new Error("Songs are catalogue token numbers.");
    if (e.has(o)) throw new Error("A song appears twice in the list.");
    e.add(o);
  }
  if (t.cover !== null && t.cover !== void 0 && (!Number.isSafeInteger(t.cover) || t.cover < 1)) throw new Error("Cover is a catalogue token number.");
  const n = t.explicit ?? [];
  if (!Array.isArray(n)) throw new Error("Explicit songs: a list of song numbers from the album.");
  for (const o of n) if (!e.has(o)) throw new Error("An explicit song must be one of the album’s songs.");
  const r = [...new Set(n)].sort((o, s) => o - s);
  return { title: t.title, subtitle: t.subtitle ?? "", tracks: [...t.tracks], cover: t.cover ?? null, ...r.length ? { explicit: r } : {} };
}
const y2 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return d2(h2(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, EL = (t) => ({
  domain: $r({ name: Xe(Bp), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({
    purpose: Xe(kL),
    admin: Xe(t.admin),
    player: Xe(t.hash),
    issued: Gn(t.issued)
  })
}), Er = (t) => t.tracks.filter((e) => !e.hidden), $L = (t) => t.tracks.find((e) => e.hidden) ?? null, Dd = [300, 500, 1e3], m2 = "xtrata.xyz/music/release", IL = "Release music on Xtrata Music; no spending permission", LL = (t) => ({
  domain: $r({ name: Xe(m2), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({ purpose: Xe(IL), artist: Xe(t.artist), release: Xe(t.hash), issued: Gn(t.issued) })
}), CL = "Set the price of my release on Xtrata Music; no spending permission", w2 = 100000n, b2 = 1000000000n, TL = (t) => t === 0n || t >= w2 && t <= b2, BL = (t) => ({
  domain: $r({ name: Xe(m2), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({ purpose: Xe(CL), artist: Xe(t.artist), release: Xe(t.release), price: Gn(BigInt(t.price)), issued: Gn(t.issued) })
});
function NL(t) {
  const e = (n, r, o) => $r({ to: N1(n), ustx: Gn(BigInt(r)), memo: bp(new TextEncoder().encode(o)) });
  return [O1([e(t.artist, t.artistAmount, t.memo), e(t.playsTo, t.plays, t.playsMemo)])];
}
const Yo = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, ML = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, _L = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", PL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", HL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function UL(t) {
  var n, r, o, s;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((o = e["holder-payment"]) == null ? void 0 : o.value) !== "50" || ((s = e["receipt-bytes"]) == null ? void 0 : s.value) !== "16" || HL.some((i, c) => {
    var a;
    return ((a = e["core-" + (c + 1)]) == null ? void 0 : a.value) !== _L + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const x2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Fd = 3, OL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", DL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", By = 1, [uh, S2] = x2.split("."), Zr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function dh(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function FL(t) {
  return Zr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function Qs(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function v2(t, e = []) {
  const n = await Qs(`/v2/contracts/call-read/${uh}/${S2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: uh, arguments: e.map((r) => "0x" + Zr(Cn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Dr(eo(n.result));
}
async function jL() {
  const t = await Qs(`/v2/contracts/source/${uh}/${S2}?proof=0`);
  if (typeof t.source != "string" || await FL(t.source) !== PL) throw Error("Deployed source does not match the tested helper.");
  if (UL(await v2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function k2(t) {
  return t.startsWith("SP") && Ea(t) && !t.includes(".");
}
async function RL(t) {
  var r;
  if (!k2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await Qs(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await Qs(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function zL(t) {
  const e = await Qs(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function VL(t, e) {
  var o, s;
  const n = await v2("get-owner", [Ac(t), Ac(e)]), r = (n == null ? void 0 : n.success) === !0 ? (s = (o = n.value) == null ? void 0 : o.value) == null ? void 0 : s.value : null;
  if (typeof r != "string" || !k2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function GL(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: dh(t), signal: AbortSignal.timeout(15e3) });
  } catch {
    throw Error("Submission outcome unknown. Reconcile the saved transaction before doing anything else.");
  }
  const r = await n.json();
  if (n.status === 400 && (r == null ? void 0 : r.reason) === "FeeTooLow") {
    const o = new Error("Node rejected the fee as too low. No automatic increase. Preview a new test with another fee.");
    throw Object.assign(o, { feeRejected: !0 }), o;
  }
  if (!n.ok || typeof r != "string" || r.replace(/^0x/, "") !== e.replace(/^0x/, "")) throw Error(`Submission unconfirmed (${n.status}). Reconcile or resend the same saved transaction; do not create a replacement.`);
  return r;
}
async function XL(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function KL(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = mi(dh(t.raw)), n = e.auth, r = e.payload, o = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || o.hashMode !== 0 || Sa(mc(fu.MainnetSingleSig, o.signer)) !== t.address || o.fee !== BigInt(t.fee) || o.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const s = e.postConditions.values[0];
    if (r.payloadType !== 2 || Sa(r.contractAddress) + "." + r.contractName.content !== x2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Zr(Cn(r.functionArgs[0])) !== Zr(Cn(Ac(t.core))) || Zr(Cn(r.functionArgs[1])) !== Zr(Cn(Ac(t.song))) || Zr(Cn(r.functionArgs[2])) !== Zr(Cn(vI(dh(t.id)))) || t.amount !== "50" || e.postConditionMode !== ri.Deny || e.postConditions.values.length !== 1 || s.conditionType !== 0 || s.amount !== 50n || s.conditionCode !== Fa.Equal || s.principal.prefix !== 2 || Sa(s.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || Sa(r.contractAddress) + "." + r.contractName.content !== OL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Zr(Cn(r.functionArgs[0])) !== Zr(Cn(Ac(t.song))) || typeof t.liked != "boolean" || Zr(Cn(r.functionArgs[1])) !== Zr(Cn(SI(t.liked))) || t.amount !== "0" || e.postConditionMode !== ri.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Dr(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
const A2 = 100000n, qL = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function YL(t, e) {
  const n = t.filter((o) => !o || typeof o.sender != "string" || o.sender === e || !Ar(o.sender) || !/^\d+$/.test(o.amount) ? !1 : BigInt(o.amount) >= A2).sort(qL);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((o) => o.sender)).size };
}
const Il = 50;
function bu(t) {
  const e = t;
  if (!e || typeof e.total != "number" || !Number.isSafeInteger(e.total) || e.total < 0 || !Array.isArray(e.results)) return null;
  const n = [];
  for (const r of e.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const o = Number(r.block_height), s = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(o) || !Number.isSafeInteger(s)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: o, txIndex: s, ...typeof r.transfer_type == "string" ? { transferType: r.transfer_type } : {} });
  }
  return { total: e.total, transfers: n };
}
async function WL(t, e, n = 4) {
  if (!Ar(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${Il}&offset=${i}`, o = bu(await e(r(0)));
    if (!o || o.total > 0 && !o.transfers.length) return { ok: !1 };
    if (o.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let s = Math.max(0, o.total - Il);
    for (let i = 0; i < n; i++) {
      const c = s === 0 && o.total <= Il ? o : bu(await e(r(s)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = YL(c.transfers, t);
      if (a.ok && a.funder) return s > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (s === 0) return a;
      s = Math.max(0, s - Il);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Go = 50, ZL = 6, JL = 20, Ny = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function My(t, e) {
  const n = t;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], o = [];
  for (const s of n.results) {
    const i = s && typeof s == "object" && s.tx && typeof s.tx == "object" ? s.tx : s;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (o.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== e || i.tx_status !== "success") continue;
    const c = i.token_transfer;
    if (!c || typeof c.recipient_address != "string" || typeof c.amount != "string" || !/^\d+$/.test(c.amount)) return null;
    const a = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: c.recipient_address, amount: BigInt(c.amount), txId: i.tx_id, blockHeight: a, txIndex: d });
  }
  return { total: n.total, sent: r, rows: o };
}
async function QL(t, e, n) {
  if (!Ar(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), s = (a) => {
      o.add(`${a.txId}:${a.txIndex}:${a.transferType ?? ""}`), r.set(`${a.txId}:${a.txIndex}:${a.sender}:${a.amount}`, a);
    }, i = bu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Go}&offset=0`));
    if (!i || i.total > ZL * Go) return { ok: !1 };
    i.transfers.forEach(s);
    for (let a = Go; a < i.total; a += Go) {
      const d = bu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Go}&offset=${a}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(s);
    }
    if (o.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const a = (u) => `/extended/v1/address/${t}/transactions?limit=${Go}&offset=${u}`, d = My(await e(a(0)), t);
      if (!d || d.total > JL * Go) return { ok: !1 };
      const h = new Set(d.rows);
      for (const u of d.sent) c.set(u.txId, u);
      for (let u = Go; u < d.total; u += Go) {
        const g = My(await e(a(u)), t);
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
function tC(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const o = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(Ny).map((u, g) => {
    const w = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: w, kind: "gift", to: r.payer, at: g } : Ar(u.sender) && w >= A2 ? { sender: u.sender, left: w, kind: "deposit", to: u.sender, at: g } : { sender: u.sender, left: w, kind: "dust", to: null, at: g };
  }), s = o.reduce((u, g) => u + g.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && Ar(u.recipient) && u.amount > 0n).sort(Ny), c = i.reduce((u, g) => u + g.amount, 0n), a = s - n - c;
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
    const g = d(o.filter((w) => w.to === u.recipient || !!t.chosen && u.recipient === t.chosen && w.kind === "deposit"), u.amount);
    g > 0n && d(o, g);
  }
  if (d(o, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (o.reduce((u, g) => u + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const u of o) {
    if (u.left <= 0n) continue;
    const g = `${u.kind}:${u.to ?? ""}`, w = h.get(g);
    w ? (w.amount += u.left, w.newest = Math.max(w.newest, u.at)) : h.set(g, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((u, g) => u.newest - g.newest),
    hasTopUp: o.some((u) => u.kind === "deposit")
  };
}
function eC(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, h) => d.newest - h.newest), r = t.find((d) => d.kind === "gift"), o = t.filter((d) => d.kind === "dust"), s = ((r == null ? void 0 : r.amount) ?? 0n) + o.reduce((d, h) => d + h.amount, 0n), i = [], c = [], a = s > e;
  return n.forEach((d, h) => {
    if (d.amount <= e) {
      c.push(d);
      return;
    }
    const u = h === n.length - 1 && !a;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: s - e }) : (r && c.push(r), c.push(...o)), { steps: i, tooSmall: c };
}
function _y(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const la = 1500n, Gl = [100, 250, 500], nC = (t, e) => BigInt(t) * jn(e), ua = ["prepared", "signed", "unknown", "pending"], rC = 30 * 6e4, xu = 6e4, da = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, oC = 3e3, Su = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", jd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function sC(t) {
  let e = null, n = -1 / 0, r, o = null, s = null, i, c = -1 / 0, a = null, d = null, h = !1, u = !1, g = !1, w = null, v = !1, y = "", E = "", H = 0, O, k = null, C, N = [], J, rt = -1 / 0;
  const Z = /* @__PURE__ */ new Set();
  let R = null, b = !1, B = 0, K = null, P = null, ot = !1, M = null, ct = !1, ft = null, St = !1, _ = !1, G = !1, Et = !1, Dt = !1, Tt = 0, jt = null, Wt = Promise.resolve();
  const Pt = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? no.toString()), yt = (x) => !!s && !(s.features ?? []).includes(x), Mt = (x, $) => `xtrata.ppp.v1.${x}:${$}`, Q = "xtrata.ppp.v1.as-main", $t = () => {
    if (t.main()) return;
    const x = t.store.get(Q);
    return x && Ar(x) ? x : void 0;
  }, A = () => t.main() ?? $t(), T = (x = s == null ? void 0 : s.address) => {
    if (!x) return [];
    try {
      const $ = JSON.parse(t.store.get(Mt("entries", x)) || "[]");
      return Array.isArray($) ? $ : [];
    } catch {
      return [];
    }
  }, V = (x) => {
    const $ = [x, ...T(x.address).filter((W) => !(W.txid === x.txid && W.kind === x.kind))].slice(0, 200);
    t.store.set(Mt("entries", x.address), JSON.stringify($));
  }, nt = (x = s == null ? void 0 : s.address) => !!x && t.store.get(Mt("on", x)) !== "0", ht = (x) => {
    s != null && s.address && t.store.set(Mt("on", s.address), x ? "1" : "0");
  }, It = () => T().filter((x) => ua.includes(x.status)), Ut = () => Zt() ? [...It(), ...T(qt()).filter((x) => ua.includes(x.status))] : It(), st = () => ut(s == null ? void 0 : s.address), ut = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(t.store.get(Mt("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, Qt = (x, $ = s == null ? void 0 : s.address) => {
    $ && t.store.set(Mt("deposit", $), JSON.stringify(x));
  };
  let te = null;
  const tn = (x = xu) => {
    const $ = t.now();
    te = { since: te && $ < te.until ? te.since : $, until: Math.max((te == null ? void 0 : te.until) ?? 0, $ + x) };
  }, We = () => !!te && t.now() < te.until && (i === void 0 || i < vn + jn(Pt())), At = () => !!st() || We(), qt = () => yt("rootLike") ? s == null ? void 0 : s.address : (s == null ? void 0 : s.root) ?? (s == null ? void 0 : s.address), Zt = () => !!(s != null && s.address) && qt() !== s.address, Ue = () => Zt() ? a && a.for === qt() ? a.value : void 0 : i, Ze = () => yt("likeFee") ? bL : wL, D = (x) => x !== void 0 && x < vn + Ze(), F = () => It().filter((x) => t.now() - x.created > rC && Z.has(x.txid)), Y = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!A() || r === A() && !e.allowed), tt = () => Y() && !(s != null && s.linked), vt = () => {
    const x = A();
    return !tt() && !!x && !!(s != null && s.linked) && s.linked !== x;
  }, Rt = (x) => Mt("return-to", x), Xt = (x = s == null ? void 0 : s.address) => {
    if (!x) return;
    const $ = t.store.get(Rt(x));
    return $ && Ar($) && $ !== x ? $ : void 0;
  }, Re = (x = s == null ? void 0 : s.address) => R && R.for === x ? R.res : null;
  function Ie() {
    if (!(s != null && s.address)) return;
    if (s.linked) return { to: s.linked, kind: "linked" };
    const x = Xt();
    if (x) return { to: x, kind: "chosen" };
    const $ = Re();
    if ($ != null && $.ok && $.funder) return { to: $.funder, kind: "funder" };
  }
  const kt = (x) => Mt("gift", x);
  function _e() {
    const x = s == null ? void 0 : s.address;
    if (!x) return null;
    if ((M == null ? void 0 : M.for) === x) return M.info;
    try {
      const $ = JSON.parse(t.store.get(kt(x)) || "null");
      return $ && typeof $.returnTo == "string" && typeof $.treasury == "string" ? $ : null;
    } catch {
      return null;
    }
  }
  const ae = () => (s == null ? void 0 : s.state) === "unlocked" ? s.root ?? s.address : ((s == null ? void 0 : s.slot) ?? 0) === 0 ? s == null ? void 0 : s.address : void 0;
  let fe = null, he = null, En = !1;
  const Jn = (x) => Mt("award-claim", x), I = (x) => Mt("award-send", x), X = (x) => {
    try {
      const $ = JSON.parse(t.store.get(I(x)) || "null");
      return $ && typeof $.txid == "string" && t.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  }, et = (x) => Mt("sent", x), q = (x) => {
    try {
      const $ = JSON.parse(t.store.get(et(x)) || "{}");
      return Object.fromEntries(Object.entries($ && typeof $ == "object" ? $ : {}).filter(([W, at]) => /^\d+$/.test(W) && at && typeof at.txid == "string" && typeof at.to == "string" && t.now() - Number(at.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, dt = (x) => {
    try {
      const $ = JSON.parse(t.store.get(Jn(x)) || "null");
      return $ && typeof $.txid == "string" && t.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  };
  async function wt(x = !1) {
    var S;
    const $ = ae();
    if (!$ || !t.awardStatus || En) return;
    const W = (fe == null ? void 0 : fe.for) === $ ? fe : null, at = W == null ? void 0 : W.view.state, zt = at === "not-a-player" && ((S = _e()) == null ? void 0 : S.drop) === "players", it = W ? zt ? 2e4 : at === "off" || at === "not-a-player" ? 30 * 6e4 : dt($) || X($) ? 2e4 : at === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(W && !x && t.now() - W.at < it)) {
      En = !0;
      try {
        const L = await t.awardStatus($);
        if (fe = { for: $, view: L, at: t.now() }, L.state === "claimed" && t.store.set(Jn($), ""), L.state === "claimed" && L.holds === !1 && t.store.set(I($), ""), L.state === "ready" && t.awardName && (he == null ? void 0 : he.for) !== $)
          try {
            he = { for: $, name: await t.awardName($), at: t.now() };
          } catch {
            he = { for: $, name: void 0, at: t.now() };
          }
      } catch {
        fe = { for: $, view: W && W.view.state !== "off" && W.view.state !== "not-a-player" ? { ...W.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        En = !1;
      }
    }
  }
  function Jt() {
    const x = ae();
    if (!x || (fe == null ? void 0 : fe.for) !== x) return null;
    const $ = fe.view;
    if ($.state === "off" || $.state === "not-a-player") return null;
    const W = $.state === "claimed" ? null : dt(x), at = $.state === "claimed" && $.holds !== !1 ? X(x) : null;
    return { ...$, ...(he == null ? void 0 : he.for) === x ? { name: he.name } : {}, ...W ? { claimTx: W.txid } : {}, ...at ? { sendTx: at.txid } : {} };
  }
  async function Vt() {
    var zt;
    const x = s == null ? void 0 : s.address;
    if (!x || !t.giftInfo || !((zt = e == null ? void 0 : e.gifts) != null && zt.enabled) || ct) return;
    const $ = (M == null ? void 0 : M.for) === x ? M : null, W = $ ? $.ok ? $.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if ($ && t.now() - $.at < W) return;
    ct = !0;
    const at = _e();
    try {
      const it = await t.giftInfo(x);
      M = { for: x, info: it, ok: !0, at: t.now() }, t.store.set(kt(x), JSON.stringify(it));
    } catch {
      M = { for: x, info: at, ok: !1, at: t.now() };
    } finally {
      ct = !1;
    }
  }
  const ce = (x) => x.reduce(($, W) => ua.includes(W.status) ? $ + BigInt(W.amount || "0") + BigInt(W.fee || "0") : $, 0n), ue = () => ce(T());
  function me() {
    if (i === void 0) return 0;
    if (Ne()) {
      const $ = Ue() - ce(T(qt())) - BigInt(cn.length) * jn(Pt());
      return $ > 0n ? Ud($, Pt()) : 0;
    }
    const x = i - ue() - BigInt(cn.length) * jn(Pt());
    return x > 0n ? Ud(x, Pt()) : 0;
  }
  function Ne() {
    if (!Zt() || yt("rootPlay") || i === void 0 || i >= vn + jn(Pt())) return !1;
    const x = Ue();
    return x !== void 0 && x - ce(T(qt())) >= vn + jn(Pt());
  }
  const Oe = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", He = "EMPTY — ADD STX TO PLAY";
  function yn() {
    if (!(e != null && e.here)) return null;
    const x = ($, W) => ({ reason: $, text: W });
    switch (Cr()) {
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
        return At() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", Zt() ? Oe : He);
      case "ready":
        return !nt() || !(s != null && s.session) || s.session.playsLeft < 1 || s.session.expires <= t.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : G ? me() < 1 ? x("out", Zt() ? Oe : He) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const $n = () => {
    var x;
    return !!(s != null && s.address) && Zt() && !!((x = _e()) != null && x.player);
  };
  function Un() {
    return $n() ? { locked: !0, known: !0 } : null;
  }
  const gn = 3 * 6e4, Oo = () => !!_e() && !!t.history && !(s != null && s.linked);
  async function Lr() {
    const x = s.address, $ = _e(), { balance: W, nonce: at } = await t.chain.account(x), zt = await t.history(x, !0);
    if (!zt.ok) return null;
    const it = Xt(), S = tC({ self: x, balance: W, inbound: zt.inbound, outgoing: zt.outgoing, gift: { sender: $.treasury, payer: $.returnTo }, ...it ? { chosen: it } : {} });
    if (!S.ok) return null;
    const L = S.parts.filter((ie) => ie.kind === "deposit"), z = it && L.length ? [...S.parts.filter((ie) => ie.kind !== "deposit"), { to: it, kind: "deposit", amount: L.reduce((ie, le) => ie + le.amount, 0n), newest: Math.max(...L.map((ie) => ie.newest)) }].sort((ie, le) => ie.newest - le.newest) : S.parts, lt = eC(z, dc);
    return { balance: W, nonce: at, parts: z, steps: lt.steps, tooSmall: lt.tooSmall.length };
  }
  const ii = () => St ? { state: "unavailable" } : !ft || t.now() - ft.at > gn || i !== void 0 && i !== ft.balance ? { state: "none" } : ft.plan;
  function Cr() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const x = A();
    if (!tt()) {
      if (!x) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return s ? s.state === "unsupported" ? "unsupported" : s.state === "none" ? "intro" : vt() ? "wrong-wallet" : s.state === "known" ? "locked" : !tt() && s.linked !== x ? "link" : i === void 0 ? "loading" : i > Zo && !s.backedUp ? "over" : i < vn + jn(Pt()) ? Ne() ? "ready" : "fund" : "ready" : "loading";
  }
  const Ja = () => {
    var x, $, W, at, zt;
    return {
      step: Cr(),
      busy: d,
      message: y,
      error: E,
      notice: br(),
      gate: e,
      main: A(),
      mainConnected: !!t.main(),
      standIn: $t(),
      listening: s == null ? void 0 : s.address,
      linked: s == null ? void 0 : s.linked,
      award: Jt(),
      unproven: !!(s != null && s.unproven),
      phrase: !!(s != null && s.hasBackup),
      backedUp: !!(s != null && s.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((it) => it === "over" && (s != null && s.backedUp) ? "ok" : it)(xL(i, Pt())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Zo && !!(s != null && s.backedUp),
      playsLeft: i === void 0 ? 0 : Ud(i, Pt()),
      allowance: i === void 0 ? Zo : Od(i, BigInt(((x = st()) == null ? void 0 : x.amount) ?? "0")),
      session: (s == null ? void 0 : s.session) ?? null,
      payingOn: nt(),
      entries: T(),
      depositTxid: (($ = st()) == null ? void 0 : $.txid) ?? O,
      depositPending: At(),
      arrival: At() ? { since: ((W = st()) == null ? void 0 : W.at) ?? (te == null ? void 0 : te.since) ?? t.now(), graceMs: xu } : null,
      walletOutdated: yt("like"),
      canAnother: !!s && !yt("another"),
      canForget: !!s && !yt("forget"),
      passkeyName: s == null ? void 0 : s.passkeyName,
      hadGift: s != null && s.address && (M == null ? void 0 : M.for) === s.address && M.ok ? !!M.info : null,
      linkedListening: J && J === A() ? N.map((it) => it.listening) : [],
      serverLinked: !!k && C === `${A()}:${s == null ? void 0 : s.address}`,
      stuck: F().length,
      armed: Et,
      queued: cn.length,
      solo: tt(),
      returnTo: (at = Ie()) == null ? void 0 : at.to,
      returnToKind: (zt = Ie()) == null ? void 0 : zt.kind,
      funderState: (() => {
        const it = Re();
        return it ? it.ok ? it.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const it = Re();
        return !!it && it.ok && it.distinct > 1;
      })(),
      walletCannotSolo: tt() && yt("standalone"),
      walletCannotMulti: yt("multi"),
      others: ((s == null ? void 0 : s.others) ?? []).filter((it) => it !== A() && it !== (s == null ? void 0 : s.linked)),
      creditedTo: tt() && (s != null && s.address) && (K == null ? void 0 : K.for) === s.address && K.main ? K.main : void 0,
      createdHere: !!(s != null && s.address) && t.store.get(Mt("created", s.address)) === "1",
      brandNew: !!(s != null && s.address) && i === 0n && (P == null ? void 0 : P.for) === s.address && P.unused,
      gift: (() => {
        const it = _e();
        return it ? { player: it.player, from: it.from, source: it.source, amount: it.amount, ...it.drop !== void 0 ? { drop: it.drop } : {} } : null;
      })(),
      giftPlays: _e() ? me() : 0,
      albumFromMain: Ne(),
      playCost: jn(Pt()),
      giftStop: yn(),
      albumLock: Un(),
      returnPlan: ii(),
      slot: (s == null ? void 0 : s.state) === "unlocked" ? s.slot ?? 0 : 0,
      root: (s == null ? void 0 : s.state) === "unlocked" ? s.root ?? s.address : void 0,
      walletCannotAlbums: yt("slots"),
      likeFunds: (() => {
        var L;
        const it = qt();
        if (!it || (s == null ? void 0 : s.state) !== "unlocked") return null;
        const S = Ue();
        return { address: it, balance: S, low: D(S), album: Zt(), pending: !!ut(it), txid: (L = ut(it)) == null ? void 0 : L.txid, main: A() };
      })()
    };
  }, br = () => H ? H < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Pe = (x, $ = "") => {
    y = x, E = $, t.changed();
  };
  async function xn(x, $) {
    if (!d) {
      d = x, E = "", t.changed();
      try {
        await $();
      } catch (W) {
        const at = W instanceof Error ? W.message : String(W);
        E = /Cancelled in the listening wallet/.test(at) ? "" : at, E || (y = "Not now. Nothing was signed.", Dt = !0);
      } finally {
        d = null, await Br(!0);
      }
    }
  }
  const Wi = () => !!(e != null && e.enabled) && e.here && (tt() || !!A() && e.allowed), Tr = () => Wi() && !vt(), U = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", se = () => {
    if (vt()) throw new Error(U());
  };
  async function ze() {
    if (!Wi()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return o ?? (o = await t.bridge(e.walletOrigin)), o;
  }
  const On = (x) => {
    const $ = A();
    return x.request("listening.status", $ ? { main: $ } : void 0);
  };
  async function ss(x = !1) {
    s != null && s.address && (!x && t.now() - c < 3e4 || (i = await t.chain.balance(s.address), c = t.now(), await Gr(x)));
  }
  async function Gr(x = !1) {
    const $ = qt();
    if (!(!Zt() || !$ || (s == null ? void 0 : s.state) !== "unlocked") && !(!x && (a == null ? void 0 : a.for) === $ && t.now() - a.at < 3e4))
      try {
        a = { for: $, value: await t.chain.balance($), at: t.now() };
      } catch {
      }
  }
  async function Zi(x) {
    if ((J !== x || t.now() - rt >= 6e4) && (N = await t.links(x), J = x, rt = t.now()), (s == null ? void 0 : s.state) !== "unlocked" || s.linked === x) return;
    const $ = `${x}:${s.address}`;
    C === $ && k || (k = N.find((W) => W.listening === s.address) ?? null, C = $);
  }
  async function Qa() {
    const x = s == null ? void 0 : s.address;
    if (!tt() || !x || s != null && s.linked || !t.funder || b || !i || i <= 0n) return;
    const $ = Re(x);
    if ($ != null && $.ok && $.funder) return;
    const W = $ != null && $.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, B - 1), 30 * 6e4);
    if (!(R && R.for === x && t.now() - R.at < W)) {
      b = !0;
      try {
        R = { for: x, res: await t.funder(x), at: t.now() };
      } catch {
        R = { for: x, res: { ok: !1 }, at: t.now() };
      } finally {
        b = !1;
      }
      B = R.res.ok ? 0 : B + 1;
    }
  }
  async function Ji() {
    const x = s == null ? void 0 : s.address;
    if (!(!tt() || !x || s != null && s.linked || !t.mainOf || ot) && !(K && K.for === x && (K.ok || t.now() - K.at < 6e4))) {
      ot = !0;
      try {
        K = { for: x, main: await t.mainOf(x), ok: !0, at: t.now() };
      } catch {
        K = { for: x, main: null, ok: !1, at: t.now() };
      } finally {
        ot = !1;
      }
    }
  }
  async function ai() {
    const x = s == null ? void 0 : s.address;
    if (!(!x || (s == null ? void 0 : s.state) !== "unlocked" || i !== 0n || (P == null ? void 0 : P.for) === x) && t.store.get(Mt("created", x)) !== "1")
      try {
        P = { for: x, unused: await t.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function is() {
    var zt;
    const x = s == null ? void 0 : s.address;
    if (!x) return !1;
    let $, W = !1;
    const at = /* @__PURE__ */ new Map();
    for (const it of Ut())
      try {
        const S = await t.chain.transaction(it.txid);
        if (!S) {
          if (Z.add(it.txid), t.now() - it.created > 15 * 6e4 && !at.has(it.address) && at.set(it.address, await t.chain.confirmedNonce(it.address)), $ = at.get(it.address), $ !== void 0 && $ > BigInt(it.nonce)) {
            V({ ...it, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((it.status === "unknown" || it.status === "signed") && it.raw)
            try {
              await t.chain.broadcast(it.raw, it.txid), V({ ...it, status: "pending" });
            } catch (z) {
              da(z) && V({ ...it, status: "failed", note: z.message, raw: void 0 });
            }
          continue;
        }
        Z.delete(it.txid);
        const L = String(S.tx_status);
        if (L === "success" && S.canonical !== !1 && S.is_unanchored === !1) {
          if (V({ ...it, status: "confirmed", confirmedAt: t.now(), actualFee: String(S.fee_rate ?? it.fee), raw: void 0 }), W = !0, it.kind === "like" && (v = !0, it.status !== "confirmed" && typeof it.liked == "boolean"))
            try {
              (zt = t.likeConfirmed) == null || zt.call(t, it.song, it.liked);
            } catch {
            }
        } else L.startsWith("abort_") || L.startsWith("dropped_") ? V({ ...it, status: "failed", note: L, raw: void 0 }) : it.status !== "pending" && V({ ...it, status: "pending" });
      } catch {
      }
    for (const it of Zt() ? [x, qt()] : [x]) {
      const S = ut(it);
      if (S)
        try {
          const L = await t.chain.transaction(S.txid), z = String((L == null ? void 0 : L.tx_status) ?? "");
          (z === "success" && L.is_unanchored === !1 || z.startsWith("abort_") || z.startsWith("dropped_") || !L && t.now() - S.at > 2 * 36e5) && (Qt(null, it), z === "success" && tn(2e4), c = -1 / 0, a = null, /on its way/i.test(y) && (y = ""));
        } catch {
        }
    }
    return W;
  }
  async function Br(x = !1) {
    var $;
    try {
      const W = A();
      if ((x || !e || r !== W || t.now() - n > 3e5) && (e = await t.config(W), n = t.now(), r = W), !e.enabled || !e.here || !tt() && (!W || !e.allowed)) {
        o && (s != null && s.session) && await o.request("listening.stop").catch(() => {
        }), Et && Le(), t.changed();
        return;
      }
      await ze(), s = await On(o), vt() && s.state === "unlocked" && (Yr(), await o.request("listening.lock").catch(() => {
      }), i = void 0, s = await On(o)), W && e.allowed && await Zi(W), await ss(x), await Qa(), await Ji(), await ai(), await Vt(), await wt(), await is() && await ss(!0), await Gr(), await Qi(), H = 0;
    } catch {
      H++;
    }
    if (Cr() === "locked" ? tc() : Et && Le(), v) {
      v = !1;
      try {
        ($ = t.likesChanged) == null || $.call(t);
      } catch {
      }
    }
    t.changed(), cn.length && !jo && xo();
  }
  async function yo(x) {
    const $ = s == null ? void 0 : s.root;
    if (!$ || s != null && s.slot || !(s != null && s.address) || yt("slots")) return;
    const W = Number(t.store.get(Mt("slot", $)));
    if (!(!Number.isSafeInteger(W) || W < 1))
      try {
        const { balance: at } = await t.chain.account(s.address);
        if (at >= vn + jn(Pt())) return;
        await x.request("listening.openSlot", { slot: W }), s = await On(x), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function mo(x, $) {
    var it;
    se();
    const W = !(s != null && s.address) || nt(s.address), at = s != null && s.linked ? (it = t.nameOf) == null ? void 0 : it.call(t, s.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: W ? as() : void 0, anyPasskey: $, ...A() ? { main: A() } : {}, ...at ? { label: at } : {} }), s = await On(x), W && (nt(s.address) ? await ro() : await x.request("listening.stop")), await yo(x), Pe(W ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const zt = w;
    w = null, zt && t.now() - zt.at < 12e4 && setTimeout(() => void Br(!0).then(() => Ro(zt)), 0);
  }
  function tc() {
    Et || d || Dt || Tt >= 3 || !o || !(s != null && s.address) || (Et = !0, Wt = (async () => {
      try {
        await mo(o, !1), Tt = 0;
      } catch (x) {
        const $ = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test($) ? jt || (Dt = !0, Pe("Not now. Nothing was signed.")) : /did not answer/.test($) ? await (o == null ? void 0 : o.request("listening.cancel").catch(() => {
        })) : (Tt++, E = $);
      } finally {
        Et = !1;
        const x = jt;
        jt = null, x ? await x() : await Br(!0);
      }
    })());
  }
  async function Le(x) {
    Et && (jt = async () => {
    }, await (o == null ? void 0 : o.request("listening.cancel").catch(() => {
    })), await Wt), x && await x(), t.changed();
  }
  const as = () => ({
    fee: Pt().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: Zo.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function ro() {
    if (!(s != null && s.address)) return !1;
    if (G || (G = await t.tabLock(s.address)), !G)
      throw await (o == null ? void 0 : o.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function Do(x, $) {
    const W = s.address, { balance: at, nonce: zt } = $ ?? await t.chain.account(W);
    i = at;
    const it = await o.request("listening.prepareReturn", {
      mode: x.mode,
      balance: at.toString(),
      nonce: zt.toString(),
      fee: dc.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (it.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const S = x.mode === "amount" ? x.amount : x.mode === "all" ? at - dc : at - Zo - dc, L = mi(it.raw);
    if (Dr(L.payload.recipient).value !== x.to || String(L.payload.amount) !== it.amount || S !== void 0 && it.amount !== S.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const z = {
      id: jd(),
      address: W,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: it.recipient,
      amount: it.amount,
      fee: it.fee,
      nonce: zt.toString(),
      created: t.now(),
      status: "signed",
      raw: it.raw,
      txid: it.txid
    };
    t.validate(z), V(z);
    try {
      await t.chain.broadcast(it.raw, it.txid), V({ ...z, status: "pending" });
    } catch (lt) {
      throw V({ ...z, status: "unknown", note: lt.message }), lt;
    }
    return it;
  }
  const ci = td, Xr = dc;
  async function Fo(x, $, W) {
    if ((s == null ? void 0 : s.state) !== "unlocked" || !s.address) throw new Error("Unlock the listening wallet first.");
    if (yt("slots") || yt("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const at = s.slot ?? 0;
    if (x === $ || ![x, $].includes(at) || ![x, $].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const zt = s.root ?? s.address, it = x === 0 ? zt : s.address, S = $ === 0 ? zt : s.address, { balance: L, nonce: z } = await t.chain.account(it);
    if (L < W + Xr + vn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const lt = await o.request("listening.signMove", { from: x, to: $, amount: W.toString(), fee: Xr.toString(), nonce: z.toString(), balance: L.toString() }), ie = mi(lt.raw);
    if (lt.from !== it || lt.to !== S || lt.amount !== W.toString() || Dr(ie.payload.recipient).value !== S || String(ie.payload.amount) !== W.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const le = {
      id: jd(),
      address: it,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: S,
      amount: lt.amount,
      fee: lt.fee,
      nonce: z.toString(),
      created: t.now(),
      status: "signed",
      raw: lt.raw,
      txid: lt.txid
    };
    t.validate(le), V(le);
    try {
      await t.chain.broadcast(lt.raw, lt.txid), V({ ...le, status: "pending" });
    } catch (en) {
      throw V({ ...le, status: "unknown", note: en.message }), en;
    }
    return Qt({ txid: lt.txid, amount: lt.amount, at: t.now() }, S), S === zt && zt !== s.address ? a = null : c = -1 / 0, lt;
  }
  let wo = !1;
  const bo = /* @__PURE__ */ new Map(), Kr = (x) => Mt("float", x);
  async function Qi() {
    if (wo || (s == null ? void 0 : s.state) !== "unlocked" || !Zt() || yt("move") || yt("rootLike") || !s.address) return;
    const x = s.address;
    if (t.store.get(Kr(x)) === "1") return;
    const $ = _e();
    if (!($ != null && $.player) || $.state !== "arrived") return;
    const W = Ue();
    if (W === void 0 || i === void 0) return;
    if (!D(W)) {
      t.store.set(Kr(x), "1");
      return;
    }
    if (ut(qt()) || Dn() || Ut().length || i < ci * 4n + vn + Xr) return;
    const at = bo.get(x);
    if (!(at && (at.n >= 3 || t.now() - at.at < 5 * 6e4))) {
      wo = !0, bo.set(x, { n: ((at == null ? void 0 : at.n) ?? 0) + 1, at: t.now() });
      try {
        await Fo(s.slot ?? 0, 0, ci), t.store.set(Kr(x), "1");
      } catch (zt) {
        console.warn("[radio] likes float not sent yet", zt);
      } finally {
        wo = !1;
      }
    }
  }
  async function Rn(x) {
    if (It().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (yt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const $ = await Lr().catch(() => null);
    if (!$)
      throw ft = null, St = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    St = !1, i = $.balance;
    const W = { balance: $.balance, nonce: $.nonce };
    if (x === "excess") {
      const L = _y($.parts) ?? Xt();
      if (!L) throw new Error("Choose where to send the excess first.");
      await Do({ mode: "excess", to: L, linked: !1 }, W), ft = null, Pe("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const at = $.steps;
    if (!at.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!ft && ft.balance === $.balance && t.now() - ft.at <= gn && ft.steps.length === at.length && ft.steps.every((L, z) => L.to === at[z].to && L.mode === at[z].mode && L.send === at[z].send))) {
      ft = {
        at: t.now(),
        balance: $.balance,
        steps: at,
        parts: $.parts,
        plan: { state: "ready", steps: at.map((L) => ({ to: L.to, kind: L.kind, send: L.send.toString() })), kept: $.tooSmall, excess: _y($.parts) }
      }, Pe(at.length > 1 ? `This goes back in ${at.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const it = at[0], S = it.to ?? Xt();
    if (!S) throw new Error("Choose where to send the rest first.");
    if (it.mode === "amount" && yt("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await Do({ mode: it.mode, to: S, linked: !1, ...it.mode === "amount" ? { amount: it.send } : {} }, W), ft = null, at.length === 1 ? (ht(!1), Pe("Returned ✓ Paying is off.")) : Pe(`Returned ✓ ${at.length - 1} more ${at.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function nr() {
    if (!(s != null && s.unproven)) return;
    const x = await ze();
    await x.request("listening.prove"), s = await On(x);
  }
  const cs = {
    forceRefresh: () => Br(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!t.main() && !(x !== null && !Ar(x))) {
        if (x === $t()) return Br(!0);
        t.store.set(Q, x ?? ""), E = "", y = "", i = void 0, c = -1 / 0, a = null, await Br(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => xn("Check the listening wallet…", async () => {
      const x = await ze();
      if (yt("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((s == null ? void 0 : s.state) !== "unlocked" || (s.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (It().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Yr(), await x.request("listening.forget"), i = void 0, s = await On(x), ht(!1), Pe("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => xn("Waiting for your passkey…", async () => {
      const $ = await ze(), W = !!(x != null && x.another) && !t.main() && !yt("another");
      W && (s == null ? void 0 : s.state) === "unlocked" && await $.request("listening.lock"), await $.request("listening.unlock", { mode: "create", terms: as(), ...t.main() ? { main: t.main() } : {}, ...x != null && x.quick && !t.main() ? { quick: !0 } : {}, ...W ? { another: !0 } : {} }), s = await On($), s.address && t.store.set(Mt("created", s.address), "1"), ht(!0), Pe(tt() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await ro();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      oo = t.now() + ls;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? tn() : te = null, t.changed();
    },
    giftSent: (x, $) => {
      !(s != null && s.address) || st() || (Qt({ txid: x, amount: $.toString(), at: t.now() }), c = -1 / 0, M = null, fe && (fe = { ...fe, at: -1 / 0 }), Pe("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (se(), (s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (yt("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await ze()).request("listening.bindSlot", { slot: x, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, $, W, at) => {
      Qt({ txid: W, amount: at.toString(), at: t.now() }, $), M = null, await cs.openAlbum(x), Pe("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => xn("Opening…", async () => {
      if (se(), (s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (yt("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || u || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((s.slot ?? 0) === x) return;
      Yr(), await o.request("listening.openSlot", { slot: x }), s = await On(o), i = void 0, c = -1 / 0, ft = null, St = !1;
      const $ = s.root;
      $ && x > 0 && t.store.set(Mt("slot", $), String(x)), Pe(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const $ = () => xn("Waiting for your passkey…", async () => mo(await ze(), x));
      return Et ? x ? yt("cancel") ? (Pe("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Le(async () => {
        (Cr() === "locked" || Cr() === "intro") && await $();
      }) : Wt : $();
    },
    link: () => xn("Sign in your wallet…", async () => {
      se();
      const x = t.main();
      if (!x || !(s != null && s.address)) throw new Error("Connect your main wallet first.");
      const $ = (await t.links(x)).find((W) => W.listening === s.address);
      if ($)
        await o.request("listening.link", { main: x, issued: $.issued, mainSignature: $.mainSignature });
      else {
        const W = { main: x, listening: s.address, issued: t.now() }, at = await t.signWithMain(x, yL(W)), zt = await o.request("listening.link", { main: x, issued: W.issued, mainSignature: at });
        await t.saveLink({ ...W, mainSignature: at, listeningSignature: zt.listeningSignature }), rt = -1 / 0;
      }
      Pe("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => s != null && s.unproven ? (await xn("One more passkey check…", nr), !(s != null && s.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      se(), await nr();
      const x = t.main();
      if (!x || !(s != null && s.address)) throw new Error("Connect your main wallet first.");
      if (st()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (We()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await ss(!0);
      const $ = Od(i ?? 0n);
      if ($ <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      O = await t.deposit(x, s.address, $), O && Qt({ txid: O, amount: $.toString(), at: t.now() }), Pe("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      se(), await nr();
      const x = t.main(), $ = qt();
      if (!x || !$) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (ut($)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const W = await t.chain.balance($);
      Zt() ? a = { for: $, value: W, at: t.now() } : (i = W, c = t.now());
      const at = Od(W);
      if (at <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const zt = await t.deposit(x, $, at);
      zt && Qt({ txid: zt, amount: at.toString(), at: t.now() }, $), Pe("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => xn("Adding plays…", async () => {
      if (se(), !Zt()) throw new Error("Open the album you want to add plays to first.");
      if (!Gl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const $ = nC(x, Pt());
      if (h || u || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (Ut().length || st()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Fo(0, s.slot ?? 0, $), Pe("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!Tr()) throw new Error("Connect your wallet first.");
      await ro(), await o.request("listening.approveSession", as()), ht(!0), Pe("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const x of F())
        await t.chain.transaction(x.txid) || V({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Pe("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Yr(), await (o == null ? void 0 : o.request("listening.stop")), ht(!1), Pe("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(s != null && s.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await ze();
      await x.request("listening.backup"), s = await On(x), Pe("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, $) => {
      if ((s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (yt("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await ze()).request("listening.signShelf", { action: x, ...$ ? { release: $ } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, $, W) => {
      if ((s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (yt("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (W.plays && W.plays !== "0" && yt("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await ze()).request("listening.signEdition", { mode: x, content: $, terms: W });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      he = null, await wt(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => xn("Confirm in the listening wallet…", async () => {
      var z, lt, ie, le;
      const $ = ae();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (yt("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (dt($)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || u || g || Ut().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await ro();
      const W = await t.awardNote($, x), { balance: at, nonce: zt } = await t.chain.account($);
      if (at < la) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const S = await (await ze()).request("listening.signAward", {
        cls: W.cls,
        number: W.number,
        plays: W.plays,
        record: W.record,
        signature: W.signature,
        fee: la.toString(),
        nonce: zt.toString(),
        balance: at.toString()
      }), L = mi(S.raw);
      if (S.hero !== $ || S.number !== W.number || ((lt = (z = L.payload) == null ? void 0 : z.functionName) == null ? void 0 : lt.content) !== "claim" || ((le = (ie = L.payload) == null ? void 0 : ie.contractName) == null ? void 0 : le.content) !== DL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(S.raw, S.txid), t.store.set(Jn($), JSON.stringify({ txid: S.txid, at: t.now() })), c = -1 / 0, fe && (fe = { ...fe, at: -1 / 0 }), Pe("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => xn("Confirm in the listening wallet…", async () => {
      var lt, ie, le;
      const $ = ae(), W = Jt();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if ((W == null ? void 0 : W.state) !== "claimed" || W.inscription === void 0) throw new Error("There is no record to send yet.");
      if (W.holds === !1) throw new Error("This record has already been sent.");
      if (W.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (X($)) throw new Error("Your record is already on its way.");
      const at = x.trim();
      if (!Ar(at)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (at === $) throw new Error("That is your player itself. Enter the address to send it to.");
      if (yt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || u || g || Ut().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await ro();
      const { balance: zt, nonce: it } = await t.chain.account($);
      if (zt < la) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const L = await (await ze()).request("listening.signSendRecord", { inscription: W.inscription, recipient: at, fee: la.toString(), nonce: it.toString(), balance: zt.toString() }), z = mi(L.raw);
      if (L.from !== $ || L.recipient !== at || L.inscription !== W.inscription || ((ie = (lt = z.payload) == null ? void 0 : lt.functionName) == null ? void 0 : ie.content) !== "transfer" || Dr((le = z.payload.functionArgs) == null ? void 0 : le[2]).value !== at)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(L.raw, L.txid), t.store.set(I($), JSON.stringify({ txid: L.txid, at: t.now() })), c = -1 / 0, fe && (fe = { ...fe, at: -1 / 0 }), Pe("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, $) => xn("Confirm in the listening wallet…", async () => {
      var ie, le, en, nn;
      const W = ae();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !W) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (q(W)[String(x)]) throw new Error("That is already on its way.");
      const at = String($ ?? "").trim();
      if (!Ar(at)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (at === W) throw new Error("That is your player itself. Enter the address to send it to.");
      if (yt("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || u || g || Ut().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await ro();
      const { balance: zt, nonce: it } = await t.chain.account(W);
      if (zt < la) throw new Error("Your player needs a little STX for the network fee.");
      const L = await (await ze()).request("listening.signSendRecord", { inscription: x, recipient: at, fee: la.toString(), nonce: it.toString(), balance: zt.toString() }), z = mi(L.raw);
      if (L.from !== W || L.recipient !== at || L.inscription !== x || ((le = (ie = z.payload) == null ? void 0 : ie.functionName) == null ? void 0 : le.content) !== "transfer" || Dr((en = z.payload.functionArgs) == null ? void 0 : en[0]).value !== String(x) || Dr((nn = z.payload.functionArgs) == null ? void 0 : nn[2]).value !== at)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(L.raw, L.txid), t.store.set(et(W), JSON.stringify({ ...q(W), [String(x)]: { txid: L.txid, at: t.now(), to: at } }));
      const lt = Jt();
      (lt == null ? void 0 : lt.state) === "claimed" && lt.inscription === x && (t.store.set(I(W), JSON.stringify({ txid: L.txid, at: t.now() })), fe && (fe = { ...fe, at: -1 / 0 })), c = -1 / 0, Pe(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = ae();
      return x ? q(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, $, W = {}) => {
      var it;
      const at = ae();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !at) throw new Error("Unlock your player first.");
      if (yt("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const zt = String($ ?? "").trim();
      if (!Ar(zt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (zt === at) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        const L = await (await ze()).request("listening.signGive", { release: x, to: zt, ...W });
        if (((it = L == null ? void 0 : L.request) == null ? void 0 : it.release) !== x || L.request.to !== zt || L.request.from !== at) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return L;
      } finally {
        d = null, t.changed();
      }
    },
    lock: () => xn("Locking…", async () => {
      Yr(), await (o == null ? void 0 : o.request("listening.lock")), i = void 0, Pe("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const $ = String(x ?? "").trim();
      if (!(s != null && s.address)) return Pe("", "Unlock the listening wallet first.");
      if (!Ar($)) return Pe("", "Enter a standard mainnet address (it starts with SP).");
      if ($ === s.address) return Pe("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(Rt(s.address), $), Pe("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      s != null && s.address && t.store.set(Rt(s.address), ""), t.changed();
    },
    returnFunds: (x) => xn("Check the return in the listening wallet…", async () => {
      if (!Tr()) throw new Error("Connect your wallet first.");
      if (!(s != null && s.address)) throw new Error("Unlock the listening wallet first.");
      if (Oo()) return Rn(x);
      const $ = Ie();
      if (!$) throw new Error(tt() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if ($.kind !== "linked" && yt("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (It().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await Do({ mode: x, to: $.to, linked: $.kind === "linked" }), x === "all" && ht(!1), Pe(x === "all" ? $.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, cn = [], ta = 10, ls = 30 * 6e4;
  let jo = !1, oo = 0;
  const qr = (x) => t.now() < oo && (x === "intro" || x === "locked" || x === "link" || x === "fund" && At()), Dn = () => h || !!d || u || g, Yr = () => {
    cn.length && (cn.length = 0, t.changed());
  };
  async function us(x) {
    if (!cn.some(($) => $.id === x.id) && !T().some(($) => $.id === x.id) && (cn.push({ ...x, at: t.now() }), cn.length > ta && cn.shift()), Dn() || It().length) {
      const $ = cn.length;
      y = `Queued ${$ === 1 ? "this song" : $ + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await xo();
  }
  async function xo() {
    if (!jo) {
      jo = !0;
      try {
        for (; cn.length; ) {
          for (; cn.length && t.now() - cn[0].at > ls; ) cn.shift();
          if (!cn.length || Dn() || await ea(cn[0]) === "wait") return;
          cn.shift();
        }
      } finally {
        jo = !1, t.changed();
      }
    }
  }
  async function ea(x) {
    var $;
    h = !0;
    try {
      await Br();
      const W = Cr();
      if (W === "loading" || qr(W)) return "wait";
      if (W !== "ready" || !nt() || !(s != null && s.session) || s.session.playsLeft < 1 || !G) return "done";
      const at = Ne();
      if (at ? T(qt()).some((le) => ua.includes(le.status)) : It().length) return "wait";
      _ || (await t.chain.verify(), _ = !0);
      const zt = at ? qt() : s.address, { balance: it, nonce: S } = await t.chain.account(zt);
      at ? a = { for: zt, value: it, at: t.now() } : (i = it, c = t.now());
      const L = await t.chain.owner(Fd, x.song);
      if (L === zt || L === s.address || L === A()) return "done";
      const z = await o.request("listening.signPlay", {
        core: Fd,
        song: x.song,
        receipt: x.id,
        fee: Pt().toString(),
        nonce: S.toString(),
        balance: it.toString(),
        ...at ? { from: "root" } : {}
      }), lt = {
        id: x.id,
        address: zt,
        kind: "play",
        core: Fd,
        song: x.song,
        recipient: L,
        amount: "50",
        fee: Pt().toString(),
        nonce: S.toString(),
        created: t.now(),
        status: "signed",
        raw: z.raw,
        txid: z.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(lt), V(lt);
      const ie = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await t.chain.broadcast(z.raw, z.txid), V({ ...lt, status: "pending" }), y = `♪ Paid ${ie}${at ? " from your main credits" : ""}`, E = "";
      } catch (le) {
        V({ ...lt, status: da(le) ? "failed" : "unknown", note: le.message, ...da(le) ? { raw: void 0 } : {} }), E = le.message;
      }
      return s = await On(o), "done";
    } catch (W) {
      const at = W instanceof Error ? W.message : "payment unavailable";
      return ($ = _e()) != null && $.player ? (y = "Payment is taking a moment: " + at, "wait") : (y = "This song played free: " + at, "done");
    } finally {
      h = !1, t.changed();
    }
  }
  function rr(x) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Cr()) || yt("like") ? !1 : (Ro(x), !0);
  }
  async function Ro(x) {
    const $ = x.title ? `“${x.title}”` : `song #${x.song}`, W = (nn) => {
      var ds;
      E = nn, y = "";
      try {
        (ds = t.likeFailed) == null || ds.call(t, x.song);
      } catch {
      }
      t.changed();
    }, at = Zt(), zt = Cr(), it = A(), S = at && (zt === "fund" || zt === "over") ? "ready" : zt, L = tt() ? qt() : it;
    if (S === "locked") {
      w = { ...x, at: t.now() }, Pe(`Unlock to like ${$}. It sends straight after.`);
      return;
    }
    if (S === "wrong-wallet") return W(U());
    if (S === "link") return W("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (tt() && yt("standalone")) return W("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (S === "fund") return W("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (S === "over") return W("Return the excess first: the listening wallet holds more than 1 STX.");
    if (at) {
      await Gr(!0);
      const nn = Ue();
      if (D(nn))
        return t.changed(), W(Su);
    }
    if (S !== "ready" || !L) return W("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(s != null && s.session)) return W("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!G) return W("Pay-per-play is running in another tab. Like from that tab.");
    const z = T(qt()).find((nn) => nn.kind === "like" && nn.song === x.song);
    if (z && ua.includes(z.status))
      return W(`Your last like for ${$} is still on its way. It can change again once it confirms.`);
    if (u) return W("One like at a time: your last one is still being sent.");
    if ((z == null ? void 0 : z.status) === "confirmed" && t.now() - (z.confirmedAt ?? 0) < oC)
      return W(`Your like for ${$} has only just confirmed. Try again in a moment.`);
    let lt;
    g = !0;
    try {
      lt = t.likeState ? (await t.likeState(L, x.song)).by : x.likedBy ?? [];
    } catch {
      lt = x.likedBy;
    } finally {
      g = !1;
    }
    if (!lt) return W(`Could not check ${$} right now. Try the heart again.`);
    const ie = qt(), en = ((z == null ? void 0 : z.status) === "confirmed" && typeof z.liked == "boolean" && t.now() - (z.confirmedAt ?? z.created) < 5 * 6e4 ? z.liked : void 0) ?? lt.includes(ie);
    if (!en && lt.some((nn) => nn !== ie)) return W(tt() ? `${$} was liked from another wallet of yours. Unlike it there.` : `${$} was liked from your main wallet${lt.includes(it) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await na({ song: x.song, liked: !en, title: x.title, artist: x.artist });
  }
  async function na(x) {
    var at, zt, it;
    if (u) {
      Pe("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const $ = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, W = t.wait ?? ((S) => new Promise((L) => setTimeout(L, S)));
    try {
      Pe(`${x.liked ? "Liking" : "Unliking"} ${$}…`);
      const S = t.now() + 12e4;
      for (; h || (Zt() ? T(qt()).some((en) => ua.includes(en.status)) : It().length); ) {
        if (t.now() > S) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await W(5e3), await Br(!0);
      }
      if (!Zt() && Cr() !== "ready" || (s == null ? void 0 : s.state) !== "unlocked" || !s.session) throw new Error("Paying stopped before the like was sent.");
      const L = qt(), { balance: z, nonce: lt } = await t.chain.account(L);
      if (Zt() ? a = { for: L, value: z, at: t.now() } : (i = z, c = t.now()), D(z)) throw new Error(Su);
      const ie = await o.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: Ze().toString(),
        nonce: lt.toString(),
        balance: z.toString()
      }), le = {
        id: jd(),
        address: L,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: Ze().toString(),
        nonce: lt.toString(),
        created: t.now(),
        status: "signed",
        raw: ie.raw,
        txid: ie.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(le), V(le);
      try {
        await t.chain.broadcast(ie.raw, ie.txid), V({ ...le, status: "pending" }), y = `${x.liked ? "♥ Liked" : "Unliked"} ${$}`, E = "";
        try {
          (at = t.likeSent) == null || at.call(t, x.song, x.liked);
        } catch {
        }
      } catch (en) {
        if (V({ ...le, status: da(en) ? "failed" : "unknown", note: en.message, ...da(en) ? { raw: void 0 } : {} }), E = en.message, da(en)) try {
          (zt = t.likeFailed) == null || zt.call(t, x.song);
        } catch {
        }
      }
      s = await On(o);
    } catch (S) {
      E = "Like not sent: " + (S instanceof Error ? S.message : "the listening wallet is unavailable");
      try {
        (it = t.likeFailed) == null || it.call(t, x.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), xo();
    }
  }
  return { snapshot: Ja, refresh: Br, onListened: us, heart: rr, toggleLike: Ro, ...cs };
}
const E2 = ["Connect", "Passkey", "Link & fund", "Listen"], $2 = ["Passkey", "Add 1 STX", "Listen"], fh = (t) => t ? $2 : E2;
function iC(t) {
  if (t.solo) return aC(t);
  const e = E2.length, n = (r, o, s = !1) => ({ at: r, blocked: s, caption: r >= e ? o : `Step ${r + 1} of ${e} · ${o}` });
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
      const r = t.entries.filter((o) => o.kind === "play");
      return r.some((o) => o.status === "confirmed") ? n(e, "Paid plays are taking place") : r.some((o) => ["signed", "pending", "unknown"].includes(o.status)) ? n(3, "first paid play sent, confirming") : n(3, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function aC(t) {
  const e = $2.length, n = (r, o, s = !1) => ({ at: r, blocked: s, caption: r >= e ? o : `Step ${r + 1} of ${e} · ${o}` });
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
      const r = t.entries.filter((o) => o.kind === "play");
      return r.some((o) => o.status === "confirmed") ? n(e, "Paid plays are taking place") : r.some((o) => ["signed", "pending", "unknown"].includes(o.status)) ? n(2, "first paid play sent, confirming") : n(2, "listen to a song for 30 seconds");
    }
    default:
      return null;
  }
}
function cC(t, e) {
  return !e || e.at >= fh(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const lC = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function uC(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !lC(r.id)));
}
const dC = {}, fC = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, hC = (t) => {
  const e = dC;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, pC = (t) => `/hiro/${t}`, gC = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, yC = (t) => {
  const e = hC(t);
  if (e)
    return [gC(e)];
  const n = fC[t];
  return typeof window < "u" ? [`${window.location.origin}${pC(t)}`, ...n.filter((o) => !o.includes("hiro.so"))] : n;
}, mC = {}, Py = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, wC = "xtrata.log.enabled", bC = "xtrata.log.level", xC = "xtrata.log.tags", SC = "xtrata.log.dedupe", Ll = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, vC = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, kC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, AC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, EC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, $C = () => {
  const t = mC ?? {}, e = Ll(wC) ?? t.VITE_LOG_ENABLED, n = Ll(bC) ?? t.VITE_LOG_LEVEL, r = Ll(xC) ?? t.VITE_LOG_TAGS, o = Ll(SC) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: vC(e),
    level: kC(n) ?? "warn",
    tags: EC(r),
    dedupe: AC(o)
  };
}, IC = (t, e, n) => !t.enabled || Py[n] < Py[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), LC = (t, e, n, r) => {
  const o = $C();
  if (!IC(o, e, t) || TC(o.dedupe))
    return;
  const s = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(s, r) : i(s);
}, CC = /* @__PURE__ */ new Set();
let Hy = null;
const TC = (t, e, n, r, o) => (Hy !== t && (CC.clear(), Hy = t), !1), BC = (t, e, n) => LC("debug", t, e, n), NC = {}, MC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, _C = (t) => {
  const e = NC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : MC[t];
}, PC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, HC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return PC.test(n) ? n : null;
}, UC = (t) => t.replace(/\/+$/, ""), OC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), Uy = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.startsWith("0x") ? t.slice(2) : t;
  if (!e || e.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(e))
    return null;
  let n = "";
  for (let r = 0; r < e.length; r += 2) {
    const o = Number.parseInt(e.slice(r, r + 2), 16);
    if (o < 32 || o > 126)
      return null;
    n += String.fromCharCode(o);
  }
  return n;
}, fa = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, DC = (t) => {
  var a, d;
  let e;
  try {
    e = Dr(eI(t));
  } catch {
    return null;
  }
  const n = fa(e);
  if (!n || n.success === !1)
    return null;
  const r = fa(n.value), o = fa(r == null ? void 0 : r.value), s = fa(o == null ? void 0 : o.value);
  if (!s)
    return null;
  const i = Uy((a = fa(s.name)) == null ? void 0 : a.value), c = Uy((d = fa(s.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : HC(`${i}.${c}`);
}, FC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${UC(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, o = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [W1(B1(t.address))]
    }),
    signal: t.signal
  });
  if (!o.ok)
    throw new Error(`BNS primary lookup failed (${o.status})`);
  const s = await o.json();
  return !(s != null && s.okay) || typeof s.result != "string" ? null : DC(s.result);
}, jC = async (t) => {
  const e = t.address.trim();
  if (!Ea(e))
    return null;
  const n = _C(t.network);
  if (!n)
    return null;
  let r = null;
  for (const o of yC(t.network))
    try {
      return await FC({
        baseUrl: o,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (s) {
      r = s;
    }
  return BC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: OC(r)
  }), null;
};
function RC(t, e, n = {}) {
  const r = n.retryAfterMs ?? 3e4, o = n.now ?? Date.now, s = /* @__PURE__ */ new Map(), i = (c, a) => {
    a.pending = !0, a.failedAt = void 0, Promise.resolve().then(() => t(c)).then((d) => {
      a.pending = !1, d && (a.name = d, e());
    }).catch(() => {
      a.pending = !1, a.failedAt = o();
    });
  };
  return {
    get(c) {
      if (!c) return null;
      let a = s.get(c);
      return a ? !a.pending && a.name === null && a.failedAt !== void 0 && o() - a.failedAt >= r && i(c, a) : (a = { name: null, pending: !1 }, s.set(c, a), i(c, a)), a.name;
    }
  };
}
const Oy = Object.freeze({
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
}), Dy = Object.freeze({ 139: "melophonic" });
function Fy(t, e = "") {
  const n = String(t);
  return Object.hasOwn(Oy, n) ? Oy[n] : Object.hasOwn(Dy, n) ? Dy[n] : e;
}
const jy = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Ry(t, e = "") {
  return Object.hasOwn(jy, String(t)) ? jy[String(t)] : e;
}
const wc = vL, zC = "Create a prefunded Xtrata radio gift batch", VC = (t) => ({
  domain: $r({ name: Xe(Bp), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({
    purpose: Xe(zC),
    creator: Xe(t.creator),
    count: Gn(t.count),
    amount: Gn(BigInt(t.amount)),
    label: Xe(t.label),
    issued: Gn(t.issued),
    ...t.player ? { player: Xe(t.player) } : {}
  })
}), I2 = (t, e, n = no) => vn + BigInt(t) * jn(n) + (e ? td : 0n), GC = (t, e = no) => Number((Tp - vn - (t ? td : 0n)) / jn(e)), L2 = (t, e) => BigInt(t) * (e + wu);
function XC(t, e, n, r = no) {
  const o = n ? td : 0n, s = e > vn + o ? e - vn - o : 0n, i = Number(s / jn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * mu,
    fees: BigInt(i) * r,
    reserve: vn,
    float: o,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: wu,
    perCopy: e + wu,
    total: L2(t, e)
  };
}
const KC = (t) => t >= p2 && t <= Tp, qC = 90, zy = [30, 90], YC = "Extend my prefunded Xtrata radio gift batches; no spending permission", WC = (t) => ({
  domain: $r({ name: Xe(Bp), version: Xe("1"), "chain-id": Gn(1) }),
  message: $r({ purpose: Xe(YC), creator: Xe(t.creator), batch: Xe(t.batch), days: Gn(t.days), issued: Gn(t.issued) })
}), Ic = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Cl = (t) => typeof t == "string" && Ic.some((e) => e.id === t), Ai = (t) => Ic.find((e) => e.id === t), ZC = (t) => Ic.find((e) => t >= e.min) ?? Ic[Ic.length - 1];
function JC(t, e = no) {
  return ZC(t <= vn ? 0 : Number((t - vn) / jn(e)));
}
const C2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], QC = "1000 Players";
function Np(t = wc) {
  const e = [];
  for (const n of C2) {
    const r = I2(n.plays, !1);
    for (let o = n.count; o > 0; o -= t) {
      const s = Math.min(o, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: s, label: `${QC} ${String(i).padStart(2, "0")}`, amount: r, deposit: L2(s, r) });
    }
  }
  return e;
}
const Mp = (t = Np()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: C2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), tT = 23 * 36e5, Vy = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function eT(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < tT ? "unpaid" : "todo";
}
function nT(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: eT(a, n) })).filter((a) => a.state !== "todo").sort((a, d) => Vy(d.state) - Vy(a.state) || d.b.at - a.b.at), o = r[0];
  if (!o) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const s = (c = o.b.view) == null ? void 0 : c.copies, i = o.state === "live" ? `live · all ${t.count} waiting to be claimed` : o.state === "touched" ? `live, but only ${(s == null ? void 0 : s.waiting) ?? 0} of ${t.count} still waiting (${(s == null ? void 0 : s.claimed) ?? 0} claimed)` : o.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: o.state, batch: o.b, extras: r.length - 1, detail: o.b.error ? `${i} (${o.b.error})` : i };
}
function Gy(t, e, n = Np()) {
  var d;
  const r = n.map((h) => nT(h, t, e)), o = [];
  for (const h of r)
    h.extras && o.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && o.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const s = r.every((h) => h.state === "live"), i = s ? r.flatMap((h) => h.batch.codes) : [], c = Mp(n).players;
  s && new Set(i).size !== c && o.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = s && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: a, codes: a ? i : [], problems: o };
}
function rT(t, e = Np()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Mp(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const o = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), s = r.tiers.map((d) => {
    var u;
    const h = (u = n.tiers) == null ? void 0 : u.find((g) => g.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = s.map((d) => `${d.got} ${Ai(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), a = n.total === r.players && o === 0 && !!n.tiers && s.every((d) => d.got === d.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${o ? `, ${o} no longer available` : ""}.` };
}
const Xy = 1800, Rd = /* @__PURE__ */ new Map();
async function T2(t) {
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
function oT(t, e, n, r, o) {
  const s = document.createElement("button");
  return s.type = "button", s.className = r, s.dataset.feedback = t, (() => {
    const c = Rd.get(t), a = !!c && c.until > Date.now();
    s.textContent = a ? c.label : e, s.classList.toggle("is-done", a && c.ok), s.classList.toggle("is-failed", a && !c.ok);
  })(), s.onclick = async () => {
    const c = await n();
    if (c) {
      Rd.set(t, { ...c, until: Date.now() + Xy });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === t && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Rd.delete(t), o();
      }, Xy + 50);
    }
  }, s;
}
const Or = (t, e, n, r, o) => oT(t, e, async () => await T2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, o);
function vu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const fi = "xtrata.radio.gift.incoming.v1", Ky = (t) => "xtrata.radio.gift.mine.v1:" + t, qy = (t) => "xtrata.radio.gift.batches.v1:" + t, Nt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, In = (t, e, n = "") => {
  const r = Nt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, hc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, vr = (t) => ao(t).replace(/\.?0+$/, "");
function sT(t) {
  let e = null;
  const n = (I) => [5e3, 1e4, 2e4, 3e4][I] ?? 6e4, r = (() => {
    try {
      const I = new URL(location.href), X = new URLSearchParams(I.hash.slice(1)).get("gift") ?? I.searchParams.get("gift");
      return X !== null && (I.searchParams.delete("gift"), history.replaceState(null, "", I.pathname + (I.search || ""))), Ly(X) ? X : null;
    } catch {
      return null;
    }
  })(), o = (() => {
    try {
      const I = JSON.parse(t.store.get(fi) || "null");
      return Ly(I == null ? void 0 : I.code) ? I.code : null;
    } catch {
      return null;
    }
  })(), s = r ?? o;
  if (s) {
    e = { code: s }, t.store.set(fi, JSON.stringify({ code: s, at: t.now() }));
    let I = 0;
    const X = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: s }), signal: AbortSignal.timeout(15e3) }).then(async (et) => {
      const q = await et.json().catch(() => ({}));
      if (et.status === 404) {
        t.store.set(fi, null), e = { ...e, error: (q == null ? void 0 : q.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!et.ok) throw new Error("busy");
      const dt = q;
      e = { ...e, view: dt, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(dt.status) && t.store.set(fi, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void X(), n(I++)));
    });
    X();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const I = e == null ? void 0 : e.view;
    return !(I != null && I.player) || !i() ? null : { player: I.player, from: u(I), plays: fc(BigInt(I.amount)) };
  }, a = () => {
    const I = e == null ? void 0 : e.view;
    return !I || I.player || !i() ? null : { plays: fc(BigInt(I.amount)), from: I.from ? t.who(I.from) : null };
  }, d = () => {
    const I = e == null ? void 0 : e.code;
    if (!I) return [];
    const X = `${location.origin}${location.pathname}#gift=${I}`;
    return [Or("gift-pass-on", "Copy the link to pass on", () => X, "primary", t.changed)];
  }, h = () => {
    e = null, t.store.set(fi, null), t.changed();
  }, u = (I) => I.from ? t.who(I.from) : I.label ? `Xtrata Radio · ${I.label}` : "Xtrata Radio";
  let g = {};
  const w = (I) => {
    if (g.box) return g.box;
    const X = Nt("div", "", "ppp-gift-check");
    g.box = X;
    const et = () => {
      const q = window.turnstile;
      !q || g.rendered || (g.rendered = !0, q.render(X, { sitekey: I, callback: (dt) => {
        g.token = dt, t.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) et();
    else {
      const q = document.createElement("script");
      q.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", q.async = !0, q.onload = et, document.head.append(q);
    }
    return X;
  }, v = (I) => {
    queueMicrotask(() => void I());
  };
  let y;
  async function E(I) {
    var q, dt, wt, Jt, Vt, ce, ue, me, Ne;
    if (!e || e.claiming || !I.listening) return;
    const X = !!((q = e.view) != null && q.player);
    if (X && !I.root) return;
    e.claiming = !0, e.error = void 0, (dt = t.claiming) == null || dt.call(t, !0), t.changed();
    const et = async (Oe) => {
      const He = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: g.token, ...Oe })
      });
      return { res: He, r: await He.json().catch(() => ({})) };
    };
    try {
      let Oe = 0, He = I.listening, yn;
      if (X) {
        const gn = Number((wt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(I.root))) == null ? void 0 : wt.next);
        if (!Number.isSafeInteger(gn) || gn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Oe = gn;
        for (let Oo = 0; ; Oo++) {
          const Lr = await t.album.bind(Oe);
          if (He = Lr.address, yn = await et({ wallet: He, binding: Lr }), yn.res.status === 409 && /just taken/.test(((Jt = yn.r) == null ? void 0 : Jt.error) || "") && Oo < 5) {
            Oe += 1;
            continue;
          }
          break;
        }
      } else yn = await et({ wallet: He });
      const { res: $n, r: Un } = yn;
      if ($n.status === 503 && /sending another gift/.test((Un == null ? void 0 : Un.error) || "")) {
        e.waiting = !0, (Vt = t.claiming) == null || Vt.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!$n.ok) {
        const gn = String((Un == null ? void 0 : Un.error) || "");
        if ($n.status === 404 || $n.status === 410 || $n.status === 409 && /already had a gift|brand-new|already have this album/.test(gn))
          throw t.store.set(fi, null), new Error(gn || "This gift cannot be opened.");
        if ($n.status === 429 || $n.status === 403 || $n.status === 400 && !/wallet number/i.test(gn)) throw new Error(gn || `Could not open the gift (${$n.status}).`);
        const Lr = /topping up/.test(gn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(gn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(gn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Lr), { retry: !0, slow: /topping up|not paid for yet/.test(gn) });
      }
      e.done = !0, t.store.set(fi, null), X ? await t.album.arrived(Oe, He, Un.txid, BigInt(Un.amount)) : t.giftSent(Un.txid, BigInt(Un.amount));
    } catch (Oe) {
      const He = Oe, yn = He.name === "TypeError" || He.name === "AbortError" || He.name === "TimeoutError" || /wallet number/i.test(He.message);
      if (He.retry || yn) {
        const $n = e.tries ?? 0;
        e.tries = $n + 1, e.retry = { text: He.retry ? He.message : "Still sending your gift… the network is slow, trying again." }, (ce = t.claiming) == null || ce.call(t, !0), clearTimeout(y), y = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, He.slow ? 6e4 : n($n));
      } else
        e.error = He.message, (ue = t.claiming) == null || ue.call(t, !1);
      g.token = void 0;
      try {
        (Ne = (me = window.turnstile) == null ? void 0 : me.reset) == null || Ne.call(me, g.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let H = null;
  function O(I) {
    if (!I.listening || !I.depositPending || I.step !== "fund")
      return H = null, [];
    if (!H || H.wallet !== I.listening || t.now() - H.at > 3e4) {
      const et = I.listening;
      H = { ...(H == null ? void 0 : H.wallet) === et ? H : {}, wallet: et, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(et)).then((q) => {
        var dt, wt;
        (H == null ? void 0 : H.wallet) === et && (H.state = (dt = q == null ? void 0 : q.gift) == null ? void 0 : dt.state, H.problem = ((wt = q == null ? void 0 : q.gift) == null ? void 0 : wt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(H.state === "sending" && H.problem)) return [];
    const X = Nt("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return X.title = `Network reply: ${H.problem}`, [X];
  }
  function k(I, X, et = !1) {
    var ce, ue;
    const q = X.player, dt = BigInt(X.amount), wt = et ? [] : [Nt("p", `🎁 ${u(X)} sent you “${q.title}”${q.subtitle ? ` by ${q.subtitle}` : ""}: ${Er(q).length} ${Er(q).length === 1 ? "song" : "songs"} and ${fc(dt).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!I.root && ["fund", "ready", "over", "link"].includes(I.step))) {
      if (et) return wt;
      if (wt.push(Nt("p", I.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : I.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), I.step === "intro") {
        const me = document.createElement("details");
        me.className = "ppp-how";
        const Ne = document.createElement("summary");
        Ne.textContent = "How does this work?", me.append(Ne, Nt("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), wt.push(me);
      }
      return wt;
    }
    if (I.walletCannotAlbums)
      return wt.push(Nt("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), wt;
    const Vt = (ue = (ce = I.gate) == null ? void 0 : ce.gifts) == null ? void 0 : ue.turnstileSiteKey;
    return Vt && !g.token ? wt.push(Nt("p", "One quick check and it is yours:", "ppp-mute"), w(Vt)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(I)), wt.push(...C(I, "Sending your album…")), wt;
  }
  function C(I, X) {
    const et = [];
    return e.claiming || e.waiting ? et.push(Nt("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : X, "ppp-cyan")) : e.retry && et.push(Nt("p", e.retry.text, "ppp-warn"), In("Try now", () => {
      clearTimeout(y), e.retry = void 0, E(I);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? et.push(Nt("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), In("Forget this gift link here", h, "quiet")) : e.error && et.push(Nt("p", e.error, "ppp-bad"), In("Try again", () => {
      e.error = void 0, E(I);
    })), et;
  }
  const N = (I) => {
    var X;
    return !!e && !e.done && !e.error && i() && !!I.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !I.linked && !I.creditedTo && (I.createdHere || I.brandNew || !!((X = e.view) != null && X.player)) && (I.balance ?? 0n) === 0n && !I.entries.length);
  };
  function J(I, X = {}) {
    var He, yn, $n, Un;
    const et = O(I);
    if (!e || ["off", "elsewhere"].includes(I.step)) return et;
    const q = e.view;
    if (e.error && !q) return [Nt("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!q) return [Nt("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return et;
    if (q.status === "claimed" || q.status === "claiming") return [Nt("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(q.status)) return [Nt("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (q.status === "pending-deposit") return [Nt("p", `🎁 ${u(q)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (q.player) return [...k(I, q, !!X.bare), ...et];
    const dt = !!I.listening && (!(I.createdHere || I.brandNew) || !!I.linked || !!I.creditedTo || (I.balance ?? 0n) > 0n || I.entries.length > 0), wt = dt ? ((He = t.claimNew) == null ? void 0 : He.call(t, I)) ?? null : null, Jt = wt ? ((yn = t.replaceOld) == null ? void 0 : yn.call(t, I)) ?? null : null;
    if (wt && Jt)
      return [
        Nt("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        In("Replace my old player", Jt, "primary"),
        In("Keep both players", wt, "quiet"),
        In("Not now", h, "quiet")
      ];
    if (wt)
      return [
        Nt("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        In("Claim it as a new player", wt, "primary"),
        In("Not now", h, "quiet")
      ];
    if (dt)
      return [Nt("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), In("Forget this gift link here", h, "quiet")];
    const Vt = BigInt(q.amount), ce = fc(Vt).toLocaleString(), ue = Nt(
      "p",
      `🎁 ${u(q)} sent you ${vr(Vt)} STX of on-chain music: about ${ce} paid plays.`,
      "ppp-gift"
    ), me = X.bare ? [] : [ue], Ne = !!I.listening && (I.createdHere || I.brandNew) && !I.linked && !I.creditedTo && I.step === "fund" && (I.balance ?? 1n) === 0n && !I.depositPending && !I.entries.length, Oe = (Un = ($n = I.gate) == null ? void 0 : $n.gifts) == null ? void 0 : Un.turnstileSiteKey;
    return Ne ? (Oe && !g.token ? me.push(Nt("p", "One quick check and it is yours:", "ppp-mute"), w(Oe)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(I)), me.push(...C(I, "Sending your gift…"))) : I.step === "intro" ? X.bare || me.push(Nt("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : I.listening && I.linked ? me.push(Nt("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), In("Forget this gift link here", h, "quiet")) : I.listening && (I.balance ?? 0n) > 0n && me.push(Nt("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), In("Forget this gift link here", h, "quiet")), me;
  }
  async function rt(I, X, et) {
    var q;
    try {
      const dt = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(I));
      if ((q = dt == null ? void 0 : dt.gift) != null && q.returnTo) return { ok: !0, funder: dt.gift.returnTo, txId: dt.gift.txid ?? void 0, amount: dt.gift.amount, distinct: 1 };
    } catch {
      if (et) return { ok: !1 };
    }
    return X();
  }
  const Z = Nt("div", "", "ppp-gift-fold");
  let R = 250000n, b = "", B = "";
  const K = (I) => {
    try {
      const X = JSON.parse(t.store.get(Ky(I)) || "[]");
      return Array.isArray(X) ? X : [];
    } catch {
      return [];
    }
  }, P = (I, X) => t.store.set(Ky(I), JSON.stringify(X.slice(0, 50)));
  async function ot(I) {
    const X = K(I);
    for (const et of X)
      if (!(et.view && ["claimed", "refunded", "expired"].includes(et.view.status)))
        try {
          et.view = !et.view || et.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: et.id, ...et.txid ? { txid: et.txid } : {} }) }) : await t.json("/radio/gift?id=" + et.id), et.error = void 0;
        } catch (q) {
          et.error = q.message;
        }
    P(I, X), t.changed();
  }
  async function M(I) {
    if (b) return;
    b = "Starting your gift…", B = "", t.changed();
    let X = null;
    try {
      X = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: I, amount: R.toString() }) });
      const et = K(I);
      et.unshift({ id: X.id, code: X.code, amount: R.toString(), at: t.now() }), P(I, et), b = "Approve the gift in your wallet…", t.changed();
      const q = await t.pay(I, X.depositTo, BigInt(X.deposit), X.memo), dt = K(I), wt = dt.find((Jt) => Jt.id === X.id);
      wt && (wt.txid = q, wt.view = { status: "pending-deposit", amount: R.toString(), source: "friend", from: I, label: "", expires: 0 }), P(I, dt), B = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ot(I);
    } catch (et) {
      B = et.message || "Not sent.";
    } finally {
      b = "", t.changed();
    }
  }
  const ct = (I) => "xtrata.radio.gift.players.v1:" + I, ft = (I) => {
    try {
      const X = JSON.parse(t.store.get(ct(I)) || "[]");
      return Array.isArray(X) ? X.filter((et) => et && /^[0-9a-f]{16}$/.test(et.id)) : [];
    } catch {
      return [];
    }
  };
  async function St(I, X) {
    var et;
    if (!b) {
      b = "Checking the player…", B = "", t.changed();
      try {
        const q = X.tracks.split(/[\s,]+/).filter(Boolean).map((me) => Number(me.replace(/^#/, ""))), dt = (X.explicit ?? "").split(/[\s,]+/).map((me) => me.replace(/^#/, "")).filter(Boolean).map(Number), wt = g2({ title: X.title.trim(), subtitle: X.subtitle.trim(), tracks: q, cover: (et = X.cover) != null && et.trim() ? Number(X.cover.trim().replace(/^#/, "")) : null, ...dt.length ? { explicit: dt } : {} });
        b = "Sign in your wallet…", t.changed();
        const Jt = { admin: I, hash: y2(wt), issued: t.now() }, Vt = await t.sign(I, EL(Jt));
        b = "Making the player…", t.changed();
        const ce = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: wt, request: Jt, signature: Vt }) }), ue = ft(I).filter((me) => me.id !== ce.id);
        ue.unshift({ id: ce.id, title: ce.title, tracks: ce.tracks }), t.store.set(ct(I), JSON.stringify(ue.slice(0, 30))), B = `${ce.existing ? "That player already exists" : "Player made"} ✓ “${ce.title}” · ${ce.tracks} songs. Pick it below for a batch.`;
      } catch (q) {
        B = q.message || "Not made.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const _ = (I, X) => SL(I || location.origin + "/radio.html", X), G = (I) => {
    try {
      const X = JSON.parse(t.store.get(qy(I)) || "[]");
      return Array.isArray(X) ? X.filter((et) => et && /^[0-9a-f]{16}$/.test(et.id) && Array.isArray(et.codes)) : [];
    } catch {
      return [];
    }
  }, Et = (I, X) => t.store.set(qy(I), JSON.stringify([...X.filter((et) => et.codes.length), ...X.filter((et) => !et.codes.length)].slice(0, 80))), Dt = (I) => !!I.view && I.view.status === "live" && I.view.copies.waiting + I.view.copies.claiming + I.view.copies.refunding === 0, Tt = (I, X) => t.json(I, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(X) });
  let jt = 0;
  async function Wt(I) {
    const X = G(I);
    for (const q of X)
      if (!Dt(q))
        try {
          q.view = !q.view || q.view.status === "pending-deposit" ? await Tt("/radio/gift/batch/confirm", { id: q.id, ...q.txid ? { txid: q.txid } : {} }) : await t.json("/radio/gift/batch?id=" + q.id), q.error = void 0;
        } catch (dt) {
          q.error = dt.message;
        }
    try {
      const q = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(I));
      for (const dt of (q == null ? void 0 : q.batches) ?? []) {
        const wt = X.find((Jt) => Jt.id === dt.id);
        if (wt) {
          wt.error || (wt.view = dt);
          continue;
        }
        X.push({ id: dt.id, codes: [], count: dt.count, amount: dt.amount, label: dt.label, player: dt.player, depositTo: "", deposit: dt.deposit, memo: dt.memo, at: 0, view: dt });
      }
    } catch {
    }
    const et = /* @__PURE__ */ new Map();
    for (const q of G(I)) (!et.has(q.id) || q.codes.length > et.get(q.id).codes.length) && et.set(q.id, q);
    for (const q of X) {
      const dt = et.get(q.id);
      dt ? et.set(q.id, { ...dt, view: q.view ?? dt.view, error: q.error, txid: dt.txid ?? q.txid, codes: dt.codes.length >= q.codes.length ? dt.codes : q.codes, depositTo: dt.depositTo || q.depositTo }) : et.set(q.id, q);
    }
    Et(I, [...et.values()]), t.changed();
  }
  async function Pt(I, X) {
    const et = G(I).find((q) => q.id === X);
    if (!(!et || !et.depositTo || b)) {
      b = "Approve the payment in your wallet…", B = "", t.changed();
      try {
        const q = await t.pay(I, et.depositTo, BigInt(et.deposit), et.memo), dt = G(I), wt = dt.find((Jt) => Jt.id === X);
        wt && (wt.txid = q), Et(I, dt), B = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", Wt(I);
      } catch (q) {
        B = `${/cancel/i.test(q.message) ? "Payment cancelled." : q.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", t.changed();
      }
    }
  }
  async function yt(I, X, et, q) {
    if (b) return;
    if (!X.ok) {
      B = X.reason, t.changed();
      return;
    }
    b = "Sign in your wallet…", B = "", t.changed();
    let dt = null;
    try {
      const wt = { creator: I, count: X.count, amount: X.amount.toString(), label: et, issued: t.now(), ...q ? { player: q } : {} }, Jt = await t.sign(I, VC(wt));
      b = "Making your links…", t.changed(), dt = await Tt("/radio/gift/batch", { request: wt, signature: Jt });
      const Vt = G(I);
      Vt.unshift({ id: dt.id, codes: dt.codes, count: X.count, amount: dt.amount, label: et, player: q ?? null, depositTo: dt.depositTo, deposit: dt.deposit, memo: dt.memo, at: t.now() }), Et(I, Vt);
    } catch (wt) {
      B = wt.message || "Not made.", b = "", t.changed();
      return;
    }
    b = "", t.changed(), await Pt(I, dt.id);
  }
  async function Mt(I, X, et) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", B = "", t.changed();
      try {
        const q = { creator: I, batch: X, days: et, issued: t.now() }, dt = await t.sign(I, WC(q));
        b = "Extending…", t.changed();
        const wt = await Tt("/radio/gift/batch/extend", { request: q, signature: dt }), Jt = G(I);
        for (const Vt of (wt == null ? void 0 : wt.batches) ?? []) {
          const ce = Jt.find((ue) => ue.id === Vt.id);
          ce && (ce.view = Vt, ce.error = void 0);
        }
        Et(I, Jt), B = wt != null && wt.extended ? `Extended ✓ ${wt.extended === 1 ? "That batch has" : `${wt.extended} batches have`} ${et} more days.` : "There was nothing live to extend.";
      } catch (q) {
        B = /cancel/i.test(q.message || "") ? "Cancelled. Nothing changed." : q.message || "Not extended.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const Q = (I) => Math.max(0, Math.ceil((I - t.now()) / 864e5));
  function $t(I, X) {
    const et = X.filter((wt) => {
      var Jt;
      return ((Jt = wt.view) == null ? void 0 : Jt.status) === "live" && wt.view.copies.waiting > 0;
    });
    if (!et.length) return null;
    const q = Math.min(...et.map((wt) => wt.view.expires)), dt = Nt("p", "", "ppp-batch-extend");
    dt.append(Nt("span", `${et.length} live ${et.length === 1 ? "batch" : "batches"} · the first runs out in ${Q(q)} days. Extend ${et.length === 1 ? "it" : "them all"}: `));
    for (const wt of zy) {
      const Jt = In(`+${wt} days`, () => void Mt(I, "all", wt), "tiny");
      Jt.disabled = !!b, dt.append(Jt);
    }
    return dt;
  }
  const A = () => T(!!Zt.value, Ue.value, Ze.value);
  function T(I, X, et) {
    const q = X === "max" ? GC(I) : Number(X), dt = I2(q, I), wt = Number(et);
    return !Number.isInteger(wt) || wt < 1 || wt > wc ? { ok: !1, reason: `Make 1 to ${wc} copies at a time.`, album: I, plays: q, amount: dt, count: wt } : KC(dt) ? { ok: !0, reason: "", album: I, plays: q, amount: dt, count: wt, bill: XC(wt, dt, I) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: I, plays: q, amount: dt, count: wt };
  }
  const V = () => {
    var I;
    return ((I = t.batchDays) == null ? void 0 : I.call(t)) ?? qC;
  }, nt = (I = A()) => {
    if (!I.ok) return I.reason;
    const X = I.bill;
    return `Each copy: ${I.plays.toLocaleString()} paid plays (${vr(X.holders)} to song holders, ${vr(X.fees)} network fees)${I.album ? `, ${vr(X.float)} for the album’s likes` : ""}, ${vr(X.reserve)} kept so a listener can return what is left, + ${vr(X.sendFee)} to send it = ${vr(X.perCopy)} STX. ${I.count} copies = ${vr(X.total)} STX, paid now in one payment. Copies nobody claims within ${V()} days come back to you, and you can extend that at any time.`;
  }, ht = (I, X) => X.codes.map((et) => _(I, et)), It = Nt("input");
  It.type = "range", It.min = String(p2), It.max = String(Tp), It.step = "10000", It.value = String(R), It.setAttribute("aria-label", "Gift amount");
  const Ut = Nt("p", "", "ppp-gift-amount"), st = In("", () => {
    const I = t.main();
    I && M(I);
  }, "primary"), ut = () => {
    Ut.textContent = Qt(), st.textContent = `Gift ${vr(R)} STX`;
  };
  It.oninput = () => {
    R = BigInt(It.value), ut();
  };
  const Qt = () => `${vr(R)} STX · about ${fc(R).toLocaleString()} paid plays · you pay ${vr(R + wu)} STX with the network fee`;
  ut();
  const te = Nt("input");
  te.maxLength = 60, te.placeholder = "Title, e.g. Proof of Sound", te.setAttribute("aria-label", "Player title");
  const tn = Nt("input");
  tn.maxLength = 80, tn.placeholder = "Artist (optional)", tn.setAttribute("aria-label", "Player subtitle");
  const We = Nt("textarea");
  We.rows = 3, We.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", We.setAttribute("aria-label", "Songs");
  const At = Nt("input");
  At.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", At.setAttribute("aria-label", "Explicit songs");
  const qt = Nt("input");
  qt.inputMode = "numeric", qt.placeholder = "Cover inscription number (optional), shown when the album loads", qt.setAttribute("aria-label", "Cover inscription");
  const Zt = Nt("select");
  Zt.setAttribute("aria-label", "Batch album");
  const Ue = Nt("select");
  Ue.setAttribute("aria-label", "Plays per copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...Dd])].sort((X, et) => X - et)) Ue.append(hc(`${I.toLocaleString()} plays`, String(I)));
  Ue.append(hc("Max (1 STX)", "max")), Ue.value = String(Dd[0]);
  const Ze = Nt("input");
  Ze.type = "number", Ze.min = "1", Ze.max = String(wc), Ze.value = "10", Ze.setAttribute("aria-label", "Copies");
  const D = Nt("input");
  D.maxLength = 40, D.placeholder = "Label, e.g. Opera launch", D.setAttribute("aria-label", "Batch label");
  const F = Nt("p", "", "ppp-mute"), Y = () => {
    F.textContent = nt();
  };
  for (const I of [Zt, Ue, Ze])
    I.oninput = Y, I.onchange = Y;
  Y();
  let tt = null, vt = 0;
  async function Rt() {
    vt = t.now();
    try {
      tt = rT(await t.json("/radio/giveaway/players"));
    } catch {
      tt = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const Xt = (I, X) => {
    var q;
    if (((q = Gy(G(I), t.now()).next) == null ? void 0 : q.n) !== X.n) {
      B = "That batch is already made. Check again.", t.changed();
      return;
    }
    yt(I, T(!1, String(X.plays), String(X.count)), X.label);
  };
  function Re(I) {
    var Jt;
    const X = Gy(G(I), t.now()), et = Mp(), q = Nt("div", "", "ppp-drop");
    q.append(
      Nt("p", `The ${et.players.toLocaleString("en-GB")} players (admin) · ${X.done} of ${et.batches} batches live`, "ppp-cyan"),
      Nt("p", `${et.tiers.map((Vt) => `${Vt.count} ${Ai(Vt.id).name}`).join(", ")}. ${et.batches} batches, ${vr(et.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const dt = Nt("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Vt of X.steps) {
      const ce = Nt("li"), ue = Vt.state === "live" ? "✓" : Vt.state === "touched" ? "!" : Vt.state === "todo" ? "○" : "…";
      if (ce.append(Nt("span", `${ue} ${Vt.step.n}. ${Ai(Vt.step.tier).name} · ${Vt.step.count} × ${Vt.step.plays.toLocaleString("en-GB")} plays · ${vr(Vt.step.deposit)} STX`, "t"), Nt("span", Vt.detail, Vt.state === "live" ? "ppp-ok" : Vt.state === "touched" ? "ppp-warn" : "ppp-mute")), Vt.state === "todo" && ((Jt = X.next) == null ? void 0 : Jt.n) === Vt.step.n) {
        const me = In("Sign and pay", () => Xt(I, Vt.step), "tiny");
        me.disabled = !!b, ce.append(me);
      }
      if (Vt.state === "unpaid" && Vt.batch) {
        const me = In("Pay now", () => void Pt(I, Vt.batch.id), "tiny");
        me.disabled = !!b, ce.append(me);
      }
      dt.append(ce);
    }
    q.append(dt);
    for (const Vt of X.problems) q.append(Nt("p", Vt, "ppp-warn"));
    X.ready ? q.append(
      Nt("p", `All ${et.batches} batches are live: ${X.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Or("drop-copy", `Copy the ${X.codes.length.toLocaleString("en-GB")} links`, () => X.codes.join(`
`), "tiny", t.changed)
    ) : q.append(Nt("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - vt > 6e4 && Rt(), tt && q.append(Nt("p", tt.text, tt.ok ? "ppp-ok" : "ppp-mute"));
    const wt = In("Check again", () => {
      jt = t.now(), Wt(I), Rt();
    }, "tiny");
    return wt.disabled = !!b, q.append(wt), q;
  }
  function Ie(I, X, et) {
    const q = X.view, dt = q == null ? void 0 : q.copies, wt = X.error ? X.error : !q || q.status === "pending-deposit" ? X.txid ? "payment confirming…" : "waiting for your payment" : `${dt.claimed} of ${q.count} claimed${dt.refunding + dt.refunded ? ` · ${dt.refunded} refunded${dt.refunding ? `, ${dt.refunding} on their way` : ""}` : ""}`, Jt = Nt("li");
    if (Jt.append(Nt("span", `${X.label || "Batch"} · ${X.count} × ${vr(BigInt(X.amount))} STX`, "t"), Nt("span", wt, "ppp-mute")), !X.txid && X.depositTo && (!q || q.status === "pending-deposit") && Jt.append(In("Pay now", () => void Pt(I, X.id), "tiny")), (q == null ? void 0 : q.status) === "live" && dt.waiting > 0) {
      Jt.append(Nt("span", `${Q(q.expires)} days left`, "ppp-mute"));
      for (const Vt of zy) {
        const ce = In(`+${Vt}`, () => void Mt(I, X.id, Vt), "tiny");
        ce.title = `Extend this batch by ${Vt} days (a signature, no payment)`, ce.setAttribute("aria-label", `Extend ${X.label || "this batch"} by ${Vt} days`), ce.disabled = !!b, Jt.append(ce);
      }
    }
    if (X.codes.length && (q == null ? void 0 : q.status) === "live") {
      const Vt = ht(et, X);
      Jt.append(
        Or("batch-copy:" + X.id, "Copy all links", () => Vt.join(`
`), "tiny", t.changed),
        Or("batch-csv:" + X.id, "Copy as CSV", () => ["copy,link", ...Vt.map((ce, ue) => `${ue + 1},${ce}`)].join(`
`), "tiny", t.changed)
      );
    } else X.codes.length || Jt.append(Nt("span", "links were made on another device", "ppp-mute"));
    return Jt;
  }
  const kt = Nt("select");
  kt.setAttribute("aria-label", "Plays in each copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...Dd])].sort((X, et) => X - et)) kt.append(hc(`${I.toLocaleString()} plays`, String(I)));
  kt.value = "50";
  const _e = Nt("input");
  _e.type = "number", _e.min = "1", _e.max = String(wc), _e.value = "10", _e.setAttribute("aria-label", "How many copies");
  const ae = Nt("input");
  ae.maxLength = 40, ae.placeholder = "A note recipients see, e.g. Launch week (optional)", ae.setAttribute("aria-label", "Note for recipients");
  const fe = Nt("p", "", "ppp-mute");
  function he(I, X, et) {
    const q = () => T(!0, kt.value, _e.value), dt = () => {
      fe.textContent = nt(q());
    };
    for (const Ne of [kt, _e])
      Ne.oninput = dt, Ne.onchange = dt;
    dt();
    const wt = () => (ae.value.trim() || X.title).replace(/[^ -~]/g, "").slice(0, 40), Jt = In("Sign, pay and make links", () => {
      yt(I, q(), wt(), X.id);
    }, "primary");
    Jt.disabled = !!b;
    const Vt = (Ne, Oe) => {
      const He = Nt("label", Ne);
      return He.append(Oe), He;
    }, ce = [
      Nt("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Vt("Plays in each ", kt),
      Vt("Copies ", _e),
      ae,
      fe,
      Jt
    ];
    t.now() - jt > 3e4 && (jt = t.now(), Wt(I));
    const ue = G(I).filter((Ne) => Ne.player === X.id);
    if (ue.length) {
      const Ne = Nt("ul", "", "ppp-gift-list");
      for (const Oe of ue.slice(0, 10)) Ne.append(Ie(I, Oe, et));
      ce.push(Ne);
    }
    const me = $t(I, G(I));
    return me && ce.push(me), b && ce.push(Nt("p", b, "ppp-cyan")), B && ce.push(Nt("p", B, /✓/.test(B) ? "ppp-ok" : "ppp-warn")), ce;
  }
  function En(I) {
    var dt, wt;
    const X = (dt = I.gate) == null ? void 0 : dt.gifts;
    if (!(X != null && X.enabled) || !X.admin || ["off", "elsewhere", "unsupported"].includes(I.step)) return null;
    const et = t.main(), q = [Nt("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!et)
      q.push(Nt("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), In("Connect Stacks wallet", vu, "primary"));
    else if (X.admin) {
      const Jt = Nt("div", "", "ppp-gift-admin"), Vt = (Oe, He) => {
        const yn = Nt("label", Oe);
        return yn.append(He), yn;
      }, ce = ft(et);
      Jt.append(
        Nt("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        te,
        tn,
        We,
        qt,
        At,
        In("Sign and make player", () => void St(et, { title: te.value, subtitle: tn.value, tracks: We.value, cover: qt.value, explicit: At.value }))
      );
      const ue = In("Sign, pay and make links", () => {
        yt(et, A(), D.value.trim(), Zt.value || void 0);
      });
      ue.disabled = !!b;
      const me = Zt.value;
      Zt.replaceChildren(hc("No album (starter copies)", ""), ...ce.map((Oe) => hc(`${Oe.title} · ${Oe.tracks} songs`, Oe.id))), ce.some((Oe) => Oe.id === me) && (Zt.value = me), Y(), Jt.append(
        Nt("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${V()} days unless you extend`, "ppp-cyan"),
        Vt("Album ", Zt),
        Vt("Plays each ", Ue),
        Vt("Copies ", Ze),
        D,
        F,
        ue
      ), t.now() - jt > 3e4 && (jt = t.now(), Wt(et));
      const Ne = G(et);
      if (Ne.length) {
        const Oe = Nt("ul", "", "ppp-gift-list");
        for (const yn of Ne.slice(0, 20)) Oe.append(Ie(et, yn, ((wt = I.gate) == null ? void 0 : wt.radioUrl) ?? null));
        Jt.append(Oe);
        const He = $t(et, Ne);
        He && Jt.append(He);
      }
      Jt.append(Re(et)), q.push(Jt);
    }
    return b && q.push(Nt("p", b, "ppp-cyan")), B && q.push(Nt("p", B, /✓/.test(B) ? "ppp-ok" : "ppp-warn")), Z.replaceChildren(...q), Z;
  }
  return { banner: J, funder: rt, renderFold: En, copies: he, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: h, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: N };
}
const iT = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function aT(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  for (const n of t) {
    if (!n || !Number.isSafeInteger(n.slot) || n.slot < 1 || typeof n.address != "string") continue;
    const r = n.player, o = r && typeof r.id == "string" && typeof r.title == "string" && Array.isArray(r.tracks) ? r : null;
    o && e.push({
      slot: n.slot,
      address: n.address,
      state: n.state === "arrived" ? "arrived" : "sending",
      amount: String(n.amount ?? "0"),
      label: typeof n.label == "string" ? n.label : "",
      from: typeof n.from == "string" ? n.from : null,
      source: String(n.source ?? ""),
      player: o
    });
  }
  return e;
}
const cT = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((o) => !o.hidden).flatMap((o) => [o.title, o.artist])].filter(Boolean).join(" ").toLowerCase();
};
function lT(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((s) => (!e.pinnedOnly || e.pins.has(s.slot)) && (() => {
    const i = cT(s);
    return n.every((c) => i.includes(c));
  })()), o = {
    recent: (s, i) => (e.recents[i.slot] ?? 0) - (e.recents[s.slot] ?? 0) || i.slot - s.slot,
    newest: (s, i) => i.slot - s.slot,
    oldest: (s, i) => s.slot - i.slot,
    title: (s, i) => {
      var c, a;
      return (((c = s.player) == null ? void 0 : c.title) ?? "").localeCompare(((a = i.player) == null ? void 0 : a.title) ?? "") || s.slot - i.slot;
    }
  };
  return r.sort((s, i) => Number(e.pins.has(i.slot)) - Number(e.pins.has(s.slot)) || o[e.sort](s, i));
}
function uT(t, e = 100) {
  const n = Object.entries(t).sort((r, o) => o[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, o]) => [Number(r), o]));
}
const hh = /* @__PURE__ */ new Set(), Uc = (t) => (hh.add(t), () => {
  hh.delete(t);
}), ku = () => {
  for (const t of [...hh])
    try {
      t();
    } catch {
    }
}, Yy = "xtrata:al-thumb:v1:", _p = "-", pc = 96, dT = 24 * 1024 * 1024, Zn = /* @__PURE__ */ new Map(), Wy = /* @__PURE__ */ new Set(), ph = [];
let zd = !1, Vd;
const Oc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(Yy + t);
    window.localStorage.setItem(Yy + t, e);
  } catch {
  }
  return null;
};
function Pp(t) {
  return new Promise((e) => {
    var n;
    try {
      const r = document.createElement("canvas"), o = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!o) return e(t);
      const s = new Image(), i = setTimeout(() => e(t), 8e3);
      s.onload = () => {
        clearTimeout(i);
        try {
          const c = Math.min(s.naturalWidth, s.naturalHeight);
          if (!c) return e(t);
          r.width = r.height = pc, o.fillStyle = "#143a40", o.fillRect(0, 0, pc, pc), o.drawImage(s, (s.naturalWidth - c) / 2, (s.naturalHeight - c) / 2, c, c, 0, 0, pc, pc), e(r.toDataURL("image/jpeg", 0.82));
        } catch {
          e(t);
        }
      }, s.onerror = () => {
        clearTimeout(i), e(t);
      }, s.src = t;
    } catch {
      e(t);
    }
  });
}
async function fT(t) {
  var a, d, h, u, g;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((h = e.body) == null ? void 0 : h.cancel()), "";
  let r = "", o = 0;
  const s = (w) => {
    let v = 0;
    for (; ; ) {
      const y = r.slice(v).search(/<img\b/i);
      if (y < 0)
        return r = w ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const E = v + y, H = r.indexOf(">", E);
      if (H < 0)
        return r = r.slice(E), null;
      const O = r.slice(E, H + 1), k = O.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const C = O.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (C) return "/inscription/" + C[1];
      v = H + 1;
    }
  }, i = (g = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : g.call(u);
  if (!i)
    return r = await e.text(), s(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: w, value: v } = await i.read();
    if (w) break;
    o += v.byteLength, r += c.decode(v, { stream: !0 });
    const y = s(!1);
    if (y)
      return await i.cancel(), y;
    if (o > dT)
      return await i.cancel(), null;
  }
  return r += c.decode(), s(!0) ?? "";
}
async function hT() {
  if (!zd) {
    zd = !0;
    try {
      for (; ph.length; ) {
        const t = ph.shift();
        if (!Zn.has(t))
          try {
            const e = await fT(t);
            if (e === null) continue;
            if (!e) {
              Zn.set(t, ""), Oc(t, _p), ku();
              continue;
            }
            const n = await Pp(e);
            Zn.set(t, n), n.startsWith("data:image/jpeg") && Oc(t, n), ku();
          } catch {
          }
      }
    } finally {
      zd = !1;
    }
  }
}
function co(t, e) {
  if (e && !Zn.get(t) ? (Zn.set(t, e), Pp(e).then((r) => {
    r !== e && (Zn.set(t, r), r.startsWith("data:image/jpeg") && Oc(t, r), ku());
  })) : e === "" && !Zn.has(t) && Zn.set(t, ""), Zn.has(t)) return Zn.get(t);
  const n = Oc(t);
  if (n != null) {
    const r = n === _p ? "" : n;
    return Zn.set(t, r), r;
  }
  return Wy.has(t) || (Wy.add(t), ph.push(t), Vd || (Vd = setTimeout(() => {
    Vd = void 0, hT();
  }, 1200))), "";
}
function Tl(t) {
  if (Zn.has(t)) return Zn.get(t);
  const e = Oc(t);
  if (e == null) return null;
  const n = e === _p ? "" : e;
  return Zn.set(t, n), n;
}
const Gd = /* @__PURE__ */ new Map(), Xd = /* @__PURE__ */ new Set();
function ma(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : Gd.has(t) ? Gd.get(t) : (Xd.has(t) || (Xd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, o, s, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((o = e.body) == null ? void 0 : o.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((s = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : s[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    Gd.set(t, e), ku();
  }).catch(() => {
    Xd.delete(t);
  })), "");
}
const ha = 12, pT = 5e3, cr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, pa = (t, e, n = "") => {
  const r = cr("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function gT(t) {
  let e, n = [], r = 0, o = !1, s = !1, i = -1 / 0, c = "", a = "recent", d = !1, h = ha;
  const u = cr("div", "", "ppp-shelf-box");
  Uc(() => t.changed());
  const g = (P) => "xtrata.radio.shelf.pins.v1:" + P, w = (P) => "xtrata.radio.shelf.recent.v1:" + P, v = (P, ot) => {
    try {
      return JSON.parse(t.store.get(P) || "null") ?? ot;
    } catch {
      return ot;
    }
  }, y = (P) => new Set(v(g(P), []).filter((ot) => Number.isSafeInteger(ot))), E = (P) => {
    const ot = v(w(P), {}), M = {};
    for (const [ct, ft] of Object.entries(ot)) Number.isSafeInteger(Number(ct)) && typeof ft == "number" && (M[Number(ct)] = ft);
    return M;
  };
  async function H(P) {
    if (!o) {
      o = !0, s = !1;
      try {
        const ot = [];
        let M = 0, ct = 0;
        for (let ft = 0; ft < pT / 100 + 1; ft++) {
          const St = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(P)}&after=${M}&limit=100`);
          if (ot.push(...aT(St == null ? void 0 : St.shelf)), ct = Number(St == null ? void 0 : St.total) || ot.length, !(St != null && St.next) || !Number.isSafeInteger(St.next)) break;
          M = St.next;
        }
        P === e && (n = ot, r = ct, i = t.now());
      } catch {
        s = !0;
      } finally {
        o = !1, t.changed();
      }
    }
  }
  const O = () => {
    i = -1 / 0;
  }, k = cr("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    c = k.value, h = ha, t.changed();
  };
  const C = cr("select");
  C.setAttribute("aria-label", "Sort albums");
  for (const P of iT) {
    const ot = document.createElement("option");
    ot.value = P.value, ot.textContent = P.label, C.append(ot);
  }
  C.onchange = () => {
    a = C.value, h = ha, t.changed();
  };
  const N = pa("", () => {
    d = !d, h = ha, t.changed();
  }, "tiny"), J = cr("div", "", "ppp-shelf-tools");
  J.append(k, C, N);
  const rt = cr("div"), Z = cr("div");
  function R(P) {
    const ot = P.step === "off" || P.step === "elsewhere" ? void 0 : P.root;
    if (ot !== e && (e = ot, n = [], r = 0, i = -1 / 0, h = ha), !ot || P.walletCannotAlbums) return null;
    if (!o && t.now() - i > 5 * 6e4 && H(ot), !n.length)
      return s ? (Z.replaceChildren(cr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), pa("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(Z), u) : null;
    const M = y(ot), ct = E(ot), ft = lT(n.filter((_) => {
      var G;
      return !((G = t.archived) != null && G.call(t, _.player.id));
    }), { query: c, sort: a, pinnedOnly: d, pins: M, recents: ct });
    k.value !== c && (k.value = c), C.value = a, N.textContent = d ? "★ Pinned only" : "☆ Pinned only", N.setAttribute("aria-pressed", String(d));
    const St = [];
    if (P.slot > 0 && St.push(pa("← My player", () => t.open(0), "quiet")), !ft.length) St.push(cr("p", "No album matches that.", "ppp-mute"));
    else {
      const _ = cr("ul", "", "ppp-shelf-list");
      for (const G of ft.slice(0, h)) {
        const Et = cr("li", "", G.slot === P.slot ? "now" : ""), Dt = M.has(G.slot), Tt = pa(Dt ? "★" : "☆", () => {
          const T = new Set(M);
          Dt ? T.delete(G.slot) : T.add(G.slot), t.store.set(g(ot), JSON.stringify([...T])), t.changed();
        }, "tiny");
        Tt.setAttribute("aria-label", Dt ? `Unpin ${G.player.title}` : `Pin ${G.player.title}`);
        const jt = [G.player.subtitle, `${Er(G.player).length} ${Er(G.player).length === 1 ? "song" : "songs"}`, G.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Wt = G.slot === P.slot, Pt = pa(Wt ? "Playing" : "Select", () => {
          t.store.set(w(ot), JSON.stringify(uT({ ...ct, [G.slot]: t.now() }))), t.open(G.slot);
        }, Wt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Pt.disabled = Wt, Pt.setAttribute("aria-label", Wt ? `${G.player.title}, playing now` : `Open ${G.player.title}`);
        const yt = Er(G.player)[0], Mt = G.player.cover ?? (yt == null ? void 0 : yt.id), Q = Mt ? co(String(Mt)) : "", $t = cr("span", "", "ppp-shelf-art");
        if (Q) {
          const T = document.createElement("img");
          T.src = Q, T.alt = "", T.decoding = "async", $t.append(T);
        } else $t.textContent = "💿";
        const A = cr("span", "", "ppp-shelf-txt");
        A.append(cr("span", G.player.title, "t"), cr("span", jt, "ppp-mute")), Et.append(Tt, $t, A, Pt), _.append(Et);
      }
      St.push(_), ft.length > h && St.push(pa(`Show more (${ft.length - h} left)`, () => {
        h += ha, t.changed();
      }, "quiet"));
    }
    return s && St.push(cr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), rt.replaceChildren(...St), u.firstChild !== J && u.replaceChildren(J, rt), u;
  }
  return { render: R, invalidate: O, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const P = E(e), ot = [...n].filter((M) => M.player).sort((M, ct) => (P[ct.slot] ?? 0) - (P[M.slot] ?? 0) || ct.slot - M.slot)[0];
    return ot ? { slot: ot.slot, title: ot.player.title } : null;
  }, all: () => n };
}
const Zy = "http://www.w3.org/2000/svg", yT = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Au(t = "", e = !1) {
  const n = document.createElementNS(Zy, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, o] of yT) {
    const s = document.createElementNS(Zy, "path");
    s.setAttribute("fill-rule", "evenodd"), s.setAttribute("fill", e ? "currentColor" : r), s.setAttribute("d", o), n.append(s);
  }
  return n;
}
const $e = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, zn = (t, e, n, r = !1) => {
  const o = $e("button", t, e);
  return o.type = "button", o.disabled = r, o.onclick = n, o;
}, B2 = (t) => t.toLocaleString(), Jy = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, mT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function Eu(t, e) {
  const n = $e("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, o) => {
    const s = $e("li", o < e ? "is-done" : o === e ? "is-now" : "");
    s.append($e("i", "", o < e ? "✓" : String(o + 1)), $e("span", "", r)), n.append(s);
  }), n;
}
function wT() {
  const t = $e("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append($e("span", "tier-disc__mark", "?")), t;
}
const Yn = {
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
}, bT = (t) => t ? `Disc ${t} is yours` : Yn.gift.title, xT = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${B2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", ST = (t) => t ? `${B2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Qy(t, e = !1) {
  const n = $e("div", "al-now" + (e ? " al-now--big" : "")), r = $e("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const o = $e("div", "al-now__t");
  o.append($e("b", "", t.title || "Playing now"), $e("span", "", t.artist));
  const s = $e("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return s.setAttribute("aria-hidden", "true"), s.append($e("s"), $e("s"), $e("s")), n.append(r, o, s), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const vT = (t) => t ? `You got a ${t.name} player` : Yn.landed.title;
function kT(t, e = !0) {
  const n = $e("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append($e("span", "tier-disc__mark", t.mark)), n;
}
function AT(t) {
  const e = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, o = !1) {
      var h, u;
      if (!r) {
        n && !o && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n = !1, delete e.dataset.welcome;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.welcome = r.mode, r.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const s = $e("header", "al-top"), i = $e("a", "al-brand");
      i.href = "/radio", i.append(Au("al-logo"), $e("span", "", "Xtrata "), $e("b", "", "Music")), s.append(i);
      const c = $e("div", "al-body al-body--welcome"), a = $e("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        a.append($e("p", "al-welcome-wait", Yn.checking));
      else {
        const g = mT(d);
        g >= 0 && a.append(Eu(d === "new" ? Jy.fresh : Jy.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? a.append(kT(r.tier)) : d === "gift" || d === "arriving" ? a.append(wT()) : d === "new" && a.append(Au("al-hero-mark"));
        const w = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (a.append($e("h1", "", d === "landed" ? vT(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? bT(r.spot) : v ? Yn.installedNew.title : Yn[d].title)), w && d === "arriving" ? a.append(Qy(w, !0)) : a.append($e("p", "", d === "gift" ? xT(r.plays, r.from, r.mystery) : d === "landed" ? ST(r.plays) : v ? Yn.installedNew.body : Yn[d].body)), w && d !== "arriving" && a.append(Qy(w)), r.status.length) {
          const y = $e("div", "al-status");
          y.setAttribute("role", "status"), y.append(...r.status), a.append(y);
        }
        if (r.asking) a.append($e("p", "al-hint al-hint--ask", Yn.asking));
        else if (d === "back" && r.claimNew) {
          const y = Yn.backClaim;
          a.append($e("p", "al-hint", y.body)), r.canStart && r.replaceOld ? a.append(zn("al-primary", y.replace, r.replaceOld, r.busy), $e("p", "al-hint", y.replaceHint), zn("al-link", y.both, r.claimNew, r.busy), zn("al-link", y.unlock, r.unlock, r.busy)) : r.canStart && a.append(zn("al-primary", y.primary, r.claimNew, r.busy), $e("p", "al-hint", y.hint), zn("al-link", y.unlock, r.unlock, r.busy)), a.append(zn("al-link", Yn.back.full, r.full));
        } else if (d === "gift") {
          const y = Yn.gift;
          if (r.canStart) {
            const E = zn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? y.play : y.primary, r.start, r.busy);
            a.append(E, $e("p", "al-hint", y.hint));
          }
          r.canStart ? a.append(zn("al-link", y.returning, r.returning, r.busy)) : a.append(zn("al-link", y.full, r.full));
        } else if (d === "new" && r.installed) {
          const y = Yn.installedNew;
          r.canStart && a.append(zn("al-primary", y.primary, r.returning, r.busy), $e("p", "al-hint", y.hint), zn("al-link", y.fresh, r.start, r.busy)), a.append(zn("al-link", Yn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const y = Yn[d];
          r.canStart && a.append(zn("al-primary", y.primary, d === "back" ? r.unlock : r.start, r.busy), $e("p", "al-hint", y.hint)), r.canStart && a.append(zn("al-link", y.returning, r.returning, r.busy)), a.append(zn("al-link", y.full, r.full));
        } else if (d === "landed") {
          if (a.append(zn("al-primary", (h = r.now) != null && h.playing ? Yn.landed.playing : Yn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            a.append($e("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const y of r.albums) {
              const E = zn("al-album", "", y.run);
              if (y.cover) {
                const O = $e("img", "al-album__art");
                O.src = y.cover, O.alt = "", E.classList.add("al-album--art"), E.append(O);
              }
              const H = $e("span", "al-album__t");
              H.append($e("b", "", y.title), $e("span", "", y.by)), E.append(H), a.append(E);
            }
          }
        } else d === "empty" && a.append(zn("al-primary", Yn.empty.primary, r.restock), zn("al-link", Yn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(s, c);
    }
  };
}
const ET = 20, $T = ["Album", "Passkey", "Listen"], Qn = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, Ln = {
  grid: Qn('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: Qn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: Qn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: Qn('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: Qn('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: Qn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: Qn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: Qn('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: Qn('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: Qn('<path d="M6 9l6 6 6-6"/>', 18),
  right: Qn('<path d="M9 6l6 6-6 6"/>', 16),
  close: Qn('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: Qn('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: Qn('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: Qn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: Qn('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: Qn('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function bt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [o, s] of Object.entries(e))
    s == null || s === !1 || (o === "class" ? r.className = String(s) : o === "html" ? r.innerHTML = String(s) : o.startsWith("on") && typeof s == "function" ? r[o.toLowerCase()] = s : o === "disabled" ? r.disabled = !!s : r.setAttribute(o, s === !0 ? "" : String(s)));
  for (const o of n) o != null && o !== !1 && r.append(o);
  return r;
}
const ar = (t, ...e) => bt("button", { type: "button", ...t }, ...e), Bl = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, gc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, IT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, LT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function tm(t, e, n = {}) {
  const r = !!n.list;
  let o = null, s = "", i = !1;
  const c = document.documentElement;
  function a(b) {
    var K, P, ot;
    if (!b || !Number.isSafeInteger(b)) return "";
    const B = (ot = (P = (K = e.radio()) == null ? void 0 : K.getState) == null ? void 0 : P.call(K)) == null ? void 0 : ot.albumCover;
    return B != null && B.url && Number(B.tokenId) === b ? B.url : ma(b);
  }
  Uc(() => R());
  function d(b) {
    var K;
    s = b, b ? c.dataset.sheet = b : delete c.dataset.sheet;
    const B = document.querySelector(".side");
    if (b && b !== "more") {
      for (const M of LT[b]) {
        const ct = B == null ? void 0 : B.querySelector(M);
        ct && (ct.open = !0);
      }
      const P = document.getElementById("sheetTitle");
      P && (P.textContent = IT[b]);
      const ot = document.getElementById("sheetExtra");
      ot && ot.replaceChildren(...b === "music" ? [u()] : []), (K = B == null ? void 0 : B.scrollTo) == null || K.call(B, { top: 0 });
    }
    R();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && s && c.dataset.view === "album" && d("");
  });
  const u = () => ar(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    bt("span", { class: "al-row-i", html: Ln.radio }),
    bt("span", { class: "al-row-t" }, bt("b", {}, "Xtrata Radio"), bt("small", {}, "Every song on-chain · FM, liked, all")),
    bt("span", { class: "al-row-go", html: Ln.right })
  );
  let g = null, w = !1;
  const v = () => {
    var B;
    const b = e.radio();
    w || !(b != null && b.subscribe) || (w = !0, b.subscribe((K) => {
      g = K, (o == null ? void 0 : o.mode) === "open" && R();
    }), g = ((B = b.getState) == null ? void 0 : B.call(b)) ?? null);
  };
  r || setInterval(() => {
    var P, ot;
    if ((o == null ? void 0 : o.mode) !== "open" || !(g != null && g.playing)) return;
    const b = (ot = (P = e.radio()) == null ? void 0 : P.getPosition) == null ? void 0 : ot.call(P), B = t.querySelector(".al-bar > i"), K = t.querySelectorAll(".al-times span");
    !b || !B || (B.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", K.length === 2 && (K[0].textContent = Bl(b.current || 0), K[1].textContent = b.duration ? Bl(b.duration) : "–:––"));
  }, 500);
  let y = "", E = null;
  function H(b, B, K = {}) {
    const P = K.song || a(b.cover), M = [P ? bt("img", { src: P, alt: K.song ? "Song artwork" : `${b.title} cover` }) : bt("div", { class: "al-cover-fallback" }, bt("b", {}, b.title), b.subtitle ? bt("span", {}, b.subtitle) : null), K.paused ? bt("span", { class: "al-paused" }, bt("i", { html: Ln.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ct = "al-cover" + (B ? "" : " al-cover--small") + (K.paused ? " is-paused" : "");
    return K.flip ? (M.push(bt("span", { class: "al-flip", "aria-hidden": "true", html: Ln.flip })), ar({ class: ct + " is-flippable", "aria-label": K.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: K.flip }, ...M)) : bt("div", { class: ct }, ...M);
  }
  function O(b) {
    return b.plays === null || b.plays === void 0 ? bt("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? bt("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : bt("span", { class: "al-chip" + (b.plays <= ET ? " al-chip--low" : "") }, `${gc(b.plays, "play", "plays")} left`);
  }
  function k(b) {
    const B = b.player, K = B.tracks.filter((ot) => !ot.hidden), P = [];
    return b.step !== void 0 && P.push(Eu($T, b.step)), b.mode === "arrive" && b.from && P.push(bt("p", { class: "al-from" }, bt("span", { html: Ln.gift }), bt("span", {}, bt("b", {}, b.from), " sent you an album"))), P.push(H(B, !0)), P.push(bt(
      "div",
      { class: "al-intro" },
      bt("h1", {}, B.title),
      B.subtitle ? bt("p", { class: "al-artist" }, B.subtitle) : null,
      K.length ? bt("p", { class: "al-songline" }, K.map((ot) => ot.title || `#${ot.id}`).join(" · ")) : null,
      bt("span", { class: "al-chip" }, [gc(K.length, "song", "songs"), b.offered ? gc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && P.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), P.push(bt("div", { class: "al-grow" })), b.asking ? P.push(bt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && P.push(ar({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, bt("span", { html: Ln.playSmall }), b.primary.label)), b.hint && !b.asking && P.push(bt("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && P.push(ar({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), P;
  }
  function C(b, B) {
    const { songs: K, current: P, started: ot, own: M, out: ct, waiting: ft } = B, St = b.player, _ = e.radio(), G = [];
    G.push(bt("div", { class: "al-listhead" }, bt("span", {}, bt("b", {}, St.title), ` · ${gc(K.length, "song", "songs")}`), O(b)));
    const Et = a(St.cover), Dt = "album:" + St.cover;
    Et && !Zn.has(Dt) && (Zn.set(Dt, Et), Pp(Et).then((jt) => {
      jt !== Et && (Zn.set(Dt, jt), R());
    }));
    const Tt = Et ? Zn.get(Dt) || Et : "";
    return G.push(bt("ol", { class: "al-tracks" }, ...K.map((jt, Wt) => {
      const Pt = String(jt.id) === P, yt = co(String(jt.id), Pt && ot ? M : void 0);
      return bt("li", {}, ar(
        { class: "al-track" + (Pt ? " is-on" : ""), "aria-label": `Play ${jt.title || "#" + jt.id}`, "aria-current": Pt ? "true" : void 0, disabled: ct || ft, onClick: () => {
          var Mt;
          return (Mt = _ == null ? void 0 : _.playToken) == null ? void 0 : Mt.call(_, jt.id);
        } },
        bt(
          "span",
          { class: "al-th" + (yt ? "" : " is-blank") },
          yt ? bt("img", { src: yt, alt: "", decoding: "async" }) : Tt ? bt("img", { src: Tt, alt: "", decoding: "async" }) : null,
          yt ? null : bt("span", { class: "al-n" }, String(Wt + 1)),
          Pt ? bt("span", { class: "al-eq", html: Ln.eq }) : null
        ),
        bt("span", { class: "al-tt" }, jt.title || `#${jt.id}`, jt.explicit ? bt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), G;
  }
  function N(b) {
    var yt;
    const B = b.player, K = B.tracks.filter((Mt) => !Mt.hidden), P = e.radio(), ot = g == null ? void 0 : g.nowPlaying, M = ot && B.tracks.some((Mt) => String(Mt.id) === String(ot.tokenId)) ? String(ot.tokenId) : null, ct = M ? B.tracks.find((Mt) => String(Mt.id) === M) : null, ft = b.plays === 0 && !b.playsComing, St = !!b.playsComing && !b.plays, _ = !!(g != null && g.playing) && !!M, G = g == null ? void 0 : g.heart, Et = M ? (yt = P == null ? void 0 : P.getPosition) == null ? void 0 : yt.call(P) : null;
    M && (_ || ((Et == null ? void 0 : Et.current) ?? 0) > 0.5) && (y = B.id);
    const Dt = !!M && y === B.id;
    E && E !== M && (E = null);
    const Tt = Dt ? String((ot == null ? void 0 : ot.cover) || "") : "", jt = !!Tt && E === M, Pt = [H(B, !ft, { song: jt ? "" : Tt, paused: Dt && !_, flip: Tt ? () => {
      E = E === M ? null : M, R();
    } : void 0, flipped: jt })];
    if (Pt.push(bt(
      "div",
      { class: "al-now" },
      bt(
        "div",
        { class: "al-now-t" },
        bt("div", { class: "al-song" }, ct ? ct.title || (ot == null ? void 0 : ot.title) || `#${ct.id}` : B.title),
        bt("div", { class: "al-artist" }, ct ? ct.artist || (ot == null ? void 0 : ot.artist) || B.subtitle : B.subtitle || "Press play")
      ),
      M ? ar({ class: "al-icon" + (G != null && G.liked ? " is-on" : ""), "aria-label": G != null && G.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(G != null && G.liked)), disabled: !!(G != null && G.pending) || !!(G != null && G.locked) || St, onClick: () => {
        var Mt;
        return (Mt = P == null ? void 0 : P.toggleLike) == null ? void 0 : Mt.call(P);
      }, html: G != null && G.liked ? Ln.heartOn : Ln.heart }) : null
    )), ft)
      Pt.push(bt(
        "div",
        { class: "al-out" },
        bt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        bt("p", { class: "al-out-t" }, "You've played this album out"),
        bt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        J(b, !0)
      ));
    else {
      const Mt = Et != null && Et.duration ? Math.min(100, Et.current / Et.duration * 100) : 0;
      Pt.push(bt(
        "div",
        { class: "al-prog" },
        bt("div", { class: "al-bar" }, bt("i", { style: `width: ${Mt}%` })),
        bt("div", { class: "al-times" }, bt("span", {}, Bl((Et == null ? void 0 : Et.current) || 0)), bt("span", {}, Et != null && Et.duration ? Bl(Et.duration) : "–:––"))
      ));
    }
    return Pt.push(bt(
      "div",
      { class: "al-ctl" + (ft || St ? " is-off" : "") },
      ar({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: ft || St, onClick: () => {
        var Mt;
        return (Mt = P == null ? void 0 : P.prev) == null ? void 0 : Mt.call(P);
      }, html: Ln.prev }),
      ar({ class: "al-play", "aria-label": _ ? "Pause" : "Play", disabled: ft || St, onClick: () => {
        var Mt;
        return (Mt = P == null ? void 0 : P.playPause) == null ? void 0 : Mt.call(P);
      }, html: _ ? Ln.pause : Ln.play }),
      ar({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: ft || St, onClick: () => {
        var Mt;
        return (Mt = P == null ? void 0 : P.next) == null ? void 0 : Mt.call(P);
      }, html: Ln.next })
    )), b.status.length && Pt.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), Pt.push(...C(b, { songs: K, current: M, started: Dt, own: Tt, out: ft, waiting: St })), Pt.push(bt("div", { class: "al-grow" })), Pt.push(ar(
      { class: "al-more", "aria-expanded": String(s === "more"), onClick: () => d(s === "more" ? "" : "more") },
      bt("span", {}, "More ", bt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      bt("span", { html: Ln.down })
    )), Pt;
  }
  function J(b, B) {
    const K = bt("div", { class: "al-topups" + (B ? " al-topups--primary" : "") }), P = B ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const ot of P) {
      const M = b.myPlays !== void 0 && b.myPlays >= ot && !b.playsComing && !b.busy;
      K.append(ar({ class: "al-topup", disabled: !M, onClick: () => e.topUp(ot) }, B ? `Add ${ot.toLocaleString()} plays` : `+${ot.toLocaleString()}`));
    }
    return B && K.append(ar({ class: "al-link", onClick: () => d("more") }, "Other amounts")), K;
  }
  function rt(b) {
    const B = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), K = bt(
      "div",
      { class: "al-card" },
      bt("div", { class: "al-card-h" }, bt("b", {}, `Add plays to ${b.player.title}`), bt("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      J(b, !1),
      bt("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : B ? `Moved from My player · ${gc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !B && !b.playsComing && b.myPlays !== void 0 ? ar({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), P = (M, ct, ft, St) => ar(
      { class: "al-row", onClick: St },
      bt("span", { class: "al-row-i", html: M }),
      bt("span", { class: "al-row-t" }, bt("b", {}, ct), bt("small", {}, ft)),
      bt("span", { class: "al-row-go", html: Ln.right })
    ), ot = bt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      P(Ln.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, R();
      }),
      i ? bt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return bt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      bt("div", { class: "al-sheet-h" }, bt("b", {}, "More"), ar({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Ln.close })),
      b.mode === "open" ? K : null,
      bt(
        "div",
        { class: "al-rows" },
        P(Ln.grid, "My music", "Your albums and the radio", () => d("music")),
        P(Ln.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        b.canMake ? P(Ln.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        P(Ln.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ot
      )
    );
  }
  function Z(b) {
    var ft, St;
    const B = b.player, K = g == null ? void 0 : g.nowPlaying, P = K && B.tracks.some((_) => String(_.id) === String(K.tokenId)) ? String(K.tokenId) : null, ot = !!(g != null && g.playing) && !!P, M = P ? (St = (ft = e.radio()) == null ? void 0 : ft.getPosition) == null ? void 0 : St.call(ft) : null;
    P && (ot || ((M == null ? void 0 : M.current) ?? 0) > 0.5) && (y = B.id);
    const ct = !!P && y === B.id;
    return C(b, {
      songs: B.tracks.filter((_) => !_.hidden),
      current: P,
      started: ct,
      own: ct ? String((K == null ? void 0 : K.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function R() {
    const b = o;
    if (r) {
      if (!b || b.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...Z(b));
      return;
    }
    if (!b) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const B = bt(
      "header",
      { class: "al-top" },
      bt("a", { class: "al-brand", href: "/radio" }, Au("al-logo"), "Xtrata ", bt("b", {}, "Music")),
      b.mode === "open" ? ar({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Ln.grid }) : null
    ), K = bt("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? N(b) : k(b));
    t.replaceChildren(B, K, ...s === "more" ? [bt("div", { class: "al-scrim", onClick: () => d("") }), rt(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        o = b, R();
        return;
      }
      const B = !!o;
      o = b, !b && (B || s) && (s = "", delete c.dataset.sheet), b ? c.dataset.view = "album" : delete c.dataset.view, b != null && b.asking ? c.dataset.asking = "1" : delete c.dataset.asking, R();
    },
    sheet: () => s,
    setSheet: d
  };
}
const CT = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", TT = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${CT}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, BT = (t) => TT("source|audio", t), NT = 48 * 1024 * 1024;
function MT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let o = 0; o < n.length; o++) r[o] = n.charCodeAt(o);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function _T(t) {
  const e = t.fetch ?? ((...h) => fetch(...h));
  let n = null, r = null, o = "", s = null;
  const i = (h) => {
    n = h, t.changed();
  }, c = () => {
    var h;
    if (s == null || s.abort(), s = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (h = r.load) == null || h.call(r);
      } catch {
      }
    o.startsWith("blob:") && URL.revokeObjectURL(o), o = "";
  };
  async function a(h, u, g = 0) {
    var k, C, N;
    const w = "/inscription/" + h, v = await e(w, { signal: u }), y = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (y.startsWith("audio/"))
      return await ((C = v.body) == null ? void 0 : C.cancel()), w;
    if (!y.includes("text/html"))
      throw await ((N = v.body) == null ? void 0 : N.cancel()), new Error("not a song");
    const E = await v.text();
    if (E.length > NT) throw new Error("too large");
    const H = E.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (H) return MT(H[1].replace(/&amp;/g, "&"));
    const O = g === 0 ? BT(E) : null;
    if (O) return a(Number(O), u, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var g;
    c();
    const u = s = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const w = await a(h, u.signal);
      if (u.signal.aborted) {
        w.startsWith("blob:") && URL.revokeObjectURL(w);
        return;
      }
      if (o = w, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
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
const PT = ["Earned", "Claim", "Yours"], HT = ["Connect", "Link", "Name"], sn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, qn = (t, e, n, r = !1) => {
  const o = sn("button", t, e);
  return o.type = "button", o.disabled = r, o.onclick = n, o;
}, em = (t, e, n, r = !1) => {
  const o = qn("al-album", "", n, r), s = sn("span", "al-album__t");
  return s.append(sn("b", "", t), sn("span", "", e)), o.append(s), o;
}, UT = (t) => `No. ${String(t).padStart(4, "0")}`, OT = (t) => t.main ? t.linked ? 2 : 1 : 0;
function DT(t) {
  const e = document.documentElement;
  let n = !1, r = "", o = null;
  const s = (i) => {
    if (o && r === i.art) return o;
    r = i.art, o = sn("div", "aw-art");
    const c = document.createElement("iframe");
    return c.src = i.art, c.title = `${i.tier.name} record. Drag to turn it.`, c.setAttribute("sandbox", "allow-scripts"), o.append(c), o;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, c = !1) {
      if (!i) {
        n && !c && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n && (delete e.dataset.award, r = "", o = null), n = !1;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.award = i.screen, i.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const a = sn("header", "al-top"), d = sn("a", "al-brand");
      d.href = "/radio", d.append(Au("al-logo"), sn("span", "", "Xtrata "), sn("b", "", "Music")), a.append(d);
      const h = sn("div", "al-welcome"), u = i.screen, g = i.tier.name, w = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(u === "have" ? Eu(HT, OT(i)) : Eu(PT, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const O = sn("div", "tier-disc tier-disc--mid");
        O.dataset.tier = i.tier.id, O.append(sn("span", "tier-disc__mark", i.tier.mark)), h.append(O);
      } else if (u !== "have" && u !== "get") {
        const O = s(i);
        O.classList.toggle("aw-art--small", u === "name"), h.append(O);
      }
      const v = u === "ready" ? `Your ${g} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      h.append(sn("h1", "", v));
      const y = (O, k = "") => h.append(sn("p", k, O)), E = [];
      if (u === "ready")
        y(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), E.push(qn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), sn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), qn("al-link", "Later", i.later));
      else if (u === "name")
        w ? (y(`Your record will carry ${w} beside your player’s address.`), E.push(qn("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy), qn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (y("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), E.push(
          em("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          em("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          qn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (y("Could not check for a .btc name just now.", "ppp-warn"), E.push(qn("al-primary", "Check again", i.refresh, i.busy), qn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), E.push(sn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), E.push(qn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (y(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), E.push(qn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? w ? (y(`Found it: ${w}. It goes on your plaque beside your player’s address.`), E.push(qn("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy))) : (y(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), E.push(qn("al-primary", "Check again", i.refresh, i.busy))) : (y(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), E.push(qn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (y("Connect the Leather or Xverse wallet that holds your .btc name."), E.push(qn("al-primary", "Connect my wallet", i.connect, i.busy))), E.push(qn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const O = sn("ol", "aw-steps"), k = sn("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const C = sn("a", "", "Open BNS One ↗");
        C.href = "https://bns.one", C.target = "_blank", C.rel = "noopener", k.append(C);
        const N = sn("li");
        N.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", sn("span", "ppp-addr-full", i.player), i.copyAddress());
        const J = sn("li", "", "Check again, and your name shows on the preview before you claim.");
        O.append(k, N, J), h.append(O), E.push(qn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), qn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (y("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const O = sn("p", "al-hint"), k = sn("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", O.append(k), h.append(O);
        }
      } else if (y(`${g} record ${UT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), E.push(qn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const O = sn("a", "al-link", "Open it full screen ↗");
        O.href = `/i/${i.inscription}`, O.target = "_blank", O.rel = "noopener", E.push(O);
      }
      if (i.status.length) {
        const O = sn("div", "al-status");
        O.setAttribute("role", "status"), O.append(...i.status), h.append(O);
      }
      i.asking ? h.append(sn("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...E);
      const H = sn("div", "al-body al-body--welcome");
      H.append(h), t.hidden = !1, t.replaceChildren(a, H);
    }
  };
}
const Ct = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, _n = (t, e, n = "") => {
  const r = Ct("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Nl = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), nm = (t) => {
  const e = Er(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function Ml(t, e, n = "", r = "") {
  const o = Ct("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), s = t || n;
  if (s) {
    const i = document.createElement("img");
    i.src = s, i.alt = "", i.decoding = "async", o.append(i);
  }
  return t || o.append(Ct("span", e)), o;
}
const Kd = (t) => !!t && Vl(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function FT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, o = "", s = "";
  const i = (() => {
    try {
      const D = new URLSearchParams(location.search).get("release");
      return Vl(D) ? D : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = (D) => "xtrata.radio.releases.shelf.v1:" + D;
  let d = null;
  const h = (D) => "xtrata.radio.rack.archived.v1:" + D;
  let u = null;
  const g = (D, F, Y) => {
    const tt = Array.isArray(F) ? F.filter(Vl) : [];
    u = { for: D, ids: new Set(tt) }, Y && t.store.set(h(D), tt.length ? JSON.stringify(tt) : null);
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
  const E = (D, F, Y) => {
    const tt = Array.isArray(F) ? F.filter(Kd).map((vt) => ({ ...vt, hidden: !!vt.hidden })) : [];
    d = { for: D, albums: tt, fresh: Y }, Y && t.store.set(a(D), JSON.stringify(tt));
  }, H = (D) => {
    try {
      E(D, JSON.parse(t.store.get(a(D)) || "[]"), !1);
    } catch {
      E(D, [], !1);
    }
  }, O = () => {
    const D = t.player().address;
    return D && (d == null ? void 0 : d.for) === D ? d.albums : [];
  };
  async function k(D, F = "", Y) {
    const tt = t.player();
    if (!tt.address || !tt.unlocked)
      return s = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, s = "", t.changed();
    try {
      const vt = await t.signShelf(D, F), Rt = await t.json("/radio/release/shelf", Nl(Y ? { ...vt, fund: Y } : vt));
      return E(tt.address, Rt == null ? void 0 : Rt.albums, !0), Array.isArray(Rt == null ? void 0 : Rt.archived) && g(tt.address, Rt.archived, !0), N(Rt == null ? void 0 : Rt.pay) ? rt(tt.address, Rt.pay) : D === "add" && rt(tt.address, null, F), !0;
    } catch (vt) {
      return D !== "list" && (s = vt.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const C = (D) => "xtrata.radio.releases.orders.v1:" + D, N = (D) => !!D && /^[0-9a-f]{16}$/.test(D.order) && Vl(D.release) && typeof D.to == "string" && /^\d{1,12}$/.test(D.amount) && typeof D.memo == "string", J = (D) => {
    if (!D) return {};
    try {
      const F = JSON.parse(t.store.get(C(D)) || "{}");
      return F && typeof F == "object" ? Object.fromEntries(Object.entries(F).filter(([, Y]) => N(Y))) : {};
    } catch {
      return {};
    }
  };
  function rt(D, F, Y = (F == null ? void 0 : F.release) ?? "") {
    var vt;
    const tt = J(D);
    F ? tt[F.release] = { ...((vt = tt[F.release]) == null ? void 0 : vt.order) === F.order ? tt[F.release] : {}, ...F } : delete tt[Y], t.store.set(C(D), Object.keys(tt).length ? JSON.stringify(tt) : null);
  }
  const Z = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map();
  async function b(D, F, Y = !1) {
    var tt, vt;
    if (!Z.has(F.order)) {
      Z.add(F.order), R.set(F.order, t.now()), Y && (s = "", t.changed());
      try {
        const Rt = await t.json("/radio/release/paid", Nl({ order: F.order, ...F.txid ? { txid: F.txid } : {} }));
        (Rt == null ? void 0 : Rt.status) === "paid" ? (rt(D, null, F.release), F.split && ((tt = t.albumArrived) == null || tt.call(t)), ((vt = c == null ? void 0 : c.view) == null ? void 0 : vt.id) === F.release && (c.view = { ...c.view, added: c.view.added + 1 }), s = "", Z.delete(F.order), (d == null ? void 0 : d.for) === D && (d.fresh = !1), t.player().unlocked && await k("list")) : (N(Rt) && rt(D, { ...F, ...Rt }), Y && (Rt == null ? void 0 : Rt.status) === "pending" && (s = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Rt) {
        /did not go through|does not pay this order/.test(Rt.message || "") && rt(D, { ...F, txid: void 0, status: "pending" }), (Y || F.txid) && (s = Rt.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        Z.delete(F.order), t.changed();
      }
    }
  }
  async function B(D, F, Y) {
    if (!o) {
      o = "Approve the payment in your wallet…", s = "", t.changed();
      try {
        if (Y.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const tt = Y.split ? await t.paySplit(D, Y) : await t.pay(D, Y.to, BigInt(Y.amount), Y.memo), vt = { ...Y, txid: tt || void 0, status: "confirming" };
        rt(F, vt), o = "", b(F, vt);
      } catch (tt) {
        s = /cancel/i.test(tt.message || "") ? "Payment cancelled. Nothing was sent." : tt.message || "Not paid. Nothing was sent.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  async function K(D) {
    const F = t.player();
    if (P(D) > 0n) {
      if (!await ot(D) || !F.address) return;
    } else if (!await k("add", D.id) || !F.address) return;
    const Y = J(F.address)[D.id], tt = t.main();
    Y && tt && await B(tt, F.address, Y);
  }
  const P = (D) => {
    var Y, tt;
    const F = (tt = (Y = D.edition) == null ? void 0 : Y.terms) == null ? void 0 : tt.plays;
    return F && /^\d{1,12}$/.test(F) ? BigInt(F) : 0n;
  };
  async function ot(D) {
    const F = t.player();
    if (!F.address || !t.album)
      return s = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let Y;
    try {
      Y = await t.album.next(F.address);
    } catch {
      return s = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(Y) || Y < 1)
      return s = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let tt = 0; tt < 5; tt++, Y++) {
      let vt;
      try {
        vt = await t.album.bind(Y);
      } catch (Rt) {
        return s = Rt.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await k("add", D.id, vt)) return !0;
      if (!/just taken/.test(s)) return !1;
    }
    return !1;
  }
  function M() {
    if (r || (r = !0, t.json("/radio/release/config").then((F) => {
      e = (F == null ? void 0 : F.enabled) === !0, n = { copies: e && (F == null ? void 0 : F.copies) === !0, sales: e && (F == null ? void 0 : F.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const F = c;
      F.error = "", t.json("/radio/release/view?id=" + F.id).then(
        (Y) => {
          Kd(Y) ? (F.view = Y, delete F.error) : F.error = "This release could not be read.";
        },
        (Y) => {
          F.error = Y.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const D = t.player();
    if (D.address) {
      (d == null ? void 0 : d.for) !== D.address && H(D.address), D.unlocked && !(d != null && d.fresh) && !v && t.now() - y > 6e4 && (y = t.now(), k("list"));
      for (const F of Object.values(J(D.address)))
        if ((F.txid || F.status === "confirming") && !Z.has(F.order) && t.now() - (R.get(F.order) ?? -1 / 0) > 2e4) {
          const Y = D.address;
          b(Y, F).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const ct = () => e ? O().filter((D) => !D.hidden) : [];
  function ft(D, F) {
    const Y = Ct("ol", "", "ppp-rel-songs");
    return D.forEach((tt, vt) => {
      const Rt = Ct("li");
      Rt.append(Ml(t.art.song(tt.id, !0) || "", String(vt + 1), F), Ct("span", tt.title)), Y.append(Rt);
    }), Y;
  }
  function St() {
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Ct("p", `♫ ${c.error}`, "ppp-warn")] : [Ct("p", "♫ Opening this release…", "ppp-mute")];
    const D = c.view, F = Ct("div", "", "ppp-release-in"), Y = Ct("p", "", "ppp-release-in__h"), tt = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0");
    Y.append(Ct("b", D.title), Ct("span", `${D.subtitle || t.who(D.artist)} · ${nm(D)}${tt > 0n ? ` · ${Yo(tt)} STX` : ""}`));
    const vt = Er(D), Rt = t.art.cover(D.cover) || (D.cover ? "" : vt[0] && t.art.song(vt[0].id, !0) || ""), Xt = Ct("div", "", "ppp-rel-top");
    Xt.append(Ml(Rt, "💿", "", "is-cover"), Y), F.append(Xt, ft(vt.map((kt) => ({ id: kt.id, title: kt.title || `#${kt.id}` })), t.art.cover(D.cover))), F.append(Ct("p", `Released by ${t.who(D.artist)}. ${D.added === 1 ? "1 player has" : `${D.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: Re, row: Ie } = _(D, "above");
    return F.append(...Re), Ie.append(_n("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), F.append(Ie), o && F.append(Ct("p", o, "ppp-cyan")), s && F.append(Ct("p", s, "ppp-warn")), [F];
  }
  function _(D, F) {
    var Re, Ie;
    const Y = { lines: [], append(...kt) {
      this.lines.push(...kt);
    } }, tt = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0"), vt = t.player(), Rt = O().find((kt) => kt.id === D.id), Xt = Ct("div", "", "ppp-award__row");
    if (Rt)
      Y.append(Ct("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Xt.append(_n("Play it", () => t.open(D), "primary"));
    else if (!vt.address)
      Y.append(Ct("p", `Make your player first (${F}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), F !== "above" && Xt.append(_n("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!vt.unlocked)
      Y.append(Ct("p", "Unlock your player to add this album to it.", "ppp-mute")), F !== "above" && Xt.append(_n("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (tt > 0n) {
      const kt = J(vt.address)[D.id], _e = t.main(), ae = `${Yo((kt == null ? void 0 : kt.amount) ?? tt)} STX`;
      if (kt != null && kt.txid || (kt == null ? void 0 : kt.status) === "confirming") {
        Y.append(Ct("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const fe = _n("Check now", () => void b(vt.address, kt, !0));
        fe.disabled = Z.has(kt.order), Xt.append(fe);
      } else {
        const fe = P(D);
        if (fe > 0n) {
          const he = BigInt((kt == null ? void 0 : kt.amount) ?? tt);
          Y.append(Ct("p", `This album costs ${ae}, paid in one go: ${Yo(he - fe)} STX goes straight to ${t.who(D.artist)}, and ${Yo(fe)} STX goes into a new album wallet in your player, as about ${(((Ie = (Re = D.edition) == null ? void 0 : Re.terms) == null ? void 0 : Ie.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else Y.append(Ct("p", `This album costs ${ae}. You pay ${t.who(D.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        if (!n.sales && !kt) Y.append(Ct("p", "Buying is paused right now.", "ppp-warn"));
        else if (kt) {
          if (_e) {
            const En = _n(`Pay ${ae} from my wallet`, () => void B(_e, vt.address, kt), "primary");
            En.disabled = !!o, Xt.append(En);
          } else kt.split ? (Y.append(Ct("p", "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), Xt.append(_n("Connect Stacks wallet", vu, "primary"))) : (Y.append(Ct("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Xt.append(_n("Connect Stacks wallet", vu, "primary")));
          if (!kt.split) {
            const En = Ct("div", "", "ppp-rel-pay"), Jn = (I, X, et) => {
              const q = Ct("p");
              return q.append(Ct("span", I), Ct("code", X), Or(`order-${et}:${kt.order}`, "Copy", () => X, "tiny", t.changed)), q;
            };
            En.append(Jn("Send", Yo(kt.amount) + " STX", "amount"), Jn("To", kt.to, "to"), Jn("Memo", kt.memo, "memo")), Y.append(En, Ct("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const he = _n("I have paid: check", () => void b(vt.address, kt, !0));
          he.disabled = Z.has(kt.order), Xt.append(he);
        } else {
          const he = _n(`Buy · ${ae}`, () => void K(D), "primary");
          he.disabled = v || !!o, Xt.append(he);
        }
      }
    } else {
      Y.append(Ct("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const kt = _n("Add to my player", () => {
        k("add", D.id).then((_e) => {
          var ae;
          _e && ((ae = c == null ? void 0 : c.view) == null ? void 0 : ae.id) === D.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      kt.disabled = v, Xt.append(kt);
    }
    return { lines: Y.lines, row: Xt };
  }
  function G(D) {
    if (!e) return [Ct("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: F, row: Y } = _(D, "under You");
    return [...F, ...Y.childElementCount ? [Y] : [], ...o ? [Ct("p", o, "ppp-cyan")] : [], ...s ? [Ct("p", s, "ppp-warn")] : []];
  }
  const Et = () => `${o}|${s}|${v}|${JSON.stringify(J(t.player().address))}|${O().map((D) => D.id + ":" + (D.copy ?? "")).join(",")}`, Dt = (D) => {
    const F = O().find((Y) => Y.id === D);
    return F ? F.copy ?? null : void 0;
  };
  let Tt = !1;
  function jt() {
    const D = e ? O() : [];
    if (!D.length) return null;
    const F = Ct("details", "", "ppp-release-manage");
    F.open = Tt, F.ontoggle = () => {
      Tt = F.open;
    };
    const Y = D.filter((vt) => vt.hidden).length;
    F.append(Ct("summary", `Albums I added (${D.length}${Y ? `, ${Y} hidden` : ""})`));
    const tt = t.player().unlocked;
    tt || F.append(Ct("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const vt of D) {
      const Rt = Ct("div", "", "ppp-release-row" + (vt.hidden ? " is-hidden" : "")), Xt = Ct("span", "", "ppp-release-row__t");
      Xt.append(Ct("b", vt.title), Ct("span", `${vt.subtitle || t.who(vt.artist)}${vt.hidden ? " · hidden" : ""}`));
      const Re = _n(vt.hidden ? "Show" : "Hide", () => void k(vt.hidden ? "show" : "hide", vt.id), "tiny"), Ie = _n("Remove", () => void k("remove", vt.id), "tiny");
      Re.disabled = Ie.disabled = !tt || v, Rt.append(Xt, Re, Ie), F.append(Rt);
    }
    return F.append(Ct("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), s && !c && F.append(Ct("p", s, "ppp-warn")), F;
  }
  let Wt = null, Pt = [], yt = null;
  const Mt = Ct("input");
  Mt.maxLength = 60, Mt.placeholder = "Title of the single, EP or album", Mt.setAttribute("aria-label", "Release title");
  const Q = Ct("input");
  Q.maxLength = 80, Q.placeholder = "Artist name shown under the title", Q.setAttribute("aria-label", "Artist name");
  const $t = Ct("input");
  $t.inputMode = "numeric", $t.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", $t.setAttribute("aria-label", "Cover inscription number");
  const A = Ct("input");
  A.inputMode = "decimal", A.placeholder = "Price in STX, e.g. 2 (0 makes it free)", A.setAttribute("aria-label", "Price in STX");
  let T = null;
  const V = (D, F, Y = "") => {
    T = (T == null ? void 0 : T.id) === D && T.what === F ? null : { id: D, what: F }, (T == null ? void 0 : T.what) === "price" && (A.value = Y), s = "", t.changed();
  };
  async function nt(D, F) {
    if (o) return;
    const Y = ML(A.value);
    if (Y === null || !TL(Y)) {
      s = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    o = "Sign in your wallet (nothing is spent)…", s = "", t.changed();
    try {
      const tt = { artist: D, release: F.id, price: Y.toString(), issued: t.now() }, vt = await t.sign(D, BL(tt));
      o = "Saving the price…", t.changed(), await t.json("/radio/release/price", Nl({ request: tt, signature: vt })), s = Y > 0n ? `Price set ✓ “${F.title}” now costs ${Yo(Y)} STX, paid straight to this wallet.` : `“${F.title}” is free again ✓`, T = null, Ut(D, !0);
    } catch (tt) {
      s = tt.message || "The price was not changed.";
    } finally {
      o = "", t.changed();
    }
  }
  const ht = (D) => `${location.origin}${location.pathname}?release=${D}`;
  function It(D) {
    Wt = { for: D, loading: !0 }, Pt = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(D)).then(
      (F) => {
        const Y = Array.isArray(F == null ? void 0 : F.songs) ? F.songs.filter((tt) => Number.isSafeInteger(tt == null ? void 0 : tt.id) && typeof tt.title == "string") : null;
        Wt = Y ? { for: D, songs: Y, more: !!F.more } : { for: D, error: "Your songs could not be read right now." };
      },
      (F) => {
        Wt = { for: D, error: F.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function Ut(D, F = !1) {
    !F && (yt == null ? void 0 : yt.for) === D && t.now() - yt.at < 6e4 || (yt = { for: D, list: (yt == null ? void 0 : yt.for) === D ? yt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(D)).then((Y) => {
      Array.isArray(Y == null ? void 0 : Y.releases) && (yt = { for: D, list: Y.releases.filter(Kd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function st(D) {
    if (!o) {
      o = "Checking your release…", s = "", t.changed();
      try {
        const F = $t.value.trim().replace(/^#/, ""), Y = g2({ title: Mt.value.trim(), subtitle: Q.value.trim(), tracks: [...Pt], cover: F ? Number(F) : null });
        o = "Sign in your wallet (nothing is spent)…", t.changed();
        const tt = { artist: D, hash: y2(Y), issued: t.now() }, vt = await t.sign(D, LL(tt));
        o = "Releasing…", t.changed();
        const Rt = await t.json("/radio/release/create", Nl({ definition: Y, request: tt, signature: vt }));
        s = `${Rt.existing ? "Already released" : "Released"} ✓ “${Rt.title}”. Its link is below.`, Pt = [], Mt.value = "", $t.value = "", t.audition.stop(), Ut(D, !0);
      } catch (F) {
        s = F.message || "Not released.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  const ut = () => {
    queueMicrotask(() => t.audition.stop());
  }, Qt = /* @__PURE__ */ new Set();
  function te(D) {
    const F = Pt.map((he) => D.find((En) => En.id === he)).filter((he) => !!he), Y = $t.value.trim().replace(/^#/, ""), tt = /^\d{1,9}$/.test(Y) ? Number(Y) : null, vt = t.art.cover(tt), Rt = F[0] ? t.art.song(F[0].id, !0) : null, Xt = Ct("div", "", "ppp-release-preview");
    Xt.append(Ct("p", "How it will look", "ppp-featured__h"));
    const Re = Ct("p", "", "ppp-release-in__h"), Ie = Ct("b", Mt.value.trim() || "Untitled"), kt = Ct("span", `${Q.value.trim() || t.who(t.main())} · ${F.length} ${F.length === 1 ? "song" : "songs"}`);
    Re.append(Ie, kt);
    const _e = Ct("div", "", "ppp-rel-top");
    _e.append(Ml(tt ? vt : Rt || "", "💿", "", "is-cover"), Re), Xt.append(_e, ft(F.map((he) => ({ id: he.id, title: he.title })), vt));
    const ae = F.filter((he) => t.art.song(he.id, !0) === null).length, fe = [];
    tt && !vt && fe.push(`Looking for an image in #${tt}… If none appears, that inscription is not a picture.`), ae && fe.push(`Finding artwork for ${ae} ${ae === 1 ? "song" : "songs"}…`), !ae && F.some((he) => t.art.song(he.id, !1) === "") && fe.push(`A numbered square is a song with no artwork of its own${vt ? ": it shows the cover, dimmed" : ""}.`);
    for (const he of fe) Xt.append(Ct("p", he, "ppp-mute"));
    return Mt.oninput = () => {
      Ie.textContent = Mt.value.trim() || "Untitled";
    }, Q.oninput = () => {
      kt.textContent = `${Q.value.trim() || t.who(t.main())} · ${F.length} ${F.length === 1 ? "song" : "songs"}`;
    }, $t.onchange = () => t.changed(), Xt;
  }
  function tn() {
    var Y;
    const D = t.main();
    if (!e || !D)
      return Wt && (Wt = null, Pt = [], ut()), null;
    const F = [Ct("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Wt && Wt.for !== D && (Wt = null, Pt = [], Qt.clear(), ut()), !Wt) F.push(_n("Show the songs in my wallet", () => It(D), "primary"));
    else if (Wt.loading) F.push(Ct("p", "Reading your wallet…", "ppp-cyan"));
    else if (Wt.error) F.push(Ct("p", Wt.error, "ppp-warn"), _n("Try again", () => It(D)));
    else if (!Wt.songs.length) F.push(Ct("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      F.push(Ct("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const tt = Ct("div", "", "ppp-release-songs");
      for (const Xt of Wt.songs) {
        const Re = Pt.indexOf(Xt.id), Ie = Ct("div", "", "ppp-release-song" + (Re >= 0 ? " is-on" : "")), kt = t.audition.state(Xt.id);
        kt !== "idle" && Qt.add(Xt.id);
        const _e = _n(kt === "playing" ? "❚❚" : kt === "loading" ? "…" : "▶", () => t.audition.toggle(Xt.id), "ppp-release-hear" + (kt === "playing" ? " is-on" : ""));
        _e.setAttribute("aria-label", kt === "playing" ? `Stop ${Xt.title}` : `Listen to ${Xt.title}`), _e.title = kt === "error" ? "This song could not be played just now" : kt === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const ae = t.art.song(Xt.id, Re >= 0 || Qt.has(Xt.id)), fe = _n("", () => {
          Pt = Re >= 0 ? Pt.filter((he) => he !== Xt.id) : [...Pt, Xt.id], t.changed();
        }, "ppp-release-pick");
        fe.setAttribute("aria-pressed", String(Re >= 0)), fe.append(Ct("i", Re >= 0 ? String(Re + 1) : "+"), Ct("b", Xt.title), Ct("span", kt === "error" ? "could not play" : `${Xt.artist ? Xt.artist + " · " : ""}#${Xt.id}`, kt === "error" ? "ppp-warn" : "")), Ie.append(_e, Ml(ae || "", ae === "" ? "♪" : "", ""), fe), tt.append(Ie);
      }
      F.push(tt), Wt.more && F.push(Ct("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !Q.value && Pt.length && (Q.value = ((Y = Wt.songs.find((Xt) => Xt.id === Pt[0])) == null ? void 0 : Y.artist) || "");
      const vt = Pt.length === 0 ? "release" : Pt.length === 1 ? "single" : Pt.length <= 6 ? "EP" : "album", Rt = _n(Pt.length ? `Sign and release this ${vt} · ${Pt.length} ${Pt.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void st(D), "primary");
      Rt.disabled = !Pt.length || !!o, F.push(Mt, Q, $t), Pt.length && F.push(te(Wt.songs)), F.push(Rt);
    }
    if (o && F.push(Ct("p", o, "ppp-cyan")), s && !c && F.push(Ct("p", s, /✓/.test(s) ? "ppp-ok" : "ppp-warn")), Ut(D), (yt == null ? void 0 : yt.for) === D && yt.list.length) {
      F.push(Ct("p", "Your releases", "ppp-featured__h"));
      for (const tt of yt.list) {
        const vt = Ct("div", "", "ppp-release-row"), Rt = Ct("span", "", "ppp-release-row__t"), Xt = BigInt(/^\d{1,12}$/.test(tt.price ?? "") ? tt.price : "0"), Re = Xt > 0n ? ` · ${Yo(Xt)} STX · ${(tt.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Rt.append(Ct("b", tt.title), Ct("span", `${nm(tt)} · added by ${tt.added.toLocaleString()} ${tt.added === 1 ? "player" : "players"}${Re}`)), vt.append(Rt, Or("release-link:" + tt.id, "Copy link", () => ht(tt.id), "tiny", t.changed)), n.sales) {
          const kt = _n("Price", () => V(tt.id, "price", Xt > 0n ? Yo(Xt) : ""), "tiny");
          kt.setAttribute("aria-expanded", String((T == null ? void 0 : T.id) === tt.id && T.what === "price")), vt.append(kt);
        }
        if (n.copies && t.copies) {
          const kt = _n("Send copies", () => V(tt.id, "copies"), "tiny");
          kt.setAttribute("aria-expanded", String((T == null ? void 0 : T.id) === tt.id && T.what === "copies")), vt.append(kt);
        }
        if (F.push(vt), (T == null ? void 0 : T.id) !== tt.id) continue;
        const Ie = Ct("div", "", "ppp-release-way");
        if (T.what === "price" && n.sales) {
          const kt = _n("Sign this price", () => void nt(D, tt), "primary");
          kt.disabled = !!o, Ie.append(
            Ct("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            A,
            kt
          );
        } else T.what === "copies" && n.copies && t.copies && Ie.append(...t.copies(D, { id: tt.id, title: tt.title }));
        Ie.childNodes.length && F.push(Ie);
      }
    }
    return F;
  }
  const We = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(Wt != null && Wt.songs) && !!t.main()), At = () => e ? O() : [];
  return { sync: M, albums: ct, banner: St, manage: jt, fold: tn, wantsArt: We, enabled: () => e === !0, all: At, isArchived: (D) => w().has(D) || At().some((F) => F.id === D && F.hidden), putAway: (D, F) => k(F ? "hide" : "show", D), removeAlbum: (D) => k("remove", D), gave: (D, F) => {
    const Y = t.player().address;
    Y && (E(Y, D, !0), Array.isArray(F) && g(Y, F, !0), t.changed());
  }, buyBox: G, buyState: Et, owned: Dt, note: () => s, busy: () => v };
}
const qd = "xtrata.radio.replace.v1", tr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Xo = (t, e, n = "") => {
  const r = tr("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, rm = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function jT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(qd) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(qd, v ? JSON.stringify(v) : null), t.changed();
  };
  let o = null, s = !1, i = "", c = !1;
  function a(v) {
    s || (o == null ? void 0 : o.for) === v && (o.n !== null || Date.now() - o.at < 3e4) || (s = !0, t.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (y) => {
        o = { for: v, n: Number.isSafeInteger(y == null ? void 0 : y.total) ? y.total : null, at: Date.now() };
      },
      () => {
        o = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      s = !1, t.changed();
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
    var N;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(qd, JSON.stringify(n)));
    const y = [], E = (J, rt) => y.push(tr("p", `Replacing your old player · step ${J} of 3 · ${rt}`, "ppp-cyan")), H = () => Xo("Stop · keep my old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      y.push(tr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? y.push(tr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Xo("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && y.push(tr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const J = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return y.push(tr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${J}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), y.push(Xo("Done", g, "quiet")), y;
    }
    if (!v.listening || n.removed)
      return n.removed ? (E(3, "claim your new player"), y.push(tr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), y.push(Xo("Hide this", g, "quiet")), y) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return E(1, "empty it"), y.push(tr("p", "Unlock your old player so it can be emptied."), Xo("Unlock my old player", t.unlock, "primary"), H()), y;
    const O = t.keepBoth(v), k = (J) => (E(1, "empty it"), y.push(tr("p", J, "ppp-warn")), O && y.push(Xo("Keep both players instead", () => {
      g(), O();
    }, "primary")), y.push(H()), y);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((o == null ? void 0 : o.for) !== n.old)
      return E(1, "empty it"), y.push(tr("p", "Checking what this player has…", "ppp-mute"), H()), y;
    if (o.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (o.n > 0) return k(`This player has ${o.n === 1 ? "an album" : `${o.n} albums`} of its own. Replacing it would leave ${o.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((N = v.award) == null ? void 0 : N.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((J) => ["prepared", "signed", "unknown", "pending"].includes(String(J.status))))
      return E(1, "empty it"), y.push(tr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), H()), y;
    if (v.balance === void 0)
      return E(1, "empty it"), y.push(tr("p", "Checking what it holds…", "ppp-mute"), H()), y;
    if (v.balance > t.dust(v))
      return E(1, "empty it"), y.push(tr("p", `It holds ${rm(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? y.push(Xo("Send everything back", t.returnAll, "primary")) : y.push(tr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Xo("Connect Stacks wallet", vu, "primary")), y.push(H()), y;
    E(2, "remove it from this device"), y.push(tr("p", v.balance > 0n ? `Empty ✓ (the ${rm(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), y.push(tr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const C = Xo(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (J) => {
        i = /cancel/i.test((J == null ? void 0 : J.message) || "") ? "" : (J == null ? void 0 : J.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return C.disabled = c || !!v.busy, y.push(C, H()), i && y.push(tr("p", i, "ppp-warn")), y;
  }
  return { active: d, claiming: h, start: u, stop: g, lines: w };
}
const on = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ga = (t, e, n = "") => {
  const r = on("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, RT = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) });
function zT(t) {
  const e = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, o = "", s = "", i = "", c = null;
  const a = (g) => {
    const w = (t.store.get(e(g)) || "").trim();
    return Ar(w) && w !== g ? w : "";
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
    if (!o) {
      o = g.id, s = "", t.changed();
      try {
        const v = await t.signGive(g.id, w, { title: g.title, copy: g.copy }), y = await t.json("/radio/release/give", RT(v));
        t.gave(y == null ? void 0 : y.albums, y == null ? void 0 : y.archived), s = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (v) {
        const y = (v == null ? void 0 : v.message) || "";
        s = /cancel/i.test(y) ? "" : y || "It was not given. Try again.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  function u(g) {
    const w = t.player();
    if (!w.address) return null;
    const v = w.address, y = [];
    if (y.push(on("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !w.unlocked)
      return y.push(on("p", "Unlock your player first.", "ppp-warn")), y;
    const E = a(v);
    if (c || (c = on("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !E) {
      c.value = i;
      const Z = ga("Move to this player", () => {
        const b = i.trim();
        if (!Ar(b)) {
          s = "Enter a Stacks address starting SP (a .btc name will not work here).", t.changed();
          return;
        }
        if (b === v) {
          s = "That is this player itself. Enter the other player’s address.", t.changed();
          return;
        }
        t.store.set(e(v), b), i = "", s = "", t.changed();
      }, "tiny"), R = on("div", "", "ppp-pick");
      return R.append(c, " ", Z), y.push(R), s && y.push(on("p", s, "ppp-warn")), y;
    }
    const H = on("p", "Moving to ", "");
    if (H.append(on("code", E, "ppp-addr-full"), " ", ga("Change", () => {
      t.store.set(e(v), null), t.changed();
    }, "tiny")), y.push(H), !g) return y;
    const O = t.busy() || !!o, k = t.copies();
    y.push(on("p", "1 · Your copies of editions", "ppp-cyan")), k.length || y.push(on("p", "This player has no copies of editions.", "ppp-mute"));
    for (const Z of k) {
      const R = on("p", `${Z.title} · No. ${Z.copy} `, "");
      if (Z.plays) R.append(on("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const b = ga(o === Z.id ? "Confirm in the box below…" : "Give to that player", () => void h(Z, E), "tiny");
        b.disabled = O, R.append(b);
      }
      y.push(R);
    }
    y.push(on("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const C = t.sent(), N = t.record(), J = (Z, R) => {
      const b = on("p", `#${Z} · ${R} `, ""), B = C[String(Z)];
      if (B) {
        b.append(on("span", B.to === E ? "on its way ✓ " : `sent to ${B.to} `, "ppp-ok"));
        const K = on("a", "tx");
        K.href = t.explorer(B.txid), K.target = "_blank", K.rel = "noopener", b.append(K);
      } else {
        const K = ga("Send", () => void t.sendInscription(Z, E), "tiny");
        K.disabled = O, b.append(K);
      }
      return b;
    };
    if (!n || n.for !== v || r) y.push(on("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) y.push(on("p", n.error, "ppp-warn"), ga("Try again", () => void d(v), "tiny"));
    else {
      const Z = n.view;
      Z.songs.length && y.push(on("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const R of Z.songs) y.push(J(R.id, `${R.title || "Song"} (song)`));
      for (const R of Z.images) R !== N && y.push(J(R, "image"));
      Z.more && y.push(on("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    N !== null && y.push(J(N, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && N === null && y.push(on("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), y.push(on("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), y.push(on("p", "3 · Last, the STX", "ppp-cyan"));
    const rt = t.linked();
    if (rt) y.push(on("p", `This player is linked to ${rt}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (t.returnTo() === E) y.push(on("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      y.push(on("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const Z = ga("Send returns to that player", () => t.setReturnTo(E), "tiny");
      Z.disabled = O, y.push(Z);
    }
    return y.push(on("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), s && y.push(on("p", s, /✓/.test(s) ? "ppp-ok" : "ppp-warn")), y;
  }
  return { body: u };
}
const Ft = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Xn = (t, e, n, r) => {
  const o = Ft("button", t, e);
  return o.type = "button", o.onclick = (s) => {
    s.stopPropagation(), n(s);
  }, r && o.setAttribute("aria-label", r), o;
}, VT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Yd = (t) => String(t).padStart(2, "0"), om = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), GT = (t) => t <= 8 ? 1 : 2;
function XT(t) {
  let e = [...t].reduce((r, o) => r * 33 + o.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const sm = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, KT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Wd = (t, e, n) => Math.min(n, Math.max(e, t)), qT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, _l = (t) => Math.cos(t * Math.PI / 180) > 0;
function N2(t) {
  const e = t.layout === "shop", n = Ft("section", e ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", e ? "Shop" : "Your albums");
  let r = "", o = null, s = "front", i = "book", c = !1, a = "", d = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let u = h(), g = h(), w = 0, v = 0, y = null;
  function E() {
    if (!y) return;
    const A = u, { body: T, zoom: V, faces: nt } = y;
    if (V.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, y.cd) {
      T.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, T.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const ht = -178 * A.lid;
      nt.lid && (nt.lid.style.transform = `translateZ(6px) rotateY(${ht.toFixed(2)}deg)`);
      const It = _l(A.yaw), Ut = _l(A.yaw + ht);
      H(nt.tray, It), H(nt.rear, !It), H(nt.out, Ut && (A.lid > 0.02 || It)), H(nt.in, !Ut && A.lid > 0.02);
    } else {
      T.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const ht = _l(A.yaw);
      H(nt.front, ht), H(nt.back, !ht), nt.rec && (nt.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), nt.wrap && (nt.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const H = (A, T) => {
    if (!A) return;
    const V = T ? "" : "hidden";
    A.style.visibility !== V && (A.style.visibility = V);
  };
  function O(A) {
    w = 0;
    const T = v ? Math.min(0.05, (A - v) / 1e3) : 1 / 60;
    v = A;
    const V = KT() ? 1 : 1 - Math.exp(-T * 9);
    let nt = !1;
    for (const ht of Object.keys(u)) {
      const It = g[ht] - u[ht];
      Math.abs(It) < (ht === "zoom" || ht === "lid" || ht === "rec" || ht === "shift" ? 1e-3 : 0.05) ? u[ht] = g[ht] : (u[ht] += It * V, nt = !0);
    }
    E(), nt ? w = requestAnimationFrame(O) : v = 0;
  }
  const k = () => {
    w || (v = 0, w = requestAnimationFrame(O));
  }, C = () => {
    u = { ...g }, E();
  };
  function N(A) {
    const T = /* @__PURE__ */ new Map();
    let V = null, nt = !1, ht = 0;
    const It = () => {
      const [ut, Qt] = [...T.values()];
      return ut && Qt ? Math.hypot(ut.x - Qt.x, ut.y - Qt.y) : 0;
    }, Ut = () => {
      const [ut] = [...T.values()];
      V = { x: ut.x, y: ut.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: It(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", (ut) => {
      T.set(ut.pointerId, { x: ut.clientX, y: ut.clientY }), T.size === 1 && (nt = !1), Ut();
    }), A.addEventListener("pointermove", (ut) => {
      if (!T.has(ut.pointerId) || !V) return;
      if (T.set(ut.pointerId, { x: ut.clientX, y: ut.clientY }), T.size >= 2) {
        const tn = It();
        V.dist > 0 && (g.zoom = Wd(V.zoom * (tn / V.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), nt = !0, C());
        return;
      }
      const Qt = ut.clientX - V.x, te = ut.clientY - V.y;
      if (!(!nt && Math.hypot(Qt, te) < 6)) {
        if (!nt) {
          nt = !0;
          try {
            A.setPointerCapture(ut.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = V.panX + Qt, g.panY = V.panY + te) : (g.yaw = V.yaw + Qt * 0.6, ut.pointerType === "mouse" && (g.pitch = Wd(V.pitch - te * 0.3, -35, 35))), C();
      }
    });
    const st = (ut) => {
      if (T.delete(ut.pointerId), T.size) {
        Ut();
        return;
      }
      if (V = null, nt) {
        rt();
        return;
      }
      if (ut.pointerType !== "mouse") {
        const Qt = Date.now();
        Qt - ht < 320 ? (J(g.zoom > 1.02 ? 1 : 2.2), ht = 0, nt = !0) : ht = Qt;
      }
    };
    A.addEventListener("pointerup", st), A.addEventListener("pointercancel", st), A.addEventListener("click", (ut) => {
      nt && (ut.stopPropagation(), ut.preventDefault(), nt = !1);
    }, !0), A.addEventListener("dblclick", (ut) => {
      ut.preventDefault(), J(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", (ut) => {
      ut.ctrlKey && (ut.preventDefault(), g.zoom = Wd(g.zoom * Math.exp(-ut.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), C());
    }, { passive: !1 });
  }
  function J(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), k();
  }
  function rt() {
    const A = b();
    if (!A) return;
    const T = !_l(g.yaw);
    T && s !== "back" ? (s = "back", Tt(A)) : !T && s === "back" && (s = "front", Tt(A));
  }
  const Z = (A, T, V) => (T ? A.style.backgroundImage = `url("${T.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${VT(V)} 45% 32%)`, A), R = (A, T) => Z(Ft("span", T), t.art(A), A.id), b = () => o ? t.albums().find((A) => A.key === o) : void 0;
  function B(A) {
    const T = Xn(`rk-sp${A.playing ? " is-on" : ""}${o === A.key ? " is-out" : ""}`, "", () => ot(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), V = Ft("span", "rk-sp-band");
    return V.append(Ft("span", "rk-sp-t", A.title), ...A.by ? [Ft("span", "rk-sp-b", A.by)] : []), T.append(R(A, "rk-sp-art"), V), T.setAttribute("aria-expanded", String(o === A.key)), T;
  }
  function K(A) {
    const T = Xn(`rk-lp${A.playing ? " is-on" : ""}${o === A.key ? " is-out" : ""}`, "", () => ot(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return T.append(R(A, "rk-lp-art")), T.setAttribute("aria-expanded", String(o === A.key)), T;
  }
  function P(A) {
    const T = Xn(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${o === A.key ? " is-out" : ""}`,
      "",
      () => ot(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), V = R(A, "rk-fc-art");
    return A.badge && V.append(Ft("span", "rk-fc-badge", A.badge)), T.append(V, Ft("b", "rk-fc-t", A.title), ...A.by ? [Ft("span", "rk-fc-b", A.by)] : [], ...A.tag ? [Ft("span", "rk-fc-tag", A.tag)] : []), T.setAttribute("aria-haspopup", "dialog"), T;
  }
  function ot(A) {
    if (A === null || o === A) {
      o = null, yt(!0);
      return;
    }
    o = A, s = "front", c = !1, d = !0, u = h(), g = h(), yt(!0), requestAnimationFrame(e ? () => {
      var T;
      return (T = n.querySelector(".rk-out .rk-close")) == null ? void 0 : T.focus({ preventScroll: !0 });
    } : () => {
      var T;
      return (T = n.querySelector(".rk-out")) == null ? void 0 : T.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function M(A, T) {
    const V = Ft("div", `rk-rear ${T}`);
    V.append(Ft("b", "rk-rear-t", A.title), Ft("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const nt = Ft("ol", "rk-songs"), ht = GT(A.songs.length);
    nt.style.setProperty("--cols", String(ht)), nt.style.setProperty("--rows", String(Math.ceil(A.songs.length / ht))), A.songs.forEach((st, ut) => {
      const Qt = Ft("li"), te = Xn("rk-song", "", () => t.play(A, st.id), `Play ${st.title}`);
      te.dataset.song = String(st.id), te.append(Ft("span", "rk-n", Yd(ut + 1)), Ft("span", "rk-st", st.title)), Qt.append(te), nt.append(Qt);
    });
    const It = Ft("div", "rk-rear-f"), Ut = Ft("span", "rk-bars");
    Ut.setAttribute("aria-hidden", "true");
    for (const st of XT(A.id)) {
      const ut = Ft("i");
      ut.style.width = `${st}px`, Ut.append(ut);
    }
    return It.append(Ft("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), Ut), V.append(nt, It), V;
  }
  function ct(A) {
    const T = Xn("rk-cdisc", "", () => t.play(A), `Play ${A.title}`), V = Z(Ft("span", "rk-cdisc-face"), t.art(A), A.id);
    return V.append(Ft("b", "rk-cdisc-t", A.title), Ft("span", "rk-cdisc-b", A.by), Ft("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Ft("span", "rk-hub")), T.append(V), T;
  }
  function ft(A) {
    const T = Ft("div", "rk-book"), V = Ft("div", "rk-book-h");
    V.append(Ft("b", "", A.title), Ft("span", "", A.by));
    const nt = Ft("div", "rk-tiles");
    return nt.style.setProperty("--cols", String(om(A.songs.length))), nt.style.setProperty("--rows", String(Math.ceil(A.songs.length / om(A.songs.length)))), A.songs.forEach((ht, It) => {
      const Ut = Xn("rk-tile", "", () => t.play(A, ht.id), `Play ${ht.title}`);
      Ut.dataset.song = String(ht.id);
      const st = Ft("span", "rk-tile-art"), ut = t.songArt(ht.id);
      ut ? Z(st, ut, A.id) : (Z(st, t.art(A), A.id), st.append(Ft("span", "rk-tile-no", Yd(It + 1)))), st.append(Ft("span", "rk-tile-now", "▶ PLAYING")), Ut.append(st, Ft("span", "rk-tile-t", `${Yd(It + 1)} · ${ht.title}`)), nt.append(Ut);
    }), T.append(V, nt), T;
  }
  function St(A) {
    const T = Ft("div", "rk-stage rk-cdstage"), V = Ft("div", "rk-zoom"), nt = Ft("div", "rk-case"), ht = Ft("div", "rk-face rk-tray");
    ht.append(ct(A));
    const It = M(A, "rk-face rk-cd-rear"), Ut = Ft("div", "rk-lid"), st = Ft("div", "rk-face rk-lid-out");
    st.append(R(A, "rk-front-art"), Ft("span", "rk-hinge")), A.copy && st.append(Ft("span", "rk-sticker", `${A.copy} · CD`)), st.addEventListener("click", () => Dt(A, "open"));
    const ut = Ft("div", "rk-face rk-lid-in");
    return ut.append(ft(A)), Ut.append(st, ut), nt.append(ht, It, Ut), V.append(nt), T.append(V), N(T), y = { stage: T, zoom: V, body: nt, faces: { tray: ht, rear: It, lid: Ut, out: st, in: ut }, cd: !0 }, T;
  }
  function _(A) {
    const T = Ft("div", "rk-stage rk-lpstage"), V = Ft("div", "rk-zoom"), nt = Ft("div", "rk-lpwrap"), ht = Ft("div", "rk-jacket"), It = Xn("rk-rec", "", () => t.play(A), `Play ${A.title}`), Ut = Ft("span", "rk-rec-spin");
    Ut.append(Z(Ft("span", "rk-rec-label"), t.art(A), A.id), Ft("span", "rk-rec-hole")), It.append(Ut);
    const st = Ft("div", "rk-face rk-jk-front");
    st.append(R(A, "rk-front-art")), A.copy && st.append(Ft("span", "rk-sticker", `${A.copy} · Vinyl`)), st.addEventListener("click", () => Dt(A, s === "out" ? "front" : "out"));
    const ut = M(A, "rk-face rk-jk-back");
    return ht.append(It, st, ut), nt.append(ht), V.append(nt), T.append(V), N(T), y = { stage: T, zoom: V, body: ht, faces: { front: st, back: ut, rec: It, wrap: nt }, cd: !1 }, T;
  }
  function G(A) {
    const T = Ft("div", "rk-acts"), V = A.format === "cd", nt = [Xn("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(A))];
    A.playing && nt.push(Xn("rk-btn", "Back to the radio", () => t.stop(A)));
    const ht = Xn("rk-btn", s === "back" ? "Front" : "Turn over", () => Dt(A, s === "back" ? "front" : "back"));
    if (V ? nt.push(Xn("rk-btn", s === "open" ? "Close case" : "Open case", () => Dt(A, s === "open" ? "front" : "open")), ht) : nt.push(Xn("rk-btn", s === "out" ? "Record back in" : "Take record out", () => Dt(A, s === "out" ? "front" : "out")), ht), !e) {
      const Ut = Xn("rk-btn", "Put away", () => {
        o = null, t.archive(A, !0), yt(!0);
      });
      Ut.disabled = t.busy(), nt.push(Ut);
    }
    T.append(...nt);
    const It = [];
    if (V && s === "open") {
      const Ut = Ft("div", "rk-parts");
      Ut.setAttribute("role", "group"), Ut.setAttribute("aria-label", "What to look at");
      const st = [["book", "Booklet"], ["disc", "Disc"], ...sm() ? [["both", "Both"]] : []];
      for (const [ut, Qt] of st) {
        const te = Xn("rk-part", Qt, () => {
          i = ut, Et(), Tt(A);
        });
        te.setAttribute("aria-pressed", String(i === ut)), Ut.append(te);
      }
      It.push(Ut);
    }
    return It.push(T, Ft("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom")), It;
  }
  function Et() {
    const A = b();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = qT(g.yaw, s === "back"), g.lid = s === "open" ? 1 : 0, g.rec = s === "out" ? 0.78 : 0.3, g.shift = s === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, k();
  }
  function Dt(A, T) {
    T === "open" && s !== "open" && (i = sm() ? "both" : "book"), s = T, Et(), Tt(A);
  }
  function Tt(A, T) {
    const V = n.querySelector(".rk-out");
    if (!V) return;
    V.dataset.view = s, V.dataset.part = i, V.querySelectorAll(".rk-parts, .rk-acts, .rk-tip").forEach((ht) => ht.remove());
    const nt = V.querySelector(".rk-detail") ?? V.querySelector(".rk-close");
    for (const ht of G(A)) V.insertBefore(ht, nt);
    Wt();
  }
  function jt(A) {
    var nt;
    const T = Ft("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${e ? " rk-sheet" : ""}`);
    d = !1, T.dataset.view = s, T.dataset.part = i, e && (T.setAttribute("role", "dialog"), T.setAttribute("aria-modal", "true"), T.setAttribute("aria-label", A.title));
    const V = (nt = t.detail) == null ? void 0 : nt.call(t, A);
    return V && V.classList.add("rk-detail"), T.append(
      A.format === "cd" ? St(A) : _(A),
      ...G(A),
      ...V ? [V] : [],
      Xn("rk-close", "✕", () => {
        o = null, yt(!0);
      }, e ? "Back to the shelves" : "Put it back on the rack")
    ), e && T.addEventListener("keydown", (ht) => {
      ht.key === "Escape" && (o = null, yt(!0));
    }), T;
  }
  function Wt() {
    const A = t.now(), T = b(), V = !!(T != null && T.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((nt) => nt.classList.toggle("is-now", !!(T != null && T.playing) && Number(nt.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((nt) => nt.classList.toggle("is-spin", V));
  }
  function Pt(A) {
    const T = Ft("div", "rk-arc");
    if (!A.length)
      return T.append(Ft("p", "rk-mute", "Nothing put away.")), T;
    for (const V of A) {
      const nt = Ft("div", "rk-arc-row"), ht = Ft("span", "rk-arc-t");
      ht.append(Ft("b", "", V.title), Ft("small", "", [V.by, V.format === "vinyl" ? "Vinyl" : "", V.copy].filter(Boolean).join(" · "))), nt.append(R(V, "rk-arc-art"), ht, Xn("rk-btn", "Back on the rack", () => t.archive(V, !1))), V.removable && nt.append(Xn("rk-btn rk-rm", "Remove", () => t.remove(V), `Remove ${V.title} from your player`));
      for (const It of nt.querySelectorAll("button")) It.disabled = t.busy();
      T.append(nt);
    }
    return T.append(Ft("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), T;
  }
  function yt(A = !1) {
    var Zt, Ue, Ze, D, F;
    const T = t.albums(), V = o ? T.find((Y) => Y.key === o) : void 0, nt = JSON.stringify([T.map((Y) => [Y.key, Y.archived, Y.playing, Y.copy, Y.format, Y.tag, Y.badge, !!t.art(Y)]), o, V == null ? void 0 : V.songs.map((Y) => !!t.songArt(Y.id)), c, t.note(), t.busy(), T.length ? "" : ((Zt = t.empty) == null ? void 0 : Zt.call(t)) ?? ""]), ht = ((Ue = t.stamp) == null ? void 0 : Ue.call(t)) ?? "";
    if (!A && nt === a) {
      if (ht !== r && V) {
        r = ht;
        const Y = n.querySelector(".rk-out .rk-detail"), tt = (Ze = t.detail) == null ? void 0 : Ze.call(t, V);
        tt && tt.classList.add("rk-detail"), Y && tt ? Y.replaceWith(tt) : Y ? Y.remove() : tt && ((D = n.querySelector(".rk-out .rk-close")) == null || D.before(tt));
      }
      Wt();
      return;
    }
    a = nt, r = ht;
    const It = T.filter((Y) => !Y.archived), Ut = T.filter((Y) => Y.archived);
    o && !It.some((Y) => Y.key === o) && (o = null), w && (cancelAnimationFrame(w), w = 0), y = null;
    const st = [], ut = Ft("div", "rk-head"), Qt = t.heading === void 0 ? "Your albums" : t.heading;
    if (Qt && ut.append(Ft("h3", "rk-h", Qt)), !e && (Ut.length || c)) {
      const Y = Xn("rk-arc-btn", `Archived (${Ut.length})`, () => {
        c = !c, o = null, yt(!0);
      });
      Y.setAttribute("aria-expanded", String(c)), ut.append(Y);
    }
    ut.childElementCount && st.push(ut);
    const te = t.note();
    te && st.push(Ft("p", "rk-warn", te)), c && st.push(Pt(Ut));
    const tn = It.filter((Y) => Y.format === "cd"), We = It.filter((Y) => Y.format === "vinyl");
    It.length || st.push(Ft("p", "rk-mute", ((F = t.empty) == null ? void 0 : F.call(t)) ?? (Ut.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const At = (Y, tt, vt, Rt) => {
      if (!tt.length) return;
      const Xt = Ft("div", `rk-shelf ${Rt}`);
      Xt.setAttribute("role", "list"), Xt.setAttribute("aria-label", Y);
      for (const Ie of tt) {
        const kt = vt(Ie);
        kt.setAttribute("role", "listitem"), Xt.append(kt);
      }
      st.push(Ft("p", "rk-lab", `${Y} · ${tt.length.toLocaleString()}`), Xt);
      const Re = tt.find((Ie) => Ie.key === o);
      Re && st.push(jt(Re));
    };
    e ? (At("CDs", tn, P, "rk-faces"), At("Vinyl", We, P, "rk-faces rk-faces--lp")) : (At("CDs", tn, B, "rk-cds"), At("Vinyl", We, K, "rk-crate")), e && document.documentElement.classList.toggle("rk-sheet-open", !!o);
    const qt = [...n.querySelectorAll(".rk-shelf")].map((Y) => Y.scrollLeft);
    n.replaceChildren(...st), [...n.querySelectorAll(".rk-shelf")].forEach((Y, tt) => {
      qt[tt] && (Y.scrollLeft = qt[tt]);
    }), y && (E(), JSON.stringify(u) !== JSON.stringify(g) && k()), Wt();
  }
  function Mt() {
    return !e && !t.albums().length ? null : (yt(), n);
  }
  return { render: Mt, takeOut: (A) => ot(A), current: () => o };
}
const im = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], am = "xtrata.radio.shop.format.v1", YT = 6e4, WT = { single: "Single", ep: "EP", album: "Album" }, rn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, cm = (t) => Number.isSafeInteger(t) && t >= 0;
function ZT(t) {
  const e = t == null ? void 0 : t.edition, n = e == null ? void 0 : e.content, r = e == null ? void 0 : e.terms;
  return !t || typeof t.id != "string" || typeof t.title != "string" || !Array.isArray(t.tracks) || !t.tracks.length || typeof t.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !cm(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![e.sold, e.reserved, e.remaining].every(cm) || typeof e.name != "string" ? null : { ...t, createdAt: Number(t.createdAt) || 0, edition: { ...e, soldOut: !!e.soldOut || e.sold >= n.size } };
}
const JT = (t) => t.edition.terms.inShop !== !1 && !(t.edition.terms.status === "ended" && !t.edition.soldOut && t.edition.terms.endedReason !== "sold-out"), QT = (t) => t.edition.terms.status === "on-sale" && !t.edition.soldOut, lm = (t) => BigInt(t.edition.terms.price) === 0n ? "Free" : `${Yo(t.edition.terms.price)} STX`, um = (t) => {
  const e = t.edition.terms.plays;
  return e && /^\d{1,12}$/.test(e) ? BigInt(e) : 0n;
};
function t7(t, e) {
  const n = [...t];
  return e === "price" ? n.sort((r, o) => Number(BigInt(r.edition.terms.price) - BigInt(o.edition.terms.price)) || o.createdAt - r.createdAt) : e === "left" ? n.sort((r, o) => Number(r.edition.soldOut) - Number(o.edition.soldOut) || r.edition.remaining - o.edition.remaining || o.createdAt - r.createdAt) : n.sort((r, o) => o.createdAt - r.createdAt), n;
}
function e7(t) {
  let e = { items: null, at: -1 / 0, error: "" }, n = !1, r = t.store.get(am) === "vinyl" ? "vinyl" : "cd", o = "", s = "new", i = (() => {
    try {
      const M = new URLSearchParams(location.search), ct = M.get("release");
      return ct && M.get("buy") === "1" ? ct : null;
    } catch {
      return null;
    }
  })();
  const c = /* @__PURE__ */ new Map();
  async function a() {
    if (!n) {
      n = !0;
      try {
        const M = await t.json("/radio/release/shop");
        if (!Array.isArray(M == null ? void 0 : M.editions)) throw new Error("unreadable");
        e = { items: M.editions.map(ZT).filter((ct) => !!ct && JT(ct)), at: Date.now(), error: "" };
      } catch {
        e = { items: e.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, t.changed();
      }
    }
  }
  const d = (M) => {
    var ct;
    return [M.title, M.subtitle, t.who(M.artist), ((ct = M.edition.content.notes) == null ? void 0 : ct.genre) ?? "", M.edition.name].join(" ").toLowerCase();
  }, h = () => {
    const M = e.items ?? [], ct = o.trim().toLowerCase();
    return t7(M.filter((ft) => ft.edition.content.format === r && (!ct || ct.split(/\s+/).every((St) => d(ft).includes(St)))), s);
  }, u = (M) => {
    if (t.owned(M.id) !== void 0) return "In your rack";
    if (M.edition.soldOut) return "Sold out";
    if (M.edition.terms.status === "paused") return "Not on sale";
    if (M.edition.remaining <= 5) return M.edition.remaining === 0 ? "Being bought" : `${M.edition.remaining} left`;
  }, g = (M) => {
    const ct = t.owned(M.id), ft = M.edition.content.size;
    return {
      key: "e:" + M.id,
      id: M.id,
      title: M.title,
      by: M.subtitle || t.who(M.artist),
      format: M.edition.content.format,
      songs: Er(M).map((St) => ({ id: St.id, title: St.title || `#${St.id}` })),
      ...typeof ct == "number" ? { copy: `No. ${ct} of ${ft.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: t.playing(M),
      tag: lm(M) + (um(M) > 0n ? " · plays incl." : ""),
      ...u(M) ? { badge: u(M) } : {}
    };
  }, w = () => (c.clear(), h().map((M) => (c.set("e:" + M.id, M), g(M))));
  function v(M) {
    const ct = c.get(M.key);
    if (!ct) return null;
    const ft = ct.edition, St = ft.content.size, _ = rn("div", "", "shp-deal");
    _.append(rn("p", [ft.name, ft.content.format === "vinyl" ? "Vinyl" : "CD", WT[ft.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), _.append(rn("h3", ct.title, "shp-t")), _.append(rn("p", `Released by ${ct.subtitle ? `${ct.subtitle} · ` : ""}${t.who(ct.artist)}`, "shp-by"));
    const G = rn("p", "", "shp-price");
    G.append(rn("b", lm(ct))), um(ct) > 0n && G.append(rn("span", ` + about ${(ft.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), _.append(G);
    const Et = ft.soldOut ? `Sold out · all ${St.toLocaleString()} copies have gone` : `${ft.sold.toLocaleString()} of ${St.toLocaleString()} sold · ${ft.remaining.toLocaleString()} left${ft.reserved ? ` (${ft.reserved.toLocaleString()} being paid for)` : ""}`;
    _.append(rn("p", Et, ft.soldOut ? "shp-count is-out" : "shp-count"));
    const Dt = t.owned(ct.id);
    if (ft.terms.status === "paused" && Dt === void 0) _.append(rn("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (Dt !== void 0 || QT(ct)) {
      const jt = rn("div", "", "shp-buy");
      jt.append(...t.buyBox(ct)), _.append(jt);
    }
    const Tt = ft.content.notes ?? {};
    if (Tt.genre && _.append(rn("p", Tt.genre, "shp-genre")), Tt.description) {
      const jt = rn("div", "", "shp-words");
      jt.append(rn("h4", "About it"), ...Tt.description.split(/\n{2,}/).map((Wt) => rn("p", Wt))), _.append(jt);
    }
    if (Tt.credits) {
      const jt = rn("div", "", "shp-words");
      jt.append(rn("h4", "Credits"), ...Tt.credits.split(/\n+/).map((Wt) => rn("p", Wt))), _.append(jt);
    }
    return _;
  }
  const y = N2({
    layout: "shop",
    heading: null,
    albums: w,
    art: (M) => {
      const ct = c.get(M.key);
      return ct ? t.coverArt(ct) : "";
    },
    songArt: t.songArt,
    now: t.now,
    play: (M, ct) => {
      const ft = c.get(M.key);
      ft && t.play(ft, ct);
    },
    stop: (M) => {
      const ct = c.get(M.key);
      ct && t.stop(ct);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: v,
    stamp: () => `${t.buyState()}|${e.at}`,
    empty: () => e.items ? e.error ? e.error : o.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${o.trim()}”.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : e.error || "Opening the shop…"
  }), E = rn("div", "", "shp"), H = rn("div", "", "shp-top"), O = rn("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), k = rn("div", "", "shp-fmt");
  k.setAttribute("role", "tablist"), k.setAttribute("aria-label", "Shelves");
  const C = (M) => {
    const ct = rn("button", "", "shp-fmt-b");
    return ct.type = "button", ct.setAttribute("role", "tab"), ct.dataset.f = M, ct.onclick = () => {
      r !== M && (r = M, t.store.set(am, M), y.takeOut(null), K(), t.changed());
    }, ct;
  }, N = C("cd"), J = C("vinyl");
  k.append(N, J);
  const rt = rn("div", "", "shp-find"), Z = rn("input");
  Z.type = "search", Z.placeholder = "Search the shop", Z.autocomplete = "off", Z.spellcheck = !1, Z.setAttribute("aria-label", "Search the shop"), Z.oninput = () => {
    o = Z.value, y.takeOut(null), t.changed();
  };
  const R = rn("select");
  R.setAttribute("aria-label", "Sort");
  for (const [M, ct] of im) {
    const ft = rn("option", ct);
    ft.value = M, R.append(ft);
  }
  R.onchange = () => {
    var M;
    s = ((M = im.find(([ct]) => ct === R.value)) == null ? void 0 : M[0]) ?? "new", t.changed();
  }, rt.append(Z, R);
  const b = rn("a", "Walk into the 3D record shop ↗", "shp-walk");
  b.href = t.walkUrl, b.target = "_blank", b.rel = "noopener", H.append(O, k, rt);
  const B = rn("div", "", "shp-body");
  E.append(H, B, b);
  function K() {
    const M = e.items ?? [], ct = (ft) => M.filter((St) => St.edition.content.format === ft).length;
    N.textContent = e.items ? `CDs · ${ct("cd")}` : "CDs", J.textContent = e.items ? `Vinyl · ${ct("vinyl")}` : "Vinyl";
    for (const ft of [N, J]) ft.setAttribute("aria-selected", String(ft.dataset.f === r));
  }
  function P(M) {
    if (!M)
      return y.current() && y.takeOut(null), E;
    if (!n && Date.now() - e.at > (e.error ? 15e3 : YT) && a(), i && e.items) {
      const ft = e.items.find((St) => St.id === i);
      if (i = null, ft) {
        r = ft.edition.content.format, o = "", Z.value = "", K();
        const St = y.render();
        St && B.firstChild !== St && B.replaceChildren(St), y.takeOut("e:" + ft.id);
      }
    }
    K();
    const ct = y.render();
    return ct && B.firstChild !== ct && B.replaceChildren(ct), E;
  }
  return { render: P, wants: () => !!i };
}
const dm = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, n7 = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, r7 = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, fm = { cd: "CD", vinyl: "Vinyl" }, Zd = 1e4, Jd = { description: 1e3, credits: 1e3, genre: 40 }, o7 = 10000n, s7 = (t) => Number(t / jn(no)), mt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Kn = (t, e, n, r) => {
  const o = mt("button", t, e);
  return o.type = "button", o.onclick = n, r && (o.dataset.k = r), o;
}, i7 = 5 * 6e4, Qd = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), a7 = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", hm = { single: "Single", ep: "EP", album: "Album" }, pi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Pl = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= w2 && r <= b2 ? r.toString() : null;
}, pm = (t) => t === "0" ? "" : pi(t).replace(/ STX$/, ""), tf = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= o7 ? r.toString() : null;
}, hi = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, c7 = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, ef = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1" }), nf = (t) => `about ${s7(BigInt(t)).toLocaleString()} plays`;
function l7(t, e) {
  let n, r = null, o = null, s = null, i = !1, c = !1, a = !1, d = !1, h = null, u = -1 / 0, g = !1, w, v = "closed", y = ef(), E = null, H = "", O = "", k = "", C = null, N = !1, J = !1, rt = 0, Z = "";
  Uc(() => {
    r != null && r.length && (rt++, yt());
  });
  const R = () => {
    rt++, yt();
  }, b = (Q) => {
    Q !== w && (w = Q, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: Q } })));
  };
  async function B(Q) {
    var nt, ht, It, Ut;
    if (g) return;
    g = !0, J || (J = !0, e.json("/radio/release/config").then((st) => {
      N = (st == null ? void 0 : st.playsIncluded) === !0, rt++, e.changed();
    }, () => {
      J = !1;
    }));
    const [$t, A, T, V] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(Q)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(Q)}`),
      h ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(Q)}`) : Promise.resolve(null)
    ]);
    if (g = !1, Q === n) {
      if (u = e.now(), $t.status === "fulfilled" && Array.isArray((nt = $t.value) == null ? void 0 : nt.songs) ? (r = $t.value.songs.filter((st) => Number.isSafeInteger(st == null ? void 0 : st.id) && typeof (st == null ? void 0 : st.title) == "string").map((st) => ({ id: st.id, title: st.title, artist: typeof st.artist == "string" ? st.artist : "" })), i = !1) : i = !0, A.status === "fulfilled" && Array.isArray((ht = A.value) == null ? void 0 : ht.releases) ? (o = A.value.releases, c = !1) : c = !0, T.status === "fulfilled" && T.value) {
        const st = /* @__PURE__ */ new Map();
        for (const ut of Array.isArray((It = T.value) == null ? void 0 : It.tracks) ? T.value.tracks : []) {
          const Qt = Number(ut == null ? void 0 : ut.id);
          Number.isSafeInteger(Qt) && st.set(Qt, { plays: Number.isFinite(ut == null ? void 0 : ut.paid_plays) ? ut.paid_plays : null, likes: Number.isFinite(ut == null ? void 0 : ut.onchain_likes) ? ut.onchain_likes : null });
        }
        h = st, a = !1;
      } else T.status === "rejected" && (a = !0);
      V.status === "fulfilled" && V.value ? Array.isArray((Ut = V.value) == null ? void 0 : Ut.images) ? (s = V.value.images.filter((st) => Number.isSafeInteger(st)), d = !1) : d = !0 : V.status === "rejected" && (d = !0), rt++, e.changed();
    }
  }
  const K = () => {
    u = -1 / 0, e.changed();
  }, P = (Q) => /Cancelled in the listening wallet|cancel/i.test((Q == null ? void 0 : Q.message) ?? "");
  async function ot(Q, $t) {
    var A;
    if (!H) {
      if (!e.signEdition) {
        k = "Signing is not available here.", R();
        return;
      }
      H = Q, k = "", O = "", R();
      try {
        return await $t();
      } catch (T) {
        k = P(T) ? "Not signed. Nothing changed." : (T == null ? void 0 : T.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        H = "", (A = e.show) == null || A.call(e, "masters"), R();
      }
    }
  }
  function M() {
    const Q = y, $t = Number(Q.size), A = Q.free ? "0" : Pl(Q.price), T = (ht) => (k = ht, R(), null);
    if (!Q.tracks.length) return T("Choose at least one song.");
    if (!Q.title.trim()) return T("Give it a title.");
    if (Q.cover === null) return T("Choose a cover.");
    if (!Number.isSafeInteger($t) || $t < 1 || $t > Zd) return T(`Copies: 1 to ${Zd.toLocaleString()}.`);
    if (A === null) return T("A price is free, or 0.1 to 1,000 STX.");
    const V = N && Q.withPlays && A !== "0" ? tf(Q.plays) : "0";
    if (V === null || V !== "0" && BigInt(V) >= BigInt(A)) return T("Plays included: at least 0.01 STX, and less than the price.");
    const nt = Object.fromEntries(["genre", "description", "credits"].map((ht) => [ht, Q[ht].trim()]).filter(([, ht]) => ht));
    return {
      draft: { artist: n, title: Q.title.trim(), format: Q.format, tracks: Q.tracks, cover: Q.cover, explicit: [], size: $t, notes: nt },
      terms: { price: A, status: Q.start, inShop: Q.inShop, ...V !== "0" ? { plays: V } : {} }
    };
  }
  async function ct() {
    const Q = M();
    if (!(!Q || H)) {
      H = "Checking your edition…", k = "", R();
      try {
        E = await e.json("/radio/release/edition/prepare", Qd({ draft: Q.draft })), v = "review";
      } catch ($t) {
        k = ($t == null ? void 0 : $t.message) || "Your edition could not be checked just now.";
      } finally {
        H = "", R();
      }
    }
  }
  async function ft() {
    var T;
    const Q = M();
    if (!Q || !E) return;
    const $t = E.content, A = await ot("Waiting for your player…", async () => {
      var nt;
      (nt = e.show) == null || nt.call(e, "you");
      const V = await e.signEdition("create", $t, Q.terms);
      return H = "Saving your edition…", R(), e.json("/radio/release/edition/create", Qd({ content: V.content, signature: V.signature, terms: V.terms, termsSignature: V.termsSignature }));
    });
    if (!A) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    O = `Made ✓ ${((T = A == null ? void 0 : A.edition) == null ? void 0 : T.label) ?? E.name}. ${Q.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", y = ef(), E = null, K();
  }
  async function St(Q, $t) {
    var ht, It;
    const A = Q.edition, T = { price: A.terms.price, status: A.terms.status, inShop: A.terms.inShop, ...A.terms.plays && A.terms.plays !== "0" ? { plays: A.terms.plays } : {}, ...$t };
    T.plays === "0" && delete T.plays;
    const V = await ot("Waiting for your player…", async () => {
      var st;
      (st = e.show) == null || st.call(e, "you");
      const Ut = await e.signEdition("terms", A.content, T);
      return H = "Saving…", R(), e.json("/radio/release/edition/terms", Qd({ request: Ut.terms, signature: Ut.termsSignature }));
    });
    if (!V) return;
    C = null;
    const nt = ((It = (ht = V == null ? void 0 : V.edition) == null ? void 0 : ht.terms) == null ? void 0 : It.status) ?? T.status;
    O = nt === "ended" ? `${A.label} has ended. No more copies will be sold.` : `Saved ✓ ${A.label}: ${pi(T.price)}, ${nt === "on-sale" ? "on sale" : "paused"}${T.inShop ? ", in the shop" : ""}.`, K();
  }
  function _(Q) {
    const $t = mt("span", "mst-art"), A = Q ? co(String(Q)) : "";
    if (A) {
      const T = document.createElement("img");
      T.src = A, T.alt = "", T.decoding = "async", $t.append(T);
    }
    return $t;
  }
  function G(Q) {
    const $t = mt("li", "mst-song"), A = Kn("mst-play", "", () => e.play(Q.id));
    A.setAttribute("aria-label", `Play ${Q.title}`);
    const T = mt("span", "mst-txt");
    T.append(mt("b", "", Q.title), mt("small", "", [Q.artist, `#${Q.id}`].filter(Boolean).join(" · ")));
    const V = h == null ? void 0 : h.get(Q.id), nt = mt("span", "mst-stats");
    return h && V ? (nt.append(mt("span", "", V.plays === null ? "▶ –" : `▶ ${V.plays.toLocaleString()}`), mt("span", "", V.likes === null ? "♥ –" : `♥ ${V.likes.toLocaleString()}`)), nt.title = `${V.plays === null ? "Paid plays unavailable" : hi(V.plays, "paid play")} · ${V.likes === null ? "likes unavailable" : hi(V.likes, "like")}`) : (a || h) && nt.append(mt("span", "mst-mute", "Plays unavailable")), A.append(_(Q.id), T, nt), $t.append(A), $t;
  }
  function Et(Q) {
    var nt;
    const $t = mt("li", "mst-rel"), A = mt("span", "mst-txt"), T = Q.tracks.length;
    A.append(mt("b", "", Q.title), mt("small", "", `${a7(T)} · ${hi(T, "song")}`));
    const V = mt("span", "mst-facts");
    return V.append(mt("span", "mst-price", pi(Q.price))), Q.price !== "0" && V.append(mt("span", "", `${hi(Q.sold, "sold", "sold")}`)), V.append(mt("span", "", `In ${hi(Q.added, "player")}`)), $t.append(_(Q.cover ?? ((nt = Q.tracks[0]) == null ? void 0 : nt.id)), A, V), $t;
  }
  function Dt(Q) {
    const $t = Q.edition, A = $t.content, T = $t.terms, V = mt("li", "mst-ed");
    V.dataset.ed = Q.id;
    const nt = mt("div", "mst-rel"), ht = mt("span", "mst-txt");
    ht.append(mt("b", "", A.title), mt("small", "", `${$t.name} · ${fm[A.format]} · ${hm[A.kind]} · ${hi(A.tracks.length, "song")}`));
    const It = mt("span", "mst-facts");
    It.append(mt("span", "mst-price", pi(T.price)), mt("span", "", `${$t.sold.toLocaleString()} of ${A.size.toLocaleString()} sold`));
    const Ut = T.status === "ended" ? c7[T.endedReason ?? "artist"] : T.status === "on-sale" ? T.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (T.plays && T.plays !== "0" && It.append(mt("span", "", `+ ${nf(T.plays)}`)), It.append(mt("span", `mst-state mst-${T.status}`, Ut)), nt.append(_(A.cover), ht, It), V.append(nt), T.status === "ended") return V;
    const st = mt("div", "mst-acts"), ut = !!H;
    if ((C == null ? void 0 : C.id) === Q.id && C.step === "price") {
      const Qt = mt("label", "mst-inline"), te = mt("input", "mst-in");
      te.inputMode = "decimal", te.value = C.price, te.dataset.k = `price-${Q.id}`, te.placeholder = "0 = free", te.setAttribute("aria-label", "New price in STX (0 for free)"), te.oninput = () => {
        C && (C.price = te.value);
      }, Qt.append(te, mt("span", "mst-unit", "STX"));
      const tn = [];
      if (N || T.plays && T.plays !== "0") {
        const We = mt("label", "mst-inline"), At = mt("input", "mst-in");
        At.inputMode = "decimal", At.value = C.plays, At.dataset.k = `plays-${Q.id}`, At.placeholder = "0 = album only", At.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), At.oninput = () => {
          C && (C.plays = At.value);
        }, We.append(mt("span", "mst-unit", "of it as plays"), At, mt("span", "mst-unit", "STX")), tn.push(We);
      }
      st.append(Qt, ...tn, Kn("mst-go", "Sign new price", () => {
        const We = (C == null ? void 0 : C.price.trim()) ?? "", At = We === "" || We === "0" ? "0" : Pl(We);
        if (At === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", R();
          return;
        }
        const qt = (C == null ? void 0 : C.plays.trim()) ?? "", Zt = !tn.length || qt === "" || qt === "0" || At === "0" ? "0" : tf(qt);
        if (Zt === null || Zt !== "0" && BigInt(Zt) >= BigInt(At)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", R();
          return;
        }
        St(Q, { price: At, plays: Zt });
      }, `save-${Q.id}`), Kn("mst-ghost", "Keep it", () => {
        C = null, R();
      }));
    } else (C == null ? void 0 : C.id) === Q.id && C.step === "end" ? st.append(
      mt("span", "mst-warn", `End it for good? The ${$t.remaining.toLocaleString()} unsold ${$t.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      Kn("mst-danger", "End for good", () => void St(Q, { status: "ended" })),
      Kn("mst-ghost", "Keep it", () => {
        C = null, R();
      })
    ) : st.append(
      Kn("mst-ghost", "Change price", () => {
        C = { id: Q.id, step: "price", price: pm(T.price) || "0", plays: T.plays && T.plays !== "0" ? pm(T.plays) : "0" }, k = "", R();
      }, `price-open-${Q.id}`),
      Kn("mst-ghost", T.status === "on-sale" ? "Pause" : "Put on sale", () => void St(Q, { status: T.status === "on-sale" ? "paused" : "on-sale" })),
      Kn("mst-ghost", T.inShop ? "Take out of shop" : "Put in shop", () => void St(Q, { inShop: !T.inShop })),
      Kn("mst-ghost mst-end", "End…", () => {
        C = { id: Q.id, step: "end", price: "", plays: "" }, k = "", R();
      })
    );
    for (const Qt of st.querySelectorAll("button")) Qt.disabled = ut;
    return V.append(st), V;
  }
  function Tt(Q, $t, A) {
    const T = mt("div", "mst-f"), V = mt("span", "mst-fl", Q);
    return T.append(V, A), $t && T.append(mt("small", "mst-hint", $t)), T;
  }
  function jt(Q, $t, A = "", T = !1) {
    const V = mt(T ? "textarea" : "input", "mst-in");
    return V.maxLength = $t, V.value = String(y[Q]), V.placeholder = A, V.dataset.k = `d-${Q}`, V.oninput = () => {
      y[Q] = V.value;
    }, V;
  }
  function Wt(Q, $t) {
    const A = mt("div", "mst-seg");
    A.setAttribute("role", "radiogroup");
    for (const [T, V] of $t) {
      const nt = Kn("mst-segb", V, () => {
        y[Q] = T, R();
      }, `d-${Q}-${T}`);
      nt.setAttribute("role", "radio"), nt.setAttribute("aria-checked", String(y[Q] === T)), A.append(nt);
    }
    return A;
  }
  function Pt() {
    var We;
    const Q = mt("section", "mst-make");
    if (Q.setAttribute("aria-label", "Make an edition"), v === "review" && E) {
      const At = E.content, qt = y, Zt = qt.free ? "Free" : pi(Pl(qt.price) ?? "x");
      Q.append(mt("h4", "mst-mh", "Check your edition"));
      const Ue = mt("div", "mst-rel"), Ze = mt("span", "mst-txt");
      Ze.append(mt("b", "", At.title), mt("small", "", `${E.name} · ${fm[At.format]} · ${hm[At.kind]}`)), Ue.append(_(At.cover), Ze);
      const D = mt("ol", "mst-tl");
      for (const tt of At.tracks) D.append(mt("li", "", ((We = r == null ? void 0 : r.find((vt) => vt.id === tt)) == null ? void 0 : We.title) ?? `#${tt}`));
      const F = mt("ul", "mst-sum");
      for (const tt of [
        `${At.size.toLocaleString()} ${At.size === 1 ? "copy" : "copies"}, numbered 1 to ${At.size.toLocaleString()}. One per player.`,
        (() => {
          const vt = N && qt.withPlays && !qt.free ? tf(qt.plays) : null;
          return `${Zt === "Free" ? "Free" : vt ? `${Zt} each: ${pi((BigInt(Pl(qt.price) ?? "0") - BigInt(vt)).toString())} paid straight to this player, and ${pi(vt)} into the buyer's player as ${nf(vt)} of this album` : `${Zt} each, paid straight to this player`}. ${qt.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${qt.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        At.art.length ? `Includes ${hi(At.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) F.append(mt("li", "", tt));
      Q.append(Ue, D, F, mt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Y = mt("div", "mst-acts");
      return Y.append(Kn("mst-go", "Sign in my player", () => void ft(), "sign"), Kn("mst-ghost", "Back", () => {
        v = "form", E = null, k = "", R();
      })), Q.append(Y), Q;
    }
    Q.append(mt("h4", "mst-mh", "New edition"));
    const $t = mt("ol", "mst-pick");
    for (const At of r ?? []) {
      const qt = y.tracks.indexOf(At.id), Zt = Kn(`mst-pk${qt >= 0 ? " on" : ""}`, "", () => {
        y.tracks = qt >= 0 ? y.tracks.filter((Ze) => Ze !== At.id) : [...y.tracks, At.id], y.cover !== null && !y.tracks.includes(y.cover) && !(s ?? []).includes(y.cover) && (y.cover = null), y.cover === null && y.tracks.length && !(s ?? []).length && (y.cover = y.tracks[0]), k = "", R();
      }, `pick-${At.id}`);
      Zt.setAttribute("aria-pressed", String(qt >= 0)), Zt.append(mt("span", "mst-no", qt >= 0 ? String(qt + 1) : "+"), _(At.id), mt("span", "mst-pkt", At.title));
      const Ue = mt("li");
      Ue.append(Zt), $t.append(Ue);
    }
    Q.append(Tt("Songs", "Tap them in the order they play. Tap again to take one out.", $t)), Q.append(Tt("Title", "", jt("title", 60, "Name of the release"))), Q.append(Tt("Format", "CD and vinyl are separate editions, each numbered on its own.", Wt("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const A = mt("div", "mst-covers"), T = [.../* @__PURE__ */ new Set([...y.tracks, ...s ?? []])];
    for (const At of T) {
      const qt = Kn(`mst-cv${y.cover === At ? " on" : ""}`, "", () => {
        y.cover = At, k = "", R();
      }, `cover-${At}`);
      qt.setAttribute("aria-pressed", String(y.cover === At)), qt.setAttribute("aria-label", y.tracks.includes(At) ? `Cover: the artwork of song #${At}` : `Cover: image #${At}`), qt.append(_(At), mt("small", "", `#${At}`)), A.append(qt);
    }
    const V = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : s === null ? "Reading the images this player holds…" : T.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    Q.append(Tt("Cover", V, A));
    const nt = jt("size", 5);
    nt.inputMode = "numeric", Q.append(Tt("Copies", `1 to ${Zd.toLocaleString()}. Each copy is numbered. Fixed for good.`, nt));
    const ht = mt("div", "mst-inline"), It = mt("label", "mst-check"), Ut = mt("input");
    if (Ut.type = "checkbox", Ut.checked = y.free, Ut.dataset.k = "d-free", Ut.onchange = () => {
      y.free = Ut.checked, R();
    }, It.append(Ut, document.createTextNode(" Free")), !y.free) {
      const At = jt("price", 12, "1");
      At.inputMode = "decimal", ht.append(At, mt("span", "mst-unit", "STX"));
    }
    if (ht.append(It), Q.append(Tt("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", ht)), N && !y.free) {
      const At = mt("div", "mst-f"), qt = mt("label", "mst-check"), Zt = mt("input");
      if (Zt.type = "checkbox", Zt.checked = y.withPlays, Zt.dataset.k = "d-withPlays", Zt.onchange = () => {
        y.withPlays = Zt.checked, R();
      }, qt.append(Zt, document.createTextNode(" Include plays with each copy")), At.append(qt), y.withPlays) {
        const Ue = mt("div", "mst-inline"), Ze = jt("plays", 12, "0.1");
        Ze.inputMode = "decimal", Ue.append(Ze, mt("span", "mst-unit", "STX of each price")), At.append(Ue, mt("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${nf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else At.append(mt("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      Q.append(At);
    }
    const st = mt("details", "mst-more");
    st.dataset.k = "d-more", st.append(
      mt("summary", "", "Notes (optional)"),
      Tt("Genre", "", jt("genre", Jd.genre, "e.g. Chiptune")),
      Tt("About it", "", jt("description", Jd.description, "A few words for the shop", !0)),
      Tt("Credits", "", jt("credits", Jd.credits, "Who made it", !0))
    ), (y.genre || y.description || y.credits) && (st.open = !0), Q.append(st);
    const ut = mt("label", "mst-check"), Qt = mt("input");
    Qt.type = "checkbox", Qt.checked = y.inShop, Qt.dataset.k = "d-shop", Qt.onchange = () => {
      y.inShop = Qt.checked;
    }, ut.append(Qt, document.createTextNode(" List it in the Xtrata record shop")), Q.append(Tt("Start", "", Wt("start", [["on-sale", "On sale"], ["paused", "Paused"]])), ut);
    const te = mt("div", "mst-acts"), tn = Kn("mst-go", "Check edition", () => void ct(), "check");
    return tn.disabled = !!H, te.append(tn, Kn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", R();
    })), Q.append(te), Q;
  }
  function yt() {
    var Ut;
    const Q = JSON.stringify([rt, n, !!r, i, c]);
    if (Q === Z && t.childElementCount) return;
    Z = Q;
    const $t = document.activeElement, A = $t && t.contains($t) ? $t.dataset.k : void 0, T = $t instanceof HTMLInputElement || $t instanceof HTMLTextAreaElement ? [$t.selectionStart, $t.selectionEnd] : null, V = (Ut = t.querySelector('[data-k="d-more"]')) == null ? void 0 : Ut.open, nt = [];
    if (nt.push(mt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const st = mt("p", "mst-warn", "Your masters could not be read just now. ");
      st.append(Kn("mst-again", "Try again", K)), nt.push(st);
    } else if (r) {
      const st = mt("ol", "mst-songs");
      for (const ut of r) st.append(G(ut));
      nt.push(mt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), st);
    }
    if (nt.push(mt("h3", "mst-h", "Your editions")), H && nt.push(mt("p", "mst-work", H)), k && nt.push(mt("p", "mst-warn", k)), O && !H && nt.push(mt("p", "mst-ok", O)), v !== "closed" && (r != null && r.length)) nt.push(Pt());
    else if (r != null && r.length) {
      const st = Kn("mst-go mst-new", "Make an edition", () => {
        v = "form", O = "", k = "", (s === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((ut) => {
          s = Array.isArray(ut == null ? void 0 : ut.images) ? ut.images : [], d = !Array.isArray(ut == null ? void 0 : ut.images);
        }, () => {
          d = !0;
        }).finally(R), R();
      }, "new");
      e.signEdition || (st.disabled = !0), nt.push(st);
    }
    const ht = (o ?? []).filter((st) => st.edition), It = (o ?? []).filter((st) => !st.edition);
    if (c && !o) nt.push(mt("p", "mst-warn", "Your editions could not be read just now."));
    else if (ht.length) {
      const st = mt("ol", "mst-eds");
      for (const ut of ht) st.append(Dt(ut));
      nt.push(st);
    } else o && v === "closed" && nt.push(mt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (It.length) {
      const st = mt("ol", "mst-rels");
      for (const ut of It) st.append(Et(ut));
      nt.push(mt("h3", "mst-h", "Earlier releases"), st);
    }
    if (t.replaceChildren(...nt), V) {
      const st = t.querySelector('[data-k="d-more"]');
      st && (st.open = !0);
    }
    if (A) {
      const st = t.querySelector(`[data-k="${CSS.escape(A)}"]`);
      if (st == null || st.focus(), T && (st instanceof HTMLInputElement || st instanceof HTMLTextAreaElement))
        try {
          st.setSelectionRange(T[0], T[1]);
        } catch {
        }
    }
  }
  function Mt(Q) {
    if (Q !== n && (n = Q, r = null, o = null, s = null, i = c = d = !1, u = -1 / 0, v = "closed", y = ef(), E = null, C = null, O = k = "", rt++, t.replaceChildren()), !Q) {
      b(!1);
      return;
    }
    !g && !H && e.now() - u > i7 && B(Q), b(!!(r != null && r.length)), r != null && r.length && yt();
  }
  return { render: Mt };
}
const u7 = [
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
function d7(t) {
  for (const [e, n] of u7) if (n.test(t)) return e;
  return null;
}
const M2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), _2 = (t) => /Android/.test(t);
function f7(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : M2(e) ? "x-safari-" + n.href : _2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const h7 = (t) => M2(t) ? "Safari" : _2(t) ? "Chrome" : "your browser", ya = "Xtrata Music player", p7 = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function gm(t, e = (n) => n) {
  var s, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((s = t.gate) == null ? void 0 : s.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: ya, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], o = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of o) {
    const d = t.standIn === a && p7.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${ya} · ${e(a)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: ya, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: ya, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: ya, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: ya, detail: "Open on this device." });
    }
  return r;
}
const rf = "xtrata.radio.novice", P2 = "xtrata.radio.novice.previewed.v1", ym = 6 * 6e4;
function g7(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(rf, r), n = r;
    else {
      if (r === "0")
        return e.set(rf, null), { on: !1, preview: !1 };
      n = e.get(rf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const y7 = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, mm = (t) => y7.test(t ?? ""), m7 = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, w7 = {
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
}, b7 = (t, e) => w7[t] ?? e;
function x7(t, e) {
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
const S7 = "Make your player once, with Face ID or your fingerprint, and the music starts.", v7 = "Checking your player…", gh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function H2(t) {
  try {
    const e = JSON.parse(t.get(P2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function k7(t, e) {
  const n = H2(t).filter((r) => r !== e);
  n.push(e), t.set(P2, JSON.stringify(n.slice(-50)));
}
function of(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...gh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : gh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > ym ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > ym ? { ...t, phase: "done" } : t;
  }
}
const Hl = (t) => t.phase === "open" || t.phase === "playing";
function A7(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const E7 = [100, 250, 500, 1e3], $7 = (t, e = no) => BigInt(t) * jn(e);
function I7(t, e = no, n = 0n) {
  const r = Zo - t - n;
  return r > 0n ? Number(r / jn(e)) : 0;
}
function L7(t, e = no, n = 0n) {
  const r = t === void 0 ? 0 : I7(t, e, n);
  return E7.map((o) => ({ plays: o, stx: $7(o, e), fits: t !== void 0 && o <= r }));
}
const C7 = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, T7 = (t) => C7[t.unit](t.amount), Sn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Xl = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function B7(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Xl(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Xl(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Xl(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function N7(t) {
  let e = null, n = 0, r = "stx";
  const o = (i) => {
    var a;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const c = i.filter((d) => d.fits);
    n = ((a = c.find((d) => {
      var h;
      return d.plays === ((h = i[1]) == null ? void 0 : h.plays);
    }) ?? c.at(-1)) == null ? void 0 : a.plays) ?? 0;
  };
  function s() {
    var w;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const c = L7(i.balance, i.fee, i.incoming);
    o(c);
    const a = A7(i.switches);
    (w = a.find((v) => v.id === r)) != null && w.on || (r = "stx");
    const d = [], h = Sn("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(Sn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Xl(i.playsLeft, "play", "plays")} left.`));
    const u = B7(i.done);
    if (u && d.push(Sn("p", "ppp-restock__done", u)), i.arriving)
      d.push(Sn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Sn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(Sn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = Sn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const H of c) {
        const O = Sn("button", "ppp-restock__pack" + (H.plays === n ? " is-on" : ""));
        O.type = "button", O.disabled = !H.fits, O.setAttribute("aria-pressed", String(H.plays === n)), O.append(Sn("b", "", H.plays.toLocaleString()), Sn("span", "", "plays")), O.onclick = () => {
          n = H.plays, s();
        }, v.append(O);
      }
      d.push(v);
      const y = Sn("div", "ppp-restock__ways");
      y.setAttribute("role", "group"), y.setAttribute("aria-label", "How to pay");
      for (const H of a) {
        const O = Sn("button", "ppp-restock__way" + (H.id === r ? " is-on" : ""));
        O.type = "button", O.disabled = !H.on, O.setAttribute("aria-pressed", String(H.id === r)), O.append(Sn("b", "", H.label), Sn("span", "", H.on ? H.blurb : "Soon")), O.onclick = () => {
          r = H.id, s();
        }, y.append(O);
      }
      d.push(y);
      const E = c.find((H) => H.plays === n);
      if (E && r === "stx") {
        const H = Sn("div", "ppp-restock__pay"), O = T7({ unit: "microSTX", amount: E.stx }), k = Sn("p", "ppp-restock__amount");
        k.append("Send ", Sn("b", "", O), " to your player:"), H.append(k, Sn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const C = Sn("div", "ppp-restock__row");
        C.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => ao(E.stx), "")), H.append(C), H.append(Sn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(H);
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
      }), document.body.appendChild(i), s(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: s,
    close() {
      e == null || e.close();
    }
  };
}
const lo = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), M7 = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function _7(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const o of Array.isArray(t) ? t : []) {
    const s = Number(o == null ? void 0 : o.id);
    if (!Number.isSafeInteger(s) || s < 0 || n.has(s)) continue;
    n.add(s);
    const i = e(s, { title: typeof o.title == "string" ? o.title : void 0, artist: typeof o.artist == "string" ? o.artist : void 0 });
    r.push({ id: s, title: M7(i.title) ? `#${s}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((o, s) => o.id - s.id);
}
function P7(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = lo(n.artist), o = e.get(r);
    o ? o.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function H7(t, e, n = "", r = 60) {
  const o = lo(e).split(/\s+/).filter(Boolean), s = lo(n);
  if (!o.length && !s) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = lo(c.artist), d = lo(c.title), h = String(c.id);
    if (s && a !== s) continue;
    let u = 0, g = !0;
    for (const w of o) {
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
const Mr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, wm = 12, U7 = 14, bm = (t) => [...t.trim()].length <= U7;
function O7(t, e) {
  let n = null, r = "idle", o = "", s = "", i = !1;
  const c = Mr("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Mr("div", "hint"), d = Mr("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), h = Mr("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const u = Mr("div", "likesTools");
  u.append(c), e.artistsMount ? (t.replaceChildren(u, a, h), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, a, d, h), c.oninput = () => {
    o = c.value, w();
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
        const C = Mr("button", "find-back", "Back to My player");
        C.type = "button", C.onclick = () => e.leaveAlbum(), a.append(" ", C);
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
      const C = Mr("button", "", "Try again");
      C.type = "button", C.onclick = () => {
        r = "idle", g();
      }, a.append(C), d.replaceChildren(), h.replaceChildren();
      return;
    }
    const y = P7(n), E = (C, N, J, rt = "", Z = "") => {
      const R = Mr("button", "find-chip" + (Z ? " " + Z : "") + (N ? " is-on" : ""), C);
      return R.type = "button", R.setAttribute("aria-pressed", String(N)), rt && (R.title = rt), R.onclick = J, R;
    }, H = (C, N, J = "") => E(N, lo(C.name) === lo(s), () => {
      var rt;
      s = lo(C.name) === lo(s) ? "" : C.name, w(), s && e.artistsMount && ((rt = t.scrollIntoView) == null || rt.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${C.name}’s ${C.songs === 1 ? "song" : `${C.songs} songs`}`, J);
    if (e.grid) {
      const C = y.filter((rt) => bm(rt.name)), N = y.filter((rt) => !bm(rt.name)), J = i ? N : N.filter((rt) => lo(rt.name) === lo(s));
      d.replaceChildren(
        ...C.map((rt) => H(rt, rt.name)),
        ...N.length ? [E(i ? "Fewer artists" : `${N.length} more ${N.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, w();
        }, "", "find-more")] : [],
        ...J.map((rt) => H(rt, `${rt.name} · ${rt.songs}`, "find-chip--long"))
      );
    } else {
      const C = i ? y : y.slice(0, wm);
      d.replaceChildren(
        ...C.map((N) => H(N, `${N.name} · ${N.songs}`)),
        ...y.length > wm ? [E(i ? "Fewer artists" : `All ${y.length} artists`, !1, () => {
          i = !i, w();
        })] : []
      );
    }
    const O = H7(n, o, s), k = e.current();
    h.replaceChildren(...O.songs.map((C) => {
      var rt, Z;
      const N = Mr("li", "lrow" + (C.id === k ? " now" : "")), J = Mr("button", "lt", C.title);
      if (J.type = "button", J.title = `Play “${C.title}”${C.artist ? ` by ${C.artist}` : ""}`, J.onclick = () => e.play(C.id), (rt = e.explicit) != null && rt.call(e, C.id)) {
        const R = Mr("span", "exp", "E");
        R.title = "Explicit lyrics: only plays when you choose it", J.append(" ", R);
      }
      if ((Z = e.liked) != null && Z.call(e, C.id)) {
        const R = Mr("span", "find-liked", "♥");
        R.title = "You like this song", R.setAttribute("role", "img"), R.setAttribute("aria-label", "Liked"), N.append(J, R);
      } else N.append(J);
      return N.append(Mr("span", "find-by", `${C.artist ? C.artist + " · " : ""}#${C.id}`)), N;
    })), a.textContent = !o.trim() && !s ? `${n.length.toLocaleString()} songs by ${y.length.toLocaleString()} artists. Search, or pick an artist.` : O.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : O.total > O.songs.length ? `Showing ${O.songs.length} of ${O.total.toLocaleString()}. Type more to narrow it down.` : `${O.total} ${O.total === 1 ? "song" : "songs"}${s ? ` by ${s}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: w };
}
function D7(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const xm = (t, e, n) => d2(h2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), F7 = 317, j7 = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, R7 = 15 * 6e4, z7 = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function sf(t, e) {
  return t.standalone ? null : e ? "prompt" : z7(t) ? "ios" : null;
}
const ka = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function V7(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function G7(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const _r = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, X7 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function K7(t, e, n = "safari") {
  const r = G7(n), o = _r("div", "a2hs-sheet a2hs-sheet--" + r.where);
  o.setAttribute("role", "dialog"), o.setAttribute("aria-modal", "true"), o.setAttribute("aria-label", ka.title);
  const s = _r("div", "a2hs-card"), i = _r("div", "a2hs-head"), c = _r("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = _r("div");
  a.append(_r("h2", "", ka.title), _r("p", "", ka.body)), i.append(c, a);
  const d = _r("ol", "a2hs-steps");
  r.steps.forEach((g, w) => {
    const v = _r("li");
    v.append(_r("i", "", String(w + 1)), _r("span", "", g)), d.append(v);
  });
  const h = _r("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(X7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = _r("button", "a2hs-close", ka.close);
  return u.type = "button", u.onclick = e, s.append(i, d, u), o.append(s, h), o.onclick = (g) => {
    g.target === o && e();
  }, o;
}
function q7(t) {
  let e = null, n = null, r = !1;
  const o = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, s = () => {
    const i = r ? null : sf(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", ka.label), t.button.title = ka.label, t.button.onclick = () => {
    var c;
    const i = sf(t.env(), !!e);
    if (i === "prompt" && e) {
      const a = e;
      e = null;
      try {
        a.prompt();
      } catch {
      }
      s();
      return;
    }
    i === "ios" && !n && (n = K7(t.icon, o, V7(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, s();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, o(), s();
  }), s(), { sync: s, kind: () => r ? null : sf(t.env(), !!e) };
}
const Sm = document.getElementById("ppp");
Sm && Y7(Sm);
function Y7(t) {
  var Gp, Xp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = wx(), o = (l) => t.querySelector(l), s = o(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const m = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), f = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${m.status}).`);
    return f;
  }, a = sC({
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
      const p = new Promise((pt, Lt) => {
        i.addEventListener("load", () => pt(), { once: !0 }), setTimeout(() => Lt(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", s.replaceChildren(i), await p;
      const m = new lx({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), j = (pt, Lt) => f.has(pt) ? m.request(pt, Lt) : Promise.race([
        m.request(pt, Lt),
        new Promise((Bt, pe) => setTimeout(() => pe(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await j("listening.status"), { request: j };
    },
    chain: {
      verify: jL,
      balance: zL,
      account: RL,
      owner: VL,
      broadcast: GL,
      transaction: XL,
      confirmedNonce: async (l) => {
        const p = await Qs(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Pd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, m) => new Promise((f, j) => Sy({
      recipient: p,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Ul(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (pt) => f(pt.txId || ""),
      onCancel: () => j(new Error("Deposit cancelled. Nothing was sent.")),
      onError: j
    })),
    validate: KL,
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
    changed: () => be(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, m;
      return y.funder(l, () => WL(l, Qs), !!((m = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && m.enabled));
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
    history: (l, p) => QL(l, (m) => Qs(m), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const m = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), f = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((j) => (j == null ? void 0 : j.id) === p) : null;
      if (!f || typeof f.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: f.liked, by: Array.isArray(f.by) ? f.by.filter((j) => typeof j == "string") : f.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => yo(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, m, f, j, pt) => new Promise((Lt, Bt) => Sy({
    recipient: f,
    amount: j.toString(),
    memo: pt,
    stxAddress: m,
    network: new Ul(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (pe) => Lt(pe.txId || ""),
    onCancel: () => Bt(new Error(p)),
    onError: Bt
  })), h = (l, p) => new Promise((m, f) => {
    const [j, pt] = p.split.contract.split(".");
    qI({
      contractAddress: j,
      contractName: pt,
      functionName: "send-many",
      functionArgs: NL({ ...p.split, memo: p.memo }),
      postConditionMode: ri.Deny,
      postConditions: [xI(l, Fa.Equal, BigInt(p.amount))],
      network: new Ul(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (Lt) => m(Lt.txId || ""),
      onCancel: () => f(new Error("Payment cancelled. Nothing was sent.")),
      onError: f
    });
  }), u = (l) => y.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, g = (l) => u(l) && l.canForget ? () => {
    w.start(l), be(a.snapshot());
  } : null, w = jT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => u(l),
    who: (l) => Le(l),
    changed: () => be(a.snapshot()),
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
  }), v = () => ({ quick: !!y.incomingStarter(), ...w.claiming() ? { another: !0 } : {} }), y = sT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, m, f) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, m, f),
    sign: (l, p) => Pd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => u(l),
    replaceOld: (l) => g(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, m, f) => {
      N.invalidate(), await a.albumArriving(l, p, m, f);
    } },
    who: (l) => Le(l),
    changed: () => be(a.snapshot()),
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
      if (!Yc()) return;
      const p = a.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let H;
  const O = (l) => {
    l !== H && (H = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, k = document.getElementById("mastersBox"), C = k ? l7(k, {
    json: c,
    now: Date.now,
    changed: () => be(a.snapshot()),
    signEdition: (l, p, m) => a.signEdition(l, p, m),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, N = gT({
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
    changed: () => be(a.snapshot()),
    archived: (l) => P.isArchived(l)
  }), J = {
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
  }, rt = g7(location.search, J);
  rt.on && (document.documentElement.dataset.novice = rt.preview ? "preview" : "1");
  const Z = (l) => rt.on && l.solo, R = rt.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), b = R ? document.getElementById("album") : null, B = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, K = b ? tm(b, B) : null, P = FT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Pd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, m, f) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, m, f),
    paySplit: h,
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      N.invalidate(), be(a.snapshot());
    },
    copies: (l, p) => {
      var m;
      return y.copies(l, p, ((m = a.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => En(l, !0),
    who: (l) => Le(l),
    art: { song: (l, p) => p && co(String(l)) || Tl(String(l)), cover: (l) => ma(l) },
    audition: _T({
      changed: () => be(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => be(a.snapshot()),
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
  }), ot = zT({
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
    changed: () => be(a.snapshot()),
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
  }), M = b ? DT(b) : null, ct = "xtrata.radio.award.later.v1";
  let ft = "ready", St = !1, _ = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(ct) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), G = !1;
  const Et = "xtrata.radio.tier.v1";
  let Dt = (() => {
    const l = J.get(Et);
    return Cl(l) ? Ai(l) : null;
  })();
  const Tt = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function jt(l) {
    var j;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let pt = null;
      try {
        pt = l.gift && !l.gift.player && l.gift.drop === "players" ? JC(BigInt(l.gift.amount)) : null;
      } catch {
        pt = null;
      }
      ((j = l.award) == null ? void 0 : j.state) === "claimed" && l.award.holds === !1 && (pt = null), ((pt == null ? void 0 : pt.id) ?? null) !== ((Dt == null ? void 0 : Dt.id) ?? null) && (Dt = pt, J.set(Et, pt ? pt.id : null));
    }
    const p = document.documentElement;
    Dt ? p.dataset.tier = Dt.id : delete p.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let f = m.querySelector(".ppp-tier");
    if (!Dt) {
      f == null || f.remove();
      return;
    }
    f || (f = U("span", "", "ppp-tier"), m.append(f)), f.dataset.tier = Dt.id, f.textContent = `${Dt.mark} ${Dt.name.toUpperCase()} PLAYER`, f.title = `A ${Dt.name} player from the Xtrata Music giveaway`;
  }
  const Wt = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), Pt = document.getElementById("a2hs");
  Pt && q7({
    button: Pt,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Wt })
  });
  let yt = rt.on ? F7 : null, Mt = !1, Q = 0, $t = "";
  rt.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : j7(l == null ? void 0 : l.song) ? l.song : yt;
    p !== yt && !Mt && (yt = p, be(a.snapshot()));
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
  })(), T = (l) => {
    var f, j, pt;
    if (!Mt || yt === null) return !1;
    if (Date.now() - Q > R7 || l.step === "ready")
      return l.step !== "ready" && (Mt = !1), !1;
    const p = (j = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : j.call(f), m = Number((pt = p == null ? void 0 : p.nowPlaying) == null ? void 0 : pt.tokenId);
    return Date.now() - Q < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== yt ? (Mt = !1, !1) : !0;
  };
  function V() {
    const l = window.XtrataRadio;
    if (!(yt === null || !(l != null && l.playToken))) {
      Mt = !0, Q = Date.now(), a.holdFirstPlay(), be(a.snapshot());
      try {
        l.playToken(yt);
      } catch {
        Mt = !1;
      }
    }
  }
  const nt = () => {
    var f, j;
    if (!Mt || yt === null) return null;
    const l = (j = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : j.call(f), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === yt ? l.nowPlaying : null, m = rd.get(yt);
    return { title: (p == null ? void 0 : p.title) || (m == null ? void 0 : m.title) || "", artist: (p == null ? void 0 : p.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${yt}`, playing: !!(l != null && l.playing) };
  }, ht = rt.on && b ? AT(b) : null, It = Date.now();
  let Ut = !1, st = null, ut = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Qt = () => {
    ut = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    be(a.snapshot());
  }, te = (l, p) => {
    var pt;
    if (!ht || p || ut) return null;
    if (!l.gate || l.step === "loading" || (Ut = !0), !Ut) return Date.now() - It < 1e4 ? "checking" : null;
    if (!Z(l) || w.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return y.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((pt = l.gift) != null && pt.player), j = f && !l.entries.some((Lt) => Lt.kind === "play");
    return l.step === "fund" && j ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (st === "landed" || st === "arriving" && (j || Mt)) ? "landed" : l.step === "loading" && st !== "checking" ? st : null;
  };
  let tn = !1;
  const We = (() => {
    try {
      return D7(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function At(l, p, m = [], f) {
    if (!ht) return;
    const j = f !== void 0 ? f : te(l, p);
    if (st = j, delete document.documentElement.dataset.noviceBoot, !j) {
      ht.render(null, p);
      return;
    }
    const pt = [...m];
    j === "arriving" && l.arrival && pt.push(li(l.arrival)), l.step === "unsupported" ? pt.push(U("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && pt.push(U("p", l.error, "ppp-warn"));
    const Lt = j === "gift" ? y.incomingStarter() : null;
    Lt && (yt === null || We) && !tn && l.step === "intro" && !l.busy && !l.armed && !l.error && !mo && (tn = !0, a.create({ quick: !0, ...w.claiming() ? { another: !0 } : {} })), ht.render({
      mode: j,
      status: pt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !mo,
      plays: Lt ? Lt.plays : j === "landed" ? l.playsLeft : null,
      from: (Lt == null ? void 0 : Lt.from) ?? null,
      tier: Dt,
      mystery: Tt,
      spot: A,
      installed: Wt,
      intro: Lt && yt !== null && !We && l.step === "intro" ? { ready: !0 } : null,
      now: nt(),
      albums: j === "landed" ? Ie.map((Bt) => ({ title: Bt.title, by: Bt.subtitle, cover: ma(Bt.cover), run: () => {
        Qt(), En(Bt, !0);
      } })) : [],
      claimNew: j === "back" ? u(l) : null,
      replaceOld: j === "back" ? g(l) : null,
      start: () => {
        Lt && yt !== null && !We && V(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => Ue(),
      full: () => {
        var Ke, Ce, ee;
        const Bt = window.XtrataRadio, pe = j === "landed" && !((Ce = (Ke = Bt == null ? void 0 : Bt.getState) == null ? void 0 : Ke.call(Bt)) != null && Ce.playing);
        Mt = !1, Qt(), pe && ((ee = Bt == null ? void 0 : Bt.playPause) == null || ee.call(Bt));
      }
    });
  }
  ht && setTimeout(() => {
    Ut || be(a.snapshot());
  }, 10100), Uc(() => {
    (ht != null && ht.showing() || document.documentElement.dataset.asking || P.wantsArt()) && be(a.snapshot());
  });
  const Zt = N7({
    input: () => {
      var j, pt, Lt, Bt;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (j = l.likeFunds) == null ? void 0 : j.balance };
      if (!p.address) return null;
      const m = l.slot === 0 ? l.entries : [], f = m.filter((pe) => pe.kind === "play" && pe.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : Pe(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((pt = l.gate) == null ? void 0 : pt.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((Lt = l.gate) == null ? void 0 : Lt.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((pe) => pe.recipient)).size, likes: m.filter((pe) => pe.kind === "like" && pe.status === "confirmed" && pe.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Bt = l.likeFunds) != null && Bt.pending)
      };
    },
    copyButton: (l, p, m, f) => Or(l, p, m, f, () => {
      be(a.snapshot());
    })
  }), Ue = () => {
    if (!a.snapshot().unproven) {
      Zt.open();
      return;
    }
    a.prove().then((l) => {
      l && Zt.open();
    });
  }, Ze = document.getElementById("albumList"), D = Ze ? tm(Ze, B, { list: !0 }) : null, F = "xtrata.radio.album.last.v1", Y = () => {
    try {
      const l = JSON.parse(localStorage.getItem(F) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let tt = "";
  const vt = (l) => {
    const p = JSON.stringify(l);
    if (p !== tt) {
      tt = p;
      try {
        localStorage.setItem(F, p);
      } catch {
      }
    }
  };
  let Rt = null;
  window.XtrataRadioLikeHandler = (l) => {
    var m;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (m = a.snapshot().likeFunds) != null && m.album && (Lr = !0), Xr();
    const p = Fo(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let Xt;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Re = (l) => {
    var m, f;
    const p = window.XtrataRadioListeningIdentity();
    p !== Xt && (Xt = p, (f = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || f.call(m));
  };
  let Ie = [], kt = 0, _e = !1, ae = null;
  const fe = (l) => {
    var p, m;
    _e || !((m = (p = l.gate) == null ? void 0 : p.gifts) != null && m.enabled) || Date.now() - kt < 6e4 || (kt = Date.now(), c("/radio/gift/featured").then((f) => {
      Ie = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((j) => j && typeof j.id == "string" && typeof j.title == "string" && Array.isArray(j.tracks) && j.tracks.length > 0).slice(0, 6), _e = !0, Ie.length && be(a.snapshot());
    }).catch(() => {
    }));
  }, he = (l) => {
    var p;
    return ae && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? ae : null;
  }, En = (l, p = !1) => {
    var f, j;
    ae = l, be(a.snapshot());
    const m = l && p ? Er(l)[0] : null;
    m && ((j = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || j.call(f, m.id));
  }, Jn = /* @__PURE__ */ new Map(), I = () => {
    var Bt, pe, Ke, Ce, ee, Ve, Gt, De, de;
    const l = a.snapshot(), p = [], m = /* @__PURE__ */ new Set(), f = (Kt) => Er(Kt).map((dn) => ({ id: dn.id, title: dn.title }));
    Jn.clear();
    const j = l.slot === 0 && !((Bt = l.gift) != null && Bt.player);
    for (const Kt of Ie)
      m.add(Kt.id), Jn.set(Kt.id, Kt), p.push({ key: "f:" + Kt.id, id: Kt.id, title: Kt.title, by: Kt.subtitle, format: "cd", songs: f(Kt), removable: !1, archived: P.isArchived(Kt.id), playing: j && (ae == null ? void 0 : ae.id) === Kt.id });
    const pt = new Set(N.all().map((Kt) => {
      var dn;
      return (dn = Kt.player) == null ? void 0 : dn.id;
    }).filter(Boolean)), Lt = new Map(P.all().map((Kt) => [Kt.id, Kt]));
    for (const Kt of P.all()) {
      if (m.has(Kt.id) || pt.has(Kt.id)) continue;
      m.add(Kt.id), Jn.set(Kt.id, Kt);
      const dn = (Ke = (pe = Kt.edition) == null ? void 0 : pe.content) == null ? void 0 : Ke.size;
      p.push({
        key: "r:" + Kt.id,
        id: Kt.id,
        title: Kt.title,
        by: Kt.subtitle || Le(Kt.artist),
        format: ((ee = (Ce = Kt.edition) == null ? void 0 : Ce.content) == null ? void 0 : ee.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(Kt),
        ...Kt.copy ? { copy: dn ? `No. ${Kt.copy} of ${dn.toLocaleString()}` : `No. ${Kt.copy}` } : {},
        removable: !0,
        archived: P.isArchived(Kt.id),
        playing: j && (ae == null ? void 0 : ae.id) === Kt.id
      });
    }
    for (const Kt of N.all()) {
      const dn = Kt.player;
      if (!dn) continue;
      Jn.set("s:" + Kt.slot, dn);
      const Mn = Lt.get(dn.id), zo = (Gt = (Ve = Mn == null ? void 0 : Mn.edition) == null ? void 0 : Ve.content) == null ? void 0 : Gt.size;
      p.push({
        key: "s:" + Kt.slot,
        id: dn.id,
        title: dn.title,
        by: dn.subtitle,
        format: ((de = (De = Mn == null ? void 0 : Mn.edition) == null ? void 0 : De.content) == null ? void 0 : de.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(dn),
        ...Mn != null && Mn.copy ? { copy: zo ? `No. ${Mn.copy} of ${zo.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: P.isArchived(dn.id),
        playing: l.slot === Kt.slot
      });
    }
    return p;
  }, X = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), et = (l) => {
    var p, m;
    l && ((m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l));
  }, q = N2({
    albums: I,
    songArt: (l) => co(String(l)) || Tl(String(l)) || "",
    now: () => {
      var m, f, j;
      const l = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m), p = Number((j = l == null ? void 0 : l.nowPlaying) == null ? void 0 : j.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var f;
      const p = Jn.get(l.key.startsWith("s:") ? l.key : l.id), m = p ? (f = Er(p)[0]) == null ? void 0 : f.id : void 0;
      return (p == null ? void 0 : p.cover) != null && ma(p.cover) || ((p == null ? void 0 : p.cover) != null ? co(String(p.cover)) : "") || (m ? co(String(m)) : "");
    },
    play: (l, p) => {
      const m = a.snapshot();
      if (l.key.startsWith("s:")) {
        const pt = Number(l.key.slice(2));
        if (m.slot === pt) {
          et(p), X();
          return;
        }
        Promise.resolve(a.openAlbum(pt)).then(() => {
          const Lt = a.snapshot();
          if (Lt.slot !== pt || Lt.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => et(p), 300), X();
        });
        return;
      }
      const f = Jn.get(l.id);
      if (!f) return;
      const j = () => {
        if (l.playing && !p) {
          X();
          return;
        }
        En(f, !p), et(p), X();
      };
      m.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && j();
      }) : j();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : En(null);
    },
    archive: (l, p) => void P.putAway(l.id, p),
    remove: (l) => void P.removeAlbum(l.id),
    note: () => P.note(),
    busy: () => P.busy()
  }), dt = document.getElementById("shopBox"), wt = () => document.documentElement.getAttribute("data-tab");
  let Jt = !1;
  const Vt = dt ? e7({
    json: c,
    who: (l) => Le(l),
    coverArt: (l) => {
      var m;
      const p = (m = Er(l)[0]) == null ? void 0 : m.id;
      return l.cover != null && ma(l.cover) || (l.cover != null ? co(String(l.cover)) : "") || (p ? co(String(p)) : "");
    },
    songArt: (l) => co(String(l)) || Tl(String(l)) || "",
    now: () => {
      var m, f, j;
      const l = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m), p = Number((j = l == null ? void 0 : l.nowPlaying) == null ? void 0 : j.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    playing: (l) => {
      var m;
      const p = a.snapshot();
      return p.slot === 0 && !((m = p.gift) != null && m.player) && (ae == null ? void 0 : ae.id) === l.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (l, p) => {
      const m = () => {
        if (!p && (ae == null ? void 0 : ae.id) === l.id) {
          X();
          return;
        }
        En(l, !p), et(p);
      };
      a.snapshot().slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => En(null),
    buyBox: (l) => P.buyBox(l),
    buyState: () => P.buyState(),
    owned: (l) => P.owned(l),
    changed: () => be(a.snapshot()),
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
  }) : null, ce = () => {
    if (!Vt || !dt) return;
    const l = Vt.render(wt() === "shop");
    dt.firstChild !== l && dt.replaceChildren(l), Vt.wants() && wt() !== "shop" && !Jt && (Jt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => be(a.snapshot())), Vt && ((Gp = document.querySelector("#tabs [data-t=shop]")) == null || Gp.removeAttribute("hidden"));
  let ue = gh(), me = null;
  const Ne = (l) => {
    const p = rt.preview && !mo && l.step === "intro" ? y.incomingAlbum() : null;
    return p ? (ue = of(ue, { kind: "offer", album: p.player.id, already: H2(J).includes(p.player.id) }), Hl(ue) ? p.player : null) : (ue = of(ue, { kind: "withdraw" }), null);
  }, Oe = (l) => {
    const p = ue.phase;
    ue = of(ue, l), ue.phase !== p && (ue.album && (ue.phase === "playing" || ue.phase === "done") && k7(J, ue.album), be(a.snapshot()));
  };
  setInterval(() => {
    ue.phase === "playing" && Oe({ kind: "tick", at: Date.now() });
  }, 5e3);
  let He = "", yn, $n = !1, Un = !1, gn;
  const Oo = (l, p) => {
    var dn, Mn, zo, xr, oc, ps, ne, qe, Qe, or;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const f = p.depositPending && l.step === "fund" && ((dn = l.giftStop) == null ? void 0 : dn.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, j = me, pt = T(l), Lt = f ? Z(l) ? b7(f.reason, f.text) : f.text : null, Bt = j || pt ? null : Lt ?? (e && (!((Mn = l.gate) != null && Mn.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), pe = l.slot === 0 && !((zo = l.gift) != null && zo.player) && !l.entries.some((gs) => gs.kind === "play"), Ke = !!ht && !ut && Z(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && pe), Ce = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || Ke, ee = !!Bt && !Ce, Ve = ee ? null : Bt;
    ee !== gn && ((xr = m.setSample) == null || xr.call(m, ee), gn = ee), Ve && Ve !== yn && (m.setGiftStop(Ve), yn = Ve);
    const Gt = l.step === "off" || l.step === "elsewhere" ? null : ((oc = l.gift) == null ? void 0 : oc.player) ?? j ?? he(l) ?? null, De = Gt ? Gt.id + ":" + Gt.cover + ":" + Gt.tracks.map((gs) => gs.id).join(",") : "";
    De !== He && (m.setGiftPlayer(Gt ? { id: Gt.id, title: Gt.title, subtitle: Gt.subtitle, tracks: Er(Gt).map((gs) => gs.id), hidden: ((ps = $L(Gt)) == null ? void 0 : ps.id) ?? null, cover: Gt.cover } : null), He = De), Ve !== yn && (m.setGiftStop(Ve), yn = Ve);
    const de = !pt && (f == null ? void 0 : f.reason) === "arriving";
    de !== Un && ((ne = m.setGiftWait) == null || ne.call(m, de), Un = de);
    const Kt = !!Gt && (!!j || !!((qe = l.albumLock) != null && qe.locked));
    Kt !== $n && ((Qe = m.setGiftLock) == null || Qe.call(m, Kt), $n = Kt), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((or = m.forgetWallets) == null || or.call(m));
  };
  let Lr = !1;
  const ii = /* @__PURE__ */ new Map(), Cr = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let m = ii.get(l.listening);
    return m === void 0 && (m = Date.now(), ii.set(l.listening, m)), Date.now() - m < xu ? m : null;
  }, Ja = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && ii.has(l.listening), br = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", Pe = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > vn ? Number((l - vn) / p) : 0;
  }, xn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), Wi = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Tr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, U = (l, p = "", m = "") => {
    const f = document.createElement(l);
    return p && (f.textContent = p), m && (f.className = m), f;
  }, se = (l, p, m = "") => {
    const f = U("button", l, m);
    return f.type = "button", f.onclick = p, f;
  }, ze = (l, p) => {
    const m = U("a", l);
    return m.href = p, m.target = "_blank", m.rel = "noopener", m;
  }, On = 6, ss = 20;
  let Gr = !1, Zi = !1;
  const Qa = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Uc(() => {
    Zi && be(a.snapshot());
  });
  let Ji = null, ai = location.hash === "#give";
  ai && history.replaceState(null, "", location.pathname + location.search);
  let is = !1;
  const Br = RC((l) => jC({ address: l, network: "mainnet" }), () => be(a.snapshot())), yo = (l) => Br.get(l), mo = d7(navigator.userAgent), tc = (l, p) => {
    const m = navigator.userAgent, f = h7(m), j = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, pt = [U("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${rt.on ? "player" : "listening wallet"}${p ? rt.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Lt = U("div", "", "ppp-open-row"), Bt = f7(j, m);
    if (Bt) {
      const pe = U("a", `Open in ${f}`, "primary ppp-open-in");
      pe.href = Bt, pe.dataset.homeAction = "radio:open-in-browser", Lt.append(pe);
    }
    return Lt.append(Or("copy-page-link", "Copy link", () => j, Bt ? "" : "primary", () => be(a.snapshot()))), pt.push(Lt, U("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), pt;
  }, Le = (l) => yo(l) ?? br(l), as = (l) => l.slice(0, 2).map(Le).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), ro = /* @__PURE__ */ new Map();
  let Do = !1;
  const ci = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Xr = () => {
    Do || (Do = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const m = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(m) && ro.set(m, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      be(a.snapshot());
    }).catch(() => {
      Do = !1;
    }));
  }, Fo = (l, p) => {
    const m = ro.get(l), f = Ry(l, [m == null ? void 0 : m.title, p == null ? void 0 : p.title].find((pt) => !ci(pt)) || ""), j = Fy(l, (m == null ? void 0 : m.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: f, artist: j };
  }, wo = (l) => {
    const { title: p, artist: m } = Fo(l.song, l);
    return p ? `“${p}”${m ? ` — ${m}` : ""}` : `Song #${l.song}${m ? ` — ${m}` : ""}`;
  }, bo = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Kr = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Qi(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function Rn(l, p, m = "", f) {
    const j = U("dt", l), pt = U("dd", p, m);
    return f && pt.append(" ", f), [j, pt];
  }
  const nr = document.getElementById("ppp-top"), cs = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (s.hidden || s.classList.contains("ppp-frame--rest") ? t : s).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, cn = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, ta = () => {
    var p, m;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      cn();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((m = l.giftStop) == null ? void 0 : m.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Ue();
      return;
    }
    cs();
  };
  nr && (nr.onclick = ta);
  const ls = (l, p, m, f = "") => l.standIn && !l.mainConnected ? se(`Connect ${Le(l.standIn)} to add STX`, cn, f) : se(p, m, f), jo = (l) => {
    a.useLinked(l).then(() => cs());
  };
  let oo = null;
  const qr = () => {
    const l = gm(a.snapshot(), Le);
    return l.length ? oo || (oo = new Promise((p) => {
      var Ce;
      const m = U("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const j = (ee) => {
        f = ee, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), oo = null, p(f);
      }), m.addEventListener("click", (ee) => {
        ee.target === m && j(null);
      });
      const pt = (ee, Ve, Gt, De, de = !1) => {
        const Kt = U("button", "", "ppp-connect__opt " + Gt);
        return Kt.type = "button", Kt.disabled = de, Kt.onclick = De, Kt.append(U("b", ee), U("span", Ve)), Kt;
      }, Lt = U("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Lt.id = "ppp-connect-title";
      const Bt = l.map((ee) => pt(ee.label, ee.detail, "is-music", () => {
        if (j("music"), ee.action === "linked" && ee.main) {
          jo(ee.main);
          return;
        }
        const Ve = gm(a.snapshot(), Le).find((Gt) => Gt.action !== "linked");
        (Ve == null ? void 0 : Ve.action) === "create" ? a.create() : (Ve == null ? void 0 : Ve.action) === "unlock" && a.unlock(), cs();
      }, !!ee.disabled)), pe = pt("Xverse or Leather", "If you already use one.", "is-stacks", () => j("stacks")), Ke = se("Cancel", () => j(null), "quiet ppp-connect__cancel");
      m.append(Lt, ...Bt, pe, Ke), document.body.appendChild(m), m.showModal(), (Ce = Bt.find((ee) => !ee.disabled)) == null || Ce.focus();
    }), oo) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = qr;
  const Dn = document.getElementById("playerId");
  let Yr = 0, us = "";
  Dn && (Dn.onclick = async () => {
    const l = Dn.dataset.address;
    if (!l) return;
    const p = await T2(l);
    Yr = Date.now(), Dn.classList.toggle("is-copied", p), Dn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Yr >= 1400 && (Dn.classList.remove("is-copied"), us = "", xo(a.snapshot()));
    }, 1500);
  });
  function xo(l) {
    if (!Dn) return;
    const p = dm(l);
    if (Dn.hidden = !p, !p) {
      delete Dn.dataset.address, us = "";
      return;
    }
    if (Date.now() - Yr < 1400) return;
    const m = yo(p), f = m ? r7(m) : n7(p);
    if (f + p === us) return;
    us = f + p, Dn.dataset.address = p, Dn.classList.toggle("is-name", !!m), Dn.querySelector(".who-t").textContent = f;
    const j = `Your player${m ? ` · ${m}` : ""} · ${p}. Tap to copy the address.`;
    Dn.title = j, Dn.setAttribute("aria-label", j);
  }
  function ea(l) {
    if (xo(l), !nr) return;
    const p = (j, pt, Lt) => {
      nr.hidden = !1, nr.className = "ppp-top" + (pt ? " is-" + pt : ""), nr.replaceChildren(U("span", "", "dot"), document.createTextNode(j)), nr.title = Lt;
    }, m = (j) => {
      p("", "on", "Every play counts for the song’s owner");
      const pt = U("span");
      pt.append(`${j.toLocaleString()} plays`, U("span", " left", "ppp-top-left")), nr.append(pt);
    }, f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        nr.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        nr.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${Le(l.linked)}`, "warn", `This device's listening wallet belongs to ${Le(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((j) => j.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return l.phrase ? p("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && f > 0 && !l.giftStop ? m(f) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const rr = document.getElementById("pppNudge"), Ro = document.getElementById("onair");
  (Xp = rr == null ? void 0 : rr.querySelector("button")) == null || Xp.addEventListener("click", () => ta());
  const na = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, x = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, $ = document.getElementById("claimCard");
  let W = !1, at = 0, zt = 0;
  function it(l) {
    if (!$) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !W && (W = !0, c("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (at = f.free, zt = f.total, it(a.snapshot()));
    }).catch(() => {
    })), $.hidden = !(p && at > 0);
    const m = $.querySelector(".claim-n");
    m && at > 0 && (m.textContent = `${at.toLocaleString()} of ${zt.toLocaleString()} left`);
  }
  const S = document.getElementById("youStatus");
  function L(l) {
    if (!S || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    S.dataset.on = m ? "1" : "0";
    const j = S.querySelector("b"), pt = S.querySelector(".you-status__t > span");
    !j || !pt || (j.textContent = m ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", pt.textContent = m ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function z(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, j = l.step === "elsewhere" && !e, pt = m || f || j ? "" : na[l.step] ?? "", Lt = m ? "on" : j ? "free" : pt ? "off" : "";
    Lt ? document.documentElement.dataset.ppp = Lt : delete document.documentElement.dataset.ppp, Ro && (Ro.hidden = !Lt || Lt === "free", Ro.querySelector(".onair-sub").textContent = m ? `${p.toLocaleString()} plays left` : "Plays off"), rr && (rr.hidden = Lt !== "off" && Lt !== "free", rr.classList.toggle("is-free", Lt === "free"), Lt === "free" ? (rr.querySelector(".nudge-t").textContent = "You’re on the free player", rr.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", rr.querySelector("button").textContent = "Get a player") : Lt === "off" && (rr.querySelector(".nudge-t").textContent = pt, rr.querySelector(".nudge-s").textContent = Z(l) && l.step === "intro" ? S7 : "Until then you hear the first 30 seconds of each song.", rr.querySelector("button").textContent = x[l.step] ?? "Start"));
  }
  let lt = "";
  function ie(l) {
    var pt;
    let p = t.querySelector(".ppp-move");
    if (!p) {
      const Lt = t.querySelector(".ppp-wallets");
      if (!Lt) return;
      p = document.createElement("details"), p.className = "ppp-fold ppp-move", p.append(U("summary", "⇄ Move to another player"), U("div", "", "ppp-move-body")), Lt.after(p);
    }
    p.ontoggle ?? (p.ontoggle = () => be(a.snapshot()));
    const m = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (p.hidden = !m, !m) return;
    const f = p.querySelector(".ppp-move-body"), j = ot.body(p.open);
    f.contains(document.activeElement) && ((pt = document.activeElement) == null ? void 0 : pt.tagName) === "INPUT" || f.replaceChildren(...j ?? []);
  }
  function le(l) {
    const p = U("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(U("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(U("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = U("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = lt, m.oninput = () => {
      lt = m.value;
    };
    const f = se(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(m.value), lt = "";
    }, "tiny");
    return p.append(m, " ", f), l.returnToKind === "chosen" && p.append(" ", se("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const en = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function nn() {
    const l = U("p", en + " ", "ppp-mute");
    return l.append(ze("Xverse", "https://www.xverse.app/download"), " · ", ze("Leather", "https://leather.io/install-extension")), l;
  }
  let ds = "";
  const fs = (l) => {
    const p = document.documentElement, m = l.solo && !l.main ? l.listening ? br(l.listening) : "new" : "", f = uC() ? "1" : "", j = l.standIn && !l.mainConnected ? Le(l.standIn) : "";
    `${m}|${f}|${j}` !== ds && (ds = `${m}|${f}|${j}`, m ? p.dataset.pppSolo = m : delete p.dataset.pppSolo, j ? p.dataset.pppAs = j : delete p.dataset.pppAs, f ? p.dataset.pppWalletInstalled = f : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => be(a.snapshot()), l);
  function ec(l, p = "") {
    const m = U("div", "", "ppp-topup"), f = nc(l);
    m.append(U("span", "Add plays from My player: ", "ppp-mute"));
    for (const j of Gl) {
      const pt = se(`+${j.toLocaleString()}`, () => void a.topUpAlbum(j), p);
      pt.disabled = f === void 0 || f < j || l.depositPending || !!l.busy, m.append(pt);
    }
    return f !== void 0 && f < Gl[0] && m.append(U("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const nc = (l) => {
    var f;
    const p = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (p === void 0 || !l.playCost) return;
    const m = p - vn - 6000n;
    return m > 0n ? Number(m / l.playCost) : 0;
  };
  function qc(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Lr = !1), p.low && !Lr) return [];
    const m = U("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const j = U("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && j.append(ze("View", Tr(p.txid))), m.append(j), [m];
    }
    m.append(U("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(U("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(U("p", p.address, "ppp-addr-full"));
    const f = U("div", "", "ppp-open-row");
    if (f.append(Or("copy-likes-address", "Copy address", () => p.address, "primary", () => be(a.snapshot()))), p.main && !l.solo) {
      const j = Zo - (p.balance ?? 0n);
      j > 0n && f.append(ls(l, `Pay ${ao(j)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return m.append(f), m.append(U("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const li = (l) => {
    const p = U("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const m = U("p", "", "ppp-wait-t"), f = U("div", "", "ppp-wait-track");
    return f.append(U("div", "", "ppp-wait-fill")), p.append(m, f), ui(p), p;
  };
  function ui(l) {
    const p = Number(l.dataset.since), m = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - p), j = l.querySelector(".ppp-wait-fill"), pt = l.querySelector(".ppp-wait-t");
    if (f < m) {
      const Lt = Math.ceil((m - f) / 1e3);
      j.style.width = Math.max(4, Math.min(95, f / m * 100)).toFixed(0) + "%", pt.textContent = `Loading your plays · ${Lt}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / m * 100)));
    } else
      j.style.width = "", pt.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Hp = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Hp = 0;
      return;
    }
    l.forEach(ui), ++Hp % 10 === 0 && be(a.snapshot());
  }, 1e3);
  let ed = null;
  function O2(l) {
    if (l.step === "loading" && ed !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!y.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    m !== ed && (ed = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function be(l) {
    var Qp, t0, e0, n0, r0, o0, s0, i0, a0, c0, l0, u0, d0, f0, h0, p0, g0;
    if (P.sync(), Rt && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const gt = Rt;
      Rt = null, l.root === gt.root && l.slot !== gt.slot && a.openAlbum(gt.slot);
    }
    const p = y.inProgress(l), m = Cr(l), f = p && l.step === "fund" ? { ...l, depositPending: !0 } : m !== null ? { ...l, depositPending: !0, arrival: { since: m, graceMs: xu } } : l, j = f.error === Su;
    if (Re(), fe(l), jt(l), me = Ne(l), Oo(l, f), O2(f), fs(f), !p && y.inProgress(l)) return;
    if (ea(f), C == null || C.render(dm(f)), ce(), z(f), it(f), L(f), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? rt.on ? v7 : "Checking your listening wallet…" : rt.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = f.step === "off", t.hidden) {
      At(f, !1);
      return;
    }
    const [pt, Lt] = Qi(f), Bt = o(".ppp-state");
    Bt.textContent = pt, Bt.className = "ppp-state" + (Lt ? " ppp-state--" + Lt : ""), Bt.hidden = !pt;
    const pe = !!f.busy || f.armed, Ke = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (pe || !["intro", "loading"].includes(f.step));
    s.hidden = !Ke, s.classList.toggle("ppp-frame--rest", !pe && !is);
    const Ce = o(".ppp-frame-label");
    Ce.hidden = !0;
    const ee = iC(f) ?? Ji;
    Ji = ee;
    const Ve = "xtrata.radio.ppp.heard.v1", Gt = (() => {
      try {
        return localStorage.getItem(Ve) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Gt && f.entries.some((gt) => gt.kind === "play"))
      try {
        localStorage.setItem(Ve, "1");
      } catch {
      }
    const De = Gt || f.slot > 0 && ((((Qp = f.likeFunds) == null ? void 0 : Qp.balance) ?? 0n) > 0n || N.count() > 1), de = Z(f), Kt = !de && cC({ ...f, heard: De }, ee);
    o(".ppp-badge").hidden = !Kt;
    const dn = o(".ppp-steps"), Mn = o(".ppp-stage");
    dn.hidden = Mn.hidden = !Kt, ee && Kt && (dn.replaceChildren(...fh(f.solo).map((gt, Ht) => {
      const ge = U("li", "", Ht < ee.at ? "done" : Ht === ee.at ? ee.blocked ? "now blocked" : "now" : "");
      return ge.append(U("span", Ht < ee.at ? "✓" : String(Ht + 1), "n"), gt), Ht === ee.at && ge.setAttribute("aria-current", "step"), ge;
    })), Mn.textContent = ee.caption, Mn.className = "ppp-stage " + (ee.at >= fh(f.solo).length ? "ppp-ok" : ee.blocked ? "ppp-bad" : "ppp-cyan"));
    const zo = o(".ppp-facts"), xr = [];
    f.main && ((t0 = f.gate) != null && t0.here) && !f.solo && xr.push(...Rn("Your wallet", Le(f.main), "ppp-addr-short"));
    const oc = () => {
      if (!f.listening) return;
      const gt = Or("copy-listening", "Copy", () => f.listening || "", "tiny", () => be(a.snapshot()));
      xr.push(...Rn(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", br(f.listening), "ppp-addr-short", gt));
    };
    if (f.linked || oc(), f.listening && f.step !== "intro")
      if (f.linked)
        xr.push(...Rn("Credited to", `${Le(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), oc();
      else if (f.solo) {
        f.creditedTo && xr.push(...Rn("Credited to", `${Le(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const gt = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${Le(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        xr.push(...Rn("Returns go to", f.gift ? gt : f.returnTo && !yo(f.returnTo) ? gt.replace(br(f.returnTo), f.returnTo) : gt, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else xr.push(...Rn("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((e0 = f.gate) != null && e0.here)) {
      const gt = f.linkedListening.map((Ht) => br(Ht) + (Ht === f.listening ? " (this one)" : "")).join(", ");
      xr.push(...Rn(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", gt, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const gt = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      xr.push(...Rn("Balance", `${ao(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, gt));
    }
    const ps = f.entries.find((gt) => gt.kind === "play");
    ps && Xr(), ps && xr.push(...Rn("Last paid song", `${wo(ps)} → ${Le(ps.recipient)}`, bo[ps.status] || "")), zo.replaceChildren(...xr), zo.hidden = !xr.length;
    const ne = [], qe = [], Qe = [], or = [], gs = jn(BigInt(((n0 = f.gate) == null ? void 0 : n0.limits.playFee) ?? "300")), Kp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${ao(mu)} STX to the song holder, plus a ${ao(gs - mu)} STX network fee.`, qp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (ne.push(U("p", "Pay artists as you listen.")), (r0 = f.gate) != null && r0.radioUrl) {
          const Ht = U("p");
          Ht.append(ze("Open the pay-per-play radio →", f.gate.radioUrl)), ne.push(Ht);
        }
        qe.push(U("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const Ht = [f.linked, ...f.others];
          ne.push(U("p", Ht.length > 1 ? `This device has listening wallets for ${as(Ht)}.` : `This device has a listening wallet for ${Le(f.linked)}.`)), qe.push(U("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Ht.slice(0, 3).forEach((ge, fn) => Qe.push(se(`Open ${Le(ge)}`, () => jo(ge), fn === 0 ? "primary" : "")));
        } else
          ne.push(U("p", "Connect your wallet to pay artists as you listen.")), qe.push(U("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ne.push(U("p", `This device's listening wallet belongs to ${Le(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), qe.push(U("p", `You are connected as ${Le(f.main)}. Switch to the linked wallet to continue listening.`)), qe.push(U("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Qe.push(se("Switch wallet", cn, "primary"));
        break;
      case "not-invited":
        ne.push(U("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ne.push(U("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ne.push(U("p", "Every play counts for the song’s owner, on-chain.")), qe.push(U("p", Kp)), qe.push(U("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), qe.push(U("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (ne.push(U("p", `This device already has a listening wallet for ${as(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), qe.push(U("p", `Otherwise, set up a new listening wallet for ${Le(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && qe.push(U("p", `This is the listening wallet for ${Le(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && qe.push(U("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const gt = y.liveGift();
        Qe.push(se(gt ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${Le(f.main)}` : "Start listening", () => void a.create(w.claiming() ? { another: !0 } : void 0), "primary")), !gt && !f.solo && f.main && f.others.length && Qe.push(se("Switch wallet", cn)), !gt && f.solo && Qe.push(se("I have a Stacks wallet", cn)), Qe.push(se("I already have a listening wallet", () => void a.unlock(!0))), gt && Qe.push(se("Not now", () => y.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (ne.push(U("p", "Locked.", "ppp-mute")), Qe.push(se("Unlock", () => void a.unlock(), "primary"))), f.standIn ? or.push(se("Use a different listening wallet", () => void qr().then((Ht) => {
          Ht === "stacks" && cn();
        }), "quiet")) : or.push(se("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        ne.push(U("p", `Link to ${Le(f.main)} · free`)), qe.push(U("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), qe.push(U("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Qe.push(se(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        ne.push(U("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && ne.push(li(f.arrival)) : Ja(f) ? ne.push(U("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (o0 = f.gift) != null && o0.player ? ne.push(U("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? ne.push(U("p", "No plays left · add plays to keep counting", "ppp-bad")) : ne.push(U("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / gs)).toLocaleString()} plays`)), f.entries.length && qe.push(U("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && qe.push(U("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? qe.push(U("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? qe.push(U("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (qe.push(U("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), qe.push(U("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && Qe.push(Or("copy-address", "Copy my address", () => f.listening || "", "primary", () => be(a.snapshot())))) : qe.push(U("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const Ht = U("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Ht.append(ze("View", Tr(f.depositTxid))), ne.push(Ht);
        } else f.allowance > 0n && !f.solo && !f.depositPending && Qe.push(ls(f, `Deposit ${ao(f.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        f.phrase ? (ne.push(U("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ne.push(U("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), Qe.push(se("Back up my player · 24 words", () => void a.backup(), "primary"))) : (ne.push(U("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ne.push(U("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), f.solo && !f.returnTo && (ne.push(U("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ne.push(le(f))), (!f.solo || f.returnTo) && Qe.push(se("Return excess", () => void a.returnFunds("excess"), f.phrase ? "" : "primary"), se("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((s0 = f.giftStop) == null ? void 0 : s0.reason) !== "off") {
          const Ht = Math.min(f.session.playsLeft, f.playsLeft);
          ne.push(U("p", `${Ht.toLocaleString()} plays left`, "ppp-ok")), qe.push(U("p", Kp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Qe.push(se("Switch off", () => void a.switchOff()));
        } else
          ne.push(U("p", "Switch on music support to listen.", "ppp-mute")), Qe.push(se("Switch plays on", () => void a.switchOn(), "primary"));
        f.queued && ne.push(U("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && ne.push(U("p", "Running low on plays", "ppp-warn")), f.aboveTarget && ne.push(U("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? ne.push(U("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && Qe.push(ls(f, `Top up ${ao(f.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const gt = f.step === "fund", Ht = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      gt ? Qe.unshift(se("Add plays", () => Ue(), "primary")) : Ht ? Qe.push(se("Add plays", () => Ue(), "primary")) : f.step === "ready" && or.push(se("Add plays", () => Ue(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && qe.push(U("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && qe.push(le(f)), qe.push(nn()), f.slot === 0 && f.step === "ready" && f.entries.some((gt) => gt.kind === "play" && gt.status === "confirmed"))) {
      const gt = U("p", "New to Stacks? ", "ppp-mute");
      gt.append(ze("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ne.push(gt);
    }
    if (f.walletOutdated && qe.push(U("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (ne.push(U("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Qe.push(se("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && or.push(se(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${Le(f.returnTo)}`, () => void a.returnFunds("all"), "quiet")), f.slot > 0 && ((i0 = f.gift) != null && i0.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && or.push(ec(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && or.push(se(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && or.push(se("Lock", () => void a.lock(), "quiet")), Ke && !pe && or.push(se(is ? "Hide listening wallet box" : "Show listening wallet box", () => {
      is = !is, be(a.snapshot());
    }, "quiet")), [...Qe, ...or].forEach((gt) => gt.disabled = qp), qp && (Qe.length = 0), !de && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((a0 = f.gift) != null && a0.player)) {
      const gt = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", Ht = ne.at(0);
      f.step === "ready" && Ht ? Ht.append(U("span", ` · ${xn(f.balance)} STX`, gt)) : ne.push(U("p", `Balance ${xn(f.balance)} STX`, gt));
    }
    if (de) {
      for (const ge of [...Qe, ...or]) {
        const fn = m7[ge.textContent ?? ""];
        fn && (ge.textContent = fn);
      }
      for (let ge = ne.length - 1; ge >= 0; ge--) mm(ne[ge].textContent) && qe.unshift(...ne.splice(ge, 1));
      for (let ge = Qe.length - 1; ge >= 0; ge--) mm(Qe[ge].textContent) && or.unshift(...Qe.splice(ge, 1));
      const gt = f.entries.some((ge) => ge.kind === "play"), Ht = x7(f.step, { played: gt, arriving: f.depositPending });
      Ht.length && ne.length && Ht.shift(), ne.push(...Ht.map((ge) => U("p", ge, "ppp-mute")));
    }
    if ((c0 = f.gift) != null && c0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const gt = U("p", "", "ppp-gift");
      gt.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && gt.append(" · ", f.gift.player.subtitle);
      const Ht = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? U("span", " · plays on their way", "ppp-warn") : U("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Ht && gt.append(Ht);
      const ge = (l0 = ne.at(0)) == null ? void 0 : l0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && ge && /STX/.test(ge.textContent ?? "") && ge.remove(), ne.unshift(gt), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          ne.splice(1, 0, U("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), ec(f, "primary"));
        else {
          const fn = U("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          fn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), fn.append(ze("Xverse", "https://www.xverse.app/download"), " and ", ze("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ne.splice(1, 0, fn);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const gt = f.returnPlan, Ht = U("div", "", "ppp-pick");
      Ht.append(U("p", gt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const ge = U("ul", "", "ppp-gift-list");
      gt.steps.forEach((fn, ic) => {
        const bs = fn.kind === "gift" ? "the unused gift" : fn.kind === "deposit" ? "what was added to it" : "the rest", Sr = U("li");
        Sr.append(U("span", `${ic + 1}. ${ao(BigInt(fn.send))} STX · ${bs}`, "t"), U("span", fn.to ? ` → ${Le(fn.to)}` : " → choose an address below", fn.to ? "ppp-mute" : "ppp-warn")), ge.append(Sr);
      }), Ht.append(ge), gt.kept && Ht.append(U("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), gt.steps.some((fn) => !fn.to) && Ht.append(le(f)), Ht.append(se(gt.steps.length > 1 ? `Confirm part 1 of ${gt.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), ne.push(Ht);
    }
    const ys = D2(f), Vo = R ? ys : null, ra = te(f, !!Vo), X2 = ra === "gift" || ra === "arriving" || ra === "new", od = Vo ? null : w.lines(l), sd = od && !w.claiming() ? od : [...od ?? [], ...y.banner(l, { bare: !!Vo || ra === "gift" || ra === "arriving" })], Wc = mo && (y.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? tc(mo, y.pendingCode()) : [];
    Vo || (ne.unshift(...sd), ne.push(...qc(f)), ne.unshift(...Wc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && ne.unshift(U("p", `This is ${Le(f.creditedTo)}'s listening wallet. Plays and likes count for ${Le(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), o(".ppp-key").replaceChildren(...ne);
    const id = document.querySelector(".ppp-switch");
    if (id) {
      const gt = N.latest(), Ht = f.slot > 0, ge = ["fund", "ready", "over"].includes(f.step) && (Ht || !!gt);
      if (id.hidden = !ge, ge) {
        const fn = (Sr, Jc, Qc, dd) => {
          const aa = se("", dd, "ppp-tab");
          return aa.setAttribute("aria-pressed", String(Qc)), aa.append(U("span", Sr, "tt"), U("span", Jc === void 0 ? "…" : `${Pe(Jc).toLocaleString()} plays`, "ts")), aa.disabled = !!f.busy, aa;
        }, ic = Ht ? ((d0 = (u0 = f.gift) == null ? void 0 : u0.player) == null ? void 0 : d0.title) ?? "Album" : gt.title, bs = se("View all albums" + (N.count() > 1 ? ` (${N.count()})` : ""), () => {
          if (Yc()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Sr = document.querySelector(".ppp-shelf");
          Sr && (Sr.hidden = !1, Sr.open = !Sr.open, bs.setAttribute("aria-expanded", String(Sr.open)), Sr.open && requestAnimationFrame(() => Sr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        bs.setAttribute("aria-expanded", String(!!((f0 = document.querySelector(".ppp-shelf")) != null && f0.open))), id.replaceChildren(
          fn("🎧 My player", Ht ? (h0 = f.likeFunds) == null ? void 0 : h0.balance : f.balance, !Ht, () => {
            Ht && a.openAlbum(0);
          }),
          fn("💿 " + ic, Ht ? f.balance : void 0, Ht, () => {
            !Ht && gt && a.openAlbum(gt.slot);
          }),
          bs
        );
      }
    }
    const ms = N.render(f), oa = document.querySelector(".ppp-shelf"), sa = Yc() ? document.getElementById("shelfBox") : null;
    if (sa)
      N.count() > 6 ? sa.dataset.many = "1" : delete sa.dataset.many, ms ? sa.firstChild !== ms && sa.replaceChildren(ms) : sa.replaceChildren(), oa && (oa.hidden = !0), O(!!ms);
    else if (oa) {
      oa.hidden = !ms;
      const gt = oa.querySelector("summary");
      gt && (gt.textContent = N.count() > 0 ? `♪ My albums (${N.count()})` : "♪ My albums");
      const Ht = oa.querySelector(".ppp-shelf-body");
      ms && Ht && !Ht.contains(ms) && Ht.replaceChildren(ms);
    }
    const sc = y.renderFold(l);
    if (o(".ppp-gifts").hidden = !sc, sc && !o(".ppp-gift-body").contains(sc) && o(".ppp-gift-body").replaceChildren(sc), sc && ai) {
      ai = !1;
      const gt = o(".ppp-gifts");
      gt.open = !0, requestAnimationFrame(() => gt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const ws = document.querySelector("#ppp .ppp-featured"), Zc = Yc() ? document.getElementById("rackBox") : null, di = f.step === "ready" ? q.render() : null;
    Zc ? (di ? Zc.firstChild !== di && Zc.replaceChildren(di) : Zc.replaceChildren(), ws && (ws.hidden = !0, ws.firstChild && ws.replaceChildren())) : ws && (ws.hidden = !di, di && ws.firstChild !== di && ws.replaceChildren(di));
    const ad = document.querySelector("#ppp .ppp-release-in-slot");
    if (ad) {
      const gt = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : P.banner();
      ad.hidden = !gt.length, ad.replaceChildren(...gt);
    }
    const ia = document.querySelector("#ppp .ppp-release");
    if (ia) {
      const gt = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : P.fold();
      if (ia.hidden = !gt, gt) {
        const Ht = document.activeElement instanceof HTMLElement && ia.contains(document.activeElement) ? document.activeElement : null, ge = ((p0 = ia.querySelector(".ppp-release-songs")) == null ? void 0 : p0.scrollTop) ?? 0;
        (g0 = ia.querySelector(".ppp-release-body")) == null || g0.replaceChildren(...gt);
        const fn = ia.querySelector(".ppp-release-songs");
        fn && ge && (fn.scrollTop = ge), Ht && Ht.isConnected && document.activeElement !== Ht && Ht.focus({ preventScroll: !0 });
      }
    }
    V2(f);
    const cd = document.querySelector("#ppp .ppp-yours");
    if (cd) {
      const gt = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      cd.hidden = !gt;
      const Ht = cd.querySelector(".ppp-yours-body");
      if (gt && Ht && Ht.getAttribute("data-for") !== f.listening) {
        Ht.setAttribute("data-for", f.listening);
        const ge = (dd, ...aa) => {
          const y0 = U("details", "", "ppp-yours-item");
          return y0.append(U("summary", dd), ...aa), y0;
        }, fn = U("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        fn.append(U("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const ic = U("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), bs = U("p");
        bs.append(ze("Find a name at BNS One →", "https://bns.one"));
        const Sr = U("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Jc = U("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), Qc = U("p");
        Qc.append(ze("See the giveaway →", "https://xtrata.xyz/giveaway")), Ht.replaceChildren(
          ge("Give your player a name", fn, ic, U("p", f.listening, "ppp-addr-full"), Or("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => be(a.snapshot())), bs),
          ge("Link it to a wallet you already have", Sr),
          ge("Bring a friend in", Jc, Qc)
        );
      }
    }
    o(".ppp-body").replaceChildren(...qe), o(".ppp-actions").replaceChildren(...Qe), o(".ppp-actions2").replaceChildren(...or);
    const ld = f.busy || f.message || "", Yp = o(".ppp-msg"), ud = ld && ne.some((gt) => (gt.textContent ?? "").startsWith(ld.replace(/[.✓\s]+$/, ""))) ? "" : ld, Wp = !ud && !f.error ? f.notice : j && !ud ? f.error : "";
    Yp.textContent = ud || Wp, Yp.classList.toggle("is-warn", !!Wp), o(".ppp-err").textContent = j ? "" : f.error;
    const K2 = f.entries.filter((gt) => gt.kind === "play");
    o(".ppp-recent").hidden = !f.entries.length, o(".ppp-recent-list").replaceChildren(...K2.slice(0, 5).map((gt) => {
      const Ht = U("li"), ge = gt.status === "confirmed" ? "ok" : gt.status === "failed" ? "bad" : "warn";
      return Ht.append(U("span", "", "d " + ge), U("span", wo(gt), "t"), U("span", Wi(gt.created), "ppp-mute")), gt.txid && Ht.append(ze("tx", Tr(gt.txid))), Ht;
    })), z2(f), o(".ppp-wallets").hidden = !(zo.childElementCount || or.length), ie(f), o(".ppp-more").hidden = !qe.length;
    const Zp = o(".ppp-history");
    Zp.hidden = !f.entries.length, f.entries.length && Xr(), Zp.replaceChildren(U("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((gt) => {
      const Ht = U("div", "", "ppp-row"), ge = gt.kind === "play" ? [U("span", wo(gt), "ppp-song"), U("span", ` · ${ao(BigInt(gt.amount))} STX to ${Le(gt.recipient)}`, "ppp-mute")] : gt.kind === "like" ? [U("span", `${gt.liked ? "♥ Liked" : "Unliked"} ${wo(gt)}`, "ppp-song"), U("span", ` · for ${f.linked ? Le(f.linked) : "this listening wallet"}`, "ppp-mute")] : [U("span", `Returned ${ao(BigInt(gt.amount))} STX`, "ppp-song"), U("span", ` to ${Le(gt.recipient)}`, "ppp-mute")];
      return Ht.append(
        U("span", Kr[gt.status] || gt.status, "ppp-status " + (bo[gt.status] || "")),
        ...ge,
        U("span", ` · ${new Date(gt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), gt.txid && Ht.append(ze("tx ↗", Tr(gt.txid))), Ht;
    })), K == null || K.render(Vo ? nd(f, Vo, [...Wc, ...sd]) : null), At(f, !!Vo, X2 ? [...Wc, ...sd] : Wc, ra), R2(f, !!Vo || !!(ht != null && ht.showing())), G2(f, Vo), Zt.isOpen() && Zt.refresh(), jp();
    const Jp = (ys == null ? void 0 : ys.mode) === "open" ? null : he(f);
    D == null || D.render((ys == null ? void 0 : ys.mode) === "open" ? nd(f, ys, []) : Jp ? { ...nd(f, { mode: "open", player: Jp }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Yc() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function D2(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && vt({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = y.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const m = Y();
    return m && (l.step === "locked" || Rt && l.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const F2 = (l, p, m, f, j) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: m, ...j ? { b: j } : {}, p: String(f), s: xm(By, p, m) })}`;
  function j2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? St ? "making" : null : p.state === "claimed" ? St && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || _ || l.step === "link" && ft !== "have" ? null : ft === "making" || ft === "yours" ? "ready" : ft;
  }
  function R2(l, p) {
    if (!M) return;
    const m = l.award, f = m != null && m.cls && Cl(m.cls) ? Ai(m.cls) : null, j = l.slot === 0 ? l.listening : l.root, pt = p || !m || !f || !j || m.number === void 0 ? null : j2(l);
    if (!pt || !m || !f || !j) {
      M.render(null, p);
      return;
    }
    pt === "have" && l.linked && !G && (G = !0, a.awardRefresh());
    const Lt = typeof m.name == "string" && m.name ? m.name : null, Bt = [];
    l.error && Bt.push(U("p", l.error, "ppp-warn"));
    const pe = (Ke) => {
      ft = Ke, Ke === "name" && (St = !0), be(a.snapshot());
    };
    M.render({
      screen: pt,
      tier: f,
      number: m.number,
      need: m.need ?? 0,
      player: j,
      name: m.name,
      inscription: m.inscription,
      art: pt === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : F2(f, m.number, j, m.need ?? 0, Lt),
      claimLink: m.claimTx ? Tr(m.claimTx) : void 0,
      status: Bt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Le(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Or("award-player-address", "Copy my player’s address", () => j, "tiny", () => be(a.snapshot())),
      go: pe,
      claim: (Ke) => {
        St = !0, a.claimAward(Ke);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var Ke;
        return (Ke = document.getElementById("radio-wallet-connect")) == null ? void 0 : Ke.click();
      },
      link: () => void a.link(),
      later: () => {
        _ = !0;
        try {
          localStorage.setItem(ct, String(Date.now()));
        } catch {
        }
        be(a.snapshot());
      },
      done: () => {
        St = !1, ft = "ready", be(a.snapshot());
      }
    }, p);
  }
  function z2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const m = document.documentElement, f = l.entries.filter((Bt) => Bt.kind === "play" && !["failed", "cancelled"].includes(Bt.status)), j = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && f.length > 0;
    if (Zi = j, p.hidden = !j, !j) {
      p.replaceChildren();
      return;
    }
    Xr();
    const pt = U("ol");
    for (const Bt of f.slice(0, Gr ? ss : On)) {
      const { title: pe, artist: Ke } = Fo(Bt.song, Bt), Ce = pe || `Song #${Bt.song}`, ee = U("li", "", "ppp-paid__row"), Ve = U("span", "", "ppp-paid__art"), Gt = co(String(Bt.song));
      if (Gt) {
        const de = document.createElement("img");
        de.src = Gt, de.alt = "", de.decoding = "async", Ve.append(de);
      } else
        Ve.textContent = "♪", Ve.setAttribute("aria-hidden", "true");
      const De = U("span", "", "ppp-paid__t");
      if (De.append(U("b", Ce), U("span", [Ke, Qa(Bt.created)].filter(Boolean).join(" · "))), ee.append(Ve, De), Bt.status === "confirmed" && Bt.txid) {
        const de = ze("Receipt", Tr(Bt.txid));
        de.className = "ppp-paid__r", de.setAttribute("aria-label", `Receipt for ${Ce}`), ee.append(de);
      } else ee.append(U("span", Bt.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      pt.append(ee);
    }
    const Lt = [U("h4", "Who you have paid"), pt];
    if (f.length > On) {
      const Bt = se(Gr ? "Show fewer" : `Show more (${Math.min(f.length, ss) - On})`, () => {
        Gr = !Gr, be(a.snapshot());
      }, "ppp-paid__more");
      Lt.push(Bt);
    }
    Lt.push(U("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...Lt);
  }
  let Up = !1;
  function V2(l) {
    var Ve;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const m = l.award, f = l.slot === 0 ? l.listening : l.root, j = m != null && m.cls && Cl(m.cls) ? Ai(m.cls) : null, pt = !!m && !!j && !!f && ["ready", "fund", "over"].includes(l.step) && !(m.state === "unavailable" && m.number === void 0);
    if (p.hidden = !pt, !pt || !m || !j || !f) {
      p.replaceChildren();
      return;
    }
    const Lt = JSON.stringify([m, f, !!l.busy]);
    if (p.getAttribute("data-sig") === Lt) return;
    p.setAttribute("data-sig", Lt);
    const Bt = (Gt) => {
      const De = U("p", "", "ppp-award__h");
      return De.append(U("b", `${j.mark} Music Hero award`), U("span", Gt)), De;
    }, pe = `No. ${String(m.number ?? 0).padStart(4, "0")}`, Ke = (Gt) => {
      const De = U("div", "", "ppp-award__art"), de = document.createElement("iframe");
      return de.src = Gt, de.title = `${j.name} record`, de.setAttribute("sandbox", "allow-scripts"), de.setAttribute("loading", "lazy"), De.append(de), De;
    }, Ce = [];
    let ee = null;
    if (m.state === "claimed") {
      ee = U("details", "", "ppp-award__fold"), ee.open = Up, ee.ontoggle = () => {
        Up = ee.open;
      };
      const Gt = U("summary");
      if (Gt.append(Bt(`${j.name} record · ${pe}`)), ee.append(Gt), m.inscription !== void 0 && Ce.push(Ke(`/i/${m.inscription}`)), Ce.push(U("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${j.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const De = U("p");
        De.append(ze("Open it full screen ↗", `/i/${m.inscription}`)), Ce.push(De);
      }
      if (m.sendTx) {
        const De = U("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        De.append(ze("View", Tr(m.sendTx))), Ce.push(De);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const De = U("details", "", "ppp-award__send"), de = document.createElement("input");
        de.type = "text", de.placeholder = "SP… address to send it to", de.autocomplete = "off", de.spellcheck = !1, de.setAttribute("aria-label", "Address to send your record to");
        const Kt = se("Send my record…", () => void a.sendAward(de.value), "");
        Kt.disabled = !!l.busy, De.append(
          U("summary", "Send this record to someone"),
          U("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          de,
          Kt
        ), Ce.push(De);
      }
    } else if (m.claimTx) {
      Ce.push(Bt(`${j.name} record · ${pe}`));
      const Gt = U("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Gt.append(ze("View", Tr(m.claimTx))), Ce.push(Gt);
    } else if (m.state === "ready") {
      Ce.push(Bt(`${j.name} record · ${pe}`));
      const Gt = typeof m.name == "string" && m.name ? m.name : null, De = new URLSearchParams({ n: String(m.number), a: f, ...Gt ? { b: Gt } : {}, p: String(m.need), s: xm(By, m.number, f) });
      Ce.push(Ke(`/awards/${j.id}#${De}`)), Ce.push(U("p", `Your ${j.name} record is ready. You have paid artists for ${(Ve = m.need) == null ? void 0 : Ve.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const de = U("div", "", "ppp-award__row");
      Gt ? (Ce.push(U("p", `Its plaque will carry ${Gt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), de.append(se("Claim my record", () => {
        St = !0, a.claimAward("auto");
      }, "primary"), se("Use my address only", () => {
        St = !0, a.claimAward("none");
      }, "quiet"))) : m.name === null ? (Ce.push(U("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), de.append(se("Claim my record", () => {
        St = !0, a.claimAward("none");
      }, "primary"), se("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Ce.push(U("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), de.append(se("Check for a name again", () => void a.awardRefresh(), "primary"), se("Claim with my address only", () => void a.claimAward("none"), "quiet"))), de.querySelectorAll("button").forEach((Kt) => {
        Kt.disabled = !!l.busy;
      }), Ce.push(de, U("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Ce.push(Bt(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const Gt = U("div", "", "ppp-award__bar"), De = document.createElement("i");
      De.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, Gt.append(De);
      const de = m.need - m.have;
      Ce.push(Gt, U("p", `${de.toLocaleString()} more ${de === 1 ? "play" : "plays"} and your ${j.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ce.push(Bt(`${j.name} record · ${pe}`)), Ce.push(U("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    ee ? (ee.append(...Ce), p.replaceChildren(ee)) : p.replaceChildren(...Ce);
  }
  function G2(l, p) {
    var Bt;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!p && (M != null && M.showing()) && ((Bt = l.award) != null && Bt.cls) && Cl(l.award.cls) && (l.busy || l.armed)) {
      const pe = Ai(l.award.cls), Ke = U("span", "", "ppp-skin__t");
      Ke.append(U("b", `${pe.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), U("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(U("span", pe.mark, "ppp-skin__art ppp-skin__art--none"), Ke);
      return;
    }
    const f = !!p && (!!l.busy || l.armed);
    if (m.hidden = !f, !f || !p) {
      m.replaceChildren();
      return;
    }
    const j = ma(p.player.cover), pt = j ? U("img", "", "ppp-skin__art") : U("span", "♪", "ppp-skin__art ppp-skin__art--none");
    j && (pt.src = j, pt.alt = "");
    const Lt = U("span", "", "ppp-skin__t");
    Lt.append(U("b", p.player.title), U("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), m.replaceChildren(pt, Lt);
  }
  function nd(l, p, m) {
    var pe, Ke, Ce, ee, Ve;
    const f = !!l.busy || l.armed, j = [...m];
    l.depositPending && l.arrival && j.push(li(l.arrival)), l.error ? j.push(U("p", l.error, l.error === Su ? "ppp-warn" : "ppp-bad")) : l.message && !f ? j.push(U("p", l.message, "ppp-cyan")) : l.notice && j.push(U("p", l.notice, "ppp-warn")), p.mode === "open" && Lr && ((pe = l.likeFunds) != null && pe.album) && l.likeFunds.low && !l.likeFunds.pending && j.push(U("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let pt = "Kept on this device with Face ID or your passkey. No app or account needed.", Lt = null, Bt = null;
    if (p.mode === "locked")
      Lt = { label: "Continue listening", run: () => {
        Rt = Y(), a.unlock();
      } }, Bt = { label: "Use a different passkey", run: () => {
        Rt = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Hl(ue) && ue.album === p.player.id) {
        const Gt = window.XtrataRadio, De = Er(p.player)[0], de = ue.phase === "playing";
        Lt = { label: de && !!((Ce = (Ke = Gt == null ? void 0 : Gt.getState) == null ? void 0 : Ke.call(Gt)) != null && Ce.playing) ? "Pause" : de ? "Carry on" : "Play the first song", run: () => {
          var dn, Mn;
          de ? (dn = Gt == null ? void 0 : Gt.playPause) == null || dn.call(Gt) : De && ((Mn = Gt == null ? void 0 : Gt.playToken) == null || Mn.call(Gt, De.id));
        } }, Bt = { label: "Make my player and hear it all", run: () => void a.create() }, pt = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Gt = ue.phase === "done" && ue.album === p.player.id;
        Gt && !j.length && j.push(U("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Lt = { label: Gt ? "Keep listening" : "Open album", run: () => void a.create() }, Bt = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (Lt = { label: "Open album", run: () => void a.unlock() }, Bt = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? j.push(U("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : j.length || j.push(U("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: p.mode,
      player: p.player,
      from: p.from,
      offered: p.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: p.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: p.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: j,
      primary: Lt,
      secondary: Bt,
      hint: Lt ? pt : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: nc(l),
      topUps: Gl,
      canMake: !!((Ve = (ee = l.gate) == null ? void 0 : ee.gifts) != null && Ve.admin)
    };
  }
  const hs = document.getElementById("findBox"), Op = document.getElementById("findBody"), rc = hs && Op ? O7(Op, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => _7(l == null ? void 0 : l.tracks, (p, m) => ({ title: Ry(p, ci(m.title) ? "" : m.title), artist: Fy(p, m.artist || "") }))),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l);
    },
    current: () => {
      var p, m, f, j;
      const l = Number((j = (f = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : f.nowPlaying) == null ? void 0 : j.tokenId);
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
    liked: (l) => Fp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => E(0)
  }) : null;
  hs == null || hs.addEventListener("toggle", () => {
    hs.open && (rc == null || rc.load());
  });
  let Dp = "";
  const Fp = () => {
    var p, m, f;
    const l = (f = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((j) => Number(j == null ? void 0 : j.tokenId)).filter(Number.isSafeInteger) : []);
  }, jp = () => {
    var p, m, f, j, pt;
    if (!rc || !(hs != null && hs.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((pt = (j = (f = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : f.call(m)) == null ? void 0 : j.nowPlaying) == null ? void 0 : pt.tokenId) ?? ""}|${[...Fp()].sort((Lt, Bt) => Lt - Bt).join(",")}`;
    l !== Dp && (Dp = l, rc.refresh());
  }, rd = /* @__PURE__ */ new Map();
  let Rp = !1, zp = "";
  const Vp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const m = p == null ? void 0 : p.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && rd.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const f = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (f !== zp && (zp = f, q.render(), ce()), jp(), Mt) {
        const j = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        j !== $t && ($t = j, be(a.snapshot()));
      }
      if (Hl(ue)) {
        const j = !!(p != null && p.playing);
        Oe({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: j, at: Date.now() }), j !== Rp && (Rp = j, be(a.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Vp()) {
    const l = setInterval(() => {
      Vp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Hl(ue) && Oe({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Xr();
      const m = Fo(p.song, rd.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const W7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", Z7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", o = e.userAgent.includes("Edge"), s = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return s ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && o === !1 && i === !1;
}, J7 = () => Z7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, Q7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, tB = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', U2 = class {
  constructor(t) {
    b5(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && DA(t), this.callback(Uu(t));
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
    var r, o, s, i, c, a, d, h, u, g;
    return n === "IOS" ? (o = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && o !== void 0 ? o : t.webUrl : e === "Chrome" ? (i = (s = t.chromeWebStoreUrl) !== null && s !== void 0 ? s : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (a = (c = t.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(t)) !== null && a !== void 0 ? a : t.webUrl : n === "Android" ? (h = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && h !== void 0 ? h : t.webUrl : (g = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(t);
  }
  render() {
    const t = J7(), e = Q7(), n = this.defaultProviders.filter(
      (s) => this.installedProviders.findIndex((i) => i.id === s.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, o = n.length > 0;
    return we("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, we("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), we("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, we("div", { class: "flex flex-col space-y-[10px]" }, we("div", { class: "flex items-center" }, we("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), we("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, we("span", { class: "sr-only" }, "Close popup"), we("img", { src: W7 }))), r ? we("p", null, "Select the wallet you want to connect to.") : we("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && we("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && we("div", { class: "mt-6" }, we("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), we("ul", { class: "space-y-3" }, this.installedProviders.map((s) => we("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, we("div", { class: "aspect-square basis-9 overflow-hidden" }, we("img", { src: s.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), we("div", { class: "flex-1" }, we("div", { class: "text-sm font-medium text-[#242629]" }, s.name), s.webUrl && we("a", { href: s.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(s.webUrl).hostname)), we("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(s.id) }, "Connect"))))), o && we("div", { class: "mt-6" }, r ? we("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : we("div", { class: "mb-5 flex justify-between" }, we("p", { class: "text-sm font-medium" }, "Recommended wallets"), we("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, we("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, we("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), we("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), we("p", null, "What is a wallet? ", we("span", { class: "align-text-bottom text-[9px]" }, "↗")))), we("ul", { class: "space-y-3" }, n.map((s) => we("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, we("div", { class: "aspect-square basis-9 overflow-hidden" }, we("img", { src: s.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), we("div", { class: "flex-1" }, we("div", { class: "text-sm font-medium text-[#242629]" }, s.name), s.webUrl && we("a", { href: s.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(s.webUrl).hostname)), this.getInstallUrl(s, t, e) && we("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(s, t, e), rel: "noopener noreferrer", target: "_blank" }, s.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return t5(this);
  }
};
U2.style = tB;
const eB = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: U2
}, Symbol.toStringTag, { value: "Module" }));

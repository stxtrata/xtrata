var B2 = Object.defineProperty;
var _2 = (t, e, n) => e in t ? B2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var ec = (t, e, n) => _2(t, typeof e != "symbol" ? e + "" : e, n);
var yr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function lw(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function uw(t) {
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
      typeof yr < "u" && yr || {}, r = {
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
        var _ = {
          next: function() {
            var G = b.shift();
            return { done: G === void 0, value: G };
          }
        };
        return r.iterable && (_[Symbol.iterator] = function() {
          return _;
        }), _;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(_, G) {
          this.append(G, _);
        }, this) : Array.isArray(b) ? b.forEach(function(_) {
          if (_.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + _.length);
          this.append(_[0], _[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(_) {
          this.append(_, b[_]);
        }, this);
      }
      f.prototype.append = function(b, _) {
        b = c(b), _ = a(_);
        var G = this.map[b];
        this.map[b] = G ? G + ", " + _ : _;
      }, f.prototype.delete = function(b) {
        delete this.map[c(b)];
      }, f.prototype.get = function(b) {
        return b = c(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(c(b));
      }, f.prototype.set = function(b, _) {
        this.map[c(b)] = a(_);
      }, f.prototype.forEach = function(b, _) {
        for (var G in this.map)
          this.map.hasOwnProperty(G) && b.call(_, this.map[G], G, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(_, G) {
          b.push(G);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(_) {
          b.push(_);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(_, G) {
          b.push([G, _]);
        }), d(b);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function u(b) {
        if (!b._noBody) {
          if (b.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          b.bodyUsed = !0;
        }
      }
      function w(b) {
        return new Promise(function(_, G) {
          b.onload = function() {
            _(b.result);
          }, b.onerror = function() {
            G(b.error);
          };
        });
      }
      function y(b) {
        var _ = new FileReader(), G = w(_);
        return _.readAsArrayBuffer(b), G;
      }
      function v(b) {
        var _ = new FileReader(), G = w(_), U = /charset=([A-Za-z0-9_-]+)/.exec(b.type), tt = U ? U[1] : "utf-8";
        return _.readAsText(b, tt), G;
      }
      function m(b) {
        for (var _ = new Uint8Array(b), G = new Array(_.length), U = 0; U < _.length; U++)
          G[U] = String.fromCharCode(_[U]);
        return G.join("");
      }
      function E(b) {
        if (b.slice)
          return b.slice(0);
        var _ = new Uint8Array(b.byteLength);
        return _.set(new Uint8Array(b)), _.buffer;
      }
      function O() {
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
              return this.blob().then(y);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var b = u(this);
          if (b)
            return b;
          if (this._bodyBlob)
            return v(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(m(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(M);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var D = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(b) {
        var _ = b.toUpperCase();
        return D.indexOf(_) > -1 ? _ : b;
      }
      function C(b, _) {
        if (!(this instanceof C))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        _ = _ || {};
        var G = _.body;
        if (b instanceof C) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, _.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !G && b._bodyInit != null && (G = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = _.credentials || this.credentials || "same-origin", (_.headers || !this.headers) && (this.headers = new f(_.headers)), this.method = k(_.method || this.method || "GET"), this.mode = _.mode || this.mode || null, this.signal = _.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Z = new AbortController();
            return Z.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && G)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(G), (this.method === "GET" || this.method === "HEAD") && (_.cache === "no-store" || _.cache === "no-cache")) {
          var U = /([?&])_=[^&]*/;
          if (U.test(this.url))
            this.url = this.url.replace(U, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var tt = /\?/;
            this.url += (tt.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      C.prototype.clone = function() {
        return new C(this, { body: this._bodyInit });
      };
      function M(b) {
        var _ = new FormData();
        return b.trim().split("&").forEach(function(G) {
          if (G) {
            var U = G.split("="), tt = U.shift().replace(/\+/g, " "), Z = U.join("=").replace(/\+/g, " ");
            _.append(decodeURIComponent(tt), decodeURIComponent(Z));
          }
        }), _;
      }
      function W(b) {
        var _ = new f(), G = b.replace(/\r?\n[\t ]+/g, " ");
        return G.split("\r").map(function(U) {
          return U.indexOf(`
`) === 0 ? U.substr(1, U.length) : U;
        }).forEach(function(U) {
          var tt = U.split(":"), Z = tt.shift().trim();
          if (Z) {
            var zt = tt.join(":").trim();
            try {
              _.append(Z, zt);
            } catch (_t) {
              console.warn("Response " + _t.message);
            }
          }
        }), _;
      }
      O.call(C.prototype);
      function rt(b, _) {
        if (!(this instanceof rt))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (_ || (_ = {}), this.type = "default", this.status = _.status === void 0 ? 200 : _.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = _.statusText === void 0 ? "" : "" + _.statusText, this.headers = new f(_.headers), this.url = _.url || "", this._initBody(b);
      }
      O.call(rt.prototype), rt.prototype.clone = function() {
        return new rt(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, rt.error = function() {
        var b = new rt(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var lt = [301, 302, 303, 307, 308];
      rt.redirect = function(b, _) {
        if (lt.indexOf(_) === -1)
          throw new RangeError("Invalid status code");
        return new rt(null, { status: _, headers: { location: b } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(_, G) {
          this.message = _, this.name = G;
          var U = Error(_);
          this.stack = U.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function X(b, _) {
        return new Promise(function(G, U) {
          var tt = new C(b, _);
          if (tt.signal && tt.signal.aborted)
            return U(new e.DOMException("Aborted", "AbortError"));
          var Z = new XMLHttpRequest();
          function zt() {
            Z.abort();
          }
          Z.onload = function() {
            var P = {
              statusText: Z.statusText,
              headers: W(Z.getAllResponseHeaders() || "")
            };
            tt.url.indexOf("file://") === 0 && (Z.status < 200 || Z.status > 599) ? P.status = 200 : P.status = Z.status, P.url = "responseURL" in Z ? Z.responseURL : P.headers.get("X-Request-URL");
            var R = "response" in Z ? Z.response : Z.responseText;
            setTimeout(function() {
              G(new rt(R, P));
            }, 0);
          }, Z.onerror = function() {
            setTimeout(function() {
              U(new TypeError("Network request failed"));
            }, 0);
          }, Z.ontimeout = function() {
            setTimeout(function() {
              U(new TypeError("Network request timed out"));
            }, 0);
          }, Z.onabort = function() {
            setTimeout(function() {
              U(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function _t(P) {
            try {
              return P === "" && n.location.href ? n.location.href : P;
            } catch {
              return P;
            }
          }
          if (Z.open(tt.method, _t(tt.url), !0), tt.credentials === "include" ? Z.withCredentials = !0 : tt.credentials === "omit" && (Z.withCredentials = !1), "responseType" in Z && (r.blob ? Z.responseType = "blob" : r.arrayBuffer && (Z.responseType = "arraybuffer")), _ && typeof _.headers == "object" && !(_.headers instanceof f || n.Headers && _.headers instanceof n.Headers)) {
            var Dt = [];
            Object.getOwnPropertyNames(_.headers).forEach(function(P) {
              Dt.push(c(P)), Z.setRequestHeader(P, a(_.headers[P]));
            }), tt.headers.forEach(function(P, R) {
              Dt.indexOf(R) === -1 && Z.setRequestHeader(R, P);
            });
          } else
            tt.headers.forEach(function(P, R) {
              Z.setRequestHeader(R, P);
            });
          tt.signal && (tt.signal.addEventListener("abort", zt), Z.onreadystatechange = function() {
            Z.readyState === 4 && tt.signal.removeEventListener("abort", zt);
          }), Z.send(typeof tt._bodyInit > "u" ? null : tt._bodyInit);
        });
      }
      return X.polyfill = !0, n.fetch || (n.fetch = X, n.Headers = f, n.Request = C, n.Response = rt), e.Headers = f, e.Request = C, e.Response = rt, e.fetch = X, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : yr);
})();
const M2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function N2(t, e) {
  const n = {};
  return Object.assign(n, M2, e), await fetch(t, n);
}
function P2(t) {
  let e = N2, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function H2(...t) {
  const { fetchLib: e, middlewares: n } = P2(t);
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
var Sa;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Sa || (Sa = {}));
var Ei;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ei || (Ei = {}));
var l0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(l0 || (l0 = {}));
const U2 = "https://api.mainnet.hiro.so", O2 = "https://api.testnet.hiro.so", D2 = "http://localhost:3999", F2 = ["mainnet", "testnet", "devnet", "mocknet"];
let va = class {
  constructor(e) {
    this.version = Ei.Mainnet, this.chainId = Sa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ei.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? H2();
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
va.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Bl();
    case "testnet":
      return new j2();
    case "devnet":
      return new R2();
    case "mocknet":
      return new dw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${F2.join(", ")}`);
  }
};
va.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : va.fromName(t);
let Bl = class extends va {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? U2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Mainnet, this.chainId = Sa.Mainnet;
  }
}, j2 = class extends va {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? O2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Testnet, this.chainId = Sa.Testnet;
  }
}, dw = class extends va {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? D2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Testnet, this.chainId = Sa.Testnet;
  }
};
const R2 = dw, fw = "xtrata.wallet.bridge.v1", z2 = (t) => typeof t == "object" && t !== null && t.protocol === fw, V2 = (t) => z2(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", G2 = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class nc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const u0 = 12e4;
class X2 {
  constructor(e) {
    ec(this, "pending", /* @__PURE__ */ new Map());
    ec(this, "listenTarget");
    ec(this, "closed", !1);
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
    ec(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !V2(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new nc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new nc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new nc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = G2(), o = { protocol: fw, kind: "request", id: s, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(s), c(
          new nc(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? u0}ms.`
          )
        );
      }, this.options.timeoutMs ?? u0);
      this.pending.set(s, { resolve: i, reject: c, timer: a }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new nc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const K2 = ["SP", "SM"], Y2 = ["ST", "SN"], q2 = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return K2.includes(n) ? "mainnet" : Y2.includes(n) ? "testnet" : null;
}, W2 = () => {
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
}, Z2 = () => typeof window > "u" || !window.localStorage ? W2() : window.localStorage, od = "xtrata.v15.1.wallet.session", d0 = "mainnet", jl = { isConnected: !1 }, J2 = (t) => t.address ? q2(t.address) ?? t.network : t.network, hw = (t) => !t.isConnected || !t.address ? { ...jl } : J2(t) !== d0 ? { ...jl } : {
  isConnected: !0,
  address: t.address,
  network: d0,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, Q2 = (t) => {
  if (!t)
    return { ...jl };
  try {
    const e = JSON.parse(t);
    return hw(e);
  } catch {
    return { ...jl };
  }
}, tx = (t) => {
  const e = hw(t);
  return JSON.stringify(e);
}, ex = (t) => {
  const e = Z2();
  return {
    load: () => Q2(e.getItem(od)),
    save: (n) => {
      e.setItem(od, tx(n));
    },
    clear: () => {
      e.removeItem(od);
    }
  };
}, nx = "https://browser.blockstack.org/auth", rx = {
  "@type": "Person",
  "@context": "http://schema.org"
}, pw = ["store_write"], sx = "blockstack-session", ox = {
  logLevel: "debug"
}, Di = {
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
Object.freeze(Di);
class Da extends Error {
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
class ix extends Da {
  constructor(e, n = "") {
    super({ code: Di.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class f0 extends Da {
  constructor(e = "") {
    super({ code: Di.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class Yc extends Da {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: Di.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class h0 extends Da {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: Di.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class tf extends Da {
  constructor(e) {
    super({ code: Di.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class gw extends Da {
  constructor(e) {
    super({ code: Di.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const p0 = ["debug", "info", "warn", "error", "none"], ef = {};
for (let t = 0; t < p0.length; t++) {
  const e = p0[t];
  ef[e] = t;
}
class da {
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
    return ef[ox.logLevel] <= ef[e];
  }
}
function ax() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function cx() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function id(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function lx() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function ux() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function dx(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function uh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = ux(), s) {
      const o = s[t];
      if (o)
        return o;
    }
  } catch (o) {
    da.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = dx(s, t.toString(), n);
    throw da.error(o), new Error(o);
  }
  if (r)
    return {};
}
function Zo(t, e) {
  return dh(ar(t), e);
}
function ar(t) {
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
  if (Ar(t, Uint8Array))
    return BigInt(`0x${Qt(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function fx(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function g0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Nc(t, e = 8) {
  return (typeof t == "bigint" ? t : ar(t)).toString(16).padStart(e * 2, "0");
}
function xu(t) {
  return parseInt(t, 16);
}
function dh(t, e = 16) {
  const n = Nc(t, e);
  return Oe(n);
}
function hx(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function px(t, e) {
  return t & BigInt(1) << e;
}
function nf(t) {
  return gx(BigInt(`0x${Qt(t)}`), BigInt(t.byteLength * 8));
}
function gx(t, e) {
  return px(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const yx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Qt(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += yx[n];
  return e;
}
function Oe(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = fx(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function Fi(t) {
  return new TextEncoder().encode(t);
}
function Pc(t) {
  return new TextDecoder().decode(t);
}
function wx(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function mx(t) {
  return String.fromCharCode.apply(null, t);
}
function bx(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function y0(t) {
  if (t.some(bx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Is(...t) {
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
function Cn(t) {
  return Is(...t.map((e) => typeof e == "number" ? y0([e]) : e instanceof Array ? y0(e) : e));
}
function Ar(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const yw = "https://api.mainnet.hiro.so", ww = "https://api.testnet.hiro.so", mw = "http://localhost:3999", xx = "https://hub.blockstack.org", Sx = 33, ad = 32;
function vx(t) {
  if (t.length < ad * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + ad * 2), r = t.slice(2 + ad * 2);
  return {
    recoveryId: xu(e),
    r: n,
    s: r
  };
}
function fh(t) {
  const e = typeof t == "string" ? Oe(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function kx(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function Ax(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function Ex(t, e) {
  return t[e];
}
function $x(t, e, n = 0) {
  return t[n] = e, t;
}
function Ix(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function $i(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const Lx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Cx(t, e) {
  const n = {};
  return Object.assign(n, Lx, e), await fetch(t, n);
}
function Tx(t) {
  let e = Cx, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function Bx(...t) {
  const { fetchLib: e, middlewares: n } = Tx(t);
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
class bw {
  constructor(e = pw.slice(), n = ((c) => (c = uh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = nx) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function rf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function _x(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function xw(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Mx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  rf(t.outputLen), rf(t.blockLen);
}
function Nx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Px(t, e) {
  xw(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const yi = {
  number: rf,
  bool: _x,
  bytes: xw,
  hash: Mx,
  exists: Nx,
  output: Px
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const cd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ps = (t, e) => t << 32 - e | t >>> e, Hx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Hx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ux(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function hh(t) {
  if (typeof t == "string" && (t = Ux(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Sw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ji(t) {
  const e = (r) => t().update(hh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let vw = class extends Sw {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, yi.hash(e);
    const r = hh(n);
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
    return yi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    yi.exists(this), yi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
const Su = (t, e, n) => new vw(t, e).update(n).digest();
Su.create = (t, e) => new vw(t, e);
function Ox(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let ph = class extends Sw {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = cd(this.buffer);
  }
  update(e) {
    yi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = hh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = cd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    yi.exists(this), yi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Ox(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = cd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const Dx = (t, e, n) => t & e ^ ~t & n, Fx = (t, e, n) => t & e ^ t & n ^ e & n, jx = new Uint32Array([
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
]), go = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), yo = new Uint32Array(64);
let kw = class extends ph {
  constructor() {
    super(64, 32, 8, !1), this.A = go[0] | 0, this.B = go[1] | 0, this.C = go[2] | 0, this.D = go[3] | 0, this.E = go[4] | 0, this.F = go[5] | 0, this.G = go[6] | 0, this.H = go[7] | 0;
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
      yo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = yo[u - 15], y = yo[u - 2], v = ps(w, 7) ^ ps(w, 18) ^ w >>> 3, m = ps(y, 17) ^ ps(y, 19) ^ y >>> 10;
      yo[u] = m + yo[u - 7] + v + yo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ps(c, 6) ^ ps(c, 11) ^ ps(c, 25), y = f + w + Dx(c, a, d) + jx[u] + yo[u] | 0, m = (ps(r, 2) ^ ps(r, 13) ^ ps(r, 22)) + Fx(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    yo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Rx = class extends kw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ka = ji(() => new kw());
ji(() => new Rx());
const zx = {}, Aw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: zx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Pe = BigInt(0), fn = BigInt(1), Go = BigInt(2), pc = BigInt(3), w0 = BigInt(8), qe = Object.freeze({
  a: Pe,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: fn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), m0 = (t, e) => (t + e / Go) / e, qc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = qe, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -fn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = m0(o * t, e), a = m0(-r * t, e);
    let d = Lt(t - c * n - a * s, e), f = Lt(-c * r - a * o, e);
    const u = d > i, w = f > i;
    if (u && (d = e - d), w && (f = e - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: w, k2: f };
  }
}, is = 32, Ii = 32, Ew = 32, Rl = is + 1, zl = 2 * is + 1;
function b0(t) {
  const { a: e, b: n } = qe, r = Lt(t * t), s = Lt(r * t);
  return Lt(s + e * t + n);
}
const Wc = qe.a === Pe;
class gh extends Error {
  constructor(e) {
    super(e);
  }
}
function x0(t) {
  if (!(t instanceof Ve))
    throw new TypeError("JacobianPoint expected");
}
class Ve {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof $e))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals($e.ZERO) ? Ve.ZERO : new Ve(e.x, e.y, fn);
  }
  static toAffineBatch(e) {
    const n = Yx(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return Ve.toAffineBatch(e).map(Ve.fromAffine);
  }
  equals(e) {
    x0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e, a = Lt(s * s), d = Lt(c * c), f = Lt(n * d), u = Lt(o * a), w = Lt(Lt(r * c) * d), y = Lt(Lt(i * s) * a);
    return f === u && w === y;
  }
  negate() {
    return new Ve(this.x, Lt(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = Lt(e * e), o = Lt(n * n), i = Lt(o * o), c = e + o, a = Lt(Go * (Lt(c * c) - s - i)), d = Lt(pc * s), f = Lt(d * d), u = Lt(f - Go * a), w = Lt(d * (a - u) - w0 * i), y = Lt(Go * n * r);
    return new Ve(u, w, y);
  }
  add(e) {
    x0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = e;
    if (o === Pe || i === Pe)
      return this;
    if (n === Pe || r === Pe)
      return e;
    const a = Lt(s * s), d = Lt(c * c), f = Lt(n * d), u = Lt(o * a), w = Lt(Lt(r * c) * d), y = Lt(Lt(i * s) * a), v = Lt(u - f), m = Lt(y - w);
    if (v === Pe)
      return m === Pe ? this.double() : Ve.ZERO;
    const E = Lt(v * v), O = Lt(v * E), D = Lt(f * E), k = Lt(m * m - O - Go * D), C = Lt(m * (D - k) - w * O), M = Lt(s * c * v);
    return new Ve(k, C, M);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Ve.ZERO;
    if (typeof e == "bigint" && e === Pe)
      return n;
    let r = k0(e);
    if (r === fn)
      return this;
    if (!Wc) {
      let u = n, w = this;
      for (; r > Pe; )
        r & fn && (u = u.add(w)), w = w.double(), r >>= fn;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = qc.splitScalar(r), a = n, d = n, f = this;
    for (; o > Pe || c > Pe; )
      o & fn && (a = a.add(f)), c & fn && (d = d.add(f)), f = f.double(), o >>= fn, c >>= fn;
    return s && (a = a.negate()), i && (d = d.negate()), d = new Ve(Lt(d.x * qc.beta), d.y, d.z), a.add(d);
  }
  precomputeWindow(e) {
    const n = Wc ? 128 / e + 1 : 256 / e + 1, r = [];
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
    !n && this.equals(Ve.BASE) && (n = $e.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && sf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Ve.normalizeZ(s), sf.set(n, s)));
    let o = Ve.ZERO, i = Ve.BASE;
    const c = 1 + (Wc ? 128 / r : 256 / r), a = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, u = BigInt(r);
    for (let w = 0; w < c; w++) {
      const y = w * a;
      let v = Number(e & d);
      e >>= u, v > a && (v -= f, e += fn);
      const m = y, E = y + Math.abs(v) - 1, O = w % 2 !== 0, D = v < 0;
      v === 0 ? i = i.add(Zc(O, s[m])) : o = o.add(Zc(D, s[E]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = k0(e), s, o;
    if (Wc) {
      const { k1neg: i, k1: c, k2neg: a, k2: d } = qc.splitScalar(r);
      let { p: f, f: u } = this.wNAF(c, n), { p: w, f: y } = this.wNAF(d, n);
      f = Zc(i, f), w = Zc(a, w), w = new Ve(Lt(w.x * qc.beta), w.y, w.z), s = f.add(w), o = u.add(y);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return Ve.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Ve.ZERO);
    e == null && (e = o ? w0 : Fa(s));
    const i = e, c = Lt(i * i), a = Lt(c * i), d = Lt(n * c), f = Lt(r * a), u = Lt(s * i);
    if (o)
      return $e.ZERO;
    if (u !== fn)
      throw new Error("invZ was invalid");
    return new $e(d, f);
  }
}
Ve.BASE = new Ve(qe.Gx, qe.Gy, fn);
Ve.ZERO = new Ve(Pe, fn, Pe);
function Zc(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const sf = /* @__PURE__ */ new WeakMap();
class $e {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, sf.delete(this);
  }
  hasEvenY() {
    return this.y % Go === Pe;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Ur(n ? e : e.subarray(1));
    if (!_l(r))
      throw new Error("Point is not on curve");
    const s = b0(r);
    let o = Kx(s);
    const i = (o & fn) === fn;
    n ? i && (o = Lt(-o)) : (e[0] & 1) === 1 !== i && (o = Lt(-o));
    const c = new $e(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = Ur(e.subarray(1, is + 1)), r = Ur(e.subarray(is + 1, is * 2 + 1)), s = new $e(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Ls(e), r = n.length, s = n[0];
    if (r === is)
      return this.fromCompressedHex(n);
    if (r === Rl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === zl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Rl} compressed bytes or ${zl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return $e.BASE.multiply(Li(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = Lw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = yh(Ls(e)), { n: c } = qe, a = r === 2 || r === 3 ? s + c : s, d = Fa(a, c), f = Lt(-i * d, c), u = Lt(o * d, c), w = r & 1 ? "03" : "02", y = $e.fromHex(w + Ko(a)), v = $e.BASE.multiplyAndAddUnsafe(y, f, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return Yo(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Ko(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Ko(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!_l(n) || !_l(r))
      throw new Error(e);
    const s = Lt(r * r), o = b0(n);
    if (Lt(s - o) !== Pe)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new $e(this.x, Lt(-this.y));
  }
  double() {
    return Ve.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Ve.fromAffine(this).add(Ve.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Ve.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = Ve.fromAffine(this), o = n === Pe || n === fn || this !== $e.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Ve.fromAffine(e).multiplyUnsafe(r), c = o.add(i);
    return c.equals(Ve.ZERO) ? void 0 : c.toAffine();
  }
}
$e.BASE = new $e(qe.Gx, qe.Gy);
$e.ZERO = new $e(Pe, Pe);
function S0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function v0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Aa(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Ur(n), left: t.subarray(e + 2) };
}
function Vx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${Aa(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = v0(t.subarray(2)), { data: r, left: s } = v0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Aa(s)}`);
  return { r: e, s: r };
}
class Hr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Aa(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Hr(Vl(s.slice(0, 64)), Vl(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Vx(n ? e : Yo(e));
    return new Hr(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!$a(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!$a(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = qe.n >> fn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Hr(this.r, Lt(-this.s, qe.n)) : this;
  }
  toDERRawBytes() {
    return Yo(this.toDERHex());
  }
  toDERHex() {
    const e = S0(rc(this.s)), n = S0(rc(this.r)), r = e.length / 2, s = n.length / 2, o = rc(r), i = rc(s);
    return `30${rc(s + r + 4)}02${i}${n}02${o}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Yo(this.toCompactHex());
  }
  toCompactHex() {
    return Ko(this.r) + Ko(this.s);
  }
}
function Ro(...t) {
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
const Gx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Aa(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += Gx[t[n]];
  return e;
}
const Xx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Ko(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Pe <= t && t < Xx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Ea(t) {
  const e = Yo(Ko(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function rc(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Vl(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Yo(t) {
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
function Ur(t) {
  return Vl(Aa(t));
}
function Ls(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Yo(t);
}
function k0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && $a(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Lt(t, e = qe.P) {
  const n = t % e;
  return n >= Pe ? n : e + n;
}
function Rr(t, e) {
  const { P: n } = qe;
  let r = t;
  for (; e-- > Pe; )
    r *= r, r %= n;
  return r;
}
function Kx(t) {
  const { P: e } = qe, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, d = a * a * t % e, f = Rr(d, pc) * d % e, u = Rr(f, pc) * d % e, w = Rr(u, Go) * a % e, y = Rr(w, r) * w % e, v = Rr(y, s) * y % e, m = Rr(v, i) * v % e, E = Rr(m, c) * m % e, O = Rr(E, i) * v % e, D = Rr(O, pc) * d % e, k = Rr(D, o) * y % e, C = Rr(k, n) * a % e, M = Rr(C, Go);
  if (M * M % e !== t)
    throw new Error("Cannot find square root");
  return M;
}
function Fa(t, e = qe.P) {
  if (t === Pe || e <= Pe)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = Lt(t, e), r = e, s = Pe, o = fn;
  for (; n !== Pe; ) {
    const c = r / n, a = r % n, d = s - o * c;
    r = n, n = a, s = o, o = d;
  }
  if (r !== fn)
    throw new Error("invert: does not exist");
  return Lt(s, e);
}
function Yx(t, e = qe.P) {
  const n = new Array(t.length), r = t.reduce((o, i, c) => i === Pe ? o : (n[c] = o, Lt(o * i, e)), fn), s = Fa(r, e);
  return t.reduceRight((o, i, c) => i === Pe ? o : (n[c] = Lt(o * n[c], e), Lt(o * i, e)), s), n;
}
function qx(t) {
  const e = t.length * 8 - Ii * 8, n = Ur(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function yh(t, e = !1) {
  const n = qx(t);
  if (e)
    return n;
  const { n: r } = qe;
  return n >= r ? n - r : n;
}
let ma, gc;
class $w {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return $n.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return gc(this.k, ...e);
  }
  checkSync() {
    if (typeof gc != "function")
      throw new gh("hmacSha256Sync needs to be set");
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
    return Ro(...n);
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
    return Ro(...n);
  }
}
function $a(t) {
  return Pe < t && t < qe.n;
}
function _l(t) {
  return Pe < t && t < qe.P;
}
function Iw(t, e, n, r = !0) {
  const { n: s } = qe, o = yh(t, !0);
  if (!$a(o))
    return;
  const i = Fa(o, s), c = $e.BASE.multiply(o), a = Lt(c.x, s);
  if (a === Pe)
    return;
  const d = Lt(i * Lt(e + n * a, s), s);
  if (d === Pe)
    return;
  let f = new Hr(a, d), u = (c.x === f.r ? 0 : 2) | Number(c.y & fn);
  return r && f.hasHighS() && (f = f.normalizeS(), u ^= 1), { sig: f, recovery: u };
}
function Li(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Ii)
      throw new Error("Expected 32 bytes of private key");
    e = Vl(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Ii)
      throw new Error("Expected 32 bytes of private key");
    e = Ur(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!$a(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function wh(t) {
  return t instanceof $e ? (t.assertValidity(), t) : $e.fromHex(t);
}
function Lw(t) {
  if (t instanceof Hr)
    return t.assertValidity(), t;
  try {
    return Hr.fromDER(t);
  } catch {
    return Hr.fromCompact(t);
  }
}
function Hc(t, e = !1) {
  return $e.fromPrivateKey(t).toRawBytes(e);
}
function Wx(t, e, n, r = !1) {
  return $e.fromSignature(t, e, n).toRawBytes(r);
}
function A0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Rl || r === zl : n ? r === Rl * 2 || r === zl * 2 : t instanceof $e;
}
function mh(t, e, n = !1) {
  if (A0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!A0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = wh(e);
  return r.assertValidity(), r.multiply(Li(t)).toRawBytes(n);
}
function Cw(t) {
  const e = t.length > is ? t.slice(0, is) : t;
  return Ur(e);
}
function Zx(t) {
  const e = Cw(t), n = Lt(e, qe.n);
  return Tw(n < Pe ? e : n);
}
function Tw(t) {
  return Ea(t);
}
function Bw(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Ls(t), s = Li(e), o = [Tw(s), Zx(r)];
  if (n != null) {
    n === !0 && (n = $n.randomBytes(is));
    const a = Ls(n);
    if (a.length !== is)
      throw new Error(`sign: Expected ${is} bytes of extra data`);
    o.push(a);
  }
  const i = Ro(...o), c = Cw(r);
  return { seed: i, m: c, d: s };
}
function _w(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Jx(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Bw(t, e, n.extraEntropy), i = new $w(Ew, Ii);
  await i.reseed(r);
  let c;
  for (; !(c = Iw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return _w(c, n);
}
function vu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = Bw(t, e, n.extraEntropy), i = new $w(Ew, Ii);
  i.reseedSync(r);
  let c;
  for (; !(c = Iw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return _w(c, n);
}
const Qx = { strict: !0 };
function tS(t, e, n, r = Qx) {
  let s;
  try {
    s = Lw(t), e = Ls(e);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = yh(e);
  let a;
  try {
    a = wh(n);
  } catch {
    return !1;
  }
  const { n: d } = qe, f = Fa(i, d), u = Lt(c * f, d), w = Lt(o * f, d), y = $e.BASE.multiplyAndAddUnsafe(a, u, w);
  return y ? Lt(y.x, d) === o : !1;
}
function Gl(t) {
  return Lt(Ur(t), qe.n);
}
class Ia {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Ls(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Ur(n.subarray(0, 32)), s = Ur(n.subarray(32, 64));
    return new Ia(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!_l(e) || !$a(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Ko(this.r) + Ko(this.s);
  }
  toRawBytes() {
    return Yo(this.toHex());
  }
}
function eS(t) {
  return $e.fromPrivateKey(t).toRawX();
}
class Mw {
  constructor(e, n, r = $n.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Ls(e);
    const { x: s, scalar: o } = this.getScalar(Li(n));
    if (this.px = s, this.d = o, this.rand = Ls(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = $e.fromPrivateKey(e), r = n.hasEvenY() ? e : qe.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Ea(e ^ Ur(n));
  }
  finalizeNonce(e) {
    const n = Lt(Ur(e), qe.n);
    if (n === Pe)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new Ia(e.x, Lt(n + r * s, qe.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = $n.taggedHash, i = this.initNonce(n, await o(jo.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(await o(jo.nonce, i, r, e)), f = Gl(await o(jo.challenge, a, r, e)), u = this.finalizeSig(c, d, f, n);
    return await Hw(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = $n.taggedHashSync, i = this.initNonce(n, o(jo.aux, s)), { R: c, rx: a, k: d } = this.finalizeNonce(o(jo.nonce, i, r, e)), f = Gl(o(jo.challenge, a, r, e)), u = this.finalizeSig(c, d, f, n);
    return Uw(u, e, r) || this.error(), u;
  }
}
async function nS(t, e, n) {
  return new Mw(t, e, n).calc();
}
function rS(t, e, n) {
  return new Mw(t, e, n).calcSync();
}
function Nw(t, e, n) {
  const r = t instanceof Ia, s = r ? t : Ia.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Ls(e),
    P: wh(n)
  };
}
function Pw(t, e, n, r) {
  const s = $e.BASE.multiplyAndAddUnsafe(e, Li(n), Lt(-r, qe.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function Hw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Nw(t, e, n), c = Gl(await $n.taggedHash(jo.challenge, Ea(r), i.toRawX(), o));
    return Pw(r, i, s, c);
  } catch {
    return !1;
  }
}
function Uw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = Nw(t, e, n), c = Gl($n.taggedHashSync(jo.challenge, Ea(r), i.toRawX(), o));
    return Pw(r, i, s, c);
  } catch (r) {
    if (r instanceof gh)
      throw r;
    return !1;
  }
}
const sS = {
  Signature: Ia,
  getPublicKey: eS,
  sign: nS,
  verify: Hw,
  signSync: rS,
  verifySync: Uw
};
$e.BASE._setWindowSize(8);
const Ir = {
  node: Aw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, jo = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Jc = {}, $n = {
  bytesToHex: Aa,
  hexToBytes: Yo,
  concatBytes: Ro,
  mod: Lt,
  invert: Fa,
  isValidPrivateKey(t) {
    try {
      return Li(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ea,
  _normalizePrivateKey: Li,
  hashToPrivateKey: (t) => {
    t = Ls(t);
    const e = Ii + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Lt(Ur(t), qe.n - fn) + fn;
    return Ea(n);
  },
  randomBytes: (t = 32) => {
    if (Ir.web)
      return Ir.web.getRandomValues(new Uint8Array(t));
    if (Ir.node) {
      const { randomBytes: e } = Ir.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => $n.hashToPrivateKey($n.randomBytes(Ii + 8)),
  precompute(t = 8, e = $e.BASE) {
    const n = e === $e.BASE ? e : new $e(e.x, e.y);
    return n._setWindowSize(t), n.multiply(pc), n;
  },
  sha256: async (...t) => {
    if (Ir.web) {
      const e = await Ir.web.subtle.digest("SHA-256", Ro(...t));
      return new Uint8Array(e);
    } else if (Ir.node) {
      const { createHash: e } = Ir.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Ir.web) {
      const n = await Ir.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Ro(...e), s = await Ir.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Ir.node) {
      const { createHmac: n } = Ir.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = Jc[t];
    if (n === void 0) {
      const r = await $n.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ro(r, r), Jc[t] = n;
    }
    return $n.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof ma != "function")
      throw new gh("sha256Sync is undefined, you need to set it");
    let n = Jc[t];
    if (n === void 0) {
      const r = ma(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Ro(r, r), Jc[t] = n;
    }
    return ma(n, ...e);
  },
  _JacobianPoint: Ve
};
Object.defineProperties($n, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ma;
    },
    set(t) {
      ma || (ma = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return gc;
    },
    set(t) {
      gc || (gc = t);
    }
  }
});
const oS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: qe,
  Point: $e,
  Signature: Hr,
  getPublicKey: Hc,
  getSharedSecret: mh,
  recoverPublicKey: Wx,
  schnorr: sS,
  sign: Jx,
  signSync: vu,
  utils: $n,
  verify: tS
}, Symbol.toStringTag, { value: "Module" }));
var Uc = {};
Uc.byteLength = uS;
var iS = Uc.toByteArray = fS, aS = Uc.fromByteArray = gS, Ss = [], Vr = [], cS = typeof Uint8Array < "u" ? Uint8Array : Array, ld = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var sa = 0, lS = ld.length; sa < lS; ++sa)
  Ss[sa] = ld[sa], Vr[ld.charCodeAt(sa)] = sa;
Vr[45] = 62;
Vr[95] = 63;
function Ow(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function uS(t) {
  var e = Ow(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function dS(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function fS(t) {
  var e, n = Ow(t), r = n[0], s = n[1], o = new cS(dS(t, r, s)), i = 0, c = s > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    e = Vr[t.charCodeAt(a)] << 18 | Vr[t.charCodeAt(a + 1)] << 12 | Vr[t.charCodeAt(a + 2)] << 6 | Vr[t.charCodeAt(a + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = Vr[t.charCodeAt(a)] << 2 | Vr[t.charCodeAt(a + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = Vr[t.charCodeAt(a)] << 10 | Vr[t.charCodeAt(a + 1)] << 4 | Vr[t.charCodeAt(a + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function hS(t) {
  return Ss[t >> 18 & 63] + Ss[t >> 12 & 63] + Ss[t >> 6 & 63] + Ss[t & 63];
}
function pS(t, e, n) {
  for (var r, s = [], o = e; o < n; o += 3)
    r = (t[o] << 16 & 16711680) + (t[o + 1] << 8 & 65280) + (t[o + 2] & 255), s.push(hS(r));
  return s.join("");
}
function gS(t) {
  for (var e, n = t.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(pS(t, i, i + o > c ? c : i + o));
  return r === 1 ? (e = t[n - 1], s.push(
    Ss[e >> 2] + Ss[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    Ss[e >> 10] + Ss[e >> 4 & 63] + Ss[e << 2 & 63] + "="
  )), s.join("");
}
function yS() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const wS = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function mS() {
  if (yS())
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
    throw new Error(wS);
  }
}
class bS {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createCipher(e, n, r), i = new Uint8Array(Is(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createDecipher(e, n, r), i = new Uint8Array(Is(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class xS {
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
async function Dw() {
  const t = await mS();
  return t.name === "subtleCrypto" ? new xS(t.lib) : new bS(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function SS(t) {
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
  function f(y) {
    if (y instanceof Uint8Array || (ArrayBuffer.isView(y) ? y = new Uint8Array(y.buffer, y.byteOffset, y.byteLength) : Array.isArray(y) && (y = Uint8Array.from(y))), !(y instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (y.length === 0)
      return "";
    for (var v = 0, m = 0, E = 0, O = y.length; E !== O && y[E] === 0; )
      E++, v++;
    for (var D = (O - E) * d + 1 >>> 0, k = new Uint8Array(D); E !== O; ) {
      for (var C = y[E], M = 0, W = D - 1; (C !== 0 || M < m) && W !== -1; W--, M++)
        C += 256 * k[W] >>> 0, k[W] = C % i >>> 0, C = C / i >>> 0;
      if (C !== 0)
        throw new Error("Non-zero carry");
      m = M, E++;
    }
    for (var rt = D - m; rt !== D && k[rt] === 0; )
      rt++;
    for (var lt = c.repeat(v); rt < D; ++rt)
      lt += t.charAt(k[rt]);
    return lt;
  }
  function u(y) {
    if (typeof y != "string")
      throw new TypeError("Expected String");
    if (y.length === 0)
      return new Uint8Array();
    for (var v = 0, m = 0, E = 0; y[v] === c; )
      m++, v++;
    for (var O = (y.length - v) * a + 1 >>> 0, D = new Uint8Array(O); y[v]; ) {
      var k = y.charCodeAt(v);
      if (k > 255)
        return;
      var C = e[k];
      if (C === 255)
        return;
      for (var M = 0, W = O - 1; (C !== 0 || M < E) && W !== -1; W--, M++)
        C += i * D[W] >>> 0, D[W] = C % 256 >>> 0, C = C / 256 >>> 0;
      if (C !== 0)
        throw new Error("Non-zero carry");
      E = M, v++;
    }
    for (var rt = O - E; rt !== O && D[rt] === 0; )
      rt++;
    for (var lt = new Uint8Array(m + (O - rt)), X = m; rt !== O; )
      lt[X++] = D[rt++];
    return lt;
  }
  function w(y) {
    var v = u(y);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: u,
    decode: w
  };
}
var Fw = SS;
const vS = Fw, kS = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var AS = vS(kS);
const ES = /* @__PURE__ */ lw(AS), $S = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), jw = Uint8Array.from({ length: 16 }, (t, e) => e), IS = jw.map((t) => (9 * t + 5) % 16);
let bh = [jw], xh = [IS];
for (let t = 0; t < 4; t++)
  for (let e of [bh, xh])
    e.push(e[t].map((n) => $S[n]));
const Rw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), LS = bh.map((t, e) => t.map((n) => Rw[e][n])), CS = xh.map((t, e) => t.map((n) => Rw[e][n])), TS = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), BS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Qc = (t, e) => t << e | t >>> 32 - e;
function E0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const tl = new Uint32Array(16);
let _S = class extends ph {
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
    for (let y = 0; y < 16; y++, n += 4)
      tl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = TS[y], E = BS[y], O = bh[y], D = xh[y], k = LS[y], C = CS[y];
      for (let M = 0; M < 16; M++) {
        const W = Qc(r + E0(y, o, c, d) + tl[O[M]] + m, k[M]) + u | 0;
        r = u, u = d, d = Qc(c, 10) | 0, c = o, o = W;
      }
      for (let M = 0; M < 16; M++) {
        const W = Qc(s + E0(v, i, a, f) + tl[D[M]] + E, C[M]) + w | 0;
        s = w, w = f, f = Qc(a, 10) | 0, a = i, i = W;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const MS = ji(() => new _S());
function NS(t) {
  return MS(t);
}
const el = BigInt(2 ** 32 - 1), of = BigInt(32);
function zw(t, e = !1) {
  return e ? { h: Number(t & el), l: Number(t >> of & el) } : { h: Number(t >> of & el) | 0, l: Number(t & el) | 0 };
}
function PS(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = zw(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const HS = (t, e) => BigInt(t >>> 0) << of | BigInt(e >>> 0), US = (t, e, n) => t >>> n, OS = (t, e, n) => t << 32 - n | e >>> n, DS = (t, e, n) => t >>> n | e << 32 - n, FS = (t, e, n) => t << 32 - n | e >>> n, jS = (t, e, n) => t << 64 - n | e >>> n - 32, RS = (t, e, n) => t >>> n - 32 | e << 64 - n, zS = (t, e) => e, VS = (t, e) => t, GS = (t, e, n) => t << n | e >>> 32 - n, XS = (t, e, n) => e << n | t >>> 32 - n, KS = (t, e, n) => e << n - 32 | t >>> 64 - n, YS = (t, e, n) => t << n - 32 | e >>> 64 - n;
function qS(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const WS = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), ZS = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, JS = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), QS = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, tv = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), ev = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ge = {
  fromBig: zw,
  split: PS,
  toBig: HS,
  shrSH: US,
  shrSL: OS,
  rotrSH: DS,
  rotrSL: FS,
  rotrBH: jS,
  rotrBL: RS,
  rotr32H: zS,
  rotr32L: VS,
  rotlSH: GS,
  rotlSL: XS,
  rotlBH: KS,
  rotlBL: YS,
  add: qS,
  add3L: WS,
  add3H: ZS,
  add4L: JS,
  add4H: QS,
  add5H: ev,
  add5L: tv
}, [nv, rv] = ge.split([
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
].map((t) => BigInt(t))), wo = new Uint32Array(80), mo = new Uint32Array(80);
let ku = class extends ph {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      wo[k] = e.getUint32(n), mo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = wo[k - 15] | 0, M = mo[k - 15] | 0, W = ge.rotrSH(C, M, 1) ^ ge.rotrSH(C, M, 8) ^ ge.shrSH(C, M, 7), rt = ge.rotrSL(C, M, 1) ^ ge.rotrSL(C, M, 8) ^ ge.shrSL(C, M, 7), lt = wo[k - 2] | 0, X = mo[k - 2] | 0, b = ge.rotrSH(lt, X, 19) ^ ge.rotrBH(lt, X, 61) ^ ge.shrSH(lt, X, 6), _ = ge.rotrSL(lt, X, 19) ^ ge.rotrBL(lt, X, 61) ^ ge.shrSL(lt, X, 6), G = ge.add4L(rt, _, mo[k - 7], mo[k - 16]), U = ge.add4H(G, W, b, wo[k - 7], wo[k - 16]);
      wo[k] = U | 0, mo[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = ge.rotrSH(u, w, 14) ^ ge.rotrSH(u, w, 18) ^ ge.rotrBH(u, w, 41), M = ge.rotrSL(u, w, 14) ^ ge.rotrSL(u, w, 18) ^ ge.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = ge.add5L(D, M, rt, rv[k], mo[k]), X = ge.add5H(lt, O, C, W, nv[k], wo[k]), b = lt | 0, _ = ge.rotrSH(r, s, 28) ^ ge.rotrBH(r, s, 34) ^ ge.rotrBH(r, s, 39), G = ge.rotrSL(r, s, 28) ^ ge.rotrBL(r, s, 34) ^ ge.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = ge.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = ge.add3L(b, G, tt);
      r = ge.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = ge.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ge.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = ge.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = ge.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = ge.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = ge.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = ge.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = ge.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    wo.fill(0), mo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, sv = class extends ku {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, ov = class extends ku {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, iv = class extends ku {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const av = ji(() => new ku());
ji(() => new sv());
ji(() => new ov());
ji(() => new iv());
function Vw(t) {
  return ka(t);
}
function cv(t) {
  return av(t);
}
const lv = 0;
$n.hmacSha256Sync = (t, ...e) => {
  const n = Su.create(ka, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function uv() {
  return Qt($n.randomPrivateKey());
}
function dv(t) {
  const e = ka(ka(t));
  return ES.encode(Is(t, e).slice(0, t.length + 4));
}
function fv(t, e) {
  return dv(Is(new Uint8Array([t]), e.slice(0, 20)));
}
function Gw(t, e = lv) {
  const n = typeof t == "string" ? Oe(t) : t, r = NS(Vw(n));
  return fv(e, r);
}
function Xw(t) {
  const e = fh(t);
  return Qt(Hc(e.slice(0, 32), !0));
}
$n.hmacSha256Sync = (t, ...e) => {
  const n = Su.create(ka, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var Xl;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(Xl || (Xl = {}));
async function hv(t, e, n) {
  return await (await Dw()).encrypt("aes-256-cbc", e, t, n);
}
async function pv(t, e, n) {
  return await (await Dw()).decrypt("aes-256-cbc", e, t, n);
}
function Kw(t, e) {
  return Su(ka, t, e);
}
function gv(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function Yw(t) {
  const e = cv(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function yv(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function wv(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Xl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Xl.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !yv(t))
    return e;
  try {
    return $e.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function mv(t, e, n, r) {
  const s = wv(t);
  if (!s.result)
    throw s;
  const o = $n.randomPrivateKey(), i = Hc(o, !0);
  let c = mh(o, t, !0);
  c = c.slice(1);
  const a = Yw(c), d = $n.randomBytes(16), f = await hv(d, a.encryptionKey, e), u = Is(d, i, f), w = Kw(a.hmacKey, u);
  let y;
  if (!r || r === "hex")
    y = Qt(f);
  else if (r === "base64")
    y = aS(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: Qt(d),
    ephemeralPK: Qt(i),
    cipherText: y,
    mac: Qt(w),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function qw(t, e) {
  if (!e.ephemeralPK)
    throw new h0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = mh(t, n, !0);
  r = r.slice(1);
  const s = Yw(r), o = Oe(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Oe(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = iS(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const c = Is(o, Oe(n), i), a = Kw(s.hmacKey, c), d = Oe(e.mac);
  if (!gv(d, a))
    throw new h0("Decryption failed: failure in MAC check");
  const f = await pv(o, s.encryptionKey, i);
  return e.wasString ? Pc(f) : f;
}
function bv(t, e) {
  const n = typeof e == "string" ? Fi(e) : e, r = Xw(t), s = Vw(n), o = vu(s, t);
  return {
    signature: Qt(o),
    publicKey: r
  };
}
async function xv(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Xw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? Fi(t) : t, i = await mv(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = bv(r, c), d = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Sv(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return qw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var Wn = {}, La = {}, hr = {};
Object.defineProperty(hr, "__esModule", { value: !0 });
hr.decode = hr.encode = hr.unescape = hr.escape = hr.pad = void 0;
const Ww = Uc;
function Sh(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
hr.pad = Sh;
function Zw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
hr.escape = Zw;
function Jw(t) {
  return Sh(t).replace(/-/g, "+").replace(/_/g, "/");
}
hr.unescape = Jw;
function vv(t) {
  return Zw((0, Ww.fromByteArray)(new TextEncoder().encode(t)));
}
hr.encode = vv;
function kv(t) {
  return new TextDecoder().decode((0, Ww.toByteArray)(Sh(Jw(t))));
}
hr.decode = kv;
var Au = {}, Eu = {}, Qw = {}, Js = {}, $u = {};
Object.defineProperty($u, "__esModule", { value: !0 });
$u.crypto = void 0;
$u.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = d, t.clean = f, t.createView = u, t.rotr = w, t.rotl = y, t.byteSwap = v, t.byteSwap32 = m, t.bytesToHex = D, t.hexToBytes = M, t.asyncLoop = rt, t.utf8ToBytes = lt, t.bytesToUtf8 = X, t.toBytes = b, t.kdfInputToBytes = _, t.concatBytes = G, t.checkOpts = U, t.createHasher = Z, t.createOptHasher = zt, t.createXOFer = _t, t.randomBytes = Dt;
  const e = $u;
  function n(P) {
    return P instanceof Uint8Array || ArrayBuffer.isView(P) && P.constructor.name === "Uint8Array";
  }
  function r(P) {
    if (!Number.isSafeInteger(P) || P < 0)
      throw new Error("positive integer expected, got " + P);
  }
  function s(P, ...R) {
    if (!n(P))
      throw new Error("Uint8Array expected");
    if (R.length > 0 && !R.includes(P.length))
      throw new Error("Uint8Array expected of length " + R + ", got length=" + P.length);
  }
  function o(P) {
    if (typeof P != "function" || typeof P.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(P.outputLen), r(P.blockLen);
  }
  function i(P, R = !0) {
    if (P.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (R && P.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(P, R) {
    s(P);
    const ut = R.outputLen;
    if (P.length < ut)
      throw new Error("digestInto() expects output buffer of length at least " + ut);
  }
  function a(P) {
    return new Uint8Array(P.buffer, P.byteOffset, P.byteLength);
  }
  function d(P) {
    return new Uint32Array(P.buffer, P.byteOffset, Math.floor(P.byteLength / 4));
  }
  function f(...P) {
    for (let R = 0; R < P.length; R++)
      P[R].fill(0);
  }
  function u(P) {
    return new DataView(P.buffer, P.byteOffset, P.byteLength);
  }
  function w(P, R) {
    return P << 32 - R | P >>> R;
  }
  function y(P, R) {
    return P << R | P >>> 32 - R >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(P) {
    return P << 24 & 4278190080 | P << 8 & 16711680 | P >>> 8 & 65280 | P >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (P) => P : (P) => v(P), t.byteSwapIfBE = t.swap8IfBE;
  function m(P) {
    for (let R = 0; R < P.length; R++)
      P[R] = v(P[R]);
    return P;
  }
  t.swap32IfBE = t.isLE ? (P) => P : m;
  const E = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", O = /* @__PURE__ */ Array.from({ length: 256 }, (P, R) => R.toString(16).padStart(2, "0"));
  function D(P) {
    if (s(P), E)
      return P.toHex();
    let R = "";
    for (let ut = 0; ut < P.length; ut++)
      R += O[P[ut]];
    return R;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function C(P) {
    if (P >= k._0 && P <= k._9)
      return P - k._0;
    if (P >= k.A && P <= k.F)
      return P - (k.A - 10);
    if (P >= k.a && P <= k.f)
      return P - (k.a - 10);
  }
  function M(P) {
    if (typeof P != "string")
      throw new Error("hex string expected, got " + typeof P);
    if (E)
      return Uint8Array.fromHex(P);
    const R = P.length, ut = R / 2;
    if (R % 2)
      throw new Error("hex string expected, got unpadded hex of length " + R);
    const It = new Uint8Array(ut);
    for (let kt = 0, Ct = 0; kt < ut; kt++, Ct += 2) {
      const de = C(P.charCodeAt(Ct)), I = C(P.charCodeAt(Ct + 1));
      if (de === void 0 || I === void 0) {
        const V = P[Ct] + P[Ct + 1];
        throw new Error('hex string expected, got non-hex character "' + V + '" at index ' + Ct);
      }
      It[kt] = de * 16 + I;
    }
    return It;
  }
  const W = async () => {
  };
  t.nextTick = W;
  async function rt(P, R, ut) {
    let It = Date.now();
    for (let kt = 0; kt < P; kt++) {
      ut(kt);
      const Ct = Date.now() - It;
      Ct >= 0 && Ct < R || (await (0, t.nextTick)(), It += Ct);
    }
  }
  function lt(P) {
    if (typeof P != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(P));
  }
  function X(P) {
    return new TextDecoder().decode(P);
  }
  function b(P) {
    return typeof P == "string" && (P = lt(P)), s(P), P;
  }
  function _(P) {
    return typeof P == "string" && (P = lt(P)), s(P), P;
  }
  function G(...P) {
    let R = 0;
    for (let It = 0; It < P.length; It++) {
      const kt = P[It];
      s(kt), R += kt.length;
    }
    const ut = new Uint8Array(R);
    for (let It = 0, kt = 0; It < P.length; It++) {
      const Ct = P[It];
      ut.set(Ct, kt), kt += Ct.length;
    }
    return ut;
  }
  function U(P, R) {
    if (R !== void 0 && {}.toString.call(R) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(P, R);
  }
  class tt {
  }
  t.Hash = tt;
  function Z(P) {
    const R = (It) => P().update(b(It)).digest(), ut = P();
    return R.outputLen = ut.outputLen, R.blockLen = ut.blockLen, R.create = () => P(), R;
  }
  function zt(P) {
    const R = (It, kt) => P(kt).update(b(It)).digest(), ut = P({});
    return R.outputLen = ut.outputLen, R.blockLen = ut.blockLen, R.create = (It) => P(It), R;
  }
  function _t(P) {
    const R = (It, kt) => P(kt).update(b(It)).digest(), ut = P({});
    return R.outputLen = ut.outputLen, R.blockLen = ut.blockLen, R.create = (It) => P(It), R;
  }
  t.wrapConstructor = Z, t.wrapConstructorWithOpts = zt, t.wrapXOFConstructorWithOpts = _t;
  function Dt(P = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(P));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(P));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(Js);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = Js;
  class n extends e.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(o);
      const c = (0, e.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, d = new Uint8Array(a);
      d.set(c.length > a ? o.create().update(c).digest() : c);
      for (let f = 0; f < d.length; f++)
        d[f] ^= 54;
      this.iHash.update(d), this.oHash = o.create();
      for (let f = 0; f < d.length; f++)
        d[f] ^= 106;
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
      const { oHash: i, iHash: c, finished: a, destroyed: d, blockLen: f, outputLen: u } = this;
      return o = o, o.finished = a, o.destroyed = d, o.blockLen = f, o.outputLen = u, o.oHash = i._cloneInto(o.oHash), o.iHash = c._cloneInto(o.iHash), o;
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
})(Qw);
var Nr = {}, sn = {}, pr = {};
Object.defineProperty(pr, "__esModule", { value: !0 });
pr.SHA512_IV = pr.SHA384_IV = pr.SHA224_IV = pr.SHA256_IV = pr.HashMD = void 0;
pr.setBigUint64 = tm;
pr.Chi = Av;
pr.Maj = Ev;
const gs = Js;
function tm(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function Av(t, e, n) {
  return t & e ^ ~t & n;
}
function Ev(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let $v = class extends gs.Hash {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = (0, gs.createView)(this.buffer);
  }
  update(e) {
    (0, gs.aexists)(this), e = (0, gs.toBytes)(e), (0, gs.abytes)(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = (0, gs.createView)(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, gs.aexists)(this), (0, gs.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, gs.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    tm(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, gs.createView)(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
pr.HashMD = $v;
pr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
pr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
pr.SHA384_IV = Uint32Array.from([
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
pr.SHA512_IV = Uint32Array.from([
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
var le = {};
Object.defineProperty(le, "__esModule", { value: !0 });
le.toBig = le.shrSL = le.shrSH = le.rotrSL = le.rotrSH = le.rotrBL = le.rotrBH = le.rotr32L = le.rotr32H = le.rotlSL = le.rotlSH = le.rotlBL = le.rotlBH = le.add5L = le.add5H = le.add4L = le.add4H = le.add3L = le.add3H = void 0;
le.add = gm;
le.fromBig = vh;
le.split = em;
const nl = /* @__PURE__ */ BigInt(2 ** 32 - 1), af = /* @__PURE__ */ BigInt(32);
function vh(t, e = !1) {
  return e ? { h: Number(t & nl), l: Number(t >> af & nl) } : { h: Number(t >> af & nl) | 0, l: Number(t & nl) | 0 };
}
function em(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: c } = vh(t[o], e);
    [r[o], s[o]] = [i, c];
  }
  return [r, s];
}
const nm = (t, e) => BigInt(t >>> 0) << af | BigInt(e >>> 0);
le.toBig = nm;
const rm = (t, e, n) => t >>> n;
le.shrSH = rm;
const sm = (t, e, n) => t << 32 - n | e >>> n;
le.shrSL = sm;
const om = (t, e, n) => t >>> n | e << 32 - n;
le.rotrSH = om;
const im = (t, e, n) => t << 32 - n | e >>> n;
le.rotrSL = im;
const am = (t, e, n) => t << 64 - n | e >>> n - 32;
le.rotrBH = am;
const cm = (t, e, n) => t >>> n - 32 | e << 64 - n;
le.rotrBL = cm;
const lm = (t, e) => e;
le.rotr32H = lm;
const um = (t, e) => t;
le.rotr32L = um;
const dm = (t, e, n) => t << n | e >>> 32 - n;
le.rotlSH = dm;
const fm = (t, e, n) => e << n | t >>> 32 - n;
le.rotlSL = fm;
const hm = (t, e, n) => e << n - 32 | t >>> 64 - n;
le.rotlBH = hm;
const pm = (t, e, n) => t << n - 32 | e >>> 64 - n;
le.rotlBL = pm;
function gm(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const ym = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
le.add3L = ym;
const wm = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
le.add3H = wm;
const mm = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
le.add4L = mm;
const bm = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
le.add4H = bm;
const xm = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
le.add5L = xm;
const Sm = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
le.add5H = Sm;
const Iv = {
  fromBig: vh,
  split: em,
  toBig: nm,
  shrSH: rm,
  shrSL: sm,
  rotrSH: om,
  rotrSL: im,
  rotrBH: am,
  rotrBL: cm,
  rotr32H: lm,
  rotr32L: um,
  rotlSH: dm,
  rotlSL: fm,
  rotlBH: hm,
  rotlBL: pm,
  add: gm,
  add3L: ym,
  add3H: wm,
  add4L: mm,
  add4H: bm,
  add5H: Sm,
  add5L: xm
};
le.default = Iv;
Object.defineProperty(sn, "__esModule", { value: !0 });
sn.sha512_224 = sn.sha512_256 = sn.sha384 = sn.sha512 = sn.sha224 = sn.sha256 = sn.SHA512_256 = sn.SHA512_224 = sn.SHA384 = sn.SHA512 = sn.SHA224 = sn.SHA256 = void 0;
const Jt = pr, ye = le, _n = Js, Lv = /* @__PURE__ */ Uint32Array.from([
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
]), bo = /* @__PURE__ */ new Uint32Array(64);
let kh = class extends Jt.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Jt.SHA256_IV[0] | 0, this.B = Jt.SHA256_IV[1] | 0, this.C = Jt.SHA256_IV[2] | 0, this.D = Jt.SHA256_IV[3] | 0, this.E = Jt.SHA256_IV[4] | 0, this.F = Jt.SHA256_IV[5] | 0, this.G = Jt.SHA256_IV[6] | 0, this.H = Jt.SHA256_IV[7] | 0;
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
      bo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = bo[u - 15], y = bo[u - 2], v = (0, _n.rotr)(w, 7) ^ (0, _n.rotr)(w, 18) ^ w >>> 3, m = (0, _n.rotr)(y, 17) ^ (0, _n.rotr)(y, 19) ^ y >>> 10;
      bo[u] = m + bo[u - 7] + v + bo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = (0, _n.rotr)(c, 6) ^ (0, _n.rotr)(c, 11) ^ (0, _n.rotr)(c, 25), y = f + w + (0, Jt.Chi)(c, a, d) + Lv[u] + bo[u] | 0, m = ((0, _n.rotr)(r, 2) ^ (0, _n.rotr)(r, 13) ^ (0, _n.rotr)(r, 22)) + (0, Jt.Maj)(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    (0, _n.clean)(bo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, _n.clean)(this.buffer);
  }
};
sn.SHA256 = kh;
let vm = class extends kh {
  constructor() {
    super(28), this.A = Jt.SHA224_IV[0] | 0, this.B = Jt.SHA224_IV[1] | 0, this.C = Jt.SHA224_IV[2] | 0, this.D = Jt.SHA224_IV[3] | 0, this.E = Jt.SHA224_IV[4] | 0, this.F = Jt.SHA224_IV[5] | 0, this.G = Jt.SHA224_IV[6] | 0, this.H = Jt.SHA224_IV[7] | 0;
  }
};
sn.SHA224 = vm;
const km = ye.split([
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
].map((t) => BigInt(t))), Cv = km[0], Tv = km[1], xo = /* @__PURE__ */ new Uint32Array(80), So = /* @__PURE__ */ new Uint32Array(80);
let Oc = class extends Jt.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = Jt.SHA512_IV[0] | 0, this.Al = Jt.SHA512_IV[1] | 0, this.Bh = Jt.SHA512_IV[2] | 0, this.Bl = Jt.SHA512_IV[3] | 0, this.Ch = Jt.SHA512_IV[4] | 0, this.Cl = Jt.SHA512_IV[5] | 0, this.Dh = Jt.SHA512_IV[6] | 0, this.Dl = Jt.SHA512_IV[7] | 0, this.Eh = Jt.SHA512_IV[8] | 0, this.El = Jt.SHA512_IV[9] | 0, this.Fh = Jt.SHA512_IV[10] | 0, this.Fl = Jt.SHA512_IV[11] | 0, this.Gh = Jt.SHA512_IV[12] | 0, this.Gl = Jt.SHA512_IV[13] | 0, this.Hh = Jt.SHA512_IV[14] | 0, this.Hl = Jt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      xo[k] = e.getUint32(n), So[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = xo[k - 15] | 0, M = So[k - 15] | 0, W = ye.rotrSH(C, M, 1) ^ ye.rotrSH(C, M, 8) ^ ye.shrSH(C, M, 7), rt = ye.rotrSL(C, M, 1) ^ ye.rotrSL(C, M, 8) ^ ye.shrSL(C, M, 7), lt = xo[k - 2] | 0, X = So[k - 2] | 0, b = ye.rotrSH(lt, X, 19) ^ ye.rotrBH(lt, X, 61) ^ ye.shrSH(lt, X, 6), _ = ye.rotrSL(lt, X, 19) ^ ye.rotrBL(lt, X, 61) ^ ye.shrSL(lt, X, 6), G = ye.add4L(rt, _, So[k - 7], So[k - 16]), U = ye.add4H(G, W, b, xo[k - 7], xo[k - 16]);
      xo[k] = U | 0, So[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = ye.rotrSH(u, w, 14) ^ ye.rotrSH(u, w, 18) ^ ye.rotrBH(u, w, 41), M = ye.rotrSL(u, w, 14) ^ ye.rotrSL(u, w, 18) ^ ye.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = ye.add5L(D, M, rt, Tv[k], So[k]), X = ye.add5H(lt, O, C, W, Cv[k], xo[k]), b = lt | 0, _ = ye.rotrSH(r, s, 28) ^ ye.rotrBH(r, s, 34) ^ ye.rotrBH(r, s, 39), G = ye.rotrSL(r, s, 28) ^ ye.rotrBL(r, s, 34) ^ ye.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = ye.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = ye.add3L(b, G, tt);
      r = ye.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = ye.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ye.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = ye.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = ye.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = ye.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = ye.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = ye.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = ye.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    (0, _n.clean)(xo, So);
  }
  destroy() {
    (0, _n.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
sn.SHA512 = Oc;
let Am = class extends Oc {
  constructor() {
    super(48), this.Ah = Jt.SHA384_IV[0] | 0, this.Al = Jt.SHA384_IV[1] | 0, this.Bh = Jt.SHA384_IV[2] | 0, this.Bl = Jt.SHA384_IV[3] | 0, this.Ch = Jt.SHA384_IV[4] | 0, this.Cl = Jt.SHA384_IV[5] | 0, this.Dh = Jt.SHA384_IV[6] | 0, this.Dl = Jt.SHA384_IV[7] | 0, this.Eh = Jt.SHA384_IV[8] | 0, this.El = Jt.SHA384_IV[9] | 0, this.Fh = Jt.SHA384_IV[10] | 0, this.Fl = Jt.SHA384_IV[11] | 0, this.Gh = Jt.SHA384_IV[12] | 0, this.Gl = Jt.SHA384_IV[13] | 0, this.Hh = Jt.SHA384_IV[14] | 0, this.Hl = Jt.SHA384_IV[15] | 0;
  }
};
sn.SHA384 = Am;
const nr = /* @__PURE__ */ Uint32Array.from([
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
]), rr = /* @__PURE__ */ Uint32Array.from([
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
let Em = class extends Oc {
  constructor() {
    super(28), this.Ah = nr[0] | 0, this.Al = nr[1] | 0, this.Bh = nr[2] | 0, this.Bl = nr[3] | 0, this.Ch = nr[4] | 0, this.Cl = nr[5] | 0, this.Dh = nr[6] | 0, this.Dl = nr[7] | 0, this.Eh = nr[8] | 0, this.El = nr[9] | 0, this.Fh = nr[10] | 0, this.Fl = nr[11] | 0, this.Gh = nr[12] | 0, this.Gl = nr[13] | 0, this.Hh = nr[14] | 0, this.Hl = nr[15] | 0;
  }
};
sn.SHA512_224 = Em;
let $m = class extends Oc {
  constructor() {
    super(32), this.Ah = rr[0] | 0, this.Al = rr[1] | 0, this.Bh = rr[2] | 0, this.Bl = rr[3] | 0, this.Ch = rr[4] | 0, this.Cl = rr[5] | 0, this.Dh = rr[6] | 0, this.Dl = rr[7] | 0, this.Eh = rr[8] | 0, this.El = rr[9] | 0, this.Fh = rr[10] | 0, this.Fl = rr[11] | 0, this.Gh = rr[12] | 0, this.Gl = rr[13] | 0, this.Hh = rr[14] | 0, this.Hl = rr[15] | 0;
  }
};
sn.SHA512_256 = $m;
sn.sha256 = (0, _n.createHasher)(() => new kh());
sn.sha224 = (0, _n.createHasher)(() => new vm());
sn.sha512 = (0, _n.createHasher)(() => new Oc());
sn.sha384 = (0, _n.createHasher)(() => new Am());
sn.sha512_256 = (0, _n.createHasher)(() => new $m());
sn.sha512_224 = (0, _n.createHasher)(() => new Em());
Object.defineProperty(Nr, "__esModule", { value: !0 });
Nr.sha224 = Nr.SHA224 = Nr.sha256 = Nr.SHA256 = void 0;
const Iu = sn;
Nr.SHA256 = Iu.SHA256;
Nr.sha256 = Iu.sha256;
Nr.SHA224 = Iu.SHA224;
Nr.sha224 = Iu.sha224;
const Bv = /* @__PURE__ */ uw(oS);
var Ca = {};
Object.defineProperty(Ca, "__esModule", { value: !0 });
Ca.joseToDer = Ca.derToJose = void 0;
const Im = Uc, Lm = hr;
function ud(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const _v = {
  ES256: ud(256),
  ES384: ud(384),
  ES512: ud(521)
};
function Cm(t) {
  const e = _v[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const Kl = 128, Tm = 0, Mv = 32, Nv = 16, Pv = 2, Bm = Nv | Mv | Tm << 6, Yl = Pv | Tm << 6;
function _m(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Im.toByteArray)((0, Lm.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function Hv(t, e) {
  const n = _m(t), r = Cm(e), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Bm)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (Kl | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== Yl)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (o - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${o - i - 2}" available`);
  if (s < a)
    throw new Error(`"r" specified length of "${a}", max of "${s}" is acceptable`);
  const d = i;
  if (i += a, n[i++] !== Yl)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const u = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const w = r - a, y = r - f, v = new Uint8Array(w + a + y + f);
  for (i = 0; i < w; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-w, 0), d + a), i), i = r;
  for (const m = i; i < m + y; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-y, 0), u + f), i), (0, Lm.escape)((0, Im.fromByteArray)(v));
}
Ca.derToJose = Hv;
function $0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= Kl && --r, r;
}
function Uv(t, e) {
  t = _m(t);
  const n = Cm(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = $0(t, 0, n), o = $0(t, n, t.length), i = n - s, c = n - o, a = 2 + i + 1 + 1 + c, d = a < Kl, f = new Uint8Array((d ? 2 : 3) + a);
  let u = 0;
  return f[u++] = Bm, d ? f[u++] = a : (f[u++] = Kl | 1, f[u++] = a & 255), f[u++] = Yl, f[u++] = i, s < 0 ? (f[u++] = 0, f.set(t.subarray(0, n), u), u += n) : (f.set(t.subarray(s, n), u), u += n - s), f[u++] = Yl, f[u++] = c, o < 0 ? (f[u++] = 0, f.set(t.subarray(n), u)) : f.set(t.subarray(n + o), u), f;
}
Ca.joseToDer = Uv;
var qs = {};
Object.defineProperty(qs, "__esModule", { value: !0 });
qs.InvalidTokenError = qs.MissingParametersError = void 0;
class Ov extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
qs.MissingParametersError = Ov;
class Dv extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
qs.InvalidTokenError = Dv;
Object.defineProperty(Eu, "__esModule", { value: !0 });
Eu.SECP256K1Client = void 0;
const Fv = Qw, jv = Nr, Ml = Bv, I0 = Ca, L0 = qs, C0 = Js;
Ml.utils.hmacSha256Sync = (t, ...e) => {
  const n = Fv.hmac.create(jv.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Mm {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, C0.bytesToHex)(Ml.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new L0.MissingParametersError("a signing input hash and private key are all required");
    const s = Ml.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, C0.bytesToHex)(s);
    if (r === "jose")
      return (0, I0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, I0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new L0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Ml.verify(n, e, r, { strict: !1 });
  }
}
Eu.SECP256K1Client = Mm;
Mm.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = Eu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(Au);
var Ci = {};
const Rv = /* @__PURE__ */ uw(Aw);
var zv = yr && yr.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(f) {
      try {
        d(r.next(f));
      } catch (u) {
        i(u);
      }
    }
    function a(f) {
      try {
        d(r.throw(f));
      } catch (u) {
        i(u);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Ci, "__esModule", { value: !0 });
Ci.hashSha256Async = Ci.hashSha256 = void 0;
const Vv = Nr;
function Nm(t) {
  return (0, Vv.sha256)(t);
}
Ci.hashSha256 = Nm;
function Gv(t) {
  return zv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = Rv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Nm(t));
    }
  });
}
Ci.hashSha256Async = Gv;
var Xv = yr && yr.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(f) {
      try {
        d(r.next(f));
      } catch (u) {
        i(u);
      }
    }
    function a(f) {
      try {
        d(r.throw(f));
      } catch (u) {
        i(u);
      }
    }
    function d(f) {
      f.done ? o(f.value) : s(f.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(La, "__esModule", { value: !0 });
La.TokenSigner = La.createUnsecuredToken = void 0;
const cf = hr, T0 = Au, Kv = qs, B0 = Ci;
function lf(t, e) {
  const n = [], r = cf.encode(JSON.stringify(e));
  n.push(r);
  const s = cf.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function Yv(t) {
  return lf(t, { typ: "JWT", alg: "none" }) + ".";
}
La.createUnsecuredToken = Yv;
class qv {
  constructor(e, n) {
    if (!(e && n))
      throw new Kv.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !T0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = T0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const s = this.header(r), o = lf(e, s), i = (0, B0.hashSha256)(o);
    return this.createWithSignedHash(e, n, s, o, i);
  }
  signAsync(e, n = !1, r = {}) {
    return Xv(this, void 0, void 0, function* () {
      const s = this.header(r), o = lf(e, s), i = yield (0, B0.hashSha256Async)(o);
      return this.createWithSignedHash(e, n, s, o, i);
    });
  }
  createWithSignedHash(e, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [cf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [s, i].join(".");
  }
}
La.TokenSigner = qv;
var Lu = {};
Object.defineProperty(Lu, "__esModule", { value: !0 });
Lu.TokenVerifier = void 0;
const Wv = hr, _0 = Au, Zv = qs, rl = Ci;
class Jv {
  constructor(e, n) {
    if (!(e && n))
      throw new Zv.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !_0.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = _0.cryptoClients[e], this.rawPublicKey = n;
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
      return (0, rl.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, rl.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), Wv.encode(e.payload)].join(".");
    let s = !0;
    const o = (i) => (e.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, rl.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, rl.hashSha256)(r);
      return o(i);
    }
  }
}
Lu.TokenVerifier = Jv;
var Cu = {};
Object.defineProperty(Cu, "__esModule", { value: !0 });
Cu.decodeToken = void 0;
const sl = hr;
function Qv(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(sl.decode(e[0])), r = JSON.parse(sl.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = sl.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(sl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Cu.decodeToken = Qv;
(function(t) {
  var e = yr && yr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var c = Object.getOwnPropertyDescriptor(s, o);
    (!c || ("get" in c ? !s.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, c);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = yr && yr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(La, t), n(Lu, t), n(Cu, t), n(qs, t), n(Au, t);
})(Wn);
function tk(t) {
  return `did:btc-addr:${t}`;
}
function ek(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new f0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new f0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function Pm(t) {
  if (t)
    return ek(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const nk = "1.4.0";
function rk() {
  return uv();
}
function sk(t, e, n, r = pw.slice(), s, o = ax().getTime(), i = {}) {
  const c = (y) => {
    const v = uh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${y}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: lx(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: nk,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = Wn.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [d];
  const f = Gw(d);
  return a.iss = tk(f), new Wn.TokenSigner("ES256k", t).sign(a);
}
async function M0(t, e) {
  const n = Pc(Oe(e)), r = JSON.parse(n), s = await qw(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function ok(t) {
  const e = Wn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new Wn.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function ik(t) {
  const e = Wn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = Pm(e.iss);
  if (n.length === 1) {
    if (Gw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function ak(t) {
  const e = Wn.decodeToken(t).payload;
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
function ck(t) {
  const e = Wn.decodeToken(t).payload;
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
function lk(t) {
  const e = [
    ck(t),
    ak(t),
    ok(t),
    ik(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const N0 = "1.0.0";
class qo {
  constructor(e) {
    this.version = N0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== N0)
      throw new tf(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new qo(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Hm {
  constructor(e) {
    if (e) {
      const n = new qo(e);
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
class P0 extends Hm {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new qo({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new gw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new qo({})), !0;
  }
}
class H0 extends Hm {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = sx, !localStorage.getItem(this.key)) {
      const r = new qo({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new gw("No session data was found in localStorage");
    const n = JSON.parse(e);
    return qo.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new qo({})), !0;
  }
}
var kc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(kc || (kc = {}));
var ql;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ql || (ql = {}));
kc.Mainnet;
var Ks;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ks || (Ks = {}));
var As;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(As || (As = {}));
Ks.Mainnet;
const Um = {
  chainId: kc.Mainnet,
  transactionVersion: Ks.Mainnet,
  peerNetworkId: ql.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: As.MainnetSingleSig,
    multiSig: As.MainnetMultiSig
  },
  client: { baseUrl: yw }
}, uf = {
  chainId: kc.Testnet,
  transactionVersion: Ks.Testnet,
  peerNetworkId: ql.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: As.TestnetSingleSig,
    multiSig: As.TestnetMultiSig
  },
  client: { baseUrl: ww }
}, Nl = {
  ...uf,
  addressVersion: { ...uf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: mw }
}, uk = {
  ...Nl,
  addressVersion: { ...Nl.addressVersion },
  client: { ...Nl.client }
};
function dk(t) {
  switch (t) {
    case "mainnet":
      return Um;
    case "testnet":
      return uf;
    case "devnet":
      return Nl;
    case "mocknet":
      return uk;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function Om(t) {
  return typeof t == "string" ? dk(t) : t;
}
var U0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(U0 || (U0 = {}));
var O0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(O0 || (O0 = {}));
var Qr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Qr || (Qr = {}));
const dd = ["onChainOnly", "offChainOnly", "any"];
dd[0] + "", Qr.OnChainOnly, dd[1] + "", Qr.OffChainOnly, dd[2] + "", Qr.Any, Qr.OnChainOnly + "", Qr.OnChainOnly, Qr.OffChainOnly + "", Qr.OffChainOnly, Qr.Any + "", Qr.Any;
var D0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(D0 || (D0 = {}));
var F0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(F0 || (F0 = {}));
var j0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(j0 || (j0 = {}));
var Gs;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Gs || (Gs = {}));
var R0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(R0 || (R0 = {}));
var z0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(z0 || (z0 = {}));
var V0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(V0 || (V0 = {}));
var G0;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(G0 || (G0 = {}));
var X0;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(X0 || (X0 = {}));
var K0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(K0 || (K0 = {}));
var Y0;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Y0 || (Y0 = {}));
var q0;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(q0 || (q0 = {}));
var W0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(W0 || (W0 = {}));
function df(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function fk(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Dm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function hk(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  df(t.outputLen), df(t.blockLen);
}
function pk(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function gk(t, e) {
  Dm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const wi = {
  number: df,
  bool: fk,
  bytes: Dm,
  hash: hk,
  exists: pk,
  output: gk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const fd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ys = (t, e) => t << 32 - e | t >>> e, yk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!yk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function wk(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Ah(t) {
  if (typeof t == "string" && (t = wk(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Fm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ri(t) {
  const e = (r) => t().update(Ah(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let jm = class extends Fm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, wi.hash(e);
    const r = Ah(n);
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
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Rm = (t, e, n) => new jm(t, e).update(n).digest();
Rm.create = (t, e) => new jm(t, e);
function mk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Eh = class extends Fm {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = fd(this.buffer);
  }
  update(e) {
    wi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Ah(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = fd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    wi.exists(this), wi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    mk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = fd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const bk = (t, e, n) => t & e ^ ~t & n, xk = (t, e, n) => t & e ^ t & n ^ e & n, Sk = new Uint32Array([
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
]), vo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), ko = new Uint32Array(64);
let zm = class extends Eh {
  constructor() {
    super(64, 32, 8, !1), this.A = vo[0] | 0, this.B = vo[1] | 0, this.C = vo[2] | 0, this.D = vo[3] | 0, this.E = vo[4] | 0, this.F = vo[5] | 0, this.G = vo[6] | 0, this.H = vo[7] | 0;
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
      ko[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = ko[u - 15], y = ko[u - 2], v = ys(w, 7) ^ ys(w, 18) ^ w >>> 3, m = ys(y, 17) ^ ys(y, 19) ^ y >>> 10;
      ko[u] = m + ko[u - 7] + v + ko[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ys(c, 6) ^ ys(c, 11) ^ ys(c, 25), y = f + w + bk(c, a, d) + Sk[u] + ko[u] | 0, m = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + xk(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    ko.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, vk = class extends zm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Vm = Ri(() => new zm());
Ri(() => new vk());
var zi = {}, $h = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = Js;
  t.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let a = [], d = 0;
    for (let y = i.length - 1; y >= 0; y--)
      if (d < 4) {
        const v = n.indexOf(i[y]) >> d;
        let m = 0;
        y !== 0 && (m = n.indexOf(i[y - 1]));
        const E = 1 + d, O = m % (1 << E) << 5 - E, D = t.c32[v + O];
        d = E, a.unshift(D);
      } else
        d = 0;
    let f = 0;
    for (let y = 0; y < a.length && a[y] === "0"; y++)
      f++;
    a = a.slice(f);
    const u = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), w = u ? u[0].length : 0;
    for (let y = 0; y < w; y++)
      a.unshift(t.c32[0]);
    if (c) {
      const y = c - a.length;
      for (let v = 0; v < y; v++)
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
    let f = [], u = 0, w = 0;
    for (let m = i.length - 1; m >= 0; m--) {
      w === 4 && (f.unshift(n[u]), w = 0, u = 0);
      const O = (t.c32.indexOf(i[m]) << w) + u, D = n[O % 16];
      if (w += 1, u = O >> 4, u > 1 << w)
        throw new Error("Panic error in decoding.");
      f.unshift(D);
    }
    f.unshift(n[u]), f.length % 2 === 1 && f.unshift("0");
    let y = 0;
    for (let m = 0; m < f.length && f[m] === "0"; m++)
      y++;
    f = f.slice(y - y % 2);
    let v = f.join("");
    for (let m = 0; m < d; m++)
      v = `00${v}`;
    if (c) {
      const m = c * 2 - v.length;
      for (let E = 0; E < m; E += 2)
        v = `00${v}`;
    }
    return v;
  }
  t.c32decode = o;
})($h);
var Ti = {};
Object.defineProperty(Ti, "__esModule", { value: !0 });
Ti.c32checkDecode = Ti.c32checkEncode = void 0;
const Z0 = Nr, J0 = Js, yc = $h;
function Gm(t) {
  const e = (0, Z0.sha256)((0, Z0.sha256)((0, J0.hexToBytes)(t)));
  return (0, J0.bytesToHex)(e.slice(0, 4));
}
function kk(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = Gm(`${n}${e}`), s = (0, yc.c32encode)(`${e}${r}`);
  return `${yc.c32[t]}${s}`;
}
Ti.c32checkEncode = kk;
function Ak(t) {
  t = (0, yc.c32normalize)(t);
  const e = (0, yc.c32decode)(t.slice(1)), n = t[0], r = yc.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), Gm(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Ti.c32checkDecode = Ak;
var Xm = {}, Ta = {};
Object.defineProperty(Ta, "__esModule", { value: !0 });
Ta.decode = Ta.encode = void 0;
const Wl = Nr, Q0 = Js, Km = Fw, Ym = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Ek(t, e = "00") {
  const n = typeof t == "string" ? (0, Q0.hexToBytes)(t) : t, r = typeof e == "string" ? (0, Q0.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Wl.sha256)((0, Wl.sha256)(new Uint8Array([...r, ...n])));
  return Km(Ym).encode([...r, ...n, ...s.slice(0, 4)]);
}
Ta.encode = Ek;
function $k(t) {
  const e = Km(Ym).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, Wl.sha256)((0, Wl.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Ta.decode = $k;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Ti, n = Ta, r = Js;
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
  function i(f, u) {
    if (!u.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, e.c32checkEncode)(f, u)}`;
  }
  t.c32address = i;
  function c(f) {
    if (f.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (f[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, e.c32checkDecode)(f.slice(1));
  }
  t.c32addressDecode = c;
  function a(f, u = -1) {
    const w = n.decode(f), y = (0, r.bytesToHex)(w.data), v = parseInt((0, r.bytesToHex)(w.prefix), 16);
    let m;
    return u < 0 ? (m = v, s[v] !== void 0 && (m = s[v])) : m = u, i(m, y);
  }
  t.b58ToC32 = a;
  function d(f, u = -1) {
    const w = c(f), y = w[0], v = w[1];
    let m;
    u < 0 ? (m = y, o[y] !== void 0 && (m = o[y])) : m = u;
    let E = m.toString(16);
    return E.length === 1 && (E = `0${E}`), n.encode(v, E);
  }
  t.c32ToB58 = d;
})(Xm);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = $h;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = Ti;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Xm;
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
})(zi);
function Ik(t, e) {
  switch (e = Om(e ?? Um), t) {
    case Gs.P2PKH:
      switch (e.transactionVersion) {
        case Ks.Mainnet:
          return As.MainnetSingleSig;
        case Ks.Testnet:
          return As.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case Gs.P2SH:
    case Gs.P2SHNonSequential:
    case Gs.P2WPKH:
    case Gs.P2WSH:
    case Gs.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Ks.Mainnet:
          return As.MainnetMultiSig;
        case Ks.Testnet:
          return As.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const Lk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), qm = Uint8Array.from({ length: 16 }, (t, e) => e), Ck = qm.map((t) => (9 * t + 5) % 16);
let Ih = [qm], Lh = [Ck];
for (let t = 0; t < 4; t++)
  for (let e of [Ih, Lh])
    e.push(e[t].map((n) => Lk[n]));
const Wm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), Tk = Ih.map((t, e) => t.map((n) => Wm[e][n])), Bk = Lh.map((t, e) => t.map((n) => Wm[e][n])), _k = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Mk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ol = (t, e) => t << e | t >>> 32 - e;
function tg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const il = new Uint32Array(16);
let Nk = class extends Eh {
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
    for (let y = 0; y < 16; y++, n += 4)
      il[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = _k[y], E = Mk[y], O = Ih[y], D = Lh[y], k = Tk[y], C = Bk[y];
      for (let M = 0; M < 16; M++) {
        const W = ol(r + tg(y, o, c, d) + il[O[M]] + m, k[M]) + u | 0;
        r = u, u = d, d = ol(c, 10) | 0, c = o, o = W;
      }
      for (let M = 0; M < 16; M++) {
        const W = ol(s + tg(v, i, a, f) + il[D[M]] + E, C[M]) + w | 0;
        s = w, w = f, f = ol(a, 10) | 0, a = i, i = W;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Pk = Ri(() => new Nk()), al = BigInt(2 ** 32 - 1), ff = BigInt(32);
function Zm(t, e = !1) {
  return e ? { h: Number(t & al), l: Number(t >> ff & al) } : { h: Number(t >> ff & al) | 0, l: Number(t & al) | 0 };
}
function Hk(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Zm(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Uk = (t, e) => BigInt(t >>> 0) << ff | BigInt(e >>> 0), Ok = (t, e, n) => t >>> n, Dk = (t, e, n) => t << 32 - n | e >>> n, Fk = (t, e, n) => t >>> n | e << 32 - n, jk = (t, e, n) => t << 32 - n | e >>> n, Rk = (t, e, n) => t << 64 - n | e >>> n - 32, zk = (t, e, n) => t >>> n - 32 | e << 64 - n, Vk = (t, e) => e, Gk = (t, e) => t, Xk = (t, e, n) => t << n | e >>> 32 - n, Kk = (t, e, n) => e << n | t >>> 32 - n, Yk = (t, e, n) => e << n - 32 | t >>> 64 - n, qk = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Wk(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Zk = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Jk = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Qk = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), tA = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, eA = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), nA = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, we = {
  fromBig: Zm,
  split: Hk,
  toBig: Uk,
  shrSH: Ok,
  shrSL: Dk,
  rotrSH: Fk,
  rotrSL: jk,
  rotrBH: Rk,
  rotrBL: zk,
  rotr32H: Vk,
  rotr32L: Gk,
  rotlSH: Xk,
  rotlSL: Kk,
  rotlBH: Yk,
  rotlBL: qk,
  add: Wk,
  add3L: Zk,
  add3H: Jk,
  add4L: Qk,
  add4H: tA,
  add5H: nA,
  add5L: eA
}, [rA, sA] = we.split([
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
].map((t) => BigInt(t))), Ao = new Uint32Array(80), Eo = new Uint32Array(80);
let Tu = class extends Eh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ao[k] = e.getUint32(n), Eo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Ao[k - 15] | 0, M = Eo[k - 15] | 0, W = we.rotrSH(C, M, 1) ^ we.rotrSH(C, M, 8) ^ we.shrSH(C, M, 7), rt = we.rotrSL(C, M, 1) ^ we.rotrSL(C, M, 8) ^ we.shrSL(C, M, 7), lt = Ao[k - 2] | 0, X = Eo[k - 2] | 0, b = we.rotrSH(lt, X, 19) ^ we.rotrBH(lt, X, 61) ^ we.shrSH(lt, X, 6), _ = we.rotrSL(lt, X, 19) ^ we.rotrBL(lt, X, 61) ^ we.shrSL(lt, X, 6), G = we.add4L(rt, _, Eo[k - 7], Eo[k - 16]), U = we.add4H(G, W, b, Ao[k - 7], Ao[k - 16]);
      Ao[k] = U | 0, Eo[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = we.rotrSH(u, w, 14) ^ we.rotrSH(u, w, 18) ^ we.rotrBH(u, w, 41), M = we.rotrSL(u, w, 14) ^ we.rotrSL(u, w, 18) ^ we.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = we.add5L(D, M, rt, sA[k], Eo[k]), X = we.add5H(lt, O, C, W, rA[k], Ao[k]), b = lt | 0, _ = we.rotrSH(r, s, 28) ^ we.rotrBH(r, s, 34) ^ we.rotrBH(r, s, 39), G = we.rotrSL(r, s, 28) ^ we.rotrBL(r, s, 34) ^ we.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = we.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = we.add3L(b, G, tt);
      r = we.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = we.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = we.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = we.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = we.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = we.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = we.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = we.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = we.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    Ao.fill(0), Eo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, oA = class extends Tu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, iA = class extends Tu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, aA = class extends Tu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ri(() => new Tu());
Ri(() => new oA());
Ri(() => new iA());
Ri(() => new aA());
var Zl = { exports: {} };
Zl.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", d = "[object Error]", f = "[object Function]", u = "[object GeneratorFunction]", w = "[object Map]", y = "[object Number]", v = "[object Object]", m = "[object Promise]", E = "[object RegExp]", O = "[object Set]", D = "[object String]", k = "[object Symbol]", C = "[object WeakMap]", M = "[object ArrayBuffer]", W = "[object DataView]", rt = "[object Float32Array]", lt = "[object Float64Array]", X = "[object Int8Array]", b = "[object Int16Array]", _ = "[object Int32Array]", G = "[object Uint8Array]", U = "[object Uint8ClampedArray]", tt = "[object Uint16Array]", Z = "[object Uint32Array]", zt = /[\\^$.*+?()[\]{}|]/g, _t = /\w*$/, Dt = /^\[object .+?Constructor\]$/, P = /^(?:0|[1-9]\d*)$/, R = {};
  R[o] = R[i] = R[M] = R[W] = R[c] = R[a] = R[rt] = R[lt] = R[X] = R[b] = R[_] = R[w] = R[y] = R[v] = R[E] = R[O] = R[D] = R[k] = R[G] = R[U] = R[tt] = R[Z] = !0, R[d] = R[f] = R[C] = !1;
  var ut = typeof yr == "object" && yr && yr.Object === Object && yr, It = typeof self == "object" && self && self.Object === Object && self, kt = ut || It || Function("return this")(), Ct = e && !e.nodeType && e, de = Ct && !0 && t && !t.nodeType && t, I = de && de.exports === Ct;
  function V(S, H) {
    return S.set(H[0], H[1]), S;
  }
  function K(S, H) {
    return S.add(H), S;
  }
  function N(S, H) {
    for (var Q = -1, wt = S ? S.length : 0; ++Q < wt && H(S[Q], Q, S) !== !1; )
      ;
    return S;
  }
  function ot(S, H) {
    for (var Q = -1, wt = H.length, Ne = S.length; ++Q < wt; )
      S[Ne + Q] = H[Q];
    return S;
  }
  function it(S, H, Q, wt) {
    for (var Ne = -1, ln = S ? S.length : 0; ++Ne < ln; )
      Q = H(Q, S[Ne], Ne, S);
    return Q;
  }
  function Y(S, H) {
    for (var Q = -1, wt = Array(S); ++Q < S; )
      wt[Q] = H(Q);
    return wt;
  }
  function et(S, H) {
    return S == null ? void 0 : S[H];
  }
  function st(S) {
    var H = !1;
    if (S != null && typeof S.toString != "function")
      try {
        H = !!(S + "");
      } catch {
      }
    return H;
  }
  function Xt(S) {
    var H = -1, Q = Array(S.size);
    return S.forEach(function(wt, Ne) {
      Q[++H] = [Ne, wt];
    }), Q;
  }
  function Vt(S, H) {
    return function(Q) {
      return S(H(Q));
    };
  }
  function oe(S) {
    var H = -1, Q = Array(S.size);
    return S.forEach(function(wt) {
      Q[++H] = wt;
    }), Q;
  }
  var xt = Array.prototype, vt = Function.prototype, ue = Object.prototype, fe = kt["__core-js_shared__"], an = function() {
    var S = /[^.]+$/.exec(fe && fe.keys && fe.keys.IE_PROTO || "");
    return S ? "Symbol(src)_1." + S : "";
  }(), Ge = vt.toString, T = ue.hasOwnProperty, L = ue.toString, J = RegExp(
    "^" + Ge.call(T).replace(zt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), at = I ? kt.Buffer : void 0, St = kt.Symbol, Ut = kt.Uint8Array, re = Vt(Object.getPrototypeOf, Object), Te = Object.create, se = ue.propertyIsEnumerable, qt = xt.splice, pn = Object.getOwnPropertySymbols, Bn = at ? at.isBuffer : void 0, Kt = Vt(Object.keys, Object), He = Jr(kt, "DataView"), cn = Jr(kt, "Map"), ve = Jr(kt, "Promise"), un = Jr(kt, "Set"), Be = Jr(kt, "WeakMap"), We = Jr(Object, "create"), Zn = en(He), Wr = en(cn), A = en(ve), z = en(un), nt = en(Be), F = St ? St.prototype : void 0, dt = F ? F.valueOf : void 0;
  function yt(S) {
    var H = -1, Q = S ? S.length : 0;
    for (this.clear(); ++H < Q; ) {
      var wt = S[H];
      this.set(wt[0], wt[1]);
    }
  }
  function Yt() {
    this.__data__ = We ? We(null) : {};
  }
  function Ft(S) {
    return this.has(S) && delete this.__data__[S];
  }
  function ee(S) {
    var H = this.__data__;
    if (We) {
      var Q = H[S];
      return Q === r ? void 0 : Q;
    }
    return T.call(H, S) ? H[S] : void 0;
  }
  function De(S) {
    var H = this.__data__;
    return We ? H[S] !== void 0 : T.call(H, S);
  }
  function he(S, H) {
    var Q = this.__data__;
    return Q[S] = We && H === void 0 ? r : H, this;
  }
  yt.prototype.clear = Yt, yt.prototype.delete = Ft, yt.prototype.get = ee, yt.prototype.has = De, yt.prototype.set = he;
  function Le(S) {
    var H = -1, Q = S ? S.length : 0;
    for (this.clear(); ++H < Q; ) {
      var wt = S[H];
      this.set(wt[0], wt[1]);
    }
  }
  function Fe() {
    this.__data__ = [];
  }
  function Ce(S) {
    var H = this.__data__, Q = Fr(H, S);
    if (Q < 0)
      return !1;
    var wt = H.length - 1;
    return Q == wt ? H.pop() : qt.call(H, Q, 1), !0;
  }
  function gn(S) {
    var H = this.__data__, Q = Fr(H, S);
    return Q < 0 ? void 0 : H[Q][1];
  }
  function xn(S) {
    return Fr(this.__data__, S) > -1;
  }
  function Nn(S, H) {
    var Q = this.__data__, wt = Fr(Q, S);
    return wt < 0 ? Q.push([S, H]) : Q[wt][1] = H, this;
  }
  Le.prototype.clear = Fe, Le.prototype.delete = Ce, Le.prototype.get = gn, Le.prototype.has = xn, Le.prototype.set = Nn;
  function Ze(S) {
    var H = -1, Q = S ? S.length : 0;
    for (this.clear(); ++H < Q; ) {
      var wt = S[H];
      this.set(wt[0], wt[1]);
    }
  }
  function ls() {
    this.__data__ = {
      hash: new yt(),
      map: new (cn || Le)(),
      string: new yt()
    };
  }
  function Pn(S) {
    return Er(this, S).delete(S);
  }
  function Xa(S) {
    return Er(this, S).get(S);
  }
  function Dr(S) {
    return Er(this, S).has(S);
  }
  function B(S, H) {
    return Er(this, S).set(S, H), this;
  }
  Ze.prototype.clear = ls, Ze.prototype.delete = Pn, Ze.prototype.get = Xa, Ze.prototype.has = Dr, Ze.prototype.set = B;
  function Nt(S) {
    this.__data__ = new Le(S);
  }
  function In() {
    this.__data__ = new Le();
  }
  function to(S) {
    return this.__data__.delete(S);
  }
  function ri(S) {
    return this.__data__.get(S);
  }
  function mr(S) {
    return this.__data__.has(S);
  }
  function Jn(S, H) {
    var Q = this.__data__;
    if (Q instanceof Le) {
      var wt = Q.__data__;
      if (!cn || wt.length < n - 1)
        return wt.push([S, H]), this;
      Q = this.__data__ = new Ze(wt);
    }
    return Q.set(S, H), this;
  }
  Nt.prototype.clear = In, Nt.prototype.delete = to, Nt.prototype.get = ri, Nt.prototype.has = mr, Nt.prototype.set = Jn;
  function lr(S, H) {
    var Q = Us(S) || Ya(S) ? Y(S.length, String) : [], wt = Q.length, Ne = !!wt;
    for (var ln in S)
      T.call(S, ln) && !(Ne && (ln == "length" || fs(ln, wt))) && Q.push(ln);
    return Q;
  }
  function _s(S, H, Q) {
    var wt = S[H];
    (!(T.call(S, H) && oo(wt, Q)) || Q === void 0 && !(H in S)) && (S[H] = Q);
  }
  function Fr(S, H) {
    for (var Q = S.length; Q--; )
      if (oo(S[Q][0], H))
        return Q;
    return -1;
  }
  function eo(S, H) {
    return S && Qn(H, ct(H), S);
  }
  function si(S, H, Q, wt, Ne, ln, tr) {
    var Xn;
    if (wt && (Xn = ln ? wt(S, Ne, ln, tr) : wt(S)), Xn !== void 0)
      return Xn;
    if (!pt(S))
      return S;
    var qa = Us(S);
    if (qa) {
      if (Xn = tn(S), !H)
        return qi(S, Xn);
    } else {
      var hs = $r(S), zc = hs == f || hs == u;
      if (x(S))
        return oi(S, H);
      if (hs == v || hs == o || zc && !ln) {
        if (st(S))
          return ln ? S : {};
        if (Xn = Wi(zc ? {} : S), !H)
          return ur(S, eo(Xn, S));
      } else {
        if (!R[hs])
          return ln ? S : {};
        Xn = Hn(S, hs, si, H);
      }
    }
    tr || (tr = new Nt());
    var ke = tr.get(S);
    if (ke)
      return ke;
    if (tr.set(S, Xn), !qa)
      var li = Q ? Ps(S) : ct(S);
    return N(li || S, function(Wa, Ji) {
      li && (Ji = Wa, Wa = S[Ji]), _s(Xn, Ji, si(Wa, H, Q, wt, Ji, S, tr));
    }), Xn;
  }
  function no(S) {
    return pt(S) ? Te(S) : {};
  }
  function Ms(S, H, Q) {
    var wt = H(S);
    return Us(S) ? wt : ot(wt, Q(S));
  }
  function Ka(S) {
    return L.call(S);
  }
  function ie(S) {
    if (!pt(S) || Zi(S))
      return !1;
    var H = $(S) || st(S) ? J : Dt;
    return H.test(en(S));
  }
  function Yi(S) {
    if (!so(S))
      return Kt(S);
    var H = [];
    for (var Q in Object(S))
      T.call(S, Q) && Q != "constructor" && H.push(Q);
    return H;
  }
  function oi(S, H) {
    if (H)
      return S.slice();
    var Q = new S.constructor(S.length);
    return S.copy(Q), Q;
  }
  function Ns(S) {
    var H = new S.constructor(S.byteLength);
    return new Ut(H).set(new Ut(S)), H;
  }
  function ro(S, H) {
    var Q = H ? Ns(S.buffer) : S.buffer;
    return new S.constructor(Q, S.byteOffset, S.byteLength);
  }
  function Zr(S, H, Q) {
    var wt = H ? Q(Xt(S), !0) : Xt(S);
    return it(wt, V, new S.constructor());
  }
  function jr(S) {
    var H = new S.constructor(S.source, _t.exec(S));
    return H.lastIndex = S.lastIndex, H;
  }
  function us(S, H, Q) {
    var wt = H ? Q(oe(S), !0) : oe(S);
    return it(wt, K, new S.constructor());
  }
  function ii(S) {
    return dt ? Object(dt.call(S)) : {};
  }
  function ai(S, H) {
    var Q = H ? Ns(S.buffer) : S.buffer;
    return new S.constructor(Q, S.byteOffset, S.length);
  }
  function qi(S, H) {
    var Q = -1, wt = S.length;
    for (H || (H = Array(wt)); ++Q < wt; )
      H[Q] = S[Q];
    return H;
  }
  function Qn(S, H, Q, wt) {
    Q || (Q = {});
    for (var Ne = -1, ln = H.length; ++Ne < ln; ) {
      var tr = H[Ne], Xn = void 0;
      _s(Q, tr, Xn === void 0 ? S[tr] : Xn);
    }
    return Q;
  }
  function ur(S, H) {
    return Qn(S, ds(S), H);
  }
  function Ps(S) {
    return Ms(S, ct, ds);
  }
  function Er(S, H) {
    var Q = S.__data__;
    return Hs(H) ? Q[typeof H == "string" ? "string" : "hash"] : Q.map;
  }
  function Jr(S, H) {
    var Q = et(S, H);
    return ie(Q) ? Q : void 0;
  }
  var ds = pn ? Vt(pn, Object) : jt, $r = Ka;
  (He && $r(new He(new ArrayBuffer(1))) != W || cn && $r(new cn()) != w || ve && $r(ve.resolve()) != m || un && $r(new un()) != O || Be && $r(new Be()) != C) && ($r = function(S) {
    var H = L.call(S), Q = H == v ? S.constructor : void 0, wt = Q ? en(Q) : void 0;
    if (wt)
      switch (wt) {
        case Zn:
          return W;
        case Wr:
          return w;
        case A:
          return m;
        case z:
          return O;
        case nt:
          return C;
      }
    return H;
  });
  function tn(S) {
    var H = S.length, Q = S.constructor(H);
    return H && typeof S[0] == "string" && T.call(S, "index") && (Q.index = S.index, Q.input = S.input), Q;
  }
  function Wi(S) {
    return typeof S.constructor == "function" && !so(S) ? no(re(S)) : {};
  }
  function Hn(S, H, Q, wt) {
    var Ne = S.constructor;
    switch (H) {
      case M:
        return Ns(S);
      case c:
      case a:
        return new Ne(+S);
      case W:
        return ro(S, wt);
      case rt:
      case lt:
      case X:
      case b:
      case _:
      case G:
      case U:
      case tt:
      case Z:
        return ai(S, wt);
      case w:
        return Zr(S, wt, Q);
      case y:
      case D:
        return new Ne(S);
      case E:
        return jr(S);
      case O:
        return us(S, wt, Q);
      case k:
        return ii(S);
    }
  }
  function fs(S, H) {
    return H = H ?? s, !!H && (typeof S == "number" || P.test(S)) && S > -1 && S % 1 == 0 && S < H;
  }
  function Hs(S) {
    var H = typeof S;
    return H == "string" || H == "number" || H == "symbol" || H == "boolean" ? S !== "__proto__" : S === null;
  }
  function Zi(S) {
    return !!an && an in S;
  }
  function so(S) {
    var H = S && S.constructor, Q = typeof H == "function" && H.prototype || ue;
    return S === Q;
  }
  function en(S) {
    if (S != null) {
      try {
        return Ge.call(S);
      } catch {
      }
      try {
        return S + "";
      } catch {
      }
    }
    return "";
  }
  function ci(S) {
    return si(S, !0, !0);
  }
  function oo(S, H) {
    return S === H || S !== S && H !== H;
  }
  function Ya(S) {
    return io(S) && T.call(S, "callee") && (!se.call(S, "callee") || L.call(S) == o);
  }
  var Us = Array.isArray;
  function Os(S) {
    return S != null && q(S.length) && !$(S);
  }
  function io(S) {
    return Wt(S) && Os(S);
  }
  var x = Bn || Ht;
  function $(S) {
    var H = pt(S) ? L.call(S) : "";
    return H == f || H == u;
  }
  function q(S) {
    return typeof S == "number" && S > -1 && S % 1 == 0 && S <= s;
  }
  function pt(S) {
    var H = typeof S;
    return !!S && (H == "object" || H == "function");
  }
  function Wt(S) {
    return !!S && typeof S == "object";
  }
  function ct(S) {
    return Os(S) ? lr(S) : Yi(S);
  }
  function jt() {
    return [];
  }
  function Ht() {
    return !1;
  }
  t.exports = ci;
})(Zl, Zl.exports);
var cA = Zl.exports;
const Jm = /* @__PURE__ */ lw(cA);
var hf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(hf || (hf = {}));
function lA(t, e) {
  return { type: hf.Address, version: t, hash160: e };
}
function uA(t) {
  return zi.c32address(t.version, t.hash160);
}
const dA = (t) => Pk(Vm(t)), fA = (t) => Qt(dA(t));
$n.hmacSha256Sync = (t, ...e) => {
  const n = Rm.create(Vm, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function hA(t, e = "mainnet") {
  e = Om(e), t = typeof t == "string" ? Oe(t) : t;
  const n = Ik(Gs.P2PKH, e), r = lA(n, fA(t));
  return uA(r);
}
function pA(t, e) {
  const n = Wn.decodeToken(t), r = n.payload;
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
  const s = r.issuer.publicKey, o = hA(s);
  if (e !== s) {
    if (e !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new Wn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function gA(t, e = null) {
  let n;
  e ? n = pA(t, e) : n = Wn.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const eg = "_blockstackDidCheckEchoReply", yA = "echoReply", wA = "authContinuation";
function mA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function bA() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[eg];
  if (typeof e == "boolean")
    return e;
  const n = mA(t.location.search), r = n[yA];
  if (r) {
    t[eg] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const o = n[wA];
      t.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class pf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new bw();
    else
      throw new ix("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new H0(e.sessionOptions) : this.store = new H0() : e ? this.store = new P0(e.sessionOptions) : this.store = new P0();
  }
  makeAuthRequestToken(e, n, r, s, o, i = cx().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new tf("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), s = s || a.scopes, o = o || a.appDomain, sk(e, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = rk();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = uh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (bA())
        return da.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      da.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = Bx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Yc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = Wn.decodeToken(e).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await lk(e))
      throw new Yc("Invalid authentication response.");
    let c = o.private_key, a = o.core_token;
    if (id(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await M0(s, o.private_key);
          } catch {
            if (da.warn("Failed decryption of appPrivateKey, will try to use as given"), !$n.isValidPrivateKey(o.private_key))
              throw new Yc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await M0(s, a);
          } catch {
            da.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Yc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = xx, f;
    id(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), id(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Pm(o.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, w = o.profile_url;
    if (!u.profile && w) {
      const y = await n(w);
      if (!y.ok)
        u.profile = Object.assign({}, rx);
      else {
        const v = await y.text(), m = JSON.parse(v);
        u.profile = gA(m[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new tf("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), xv(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Sv(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
pf.prototype.makeAuthRequest = pf.prototype.makeAuthRequestToken;
const xA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], SA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = xA(), n = t.filter((r) => e.find((o) => o.id === r.id) ? !1 : !!Bu(r.id));
  return e.concat(n);
}, Bu = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), Qm = "STX_PROVIDER", Ws = () => typeof window > "u" ? null : window.localStorage.getItem(Qm), vA = (t) => {
  typeof window < "u" && window.localStorage.setItem(Qm, t);
}, kA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function AA(t, e) {
  const n = {};
  return Object.assign(n, kA, e), await fetch(t, n);
}
function EA(t) {
  let e = AA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function $A(...t) {
  const { fetchLib: e, middlewares: n } = EA(t);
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
var Bi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Bi || (Bi = {}));
var ng;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ng || (ng = {}));
const IA = "https://api.mainnet.hiro.so", LA = "https://api.testnet.hiro.so", CA = "http://localhost:3999", TA = ["mainnet", "testnet", "devnet", "mocknet"];
class _i {
  constructor(e) {
    this.version = Bi.Mainnet, this.chainId = Ba.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Bi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? $A();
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
      return new gf();
    case "testnet":
      return new yf();
    case "devnet":
      return new BA();
    case "mocknet":
      return new tb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${TA.join(", ")}`);
  }
};
_i.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : _i.fromName(t);
class gf extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? IA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Bi.Mainnet, this.chainId = Ba.Mainnet;
  }
}
class yf extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? LA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Bi.Testnet, this.chainId = Ba.Testnet;
  }
}
class tb extends _i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? CA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Bi.Testnet, this.chainId = Ba.Testnet;
  }
}
const BA = tb;
var Mi;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Mi || (Mi = {}));
var Jl;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Jl || (Jl = {}));
Mi.Mainnet;
var Ni;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ni || (Ni = {}));
var Pi;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Pi || (Pi = {}));
Ni.Mainnet;
const _A = {
  chainId: Mi.Mainnet,
  transactionVersion: Ni.Mainnet,
  peerNetworkId: Jl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Pi.MainnetSingleSig,
    multiSig: Pi.MainnetMultiSig
  },
  client: { baseUrl: yw }
}, wf = {
  chainId: Mi.Testnet,
  transactionVersion: Ni.Testnet,
  peerNetworkId: Jl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Pi.TestnetSingleSig,
    multiSig: Pi.TestnetMultiSig
  },
  client: { baseUrl: ww }
}, Pl = {
  ...wf,
  addressVersion: { ...wf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: mw }
}, MA = {
  ...Pl,
  addressVersion: { ...Pl.addressVersion },
  client: { ...Pl.client }
};
function NA(t) {
  switch (t) {
    case "mainnet":
      return _A;
    case "testnet":
      return wf;
    case "devnet":
      return Pl;
    case "mocknet":
      return MA;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function PA(t) {
  return typeof t == "string" ? NA(t) : t;
}
function HA(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const rg = /* @__PURE__ */ new Map();
function eb(t, e) {
  const n = rg.get(t);
  if (n !== void 0)
    return n(e);
  const r = HA(t);
  return rg.set(t, r), eb(t, e);
}
let on = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Oe(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return Ix(this.readBytes(4), 0);
  }
  readUInt8() {
    return Ex(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return kx(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Qt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Qt(n);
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
    if (eb(e, r))
      return r;
    throw n(r);
  }
};
const UA = 128, OA = 128, nb = 16, ki = 32, mf = 80, _u = 65, DA = 32, FA = 64, Ql = 34, jA = 1 + 16 * 1024 * 1024, RA = 165, zA = 16, VA = 16, GA = 20, XA = VA + 2 + GA, KA = XA + 4, YA = jA + (RA + zA * KA);
var Xe;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Xe || (Xe = {}));
var bf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(bf || (bf = {}));
var Tr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Tr || (Tr = {}));
const hd = ["onChainOnly", "offChainOnly", "any"];
hd[0] + "", Tr.OnChainOnly, hd[1] + "", Tr.OffChainOnly, hd[2] + "", Tr.Any, Tr.OnChainOnly + "", Tr.OnChainOnly, Tr.OffChainOnly + "", Tr.OffChainOnly, Tr.Any + "", Tr.Any;
var tu;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(tu || (tu = {}));
var dn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(dn || (dn = {}));
var An;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(An || (An = {}));
var Je;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Je || (Je = {}));
var mn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(mn || (mn = {}));
var wc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(wc || (wc = {}));
var xf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(xf || (xf = {}));
var Sf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(Sf || (Sf = {}));
var gr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(gr || (gr = {}));
var sg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(sg || (sg = {}));
var vf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(vf || (vf = {}));
var rs;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(rs || (rs = {}));
var og;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(og || (og = {}));
let Mu = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, fa = class extends Mu {
  constructor(e) {
    super(e);
  }
}, fr = class extends Mu {
  constructor(e) {
    super(e);
  }
}, eu = class extends Mu {
  constructor(e) {
    super(e);
  }
}, mi = class extends Mu {
  constructor(e) {
    super(e);
  }
};
function kf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function qA(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function rb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function WA(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  kf(t.outputLen), kf(t.blockLen);
}
function ZA(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function JA(t, e) {
  rb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const bi = {
  number: kf,
  bool: qA,
  bytes: rb,
  hash: WA,
  exists: ZA,
  output: JA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const pd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ws = (t, e) => t << 32 - e | t >>> e, QA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!QA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function t3(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Ch(t) {
  if (typeof t == "string" && (t = t3(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let sb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Vi(t) {
  const e = (r) => t().update(Ch(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let ob = class extends sb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, bi.hash(e);
    const r = Ch(n);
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
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const ib = (t, e, n) => new ob(t, e).update(n).digest();
ib.create = (t, e) => new ob(t, e);
function e3(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Th = class extends sb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = pd(this.buffer);
  }
  update(e) {
    bi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Ch(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = pd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    bi.exists(this), bi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    e3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = pd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const n3 = (t, e, n) => t & e ^ ~t & n, r3 = (t, e, n) => t & e ^ t & n ^ e & n, s3 = new Uint32Array([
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
]), $o = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Io = new Uint32Array(64);
let ab = class extends Th {
  constructor() {
    super(64, 32, 8, !1), this.A = $o[0] | 0, this.B = $o[1] | 0, this.C = $o[2] | 0, this.D = $o[3] | 0, this.E = $o[4] | 0, this.F = $o[5] | 0, this.G = $o[6] | 0, this.H = $o[7] | 0;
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
      Io[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Io[u - 15], y = Io[u - 2], v = ws(w, 7) ^ ws(w, 18) ^ w >>> 3, m = ws(y, 17) ^ ws(y, 19) ^ y >>> 10;
      Io[u] = m + Io[u - 7] + v + Io[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ws(c, 6) ^ ws(c, 11) ^ ws(c, 25), y = f + w + n3(c, a, d) + s3[u] + Io[u] | 0, m = (ws(r, 2) ^ ws(r, 13) ^ ws(r, 22)) + r3(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    Io.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, o3 = class extends ab {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Bh = Vi(() => new ab());
Vi(() => new o3());
const i3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), cb = Uint8Array.from({ length: 16 }, (t, e) => e), a3 = cb.map((t) => (9 * t + 5) % 16);
let _h = [cb], Mh = [a3];
for (let t = 0; t < 4; t++)
  for (let e of [_h, Mh])
    e.push(e[t].map((n) => i3[n]));
const lb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), c3 = _h.map((t, e) => t.map((n) => lb[e][n])), l3 = Mh.map((t, e) => t.map((n) => lb[e][n])), u3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), d3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), cl = (t, e) => t << e | t >>> 32 - e;
function ig(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const ll = new Uint32Array(16);
let f3 = class extends Th {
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
    for (let y = 0; y < 16; y++, n += 4)
      ll[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = u3[y], E = d3[y], O = _h[y], D = Mh[y], k = c3[y], C = l3[y];
      for (let M = 0; M < 16; M++) {
        const W = cl(r + ig(y, o, c, d) + ll[O[M]] + m, k[M]) + u | 0;
        r = u, u = d, d = cl(c, 10) | 0, c = o, o = W;
      }
      for (let M = 0; M < 16; M++) {
        const W = cl(s + ig(v, i, a, f) + ll[D[M]] + E, C[M]) + w | 0;
        s = w, w = f, f = cl(a, 10) | 0, a = i, i = W;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const h3 = Vi(() => new f3()), ul = BigInt(2 ** 32 - 1), Af = BigInt(32);
function ub(t, e = !1) {
  return e ? { h: Number(t & ul), l: Number(t >> Af & ul) } : { h: Number(t >> Af & ul) | 0, l: Number(t & ul) | 0 };
}
function p3(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = ub(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const g3 = (t, e) => BigInt(t >>> 0) << Af | BigInt(e >>> 0), y3 = (t, e, n) => t >>> n, w3 = (t, e, n) => t << 32 - n | e >>> n, m3 = (t, e, n) => t >>> n | e << 32 - n, b3 = (t, e, n) => t << 32 - n | e >>> n, x3 = (t, e, n) => t << 64 - n | e >>> n - 32, S3 = (t, e, n) => t >>> n - 32 | e << 64 - n, v3 = (t, e) => e, k3 = (t, e) => t, A3 = (t, e, n) => t << n | e >>> 32 - n, E3 = (t, e, n) => e << n | t >>> 32 - n, $3 = (t, e, n) => e << n - 32 | t >>> 64 - n, I3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function L3(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const C3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), T3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, B3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), _3 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, M3 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), N3 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, me = {
  fromBig: ub,
  split: p3,
  toBig: g3,
  shrSH: y3,
  shrSL: w3,
  rotrSH: m3,
  rotrSL: b3,
  rotrBH: x3,
  rotrBL: S3,
  rotr32H: v3,
  rotr32L: k3,
  rotlSH: A3,
  rotlSL: E3,
  rotlBH: $3,
  rotlBL: I3,
  add: L3,
  add3L: C3,
  add3H: T3,
  add4L: B3,
  add4H: _3,
  add5H: N3,
  add5L: M3
}, [P3, H3] = me.split([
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
].map((t) => BigInt(t))), Lo = new Uint32Array(80), Co = new Uint32Array(80);
let Nu = class extends Th {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Lo[k] = e.getUint32(n), Co[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Lo[k - 15] | 0, M = Co[k - 15] | 0, W = me.rotrSH(C, M, 1) ^ me.rotrSH(C, M, 8) ^ me.shrSH(C, M, 7), rt = me.rotrSL(C, M, 1) ^ me.rotrSL(C, M, 8) ^ me.shrSL(C, M, 7), lt = Lo[k - 2] | 0, X = Co[k - 2] | 0, b = me.rotrSH(lt, X, 19) ^ me.rotrBH(lt, X, 61) ^ me.shrSH(lt, X, 6), _ = me.rotrSL(lt, X, 19) ^ me.rotrBL(lt, X, 61) ^ me.shrSL(lt, X, 6), G = me.add4L(rt, _, Co[k - 7], Co[k - 16]), U = me.add4H(G, W, b, Lo[k - 7], Lo[k - 16]);
      Lo[k] = U | 0, Co[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = me.rotrSH(u, w, 14) ^ me.rotrSH(u, w, 18) ^ me.rotrBH(u, w, 41), M = me.rotrSL(u, w, 14) ^ me.rotrSL(u, w, 18) ^ me.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = me.add5L(D, M, rt, H3[k], Co[k]), X = me.add5H(lt, O, C, W, P3[k], Lo[k]), b = lt | 0, _ = me.rotrSH(r, s, 28) ^ me.rotrBH(r, s, 34) ^ me.rotrBH(r, s, 39), G = me.rotrSL(r, s, 28) ^ me.rotrBL(r, s, 34) ^ me.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = me.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = me.add3L(b, G, tt);
      r = me.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = me.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = me.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = me.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = me.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = me.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = me.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = me.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = me.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    Lo.fill(0), Co.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, U3 = class extends Nu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, O3 = class extends Nu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, D3 = class extends Nu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Vi(() => new Nu());
Vi(() => new U3());
const F3 = Vi(() => new O3());
Vi(() => new D3());
var Me;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Me || (Me = {}));
var Dn;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(Dn || (Dn = {}));
function Nh(t) {
  return Dn[t];
}
const j3 = () => ({ type: Me.BoolTrue }), R3 = () => ({ type: Me.BoolFalse }), z3 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Me.Buffer, value: Qt(t) };
}, ag = BigInt("0xffffffffffffffffffffffffffffffff"), V3 = BigInt(0), cg = BigInt("0x7fffffffffffffffffffffffffffffff"), lg = BigInt("-170141183460469231731687303715884105728"), G3 = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = nf(Oe(t))), Ar(t, Uint8Array) && (t = nf(t));
  const e = ar(t);
  if (e > cg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${cg}`);
  if (e < lg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${lg}`);
  return { type: Me.Int, value: e };
}, X3 = (t) => {
  const e = ar(t);
  if (e < V3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > ag)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${ag}`);
  return { type: Me.UInt, value: e };
};
function K3(t) {
  return { type: Me.List, value: t };
}
function db() {
  return { type: Me.OptionalNone };
}
function fb(t) {
  return { type: Me.OptionalSome, value: t };
}
var Mt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Mt || (Mt = {}));
function Y3() {
  return {
    type: Mt.Address,
    version: Pi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function ug(t) {
  if (t && Sb(t, Ql))
    throw new Error(`Memo exceeds maximum length of ${Ql} bytes`);
  return { type: Mt.MemoString, content: t };
}
function Ph(t, e) {
  return {
    type: Mt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function Ef(t) {
  if (Oe(t).byteLength != _u)
    throw Error("Invalid signature");
  return {
    type: Mt.MessageSignature,
    data: t
  };
}
function q3(t, e, n) {
  return typeof t == "string" && (t = d4(t)), typeof n == "string" && (n = ug(n)), {
    type: Mt.Payload,
    payloadType: Xe.TokenTransfer,
    recipient: t,
    amount: ar(e),
    memo: n ?? ug("")
  };
}
function W3(t, e, n, r) {
  return typeof e == "string" && (e = cs(e)), typeof n == "string" && (n = cs(n)), {
    type: Mt.Payload,
    payloadType: Xe.ContractCall,
    contractAddress: typeof t == "string" ? ni(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function Z3(t) {
  return cs(t, 4, 1e5);
}
function dg(t, e, n) {
  return typeof t == "string" && (t = cs(t)), typeof e == "string" && (e = Z3(e)), typeof n == "number" ? {
    type: Mt.Payload,
    payloadType: Xe.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Mt.Payload,
    payloadType: Xe.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function J3() {
  return { type: Mt.Payload, payloadType: Xe.PoisonMicroblock };
}
function fg(t, e) {
  if (t.byteLength != ki)
    throw Error(`Coinbase buffer size must be ${ki} bytes`);
  return e != null ? {
    type: Mt.Payload,
    payloadType: Xe.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Mt.Payload,
    payloadType: Xe.Coinbase,
    coinbaseBytes: t
  };
}
function Q3(t, e, n) {
  if (t.byteLength != ki)
    throw Error(`Coinbase buffer size must be ${ki} bytes`);
  if (n.byteLength != mf)
    throw Error(`VRF proof buffer size must be ${mf} bytes`);
  return {
    type: Mt.Payload,
    payloadType: Xe.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Me.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function t4(t, e, n, r, s, o, i) {
  return {
    type: Mt.Payload,
    payloadType: Xe.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function cs(t, e, n) {
  const r = e || 1, s = n || UA;
  if (Sb(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Mt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function e4(t, e, n) {
  return {
    type: Mt.Asset,
    address: ni(t),
    contractName: cs(e),
    assetName: cs(n)
  };
}
function ni(t) {
  const e = zi.c32addressDecode(t);
  return {
    type: Mt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function n4(t, e) {
  const n = ni(t), r = cs(e);
  return {
    type: Mt.Principal,
    prefix: gr.Contract,
    address: n,
    contractName: r
  };
}
function r4(t) {
  const e = ni(t);
  return {
    type: Mt.Principal,
    prefix: gr.Standard,
    address: e
  };
}
function ha(t, e) {
  return {
    pubKeyEncoding: t,
    type: Mt.TransactionAuthField,
    contents: e
  };
}
function zs(t) {
  switch (t.type) {
    case Mt.Address:
      return Dc(t);
    case Mt.Principal:
      return hb(t);
    case Mt.LengthPrefixedString:
      return Ma(t);
    case Mt.MemoString:
      return o4(t);
    case Mt.Asset:
      return gb(t);
    case Mt.PostCondition:
      return wb(t);
    case Mt.PublicKey:
      return Lf(t);
    case Mt.LengthPrefixedList:
      return Hh(t);
    case Mt.Payload:
      return mb(t);
    case Mt.TransactionAuthField:
      return u4(t);
    case Mt.MessageSignature:
      return Uh(t);
  }
}
function Dc(t) {
  const e = [];
  return e.push(Oe(Nc(t.version, 1))), e.push(Oe(t.hash160)), Cn(e);
}
function _a(t) {
  const e = Ar(t, on) ? t : new on(t), n = xu(Qt(e.readBytes(1))), r = Qt(e.readBytes(20));
  return { type: Mt.Address, version: n, hash160: r };
}
function hb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === gr.Standard || t.prefix === gr.Contract) && e.push(Dc(t.address)), t.prefix === gr.Contract && e.push(Ma(t.contractName)), Cn(e);
}
function s4(t) {
  const e = Ar(t, on) ? t : new on(t), n = e.readUInt8Enum(gr, (o) => {
    throw new fr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === gr.Origin)
    return { type: Mt.Principal, prefix: n };
  const r = _a(e);
  if (n === gr.Standard)
    return { type: Mt.Principal, prefix: n, address: r };
  const s = Gr(e);
  return {
    type: Mt.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Ma(t) {
  const e = [], n = Fi(t.content), r = n.byteLength;
  return e.push(Oe(Nc(r, t.lengthPrefixBytes))), e.push(n), Cn(e);
}
function Gr(t, e, n) {
  e = e || 1;
  const r = Ar(t, on) ? t : new on(t), s = xu(Qt(r.readBytes(e))), o = Pc(r.readBytes(s));
  return cs(o, e, n ?? 128);
}
function o4(t) {
  const e = [], n = Fi(t.content), r = M4(Qt(n), Ql * 2);
  return e.push(Oe(r)), Cn(e);
}
function pb(t) {
  const e = Ar(t, on) ? t : new on(t);
  let n = Pc(e.readBytes(Ql));
  return n = n.replace(/\u0000*$/, ""), { type: Mt.MemoString, content: n };
}
function gb(t) {
  const e = [];
  return e.push(Dc(t.address)), e.push(Ma(t.contractName)), e.push(Ma(t.assetName)), Cn(e);
}
function $f(t) {
  const e = Ar(t, on) ? t : new on(t);
  return {
    type: Mt.Asset,
    address: _a(e),
    contractName: Gr(e),
    assetName: Gr(e)
  };
}
function Hh(t) {
  const e = t.values, n = [];
  n.push(Oe(Nc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(zs(r));
  return Cn(n);
}
function yb(t, e, n) {
  const r = Ar(t, on) ? t : new on(t), s = xu(Qt(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Mt.Address:
        o.push(_a(r));
        break;
      case Mt.LengthPrefixedString:
        o.push(Gr(r));
        break;
      case Mt.MemoString:
        o.push(pb(r));
        break;
      case Mt.Asset:
        o.push($f(r));
        break;
      case Mt.PostCondition:
        o.push(a4(r));
        break;
      case Mt.PublicKey:
        o.push(Cf(r));
        break;
      case Mt.TransactionAuthField:
        o.push(l4(r));
        break;
    }
  return Ph(o, n);
}
function i4(t) {
  return Qt(wb(t));
}
function wb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(hb(t.principal)), (t.conditionType === dn.Fungible || t.conditionType === dn.NonFungible) && e.push(gb(t.asset)), t.conditionType === dn.NonFungible && e.push(Es(t.assetName)), e.push(t.conditionCode), t.conditionType === dn.STX || t.conditionType === dn.Fungible || t.conditionType === dn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new fa("The post-condition amount may not be larger than 8 bytes");
    e.push(Zo(t.amount, 8));
  }
  return Cn(e);
}
function a4(t) {
  const e = Ar(t, on) ? t : new on(t), n = e.readUInt8Enum(dn, (c) => {
    throw new fr(`Could not read ${c} as PostConditionType`);
  }), r = s4(e);
  let s, o, i;
  switch (n) {
    case dn.STX:
      return s = e.readUInt8Enum(wc, (a) => {
        throw new fr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: dn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case dn.Fungible:
      return o = $f(e), s = e.readUInt8Enum(wc, (a) => {
        throw new fr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: dn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case dn.NonFungible:
      o = $f(e);
      const c = vs(e);
      return s = e.readUInt8Enum(xf, (a) => {
        throw new fr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Mt.PostCondition,
        conditionType: dn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case dn.Staking:
      return s = e.readUInt8Enum(wc, (a) => {
        throw new fr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: dn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case dn.PoX: {
      const a = e.readUInt8Enum(Sf, (d) => {
        throw new fr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Mt.PostCondition,
        conditionType: dn.PoX,
        principal: r,
        conditionCode: a
      };
    }
  }
}
function mb(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Xe.TokenTransfer:
      e.push(Es(t.recipient)), e.push(Zo(t.amount, 8)), e.push(zs(t.memo));
      break;
    case Xe.ContractCall:
      e.push(zs(t.contractAddress)), e.push(zs(t.contractName)), e.push(zs(t.functionName));
      const n = new Uint8Array(4);
      $i(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Es(r));
      });
      break;
    case Xe.SmartContract:
      e.push(zs(t.contractName)), e.push(zs(t.codeBody));
      break;
    case Xe.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(zs(t.contractName)), e.push(zs(t.codeBody));
      break;
    case Xe.PoisonMicroblock:
      break;
    case Xe.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Xe.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Es(t.recipient));
      break;
    case Xe.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Es(t.recipient ? fb(t.recipient) : db())), e.push(t.vrfProof);
      break;
    case Xe.TenureChange:
      e.push(Oe(t.tenureHash)), e.push(Oe(t.previousTenureHash)), e.push(Oe(t.burnViewHash)), e.push(Oe(t.previousTenureEnd)), e.push($i(new Uint8Array(4), t.previousTenureBlocks)), e.push($x(new Uint8Array(1), t.cause)), e.push(Oe(t.publicKeyHash));
      break;
  }
  return Cn(e);
}
function c4(t) {
  const e = Ar(t, on) ? t : new on(t);
  switch (e.readUInt8Enum(Xe, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Xe.TokenTransfer:
      const r = vs(e), s = ar(e.readBytes(8)), o = pb(e);
      return q3(r, s, o);
    case Xe.ContractCall:
      const i = _a(e), c = Gr(e), a = Gr(e), d = [], f = e.readUInt32BE();
      for (let C = 0; C < f; C++) {
        const M = vs(e);
        d.push(M);
      }
      return W3(i, c, a, d);
    case Xe.SmartContract:
      const u = Gr(e), w = Gr(e, 4, 1e5);
      return dg(u, w);
    case Xe.VersionedSmartContract: {
      const C = e.readUInt8Enum(bf, (rt) => {
        throw new Error(`Cannot recognize ClarityVersion: ${rt}`);
      }), M = Gr(e), W = Gr(e, 4, YA);
      return dg(M, W, C);
    }
    case Xe.PoisonMicroblock:
      return J3();
    case Xe.Coinbase: {
      const C = e.readBytes(ki);
      return fg(C);
    }
    case Xe.CoinbaseToAltRecipient: {
      const C = e.readBytes(ki), M = vs(e);
      return fg(C, M);
    }
    case Xe.NakamotoCoinbase: {
      const C = e.readBytes(ki), M = vs(e), W = e.readBytes(mf);
      return Q3(C, M, W);
    }
    case Xe.TenureChange:
      const y = Qt(e.readBytes(20)), v = Qt(e.readBytes(20)), m = Qt(e.readBytes(20)), E = Qt(e.readBytes(32)), O = e.readUInt32BE(), D = e.readUInt8Enum(vf, (C) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${C}`);
      }), k = Qt(e.readBytes(20));
      return t4(y, v, m, E, O, D, k);
  }
}
function If(t) {
  const e = Ar(t, on) ? t : new on(t);
  return Ef(Qt(e.readBytes(_u)));
}
function l4(t) {
  const e = Ar(t, on) ? t : new on(t), n = e.readUInt8Enum(rs, (r) => {
    throw new fr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case rs.PublicKeyCompressed:
      return ha(mn.Compressed, Cf(e));
    case rs.PublicKeyUncompressed:
      return ha(mn.Uncompressed, ja(V4(Cf(e).data)));
    case rs.SignatureCompressed:
      return ha(mn.Compressed, If(e));
    case rs.SignatureUncompressed:
      return ha(mn.Uncompressed, If(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Uh(t) {
  return Oe(t.data);
}
function u4(t) {
  const e = [];
  switch (t.contents.type) {
    case Mt.PublicKey:
      e.push(t.pubKeyEncoding === mn.Compressed ? rs.PublicKeyCompressed : rs.PublicKeyUncompressed), e.push(Oe(z4(t.contents.data)));
      break;
    case Mt.MessageSignature:
      e.push(t.pubKeyEncoding === mn.Compressed ? rs.SignatureCompressed : rs.SignatureUncompressed), e.push(Uh(t.contents));
      break;
  }
  return Cn(e);
}
function Lf(t) {
  return t.data.slice();
}
function Cf(t) {
  const e = Ar(t, on) ? t : new on(t), n = e.readUInt8(), r = n === 4 ? FA : DA;
  return ja(Cn([n, e.readBytes(r)]));
}
function Oh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === Je.P2PKH || e === Je.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === Je.P2WPKH || e === Je.P2WSH || e === Je.P2WSHNonSequential) && !r.map((s) => s.data).every(Ra))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case Je.P2PKH:
      return dl(t, N4(r[0].data));
    case Je.P2WPKH:
      return dl(t, P4(r[0].data));
    case Je.P2SH:
    case Je.P2SHNonSequential:
      return dl(t, H4(n, r.map(Lf)));
    case Je.P2WSH:
    case Je.P2WSHNonSequential:
      return dl(t, U4(n, r.map(Lf)));
  }
}
function dl(t, e) {
  return { type: Mt.Address, version: t, hash160: e };
}
function Dh(t) {
  return zi.c32address(t.version, t.hash160);
}
function hg(t) {
  const [e, n, r] = t.split(/\.|::/);
  return e4(e, n, r);
}
function sc(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return n4(e, n);
  } else
    return r4(t);
}
function d4(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return p4(e, n);
  } else
    return f4(t);
}
function f4(t) {
  const e = ni(t);
  return { type: Me.PrincipalStandard, value: Dh(e) };
}
function h4(t) {
  return { type: Me.PrincipalStandard, value: Dh(t) };
}
function p4(t, e) {
  const n = ni(t), r = cs(e);
  return bb(n, r);
}
function bb(t, e) {
  if (Fi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Me.PrincipalContract,
    value: `${Dh(t)}.${e.content}`
  };
}
function g4(t) {
  return { type: Me.ResponseErr, value: t };
}
function y4(t) {
  return { type: Me.ResponseOk, value: t };
}
const w4 = (t) => ({ type: Me.StringASCII, value: t }), m4 = (t) => ({ type: Me.StringUTF8, value: t });
function b4(t) {
  for (const e in t)
    if (!O4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Me.Tuple, value: t };
}
function vs(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new on(Oe(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new on(t) : e = t;
  switch (e.readUInt8Enum(Dn, (r) => {
    throw new fr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Dn.int:
      return G3(nf(e.readBytes(16)));
    case Dn.uint:
      return X3(e.readBytes(16));
    case Dn.buffer:
      const r = e.readUInt32BE();
      return z3(e.readBytes(r));
    case Dn.true:
      return j3();
    case Dn.false:
      return R3();
    case Dn.address:
      const s = _a(e);
      return h4(s);
    case Dn.contract:
      const o = _a(e), i = Gr(e);
      return bb(o, i);
    case Dn.ok:
      return y4(vs(e));
    case Dn.err:
      return g4(vs(e));
    case Dn.none:
      return db();
    case Dn.some:
      return fb(vs(e));
    case Dn.list:
      const c = e.readUInt32BE(), a = [];
      for (let m = 0; m < c; m++)
        a.push(vs(e));
      return K3(a);
    case Dn.tuple:
      const d = e.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const E = Gr(e).content;
        if (E === void 0)
          throw new fr('"content" is undefined');
        f[E] = vs(e);
      }
      return b4(f);
    case Dn.ascii:
      const u = e.readUInt32BE(), w = mx(e.readBytes(u));
      return w4(w);
    case Dn.utf8:
      const y = e.readUInt32BE(), v = Pc(e.readBytes(y));
      return m4(v);
    default:
      throw new fr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Cs(t, e) {
  return Cn([Nh(t), e]);
}
function x4(t) {
  return new Uint8Array([Nh(t.type)]);
}
function S4(t) {
  return t.type === Me.OptionalNone ? new Uint8Array([Nh(t.type)]) : Cs(t.type, Es(t.value));
}
function v4(t) {
  const e = new Uint8Array(4);
  return $i(e, Math.ceil(t.value.length / 2), 0), Cs(t.type, Is(e, Oe(t.value)));
}
function k4(t) {
  const e = dh(hx(BigInt(t.value), BigInt(OA)), nb);
  return Cs(t.type, e);
}
function A4(t) {
  const e = dh(BigInt(t.value), nb);
  return Cs(t.type, e);
}
function E4(t) {
  return Cs(t.type, Dc(ni(t.value)));
}
function $4(t) {
  const [e, n] = D4(t.value);
  return Cs(t.type, Is(Dc(ni(e)), Ma(cs(n))));
}
function I4(t) {
  return Cs(t.type, Es(t.value));
}
function L4(t) {
  const e = [], n = new Uint8Array(4);
  $i(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = Es(r);
    e.push(s);
  }
  return Cs(t.type, Cn(e));
}
function C4(t) {
  const e = [], n = new Uint8Array(4);
  $i(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = cs(s);
    e.push(Ma(o));
    const i = Es(t.value[s]);
    e.push(i);
  }
  return Cs(t.type, Cn(e));
}
function xb(t, e) {
  const n = [], r = e == "ascii" ? wx(t.value) : Fi(t.value), s = new Uint8Array(4);
  return $i(s, r.length, 0), n.push(s), n.push(r), Cs(t.type, Cn(n));
}
function T4(t) {
  return xb(t, "ascii");
}
function B4(t) {
  return xb(t, "utf8");
}
function Tf(t) {
  return Qt(Es(t));
}
function Es(t) {
  switch (t.type) {
    case Me.BoolTrue:
    case Me.BoolFalse:
      return x4(t);
    case Me.OptionalNone:
    case Me.OptionalSome:
      return S4(t);
    case Me.Buffer:
      return v4(t);
    case Me.UInt:
      return A4(t);
    case Me.Int:
      return k4(t);
    case Me.PrincipalStandard:
      return E4(t);
    case Me.PrincipalContract:
      return $4(t);
    case Me.ResponseOk:
    case Me.ResponseErr:
      return I4(t);
    case Me.List:
      return L4(t);
    case Me.Tuple:
      return C4(t);
    case Me.StringASCII:
      return T4(t);
    case Me.StringUTF8:
      return B4(t);
    default:
      throw new fa("Unable to serialize. Invalid Clarity Value.");
  }
}
const _4 = (t) => t.length % 2 ? `0${t}` : t, M4 = (t, e) => t.padEnd(e, "0"), Sb = (t, e) => t ? Fi(t).length > e : !1;
function Bf(t) {
  return Jm(t);
}
const Ac = (t) => h3(Bh(t)), Fh = (t) => Qt(F3(t)), N4 = (t) => Qt(Ac(t)), P4 = (t) => {
  const e = Ac(t), n = Is(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Ac(n);
  return Qt(r);
}, H4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Cn(n), s = Ac(r);
  return Qt(s);
}, U4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Cn(n), s = Bh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Cn(o), c = Ac(i);
  return Qt(c);
};
function O4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function D4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
$n.hmacSha256Sync = (t, ...e) => {
  const n = ib.create(Bh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function ja(t) {
  return t = typeof t == "string" ? Oe(t) : t, {
    type: Mt.PublicKey,
    data: t
  };
}
function F4(t, e, n = mn.Compressed) {
  const r = vx(e), s = new Hr(g0(r.r), g0(r.s)), o = $e.fromSignature(t, s, r.recoveryId), i = n === mn.Compressed;
  return o.toHex(i);
}
function j4(t) {
  return typeof t == "string" ? t : Qt(t);
}
const jh = j4;
function vb(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === Sx;
}
function Ra(t) {
  return !jh(t).startsWith("04");
}
function R4(t) {
  t = fh(t);
  const e = vb(t);
  return Qt(Hc(t.slice(0, 32), e));
}
function z4(t) {
  return $e.fromHex(jh(t)).toHex(!0);
}
function V4(t) {
  return $e.fromHex(jh(t)).toHex(!1);
}
function G4(t, e) {
  t = fh(t);
  const [n, r] = vu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Nc(r, 1) + Hr.fromHex(n).toCompactHex();
}
function Rh() {
  return {
    type: Mt.MessageSignature,
    data: Qt(new Uint8Array(_u))
  };
}
function kb(t, e, n, r) {
  const s = Oh(0, t, 1, [ja(e)]).hash160, o = Ra(e) ? mn.Compressed : mn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: ar(n),
    fee: ar(r),
    keyEncoding: o,
    signature: Rh()
  };
}
function Ec(t) {
  return "signature" in t;
}
function pg(t) {
  return t === Je.P2SH || t === Je.P2WSH;
}
function X4(t) {
  return t === Je.P2SHNonSequential || t === Je.P2WSHNonSequential;
}
function gg(t) {
  const e = Bf(t);
  return e.nonce = 0, e.fee = 0, Ec(e) ? e.signature = Rh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function K4(t) {
  const e = [
    t.hashMode,
    Oe(t.signer),
    Zo(t.nonce, 8),
    Zo(t.fee, 8),
    t.keyEncoding,
    Uh(t.signature)
  ];
  return Cn(e);
}
function Y4(t) {
  const e = [
    t.hashMode,
    Oe(t.signer),
    Zo(t.nonce, 8),
    Zo(t.fee, 8)
  ], n = Ph(t.fields);
  e.push(Hh(n));
  const r = new Uint8Array(2);
  return Ax(r, t.signaturesRequired, 0), e.push(r), Cn(e);
}
function q4(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt(`0x${Qt(e.readBytes(8))}`), s = BigInt(`0x${Qt(e.readBytes(8))}`), o = e.readUInt8Enum(mn, (c) => {
    throw new fr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === Je.P2WPKH && o != mn.Compressed)
    throw new fr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = If(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function W4(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt("0x" + Qt(e.readBytes(8))), s = BigInt("0x" + Qt(e.readBytes(8))), o = yb(e, Mt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Mt.PublicKey:
        Ra(d.contents.data) || (i = !0);
        break;
      case Mt.MessageSignature:
        if (d.pubKeyEncoding === mn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new mi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === Je.P2WSH || t === Je.P2WSHNonSequential))
    throw new mi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: a
  };
}
function gd(t) {
  return Ec(t) ? K4(t) : Y4(t);
}
function yd(t) {
  const e = t.readUInt8Enum(Je, (n) => {
    throw new fr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === Je.P2PKH || e === Je.P2WPKH ? q4(e, t) : W4(e, t);
}
function Ab(t, e, n, r) {
  const o = t + Qt(new Uint8Array([e])) + Qt(Zo(n, 8)) + Qt(Zo(r, 8));
  if (Oe(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Fh(Oe(o));
}
function Eb(t, e, n) {
  const r = 33 + _u, s = Ra(e.data) ? mn.Compressed : mn.Uncompressed, o = t + _4(s.toString(16)) + n, i = Oe(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Fh(i);
}
function Z4(t, e, n, r, s) {
  const o = Ab(t, e, n, r), i = G4(s, o), c = ja(R4(s)), a = Eb(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function $b(t, e, n, r, s, o) {
  const i = Ab(t, e, n, r), c = ja(F4(i, o, s)), a = Eb(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function J4() {
  const t = kb(Je.P2PKH, "", 0, 0);
  return t.signer = Y3().hash160, t.keyEncoding = mn.Compressed, t.signature = Rh(), t;
}
function yg(t, e, n) {
  return Ec(t) ? Q4(t, e, n) : tE(t, e, n);
}
function Q4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = $b(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = Oh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new mi(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function tE(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Mt.PublicKey:
        Ra(a.contents.data) || (o = !0), r.push(a.contents);
        break;
      case Mt.MessageSignature:
        a.pubKeyEncoding === mn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = $b(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (pg(t.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new mi("Too many signatures");
        break;
    }
  if (pg(t.hashMode) && i !== t.signaturesRequired || X4(t.hashMode) && i < t.signaturesRequired)
    throw new mi("Incorrect number of signatures");
  if (o && (t.hashMode === Je.P2WSH || t.hashMode === Je.P2WSHNonSequential))
    throw new mi("Uncompressed keys are not allowed in this hash mode");
  const c = Oh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new mi(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function Ib(t) {
  return {
    authType: An.Standard,
    spendingCondition: t
  };
}
function Lb(t, e) {
  return {
    authType: An.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || kb(Je.P2PKH, "0".repeat(66), 0, 0)
  };
}
function wg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case An.Standard:
        return Ib(gg(t.spendingCondition));
      case An.Sponsored:
        return Lb(gg(t.spendingCondition), J4());
      default:
        throw new eu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function eE(t, e) {
  switch (t.authType) {
    case An.Standard:
      return yg(t.spendingCondition, e, An.Standard);
    case An.Sponsored:
      return yg(t.spendingCondition, e, An.Standard);
    default:
      throw new eu("Invalid origin auth type");
  }
}
function nE(t, e) {
  switch (t.authType) {
    case An.Standard:
      const n = {
        ...t.spendingCondition,
        fee: ar(e)
      };
      return { ...t, spendingCondition: n };
    case An.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: ar(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function rE(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: ar(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function sE(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: ar(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function oE(t, e) {
  const n = {
    ...e,
    nonce: ar(e.nonce),
    fee: ar(e.fee)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function iE(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case An.Standard:
      e.push(gd(t.spendingCondition));
      break;
    case An.Sponsored:
      e.push(gd(t.spendingCondition)), e.push(gd(t.sponsorSpendingCondition));
      break;
  }
  return Cn(e);
}
function aE(t) {
  const e = t.readUInt8Enum(An, (r) => {
    throw new fr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case An.Standard:
      return n = yd(t), Ib(n);
    case An.Sponsored:
      n = yd(t);
      const r = yd(t);
      return Lb(n, r);
  }
}
class cE {
  constructor({ auth: e, payload: n, postConditions: r = Ph([]), postConditionMode: s = tu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = PA(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: ar(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Tr.Any;
  }
  signBegin() {
    const e = Bf(this);
    return e.auth = wg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Bf(this);
    return e.auth = wg(e.auth), e.txid();
  }
  verifyOrigin() {
    return eE(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, An.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === An.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, An.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = typeof e == "object" && "type" in e ? e : ja(e), r = this.auth.spendingCondition;
    if (r && !Ec(r)) {
      const s = Ra(n.data);
      r.fields.push(ha(s ? mn.Compressed : mn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = Z4(n, r, e.fee, e.nonce, s);
    if (Ec(e))
      e.signature = Ef(o);
    else {
      const c = vb(s);
      e.fields.push(ha(c ? mn.Compressed : mn.Uncompressed, Ef(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Fh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != An.Sponsored)
      throw new eu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = oE(this.auth, e);
  }
  setFee(e) {
    this.auth = nE(this.auth, e);
  }
  setNonce(e) {
    this.auth = rE(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != An.Sponsored)
      throw new eu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = sE(this.auth, e);
  }
  serialize() {
    return Qt(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new fa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new fa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new fa('"auth" is undefined');
    if (this.payload === void 0)
      throw new fa('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return $i(n, this.chainId, 0), e.push(n), e.push(iE(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Hh(this.postConditions)), e.push(mb(this.payload)), Cn(e);
  }
}
function lE(t) {
  const e = Ar(t, on) ? t : new on(t), n = e.readUInt8Enum(Ni, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = aE(e), o = e.readUInt8Enum(Tr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = e.readUInt8Enum(tu, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), c = yb(e, Mt.PostCondition), a = c4(e), d = new cE({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const mg = BigInt("18446744073709551615");
function wd(t) {
  const e = ar(t);
  if (e < 0n || e > mg)
    throw new RangeError(`Post-condition amount must be between 0 and ${mg} (u64 max), received: ${e}`);
  return e;
}
var _f;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(_f || (_f = {}));
var Mf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Mf || (Mf = {}));
function uE(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: dn.STX,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: gr.Origin } : sc(t.address),
        conditionCode: fl(t.condition),
        amount: wd(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: dn.Fungible,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: gr.Origin } : sc(t.address),
        conditionCode: fl(t.condition),
        amount: wd(t.amount),
        asset: hg(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: dn.NonFungible,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: gr.Origin } : sc(t.address),
        conditionCode: fl(t.condition),
        asset: hg(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: dn.Staking,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: gr.Origin } : sc(t.address),
        conditionCode: fl(t.condition),
        amount: wd(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: dn.PoX,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: gr.Origin } : sc(t.address),
        conditionCode: dE(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function fl(t) {
  return _f[t];
}
function dE(t) {
  return Mf[t];
}
function Cb(t) {
  const e = uE(t);
  return i4(e);
}
function fE(t, e, n) {
  return Vh(Tb(t), n);
}
function Tb(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = $c(r);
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
    return BigInt(`0x${gE(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function zh(t, e = 8) {
  return (typeof t == "bigint" ? t : Tb(t)).toString(16).padStart(e * 2, "0");
}
function Vh(t, e = 16) {
  const n = zh(t, e);
  return $c(n);
}
function hE(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const pE = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function gE(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += pE[n];
  return e;
}
function $c(t) {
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
function Gh(t) {
  return new TextEncoder().encode(t);
}
function yE(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function wE(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function bg(t) {
  if (t.some(wE))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Xh(...t) {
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
function Qs(t) {
  return Xh(...t.map((e) => typeof e == "number" ? bg([e]) : e instanceof Array ? bg(e) : e));
}
function Pu(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Nf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Nf || (Nf = {}));
Nf.Mainnet;
const mE = 128, bE = 128, Bb = 16;
var Pf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Pf || (Pf = {}));
var xg;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(xg || (xg = {}));
var Sg;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Sg || (Sg = {}));
var ts;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(ts || (ts = {}));
const md = ["onChainOnly", "offChainOnly", "any"];
md[0] + "", ts.OnChainOnly, md[1] + "", ts.OffChainOnly, md[2] + "", ts.Any, ts.OnChainOnly + "", ts.OnChainOnly, ts.OffChainOnly + "", ts.OffChainOnly, ts.Any + "", ts.Any;
var Hf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Hf || (Hf = {}));
Hf.Mainnet;
var vg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(vg || (vg = {}));
var pi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(pi || (pi = {}));
var kg;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(kg || (kg = {}));
var Ag;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Ag || (Ag = {}));
var Eg;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Eg || (Eg = {}));
var $g;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})($g || ($g = {}));
var Ig;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Ig || (Ig = {}));
var Lg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Lg || (Lg = {}));
var Uf;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Uf || (Uf = {}));
var Cg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Cg || (Cg = {}));
var Tg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Tg || (Tg = {}));
function Of(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function xE(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function _b(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function SE(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Of(t.outputLen), Of(t.blockLen);
}
function vE(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function kE(t, e) {
  _b(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const bd = {
  number: Of,
  bool: xE,
  bytes: _b,
  hash: SE,
  exists: vE,
  output: kE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const xd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ms = (t, e) => t << 32 - e | t >>> e, AE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!AE)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function EE(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Mb(t) {
  if (typeof t == "string" && (t = EE(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let $E = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Gi(t) {
  const e = (r) => t().update(Mb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function IE(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Kh = class extends $E {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = xd(this.buffer);
  }
  update(e) {
    bd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Mb(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = xd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    bd.exists(this), bd.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    IE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = xd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const LE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Nb = Uint8Array.from({ length: 16 }, (t, e) => e), CE = Nb.map((t) => (9 * t + 5) % 16);
let Yh = [Nb], qh = [CE];
for (let t = 0; t < 4; t++)
  for (let e of [Yh, qh])
    e.push(e[t].map((n) => LE[n]));
const Pb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), TE = Yh.map((t, e) => t.map((n) => Pb[e][n])), BE = qh.map((t, e) => t.map((n) => Pb[e][n])), _E = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), ME = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), hl = (t, e) => t << e | t >>> 32 - e;
function Bg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const pl = new Uint32Array(16);
let NE = class extends Kh {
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
    for (let y = 0; y < 16; y++, n += 4)
      pl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = _E[y], E = ME[y], O = Yh[y], D = qh[y], k = TE[y], C = BE[y];
      for (let M = 0; M < 16; M++) {
        const W = hl(r + Bg(y, o, c, d) + pl[O[M]] + m, k[M]) + u | 0;
        r = u, u = d, d = hl(c, 10) | 0, c = o, o = W;
      }
      for (let M = 0; M < 16; M++) {
        const W = hl(s + Bg(v, i, a, f) + pl[D[M]] + E, C[M]) + w | 0;
        s = w, w = f, f = hl(a, 10) | 0, a = i, i = W;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    pl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Gi(() => new NE());
const PE = (t, e, n) => t & e ^ ~t & n, HE = (t, e, n) => t & e ^ t & n ^ e & n, UE = new Uint32Array([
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
]), To = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Bo = new Uint32Array(64);
let Hb = class extends Kh {
  constructor() {
    super(64, 32, 8, !1), this.A = To[0] | 0, this.B = To[1] | 0, this.C = To[2] | 0, this.D = To[3] | 0, this.E = To[4] | 0, this.F = To[5] | 0, this.G = To[6] | 0, this.H = To[7] | 0;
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
      Bo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Bo[u - 15], y = Bo[u - 2], v = ms(w, 7) ^ ms(w, 18) ^ w >>> 3, m = ms(y, 17) ^ ms(y, 19) ^ y >>> 10;
      Bo[u] = m + Bo[u - 7] + v + Bo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ms(c, 6) ^ ms(c, 11) ^ ms(c, 25), y = f + w + PE(c, a, d) + UE[u] + Bo[u] | 0, m = (ms(r, 2) ^ ms(r, 13) ^ ms(r, 22)) + HE(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    Bo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, OE = class extends Hb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Gi(() => new Hb());
Gi(() => new OE());
const gl = BigInt(2 ** 32 - 1), Df = BigInt(32);
function Ub(t, e = !1) {
  return e ? { h: Number(t & gl), l: Number(t >> Df & gl) } : { h: Number(t >> Df & gl) | 0, l: Number(t & gl) | 0 };
}
function DE(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Ub(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const FE = (t, e) => BigInt(t >>> 0) << Df | BigInt(e >>> 0), jE = (t, e, n) => t >>> n, RE = (t, e, n) => t << 32 - n | e >>> n, zE = (t, e, n) => t >>> n | e << 32 - n, VE = (t, e, n) => t << 32 - n | e >>> n, GE = (t, e, n) => t << 64 - n | e >>> n - 32, XE = (t, e, n) => t >>> n - 32 | e << 64 - n, KE = (t, e) => e, YE = (t, e) => t, qE = (t, e, n) => t << n | e >>> 32 - n, WE = (t, e, n) => e << n | t >>> 32 - n, ZE = (t, e, n) => e << n - 32 | t >>> 64 - n, JE = (t, e, n) => t << n - 32 | e >>> 64 - n;
function QE(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const t$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), e$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, n$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), r$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, s$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), o$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, be = {
  fromBig: Ub,
  split: DE,
  toBig: FE,
  shrSH: jE,
  shrSL: RE,
  rotrSH: zE,
  rotrSL: VE,
  rotrBH: GE,
  rotrBL: XE,
  rotr32H: KE,
  rotr32L: YE,
  rotlSH: qE,
  rotlSL: WE,
  rotlBH: ZE,
  rotlBL: JE,
  add: QE,
  add3L: t$,
  add3H: e$,
  add4L: n$,
  add4H: r$,
  add5H: o$,
  add5L: s$
}, [i$, a$] = be.split([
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
].map((t) => BigInt(t))), _o = new Uint32Array(80), Mo = new Uint32Array(80);
let Hu = class extends Kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      _o[k] = e.getUint32(n), Mo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = _o[k - 15] | 0, M = Mo[k - 15] | 0, W = be.rotrSH(C, M, 1) ^ be.rotrSH(C, M, 8) ^ be.shrSH(C, M, 7), rt = be.rotrSL(C, M, 1) ^ be.rotrSL(C, M, 8) ^ be.shrSL(C, M, 7), lt = _o[k - 2] | 0, X = Mo[k - 2] | 0, b = be.rotrSH(lt, X, 19) ^ be.rotrBH(lt, X, 61) ^ be.shrSH(lt, X, 6), _ = be.rotrSL(lt, X, 19) ^ be.rotrBL(lt, X, 61) ^ be.shrSL(lt, X, 6), G = be.add4L(rt, _, Mo[k - 7], Mo[k - 16]), U = be.add4H(G, W, b, _o[k - 7], _o[k - 16]);
      _o[k] = U | 0, Mo[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = be.rotrSH(u, w, 14) ^ be.rotrSH(u, w, 18) ^ be.rotrBH(u, w, 41), M = be.rotrSL(u, w, 14) ^ be.rotrSL(u, w, 18) ^ be.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = be.add5L(D, M, rt, a$[k], Mo[k]), X = be.add5H(lt, O, C, W, i$[k], _o[k]), b = lt | 0, _ = be.rotrSH(r, s, 28) ^ be.rotrBH(r, s, 34) ^ be.rotrBH(r, s, 39), G = be.rotrSL(r, s, 28) ^ be.rotrBL(r, s, 34) ^ be.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = be.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = be.add3L(b, G, tt);
      r = be.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = be.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = be.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = be.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = be.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = be.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = be.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = be.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = be.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    _o.fill(0), Mo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, c$ = class extends Hu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, l$ = class extends Hu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, u$ = class extends Hu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Gi(() => new Hu());
Gi(() => new c$());
Gi(() => new l$());
Gi(() => new u$());
function d$(t, e, n) {
  const s = mE;
  if (I$(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Pf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Vn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Vn || (Vn = {}));
let f$ = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ob = class extends f$ {
  constructor(e) {
    super(e);
  }
};
function Uu(t) {
  const e = [];
  return e.push($c(zh(t.version, 1))), e.push($c(t.hash160)), Qs(e);
}
function h$(t) {
  const e = [];
  return e.push(t.prefix), e.push(Uu(t.address)), t.prefix === Uf.Contract && e.push(Ic(t.contractName)), Qs(e);
}
function Ic(t) {
  const e = [], n = Gh(t.content), r = n.byteLength;
  return e.push($c(zh(r, t.lengthPrefixBytes))), e.push(n), Qs(e);
}
function p$(t) {
  const e = [];
  return e.push(Uu(t.address)), e.push(Ic(t.contractName)), e.push(Ic(t.assetName)), Qs(e);
}
function Db(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(h$(t.principal)), (t.conditionType === pi.Fungible || t.conditionType === pi.NonFungible) && e.push(p$(t.assetInfo)), t.conditionType === pi.NonFungible && e.push(Jo(t.assetName)), e.push(t.conditionCode), t.conditionType === pi.STX || t.conditionType === pi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new Ob("The post-condition amount may not be larger than 8 bytes");
    e.push(fE(t.amount, !1, 8));
  }
  return Qs(e);
}
function Ts(t, e) {
  return Qs([t, e]);
}
function g$(t) {
  return new Uint8Array([t.type]);
}
function y$(t) {
  return t.type === Vn.OptionalNone ? new Uint8Array([t.type]) : Ts(t.type, Jo(t.value));
}
function w$(t) {
  const e = new Uint8Array(4);
  return Pu(e, t.buffer.length, 0), Ts(t.type, Xh(e, t.buffer));
}
function m$(t) {
  const e = Vh(hE(t.value, BigInt(bE)), Bb);
  return Ts(t.type, e);
}
function b$(t) {
  const e = Vh(t.value, Bb);
  return Ts(t.type, e);
}
function x$(t) {
  return Ts(t.type, Uu(t.address));
}
function S$(t) {
  return Ts(t.type, Xh(Uu(t.address), Ic(t.contractName)));
}
function v$(t) {
  return Ts(t.type, Jo(t.value));
}
function k$(t) {
  const e = [], n = new Uint8Array(4);
  Pu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Jo(r);
    e.push(s);
  }
  return Ts(t.type, Qs(e));
}
function A$(t) {
  const e = [], n = new Uint8Array(4);
  Pu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = d$(s);
    e.push(Ic(o));
    const i = Jo(t.data[s]);
    e.push(i);
  }
  return Ts(t.type, Qs(e));
}
function Fb(t, e) {
  const n = [], r = e == "ascii" ? yE(t.data) : Gh(t.data), s = new Uint8Array(4);
  return Pu(s, r.length, 0), n.push(s), n.push(r), Ts(t.type, Qs(n));
}
function E$(t) {
  return Fb(t, "ascii");
}
function $$(t) {
  return Fb(t, "utf8");
}
function Jo(t) {
  switch (t.type) {
    case Vn.BoolTrue:
    case Vn.BoolFalse:
      return g$(t);
    case Vn.OptionalNone:
    case Vn.OptionalSome:
      return y$(t);
    case Vn.Buffer:
      return w$(t);
    case Vn.UInt:
      return b$(t);
    case Vn.Int:
      return m$(t);
    case Vn.PrincipalStandard:
      return x$(t);
    case Vn.PrincipalContract:
      return S$(t);
    case Vn.ResponseOk:
    case Vn.ResponseErr:
      return v$(t);
    case Vn.List:
      return k$(t);
    case Vn.Tuple:
      return A$(t);
    case Vn.StringASCII:
      return E$(t);
    case Vn.StringUTF8:
      return $$(t);
    default:
      throw new Ob("Unable to serialize. Invalid Clarity Value.");
  }
}
const I$ = (t, e) => t ? Gh(t).length > e : !1, L$ = "connect-ui";
let Hl, jb, Br = !1, Ff = !1;
const Zs = (t, e = "") => () => {
}, C$ = (t, e) => () => {
}, T$ = "{visibility:hidden}.hydrated{visibility:inherit}", _g = {}, B$ = "http://www.w3.org/2000/svg", _$ = "http://www.w3.org/1999/xhtml", M$ = (t) => t != null, Wh = (t) => (t = typeof t, t === "object" || t === "function");
function Rb(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const pe = (t, e, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !Wh(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? jf(null, r) : r), o = s);
  };
  if (c(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const a = jf(t, null);
  return a.$attrs$ = e, i.length > 0 && (a.$children$ = i), a;
}, jf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, N$ = {}, P$ = (t) => t && t.$tag$ === N$, H$ = (t, e) => t != null && !Wh(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, U$ = (t) => za(t).$hostElement$, O$ = (t, e, n) => {
  const r = ir.ce(e, n);
  return t.dispatchEvent(r), r;
}, Mg = /* @__PURE__ */ new WeakMap(), D$ = (t, e, n) => {
  let r = nu.get(t);
  o8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, nu.set(t, r);
}, F$ = (t, e, n, r) => {
  var s;
  let o = zb(e);
  const i = nu.get(o);
  if (t = t.nodeType === 11 ? t : $s, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = Mg.get(t), a;
      if (c || Mg.set(t, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          a = $s.createElement("style"), a.innerHTML = i;
          const d = (s = ir.$nonce$) !== null && s !== void 0 ? s : Rb($s);
          d != null && a.setAttribute("nonce", d), t.insertBefore(a, t.querySelector("link"));
        }
        c && c.add(o);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return o;
}, j$ = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = Zs("attachStyles", e.$tagName$), o = F$(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, zb = (t, e) => "sc-" + t.$tagName$, Ng = (t, e, n, r, s, o) => {
  if (n !== r) {
    let i = Hg(t, e), c = e.toLowerCase();
    if (e === "class") {
      const a = t.classList, d = Pg(n), f = Pg(r);
      a.remove(...d.filter((u) => u && !f.includes(u))), a.add(...f.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Hg(Ou, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && ir.rel(t, e, n, !1), r && ir.ael(t, e, r, !1);
    else {
      const a = Wh(r);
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
}, R$ = /\s/, Pg = (t) => t ? t.split(R$) : [], Vb = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, o = t && t.$attrs$ || _g, i = e.$attrs$ || _g;
  for (r in o)
    r in i || Ng(s, r, o[r], void 0, n, e.$flags$);
  for (r in i)
    Ng(s, r, o[r], i[r], n, e.$flags$);
}, Zh = (t, e, n, r) => {
  const s = e.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = $s.createTextNode(s.$text$);
  else {
    if (Br || (Br = s.$tag$ === "svg"), i = s.$elm$ = $s.createElementNS(Br ? B$ : _$, s.$tag$), Br && s.$tag$ === "foreignObject" && (Br = !1), Vb(null, s, Br), M$(Hl) && i["s-si"] !== Hl && i.classList.add(i["s-si"] = Hl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = Zh(t, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? Br = !1 : i.tagName === "foreignObject" && (Br = !0);
  }
  return i;
}, Gb = (t, e, n, r, s, o) => {
  let i = t, c;
  for (i.shadowRoot && i.tagName === jb && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = Zh(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, e)));
}, Xb = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, z$ = (t, e, n, r) => {
  let s = 0, o = 0, i = e.length - 1, c = e[0], a = e[i], d = r.length - 1, f = r[0], u = r[d], w;
  for (; s <= i && o <= d; )
    c == null ? c = e[++s] : a == null ? a = e[--i] : f == null ? f = r[++o] : u == null ? u = r[--d] : yl(c, f) ? (uc(c, f), c = e[++s], f = r[++o]) : yl(a, u) ? (uc(a, u), a = e[--i], u = r[--d]) : yl(c, u) ? (uc(c, u), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++s], u = r[--d]) : yl(a, f) ? (uc(a, f), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], f = r[++o]) : (w = Zh(e && e[o], n, o), f = r[++o], w && c.$elm$.parentNode.insertBefore(w, c.$elm$));
  s > i ? Gb(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && Xb(e, s, i);
}, yl = (t, e) => t.$tag$ === e.$tag$, uc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (Br = o === "svg" ? !0 : o === "foreignObject" ? !1 : Br, Vb(t, e, Br), r !== null && s !== null ? z$(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), Gb(n, null, e, s, 0, s.length - 1)) : r !== null && Xb(r, 0, r.length - 1), Br && o === "svg" && (Br = !1)) : t.$text$ !== i && (n.data = i);
}, V$ = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || jf(null, null), s = P$(e) ? e : pe(null, null, e);
  jb = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Hl = n["s-sc"], uc(r, s);
}, Kb = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, Jh = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return Kb(t, t.$ancestorComponent$), a8(() => G$(t, e));
}, G$ = (t, e) => {
  const n = Zs("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), q$(s, () => X$(t, r, e));
}, X$ = async (t, e, n) => {
  const r = t.$hostElement$, s = Zs("update", t.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && j$(t);
  const i = Zs("render", t.$cmpMeta$.$tagName$);
  K$(t, e), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], a = () => Y$(t);
    c.length === 0 ? a() : (Promise.all(c).then(a), t.$flags$ |= 4, c.length = 0);
  }
}, K$ = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, V$(t, e);
  } catch (r) {
    Lc(r, t.$hostElement$);
  }
  return null;
}, Y$ = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = Zs("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, qb(n), r(), t.$onReadyResolve$(n), s || Yb()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && tp(() => Jh(t, !1)), t.$flags$ &= -517;
}, Yb = (t) => {
  qb($s.documentElement), tp(() => O$(Ou, "appload", { detail: { namespace: L$ } }));
}, q$ = (t, e) => t && t.then ? t.then(e) : e(), qb = (t) => t.classList.add("hydrated"), W$ = (t, e) => za(t).$instanceValues$.get(e), Z$ = (t, e, n, r) => {
  const s = za(t), o = s.$instanceValues$.get(e), i = s.$flags$, c = s.$lazyInstance$;
  n = H$(n, r.$members$[e][0]);
  const a = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !a;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(e, n), c && (i & 18) === 2 && Jh(s, !1));
}, Wb = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return W$(this, o);
        },
        set(c) {
          Z$(this, o, c, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, a) {
        ir.jmp(() => {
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
}, J$ = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = s8(n), s.then) {
        const a = C$();
        s = await s, a();
      }
      s.isProxied || (Wb(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = Zs("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (a) {
        Lc(a);
      }
      e.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const a = zb(n);
      if (!nu.has(a)) {
        const d = Zs("registerStyles", n.$tagName$);
        D$(a, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = e.$ancestorComponent$, i = () => Jh(e, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, Q$ = (t) => {
  if (!(ir.$flags$ & 1)) {
    const e = za(t), n = e.$cmpMeta$, r = Zs("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            Kb(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && t.hasOwnProperty(s)) {
          const i = t[s];
          delete t[s], t[s] = i;
        }
      }), J$(t, e, n);
    }
    r();
  }
}, t8 = (t) => {
  ir.$flags$ & 1 || za(t);
}, e8 = (t, e = {}) => {
  var n;
  const r = Zs(), s = [], o = e.exclude || [], i = Ou.customElements, c = $s.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ $s.createElement("style"), f = [];
  let u, w = !0;
  Object.assign(ir, e), ir.$resourcesUrl$ = new URL(e.resourcesUrl || "./", $s.baseURI).href, t.map((y) => {
    y[1].map((v) => {
      const m = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      m.$members$ = v[2];
      const E = m.$tagName$, O = class extends HTMLElement {
        // StencilLazyHost
        constructor(D) {
          super(D), D = this, r8(D, m), m.$flags$ & 1 && D.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), w ? f.push(this) : ir.jmp(() => Q$(this));
        }
        disconnectedCallback() {
          ir.jmp(() => t8(this));
        }
        componentOnReady() {
          return za(this).$onReadyPromise$;
        }
      };
      m.$lazyBundleId$ = y[0], !o.includes(E) && !i.get(E) && (s.push(E), i.define(E, Wb(
        O,
        m,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + T$, d.setAttribute("data-styles", "");
    const y = (n = ir.$nonce$) !== null && n !== void 0 ? n : Rb($s);
    y != null && d.setAttribute("nonce", y), c.insertBefore(d, a ? a.nextSibling : c.firstChild);
  }
  w = !1, f.length ? f.map((y) => y.connectedCallback()) : ir.jmp(() => u = setTimeout(Yb, 30)), r();
}, Qh = /* @__PURE__ */ new WeakMap(), za = (t) => Qh.get(t), n8 = (t, e) => Qh.set(e.$lazyInstance$ = t, e), r8 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], Qh.set(t, n);
}, Hg = (t, e) => e in t, Lc = (t, e) => (0, console.error)(t, e), Sd = /* @__PURE__ */ new Map(), s8 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = Sd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Sd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => T7).then(i, Lc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Sd.set(s, i), i[r]), Lc);
}, nu = /* @__PURE__ */ new Map(), Ou = typeof window < "u" ? window : {}, $s = Ou.document || { head: {} }, ir = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, Zb = (t) => Promise.resolve(t), o8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Ug = [], Jb = [], i8 = (t, e) => (n) => {
  t.push(n), Ff || (Ff = !0, ir.$flags$ & 4 ? tp(Rf) : ir.raf(Rf));
}, Og = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Lc(n);
    }
  t.length = 0;
}, Rf = () => {
  Og(Ug), Og(Jb), (Ff = Ug.length > 0) && ir.raf(Rf);
}, tp = (t) => Zb().then(t), a8 = /* @__PURE__ */ i8(Jb), c8 = () => Zb(), l8 = (t, e) => typeof window > "u" ? Promise.resolve() : c8().then(() => e8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var u8 = Object.defineProperty, d8 = Object.defineProperties, f8 = Object.getOwnPropertyDescriptors, ru = Object.getOwnPropertySymbols, Qb = Object.prototype.hasOwnProperty, t1 = Object.prototype.propertyIsEnumerable, Dg = (t, e, n) => e in t ? u8(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, wr = (t, e) => {
  for (var n in e || (e = {})) Qb.call(e, n) && Dg(t, n, e[n]);
  if (ru) for (var n of ru(e)) t1.call(e, n) && Dg(t, n, e[n]);
  return t;
}, Or = (t, e) => d8(t, f8(e)), ep = (t, e) => {
  var n = {};
  for (var r in t) Qb.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && ru) for (var r of ru(t)) e.indexOf(r) < 0 && t1.call(t, r) && (n[r] = t[r]);
  return n;
};
function np() {
  return Bu(Ws()) || window.StacksProvider || window.BlockstackProvider;
}
function Du(t) {
  return t ? typeof t == "string" ? _i.fromName(t) : "version" in t ? t : "url" in t ? new gf({ url: t.url }) : t.transactionVersion === Ni.Mainnet ? new gf({ url: t.client.baseUrl }) : new yf({ url: t.client.baseUrl }) : new yf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var h8 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(h8 || {}), p8 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(p8 || {}), rp = (t) => {
  let e = t;
  if (!e) {
    let n = new bw(["store_write"], document.location.href);
    e = new pf({ appConfig: n });
  }
  return e;
};
function sp(t) {
  try {
    return rp(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var op = (t) => {
  let e = rp(t).loadUserData().appPrivateKey, n = Wn.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function g8(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Mi.Mainnet]: "mainnet", [Mi.Testnet]: "testnet" }, c = Du(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function y8(t) {
  let e = Du(t.network), n = rp(t.userSession), r = Or(wr({}, t), { network: e, userSession: n });
  return wr({ stxAddress: g8(r) }, r);
}
async function e1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Cb) : n = n.map((r) => Qt(Db(r)))), new Wn.TokenSigner("ES256k", e).signAsync(Or(wr({}, t), { postConditions: n }));
}
function n1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Cb) : e = e.map((n) => Qt(Db(n)))), Wn.createUnsecuredToken(Or(wr({}, t), { postConditions: e }));
}
var w8 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = Oe(c.replace(/^0x/, "")), d = lE(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Or(wr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, Or(wr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, m8 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: s } = e, o = ep(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Tf(a) : Qt(Jo(a)));
  if (sp(s)) {
    let { privateKey: a, publicKey: d } = op(s), f = Or(wr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), e1(f, a);
  }
  let c = Or(wr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), n1(c);
}, b8 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = ep(e, ["amount", "appDetails", "userSession"]);
  if (sp(s)) {
    let { privateKey: c, publicKey: a } = op(s), d = Or(wr({}, o), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (d.appDetails = r), e1(d, c);
  }
  let i = Or(wr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), n1(i);
};
async function r1(t, e, n) {
  let r = await e(Or(wr(wr({}, y8(t)), t), { network: Du(t.network) }));
  return w8({ token: r, options: t }, n);
}
function x8(t, e = np()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return r1(t, m8, e);
}
function S8(t, e = np()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return r1(t, b8, e);
}
function s1(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Or(wr({}, t), { message: Tf(e), domain: Tf(n) }) : Or(wr({}, t), { message: Qt(Jo(e)), domain: Qt(Jo(n)) });
}
async function v8(t, e) {
  return new Wn.TokenSigner("ES256k", e).signAsync(s1(t));
}
async function k8(t) {
  let e = t, { userSession: n } = e, r = ep(e, ["userSession"]);
  if (sp(n)) {
    let { privateKey: s, publicKey: o } = op(n), i = Or(wr({}, r), { publicKey: o });
    return v8(i, s);
  }
  return Wn.createUnsecuredToken(s1(t));
}
var A8 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(A8 || {}), o1 = "asigna-stx", Fg = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === o1 && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage($8(t, e), "*");
}), E8 = { authenticationRequest: async (t) => Fg(t, "authenticationRequest"), transactionRequest: async (t) => Fg(t, "transactionRequest") }, $8 = (t, e) => ({ source: o1, [e]: t }), I8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = E8);
};
I8();
var L8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function i1(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let o = Ws(), i = np();
    if (o && i) return t(n, i);
    if (typeof window > "u") return;
    l8();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : L8, a = SA(c), d = document.createElement("connect-modal");
    d.defaultProviders = c, d.installedProviders = a, d.persistSelection = e;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (y) => {
      u(), t(n, y);
    }, d.cancelCallback = () => {
      var y;
      u(), (y = n.onCancel) == null || y.call(n);
    }, document.body.appendChild(d);
    let w = (y) => {
      y.key === "Escape" && (document.removeEventListener("keydown", w), d.remove());
    };
    document.addEventListener("keydown", w);
  };
}
var wl = i1(S8), jg = i1(x8);
function Qo(t, e, n) {
  return ip(cr(t, e), n);
}
function cr(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = hn(r);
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
      const r = B8(BigInt(`0x${Ie(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Ie(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Rg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Fc(t, e = 8) {
  return (typeof t == "bigint" ? t : cr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Fu(t) {
  return parseInt(t, 16);
}
function ip(t, e = 16) {
  const n = Fc(t, e);
  return hn(n);
}
function C8(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function T8(t, e) {
  return t & BigInt(1) << e;
}
function B8(t, e) {
  return T8(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const _8 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ie(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += _8[n];
  return e;
}
function hn(t) {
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
function Va(t) {
  return new TextEncoder().encode(t);
}
function ap(t) {
  return new TextDecoder().decode(t);
}
function a1(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function M8(t) {
  return String.fromCharCode.apply(null, t);
}
function N8(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function zg(t) {
  if (t.some(N8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function ju(...t) {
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
function Tn(t) {
  return ju(...t.map((e) => typeof e == "number" ? zg([e]) : e instanceof Array ? zg(e) : e));
}
var Vg;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Vg || (Vg = {}));
var Gg;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Gg || (Gg = {}));
var Xg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Xg || (Xg = {}));
const c1 = 33, vd = 32;
function P8(t) {
  if (t.length < vd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + vd * 2), r = t.slice(2 + vd * 2);
  return {
    recoveryId: Fu(e),
    r: n,
    s: r
  };
}
function H8(t) {
  const e = typeof t == "string" ? hn(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function U8(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function O8(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function D8(t, e) {
  return t[e];
}
function F8(t, e, n = 0) {
  return t[n] = e, t;
}
function j8(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Hi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var zf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(zf || (zf = {}));
const R8 = zf.Mainnet, z8 = 128, V8 = 128, l1 = 16, Ai = 32, Vf = 80, Ru = 65, G8 = 32, X8 = 64, su = 34;
var Gt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Gt || (Gt = {}));
var Ee;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ee || (Ee = {}));
var Gf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Gf || (Gf = {}));
var vr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(vr || (vr = {}));
const Ul = ["onChainOnly", "offChainOnly", "any"], Kg = {
  [Ul[0]]: vr.OnChainOnly,
  [Ul[1]]: vr.OffChainOnly,
  [Ul[2]]: vr.Any,
  [vr.OnChainOnly]: vr.OnChainOnly,
  [vr.OffChainOnly]: vr.OffChainOnly,
  [vr.Any]: vr.Any
};
function K8(t) {
  if (t in Kg)
    return Kg[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Ul.join(", ")}`);
}
var ou;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(ou || (ou = {}));
ou.Mainnet;
var ti;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(ti || (ti = {}));
var dr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(dr || (dr = {}));
var En;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(En || (En = {}));
var Qe;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Qe || (Qe = {}));
var iu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(iu || (iu = {}));
var bn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(bn || (bn = {}));
var Na;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Na || (Na = {}));
var Xf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Xf || (Xf = {}));
var Ui;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Ui || (Ui = {}));
var Yg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Yg || (Yg = {}));
var qg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(qg || (qg = {}));
function Kf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Y8(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function u1(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function q8(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Kf(t.outputLen), Kf(t.blockLen);
}
function W8(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Z8(t, e) {
  u1(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const xi = {
  number: Kf,
  bool: Y8,
  bytes: u1,
  hash: q8,
  exists: W8,
  output: Z8
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const kd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), bs = (t, e) => t << 32 - e | t >>> e, J8 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!J8)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Q8(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function cp(t) {
  if (typeof t == "string" && (t = Q8(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let d1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Xi(t) {
  const e = (r) => t().update(cp(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function t5(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
class lp extends d1 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = kd(this.buffer);
  }
  update(e) {
    xi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = cp(e);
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
    xi.exists(this), xi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    t5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = kd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const e5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), f1 = Uint8Array.from({ length: 16 }, (t, e) => e), n5 = f1.map((t) => (9 * t + 5) % 16);
let up = [f1], dp = [n5];
for (let t = 0; t < 4; t++)
  for (let e of [up, dp])
    e.push(e[t].map((n) => e5[n]));
const h1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), r5 = up.map((t, e) => t.map((n) => h1[e][n])), s5 = dp.map((t, e) => t.map((n) => h1[e][n])), o5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), i5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ml = (t, e) => t << e | t >>> 32 - e;
function Wg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const bl = new Uint32Array(16);
class a5 extends lp {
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
    for (let y = 0; y < 16; y++, n += 4)
      bl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = o5[y], E = i5[y], O = up[y], D = dp[y], k = r5[y], C = s5[y];
      for (let M = 0; M < 16; M++) {
        const W = ml(r + Wg(y, o, c, d) + bl[O[M]] + m, k[M]) + u | 0;
        r = u, u = d, d = ml(c, 10) | 0, c = o, o = W;
      }
      for (let M = 0; M < 16; M++) {
        const W = ml(s + Wg(v, i, a, f) + bl[D[M]] + E, C[M]) + w | 0;
        s = w, w = f, f = ml(a, 10) | 0, a = i, i = W;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + a | 0);
  }
  roundClean() {
    bl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const c5 = Xi(() => new a5()), l5 = (t, e, n) => t & e ^ ~t & n, u5 = (t, e, n) => t & e ^ t & n ^ e & n, d5 = new Uint32Array([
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
]), No = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Po = new Uint32Array(64);
let p1 = class extends lp {
  constructor() {
    super(64, 32, 8, !1), this.A = No[0] | 0, this.B = No[1] | 0, this.C = No[2] | 0, this.D = No[3] | 0, this.E = No[4] | 0, this.F = No[5] | 0, this.G = No[6] | 0, this.H = No[7] | 0;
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
      Po[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Po[u - 15], y = Po[u - 2], v = bs(w, 7) ^ bs(w, 18) ^ w >>> 3, m = bs(y, 17) ^ bs(y, 19) ^ y >>> 10;
      Po[u] = m + Po[u - 7] + v + Po[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = bs(c, 6) ^ bs(c, 11) ^ bs(c, 25), y = f + w + l5(c, a, d) + d5[u] + Po[u] | 0, m = (bs(r, 2) ^ bs(r, 13) ^ bs(r, 22)) + u5(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    Po.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class f5 extends p1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const fp = Xi(() => new p1());
Xi(() => new f5());
const xl = BigInt(2 ** 32 - 1), Yf = BigInt(32);
function g1(t, e = !1) {
  return e ? { h: Number(t & xl), l: Number(t >> Yf & xl) } : { h: Number(t >> Yf & xl) | 0, l: Number(t & xl) | 0 };
}
function h5(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = g1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const p5 = (t, e) => BigInt(t >>> 0) << Yf | BigInt(e >>> 0), g5 = (t, e, n) => t >>> n, y5 = (t, e, n) => t << 32 - n | e >>> n, w5 = (t, e, n) => t >>> n | e << 32 - n, m5 = (t, e, n) => t << 32 - n | e >>> n, b5 = (t, e, n) => t << 64 - n | e >>> n - 32, x5 = (t, e, n) => t >>> n - 32 | e << 64 - n, S5 = (t, e) => e, v5 = (t, e) => t, k5 = (t, e, n) => t << n | e >>> 32 - n, A5 = (t, e, n) => e << n | t >>> 32 - n, E5 = (t, e, n) => e << n - 32 | t >>> 64 - n, $5 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function I5(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const L5 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), C5 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, T5 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), B5 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, _5 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), M5 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, xe = {
  fromBig: g1,
  split: h5,
  toBig: p5,
  shrSH: g5,
  shrSL: y5,
  rotrSH: w5,
  rotrSL: m5,
  rotrBH: b5,
  rotrBL: x5,
  rotr32H: S5,
  rotr32L: v5,
  rotlSH: k5,
  rotlSL: A5,
  rotlBH: E5,
  rotlBL: $5,
  add: I5,
  add3L: L5,
  add3H: C5,
  add4L: T5,
  add4H: B5,
  add5H: M5,
  add5L: _5
}, [N5, P5] = xe.split([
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
].map((t) => BigInt(t))), Ho = new Uint32Array(80), Uo = new Uint32Array(80);
class zu extends lp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: E } = this;
    return [e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, c, a, d, f, u, w, y, v, m, E) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ho[k] = e.getUint32(n), Uo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const C = Ho[k - 15] | 0, M = Uo[k - 15] | 0, W = xe.rotrSH(C, M, 1) ^ xe.rotrSH(C, M, 8) ^ xe.shrSH(C, M, 7), rt = xe.rotrSL(C, M, 1) ^ xe.rotrSL(C, M, 8) ^ xe.shrSL(C, M, 7), lt = Ho[k - 2] | 0, X = Uo[k - 2] | 0, b = xe.rotrSH(lt, X, 19) ^ xe.rotrBH(lt, X, 61) ^ xe.shrSH(lt, X, 6), _ = xe.rotrSL(lt, X, 19) ^ xe.rotrBL(lt, X, 61) ^ xe.shrSL(lt, X, 6), G = xe.add4L(rt, _, Uo[k - 7], Uo[k - 16]), U = xe.add4H(G, W, b, Ho[k - 7], Ho[k - 16]);
      Ho[k] = U | 0, Uo[k] = G | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: E, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const C = xe.rotrSH(u, w, 14) ^ xe.rotrSH(u, w, 18) ^ xe.rotrBH(u, w, 41), M = xe.rotrSL(u, w, 14) ^ xe.rotrSL(u, w, 18) ^ xe.rotrBL(u, w, 41), W = u & y ^ ~u & m, rt = w & v ^ ~w & E, lt = xe.add5L(D, M, rt, P5[k], Uo[k]), X = xe.add5H(lt, O, C, W, N5[k], Ho[k]), b = lt | 0, _ = xe.rotrSH(r, s, 28) ^ xe.rotrBH(r, s, 34) ^ xe.rotrBH(r, s, 39), G = xe.rotrSL(r, s, 28) ^ xe.rotrBL(r, s, 34) ^ xe.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, tt = s & i ^ s & a ^ i & a;
      O = m | 0, D = E | 0, m = y | 0, E = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = xe.add(d | 0, f | 0, X | 0, b | 0), d = c | 0, f = a | 0, c = o | 0, a = i | 0, o = r | 0, i = s | 0;
      const Z = xe.add3L(b, G, tt);
      r = xe.add3H(Z, X, _, U), s = Z | 0;
    }
    ({ h: r, l: s } = xe.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = xe.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: a } = xe.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = xe.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = xe.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = xe.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: E } = xe.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: O, l: D } = xe.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, s, o, i, c, a, d, f, u, w, y, v, m, E, O, D);
  }
  roundClean() {
    Ho.fill(0), Uo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class H5 extends zu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class U5 extends zu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class O5 extends zu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Xi(() => new zu());
Xi(() => new H5());
const D5 = Xi(() => new U5());
Xi(() => new O5());
function y1(t) {
  if (hn(t).byteLength != Ru)
    throw Error("Invalid signature");
  return {
    type: Gt.MessageSignature,
    data: t
  };
}
function dc(t, e) {
  return { type: Gt.Address, version: t, hash160: e };
}
function pa(t) {
  return zi.c32address(t.version, t.hash160);
}
function ei(t, e, n) {
  const r = e || 1, s = n || z8;
  if (H1(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Gt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function jc(t) {
  const e = zi.c32addressDecode(t);
  return {
    type: Gt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function F5(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return j5(e, n);
  } else
    return w1(t);
}
function j5(t, e) {
  const n = jc(t), r = ei(e);
  return {
    type: Gt.Principal,
    prefix: Ui.Contract,
    address: n,
    contractName: r
  };
}
function w1(t) {
  const e = jc(t);
  return {
    type: Gt.Principal,
    prefix: Ui.Standard,
    address: e
  };
}
var bt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(bt || (bt = {}));
function R5(t) {
  if (t.type === bt.PrincipalStandard)
    return pa(t.address);
  if (t.type === bt.PrincipalContract)
    return `${pa(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function m1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return V5(e, n);
  } else
    return b1(t);
}
function b1(t) {
  const e = jc(t);
  return { type: bt.PrincipalStandard, address: e };
}
function z5(t) {
  return { type: bt.PrincipalStandard, address: t };
}
function V5(t, e) {
  const n = jc(t), r = ei(e);
  return x1(n, r);
}
function x1(t, e) {
  if (Va(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: bt.PrincipalContract, address: t, contractName: e };
}
function Ad(t, e = !1) {
  switch (t.type) {
    case bt.BoolTrue:
      return !0;
    case bt.BoolFalse:
      return !1;
    case bt.Int:
    case bt.UInt:
      return e ? t.value.toString() : t.value;
    case bt.Buffer:
      return `0x${Ie(t.buffer)}`;
    case bt.OptionalNone:
      return null;
    case bt.OptionalSome:
      return ss(t.value);
    case bt.ResponseErr:
      return ss(t.value);
    case bt.ResponseOk:
      return ss(t.value);
    case bt.PrincipalStandard:
    case bt.PrincipalContract:
      return R5(t);
    case bt.List:
      return t.list.map((r) => ss(r));
    case bt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = ss(t.data[r]);
      }), n;
    case bt.StringASCII:
      return t.data;
    case bt.StringUTF8:
      return t.data;
  }
}
function ss(t) {
  switch (t.type) {
    case bt.ResponseErr:
      return { type: zo(t), value: Ad(t, !0), success: !1 };
    case bt.ResponseOk:
      return { type: zo(t), value: Ad(t, !0), success: !0 };
    default:
      return { type: zo(t), value: Ad(t, !0) };
  }
}
function zo(t) {
  switch (t.type) {
    case bt.BoolTrue:
    case bt.BoolFalse:
      return "bool";
    case bt.Int:
      return "int";
    case bt.UInt:
      return "uint";
    case bt.Buffer:
      return `(buff ${t.buffer.length})`;
    case bt.OptionalNone:
      return "(optional none)";
    case bt.OptionalSome:
      return `(optional ${zo(t.value)})`;
    case bt.ResponseErr:
      return `(response UnknownType ${zo(t.value)})`;
    case bt.ResponseOk:
      return `(response ${zo(t.value)} UnknownType)`;
    case bt.PrincipalStandard:
    case bt.PrincipalContract:
      return "principal";
    case bt.List:
      return `(list ${t.list.length} ${t.list.length ? zo(t.list[0]) : "UnknownType"})`;
    case bt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${zo(t.data[e])})`).join(" ")})`;
    case bt.StringASCII:
      return `(string-ascii ${a1(t.data).length})`;
    case bt.StringUTF8:
      return `(string-utf8 ${Va(t.data).length})`;
  }
}
const S1 = () => ({ type: bt.BoolTrue }), v1 = () => ({ type: bt.BoolFalse }), G5 = (t) => t ? S1() : v1(), Zg = BigInt("0xffffffffffffffffffffffffffffffff"), X5 = BigInt(0), Jg = BigInt("0x7fffffffffffffffffffffffffffffff"), Qg = BigInt("-170141183460469231731687303715884105728"), K5 = (t) => {
  const e = cr(t, !0);
  if (e > Jg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Jg}`);
  if (e < Qg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Qg}`);
  return { type: bt.Int, value: e };
}, Fn = (t) => {
  const e = cr(t, !1);
  if (e < X5)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > Zg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Zg}`);
  return { type: bt.UInt, value: e };
}, hp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: bt.Buffer, buffer: t };
};
function k1() {
  return { type: bt.OptionalNone };
}
function A1(t) {
  return { type: bt.OptionalSome, value: t };
}
function Y5(t) {
  return { type: bt.ResponseErr, value: t };
}
function q5(t) {
  return { type: bt.ResponseOk, value: t };
}
function E1(t) {
  return { type: bt.List, list: t };
}
function kr(t) {
  for (const e in t)
    if (!U6(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: bt.Tuple, data: t };
}
const je = (t) => ({ type: bt.StringASCII, data: t }), W5 = (t) => ({ type: bt.StringUTF8, data: t });
class $1 extends d1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, xi.hash(e);
    const r = cp(n);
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
}
const I1 = (t, e, n) => new $1(t, e).update(n).digest();
I1.create = (t, e) => new $1(t, e);
$n.hmacSha256Sync = (t, ...e) => {
  const n = I1.create(fp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Pa(t) {
  return {
    type: Gt.PublicKey,
    data: hn(t)
  };
}
function Z5(t, e, n = bn.Compressed) {
  const r = P8(e.data), s = new Hr(Rg(r.r), Rg(r.s)), o = $e.fromSignature(t, s, r.recoveryId), i = n === bn.Compressed;
  return o.toHex(i);
}
function J5(t) {
  return { type: Gt.PublicKey, data: t };
}
function Ga(t) {
  return !Ie(t.data).startsWith("04");
}
function au(t) {
  return t.data.slice();
}
function Q5(t) {
  const e = n6(t), n = Hc(e.data.slice(0, 32), e.compressed);
  return Pa(Ie(n));
}
function t6(t) {
  const e = typeof t == "string" ? t : Ie(t), n = $e.fromHex(e).toHex(!0);
  return Pa(n);
}
function e6(t) {
  const e = typeof t == "string" ? t : Ie(t), n = $e.fromHex(e).toHex(!1);
  return Pa(n);
}
function qf(t) {
  const e = t.readUInt8(), n = e === 4 ? X8 : G8;
  return J5(Tn([e, t.readBytes(n)]));
}
function n6(t) {
  const e = H8(t), n = e.length == c1;
  return { data: e, compressed: n };
}
function r6(t, e) {
  const [n, r] = vu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Fc(r, 1) + Hr.fromHex(n).toCompactHex();
  return y1(o);
}
function s6(t) {
  return Q5(t.data);
}
function o6(t, e, n) {
  return typeof t == "string" && (t = m1(t)), typeof n == "string" && (n = ny(n)), {
    type: Gt.Payload,
    payloadType: Ee.TokenTransfer,
    recipient: t,
    amount: cr(e, !1),
    memo: n ?? ny("")
  };
}
function i6(t, e, n, r) {
  return typeof t == "string" && (t = jc(t)), typeof e == "string" && (e = ei(e)), typeof n == "string" && (n = ei(n)), {
    type: Gt.Payload,
    payloadType: Ee.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function ty(t, e, n) {
  return typeof t == "string" && (t = ei(t)), typeof e == "string" && (e = g6(e)), typeof n == "number" ? {
    type: Gt.Payload,
    payloadType: Ee.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Gt.Payload,
    payloadType: Ee.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function a6() {
  return { type: Gt.Payload, payloadType: Ee.PoisonMicroblock };
}
function ey(t, e) {
  if (t.byteLength != Ai)
    throw Error(`Coinbase buffer size must be ${Ai} bytes`);
  return e != null ? {
    type: Gt.Payload,
    payloadType: Ee.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Gt.Payload,
    payloadType: Ee.Coinbase,
    coinbaseBytes: t
  };
}
function c6(t, e, n) {
  if (t.byteLength != Ai)
    throw Error(`Coinbase buffer size must be ${Ai} bytes`);
  if (n.byteLength != Vf)
    throw Error(`VRF proof buffer size must be ${Vf} bytes`);
  return {
    type: Gt.Payload,
    payloadType: Ee.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === bt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var Wf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(Wf || (Wf = {}));
function l6(t, e, n, r, s, o, i) {
  return {
    type: Gt.Payload,
    payloadType: Ee.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function L1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Ee.TokenTransfer:
      e.push(kn(t.recipient)), e.push(Qo(t.amount, !1, 8)), e.push(Vs(t.memo));
      break;
    case Ee.ContractCall:
      e.push(Vs(t.contractAddress)), e.push(Vs(t.contractName)), e.push(Vs(t.functionName));
      const n = new Uint8Array(4);
      Hi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(kn(r));
      });
      break;
    case Ee.SmartContract:
      e.push(Vs(t.contractName)), e.push(Vs(t.codeBody));
      break;
    case Ee.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Vs(t.contractName)), e.push(Vs(t.codeBody));
      break;
    case Ee.PoisonMicroblock:
      break;
    case Ee.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Ee.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient));
      break;
    case Ee.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient ? A1(t.recipient) : k1())), e.push(t.vrfProof);
      break;
    case Ee.TenureChange:
      e.push(hn(t.tenureHash)), e.push(hn(t.previousTenureHash)), e.push(hn(t.burnViewHash)), e.push(hn(t.previousTenureEnd)), e.push(Hi(new Uint8Array(4), t.previousTenureBlocks)), e.push(F8(new Uint8Array(1), t.cause)), e.push(hn(t.publicKeyHash));
      break;
  }
  return Tn(e);
}
function u6(t) {
  switch (t.readUInt8Enum(Ee, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Ee.TokenTransfer:
      const n = Kr(t), r = cr(t.readBytes(8), !1), s = T1(t);
      return o6(n, r, s);
    case Ee.ContractCall:
      const o = Ha(t), i = Xr(t), c = Xr(t), a = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const C = Kr(t);
        a.push(C);
      }
      return i6(o, i, c, a);
    case Ee.SmartContract:
      const f = Xr(t), u = Xr(t, 4, 1e5);
      return ty(f, u);
    case Ee.VersionedSmartContract: {
      const k = t.readUInt8Enum(Gf, (W) => {
        throw new Error(`Cannot recognize ClarityVersion: ${W}`);
      }), C = Xr(t), M = Xr(t, 4, 1e5);
      return ty(C, M, k);
    }
    case Ee.PoisonMicroblock:
      return a6();
    case Ee.Coinbase: {
      const k = t.readBytes(Ai);
      return ey(k);
    }
    case Ee.CoinbaseToAltRecipient: {
      const k = t.readBytes(Ai), C = Kr(t);
      return ey(k, C);
    }
    case Ee.NakamotoCoinbase: {
      const k = t.readBytes(Ai), C = Kr(t), M = t.readBytes(Vf);
      return c6(k, C, M);
    }
    case Ee.TenureChange:
      const w = Ie(t.readBytes(20)), y = Ie(t.readBytes(20)), v = Ie(t.readBytes(20)), m = Ie(t.readBytes(32)), E = t.readUInt32BE(), O = t.readUInt8Enum(Wf, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), D = Ie(t.readBytes(20));
      return l6(w, y, v, m, E, O, D);
  }
}
class Vu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class gi extends Vu {
  constructor(e) {
    super(e);
  }
}
class Pr extends Vu {
  constructor(e) {
    super(e);
  }
}
class cu extends Vu {
  constructor(e) {
    super(e);
  }
}
class Si extends Vu {
  constructor(e) {
    super(e);
  }
}
var os;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(os || (os = {}));
function Zf(t) {
  return y1(Ie(t.readBytes(Ru)));
}
function ga(t, e) {
  return {
    pubKeyEncoding: t,
    type: Gt.TransactionAuthField,
    contents: e
  };
}
function d6(t) {
  const e = t.readUInt8Enum(os, (n) => {
    throw new Pr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case os.PublicKeyCompressed:
      return ga(bn.Compressed, qf(t));
    case os.PublicKeyUncompressed:
      return ga(bn.Uncompressed, e6(qf(t).data));
    case os.SignatureCompressed:
      return ga(bn.Compressed, Zf(t));
    case os.SignatureUncompressed:
      return ga(bn.Uncompressed, Zf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function pp(t) {
  return hn(t.data);
}
function f6(t) {
  const e = [];
  switch (t.contents.type) {
    case Gt.PublicKey:
      e.push(t.pubKeyEncoding === bn.Compressed ? os.PublicKeyCompressed : os.PublicKeyUncompressed), e.push(au(t6(t.contents.data)));
      break;
    case Gt.MessageSignature:
      e.push(t.pubKeyEncoding === bn.Compressed ? os.SignatureCompressed : os.SignatureUncompressed), e.push(pp(t.contents));
      break;
  }
  return Tn(e);
}
function Vs(t) {
  switch (t.type) {
    case Gt.Address:
      return Rc(t);
    case Gt.Principal:
      return C1(t);
    case Gt.LengthPrefixedString:
      return Ua(t);
    case Gt.MemoString:
      return y6(t);
    case Gt.AssetInfo:
      return B1(t);
    case Gt.PostCondition:
      return M1(t);
    case Gt.PublicKey:
      return au(t);
    case Gt.LengthPrefixedList:
      return wp(t);
    case Gt.Payload:
      return L1(t);
    case Gt.TransactionAuthField:
      return f6(t);
    case Gt.MessageSignature:
      return pp(t);
  }
}
function h6() {
  return {
    type: Gt.Address,
    version: iu.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function gp(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === Qe.SerializeP2PKH || e === Qe.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === Qe.SerializeP2WPKH || e === Qe.SerializeP2WSH || e === Qe.SerializeP2WSHNonSequential) && !r.every(Ga))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case Qe.SerializeP2PKH:
      return dc(t, M6(r[0].data));
    case Qe.SerializeP2WPKH:
      return dc(t, N6(r[0].data));
    case Qe.SerializeP2SH:
    case Qe.SerializeP2SHNonSequential:
      return dc(t, P6(n, r.map(au)));
    case Qe.SerializeP2WSH:
    case Qe.SerializeP2WSHNonSequential:
      return dc(t, H6(n, r.map(au)));
  }
}
function Rc(t) {
  const e = [];
  return e.push(hn(Fc(t.version, 1))), e.push(hn(t.hash160)), Tn(e);
}
function Ha(t) {
  const e = Fu(Ie(t.readBytes(1))), n = Ie(t.readBytes(20));
  return { type: Gt.Address, version: e, hash160: n };
}
function C1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Rc(t.address)), t.prefix === Ui.Contract && e.push(Ua(t.contractName)), Tn(e);
}
function p6(t) {
  const e = t.readUInt8Enum(Ui, (s) => {
    throw new Pr(`Unexpected Principal payload type: ${s}`);
  }), n = Ha(t);
  if (e === Ui.Standard)
    return { type: Gt.Principal, prefix: e, address: n };
  const r = Xr(t);
  return {
    type: Gt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ua(t) {
  const e = [], n = Va(t.content), r = n.byteLength;
  return e.push(hn(Fc(r, t.lengthPrefixBytes))), e.push(n), Tn(e);
}
function Xr(t, e, n) {
  e = e || 1;
  const r = Fu(Ie(t.readBytes(e))), s = ap(t.readBytes(r));
  return ei(s, e, n ?? 128);
}
function g6(t) {
  return ei(t, 4, 1e5);
}
function ny(t) {
  if (t && H1(t, su))
    throw new Error(`Memo exceeds maximum length of ${su} bytes`);
  return { type: Gt.MemoString, content: t };
}
function y6(t) {
  const e = [], n = Va(t.content), r = _6(Ie(n), su * 2);
  return e.push(hn(r)), Tn(e);
}
function T1(t) {
  let e = ap(t.readBytes(su));
  return e = e.replace(/\u0000*$/, ""), { type: Gt.MemoString, content: e };
}
function B1(t) {
  const e = [];
  return e.push(Rc(t.address)), e.push(Ua(t.contractName)), e.push(Ua(t.assetName)), Tn(e);
}
function Jf(t) {
  return {
    type: Gt.AssetInfo,
    address: Ha(t),
    contractName: Xr(t),
    assetName: Xr(t)
  };
}
function yp(t, e) {
  return {
    type: Gt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function wp(t) {
  const e = t.values, n = [];
  n.push(hn(Fc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Vs(r));
  return Tn(n);
}
function _1(t, e, n) {
  const r = Fu(Ie(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Gt.Address:
        s.push(Ha(t));
        break;
      case Gt.LengthPrefixedString:
        s.push(Xr(t));
        break;
      case Gt.MemoString:
        s.push(T1(t));
        break;
      case Gt.AssetInfo:
        s.push(Jf(t));
        break;
      case Gt.PostCondition:
        s.push(w6(t));
        break;
      case Gt.PublicKey:
        s.push(qf(t));
        break;
      case Gt.TransactionAuthField:
        s.push(d6(t));
        break;
    }
  return yp(s, n);
}
function M1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(C1(t.principal)), (t.conditionType === dr.Fungible || t.conditionType === dr.NonFungible) && e.push(B1(t.assetInfo)), t.conditionType === dr.NonFungible && e.push(kn(t.assetName)), e.push(t.conditionCode), t.conditionType === dr.STX || t.conditionType === dr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new gi("The post-condition amount may not be larger than 8 bytes");
    e.push(Qo(t.amount, !1, 8));
  }
  return Tn(e);
}
function w6(t) {
  const e = t.readUInt8Enum(dr, (i) => {
    throw new Pr(`Could not read ${i} as PostConditionType`);
  }), n = p6(t);
  let r, s, o;
  switch (e) {
    case dr.STX:
      return r = t.readUInt8Enum(Na, (c) => {
        throw new Pr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ie(t.readBytes(8))}`), {
        type: Gt.PostCondition,
        conditionType: dr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case dr.Fungible:
      return s = Jf(t), r = t.readUInt8Enum(Na, (c) => {
        throw new Pr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ie(t.readBytes(8))}`), {
        type: Gt.PostCondition,
        conditionType: dr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case dr.NonFungible:
      s = Jf(t);
      const i = Kr(t);
      return r = t.readUInt8Enum(Xf, (c) => {
        throw new Pr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Gt.PostCondition,
        conditionType: dr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Bs(t, e) {
  return Tn([t, e]);
}
function m6(t) {
  return new Uint8Array([t.type]);
}
function b6(t) {
  return t.type === bt.OptionalNone ? new Uint8Array([t.type]) : Bs(t.type, kn(t.value));
}
function x6(t) {
  const e = new Uint8Array(4);
  return Hi(e, t.buffer.length, 0), Bs(t.type, ju(e, t.buffer));
}
function S6(t) {
  const e = ip(C8(t.value, BigInt(V8)), l1);
  return Bs(t.type, e);
}
function v6(t) {
  const e = ip(t.value, l1);
  return Bs(t.type, e);
}
function k6(t) {
  return Bs(t.type, Rc(t.address));
}
function A6(t) {
  return Bs(t.type, ju(Rc(t.address), Ua(t.contractName)));
}
function E6(t) {
  return Bs(t.type, kn(t.value));
}
function $6(t) {
  const e = [], n = new Uint8Array(4);
  Hi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = kn(r);
    e.push(s);
  }
  return Bs(t.type, Tn(e));
}
function I6(t) {
  const e = [], n = new Uint8Array(4);
  Hi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ei(s);
    e.push(Ua(o));
    const i = kn(t.data[s]);
    e.push(i);
  }
  return Bs(t.type, Tn(e));
}
function N1(t, e) {
  const n = [], r = e == "ascii" ? a1(t.data) : Va(t.data), s = new Uint8Array(4);
  return Hi(s, r.length, 0), n.push(s), n.push(r), Bs(t.type, Tn(n));
}
function L6(t) {
  return N1(t, "ascii");
}
function C6(t) {
  return N1(t, "utf8");
}
function kn(t) {
  switch (t.type) {
    case bt.BoolTrue:
    case bt.BoolFalse:
      return m6(t);
    case bt.OptionalNone:
    case bt.OptionalSome:
      return b6(t);
    case bt.Buffer:
      return x6(t);
    case bt.UInt:
      return v6(t);
    case bt.Int:
      return S6(t);
    case bt.PrincipalStandard:
      return k6(t);
    case bt.PrincipalContract:
      return A6(t);
    case bt.ResponseOk:
    case bt.ResponseErr:
      return E6(t);
    case bt.List:
      return $6(t);
    case bt.Tuple:
      return I6(t);
    case bt.StringASCII:
      return L6(t);
    case bt.StringUTF8:
      return C6(t);
    default:
      throw new gi("Unable to serialize. Invalid Clarity Value.");
  }
}
function T6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const ry = /* @__PURE__ */ new Map();
function P1(t, e) {
  const n = ry.get(t);
  if (n !== void 0)
    return n(e);
  const r = T6(t);
  return ry.set(t, r), P1(t, e);
}
class mc {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return j8(this.readBytes(4), 0);
  }
  readUInt8() {
    return D8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return U8(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Ie(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Ie(n);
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
    if (P1(e, r))
      return r;
    throw n(r);
  }
}
function Kr(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new mc(hn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new mc(t) : e = t;
  switch (e.readUInt8Enum(bt, (r) => {
    throw new Pr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case bt.Int:
      return K5(e.readBytes(16));
    case bt.UInt:
      return Fn(e.readBytes(16));
    case bt.Buffer:
      const r = e.readUInt32BE();
      return hp(e.readBytes(r));
    case bt.BoolTrue:
      return S1();
    case bt.BoolFalse:
      return v1();
    case bt.PrincipalStandard:
      const s = Ha(e);
      return z5(s);
    case bt.PrincipalContract:
      const o = Ha(e), i = Xr(e);
      return x1(o, i);
    case bt.ResponseOk:
      return q5(Kr(e));
    case bt.ResponseErr:
      return Y5(Kr(e));
    case bt.OptionalNone:
      return k1();
    case bt.OptionalSome:
      return A1(Kr(e));
    case bt.List:
      const c = e.readUInt32BE(), a = [];
      for (let m = 0; m < c; m++)
        a.push(Kr(e));
      return E1(a);
    case bt.Tuple:
      const d = e.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const E = Xr(e).content;
        if (E === void 0)
          throw new Pr('"content" is undefined');
        f[E] = Kr(e);
      }
      return kr(f);
    case bt.StringASCII:
      const u = e.readUInt32BE(), w = M8(e.readBytes(u));
      return je(w);
    case bt.StringUTF8:
      const y = e.readUInt32BE(), v = ap(e.readBytes(y));
      return W5(v);
    default:
      throw new Pr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const B6 = (t) => t.length % 2 == 0 ? t : `0${t}`, _6 = (t, e) => t.padEnd(e, "0"), H1 = (t, e) => t ? Va(t).length > e : !1;
function Qf(t) {
  return Jm(t);
}
const Cc = (t) => c5(fp(t)), mp = (t) => Ie(D5(t)), M6 = (t) => Ie(Cc(t)), N6 = (t) => {
  const e = Cc(t), n = ju(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Cc(n);
  return Ie(r);
}, P6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Tn(n), s = Cc(r);
  return Ie(s);
}, H6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Tn(n), s = fp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Tn(o), c = Cc(i);
  return Ie(c);
};
function U6(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function U1(t) {
  const e = kn(t);
  return `0x${Ie(e)}`;
}
function O6(t) {
  return Kr(t);
}
const ba = (t) => {
  try {
    return zi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function bp() {
  return {
    type: Gt.MessageSignature,
    data: Ie(new Uint8Array(Ru))
  };
}
function O1(t, e, n, r) {
  const s = gp(0, t, 1, [Pa(e)]).hash160, o = Ga(Pa(e)) ? bn.Compressed : bn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: cr(n, !1),
    fee: cr(r, !1),
    keyEncoding: o,
    signature: bp()
  };
}
function Tc(t) {
  return "signature" in t;
}
function sy(t) {
  return t === Qe.SerializeP2SH || t === Qe.SerializeP2WSH;
}
function D6(t) {
  return t === Qe.SerializeP2SHNonSequential || t === Qe.SerializeP2WSHNonSequential;
}
function oy(t) {
  const e = Qf(t);
  return e.nonce = 0, e.fee = 0, Tc(e) ? e.signature = bp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function F6(t) {
  const e = [
    t.hashMode,
    hn(t.signer),
    Qo(t.nonce, !1, 8),
    Qo(t.fee, !1, 8),
    t.keyEncoding,
    pp(t.signature)
  ];
  return Tn(e);
}
function j6(t) {
  const e = [
    t.hashMode,
    hn(t.signer),
    Qo(t.nonce, !1, 8),
    Qo(t.fee, !1, 8)
  ], n = yp(t.fields);
  e.push(wp(n));
  const r = new Uint8Array(2);
  return O8(r, t.signaturesRequired, 0), e.push(r), Tn(e);
}
function R6(t, e) {
  const n = Ie(e.readBytes(20)), r = BigInt(`0x${Ie(e.readBytes(8))}`), s = BigInt(`0x${Ie(e.readBytes(8))}`), o = e.readUInt8Enum(bn, (c) => {
    throw new Pr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === Qe.SerializeP2WPKH && o != bn.Compressed)
    throw new Pr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Zf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function z6(t, e) {
  const n = Ie(e.readBytes(20)), r = BigInt("0x" + Ie(e.readBytes(8))), s = BigInt("0x" + Ie(e.readBytes(8))), o = _1(e, Gt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Gt.PublicKey:
        Ga(d.contents) || (i = !0);
        break;
      case Gt.MessageSignature:
        if (d.pubKeyEncoding === bn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Si("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === Qe.SerializeP2WSH || t === Qe.SerializeP2WSHNonSequential))
    throw new Si("Uncompressed keys are not allowed in this hash mode");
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
  return Tc(t) ? F6(t) : j6(t);
}
function $d(t) {
  const e = t.readUInt8Enum(Qe, (n) => {
    throw new Pr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === Qe.SerializeP2PKH || e === Qe.SerializeP2WPKH ? R6(e, t) : z6(e, t);
}
function D1(t, e, n, r) {
  const o = t + Ie(new Uint8Array([e])) + Ie(Qo(n, !1, 8)) + Ie(Qo(r, !1, 8));
  if (hn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return mp(hn(o));
}
function F1(t, e, n) {
  const r = 33 + Ru, s = Ga(e) ? bn.Compressed : bn.Uncompressed, o = t + B6(s.toString(16)) + n.data, i = hn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return mp(i);
}
function V6(t, e, n, r, s) {
  const o = D1(t, e, n, r), i = r6(s, o), c = s6(s), a = F1(o, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function j1(t, e, n, r, s, o) {
  const i = D1(t, e, n, r), c = Pa(Z5(i, o, s)), a = F1(i, c, o);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function G6() {
  const t = O1(Qe.SerializeP2PKH, "", 0, 0);
  return t.signer = h6().hash160, t.keyEncoding = bn.Compressed, t.signature = bp(), t;
}
function iy(t, e, n) {
  return Tc(t) ? X6(t, e, n) : K6(t, e, n);
}
function X6(t, e, n) {
  const { pubKey: r, nextSigHash: s } = j1(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = gp(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new Si(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function K6(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Gt.PublicKey:
        Ga(a.contents) || (o = !0), r.push(a.contents);
        break;
      case Gt.MessageSignature:
        a.pubKeyEncoding === bn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = j1(s, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (sy(t.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new Si("Too many signatures");
        break;
    }
  if (sy(t.hashMode) && i !== t.signaturesRequired || D6(t.hashMode) && i < t.signaturesRequired)
    throw new Si("Incorrect number of signatures");
  if (o && (t.hashMode === Qe.SerializeP2WSH || t.hashMode === Qe.SerializeP2WSHNonSequential))
    throw new Si("Uncompressed keys are not allowed in this hash mode");
  const c = gp(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Si(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return s;
}
function R1(t) {
  return {
    authType: En.Standard,
    spendingCondition: t
  };
}
function z1(t, e) {
  return {
    authType: En.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || O1(Qe.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function ay(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case En.Standard:
        return R1(oy(t.spendingCondition));
      case En.Sponsored:
        return z1(oy(t.spendingCondition), G6());
      default:
        throw new cu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function Y6(t, e) {
  switch (t.authType) {
    case En.Standard:
      return iy(t.spendingCondition, e, En.Standard);
    case En.Sponsored:
      return iy(t.spendingCondition, e, En.Standard);
    default:
      throw new cu("Invalid origin auth type");
  }
}
function q6(t, e) {
  switch (t.authType) {
    case En.Standard:
      const n = {
        ...t.spendingCondition,
        fee: cr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case En.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: cr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function W6(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: cr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function Z6(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: cr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function J6(t, e) {
  const n = {
    ...e,
    nonce: cr(e.nonce, !1),
    fee: cr(e.fee, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function Q6(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case En.Standard:
      e.push(Ed(t.spendingCondition));
      break;
    case En.Sponsored:
      e.push(Ed(t.spendingCondition)), e.push(Ed(t.sponsorSpendingCondition));
      break;
  }
  return Tn(e);
}
function tI(t) {
  const e = t.readUInt8Enum(En, (r) => {
    throw new Pr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case En.Standard:
      return n = $d(t), R1(n);
    case En.Sponsored:
      n = $d(t);
      const r = $d(t);
      return z1(n, r);
  }
}
function eI(t, e, n) {
  return typeof t == "string" && (t = F5(t)), {
    type: Gt.PostCondition,
    conditionType: dr.STX,
    principal: t,
    conditionCode: e,
    amount: cr(n, !1)
  };
}
class nI {
  constructor(e, n, r, s, o, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: cr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? R8, this.postConditionMode = o ?? ti.Deny, this.postConditions = s ?? yp([]), i)
      this.anchorMode = K8(i);
    else
      switch (r.payloadType) {
        case Ee.Coinbase:
        case Ee.CoinbaseToAltRecipient:
        case Ee.NakamotoCoinbase:
        case Ee.PoisonMicroblock:
        case Ee.TenureChange:
          this.anchorMode = vr.OnChainOnly;
          break;
        case Ee.ContractCall:
        case Ee.SmartContract:
        case Ee.VersionedSmartContract:
        case Ee.TokenTransfer:
          this.anchorMode = vr.Any;
          break;
      }
  }
  signBegin() {
    const e = Qf(this);
    return e.auth = ay(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Qf(this);
    return e.auth = ay(e.auth), e.txid();
  }
  verifyOrigin() {
    return Y6(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, En.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === En.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, En.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = this.auth.spendingCondition;
    if (n && !Tc(n)) {
      const r = Ga(e);
      n.fields.push(ga(r ? bn.Compressed : bn.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = V6(n, r, e.fee, e.nonce, s);
    return Tc(e) ? e.signature = o : e.fields.push(ga(s.data.byteLength === c1 ? bn.Compressed : bn.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return mp(e);
  }
  setSponsor(e) {
    if (this.auth.authType != En.Sponsored)
      throw new cu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = J6(this.auth, e);
  }
  setFee(e) {
    this.auth = q6(this.auth, e);
  }
  setNonce(e) {
    this.auth = W6(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != En.Sponsored)
      throw new cu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = Z6(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new gi('"version" is undefined');
    if (this.chainId === void 0)
      throw new gi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new gi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new gi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new gi('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Hi(n, this.chainId, 0), e.push(n), e.push(Q6(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(wp(this.postConditions)), e.push(L1(this.payload)), Tn(e);
  }
}
function ya(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new mc(hn(t.slice(2))) : e = new mc(hn(t)) : t instanceof Uint8Array ? e = new mc(t) : e = t;
  const n = e.readUInt8Enum(ou, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = tI(e), o = e.readUInt8Enum(vr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(ti, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = _1(e, Gt.PostCondition), a = u6(e);
  return new nI(n, s, a, c, i, o, r);
}
function rI(t, e, n) {
  return eI(w1(t), e, n);
}
const sI = G5, bc = Fn, oI = hp;
const V1 = (t) => {
  let e = "";
  for (const n of t)
    e += n.toString(16).padStart(2, "0");
  return e;
}, iI = /* @__PURE__ */ new Set([4001, -31001]), aI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], cI = ["result", "data", "payload", "response", "params"], cy = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Gu = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Ki = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, Ys = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, lI = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), G1 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => lI(o, r)) === s
  );
}, X1 = (t) => t ? G1(Ki()).some(
  (e) => {
    var n;
    return e.id === t && (Gu(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, K1 = () => {
  if (typeof window > "u")
    return;
  const t = Ki(), e = G1(t).filter(
    (n) => {
      var r;
      return Gu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = Ys(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of aI) {
    const r = Ys(t, n) ?? (t === window ? void 0 : Ys(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, uI = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Ki(), n = Ys(e, t) ?? (e === window ? void 0 : Ys(window, t)) ?? Bu(t);
  if (n)
    return n;
  if (Gu(t) || X1(t))
    return K1();
}, Xo = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, dI = ["blockstack-session", "blockstack"], fI = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of dI) {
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
fI();
const Xu = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, _r = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, hI = (t) => {
  const e = _r(t);
  if (!e)
    return null;
  const n = Xu(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, pI = (t) => {
  const e = _r(t);
  if (!e)
    return null;
  const n = Xu(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, lu = (t, e = "mainnet") => {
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
      return lu(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return lu(r, e);
  }
  return e;
}, as = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, gI = (t) => typeof t == "string" ? Xu(t) : V1(kn(t)), yI = (t) => typeof t == "string" ? Xu(t) : V1(M1(t)), wI = (t) => t === ti.Allow ? "allow" : "deny", Bc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return ba(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = Bc(s, e + 1);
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
    const o = Bc(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && ba(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && ba(n.testnet) ? n.testnet.trim() : null;
}, th = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, xp = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && iI.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Oi = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = _r(n == null ? void 0 : n.message) ?? _r(e.message) ?? _r(e.error) ?? _r(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, Oa = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Oi(e);
    if (e.status === "error")
      throw Oi(e.result ?? e);
  }
  return t;
}, eh = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Oa(r);
  } catch (r) {
    throw Oi(r);
  }
}, Sp = () => K1(), vp = () => {
  if (typeof window > "u")
    return;
  const t = Ki();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Ys(t, e) ?? (t === window ? void 0 : Ys(window, e));
    if (n)
      return n;
  }
}, ly = () => {
  if (typeof window > "u")
    return;
  const t = vp();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Ki();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Ys(e, n) ?? (e === window ? void 0 : Ys(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, xa = (t) => {
  var r, s;
  const e = Ws();
  if (Gu(e) || X1(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Ki() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === Sp();
}, Id = (t) => {
  const e = pI(t);
  if (!e)
    return null;
  try {
    const n = ya(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, uu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = Id(t), r = hI(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? _r(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const c of t) {
      const a = uu(c, e + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const s = t;
  let o = null;
  for (const c of cy)
    if (Id(s[c])) {
      o = _r(s[c]);
      break;
    }
  const i = _r(s.txId) || _r(s.txid) || _r(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? _r(s.txRaw) ?? void 0
    };
  for (const c of cy) {
    const a = Id(s[c]);
    if (a)
      return {
        ...s,
        txId: a,
        txid: a,
        txRaw: _r(s[c]) ?? void 0
      };
  }
  for (const c of cI) {
    const a = s[c], d = uu(a, e + 1);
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
}, xc = (t) => {
  const e = uu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, mI = (t) => {
  const e = uu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, bI = (t) => ({
  ...t,
  fee: as(t.fee),
  nonce: as(t.nonce),
  sponsored: t.sponsored === !0
}), xI = (t) => ({
  ...t,
  fee: as(t.fee),
  nonce: as(t.nonce),
  sponsored: t.sponsored === !0
}), Y1 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => yI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => gI(n)),
    network: lu(t.network),
    address: t.stxAddress,
    fee: as(t.fee),
    nonce: as(t.nonce),
    sponsored: t.sponsored ?? !1,
    postConditionMode: wI(t.postConditionMode),
    postConditions: e
  };
}, SI = (t) => {
  const e = Y1(t);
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
}, uy = (t) => ({
  recipient: t.recipient,
  amount: as(t.amount) ?? "0",
  memo: t.memo,
  network: lu(t.network),
  address: t.stxAddress,
  fee: as(t.fee),
  nonce: as(t.nonce),
  sponsored: t.sponsored ?? !1
}), q1 = "WALLET_ADDRESS_MISMATCH";
let dy = 9e4;
const vI = 45e3;
let Sc = null;
const nh = (t) => {
  t && (Sc = { address: t, at: Date.now() });
}, kI = () => {
  Sc = null;
}, AI = () => Sc && Date.now() - Sc.at <= vI ? Sc.address : null, EI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, $I = async (t) => {
  kI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Oa(await t.request("wallet_connect")), n = Bc(e);
  return nh(n), n;
}, W1 = async (t, e, n, r) => {
  try {
    return Oa(await t.request(e, n));
  } catch (s) {
    const o = Oi(s);
    if (!EI(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: o.message
    });
    let i = null;
    try {
      i = await $I(t);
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
        { code: i ? q1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return Oa(await t.request(e, n));
    } catch (c) {
      throw Oi(c);
    }
  }
};
let fy = 3e4;
const II = (t, e) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${fy / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, fy);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, Z1 = async (t, e, n) => {
  const r = (a, d) => {
    if (e && a !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: q1 }
      );
    return a;
  }, s = AI();
  if (s)
    return Xo(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  Xo(n, "account-read");
  try {
    const a = Oa(
      await II(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Bc(a), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (a) {
    if (xp(a))
      throw Oi(a);
    Xo(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (o)
    return nh(o), r(o, "wallet_getAccount");
  let i;
  Xo(n, "account-reconnect");
  try {
    i = Oa(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), Oi(a);
  }
  const c = Bc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return nh(c), r(c, "wallet_connect");
}, LI = async (t, e) => {
  if (!xa(t)) {
    Xo(e.onProgress, "signing-request");
    const a = await eh(
      t,
      "stx_callContract",
      Y1(e)
    );
    return xc(a);
  }
  const n = Sp();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var f;
    s = await Z1(n, e.stxAddress, e.onProgress), r = "stx_callContract", Xo(e.onProgress, "signing-request");
    const a = SI(e);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: Ws(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((f = a.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: e.stxAddress,
      activeAddress: s
    });
    const d = await W1(
      n,
      "stx_callContract",
      a,
      e.stxAddress ?? s
    );
    return xc(d);
  };
  let i;
  const c = new Promise((a, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              dy / 1e3
            )}s (provider=${Ws() ?? "unknown"}, expected=${e.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${e.contractAddress}.${e.contractName}::${e.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, dy);
  });
  try {
    return await Promise.race([o(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, CI = async (t, e) => {
  if (!xa(t)) {
    const o = await eh(
      t,
      "stx_transferStx",
      uy(e)
    );
    return xc(o);
  }
  const n = vp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await eh(
      n,
      "stx_transferStx",
      uy(e)
    );
    return xc(o);
  }
  const r = Sp();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await Z1(r, e.stxAddress);
  const s = await W1(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: as(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: as(e.fee) } : {}
    },
    e.stxAddress
  );
  return xc(s);
}, TI = () => Ws(), kp = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = Ws(), e = t ? uI(t) : void 0;
  if (e)
    return e;
  const n = Ki() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, BI = (t, e) => {
  const n = kp(), r = bI(t);
  return Xo(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Xo(t.onProgress, "legacy-request"), jg(r, e)) : void LI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (th(s) && !xa(n)) {
      jg(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), xp(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, hy = (t, e) => {
  const n = kp(), r = xI({
    ...t,
    onFinish: (s) => {
      var o;
      (o = t.onFinish) == null || o.call(t, mI(s));
    }
  });
  if (!n || typeof n.request != "function")
    return wl(r, e);
  if (xa(n) && !vp()) {
    const s = ly();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: Ws(),
        route: "legacy-transaction-request"
      }), wl(r, s);
  }
  return void CI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (th(s) && xa(n)) {
      const c = ly();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: Ws(),
          route: "legacy-transaction-request"
        }), wl(r, c);
        return;
      }
    }
    if (th(s) && !xa(n)) {
      wl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), xp(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, _I = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), py = (t) => U1(t).replace(/^0x/, ""), gy = "This wallet cannot sign messages. Try Xverse or Leather.", yy = (t) => typeof (t == null ? void 0 : t.request) == "function", wy = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", MI = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, NI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function PI(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: py(e.message),
    domain: py(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function HI(t, e) {
  const n = await k8({
    domain: e.domain,
    message: e.message,
    network: Du(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? _I()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Ld(t) {
  var s, o;
  const e = TI() || "", n = /xverse/i.test(e);
  let r = kp();
  if (n && !wy(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (wy(r))
    try {
      return await HI(r, t);
    } catch (i) {
      if (n || !yy(r) || !NI(i)) throw i;
    }
  if (!n && yy(r))
    try {
      return await PI(r, t);
    } catch (i) {
      throw MI(i) ? new Error(gy) : i;
    }
  throw new Error(gy);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function UI(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Ku(t, ...e) {
  if (!UI(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function my(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function OI(t, e) {
  Ku(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function rh(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Cd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function xs(t, e) {
  return t << 32 - e | t >>> e;
}
const DI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", FI = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function J1(t) {
  if (Ku(t), DI)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += FI[t[n]];
  return e;
}
function jI(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function Q1(t) {
  return typeof t == "string" && (t = jI(t)), Ku(t), t;
}
class RI {
}
function zI(t) {
  const e = (r) => t().update(Q1(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function VI(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function GI(t, e, n) {
  return t & e ^ ~t & n;
}
function XI(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class KI extends RI {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = Cd(this.buffer);
  }
  update(e) {
    my(this), e = Q1(e), Ku(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const a = Cd(e);
        for (; s <= o - i; i += s)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    my(this), OI(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, rh(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    VI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Cd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], o);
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
const Oo = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), YI = /* @__PURE__ */ Uint32Array.from([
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
]), Do = /* @__PURE__ */ new Uint32Array(64);
class qI extends KI {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Oo[0] | 0, this.B = Oo[1] | 0, this.C = Oo[2] | 0, this.D = Oo[3] | 0, this.E = Oo[4] | 0, this.F = Oo[5] | 0, this.G = Oo[6] | 0, this.H = Oo[7] | 0;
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
      Do[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Do[u - 15], y = Do[u - 2], v = xs(w, 7) ^ xs(w, 18) ^ w >>> 3, m = xs(y, 17) ^ xs(y, 19) ^ y >>> 10;
      Do[u] = m + Do[u - 7] + v + Do[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = xs(c, 6) ^ xs(c, 11) ^ xs(c, 25), y = f + w + GI(c, a, d) + YI[u] + Do[u] | 0, m = (xs(r, 2) ^ xs(r, 13) ^ xs(r, 22)) + XI(r, s, o) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, c, a, d, f);
  }
  roundClean() {
    rh(Do);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), rh(this.buffer);
  }
}
const WI = /* @__PURE__ */ zI(() => new qI()), t2 = WI, ZI = "xtrata.xyz/radio/listening-wallet", JI = "Link a temporary listening wallet for pay-per-play; no spending permission", ks = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && ba(t), QI = (t) => ({
  domain: kr({ name: je(ZI), version: je("1"), "chain-id": Fn(1) }),
  message: kr({
    purpose: je(JI),
    main: je(t.main),
    listening: je(t.listening),
    issued: Fn(t.issued)
  })
}), by = 1000000n, Xs = 1000000n, du = 50n, wn = 3000n, qr = 300n, oc = 3000n, tL = 50000n, eL = 300n, nL = 200n, Yu = 15000n, Mn = (t) => t + du;
function es(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / by}.${(n % by).toString().padStart(6, "0")}`;
}
function Td(t, e = qr) {
  return t <= wn ? 0 : Number((t - wn) / Mn(e));
}
function Bd(t, e = 0n) {
  const n = Xs - t - e;
  return n > 0n ? n : 0n;
}
function rL(t, e = qr) {
  return t > Xs ? "over" : t < wn + Mn(e) ? "empty" : t < tL ? "low" : "ok";
}
const e2 = 10000n, Ap = 1000000n, fu = 3000n, sL = (t, e) => `${t}#gift=${e}`, oL = 100, ic = (t, e = qr) => t <= wn ? 0 : Number((t - wn) / Mn(e)), xy = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), Ep = "xtrata.xyz/radio/gifts", Sy = 40, iL = "Create an Xtrata radio gift player", Ol = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), aL = /^[^\u0000-\u001f\u007f<>]+$/u;
function vy(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && aL.test(t) : !n;
}
function n2(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!vy(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!vy(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > Sy) throw new Error(`A player holds 1 to ${Sy} songs.`);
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
const r2 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return J1(t2(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, cL = (t) => ({
  domain: kr({ name: je(Ep), version: je("1"), "chain-id": Fn(1) }),
  message: kr({
    purpose: je(iL),
    admin: je(t.admin),
    player: je(t.hash),
    issued: Fn(t.issued)
  })
}), Yr = (t) => t.tracks.filter((e) => !e.hidden), lL = (t) => t.tracks.find((e) => e.hidden) ?? null, _d = [300, 500, 1e3], s2 = "xtrata.xyz/music/release", uL = "Release music on Xtrata Music; no spending permission", dL = (t) => ({
  domain: kr({ name: je(s2), version: je("1"), "chain-id": Fn(1) }),
  message: kr({ purpose: je(uL), artist: je(t.artist), release: je(t.hash), issued: Fn(t.issued) })
}), fL = "Set the price of my release on Xtrata Music; no spending permission", o2 = 100000n, i2 = 1000000000n, hL = (t) => t === 0n || t >= o2 && t <= i2, pL = (t) => ({
  domain: kr({ name: je(s2), version: je("1"), "chain-id": Fn(1) }),
  message: kr({ purpose: je(fL), artist: je(t.artist), release: je(t.release), price: Fn(BigInt(t.price)), issued: Fn(t.issued) })
});
function gL(t) {
  const e = (n, r, s) => kr({ to: b1(n), ustx: Fn(BigInt(r)), memo: hp(new TextEncoder().encode(s)) });
  return [E1([e(t.artist, t.artistAmount, t.memo), e(t.playsTo, t.plays, t.playsMemo)])];
}
const Fo = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, yL = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, wL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", mL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", bL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function xL(t) {
  var n, r, s, o;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((s = e["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = e["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || bL.some((i, c) => {
    var a;
    return ((a = e["core-" + (c + 1)]) == null ? void 0 : a.value) !== wL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const a2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Md = 3, SL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", vL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", ky = 1, [sh, c2] = a2.split("."), zr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function oh(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function kL(t) {
  return zr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function Wo(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function l2(t, e = []) {
  const n = await Wo(`/v2/contracts/call-read/${sh}/${c2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: sh, arguments: e.map((r) => "0x" + zr(kn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return ss(Kr(n.result));
}
async function AL() {
  const t = await Wo(`/v2/contracts/source/${sh}/${c2}?proof=0`);
  if (typeof t.source != "string" || await kL(t.source) !== mL) throw Error("Deployed source does not match the tested helper.");
  if (xL(await l2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function u2(t) {
  return t.startsWith("SP") && ba(t) && !t.includes(".");
}
async function EL(t) {
  var r;
  if (!u2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await Wo(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await Wo(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function $L(t) {
  const e = await Wo(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function IL(t, e) {
  var s, o;
  const n = await l2("get-owner", [bc(t), bc(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !u2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function LL(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: oh(t), signal: AbortSignal.timeout(15e3) });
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
async function CL(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function TL(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = ya(oh(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || pa(dc(iu.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || pa(r.contractAddress) + "." + r.contractName.content !== a2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || zr(kn(r.functionArgs[0])) !== zr(kn(bc(t.core))) || zr(kn(r.functionArgs[1])) !== zr(kn(bc(t.song))) || zr(kn(r.functionArgs[2])) !== zr(kn(oI(oh(t.id)))) || t.amount !== "50" || e.postConditionMode !== ti.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Na.Equal || o.principal.prefix !== 2 || pa(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || pa(r.contractAddress) + "." + r.contractName.content !== SL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || zr(kn(r.functionArgs[0])) !== zr(kn(bc(t.song))) || typeof t.liked != "boolean" || zr(kn(r.functionArgs[1])) !== zr(kn(sI(t.liked))) || t.amount !== "0" || e.postConditionMode !== ti.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || ss(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
const d2 = 100000n, BL = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function _L(t, e) {
  const n = t.filter((s) => !s || typeof s.sender != "string" || s.sender === e || !ks(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= d2).sort(BL);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Sl = 50;
function hu(t) {
  const e = t;
  if (!e || typeof e.total != "number" || !Number.isSafeInteger(e.total) || e.total < 0 || !Array.isArray(e.results)) return null;
  const n = [];
  for (const r of e.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o });
  }
  return { total: e.total, transfers: n };
}
async function ML(t, e, n = 4) {
  if (!ks(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${Sl}&offset=${i}`, s = hu(await e(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Sl);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Sl ? s : hu(await e(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = _L(c.transfers, t);
      if (a.ok && a.funder) return o > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (o === 0) return a;
      o = Math.max(0, o - Sl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const js = 50, NL = 6, PL = 20, Ay = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function Ey(t, e) {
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
async function HL(t, e, n) {
  if (!ks(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = hu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${js}&offset=0`));
    if (!s || s.total > NL * js) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = js; i < s.total; i += js) {
      const c = hu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${js}&offset=${i}`));
      if (!c || !c.transfers.length) return { ok: !1 };
      for (const a of c.transfers) r.set(a.txId + ":" + a.txIndex, a);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${t}/transactions?limit=${js}&offset=${d}`, c = Ey(await e(i(0)), t);
      if (!c || c.total > PL * js) return { ok: !1 };
      const a = new Set(c.rows);
      for (const d of c.sent) o.set(d.txId, d);
      for (let d = js; d < c.total; d += js) {
        const f = Ey(await e(i(d)), t);
        if (!f || !f.rows.length) return { ok: !1 };
        for (const u of f.rows) a.add(u);
        for (const u of f.sent) o.set(u.txId, u);
      }
      if (a.size !== c.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...o.values()] };
  } catch {
    return { ok: !1 };
  }
}
function UL(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(Ay).map((u, w) => {
    const y = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: y, kind: "gift", to: r.payer, at: w } : ks(u.sender) && y >= d2 ? { sender: u.sender, left: y, kind: "deposit", to: u.sender, at: w } : { sender: u.sender, left: y, kind: "dust", to: null, at: w };
  }), o = s.reduce((u, w) => u + w.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && ks(u.recipient) && u.amount > 0n).sort(Ay), c = i.reduce((u, w) => u + w.amount, 0n), a = o - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, w) => {
    let y = w;
    for (const v of u) {
      if (y <= 0n) break;
      const m = v.left < y ? v.left : y;
      v.left -= m, y -= m;
    }
    return y;
  };
  for (const u of i) {
    const w = d(s.filter((y) => y.to === u.recipient), u.amount);
    w > 0n && d(s, w);
  }
  if (d(s, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, w) => u + w.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const w = `${u.kind}:${u.to ?? ""}`, y = f.get(w);
    y ? (y.amount += u.left, y.newest = Math.max(y.newest, u.at)) : f.set(w, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((u, w) => u.newest - w.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function OL(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = t.find((d) => d.kind === "gift"), s = t.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], c = [], a = o > e;
  return n.forEach((d, f) => {
    if (d.amount <= e) {
      c.push(d);
      return;
    }
    const u = f === n.length - 1 && !a;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - e }) : (r && c.push(r), c.push(...s)), { steps: i, tooSmall: c };
}
function $y(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const vl = 1500n, Dl = [100, 250, 500], DL = (t, e) => BigInt(t) * Mn(e), oa = ["prepared", "signed", "unknown", "pending"], FL = 30 * 6e4, pu = 6e4, ia = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, jL = 3e3, gu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Nd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function RL(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, a = null, d = null, f = !1, u = !1, w = !1, y = null, v = !1, m = "", E = "", O = 0, D, k = null, C, M = [], W, rt = -1 / 0;
  const lt = /* @__PURE__ */ new Set();
  let X = null, b = !1, _ = 0, G = null, U = null, tt = !1, Z = null, zt = !1, _t = null, Dt = !1, P = !1, R = !1, ut = !1, It = !1, kt = 0, Ct = null, de = Promise.resolve();
  const I = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? qr.toString()), V = (x) => !!o && !(o.features ?? []).includes(x), K = (x, $) => `xtrata.ppp.v1.${x}:${$}`, N = "xtrata.ppp.v1.as-main", ot = () => {
    if (t.main()) return;
    const x = t.store.get(N);
    return x && ks(x) ? x : void 0;
  }, it = () => t.main() ?? ot(), Y = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const $ = JSON.parse(t.store.get(K("entries", x)) || "[]");
      return Array.isArray($) ? $ : [];
    } catch {
      return [];
    }
  }, et = (x) => {
    const $ = [x, ...Y(x.address).filter((q) => !(q.txid === x.txid && q.kind === x.kind))].slice(0, 200);
    t.store.set(K("entries", x.address), JSON.stringify($));
  }, st = (x = o == null ? void 0 : o.address) => !!x && t.store.get(K("on", x)) !== "0", Xt = (x) => {
    o != null && o.address && t.store.set(K("on", o.address), x ? "1" : "0");
  }, Vt = () => Y().filter((x) => oa.includes(x.status)), oe = () => J() ? [...Vt(), ...Y(L()).filter((x) => oa.includes(x.status))] : Vt(), xt = () => vt(o == null ? void 0 : o.address), vt = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(t.store.get(K("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, ue = (x, $ = o == null ? void 0 : o.address) => {
    $ && t.store.set(K("deposit", $), JSON.stringify(x));
  };
  let fe = null;
  const an = (x = pu) => {
    const $ = t.now();
    fe = { since: fe && $ < fe.until ? fe.since : $, until: Math.max((fe == null ? void 0 : fe.until) ?? 0, $ + x) };
  }, Ge = () => !!fe && t.now() < fe.until && (i === void 0 || i < wn + Mn(I())), T = () => !!xt() || Ge(), L = () => V("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), J = () => !!(o != null && o.address) && L() !== o.address, at = () => J() ? a && a.for === L() ? a.value : void 0 : i, St = () => V("likeFee") ? nL : eL, Ut = (x) => x !== void 0 && x < wn + St(), re = () => Vt().filter((x) => t.now() - x.created > FL && lt.has(x.txid)), Te = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!it() || r === it() && !e.allowed), se = () => Te() && !(o != null && o.linked), qt = () => {
    const x = it();
    return !se() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, pn = (x) => K("return-to", x), Bn = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const $ = t.store.get(pn(x));
    return $ && ks($) && $ !== x ? $ : void 0;
  }, Kt = (x = o == null ? void 0 : o.address) => X && X.for === x ? X.res : null;
  function He() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = Bn();
    if (x) return { to: x, kind: "chosen" };
    const $ = Kt();
    if ($ != null && $.ok && $.funder) return { to: $.funder, kind: "funder" };
  }
  const cn = (x) => K("gift", x);
  function ve() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((Z == null ? void 0 : Z.for) === x) return Z.info;
    try {
      const $ = JSON.parse(t.store.get(cn(x)) || "null");
      return $ && typeof $.returnTo == "string" && typeof $.treasury == "string" ? $ : null;
    } catch {
      return null;
    }
  }
  const un = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Be = null, We = null, Zn = !1;
  const Wr = (x) => K("award-claim", x), A = (x) => K("award-send", x), z = (x) => {
    try {
      const $ = JSON.parse(t.store.get(A(x)) || "null");
      return $ && typeof $.txid == "string" && t.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  }, nt = (x) => {
    try {
      const $ = JSON.parse(t.store.get(Wr(x)) || "null");
      return $ && typeof $.txid == "string" && t.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  };
  async function F(x = !1) {
    var jt;
    const $ = un();
    if (!$ || !t.awardStatus || Zn) return;
    const q = (Be == null ? void 0 : Be.for) === $ ? Be : null, pt = q == null ? void 0 : q.view.state, Wt = pt === "not-a-player" && ((jt = ve()) == null ? void 0 : jt.drop) === "players", ct = q ? Wt ? 2e4 : pt === "off" || pt === "not-a-player" ? 30 * 6e4 : nt($) || z($) ? 2e4 : pt === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(q && !x && t.now() - q.at < ct)) {
      Zn = !0;
      try {
        const Ht = await t.awardStatus($);
        if (Be = { for: $, view: Ht, at: t.now() }, Ht.state === "claimed" && t.store.set(Wr($), ""), Ht.state === "claimed" && Ht.holds === !1 && t.store.set(A($), ""), Ht.state === "ready" && t.awardName && (We == null ? void 0 : We.for) !== $)
          try {
            We = { for: $, name: await t.awardName($), at: t.now() };
          } catch {
            We = { for: $, name: void 0, at: t.now() };
          }
      } catch {
        Be = { for: $, view: q && q.view.state !== "off" && q.view.state !== "not-a-player" ? { ...q.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        Zn = !1;
      }
    }
  }
  function dt() {
    const x = un();
    if (!x || (Be == null ? void 0 : Be.for) !== x) return null;
    const $ = Be.view;
    if ($.state === "off" || $.state === "not-a-player") return null;
    const q = $.state === "claimed" ? null : nt(x), pt = $.state === "claimed" && $.holds !== !1 ? z(x) : null;
    return { ...$, ...(We == null ? void 0 : We.for) === x ? { name: We.name } : {}, ...q ? { claimTx: q.txid } : {}, ...pt ? { sendTx: pt.txid } : {} };
  }
  async function yt() {
    var Wt;
    const x = o == null ? void 0 : o.address;
    if (!x || !t.giftInfo || !((Wt = e == null ? void 0 : e.gifts) != null && Wt.enabled) || zt) return;
    const $ = (Z == null ? void 0 : Z.for) === x ? Z : null, q = $ ? $.ok ? $.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if ($ && t.now() - $.at < q) return;
    zt = !0;
    const pt = ve();
    try {
      const ct = await t.giftInfo(x);
      Z = { for: x, info: ct, ok: !0, at: t.now() }, t.store.set(cn(x), JSON.stringify(ct));
    } catch {
      Z = { for: x, info: pt, ok: !1, at: t.now() };
    } finally {
      zt = !1;
    }
  }
  const Yt = (x) => x.reduce(($, q) => oa.includes(q.status) ? $ + BigInt(q.amount || "0") + BigInt(q.fee || "0") : $, 0n), Ft = () => Yt(Y());
  function ee() {
    if (i === void 0) return 0;
    if (De()) {
      const $ = at() - Yt(Y(L())) - BigInt(tn.length) * Mn(I());
      return $ > 0n ? Td($, I()) : 0;
    }
    const x = i - Ft() - BigInt(tn.length) * Mn(I());
    return x > 0n ? Td(x, I()) : 0;
  }
  function De() {
    if (!J() || V("rootPlay") || i === void 0 || i >= wn + Mn(I())) return !1;
    const x = at();
    return x !== void 0 && x - Yt(Y(L())) >= wn + Mn(I());
  }
  const he = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Le = "EMPTY — ADD STX TO PLAY";
  function Fe() {
    if (!(e != null && e.here)) return null;
    const x = ($, q) => ({ reason: $, text: q });
    switch (Pn()) {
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
        return T() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", J() ? he : Le);
      case "ready":
        return !st() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : R ? ee() < 1 ? x("out", J() ? he : Le) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Ce = () => {
    var x;
    return !!(o != null && o.address) && J() && !!((x = ve()) != null && x.player);
  };
  function gn() {
    return Ce() ? { locked: !0, known: !0 } : null;
  }
  const xn = 3 * 6e4, Nn = () => !!ve() && !!t.history && !(o != null && o.linked);
  async function Ze() {
    const x = o.address, $ = ve(), { balance: q, nonce: pt } = await t.chain.account(x), Wt = await t.history(x, !0);
    if (!Wt.ok) return null;
    const ct = UL({ self: x, balance: q, inbound: Wt.inbound, outgoing: Wt.outgoing, gift: { sender: $.treasury, payer: $.returnTo } });
    if (!ct.ok) return null;
    const jt = OL(ct.parts, oc);
    return { balance: q, nonce: pt, parts: ct.parts, steps: jt.steps, tooSmall: jt.tooSmall.length };
  }
  const ls = () => Dt ? { state: "unavailable" } : !_t || t.now() - _t.at > xn || i !== void 0 && i !== _t.balance ? { state: "none" } : _t.plan;
  function Pn() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const x = it();
    if (!se()) {
      if (!x) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : qt() ? "wrong-wallet" : o.state === "known" ? "locked" : !se() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > Xs && !o.backedUp ? "over" : i < wn + Mn(I()) ? De() ? "ready" : "fund" : "ready" : "loading";
  }
  const Xa = () => {
    var x, $, q, pt, Wt;
    return {
      step: Pn(),
      busy: d,
      message: m,
      error: E,
      notice: Dr(),
      gate: e,
      main: it(),
      mainConnected: !!t.main(),
      standIn: ot(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: dt(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((ct) => ct === "over" && (o != null && o.backedUp) ? "ok" : ct)(rL(i, I())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Xs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Td(i, I()),
      allowance: i === void 0 ? Xs : Bd(i, BigInt(((x = xt()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: st(),
      entries: Y(),
      depositTxid: (($ = xt()) == null ? void 0 : $.txid) ?? D,
      depositPending: T(),
      arrival: T() ? { since: ((q = xt()) == null ? void 0 : q.at) ?? (fe == null ? void 0 : fe.since) ?? t.now(), graceMs: pu } : null,
      walletOutdated: V("like"),
      canAnother: !!o && !V("another"),
      canForget: !!o && !V("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Z == null ? void 0 : Z.for) === o.address && Z.ok ? !!Z.info : null,
      linkedListening: W && W === it() ? M.map((ct) => ct.listening) : [],
      serverLinked: !!k && C === `${it()}:${o == null ? void 0 : o.address}`,
      stuck: re().length,
      armed: ut,
      queued: tn.length,
      solo: se(),
      returnTo: (pt = He()) == null ? void 0 : pt.to,
      returnToKind: (Wt = He()) == null ? void 0 : Wt.kind,
      funderState: (() => {
        const ct = Kt();
        return ct ? ct.ok ? ct.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const ct = Kt();
        return !!ct && ct.ok && ct.distinct > 1;
      })(),
      walletCannotSolo: se() && V("standalone"),
      walletCannotMulti: V("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((ct) => ct !== it() && ct !== (o == null ? void 0 : o.linked)),
      creditedTo: se() && (o != null && o.address) && (G == null ? void 0 : G.for) === o.address && G.main ? G.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get(K("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (U == null ? void 0 : U.for) === o.address && U.unused,
      gift: (() => {
        const ct = ve();
        return ct ? { player: ct.player, from: ct.from, source: ct.source, amount: ct.amount, ...ct.drop !== void 0 ? { drop: ct.drop } : {} } : null;
      })(),
      giftPlays: ve() ? ee() : 0,
      albumFromMain: De(),
      playCost: Mn(I()),
      giftStop: Fe(),
      albumLock: gn(),
      returnPlan: ls(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: V("slots"),
      likeFunds: (() => {
        var Ht;
        const ct = L();
        if (!ct || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const jt = at();
        return { address: ct, balance: jt, low: Ut(jt), album: J(), pending: !!vt(ct), txid: (Ht = vt(ct)) == null ? void 0 : Ht.txid, main: it() };
      })()
    };
  }, Dr = () => O ? O < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", B = (x, $ = "") => {
    m = x, E = $, t.changed();
  };
  async function Nt(x, $) {
    if (!d) {
      d = x, E = "", t.changed();
      try {
        await $();
      } catch (q) {
        const pt = q instanceof Error ? q.message : String(q);
        E = /Cancelled in the listening wallet/.test(pt) ? "" : pt, E || (m = "Not now. Nothing was signed.", It = !0);
      } finally {
        d = null, await ie(!0);
      }
    }
  }
  const In = () => !!(e != null && e.enabled) && e.here && (se() || !!it() && e.allowed), to = () => In() && !qt(), ri = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", mr = () => {
    if (qt()) throw new Error(ri());
  };
  async function Jn() {
    if (!In()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const lr = (x) => {
    const $ = it();
    return x.request("listening.status", $ ? { main: $ } : void 0);
  };
  async function _s(x = !1) {
    o != null && o.address && (!x && t.now() - c < 3e4 || (i = await t.chain.balance(o.address), c = t.now(), await Fr(x)));
  }
  async function Fr(x = !1) {
    const $ = L();
    if (!(!J() || !$ || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (a == null ? void 0 : a.for) === $ && t.now() - a.at < 3e4))
      try {
        a = { for: $, value: await t.chain.balance($), at: t.now() };
      } catch {
      }
  }
  async function eo(x) {
    if ((W !== x || t.now() - rt >= 6e4) && (M = await t.links(x), W = x, rt = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const $ = `${x}:${o.address}`;
    C === $ && k || (k = M.find((q) => q.listening === o.address) ?? null, C = $);
  }
  async function si() {
    const x = o == null ? void 0 : o.address;
    if (!se() || !x || o != null && o.linked || !t.funder || b || !i || i <= 0n) return;
    const $ = Kt(x);
    if ($ != null && $.ok && $.funder) return;
    const q = $ != null && $.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, _ - 1), 30 * 6e4);
    if (!(X && X.for === x && t.now() - X.at < q)) {
      b = !0;
      try {
        X = { for: x, res: await t.funder(x), at: t.now() };
      } catch {
        X = { for: x, res: { ok: !1 }, at: t.now() };
      } finally {
        b = !1;
      }
      _ = X.res.ok ? 0 : _ + 1;
    }
  }
  async function no() {
    const x = o == null ? void 0 : o.address;
    if (!(!se() || !x || o != null && o.linked || !t.mainOf || tt) && !(G && G.for === x && (G.ok || t.now() - G.at < 6e4))) {
      tt = !0;
      try {
        G = { for: x, main: await t.mainOf(x), ok: !0, at: t.now() };
      } catch {
        G = { for: x, main: null, ok: !1, at: t.now() };
      } finally {
        tt = !1;
      }
    }
  }
  async function Ms() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (U == null ? void 0 : U.for) === x) && t.store.get(K("created", x)) !== "1")
      try {
        U = { for: x, unused: await t.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function Ka() {
    var Wt;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let $, q = !1;
    const pt = /* @__PURE__ */ new Map();
    for (const ct of oe())
      try {
        const jt = await t.chain.transaction(ct.txid);
        if (!jt) {
          if (lt.add(ct.txid), t.now() - ct.created > 15 * 6e4 && !pt.has(ct.address) && pt.set(ct.address, await t.chain.confirmedNonce(ct.address)), $ = pt.get(ct.address), $ !== void 0 && $ > BigInt(ct.nonce)) {
            et({ ...ct, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((ct.status === "unknown" || ct.status === "signed") && ct.raw)
            try {
              await t.chain.broadcast(ct.raw, ct.txid), et({ ...ct, status: "pending" });
            } catch (S) {
              ia(S) && et({ ...ct, status: "failed", note: S.message, raw: void 0 });
            }
          continue;
        }
        lt.delete(ct.txid);
        const Ht = String(jt.tx_status);
        if (Ht === "success" && jt.canonical !== !1 && jt.is_unanchored === !1) {
          if (et({ ...ct, status: "confirmed", confirmedAt: t.now(), actualFee: String(jt.fee_rate ?? ct.fee), raw: void 0 }), q = !0, ct.kind === "like" && (v = !0, ct.status !== "confirmed" && typeof ct.liked == "boolean"))
            try {
              (Wt = t.likeConfirmed) == null || Wt.call(t, ct.song, ct.liked);
            } catch {
            }
        } else Ht.startsWith("abort_") || Ht.startsWith("dropped_") ? et({ ...ct, status: "failed", note: Ht, raw: void 0 }) : ct.status !== "pending" && et({ ...ct, status: "pending" });
      } catch {
      }
    for (const ct of J() ? [x, L()] : [x]) {
      const jt = vt(ct);
      if (jt)
        try {
          const Ht = await t.chain.transaction(jt.txid), S = String((Ht == null ? void 0 : Ht.tx_status) ?? "");
          (S === "success" && Ht.is_unanchored === !1 || S.startsWith("abort_") || S.startsWith("dropped_") || !Ht && t.now() - jt.at > 2 * 36e5) && (ue(null, ct), S === "success" && an(2e4), c = -1 / 0, a = null, /on its way/i.test(m) && (m = ""));
        } catch {
        }
    }
    return q;
  }
  async function ie(x = !1) {
    var $;
    try {
      const q = it();
      if ((x || !e || r !== q || t.now() - n > 3e5) && (e = await t.config(q), n = t.now(), r = q), !e.enabled || !e.here || !se() && (!q || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ut && ro(), t.changed();
        return;
      }
      await Jn(), o = await lr(s), qt() && o.state === "unlocked" && (en(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await lr(s)), q && e.allowed && await eo(q), await _s(x), await si(), await no(), await Ms(), await yt(), await F(), await Ka() && await _s(!0), await Fr(), await Er(), O = 0;
    } catch {
      O++;
    }
    if (Pn() === "locked" ? Ns() : ut && ro(), v) {
      v = !1;
      try {
        ($ = t.likesChanged) == null || $.call(t);
      } catch {
      }
    }
    t.changed(), tn.length && !fs && oo();
  }
  async function Yi(x) {
    const $ = o == null ? void 0 : o.root;
    if (!$ || o != null && o.slot || !(o != null && o.address) || V("slots")) return;
    const q = Number(t.store.get(K("slot", $)));
    if (!(!Number.isSafeInteger(q) || q < 1))
      try {
        const { balance: pt } = await t.chain.account(o.address);
        if (pt >= wn + Mn(I())) return;
        await x.request("listening.openSlot", { slot: q }), o = await lr(x), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function oi(x, $) {
    var ct;
    mr();
    const q = !(o != null && o.address) || st(o.address), pt = o != null && o.linked ? (ct = t.nameOf) == null ? void 0 : ct.call(t, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: q ? Zr() : void 0, anyPasskey: $, ...it() ? { main: it() } : {}, ...pt ? { label: pt } : {} }), o = await lr(x), q && (st(o.address) ? await jr() : await x.request("listening.stop")), await Yi(x), B(q ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const Wt = y;
    y = null, Wt && t.now() - Wt.at < 12e4 && setTimeout(() => void ie(!0).then(() => Os(Wt)), 0);
  }
  function Ns() {
    ut || d || It || kt >= 3 || !s || !(o != null && o.address) || (ut = !0, de = (async () => {
      try {
        await oi(s, !1), kt = 0;
      } catch (x) {
        const $ = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test($) ? Ct || (It = !0, B("Not now. Nothing was signed.")) : /did not answer/.test($) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (kt++, E = $);
      } finally {
        ut = !1;
        const x = Ct;
        Ct = null, x ? await x() : await ie(!0);
      }
    })());
  }
  async function ro(x) {
    ut && (Ct = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await de), x && await x(), t.changed();
  }
  const Zr = () => ({
    fee: I().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: Xs.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function jr() {
    if (!(o != null && o.address)) return !1;
    if (R || (R = await t.tabLock(o.address)), !R)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function us(x, $) {
    const q = o.address, { balance: pt, nonce: Wt } = $ ?? await t.chain.account(q);
    i = pt;
    const ct = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: pt.toString(),
      nonce: Wt.toString(),
      fee: oc.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (ct.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const jt = x.mode === "amount" ? x.amount : x.mode === "all" ? pt - oc : pt - Xs - oc, Ht = ya(ct.raw);
    if (ss(Ht.payload.recipient).value !== x.to || String(Ht.payload.amount) !== ct.amount || jt !== void 0 && ct.amount !== jt.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const S = {
      id: Nd(),
      address: q,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: ct.recipient,
      amount: ct.amount,
      fee: ct.fee,
      nonce: Wt.toString(),
      created: t.now(),
      status: "signed",
      raw: ct.raw,
      txid: ct.txid
    };
    t.validate(S), et(S);
    try {
      await t.chain.broadcast(ct.raw, ct.txid), et({ ...S, status: "pending" });
    } catch (H) {
      throw et({ ...S, status: "unknown", note: H.message }), H;
    }
    return ct;
  }
  const ii = Yu, ai = oc;
  async function qi(x, $, q) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (V("slots") || V("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const pt = o.slot ?? 0;
    if (x === $ || ![x, $].includes(pt) || ![x, $].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const Wt = o.root ?? o.address, ct = x === 0 ? Wt : o.address, jt = $ === 0 ? Wt : o.address, { balance: Ht, nonce: S } = await t.chain.account(ct);
    if (Ht < q + ai + wn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const H = await s.request("listening.signMove", { from: x, to: $, amount: q.toString(), fee: ai.toString(), nonce: S.toString(), balance: Ht.toString() }), Q = ya(H.raw);
    if (H.from !== ct || H.to !== jt || H.amount !== q.toString() || ss(Q.payload.recipient).value !== jt || String(Q.payload.amount) !== q.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const wt = {
      id: Nd(),
      address: ct,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: jt,
      amount: H.amount,
      fee: H.fee,
      nonce: S.toString(),
      created: t.now(),
      status: "signed",
      raw: H.raw,
      txid: H.txid
    };
    t.validate(wt), et(wt);
    try {
      await t.chain.broadcast(H.raw, H.txid), et({ ...wt, status: "pending" });
    } catch (Ne) {
      throw et({ ...wt, status: "unknown", note: Ne.message }), Ne;
    }
    return ue({ txid: H.txid, amount: H.amount, at: t.now() }, jt), jt === Wt && Wt !== o.address ? a = null : c = -1 / 0, H;
  }
  let Qn = !1;
  const ur = /* @__PURE__ */ new Map(), Ps = (x) => K("float", x);
  async function Er() {
    if (Qn || (o == null ? void 0 : o.state) !== "unlocked" || !J() || V("move") || V("rootLike") || !o.address) return;
    const x = o.address;
    if (t.store.get(Ps(x)) === "1") return;
    const $ = ve();
    if (!($ != null && $.player) || $.state !== "arrived") return;
    const q = at();
    if (q === void 0 || i === void 0) return;
    if (!Ut(q)) {
      t.store.set(Ps(x), "1");
      return;
    }
    if (vt(L()) || so() || oe().length || i < ii * 4n + wn + ai) return;
    const pt = ur.get(x);
    if (!(pt && (pt.n >= 3 || t.now() - pt.at < 5 * 6e4))) {
      Qn = !0, ur.set(x, { n: ((pt == null ? void 0 : pt.n) ?? 0) + 1, at: t.now() });
      try {
        await qi(o.slot ?? 0, 0, ii), t.store.set(Ps(x), "1");
      } catch (Wt) {
        console.warn("[radio] likes float not sent yet", Wt);
      } finally {
        Qn = !1;
      }
    }
  }
  async function Jr(x) {
    if (Vt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (V("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const $ = await Ze().catch(() => null);
    if (!$)
      throw _t = null, Dt = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Dt = !1, i = $.balance;
    const q = { balance: $.balance, nonce: $.nonce };
    if (x === "excess") {
      const Ht = $y($.parts) ?? Bn();
      if (!Ht) throw new Error("Choose where to send the excess first.");
      await us({ mode: "excess", to: Ht, linked: !1 }, q), _t = null, B("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const pt = $.steps;
    if (!pt.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!_t && _t.balance === $.balance && t.now() - _t.at <= xn && _t.steps.length === pt.length && _t.steps.every((Ht, S) => Ht.to === pt[S].to && Ht.mode === pt[S].mode && Ht.send === pt[S].send))) {
      _t = {
        at: t.now(),
        balance: $.balance,
        steps: pt,
        parts: $.parts,
        plan: { state: "ready", steps: pt.map((Ht) => ({ to: Ht.to, kind: Ht.kind, send: Ht.send.toString() })), kept: $.tooSmall, excess: $y($.parts) }
      }, B(pt.length > 1 ? `This goes back in ${pt.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const ct = pt[0], jt = ct.to ?? Bn();
    if (!jt) throw new Error("Choose where to send the rest first.");
    if (ct.mode === "amount" && V("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await us({ mode: ct.mode, to: jt, linked: !1, ...ct.mode === "amount" ? { amount: ct.send } : {} }, q), _t = null, pt.length === 1 ? (Xt(!1), B("Returned ✓ Paying is off.")) : B(`Returned ✓ ${pt.length - 1} more ${pt.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function ds() {
    if (!(o != null && o.unproven)) return;
    const x = await Jn();
    await x.request("listening.prove"), o = await lr(x);
  }
  const $r = {
    forceRefresh: () => ie(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!t.main() && !(x !== null && !ks(x))) {
        if (x === ot()) return ie(!0);
        t.store.set(N, x ?? ""), E = "", m = "", i = void 0, c = -1 / 0, a = null, await ie(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => Nt("Check the listening wallet…", async () => {
      const x = await Jn();
      if (V("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Vt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      en(), await x.request("listening.forget"), i = void 0, o = await lr(x), Xt(!1), B("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => Nt("Waiting for your passkey…", async () => {
      const $ = await Jn(), q = !!(x != null && x.another) && !t.main() && !V("another");
      q && (o == null ? void 0 : o.state) === "unlocked" && await $.request("listening.lock"), await $.request("listening.unlock", { mode: "create", terms: Zr(), ...t.main() ? { main: t.main() } : {}, ...x != null && x.quick && !t.main() ? { quick: !0 } : {}, ...q ? { another: !0 } : {} }), o = await lr($), o.address && t.store.set(K("created", o.address), "1"), Xt(!0), B(se() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await jr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Hs = t.now() + Hn;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? an() : fe = null, t.changed();
    },
    giftSent: (x, $) => {
      !(o != null && o.address) || xt() || (ue({ txid: x, amount: $.toString(), at: t.now() }), c = -1 / 0, Z = null, Be && (Be = { ...Be, at: -1 / 0 }), B("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (mr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (V("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Jn()).request("listening.bindSlot", { slot: x, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, $, q, pt) => {
      ue({ txid: q, amount: pt.toString(), at: t.now() }, $), Z = null, await $r.openAlbum(x), B("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => Nt("Opening…", async () => {
      if (mr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (V("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || u || w) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      en(), await s.request("listening.openSlot", { slot: x }), o = await lr(s), i = void 0, c = -1 / 0, _t = null, Dt = !1;
      const $ = o.root;
      $ && x > 0 && t.store.set(K("slot", $), String(x)), B(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const $ = () => Nt("Waiting for your passkey…", async () => oi(await Jn(), x));
      return ut ? x ? V("cancel") ? (B("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : ro(async () => {
        (Pn() === "locked" || Pn() === "intro") && await $();
      }) : de : $();
    },
    link: () => Nt("Sign in your wallet…", async () => {
      mr();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const $ = (await t.links(x)).find((q) => q.listening === o.address);
      if ($)
        await s.request("listening.link", { main: x, issued: $.issued, mainSignature: $.mainSignature });
      else {
        const q = { main: x, listening: o.address, issued: t.now() }, pt = await t.signWithMain(x, QI(q)), Wt = await s.request("listening.link", { main: x, issued: q.issued, mainSignature: pt });
        await t.saveLink({ ...q, mainSignature: pt, listeningSignature: Wt.listeningSignature }), rt = -1 / 0;
      }
      B("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await Nt("One more passkey check…", ds), !(o != null && o.unproven)) : !0,
    deposit: () => Nt("Approve the deposit in your wallet…", async () => {
      mr(), await ds();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (xt()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Ge()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await _s(!0);
      const $ = Bd(i ?? 0n);
      if ($ <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      D = await t.deposit(x, o.address, $), D && ue({ txid: D, amount: $.toString(), at: t.now() }), B("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => Nt("Approve the top-up in your wallet…", async () => {
      mr(), await ds();
      const x = t.main(), $ = L();
      if (!x || !$) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (vt($)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const q = await t.chain.balance($);
      J() ? a = { for: $, value: q, at: t.now() } : (i = q, c = t.now());
      const pt = Bd(q);
      if (pt <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const Wt = await t.deposit(x, $, pt);
      Wt && ue({ txid: Wt, amount: pt.toString(), at: t.now() }, $), B("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => Nt("Adding plays…", async () => {
      if (mr(), !J()) throw new Error("Open the album you want to add plays to first.");
      if (!Dl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const $ = DL(x, I());
      if (f || u || w) throw new Error("Still sending a payment. Try again in a moment.");
      if (oe().length || xt()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await qi(0, o.slot ?? 0, $), B("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => Nt("Confirm in the listening wallet…", async () => {
      if (!to()) throw new Error("Connect your wallet first.");
      await jr(), await s.request("listening.approveSession", Zr()), Xt(!0), B("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => Nt("Clearing…", async () => {
      for (const x of re())
        await t.chain.transaction(x.txid) || et({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      B("Cleared ✓");
    }),
    switchOff: () => Nt("Switching off…", async () => {
      en(), await (s == null ? void 0 : s.request("listening.stop")), Xt(!1), B("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => Nt("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await Jn();
      await x.request("listening.backup"), o = await lr(x), B("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, $) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (V("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Jn()).request("listening.signShelf", { action: x, ...$ ? { release: $ } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, $, q) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (V("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (q.plays && q.plays !== "0" && V("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", t.changed();
      try {
        return await (await Jn()).request("listening.signEdition", { mode: x, content: $, terms: q });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      We = null, await F(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => Nt("Confirm in the listening wallet…", async () => {
      var S, H, Q, wt;
      const $ = un();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (V("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (nt($)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || u || w || oe().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await jr();
      const q = await t.awardNote($, x), { balance: pt, nonce: Wt } = await t.chain.account($);
      if (pt < vl) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const jt = await (await Jn()).request("listening.signAward", {
        cls: q.cls,
        number: q.number,
        plays: q.plays,
        record: q.record,
        signature: q.signature,
        fee: vl.toString(),
        nonce: Wt.toString(),
        balance: pt.toString()
      }), Ht = ya(jt.raw);
      if (jt.hero !== $ || jt.number !== q.number || ((H = (S = Ht.payload) == null ? void 0 : S.functionName) == null ? void 0 : H.content) !== "claim" || ((wt = (Q = Ht.payload) == null ? void 0 : Q.contractName) == null ? void 0 : wt.content) !== vL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(jt.raw, jt.txid), t.store.set(Wr($), JSON.stringify({ txid: jt.txid, at: t.now() })), c = -1 / 0, Be && (Be = { ...Be, at: -1 / 0 }), B("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => Nt("Confirm in the listening wallet…", async () => {
      var H, Q, wt;
      const $ = un(), q = dt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if ((q == null ? void 0 : q.state) !== "claimed" || q.inscription === void 0) throw new Error("There is no record to send yet.");
      if (q.holds === !1) throw new Error("This record has already been sent.");
      if (q.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (z($)) throw new Error("Your record is already on its way.");
      const pt = x.trim();
      if (!ks(pt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (pt === $) throw new Error("That is your player itself. Enter the address to send it to.");
      if (V("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || u || w || oe().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await jr();
      const { balance: Wt, nonce: ct } = await t.chain.account($);
      if (Wt < vl) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const Ht = await (await Jn()).request("listening.signSendRecord", { inscription: q.inscription, recipient: pt, fee: vl.toString(), nonce: ct.toString(), balance: Wt.toString() }), S = ya(Ht.raw);
      if (Ht.from !== $ || Ht.recipient !== pt || Ht.inscription !== q.inscription || ((Q = (H = S.payload) == null ? void 0 : H.functionName) == null ? void 0 : Q.content) !== "transfer" || ss((wt = S.payload.functionArgs) == null ? void 0 : wt[2]).value !== pt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Ht.raw, Ht.txid), t.store.set(A($), JSON.stringify({ txid: Ht.txid, at: t.now() })), c = -1 / 0, Be && (Be = { ...Be, at: -1 / 0 }), B("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => Nt("Locking…", async () => {
      en(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, B("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const $ = String(x ?? "").trim();
      if (!(o != null && o.address)) return B("", "Unlock the listening wallet first.");
      if (!ks($)) return B("", "Enter a standard mainnet address (it starts with SP).");
      if ($ === o.address) return B("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(pn(o.address), $), B("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(pn(o.address), ""), t.changed();
    },
    returnFunds: (x) => Nt("Check the return in the listening wallet…", async () => {
      if (!to()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (Nn()) return Jr(x);
      const $ = He();
      if (!$) throw new Error(se() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if ($.kind !== "linked" && V("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Vt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await us({ mode: x, to: $.to, linked: $.kind === "linked" }), x === "all" && Xt(!1), B(x === "all" ? $.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, tn = [], Wi = 10, Hn = 30 * 6e4;
  let fs = !1, Hs = 0;
  const Zi = (x) => t.now() < Hs && (x === "intro" || x === "locked" || x === "link" || x === "fund" && T()), so = () => f || !!d || u || w, en = () => {
    tn.length && (tn.length = 0, t.changed());
  };
  async function ci(x) {
    if (!tn.some(($) => $.id === x.id) && !Y().some(($) => $.id === x.id) && (tn.push({ ...x, at: t.now() }), tn.length > Wi && tn.shift()), so() || Vt().length) {
      const $ = tn.length;
      m = `Queued ${$ === 1 ? "this song" : $ + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await oo();
  }
  async function oo() {
    if (!fs) {
      fs = !0;
      try {
        for (; tn.length; ) {
          for (; tn.length && t.now() - tn[0].at > Hn; ) tn.shift();
          if (!tn.length || so() || await Ya(tn[0]) === "wait") return;
          tn.shift();
        }
      } finally {
        fs = !1, t.changed();
      }
    }
  }
  async function Ya(x) {
    var $;
    f = !0;
    try {
      await ie();
      const q = Pn();
      if (q === "loading" || Zi(q)) return "wait";
      if (q !== "ready" || !st() || !(o != null && o.session) || o.session.playsLeft < 1 || !R) return "done";
      const pt = De();
      if (pt ? Y(L()).some((wt) => oa.includes(wt.status)) : Vt().length) return "wait";
      P || (await t.chain.verify(), P = !0);
      const Wt = pt ? L() : o.address, { balance: ct, nonce: jt } = await t.chain.account(Wt);
      pt ? a = { for: Wt, value: ct, at: t.now() } : (i = ct, c = t.now());
      const Ht = await t.chain.owner(Md, x.song);
      if (Ht === Wt || Ht === o.address || Ht === it()) return "done";
      const S = await s.request("listening.signPlay", {
        core: Md,
        song: x.song,
        receipt: x.id,
        fee: I().toString(),
        nonce: jt.toString(),
        balance: ct.toString(),
        ...pt ? { from: "root" } : {}
      }), H = {
        id: x.id,
        address: Wt,
        kind: "play",
        core: Md,
        song: x.song,
        recipient: Ht,
        amount: "50",
        fee: I().toString(),
        nonce: jt.toString(),
        created: t.now(),
        status: "signed",
        raw: S.raw,
        txid: S.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(H), et(H);
      const Q = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await t.chain.broadcast(S.raw, S.txid), et({ ...H, status: "pending" }), m = `♪ Paid ${Q}${pt ? " from your main credits" : ""}`, E = "";
      } catch (wt) {
        et({ ...H, status: ia(wt) ? "failed" : "unknown", note: wt.message, ...ia(wt) ? { raw: void 0 } : {} }), E = wt.message;
      }
      return o = await lr(s), "done";
    } catch (q) {
      const pt = q instanceof Error ? q.message : "payment unavailable";
      return ($ = ve()) != null && $.player ? (m = "Payment is taking a moment: " + pt, "wait") : (m = "This song played free: " + pt, "done");
    } finally {
      f = !1, t.changed();
    }
  }
  function Us(x) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Pn()) || V("like") ? !1 : (Os(x), !0);
  }
  async function Os(x) {
    const $ = x.title ? `“${x.title}”` : `song #${x.song}`, q = (ln) => {
      var tr;
      E = ln, m = "";
      try {
        (tr = t.likeFailed) == null || tr.call(t, x.song);
      } catch {
      }
      t.changed();
    }, pt = J(), Wt = Pn(), ct = it(), jt = pt && (Wt === "fund" || Wt === "over") ? "ready" : Wt, Ht = se() ? L() : ct;
    if (jt === "locked") {
      y = { ...x, at: t.now() }, B(`Unlock to like ${$}. It sends straight after.`);
      return;
    }
    if (jt === "wrong-wallet") return q(ri());
    if (jt === "link") return q("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (se() && V("standalone")) return q("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (jt === "fund") return q("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (jt === "over") return q("Return the excess first: the listening wallet holds more than 1 STX.");
    if (pt) {
      await Fr(!0);
      const ln = at();
      if (Ut(ln))
        return t.changed(), q(gu);
    }
    if (jt !== "ready" || !Ht) return q("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return q("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!R) return q("Pay-per-play is running in another tab. Like from that tab.");
    const S = Y(L()).find((ln) => ln.kind === "like" && ln.song === x.song);
    if (S && oa.includes(S.status))
      return q(`Your last like for ${$} is still on its way. It can change again once it confirms.`);
    if (u) return q("One like at a time: your last one is still being sent.");
    if ((S == null ? void 0 : S.status) === "confirmed" && t.now() - (S.confirmedAt ?? 0) < jL)
      return q(`Your like for ${$} has only just confirmed. Try again in a moment.`);
    let H;
    w = !0;
    try {
      H = t.likeState ? (await t.likeState(Ht, x.song)).by : x.likedBy ?? [];
    } catch {
      H = x.likedBy;
    } finally {
      w = !1;
    }
    if (!H) return q(`Could not check ${$} right now. Try the heart again.`);
    const Q = L(), Ne = ((S == null ? void 0 : S.status) === "confirmed" && typeof S.liked == "boolean" && t.now() - (S.confirmedAt ?? S.created) < 5 * 6e4 ? S.liked : void 0) ?? H.includes(Q);
    if (!Ne && H.some((ln) => ln !== Q)) return q(se() ? `${$} was liked from another wallet of yours. Unlike it there.` : `${$} was liked from your main wallet${H.includes(ct) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await io({ song: x.song, liked: !Ne, title: x.title, artist: x.artist });
  }
  async function io(x) {
    var pt, Wt, ct;
    if (u) {
      B("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const $ = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, q = t.wait ?? ((jt) => new Promise((Ht) => setTimeout(Ht, jt)));
    try {
      B(`${x.liked ? "Liking" : "Unliking"} ${$}…`);
      const jt = t.now() + 12e4;
      for (; f || (J() ? Y(L()).some((Ne) => oa.includes(Ne.status)) : Vt().length); ) {
        if (t.now() > jt) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await q(5e3), await ie(!0);
      }
      if (!J() && Pn() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const Ht = L(), { balance: S, nonce: H } = await t.chain.account(Ht);
      if (J() ? a = { for: Ht, value: S, at: t.now() } : (i = S, c = t.now()), Ut(S)) throw new Error(gu);
      const Q = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: St().toString(),
        nonce: H.toString(),
        balance: S.toString()
      }), wt = {
        id: Nd(),
        address: Ht,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: St().toString(),
        nonce: H.toString(),
        created: t.now(),
        status: "signed",
        raw: Q.raw,
        txid: Q.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(wt), et(wt);
      try {
        await t.chain.broadcast(Q.raw, Q.txid), et({ ...wt, status: "pending" }), m = `${x.liked ? "♥ Liked" : "Unliked"} ${$}`, E = "";
        try {
          (pt = t.likeSent) == null || pt.call(t, x.song, x.liked);
        } catch {
        }
      } catch (Ne) {
        if (et({ ...wt, status: ia(Ne) ? "failed" : "unknown", note: Ne.message, ...ia(Ne) ? { raw: void 0 } : {} }), E = Ne.message, ia(Ne)) try {
          (Wt = t.likeFailed) == null || Wt.call(t, x.song);
        } catch {
        }
      }
      o = await lr(s);
    } catch (jt) {
      E = "Like not sent: " + (jt instanceof Error ? jt.message : "the listening wallet is unavailable");
      try {
        (ct = t.likeFailed) == null || ct.call(t, x.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), oo();
    }
  }
  return { snapshot: Xa, refresh: ie, onListened: ci, heart: Us, toggleLike: Os, ...$r };
}
const f2 = ["Connect", "Passkey", "Link & fund", "Listen"], h2 = ["Passkey", "Add 1 STX", "Listen"], ih = (t) => t ? h2 : f2;
function zL(t) {
  if (t.solo) return VL(t);
  const e = f2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function VL(t) {
  const e = h2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function GL(t, e) {
  return !e || e.at >= ih(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const XL = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function KL(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !XL(r.id)));
}
const YL = {}, qL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, WL = (t) => {
  const e = YL;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, ZL = (t) => `/hiro/${t}`, JL = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, QL = (t) => {
  const e = WL(t);
  if (e)
    return [JL(e)];
  const n = qL[t];
  return typeof window < "u" ? [`${window.location.origin}${ZL(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, tC = {}, Iy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, eC = "xtrata.log.enabled", nC = "xtrata.log.level", rC = "xtrata.log.tags", sC = "xtrata.log.dedupe", kl = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, oC = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, iC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, aC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, cC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, lC = () => {
  const t = tC ?? {}, e = kl(eC) ?? t.VITE_LOG_ENABLED, n = kl(nC) ?? t.VITE_LOG_LEVEL, r = kl(rC) ?? t.VITE_LOG_TAGS, s = kl(sC) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: oC(e),
    level: iC(n) ?? "warn",
    tags: cC(r),
    dedupe: aC(s)
  };
}, uC = (t, e, n) => !t.enabled || Iy[n] < Iy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), dC = (t, e, n, r) => {
  const s = lC();
  if (!uC(s, e, t) || hC(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, fC = /* @__PURE__ */ new Set();
let Ly = null;
const hC = (t, e, n, r, s) => (Ly !== t && (fC.clear(), Ly = t), !1), pC = (t, e, n) => dC("debug", t, e, n), gC = {}, yC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, wC = (t) => {
  const e = gC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : yC[t];
}, mC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, bC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return mC.test(n) ? n : null;
}, xC = (t) => t.replace(/\/+$/, ""), SC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), Cy = (t) => {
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
}, aa = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, vC = (t) => {
  var a, d;
  let e;
  try {
    e = ss(O6(t));
  } catch {
    return null;
  }
  const n = aa(e);
  if (!n || n.success === !1)
    return null;
  const r = aa(n.value), s = aa(r == null ? void 0 : r.value), o = aa(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = Cy((a = aa(o.name)) == null ? void 0 : a.value), c = Cy((d = aa(o.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : bC(`${i}.${c}`);
}, kC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${xC(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [U1(m1(t.address))]
    }),
    signal: t.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : vC(o.result);
}, AC = async (t) => {
  const e = t.address.trim();
  if (!ba(e))
    return null;
  const n = wC(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of QL(t.network))
    try {
      return await kC({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return pC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: SC(r)
  }), null;
};
function EC(t, e, n = {}) {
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
const Ty = Object.freeze({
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
}), By = Object.freeze({ 139: "melophonic" });
function _y(t, e = "") {
  const n = String(t);
  return Object.hasOwn(Ty, n) ? Ty[n] : Object.hasOwn(By, n) ? By[n] : e;
}
const My = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Ny(t, e = "") {
  return Object.hasOwn(My, String(t)) ? My[String(t)] : e;
}
const fc = oL, $C = "Create a prefunded Xtrata radio gift batch", IC = (t) => ({
  domain: kr({ name: je(Ep), version: je("1"), "chain-id": Fn(1) }),
  message: kr({
    purpose: je($C),
    creator: je(t.creator),
    count: Fn(t.count),
    amount: Fn(BigInt(t.amount)),
    label: je(t.label),
    issued: Fn(t.issued),
    ...t.player ? { player: je(t.player) } : {}
  })
}), p2 = (t, e, n = qr) => wn + BigInt(t) * Mn(n) + (e ? Yu : 0n), LC = (t, e = qr) => Number((Ap - wn - (t ? Yu : 0n)) / Mn(e)), g2 = (t, e) => BigInt(t) * (e + fu);
function CC(t, e, n, r = qr) {
  const s = n ? Yu : 0n, o = e > wn + s ? e - wn - s : 0n, i = Number(o / Mn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * du,
    fees: BigInt(i) * r,
    reserve: wn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: fu,
    perCopy: e + fu,
    total: g2(t, e)
  };
}
const TC = (t) => t >= e2 && t <= Ap, BC = 90, Py = [30, 90], _C = "Extend my prefunded Xtrata radio gift batches; no spending permission", MC = (t) => ({
  domain: kr({ name: je(Ep), version: je("1"), "chain-id": Fn(1) }),
  message: kr({ purpose: je(_C), creator: je(t.creator), batch: je(t.batch), days: Fn(t.days), issued: Fn(t.issued) })
}), vc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Al = (t) => typeof t == "string" && vc.some((e) => e.id === t), vi = (t) => vc.find((e) => e.id === t), NC = (t) => vc.find((e) => t >= e.min) ?? vc[vc.length - 1];
function PC(t, e = qr) {
  return NC(t <= wn ? 0 : Number((t - wn) / Mn(e)));
}
const y2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], HC = "1000 Players";
function $p(t = fc) {
  const e = [];
  for (const n of y2) {
    const r = p2(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${HC} ${String(i).padStart(2, "0")}`, amount: r, deposit: g2(o, r) });
    }
  }
  return e;
}
const Ip = (t = $p()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: y2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), UC = 23 * 36e5, Hy = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function OC(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < UC ? "unpaid" : "todo";
}
function DC(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: OC(a, n) })).filter((a) => a.state !== "todo").sort((a, d) => Hy(d.state) - Hy(a.state) || d.b.at - a.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Uy(t, e, n = $p()) {
  var d;
  const r = n.map((f) => DC(f, t, e)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], c = Ip(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = o && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: a, codes: a ? i : [], problems: s };
}
function FC(t, e = $p()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Ip(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const f = (u = n.tiers) == null ? void 0 : u.find((w) => w.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${vi(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), a = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Oy = 1800, Pd = /* @__PURE__ */ new Map();
async function w2(t) {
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
function jC(t, e, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = t, (() => {
    const c = Pd.get(t), a = !!c && c.until > Date.now();
    o.textContent = a ? c.label : e, o.classList.toggle("is-done", a && c.ok), o.classList.toggle("is-failed", a && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      Pd.set(t, { ...c, until: Date.now() + Oy });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === t && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Pd.delete(t), s();
      }, Oy + 50);
    }
  }, o;
}
const Mr = (t, e, n, r, s) => jC(t, e, async () => await w2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function yu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const di = "xtrata.radio.gift.incoming.v1", Dy = (t) => "xtrata.radio.gift.mine.v1:" + t, Fy = (t) => "xtrata.radio.gift.batches.v1:" + t, $t = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Sn = (t, e, n = "") => {
  const r = $t("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, ac = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, Sr = (t) => es(t).replace(/\.?0+$/, "");
function RC(t) {
  let e = null;
  const n = (A) => [5e3, 1e4, 2e4, 3e4][A] ?? 6e4, r = (() => {
    try {
      const A = new URL(location.href), z = new URLSearchParams(A.hash.slice(1)).get("gift") ?? A.searchParams.get("gift");
      return z !== null && (A.searchParams.delete("gift"), history.replaceState(null, "", A.pathname + (A.search || ""))), xy(z) ? z : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const A = JSON.parse(t.store.get(di) || "null");
      return xy(A == null ? void 0 : A.code) ? A.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(di, JSON.stringify({ code: o, at: t.now() }));
    let A = 0;
    const z = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (nt) => {
      const F = await nt.json().catch(() => ({}));
      if (nt.status === 404) {
        t.store.set(di, null), e = { ...e, error: (F == null ? void 0 : F.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!nt.ok) throw new Error("busy");
      const dt = F;
      e = { ...e, view: dt, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(dt.status) && t.store.set(di, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void z(), n(A++)));
    });
    z();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const A = e == null ? void 0 : e.view;
    return !(A != null && A.player) || !i() ? null : { player: A.player, from: u(A), plays: ic(BigInt(A.amount)) };
  }, a = () => {
    const A = e == null ? void 0 : e.view;
    return !A || A.player || !i() ? null : { plays: ic(BigInt(A.amount)), from: A.from ? t.who(A.from) : null };
  }, d = () => {
    const A = e == null ? void 0 : e.code;
    if (!A) return [];
    const z = `${location.origin}${location.pathname}#gift=${A}`;
    return [Mr("gift-pass-on", "Copy the link to pass on", () => z, "primary", t.changed)];
  }, f = () => {
    e = null, t.store.set(di, null), t.changed();
  }, u = (A) => A.from ? t.who(A.from) : A.label ? `Xtrata Radio · ${A.label}` : "Xtrata Radio";
  let w = {};
  const y = (A) => {
    if (w.box) return w.box;
    const z = $t("div", "", "ppp-gift-check");
    w.box = z;
    const nt = () => {
      const F = window.turnstile;
      !F || w.rendered || (w.rendered = !0, F.render(z, { sitekey: A, callback: (dt) => {
        w.token = dt, t.changed();
      }, "expired-callback": () => {
        w.token = void 0;
      } }));
    };
    if (window.turnstile) nt();
    else {
      const F = document.createElement("script");
      F.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", F.async = !0, F.onload = nt, document.head.append(F);
    }
    return z;
  }, v = (A) => {
    queueMicrotask(() => void A());
  };
  let m;
  async function E(A) {
    var F, dt, yt, Yt, Ft, ee, De, he, Le;
    if (!e || e.claiming || !A.listening) return;
    const z = !!((F = e.view) != null && F.player);
    if (z && !A.root) return;
    e.claiming = !0, e.error = void 0, (dt = t.claiming) == null || dt.call(t, !0), t.changed();
    const nt = async (Fe) => {
      const Ce = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: w.token, ...Fe })
      });
      return { res: Ce, r: await Ce.json().catch(() => ({})) };
    };
    try {
      let Fe = 0, Ce = A.listening, gn;
      if (z) {
        const Ze = Number((yt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(A.root))) == null ? void 0 : yt.next);
        if (!Number.isSafeInteger(Ze) || Ze < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Fe = Ze;
        for (let ls = 0; ; ls++) {
          const Pn = await t.album.bind(Fe);
          if (Ce = Pn.address, gn = await nt({ wallet: Ce, binding: Pn }), gn.res.status === 409 && /just taken/.test(((Yt = gn.r) == null ? void 0 : Yt.error) || "") && ls < 5) {
            Fe += 1;
            continue;
          }
          break;
        }
      } else gn = await nt({ wallet: Ce });
      const { res: xn, r: Nn } = gn;
      if (xn.status === 503 && /sending another gift/.test((Nn == null ? void 0 : Nn.error) || "")) {
        e.waiting = !0, (Ft = t.claiming) == null || Ft.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!xn.ok) {
        const Ze = String((Nn == null ? void 0 : Nn.error) || "");
        if (xn.status === 404 || xn.status === 410 || xn.status === 409 && /already had a gift|brand-new|already have this album/.test(Ze))
          throw t.store.set(di, null), new Error(Ze || "This gift cannot be opened.");
        if (xn.status === 429 || xn.status === 403 || xn.status === 400 && !/wallet number/i.test(Ze)) throw new Error(Ze || `Could not open the gift (${xn.status}).`);
        const Pn = /topping up/.test(Ze) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(Ze) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(Ze) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Pn), { retry: !0, slow: /topping up|not paid for yet/.test(Ze) });
      }
      e.done = !0, t.store.set(di, null), z ? await t.album.arrived(Fe, Ce, Nn.txid, BigInt(Nn.amount)) : t.giftSent(Nn.txid, BigInt(Nn.amount));
    } catch (Fe) {
      const Ce = Fe, gn = Ce.name === "TypeError" || Ce.name === "AbortError" || Ce.name === "TimeoutError" || /wallet number/i.test(Ce.message);
      if (Ce.retry || gn) {
        const xn = e.tries ?? 0;
        e.tries = xn + 1, e.retry = { text: Ce.retry ? Ce.message : "Still sending your gift… the network is slow, trying again." }, (ee = t.claiming) == null || ee.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, Ce.slow ? 6e4 : n(xn));
      } else
        e.error = Ce.message, (De = t.claiming) == null || De.call(t, !1);
      w.token = void 0;
      try {
        (Le = (he = window.turnstile) == null ? void 0 : he.reset) == null || Le.call(he, w.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let O = null;
  function D(A) {
    if (!A.listening || !A.depositPending || A.step !== "fund")
      return O = null, [];
    if (!O || O.wallet !== A.listening || t.now() - O.at > 3e4) {
      const nt = A.listening;
      O = { ...(O == null ? void 0 : O.wallet) === nt ? O : {}, wallet: nt, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(nt)).then((F) => {
        var dt, yt;
        (O == null ? void 0 : O.wallet) === nt && (O.state = (dt = F == null ? void 0 : F.gift) == null ? void 0 : dt.state, O.problem = ((yt = F == null ? void 0 : F.gift) == null ? void 0 : yt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(O.state === "sending" && O.problem)) return [];
    const z = $t("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return z.title = `Network reply: ${O.problem}`, [z];
  }
  function k(A, z, nt = !1) {
    var ee, De;
    const F = z.player, dt = BigInt(z.amount), yt = nt ? [] : [$t("p", `🎁 ${u(z)} sent you “${F.title}”${F.subtitle ? ` by ${F.subtitle}` : ""}: ${Yr(F).length} ${Yr(F).length === 1 ? "song" : "songs"} and ${ic(dt).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!A.root && ["fund", "ready", "over", "link"].includes(A.step))) {
      if (nt) return yt;
      if (yt.push($t("p", A.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : A.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), A.step === "intro") {
        const he = document.createElement("details");
        he.className = "ppp-how";
        const Le = document.createElement("summary");
        Le.textContent = "How does this work?", he.append(Le, $t("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), yt.push(he);
      }
      return yt;
    }
    if (A.walletCannotAlbums)
      return yt.push($t("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), yt;
    const Ft = (De = (ee = A.gate) == null ? void 0 : ee.gifts) == null ? void 0 : De.turnstileSiteKey;
    return Ft && !w.token ? yt.push($t("p", "One quick check and it is yours:", "ppp-mute"), y(Ft)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(A)), yt.push(...C(A, "Sending your album…")), yt;
  }
  function C(A, z) {
    const nt = [];
    return e.claiming || e.waiting ? nt.push($t("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : z, "ppp-cyan")) : e.retry && nt.push($t("p", e.retry.text, "ppp-warn"), Sn("Try now", () => {
      clearTimeout(m), e.retry = void 0, E(A);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? nt.push($t("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")) : e.error && nt.push($t("p", e.error, "ppp-bad"), Sn("Try again", () => {
      e.error = void 0, E(A);
    })), nt;
  }
  const M = (A) => {
    var z;
    return !!e && !e.done && !e.error && i() && !!A.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !A.linked && !A.creditedTo && (A.createdHere || A.brandNew || !!((z = e.view) != null && z.player)) && (A.balance ?? 0n) === 0n && !A.entries.length);
  };
  function W(A, z = {}) {
    var Ce, gn, xn, Nn;
    const nt = D(A);
    if (!e || ["off", "elsewhere"].includes(A.step)) return nt;
    const F = e.view;
    if (e.error && !F) return [$t("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!F) return [$t("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return nt;
    if (F.status === "claimed" || F.status === "claiming") return [$t("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(F.status)) return [$t("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (F.status === "pending-deposit") return [$t("p", `🎁 ${u(F)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (F.player) return [...k(A, F, !!z.bare), ...nt];
    const dt = !!A.listening && (!(A.createdHere || A.brandNew) || !!A.linked || !!A.creditedTo || (A.balance ?? 0n) > 0n || A.entries.length > 0), yt = dt ? ((Ce = t.claimNew) == null ? void 0 : Ce.call(t, A)) ?? null : null, Yt = yt ? ((gn = t.replaceOld) == null ? void 0 : gn.call(t, A)) ?? null : null;
    if (yt && Yt)
      return [
        $t("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Sn("Replace my old player", Yt, "primary"),
        Sn("Keep both players", yt, "quiet"),
        Sn("Not now", f, "quiet")
      ];
    if (yt)
      return [
        $t("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Sn("Claim it as a new player", yt, "primary"),
        Sn("Not now", f, "quiet")
      ];
    if (dt)
      return [$t("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")];
    const Ft = BigInt(F.amount), ee = ic(Ft).toLocaleString(), De = $t(
      "p",
      `🎁 ${u(F)} sent you ${Sr(Ft)} STX of on-chain music: about ${ee} paid plays.`,
      "ppp-gift"
    ), he = z.bare ? [] : [De], Le = !!A.listening && (A.createdHere || A.brandNew) && !A.linked && !A.creditedTo && A.step === "fund" && (A.balance ?? 1n) === 0n && !A.depositPending && !A.entries.length, Fe = (Nn = (xn = A.gate) == null ? void 0 : xn.gifts) == null ? void 0 : Nn.turnstileSiteKey;
    return Le ? (Fe && !w.token ? he.push($t("p", "One quick check and it is yours:", "ppp-mute"), y(Fe)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => E(A)), he.push(...C(A, "Sending your gift…"))) : A.step === "intro" ? z.bare || he.push($t("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : A.listening && A.linked ? he.push($t("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")) : A.listening && (A.balance ?? 0n) > 0n && he.push($t("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")), he;
  }
  async function rt(A, z, nt) {
    var F;
    try {
      const dt = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(A));
      if ((F = dt == null ? void 0 : dt.gift) != null && F.returnTo) return { ok: !0, funder: dt.gift.returnTo, txId: dt.gift.txid ?? void 0, amount: dt.gift.amount, distinct: 1 };
    } catch {
      if (nt) return { ok: !1 };
    }
    return z();
  }
  const lt = $t("div", "", "ppp-gift-fold");
  let X = 250000n, b = "", _ = "";
  const G = (A) => {
    try {
      const z = JSON.parse(t.store.get(Dy(A)) || "[]");
      return Array.isArray(z) ? z : [];
    } catch {
      return [];
    }
  }, U = (A, z) => t.store.set(Dy(A), JSON.stringify(z.slice(0, 50)));
  async function tt(A) {
    const z = G(A);
    for (const nt of z)
      if (!(nt.view && ["claimed", "refunded", "expired"].includes(nt.view.status)))
        try {
          nt.view = !nt.view || nt.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: nt.id, ...nt.txid ? { txid: nt.txid } : {} }) }) : await t.json("/radio/gift?id=" + nt.id), nt.error = void 0;
        } catch (F) {
          nt.error = F.message;
        }
    U(A, z), t.changed();
  }
  async function Z(A) {
    if (b) return;
    b = "Starting your gift…", _ = "", t.changed();
    let z = null;
    try {
      z = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: A, amount: X.toString() }) });
      const nt = G(A);
      nt.unshift({ id: z.id, code: z.code, amount: X.toString(), at: t.now() }), U(A, nt), b = "Approve the gift in your wallet…", t.changed();
      const F = await t.pay(A, z.depositTo, BigInt(z.deposit), z.memo), dt = G(A), yt = dt.find((Yt) => Yt.id === z.id);
      yt && (yt.txid = F, yt.view = { status: "pending-deposit", amount: X.toString(), source: "friend", from: A, label: "", expires: 0 }), U(A, dt), _ = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", tt(A);
    } catch (nt) {
      _ = nt.message || "Not sent.";
    } finally {
      b = "", t.changed();
    }
  }
  const zt = (A) => "xtrata.radio.gift.players.v1:" + A, _t = (A) => {
    try {
      const z = JSON.parse(t.store.get(zt(A)) || "[]");
      return Array.isArray(z) ? z.filter((nt) => nt && /^[0-9a-f]{16}$/.test(nt.id)) : [];
    } catch {
      return [];
    }
  };
  async function Dt(A, z) {
    var nt;
    if (!b) {
      b = "Checking the player…", _ = "", t.changed();
      try {
        const F = z.tracks.split(/[\s,]+/).filter(Boolean).map((he) => Number(he.replace(/^#/, ""))), dt = (z.explicit ?? "").split(/[\s,]+/).map((he) => he.replace(/^#/, "")).filter(Boolean).map(Number), yt = n2({ title: z.title.trim(), subtitle: z.subtitle.trim(), tracks: F, cover: (nt = z.cover) != null && nt.trim() ? Number(z.cover.trim().replace(/^#/, "")) : null, ...dt.length ? { explicit: dt } : {} });
        b = "Sign in your wallet…", t.changed();
        const Yt = { admin: A, hash: r2(yt), issued: t.now() }, Ft = await t.sign(A, cL(Yt));
        b = "Making the player…", t.changed();
        const ee = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: yt, request: Yt, signature: Ft }) }), De = _t(A).filter((he) => he.id !== ee.id);
        De.unshift({ id: ee.id, title: ee.title, tracks: ee.tracks }), t.store.set(zt(A), JSON.stringify(De.slice(0, 30))), _ = `${ee.existing ? "That player already exists" : "Player made"} ✓ “${ee.title}” · ${ee.tracks} songs. Pick it below for a batch.`;
      } catch (F) {
        _ = F.message || "Not made.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const P = (A, z) => sL(A || location.origin + "/radio.html", z), R = (A) => {
    try {
      const z = JSON.parse(t.store.get(Fy(A)) || "[]");
      return Array.isArray(z) ? z.filter((nt) => nt && /^[0-9a-f]{16}$/.test(nt.id) && Array.isArray(nt.codes)) : [];
    } catch {
      return [];
    }
  }, ut = (A, z) => t.store.set(Fy(A), JSON.stringify([...z.filter((nt) => nt.codes.length), ...z.filter((nt) => !nt.codes.length)].slice(0, 80))), It = (A) => !!A.view && A.view.status === "live" && A.view.copies.waiting + A.view.copies.claiming + A.view.copies.refunding === 0, kt = (A, z) => t.json(A, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(z) });
  let Ct = 0;
  async function de(A) {
    const z = R(A);
    for (const F of z)
      if (!It(F))
        try {
          F.view = !F.view || F.view.status === "pending-deposit" ? await kt("/radio/gift/batch/confirm", { id: F.id, ...F.txid ? { txid: F.txid } : {} }) : await t.json("/radio/gift/batch?id=" + F.id), F.error = void 0;
        } catch (dt) {
          F.error = dt.message;
        }
    try {
      const F = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(A));
      for (const dt of (F == null ? void 0 : F.batches) ?? []) {
        const yt = z.find((Yt) => Yt.id === dt.id);
        if (yt) {
          yt.error || (yt.view = dt);
          continue;
        }
        z.push({ id: dt.id, codes: [], count: dt.count, amount: dt.amount, label: dt.label, player: dt.player, depositTo: "", deposit: dt.deposit, memo: dt.memo, at: 0, view: dt });
      }
    } catch {
    }
    const nt = /* @__PURE__ */ new Map();
    for (const F of R(A)) (!nt.has(F.id) || F.codes.length > nt.get(F.id).codes.length) && nt.set(F.id, F);
    for (const F of z) {
      const dt = nt.get(F.id);
      dt ? nt.set(F.id, { ...dt, view: F.view ?? dt.view, error: F.error, txid: dt.txid ?? F.txid, codes: dt.codes.length >= F.codes.length ? dt.codes : F.codes, depositTo: dt.depositTo || F.depositTo }) : nt.set(F.id, F);
    }
    ut(A, [...nt.values()]), t.changed();
  }
  async function I(A, z) {
    const nt = R(A).find((F) => F.id === z);
    if (!(!nt || !nt.depositTo || b)) {
      b = "Approve the payment in your wallet…", _ = "", t.changed();
      try {
        const F = await t.pay(A, nt.depositTo, BigInt(nt.deposit), nt.memo), dt = R(A), yt = dt.find((Yt) => Yt.id === z);
        yt && (yt.txid = F), ut(A, dt), _ = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", de(A);
      } catch (F) {
        _ = `${/cancel/i.test(F.message) ? "Payment cancelled." : F.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", t.changed();
      }
    }
  }
  async function V(A, z, nt, F) {
    if (b) return;
    if (!z.ok) {
      _ = z.reason, t.changed();
      return;
    }
    b = "Sign in your wallet…", _ = "", t.changed();
    let dt = null;
    try {
      const yt = { creator: A, count: z.count, amount: z.amount.toString(), label: nt, issued: t.now(), ...F ? { player: F } : {} }, Yt = await t.sign(A, IC(yt));
      b = "Making your links…", t.changed(), dt = await kt("/radio/gift/batch", { request: yt, signature: Yt });
      const Ft = R(A);
      Ft.unshift({ id: dt.id, codes: dt.codes, count: z.count, amount: dt.amount, label: nt, player: F ?? null, depositTo: dt.depositTo, deposit: dt.deposit, memo: dt.memo, at: t.now() }), ut(A, Ft);
    } catch (yt) {
      _ = yt.message || "Not made.", b = "", t.changed();
      return;
    }
    b = "", t.changed(), await I(A, dt.id);
  }
  async function K(A, z, nt) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", _ = "", t.changed();
      try {
        const F = { creator: A, batch: z, days: nt, issued: t.now() }, dt = await t.sign(A, MC(F));
        b = "Extending…", t.changed();
        const yt = await kt("/radio/gift/batch/extend", { request: F, signature: dt }), Yt = R(A);
        for (const Ft of (yt == null ? void 0 : yt.batches) ?? []) {
          const ee = Yt.find((De) => De.id === Ft.id);
          ee && (ee.view = Ft, ee.error = void 0);
        }
        ut(A, Yt), _ = yt != null && yt.extended ? `Extended ✓ ${yt.extended === 1 ? "That batch has" : `${yt.extended} batches have`} ${nt} more days.` : "There was nothing live to extend.";
      } catch (F) {
        _ = /cancel/i.test(F.message || "") ? "Cancelled. Nothing changed." : F.message || "Not extended.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const N = (A) => Math.max(0, Math.ceil((A - t.now()) / 864e5));
  function ot(A, z) {
    const nt = z.filter((yt) => {
      var Yt;
      return ((Yt = yt.view) == null ? void 0 : Yt.status) === "live" && yt.view.copies.waiting > 0;
    });
    if (!nt.length) return null;
    const F = Math.min(...nt.map((yt) => yt.view.expires)), dt = $t("p", "", "ppp-batch-extend");
    dt.append($t("span", `${nt.length} live ${nt.length === 1 ? "batch" : "batches"} · the first runs out in ${N(F)} days. Extend ${nt.length === 1 ? "it" : "them all"}: `));
    for (const yt of Py) {
      const Yt = Sn(`+${yt} days`, () => void K(A, "all", yt), "tiny");
      Yt.disabled = !!b, dt.append(Yt);
    }
    return dt;
  }
  const it = () => Y(!!J.value, at.value, St.value);
  function Y(A, z, nt) {
    const F = z === "max" ? LC(A) : Number(z), dt = p2(F, A), yt = Number(nt);
    return !Number.isInteger(yt) || yt < 1 || yt > fc ? { ok: !1, reason: `Make 1 to ${fc} copies at a time.`, album: A, plays: F, amount: dt, count: yt } : TC(dt) ? { ok: !0, reason: "", album: A, plays: F, amount: dt, count: yt, bill: CC(yt, dt, A) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: A, plays: F, amount: dt, count: yt };
  }
  const et = () => {
    var A;
    return ((A = t.batchDays) == null ? void 0 : A.call(t)) ?? BC;
  }, st = (A = it()) => {
    if (!A.ok) return A.reason;
    const z = A.bill;
    return `Each copy: ${A.plays.toLocaleString()} paid plays (${Sr(z.holders)} to song holders, ${Sr(z.fees)} network fees)${A.album ? `, ${Sr(z.float)} for the album’s likes` : ""}, ${Sr(z.reserve)} kept so a listener can return what is left, + ${Sr(z.sendFee)} to send it = ${Sr(z.perCopy)} STX. ${A.count} copies = ${Sr(z.total)} STX, paid now in one payment. Copies nobody claims within ${et()} days come back to you, and you can extend that at any time.`;
  }, Xt = (A, z) => z.codes.map((nt) => P(A, nt)), Vt = $t("input");
  Vt.type = "range", Vt.min = String(e2), Vt.max = String(Ap), Vt.step = "10000", Vt.value = String(X), Vt.setAttribute("aria-label", "Gift amount");
  const oe = $t("p", "", "ppp-gift-amount"), xt = Sn("", () => {
    const A = t.main();
    A && Z(A);
  }, "primary"), vt = () => {
    oe.textContent = ue(), xt.textContent = `Gift ${Sr(X)} STX`;
  };
  Vt.oninput = () => {
    X = BigInt(Vt.value), vt();
  };
  const ue = () => `${Sr(X)} STX · about ${ic(X).toLocaleString()} paid plays · you pay ${Sr(X + fu)} STX with the network fee`;
  vt();
  const fe = $t("input");
  fe.maxLength = 60, fe.placeholder = "Title, e.g. Proof of Sound", fe.setAttribute("aria-label", "Player title");
  const an = $t("input");
  an.maxLength = 80, an.placeholder = "Artist (optional)", an.setAttribute("aria-label", "Player subtitle");
  const Ge = $t("textarea");
  Ge.rows = 3, Ge.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Ge.setAttribute("aria-label", "Songs");
  const T = $t("input");
  T.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", T.setAttribute("aria-label", "Explicit songs");
  const L = $t("input");
  L.inputMode = "numeric", L.placeholder = "Cover inscription number (optional), shown when the album loads", L.setAttribute("aria-label", "Cover inscription");
  const J = $t("select");
  J.setAttribute("aria-label", "Batch album");
  const at = $t("select");
  at.setAttribute("aria-label", "Plays per copy");
  for (const A of [.../* @__PURE__ */ new Set([50, 100, 250, ..._d])].sort((z, nt) => z - nt)) at.append(ac(`${A.toLocaleString()} plays`, String(A)));
  at.append(ac("Max (1 STX)", "max")), at.value = String(_d[0]);
  const St = $t("input");
  St.type = "number", St.min = "1", St.max = String(fc), St.value = "10", St.setAttribute("aria-label", "Copies");
  const Ut = $t("input");
  Ut.maxLength = 40, Ut.placeholder = "Label, e.g. Opera launch", Ut.setAttribute("aria-label", "Batch label");
  const re = $t("p", "", "ppp-mute"), Te = () => {
    re.textContent = st();
  };
  for (const A of [J, at, St])
    A.oninput = Te, A.onchange = Te;
  Te();
  let se = null, qt = 0;
  async function pn() {
    qt = t.now();
    try {
      se = FC(await t.json("/radio/giveaway/players"));
    } catch {
      se = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const Bn = (A, z) => {
    var F;
    if (((F = Uy(R(A), t.now()).next) == null ? void 0 : F.n) !== z.n) {
      _ = "That batch is already made. Check again.", t.changed();
      return;
    }
    V(A, Y(!1, String(z.plays), String(z.count)), z.label);
  };
  function Kt(A) {
    var Yt;
    const z = Uy(R(A), t.now()), nt = Ip(), F = $t("div", "", "ppp-drop");
    F.append(
      $t("p", `The ${nt.players.toLocaleString("en-GB")} players (admin) · ${z.done} of ${nt.batches} batches live`, "ppp-cyan"),
      $t("p", `${nt.tiers.map((Ft) => `${Ft.count} ${vi(Ft.id).name}`).join(", ")}. ${nt.batches} batches, ${Sr(nt.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const dt = $t("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Ft of z.steps) {
      const ee = $t("li"), De = Ft.state === "live" ? "✓" : Ft.state === "touched" ? "!" : Ft.state === "todo" ? "○" : "…";
      if (ee.append($t("span", `${De} ${Ft.step.n}. ${vi(Ft.step.tier).name} · ${Ft.step.count} × ${Ft.step.plays.toLocaleString("en-GB")} plays · ${Sr(Ft.step.deposit)} STX`, "t"), $t("span", Ft.detail, Ft.state === "live" ? "ppp-ok" : Ft.state === "touched" ? "ppp-warn" : "ppp-mute")), Ft.state === "todo" && ((Yt = z.next) == null ? void 0 : Yt.n) === Ft.step.n) {
        const he = Sn("Sign and pay", () => Bn(A, Ft.step), "tiny");
        he.disabled = !!b, ee.append(he);
      }
      if (Ft.state === "unpaid" && Ft.batch) {
        const he = Sn("Pay now", () => void I(A, Ft.batch.id), "tiny");
        he.disabled = !!b, ee.append(he);
      }
      dt.append(ee);
    }
    F.append(dt);
    for (const Ft of z.problems) F.append($t("p", Ft, "ppp-warn"));
    z.ready ? F.append(
      $t("p", `All ${nt.batches} batches are live: ${z.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Mr("drop-copy", `Copy the ${z.codes.length.toLocaleString("en-GB")} links`, () => z.codes.join(`
`), "tiny", t.changed)
    ) : F.append($t("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - qt > 6e4 && pn(), se && F.append($t("p", se.text, se.ok ? "ppp-ok" : "ppp-mute"));
    const yt = Sn("Check again", () => {
      Ct = t.now(), de(A), pn();
    }, "tiny");
    return yt.disabled = !!b, F.append(yt), F;
  }
  function He(A, z, nt) {
    const F = z.view, dt = F == null ? void 0 : F.copies, yt = z.error ? z.error : !F || F.status === "pending-deposit" ? z.txid ? "payment confirming…" : "waiting for your payment" : `${dt.claimed} of ${F.count} claimed${dt.refunding + dt.refunded ? ` · ${dt.refunded} refunded${dt.refunding ? `, ${dt.refunding} on their way` : ""}` : ""}`, Yt = $t("li");
    if (Yt.append($t("span", `${z.label || "Batch"} · ${z.count} × ${Sr(BigInt(z.amount))} STX`, "t"), $t("span", yt, "ppp-mute")), !z.txid && z.depositTo && (!F || F.status === "pending-deposit") && Yt.append(Sn("Pay now", () => void I(A, z.id), "tiny")), (F == null ? void 0 : F.status) === "live" && dt.waiting > 0) {
      Yt.append($t("span", `${N(F.expires)} days left`, "ppp-mute"));
      for (const Ft of Py) {
        const ee = Sn(`+${Ft}`, () => void K(A, z.id, Ft), "tiny");
        ee.title = `Extend this batch by ${Ft} days (a signature, no payment)`, ee.setAttribute("aria-label", `Extend ${z.label || "this batch"} by ${Ft} days`), ee.disabled = !!b, Yt.append(ee);
      }
    }
    if (z.codes.length && (F == null ? void 0 : F.status) === "live") {
      const Ft = Xt(nt, z);
      Yt.append(
        Mr("batch-copy:" + z.id, "Copy all links", () => Ft.join(`
`), "tiny", t.changed),
        Mr("batch-csv:" + z.id, "Copy as CSV", () => ["copy,link", ...Ft.map((ee, De) => `${De + 1},${ee}`)].join(`
`), "tiny", t.changed)
      );
    } else z.codes.length || Yt.append($t("span", "links were made on another device", "ppp-mute"));
    return Yt;
  }
  const cn = $t("select");
  cn.setAttribute("aria-label", "Plays in each copy");
  for (const A of [.../* @__PURE__ */ new Set([50, 100, 250, ..._d])].sort((z, nt) => z - nt)) cn.append(ac(`${A.toLocaleString()} plays`, String(A)));
  cn.value = "50";
  const ve = $t("input");
  ve.type = "number", ve.min = "1", ve.max = String(fc), ve.value = "10", ve.setAttribute("aria-label", "How many copies");
  const un = $t("input");
  un.maxLength = 40, un.placeholder = "A note recipients see, e.g. Launch week (optional)", un.setAttribute("aria-label", "Note for recipients");
  const Be = $t("p", "", "ppp-mute");
  function We(A, z, nt) {
    const F = () => Y(!0, cn.value, ve.value), dt = () => {
      Be.textContent = st(F());
    };
    for (const Le of [cn, ve])
      Le.oninput = dt, Le.onchange = dt;
    dt();
    const yt = () => (un.value.trim() || z.title).replace(/[^ -~]/g, "").slice(0, 40), Yt = Sn("Sign, pay and make links", () => {
      V(A, F(), yt(), z.id);
    }, "primary");
    Yt.disabled = !!b;
    const Ft = (Le, Fe) => {
      const Ce = $t("label", Le);
      return Ce.append(Fe), Ce;
    }, ee = [
      $t("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Ft("Plays in each ", cn),
      Ft("Copies ", ve),
      un,
      Be,
      Yt
    ];
    t.now() - Ct > 3e4 && (Ct = t.now(), de(A));
    const De = R(A).filter((Le) => Le.player === z.id);
    if (De.length) {
      const Le = $t("ul", "", "ppp-gift-list");
      for (const Fe of De.slice(0, 10)) Le.append(He(A, Fe, nt));
      ee.push(Le);
    }
    const he = ot(A, R(A));
    return he && ee.push(he), b && ee.push($t("p", b, "ppp-cyan")), _ && ee.push($t("p", _, /✓/.test(_) ? "ppp-ok" : "ppp-warn")), ee;
  }
  function Zn(A) {
    var dt, yt;
    const z = (dt = A.gate) == null ? void 0 : dt.gifts;
    if (!(z != null && z.enabled) || !z.admin || ["off", "elsewhere", "unsupported"].includes(A.step)) return null;
    const nt = t.main(), F = [$t("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!nt)
      F.push($t("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Sn("Connect Stacks wallet", yu, "primary"));
    else if (z.admin) {
      const Yt = $t("div", "", "ppp-gift-admin"), Ft = (Fe, Ce) => {
        const gn = $t("label", Fe);
        return gn.append(Ce), gn;
      }, ee = _t(nt);
      Yt.append(
        $t("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        fe,
        an,
        Ge,
        L,
        T,
        Sn("Sign and make player", () => void Dt(nt, { title: fe.value, subtitle: an.value, tracks: Ge.value, cover: L.value, explicit: T.value }))
      );
      const De = Sn("Sign, pay and make links", () => {
        V(nt, it(), Ut.value.trim(), J.value || void 0);
      });
      De.disabled = !!b;
      const he = J.value;
      J.replaceChildren(ac("No album (starter copies)", ""), ...ee.map((Fe) => ac(`${Fe.title} · ${Fe.tracks} songs`, Fe.id))), ee.some((Fe) => Fe.id === he) && (J.value = he), Te(), Yt.append(
        $t("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${et()} days unless you extend`, "ppp-cyan"),
        Ft("Album ", J),
        Ft("Plays each ", at),
        Ft("Copies ", St),
        Ut,
        re,
        De
      ), t.now() - Ct > 3e4 && (Ct = t.now(), de(nt));
      const Le = R(nt);
      if (Le.length) {
        const Fe = $t("ul", "", "ppp-gift-list");
        for (const gn of Le.slice(0, 20)) Fe.append(He(nt, gn, ((yt = A.gate) == null ? void 0 : yt.radioUrl) ?? null));
        Yt.append(Fe);
        const Ce = ot(nt, Le);
        Ce && Yt.append(Ce);
      }
      Yt.append(Kt(nt)), F.push(Yt);
    }
    return b && F.push($t("p", b, "ppp-cyan")), _ && F.push($t("p", _, /✓/.test(_) ? "ppp-ok" : "ppp-warn")), lt.replaceChildren(...F), lt;
  }
  return { banner: W, funder: rt, renderFold: Zn, copies: We, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: f, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: M };
}
const zC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function VC(t) {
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
const GC = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function XC(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = GC(o);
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
function KC(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const ah = /* @__PURE__ */ new Set(), _c = (t) => (ah.add(t), () => {
  ah.delete(t);
}), wu = () => {
  for (const t of [...ah])
    try {
      t();
    } catch {
    }
}, jy = "xtrata:al-thumb:v1:", Lp = "-", cc = 96, YC = 24 * 1024 * 1024, Gn = /* @__PURE__ */ new Map(), Ry = /* @__PURE__ */ new Set(), ch = [];
let Hd = !1, Ud;
const Mc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(jy + t);
    window.localStorage.setItem(jy + t, e);
  } catch {
  }
  return null;
};
function Cp(t) {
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
          r.width = r.height = cc, s.fillStyle = "#143a40", s.fillRect(0, 0, cc, cc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, cc, cc), e(r.toDataURL("image/jpeg", 0.82));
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
async function qC(t) {
  var a, d, f, u, w;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((f = e.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (y) => {
    let v = 0;
    for (; ; ) {
      const m = r.slice(v).search(/<img\b/i);
      if (m < 0)
        return r = y ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const E = v + m, O = r.indexOf(">", E);
      if (O < 0)
        return r = r.slice(E), null;
      const D = r.slice(E, O + 1), k = D.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const C = D.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (C) return "/inscription/" + C[1];
      v = O + 1;
    }
  }, i = (w = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : w.call(u);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: y, value: v } = await i.read();
    if (y) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const m = o(!1);
    if (m)
      return await i.cancel(), m;
    if (s > YC)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function WC() {
  if (!Hd) {
    Hd = !0;
    try {
      for (; ch.length; ) {
        const t = ch.shift();
        if (!Gn.has(t))
          try {
            const e = await qC(t);
            if (e === null) continue;
            if (!e) {
              Gn.set(t, ""), Mc(t, Lp), wu();
              continue;
            }
            const n = await Cp(e);
            Gn.set(t, n), n.startsWith("data:image/jpeg") && Mc(t, n), wu();
          } catch {
          }
      }
    } finally {
      Hd = !1;
    }
  }
}
function Vo(t, e) {
  if (e && !Gn.get(t) ? (Gn.set(t, e), Cp(e).then((r) => {
    r !== e && (Gn.set(t, r), r.startsWith("data:image/jpeg") && Mc(t, r), wu());
  })) : e === "" && !Gn.has(t) && Gn.set(t, ""), Gn.has(t)) return Gn.get(t);
  const n = Mc(t);
  if (n != null) {
    const r = n === Lp ? "" : n;
    return Gn.set(t, r), r;
  }
  return Ry.has(t) || (Ry.add(t), ch.push(t), Ud || (Ud = setTimeout(() => {
    Ud = void 0, WC();
  }, 1200))), "";
}
function Od(t) {
  if (Gn.has(t)) return Gn.get(t);
  const e = Mc(t);
  if (e == null) return null;
  const n = e === Lp ? "" : e;
  return Gn.set(t, n), n;
}
const Dd = /* @__PURE__ */ new Map(), Fd = /* @__PURE__ */ new Set();
function hc(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : Dd.has(t) ? Dd.get(t) : (Fd.has(t) || (Fd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, s, o, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = e.body) == null ? void 0 : s.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((o = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    Dd.set(t, e), wu();
  }).catch(() => {
    Fd.delete(t);
  })), "");
}
const ca = 12, ZC = 5e3, or = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, la = (t, e, n = "") => {
  const r = or("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function JC(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", a = "recent", d = !1, f = ca;
  const u = or("div", "", "ppp-shelf-box");
  _c(() => t.changed());
  const w = (U) => "xtrata.radio.shelf.pins.v1:" + U, y = (U) => "xtrata.radio.shelf.recent.v1:" + U, v = (U, tt) => {
    try {
      return JSON.parse(t.store.get(U) || "null") ?? tt;
    } catch {
      return tt;
    }
  }, m = (U) => new Set(v(w(U), []).filter((tt) => Number.isSafeInteger(tt))), E = (U) => {
    const tt = v(y(U), {}), Z = {};
    for (const [zt, _t] of Object.entries(tt)) Number.isSafeInteger(Number(zt)) && typeof _t == "number" && (Z[Number(zt)] = _t);
    return Z;
  };
  async function O(U) {
    if (!s) {
      s = !0, o = !1;
      try {
        const tt = [];
        let Z = 0, zt = 0;
        for (let _t = 0; _t < ZC / 100 + 1; _t++) {
          const Dt = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(U)}&after=${Z}&limit=100`);
          if (tt.push(...VC(Dt == null ? void 0 : Dt.shelf)), zt = Number(Dt == null ? void 0 : Dt.total) || tt.length, !(Dt != null && Dt.next) || !Number.isSafeInteger(Dt.next)) break;
          Z = Dt.next;
        }
        U === e && (n = tt, r = zt, i = t.now());
      } catch {
        o = !0;
      } finally {
        s = !1, t.changed();
      }
    }
  }
  const D = () => {
    i = -1 / 0;
  }, k = or("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    c = k.value, f = ca, t.changed();
  };
  const C = or("select");
  C.setAttribute("aria-label", "Sort albums");
  for (const U of zC) {
    const tt = document.createElement("option");
    tt.value = U.value, tt.textContent = U.label, C.append(tt);
  }
  C.onchange = () => {
    a = C.value, f = ca, t.changed();
  };
  const M = la("", () => {
    d = !d, f = ca, t.changed();
  }, "tiny"), W = or("div", "", "ppp-shelf-tools");
  W.append(k, C, M);
  const rt = or("div"), lt = or("div");
  function X(U) {
    const tt = U.step === "off" || U.step === "elsewhere" ? void 0 : U.root;
    if (tt !== e && (e = tt, n = [], r = 0, i = -1 / 0, f = ca), !tt || U.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && O(tt), !n.length)
      return o ? (lt.replaceChildren(or("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), la("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(lt), u) : null;
    const Z = m(tt), zt = E(tt), _t = XC(n.filter((P) => {
      var R;
      return !((R = t.archived) != null && R.call(t, P.player.id));
    }), { query: c, sort: a, pinnedOnly: d, pins: Z, recents: zt });
    k.value !== c && (k.value = c), C.value = a, M.textContent = d ? "★ Pinned only" : "☆ Pinned only", M.setAttribute("aria-pressed", String(d));
    const Dt = [];
    if (U.slot > 0 && Dt.push(la("← My player", () => t.open(0), "quiet")), !_t.length) Dt.push(or("p", "No album matches that.", "ppp-mute"));
    else {
      const P = or("ul", "", "ppp-shelf-list");
      for (const R of _t.slice(0, f)) {
        const ut = or("li", "", R.slot === U.slot ? "now" : ""), It = Z.has(R.slot), kt = la(It ? "★" : "☆", () => {
          const Y = new Set(Z);
          It ? Y.delete(R.slot) : Y.add(R.slot), t.store.set(w(tt), JSON.stringify([...Y])), t.changed();
        }, "tiny");
        kt.setAttribute("aria-label", It ? `Unpin ${R.player.title}` : `Pin ${R.player.title}`);
        const Ct = [R.player.subtitle, `${Yr(R.player).length} ${Yr(R.player).length === 1 ? "song" : "songs"}`, R.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), de = R.slot === U.slot, I = la(de ? "Playing" : "Select", () => {
          t.store.set(y(tt), JSON.stringify(KC({ ...zt, [R.slot]: t.now() }))), t.open(R.slot);
        }, de ? "tiny ppp-pick" : "tiny primary ppp-pick");
        I.disabled = de, I.setAttribute("aria-label", de ? `${R.player.title}, playing now` : `Open ${R.player.title}`);
        const V = Yr(R.player)[0], K = R.player.cover ?? (V == null ? void 0 : V.id), N = K ? Vo(String(K)) : "", ot = or("span", "", "ppp-shelf-art");
        if (N) {
          const Y = document.createElement("img");
          Y.src = N, Y.alt = "", Y.decoding = "async", ot.append(Y);
        } else ot.textContent = "💿";
        const it = or("span", "", "ppp-shelf-txt");
        it.append(or("span", R.player.title, "t"), or("span", Ct, "ppp-mute")), ut.append(kt, ot, it, I), P.append(ut);
      }
      Dt.push(P), _t.length > f && Dt.push(la(`Show more (${_t.length - f} left)`, () => {
        f += ca, t.changed();
      }, "quiet"));
    }
    return o && Dt.push(or("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), rt.replaceChildren(...Dt), u.firstChild !== W && u.replaceChildren(W, rt), u;
  }
  return { render: X, invalidate: D, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const U = E(e), tt = [...n].filter((Z) => Z.player).sort((Z, zt) => (U[zt.slot] ?? 0) - (U[Z.slot] ?? 0) || zt.slot - Z.slot)[0];
    return tt ? { slot: tt.slot, title: tt.player.title } : null;
  }, all: () => n };
}
const zy = "http://www.w3.org/2000/svg", QC = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function mu(t = "", e = !1) {
  const n = document.createElementNS(zy, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of QC) {
    const o = document.createElementNS(zy, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Se = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Un = (t, e, n, r = !1) => {
  const s = Se("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, m2 = (t) => t.toLocaleString(), Vy = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, tT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function bu(t, e) {
  const n = Se("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = Se("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(Se("i", "", s < e ? "✓" : String(s + 1)), Se("span", "", r)), n.append(o);
  }), n;
}
function eT() {
  const t = Se("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(Se("span", "tier-disc__mark", "?")), t;
}
const zn = {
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
}, nT = (t) => t ? `Disc ${t} is yours` : zn.gift.title, rT = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${m2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", sT = (t) => t ? `${m2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Gy(t, e = !1) {
  const n = Se("div", "al-now" + (e ? " al-now--big" : "")), r = Se("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = Se("div", "al-now__t");
  s.append(Se("b", "", t.title || "Playing now"), Se("span", "", t.artist));
  const o = Se("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Se("s"), Se("s"), Se("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const oT = (t) => t ? `You got a ${t.name} player` : zn.landed.title;
function iT(t, e = !0) {
  const n = Se("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(Se("span", "tier-disc__mark", t.mark)), n;
}
function aT(t) {
  const e = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, u;
      if (!r) {
        n && !s && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n = !1, delete e.dataset.welcome;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.welcome = r.mode, r.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const o = Se("header", "al-top"), i = Se("a", "al-brand");
      i.href = "/radio", i.append(mu("al-logo"), Se("span", "", "Xtrata "), Se("b", "", "Music")), o.append(i);
      const c = Se("div", "al-body al-body--welcome"), a = Se("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        a.append(Se("p", "al-welcome-wait", zn.checking));
      else {
        const w = tT(d);
        w >= 0 && a.append(bu(d === "new" ? Vy.fresh : Vy.gift, w)), r.tier && (d === "landed" || d === "back" || d === "empty") ? a.append(iT(r.tier)) : d === "gift" || d === "arriving" ? a.append(eT()) : d === "new" && a.append(mu("al-hero-mark"));
        const y = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (a.append(Se("h1", "", d === "landed" ? oT(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? nT(r.spot) : v ? zn.installedNew.title : zn[d].title)), y && d === "arriving" ? a.append(Gy(y, !0)) : a.append(Se("p", "", d === "gift" ? rT(r.plays, r.from, r.mystery) : d === "landed" ? sT(r.plays) : v ? zn.installedNew.body : zn[d].body)), y && d !== "arriving" && a.append(Gy(y)), r.status.length) {
          const m = Se("div", "al-status");
          m.setAttribute("role", "status"), m.append(...r.status), a.append(m);
        }
        if (r.asking) a.append(Se("p", "al-hint al-hint--ask", zn.asking));
        else if (d === "back" && r.claimNew) {
          const m = zn.backClaim;
          a.append(Se("p", "al-hint", m.body)), r.canStart && r.replaceOld ? a.append(Un("al-primary", m.replace, r.replaceOld, r.busy), Se("p", "al-hint", m.replaceHint), Un("al-link", m.both, r.claimNew, r.busy), Un("al-link", m.unlock, r.unlock, r.busy)) : r.canStart && a.append(Un("al-primary", m.primary, r.claimNew, r.busy), Se("p", "al-hint", m.hint), Un("al-link", m.unlock, r.unlock, r.busy)), a.append(Un("al-link", zn.back.full, r.full));
        } else if (d === "gift") {
          const m = zn.gift;
          if (r.canStart) {
            const E = Un("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? m.play : m.primary, r.start, r.busy);
            a.append(E, Se("p", "al-hint", m.hint));
          }
          r.canStart ? a.append(Un("al-link", m.returning, r.returning, r.busy)) : a.append(Un("al-link", m.full, r.full));
        } else if (d === "new" && r.installed) {
          const m = zn.installedNew;
          r.canStart && a.append(Un("al-primary", m.primary, r.returning, r.busy), Se("p", "al-hint", m.hint), Un("al-link", m.fresh, r.start, r.busy)), a.append(Un("al-link", zn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const m = zn[d];
          r.canStart && a.append(Un("al-primary", m.primary, d === "back" ? r.unlock : r.start, r.busy), Se("p", "al-hint", m.hint)), r.canStart && a.append(Un("al-link", m.returning, r.returning, r.busy)), a.append(Un("al-link", m.full, r.full));
        } else if (d === "landed") {
          if (a.append(Un("al-primary", (f = r.now) != null && f.playing ? zn.landed.playing : zn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            a.append(Se("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const m of r.albums) {
              const E = Un("al-album", "", m.run);
              if (m.cover) {
                const D = Se("img", "al-album__art");
                D.src = m.cover, D.alt = "", E.classList.add("al-album--art"), E.append(D);
              }
              const O = Se("span", "al-album__t");
              O.append(Se("b", "", m.title), Se("span", "", m.by)), E.append(O), a.append(E);
            }
          }
        } else d === "empty" && a.append(Un("al-primary", zn.empty.primary, r.restock), Un("al-link", zn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(o, c);
    }
  };
}
const cT = 20, lT = ["Album", "Passkey", "Listen"], Kn = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, vn = {
  grid: Kn('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: Kn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: Kn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: Kn('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: Kn('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: Kn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: Kn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: Kn('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: Kn('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: Kn('<path d="M6 9l6 6 6-6"/>', 18),
  right: Kn('<path d="M9 6l6 6-6 6"/>', 16),
  close: Kn('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: Kn('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: Kn('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: Kn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: Kn('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: Kn('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function mt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const sr = (t, ...e) => mt("button", { type: "button", ...t }, ...e), El = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, lc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, uT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, dT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Xy(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function a(b) {
    var G, U, tt;
    if (!b || !Number.isSafeInteger(b)) return "";
    const _ = (tt = (U = (G = e.radio()) == null ? void 0 : G.getState) == null ? void 0 : U.call(G)) == null ? void 0 : tt.albumCover;
    return _ != null && _.url && Number(_.tokenId) === b ? _.url : hc(b);
  }
  _c(() => X());
  function d(b) {
    var G;
    o = b, b ? c.dataset.sheet = b : delete c.dataset.sheet;
    const _ = document.querySelector(".side");
    if (b && b !== "more") {
      for (const Z of dT[b]) {
        const zt = _ == null ? void 0 : _.querySelector(Z);
        zt && (zt.open = !0);
      }
      const U = document.getElementById("sheetTitle");
      U && (U.textContent = uT[b]);
      const tt = document.getElementById("sheetExtra");
      tt && tt.replaceChildren(...b === "music" ? [u()] : []), (G = _ == null ? void 0 : _.scrollTo) == null || G.call(_, { top: 0 });
    }
    X();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && c.dataset.view === "album" && d("");
  });
  const u = () => sr(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    mt("span", { class: "al-row-i", html: vn.radio }),
    mt("span", { class: "al-row-t" }, mt("b", {}, "Xtrata Radio"), mt("small", {}, "Every song on-chain · FM, liked, all")),
    mt("span", { class: "al-row-go", html: vn.right })
  );
  let w = null, y = !1;
  const v = () => {
    var _;
    const b = e.radio();
    y || !(b != null && b.subscribe) || (y = !0, b.subscribe((G) => {
      w = G, (s == null ? void 0 : s.mode) === "open" && X();
    }), w = ((_ = b.getState) == null ? void 0 : _.call(b)) ?? null);
  };
  r || setInterval(() => {
    var U, tt;
    if ((s == null ? void 0 : s.mode) !== "open" || !(w != null && w.playing)) return;
    const b = (tt = (U = e.radio()) == null ? void 0 : U.getPosition) == null ? void 0 : tt.call(U), _ = t.querySelector(".al-bar > i"), G = t.querySelectorAll(".al-times span");
    !b || !_ || (_.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", G.length === 2 && (G[0].textContent = El(b.current || 0), G[1].textContent = b.duration ? El(b.duration) : "–:––"));
  }, 500);
  let m = "", E = null;
  function O(b, _, G = {}) {
    const U = G.song || a(b.cover), Z = [U ? mt("img", { src: U, alt: G.song ? "Song artwork" : `${b.title} cover` }) : mt("div", { class: "al-cover-fallback" }, mt("b", {}, b.title), b.subtitle ? mt("span", {}, b.subtitle) : null), G.paused ? mt("span", { class: "al-paused" }, mt("i", { html: vn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], zt = "al-cover" + (_ ? "" : " al-cover--small") + (G.paused ? " is-paused" : "");
    return G.flip ? (Z.push(mt("span", { class: "al-flip", "aria-hidden": "true", html: vn.flip })), sr({ class: zt + " is-flippable", "aria-label": G.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: G.flip }, ...Z)) : mt("div", { class: zt }, ...Z);
  }
  function D(b) {
    return b.plays === null || b.plays === void 0 ? mt("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? mt("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : mt("span", { class: "al-chip" + (b.plays <= cT ? " al-chip--low" : "") }, `${lc(b.plays, "play", "plays")} left`);
  }
  function k(b) {
    const _ = b.player, G = _.tracks.filter((tt) => !tt.hidden), U = [];
    return b.step !== void 0 && U.push(bu(lT, b.step)), b.mode === "arrive" && b.from && U.push(mt("p", { class: "al-from" }, mt("span", { html: vn.gift }), mt("span", {}, mt("b", {}, b.from), " sent you an album"))), U.push(O(_, !0)), U.push(mt(
      "div",
      { class: "al-intro" },
      mt("h1", {}, _.title),
      _.subtitle ? mt("p", { class: "al-artist" }, _.subtitle) : null,
      G.length ? mt("p", { class: "al-songline" }, G.map((tt) => tt.title || `#${tt.id}`).join(" · ")) : null,
      mt("span", { class: "al-chip" }, [lc(G.length, "song", "songs"), b.offered ? lc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && U.push(mt("div", { class: "al-status", role: "status" }, ...b.status)), U.push(mt("div", { class: "al-grow" })), b.asking ? U.push(mt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && U.push(sr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, mt("span", { html: vn.playSmall }), b.primary.label)), b.hint && !b.asking && U.push(mt("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && U.push(sr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), U;
  }
  function C(b, _) {
    const { songs: G, current: U, started: tt, own: Z, out: zt, waiting: _t } = _, Dt = b.player, P = e.radio(), R = [];
    R.push(mt("div", { class: "al-listhead" }, mt("span", {}, mt("b", {}, Dt.title), ` · ${lc(G.length, "song", "songs")}`), D(b)));
    const ut = a(Dt.cover), It = "album:" + Dt.cover;
    ut && !Gn.has(It) && (Gn.set(It, ut), Cp(ut).then((Ct) => {
      Ct !== ut && (Gn.set(It, Ct), X());
    }));
    const kt = ut ? Gn.get(It) || ut : "";
    return R.push(mt("ol", { class: "al-tracks" }, ...G.map((Ct, de) => {
      const I = String(Ct.id) === U, V = Vo(String(Ct.id), I && tt ? Z : void 0);
      return mt("li", {}, sr(
        { class: "al-track" + (I ? " is-on" : ""), "aria-label": `Play ${Ct.title || "#" + Ct.id}`, "aria-current": I ? "true" : void 0, disabled: zt || _t, onClick: () => {
          var K;
          return (K = P == null ? void 0 : P.playToken) == null ? void 0 : K.call(P, Ct.id);
        } },
        mt(
          "span",
          { class: "al-th" + (V ? "" : " is-blank") },
          V ? mt("img", { src: V, alt: "", decoding: "async" }) : kt ? mt("img", { src: kt, alt: "", decoding: "async" }) : null,
          V ? null : mt("span", { class: "al-n" }, String(de + 1)),
          I ? mt("span", { class: "al-eq", html: vn.eq }) : null
        ),
        mt("span", { class: "al-tt" }, Ct.title || `#${Ct.id}`, Ct.explicit ? mt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), R;
  }
  function M(b) {
    var V;
    const _ = b.player, G = _.tracks.filter((K) => !K.hidden), U = e.radio(), tt = w == null ? void 0 : w.nowPlaying, Z = tt && _.tracks.some((K) => String(K.id) === String(tt.tokenId)) ? String(tt.tokenId) : null, zt = Z ? _.tracks.find((K) => String(K.id) === Z) : null, _t = b.plays === 0 && !b.playsComing, Dt = !!b.playsComing && !b.plays, P = !!(w != null && w.playing) && !!Z, R = w == null ? void 0 : w.heart, ut = Z ? (V = U == null ? void 0 : U.getPosition) == null ? void 0 : V.call(U) : null;
    Z && (P || ((ut == null ? void 0 : ut.current) ?? 0) > 0.5) && (m = _.id);
    const It = !!Z && m === _.id;
    E && E !== Z && (E = null);
    const kt = It ? String((tt == null ? void 0 : tt.cover) || "") : "", Ct = !!kt && E === Z, I = [O(_, !_t, { song: Ct ? "" : kt, paused: It && !P, flip: kt ? () => {
      E = E === Z ? null : Z, X();
    } : void 0, flipped: Ct })];
    if (I.push(mt(
      "div",
      { class: "al-now" },
      mt(
        "div",
        { class: "al-now-t" },
        mt("div", { class: "al-song" }, zt ? zt.title || (tt == null ? void 0 : tt.title) || `#${zt.id}` : _.title),
        mt("div", { class: "al-artist" }, zt ? zt.artist || (tt == null ? void 0 : tt.artist) || _.subtitle : _.subtitle || "Press play")
      ),
      Z ? sr({ class: "al-icon" + (R != null && R.liked ? " is-on" : ""), "aria-label": R != null && R.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(R != null && R.liked)), disabled: !!(R != null && R.pending) || !!(R != null && R.locked) || Dt, onClick: () => {
        var K;
        return (K = U == null ? void 0 : U.toggleLike) == null ? void 0 : K.call(U);
      }, html: R != null && R.liked ? vn.heartOn : vn.heart }) : null
    )), _t)
      I.push(mt(
        "div",
        { class: "al-out" },
        mt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        mt("p", { class: "al-out-t" }, "You've played this album out"),
        mt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        W(b, !0)
      ));
    else {
      const K = ut != null && ut.duration ? Math.min(100, ut.current / ut.duration * 100) : 0;
      I.push(mt(
        "div",
        { class: "al-prog" },
        mt("div", { class: "al-bar" }, mt("i", { style: `width: ${K}%` })),
        mt("div", { class: "al-times" }, mt("span", {}, El((ut == null ? void 0 : ut.current) || 0)), mt("span", {}, ut != null && ut.duration ? El(ut.duration) : "–:––"))
      ));
    }
    return I.push(mt(
      "div",
      { class: "al-ctl" + (_t || Dt ? " is-off" : "") },
      sr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: _t || Dt, onClick: () => {
        var K;
        return (K = U == null ? void 0 : U.prev) == null ? void 0 : K.call(U);
      }, html: vn.prev }),
      sr({ class: "al-play", "aria-label": P ? "Pause" : "Play", disabled: _t || Dt, onClick: () => {
        var K;
        return (K = U == null ? void 0 : U.playPause) == null ? void 0 : K.call(U);
      }, html: P ? vn.pause : vn.play }),
      sr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: _t || Dt, onClick: () => {
        var K;
        return (K = U == null ? void 0 : U.next) == null ? void 0 : K.call(U);
      }, html: vn.next })
    )), b.status.length && I.push(mt("div", { class: "al-status", role: "status" }, ...b.status)), I.push(...C(b, { songs: G, current: Z, started: It, own: kt, out: _t, waiting: Dt })), I.push(mt("div", { class: "al-grow" })), I.push(sr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      mt("span", {}, "More ", mt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      mt("span", { html: vn.down })
    )), I;
  }
  function W(b, _) {
    const G = mt("div", { class: "al-topups" + (_ ? " al-topups--primary" : "") }), U = _ ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const tt of U) {
      const Z = b.myPlays !== void 0 && b.myPlays >= tt && !b.playsComing && !b.busy;
      G.append(sr({ class: "al-topup", disabled: !Z, onClick: () => e.topUp(tt) }, _ ? `Add ${tt.toLocaleString()} plays` : `+${tt.toLocaleString()}`));
    }
    return _ && G.append(sr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), G;
  }
  function rt(b) {
    const _ = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), G = mt(
      "div",
      { class: "al-card" },
      mt("div", { class: "al-card-h" }, mt("b", {}, `Add plays to ${b.player.title}`), mt("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      W(b, !1),
      mt("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : _ ? `Moved from My player · ${lc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !_ && !b.playsComing && b.myPlays !== void 0 ? sr({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), U = (Z, zt, _t, Dt) => sr(
      { class: "al-row", onClick: Dt },
      mt("span", { class: "al-row-i", html: Z }),
      mt("span", { class: "al-row-t" }, mt("b", {}, zt), mt("small", {}, _t)),
      mt("span", { class: "al-row-go", html: vn.right })
    ), tt = mt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      U(vn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, X();
      }),
      i ? mt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return mt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      mt("div", { class: "al-sheet-h" }, mt("b", {}, "More"), sr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: vn.close })),
      b.mode === "open" ? G : null,
      mt(
        "div",
        { class: "al-rows" },
        U(vn.grid, "My music", "Your albums and the radio", () => d("music")),
        U(vn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        b.canMake ? U(vn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        U(vn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        tt
      )
    );
  }
  function lt(b) {
    var _t, Dt;
    const _ = b.player, G = w == null ? void 0 : w.nowPlaying, U = G && _.tracks.some((P) => String(P.id) === String(G.tokenId)) ? String(G.tokenId) : null, tt = !!(w != null && w.playing) && !!U, Z = U ? (Dt = (_t = e.radio()) == null ? void 0 : _t.getPosition) == null ? void 0 : Dt.call(_t) : null;
    U && (tt || ((Z == null ? void 0 : Z.current) ?? 0) > 0.5) && (m = _.id);
    const zt = !!U && m === _.id;
    return C(b, {
      songs: _.tracks.filter((P) => !P.hidden),
      current: U,
      started: zt,
      own: zt ? String((G == null ? void 0 : G.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function X() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...lt(b));
      return;
    }
    if (!b) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const _ = mt(
      "header",
      { class: "al-top" },
      mt("a", { class: "al-brand", href: "/radio" }, mu("al-logo"), "Xtrata ", mt("b", {}, "Music")),
      b.mode === "open" ? sr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: vn.grid }) : null
    ), G = mt("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? M(b) : k(b));
    t.replaceChildren(_, G, ...o === "more" ? [mt("div", { class: "al-scrim", onClick: () => d("") }), rt(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, X();
        return;
      }
      const _ = !!s;
      s = b, !b && (_ || o) && (o = "", delete c.dataset.sheet), b ? c.dataset.view = "album" : delete c.dataset.view, b != null && b.asking ? c.dataset.asking = "1" : delete c.dataset.asking, X();
    },
    sheet: () => o,
    setSheet: d
  };
}
const fT = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", hT = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${fT}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, pT = (t) => hT("source|audio", t), gT = 48 * 1024 * 1024;
function yT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function wT(t) {
  const e = t.fetch ?? ((...f) => fetch(...f));
  let n = null, r = null, s = "", o = null;
  const i = (f) => {
    n = f, t.changed();
  }, c = () => {
    var f;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (f = r.load) == null || f.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function a(f, u, w = 0) {
    var k, C, M;
    const y = "/inscription/" + f, v = await e(y, { signal: u }), m = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (m.startsWith("audio/"))
      return await ((C = v.body) == null ? void 0 : C.cancel()), y;
    if (!m.includes("text/html"))
      throw await ((M = v.body) == null ? void 0 : M.cancel()), new Error("not a song");
    const E = await v.text();
    if (E.length > gT) throw new Error("too large");
    const O = E.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (O) return yT(O[1].replace(/&amp;/g, "&"));
    const D = w === 0 ? pT(E) : null;
    if (D) return a(Number(D), u, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var w;
    c();
    const u = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const y = await a(f, u.signal);
      if (u.signal.aborted) {
        y.startsWith("blob:") && URL.revokeObjectURL(y);
        return;
      }
      if (s = y, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          c(), i({ id: v, state: "error" });
        }
      })), (w = t.quiet) == null || w.call(t), r.src = y, await r.play(), u.signal.aborted) return;
      i({ id: f, state: "playing" });
    } catch {
      if (u.signal.aborted) return;
      c(), i({ id: f, state: "error" });
    }
  }
  return {
    state: (f) => (n == null ? void 0 : n.id) === f ? n.state : "idle",
    toggle: (f) => {
      (n == null ? void 0 : n.id) === f && n.state !== "error" ? (c(), i(null)) : d(f);
    },
    stop: () => {
      n && (c(), i(null));
    }
  };
}
const mT = ["Earned", "Claim", "Yours"], bT = ["Connect", "Link", "Name"], Ye = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Rn = (t, e, n, r = !1) => {
  const s = Ye("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Ky = (t, e, n, r = !1) => {
  const s = Rn("al-album", "", n, r), o = Ye("span", "al-album__t");
  return o.append(Ye("b", "", t), Ye("span", "", e)), s.append(o), s;
}, xT = (t) => `No. ${String(t).padStart(4, "0")}`, ST = (t) => t.main ? t.linked ? 2 : 1 : 0;
function vT(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = Ye("div", "aw-art");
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
      const a = Ye("header", "al-top"), d = Ye("a", "al-brand");
      d.href = "/radio", d.append(mu("al-logo"), Ye("span", "", "Xtrata "), Ye("b", "", "Music")), a.append(d);
      const f = Ye("div", "al-welcome"), u = i.screen, w = i.tier.name, y = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(u === "have" ? bu(bT, ST(i)) : bu(mT, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const D = Ye("div", "tier-disc tier-disc--mid");
        D.dataset.tier = i.tier.id, D.append(Ye("span", "tier-disc__mark", i.tier.mark)), f.append(D);
      } else if (u !== "have" && u !== "get") {
        const D = o(i);
        D.classList.toggle("aw-art--small", u === "name"), f.append(D);
      }
      const v = u === "ready" ? `Your ${w} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      f.append(Ye("h1", "", v));
      const m = (D, k = "") => f.append(Ye("p", k, D)), E = [];
      if (u === "ready")
        m(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), E.push(Rn("al-primary", `Claim my ${w} record`, () => i.go("name"), i.busy), Ye("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Rn("al-link", "Later", i.later));
      else if (u === "name")
        y ? (m(`Your record will carry ${y} beside your player’s address.`), E.push(Rn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy), Rn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (m("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), E.push(
          Ky("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Ky("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Rn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (m("Could not check for a .btc name just now.", "ppp-warn"), E.push(Rn("al-primary", "Check again", i.refresh, i.busy), Rn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), E.push(Ye("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), E.push(Rn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (m(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), E.push(Rn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? y ? (m(`Found it: ${y}. It goes on your plaque beside your player’s address.`), E.push(Rn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy))) : (m(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), E.push(Rn("al-primary", "Check again", i.refresh, i.busy))) : (m(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), E.push(Rn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (m("Connect the Leather or Xverse wallet that holds your .btc name."), E.push(Rn("al-primary", "Connect my wallet", i.connect, i.busy))), E.push(Rn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const D = Ye("ol", "aw-steps"), k = Ye("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const C = Ye("a", "", "Open BNS One ↗");
        C.href = "https://bns.one", C.target = "_blank", C.rel = "noopener", k.append(C);
        const M = Ye("li");
        M.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Ye("span", "ppp-addr-full", i.player), i.copyAddress());
        const W = Ye("li", "", "Check again, and your name shows on the preview before you claim.");
        D.append(k, M, W), f.append(D), E.push(Rn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Rn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (m("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const D = Ye("p", "al-hint"), k = Ye("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", D.append(k), f.append(D);
        }
      } else if (m(`${w} record ${xT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), E.push(Rn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const D = Ye("a", "al-link", "Open it full screen ↗");
        D.href = `/i/${i.inscription}`, D.target = "_blank", D.rel = "noopener", E.push(D);
      }
      if (i.status.length) {
        const D = Ye("div", "al-status");
        D.setAttribute("role", "status"), D.append(...i.status), f.append(D);
      }
      i.asking ? f.append(Ye("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...E);
      const O = Ye("div", "al-body al-body--welcome");
      O.append(f), t.hidden = !1, t.replaceChildren(a, O);
    }
  };
}
const Bt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, On = (t, e, n = "") => {
  const r = Bt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, $l = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), Yy = (t) => {
  const e = Yr(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function Il(t, e, n = "", r = "") {
  const s = Bt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(Bt("span", e)), s;
}
const jd = (t) => !!t && Ol(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function kT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const T = new URLSearchParams(location.search).get("release");
      return Ol(T) ? T : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = (T) => "xtrata.radio.releases.shelf.v1:" + T;
  let d = null;
  const f = (T) => "xtrata.radio.rack.archived.v1:" + T;
  let u = null;
  const w = (T, L, J) => {
    const at = Array.isArray(L) ? L.filter(Ol) : [];
    u = { for: T, ids: new Set(at) }, J && t.store.set(f(T), at.length ? JSON.stringify(at) : null);
  }, y = () => {
    const T = t.player().address;
    if (!T) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== T)
      try {
        w(T, JSON.parse(t.store.get(f(T)) || "[]"), !1);
      } catch {
        w(T, [], !1);
      }
    return u.ids;
  };
  let v = !1, m = -1 / 0;
  const E = (T, L, J) => {
    const at = Array.isArray(L) ? L.filter(jd).map((St) => ({ ...St, hidden: !!St.hidden })) : [];
    d = { for: T, albums: at, fresh: J }, J && t.store.set(a(T), JSON.stringify(at));
  }, O = (T) => {
    try {
      E(T, JSON.parse(t.store.get(a(T)) || "[]"), !1);
    } catch {
      E(T, [], !1);
    }
  }, D = () => {
    const T = t.player().address;
    return T && (d == null ? void 0 : d.for) === T ? d.albums : [];
  };
  async function k(T, L = "", J) {
    const at = t.player();
    if (!at.address || !at.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, o = "", t.changed();
    try {
      const St = await t.signShelf(T, L), Ut = await t.json("/radio/release/shelf", $l(J ? { ...St, fund: J } : St));
      return E(at.address, Ut == null ? void 0 : Ut.albums, !0), Array.isArray(Ut == null ? void 0 : Ut.archived) && w(at.address, Ut.archived, !0), M(Ut == null ? void 0 : Ut.pay) ? rt(at.address, Ut.pay) : T === "add" && rt(at.address, null, L), !0;
    } catch (St) {
      return T !== "list" && (o = St.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const C = (T) => "xtrata.radio.releases.orders.v1:" + T, M = (T) => !!T && /^[0-9a-f]{16}$/.test(T.order) && Ol(T.release) && typeof T.to == "string" && /^\d{1,12}$/.test(T.amount) && typeof T.memo == "string", W = (T) => {
    if (!T) return {};
    try {
      const L = JSON.parse(t.store.get(C(T)) || "{}");
      return L && typeof L == "object" ? Object.fromEntries(Object.entries(L).filter(([, J]) => M(J))) : {};
    } catch {
      return {};
    }
  };
  function rt(T, L, J = (L == null ? void 0 : L.release) ?? "") {
    var St;
    const at = W(T);
    L ? at[L.release] = { ...((St = at[L.release]) == null ? void 0 : St.order) === L.order ? at[L.release] : {}, ...L } : delete at[J], t.store.set(C(T), Object.keys(at).length ? JSON.stringify(at) : null);
  }
  const lt = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map();
  async function b(T, L, J = !1) {
    var at, St;
    if (!lt.has(L.order)) {
      lt.add(L.order), X.set(L.order, t.now()), J && (o = "", t.changed());
      try {
        const Ut = await t.json("/radio/release/paid", $l({ order: L.order, ...L.txid ? { txid: L.txid } : {} }));
        (Ut == null ? void 0 : Ut.status) === "paid" ? (rt(T, null, L.release), L.split && ((at = t.albumArrived) == null || at.call(t)), ((St = c == null ? void 0 : c.view) == null ? void 0 : St.id) === L.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", lt.delete(L.order), (d == null ? void 0 : d.for) === T && (d.fresh = !1), t.player().unlocked && await k("list")) : (M(Ut) && rt(T, { ...L, ...Ut }), J && (Ut == null ? void 0 : Ut.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Ut) {
        /did not go through|does not pay this order/.test(Ut.message || "") && rt(T, { ...L, txid: void 0, status: "pending" }), (J || L.txid) && (o = Ut.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        lt.delete(L.order), t.changed();
      }
    }
  }
  async function _(T, L, J) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        if (J.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const at = J.split ? await t.paySplit(T, J) : await t.pay(T, J.to, BigInt(J.amount), J.memo), St = { ...J, txid: at || void 0, status: "confirming" };
        rt(L, St), s = "", b(L, St);
      } catch (at) {
        o = /cancel/i.test(at.message || "") ? "Payment cancelled. Nothing was sent." : at.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function G(T) {
    const L = t.player();
    if (U(T) > 0n) {
      if (!await tt(T) || !L.address) return;
    } else if (!await k("add", T.id) || !L.address) return;
    const J = W(L.address)[T.id], at = t.main();
    J && at && await _(at, L.address, J);
  }
  const U = (T) => {
    var J, at;
    const L = (at = (J = T.edition) == null ? void 0 : J.terms) == null ? void 0 : at.plays;
    return L && /^\d{1,12}$/.test(L) ? BigInt(L) : 0n;
  };
  async function tt(T) {
    const L = t.player();
    if (!L.address || !t.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let J;
    try {
      J = await t.album.next(L.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(J) || J < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let at = 0; at < 5; at++, J++) {
      let St;
      try {
        St = await t.album.bind(J);
      } catch (Ut) {
        return o = Ut.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await k("add", T.id, St)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Z() {
    if (r || (r = !0, t.json("/radio/release/config").then((L) => {
      e = (L == null ? void 0 : L.enabled) === !0, n = { copies: e && (L == null ? void 0 : L.copies) === !0, sales: e && (L == null ? void 0 : L.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const L = c;
      L.error = "", t.json("/radio/release/view?id=" + L.id).then(
        (J) => {
          jd(J) ? (L.view = J, delete L.error) : L.error = "This release could not be read.";
        },
        (J) => {
          L.error = J.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const T = t.player();
    if (T.address) {
      (d == null ? void 0 : d.for) !== T.address && O(T.address), T.unlocked && !(d != null && d.fresh) && !v && t.now() - m > 6e4 && (m = t.now(), k("list"));
      for (const L of Object.values(W(T.address)))
        if ((L.txid || L.status === "confirming") && !lt.has(L.order) && t.now() - (X.get(L.order) ?? -1 / 0) > 2e4) {
          const J = T.address;
          b(J, L).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const zt = () => e ? D().filter((T) => !T.hidden) : [];
  function _t(T, L) {
    const J = Bt("ol", "", "ppp-rel-songs");
    return T.forEach((at, St) => {
      const Ut = Bt("li");
      Ut.append(Il(t.art.song(at.id, !0) || "", String(St + 1), L), Bt("span", at.title)), J.append(Ut);
    }), J;
  }
  function Dt() {
    var pn, Bn;
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Bt("p", `♫ ${c.error}`, "ppp-warn")] : [Bt("p", "♫ Opening this release…", "ppp-mute")];
    const T = c.view, L = Bt("div", "", "ppp-release-in"), J = Bt("p", "", "ppp-release-in__h"), at = BigInt(/^\d{1,12}$/.test(T.price ?? "") ? T.price : "0");
    J.append(Bt("b", T.title), Bt("span", `${T.subtitle || t.who(T.artist)} · ${Yy(T)}${at > 0n ? ` · ${Fo(at)} STX` : ""}`));
    const St = Yr(T), Ut = t.art.cover(T.cover) || (T.cover ? "" : St[0] && t.art.song(St[0].id, !0) || ""), re = Bt("div", "", "ppp-rel-top");
    re.append(Il(Ut, "💿", "", "is-cover"), J), L.append(re, _t(St.map((Kt) => ({ id: Kt.id, title: Kt.title || `#${Kt.id}` })), t.art.cover(T.cover))), L.append(Bt("p", `Released by ${t.who(T.artist)}. ${T.added === 1 ? "1 player has" : `${T.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const Te = t.player(), se = D().find((Kt) => Kt.id === T.id), qt = Bt("div", "", "ppp-award__row");
    if (se)
      L.append(Bt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), qt.append(On("Play it", () => t.open(T), "primary"));
    else if (!Te.address) L.append(Bt("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!Te.unlocked) L.append(Bt("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (at > 0n) {
      const Kt = W(Te.address)[T.id], He = t.main(), cn = `${Fo((Kt == null ? void 0 : Kt.amount) ?? at)} STX`;
      if (Kt != null && Kt.txid || (Kt == null ? void 0 : Kt.status) === "confirming") {
        L.append(Bt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const ve = On("Check now", () => void b(Te.address, Kt, !0));
        ve.disabled = lt.has(Kt.order), qt.append(ve);
      } else {
        const ve = U(T);
        if (ve > 0n) {
          const un = BigInt((Kt == null ? void 0 : Kt.amount) ?? at);
          L.append(Bt("p", `This album costs ${cn}, paid in one go: ${Fo(un - ve)} STX goes straight to ${t.who(T.artist)}, and ${Fo(ve)} STX goes into a new album wallet in your player, as about ${(((Bn = (pn = T.edition) == null ? void 0 : pn.terms) == null ? void 0 : Bn.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else L.append(Bt("p", `This album costs ${cn}. You pay ${t.who(T.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        if (!n.sales && !Kt) L.append(Bt("p", "Buying is paused right now.", "ppp-warn"));
        else if (Kt) {
          if (He) {
            const Be = On(`Pay ${cn} from my wallet`, () => void _(He, Te.address, Kt), "primary");
            Be.disabled = !!s, qt.append(Be);
          } else Kt.split ? (L.append(Bt("p", "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), qt.append(On("Connect Stacks wallet", yu, "primary"))) : (L.append(Bt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), qt.append(On("Connect Stacks wallet", yu, "primary")));
          if (!Kt.split) {
            const Be = Bt("div", "", "ppp-rel-pay"), We = (Zn, Wr, A) => {
              const z = Bt("p");
              return z.append(Bt("span", Zn), Bt("code", Wr), Mr(`order-${A}:${Kt.order}`, "Copy", () => Wr, "tiny", t.changed)), z;
            };
            Be.append(We("Send", Fo(Kt.amount) + " STX", "amount"), We("To", Kt.to, "to"), We("Memo", Kt.memo, "memo")), L.append(Be, Bt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const un = On("I have paid: check", () => void b(Te.address, Kt, !0));
          un.disabled = lt.has(Kt.order), qt.append(un);
        } else {
          const un = On(`Buy · ${cn}`, () => void G(T), "primary");
          un.disabled = v || !!s, qt.append(un);
        }
      }
    } else {
      L.append(Bt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Kt = On("Add to my player", () => {
        k("add", T.id).then((He) => {
          He && (c != null && c.view) && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      Kt.disabled = v, qt.append(Kt);
    }
    return qt.append(On("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), L.append(qt), s && L.append(Bt("p", s, "ppp-cyan")), o && L.append(Bt("p", o, "ppp-warn")), [L];
  }
  let P = !1;
  function R() {
    const T = e ? D() : [];
    if (!T.length) return null;
    const L = Bt("details", "", "ppp-release-manage");
    L.open = P, L.ontoggle = () => {
      P = L.open;
    };
    const J = T.filter((St) => St.hidden).length;
    L.append(Bt("summary", `Albums I added (${T.length}${J ? `, ${J} hidden` : ""})`));
    const at = t.player().unlocked;
    at || L.append(Bt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const St of T) {
      const Ut = Bt("div", "", "ppp-release-row" + (St.hidden ? " is-hidden" : "")), re = Bt("span", "", "ppp-release-row__t");
      re.append(Bt("b", St.title), Bt("span", `${St.subtitle || t.who(St.artist)}${St.hidden ? " · hidden" : ""}`));
      const Te = On(St.hidden ? "Show" : "Hide", () => void k(St.hidden ? "show" : "hide", St.id), "tiny"), se = On("Remove", () => void k("remove", St.id), "tiny");
      Te.disabled = se.disabled = !at || v, Ut.append(re, Te, se), L.append(Ut);
    }
    return L.append(Bt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && L.append(Bt("p", o, "ppp-warn")), L;
  }
  let ut = null, It = [], kt = null;
  const Ct = Bt("input");
  Ct.maxLength = 60, Ct.placeholder = "Title of the single, EP or album", Ct.setAttribute("aria-label", "Release title");
  const de = Bt("input");
  de.maxLength = 80, de.placeholder = "Artist name shown under the title", de.setAttribute("aria-label", "Artist name");
  const I = Bt("input");
  I.inputMode = "numeric", I.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", I.setAttribute("aria-label", "Cover inscription number");
  const V = Bt("input");
  V.inputMode = "decimal", V.placeholder = "Price in STX, e.g. 2 (0 makes it free)", V.setAttribute("aria-label", "Price in STX");
  let K = null;
  const N = (T, L, J = "") => {
    K = (K == null ? void 0 : K.id) === T && K.what === L ? null : { id: T, what: L }, (K == null ? void 0 : K.what) === "price" && (V.value = J), o = "", t.changed();
  };
  async function ot(T, L) {
    if (s) return;
    const J = yL(V.value);
    if (J === null || !hL(J)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const at = { artist: T, release: L.id, price: J.toString(), issued: t.now() }, St = await t.sign(T, pL(at));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", $l({ request: at, signature: St })), o = J > 0n ? `Price set ✓ “${L.title}” now costs ${Fo(J)} STX, paid straight to this wallet.` : `“${L.title}” is free again ✓`, K = null, et(T, !0);
    } catch (at) {
      o = at.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const it = (T) => `${location.origin}${location.pathname}?release=${T}`;
  function Y(T) {
    ut = { for: T, loading: !0 }, It = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(T)).then(
      (L) => {
        const J = Array.isArray(L == null ? void 0 : L.songs) ? L.songs.filter((at) => Number.isSafeInteger(at == null ? void 0 : at.id) && typeof at.title == "string") : null;
        ut = J ? { for: T, songs: J, more: !!L.more } : { for: T, error: "Your songs could not be read right now." };
      },
      (L) => {
        ut = { for: T, error: L.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function et(T, L = !1) {
    !L && (kt == null ? void 0 : kt.for) === T && t.now() - kt.at < 6e4 || (kt = { for: T, list: (kt == null ? void 0 : kt.for) === T ? kt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(T)).then((J) => {
      Array.isArray(J == null ? void 0 : J.releases) && (kt = { for: T, list: J.releases.filter(jd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function st(T) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const L = I.value.trim().replace(/^#/, ""), J = n2({ title: Ct.value.trim(), subtitle: de.value.trim(), tracks: [...It], cover: L ? Number(L) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const at = { artist: T, hash: r2(J), issued: t.now() }, St = await t.sign(T, dL(at));
        s = "Releasing…", t.changed();
        const Ut = await t.json("/radio/release/create", $l({ definition: J, request: at, signature: St }));
        o = `${Ut.existing ? "Already released" : "Released"} ✓ “${Ut.title}”. Its link is below.`, It = [], Ct.value = "", I.value = "", t.audition.stop(), et(T, !0);
      } catch (L) {
        o = L.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const Xt = () => {
    queueMicrotask(() => t.audition.stop());
  }, Vt = /* @__PURE__ */ new Set();
  function oe(T) {
    const L = It.map((He) => T.find((cn) => cn.id === He)).filter((He) => !!He), J = I.value.trim().replace(/^#/, ""), at = /^\d{1,9}$/.test(J) ? Number(J) : null, St = t.art.cover(at), Ut = L[0] ? t.art.song(L[0].id, !0) : null, re = Bt("div", "", "ppp-release-preview");
    re.append(Bt("p", "How it will look", "ppp-featured__h"));
    const Te = Bt("p", "", "ppp-release-in__h"), se = Bt("b", Ct.value.trim() || "Untitled"), qt = Bt("span", `${de.value.trim() || t.who(t.main())} · ${L.length} ${L.length === 1 ? "song" : "songs"}`);
    Te.append(se, qt);
    const pn = Bt("div", "", "ppp-rel-top");
    pn.append(Il(at ? St : Ut || "", "💿", "", "is-cover"), Te), re.append(pn, _t(L.map((He) => ({ id: He.id, title: He.title })), St));
    const Bn = L.filter((He) => t.art.song(He.id, !0) === null).length, Kt = [];
    at && !St && Kt.push(`Looking for an image in #${at}… If none appears, that inscription is not a picture.`), Bn && Kt.push(`Finding artwork for ${Bn} ${Bn === 1 ? "song" : "songs"}…`), !Bn && L.some((He) => t.art.song(He.id, !1) === "") && Kt.push(`A numbered square is a song with no artwork of its own${St ? ": it shows the cover, dimmed" : ""}.`);
    for (const He of Kt) re.append(Bt("p", He, "ppp-mute"));
    return Ct.oninput = () => {
      se.textContent = Ct.value.trim() || "Untitled";
    }, de.oninput = () => {
      qt.textContent = `${de.value.trim() || t.who(t.main())} · ${L.length} ${L.length === 1 ? "song" : "songs"}`;
    }, I.onchange = () => t.changed(), re;
  }
  function xt() {
    var J;
    const T = t.main();
    if (!e || !T)
      return ut && (ut = null, It = [], Xt()), null;
    const L = [Bt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (ut && ut.for !== T && (ut = null, It = [], Vt.clear(), Xt()), !ut) L.push(On("Show the songs in my wallet", () => Y(T), "primary"));
    else if (ut.loading) L.push(Bt("p", "Reading your wallet…", "ppp-cyan"));
    else if (ut.error) L.push(Bt("p", ut.error, "ppp-warn"), On("Try again", () => Y(T)));
    else if (!ut.songs.length) L.push(Bt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      L.push(Bt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const at = Bt("div", "", "ppp-release-songs");
      for (const re of ut.songs) {
        const Te = It.indexOf(re.id), se = Bt("div", "", "ppp-release-song" + (Te >= 0 ? " is-on" : "")), qt = t.audition.state(re.id);
        qt !== "idle" && Vt.add(re.id);
        const pn = On(qt === "playing" ? "❚❚" : qt === "loading" ? "…" : "▶", () => t.audition.toggle(re.id), "ppp-release-hear" + (qt === "playing" ? " is-on" : ""));
        pn.setAttribute("aria-label", qt === "playing" ? `Stop ${re.title}` : `Listen to ${re.title}`), pn.title = qt === "error" ? "This song could not be played just now" : qt === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Bn = t.art.song(re.id, Te >= 0 || Vt.has(re.id)), Kt = On("", () => {
          It = Te >= 0 ? It.filter((He) => He !== re.id) : [...It, re.id], t.changed();
        }, "ppp-release-pick");
        Kt.setAttribute("aria-pressed", String(Te >= 0)), Kt.append(Bt("i", Te >= 0 ? String(Te + 1) : "+"), Bt("b", re.title), Bt("span", qt === "error" ? "could not play" : `${re.artist ? re.artist + " · " : ""}#${re.id}`, qt === "error" ? "ppp-warn" : "")), se.append(pn, Il(Bn || "", Bn === "" ? "♪" : "", ""), Kt), at.append(se);
      }
      L.push(at), ut.more && L.push(Bt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !de.value && It.length && (de.value = ((J = ut.songs.find((re) => re.id === It[0])) == null ? void 0 : J.artist) || "");
      const St = It.length === 0 ? "release" : It.length === 1 ? "single" : It.length <= 6 ? "EP" : "album", Ut = On(It.length ? `Sign and release this ${St} · ${It.length} ${It.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void st(T), "primary");
      Ut.disabled = !It.length || !!s, L.push(Ct, de, I), It.length && L.push(oe(ut.songs)), L.push(Ut);
    }
    if (s && L.push(Bt("p", s, "ppp-cyan")), o && !c && L.push(Bt("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), et(T), (kt == null ? void 0 : kt.for) === T && kt.list.length) {
      L.push(Bt("p", "Your releases", "ppp-featured__h"));
      for (const at of kt.list) {
        const St = Bt("div", "", "ppp-release-row"), Ut = Bt("span", "", "ppp-release-row__t"), re = BigInt(/^\d{1,12}$/.test(at.price ?? "") ? at.price : "0"), Te = re > 0n ? ` · ${Fo(re)} STX · ${(at.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ut.append(Bt("b", at.title), Bt("span", `${Yy(at)} · added by ${at.added.toLocaleString()} ${at.added === 1 ? "player" : "players"}${Te}`)), St.append(Ut, Mr("release-link:" + at.id, "Copy link", () => it(at.id), "tiny", t.changed)), n.sales) {
          const qt = On("Price", () => N(at.id, "price", re > 0n ? Fo(re) : ""), "tiny");
          qt.setAttribute("aria-expanded", String((K == null ? void 0 : K.id) === at.id && K.what === "price")), St.append(qt);
        }
        if (n.copies && t.copies) {
          const qt = On("Send copies", () => N(at.id, "copies"), "tiny");
          qt.setAttribute("aria-expanded", String((K == null ? void 0 : K.id) === at.id && K.what === "copies")), St.append(qt);
        }
        if (L.push(St), (K == null ? void 0 : K.id) !== at.id) continue;
        const se = Bt("div", "", "ppp-release-way");
        if (K.what === "price" && n.sales) {
          const qt = On("Sign this price", () => void ot(T, at), "primary");
          qt.disabled = !!s, se.append(
            Bt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            V,
            qt
          );
        } else K.what === "copies" && n.copies && t.copies && se.append(...t.copies(T, { id: at.id, title: at.title }));
        se.childNodes.length && L.push(se);
      }
    }
    return L;
  }
  const vt = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(ut != null && ut.songs) && !!t.main()), ue = () => e ? D() : [];
  return { sync: Z, albums: zt, banner: Dt, manage: R, fold: xt, wantsArt: vt, enabled: () => e === !0, all: ue, isArchived: (T) => y().has(T) || ue().some((L) => L.id === T && L.hidden), putAway: (T, L) => k(L ? "hide" : "show", T), removeAlbum: (T) => k("remove", T), note: () => o, busy: () => v };
}
const Rd = "xtrata.radio.replace.v1", qn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Rs = (t, e, n = "") => {
  const r = qn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, qy = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function AT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(Rd) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(Rd, v ? JSON.stringify(v) : null), t.changed();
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
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function u(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const w = () => {
    i = "", r(null);
  };
  function y(v) {
    var M;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Rd, JSON.stringify(n)));
    const m = [], E = (W, rt) => m.push(qn("p", `Replacing your old player · step ${W} of 3 · ${rt}`, "ppp-cyan")), O = () => Rs("Stop · keep my old player", w, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return w(), null;
      m.push(qn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? m.push(qn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Rs("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && m.push(qn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const W = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return m.push(qn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${W}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), m.push(Rs("Done", w, "quiet")), m;
    }
    if (!v.listening || n.removed)
      return n.removed ? (E(3, "claim your new player"), m.push(qn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), m.push(Rs("Hide this", w, "quiet")), m) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return E(1, "empty it"), m.push(qn("p", "Unlock your old player so it can be emptied."), Rs("Unlock my old player", t.unlock, "primary"), O()), m;
    const D = t.keepBoth(v), k = (W) => (E(1, "empty it"), m.push(qn("p", W, "ppp-warn")), D && m.push(Rs("Keep both players instead", () => {
      w(), D();
    }, "primary")), m.push(O()), m);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return E(1, "empty it"), m.push(qn("p", "Checking what this player has…", "ppp-mute"), O()), m;
    if (s.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return k(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((M = v.award) == null ? void 0 : M.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((W) => ["prepared", "signed", "unknown", "pending"].includes(String(W.status))))
      return E(1, "empty it"), m.push(qn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), O()), m;
    if (v.balance === void 0)
      return E(1, "empty it"), m.push(qn("p", "Checking what it holds…", "ppp-mute"), O()), m;
    if (v.balance > t.dust(v))
      return E(1, "empty it"), m.push(qn("p", `It holds ${qy(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? m.push(Rs("Send everything back", t.returnAll, "primary")) : m.push(qn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Rs("Connect Stacks wallet", yu, "primary")), m.push(O()), m;
    E(2, "remove it from this device"), m.push(qn("p", v.balance > 0n ? `Empty ✓ (the ${qy(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), m.push(qn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const C = Rs(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (W) => {
        i = /cancel/i.test((W == null ? void 0 : W.message) || "") ? "" : (W == null ? void 0 : W.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return C.disabled = c || !!v.busy, m.push(C, O()), i && m.push(qn("p", i, "ppp-warn")), m;
  }
  return { active: d, claiming: f, start: u, stop: w, lines: y };
}
const Wy = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, ET = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, $T = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, Zy = { cd: "CD", vinyl: "Vinyl" }, zd = 1e4, Vd = { description: 1e3, credits: 1e3, genre: 40 }, IT = 10000n, LT = (t) => Number(t / Mn(qr)), gt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, jn = (t, e, n, r) => {
  const s = gt("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, CT = 5 * 6e4, Gd = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), TT = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", Jy = { single: "Single", ep: "EP", album: "Album" }, hi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Ll = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= o2 && r <= i2 ? r.toString() : null;
}, Qy = (t) => t === "0" ? "" : hi(t).replace(/ STX$/, ""), Xd = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= IT ? r.toString() : null;
}, fi = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, BT = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Kd = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1" }), Yd = (t) => `about ${LT(BigInt(t)).toLocaleString()} plays`;
function _T(t, e) {
  let n, r = null, s = null, o = null, i = !1, c = !1, a = !1, d = !1, f = null, u = -1 / 0, w = !1, y, v = "closed", m = Kd(), E = null, O = "", D = "", k = "", C = null, M = !1, W = !1, rt = 0, lt = "";
  _c(() => {
    r != null && r.length && (rt++, V());
  });
  const X = () => {
    rt++, V();
  }, b = (N) => {
    N !== y && (y = N, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: N } })));
  };
  async function _(N) {
    var st, Xt, Vt, oe;
    if (w) return;
    w = !0, W || (W = !0, e.json("/radio/release/config").then((xt) => {
      M = (xt == null ? void 0 : xt.playsIncluded) === !0, rt++, e.changed();
    }, () => {
      W = !1;
    }));
    const [ot, it, Y, et] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(N)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(N)}`),
      f ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(N)}`) : Promise.resolve(null)
    ]);
    if (w = !1, N === n) {
      if (u = e.now(), ot.status === "fulfilled" && Array.isArray((st = ot.value) == null ? void 0 : st.songs) ? (r = ot.value.songs.filter((xt) => Number.isSafeInteger(xt == null ? void 0 : xt.id) && typeof (xt == null ? void 0 : xt.title) == "string").map((xt) => ({ id: xt.id, title: xt.title, artist: typeof xt.artist == "string" ? xt.artist : "" })), i = !1) : i = !0, it.status === "fulfilled" && Array.isArray((Xt = it.value) == null ? void 0 : Xt.releases) ? (s = it.value.releases, c = !1) : c = !0, Y.status === "fulfilled" && Y.value) {
        const xt = /* @__PURE__ */ new Map();
        for (const vt of Array.isArray((Vt = Y.value) == null ? void 0 : Vt.tracks) ? Y.value.tracks : []) {
          const ue = Number(vt == null ? void 0 : vt.id);
          Number.isSafeInteger(ue) && xt.set(ue, { plays: Number.isFinite(vt == null ? void 0 : vt.paid_plays) ? vt.paid_plays : null, likes: Number.isFinite(vt == null ? void 0 : vt.onchain_likes) ? vt.onchain_likes : null });
        }
        f = xt, a = !1;
      } else Y.status === "rejected" && (a = !0);
      et.status === "fulfilled" && et.value ? Array.isArray((oe = et.value) == null ? void 0 : oe.images) ? (o = et.value.images.filter((xt) => Number.isSafeInteger(xt)), d = !1) : d = !0 : et.status === "rejected" && (d = !0), rt++, e.changed();
    }
  }
  const G = () => {
    u = -1 / 0, e.changed();
  }, U = (N) => /Cancelled in the listening wallet|cancel/i.test((N == null ? void 0 : N.message) ?? "");
  async function tt(N, ot) {
    var it;
    if (!O) {
      if (!e.signEdition) {
        k = "Signing is not available here.", X();
        return;
      }
      O = N, k = "", D = "", X();
      try {
        return await ot();
      } catch (Y) {
        k = U(Y) ? "Not signed. Nothing changed." : (Y == null ? void 0 : Y.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        O = "", (it = e.show) == null || it.call(e, "masters"), X();
      }
    }
  }
  function Z() {
    const N = m, ot = Number(N.size), it = N.free ? "0" : Ll(N.price), Y = (Xt) => (k = Xt, X(), null);
    if (!N.tracks.length) return Y("Choose at least one song.");
    if (!N.title.trim()) return Y("Give it a title.");
    if (N.cover === null) return Y("Choose a cover.");
    if (!Number.isSafeInteger(ot) || ot < 1 || ot > zd) return Y(`Copies: 1 to ${zd.toLocaleString()}.`);
    if (it === null) return Y("A price is free, or 0.1 to 1,000 STX.");
    const et = M && N.withPlays && it !== "0" ? Xd(N.plays) : "0";
    if (et === null || et !== "0" && BigInt(et) >= BigInt(it)) return Y("Plays included: at least 0.01 STX, and less than the price.");
    const st = Object.fromEntries(["genre", "description", "credits"].map((Xt) => [Xt, N[Xt].trim()]).filter(([, Xt]) => Xt));
    return {
      draft: { artist: n, title: N.title.trim(), format: N.format, tracks: N.tracks, cover: N.cover, explicit: [], size: ot, notes: st },
      terms: { price: it, status: N.start, inShop: N.inShop, ...et !== "0" ? { plays: et } : {} }
    };
  }
  async function zt() {
    const N = Z();
    if (!(!N || O)) {
      O = "Checking your edition…", k = "", X();
      try {
        E = await e.json("/radio/release/edition/prepare", Gd({ draft: N.draft })), v = "review";
      } catch (ot) {
        k = (ot == null ? void 0 : ot.message) || "Your edition could not be checked just now.";
      } finally {
        O = "", X();
      }
    }
  }
  async function _t() {
    var Y;
    const N = Z();
    if (!N || !E) return;
    const ot = E.content, it = await tt("Waiting for your player…", async () => {
      var st;
      (st = e.show) == null || st.call(e, "you");
      const et = await e.signEdition("create", ot, N.terms);
      return O = "Saving your edition…", X(), e.json("/radio/release/edition/create", Gd({ content: et.content, signature: et.signature, terms: et.terms, termsSignature: et.termsSignature }));
    });
    if (!it) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    D = `Made ✓ ${((Y = it == null ? void 0 : it.edition) == null ? void 0 : Y.label) ?? E.name}. ${N.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", m = Kd(), E = null, G();
  }
  async function Dt(N, ot) {
    var Xt, Vt;
    const it = N.edition, Y = { price: it.terms.price, status: it.terms.status, inShop: it.terms.inShop, ...it.terms.plays && it.terms.plays !== "0" ? { plays: it.terms.plays } : {}, ...ot };
    Y.plays === "0" && delete Y.plays;
    const et = await tt("Waiting for your player…", async () => {
      var xt;
      (xt = e.show) == null || xt.call(e, "you");
      const oe = await e.signEdition("terms", it.content, Y);
      return O = "Saving…", X(), e.json("/radio/release/edition/terms", Gd({ request: oe.terms, signature: oe.termsSignature }));
    });
    if (!et) return;
    C = null;
    const st = ((Vt = (Xt = et == null ? void 0 : et.edition) == null ? void 0 : Xt.terms) == null ? void 0 : Vt.status) ?? Y.status;
    D = st === "ended" ? `${it.label} has ended. No more copies will be sold.` : `Saved ✓ ${it.label}: ${hi(Y.price)}, ${st === "on-sale" ? "on sale" : "paused"}${Y.inShop ? ", in the shop" : ""}.`, G();
  }
  function P(N) {
    const ot = gt("span", "mst-art"), it = N ? Vo(String(N)) : "";
    if (it) {
      const Y = document.createElement("img");
      Y.src = it, Y.alt = "", Y.decoding = "async", ot.append(Y);
    }
    return ot;
  }
  function R(N) {
    const ot = gt("li", "mst-song"), it = jn("mst-play", "", () => e.play(N.id));
    it.setAttribute("aria-label", `Play ${N.title}`);
    const Y = gt("span", "mst-txt");
    Y.append(gt("b", "", N.title), gt("small", "", [N.artist, `#${N.id}`].filter(Boolean).join(" · ")));
    const et = f == null ? void 0 : f.get(N.id), st = gt("span", "mst-stats");
    return f && et ? (st.append(gt("span", "", et.plays === null ? "▶ –" : `▶ ${et.plays.toLocaleString()}`), gt("span", "", et.likes === null ? "♥ –" : `♥ ${et.likes.toLocaleString()}`)), st.title = `${et.plays === null ? "Paid plays unavailable" : fi(et.plays, "paid play")} · ${et.likes === null ? "likes unavailable" : fi(et.likes, "like")}`) : (a || f) && st.append(gt("span", "mst-mute", "Plays unavailable")), it.append(P(N.id), Y, st), ot.append(it), ot;
  }
  function ut(N) {
    var st;
    const ot = gt("li", "mst-rel"), it = gt("span", "mst-txt"), Y = N.tracks.length;
    it.append(gt("b", "", N.title), gt("small", "", `${TT(Y)} · ${fi(Y, "song")}`));
    const et = gt("span", "mst-facts");
    return et.append(gt("span", "mst-price", hi(N.price))), N.price !== "0" && et.append(gt("span", "", `${fi(N.sold, "sold", "sold")}`)), et.append(gt("span", "", `In ${fi(N.added, "player")}`)), ot.append(P(N.cover ?? ((st = N.tracks[0]) == null ? void 0 : st.id)), it, et), ot;
  }
  function It(N) {
    const ot = N.edition, it = ot.content, Y = ot.terms, et = gt("li", "mst-ed");
    et.dataset.ed = N.id;
    const st = gt("div", "mst-rel"), Xt = gt("span", "mst-txt");
    Xt.append(gt("b", "", it.title), gt("small", "", `${ot.name} · ${Zy[it.format]} · ${Jy[it.kind]} · ${fi(it.tracks.length, "song")}`));
    const Vt = gt("span", "mst-facts");
    Vt.append(gt("span", "mst-price", hi(Y.price)), gt("span", "", `${ot.sold.toLocaleString()} of ${it.size.toLocaleString()} sold`));
    const oe = Y.status === "ended" ? BT[Y.endedReason ?? "artist"] : Y.status === "on-sale" ? Y.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (Y.plays && Y.plays !== "0" && Vt.append(gt("span", "", `+ ${Yd(Y.plays)}`)), Vt.append(gt("span", `mst-state mst-${Y.status}`, oe)), st.append(P(it.cover), Xt, Vt), et.append(st), Y.status === "ended") return et;
    const xt = gt("div", "mst-acts"), vt = !!O;
    if ((C == null ? void 0 : C.id) === N.id && C.step === "price") {
      const ue = gt("label", "mst-inline"), fe = gt("input", "mst-in");
      fe.inputMode = "decimal", fe.value = C.price, fe.dataset.k = `price-${N.id}`, fe.placeholder = "0 = free", fe.setAttribute("aria-label", "New price in STX (0 for free)"), fe.oninput = () => {
        C && (C.price = fe.value);
      }, ue.append(fe, gt("span", "mst-unit", "STX"));
      const an = [];
      if (M || Y.plays && Y.plays !== "0") {
        const Ge = gt("label", "mst-inline"), T = gt("input", "mst-in");
        T.inputMode = "decimal", T.value = C.plays, T.dataset.k = `plays-${N.id}`, T.placeholder = "0 = album only", T.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), T.oninput = () => {
          C && (C.plays = T.value);
        }, Ge.append(gt("span", "mst-unit", "of it as plays"), T, gt("span", "mst-unit", "STX")), an.push(Ge);
      }
      xt.append(ue, ...an, jn("mst-go", "Sign new price", () => {
        const Ge = (C == null ? void 0 : C.price.trim()) ?? "", T = Ge === "" || Ge === "0" ? "0" : Ll(Ge);
        if (T === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", X();
          return;
        }
        const L = (C == null ? void 0 : C.plays.trim()) ?? "", J = !an.length || L === "" || L === "0" || T === "0" ? "0" : Xd(L);
        if (J === null || J !== "0" && BigInt(J) >= BigInt(T)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", X();
          return;
        }
        Dt(N, { price: T, plays: J });
      }, `save-${N.id}`), jn("mst-ghost", "Keep it", () => {
        C = null, X();
      }));
    } else (C == null ? void 0 : C.id) === N.id && C.step === "end" ? xt.append(
      gt("span", "mst-warn", `End it for good? The ${ot.remaining.toLocaleString()} unsold ${ot.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      jn("mst-danger", "End for good", () => void Dt(N, { status: "ended" })),
      jn("mst-ghost", "Keep it", () => {
        C = null, X();
      })
    ) : xt.append(
      jn("mst-ghost", "Change price", () => {
        C = { id: N.id, step: "price", price: Qy(Y.price) || "0", plays: Y.plays && Y.plays !== "0" ? Qy(Y.plays) : "0" }, k = "", X();
      }, `price-open-${N.id}`),
      jn("mst-ghost", Y.status === "on-sale" ? "Pause" : "Put on sale", () => void Dt(N, { status: Y.status === "on-sale" ? "paused" : "on-sale" })),
      jn("mst-ghost", Y.inShop ? "Take out of shop" : "Put in shop", () => void Dt(N, { inShop: !Y.inShop })),
      jn("mst-ghost mst-end", "End…", () => {
        C = { id: N.id, step: "end", price: "", plays: "" }, k = "", X();
      })
    );
    for (const ue of xt.querySelectorAll("button")) ue.disabled = vt;
    return et.append(xt), et;
  }
  function kt(N, ot, it) {
    const Y = gt("div", "mst-f"), et = gt("span", "mst-fl", N);
    return Y.append(et, it), ot && Y.append(gt("small", "mst-hint", ot)), Y;
  }
  function Ct(N, ot, it = "", Y = !1) {
    const et = gt(Y ? "textarea" : "input", "mst-in");
    return et.maxLength = ot, et.value = String(m[N]), et.placeholder = it, et.dataset.k = `d-${N}`, et.oninput = () => {
      m[N] = et.value;
    }, et;
  }
  function de(N, ot) {
    const it = gt("div", "mst-seg");
    it.setAttribute("role", "radiogroup");
    for (const [Y, et] of ot) {
      const st = jn("mst-segb", et, () => {
        m[N] = Y, X();
      }, `d-${N}-${Y}`);
      st.setAttribute("role", "radio"), st.setAttribute("aria-checked", String(m[N] === Y)), it.append(st);
    }
    return it;
  }
  function I() {
    var Ge;
    const N = gt("section", "mst-make");
    if (N.setAttribute("aria-label", "Make an edition"), v === "review" && E) {
      const T = E.content, L = m, J = L.free ? "Free" : hi(Ll(L.price) ?? "x");
      N.append(gt("h4", "mst-mh", "Check your edition"));
      const at = gt("div", "mst-rel"), St = gt("span", "mst-txt");
      St.append(gt("b", "", T.title), gt("small", "", `${E.name} · ${Zy[T.format]} · ${Jy[T.kind]}`)), at.append(P(T.cover), St);
      const Ut = gt("ol", "mst-tl");
      for (const se of T.tracks) Ut.append(gt("li", "", ((Ge = r == null ? void 0 : r.find((qt) => qt.id === se)) == null ? void 0 : Ge.title) ?? `#${se}`));
      const re = gt("ul", "mst-sum");
      for (const se of [
        `${T.size.toLocaleString()} ${T.size === 1 ? "copy" : "copies"}, numbered 1 to ${T.size.toLocaleString()}. One per player.`,
        (() => {
          const qt = M && L.withPlays && !L.free ? Xd(L.plays) : null;
          return `${J === "Free" ? "Free" : qt ? `${J} each: ${hi((BigInt(Ll(L.price) ?? "0") - BigInt(qt)).toString())} paid straight to this player, and ${hi(qt)} into the buyer's player as ${Yd(qt)} of this album` : `${J} each, paid straight to this player`}. ${L.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${L.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        T.art.length ? `Includes ${fi(T.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) re.append(gt("li", "", se));
      N.append(at, Ut, re, gt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Te = gt("div", "mst-acts");
      return Te.append(jn("mst-go", "Sign in my player", () => void _t(), "sign"), jn("mst-ghost", "Back", () => {
        v = "form", E = null, k = "", X();
      })), N.append(Te), N;
    }
    N.append(gt("h4", "mst-mh", "New edition"));
    const ot = gt("ol", "mst-pick");
    for (const T of r ?? []) {
      const L = m.tracks.indexOf(T.id), J = jn(`mst-pk${L >= 0 ? " on" : ""}`, "", () => {
        m.tracks = L >= 0 ? m.tracks.filter((St) => St !== T.id) : [...m.tracks, T.id], m.cover !== null && !m.tracks.includes(m.cover) && !(o ?? []).includes(m.cover) && (m.cover = null), m.cover === null && m.tracks.length && !(o ?? []).length && (m.cover = m.tracks[0]), k = "", X();
      }, `pick-${T.id}`);
      J.setAttribute("aria-pressed", String(L >= 0)), J.append(gt("span", "mst-no", L >= 0 ? String(L + 1) : "+"), P(T.id), gt("span", "mst-pkt", T.title));
      const at = gt("li");
      at.append(J), ot.append(at);
    }
    N.append(kt("Songs", "Tap them in the order they play. Tap again to take one out.", ot)), N.append(kt("Title", "", Ct("title", 60, "Name of the release"))), N.append(kt("Format", "CD and vinyl are separate editions, each numbered on its own.", de("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const it = gt("div", "mst-covers"), Y = [.../* @__PURE__ */ new Set([...m.tracks, ...o ?? []])];
    for (const T of Y) {
      const L = jn(`mst-cv${m.cover === T ? " on" : ""}`, "", () => {
        m.cover = T, k = "", X();
      }, `cover-${T}`);
      L.setAttribute("aria-pressed", String(m.cover === T)), L.setAttribute("aria-label", m.tracks.includes(T) ? `Cover: the artwork of song #${T}` : `Cover: image #${T}`), L.append(P(T), gt("small", "", `#${T}`)), it.append(L);
    }
    const et = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : Y.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    N.append(kt("Cover", et, it));
    const st = Ct("size", 5);
    st.inputMode = "numeric", N.append(kt("Copies", `1 to ${zd.toLocaleString()}. Each copy is numbered. Fixed for good.`, st));
    const Xt = gt("div", "mst-inline"), Vt = gt("label", "mst-check"), oe = gt("input");
    if (oe.type = "checkbox", oe.checked = m.free, oe.dataset.k = "d-free", oe.onchange = () => {
      m.free = oe.checked, X();
    }, Vt.append(oe, document.createTextNode(" Free")), !m.free) {
      const T = Ct("price", 12, "1");
      T.inputMode = "decimal", Xt.append(T, gt("span", "mst-unit", "STX"));
    }
    if (Xt.append(Vt), N.append(kt("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", Xt)), M && !m.free) {
      const T = gt("div", "mst-f"), L = gt("label", "mst-check"), J = gt("input");
      if (J.type = "checkbox", J.checked = m.withPlays, J.dataset.k = "d-withPlays", J.onchange = () => {
        m.withPlays = J.checked, X();
      }, L.append(J, document.createTextNode(" Include plays with each copy")), T.append(L), m.withPlays) {
        const at = gt("div", "mst-inline"), St = Ct("plays", 12, "0.1");
        St.inputMode = "decimal", at.append(St, gt("span", "mst-unit", "STX of each price")), T.append(at, gt("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Yd("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else T.append(gt("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      N.append(T);
    }
    const xt = gt("details", "mst-more");
    xt.dataset.k = "d-more", xt.append(
      gt("summary", "", "Notes (optional)"),
      kt("Genre", "", Ct("genre", Vd.genre, "e.g. Chiptune")),
      kt("About it", "", Ct("description", Vd.description, "A few words for the shop", !0)),
      kt("Credits", "", Ct("credits", Vd.credits, "Who made it", !0))
    ), (m.genre || m.description || m.credits) && (xt.open = !0), N.append(xt);
    const vt = gt("label", "mst-check"), ue = gt("input");
    ue.type = "checkbox", ue.checked = m.inShop, ue.dataset.k = "d-shop", ue.onchange = () => {
      m.inShop = ue.checked;
    }, vt.append(ue, document.createTextNode(" List it in the Xtrata record shop")), N.append(kt("Start", "", de("start", [["on-sale", "On sale"], ["paused", "Paused"]])), vt);
    const fe = gt("div", "mst-acts"), an = jn("mst-go", "Check edition", () => void zt(), "check");
    return an.disabled = !!O, fe.append(an, jn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", X();
    })), N.append(fe), N;
  }
  function V() {
    var oe;
    const N = JSON.stringify([rt, n, !!r, i, c]);
    if (N === lt && t.childElementCount) return;
    lt = N;
    const ot = document.activeElement, it = ot && t.contains(ot) ? ot.dataset.k : void 0, Y = ot instanceof HTMLInputElement || ot instanceof HTMLTextAreaElement ? [ot.selectionStart, ot.selectionEnd] : null, et = (oe = t.querySelector('[data-k="d-more"]')) == null ? void 0 : oe.open, st = [];
    if (st.push(gt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const xt = gt("p", "mst-warn", "Your masters could not be read just now. ");
      xt.append(jn("mst-again", "Try again", G)), st.push(xt);
    } else if (r) {
      const xt = gt("ol", "mst-songs");
      for (const vt of r) xt.append(R(vt));
      st.push(gt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), xt);
    }
    if (st.push(gt("h3", "mst-h", "Your editions")), O && st.push(gt("p", "mst-work", O)), k && st.push(gt("p", "mst-warn", k)), D && !O && st.push(gt("p", "mst-ok", D)), v !== "closed" && (r != null && r.length)) st.push(I());
    else if (r != null && r.length) {
      const xt = jn("mst-go mst-new", "Make an edition", () => {
        v = "form", D = "", k = "", (o === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((vt) => {
          o = Array.isArray(vt == null ? void 0 : vt.images) ? vt.images : [], d = !Array.isArray(vt == null ? void 0 : vt.images);
        }, () => {
          d = !0;
        }).finally(X), X();
      }, "new");
      e.signEdition || (xt.disabled = !0), st.push(xt);
    }
    const Xt = (s ?? []).filter((xt) => xt.edition), Vt = (s ?? []).filter((xt) => !xt.edition);
    if (c && !s) st.push(gt("p", "mst-warn", "Your editions could not be read just now."));
    else if (Xt.length) {
      const xt = gt("ol", "mst-eds");
      for (const vt of Xt) xt.append(It(vt));
      st.push(xt);
    } else s && v === "closed" && st.push(gt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (Vt.length) {
      const xt = gt("ol", "mst-rels");
      for (const vt of Vt) xt.append(ut(vt));
      st.push(gt("h3", "mst-h", "Earlier releases"), xt);
    }
    if (t.replaceChildren(...st), et) {
      const xt = t.querySelector('[data-k="d-more"]');
      xt && (xt.open = !0);
    }
    if (it) {
      const xt = t.querySelector(`[data-k="${CSS.escape(it)}"]`);
      if (xt == null || xt.focus(), Y && (xt instanceof HTMLInputElement || xt instanceof HTMLTextAreaElement))
        try {
          xt.setSelectionRange(Y[0], Y[1]);
        } catch {
        }
    }
  }
  function K(N) {
    if (N !== n && (n = N, r = null, s = null, o = null, i = c = d = !1, u = -1 / 0, v = "closed", m = Kd(), E = null, C = null, D = k = "", rt++, t.replaceChildren()), !N) {
      b(!1);
      return;
    }
    !w && !O && e.now() - u > CT && _(N), b(!!(r != null && r.length)), r != null && r.length && V();
  }
  return { render: K };
}
const Pt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Yn = (t, e, n, r) => {
  const s = Pt("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, MT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, qd = (t) => String(t).padStart(2, "0"), tw = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), NT = (t) => t <= 8 ? 1 : 2;
function PT(t) {
  let e = [...t].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const ew = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, HT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Wd = (t, e, n) => Math.min(n, Math.max(e, t)), UT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, Cl = (t) => Math.cos(t * Math.PI / 180) > 0;
function OT(t) {
  const e = Pt("section", "rk");
  e.setAttribute("aria-label", "Your albums");
  let n = null, r = "front", s = "book", o = !1, i = "", c = !1;
  const a = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let d = a(), f = a(), u = 0, w = 0, y = null;
  function v() {
    if (!y) return;
    const I = d, { body: V, zoom: K, faces: N } = y;
    if (K.style.transform = `translate(${I.panX.toFixed(1)}px, ${I.panY.toFixed(1)}px) scale(${I.zoom.toFixed(3)})`, y.cd) {
      V.style.transformOrigin = `${(50 - 50 * I.lid).toFixed(2)}% 50%`, V.style.transform = `translateX(${(I.shift * 100).toFixed(2)}%) rotateX(${I.pitch.toFixed(2)}deg) rotateY(${I.yaw.toFixed(2)}deg)`;
      const ot = -178 * I.lid;
      N.lid && (N.lid.style.transform = `translateZ(6px) rotateY(${ot.toFixed(2)}deg)`);
      const it = Cl(I.yaw), Y = Cl(I.yaw + ot);
      m(N.tray, it), m(N.rear, !it), m(N.out, Y && (I.lid > 0.02 || it)), m(N.in, !Y && I.lid > 0.02);
    } else {
      V.style.transform = `rotateX(${I.pitch.toFixed(2)}deg) rotateY(${I.yaw.toFixed(2)}deg)`;
      const ot = Cl(I.yaw);
      m(N.front, ot), m(N.back, !ot), N.rec && (N.rec.style.transform = `translateX(${(I.rec * 100).toFixed(2)}%) translateZ(0)`), N.wrap && (N.wrap.style.transform = `translateX(${(-40 * Math.max(0, I.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const m = (I, V) => {
    if (!I) return;
    const K = V ? "" : "hidden";
    I.style.visibility !== K && (I.style.visibility = K);
  };
  function E(I) {
    u = 0;
    const V = w ? Math.min(0.05, (I - w) / 1e3) : 1 / 60;
    w = I;
    const K = HT() ? 1 : 1 - Math.exp(-V * 9);
    let N = !1;
    for (const ot of Object.keys(d)) {
      const it = f[ot] - d[ot];
      Math.abs(it) < (ot === "zoom" || ot === "lid" || ot === "rec" || ot === "shift" ? 1e-3 : 0.05) ? d[ot] = f[ot] : (d[ot] += it * K, N = !0);
    }
    v(), N ? u = requestAnimationFrame(E) : w = 0;
  }
  const O = () => {
    u || (w = 0, u = requestAnimationFrame(E));
  }, D = () => {
    d = { ...f }, v();
  };
  function k(I) {
    const V = /* @__PURE__ */ new Map();
    let K = null, N = !1, ot = 0;
    const it = () => {
      const [st, Xt] = [...V.values()];
      return st && Xt ? Math.hypot(st.x - Xt.x, st.y - Xt.y) : 0;
    }, Y = () => {
      const [st] = [...V.values()];
      K = { x: st.x, y: st.y, yaw: f.yaw, pitch: f.pitch, panX: f.panX, panY: f.panY, dist: it(), zoom: f.zoom };
    };
    I.addEventListener("pointerdown", (st) => {
      V.set(st.pointerId, { x: st.clientX, y: st.clientY }), V.size === 1 && (N = !1), Y();
    }), I.addEventListener("pointermove", (st) => {
      if (!V.has(st.pointerId) || !K) return;
      if (V.set(st.pointerId, { x: st.clientX, y: st.clientY }), V.size >= 2) {
        const oe = it();
        K.dist > 0 && (f.zoom = Wd(K.zoom * (oe / K.dist), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), N = !0, D());
        return;
      }
      const Xt = st.clientX - K.x, Vt = st.clientY - K.y;
      if (!(!N && Math.hypot(Xt, Vt) < 6)) {
        if (!N) {
          N = !0;
          try {
            I.setPointerCapture(st.pointerId);
          } catch {
          }
        }
        f.zoom > 1.02 ? (f.panX = K.panX + Xt, f.panY = K.panY + Vt) : (f.yaw = K.yaw + Xt * 0.6, st.pointerType === "mouse" && (f.pitch = Wd(K.pitch - Vt * 0.3, -35, 35))), D();
      }
    });
    const et = (st) => {
      if (V.delete(st.pointerId), V.size) {
        Y();
        return;
      }
      if (K = null, N) {
        M();
        return;
      }
      if (st.pointerType !== "mouse") {
        const Xt = Date.now();
        Xt - ot < 320 ? (C(f.zoom > 1.02 ? 1 : 2.2), ot = 0, N = !0) : ot = Xt;
      }
    };
    I.addEventListener("pointerup", et), I.addEventListener("pointercancel", et), I.addEventListener("click", (st) => {
      N && (st.stopPropagation(), st.preventDefault(), N = !1);
    }, !0), I.addEventListener("dblclick", (st) => {
      st.preventDefault(), C(f.zoom > 1.02 ? 1 : 2.2);
    }), I.addEventListener("wheel", (st) => {
      st.ctrlKey && (st.preventDefault(), f.zoom = Wd(f.zoom * Math.exp(-st.deltaY / 200), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), D());
    }, { passive: !1 });
  }
  function C(I) {
    f.zoom = I, I === 1 && (f.panX = 0, f.panY = 0), O();
  }
  function M() {
    const I = lt();
    if (!I) return;
    const V = !Cl(f.yaw);
    V && r !== "back" ? (r = "back", R(I)) : !V && r === "back" && (r = "front", R(I));
  }
  const W = (I, V, K) => (V ? I.style.backgroundImage = `url("${V.replace(/"/g, "%22")}")` : I.style.backgroundColor = `hsl(${MT(K)} 45% 32%)`, I), rt = (I, V) => W(Pt("span", V), t.art(I), I.id), lt = () => n ? t.albums().find((I) => I.key === n) : void 0;
  function X(I) {
    const V = Yn(`rk-sp${I.playing ? " is-on" : ""}${n === I.key ? " is-out" : ""}`, "", () => _(I.key), `${I.title}${I.by ? ", " + I.by : ""}${I.playing ? ", playing now" : ""}`), K = Pt("span", "rk-sp-band");
    return K.append(Pt("span", "rk-sp-t", I.title), ...I.by ? [Pt("span", "rk-sp-b", I.by)] : []), V.append(rt(I, "rk-sp-art"), K), V.setAttribute("aria-expanded", String(n === I.key)), V;
  }
  function b(I) {
    const V = Yn(`rk-lp${I.playing ? " is-on" : ""}${n === I.key ? " is-out" : ""}`, "", () => _(I.key), `${I.title}${I.by ? ", " + I.by : ""}, vinyl${I.playing ? ", playing now" : ""}`);
    return V.append(rt(I, "rk-lp-art")), V.setAttribute("aria-expanded", String(n === I.key)), V;
  }
  function _(I) {
    if (n === I) {
      n = null, Ct(!0);
      return;
    }
    n = I, r = "front", o = !1, c = !0, d = a(), f = a(), Ct(!0), requestAnimationFrame(() => {
      var V;
      return (V = e.querySelector(".rk-out")) == null ? void 0 : V.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function G(I, V) {
    const K = Pt("div", `rk-rear ${V}`);
    K.append(Pt("b", "rk-rear-t", I.title), Pt("span", "rk-rear-b", [I.by, `${I.songs.length} ${I.songs.length === 1 ? "song" : "songs"}`, I.copy].filter(Boolean).join(" · ")));
    const N = Pt("ol", "rk-songs"), ot = NT(I.songs.length);
    N.style.setProperty("--cols", String(ot)), N.style.setProperty("--rows", String(Math.ceil(I.songs.length / ot))), I.songs.forEach((et, st) => {
      const Xt = Pt("li"), Vt = Yn("rk-song", "", () => t.play(I, et.id), `Play ${et.title}`);
      Vt.dataset.song = String(et.id), Vt.append(Pt("span", "rk-n", qd(st + 1)), Pt("span", "rk-st", et.title)), Xt.append(Vt), N.append(Xt);
    });
    const it = Pt("div", "rk-rear-f"), Y = Pt("span", "rk-bars");
    Y.setAttribute("aria-hidden", "true");
    for (const et of PT(I.id)) {
      const st = Pt("i");
      st.style.width = `${et}px`, Y.append(st);
    }
    return it.append(Pt("span", "rk-mark", I.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), Y), K.append(N, it), K;
  }
  function U(I) {
    const V = Yn("rk-cdisc", "", () => t.play(I), `Play ${I.title}`), K = W(Pt("span", "rk-cdisc-face"), t.art(I), I.id);
    return K.append(Pt("b", "rk-cdisc-t", I.title), Pt("span", "rk-cdisc-b", I.by), Pt("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Pt("span", "rk-hub")), V.append(K), V;
  }
  function tt(I) {
    const V = Pt("div", "rk-book"), K = Pt("div", "rk-book-h");
    K.append(Pt("b", "", I.title), Pt("span", "", I.by));
    const N = Pt("div", "rk-tiles");
    return N.style.setProperty("--cols", String(tw(I.songs.length))), N.style.setProperty("--rows", String(Math.ceil(I.songs.length / tw(I.songs.length)))), I.songs.forEach((ot, it) => {
      const Y = Yn("rk-tile", "", () => t.play(I, ot.id), `Play ${ot.title}`);
      Y.dataset.song = String(ot.id);
      const et = Pt("span", "rk-tile-art"), st = t.songArt(ot.id);
      st ? W(et, st, I.id) : (W(et, t.art(I), I.id), et.append(Pt("span", "rk-tile-no", qd(it + 1)))), et.append(Pt("span", "rk-tile-now", "▶ PLAYING")), Y.append(et, Pt("span", "rk-tile-t", `${qd(it + 1)} · ${ot.title}`)), N.append(Y);
    }), V.append(K, N), V;
  }
  function Z(I) {
    const V = Pt("div", "rk-stage rk-cdstage"), K = Pt("div", "rk-zoom"), N = Pt("div", "rk-case"), ot = Pt("div", "rk-face rk-tray");
    ot.append(U(I));
    const it = G(I, "rk-face rk-cd-rear"), Y = Pt("div", "rk-lid"), et = Pt("div", "rk-face rk-lid-out");
    et.append(rt(I, "rk-front-art"), Pt("span", "rk-hinge")), I.copy && et.append(Pt("span", "rk-sticker", `${I.copy} · CD`)), et.addEventListener("click", () => P(I, "open"));
    const st = Pt("div", "rk-face rk-lid-in");
    return st.append(tt(I)), Y.append(et, st), N.append(ot, it, Y), K.append(N), V.append(K), k(V), y = { stage: V, zoom: K, body: N, faces: { tray: ot, rear: it, lid: Y, out: et, in: st }, cd: !0 }, V;
  }
  function zt(I) {
    const V = Pt("div", "rk-stage rk-lpstage"), K = Pt("div", "rk-zoom"), N = Pt("div", "rk-lpwrap"), ot = Pt("div", "rk-jacket"), it = Yn("rk-rec", "", () => t.play(I), `Play ${I.title}`), Y = Pt("span", "rk-rec-spin");
    Y.append(W(Pt("span", "rk-rec-label"), t.art(I), I.id), Pt("span", "rk-rec-hole")), it.append(Y);
    const et = Pt("div", "rk-face rk-jk-front");
    et.append(rt(I, "rk-front-art")), I.copy && et.append(Pt("span", "rk-sticker", `${I.copy} · Vinyl`)), et.addEventListener("click", () => P(I, r === "out" ? "front" : "out"));
    const st = G(I, "rk-face rk-jk-back");
    return ot.append(it, et, st), N.append(ot), K.append(N), V.append(K), k(V), y = { stage: V, zoom: K, body: ot, faces: { front: et, back: st, rec: it, wrap: N }, cd: !1 }, V;
  }
  function _t(I) {
    const V = Pt("div", "rk-acts"), K = I.format === "cd", N = [Yn("rk-play", I.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(I))];
    I.playing && N.push(Yn("rk-btn", "Back to the radio", () => t.stop(I)));
    const ot = Yn("rk-btn", r === "back" ? "Front" : "Turn over", () => P(I, r === "back" ? "front" : "back"));
    K ? N.push(Yn("rk-btn", r === "open" ? "Close case" : "Open case", () => P(I, r === "open" ? "front" : "open")), ot) : N.push(Yn("rk-btn", r === "out" ? "Record back in" : "Take record out", () => P(I, r === "out" ? "front" : "out")), ot);
    const it = Yn("rk-btn", "Put away", () => {
      n = null, t.archive(I, !0), Ct(!0);
    });
    it.disabled = t.busy(), N.push(it), V.append(...N);
    const Y = [];
    if (K && r === "open") {
      const et = Pt("div", "rk-parts");
      et.setAttribute("role", "group"), et.setAttribute("aria-label", "What to look at");
      const st = [["book", "Booklet"], ["disc", "Disc"], ...ew() ? [["both", "Both"]] : []];
      for (const [Xt, Vt] of st) {
        const oe = Yn("rk-part", Vt, () => {
          s = Xt, Dt(), R(I);
        });
        oe.setAttribute("aria-pressed", String(s === Xt)), et.append(oe);
      }
      Y.push(et);
    }
    return Y.push(V, Pt("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom")), Y;
  }
  function Dt() {
    const I = lt();
    f.pitch = 0, f.zoom = 1, f.panX = 0, f.panY = 0, f.yaw = UT(f.yaw, r === "back"), f.lid = r === "open" ? 1 : 0, f.rec = r === "out" ? 0.78 : 0.3, f.shift = r === "open" && (I == null ? void 0 : I.format) === "cd" ? s === "book" ? 1 : s === "both" ? 0.5 : 0 : 0, O();
  }
  function P(I, V) {
    V === "open" && r !== "open" && (s = ew() ? "both" : "book"), r = V, Dt(), R(I);
  }
  function R(I, V) {
    const K = e.querySelector(".rk-out");
    if (!K) return;
    K.dataset.view = r, K.dataset.part = s, K.querySelectorAll(".rk-parts, .rk-acts, .rk-tip").forEach((ot) => ot.remove());
    const N = K.querySelector(".rk-close");
    for (const ot of _t(I)) K.insertBefore(ot, N);
    It();
  }
  function ut(I) {
    const V = Pt("div", `rk-out rk-${I.format}${c ? " is-enter" : ""}`);
    return c = !1, V.dataset.view = r, V.dataset.part = s, V.append(I.format === "cd" ? Z(I) : zt(I), ..._t(I), Yn("rk-close", "✕", () => {
      n = null, Ct(!0);
    }, "Put it back on the rack")), V;
  }
  function It() {
    const I = t.now(), V = lt(), K = !!(V != null && V.playing) && I.playing;
    e.querySelectorAll("[data-song]").forEach((N) => N.classList.toggle("is-now", !!(V != null && V.playing) && Number(N.dataset.song) === I.id)), e.querySelectorAll(".rk-cdisc, .rk-rec").forEach((N) => N.classList.toggle("is-spin", K));
  }
  function kt(I) {
    const V = Pt("div", "rk-arc");
    if (!I.length)
      return V.append(Pt("p", "rk-mute", "Nothing put away.")), V;
    for (const K of I) {
      const N = Pt("div", "rk-arc-row"), ot = Pt("span", "rk-arc-t");
      ot.append(Pt("b", "", K.title), Pt("small", "", [K.by, K.format === "vinyl" ? "Vinyl" : "", K.copy].filter(Boolean).join(" · "))), N.append(rt(K, "rk-arc-art"), ot, Yn("rk-btn", "Back on the rack", () => t.archive(K, !1))), K.removable && N.append(Yn("rk-btn rk-rm", "Remove", () => t.remove(K), `Remove ${K.title} from your player`));
      for (const it of N.querySelectorAll("button")) it.disabled = t.busy();
      V.append(N);
    }
    return V.append(Pt("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), V;
  }
  function Ct(I = !1) {
    const V = t.albums(), K = n ? V.find((vt) => vt.key === n) : void 0, N = JSON.stringify([V.map((vt) => [vt.key, vt.archived, vt.playing, vt.copy, vt.format, !!t.art(vt)]), n, K == null ? void 0 : K.songs.map((vt) => !!t.songArt(vt.id)), o, t.note(), t.busy()]);
    if (!I && N === i) {
      It();
      return;
    }
    i = N;
    const ot = V.filter((vt) => !vt.archived), it = V.filter((vt) => vt.archived);
    n && !ot.some((vt) => vt.key === n) && (n = null), u && (cancelAnimationFrame(u), u = 0), y = null;
    const Y = [], et = Pt("div", "rk-head");
    if (et.append(Pt("h3", "rk-h", "Your albums")), it.length || o) {
      const vt = Yn("rk-arc-btn", `Archived (${it.length})`, () => {
        o = !o, n = null, Ct(!0);
      });
      vt.setAttribute("aria-expanded", String(o)), et.append(vt);
    }
    Y.push(et);
    const st = t.note();
    st && Y.push(Pt("p", "rk-warn", st)), o && Y.push(kt(it));
    const Xt = ot.filter((vt) => vt.format === "cd"), Vt = ot.filter((vt) => vt.format === "vinyl");
    ot.length || Y.push(Pt("p", "rk-mute", it.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet."));
    const oe = (vt, ue, fe, an) => {
      if (!ue.length) return;
      const Ge = Pt("div", `rk-shelf ${an}`);
      Ge.setAttribute("role", "list"), Ge.setAttribute("aria-label", vt);
      for (const L of ue) {
        const J = fe(L);
        J.setAttribute("role", "listitem"), Ge.append(J);
      }
      Y.push(Pt("p", "rk-lab", `${vt} · ${ue.length.toLocaleString()}`), Ge);
      const T = ue.find((L) => L.key === n);
      T && Y.push(ut(T));
    };
    oe("CDs", Xt, X, "rk-cds"), oe("Vinyl", Vt, b, "rk-crate");
    const xt = [...e.querySelectorAll(".rk-shelf")].map((vt) => vt.scrollLeft);
    e.replaceChildren(...Y), [...e.querySelectorAll(".rk-shelf")].forEach((vt, ue) => {
      xt[ue] && (vt.scrollLeft = xt[ue]);
    }), y && (v(), JSON.stringify(d) !== JSON.stringify(f) && O()), It();
  }
  function de() {
    return t.albums().length ? (Ct(), e) : null;
  }
  return { render: de };
}
const DT = [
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
function FT(t) {
  for (const [e, n] of DT) if (n.test(t)) return e;
  return null;
}
const b2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), x2 = (t) => /Android/.test(t);
function jT(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : b2(e) ? "x-safari-" + n.href : x2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const RT = (t) => b2(t) ? "Safari" : x2(t) ? "Chrome" : "your browser", ua = "Xtrata Music player", zT = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function nw(t, e = (n) => n) {
  var o, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: ua, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of s) {
    const d = t.standIn === a && zT.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${ua} · ${e(a)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: ua, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: ua, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: ua, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: ua, detail: "Open on this device." });
    }
  return r;
}
const Zd = "xtrata.radio.novice", S2 = "xtrata.radio.novice.previewed.v1", rw = 6 * 6e4;
function VT(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(Zd, r), n = r;
    else {
      if (r === "0")
        return e.set(Zd, null), { on: !1, preview: !1 };
      n = e.get(Zd);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const GT = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, sw = (t) => GT.test(t ?? ""), XT = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, KT = {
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
}, YT = (t, e) => KT[t] ?? e;
function qT(t, e) {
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
const WT = "Make your player once, with Face ID or your fingerprint, and the music starts.", ZT = "Checking your player…", lh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function v2(t) {
  try {
    const e = JSON.parse(t.get(S2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function JT(t, e) {
  const n = v2(t).filter((r) => r !== e);
  n.push(e), t.set(S2, JSON.stringify(n.slice(-50)));
}
function Jd(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...lh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : lh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > rw ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > rw ? { ...t, phase: "done" } : t;
  }
}
const Tl = (t) => t.phase === "open" || t.phase === "playing";
function QT(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const t7 = [100, 250, 500, 1e3], e7 = (t, e = qr) => BigInt(t) * Mn(e);
function n7(t, e = qr, n = 0n) {
  const r = Xs - t - n;
  return r > 0n ? Number(r / Mn(e)) : 0;
}
function r7(t, e = qr, n = 0n) {
  const r = t === void 0 ? 0 : n7(t, e, n);
  return t7.map((s) => ({ plays: s, stx: e7(s, e), fits: t !== void 0 && s <= r }));
}
const s7 = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, o7 = (t) => s7[t.unit](t.amount), yn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Fl = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function i7(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Fl(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Fl(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Fl(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function a7(t) {
  let e = null, n = 0, r = "stx";
  const s = (i) => {
    var a;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const c = i.filter((d) => d.fits);
    n = ((a = c.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? c.at(-1)) == null ? void 0 : a.plays) ?? 0;
  };
  function o() {
    var y;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const c = r7(i.balance, i.fee, i.incoming);
    s(c);
    const a = QT(i.switches);
    (y = a.find((v) => v.id === r)) != null && y.on || (r = "stx");
    const d = [], f = yn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(yn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Fl(i.playsLeft, "play", "plays")} left.`));
    const u = i7(i.done);
    if (u && d.push(yn("p", "ppp-restock__done", u)), i.arriving)
      d.push(yn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(yn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(yn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = yn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const O of c) {
        const D = yn("button", "ppp-restock__pack" + (O.plays === n ? " is-on" : ""));
        D.type = "button", D.disabled = !O.fits, D.setAttribute("aria-pressed", String(O.plays === n)), D.append(yn("b", "", O.plays.toLocaleString()), yn("span", "", "plays")), D.onclick = () => {
          n = O.plays, o();
        }, v.append(D);
      }
      d.push(v);
      const m = yn("div", "ppp-restock__ways");
      m.setAttribute("role", "group"), m.setAttribute("aria-label", "How to pay");
      for (const O of a) {
        const D = yn("button", "ppp-restock__way" + (O.id === r ? " is-on" : ""));
        D.type = "button", D.disabled = !O.on, D.setAttribute("aria-pressed", String(O.id === r)), D.append(yn("b", "", O.label), yn("span", "", O.on ? O.blurb : "Soon")), D.onclick = () => {
          r = O.id, o();
        }, m.append(D);
      }
      d.push(m);
      const E = c.find((O) => O.plays === n);
      if (E && r === "stx") {
        const O = yn("div", "ppp-restock__pay"), D = o7({ unit: "microSTX", amount: E.stx }), k = yn("p", "ppp-restock__amount");
        k.append("Send ", yn("b", "", D), " to your player:"), O.append(k, yn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const C = yn("div", "ppp-restock__row");
        C.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => es(E.stx), "")), O.append(C), O.append(yn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(O);
      }
    }
    d.push(yn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const w = yn("button", "quiet ppp-connect__cancel", "Close");
    w.type = "button", w.onclick = () => e == null ? void 0 : e.close(), d.push(w), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = yn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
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
const ns = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), c7 = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function l7(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: c7(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function u7(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = ns(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function d7(t, e, n = "", r = 60) {
  const s = ns(e).split(/\s+/).filter(Boolean), o = ns(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = ns(c.artist), d = ns(c.title), f = String(c.id);
    if (o && a !== o) continue;
    let u = 0, w = !0;
    for (const y of s) {
      const v = y.replace(/^#/, "");
      if (d.includes(y)) u += d.startsWith(y) ? 0 : 1;
      else if (/^\d+$/.test(v) && f === v) u += 0;
      else if (a.includes(y)) u += 2;
      else if (/^\d+$/.test(v) && f.startsWith(v)) u += 3;
      else {
        w = !1;
        break;
      }
    }
    w && i.push({ s: c, rank: u });
  }
  return i.sort((c, a) => c.rank - a.rank || c.s.id - a.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const Lr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, ow = 12, f7 = 14, iw = (t) => [...t.trim()].length <= f7;
function h7(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Lr("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Lr("div", "hint"), d = Lr("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), f = Lr("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const u = Lr("div", "likesTools");
  u.append(c), e.artistsMount ? (t.replaceChildren(u, a, f), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, a, d, f), c.oninput = () => {
    s = c.value, y();
  };
  function w() {
    r === "loading" || r === "ready" || (r = "loading", y(), e.load().then((v) => {
      n = v, r = "ready", y();
    }, () => {
      r = "failed", y();
    }));
  }
  function y() {
    const v = e.locked();
    if (c.disabled = v, v) {
      if (a.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", e.leaveAlbum) {
        const C = Lr("button", "find-back", "Back to My player");
        C.type = "button", C.onclick = () => e.leaveAlbum(), a.append(" ", C);
      }
      d.replaceChildren(), f.replaceChildren();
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
      const C = Lr("button", "", "Try again");
      C.type = "button", C.onclick = () => {
        r = "idle", w();
      }, a.append(C), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const m = u7(n), E = (C, M, W, rt = "", lt = "") => {
      const X = Lr("button", "find-chip" + (lt ? " " + lt : "") + (M ? " is-on" : ""), C);
      return X.type = "button", X.setAttribute("aria-pressed", String(M)), rt && (X.title = rt), X.onclick = W, X;
    }, O = (C, M, W = "") => E(M, ns(C.name) === ns(o), () => {
      var rt;
      o = ns(C.name) === ns(o) ? "" : C.name, y(), o && e.artistsMount && ((rt = t.scrollIntoView) == null || rt.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${C.name}’s ${C.songs === 1 ? "song" : `${C.songs} songs`}`, W);
    if (e.grid) {
      const C = m.filter((rt) => iw(rt.name)), M = m.filter((rt) => !iw(rt.name)), W = i ? M : M.filter((rt) => ns(rt.name) === ns(o));
      d.replaceChildren(
        ...C.map((rt) => O(rt, rt.name)),
        ...M.length ? [E(i ? "Fewer artists" : `${M.length} more ${M.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, y();
        }, "", "find-more")] : [],
        ...W.map((rt) => O(rt, `${rt.name} · ${rt.songs}`, "find-chip--long"))
      );
    } else {
      const C = i ? m : m.slice(0, ow);
      d.replaceChildren(
        ...C.map((M) => O(M, `${M.name} · ${M.songs}`)),
        ...m.length > ow ? [E(i ? "Fewer artists" : `All ${m.length} artists`, !1, () => {
          i = !i, y();
        })] : []
      );
    }
    const D = d7(n, s, o), k = e.current();
    f.replaceChildren(...D.songs.map((C) => {
      var rt, lt;
      const M = Lr("li", "lrow" + (C.id === k ? " now" : "")), W = Lr("button", "lt", C.title);
      if (W.type = "button", W.title = `Play “${C.title}”${C.artist ? ` by ${C.artist}` : ""}`, W.onclick = () => e.play(C.id), (rt = e.explicit) != null && rt.call(e, C.id)) {
        const X = Lr("span", "exp", "E");
        X.title = "Explicit lyrics: only plays when you choose it", W.append(" ", X);
      }
      if ((lt = e.liked) != null && lt.call(e, C.id)) {
        const X = Lr("span", "find-liked", "♥");
        X.title = "You like this song", X.setAttribute("role", "img"), X.setAttribute("aria-label", "Liked"), M.append(W, X);
      } else M.append(W);
      return M.append(Lr("span", "find-by", `${C.artist ? C.artist + " · " : ""}#${C.id}`)), M;
    })), a.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${m.length.toLocaleString()} artists. Search, or pick an artist.` : D.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : D.total > D.songs.length ? `Showing ${D.songs.length} of ${D.total.toLocaleString()}. Type more to narrow it down.` : `${D.total} ${D.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: w, refresh: y };
}
function p7(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const aw = (t, e, n) => J1(t2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), g7 = 317, y7 = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, w7 = 15 * 6e4, m7 = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function Qd(t, e) {
  return t.standalone ? null : e ? "prompt" : m7(t) ? "ios" : null;
}
const wa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function b7(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function x7(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Cr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, S7 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function v7(t, e, n = "safari") {
  const r = x7(n), s = Cr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", wa.title);
  const o = Cr("div", "a2hs-card"), i = Cr("div", "a2hs-head"), c = Cr("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = Cr("div");
  a.append(Cr("h2", "", wa.title), Cr("p", "", wa.body)), i.append(c, a);
  const d = Cr("ol", "a2hs-steps");
  r.steps.forEach((w, y) => {
    const v = Cr("li");
    v.append(Cr("i", "", String(y + 1)), Cr("span", "", w)), d.append(v);
  });
  const f = Cr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(S7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Cr("button", "a2hs-close", wa.close);
  return u.type = "button", u.onclick = e, o.append(i, d, u), s.append(o, f), s.onclick = (w) => {
    w.target === s && e();
  }, s;
}
function k7(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : Qd(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", wa.label), t.button.title = wa.label, t.button.onclick = () => {
    var c;
    const i = Qd(t.env(), !!e);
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
    i === "ios" && !n && (n = v7(t.icon, s, b7(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Qd(t.env(), !!e) };
}
const cw = document.getElementById("ppp");
cw && A7(cw);
function A7(t) {
  var Op;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = ex(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const g = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), h = await g.json().catch(() => ({}));
    if (!g.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${g.status}).`);
    return h;
  }, a = RL({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => c("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await c("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var g;
      const p = (await c("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((g = p == null ? void 0 : p.find((h) => h.listening === l)) == null ? void 0 : g.main) ?? null;
    },
    saveLink: async (l) => {
      await c("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((ht, At) => {
        i.addEventListener("load", () => ht(), { once: !0 }), setTimeout(() => At(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const g = new X2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), j = (ht, At) => h.has(ht) ? g.request(ht, At) : Promise.race([
        g.request(ht, At),
        new Promise((Et, ae) => setTimeout(() => ae(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await j("listening.status"), { request: j };
    },
    chain: {
      verify: AL,
      balance: $L,
      account: EL,
      owner: IL,
      broadcast: LL,
      transaction: CL,
      confirmedNonce: async (l) => {
        const p = await Wo(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Ld({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, g) => new Promise((h, j) => hy({
      recipient: p,
      amount: g.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Bl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ht) => h(ht.txId || ""),
      onCancel: () => j(new Error("Deposit cancelled. Nothing was sent.")),
      onError: j
    })),
    validate: TL,
    tabLock: (l) => new Promise((p) => {
      const g = navigator.locks;
      if (!(g != null && g.request)) {
        p(!0);
        return;
      }
      g.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (h) => {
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
    changed: () => ke(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, g;
      return m.funder(l, () => ML(l, Wo), !!((g = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && g.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await c("/radio/gift/for?wallet=" + encodeURIComponent(l)), g = p == null ? void 0 : p.gift;
      if (!g) return null;
      if (typeof g.returnTo != "string" || typeof g.treasury != "string") throw new Error("Unreadable gift record.");
      return {
        returnTo: g.returnTo,
        from: typeof g.from == "string" ? g.from : null,
        source: String(g.source ?? ""),
        amount: String(g.amount ?? "0"),
        treasury: g.treasury,
        state: g.state === "sending" ? "sending" : "arrived",
        player: g.player ?? null,
        ...g.drop === "players" || g.drop === null ? { drop: g.drop } : {}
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
      const g = await c("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (g == null ? void 0 : g.record) != "string" || typeof (g == null ? void 0 : g.signature) != "string" || !Number.isSafeInteger(g == null ? void 0 : g.cls) || !Number.isSafeInteger(g == null ? void 0 : g.number) || !Number.isSafeInteger(g == null ? void 0 : g.plays)) throw new Error("Unreadable award note.");
      return { cls: g.cls, number: g.number, plays: g.plays, record: g.record, signature: g.signature, name: typeof g.name == "string" ? g.name : null };
    },
    history: (l, p) => HL(l, (g) => Wo(g), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const g = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), h = Array.isArray(g == null ? void 0 : g.rows) ? g.rows.find((j) => (j == null ? void 0 : j.id) === p) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((j) => typeof j == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => no(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, g, h, j, ht) => new Promise((At, Et) => hy({
    recipient: h,
    amount: j.toString(),
    memo: ht,
    stxAddress: g,
    network: new Bl(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (ae) => At(ae.txId || ""),
    onCancel: () => Et(new Error(p)),
    onError: Et
  })), f = (l, p) => new Promise((g, h) => {
    const [j, ht] = p.split.contract.split(".");
    BI({
      contractAddress: j,
      contractName: ht,
      functionName: "send-many",
      functionArgs: gL({ ...p.split, memo: p.memo }),
      postConditionMode: ti.Deny,
      postConditions: [rI(l, Na.Equal, BigInt(p.amount))],
      network: new Bl(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (At) => g(At.txId || ""),
      onCancel: () => h(new Error("Payment cancelled. Nothing was sent.")),
      onError: h
    });
  }), u = (l) => m.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, w = (l) => u(l) && l.canForget ? () => {
    y.start(l), ke(a.snapshot());
  } : null, y = AT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => u(l),
    who: (l) => ie(l),
    changed: () => ke(a.snapshot()),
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
  }), v = () => ({ quick: !!m.incomingStarter(), ...y.claiming() ? { another: !0 } : {} }), m = RC({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, g, h) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, g, h),
    sign: (l, p) => Ld({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => u(l),
    replaceOld: (l) => w(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, g, h) => {
      M.invalidate(), await a.albumArriving(l, p, g, h);
    } },
    who: (l) => ie(l),
    changed: () => ke(a.snapshot()),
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
      if (!li()) return;
      const p = a.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let O;
  const D = (l) => {
    l !== O && (O = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, k = document.getElementById("mastersBox"), C = k ? _T(k, {
    json: c,
    now: Date.now,
    changed: () => ke(a.snapshot()),
    signEdition: (l, p, g) => a.signEdition(l, p, g),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, g;
      (g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, M = JC({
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
    changed: () => ke(a.snapshot()),
    archived: (l) => U.isArchived(l)
  }), W = {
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
  }, rt = VT(location.search, W);
  rt.on && (document.documentElement.dataset.novice = rt.preview ? "preview" : "1");
  const lt = (l) => rt.on && l.solo, X = rt.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), b = X ? document.getElementById("album") : null, _ = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, G = b ? Xy(b, _) : null, U = kT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Ld({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, g, h) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, g, h),
    paySplit: f,
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      M.invalidate(), ke(a.snapshot());
    },
    copies: (l, p) => {
      var g;
      return m.copies(l, p, ((g = a.snapshot().gate) == null ? void 0 : g.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => We(l, !0),
    who: (l) => ie(l),
    art: { song: (l, p) => p && Vo(String(l)) || Od(String(l)), cover: (l) => hc(l) },
    audition: wT({
      changed: () => ke(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => ke(a.snapshot()),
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
  }), tt = b ? vT(b) : null, Z = "xtrata.radio.award.later.v1";
  let zt = "ready", _t = !1, Dt = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Z) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), P = !1;
  const R = "xtrata.radio.tier.v1";
  let ut = (() => {
    const l = W.get(R);
    return Al(l) ? vi(l) : null;
  })();
  const It = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function kt(l) {
    var j;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ht = null;
      try {
        ht = l.gift && !l.gift.player && l.gift.drop === "players" ? PC(BigInt(l.gift.amount)) : null;
      } catch {
        ht = null;
      }
      ((j = l.award) == null ? void 0 : j.state) === "claimed" && l.award.holds === !1 && (ht = null), ((ht == null ? void 0 : ht.id) ?? null) !== ((ut == null ? void 0 : ut.id) ?? null) && (ut = ht, W.set(R, ht ? ht.id : null));
    }
    const p = document.documentElement;
    ut ? p.dataset.tier = ut.id : delete p.dataset.tier;
    const g = document.querySelector("#ppp .ppp-head h3");
    if (!g) return;
    let h = g.querySelector(".ppp-tier");
    if (!ut) {
      h == null || h.remove();
      return;
    }
    h || (h = B("span", "", "ppp-tier"), g.append(h)), h.dataset.tier = ut.id, h.textContent = `${ut.mark} ${ut.name.toUpperCase()} PLAYER`, h.title = `A ${ut.name} player from the Xtrata Music giveaway`;
  }
  const Ct = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), de = document.getElementById("a2hs");
  de && k7({
    button: de,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Ct })
  });
  let I = rt.on ? g7 : null, V = !1, K = 0, N = "";
  rt.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : y7(l == null ? void 0 : l.song) ? l.song : I;
    p !== I && !V && (I = p, ke(a.snapshot()));
  }).catch(() => {
  });
  const ot = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), it = (l) => {
    var h, j, ht;
    if (!V || I === null) return !1;
    if (Date.now() - K > w7 || l.step === "ready")
      return l.step !== "ready" && (V = !1), !1;
    const p = (j = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : j.call(h), g = Number((ht = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ht.tokenId);
    return Date.now() - K < 2e4 && !Number.isSafeInteger(g) ? !0 : g !== I ? (V = !1, !1) : !0;
  };
  function Y() {
    const l = window.XtrataRadio;
    if (!(I === null || !(l != null && l.playToken))) {
      V = !0, K = Date.now(), a.holdFirstPlay(), ke(a.snapshot());
      try {
        l.playToken(I);
      } catch {
        V = !1;
      }
    }
  }
  const et = () => {
    var h, j;
    if (!V || I === null) return null;
    const l = (j = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : j.call(h), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === I ? l.nowPlaying : null, g = Wu.get(I);
    return { title: (p == null ? void 0 : p.title) || (g == null ? void 0 : g.title) || "", artist: (p == null ? void 0 : p.artist) || (g == null ? void 0 : g.artist) || "", art: `/radio/artwork?id=${I}`, playing: !!(l != null && l.playing) };
  }, st = rt.on && b ? aT(b) : null, Xt = Date.now();
  let Vt = !1, oe = null, xt = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const vt = () => {
    xt = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    ke(a.snapshot());
  }, ue = (l, p) => {
    var ht;
    if (!st || p || xt) return null;
    if (!l.gate || l.step === "loading" || (Vt = !0), !Vt) return Date.now() - Xt < 1e4 ? "checking" : null;
    if (!lt(l) || y.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return m.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((ht = l.gift) != null && ht.player), j = h && !l.entries.some((At) => At.kind === "play");
    return l.step === "fund" && j ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (oe === "landed" || oe === "arriving" && (j || V)) ? "landed" : l.step === "loading" && oe !== "checking" ? oe : null;
  };
  let fe = !1;
  const an = (() => {
    try {
      return p7(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function Ge(l, p, g = [], h) {
    if (!st) return;
    const j = h !== void 0 ? h : ue(l, p);
    if (oe = j, delete document.documentElement.dataset.noviceBoot, !j) {
      st.render(null, p);
      return;
    }
    const ht = [...g];
    j === "arriving" && l.arrival && ht.push(tr(l.arrival)), l.step === "unsupported" ? ht.push(B("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ht.push(B("p", l.error, "ppp-warn"));
    const At = j === "gift" ? m.incomingStarter() : null;
    At && (I === null || an) && !fe && l.step === "intro" && !l.busy && !l.armed && !l.error && !Ms && (fe = !0, a.create({ quick: !0, ...y.claiming() ? { another: !0 } : {} })), st.render({
      mode: j,
      status: ht,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !Ms,
      plays: At ? At.plays : j === "landed" ? l.playsLeft : null,
      from: (At == null ? void 0 : At.from) ?? null,
      tier: ut,
      mystery: It,
      spot: ot,
      installed: Ct,
      intro: At && I !== null && !an && l.step === "intro" ? { ready: !0 } : null,
      now: et(),
      albums: j === "landed" ? Kt.map((Et) => ({ title: Et.title, by: Et.subtitle, cover: hc(Et.cover), run: () => {
        vt(), We(Et, !0);
      } })) : [],
      claimNew: j === "back" ? u(l) : null,
      replaceOld: j === "back" ? w(l) : null,
      start: () => {
        At && I !== null && !an && Y(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => J(),
      full: () => {
        var Re, Ae, Zt;
        const Et = window.XtrataRadio, ae = j === "landed" && !((Ae = (Re = Et == null ? void 0 : Et.getState) == null ? void 0 : Re.call(Et)) != null && Ae.playing);
        V = !1, vt(), ae && ((Zt = Et == null ? void 0 : Et.playPause) == null || Zt.call(Et));
      }
    });
  }
  st && setTimeout(() => {
    Vt || ke(a.snapshot());
  }, 10100), _c(() => {
    (st != null && st.showing() || document.documentElement.dataset.asking || U.wantsArt()) && ke(a.snapshot());
  });
  const L = a7({
    input: () => {
      var j, ht, At, Et;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (j = l.likeFunds) == null ? void 0 : j.balance };
      if (!p.address) return null;
      const g = l.slot === 0 ? l.entries : [], h = g.filter((ae) => ae.kind === "play" && ae.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : ls(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ht = l.gate) == null ? void 0 : ht.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((At = l.gate) == null ? void 0 : At.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((ae) => ae.recipient)).size, likes: g.filter((ae) => ae.kind === "like" && ae.status === "confirmed" && ae.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Et = l.likeFunds) != null && Et.pending)
      };
    },
    copyButton: (l, p, g, h) => Mr(l, p, g, h, () => {
      ke(a.snapshot());
    })
  }), J = () => {
    if (!a.snapshot().unproven) {
      L.open();
      return;
    }
    a.prove().then((l) => {
      l && L.open();
    });
  }, at = document.getElementById("albumList"), St = at ? Xy(at, _, { list: !0 }) : null, Ut = "xtrata.radio.album.last.v1", re = () => {
    try {
      const l = JSON.parse(localStorage.getItem(Ut) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Te = "";
  const se = (l) => {
    const p = JSON.stringify(l);
    if (p !== Te) {
      Te = p;
      try {
        localStorage.setItem(Ut, p);
      } catch {
      }
    }
  };
  let qt = null;
  window.XtrataRadioLikeHandler = (l) => {
    var g;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (g = a.snapshot().likeFunds) != null && g.album && (Ce = !0), Zr();
    const p = jr(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let pn;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Bn = (l) => {
    var g, h;
    const p = window.XtrataRadioListeningIdentity();
    p !== pn && (pn = p, (h = (g = window.XtrataRadio) == null ? void 0 : g.refreshLikes) == null || h.call(g));
  };
  let Kt = [], He = 0, cn = !1, ve = null;
  const un = (l) => {
    var p, g;
    cn || !((g = (p = l.gate) == null ? void 0 : p.gifts) != null && g.enabled) || Date.now() - He < 6e4 || (He = Date.now(), c("/radio/gift/featured").then((h) => {
      Kt = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((j) => j && typeof j.id == "string" && typeof j.title == "string" && Array.isArray(j.tracks) && j.tracks.length > 0).slice(0, 6), cn = !0, Kt.length && ke(a.snapshot());
    }).catch(() => {
    }));
  }, Be = (l) => {
    var p;
    return ve && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? ve : null;
  }, We = (l, p = !1) => {
    var h, j;
    ve = l, ke(a.snapshot());
    const g = l && p ? Yr(l)[0] : null;
    g && ((j = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || j.call(h, g.id));
  }, Zn = /* @__PURE__ */ new Map(), Wr = () => {
    var Et, ae, Re, Ae, Zt, Ue, Ot, _e, ne;
    const l = a.snapshot(), p = [], g = /* @__PURE__ */ new Set(), h = (Rt) => Yr(Rt).map((nn) => ({ id: nn.id, title: nn.title }));
    Zn.clear();
    const j = l.slot === 0 && !((Et = l.gift) != null && Et.player);
    for (const Rt of Kt)
      g.add(Rt.id), Zn.set(Rt.id, Rt), p.push({ key: "f:" + Rt.id, id: Rt.id, title: Rt.title, by: Rt.subtitle, format: "cd", songs: h(Rt), removable: !1, archived: U.isArchived(Rt.id), playing: j && (ve == null ? void 0 : ve.id) === Rt.id });
    const ht = new Set(M.all().map((Rt) => {
      var nn;
      return (nn = Rt.player) == null ? void 0 : nn.id;
    }).filter(Boolean)), At = new Map(U.all().map((Rt) => [Rt.id, Rt]));
    for (const Rt of U.all()) {
      if (g.has(Rt.id) || ht.has(Rt.id)) continue;
      g.add(Rt.id), Zn.set(Rt.id, Rt);
      const nn = (Re = (ae = Rt.edition) == null ? void 0 : ae.content) == null ? void 0 : Re.size;
      p.push({
        key: "r:" + Rt.id,
        id: Rt.id,
        title: Rt.title,
        by: Rt.subtitle || ie(Rt.artist),
        format: ((Zt = (Ae = Rt.edition) == null ? void 0 : Ae.content) == null ? void 0 : Zt.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(Rt),
        ...Rt.copy ? { copy: nn ? `No. ${Rt.copy} of ${nn.toLocaleString()}` : `No. ${Rt.copy}` } : {},
        removable: !0,
        archived: U.isArchived(Rt.id),
        playing: j && (ve == null ? void 0 : ve.id) === Rt.id
      });
    }
    for (const Rt of M.all()) {
      const nn = Rt.player;
      if (!nn) continue;
      Zn.set("s:" + Rt.slot, nn);
      const Ln = At.get(nn.id), Ds = (Ot = (Ue = Ln == null ? void 0 : Ln.edition) == null ? void 0 : Ue.content) == null ? void 0 : Ot.size;
      p.push({
        key: "s:" + Rt.slot,
        id: nn.id,
        title: nn.title,
        by: nn.subtitle,
        format: ((ne = (_e = Ln == null ? void 0 : Ln.edition) == null ? void 0 : _e.content) == null ? void 0 : ne.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(nn),
        ...Ln != null && Ln.copy ? { copy: Ds ? `No. ${Ln.copy} of ${Ds.toLocaleString()}` : `No. ${Ln.copy}` } : {},
        removable: !1,
        archived: U.isArchived(nn.id),
        playing: l.slot === Rt.slot
      });
    }
    return p;
  }, A = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), z = (l) => {
    var p, g;
    l && ((g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l));
  }, nt = OT({
    albums: Wr,
    songArt: (l) => Vo(String(l)) || Od(String(l)) || "",
    now: () => {
      var g, h, j;
      const l = (h = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : h.call(g), p = Number((j = l == null ? void 0 : l.nowPlaying) == null ? void 0 : j.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var h;
      const p = Zn.get(l.key.startsWith("s:") ? l.key : l.id), g = p ? (h = Yr(p)[0]) == null ? void 0 : h.id : void 0;
      return (p == null ? void 0 : p.cover) != null && hc(p.cover) || ((p == null ? void 0 : p.cover) != null ? Vo(String(p.cover)) : "") || (g ? Vo(String(g)) : "");
    },
    play: (l, p) => {
      const g = a.snapshot();
      if (l.key.startsWith("s:")) {
        const ht = Number(l.key.slice(2));
        if (g.slot === ht) {
          z(p), A();
          return;
        }
        Promise.resolve(a.openAlbum(ht)).then(() => {
          const At = a.snapshot();
          if (At.slot !== ht || At.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => z(p), 300), A();
        });
        return;
      }
      const h = Zn.get(l.id);
      if (!h) return;
      const j = () => {
        if (l.playing && !p) {
          A();
          return;
        }
        We(h, !p), z(p), A();
      };
      g.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && j();
      }) : j();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : We(null);
    },
    archive: (l, p) => void U.putAway(l.id, p),
    remove: (l) => void U.removeAlbum(l.id),
    note: () => U.note(),
    busy: () => U.busy()
  });
  let F = lh(), dt = null;
  const yt = (l) => {
    const p = rt.preview && !Ms && l.step === "intro" ? m.incomingAlbum() : null;
    return p ? (F = Jd(F, { kind: "offer", album: p.player.id, already: v2(W).includes(p.player.id) }), Tl(F) ? p.player : null) : (F = Jd(F, { kind: "withdraw" }), null);
  }, Yt = (l) => {
    const p = F.phase;
    F = Jd(F, l), F.phase !== p && (F.album && (F.phase === "playing" || F.phase === "done") && JT(W, F.album), ke(a.snapshot()));
  };
  setInterval(() => {
    F.phase === "playing" && Yt({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Ft = "", ee, De = !1, he = !1, Le;
  const Fe = (l, p) => {
    var nn, Ln, Ds, br, Ja, co, te, ze, Ke, er;
    const g = window.XtrataRadio;
    if (!(g != null && g.setGiftPlayer) || !(g != null && g.setGiftStop)) return;
    const h = p.depositPending && l.step === "fund" && ((nn = l.giftStop) == null ? void 0 : nn.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, j = dt, ht = it(l), At = h ? lt(l) ? YT(h.reason, h.text) : h.text : null, Et = j || ht ? null : At ?? (e && (!((Ln = l.gate) != null && Ln.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), ae = l.slot === 0 && !((Ds = l.gift) != null && Ds.player) && !l.entries.some((lo) => lo.kind === "play"), Re = !!st && !xt && lt(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && ae), Ae = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Re, Zt = !!Et && !Ae, Ue = Zt ? null : Et;
    Zt !== Le && ((br = g.setSample) == null || br.call(g, Zt), Le = Zt), Ue && Ue !== ee && (g.setGiftStop(Ue), ee = Ue);
    const Ot = l.step === "off" || l.step === "elsewhere" ? null : ((Ja = l.gift) == null ? void 0 : Ja.player) ?? j ?? Be(l) ?? null, _e = Ot ? Ot.id + ":" + Ot.cover + ":" + Ot.tracks.map((lo) => lo.id).join(",") : "";
    _e !== Ft && (g.setGiftPlayer(Ot ? { id: Ot.id, title: Ot.title, subtitle: Ot.subtitle, tracks: Yr(Ot).map((lo) => lo.id), hidden: ((co = lL(Ot)) == null ? void 0 : co.id) ?? null, cover: Ot.cover } : null), Ft = _e), Ue !== ee && (g.setGiftStop(Ue), ee = Ue);
    const ne = !ht && (h == null ? void 0 : h.reason) === "arriving";
    ne !== he && ((te = g.setGiftWait) == null || te.call(g, ne), he = ne);
    const Rt = !!Ot && (!!j || !!((ze = l.albumLock) != null && ze.locked));
    Rt !== De && ((Ke = g.setGiftLock) == null || Ke.call(g, Rt), De = Rt), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((er = g.forgetWallets) == null || er.call(g));
  };
  let Ce = !1;
  const gn = /* @__PURE__ */ new Map(), xn = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let g = gn.get(l.listening);
    return g === void 0 && (g = Date.now(), gn.set(l.listening, g)), Date.now() - g < pu ? g : null;
  }, Nn = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && gn.has(l.listening), Ze = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", ls = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > wn ? Number((l - wn) / p) : 0;
  }, Pn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), Xa = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Dr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, B = (l, p = "", g = "") => {
    const h = document.createElement(l);
    return p && (h.textContent = p), g && (h.className = g), h;
  }, Nt = (l, p, g = "") => {
    const h = B("button", l, g);
    return h.type = "button", h.onclick = p, h;
  }, In = (l, p) => {
    const g = B("a", l);
    return g.href = p, g.target = "_blank", g.rel = "noopener", g;
  }, to = 6, ri = 20;
  let mr = !1, Jn = !1;
  const lr = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  _c(() => {
    Jn && ke(a.snapshot());
  });
  let _s = null, Fr = location.hash === "#give";
  Fr && history.replaceState(null, "", location.pathname + location.search);
  let eo = !1;
  const si = EC((l) => AC({ address: l, network: "mainnet" }), () => ke(a.snapshot())), no = (l) => si.get(l), Ms = FT(navigator.userAgent), Ka = (l, p) => {
    const g = navigator.userAgent, h = RT(g), j = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ht = [B("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${rt.on ? "player" : "listening wallet"}${p ? rt.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], At = B("div", "", "ppp-open-row"), Et = jT(j, g);
    if (Et) {
      const ae = B("a", `Open in ${h}`, "primary ppp-open-in");
      ae.href = Et, ae.dataset.homeAction = "radio:open-in-browser", At.append(ae);
    }
    return At.append(Mr("copy-page-link", "Copy link", () => j, Et ? "" : "primary", () => ke(a.snapshot()))), ht.push(At, B("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), ht;
  }, ie = (l) => no(l) ?? Ze(l), Yi = (l) => l.slice(0, 2).map(ie).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), oi = /* @__PURE__ */ new Map();
  let Ns = !1;
  const ro = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Zr = () => {
    Ns || (Ns = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const g = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(g) && oi.set(g, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      ke(a.snapshot());
    }).catch(() => {
      Ns = !1;
    }));
  }, jr = (l, p) => {
    const g = oi.get(l), h = Ny(l, [g == null ? void 0 : g.title, p == null ? void 0 : p.title].find((ht) => !ro(ht)) || ""), j = _y(l, (g == null ? void 0 : g.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: h, artist: j };
  }, us = (l) => {
    const { title: p, artist: g } = jr(l.song, l);
    return p ? `“${p}”${g ? ` — ${g}` : ""}` : `Song #${l.song}${g ? ` — ${g}` : ""}`;
  }, ii = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, ai = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function qi(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function Qn(l, p, g = "", h) {
    const j = B("dt", l), ht = B("dd", p, g);
    return h && ht.append(" ", h), [j, ht];
  }
  const ur = document.getElementById("ppp-top"), Ps = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, Er = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, Jr = () => {
    var p, g;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      Er();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((g = l.giftStop) == null ? void 0 : g.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      J();
      return;
    }
    Ps();
  };
  ur && (ur.onclick = Jr);
  const ds = (l, p, g, h = "") => l.standIn && !l.mainConnected ? Nt(`Connect ${ie(l.standIn)} to add STX`, Er, h) : Nt(p, g, h), $r = (l) => {
    a.useLinked(l).then(() => Ps());
  };
  let tn = null;
  const Wi = () => {
    const l = nw(a.snapshot(), ie);
    return l.length ? tn || (tn = new Promise((p) => {
      var Ae;
      const g = B("dialog", "", "ppp-connect");
      g.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const j = (Zt) => {
        h = Zt, g.close();
      };
      g.addEventListener("close", () => {
        g.remove(), tn = null, p(h);
      }), g.addEventListener("click", (Zt) => {
        Zt.target === g && j(null);
      });
      const ht = (Zt, Ue, Ot, _e, ne = !1) => {
        const Rt = B("button", "", "ppp-connect__opt " + Ot);
        return Rt.type = "button", Rt.disabled = ne, Rt.onclick = _e, Rt.append(B("b", Zt), B("span", Ue)), Rt;
      }, At = B("h2", "Connect to Xtrata Music", "ppp-connect__title");
      At.id = "ppp-connect-title";
      const Et = l.map((Zt) => ht(Zt.label, Zt.detail, "is-music", () => {
        if (j("music"), Zt.action === "linked" && Zt.main) {
          $r(Zt.main);
          return;
        }
        const Ue = nw(a.snapshot(), ie).find((Ot) => Ot.action !== "linked");
        (Ue == null ? void 0 : Ue.action) === "create" ? a.create() : (Ue == null ? void 0 : Ue.action) === "unlock" && a.unlock(), Ps();
      }, !!Zt.disabled)), ae = ht("Xverse or Leather", "If you already use one.", "is-stacks", () => j("stacks")), Re = Nt("Cancel", () => j(null), "quiet ppp-connect__cancel");
      g.append(At, ...Et, ae, Re), document.body.appendChild(g), g.showModal(), (Ae = Et.find((Zt) => !Zt.disabled)) == null || Ae.focus();
    }), tn) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = Wi;
  const Hn = document.getElementById("playerId");
  let fs = 0, Hs = "";
  Hn && (Hn.onclick = async () => {
    const l = Hn.dataset.address;
    if (!l) return;
    const p = await w2(l);
    fs = Date.now(), Hn.classList.toggle("is-copied", p), Hn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - fs >= 1400 && (Hn.classList.remove("is-copied"), Hs = "", Zi(a.snapshot()));
    }, 1500);
  });
  function Zi(l) {
    if (!Hn) return;
    const p = Wy(l);
    if (Hn.hidden = !p, !p) {
      delete Hn.dataset.address, Hs = "";
      return;
    }
    if (Date.now() - fs < 1400) return;
    const g = no(p), h = g ? $T(g) : ET(p);
    if (h + p === Hs) return;
    Hs = h + p, Hn.dataset.address = p, Hn.classList.toggle("is-name", !!g), Hn.querySelector(".who-t").textContent = h;
    const j = `Your player${g ? ` · ${g}` : ""} · ${p}. Tap to copy the address.`;
    Hn.title = j, Hn.setAttribute("aria-label", j);
  }
  function so(l) {
    if (Zi(l), !ur) return;
    const p = (j, ht, At) => {
      ur.hidden = !1, ur.className = "ppp-top" + (ht ? " is-" + ht : ""), ur.replaceChildren(B("span", "", "dot"), document.createTextNode(j)), ur.title = At;
    }, g = (j) => {
      p("", "on", "Every play counts for the song’s owner");
      const ht = B("span");
      ht.append(`${j.toLocaleString()} plays`, B("span", " left", "ppp-top-left")), ur.append(ht);
    }, h = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        ur.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        ur.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${ie(l.linked)}`, "warn", `This device's listening wallet belongs to ${ie(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((j) => j.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && h > 0 && !l.giftStop ? g(h) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const en = document.getElementById("pppNudge"), ci = document.getElementById("onair");
  (Op = en == null ? void 0 : en.querySelector("button")) == null || Op.addEventListener("click", () => Jr());
  const oo = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, Ya = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, Us = document.getElementById("claimCard");
  let Os = !1, io = 0, x = 0;
  function $(l) {
    if (!Us) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !Os && (Os = !0, c("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (io = h.free, x = h.total, $(a.snapshot()));
    }).catch(() => {
    })), Us.hidden = !(p && io > 0);
    const g = Us.querySelector(".claim-n");
    g && io > 0 && (g.textContent = `${io.toLocaleString()} of ${x.toLocaleString()} left`);
  }
  const q = document.getElementById("youStatus");
  function pt(l) {
    if (!q || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, g = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    q.dataset.on = g ? "1" : "0";
    const j = q.querySelector("b"), ht = q.querySelector(".you-status__t > span");
    !j || !ht || (j.textContent = g ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", ht.textContent = g ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function Wt(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, g = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, j = l.step === "elsewhere" && !e, ht = g || h || j ? "" : oo[l.step] ?? "", At = g ? "on" : j ? "free" : ht ? "off" : "";
    At ? document.documentElement.dataset.ppp = At : delete document.documentElement.dataset.ppp, ci && (ci.hidden = !At || At === "free", ci.querySelector(".onair-sub").textContent = g ? `${p.toLocaleString()} plays left` : "Plays off"), en && (en.hidden = At !== "off" && At !== "free", en.classList.toggle("is-free", At === "free"), At === "free" ? (en.querySelector(".nudge-t").textContent = "You’re on the free player", en.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", en.querySelector("button").textContent = "Get a player") : At === "off" && (en.querySelector(".nudge-t").textContent = ht, en.querySelector(".nudge-s").textContent = lt(l) && l.step === "intro" ? WT : "Until then you hear the first 30 seconds of each song.", en.querySelector("button").textContent = Ya[l.step] ?? "Start"));
  }
  let ct = "";
  function jt(l) {
    const p = B("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(B("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(B("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const g = B("input");
    g.type = "text", g.placeholder = "SP… address to send returns to", g.autocomplete = "off", g.spellcheck = !1, g.setAttribute("aria-label", "Address to return funds to"), g.value = ct, g.oninput = () => {
      ct = g.value;
    };
    const h = Nt(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(g.value), ct = "";
    }, "tiny");
    return p.append(g, " ", h), l.returnToKind === "chosen" && p.append(" ", Nt("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const Ht = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function S() {
    const l = B("p", Ht + " ", "ppp-mute");
    return l.append(In("Xverse", "https://www.xverse.app/download"), " · ", In("Leather", "https://leather.io/install-extension")), l;
  }
  let H = "";
  const Q = (l) => {
    const p = document.documentElement, g = l.solo && !l.main ? l.listening ? Ze(l.listening) : "new" : "", h = KL() ? "1" : "", j = l.standIn && !l.mainConnected ? ie(l.standIn) : "";
    `${g}|${h}|${j}` !== H && (H = `${g}|${h}|${j}`, g ? p.dataset.pppSolo = g : delete p.dataset.pppSolo, j ? p.dataset.pppAs = j : delete p.dataset.pppAs, h ? p.dataset.pppWalletInstalled = h : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => ke(a.snapshot()), l);
  function wt(l, p = "") {
    const g = B("div", "", "ppp-topup"), h = Ne(l);
    g.append(B("span", "Add plays from My player: ", "ppp-mute"));
    for (const j of Dl) {
      const ht = Nt(`+${j.toLocaleString()}`, () => void a.topUpAlbum(j), p);
      ht.disabled = h === void 0 || h < j || l.depositPending || !!l.busy, g.append(ht);
    }
    return h !== void 0 && h < Dl[0] && g.append(B("p", "My player needs plays first (switch to My player above).", "ppp-mute")), g;
  }
  const Ne = (l) => {
    var h;
    const p = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (p === void 0 || !l.playCost) return;
    const g = p - wn - 6000n;
    return g > 0n ? Number(g / l.playCost) : 0;
  };
  function ln(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Ce = !1), p.low && !Ce) return [];
    const g = B("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const j = B("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && j.append(In("View", Dr(p.txid))), g.append(j), [g];
    }
    g.append(B("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), g.append(B("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), g.append(B("p", p.address, "ppp-addr-full"));
    const h = B("div", "", "ppp-open-row");
    if (h.append(Mr("copy-likes-address", "Copy address", () => p.address, "primary", () => ke(a.snapshot()))), p.main && !l.solo) {
      const j = Xs - (p.balance ?? 0n);
      j > 0n && h.append(ds(l, `Pay ${es(j)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return g.append(h), g.append(B("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [g];
  }
  const tr = (l) => {
    const p = B("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const g = B("p", "", "ppp-wait-t"), h = B("div", "", "ppp-wait-track");
    return h.append(B("div", "", "ppp-wait-fill")), p.append(g, h), Xn(p), p;
  };
  function Xn(l) {
    const p = Number(l.dataset.since), g = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - p), j = l.querySelector(".ppp-wait-fill"), ht = l.querySelector(".ppp-wait-t");
    if (h < g) {
      const At = Math.ceil((g - h) / 1e3);
      j.style.width = Math.max(4, Math.min(95, h / g * 100)).toFixed(0) + "%", ht.textContent = `Loading your plays · ${At}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / g * 100)));
    } else
      j.style.width = "", ht.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let qa = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      qa = 0;
      return;
    }
    l.forEach(Xn), ++qa % 10 === 0 && ke(a.snapshot());
  }, 1e3);
  let hs = null;
  function zc(l) {
    if (l.step === "loading" && hs !== null) return;
    const g = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!m.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    g !== hs && (hs = g, g ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function ke(l) {
    var Gp, Xp, Kp, Yp, qp, Wp, Zp, Jp, Qp, t0, e0, n0, r0, s0, o0, i0, a0;
    if (U.sync(), qt && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const ft = qt;
      qt = null, l.root === ft.root && l.slot !== ft.slot && a.openAlbum(ft.slot);
    }
    const p = m.inProgress(l), g = xn(l), h = p && l.step === "fund" ? { ...l, depositPending: !0 } : g !== null ? { ...l, depositPending: !0, arrival: { since: g, graceMs: pu } } : l, j = h.error === gu;
    if (Bn(), un(l), kt(l), dt = yt(l), Fe(l, h), zc(h), Q(h), !p && m.inProgress(l)) return;
    if (so(h), C == null || C.render(Wy(h)), Wt(h), $(h), pt(h), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? rt.on ? ZT : "Checking your listening wallet…" : rt.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = h.step === "off", t.hidden) {
      Ge(h, !1);
      return;
    }
    const [ht, At] = qi(h), Et = s(".ppp-state");
    Et.textContent = ht, Et.className = "ppp-state" + (At ? " ppp-state--" + At : ""), Et.hidden = !ht;
    const ae = !!h.busy || h.armed, Re = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (ae || !["intro", "loading"].includes(h.step));
    o.hidden = !Re, o.classList.toggle("ppp-frame--rest", !ae && !eo);
    const Ae = s(".ppp-frame-label");
    Ae.hidden = !0;
    const Zt = zL(h) ?? _s;
    _s = Zt;
    const Ue = "xtrata.radio.ppp.heard.v1", Ot = (() => {
      try {
        return localStorage.getItem(Ue) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Ot && h.entries.some((ft) => ft.kind === "play"))
      try {
        localStorage.setItem(Ue, "1");
      } catch {
      }
    const _e = Ot || h.slot > 0 && ((((Gp = h.likeFunds) == null ? void 0 : Gp.balance) ?? 0n) > 0n || M.count() > 1), ne = lt(h), Rt = !ne && GL({ ...h, heard: _e }, Zt);
    s(".ppp-badge").hidden = !Rt;
    const nn = s(".ppp-steps"), Ln = s(".ppp-stage");
    nn.hidden = Ln.hidden = !Rt, Zt && Rt && (nn.replaceChildren(...ih(h.solo).map((ft, Tt) => {
      const ce = B("li", "", Tt < Zt.at ? "done" : Tt === Zt.at ? Zt.blocked ? "now blocked" : "now" : "");
      return ce.append(B("span", Tt < Zt.at ? "✓" : String(Tt + 1), "n"), ft), Tt === Zt.at && ce.setAttribute("aria-current", "step"), ce;
    })), Ln.textContent = Zt.caption, Ln.className = "ppp-stage " + (Zt.at >= ih(h.solo).length ? "ppp-ok" : Zt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Ds = s(".ppp-facts"), br = [];
    h.main && ((Xp = h.gate) != null && Xp.here) && !h.solo && br.push(...Qn("Your wallet", ie(h.main), "ppp-addr-short"));
    const Ja = () => {
      if (!h.listening) return;
      const ft = Mr("copy-listening", "Copy", () => h.listening || "", "tiny", () => ke(a.snapshot()));
      br.push(...Qn(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", Ze(h.listening), "ppp-addr-short", ft));
    };
    if (h.linked || Ja(), h.listening && h.step !== "intro")
      if (h.linked)
        br.push(...Qn("Credited to", `${ie(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), Ja();
      else if (h.solo) {
        h.creditedTo && br.push(...Qn("Credited to", `${ie(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const ft = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${ie(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        br.push(...Qn("Returns go to", h.gift ? ft : h.returnTo && !no(h.returnTo) ? ft.replace(Ze(h.returnTo), h.returnTo) : ft, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else br.push(...Qn("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((Kp = h.gate) != null && Kp.here)) {
      const ft = h.linkedListening.map((Tt) => Ze(Tt) + (Tt === h.listening ? " (this one)" : "")).join(", ");
      br.push(...Qn(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ft, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const ft = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      br.push(...Qn("Balance", `${es(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, ft));
    }
    const co = h.entries.find((ft) => ft.kind === "play");
    co && Zr(), co && br.push(...Qn("Last paid song", `${us(co)} → ${ie(co.recipient)}`, ii[co.status] || "")), Ds.replaceChildren(...br), Ds.hidden = !br.length;
    const te = [], ze = [], Ke = [], er = [], lo = Mn(BigInt(((Yp = h.gate) == null ? void 0 : Yp.limits.playFee) ?? "300")), Dp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${es(du)} STX to the song holder, plus a ${es(lo - du)} STX network fee.`, Fp = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (te.push(B("p", "Pay artists as you listen.")), (qp = h.gate) != null && qp.radioUrl) {
          const Tt = B("p");
          Tt.append(In("Open the pay-per-play radio →", h.gate.radioUrl)), te.push(Tt);
        }
        ze.push(B("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const Tt = [h.linked, ...h.others];
          te.push(B("p", Tt.length > 1 ? `This device has listening wallets for ${Yi(Tt)}.` : `This device has a listening wallet for ${ie(h.linked)}.`)), ze.push(B("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Tt.slice(0, 3).forEach((ce, rn) => Ke.push(Nt(`Open ${ie(ce)}`, () => $r(ce), rn === 0 ? "primary" : "")));
        } else
          te.push(B("p", "Connect your wallet to pay artists as you listen.")), ze.push(B("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        te.push(B("p", `This device's listening wallet belongs to ${ie(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), ze.push(B("p", `You are connected as ${ie(h.main)}. Switch to the linked wallet to continue listening.`)), ze.push(B("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Ke.push(Nt("Switch wallet", Er, "primary"));
        break;
      case "not-invited":
        te.push(B("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        te.push(B("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        te.push(B("p", "Every play counts for the song’s owner, on-chain.")), ze.push(B("p", Dp)), ze.push(B("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), ze.push(B("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (te.push(B("p", `This device already has a listening wallet for ${Yi(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), ze.push(B("p", `Otherwise, set up a new listening wallet for ${ie(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && ze.push(B("p", `This is the listening wallet for ${ie(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && ze.push(B("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ft = m.liveGift();
        Ke.push(Nt(ft ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${ie(h.main)}` : "Start listening", () => void a.create(y.claiming() ? { another: !0 } : void 0), "primary")), !ft && !h.solo && h.main && h.others.length && Ke.push(Nt("Switch wallet", Er)), !ft && h.solo && Ke.push(Nt("I have a Stacks wallet", Er)), Ke.push(Nt("I already have a listening wallet", () => void a.unlock(!0))), ft && Ke.push(Nt("Not now", () => m.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (te.push(B("p", "Locked.", "ppp-mute")), Ke.push(Nt("Unlock", () => void a.unlock(), "primary"))), h.standIn ? er.push(Nt("Use a different listening wallet", () => void Wi().then((Tt) => {
          Tt === "stacks" && Er();
        }), "quiet")) : er.push(Nt("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        te.push(B("p", `Link to ${ie(h.main)} · free`)), ze.push(B("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), ze.push(B("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Ke.push(Nt(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        te.push(B("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && te.push(tr(h.arrival)) : Nn(h) ? te.push(B("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Wp = h.gift) != null && Wp.player ? te.push(B("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? te.push(B("p", "No plays left · add plays to keep counting", "ppp-bad")) : te.push(B("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / lo)).toLocaleString()} plays`)), h.entries.length && ze.push(B("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && ze.push(B("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? ze.push(B("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? ze.push(B("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (ze.push(B("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), ze.push(B("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && Ke.push(Mr("copy-address", "Copy my address", () => h.listening || "", "primary", () => ke(a.snapshot())))) : ze.push(B("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const Tt = B("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Tt.append(In("View", Dr(h.depositTxid))), te.push(Tt);
        } else h.allowance > 0n && !h.solo && !h.depositPending && Ke.push(ds(h, `Deposit ${es(h.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        te.push(B("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), h.phrase && (te.push(B("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Ke.push(Nt("Back up my player · 24 words", () => void a.backup(), ""))), h.solo && !h.returnTo && (te.push(B("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), te.push(jt(h))), (!h.solo || h.returnTo) && Ke.push(Nt("Return excess", () => void a.returnFunds("excess"), "primary"), Nt("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && ((Zp = h.giftStop) == null ? void 0 : Zp.reason) !== "off") {
          const Tt = Math.min(h.session.playsLeft, h.playsLeft);
          te.push(B("p", `${Tt.toLocaleString()} plays left`, "ppp-ok")), ze.push(B("p", Dp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Ke.push(Nt("Switch off", () => void a.switchOff()));
        } else
          te.push(B("p", "Switch on music support to listen.", "ppp-mute")), Ke.push(Nt("Switch plays on", () => void a.switchOn(), "primary"));
        h.queued && te.push(B("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && te.push(B("p", "Running low on plays", "ppp-warn")), h.aboveTarget && te.push(B("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? te.push(B("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && Ke.push(ds(h, `Top up ${es(h.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const ft = h.step === "fund", Tt = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      ft ? Ke.unshift(Nt("Add plays", () => J(), "primary")) : Tt ? Ke.push(Nt("Add plays", () => J(), "primary")) : h.step === "ready" && er.push(Nt("Add plays", () => J(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && ze.push(B("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && ze.push(jt(h)), ze.push(S()), h.slot === 0 && h.step === "ready" && h.entries.some((ft) => ft.kind === "play" && ft.status === "confirmed"))) {
      const ft = B("p", "New to Stacks? ", "ppp-mute");
      ft.append(In("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), te.push(ft);
    }
    if (h.walletOutdated && ze.push(B("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (te.push(B("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Ke.push(Nt("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && er.push(Nt(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${ie(h.returnTo)}`, () => void a.returnFunds("all"), "quiet")), h.slot > 0 && ((Jp = h.gift) != null && Jp.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && er.push(wt(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && er.push(Nt(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && er.push(Nt("Lock", () => void a.lock(), "quiet")), Re && !ae && er.push(Nt(eo ? "Hide listening wallet box" : "Show listening wallet box", () => {
      eo = !eo, ke(a.snapshot());
    }, "quiet")), [...Ke, ...er].forEach((ft) => ft.disabled = Fp), Fp && (Ke.length = 0), !ne && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((Qp = h.gift) != null && Qp.player)) {
      const ft = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", Tt = te.at(0);
      h.step === "ready" && Tt ? Tt.append(B("span", ` · ${Pn(h.balance)} STX`, ft)) : te.push(B("p", `Balance ${Pn(h.balance)} STX`, ft));
    }
    if (ne) {
      for (const ce of [...Ke, ...er]) {
        const rn = XT[ce.textContent ?? ""];
        rn && (ce.textContent = rn);
      }
      for (let ce = te.length - 1; ce >= 0; ce--) sw(te[ce].textContent) && ze.unshift(...te.splice(ce, 1));
      for (let ce = Ke.length - 1; ce >= 0; ce--) sw(Ke[ce].textContent) && er.unshift(...Ke.splice(ce, 1));
      const ft = h.entries.some((ce) => ce.kind === "play"), Tt = qT(h.step, { played: ft, arriving: h.depositPending });
      Tt.length && te.length && Tt.shift(), te.push(...Tt.map((ce) => B("p", ce, "ppp-mute")));
    }
    if ((t0 = h.gift) != null && t0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const ft = B("p", "", "ppp-gift");
      ft.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && ft.append(" · ", h.gift.player.subtitle);
      const Tt = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? B("span", " · plays on their way", "ppp-warn") : B("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Tt && ft.append(Tt);
      const ce = (e0 = te.at(0)) == null ? void 0 : e0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && ce && /STX/.test(ce.textContent ?? "") && ce.remove(), te.unshift(ft), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          te.splice(1, 0, B("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), wt(h, "primary"));
        else {
          const rn = B("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          rn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), rn.append(In("Xverse", "https://www.xverse.app/download"), " and ", In("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), te.splice(1, 0, rn);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const ft = h.returnPlan, Tt = B("div", "", "ppp-pick");
      Tt.append(B("p", ft.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const ce = B("ul", "", "ppp-gift-list");
      ft.steps.forEach((rn, tc) => {
        const po = rn.kind === "gift" ? "the unused gift" : rn.kind === "deposit" ? "what was added to it" : "the rest", xr = B("li");
        xr.append(B("span", `${tc + 1}. ${es(BigInt(rn.send))} STX · ${po}`, "t"), B("span", rn.to ? ` → ${ie(rn.to)}` : " → choose an address below", rn.to ? "ppp-mute" : "ppp-warn")), ce.append(xr);
      }), Tt.append(ce), ft.kept && Tt.append(B("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ft.steps.some((rn) => !rn.to) && Tt.append(jt(h)), Tt.append(Nt(ft.steps.length > 1 ? `Confirm part 1 of ${ft.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), te.push(Tt);
    }
    const uo = Wa(h), Fs = X ? uo : null, Qi = ue(h, !!Fs), C2 = Qi === "gift" || Qi === "arriving" || Qi === "new", Zu = Fs ? null : y.lines(l), Ju = Zu && !y.claiming() ? Zu : [...Zu ?? [], ...m.banner(l, { bare: !!Fs || Qi === "gift" || Qi === "arriving" })], Vc = Ms && (m.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? Ka(Ms, m.pendingCode()) : [];
    Fs || (te.unshift(...Ju), te.push(...ln(h)), te.unshift(...Vc)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && te.unshift(B("p", `This is ${ie(h.creditedTo)}'s listening wallet. Plays and likes count for ${ie(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...te);
    const Qu = document.querySelector(".ppp-switch");
    if (Qu) {
      const ft = M.latest(), Tt = h.slot > 0, ce = ["fund", "ready", "over"].includes(h.step) && (Tt || !!ft);
      if (Qu.hidden = !ce, ce) {
        const rn = (xr, Xc, Kc, sd) => {
          const ra = Nt("", sd, "ppp-tab");
          return ra.setAttribute("aria-pressed", String(Kc)), ra.append(B("span", xr, "tt"), B("span", Xc === void 0 ? "…" : `${ls(Xc).toLocaleString()} plays`, "ts")), ra.disabled = !!h.busy, ra;
        }, tc = Tt ? ((r0 = (n0 = h.gift) == null ? void 0 : n0.player) == null ? void 0 : r0.title) ?? "Album" : ft.title, po = Nt("View all albums" + (M.count() > 1 ? ` (${M.count()})` : ""), () => {
          if (li()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const xr = document.querySelector(".ppp-shelf");
          xr && (xr.hidden = !1, xr.open = !xr.open, po.setAttribute("aria-expanded", String(xr.open)), xr.open && requestAnimationFrame(() => xr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        po.setAttribute("aria-expanded", String(!!((s0 = document.querySelector(".ppp-shelf")) != null && s0.open))), Qu.replaceChildren(
          rn("🎧 My player", Tt ? (o0 = h.likeFunds) == null ? void 0 : o0.balance : h.balance, !Tt, () => {
            Tt && a.openAlbum(0);
          }),
          rn("💿 " + tc, Tt ? h.balance : void 0, Tt, () => {
            !Tt && ft && a.openAlbum(ft.slot);
          }),
          po
        );
      }
    }
    const fo = M.render(h), ta = document.querySelector(".ppp-shelf"), ea = li() ? document.getElementById("shelfBox") : null;
    if (ea)
      M.count() > 6 ? ea.dataset.many = "1" : delete ea.dataset.many, fo ? ea.firstChild !== fo && ea.replaceChildren(fo) : ea.replaceChildren(), ta && (ta.hidden = !0), D(!!fo);
    else if (ta) {
      ta.hidden = !fo;
      const ft = ta.querySelector("summary");
      ft && (ft.textContent = M.count() > 0 ? `♪ My albums (${M.count()})` : "♪ My albums");
      const Tt = ta.querySelector(".ppp-shelf-body");
      fo && Tt && !Tt.contains(fo) && Tt.replaceChildren(fo);
    }
    const Qa = m.renderFold(l);
    if (s(".ppp-gifts").hidden = !Qa, Qa && !s(".ppp-gift-body").contains(Qa) && s(".ppp-gift-body").replaceChildren(Qa), Qa && Fr) {
      Fr = !1;
      const ft = s(".ppp-gifts");
      ft.open = !0, requestAnimationFrame(() => ft.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const ho = document.querySelector("#ppp .ppp-featured"), Gc = li() ? document.getElementById("rackBox") : null, ui = h.step === "ready" ? nt.render() : null;
    Gc ? (ui ? Gc.firstChild !== ui && Gc.replaceChildren(ui) : Gc.replaceChildren(), ho && (ho.hidden = !0, ho.firstChild && ho.replaceChildren())) : ho && (ho.hidden = !ui, ui && ho.firstChild !== ui && ho.replaceChildren(ui));
    const td = document.querySelector("#ppp .ppp-release-in-slot");
    if (td) {
      const ft = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : U.banner();
      td.hidden = !ft.length, td.replaceChildren(...ft);
    }
    const na = document.querySelector("#ppp .ppp-release");
    if (na) {
      const ft = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : U.fold();
      if (na.hidden = !ft, ft) {
        const Tt = document.activeElement instanceof HTMLElement && na.contains(document.activeElement) ? document.activeElement : null, ce = ((i0 = na.querySelector(".ppp-release-songs")) == null ? void 0 : i0.scrollTop) ?? 0;
        (a0 = na.querySelector(".ppp-release-body")) == null || a0.replaceChildren(...ft);
        const rn = na.querySelector(".ppp-release-songs");
        rn && ce && (rn.scrollTop = ce), Tt && Tt.isConnected && document.activeElement !== Tt && Tt.focus({ preventScroll: !0 });
      }
    }
    I2(h);
    const ed = document.querySelector("#ppp .ppp-yours");
    if (ed) {
      const ft = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      ed.hidden = !ft;
      const Tt = ed.querySelector(".ppp-yours-body");
      if (ft && Tt && Tt.getAttribute("data-for") !== h.listening) {
        Tt.setAttribute("data-for", h.listening);
        const ce = (sd, ...ra) => {
          const c0 = B("details", "", "ppp-yours-item");
          return c0.append(B("summary", sd), ...ra), c0;
        }, rn = B("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        rn.append(B("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const tc = B("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), po = B("p");
        po.append(In("Find a name at BNS One →", "https://bns.one"));
        const xr = B("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Xc = B("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), Kc = B("p");
        Kc.append(In("See the giveaway →", "https://xtrata.xyz/giveaway")), Tt.replaceChildren(
          ce("Give your player a name", rn, tc, B("p", h.listening, "ppp-addr-full"), Mr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => ke(a.snapshot())), po),
          ce("Link it to a wallet you already have", xr),
          ce("Bring a friend in", Xc, Kc)
        );
      }
    }
    s(".ppp-body").replaceChildren(...ze), s(".ppp-actions").replaceChildren(...Ke), s(".ppp-actions2").replaceChildren(...er);
    const nd = h.busy || h.message || "", jp = s(".ppp-msg"), rd = nd && te.some((ft) => (ft.textContent ?? "").startsWith(nd.replace(/[.✓\s]+$/, ""))) ? "" : nd, Rp = !rd && !h.error ? h.notice : j && !rd ? h.error : "";
    jp.textContent = rd || Rp, jp.classList.toggle("is-warn", !!Rp), s(".ppp-err").textContent = j ? "" : h.error;
    const T2 = h.entries.filter((ft) => ft.kind === "play");
    s(".ppp-recent").hidden = !h.entries.length, s(".ppp-recent-list").replaceChildren(...T2.slice(0, 5).map((ft) => {
      const Tt = B("li"), ce = ft.status === "confirmed" ? "ok" : ft.status === "failed" ? "bad" : "warn";
      return Tt.append(B("span", "", "d " + ce), B("span", us(ft), "t"), B("span", Xa(ft.created), "ppp-mute")), ft.txid && Tt.append(In("tx", Dr(ft.txid))), Tt;
    })), $2(h), s(".ppp-wallets").hidden = !(Ds.childElementCount || er.length), s(".ppp-more").hidden = !ze.length;
    const zp = s(".ppp-history");
    zp.hidden = !h.entries.length, h.entries.length && Zr(), zp.replaceChildren(B("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((ft) => {
      const Tt = B("div", "", "ppp-row"), ce = ft.kind === "play" ? [B("span", us(ft), "ppp-song"), B("span", ` · ${es(BigInt(ft.amount))} STX to ${ie(ft.recipient)}`, "ppp-mute")] : ft.kind === "like" ? [B("span", `${ft.liked ? "♥ Liked" : "Unliked"} ${us(ft)}`, "ppp-song"), B("span", ` · for ${h.linked ? ie(h.linked) : "this listening wallet"}`, "ppp-mute")] : [B("span", `Returned ${es(BigInt(ft.amount))} STX`, "ppp-song"), B("span", ` to ${ie(ft.recipient)}`, "ppp-mute")];
      return Tt.append(
        B("span", ai[ft.status] || ft.status, "ppp-status " + (ii[ft.status] || "")),
        ...ce,
        B("span", ` · ${new Date(ft.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ft.txid && Tt.append(In("tx ↗", Dr(ft.txid))), Tt;
    })), G == null || G.render(Fs ? qu(h, Fs, [...Vc, ...Ju]) : null), Ge(h, !!Fs, C2 ? [...Vc, ...Ju] : Vc, Qi), E2(h, !!Fs || !!(st != null && st.showing())), L2(h, Fs), L.isOpen() && L.refresh(), Np();
    const Vp = (uo == null ? void 0 : uo.mode) === "open" ? null : Be(h);
    St == null || St.render((uo == null ? void 0 : uo.mode) === "open" ? qu(h, uo, []) : Vp ? { ...qu(h, { mode: "open", player: Vp }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function li() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Wa(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && se({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = m.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const g = re();
    return g && (l.step === "locked" || qt && l.step === "loading") ? { mode: "locked", player: g.player } : null;
  }
  const Ji = (l, p, g, h, j) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: g, ...j ? { b: j } : {}, p: String(h), s: aw(ky, p, g) })}`;
  function A2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? _t ? "making" : null : p.state === "claimed" ? _t && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || Dt || l.step === "link" && zt !== "have" ? null : zt === "making" || zt === "yours" ? "ready" : zt;
  }
  function E2(l, p) {
    if (!tt) return;
    const g = l.award, h = g != null && g.cls && Al(g.cls) ? vi(g.cls) : null, j = l.slot === 0 ? l.listening : l.root, ht = p || !g || !h || !j || g.number === void 0 ? null : A2(l);
    if (!ht || !g || !h || !j) {
      tt.render(null, p);
      return;
    }
    ht === "have" && l.linked && !P && (P = !0, a.awardRefresh());
    const At = typeof g.name == "string" && g.name ? g.name : null, Et = [];
    l.error && Et.push(B("p", l.error, "ppp-warn"));
    const ae = (Re) => {
      zt = Re, Re === "name" && (_t = !0), ke(a.snapshot());
    };
    tt.render({
      screen: ht,
      tier: h,
      number: g.number,
      need: g.need ?? 0,
      player: j,
      name: g.name,
      inscription: g.inscription,
      art: ht === "yours" && g.inscription !== void 0 ? `/i/${g.inscription}` : Ji(h, g.number, j, g.need ?? 0, At),
      claimLink: g.claimTx ? Dr(g.claimTx) : void 0,
      status: Et,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? ie(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Mr("award-player-address", "Copy my player’s address", () => j, "tiny", () => ke(a.snapshot())),
      go: ae,
      claim: (Re) => {
        _t = !0, a.claimAward(Re);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var Re;
        return (Re = document.getElementById("radio-wallet-connect")) == null ? void 0 : Re.click();
      },
      link: () => void a.link(),
      later: () => {
        Dt = !0;
        try {
          localStorage.setItem(Z, String(Date.now()));
        } catch {
        }
        ke(a.snapshot());
      },
      done: () => {
        _t = !1, zt = "ready", ke(a.snapshot());
      }
    }, p);
  }
  function $2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const g = document.documentElement, h = l.entries.filter((Et) => Et.kind === "play" && !["failed", "cancelled"].includes(Et.status)), j = g.hasAttribute("data-skin") && !g.hasAttribute("data-view") && h.length > 0;
    if (Jn = j, p.hidden = !j, !j) {
      p.replaceChildren();
      return;
    }
    Zr();
    const ht = B("ol");
    for (const Et of h.slice(0, mr ? ri : to)) {
      const { title: ae, artist: Re } = jr(Et.song, Et), Ae = ae || `Song #${Et.song}`, Zt = B("li", "", "ppp-paid__row"), Ue = B("span", "", "ppp-paid__art"), Ot = Vo(String(Et.song));
      if (Ot) {
        const ne = document.createElement("img");
        ne.src = Ot, ne.alt = "", ne.decoding = "async", Ue.append(ne);
      } else
        Ue.textContent = "♪", Ue.setAttribute("aria-hidden", "true");
      const _e = B("span", "", "ppp-paid__t");
      if (_e.append(B("b", Ae), B("span", [Re, lr(Et.created)].filter(Boolean).join(" · "))), Zt.append(Ue, _e), Et.status === "confirmed" && Et.txid) {
        const ne = In("Receipt", Dr(Et.txid));
        ne.className = "ppp-paid__r", ne.setAttribute("aria-label", `Receipt for ${Ae}`), Zt.append(ne);
      } else Zt.append(B("span", Et.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ht.append(Zt);
    }
    const At = [B("h4", "Who you have paid"), ht];
    if (h.length > to) {
      const Et = Nt(mr ? "Show fewer" : `Show more (${Math.min(h.length, ri) - to})`, () => {
        mr = !mr, ke(a.snapshot());
      }, "ppp-paid__more");
      At.push(Et);
    }
    At.push(B("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...At);
  }
  let Tp = !1;
  function I2(l) {
    var Ue;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const g = l.award, h = l.slot === 0 ? l.listening : l.root, j = g != null && g.cls && Al(g.cls) ? vi(g.cls) : null, ht = !!g && !!j && !!h && ["ready", "fund", "over"].includes(l.step) && !(g.state === "unavailable" && g.number === void 0);
    if (p.hidden = !ht, !ht || !g || !j || !h) {
      p.replaceChildren();
      return;
    }
    const At = JSON.stringify([g, h, !!l.busy]);
    if (p.getAttribute("data-sig") === At) return;
    p.setAttribute("data-sig", At);
    const Et = (Ot) => {
      const _e = B("p", "", "ppp-award__h");
      return _e.append(B("b", `${j.mark} Music Hero award`), B("span", Ot)), _e;
    }, ae = `No. ${String(g.number ?? 0).padStart(4, "0")}`, Re = (Ot) => {
      const _e = B("div", "", "ppp-award__art"), ne = document.createElement("iframe");
      return ne.src = Ot, ne.title = `${j.name} record`, ne.setAttribute("sandbox", "allow-scripts"), ne.setAttribute("loading", "lazy"), _e.append(ne), _e;
    }, Ae = [];
    let Zt = null;
    if (g.state === "claimed") {
      Zt = B("details", "", "ppp-award__fold"), Zt.open = Tp, Zt.ontoggle = () => {
        Tp = Zt.open;
      };
      const Ot = B("summary");
      if (Ot.append(Et(`${j.name} record · ${ae}`)), Zt.append(Ot), g.inscription !== void 0 && Ae.push(Re(`/i/${g.inscription}`)), Ae.push(B("p", g.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : g.holds === null || g.holds === void 0 ? `Yours: Xtrata inscription #${g.inscription}.` : `Yours for good: Xtrata inscription #${g.inscription}. It gives your player its ${j.name} colours.`, g.holds === !1 ? "ppp-mute" : "ppp-ok")), g.inscription !== void 0) {
        const _e = B("p");
        _e.append(In("Open it full screen ↗", `/i/${g.inscription}`)), Ae.push(_e);
      }
      if (g.sendTx) {
        const _e = B("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        _e.append(In("View", Dr(g.sendTx))), Ae.push(_e);
      } else if (g.holds === !0 && g.inscription !== void 0) {
        const _e = B("details", "", "ppp-award__send"), ne = document.createElement("input");
        ne.type = "text", ne.placeholder = "SP… address to send it to", ne.autocomplete = "off", ne.spellcheck = !1, ne.setAttribute("aria-label", "Address to send your record to");
        const Rt = Nt("Send my record…", () => void a.sendAward(ne.value), "");
        Rt.disabled = !!l.busy, _e.append(
          B("summary", "Send this record to someone"),
          B("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          ne,
          Rt
        ), Ae.push(_e);
      }
    } else if (g.claimTx) {
      Ae.push(Et(`${j.name} record · ${ae}`));
      const Ot = B("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Ot.append(In("View", Dr(g.claimTx))), Ae.push(Ot);
    } else if (g.state === "ready") {
      Ae.push(Et(`${j.name} record · ${ae}`));
      const Ot = typeof g.name == "string" && g.name ? g.name : null, _e = new URLSearchParams({ n: String(g.number), a: h, ...Ot ? { b: Ot } : {}, p: String(g.need), s: aw(ky, g.number, h) });
      Ae.push(Re(`/awards/${j.id}#${_e}`)), Ae.push(B("p", `Your ${j.name} record is ready. You have paid artists for ${(Ue = g.need) == null ? void 0 : Ue.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ne = B("div", "", "ppp-award__row");
      Ot ? (Ae.push(B("p", `Its plaque will carry ${Ot} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ne.append(Nt("Claim my record", () => {
        _t = !0, a.claimAward("auto");
      }, "primary"), Nt("Use my address only", () => {
        _t = !0, a.claimAward("none");
      }, "quiet"))) : g.name === null ? (Ae.push(B("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ne.append(Nt("Claim my record", () => {
        _t = !0, a.claimAward("none");
      }, "primary"), Nt("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Ae.push(B("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ne.append(Nt("Check for a name again", () => void a.awardRefresh(), "primary"), Nt("Claim with my address only", () => void a.claimAward("none"), "quiet"))), ne.querySelectorAll("button").forEach((Rt) => {
        Rt.disabled = !!l.busy;
      }), Ae.push(ne, B("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (g.state === "earning" && g.have !== void 0 && g.need) {
      Ae.push(Et(`${g.have.toLocaleString()} of ${g.need.toLocaleString()} paid plays`));
      const Ot = B("div", "", "ppp-award__bar"), _e = document.createElement("i");
      _e.style.width = `${Math.min(100, Math.round(g.have / g.need * 100))}%`, Ot.append(_e);
      const ne = g.need - g.have;
      Ae.push(Ot, B("p", `${ne.toLocaleString()} more ${ne === 1 ? "play" : "plays"} and your ${j.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ae.push(Et(`${j.name} record · ${ae}`)), Ae.push(B("p", g.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : g.state === "class-full" || g.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    Zt ? (Zt.append(...Ae), p.replaceChildren(Zt)) : p.replaceChildren(...Ae);
  }
  function L2(l, p) {
    var Et;
    const g = document.querySelector(".ppp-skin");
    if (!g) return;
    if (!p && (tt != null && tt.showing()) && ((Et = l.award) != null && Et.cls) && Al(l.award.cls) && (l.busy || l.armed)) {
      const ae = vi(l.award.cls), Re = B("span", "", "ppp-skin__t");
      Re.append(B("b", `${ae.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), B("span", "Xtrata Music Hero")), g.hidden = !1, g.replaceChildren(B("span", ae.mark, "ppp-skin__art ppp-skin__art--none"), Re);
      return;
    }
    const h = !!p && (!!l.busy || l.armed);
    if (g.hidden = !h, !h || !p) {
      g.replaceChildren();
      return;
    }
    const j = hc(p.player.cover), ht = j ? B("img", "", "ppp-skin__art") : B("span", "♪", "ppp-skin__art ppp-skin__art--none");
    j && (ht.src = j, ht.alt = "");
    const At = B("span", "", "ppp-skin__t");
    At.append(B("b", p.player.title), B("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), g.replaceChildren(ht, At);
  }
  function qu(l, p, g) {
    var ae, Re, Ae, Zt, Ue;
    const h = !!l.busy || l.armed, j = [...g];
    l.depositPending && l.arrival && j.push(tr(l.arrival)), l.error ? j.push(B("p", l.error, l.error === gu ? "ppp-warn" : "ppp-bad")) : l.message && !h ? j.push(B("p", l.message, "ppp-cyan")) : l.notice && j.push(B("p", l.notice, "ppp-warn")), p.mode === "open" && Ce && ((ae = l.likeFunds) != null && ae.album) && l.likeFunds.low && !l.likeFunds.pending && j.push(B("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ht = "Kept on this device with Face ID or your passkey. No app or account needed.", At = null, Et = null;
    if (p.mode === "locked")
      At = { label: "Continue listening", run: () => {
        qt = re(), a.unlock();
      } }, Et = { label: "Use a different passkey", run: () => {
        qt = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Tl(F) && F.album === p.player.id) {
        const Ot = window.XtrataRadio, _e = Yr(p.player)[0], ne = F.phase === "playing";
        At = { label: ne && !!((Ae = (Re = Ot == null ? void 0 : Ot.getState) == null ? void 0 : Re.call(Ot)) != null && Ae.playing) ? "Pause" : ne ? "Carry on" : "Play the first song", run: () => {
          var nn, Ln;
          ne ? (nn = Ot == null ? void 0 : Ot.playPause) == null || nn.call(Ot) : _e && ((Ln = Ot == null ? void 0 : Ot.playToken) == null || Ln.call(Ot, _e.id));
        } }, Et = { label: "Make my player and hear it all", run: () => void a.create() }, ht = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Ot = F.phase === "done" && F.album === p.player.id;
        Ot && !j.length && j.push(B("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), At = { label: Ot ? "Keep listening" : "Open album", run: () => void a.create() }, Et = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (At = { label: "Open album", run: () => void a.unlock() }, Et = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? j.push(B("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : j.length || j.push(B("p", "Opening your album…", "ppp-cyan"));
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
      primary: At,
      secondary: Et,
      hint: At ? ht : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: Ne(l),
      topUps: Dl,
      canMake: !!((Ue = (Zt = l.gate) == null ? void 0 : Zt.gifts) != null && Ue.admin)
    };
  }
  const ao = document.getElementById("findBox"), Bp = document.getElementById("findBody"), Za = ao && Bp ? h7(Bp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => l7(l == null ? void 0 : l.tracks, (p, g) => ({ title: Ny(p, ro(g.title) ? "" : g.title), artist: _y(p, g.artist || "") }))),
    play: (l) => {
      var p, g;
      (g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l);
    },
    current: () => {
      var p, g, h, j;
      const l = Number((j = (h = (g = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : g.call(p)) == null ? void 0 : h.nowPlaying) == null ? void 0 : j.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = a.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, g;
      return !!((g = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && g.call(p, l));
    },
    liked: (l) => Mp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => E(0)
  }) : null;
  ao == null || ao.addEventListener("toggle", () => {
    ao.open && (Za == null || Za.load());
  });
  let _p = "";
  const Mp = () => {
    var p, g, h;
    const l = (h = (g = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : g.call(p)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((j) => Number(j == null ? void 0 : j.tokenId)).filter(Number.isSafeInteger) : []);
  }, Np = () => {
    var p, g, h, j, ht;
    if (!Za || !(ao != null && ao.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((ht = (j = (h = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : h.call(g)) == null ? void 0 : j.nowPlaying) == null ? void 0 : ht.tokenId) ?? ""}|${[...Mp()].sort((At, Et) => At - Et).join(",")}`;
    l !== _p && (_p = l, Za.refresh());
  }, Wu = /* @__PURE__ */ new Map();
  let Pp = !1, Hp = "";
  const Up = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const g = p == null ? void 0 : p.nowPlaying;
      g && Number.isSafeInteger(Number(g.tokenId)) && Wu.set(Number(g.tokenId), { title: g.title || void 0, artist: g.artist || void 0 });
      const h = `${(g == null ? void 0 : g.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (h !== Hp && (Hp = h, nt.render()), Np(), V) {
        const j = `${(g == null ? void 0 : g.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        j !== N && (N = j, ke(a.snapshot()));
      }
      if (Tl(F)) {
        const j = !!(p != null && p.playing);
        Yt({ kind: "now", track: g && g.tokenId != null ? String(g.tokenId) : null, playing: j, at: Date.now() }), j !== Pp && (Pp = j, ke(a.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Up()) {
    const l = setInterval(() => {
      Up() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Tl(F) && Yt({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Zr();
      const g = jr(p.song, Wu.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: g.title || void 0, artist: g.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const E7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", $7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, I7 = () => $7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, L7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, C7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', k2 = class {
  constructor(t) {
    n8(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && vA(t), this.callback(Bu(t));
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
    var r, s, o, i, c, a, d, f, u, w;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (i = (o = t.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (a = (c = t.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(t)) !== null && a !== void 0 ? a : t.webUrl : n === "Android" ? (f = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && f !== void 0 ? f : t.webUrl : (w = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && w !== void 0 ? w : this.getMobileUrl(t);
  }
  render() {
    const t = I7(), e = L7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return pe("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, pe("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), pe("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, pe("div", { class: "flex flex-col space-y-[10px]" }, pe("div", { class: "flex items-center" }, pe("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), pe("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, pe("span", { class: "sr-only" }, "Close popup"), pe("img", { src: E7 }))), r ? pe("p", null, "Select the wallet you want to connect to.") : pe("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && pe("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && pe("div", { class: "mt-6" }, pe("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), pe("ul", { class: "space-y-3" }, this.installedProviders.map((o) => pe("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, pe("div", { class: "aspect-square basis-9 overflow-hidden" }, pe("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), pe("div", { class: "flex-1" }, pe("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && pe("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), pe("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && pe("div", { class: "mt-6" }, r ? pe("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : pe("div", { class: "mb-5 flex justify-between" }, pe("p", { class: "text-sm font-medium" }, "Recommended wallets"), pe("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, pe("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, pe("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), pe("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), pe("p", null, "What is a wallet? ", pe("span", { class: "align-text-bottom text-[9px]" }, "↗")))), pe("ul", { class: "space-y-3" }, n.map((o) => pe("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, pe("div", { class: "aspect-square basis-9 overflow-hidden" }, pe("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), pe("div", { class: "flex-1" }, pe("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && pe("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && pe("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return U$(this);
  }
};
k2.style = C7;
const T7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: k2
}, Symbol.toStringTag, { value: "Module" }));

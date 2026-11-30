var P2 = Object.defineProperty;
var H2 = (t, e, n) => e in t ? P2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var sc = (t, e, n) => H2(t, typeof e != "symbol" ? e + "" : e, n);
var gr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function dw(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function fw(t) {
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
      typeof gr < "u" && gr || {}, r = {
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
        var C = {
          next: function() {
            var X = b.shift();
            return { done: X === void 0, value: X };
          }
        };
        return r.iterable && (C[Symbol.iterator] = function() {
          return C;
        }), C;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(C, X) {
          this.append(X, C);
        }, this) : Array.isArray(b) ? b.forEach(function(C) {
          if (C.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + C.length);
          this.append(C[0], C[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(C) {
          this.append(C, b[C]);
        }, this);
      }
      f.prototype.append = function(b, C) {
        b = c(b), C = a(C);
        var X = this.map[b];
        this.map[b] = X ? X + ", " + C : C;
      }, f.prototype.delete = function(b) {
        delete this.map[c(b)];
      }, f.prototype.get = function(b) {
        return b = c(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(c(b));
      }, f.prototype.set = function(b, C) {
        this.map[c(b)] = a(C);
      }, f.prototype.forEach = function(b, C) {
        for (var X in this.map)
          this.map.hasOwnProperty(X) && b.call(C, this.map[X], X, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(C, X) {
          b.push(X);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(C) {
          b.push(C);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(C, X) {
          b.push([X, C]);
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
        return new Promise(function(C, X) {
          b.onload = function() {
            C(b.result);
          }, b.onerror = function() {
            X(b.error);
          };
        });
      }
      function y(b) {
        var C = new FileReader(), X = w(C);
        return C.readAsArrayBuffer(b), X;
      }
      function v(b) {
        var C = new FileReader(), X = w(C), U = /charset=([A-Za-z0-9_-]+)/.exec(b.type), rt = U ? U[1] : "utf-8";
        return C.readAsText(b, rt), X;
      }
      function g(b) {
        for (var C = new Uint8Array(b), X = new Array(C.length), U = 0; U < C.length; U++)
          X[U] = String.fromCharCode(C[U]);
        return X.join("");
      }
      function A(b) {
        if (b.slice)
          return b.slice(0);
        var C = new Uint8Array(b.byteLength);
        return C.set(new Uint8Array(b)), C.buffer;
      }
      function O() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && o(b) ? (this._bodyArrayBuffer = A(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = A(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
            return Promise.resolve(g(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(N);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var D = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(b) {
        var C = b.toUpperCase();
        return D.indexOf(C) > -1 ? C : b;
      }
      function L(b, C) {
        if (!(this instanceof L))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        C = C || {};
        var X = C.body;
        if (b instanceof L) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, C.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !X && b._bodyInit != null && (X = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = C.credentials || this.credentials || "same-origin", (C.headers || !this.headers) && (this.headers = new f(C.headers)), this.method = k(C.method || this.method || "GET"), this.mode = C.mode || this.mode || null, this.signal = C.signal || this.signal || function() {
          if ("AbortController" in n) {
            var J = new AbortController();
            return J.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && X)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(X), (this.method === "GET" || this.method === "HEAD") && (C.cache === "no-store" || C.cache === "no-cache")) {
          var U = /([?&])_=[^&]*/;
          if (U.test(this.url))
            this.url = this.url.replace(U, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var rt = /\?/;
            this.url += (rt.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      L.prototype.clone = function() {
        return new L(this, { body: this._bodyInit });
      };
      function N(b) {
        var C = new FormData();
        return b.trim().split("&").forEach(function(X) {
          if (X) {
            var U = X.split("="), rt = U.shift().replace(/\+/g, " "), J = U.join("=").replace(/\+/g, " ");
            C.append(decodeURIComponent(rt), decodeURIComponent(J));
          }
        }), C;
      }
      function Z(b) {
        var C = new f(), X = b.replace(/\r?\n[\t ]+/g, " ");
        return X.split("\r").map(function(U) {
          return U.indexOf(`
`) === 0 ? U.substr(1, U.length) : U;
        }).forEach(function(U) {
          var rt = U.split(":"), J = rt.shift().trim();
          if (J) {
            var Kt = rt.join(":").trim();
            try {
              C.append(J, Kt);
            } catch (Pt) {
              console.warn("Response " + Pt.message);
            }
          }
        }), C;
      }
      O.call(L.prototype);
      function et(b, C) {
        if (!(this instanceof et))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (C || (C = {}), this.type = "default", this.status = C.status === void 0 ? 200 : C.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = C.statusText === void 0 ? "" : "" + C.statusText, this.headers = new f(C.headers), this.url = C.url || "", this._initBody(b);
      }
      O.call(et.prototype), et.prototype.clone = function() {
        return new et(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, et.error = function() {
        var b = new et(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var Q = [301, 302, 303, 307, 308];
      et.redirect = function(b, C) {
        if (Q.indexOf(C) === -1)
          throw new RangeError("Invalid status code");
        return new et(null, { status: C, headers: { location: b } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(C, X) {
          this.message = C, this.name = X;
          var U = Error(C);
          this.stack = U.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function z(b, C) {
        return new Promise(function(X, U) {
          var rt = new L(b, C);
          if (rt.signal && rt.signal.aborted)
            return U(new e.DOMException("Aborted", "AbortError"));
          var J = new XMLHttpRequest();
          function Kt() {
            J.abort();
          }
          J.onload = function() {
            var H = {
              statusText: J.statusText,
              headers: Z(J.getAllResponseHeaders() || "")
            };
            rt.url.indexOf("file://") === 0 && (J.status < 200 || J.status > 599) ? H.status = 200 : H.status = J.status, H.url = "responseURL" in J ? J.responseURL : H.headers.get("X-Request-URL");
            var R = "response" in J ? J.response : J.responseText;
            setTimeout(function() {
              X(new et(R, H));
            }, 0);
          }, J.onerror = function() {
            setTimeout(function() {
              U(new TypeError("Network request failed"));
            }, 0);
          }, J.ontimeout = function() {
            setTimeout(function() {
              U(new TypeError("Network request timed out"));
            }, 0);
          }, J.onabort = function() {
            setTimeout(function() {
              U(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Pt(H) {
            try {
              return H === "" && n.location.href ? n.location.href : H;
            } catch {
              return H;
            }
          }
          if (J.open(rt.method, Pt(rt.url), !0), rt.credentials === "include" ? J.withCredentials = !0 : rt.credentials === "omit" && (J.withCredentials = !1), "responseType" in J && (r.blob ? J.responseType = "blob" : r.arrayBuffer && (J.responseType = "arraybuffer")), C && typeof C.headers == "object" && !(C.headers instanceof f || n.Headers && C.headers instanceof n.Headers)) {
            var Ut = [];
            Object.getOwnPropertyNames(C.headers).forEach(function(H) {
              Ut.push(c(H)), J.setRequestHeader(H, a(C.headers[H]));
            }), rt.headers.forEach(function(H, R) {
              Ut.indexOf(R) === -1 && J.setRequestHeader(R, H);
            });
          } else
            rt.headers.forEach(function(H, R) {
              J.setRequestHeader(R, H);
            });
          rt.signal && (rt.signal.addEventListener("abort", Kt), J.onreadystatechange = function() {
            J.readyState === 4 && rt.signal.removeEventListener("abort", Kt);
          }), J.send(typeof rt._bodyInit > "u" ? null : rt._bodyInit);
        });
      }
      return z.polyfill = !0, n.fetch || (n.fetch = z, n.Headers = f, n.Request = L, n.Response = et), e.Headers = f, e.Request = L, e.Response = et, e.fetch = z, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : gr);
})();
const U2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function O2(t, e) {
  const n = {};
  return Object.assign(n, U2, e), await fetch(t, n);
}
function D2(t) {
  let e = O2, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function F2(...t) {
  const { fetchLib: e, middlewares: n } = D2(t);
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
var Ea;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ea || (Ea = {}));
var Li;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Li || (Li = {}));
var d0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(d0 || (d0 = {}));
const j2 = "https://api.mainnet.hiro.so", R2 = "https://api.testnet.hiro.so", z2 = "http://localhost:3999", G2 = ["mainnet", "testnet", "devnet", "mocknet"];
let $a = class {
  constructor(e) {
    this.version = Li.Mainnet, this.chainId = Ea.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Li.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, o) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(o)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, o) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${o}?proof=0`, this.getMapEntryUrl = (n, r, o) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${o}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? F2();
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
$a.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Ml();
    case "testnet":
      return new V2();
    case "devnet":
      return new X2();
    case "mocknet":
      return new hw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${G2.join(", ")}`);
  }
};
$a.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : $a.fromName(t);
let Ml = class extends $a {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? j2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Li.Mainnet, this.chainId = Ea.Mainnet;
  }
}, V2 = class extends $a {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? R2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Li.Testnet, this.chainId = Ea.Testnet;
  }
}, hw = class extends $a {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? z2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Li.Testnet, this.chainId = Ea.Testnet;
  }
};
const X2 = hw, pw = "xtrata.wallet.bridge.v1", K2 = (t) => typeof t == "object" && t !== null && t.protocol === pw, Y2 = (t) => K2(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", q2 = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class oc extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const f0 = 12e4;
class W2 {
  constructor(e) {
    sc(this, "pending", /* @__PURE__ */ new Map());
    sc(this, "listenTarget");
    sc(this, "closed", !1);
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
    sc(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !Y2(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new oc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new oc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new oc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const o = q2(), s = { protocol: pw, kind: "request", id: o, method: e, params: n };
    return new Promise((i, c) => {
      const a = setTimeout(() => {
        this.pending.delete(o), c(
          new oc(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? f0}ms.`
          )
        );
      }, this.options.timeoutMs ?? f0);
      this.pending.set(o, { resolve: i, reject: c, timer: a }), r.postMessage(s, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new oc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const Z2 = ["SP", "SM"], J2 = ["ST", "SN"], Q2 = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return Z2.includes(n) ? "mainnet" : J2.includes(n) ? "testnet" : null;
}, tx = () => {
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
}, ex = () => typeof window > "u" || !window.localStorage ? tx() : window.localStorage, ad = "xtrata.v15.1.wallet.session", h0 = "mainnet", zl = { isConnected: !1 }, nx = (t) => t.address ? Q2(t.address) ?? t.network : t.network, gw = (t) => !t.isConnected || !t.address ? { ...zl } : nx(t) !== h0 ? { ...zl } : {
  isConnected: !0,
  address: t.address,
  network: h0,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, rx = (t) => {
  if (!t)
    return { ...zl };
  try {
    const e = JSON.parse(t);
    return gw(e);
  } catch {
    return { ...zl };
  }
}, sx = (t) => {
  const e = gw(t);
  return JSON.stringify(e);
}, ox = (t) => {
  const e = ex();
  return {
    load: () => rx(e.getItem(ad)),
    save: (n) => {
      e.setItem(ad, sx(n));
    },
    clear: () => {
      e.removeItem(ad);
    }
  };
}, ix = "https://browser.blockstack.org/auth", ax = {
  "@type": "Person",
  "@context": "http://schema.org"
}, yw = ["store_write"], cx = "blockstack-session", lx = {
  logLevel: "debug"
}, Ri = {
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
Object.freeze(Ri);
class za extends Error {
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
class ux extends za {
  constructor(e, n = "") {
    super({ code: Ri.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class p0 extends za {
  constructor(e = "") {
    super({ code: Ri.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class Zc extends za {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: Ri.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class g0 extends za {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: Ri.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class nf extends za {
  constructor(e) {
    super({ code: Ri.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class ww extends za {
  constructor(e) {
    super({ code: Ri.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const y0 = ["debug", "info", "warn", "error", "none"], rf = {};
for (let t = 0; t < y0.length; t++) {
  const e = y0[t];
  rf[e] = t;
}
class ya {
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
    return rf[lx.logLevel] <= rf[e];
  }
}
function dx() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function fx() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function cd(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((o) => parseInt(o, 10)), r = e.split(".").map((o) => parseInt(o, 10));
  for (let o = 0; o < e.length; o++)
    if (o >= t.length && r.push(0), n[o] < r[o])
      return !1;
  return !0;
}
function hx() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function px() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function gx(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function fh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let o;
  try {
    if (o = px(), o) {
      const s = o[t];
      if (s)
        return s;
    }
  } catch (s) {
    ya.error(`Error getting object '${t}' from global scope '${o}': ${s}`);
  }
  if (e) {
    const s = gx(o, t.toString(), n);
    throw ya.error(s), new Error(s);
  }
  if (r)
    return {};
}
function ri(t, e) {
  return hh(ar(t), e);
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
  if (Er(t, Uint8Array))
    return BigInt(`0x${Qt(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function yx(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function w0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Uc(t, e = 8) {
  return (typeof t == "bigint" ? t : ar(t)).toString(16).padStart(e * 2, "0");
}
function vu(t) {
  return parseInt(t, 16);
}
function hh(t, e = 16) {
  const n = Uc(t, e);
  return Fe(n);
}
function wx(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function mx(t, e) {
  return t & BigInt(1) << e;
}
function sf(t) {
  return bx(BigInt(`0x${Qt(t)}`), BigInt(t.byteLength * 8));
}
function bx(t, e) {
  return mx(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const xx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Qt(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += xx[n];
  return e;
}
function Fe(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = yx(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, o = t.slice(r, r + 2), s = Number.parseInt(o, 16);
    if (Number.isNaN(s) || s < 0)
      throw new Error("Invalid byte sequence");
    e[n] = s;
  }
  return e;
}
function zi(t) {
  return new TextEncoder().encode(t);
}
function Oc(t) {
  return new TextDecoder().decode(t);
}
function Sx(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function vx(t) {
  return String.fromCharCode.apply(null, t);
}
function kx(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function m0(t) {
  if (t.some(kx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Ts(...t) {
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
function Tn(t) {
  return Ts(...t.map((e) => typeof e == "number" ? m0([e]) : e instanceof Array ? m0(e) : e));
}
function Er(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const mw = "https://api.mainnet.hiro.so", bw = "https://api.testnet.hiro.so", xw = "http://localhost:3999", Ax = "https://hub.blockstack.org", Ex = 33, ld = 32;
function $x(t) {
  if (t.length < ld * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + ld * 2), r = t.slice(2 + ld * 2);
  return {
    recoveryId: vu(e),
    r: n,
    s: r
  };
}
function ph(t) {
  const e = typeof t == "string" ? Fe(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function Ix(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function Lx(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function Cx(t, e) {
  return t[e];
}
function Tx(t, e, n = 0) {
  return t[n] = e, t;
}
function Bx(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Ci(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const Nx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Mx(t, e) {
  const n = {};
  return Object.assign(n, Nx, e), await fetch(t, n);
}
function _x(t) {
  let e = Mx, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function Px(...t) {
  const { fetchLib: e, middlewares: n } = _x(t);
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
class Sw {
  constructor(e = yw.slice(), n = ((c) => (c = fh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", o = "/manifest.json", s = void 0, i = ix) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = o, this.coreNode = s, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function of(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Hx(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function vw(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Ux(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  of(t.outputLen), of(t.blockLen);
}
function Ox(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Dx(t, e) {
  vw(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const bi = {
  number: of,
  bool: Hx,
  bytes: vw,
  hash: Ux,
  exists: Ox,
  output: Dx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ud = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ms = (t, e) => t << 32 - e | t >>> e, Fx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Fx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function jx(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function gh(t) {
  if (typeof t == "string" && (t = jx(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let kw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Gi(t) {
  const e = (r) => t().update(gh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Aw = class extends kw {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, bi.hash(e);
    const r = gh(n);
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
const ku = (t, e, n) => new Aw(t, e).update(n).digest();
ku.create = (t, e) => new Aw(t, e);
function Rx(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let yh = class extends kw {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = ud(this.buffer);
  }
  update(e) {
    bi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = gh(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = ud(e);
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
    Rx(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = ud(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const zx = (t, e, n) => t & e ^ ~t & n, Gx = (t, e, n) => t & e ^ t & n ^ e & n, Vx = new Uint32Array([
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
let Ew = class extends yh {
  constructor() {
    super(64, 32, 8, !1), this.A = So[0] | 0, this.B = So[1] | 0, this.C = So[2] | 0, this.D = So[3] | 0, this.E = So[4] | 0, this.F = So[5] | 0, this.G = So[6] | 0, this.H = So[7] | 0;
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
      vo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = vo[u - 15], y = vo[u - 2], v = ms(w, 7) ^ ms(w, 18) ^ w >>> 3, g = ms(y, 17) ^ ms(y, 19) ^ y >>> 10;
      vo[u] = g + vo[u - 7] + v + vo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ms(c, 6) ^ ms(c, 11) ^ ms(c, 25), y = f + w + zx(c, a, d) + Vx[u] + vo[u] | 0, g = (ms(r, 2) ^ ms(r, 13) ^ ms(r, 22)) + Gx(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    vo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Xx = class extends Ew {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ia = Gi(() => new Ew());
Gi(() => new Xx());
const Kx = {}, $w = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Oe = BigInt(0), hn = BigInt(1), Zo = BigInt(2), wc = BigInt(3), b0 = BigInt(8), tn = Object.freeze({
  a: Oe,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: hn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), x0 = (t, e) => (t + e / Zo) / e, Jc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = tn, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -hn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), o = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), s = n, i = BigInt("0x100000000000000000000000000000000"), c = x0(s * t, e), a = x0(-r * t, e);
    let d = Tt(t - c * n - a * o, e), f = Tt(-c * r - a * s, e);
    const u = d > i, w = f > i;
    if (u && (d = e - d), w && (f = e - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: w, k2: f };
  }
}, fs = 32, Ti = 32, Iw = 32, Gl = fs + 1, Vl = 2 * fs + 1;
function S0(t) {
  const { a: e, b: n } = tn, r = Tt(t * t), o = Tt(r * t);
  return Tt(o + e * t + n);
}
const Qc = tn.a === Oe;
class wh extends Error {
  constructor(e) {
    super(e);
  }
}
function v0(t) {
  if (!(t instanceof Ke))
    throw new TypeError("JacobianPoint expected");
}
class Ke {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof Ie))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(Ie.ZERO) ? Ke.ZERO : new Ke(e.x, e.y, hn);
  }
  static toAffineBatch(e) {
    const n = Jx(e.map((r) => r.z));
    return e.map((r, o) => r.toAffine(n[o]));
  }
  static normalizeZ(e) {
    return Ke.toAffineBatch(e).map(Ke.fromAffine);
  }
  equals(e) {
    v0(e);
    const { x: n, y: r, z: o } = this, { x: s, y: i, z: c } = e, a = Tt(o * o), d = Tt(c * c), f = Tt(n * d), u = Tt(s * a), w = Tt(Tt(r * c) * d), y = Tt(Tt(i * o) * a);
    return f === u && w === y;
  }
  negate() {
    return new Ke(this.x, Tt(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, o = Tt(e * e), s = Tt(n * n), i = Tt(s * s), c = e + s, a = Tt(Zo * (Tt(c * c) - o - i)), d = Tt(wc * o), f = Tt(d * d), u = Tt(f - Zo * a), w = Tt(d * (a - u) - b0 * i), y = Tt(Zo * n * r);
    return new Ke(u, w, y);
  }
  add(e) {
    v0(e);
    const { x: n, y: r, z: o } = this, { x: s, y: i, z: c } = e;
    if (s === Oe || i === Oe)
      return this;
    if (n === Oe || r === Oe)
      return e;
    const a = Tt(o * o), d = Tt(c * c), f = Tt(n * d), u = Tt(s * a), w = Tt(Tt(r * c) * d), y = Tt(Tt(i * o) * a), v = Tt(u - f), g = Tt(y - w);
    if (v === Oe)
      return g === Oe ? this.double() : Ke.ZERO;
    const A = Tt(v * v), O = Tt(v * A), D = Tt(f * A), k = Tt(g * g - O - Zo * D), L = Tt(g * (D - k) - w * O), N = Tt(o * c * v);
    return new Ke(k, L, N);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Ke.ZERO;
    if (typeof e == "bigint" && e === Oe)
      return n;
    let r = E0(e);
    if (r === hn)
      return this;
    if (!Qc) {
      let u = n, w = this;
      for (; r > Oe; )
        r & hn && (u = u.add(w)), w = w.double(), r >>= hn;
      return u;
    }
    let { k1neg: o, k1: s, k2neg: i, k2: c } = Jc.splitScalar(r), a = n, d = n, f = this;
    for (; s > Oe || c > Oe; )
      s & hn && (a = a.add(f)), c & hn && (d = d.add(f)), f = f.double(), s >>= hn, c >>= hn;
    return o && (a = a.negate()), i && (d = d.negate()), d = new Ke(Tt(d.x * Jc.beta), d.y, d.z), a.add(d);
  }
  precomputeWindow(e) {
    const n = Qc ? 128 / e + 1 : 256 / e + 1, r = [];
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
    !n && this.equals(Ke.BASE) && (n = Ie.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let o = n && af.get(n);
    o || (o = this.precomputeWindow(r), n && r !== 1 && (o = Ke.normalizeZ(o), af.set(n, o)));
    let s = Ke.ZERO, i = Ke.BASE;
    const c = 1 + (Qc ? 128 / r : 256 / r), a = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, u = BigInt(r);
    for (let w = 0; w < c; w++) {
      const y = w * a;
      let v = Number(e & d);
      e >>= u, v > a && (v -= f, e += hn);
      const g = y, A = y + Math.abs(v) - 1, O = w % 2 !== 0, D = v < 0;
      v === 0 ? i = i.add(tl(O, o[g])) : s = s.add(tl(D, o[A]));
    }
    return { p: s, f: i };
  }
  multiply(e, n) {
    let r = E0(e), o, s;
    if (Qc) {
      const { k1neg: i, k1: c, k2neg: a, k2: d } = Jc.splitScalar(r);
      let { p: f, f: u } = this.wNAF(c, n), { p: w, f: y } = this.wNAF(d, n);
      f = tl(i, f), w = tl(a, w), w = new Ke(Tt(w.x * Jc.beta), w.y, w.z), o = f.add(w), s = u.add(y);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      o = i, s = c;
    }
    return Ke.normalizeZ([o, s])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: o } = this, s = this.equals(Ke.ZERO);
    e == null && (e = s ? b0 : Ga(o));
    const i = e, c = Tt(i * i), a = Tt(c * i), d = Tt(n * c), f = Tt(r * a), u = Tt(o * i);
    if (s)
      return Ie.ZERO;
    if (u !== hn)
      throw new Error("invZ was invalid");
    return new Ie(d, f);
  }
}
Ke.BASE = new Ke(tn.Gx, tn.Gy, hn);
Ke.ZERO = new Ke(Oe, hn, Oe);
function tl(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const af = /* @__PURE__ */ new WeakMap();
class Ie {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, af.delete(this);
  }
  hasEvenY() {
    return this.y % Zo === Oe;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = jr(n ? e : e.subarray(1));
    if (!_l(r))
      throw new Error("Point is not on curve");
    const o = S0(r);
    let s = Zx(o);
    const i = (s & hn) === hn;
    n ? i && (s = Tt(-s)) : (e[0] & 1) === 1 !== i && (s = Tt(-s));
    const c = new Ie(r, s);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(e) {
    const n = jr(e.subarray(1, fs + 1)), r = jr(e.subarray(fs + 1, fs * 2 + 1)), o = new Ie(n, r);
    return o.assertValidity(), o;
  }
  static fromHex(e) {
    const n = Bs(e), r = n.length, o = n[0];
    if (r === fs)
      return this.fromCompressedHex(n);
    if (r === Gl && (o === 2 || o === 3))
      return this.fromCompressedHex(n);
    if (r === Vl && o === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Gl} compressed bytes or ${Vl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return Ie.BASE.multiply(Bi(e));
  }
  static fromSignature(e, n, r) {
    const { r: o, s } = Tw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = mh(Bs(e)), { n: c } = tn, a = r === 2 || r === 3 ? o + c : o, d = Ga(a, c), f = Tt(-i * d, c), u = Tt(s * d, c), w = r & 1 ? "03" : "02", y = Ie.fromHex(w + Qo(a)), v = Ie.BASE.multiplyAndAddUnsafe(y, f, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return ti(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Qo(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Qo(this.y)}`;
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
    const o = Tt(r * r), s = S0(n);
    if (Tt(o - s) !== Oe)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new Ie(this.x, Tt(-this.y));
  }
  double() {
    return Ke.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Ke.fromAffine(this).add(Ke.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Ke.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const o = Ke.fromAffine(this), s = n === Oe || n === hn || this !== Ie.BASE ? o.multiplyUnsafe(n) : o.multiply(n), i = Ke.fromAffine(e).multiplyUnsafe(r), c = s.add(i);
    return c.equals(Ke.ZERO) ? void 0 : c.toAffine();
  }
}
Ie.BASE = new Ie(tn.Gx, tn.Gy);
Ie.ZERO = new Ie(Oe, Oe);
function k0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function A0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${La(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: jr(n), left: t.subarray(e + 2) };
}
function Yx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${La(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = A0(t.subarray(2)), { data: r, left: o } = A0(n);
  if (o.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${La(o)}`);
  return { r: e, s: r };
}
class Fr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const o = n ? La(e) : e;
    if (o.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Fr(Xl(o.slice(0, 64)), Xl(o.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s: o } = Yx(n ? e : ti(e));
    return new Fr(r, o);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Ta(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ta(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = tn.n >> hn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Fr(this.r, Tt(-this.s, tn.n)) : this;
  }
  toDERRawBytes() {
    return ti(this.toDERHex());
  }
  toDERHex() {
    const e = k0(ic(this.s)), n = k0(ic(this.r)), r = e.length / 2, o = n.length / 2, s = ic(r), i = ic(o);
    return `30${ic(o + r + 4)}02${i}${n}02${s}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return ti(this.toCompactHex());
  }
  toCompactHex() {
    return Qo(this.r) + Qo(this.s);
  }
}
function Yo(...t) {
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
const qx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function La(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += qx[t[n]];
  return e;
}
const Wx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Qo(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Oe <= t && t < Wx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Ca(t) {
  const e = ti(Qo(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function ic(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Xl(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function ti(t) {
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
function jr(t) {
  return Xl(La(t));
}
function Bs(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : ti(t);
}
function E0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && Ta(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Tt(t, e = tn.P) {
  const n = t % e;
  return n >= Oe ? n : e + n;
}
function Kr(t, e) {
  const { P: n } = tn;
  let r = t;
  for (; e-- > Oe; )
    r *= r, r %= n;
  return r;
}
function Zx(t) {
  const { P: e } = tn, n = BigInt(6), r = BigInt(11), o = BigInt(22), s = BigInt(23), i = BigInt(44), c = BigInt(88), a = t * t * t % e, d = a * a * t % e, f = Kr(d, wc) * d % e, u = Kr(f, wc) * d % e, w = Kr(u, Zo) * a % e, y = Kr(w, r) * w % e, v = Kr(y, o) * y % e, g = Kr(v, i) * v % e, A = Kr(g, c) * g % e, O = Kr(A, i) * v % e, D = Kr(O, wc) * d % e, k = Kr(D, s) * y % e, L = Kr(k, n) * a % e, N = Kr(L, Zo);
  if (N * N % e !== t)
    throw new Error("Cannot find square root");
  return N;
}
function Ga(t, e = tn.P) {
  if (t === Oe || e <= Oe)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = Tt(t, e), r = e, o = Oe, s = hn;
  for (; n !== Oe; ) {
    const c = r / n, a = r % n, d = o - s * c;
    r = n, n = a, o = s, s = d;
  }
  if (r !== hn)
    throw new Error("invert: does not exist");
  return Tt(o, e);
}
function Jx(t, e = tn.P) {
  const n = new Array(t.length), r = t.reduce((s, i, c) => i === Oe ? s : (n[c] = s, Tt(s * i, e)), hn), o = Ga(r, e);
  return t.reduceRight((s, i, c) => i === Oe ? s : (n[c] = Tt(s * n[c], e), Tt(s * i, e)), o), n;
}
function Qx(t) {
  const e = t.length * 8 - Ti * 8, n = jr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function mh(t, e = !1) {
  const n = Qx(t);
  if (e)
    return n;
  const { n: r } = tn;
  return n >= r ? n - r : n;
}
let va, mc;
class Lw {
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
    return mc(this.k, ...e);
  }
  checkSync() {
    if (typeof mc != "function")
      throw new wh("hmacSha256Sync needs to be set");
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
    return Yo(...n);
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
    return Yo(...n);
  }
}
function Ta(t) {
  return Oe < t && t < tn.n;
}
function _l(t) {
  return Oe < t && t < tn.P;
}
function Cw(t, e, n, r = !0) {
  const { n: o } = tn, s = mh(t, !0);
  if (!Ta(s))
    return;
  const i = Ga(s, o), c = Ie.BASE.multiply(s), a = Tt(c.x, o);
  if (a === Oe)
    return;
  const d = Tt(i * Tt(e + n * a, o), o);
  if (d === Oe)
    return;
  let f = new Fr(a, d), u = (c.x === f.r ? 0 : 2) | Number(c.y & hn);
  return r && f.hasHighS() && (f = f.normalizeS(), u ^= 1), { sig: f, recovery: u };
}
function Bi(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * Ti)
      throw new Error("Expected 32 bytes of private key");
    e = Xl(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== Ti)
      throw new Error("Expected 32 bytes of private key");
    e = jr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ta(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function bh(t) {
  return t instanceof Ie ? (t.assertValidity(), t) : Ie.fromHex(t);
}
function Tw(t) {
  if (t instanceof Fr)
    return t.assertValidity(), t;
  try {
    return Fr.fromDER(t);
  } catch {
    return Fr.fromCompact(t);
  }
}
function Dc(t, e = !1) {
  return Ie.fromPrivateKey(t).toRawBytes(e);
}
function tS(t, e, n, r = !1) {
  return Ie.fromSignature(t, e, n).toRawBytes(r);
}
function $0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Gl || r === Vl : n ? r === Gl * 2 || r === Vl * 2 : t instanceof Ie;
}
function xh(t, e, n = !1) {
  if ($0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!$0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = bh(e);
  return r.assertValidity(), r.multiply(Bi(t)).toRawBytes(n);
}
function Bw(t) {
  const e = t.length > fs ? t.slice(0, fs) : t;
  return jr(e);
}
function eS(t) {
  const e = Bw(t), n = Tt(e, tn.n);
  return Nw(n < Oe ? e : n);
}
function Nw(t) {
  return Ca(t);
}
function Mw(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Bs(t), o = Bi(e), s = [Nw(o), eS(r)];
  if (n != null) {
    n === !0 && (n = $n.randomBytes(fs));
    const a = Bs(n);
    if (a.length !== fs)
      throw new Error(`sign: Expected ${fs} bytes of extra data`);
    s.push(a);
  }
  const i = Yo(...s), c = Bw(r);
  return { seed: i, m: c, d: o };
}
function _w(t, e) {
  const { sig: n, recovery: r } = t, { der: o, recovered: s } = Object.assign({ canonical: !0, der: !0 }, e), i = o ? n.toDERRawBytes() : n.toCompactRawBytes();
  return s ? [i, r] : i;
}
async function nS(t, e, n = {}) {
  const { seed: r, m: o, d: s } = Mw(t, e, n.extraEntropy), i = new Lw(Iw, Ti);
  await i.reseed(r);
  let c;
  for (; !(c = Cw(await i.generate(), o, s, n.canonical)); )
    await i.reseed();
  return _w(c, n);
}
function Au(t, e, n = {}) {
  const { seed: r, m: o, d: s } = Mw(t, e, n.extraEntropy), i = new Lw(Iw, Ti);
  i.reseedSync(r);
  let c;
  for (; !(c = Cw(i.generateSync(), o, s, n.canonical)); )
    i.reseedSync();
  return _w(c, n);
}
const rS = { strict: !0 };
function sS(t, e, n, r = rS) {
  let o;
  try {
    o = Tw(t), e = Bs(e);
  } catch {
    return !1;
  }
  const { r: s, s: i } = o;
  if (r.strict && o.hasHighS())
    return !1;
  const c = mh(e);
  let a;
  try {
    a = bh(n);
  } catch {
    return !1;
  }
  const { n: d } = tn, f = Ga(i, d), u = Tt(c * f, d), w = Tt(s * f, d), y = Ie.BASE.multiplyAndAddUnsafe(a, u, w);
  return y ? Tt(y.x, d) === s : !1;
}
function Kl(t) {
  return Tt(jr(t), tn.n);
}
class Ba {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Bs(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = jr(n.subarray(0, 32)), o = jr(n.subarray(32, 64));
    return new Ba(r, o);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!_l(e) || !Ta(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Qo(this.r) + Qo(this.s);
  }
  toRawBytes() {
    return ti(this.toHex());
  }
}
function oS(t) {
  return Ie.fromPrivateKey(t).toRawX();
}
class Pw {
  constructor(e, n, r = $n.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Bs(e);
    const { x: o, scalar: s } = this.getScalar(Bi(n));
    if (this.px = o, this.d = s, this.rand = Bs(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = Ie.fromPrivateKey(e), r = n.hasEvenY() ? e : tn.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Ca(e ^ jr(n));
  }
  finalizeNonce(e) {
    const n = Tt(jr(e), tn.n);
    if (n === Oe)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: o, scalar: s } = this.getScalar(n);
    return { R: r, rx: o, k: s };
  }
  finalizeSig(e, n, r, o) {
    return new Ba(e.x, Tt(n + r * o, tn.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: o } = this, s = $n.taggedHash, i = this.initNonce(n, await s(Ko.aux, o)), { R: c, rx: a, k: d } = this.finalizeNonce(await s(Ko.nonce, i, r, e)), f = Kl(await s(Ko.challenge, a, r, e)), u = this.finalizeSig(c, d, f, n);
    return await Ow(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: o } = this, s = $n.taggedHashSync, i = this.initNonce(n, s(Ko.aux, o)), { R: c, rx: a, k: d } = this.finalizeNonce(s(Ko.nonce, i, r, e)), f = Kl(s(Ko.challenge, a, r, e)), u = this.finalizeSig(c, d, f, n);
    return Dw(u, e, r) || this.error(), u;
  }
}
async function iS(t, e, n) {
  return new Pw(t, e, n).calc();
}
function aS(t, e, n) {
  return new Pw(t, e, n).calcSync();
}
function Hw(t, e, n) {
  const r = t instanceof Ba, o = r ? t : Ba.fromHex(t);
  return r && o.assertValidity(), {
    ...o,
    m: Bs(e),
    P: bh(n)
  };
}
function Uw(t, e, n, r) {
  const o = Ie.BASE.multiplyAndAddUnsafe(e, Bi(n), Tt(-r, tn.n));
  return !(!o || !o.hasEvenY() || o.x !== t);
}
async function Ow(t, e, n) {
  try {
    const { r, s: o, m: s, P: i } = Hw(t, e, n), c = Kl(await $n.taggedHash(Ko.challenge, Ca(r), i.toRawX(), s));
    return Uw(r, i, o, c);
  } catch {
    return !1;
  }
}
function Dw(t, e, n) {
  try {
    const { r, s: o, m: s, P: i } = Hw(t, e, n), c = Kl($n.taggedHashSync(Ko.challenge, Ca(r), i.toRawX(), s));
    return Uw(r, i, o, c);
  } catch (r) {
    if (r instanceof wh)
      throw r;
    return !1;
  }
}
const cS = {
  Signature: Ba,
  getPublicKey: oS,
  sign: iS,
  verify: Ow,
  signSync: aS,
  verifySync: Dw
};
Ie.BASE._setWindowSize(8);
const Tr = {
  node: $w,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Ko = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, el = {}, $n = {
  bytesToHex: La,
  hexToBytes: ti,
  concatBytes: Yo,
  mod: Tt,
  invert: Ga,
  isValidPrivateKey(t) {
    try {
      return Bi(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ca,
  _normalizePrivateKey: Bi,
  hashToPrivateKey: (t) => {
    t = Bs(t);
    const e = Ti + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Tt(jr(t), tn.n - hn) + hn;
    return Ca(n);
  },
  randomBytes: (t = 32) => {
    if (Tr.web)
      return Tr.web.getRandomValues(new Uint8Array(t));
    if (Tr.node) {
      const { randomBytes: e } = Tr.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => $n.hashToPrivateKey($n.randomBytes(Ti + 8)),
  precompute(t = 8, e = Ie.BASE) {
    const n = e === Ie.BASE ? e : new Ie(e.x, e.y);
    return n._setWindowSize(t), n.multiply(wc), n;
  },
  sha256: async (...t) => {
    if (Tr.web) {
      const e = await Tr.web.subtle.digest("SHA-256", Yo(...t));
      return new Uint8Array(e);
    } else if (Tr.node) {
      const { createHash: e } = Tr.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Tr.web) {
      const n = await Tr.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Yo(...e), o = await Tr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(o);
    } else if (Tr.node) {
      const { createHmac: n } = Tr.node, r = n("sha256", t);
      return e.forEach((o) => r.update(o)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = el[t];
    if (n === void 0) {
      const r = await $n.sha256(Uint8Array.from(t, (o) => o.charCodeAt(0)));
      n = Yo(r, r), el[t] = n;
    }
    return $n.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof va != "function")
      throw new wh("sha256Sync is undefined, you need to set it");
    let n = el[t];
    if (n === void 0) {
      const r = va(Uint8Array.from(t, (o) => o.charCodeAt(0)));
      n = Yo(r, r), el[t] = n;
    }
    return va(n, ...e);
  },
  _JacobianPoint: Ke
};
Object.defineProperties($n, {
  sha256Sync: {
    configurable: !1,
    get() {
      return va;
    },
    set(t) {
      va || (va = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return mc;
    },
    set(t) {
      mc || (mc = t);
    }
  }
});
const lS = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: tn,
  Point: Ie,
  Signature: Fr,
  getPublicKey: Dc,
  getSharedSecret: xh,
  recoverPublicKey: tS,
  schnorr: cS,
  sign: nS,
  signSync: Au,
  utils: $n,
  verify: sS
}, Symbol.toStringTag, { value: "Module" }));
var Fc = {};
Fc.byteLength = pS;
var uS = Fc.toByteArray = yS, dS = Fc.fromByteArray = bS, Es = [], qr = [], fS = typeof Uint8Array < "u" ? Uint8Array : Array, dd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var aa = 0, hS = dd.length; aa < hS; ++aa)
  Es[aa] = dd[aa], qr[dd.charCodeAt(aa)] = aa;
qr[45] = 62;
qr[95] = 63;
function Fw(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function pS(t) {
  var e = Fw(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function gS(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function yS(t) {
  var e, n = Fw(t), r = n[0], o = n[1], s = new fS(gS(t, r, o)), i = 0, c = o > 0 ? r - 4 : r, a;
  for (a = 0; a < c; a += 4)
    e = qr[t.charCodeAt(a)] << 18 | qr[t.charCodeAt(a + 1)] << 12 | qr[t.charCodeAt(a + 2)] << 6 | qr[t.charCodeAt(a + 3)], s[i++] = e >> 16 & 255, s[i++] = e >> 8 & 255, s[i++] = e & 255;
  return o === 2 && (e = qr[t.charCodeAt(a)] << 2 | qr[t.charCodeAt(a + 1)] >> 4, s[i++] = e & 255), o === 1 && (e = qr[t.charCodeAt(a)] << 10 | qr[t.charCodeAt(a + 1)] << 4 | qr[t.charCodeAt(a + 2)] >> 2, s[i++] = e >> 8 & 255, s[i++] = e & 255), s;
}
function wS(t) {
  return Es[t >> 18 & 63] + Es[t >> 12 & 63] + Es[t >> 6 & 63] + Es[t & 63];
}
function mS(t, e, n) {
  for (var r, o = [], s = e; s < n; s += 3)
    r = (t[s] << 16 & 16711680) + (t[s + 1] << 8 & 65280) + (t[s + 2] & 255), o.push(wS(r));
  return o.join("");
}
function bS(t) {
  for (var e, n = t.length, r = n % 3, o = [], s = 16383, i = 0, c = n - r; i < c; i += s)
    o.push(mS(t, i, i + s > c ? c : i + s));
  return r === 1 ? (e = t[n - 1], o.push(
    Es[e >> 2] + Es[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], o.push(
    Es[e >> 10] + Es[e >> 4 & 63] + Es[e << 2 & 63] + "="
  )), o.join("");
}
function xS() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const SS = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function vS() {
  if (xS())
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
    throw new Error(SS);
  }
}
class kS {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, o) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const s = this.createCipher(e, n, r), i = new Uint8Array(Ts(s.update(o), s.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, o) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const s = this.createDecipher(e, n, r), i = new Uint8Array(Ts(s.update(o), s.final()));
    return Promise.resolve(i);
  }
}
class AS {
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
async function jw() {
  const t = await vS();
  return t.name === "subtleCrypto" ? new AS(t.lib) : new kS(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function ES(t) {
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
  function f(y) {
    if (y instanceof Uint8Array || (ArrayBuffer.isView(y) ? y = new Uint8Array(y.buffer, y.byteOffset, y.byteLength) : Array.isArray(y) && (y = Uint8Array.from(y))), !(y instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (y.length === 0)
      return "";
    for (var v = 0, g = 0, A = 0, O = y.length; A !== O && y[A] === 0; )
      A++, v++;
    for (var D = (O - A) * d + 1 >>> 0, k = new Uint8Array(D); A !== O; ) {
      for (var L = y[A], N = 0, Z = D - 1; (L !== 0 || N < g) && Z !== -1; Z--, N++)
        L += 256 * k[Z] >>> 0, k[Z] = L % i >>> 0, L = L / i >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      g = N, A++;
    }
    for (var et = D - g; et !== D && k[et] === 0; )
      et++;
    for (var Q = c.repeat(v); et < D; ++et)
      Q += t.charAt(k[et]);
    return Q;
  }
  function u(y) {
    if (typeof y != "string")
      throw new TypeError("Expected String");
    if (y.length === 0)
      return new Uint8Array();
    for (var v = 0, g = 0, A = 0; y[v] === c; )
      g++, v++;
    for (var O = (y.length - v) * a + 1 >>> 0, D = new Uint8Array(O); y[v]; ) {
      var k = y.charCodeAt(v);
      if (k > 255)
        return;
      var L = e[k];
      if (L === 255)
        return;
      for (var N = 0, Z = O - 1; (L !== 0 || N < A) && Z !== -1; Z--, N++)
        L += i * D[Z] >>> 0, D[Z] = L % 256 >>> 0, L = L / 256 >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      A = N, v++;
    }
    for (var et = O - A; et !== O && D[et] === 0; )
      et++;
    for (var Q = new Uint8Array(g + (O - et)), z = g; et !== O; )
      Q[z++] = D[et++];
    return Q;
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
var Rw = ES;
const $S = Rw, IS = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var LS = $S(IS);
const CS = /* @__PURE__ */ dw(LS), TS = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), zw = Uint8Array.from({ length: 16 }, (t, e) => e), BS = zw.map((t) => (9 * t + 5) % 16);
let Sh = [zw], vh = [BS];
for (let t = 0; t < 4; t++)
  for (let e of [Sh, vh])
    e.push(e[t].map((n) => TS[n]));
const Gw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), NS = Sh.map((t, e) => t.map((n) => Gw[e][n])), MS = vh.map((t, e) => t.map((n) => Gw[e][n])), _S = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), PS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), nl = (t, e) => t << e | t >>> 32 - e;
function I0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const rl = new Uint32Array(16);
let HS = class extends yh {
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
    for (let y = 0; y < 16; y++, n += 4)
      rl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, g = _S[y], A = PS[y], O = Sh[y], D = vh[y], k = NS[y], L = MS[y];
      for (let N = 0; N < 16; N++) {
        const Z = nl(r + I0(y, s, c, d) + rl[O[N]] + g, k[N]) + u | 0;
        r = u, u = d, d = nl(c, 10) | 0, c = s, s = Z;
      }
      for (let N = 0; N < 16; N++) {
        const Z = nl(o + I0(v, i, a, f) + rl[D[N]] + A, L[N]) + w | 0;
        o = w, w = f, f = nl(a, 10) | 0, a = i, i = Z;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    rl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const US = Gi(() => new HS());
function OS(t) {
  return US(t);
}
const sl = BigInt(2 ** 32 - 1), cf = BigInt(32);
function Vw(t, e = !1) {
  return e ? { h: Number(t & sl), l: Number(t >> cf & sl) } : { h: Number(t >> cf & sl) | 0, l: Number(t & sl) | 0 };
}
function DS(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = Vw(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const FS = (t, e) => BigInt(t >>> 0) << cf | BigInt(e >>> 0), jS = (t, e, n) => t >>> n, RS = (t, e, n) => t << 32 - n | e >>> n, zS = (t, e, n) => t >>> n | e << 32 - n, GS = (t, e, n) => t << 32 - n | e >>> n, VS = (t, e, n) => t << 64 - n | e >>> n - 32, XS = (t, e, n) => t >>> n - 32 | e << 64 - n, KS = (t, e) => e, YS = (t, e) => t, qS = (t, e, n) => t << n | e >>> 32 - n, WS = (t, e, n) => e << n | t >>> 32 - n, ZS = (t, e, n) => e << n - 32 | t >>> 64 - n, JS = (t, e, n) => t << n - 32 | e >>> 64 - n;
function QS(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const tv = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), ev = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, nv = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), rv = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, sv = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), ov = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, ye = {
  fromBig: Vw,
  split: DS,
  toBig: FS,
  shrSH: jS,
  shrSL: RS,
  rotrSH: zS,
  rotrSL: GS,
  rotrBH: VS,
  rotrBL: XS,
  rotr32H: KS,
  rotr32L: YS,
  rotlSH: qS,
  rotlSL: WS,
  rotlBH: ZS,
  rotlBL: JS,
  add: QS,
  add3L: tv,
  add3H: ev,
  add4L: nv,
  add4H: rv,
  add5H: ov,
  add5L: sv
}, [iv, av] = ye.split([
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
].map((t) => BigInt(t))), ko = new Uint32Array(80), Ao = new Uint32Array(80);
let Eu = class extends yh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      ko[k] = e.getUint32(n), Ao[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = ko[k - 15] | 0, N = Ao[k - 15] | 0, Z = ye.rotrSH(L, N, 1) ^ ye.rotrSH(L, N, 8) ^ ye.shrSH(L, N, 7), et = ye.rotrSL(L, N, 1) ^ ye.rotrSL(L, N, 8) ^ ye.shrSL(L, N, 7), Q = ko[k - 2] | 0, z = Ao[k - 2] | 0, b = ye.rotrSH(Q, z, 19) ^ ye.rotrBH(Q, z, 61) ^ ye.shrSH(Q, z, 6), C = ye.rotrSL(Q, z, 19) ^ ye.rotrBL(Q, z, 61) ^ ye.shrSL(Q, z, 6), X = ye.add4L(et, C, Ao[k - 7], Ao[k - 16]), U = ye.add4H(X, Z, b, ko[k - 7], ko[k - 16]);
      ko[k] = U | 0, Ao[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = ye.rotrSH(u, w, 14) ^ ye.rotrSH(u, w, 18) ^ ye.rotrBH(u, w, 41), N = ye.rotrSL(u, w, 14) ^ ye.rotrSL(u, w, 18) ^ ye.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = ye.add5L(D, N, et, av[k], Ao[k]), z = ye.add5H(Q, O, L, Z, iv[k], ko[k]), b = Q | 0, C = ye.rotrSH(r, o, 28) ^ ye.rotrBH(r, o, 34) ^ ye.rotrBH(r, o, 39), X = ye.rotrSL(r, o, 28) ^ ye.rotrBL(r, o, 34) ^ ye.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = ye.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = ye.add3L(b, X, rt);
      r = ye.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = ye.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = ye.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = ye.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = ye.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = ye.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = ye.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = ye.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = ye.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    ko.fill(0), Ao.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, cv = class extends Eu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, lv = class extends Eu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, uv = class extends Eu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const dv = Gi(() => new Eu());
Gi(() => new cv());
Gi(() => new lv());
Gi(() => new uv());
function Xw(t) {
  return Ia(t);
}
function fv(t) {
  return dv(t);
}
const hv = 0;
$n.hmacSha256Sync = (t, ...e) => {
  const n = ku.create(Ia, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function pv() {
  return Qt($n.randomPrivateKey());
}
function gv(t) {
  const e = Ia(Ia(t));
  return CS.encode(Ts(t, e).slice(0, t.length + 4));
}
function yv(t, e) {
  return gv(Ts(new Uint8Array([t]), e.slice(0, 20)));
}
function Kw(t, e = hv) {
  const n = typeof t == "string" ? Fe(t) : t, r = OS(Xw(n));
  return yv(e, r);
}
function Yw(t) {
  const e = ph(t);
  return Qt(Dc(e.slice(0, 32), !0));
}
$n.hmacSha256Sync = (t, ...e) => {
  const n = ku.create(Ia, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var Yl;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(Yl || (Yl = {}));
async function wv(t, e, n) {
  return await (await jw()).encrypt("aes-256-cbc", e, t, n);
}
async function mv(t, e, n) {
  return await (await jw()).decrypt("aes-256-cbc", e, t, n);
}
function qw(t, e) {
  return ku(Ia, t, e);
}
function bv(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function Ww(t) {
  const e = fv(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function xv(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function Sv(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Yl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Yl.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !xv(t))
    return e;
  try {
    return Ie.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function vv(t, e, n, r) {
  const o = Sv(t);
  if (!o.result)
    throw o;
  const s = $n.randomPrivateKey(), i = Dc(s, !0);
  let c = xh(s, t, !0);
  c = c.slice(1);
  const a = Ww(c), d = $n.randomBytes(16), f = await wv(d, a.encryptionKey, e), u = Ts(d, i, f), w = qw(a.hmacKey, u);
  let y;
  if (!r || r === "hex")
    y = Qt(f);
  else if (r === "base64")
    y = dS(f);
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
async function Zw(t, e) {
  if (!e.ephemeralPK)
    throw new g0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = xh(t, n, !0);
  r = r.slice(1);
  const o = Ww(r), s = Fe(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Fe(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = uS(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const c = Ts(s, Fe(n), i), a = qw(o.hmacKey, c), d = Fe(e.mac);
  if (!bv(d, a))
    throw new g0("Decryption failed: failure in MAC check");
  const f = await mv(s, o.encryptionKey, i);
  return e.wasString ? Oc(f) : f;
}
function kv(t, e) {
  const n = typeof e == "string" ? zi(e) : e, r = Yw(t), o = Xw(n), s = Au(o, t);
  return {
    signature: Qt(s),
    publicKey: r
  };
}
async function Av(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Yw(n.privateKey);
  }
  const o = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", s = typeof t == "string" ? zi(t) : t, i = await vv(n.publicKey, s, o, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const a = kv(r, c), d = {
      signature: a.signature,
      publicKey: a.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Ev(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return Zw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var Jn = {}, Na = {}, fr = {};
Object.defineProperty(fr, "__esModule", { value: !0 });
fr.decode = fr.encode = fr.unescape = fr.escape = fr.pad = void 0;
const Jw = Fc;
function kh(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
fr.pad = kh;
function Qw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
fr.escape = Qw;
function tm(t) {
  return kh(t).replace(/-/g, "+").replace(/_/g, "/");
}
fr.unescape = tm;
function $v(t) {
  return Qw((0, Jw.fromByteArray)(new TextEncoder().encode(t)));
}
fr.encode = $v;
function Iv(t) {
  return new TextDecoder().decode((0, Jw.toByteArray)(kh(tm(t))));
}
fr.decode = Iv;
var $u = {}, Iu = {}, em = {}, eo = {}, Lu = {};
Object.defineProperty(Lu, "__esModule", { value: !0 });
Lu.crypto = void 0;
Lu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = o, t.ahash = s, t.aexists = i, t.aoutput = c, t.u8 = a, t.u32 = d, t.clean = f, t.createView = u, t.rotr = w, t.rotl = y, t.byteSwap = v, t.byteSwap32 = g, t.bytesToHex = D, t.hexToBytes = N, t.asyncLoop = et, t.utf8ToBytes = Q, t.bytesToUtf8 = z, t.toBytes = b, t.kdfInputToBytes = C, t.concatBytes = X, t.checkOpts = U, t.createHasher = J, t.createOptHasher = Kt, t.createXOFer = Pt, t.randomBytes = Ut;
  const e = Lu;
  function n(H) {
    return H instanceof Uint8Array || ArrayBuffer.isView(H) && H.constructor.name === "Uint8Array";
  }
  function r(H) {
    if (!Number.isSafeInteger(H) || H < 0)
      throw new Error("positive integer expected, got " + H);
  }
  function o(H, ...R) {
    if (!n(H))
      throw new Error("Uint8Array expected");
    if (R.length > 0 && !R.includes(H.length))
      throw new Error("Uint8Array expected of length " + R + ", got length=" + H.length);
  }
  function s(H) {
    if (typeof H != "function" || typeof H.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(H.outputLen), r(H.blockLen);
  }
  function i(H, R = !0) {
    if (H.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (R && H.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(H, R) {
    o(H);
    const gt = R.outputLen;
    if (H.length < gt)
      throw new Error("digestInto() expects output buffer of length at least " + gt);
  }
  function a(H) {
    return new Uint8Array(H.buffer, H.byteOffset, H.byteLength);
  }
  function d(H) {
    return new Uint32Array(H.buffer, H.byteOffset, Math.floor(H.byteLength / 4));
  }
  function f(...H) {
    for (let R = 0; R < H.length; R++)
      H[R].fill(0);
  }
  function u(H) {
    return new DataView(H.buffer, H.byteOffset, H.byteLength);
  }
  function w(H, R) {
    return H << 32 - R | H >>> R;
  }
  function y(H, R) {
    return H << R | H >>> 32 - R >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(H) {
    return H << 24 & 4278190080 | H << 8 & 16711680 | H >>> 8 & 65280 | H >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (H) => H : (H) => v(H), t.byteSwapIfBE = t.swap8IfBE;
  function g(H) {
    for (let R = 0; R < H.length; R++)
      H[R] = v(H[R]);
    return H;
  }
  t.swap32IfBE = t.isLE ? (H) => H : g;
  const A = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", O = /* @__PURE__ */ Array.from({ length: 256 }, (H, R) => R.toString(16).padStart(2, "0"));
  function D(H) {
    if (o(H), A)
      return H.toHex();
    let R = "";
    for (let gt = 0; gt < H.length; gt++)
      R += O[H[gt]];
    return R;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function L(H) {
    if (H >= k._0 && H <= k._9)
      return H - k._0;
    if (H >= k.A && H <= k.F)
      return H - (k.A - 10);
    if (H >= k.a && H <= k.f)
      return H - (k.a - 10);
  }
  function N(H) {
    if (typeof H != "string")
      throw new Error("hex string expected, got " + typeof H);
    if (A)
      return Uint8Array.fromHex(H);
    const R = H.length, gt = R / 2;
    if (R % 2)
      throw new Error("hex string expected, got unpadded hex of length " + R);
    const St = new Uint8Array(gt);
    for (let kt = 0, Mt = 0; kt < gt; kt++, Mt += 2) {
      const fe = L(H.charCodeAt(Mt)), B = L(H.charCodeAt(Mt + 1));
      if (fe === void 0 || B === void 0) {
        const G = H[Mt] + H[Mt + 1];
        throw new Error('hex string expected, got non-hex character "' + G + '" at index ' + Mt);
      }
      St[kt] = fe * 16 + B;
    }
    return St;
  }
  const Z = async () => {
  };
  t.nextTick = Z;
  async function et(H, R, gt) {
    let St = Date.now();
    for (let kt = 0; kt < H; kt++) {
      gt(kt);
      const Mt = Date.now() - St;
      Mt >= 0 && Mt < R || (await (0, t.nextTick)(), St += Mt);
    }
  }
  function Q(H) {
    if (typeof H != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(H));
  }
  function z(H) {
    return new TextDecoder().decode(H);
  }
  function b(H) {
    return typeof H == "string" && (H = Q(H)), o(H), H;
  }
  function C(H) {
    return typeof H == "string" && (H = Q(H)), o(H), H;
  }
  function X(...H) {
    let R = 0;
    for (let St = 0; St < H.length; St++) {
      const kt = H[St];
      o(kt), R += kt.length;
    }
    const gt = new Uint8Array(R);
    for (let St = 0, kt = 0; St < H.length; St++) {
      const Mt = H[St];
      gt.set(Mt, kt), kt += Mt.length;
    }
    return gt;
  }
  function U(H, R) {
    if (R !== void 0 && {}.toString.call(R) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(H, R);
  }
  class rt {
  }
  t.Hash = rt;
  function J(H) {
    const R = (St) => H().update(b(St)).digest(), gt = H();
    return R.outputLen = gt.outputLen, R.blockLen = gt.blockLen, R.create = () => H(), R;
  }
  function Kt(H) {
    const R = (St, kt) => H(kt).update(b(St)).digest(), gt = H({});
    return R.outputLen = gt.outputLen, R.blockLen = gt.blockLen, R.create = (St) => H(St), R;
  }
  function Pt(H) {
    const R = (St, kt) => H(kt).update(b(St)).digest(), gt = H({});
    return R.outputLen = gt.outputLen, R.blockLen = gt.blockLen, R.create = (St) => H(St), R;
  }
  t.wrapConstructor = J, t.wrapConstructorWithOpts = Kt, t.wrapXOFConstructorWithOpts = Pt;
  function Ut(H = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(H));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(H));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(eo);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = eo;
  class n extends e.Hash {
    constructor(s, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(s);
      const c = (0, e.toBytes)(i);
      if (this.iHash = s.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const a = this.blockLen, d = new Uint8Array(a);
      d.set(c.length > a ? s.create().update(c).digest() : c);
      for (let f = 0; f < d.length; f++)
        d[f] ^= 54;
      this.iHash.update(d), this.oHash = s.create();
      for (let f = 0; f < d.length; f++)
        d[f] ^= 106;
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
      const { oHash: i, iHash: c, finished: a, destroyed: d, blockLen: f, outputLen: u } = this;
      return s = s, s.finished = a, s.destroyed = d, s.blockLen = f, s.outputLen = u, s.oHash = i._cloneInto(s.oHash), s.iHash = c._cloneInto(s.iHash), s;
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
})(em);
var Or = {}, an = {}, hr = {};
Object.defineProperty(hr, "__esModule", { value: !0 });
hr.SHA512_IV = hr.SHA384_IV = hr.SHA224_IV = hr.SHA256_IV = hr.HashMD = void 0;
hr.setBigUint64 = nm;
hr.Chi = Lv;
hr.Maj = Cv;
const bs = eo;
function nm(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function Lv(t, e, n) {
  return t & e ^ ~t & n;
}
function Cv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let Tv = class extends bs.Hash {
  constructor(e, n, r, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(e), this.view = (0, bs.createView)(this.buffer);
  }
  update(e) {
    (0, bs.aexists)(this), e = (0, bs.toBytes)(e), (0, bs.abytes)(e);
    const { view: n, buffer: r, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = (0, bs.createView)(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, bs.aexists)(this), (0, bs.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, bs.clean)(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    nm(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = (0, bs.createView)(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
hr.HashMD = Tv;
hr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
hr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
hr.SHA384_IV = Uint32Array.from([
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
hr.SHA512_IV = Uint32Array.from([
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
var ce = {};
Object.defineProperty(ce, "__esModule", { value: !0 });
ce.toBig = ce.shrSL = ce.shrSH = ce.rotrSL = ce.rotrSH = ce.rotrBL = ce.rotrBH = ce.rotr32L = ce.rotr32H = ce.rotlSL = ce.rotlSH = ce.rotlBL = ce.rotlBH = ce.add5L = ce.add5H = ce.add4L = ce.add4H = ce.add3L = ce.add3H = void 0;
ce.add = wm;
ce.fromBig = Ah;
ce.split = rm;
const ol = /* @__PURE__ */ BigInt(2 ** 32 - 1), lf = /* @__PURE__ */ BigInt(32);
function Ah(t, e = !1) {
  return e ? { h: Number(t & ol), l: Number(t >> lf & ol) } : { h: Number(t >> lf & ol) | 0, l: Number(t & ol) | 0 };
}
function rm(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), o = new Uint32Array(n);
  for (let s = 0; s < n; s++) {
    const { h: i, l: c } = Ah(t[s], e);
    [r[s], o[s]] = [i, c];
  }
  return [r, o];
}
const sm = (t, e) => BigInt(t >>> 0) << lf | BigInt(e >>> 0);
ce.toBig = sm;
const om = (t, e, n) => t >>> n;
ce.shrSH = om;
const im = (t, e, n) => t << 32 - n | e >>> n;
ce.shrSL = im;
const am = (t, e, n) => t >>> n | e << 32 - n;
ce.rotrSH = am;
const cm = (t, e, n) => t << 32 - n | e >>> n;
ce.rotrSL = cm;
const lm = (t, e, n) => t << 64 - n | e >>> n - 32;
ce.rotrBH = lm;
const um = (t, e, n) => t >>> n - 32 | e << 64 - n;
ce.rotrBL = um;
const dm = (t, e) => e;
ce.rotr32H = dm;
const fm = (t, e) => t;
ce.rotr32L = fm;
const hm = (t, e, n) => t << n | e >>> 32 - n;
ce.rotlSH = hm;
const pm = (t, e, n) => e << n | t >>> 32 - n;
ce.rotlSL = pm;
const gm = (t, e, n) => e << n - 32 | t >>> 64 - n;
ce.rotlBH = gm;
const ym = (t, e, n) => t << n - 32 | e >>> 64 - n;
ce.rotlBL = ym;
function wm(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const mm = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
ce.add3L = mm;
const bm = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
ce.add3H = bm;
const xm = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
ce.add4L = xm;
const Sm = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0;
ce.add4H = Sm;
const vm = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0);
ce.add5L = vm;
const km = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0;
ce.add5H = km;
const Bv = {
  fromBig: Ah,
  split: rm,
  toBig: sm,
  shrSH: om,
  shrSL: im,
  rotrSH: am,
  rotrSL: cm,
  rotrBH: lm,
  rotrBL: um,
  rotr32H: dm,
  rotr32L: fm,
  rotlSH: hm,
  rotlSL: pm,
  rotlBH: gm,
  rotlBL: ym,
  add: wm,
  add3L: mm,
  add3H: bm,
  add4L: xm,
  add4H: Sm,
  add5H: km,
  add5L: vm
};
ce.default = Bv;
Object.defineProperty(an, "__esModule", { value: !0 });
an.sha512_224 = an.sha512_256 = an.sha384 = an.sha512 = an.sha224 = an.sha256 = an.SHA512_256 = an.SHA512_224 = an.SHA384 = an.SHA512 = an.SHA224 = an.SHA256 = void 0;
const Jt = hr, we = ce, Nn = eo, Nv = /* @__PURE__ */ Uint32Array.from([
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
]), Eo = /* @__PURE__ */ new Uint32Array(64);
let Eh = class extends Jt.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Jt.SHA256_IV[0] | 0, this.B = Jt.SHA256_IV[1] | 0, this.C = Jt.SHA256_IV[2] | 0, this.D = Jt.SHA256_IV[3] | 0, this.E = Jt.SHA256_IV[4] | 0, this.F = Jt.SHA256_IV[5] | 0, this.G = Jt.SHA256_IV[6] | 0, this.H = Jt.SHA256_IV[7] | 0;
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
      Eo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Eo[u - 15], y = Eo[u - 2], v = (0, Nn.rotr)(w, 7) ^ (0, Nn.rotr)(w, 18) ^ w >>> 3, g = (0, Nn.rotr)(y, 17) ^ (0, Nn.rotr)(y, 19) ^ y >>> 10;
      Eo[u] = g + Eo[u - 7] + v + Eo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = (0, Nn.rotr)(c, 6) ^ (0, Nn.rotr)(c, 11) ^ (0, Nn.rotr)(c, 25), y = f + w + (0, Jt.Chi)(c, a, d) + Nv[u] + Eo[u] | 0, g = ((0, Nn.rotr)(r, 2) ^ (0, Nn.rotr)(r, 13) ^ (0, Nn.rotr)(r, 22)) + (0, Jt.Maj)(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    (0, Nn.clean)(Eo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Nn.clean)(this.buffer);
  }
};
an.SHA256 = Eh;
let Am = class extends Eh {
  constructor() {
    super(28), this.A = Jt.SHA224_IV[0] | 0, this.B = Jt.SHA224_IV[1] | 0, this.C = Jt.SHA224_IV[2] | 0, this.D = Jt.SHA224_IV[3] | 0, this.E = Jt.SHA224_IV[4] | 0, this.F = Jt.SHA224_IV[5] | 0, this.G = Jt.SHA224_IV[6] | 0, this.H = Jt.SHA224_IV[7] | 0;
  }
};
an.SHA224 = Am;
const Em = we.split([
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
].map((t) => BigInt(t))), Mv = Em[0], _v = Em[1], $o = /* @__PURE__ */ new Uint32Array(80), Io = /* @__PURE__ */ new Uint32Array(80);
let jc = class extends Jt.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = Jt.SHA512_IV[0] | 0, this.Al = Jt.SHA512_IV[1] | 0, this.Bh = Jt.SHA512_IV[2] | 0, this.Bl = Jt.SHA512_IV[3] | 0, this.Ch = Jt.SHA512_IV[4] | 0, this.Cl = Jt.SHA512_IV[5] | 0, this.Dh = Jt.SHA512_IV[6] | 0, this.Dl = Jt.SHA512_IV[7] | 0, this.Eh = Jt.SHA512_IV[8] | 0, this.El = Jt.SHA512_IV[9] | 0, this.Fh = Jt.SHA512_IV[10] | 0, this.Fl = Jt.SHA512_IV[11] | 0, this.Gh = Jt.SHA512_IV[12] | 0, this.Gl = Jt.SHA512_IV[13] | 0, this.Hh = Jt.SHA512_IV[14] | 0, this.Hl = Jt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      $o[k] = e.getUint32(n), Io[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = $o[k - 15] | 0, N = Io[k - 15] | 0, Z = we.rotrSH(L, N, 1) ^ we.rotrSH(L, N, 8) ^ we.shrSH(L, N, 7), et = we.rotrSL(L, N, 1) ^ we.rotrSL(L, N, 8) ^ we.shrSL(L, N, 7), Q = $o[k - 2] | 0, z = Io[k - 2] | 0, b = we.rotrSH(Q, z, 19) ^ we.rotrBH(Q, z, 61) ^ we.shrSH(Q, z, 6), C = we.rotrSL(Q, z, 19) ^ we.rotrBL(Q, z, 61) ^ we.shrSL(Q, z, 6), X = we.add4L(et, C, Io[k - 7], Io[k - 16]), U = we.add4H(X, Z, b, $o[k - 7], $o[k - 16]);
      $o[k] = U | 0, Io[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = we.rotrSH(u, w, 14) ^ we.rotrSH(u, w, 18) ^ we.rotrBH(u, w, 41), N = we.rotrSL(u, w, 14) ^ we.rotrSL(u, w, 18) ^ we.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = we.add5L(D, N, et, _v[k], Io[k]), z = we.add5H(Q, O, L, Z, Mv[k], $o[k]), b = Q | 0, C = we.rotrSH(r, o, 28) ^ we.rotrBH(r, o, 34) ^ we.rotrBH(r, o, 39), X = we.rotrSL(r, o, 28) ^ we.rotrBL(r, o, 34) ^ we.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = we.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = we.add3L(b, X, rt);
      r = we.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = we.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = we.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = we.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = we.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = we.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = we.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = we.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = we.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    (0, Nn.clean)($o, Io);
  }
  destroy() {
    (0, Nn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
an.SHA512 = jc;
let $m = class extends jc {
  constructor() {
    super(48), this.Ah = Jt.SHA384_IV[0] | 0, this.Al = Jt.SHA384_IV[1] | 0, this.Bh = Jt.SHA384_IV[2] | 0, this.Bl = Jt.SHA384_IV[3] | 0, this.Ch = Jt.SHA384_IV[4] | 0, this.Cl = Jt.SHA384_IV[5] | 0, this.Dh = Jt.SHA384_IV[6] | 0, this.Dl = Jt.SHA384_IV[7] | 0, this.Eh = Jt.SHA384_IV[8] | 0, this.El = Jt.SHA384_IV[9] | 0, this.Fh = Jt.SHA384_IV[10] | 0, this.Fl = Jt.SHA384_IV[11] | 0, this.Gh = Jt.SHA384_IV[12] | 0, this.Gl = Jt.SHA384_IV[13] | 0, this.Hh = Jt.SHA384_IV[14] | 0, this.Hl = Jt.SHA384_IV[15] | 0;
  }
};
an.SHA384 = $m;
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
let Im = class extends jc {
  constructor() {
    super(28), this.Ah = nr[0] | 0, this.Al = nr[1] | 0, this.Bh = nr[2] | 0, this.Bl = nr[3] | 0, this.Ch = nr[4] | 0, this.Cl = nr[5] | 0, this.Dh = nr[6] | 0, this.Dl = nr[7] | 0, this.Eh = nr[8] | 0, this.El = nr[9] | 0, this.Fh = nr[10] | 0, this.Fl = nr[11] | 0, this.Gh = nr[12] | 0, this.Gl = nr[13] | 0, this.Hh = nr[14] | 0, this.Hl = nr[15] | 0;
  }
};
an.SHA512_224 = Im;
let Lm = class extends jc {
  constructor() {
    super(32), this.Ah = rr[0] | 0, this.Al = rr[1] | 0, this.Bh = rr[2] | 0, this.Bl = rr[3] | 0, this.Ch = rr[4] | 0, this.Cl = rr[5] | 0, this.Dh = rr[6] | 0, this.Dl = rr[7] | 0, this.Eh = rr[8] | 0, this.El = rr[9] | 0, this.Fh = rr[10] | 0, this.Fl = rr[11] | 0, this.Gh = rr[12] | 0, this.Gl = rr[13] | 0, this.Hh = rr[14] | 0, this.Hl = rr[15] | 0;
  }
};
an.SHA512_256 = Lm;
an.sha256 = (0, Nn.createHasher)(() => new Eh());
an.sha224 = (0, Nn.createHasher)(() => new Am());
an.sha512 = (0, Nn.createHasher)(() => new jc());
an.sha384 = (0, Nn.createHasher)(() => new $m());
an.sha512_256 = (0, Nn.createHasher)(() => new Lm());
an.sha512_224 = (0, Nn.createHasher)(() => new Im());
Object.defineProperty(Or, "__esModule", { value: !0 });
Or.sha224 = Or.SHA224 = Or.sha256 = Or.SHA256 = void 0;
const Cu = an;
Or.SHA256 = Cu.SHA256;
Or.sha256 = Cu.sha256;
Or.SHA224 = Cu.SHA224;
Or.sha224 = Cu.sha224;
const Pv = /* @__PURE__ */ fw(lS);
var Ma = {};
Object.defineProperty(Ma, "__esModule", { value: !0 });
Ma.joseToDer = Ma.derToJose = void 0;
const Cm = Fc, Tm = fr;
function fd(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const Hv = {
  ES256: fd(256),
  ES384: fd(384),
  ES512: fd(521)
};
function Bm(t) {
  const e = Hv[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const ql = 128, Nm = 0, Uv = 32, Ov = 16, Dv = 2, Mm = Ov | Uv | Nm << 6, Wl = Dv | Nm << 6;
function _m(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, Cm.toByteArray)((0, Tm.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function Fv(t, e) {
  const n = _m(t), r = Bm(e), o = r + 1, s = n.length;
  let i = 0;
  if (n[i++] !== Mm)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (ql | 1) && (c = n[i++]), s - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${s - i}" remaining`);
  if (n[i++] !== Wl)
    throw new Error('Could not find expected "int" for "r"');
  const a = n[i++];
  if (s - i - 2 < a)
    throw new Error(`"r" specified length of "${a}", only "${s - i - 2}" available`);
  if (o < a)
    throw new Error(`"r" specified length of "${a}", max of "${o}" is acceptable`);
  const d = i;
  if (i += a, n[i++] !== Wl)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (s - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${s - i}"`);
  if (o < f)
    throw new Error(`"s" specified length of "${f}", max of "${o}" is acceptable`);
  const u = i;
  if (i += f, i !== s)
    throw new Error(`Expected to consume entire array, but "${s - i}" bytes remain`);
  const w = r - a, y = r - f, v = new Uint8Array(w + a + y + f);
  for (i = 0; i < w; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-w, 0), d + a), i), i = r;
  for (const g = i; i < g + y; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-y, 0), u + f), i), (0, Tm.escape)((0, Cm.fromByteArray)(v));
}
Ma.derToJose = Fv;
function L0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= ql && --r, r;
}
function jv(t, e) {
  t = _m(t);
  const n = Bm(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const o = L0(t, 0, n), s = L0(t, n, t.length), i = n - o, c = n - s, a = 2 + i + 1 + 1 + c, d = a < ql, f = new Uint8Array((d ? 2 : 3) + a);
  let u = 0;
  return f[u++] = Mm, d ? f[u++] = a : (f[u++] = ql | 1, f[u++] = a & 255), f[u++] = Wl, f[u++] = i, o < 0 ? (f[u++] = 0, f.set(t.subarray(0, n), u), u += n) : (f.set(t.subarray(o, n), u), u += n - o), f[u++] = Wl, f[u++] = c, s < 0 ? (f[u++] = 0, f.set(t.subarray(n), u)) : f.set(t.subarray(n + s), u), f;
}
Ma.joseToDer = jv;
var Js = {};
Object.defineProperty(Js, "__esModule", { value: !0 });
Js.InvalidTokenError = Js.MissingParametersError = void 0;
class Rv extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
Js.MissingParametersError = Rv;
class zv extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
Js.InvalidTokenError = zv;
Object.defineProperty(Iu, "__esModule", { value: !0 });
Iu.SECP256K1Client = void 0;
const Gv = em, Vv = Or, Pl = Pv, C0 = Ma, T0 = Js, B0 = eo;
Pl.utils.hmacSha256Sync = (t, ...e) => {
  const n = Gv.hmac.create(Vv.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class Pm {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, B0.bytesToHex)(Pl.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new T0.MissingParametersError("a signing input hash and private key are all required");
    const o = Pl.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, B0.bytesToHex)(o);
    if (r === "jose")
      return (0, C0.derToJose)(o, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, C0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new T0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Pl.verify(n, e, r, { strict: !1 });
  }
}
Iu.SECP256K1Client = Pm;
Pm.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = Iu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})($u);
var Ni = {};
const Xv = /* @__PURE__ */ fw($w);
var Kv = gr && gr.__awaiter || function(t, e, n, r) {
  function o(s) {
    return s instanceof n ? s : new n(function(i) {
      i(s);
    });
  }
  return new (n || (n = Promise))(function(s, i) {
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
      f.done ? s(f.value) : o(f.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Ni, "__esModule", { value: !0 });
Ni.hashSha256Async = Ni.hashSha256 = void 0;
const Yv = Or;
function Hm(t) {
  return (0, Yv.sha256)(t);
}
Ni.hashSha256 = Hm;
function qv(t) {
  return Kv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = Xv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Hm(t));
    }
  });
}
Ni.hashSha256Async = qv;
var Wv = gr && gr.__awaiter || function(t, e, n, r) {
  function o(s) {
    return s instanceof n ? s : new n(function(i) {
      i(s);
    });
  }
  return new (n || (n = Promise))(function(s, i) {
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
      f.done ? s(f.value) : o(f.value).then(c, a);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Na, "__esModule", { value: !0 });
Na.TokenSigner = Na.createUnsecuredToken = void 0;
const uf = fr, N0 = $u, Zv = Js, M0 = Ni;
function df(t, e) {
  const n = [], r = uf.encode(JSON.stringify(e));
  n.push(r);
  const o = uf.encode(JSON.stringify(t));
  return n.push(o), n.join(".");
}
function Jv(t) {
  return df(t, { typ: "JWT", alg: "none" }) + ".";
}
Na.createUnsecuredToken = Jv;
class Qv {
  constructor(e, n) {
    if (!(e && n))
      throw new Zv.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !N0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = N0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const o = this.header(r), s = df(e, o), i = (0, M0.hashSha256)(s);
    return this.createWithSignedHash(e, n, o, s, i);
  }
  signAsync(e, n = !1, r = {}) {
    return Wv(this, void 0, void 0, function* () {
      const o = this.header(r), s = df(e, o), i = yield (0, M0.hashSha256Async)(s);
      return this.createWithSignedHash(e, n, o, s, i);
    });
  }
  createWithSignedHash(e, n, r, o, s) {
    const i = this.cryptoClient.signHash(s, this.rawPrivateKey);
    return n ? {
      header: [uf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [o, i].join(".");
  }
}
Na.TokenSigner = Qv;
var Tu = {};
Object.defineProperty(Tu, "__esModule", { value: !0 });
Tu.TokenVerifier = void 0;
const tk = fr, _0 = $u, ek = Js, il = Ni;
class nk {
  constructor(e, n) {
    if (!(e && n))
      throw new ek.MissingParametersError("a signing algorithm and public key are required");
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
    const r = e.split("."), o = r[0] + "." + r[1], s = (i) => {
      const c = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, c, this.rawPublicKey);
    };
    if (n)
      return (0, il.hashSha256Async)(o).then((i) => s(i));
    {
      const i = (0, il.hashSha256)(o);
      return s(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), tk.encode(e.payload)].join(".");
    let o = !0;
    const s = (i) => (e.signature.map((c) => {
      const a = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, a, this.rawPublicKey) || (o = !1);
    }), o);
    if (n)
      return (0, il.hashSha256Async)(r).then((i) => s(i));
    {
      const i = (0, il.hashSha256)(r);
      return s(i);
    }
  }
}
Tu.TokenVerifier = nk;
var Bu = {};
Object.defineProperty(Bu, "__esModule", { value: !0 });
Bu.decodeToken = void 0;
const al = fr;
function rk(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(al.decode(e[0])), r = JSON.parse(al.decode(e[1])), o = e[2];
    return {
      header: n,
      payload: r,
      signature: o
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = al.decode(e));
    const n = [];
    return t.header.map((r) => {
      const o = JSON.parse(al.decode(r));
      n.push(o);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Bu.decodeToken = rk;
(function(t) {
  var e = gr && gr.__createBinding || (Object.create ? function(r, o, s, i) {
    i === void 0 && (i = s);
    var c = Object.getOwnPropertyDescriptor(o, s);
    (!c || ("get" in c ? !o.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return o[s];
    } }), Object.defineProperty(r, i, c);
  } : function(r, o, s, i) {
    i === void 0 && (i = s), r[i] = o[s];
  }), n = gr && gr.__exportStar || function(r, o) {
    for (var s in r) s !== "default" && !Object.prototype.hasOwnProperty.call(o, s) && e(o, r, s);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(Na, t), n(Tu, t), n(Bu, t), n(Js, t), n($u, t);
})(Jn);
function sk(t) {
  return `did:btc-addr:${t}`;
}
function ok(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new p0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new p0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function Um(t) {
  if (t)
    return ok(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const ik = "1.4.0";
function ak() {
  return pv();
}
function ck(t, e, n, r = yw.slice(), o, s = dx().getTime(), i = {}) {
  const c = (y) => {
    const v = fh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${y}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), o || (o = c("appDomain"));
  const a = Object.assign({}, i, {
    jti: hx(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(s / 1e3),
    iss: null,
    public_keys: [],
    domain_name: o,
    manifest_uri: n,
    redirect_uri: e,
    version: ik,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = Jn.SECP256K1Client.derivePublicKey(t);
  a.public_keys = [d];
  const f = Kw(d);
  return a.iss = sk(f), new Jn.TokenSigner("ES256k", t).sign(a);
}
async function P0(t, e) {
  const n = Oc(Fe(e)), r = JSON.parse(n), o = await Zw(t, r);
  if (typeof o != "string")
    throw new Error("Unable to correctly decrypt private key");
  return o;
}
function lk(t) {
  const e = Jn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new Jn.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function uk(t) {
  const e = Jn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = Um(e.iss);
  if (n.length === 1) {
    if (Kw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function dk(t) {
  const e = Jn.decodeToken(t).payload;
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
function fk(t) {
  const e = Jn.decodeToken(t).payload;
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
function hk(t) {
  const e = [
    fk(t),
    dk(t),
    lk(t),
    uk(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const H0 = "1.0.0";
class ei {
  constructor(e) {
    this.version = H0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== H0)
      throw new nf(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new ei(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Om {
  constructor(e) {
    if (e) {
      const n = new ei(e);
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
class U0 extends Om {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new ei({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new ww("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new ei({})), !0;
  }
}
class O0 extends Om {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = cx, !localStorage.getItem(this.key)) {
      const r = new ei({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new ww("No session data was found in localStorage");
    const n = JSON.parse(e);
    return ei.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new ei({})), !0;
  }
}
var $c;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})($c || ($c = {}));
var Zl;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Zl || (Zl = {}));
$c.Mainnet;
var Ws;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ws || (Ws = {}));
var Is;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Is || (Is = {}));
Ws.Mainnet;
const Dm = {
  chainId: $c.Mainnet,
  transactionVersion: Ws.Mainnet,
  peerNetworkId: Zl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Is.MainnetSingleSig,
    multiSig: Is.MainnetMultiSig
  },
  client: { baseUrl: mw }
}, ff = {
  chainId: $c.Testnet,
  transactionVersion: Ws.Testnet,
  peerNetworkId: Zl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Is.TestnetSingleSig,
    multiSig: Is.TestnetMultiSig
  },
  client: { baseUrl: bw }
}, Hl = {
  ...ff,
  addressVersion: { ...ff.addressVersion },
  magicBytes: "id",
  client: { baseUrl: xw }
}, pk = {
  ...Hl,
  addressVersion: { ...Hl.addressVersion },
  client: { ...Hl.client }
};
function gk(t) {
  switch (t) {
    case "mainnet":
      return Dm;
    case "testnet":
      return ff;
    case "devnet":
      return Hl;
    case "mocknet":
      return pk;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function Fm(t) {
  return typeof t == "string" ? gk(t) : t;
}
var D0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(D0 || (D0 = {}));
var F0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(F0 || (F0 = {}));
var is;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(is || (is = {}));
const hd = ["onChainOnly", "offChainOnly", "any"];
hd[0] + "", is.OnChainOnly, hd[1] + "", is.OffChainOnly, hd[2] + "", is.Any, is.OnChainOnly + "", is.OnChainOnly, is.OffChainOnly + "", is.OffChainOnly, is.Any + "", is.Any;
var j0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(j0 || (j0 = {}));
var R0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(R0 || (R0 = {}));
var z0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(z0 || (z0 = {}));
var Ys;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Ys || (Ys = {}));
var G0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(G0 || (G0 = {}));
var V0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(V0 || (V0 = {}));
var X0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(X0 || (X0 = {}));
var K0;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(K0 || (K0 = {}));
var Y0;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Y0 || (Y0 = {}));
var q0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(q0 || (q0 = {}));
var W0;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(W0 || (W0 = {}));
var Z0;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Z0 || (Z0 = {}));
var J0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(J0 || (J0 = {}));
function hf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function yk(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function jm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function wk(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  hf(t.outputLen), hf(t.blockLen);
}
function mk(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function bk(t, e) {
  jm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const xi = {
  number: hf,
  bool: yk,
  bytes: jm,
  hash: wk,
  exists: mk,
  output: bk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const pd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), xs = (t, e) => t << 32 - e | t >>> e, xk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!xk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Sk(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function $h(t) {
  if (typeof t == "string" && (t = Sk(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Rm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Vi(t) {
  const e = (r) => t().update($h(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let zm = class extends Rm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, xi.hash(e);
    const r = $h(n);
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
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Gm = (t, e, n) => new zm(t, e).update(n).digest();
Gm.create = (t, e) => new zm(t, e);
function vk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Ih = class extends Rm {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = pd(this.buffer);
  }
  update(e) {
    xi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = $h(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = pd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    xi.exists(this), xi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    vk(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = pd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const kk = (t, e, n) => t & e ^ ~t & n, Ak = (t, e, n) => t & e ^ t & n ^ e & n, Ek = new Uint32Array([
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
]), Lo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Co = new Uint32Array(64);
let Vm = class extends Ih {
  constructor() {
    super(64, 32, 8, !1), this.A = Lo[0] | 0, this.B = Lo[1] | 0, this.C = Lo[2] | 0, this.D = Lo[3] | 0, this.E = Lo[4] | 0, this.F = Lo[5] | 0, this.G = Lo[6] | 0, this.H = Lo[7] | 0;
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
      Co[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Co[u - 15], y = Co[u - 2], v = xs(w, 7) ^ xs(w, 18) ^ w >>> 3, g = xs(y, 17) ^ xs(y, 19) ^ y >>> 10;
      Co[u] = g + Co[u - 7] + v + Co[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = xs(c, 6) ^ xs(c, 11) ^ xs(c, 25), y = f + w + kk(c, a, d) + Ek[u] + Co[u] | 0, g = (xs(r, 2) ^ xs(r, 13) ^ xs(r, 22)) + Ak(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    Co.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, $k = class extends Vm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Xm = Vi(() => new Vm());
Vi(() => new $k());
var Xi = {}, Lh = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = eo;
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
        let g = 0;
        y !== 0 && (g = n.indexOf(i[y - 1]));
        const A = 1 + d, O = g % (1 << A) << 5 - A, D = t.c32[v + O];
        d = A, a.unshift(D);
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
  function o(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  t.c32normalize = o;
  function s(i, c) {
    if (i = o(i), !i.match(`^[${t.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const a = i.match(`^${t.c32[0]}*`), d = a ? a[0].length : 0;
    let f = [], u = 0, w = 0;
    for (let g = i.length - 1; g >= 0; g--) {
      w === 4 && (f.unshift(n[u]), w = 0, u = 0);
      const O = (t.c32.indexOf(i[g]) << w) + u, D = n[O % 16];
      if (w += 1, u = O >> 4, u > 1 << w)
        throw new Error("Panic error in decoding.");
      f.unshift(D);
    }
    f.unshift(n[u]), f.length % 2 === 1 && f.unshift("0");
    let y = 0;
    for (let g = 0; g < f.length && f[g] === "0"; g++)
      y++;
    f = f.slice(y - y % 2);
    let v = f.join("");
    for (let g = 0; g < d; g++)
      v = `00${v}`;
    if (c) {
      const g = c * 2 - v.length;
      for (let A = 0; A < g; A += 2)
        v = `00${v}`;
    }
    return v;
  }
  t.c32decode = s;
})(Lh);
var Mi = {};
Object.defineProperty(Mi, "__esModule", { value: !0 });
Mi.c32checkDecode = Mi.c32checkEncode = void 0;
const Q0 = Or, tg = eo, bc = Lh;
function Km(t) {
  const e = (0, Q0.sha256)((0, Q0.sha256)((0, tg.hexToBytes)(t)));
  return (0, tg.bytesToHex)(e.slice(0, 4));
}
function Ik(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = Km(`${n}${e}`), o = (0, bc.c32encode)(`${e}${r}`);
  return `${bc.c32[t]}${o}`;
}
Mi.c32checkEncode = Ik;
function Lk(t) {
  t = (0, bc.c32normalize)(t);
  const e = (0, bc.c32decode)(t.slice(1)), n = t[0], r = bc.c32.indexOf(n), o = e.slice(-8);
  let s = r.toString(16);
  if (s.length === 1 && (s = `0${s}`), Km(`${s}${e.substring(0, e.length - 8)}`) !== o)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Mi.c32checkDecode = Lk;
var Ym = {}, _a = {};
Object.defineProperty(_a, "__esModule", { value: !0 });
_a.decode = _a.encode = void 0;
const Jl = Or, eg = eo, qm = Rw, Wm = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Ck(t, e = "00") {
  const n = typeof t == "string" ? (0, eg.hexToBytes)(t) : t, r = typeof e == "string" ? (0, eg.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const o = (0, Jl.sha256)((0, Jl.sha256)(new Uint8Array([...r, ...n])));
  return qm(Wm).encode([...r, ...n, ...o.slice(0, 4)]);
}
_a.encode = Ck;
function Tk(t) {
  const e = qm(Wm).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), o = (0, Jl.sha256)((0, Jl.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((s, i) => {
    if (s !== o[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
_a.decode = Tk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Mi, n = _a, r = eo;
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
    let g;
    return u < 0 ? (g = v, o[v] !== void 0 && (g = o[v])) : g = u, i(g, y);
  }
  t.b58ToC32 = a;
  function d(f, u = -1) {
    const w = c(f), y = w[0], v = w[1];
    let g;
    u < 0 ? (g = y, s[y] !== void 0 && (g = s[y])) : g = u;
    let A = g.toString(16);
    return A.length === 1 && (A = `0${A}`), n.encode(v, A);
  }
  t.c32ToB58 = d;
})(Ym);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = Lh;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = Mi;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Ym;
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
})(Xi);
function Bk(t, e) {
  switch (e = Fm(e ?? Dm), t) {
    case Ys.P2PKH:
      switch (e.transactionVersion) {
        case Ws.Mainnet:
          return Is.MainnetSingleSig;
        case Ws.Testnet:
          return Is.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case Ys.P2SH:
    case Ys.P2SHNonSequential:
    case Ys.P2WPKH:
    case Ys.P2WSH:
    case Ys.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Ws.Mainnet:
          return Is.MainnetMultiSig;
        case Ws.Testnet:
          return Is.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const Nk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Zm = Uint8Array.from({ length: 16 }, (t, e) => e), Mk = Zm.map((t) => (9 * t + 5) % 16);
let Ch = [Zm], Th = [Mk];
for (let t = 0; t < 4; t++)
  for (let e of [Ch, Th])
    e.push(e[t].map((n) => Nk[n]));
const Jm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), _k = Ch.map((t, e) => t.map((n) => Jm[e][n])), Pk = Th.map((t, e) => t.map((n) => Jm[e][n])), Hk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Uk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), cl = (t, e) => t << e | t >>> 32 - e;
function ng(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const ll = new Uint32Array(16);
let Ok = class extends Ih {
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
    for (let y = 0; y < 16; y++, n += 4)
      ll[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, g = Hk[y], A = Uk[y], O = Ch[y], D = Th[y], k = _k[y], L = Pk[y];
      for (let N = 0; N < 16; N++) {
        const Z = cl(r + ng(y, s, c, d) + ll[O[N]] + g, k[N]) + u | 0;
        r = u, u = d, d = cl(c, 10) | 0, c = s, s = Z;
      }
      for (let N = 0; N < 16; N++) {
        const Z = cl(o + ng(v, i, a, f) + ll[D[N]] + A, L[N]) + w | 0;
        o = w, w = f, f = cl(a, 10) | 0, a = i, i = Z;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Dk = Vi(() => new Ok()), ul = BigInt(2 ** 32 - 1), pf = BigInt(32);
function Qm(t, e = !1) {
  return e ? { h: Number(t & ul), l: Number(t >> pf & ul) } : { h: Number(t >> pf & ul) | 0, l: Number(t & ul) | 0 };
}
function Fk(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = Qm(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const jk = (t, e) => BigInt(t >>> 0) << pf | BigInt(e >>> 0), Rk = (t, e, n) => t >>> n, zk = (t, e, n) => t << 32 - n | e >>> n, Gk = (t, e, n) => t >>> n | e << 32 - n, Vk = (t, e, n) => t << 32 - n | e >>> n, Xk = (t, e, n) => t << 64 - n | e >>> n - 32, Kk = (t, e, n) => t >>> n - 32 | e << 64 - n, Yk = (t, e) => e, qk = (t, e) => t, Wk = (t, e, n) => t << n | e >>> 32 - n, Zk = (t, e, n) => e << n | t >>> 32 - n, Jk = (t, e, n) => e << n - 32 | t >>> 64 - n, Qk = (t, e, n) => t << n - 32 | e >>> 64 - n;
function tA(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const eA = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), nA = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, rA = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), sA = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, oA = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), iA = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, me = {
  fromBig: Qm,
  split: Fk,
  toBig: jk,
  shrSH: Rk,
  shrSL: zk,
  rotrSH: Gk,
  rotrSL: Vk,
  rotrBH: Xk,
  rotrBL: Kk,
  rotr32H: Yk,
  rotr32L: qk,
  rotlSH: Wk,
  rotlSL: Zk,
  rotlBH: Jk,
  rotlBL: Qk,
  add: tA,
  add3L: eA,
  add3H: nA,
  add4L: rA,
  add4H: sA,
  add5H: iA,
  add5L: oA
}, [aA, cA] = me.split([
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
].map((t) => BigInt(t))), To = new Uint32Array(80), Bo = new Uint32Array(80);
let Nu = class extends Ih {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      To[k] = e.getUint32(n), Bo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = To[k - 15] | 0, N = Bo[k - 15] | 0, Z = me.rotrSH(L, N, 1) ^ me.rotrSH(L, N, 8) ^ me.shrSH(L, N, 7), et = me.rotrSL(L, N, 1) ^ me.rotrSL(L, N, 8) ^ me.shrSL(L, N, 7), Q = To[k - 2] | 0, z = Bo[k - 2] | 0, b = me.rotrSH(Q, z, 19) ^ me.rotrBH(Q, z, 61) ^ me.shrSH(Q, z, 6), C = me.rotrSL(Q, z, 19) ^ me.rotrBL(Q, z, 61) ^ me.shrSL(Q, z, 6), X = me.add4L(et, C, Bo[k - 7], Bo[k - 16]), U = me.add4H(X, Z, b, To[k - 7], To[k - 16]);
      To[k] = U | 0, Bo[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = me.rotrSH(u, w, 14) ^ me.rotrSH(u, w, 18) ^ me.rotrBH(u, w, 41), N = me.rotrSL(u, w, 14) ^ me.rotrSL(u, w, 18) ^ me.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = me.add5L(D, N, et, cA[k], Bo[k]), z = me.add5H(Q, O, L, Z, aA[k], To[k]), b = Q | 0, C = me.rotrSH(r, o, 28) ^ me.rotrBH(r, o, 34) ^ me.rotrBH(r, o, 39), X = me.rotrSL(r, o, 28) ^ me.rotrBL(r, o, 34) ^ me.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = me.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = me.add3L(b, X, rt);
      r = me.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = me.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = me.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = me.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = me.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = me.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = me.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = me.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = me.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    To.fill(0), Bo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, lA = class extends Nu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, uA = class extends Nu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, dA = class extends Nu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Vi(() => new Nu());
Vi(() => new lA());
Vi(() => new uA());
Vi(() => new dA());
var Ql = { exports: {} };
Ql.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", o = 9007199254740991, s = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", a = "[object Date]", d = "[object Error]", f = "[object Function]", u = "[object GeneratorFunction]", w = "[object Map]", y = "[object Number]", v = "[object Object]", g = "[object Promise]", A = "[object RegExp]", O = "[object Set]", D = "[object String]", k = "[object Symbol]", L = "[object WeakMap]", N = "[object ArrayBuffer]", Z = "[object DataView]", et = "[object Float32Array]", Q = "[object Float64Array]", z = "[object Int8Array]", b = "[object Int16Array]", C = "[object Int32Array]", X = "[object Uint8Array]", U = "[object Uint8ClampedArray]", rt = "[object Uint16Array]", J = "[object Uint32Array]", Kt = /[\\^$.*+?()[\]{}|]/g, Pt = /\w*$/, Ut = /^\[object .+?Constructor\]$/, H = /^(?:0|[1-9]\d*)$/, R = {};
  R[s] = R[i] = R[N] = R[Z] = R[c] = R[a] = R[et] = R[Q] = R[z] = R[b] = R[C] = R[w] = R[y] = R[v] = R[A] = R[O] = R[D] = R[k] = R[X] = R[U] = R[rt] = R[J] = !0, R[d] = R[f] = R[L] = !1;
  var gt = typeof gr == "object" && gr && gr.Object === Object && gr, St = typeof self == "object" && self && self.Object === Object && self, kt = gt || St || Function("return this")(), Mt = e && !e.nodeType && e, fe = Mt && !0 && t && !t.nodeType && t, B = fe && fe.exports === Mt;
  function G(S, I) {
    return S.set(I[0], I[1]), S;
  }
  function Y(S, I) {
    return S.add(I), S;
  }
  function P(S, I) {
    for (var j = -1, ft = S ? S.length : 0; ++j < ft && I(S[j], j, S) !== !1; )
      ;
    return S;
  }
  function st(S, I) {
    for (var j = -1, ft = I.length, te = S.length; ++j < ft; )
      S[te + j] = I[j];
    return S;
  }
  function ot(S, I, j, ft) {
    for (var te = -1, re = S ? S.length : 0; ++te < re; )
      j = I(j, S[te], te, S);
    return j;
  }
  function W(S, I) {
    for (var j = -1, ft = Array(S); ++j < S; )
      ft[j] = I(j);
    return ft;
  }
  function nt(S, I) {
    return S == null ? void 0 : S[I];
  }
  function ut(S) {
    var I = !1;
    if (S != null && typeof S.toString != "function")
      try {
        I = !!(S + "");
      } catch {
      }
    return I;
  }
  function Ht(S) {
    var I = -1, j = Array(S.size);
    return S.forEach(function(ft, te) {
      j[++I] = [te, ft];
    }), j;
  }
  function Xt(S, I) {
    return function(j) {
      return S(I(j));
    };
  }
  function le(S) {
    var I = -1, j = Array(S.size);
    return S.forEach(function(ft) {
      j[++I] = ft;
    }), j;
  }
  var mt = Array.prototype, vt = Function.prototype, ue = Object.prototype, he = kt["__core-js_shared__"], ln = function() {
    var S = /[^.]+$/.exec(he && he.keys && he.keys.IE_PROTO || "");
    return S ? "Symbol(src)_1." + S : "";
  }(), ze = vt.toString, $t = ue.hasOwnProperty, M = ue.toString, T = RegExp(
    "^" + ze.call($t).replace(Kt, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), lt = B ? kt.Buffer : void 0, ct = kt.Symbol, It = kt.Uint8Array, Vt = Xt(Object.getPrototypeOf, Object), oe = Object.create, Wt = ue.propertyIsEnumerable, Pe = mt.splice, ee = Object.getOwnPropertySymbols, In = lt ? lt.isBuffer : void 0, Ln = Xt(Object.keys, Object), zt = Yn(kt, "DataView"), Le = Yn(kt, "Map"), je = Yn(kt, "Promise"), He = Yn(kt, "Set"), ke = Yn(kt, "WeakMap"), en = Yn(Object, "create"), Qn = os(zt), lr = os(Le), $ = os(je), V = os(He), tt = os(ke), K = ct ? ct.prototype : void 0, it = K ? K.valueOf : void 0;
  function wt(S) {
    var I = -1, j = S ? S.length : 0;
    for (this.clear(); ++I < j; ) {
      var ft = S[I];
      this.set(ft[0], ft[1]);
    }
  }
  function Yt() {
    this.__data__ = en ? en(null) : {};
  }
  function Ft(S) {
    return this.has(S) && delete this.__data__[S];
  }
  function ne(S) {
    var I = this.__data__;
    if (en) {
      var j = I[S];
      return j === r ? void 0 : j;
    }
    return $t.call(I, S) ? I[S] : void 0;
  }
  function Ge(S) {
    var I = this.__data__;
    return en ? I[S] !== void 0 : $t.call(I, S);
  }
  function pe(S, I) {
    var j = this.__data__;
    return j[S] = en && I === void 0 ? r : I, this;
  }
  wt.prototype.clear = Yt, wt.prototype.delete = Ft, wt.prototype.get = ne, wt.prototype.has = Ge, wt.prototype.set = pe;
  function Ae(S) {
    var I = -1, j = S ? S.length : 0;
    for (this.clear(); ++I < j; ) {
      var ft = S[I];
      this.set(ft[0], ft[1]);
    }
  }
  function Ue() {
    this.__data__ = [];
  }
  function Ne(S) {
    var I = this.__data__, j = Pn(I, S);
    if (j < 0)
      return !1;
    var ft = I.length - 1;
    return j == ft ? I.pop() : Pe.call(I, j, 1), !0;
  }
  function un(S) {
    var I = this.__data__, j = Pn(I, S);
    return j < 0 ? void 0 : I[j][1];
  }
  function gn(S) {
    return Pn(this.__data__, S) > -1;
  }
  function _n(S, I) {
    var j = this.__data__, ft = Pn(j, S);
    return ft < 0 ? j.push([S, I]) : j[ft][1] = I, this;
  }
  Ae.prototype.clear = Ue, Ae.prototype.delete = Ne, Ae.prototype.get = un, Ae.prototype.has = gn, Ae.prototype.set = _n;
  function dn(S) {
    var I = -1, j = S ? S.length : 0;
    for (this.clear(); ++I < j; ) {
      var ft = S[I];
      this.set(ft[0], ft[1]);
    }
  }
  function $r() {
    this.__data__ = {
      hash: new wt(),
      map: new (Le || Ae)(),
      string: new wt()
    };
  }
  function es(S) {
    return rs(this, S).delete(S);
  }
  function Zi(S) {
    return rs(this, S).get(S);
  }
  function Ir(S) {
    return rs(this, S).has(S);
  }
  function zr(S, I) {
    return rs(this, S).set(S, I), this;
  }
  dn.prototype.clear = $r, dn.prototype.delete = es, dn.prototype.get = Zi, dn.prototype.has = Ir, dn.prototype.set = zr;
  function _(S) {
    this.__data__ = new Ae(S);
  }
  function Et() {
    this.__data__ = new Ae();
  }
  function Te(S) {
    return this.__data__.delete(S);
  }
  function ro(S) {
    return this.__data__.get(S);
  }
  function li(S) {
    return this.__data__.has(S);
  }
  function Ps(S, I) {
    var j = this.__data__;
    if (j instanceof Ae) {
      var ft = j.__data__;
      if (!Le || ft.length < n - 1)
        return ft.push([S, I]), this;
      j = this.__data__ = new dn(ft);
    }
    return j.set(S, I), this;
  }
  _.prototype.clear = Et, _.prototype.delete = Te, _.prototype.get = ro, _.prototype.has = li, _.prototype.set = Ps;
  function Gr(S, I) {
    var j = Os(S) || Ja(S) ? W(S.length, String) : [], ft = j.length, te = !!ft;
    for (var re in S)
      $t.call(S, re) && !(te && (re == "length" || jn(re, ft))) && j.push(re);
    return j;
  }
  function Fn(S, I, j) {
    var ft = S[I];
    (!($t.call(S, I) && Xr(ft, j)) || j === void 0 && !(I in S)) && (S[I] = j);
  }
  function Pn(S, I) {
    for (var j = S.length; j--; )
      if (Xr(S[j][0], I))
        return j;
    return -1;
  }
  function Hs(S, I) {
    return S && co(I, dt(I), S);
  }
  function Vr(S, I, j, ft, te, re, qe) {
    var Ze;
    if (ft && (Ze = re ? ft(S, te, re, qe) : ft(S)), Ze !== void 0)
      return Ze;
    if (!E(S))
      return S;
    var Ds = Os(S);
    if (Ds) {
      if (Ze = lo(S), !I)
        return Qi(S, Ze);
    } else {
      var Fs = Cr(S), Qa = Fs == f || Fs == u;
      if (ws(S))
        return wr(S, I);
      if (Fs == v || Fs == s || Qa && !re) {
        if (ut(S))
          return re ? S : {};
        if (Ze = ys(Qa ? {} : S), !I)
          return mr(S, Hs(Ze, S));
      } else {
        if (!R[Fs])
          return re ? S : {};
        Ze = yn(S, Fs, Vr, I);
      }
    }
    qe || (qe = new _());
    var ea = qe.get(S);
    if (ea)
      return ea;
    if (qe.set(S, Ze), !Ds)
      var Xc = j ? tr(S) : dt(S);
    return P(Xc || S, function(de, js) {
      Xc && (js = de, de = S[js]), Fn(Ze, js, Vr(de, I, j, ft, js, S, qe));
    }), Ze;
  }
  function Wa(S) {
    return E(S) ? oe(S) : {};
  }
  function so(S, I, j) {
    var ft = I(S);
    return Os(S) ? ft : st(ft, j(S));
  }
  function Us(S) {
    return M.call(S);
  }
  function Za(S) {
    if (!E(S) || ss(S))
      return !1;
    var I = di(S) || ut(S) ? T : Ut;
    return I.test(os(S));
  }
  function Be(S) {
    if (!fo(S))
      return Ln(S);
    var I = [];
    for (var j in Object(S))
      $t.call(S, j) && j != "constructor" && I.push(j);
    return I;
  }
  function wr(S, I) {
    if (I)
      return S.slice();
    var j = new S.constructor(S.length);
    return S.copy(j), j;
  }
  function oo(S) {
    var I = new S.constructor(S.byteLength);
    return new It(I).set(new It(S)), I;
  }
  function io(S, I) {
    var j = I ? oo(S.buffer) : S.buffer;
    return new S.constructor(j, S.byteOffset, S.byteLength);
  }
  function Ji(S, I, j) {
    var ft = I ? j(Ht(S), !0) : Ht(S);
    return ot(ft, G, new S.constructor());
  }
  function ns(S) {
    var I = new S.constructor(S.source, Pt.exec(S));
    return I.lastIndex = S.lastIndex, I;
  }
  function gs(S, I, j) {
    var ft = I ? j(le(S), !0) : le(S);
    return ot(ft, Y, new S.constructor());
  }
  function Lr(S) {
    return it ? Object(it.call(S)) : {};
  }
  function ao(S, I) {
    var j = I ? oo(S.buffer) : S.buffer;
    return new S.constructor(j, S.byteOffset, S.length);
  }
  function Qi(S, I) {
    var j = -1, ft = S.length;
    for (I || (I = Array(ft)); ++j < ft; )
      I[j] = S[j];
    return I;
  }
  function co(S, I, j, ft) {
    j || (j = {});
    for (var te = -1, re = I.length; ++te < re; ) {
      var qe = I[te], Ze = void 0;
      Fn(j, qe, Ze === void 0 ? S[qe] : Ze);
    }
    return j;
  }
  function mr(S, I) {
    return co(S, ui(S), I);
  }
  function tr(S) {
    return so(S, dt, ui);
  }
  function rs(S, I) {
    var j = S.__data__;
    return uo(I) ? j[typeof I == "string" ? "string" : "hash"] : j.map;
  }
  function Yn(S, I) {
    var j = nt(S, I);
    return Za(j) ? j : void 0;
  }
  var ui = ee ? Xt(ee, Object) : Dt, Cr = Us;
  (zt && Cr(new zt(new ArrayBuffer(1))) != Z || Le && Cr(new Le()) != w || je && Cr(je.resolve()) != g || He && Cr(new He()) != O || ke && Cr(new ke()) != L) && (Cr = function(S) {
    var I = M.call(S), j = I == v ? S.constructor : void 0, ft = j ? os(j) : void 0;
    if (ft)
      switch (ft) {
        case Qn:
          return Z;
        case lr:
          return w;
        case $:
          return g;
        case V:
          return O;
        case tt:
          return L;
      }
    return I;
  });
  function lo(S) {
    var I = S.length, j = S.constructor(I);
    return I && typeof S[0] == "string" && $t.call(S, "index") && (j.index = S.index, j.input = S.input), j;
  }
  function ys(S) {
    return typeof S.constructor == "function" && !fo(S) ? Wa(Vt(S)) : {};
  }
  function yn(S, I, j, ft) {
    var te = S.constructor;
    switch (I) {
      case N:
        return oo(S);
      case c:
      case a:
        return new te(+S);
      case Z:
        return io(S, ft);
      case et:
      case Q:
      case z:
      case b:
      case C:
      case X:
      case U:
      case rt:
      case J:
        return ao(S, ft);
      case w:
        return Ji(S, ft, j);
      case y:
      case D:
        return new te(S);
      case A:
        return ns(S);
      case O:
        return gs(S, ft, j);
      case k:
        return Lr(S);
    }
  }
  function jn(S, I) {
    return I = I ?? o, !!I && (typeof S == "number" || H.test(S)) && S > -1 && S % 1 == 0 && S < I;
  }
  function uo(S) {
    var I = typeof S;
    return I == "string" || I == "number" || I == "symbol" || I == "boolean" ? S !== "__proto__" : S === null;
  }
  function ss(S) {
    return !!ln && ln in S;
  }
  function fo(S) {
    var I = S && S.constructor, j = typeof I == "function" && I.prototype || ue;
    return S === j;
  }
  function os(S) {
    if (S != null) {
      try {
        return ze.call(S);
      } catch {
      }
      try {
        return S + "";
      } catch {
      }
    }
    return "";
  }
  function Rn(S) {
    return Vr(S, !0, !0);
  }
  function Xr(S, I) {
    return S === I || S !== S && I !== I;
  }
  function Ja(S) {
    return ta(S) && $t.call(S, "callee") && (!Wt.call(S, "callee") || M.call(S) == s);
  }
  var Os = Array.isArray;
  function ho(S) {
    return S != null && x(S.length) && !di(S);
  }
  function ta(S) {
    return q(S) && ho(S);
  }
  var ws = In || at;
  function di(S) {
    var I = E(S) ? M.call(S) : "";
    return I == f || I == u;
  }
  function x(S) {
    return typeof S == "number" && S > -1 && S % 1 == 0 && S <= o;
  }
  function E(S) {
    var I = typeof S;
    return !!S && (I == "object" || I == "function");
  }
  function q(S) {
    return !!S && typeof S == "object";
  }
  function dt(S) {
    return ho(S) ? Gr(S) : Be(S);
  }
  function Dt() {
    return [];
  }
  function at() {
    return !1;
  }
  t.exports = Rn;
})(Ql, Ql.exports);
var fA = Ql.exports;
const tb = /* @__PURE__ */ dw(fA);
var gf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(gf || (gf = {}));
function hA(t, e) {
  return { type: gf.Address, version: t, hash160: e };
}
function pA(t) {
  return Xi.c32address(t.version, t.hash160);
}
const gA = (t) => Dk(Xm(t)), yA = (t) => Qt(gA(t));
$n.hmacSha256Sync = (t, ...e) => {
  const n = Gm.create(Xm, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function wA(t, e = "mainnet") {
  e = Fm(e), t = typeof t == "string" ? Fe(t) : t;
  const n = Bk(Ys.P2PKH, e), r = hA(n, yA(t));
  return pA(r);
}
function mA(t, e) {
  const n = Jn.decodeToken(t), r = n.payload;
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
  const o = r.issuer.publicKey, s = wA(o);
  if (e !== o) {
    if (e !== s) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new Jn.TokenVerifier(n.header.alg, o);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function bA(t, e = null) {
  let n;
  e ? n = mA(t, e) : n = Jn.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const o = n.payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    o.hasOwnProperty("claim") && (r = o.claim);
  }
  return r;
}
const rg = "_blockstackDidCheckEchoReply", xA = "echoReply", SA = "authContinuation";
function vA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [o, s] = r.split("=");
    return n[o] = s ? decodeURIComponent(s.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function kA() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[rg];
  if (typeof e == "boolean")
    return e;
  const n = vA(t.location.search), r = n[xA];
  if (r) {
    t[rg] = !0;
    const o = `echo-reply-${r}`;
    return t.localStorage.setItem(o, "success"), t.setTimeout(() => {
      const s = n[SA];
      t.location.href = s;
    }, 10), !0;
  }
  return !1;
}
class yf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new Sw();
    else
      throw new ux("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new O0(e.sessionOptions) : this.store = new O0() : e ? this.store = new U0(e.sessionOptions) : this.store = new U0();
  }
  makeAuthRequestToken(e, n, r, o, s, i = fx().getTime(), c = {}) {
    const a = this.appConfig;
    if (!a)
      throw new nf("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || a.redirectURI(), r = r || a.manifestURI(), o = o || a.scopes, s = s || a.appDomain, ck(e, n, r, o, s, i, c);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = ak();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = fh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (kA())
        return ya.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      ya.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = Px()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Zc("Existing user session found.");
    const o = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const s = Jn.decodeToken(e).payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await hk(e))
      throw new Zc("Invalid authentication response.");
    let c = s.private_key, a = s.core_token;
    if (cd(s.version, "1.1.0"))
      if (o !== void 0 && o != null) {
        if (s.private_key !== void 0 && s.private_key !== null)
          try {
            c = await P0(o, s.private_key);
          } catch {
            if (ya.warn("Failed decryption of appPrivateKey, will try to use as given"), !$n.isValidPrivateKey(s.private_key))
              throw new Zc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (a != null)
          try {
            a = await P0(o, a);
          } catch {
            ya.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Zc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Ax, f;
    cd(s.version, "1.2.0") && s.hubUrl !== null && s.hubUrl !== void 0 && (d = s.hubUrl), cd(s.version, "1.3.0") && s.associationToken !== null && s.associationToken !== void 0 && (f = s.associationToken);
    const u = {
      profile: s.profile,
      email: s.email,
      decentralizedID: s.iss,
      identityAddress: Um(s.iss),
      appPrivateKey: c,
      coreSessionToken: a,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: s.appPrivateKeyFromWalletSalt,
      coreNode: s.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, w = s.profile_url;
    if (!u.profile && w) {
      const y = await n(w);
      if (!y.ok)
        u.profile = Object.assign({}, ax);
      else {
        const v = await y.text(), g = JSON.parse(v);
        u.profile = bA(g[0].token);
      }
    } else
      u.profile = s.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new nf("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Av(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Ev(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
yf.prototype.makeAuthRequest = yf.prototype.makeAuthRequestToken;
const AA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], EA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = AA(), n = t.filter((r) => e.find((s) => s.id === r.id) ? !1 : !!Mu(r.id));
  return e.concat(n);
}, Mu = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), eb = "STX_PROVIDER", Qs = () => typeof window > "u" ? null : window.localStorage.getItem(eb), $A = (t) => {
  typeof window < "u" && window.localStorage.setItem(eb, t);
}, IA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function LA(t, e) {
  const n = {};
  return Object.assign(n, IA, e), await fetch(t, n);
}
function CA(t) {
  let e = LA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function TA(...t) {
  const { fetchLib: e, middlewares: n } = CA(t);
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
var Pa;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Pa || (Pa = {}));
var _i;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(_i || (_i = {}));
var sg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(sg || (sg = {}));
const BA = "https://api.mainnet.hiro.so", NA = "https://api.testnet.hiro.so", MA = "http://localhost:3999", _A = ["mainnet", "testnet", "devnet", "mocknet"];
class Pi {
  constructor(e) {
    this.version = _i.Mainnet, this.chainId = Pa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === _i.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, o) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(o)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let o = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (o = `${o}?limit=${r.limit}&offset=${r.offset}`), o;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, o) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${o}?proof=0`, this.getMapEntryUrl = (n, r, o) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${o}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? TA();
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
Pi.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new wf();
    case "testnet":
      return new mf();
    case "devnet":
      return new PA();
    case "mocknet":
      return new nb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${_A.join(", ")}`);
  }
};
Pi.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Pi.fromName(t);
class wf extends Pi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? BA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Mainnet, this.chainId = Pa.Mainnet;
  }
}
class mf extends Pi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? NA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Testnet, this.chainId = Pa.Testnet;
  }
}
class nb extends Pi {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? MA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = _i.Testnet, this.chainId = Pa.Testnet;
  }
}
const PA = nb;
var Hi;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Hi || (Hi = {}));
var tu;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(tu || (tu = {}));
Hi.Mainnet;
var Ui;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ui || (Ui = {}));
var Oi;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Oi || (Oi = {}));
Ui.Mainnet;
const HA = {
  chainId: Hi.Mainnet,
  transactionVersion: Ui.Mainnet,
  peerNetworkId: tu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Oi.MainnetSingleSig,
    multiSig: Oi.MainnetMultiSig
  },
  client: { baseUrl: mw }
}, bf = {
  chainId: Hi.Testnet,
  transactionVersion: Ui.Testnet,
  peerNetworkId: tu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Oi.TestnetSingleSig,
    multiSig: Oi.TestnetMultiSig
  },
  client: { baseUrl: bw }
}, Ul = {
  ...bf,
  addressVersion: { ...bf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: xw }
}, UA = {
  ...Ul,
  addressVersion: { ...Ul.addressVersion },
  client: { ...Ul.client }
};
function OA(t) {
  switch (t) {
    case "mainnet":
      return HA;
    case "testnet":
      return bf;
    case "devnet":
      return Ul;
    case "mocknet":
      return UA;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function DA(t) {
  return typeof t == "string" ? OA(t) : t;
}
function FA(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const og = /* @__PURE__ */ new Map();
function rb(t, e) {
  const n = og.get(t);
  if (n !== void 0)
    return n(e);
  const r = FA(t);
  return og.set(t, r), rb(t, e);
}
let cn = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Fe(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return Bx(this.readBytes(4), 0);
  }
  readUInt8() {
    return Cx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Ix(this.readBytes(2), 0);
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
    if (rb(e, r))
      return r;
    throw n(r);
  }
};
const jA = 128, RA = 128, sb = 16, $i = 32, xf = 80, _u = 65, zA = 32, GA = 64, eu = 34, VA = 1 + 16 * 1024 * 1024, XA = 165, KA = 16, YA = 16, qA = 20, WA = YA + 2 + qA, ZA = WA + 4, JA = VA + (XA + KA * ZA);
var Ye;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ye || (Ye = {}));
var Sf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(Sf || (Sf = {}));
var Mr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Mr || (Mr = {}));
const gd = ["onChainOnly", "offChainOnly", "any"];
gd[0] + "", Mr.OnChainOnly, gd[1] + "", Mr.OffChainOnly, gd[2] + "", Mr.Any, Mr.OnChainOnly + "", Mr.OnChainOnly, Mr.OffChainOnly + "", Mr.OffChainOnly, Mr.Any + "", Mr.Any;
var nu;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(nu || (nu = {}));
var fn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(fn || (fn = {}));
var An;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(An || (An = {}));
var nn;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(nn || (nn = {}));
var bn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(bn || (bn = {}));
var xc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(xc || (xc = {}));
var vf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(vf || (vf = {}));
var kf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(kf || (kf = {}));
var pr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(pr || (pr = {}));
var ig;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(ig || (ig = {}));
var Af;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Af || (Af = {}));
var us;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(us || (us = {}));
var ag;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(ag || (ag = {}));
let Pu = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, wa = class extends Pu {
  constructor(e) {
    super(e);
  }
}, dr = class extends Pu {
  constructor(e) {
    super(e);
  }
}, ru = class extends Pu {
  constructor(e) {
    super(e);
  }
}, Si = class extends Pu {
  constructor(e) {
    super(e);
  }
};
function Ef(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function QA(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function ob(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function t3(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ef(t.outputLen), Ef(t.blockLen);
}
function e3(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function n3(t, e) {
  ob(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const vi = {
  number: Ef,
  bool: QA,
  bytes: ob,
  hash: t3,
  exists: e3,
  output: n3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const yd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), Ss = (t, e) => t << 32 - e | t >>> e, r3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!r3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function s3(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Bh(t) {
  if (typeof t == "string" && (t = s3(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let ib = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ki(t) {
  const e = (r) => t().update(Bh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let ab = class extends ib {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, vi.hash(e);
    const r = Bh(n);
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
};
const cb = (t, e, n) => new ab(t, e).update(n).digest();
cb.create = (t, e) => new ab(t, e);
function o3(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let Nh = class extends ib {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = yd(this.buffer);
  }
  update(e) {
    vi.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = Bh(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = yd(e);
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
    o3(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = yd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const i3 = (t, e, n) => t & e ^ ~t & n, a3 = (t, e, n) => t & e ^ t & n ^ e & n, c3 = new Uint32Array([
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
]), Mo = new Uint32Array(64);
let lb = class extends Nh {
  constructor() {
    super(64, 32, 8, !1), this.A = No[0] | 0, this.B = No[1] | 0, this.C = No[2] | 0, this.D = No[3] | 0, this.E = No[4] | 0, this.F = No[5] | 0, this.G = No[6] | 0, this.H = No[7] | 0;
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
      Mo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Mo[u - 15], y = Mo[u - 2], v = Ss(w, 7) ^ Ss(w, 18) ^ w >>> 3, g = Ss(y, 17) ^ Ss(y, 19) ^ y >>> 10;
      Mo[u] = g + Mo[u - 7] + v + Mo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = Ss(c, 6) ^ Ss(c, 11) ^ Ss(c, 25), y = f + w + i3(c, a, d) + c3[u] + Mo[u] | 0, g = (Ss(r, 2) ^ Ss(r, 13) ^ Ss(r, 22)) + a3(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    Mo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, l3 = class extends lb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Mh = Ki(() => new lb());
Ki(() => new l3());
const u3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ub = Uint8Array.from({ length: 16 }, (t, e) => e), d3 = ub.map((t) => (9 * t + 5) % 16);
let _h = [ub], Ph = [d3];
for (let t = 0; t < 4; t++)
  for (let e of [_h, Ph])
    e.push(e[t].map((n) => u3[n]));
const db = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), f3 = _h.map((t, e) => t.map((n) => db[e][n])), h3 = Ph.map((t, e) => t.map((n) => db[e][n])), p3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), g3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), dl = (t, e) => t << e | t >>> 32 - e;
function cg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const fl = new Uint32Array(16);
let y3 = class extends Nh {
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
    for (let y = 0; y < 16; y++, n += 4)
      fl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, g = p3[y], A = g3[y], O = _h[y], D = Ph[y], k = f3[y], L = h3[y];
      for (let N = 0; N < 16; N++) {
        const Z = dl(r + cg(y, s, c, d) + fl[O[N]] + g, k[N]) + u | 0;
        r = u, u = d, d = dl(c, 10) | 0, c = s, s = Z;
      }
      for (let N = 0; N < 16; N++) {
        const Z = dl(o + cg(v, i, a, f) + fl[D[N]] + A, L[N]) + w | 0;
        o = w, w = f, f = dl(a, 10) | 0, a = i, i = Z;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    fl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const w3 = Ki(() => new y3()), hl = BigInt(2 ** 32 - 1), $f = BigInt(32);
function fb(t, e = !1) {
  return e ? { h: Number(t & hl), l: Number(t >> $f & hl) } : { h: Number(t >> $f & hl) | 0, l: Number(t & hl) | 0 };
}
function m3(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = fb(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const b3 = (t, e) => BigInt(t >>> 0) << $f | BigInt(e >>> 0), x3 = (t, e, n) => t >>> n, S3 = (t, e, n) => t << 32 - n | e >>> n, v3 = (t, e, n) => t >>> n | e << 32 - n, k3 = (t, e, n) => t << 32 - n | e >>> n, A3 = (t, e, n) => t << 64 - n | e >>> n - 32, E3 = (t, e, n) => t >>> n - 32 | e << 64 - n, $3 = (t, e) => e, I3 = (t, e) => t, L3 = (t, e, n) => t << n | e >>> 32 - n, C3 = (t, e, n) => e << n | t >>> 32 - n, T3 = (t, e, n) => e << n - 32 | t >>> 64 - n, B3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function N3(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const M3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), _3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, P3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), H3 = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, U3 = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), O3 = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, be = {
  fromBig: fb,
  split: m3,
  toBig: b3,
  shrSH: x3,
  shrSL: S3,
  rotrSH: v3,
  rotrSL: k3,
  rotrBH: A3,
  rotrBL: E3,
  rotr32H: $3,
  rotr32L: I3,
  rotlSH: L3,
  rotlSL: C3,
  rotlBH: T3,
  rotlBL: B3,
  add: N3,
  add3L: M3,
  add3H: _3,
  add4L: P3,
  add4H: H3,
  add5H: O3,
  add5L: U3
}, [D3, F3] = be.split([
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
].map((t) => BigInt(t))), _o = new Uint32Array(80), Po = new Uint32Array(80);
let Hu = class extends Nh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      _o[k] = e.getUint32(n), Po[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = _o[k - 15] | 0, N = Po[k - 15] | 0, Z = be.rotrSH(L, N, 1) ^ be.rotrSH(L, N, 8) ^ be.shrSH(L, N, 7), et = be.rotrSL(L, N, 1) ^ be.rotrSL(L, N, 8) ^ be.shrSL(L, N, 7), Q = _o[k - 2] | 0, z = Po[k - 2] | 0, b = be.rotrSH(Q, z, 19) ^ be.rotrBH(Q, z, 61) ^ be.shrSH(Q, z, 6), C = be.rotrSL(Q, z, 19) ^ be.rotrBL(Q, z, 61) ^ be.shrSL(Q, z, 6), X = be.add4L(et, C, Po[k - 7], Po[k - 16]), U = be.add4H(X, Z, b, _o[k - 7], _o[k - 16]);
      _o[k] = U | 0, Po[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = be.rotrSH(u, w, 14) ^ be.rotrSH(u, w, 18) ^ be.rotrBH(u, w, 41), N = be.rotrSL(u, w, 14) ^ be.rotrSL(u, w, 18) ^ be.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = be.add5L(D, N, et, F3[k], Po[k]), z = be.add5H(Q, O, L, Z, D3[k], _o[k]), b = Q | 0, C = be.rotrSH(r, o, 28) ^ be.rotrBH(r, o, 34) ^ be.rotrBH(r, o, 39), X = be.rotrSL(r, o, 28) ^ be.rotrBL(r, o, 34) ^ be.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = be.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = be.add3L(b, X, rt);
      r = be.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = be.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = be.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = be.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = be.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = be.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = be.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = be.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = be.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    _o.fill(0), Po.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, j3 = class extends Hu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, R3 = class extends Hu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, z3 = class extends Hu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ki(() => new Hu());
Ki(() => new j3());
const G3 = Ki(() => new R3());
Ki(() => new z3());
var _e;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(_e || (_e = {}));
var On;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(On || (On = {}));
function Hh(t) {
  return On[t];
}
const V3 = () => ({ type: _e.BoolTrue }), X3 = () => ({ type: _e.BoolFalse }), K3 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: _e.Buffer, value: Qt(t) };
}, lg = BigInt("0xffffffffffffffffffffffffffffffff"), Y3 = BigInt(0), ug = BigInt("0x7fffffffffffffffffffffffffffffff"), dg = BigInt("-170141183460469231731687303715884105728"), q3 = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = sf(Fe(t))), Er(t, Uint8Array) && (t = sf(t));
  const e = ar(t);
  if (e > ug)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ug}`);
  if (e < dg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${dg}`);
  return { type: _e.Int, value: e };
}, W3 = (t) => {
  const e = ar(t);
  if (e < Y3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > lg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${lg}`);
  return { type: _e.UInt, value: e };
};
function Z3(t) {
  return { type: _e.List, value: t };
}
function hb() {
  return { type: _e.OptionalNone };
}
function pb(t) {
  return { type: _e.OptionalSome, value: t };
}
var _t;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(_t || (_t = {}));
function J3() {
  return {
    type: _t.Address,
    version: Oi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function fg(t) {
  if (t && kb(t, eu))
    throw new Error(`Memo exceeds maximum length of ${eu} bytes`);
  return { type: _t.MemoString, content: t };
}
function Uh(t, e) {
  return {
    type: _t.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function If(t) {
  if (Fe(t).byteLength != _u)
    throw Error("Invalid signature");
  return {
    type: _t.MessageSignature,
    data: t
  };
}
function Q3(t, e, n) {
  return typeof t == "string" && (t = g4(t)), typeof n == "string" && (n = fg(n)), {
    type: _t.Payload,
    payloadType: Ye.TokenTransfer,
    recipient: t,
    amount: ar(e),
    memo: n ?? fg("")
  };
}
function t4(t, e, n, r) {
  return typeof e == "string" && (e = ps(e)), typeof n == "string" && (n = ps(n)), {
    type: _t.Payload,
    payloadType: Ye.ContractCall,
    contractAddress: typeof t == "string" ? ci(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function e4(t) {
  return ps(t, 4, 1e5);
}
function hg(t, e, n) {
  return typeof t == "string" && (t = ps(t)), typeof e == "string" && (e = e4(e)), typeof n == "number" ? {
    type: _t.Payload,
    payloadType: Ye.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: _t.Payload,
    payloadType: Ye.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function n4() {
  return { type: _t.Payload, payloadType: Ye.PoisonMicroblock };
}
function pg(t, e) {
  if (t.byteLength != $i)
    throw Error(`Coinbase buffer size must be ${$i} bytes`);
  return e != null ? {
    type: _t.Payload,
    payloadType: Ye.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: _t.Payload,
    payloadType: Ye.Coinbase,
    coinbaseBytes: t
  };
}
function r4(t, e, n) {
  if (t.byteLength != $i)
    throw Error(`Coinbase buffer size must be ${$i} bytes`);
  if (n.byteLength != xf)
    throw Error(`VRF proof buffer size must be ${xf} bytes`);
  return {
    type: _t.Payload,
    payloadType: Ye.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === _e.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function s4(t, e, n, r, o, s, i) {
  return {
    type: _t.Payload,
    payloadType: Ye.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: o,
    cause: s,
    publicKeyHash: i
  };
}
function ps(t, e, n) {
  const r = e || 1, o = n || jA;
  if (kb(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: _t.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: o
  };
}
function o4(t, e, n) {
  return {
    type: _t.Asset,
    address: ci(t),
    contractName: ps(e),
    assetName: ps(n)
  };
}
function ci(t) {
  const e = Xi.c32addressDecode(t);
  return {
    type: _t.Address,
    version: e[0],
    hash160: e[1]
  };
}
function i4(t, e) {
  const n = ci(t), r = ps(e);
  return {
    type: _t.Principal,
    prefix: pr.Contract,
    address: n,
    contractName: r
  };
}
function a4(t) {
  const e = ci(t);
  return {
    type: _t.Principal,
    prefix: pr.Standard,
    address: e
  };
}
function ma(t, e) {
  return {
    pubKeyEncoding: t,
    type: _t.TransactionAuthField,
    contents: e
  };
}
function Xs(t) {
  switch (t.type) {
    case _t.Address:
      return Rc(t);
    case _t.Principal:
      return gb(t);
    case _t.LengthPrefixedString:
      return Ua(t);
    case _t.MemoString:
      return l4(t);
    case _t.Asset:
      return wb(t);
    case _t.PostCondition:
      return bb(t);
    case _t.PublicKey:
      return Tf(t);
    case _t.LengthPrefixedList:
      return Oh(t);
    case _t.Payload:
      return xb(t);
    case _t.TransactionAuthField:
      return p4(t);
    case _t.MessageSignature:
      return Dh(t);
  }
}
function Rc(t) {
  const e = [];
  return e.push(Fe(Uc(t.version, 1))), e.push(Fe(t.hash160)), Tn(e);
}
function Ha(t) {
  const e = Er(t, cn) ? t : new cn(t), n = vu(Qt(e.readBytes(1))), r = Qt(e.readBytes(20));
  return { type: _t.Address, version: n, hash160: r };
}
function gb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === pr.Standard || t.prefix === pr.Contract) && e.push(Rc(t.address)), t.prefix === pr.Contract && e.push(Ua(t.contractName)), Tn(e);
}
function c4(t) {
  const e = Er(t, cn) ? t : new cn(t), n = e.readUInt8Enum(pr, (s) => {
    throw new dr(`Unexpected Principal payload type: ${s}`);
  });
  if (n === pr.Origin)
    return { type: _t.Principal, prefix: n };
  const r = Ha(e);
  if (n === pr.Standard)
    return { type: _t.Principal, prefix: n, address: r };
  const o = Wr(e);
  return {
    type: _t.Principal,
    prefix: n,
    address: r,
    contractName: o
  };
}
function Ua(t) {
  const e = [], n = zi(t.content), r = n.byteLength;
  return e.push(Fe(Uc(r, t.lengthPrefixBytes))), e.push(n), Tn(e);
}
function Wr(t, e, n) {
  e = e || 1;
  const r = Er(t, cn) ? t : new cn(t), o = vu(Qt(r.readBytes(e))), s = Oc(r.readBytes(o));
  return ps(s, e, n ?? 128);
}
function l4(t) {
  const e = [], n = zi(t.content), r = U4(Qt(n), eu * 2);
  return e.push(Fe(r)), Tn(e);
}
function yb(t) {
  const e = Er(t, cn) ? t : new cn(t);
  let n = Oc(e.readBytes(eu));
  return n = n.replace(/\u0000*$/, ""), { type: _t.MemoString, content: n };
}
function wb(t) {
  const e = [];
  return e.push(Rc(t.address)), e.push(Ua(t.contractName)), e.push(Ua(t.assetName)), Tn(e);
}
function Lf(t) {
  const e = Er(t, cn) ? t : new cn(t);
  return {
    type: _t.Asset,
    address: Ha(e),
    contractName: Wr(e),
    assetName: Wr(e)
  };
}
function Oh(t) {
  const e = t.values, n = [];
  n.push(Fe(Uc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Xs(r));
  return Tn(n);
}
function mb(t, e, n) {
  const r = Er(t, cn) ? t : new cn(t), o = vu(Qt(r.readBytes(4))), s = [];
  for (let i = 0; i < o; i++)
    switch (e) {
      case _t.Address:
        s.push(Ha(r));
        break;
      case _t.LengthPrefixedString:
        s.push(Wr(r));
        break;
      case _t.MemoString:
        s.push(yb(r));
        break;
      case _t.Asset:
        s.push(Lf(r));
        break;
      case _t.PostCondition:
        s.push(d4(r));
        break;
      case _t.PublicKey:
        s.push(Bf(r));
        break;
      case _t.TransactionAuthField:
        s.push(h4(r));
        break;
    }
  return Uh(s, n);
}
function u4(t) {
  return Qt(bb(t));
}
function bb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(gb(t.principal)), (t.conditionType === fn.Fungible || t.conditionType === fn.NonFungible) && e.push(wb(t.asset)), t.conditionType === fn.NonFungible && e.push(Ls(t.assetName)), e.push(t.conditionCode), t.conditionType === fn.STX || t.conditionType === fn.Fungible || t.conditionType === fn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new wa("The post-condition amount may not be larger than 8 bytes");
    e.push(ri(t.amount, 8));
  }
  return Tn(e);
}
function d4(t) {
  const e = Er(t, cn) ? t : new cn(t), n = e.readUInt8Enum(fn, (c) => {
    throw new dr(`Could not read ${c} as PostConditionType`);
  }), r = c4(e);
  let o, s, i;
  switch (n) {
    case fn.STX:
      return o = e.readUInt8Enum(xc, (a) => {
        throw new dr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: _t.PostCondition,
        conditionType: fn.STX,
        principal: r,
        conditionCode: o,
        amount: i
      };
    case fn.Fungible:
      return s = Lf(e), o = e.readUInt8Enum(xc, (a) => {
        throw new dr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: _t.PostCondition,
        conditionType: fn.Fungible,
        principal: r,
        conditionCode: o,
        amount: i,
        asset: s
      };
    case fn.NonFungible:
      s = Lf(e);
      const c = $s(e);
      return o = e.readUInt8Enum(vf, (a) => {
        throw new dr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: _t.PostCondition,
        conditionType: fn.NonFungible,
        principal: r,
        conditionCode: o,
        asset: s,
        assetName: c
      };
    case fn.Staking:
      return o = e.readUInt8Enum(xc, (a) => {
        throw new dr(`Could not read ${a} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: _t.PostCondition,
        conditionType: fn.Staking,
        principal: r,
        conditionCode: o,
        amount: i
      };
    case fn.PoX: {
      const a = e.readUInt8Enum(kf, (d) => {
        throw new dr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: _t.PostCondition,
        conditionType: fn.PoX,
        principal: r,
        conditionCode: a
      };
    }
  }
}
function xb(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Ye.TokenTransfer:
      e.push(Ls(t.recipient)), e.push(ri(t.amount, 8)), e.push(Xs(t.memo));
      break;
    case Ye.ContractCall:
      e.push(Xs(t.contractAddress)), e.push(Xs(t.contractName)), e.push(Xs(t.functionName));
      const n = new Uint8Array(4);
      Ci(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(Ls(r));
      });
      break;
    case Ye.SmartContract:
      e.push(Xs(t.contractName)), e.push(Xs(t.codeBody));
      break;
    case Ye.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Xs(t.contractName)), e.push(Xs(t.codeBody));
      break;
    case Ye.PoisonMicroblock:
      break;
    case Ye.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Ye.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(Ls(t.recipient));
      break;
    case Ye.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(Ls(t.recipient ? pb(t.recipient) : hb())), e.push(t.vrfProof);
      break;
    case Ye.TenureChange:
      e.push(Fe(t.tenureHash)), e.push(Fe(t.previousTenureHash)), e.push(Fe(t.burnViewHash)), e.push(Fe(t.previousTenureEnd)), e.push(Ci(new Uint8Array(4), t.previousTenureBlocks)), e.push(Tx(new Uint8Array(1), t.cause)), e.push(Fe(t.publicKeyHash));
      break;
  }
  return Tn(e);
}
function f4(t) {
  const e = Er(t, cn) ? t : new cn(t);
  switch (e.readUInt8Enum(Ye, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Ye.TokenTransfer:
      const r = $s(e), o = ar(e.readBytes(8)), s = yb(e);
      return Q3(r, o, s);
    case Ye.ContractCall:
      const i = Ha(e), c = Wr(e), a = Wr(e), d = [], f = e.readUInt32BE();
      for (let L = 0; L < f; L++) {
        const N = $s(e);
        d.push(N);
      }
      return t4(i, c, a, d);
    case Ye.SmartContract:
      const u = Wr(e), w = Wr(e, 4, 1e5);
      return hg(u, w);
    case Ye.VersionedSmartContract: {
      const L = e.readUInt8Enum(Sf, (et) => {
        throw new Error(`Cannot recognize ClarityVersion: ${et}`);
      }), N = Wr(e), Z = Wr(e, 4, JA);
      return hg(N, Z, L);
    }
    case Ye.PoisonMicroblock:
      return n4();
    case Ye.Coinbase: {
      const L = e.readBytes($i);
      return pg(L);
    }
    case Ye.CoinbaseToAltRecipient: {
      const L = e.readBytes($i), N = $s(e);
      return pg(L, N);
    }
    case Ye.NakamotoCoinbase: {
      const L = e.readBytes($i), N = $s(e), Z = e.readBytes(xf);
      return r4(L, N, Z);
    }
    case Ye.TenureChange:
      const y = Qt(e.readBytes(20)), v = Qt(e.readBytes(20)), g = Qt(e.readBytes(20)), A = Qt(e.readBytes(32)), O = e.readUInt32BE(), D = e.readUInt8Enum(Af, (L) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${L}`);
      }), k = Qt(e.readBytes(20));
      return s4(y, v, g, A, O, D, k);
  }
}
function Cf(t) {
  const e = Er(t, cn) ? t : new cn(t);
  return If(Qt(e.readBytes(_u)));
}
function h4(t) {
  const e = Er(t, cn) ? t : new cn(t), n = e.readUInt8Enum(us, (r) => {
    throw new dr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case us.PublicKeyCompressed:
      return ma(bn.Compressed, Bf(e));
    case us.PublicKeyUncompressed:
      return ma(bn.Uncompressed, Va(Y4(Bf(e).data)));
    case us.SignatureCompressed:
      return ma(bn.Compressed, Cf(e));
    case us.SignatureUncompressed:
      return ma(bn.Uncompressed, Cf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Dh(t) {
  return Fe(t.data);
}
function p4(t) {
  const e = [];
  switch (t.contents.type) {
    case _t.PublicKey:
      e.push(t.pubKeyEncoding === bn.Compressed ? us.PublicKeyCompressed : us.PublicKeyUncompressed), e.push(Fe(K4(t.contents.data)));
      break;
    case _t.MessageSignature:
      e.push(t.pubKeyEncoding === bn.Compressed ? us.SignatureCompressed : us.SignatureUncompressed), e.push(Dh(t.contents));
      break;
  }
  return Tn(e);
}
function Tf(t) {
  return t.data.slice();
}
function Bf(t) {
  const e = Er(t, cn) ? t : new cn(t), n = e.readUInt8(), r = n === 4 ? GA : zA;
  return Va(Tn([n, e.readBytes(r)]));
}
function Fh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === nn.P2PKH || e === nn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === nn.P2WPKH || e === nn.P2WSH || e === nn.P2WSHNonSequential) && !r.map((o) => o.data).every(Xa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case nn.P2PKH:
      return pl(t, O4(r[0].data));
    case nn.P2WPKH:
      return pl(t, D4(r[0].data));
    case nn.P2SH:
    case nn.P2SHNonSequential:
      return pl(t, F4(n, r.map(Tf)));
    case nn.P2WSH:
    case nn.P2WSHNonSequential:
      return pl(t, j4(n, r.map(Tf)));
  }
}
function pl(t, e) {
  return { type: _t.Address, version: t, hash160: e };
}
function jh(t) {
  return Xi.c32address(t.version, t.hash160);
}
function gg(t) {
  const [e, n, r] = t.split(/\.|::/);
  return o4(e, n, r);
}
function ac(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return i4(e, n);
  } else
    return a4(t);
}
function g4(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return m4(e, n);
  } else
    return y4(t);
}
function y4(t) {
  const e = ci(t);
  return { type: _e.PrincipalStandard, value: jh(e) };
}
function w4(t) {
  return { type: _e.PrincipalStandard, value: jh(t) };
}
function m4(t, e) {
  const n = ci(t), r = ps(e);
  return Sb(n, r);
}
function Sb(t, e) {
  if (zi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: _e.PrincipalContract,
    value: `${jh(t)}.${e.content}`
  };
}
function b4(t) {
  return { type: _e.ResponseErr, value: t };
}
function x4(t) {
  return { type: _e.ResponseOk, value: t };
}
const S4 = (t) => ({ type: _e.StringASCII, value: t }), v4 = (t) => ({ type: _e.StringUTF8, value: t });
function k4(t) {
  for (const e in t)
    if (!R4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: _e.Tuple, value: t };
}
function $s(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new cn(Fe(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new cn(t) : e = t;
  switch (e.readUInt8Enum(On, (r) => {
    throw new dr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case On.int:
      return q3(sf(e.readBytes(16)));
    case On.uint:
      return W3(e.readBytes(16));
    case On.buffer:
      const r = e.readUInt32BE();
      return K3(e.readBytes(r));
    case On.true:
      return V3();
    case On.false:
      return X3();
    case On.address:
      const o = Ha(e);
      return w4(o);
    case On.contract:
      const s = Ha(e), i = Wr(e);
      return Sb(s, i);
    case On.ok:
      return x4($s(e));
    case On.err:
      return b4($s(e));
    case On.none:
      return hb();
    case On.some:
      return pb($s(e));
    case On.list:
      const c = e.readUInt32BE(), a = [];
      for (let g = 0; g < c; g++)
        a.push($s(e));
      return Z3(a);
    case On.tuple:
      const d = e.readUInt32BE(), f = {};
      for (let g = 0; g < d; g++) {
        const A = Wr(e).content;
        if (A === void 0)
          throw new dr('"content" is undefined');
        f[A] = $s(e);
      }
      return k4(f);
    case On.ascii:
      const u = e.readUInt32BE(), w = vx(e.readBytes(u));
      return S4(w);
    case On.utf8:
      const y = e.readUInt32BE(), v = Oc(e.readBytes(y));
      return v4(v);
    default:
      throw new dr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Ns(t, e) {
  return Tn([Hh(t), e]);
}
function A4(t) {
  return new Uint8Array([Hh(t.type)]);
}
function E4(t) {
  return t.type === _e.OptionalNone ? new Uint8Array([Hh(t.type)]) : Ns(t.type, Ls(t.value));
}
function $4(t) {
  const e = new Uint8Array(4);
  return Ci(e, Math.ceil(t.value.length / 2), 0), Ns(t.type, Ts(e, Fe(t.value)));
}
function I4(t) {
  const e = hh(wx(BigInt(t.value), BigInt(RA)), sb);
  return Ns(t.type, e);
}
function L4(t) {
  const e = hh(BigInt(t.value), sb);
  return Ns(t.type, e);
}
function C4(t) {
  return Ns(t.type, Rc(ci(t.value)));
}
function T4(t) {
  const [e, n] = z4(t.value);
  return Ns(t.type, Ts(Rc(ci(e)), Ua(ps(n))));
}
function B4(t) {
  return Ns(t.type, Ls(t.value));
}
function N4(t) {
  const e = [], n = new Uint8Array(4);
  Ci(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const o = Ls(r);
    e.push(o);
  }
  return Ns(t.type, Tn(e));
}
function M4(t) {
  const e = [], n = new Uint8Array(4);
  Ci(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = ps(o);
    e.push(Ua(s));
    const i = Ls(t.value[o]);
    e.push(i);
  }
  return Ns(t.type, Tn(e));
}
function vb(t, e) {
  const n = [], r = e == "ascii" ? Sx(t.value) : zi(t.value), o = new Uint8Array(4);
  return Ci(o, r.length, 0), n.push(o), n.push(r), Ns(t.type, Tn(n));
}
function _4(t) {
  return vb(t, "ascii");
}
function P4(t) {
  return vb(t, "utf8");
}
function Nf(t) {
  return Qt(Ls(t));
}
function Ls(t) {
  switch (t.type) {
    case _e.BoolTrue:
    case _e.BoolFalse:
      return A4(t);
    case _e.OptionalNone:
    case _e.OptionalSome:
      return E4(t);
    case _e.Buffer:
      return $4(t);
    case _e.UInt:
      return L4(t);
    case _e.Int:
      return I4(t);
    case _e.PrincipalStandard:
      return C4(t);
    case _e.PrincipalContract:
      return T4(t);
    case _e.ResponseOk:
    case _e.ResponseErr:
      return B4(t);
    case _e.List:
      return N4(t);
    case _e.Tuple:
      return M4(t);
    case _e.StringASCII:
      return _4(t);
    case _e.StringUTF8:
      return P4(t);
    default:
      throw new wa("Unable to serialize. Invalid Clarity Value.");
  }
}
const H4 = (t) => t.length % 2 ? `0${t}` : t, U4 = (t, e) => t.padEnd(e, "0"), kb = (t, e) => t ? zi(t).length > e : !1;
function Mf(t) {
  return tb(t);
}
const Ic = (t) => w3(Mh(t)), Rh = (t) => Qt(G3(t)), O4 = (t) => Qt(Ic(t)), D4 = (t) => {
  const e = Ic(t), n = Ts(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Ic(n);
  return Qt(r);
}, F4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((s) => {
    n.push(s.length), n.push(s);
  }), n.push(80 + e.length), n.push(174);
  const r = Tn(n), o = Ic(r);
  return Qt(o);
}, j4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Tn(n), o = Mh(r), s = [];
  s.push(0), s.push(o.length), s.push(o);
  const i = Tn(s), c = Ic(i);
  return Qt(c);
};
function R4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function z4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
$n.hmacSha256Sync = (t, ...e) => {
  const n = cb.create(Mh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Va(t) {
  return t = typeof t == "string" ? Fe(t) : t, {
    type: _t.PublicKey,
    data: t
  };
}
function G4(t, e, n = bn.Compressed) {
  const r = $x(e), o = new Fr(w0(r.r), w0(r.s)), s = Ie.fromSignature(t, o, r.recoveryId), i = n === bn.Compressed;
  return s.toHex(i);
}
function V4(t) {
  return typeof t == "string" ? t : Qt(t);
}
const zh = V4;
function Ab(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === Ex;
}
function Xa(t) {
  return !zh(t).startsWith("04");
}
function X4(t) {
  t = ph(t);
  const e = Ab(t);
  return Qt(Dc(t.slice(0, 32), e));
}
function K4(t) {
  return Ie.fromHex(zh(t)).toHex(!0);
}
function Y4(t) {
  return Ie.fromHex(zh(t)).toHex(!1);
}
function q4(t, e) {
  t = ph(t);
  const [n, r] = Au(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Uc(r, 1) + Fr.fromHex(n).toCompactHex();
}
function Gh() {
  return {
    type: _t.MessageSignature,
    data: Qt(new Uint8Array(_u))
  };
}
function Eb(t, e, n, r) {
  const o = Fh(0, t, 1, [Va(e)]).hash160, s = Xa(e) ? bn.Compressed : bn.Uncompressed;
  return {
    hashMode: t,
    signer: o,
    nonce: ar(n),
    fee: ar(r),
    keyEncoding: s,
    signature: Gh()
  };
}
function Lc(t) {
  return "signature" in t;
}
function yg(t) {
  return t === nn.P2SH || t === nn.P2WSH;
}
function W4(t) {
  return t === nn.P2SHNonSequential || t === nn.P2WSHNonSequential;
}
function wg(t) {
  const e = Mf(t);
  return e.nonce = 0, e.fee = 0, Lc(e) ? e.signature = Gh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function Z4(t) {
  const e = [
    t.hashMode,
    Fe(t.signer),
    ri(t.nonce, 8),
    ri(t.fee, 8),
    t.keyEncoding,
    Dh(t.signature)
  ];
  return Tn(e);
}
function J4(t) {
  const e = [
    t.hashMode,
    Fe(t.signer),
    ri(t.nonce, 8),
    ri(t.fee, 8)
  ], n = Uh(t.fields);
  e.push(Oh(n));
  const r = new Uint8Array(2);
  return Lx(r, t.signaturesRequired, 0), e.push(r), Tn(e);
}
function Q4(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt(`0x${Qt(e.readBytes(8))}`), o = BigInt(`0x${Qt(e.readBytes(8))}`), s = e.readUInt8Enum(bn, (c) => {
    throw new dr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === nn.P2WPKH && s != bn.Compressed)
    throw new dr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Cf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    keyEncoding: s,
    signature: i
  };
}
function tE(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt("0x" + Qt(e.readBytes(8))), o = BigInt("0x" + Qt(e.readBytes(8))), s = mb(e, _t.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of s)
    switch (d.contents.type) {
      case _t.PublicKey:
        Xa(d.contents.data) || (i = !0);
        break;
      case _t.MessageSignature:
        if (d.pubKeyEncoding === bn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Si("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === nn.P2WSH || t === nn.P2WSHNonSequential))
    throw new Si("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    fields: s,
    signaturesRequired: a
  };
}
function wd(t) {
  return Lc(t) ? Z4(t) : J4(t);
}
function md(t) {
  const e = t.readUInt8Enum(nn, (n) => {
    throw new dr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === nn.P2PKH || e === nn.P2WPKH ? Q4(e, t) : tE(e, t);
}
function $b(t, e, n, r) {
  const s = t + Qt(new Uint8Array([e])) + Qt(ri(n, 8)) + Qt(ri(r, 8));
  if (Fe(s).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Rh(Fe(s));
}
function Ib(t, e, n) {
  const r = 33 + _u, o = Xa(e.data) ? bn.Compressed : bn.Uncompressed, s = t + H4(o.toString(16)) + n, i = Fe(s);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Rh(i);
}
function eE(t, e, n, r, o) {
  const s = $b(t, e, n, r), i = q4(o, s), c = Va(X4(o)), a = Ib(s, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function Lb(t, e, n, r, o, s) {
  const i = $b(t, e, n, r), c = Va(G4(i, s, o)), a = Ib(i, c, s);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function nE() {
  const t = Eb(nn.P2PKH, "", 0, 0);
  return t.signer = J3().hash160, t.keyEncoding = bn.Compressed, t.signature = Gh(), t;
}
function mg(t, e, n) {
  return Lc(t) ? rE(t, e, n) : sE(t, e, n);
}
function rE(t, e, n) {
  const { pubKey: r, nextSigHash: o } = Lb(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), s = Fh(0, t.hashMode, 1, [r]).hash160;
  if (s !== t.signer)
    throw new Si(`Signer hash does not equal hash of public key(s): ${s} != ${t.signer}`);
  return o;
}
function sE(t, e, n) {
  const r = [];
  let o = e, s = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case _t.PublicKey:
        Xa(a.contents.data) || (s = !0), r.push(a.contents);
        break;
      case _t.MessageSignature:
        a.pubKeyEncoding === bn.Uncompressed && (s = !0);
        const { pubKey: d, nextSigHash: f } = Lb(o, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents.data);
        if (yg(t.hashMode) && (o = f), r.push(d), i += 1, i === 65536)
          throw new Si("Too many signatures");
        break;
    }
  if (yg(t.hashMode) && i !== t.signaturesRequired || W4(t.hashMode) && i < t.signaturesRequired)
    throw new Si("Incorrect number of signatures");
  if (s && (t.hashMode === nn.P2WSH || t.hashMode === nn.P2WSHNonSequential))
    throw new Si("Uncompressed keys are not allowed in this hash mode");
  const c = Fh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Si(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return o;
}
function Cb(t) {
  return {
    authType: An.Standard,
    spendingCondition: t
  };
}
function Tb(t, e) {
  return {
    authType: An.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || Eb(nn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function bg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case An.Standard:
        return Cb(wg(t.spendingCondition));
      case An.Sponsored:
        return Tb(wg(t.spendingCondition), nE());
      default:
        throw new ru("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function oE(t, e) {
  switch (t.authType) {
    case An.Standard:
      return mg(t.spendingCondition, e, An.Standard);
    case An.Sponsored:
      return mg(t.spendingCondition, e, An.Standard);
    default:
      throw new ru("Invalid origin auth type");
  }
}
function iE(t, e) {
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
function aE(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: ar(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function cE(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: ar(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function lE(t, e) {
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
function uE(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case An.Standard:
      e.push(wd(t.spendingCondition));
      break;
    case An.Sponsored:
      e.push(wd(t.spendingCondition)), e.push(wd(t.sponsorSpendingCondition));
      break;
  }
  return Tn(e);
}
function dE(t) {
  const e = t.readUInt8Enum(An, (r) => {
    throw new dr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case An.Standard:
      return n = md(t), Cb(n);
    case An.Sponsored:
      n = md(t);
      const r = md(t);
      return Tb(n, r);
  }
}
class fE {
  constructor({ auth: e, payload: n, postConditions: r = Uh([]), postConditionMode: o = nu.Deny, transactionVersion: s, chainId: i, network: c = "mainnet" }) {
    c = DA(c), this.transactionVersion = s ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: ar(n.amount)
    } : this.payload = n, this.postConditionMode = o, this.postConditions = r, this.anchorMode = Mr.Any;
  }
  signBegin() {
    const e = Mf(this);
    return e.auth = bg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Mf(this);
    return e.auth = bg(e.auth), e.txid();
  }
  verifyOrigin() {
    return oE(this.auth, this.verifyBegin());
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
    const n = typeof e == "object" && "type" in e ? e : Va(e), r = this.auth.spendingCondition;
    if (r && !Lc(r)) {
      const o = Xa(n.data);
      r.fields.push(ma(o ? bn.Compressed : bn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, o) {
    const { nextSig: s, nextSigHash: i } = eE(n, r, e.fee, e.nonce, o);
    if (Lc(e))
      e.signature = If(s);
    else {
      const c = Ab(o);
      e.fields.push(ma(c ? bn.Compressed : bn.Uncompressed, If(s)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Rh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != An.Sponsored)
      throw new ru("Cannot sponsor sign a non-sponsored transaction");
    this.auth = lE(this.auth, e);
  }
  setFee(e) {
    this.auth = iE(this.auth, e);
  }
  setNonce(e) {
    this.auth = aE(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != An.Sponsored)
      throw new ru("Cannot sponsor sign a non-sponsored transaction");
    this.auth = cE(this.auth, e);
  }
  serialize() {
    return Qt(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new wa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new wa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new wa('"auth" is undefined');
    if (this.payload === void 0)
      throw new wa('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Ci(n, this.chainId, 0), e.push(n), e.push(uE(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Oh(this.postConditions)), e.push(xb(this.payload)), Tn(e);
  }
}
function hE(t) {
  const e = Er(t, cn) ? t : new cn(t), n = e.readUInt8Enum(Ui, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = e.readUInt32BE(), o = dE(e), s = e.readUInt8Enum(Mr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = e.readUInt8Enum(nu, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), c = mb(e, _t.PostCondition), a = f4(e), d = new fE({
    transactionVersion: n,
    chainId: r,
    auth: o,
    payload: a,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = s, d;
}
const xg = BigInt("18446744073709551615");
function bd(t) {
  const e = ar(t);
  if (e < 0n || e > xg)
    throw new RangeError(`Post-condition amount must be between 0 and ${xg} (u64 max), received: ${e}`);
  return e;
}
var _f;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(_f || (_f = {}));
var Pf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Pf || (Pf = {}));
function pE(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: _t.PostCondition,
        conditionType: fn.STX,
        principal: t.address === "origin" ? { type: _t.Principal, prefix: pr.Origin } : ac(t.address),
        conditionCode: gl(t.condition),
        amount: bd(t.amount)
      };
    case "ft-postcondition":
      return {
        type: _t.PostCondition,
        conditionType: fn.Fungible,
        principal: t.address === "origin" ? { type: _t.Principal, prefix: pr.Origin } : ac(t.address),
        conditionCode: gl(t.condition),
        amount: bd(t.amount),
        asset: gg(t.asset)
      };
    case "nft-postcondition":
      return {
        type: _t.PostCondition,
        conditionType: fn.NonFungible,
        principal: t.address === "origin" ? { type: _t.Principal, prefix: pr.Origin } : ac(t.address),
        conditionCode: gl(t.condition),
        asset: gg(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: _t.PostCondition,
        conditionType: fn.Staking,
        principal: t.address === "origin" ? { type: _t.Principal, prefix: pr.Origin } : ac(t.address),
        conditionCode: gl(t.condition),
        amount: bd(t.amount)
      };
    case "pox-postcondition":
      return {
        type: _t.PostCondition,
        conditionType: fn.PoX,
        principal: t.address === "origin" ? { type: _t.Principal, prefix: pr.Origin } : ac(t.address),
        conditionCode: gE(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function gl(t) {
  return _f[t];
}
function gE(t) {
  return Pf[t];
}
function Bb(t) {
  const e = pE(t);
  return u4(e);
}
function yE(t, e, n) {
  return Xh(Nb(t), n);
}
function Nb(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Cc(r);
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
    return BigInt(`0x${bE(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Vh(t, e = 8) {
  return (typeof t == "bigint" ? t : Nb(t)).toString(16).padStart(e * 2, "0");
}
function Xh(t, e = 16) {
  const n = Vh(t, e);
  return Cc(n);
}
function wE(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const mE = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function bE(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += mE[n];
  return e;
}
function Cc(t) {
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
function Kh(t) {
  return new TextEncoder().encode(t);
}
function xE(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function SE(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Sg(t) {
  if (t.some(SE))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Yh(...t) {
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
function no(t) {
  return Yh(...t.map((e) => typeof e == "number" ? Sg([e]) : e instanceof Array ? Sg(e) : e));
}
function Uu(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Hf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Hf || (Hf = {}));
Hf.Mainnet;
const vE = 128, kE = 128, Mb = 16;
var Uf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Uf || (Uf = {}));
var vg;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(vg || (vg = {}));
var kg;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(kg || (kg = {}));
var as;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(as || (as = {}));
const xd = ["onChainOnly", "offChainOnly", "any"];
xd[0] + "", as.OnChainOnly, xd[1] + "", as.OffChainOnly, xd[2] + "", as.Any, as.OnChainOnly + "", as.OnChainOnly, as.OffChainOnly + "", as.OffChainOnly, as.Any + "", as.Any;
var Of;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Of || (Of = {}));
Of.Mainnet;
var Ag;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Ag || (Ag = {}));
var yi;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(yi || (yi = {}));
var Eg;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(Eg || (Eg = {}));
var $g;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})($g || ($g = {}));
var Ig;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ig || (Ig = {}));
var Lg;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(Lg || (Lg = {}));
var Cg;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Cg || (Cg = {}));
var Tg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Tg || (Tg = {}));
var Df;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Df || (Df = {}));
var Bg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Bg || (Bg = {}));
var Ng;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Ng || (Ng = {}));
function Ff(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function AE(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function _b(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function EE(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Ff(t.outputLen), Ff(t.blockLen);
}
function $E(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function IE(t, e) {
  _b(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Sd = {
  number: Ff,
  bool: AE,
  bytes: _b,
  hash: EE,
  exists: $E,
  output: IE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const vd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), vs = (t, e) => t << 32 - e | t >>> e, LE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!LE)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function CE(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Pb(t) {
  if (typeof t == "string" && (t = CE(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let TE = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Yi(t) {
  const e = (r) => t().update(Pb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function BE(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
let qh = class extends TE {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = vd(this.buffer);
  }
  update(e) {
    Sd.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = Pb(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = vd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    Sd.exists(this), Sd.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    BE(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = vd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const NE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Hb = Uint8Array.from({ length: 16 }, (t, e) => e), ME = Hb.map((t) => (9 * t + 5) % 16);
let Wh = [Hb], Zh = [ME];
for (let t = 0; t < 4; t++)
  for (let e of [Wh, Zh])
    e.push(e[t].map((n) => NE[n]));
const Ub = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), _E = Wh.map((t, e) => t.map((n) => Ub[e][n])), PE = Zh.map((t, e) => t.map((n) => Ub[e][n])), HE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), UE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), yl = (t, e) => t << e | t >>> 32 - e;
function Mg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const wl = new Uint32Array(16);
let OE = class extends qh {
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
    for (let y = 0; y < 16; y++, n += 4)
      wl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, g = HE[y], A = UE[y], O = Wh[y], D = Zh[y], k = _E[y], L = PE[y];
      for (let N = 0; N < 16; N++) {
        const Z = yl(r + Mg(y, s, c, d) + wl[O[N]] + g, k[N]) + u | 0;
        r = u, u = d, d = yl(c, 10) | 0, c = s, s = Z;
      }
      for (let N = 0; N < 16; N++) {
        const Z = yl(o + Mg(v, i, a, f) + wl[D[N]] + A, L[N]) + w | 0;
        o = w, w = f, f = yl(a, 10) | 0, a = i, i = Z;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    wl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Yi(() => new OE());
const DE = (t, e, n) => t & e ^ ~t & n, FE = (t, e, n) => t & e ^ t & n ^ e & n, jE = new Uint32Array([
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
]), Ho = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Uo = new Uint32Array(64);
let Ob = class extends qh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ho[0] | 0, this.B = Ho[1] | 0, this.C = Ho[2] | 0, this.D = Ho[3] | 0, this.E = Ho[4] | 0, this.F = Ho[5] | 0, this.G = Ho[6] | 0, this.H = Ho[7] | 0;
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
      Uo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Uo[u - 15], y = Uo[u - 2], v = vs(w, 7) ^ vs(w, 18) ^ w >>> 3, g = vs(y, 17) ^ vs(y, 19) ^ y >>> 10;
      Uo[u] = g + Uo[u - 7] + v + Uo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = vs(c, 6) ^ vs(c, 11) ^ vs(c, 25), y = f + w + DE(c, a, d) + jE[u] + Uo[u] | 0, g = (vs(r, 2) ^ vs(r, 13) ^ vs(r, 22)) + FE(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    Uo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, RE = class extends Ob {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Yi(() => new Ob());
Yi(() => new RE());
const ml = BigInt(2 ** 32 - 1), jf = BigInt(32);
function Db(t, e = !1) {
  return e ? { h: Number(t & ml), l: Number(t >> jf & ml) } : { h: Number(t >> jf & ml) | 0, l: Number(t & ml) | 0 };
}
function zE(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = Db(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const GE = (t, e) => BigInt(t >>> 0) << jf | BigInt(e >>> 0), VE = (t, e, n) => t >>> n, XE = (t, e, n) => t << 32 - n | e >>> n, KE = (t, e, n) => t >>> n | e << 32 - n, YE = (t, e, n) => t << 32 - n | e >>> n, qE = (t, e, n) => t << 64 - n | e >>> n - 32, WE = (t, e, n) => t >>> n - 32 | e << 64 - n, ZE = (t, e) => e, JE = (t, e) => t, QE = (t, e, n) => t << n | e >>> 32 - n, t$ = (t, e, n) => e << n | t >>> 32 - n, e$ = (t, e, n) => e << n - 32 | t >>> 64 - n, n$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function r$(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const s$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), o$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, i$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), a$ = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, c$ = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), l$ = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, xe = {
  fromBig: Db,
  split: zE,
  toBig: GE,
  shrSH: VE,
  shrSL: XE,
  rotrSH: KE,
  rotrSL: YE,
  rotrBH: qE,
  rotrBL: WE,
  rotr32H: ZE,
  rotr32L: JE,
  rotlSH: QE,
  rotlSL: t$,
  rotlBH: e$,
  rotlBL: n$,
  add: r$,
  add3L: s$,
  add3H: o$,
  add4L: i$,
  add4H: a$,
  add5H: l$,
  add5L: c$
}, [u$, d$] = xe.split([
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
].map((t) => BigInt(t))), Oo = new Uint32Array(80), Do = new Uint32Array(80);
let Ou = class extends qh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Oo[k] = e.getUint32(n), Do[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Oo[k - 15] | 0, N = Do[k - 15] | 0, Z = xe.rotrSH(L, N, 1) ^ xe.rotrSH(L, N, 8) ^ xe.shrSH(L, N, 7), et = xe.rotrSL(L, N, 1) ^ xe.rotrSL(L, N, 8) ^ xe.shrSL(L, N, 7), Q = Oo[k - 2] | 0, z = Do[k - 2] | 0, b = xe.rotrSH(Q, z, 19) ^ xe.rotrBH(Q, z, 61) ^ xe.shrSH(Q, z, 6), C = xe.rotrSL(Q, z, 19) ^ xe.rotrBL(Q, z, 61) ^ xe.shrSL(Q, z, 6), X = xe.add4L(et, C, Do[k - 7], Do[k - 16]), U = xe.add4H(X, Z, b, Oo[k - 7], Oo[k - 16]);
      Oo[k] = U | 0, Do[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = xe.rotrSH(u, w, 14) ^ xe.rotrSH(u, w, 18) ^ xe.rotrBH(u, w, 41), N = xe.rotrSL(u, w, 14) ^ xe.rotrSL(u, w, 18) ^ xe.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = xe.add5L(D, N, et, d$[k], Do[k]), z = xe.add5H(Q, O, L, Z, u$[k], Oo[k]), b = Q | 0, C = xe.rotrSH(r, o, 28) ^ xe.rotrBH(r, o, 34) ^ xe.rotrBH(r, o, 39), X = xe.rotrSL(r, o, 28) ^ xe.rotrBL(r, o, 34) ^ xe.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = xe.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = xe.add3L(b, X, rt);
      r = xe.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = xe.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = xe.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = xe.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = xe.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = xe.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = xe.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = xe.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = xe.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    Oo.fill(0), Do.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, f$ = class extends Ou {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, h$ = class extends Ou {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, p$ = class extends Ou {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Yi(() => new Ou());
Yi(() => new f$());
Yi(() => new h$());
Yi(() => new p$());
function g$(t, e, n) {
  const o = vE;
  if (B$(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: Uf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: o
  };
}
var Xn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Xn || (Xn = {}));
let y$ = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Fb = class extends y$ {
  constructor(e) {
    super(e);
  }
};
function Du(t) {
  const e = [];
  return e.push(Cc(Vh(t.version, 1))), e.push(Cc(t.hash160)), no(e);
}
function w$(t) {
  const e = [];
  return e.push(t.prefix), e.push(Du(t.address)), t.prefix === Df.Contract && e.push(Tc(t.contractName)), no(e);
}
function Tc(t) {
  const e = [], n = Kh(t.content), r = n.byteLength;
  return e.push(Cc(Vh(r, t.lengthPrefixBytes))), e.push(n), no(e);
}
function m$(t) {
  const e = [];
  return e.push(Du(t.address)), e.push(Tc(t.contractName)), e.push(Tc(t.assetName)), no(e);
}
function jb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(w$(t.principal)), (t.conditionType === yi.Fungible || t.conditionType === yi.NonFungible) && e.push(m$(t.assetInfo)), t.conditionType === yi.NonFungible && e.push(si(t.assetName)), e.push(t.conditionCode), t.conditionType === yi.STX || t.conditionType === yi.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new Fb("The post-condition amount may not be larger than 8 bytes");
    e.push(yE(t.amount, !1, 8));
  }
  return no(e);
}
function Ms(t, e) {
  return no([t, e]);
}
function b$(t) {
  return new Uint8Array([t.type]);
}
function x$(t) {
  return t.type === Xn.OptionalNone ? new Uint8Array([t.type]) : Ms(t.type, si(t.value));
}
function S$(t) {
  const e = new Uint8Array(4);
  return Uu(e, t.buffer.length, 0), Ms(t.type, Yh(e, t.buffer));
}
function v$(t) {
  const e = Xh(wE(t.value, BigInt(kE)), Mb);
  return Ms(t.type, e);
}
function k$(t) {
  const e = Xh(t.value, Mb);
  return Ms(t.type, e);
}
function A$(t) {
  return Ms(t.type, Du(t.address));
}
function E$(t) {
  return Ms(t.type, Yh(Du(t.address), Tc(t.contractName)));
}
function $$(t) {
  return Ms(t.type, si(t.value));
}
function I$(t) {
  const e = [], n = new Uint8Array(4);
  Uu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const o = si(r);
    e.push(o);
  }
  return Ms(t.type, no(e));
}
function L$(t) {
  const e = [], n = new Uint8Array(4);
  Uu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = g$(o);
    e.push(Tc(s));
    const i = si(t.data[o]);
    e.push(i);
  }
  return Ms(t.type, no(e));
}
function Rb(t, e) {
  const n = [], r = e == "ascii" ? xE(t.data) : Kh(t.data), o = new Uint8Array(4);
  return Uu(o, r.length, 0), n.push(o), n.push(r), Ms(t.type, no(n));
}
function C$(t) {
  return Rb(t, "ascii");
}
function T$(t) {
  return Rb(t, "utf8");
}
function si(t) {
  switch (t.type) {
    case Xn.BoolTrue:
    case Xn.BoolFalse:
      return b$(t);
    case Xn.OptionalNone:
    case Xn.OptionalSome:
      return x$(t);
    case Xn.Buffer:
      return S$(t);
    case Xn.UInt:
      return k$(t);
    case Xn.Int:
      return v$(t);
    case Xn.PrincipalStandard:
      return A$(t);
    case Xn.PrincipalContract:
      return E$(t);
    case Xn.ResponseOk:
    case Xn.ResponseErr:
      return $$(t);
    case Xn.List:
      return I$(t);
    case Xn.Tuple:
      return L$(t);
    case Xn.StringASCII:
      return C$(t);
    case Xn.StringUTF8:
      return T$(t);
    default:
      throw new Fb("Unable to serialize. Invalid Clarity Value.");
  }
}
const B$ = (t, e) => t ? Kh(t).length > e : !1, N$ = "connect-ui";
let Ol, zb, _r = !1, Rf = !1;
const to = (t, e = "") => () => {
}, M$ = (t, e) => () => {
}, _$ = "{visibility:hidden}.hydrated{visibility:inherit}", _g = {}, P$ = "http://www.w3.org/2000/svg", H$ = "http://www.w3.org/1999/xhtml", U$ = (t) => t != null, Jh = (t) => (t = typeof t, t === "object" || t === "function");
function Gb(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const ge = (t, e, ...n) => {
  let r = null, o = !1, s = !1;
  const i = [], c = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((o = typeof t != "function" && !Jh(r)) && (r = String(r)), o && s ? i[i.length - 1].$text$ += r : i.push(o ? zf(null, r) : r), s = o);
  };
  if (c(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const a = zf(t, null);
  return a.$attrs$ = e, i.length > 0 && (a.$children$ = i), a;
}, zf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, O$ = {}, D$ = (t) => t && t.$tag$ === O$, F$ = (t, e) => t != null && !Jh(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, j$ = (t) => Ka(t).$hostElement$, R$ = (t, e, n) => {
  const r = ir.ce(e, n);
  return t.dispatchEvent(r), r;
}, Pg = /* @__PURE__ */ new WeakMap(), z$ = (t, e, n) => {
  let r = su.get(t);
  l8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, su.set(t, r);
}, G$ = (t, e, n, r) => {
  var o;
  let s = Vb(e);
  const i = su.get(s);
  if (t = t.nodeType === 11 ? t : Cs, i)
    if (typeof i == "string") {
      t = t.head || t;
      let c = Pg.get(t), a;
      if (c || Pg.set(t, c = /* @__PURE__ */ new Set()), !c.has(s)) {
        {
          a = Cs.createElement("style"), a.innerHTML = i;
          const d = (o = ir.$nonce$) !== null && o !== void 0 ? o : Gb(Cs);
          d != null && a.setAttribute("nonce", d), t.insertBefore(a, t.querySelector("link"));
        }
        c && c.add(s);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return s;
}, V$ = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, o = to("attachStyles", e.$tagName$), s = G$(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = s, n.classList.add(s + "-h")), o();
}, Vb = (t, e) => "sc-" + t.$tagName$, Hg = (t, e, n, r, o, s) => {
  if (n !== r) {
    let i = Og(t, e), c = e.toLowerCase();
    if (e === "class") {
      const a = t.classList, d = Ug(n), f = Ug(r);
      a.remove(...d.filter((u) => u && !f.includes(u))), a.add(...f.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Og(Fu, c) ? e = c.slice(2) : e = c[2] + e.slice(3), n && ir.rel(t, e, n, !1), r && ir.ael(t, e, r, !1);
    else {
      const a = Jh(r);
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
}, X$ = /\s/, Ug = (t) => t ? t.split(X$) : [], Xb = (t, e, n, r) => {
  const o = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, s = t && t.$attrs$ || _g, i = e.$attrs$ || _g;
  for (r in s)
    r in i || Hg(o, r, s[r], void 0, n, e.$flags$);
  for (r in i)
    Hg(o, r, s[r], i[r], n, e.$flags$);
}, Qh = (t, e, n, r) => {
  const o = e.$children$[n];
  let s = 0, i, c;
  if (o.$text$ !== null)
    i = o.$elm$ = Cs.createTextNode(o.$text$);
  else {
    if (_r || (_r = o.$tag$ === "svg"), i = o.$elm$ = Cs.createElementNS(_r ? P$ : H$, o.$tag$), _r && o.$tag$ === "foreignObject" && (_r = !1), Xb(null, o, _r), U$(Ol) && i["s-si"] !== Ol && i.classList.add(i["s-si"] = Ol), o.$children$)
      for (s = 0; s < o.$children$.length; ++s)
        c = Qh(t, o, s), c && i.appendChild(c);
    o.$tag$ === "svg" ? _r = !1 : i.tagName === "foreignObject" && (_r = !0);
  }
  return i;
}, Kb = (t, e, n, r, o, s) => {
  let i = t, c;
  for (i.shadowRoot && i.tagName === zb && (i = i.shadowRoot); o <= s; ++o)
    r[o] && (c = Qh(null, n, o), c && (r[o].$elm$ = c, i.insertBefore(c, e)));
}, Yb = (t, e, n, r, o) => {
  for (; e <= n; ++e)
    (r = t[e]) && (o = r.$elm$, o.remove());
}, K$ = (t, e, n, r) => {
  let o = 0, s = 0, i = e.length - 1, c = e[0], a = e[i], d = r.length - 1, f = r[0], u = r[d], w;
  for (; o <= i && s <= d; )
    c == null ? c = e[++o] : a == null ? a = e[--i] : f == null ? f = r[++s] : u == null ? u = r[--d] : bl(c, f) ? (hc(c, f), c = e[++o], f = r[++s]) : bl(a, u) ? (hc(a, u), a = e[--i], u = r[--d]) : bl(c, u) ? (hc(c, u), t.insertBefore(c.$elm$, a.$elm$.nextSibling), c = e[++o], u = r[--d]) : bl(a, f) ? (hc(a, f), t.insertBefore(a.$elm$, c.$elm$), a = e[--i], f = r[++s]) : (w = Qh(e && e[s], n, s), f = r[++s], w && c.$elm$.parentNode.insertBefore(w, c.$elm$));
  o > i ? Kb(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, s, d) : s > d && Yb(e, o, i);
}, bl = (t, e) => t.$tag$ === e.$tag$, hc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, o = e.$children$, s = e.$tag$, i = e.$text$;
  i === null ? (_r = s === "svg" ? !0 : s === "foreignObject" ? !1 : _r, Xb(t, e, _r), r !== null && o !== null ? K$(n, r, e, o) : o !== null ? (t.$text$ !== null && (n.textContent = ""), Kb(n, null, e, o, 0, o.length - 1)) : r !== null && Yb(r, 0, r.length - 1), _r && s === "svg" && (_r = !1)) : t.$text$ !== i && (n.data = i);
}, Y$ = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || zf(null, null), o = D$(e) ? e : ge(null, null, e);
  zb = n.tagName, o.$tag$ = null, o.$flags$ |= 4, t.$vnode$ = o, o.$elm$ = r.$elm$ = n.shadowRoot || n, Ol = n["s-sc"], hc(r, o);
}, qb = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, tp = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return qb(t, t.$ancestorComponent$), d8(() => q$(t, e));
}, q$ = (t, e) => {
  const n = to("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let o;
  return n(), Q$(o, () => W$(t, r, e));
}, W$ = async (t, e, n) => {
  const r = t.$hostElement$, o = to("update", t.$cmpMeta$.$tagName$), s = r["s-rc"];
  n && V$(t);
  const i = to("render", t.$cmpMeta$.$tagName$);
  Z$(t, e), s && (s.map((c) => c()), r["s-rc"] = void 0), i(), o();
  {
    const c = r["s-p"], a = () => J$(t);
    c.length === 0 ? a() : (Promise.all(c).then(a), t.$flags$ |= 4, c.length = 0);
  }
}, Z$ = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, Y$(t, e);
  } catch (r) {
    Bc(r, t.$hostElement$);
  }
  return null;
}, J$ = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = to("postUpdate", e), o = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, Zb(n), r(), t.$onReadyResolve$(n), o || Wb()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && np(() => tp(t, !1)), t.$flags$ &= -517;
}, Wb = (t) => {
  Zb(Cs.documentElement), np(() => R$(Fu, "appload", { detail: { namespace: N$ } }));
}, Q$ = (t, e) => t && t.then ? t.then(e) : e(), Zb = (t) => t.classList.add("hydrated"), t8 = (t, e) => Ka(t).$instanceValues$.get(e), e8 = (t, e, n, r) => {
  const o = Ka(t), s = o.$instanceValues$.get(e), i = o.$flags$, c = o.$lazyInstance$;
  n = F$(n, r.$members$[e][0]);
  const a = Number.isNaN(s) && Number.isNaN(n), d = n !== s && !a;
  (!(i & 8) || s === void 0) && d && (o.$instanceValues$.set(e, n), c && (i & 18) === 2 && tp(o, !1));
}, Jb = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), o = t.prototype;
    if (r.map(([s, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(o, s, {
        get() {
          return t8(this, s);
        },
        set(c) {
          e8(this, s, c, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const s = /* @__PURE__ */ new Map();
      o.attributeChangedCallback = function(i, c, a) {
        ir.jmp(() => {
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
}, n8 = async (t, e, n, r, o) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, o = c8(n), o.then) {
        const a = M$();
        o = await o, a();
      }
      o.isProxied || (Jb(
        o,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), o.isProxied = !0);
      const c = to("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new o(e);
      } catch (a) {
        Bc(a);
      }
      e.$flags$ &= -9, c();
    }
    if (o.style) {
      let c = o.style;
      const a = Vb(n);
      if (!su.has(a)) {
        const d = to("registerStyles", n.$tagName$);
        z$(a, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const s = e.$ancestorComponent$, i = () => tp(e, !0);
  s && s["s-rc"] ? s["s-rc"].push(i) : i();
}, r8 = (t) => {
  if (!(ir.$flags$ & 1)) {
    const e = Ka(t), n = e.$cmpMeta$, r = to("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let o = t;
        for (; o = o.parentNode || o.host; )
          if (o["s-p"]) {
            qb(e, e.$ancestorComponent$ = o);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([o, [s]]) => {
        if (s & 31 && t.hasOwnProperty(o)) {
          const i = t[o];
          delete t[o], t[o] = i;
        }
      }), n8(t, e, n);
    }
    r();
  }
}, s8 = (t) => {
  ir.$flags$ & 1 || Ka(t);
}, o8 = (t, e = {}) => {
  var n;
  const r = to(), o = [], s = e.exclude || [], i = Fu.customElements, c = Cs.head, a = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ Cs.createElement("style"), f = [];
  let u, w = !0;
  Object.assign(ir, e), ir.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Cs.baseURI).href, t.map((y) => {
    y[1].map((v) => {
      const g = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      g.$members$ = v[2];
      const A = g.$tagName$, O = class extends HTMLElement {
        // StencilLazyHost
        constructor(D) {
          super(D), D = this, a8(D, g), g.$flags$ & 1 && D.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), w ? f.push(this) : ir.jmp(() => r8(this));
        }
        disconnectedCallback() {
          ir.jmp(() => s8(this));
        }
        componentOnReady() {
          return Ka(this).$onReadyPromise$;
        }
      };
      g.$lazyBundleId$ = y[0], !s.includes(A) && !i.get(A) && (o.push(A), i.define(A, Jb(
        O,
        g,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = o + _$, d.setAttribute("data-styles", "");
    const y = (n = ir.$nonce$) !== null && n !== void 0 ? n : Gb(Cs);
    y != null && d.setAttribute("nonce", y), c.insertBefore(d, a ? a.nextSibling : c.firstChild);
  }
  w = !1, f.length ? f.map((y) => y.connectedCallback()) : ir.jmp(() => u = setTimeout(Wb, 30)), r();
}, ep = /* @__PURE__ */ new WeakMap(), Ka = (t) => ep.get(t), i8 = (t, e) => ep.set(e.$lazyInstance$ = t, e), a8 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], ep.set(t, n);
}, Og = (t, e) => e in t, Bc = (t, e) => (0, console.error)(t, e), kd = /* @__PURE__ */ new Map(), c8 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), o = t.$lazyBundleId$, s = kd.get(o);
  if (s)
    return s[r];
  {
    const i = (c) => (kd.set(o, c), c[r]);
    switch (o) {
      case "connect-modal":
        return Promise.resolve().then(() => H7).then(i, Bc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${o}.entry.js`
  ).then((i) => (kd.set(o, i), i[r]), Bc);
}, su = /* @__PURE__ */ new Map(), Fu = typeof window < "u" ? window : {}, Cs = Fu.document || { head: {} }, ir = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, Qb = (t) => Promise.resolve(t), l8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Dg = [], t1 = [], u8 = (t, e) => (n) => {
  t.push(n), Rf || (Rf = !0, ir.$flags$ & 4 ? np(Gf) : ir.raf(Gf));
}, Fg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Bc(n);
    }
  t.length = 0;
}, Gf = () => {
  Fg(Dg), Fg(t1), (Rf = Dg.length > 0) && ir.raf(Gf);
}, np = (t) => Qb().then(t), d8 = /* @__PURE__ */ u8(t1), f8 = () => Qb(), h8 = (t, e) => typeof window > "u" ? Promise.resolve() : f8().then(() => o8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var p8 = Object.defineProperty, g8 = Object.defineProperties, y8 = Object.getOwnPropertyDescriptors, ou = Object.getOwnPropertySymbols, e1 = Object.prototype.hasOwnProperty, n1 = Object.prototype.propertyIsEnumerable, jg = (t, e, n) => e in t ? p8(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, yr = (t, e) => {
  for (var n in e || (e = {})) e1.call(e, n) && jg(t, n, e[n]);
  if (ou) for (var n of ou(e)) n1.call(e, n) && jg(t, n, e[n]);
  return t;
}, Rr = (t, e) => g8(t, y8(e)), rp = (t, e) => {
  var n = {};
  for (var r in t) e1.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && ou) for (var r of ou(t)) e.indexOf(r) < 0 && n1.call(t, r) && (n[r] = t[r]);
  return n;
};
function sp() {
  return Mu(Qs()) || window.StacksProvider || window.BlockstackProvider;
}
function ju(t) {
  return t ? typeof t == "string" ? Pi.fromName(t) : "version" in t ? t : "url" in t ? new wf({ url: t.url }) : t.transactionVersion === Ui.Mainnet ? new wf({ url: t.client.baseUrl }) : new mf({ url: t.client.baseUrl }) : new mf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var w8 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(w8 || {}), m8 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(m8 || {}), op = (t) => {
  let e = t;
  if (!e) {
    let n = new Sw(["store_write"], document.location.href);
    e = new yf({ appConfig: n });
  }
  return e;
};
function ip(t) {
  try {
    return op(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var ap = (t) => {
  let e = op(t).loadUserData().appPrivateKey, n = Jn.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function b8(t) {
  var e;
  let { stxAddress: n, userSession: r, network: o } = t;
  if (n) return n;
  if (!r || !o) return;
  let s = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Hi.Mainnet]: "mainnet", [Hi.Testnet]: "testnet" }, c = ju(o);
  return s == null ? void 0 : s[i[c.chainId]];
}
function x8(t) {
  let e = ju(t.network), n = op(t.userSession), r = Rr(yr({}, t), { network: e, userSession: n });
  return yr({ stxAddress: b8(r) }, r);
}
async function r1(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(Bb) : n = n.map((r) => Qt(jb(r)))), new Jn.TokenSigner("ES256k", e).signAsync(Rr(yr({}, t), { postConditions: n }));
}
function s1(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(Bb) : e = e.map((n) => Qt(jb(n)))), Jn.createUnsecuredToken(Rr(yr({}, t), { postConditions: e }));
}
var S8 = async ({ token: t, options: e }, n) => {
  var r, o, s;
  try {
    let i = await n.transactionRequest(t), { txRaw: c } = i, a = Fe(c.replace(/^0x/, "")), d = hE(a);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, Rr(yr({}, i), { stacksTransaction: d }));
      return;
    }
    (o = e.onFinish) == null || o.call(e, Rr(yr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (s = e.onCancel) == null || s.call(e);
  }
}, v8 = async (t) => {
  let e = t, { functionArgs: n, appDetails: r, userSession: o } = e, s = rp(e, ["functionArgs", "appDetails", "userSession"]), i = n.map((a) => typeof a == "string" ? a : typeof a.type == "string" ? Nf(a) : Qt(si(a)));
  if (ip(o)) {
    let { privateKey: a, publicKey: d } = ap(o), f = Rr(yr({}, s), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (f.appDetails = r), r1(f, a);
  }
  let c = Rr(yr({}, s), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), s1(c);
}, k8 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: o } = e, s = rp(e, ["amount", "appDetails", "userSession"]);
  if (ip(o)) {
    let { privateKey: c, publicKey: a } = ap(o), d = Rr(yr({}, s), { amount: n.toString(10), publicKey: a, txType: "token_transfer" });
    return r && (d.appDetails = r), r1(d, c);
  }
  let i = Rr(yr({}, s), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), s1(i);
};
async function o1(t, e, n) {
  let r = await e(Rr(yr(yr({}, x8(t)), t), { network: ju(t.network) }));
  return S8({ token: r, options: t }, n);
}
function A8(t, e = sp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return o1(t, v8, e);
}
function E8(t, e = sp()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return o1(t, k8, e);
}
function i1(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? Rr(yr({}, t), { message: Nf(e), domain: Nf(n) }) : Rr(yr({}, t), { message: Qt(si(e)), domain: Qt(si(n)) });
}
async function $8(t, e) {
  return new Jn.TokenSigner("ES256k", e).signAsync(i1(t));
}
async function I8(t) {
  let e = t, { userSession: n } = e, r = rp(e, ["userSession"]);
  if (ip(n)) {
    let { privateKey: o, publicKey: s } = ap(n), i = Rr(yr({}, r), { publicKey: s });
    return $8(i, o);
  }
  return Jn.createUnsecuredToken(i1(t));
}
var L8 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(L8 || {}), a1 = "asigna-stx", Rg = (t, e) => new Promise((n) => {
  function r(o) {
    o.data.source === a1 && o.data[e] && (n(o.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(T8(t, e), "*");
}), C8 = { authenticationRequest: async (t) => Rg(t, "authenticationRequest"), transactionRequest: async (t) => Rg(t, "transactionRequest") }, T8 = (t, e) => ({ source: a1, [e]: t }), B8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = C8);
};
B8();
var N8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function c1(t, e = !0) {
  return function(n, r) {
    var o;
    if (r) return t(n, r);
    let s = Qs(), i = sp();
    if (s && i) return t(n, i);
    if (typeof window > "u") return;
    h8();
    let c = (o = n == null ? void 0 : n.defaultProviders) != null ? o : N8, a = EA(c), d = document.createElement("connect-modal");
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
var xl = c1(E8), zg = c1(A8);
function oi(t, e, n) {
  return cp(cr(t, e), n);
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
      r = r.padStart(r.length + r.length % 2, "0"), n = pn(r);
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
      const r = P8(BigInt(`0x${Ce(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Ce(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Gg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function zc(t, e = 8) {
  return (typeof t == "bigint" ? t : cr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Ru(t) {
  return parseInt(t, 16);
}
function cp(t, e = 16) {
  const n = zc(t, e);
  return pn(n);
}
function M8(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function _8(t, e) {
  return t & BigInt(1) << e;
}
function P8(t, e) {
  return _8(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const H8 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ce(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += H8[n];
  return e;
}
function pn(t) {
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
function Ya(t) {
  return new TextEncoder().encode(t);
}
function lp(t) {
  return new TextDecoder().decode(t);
}
function l1(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function U8(t) {
  return String.fromCharCode.apply(null, t);
}
function O8(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Vg(t) {
  if (t.some(O8))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function zu(...t) {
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
function Bn(t) {
  return zu(...t.map((e) => typeof e == "number" ? Vg([e]) : e instanceof Array ? Vg(e) : e));
}
var Xg;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Xg || (Xg = {}));
var Kg;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Kg || (Kg = {}));
var Yg;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Yg || (Yg = {}));
const u1 = 33, Ad = 32;
function D8(t) {
  if (t.length < Ad * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + Ad * 2), r = t.slice(2 + Ad * 2);
  return {
    recoveryId: Ru(e),
    r: n,
    s: r
  };
}
function F8(t) {
  const e = typeof t == "string" ? pn(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function j8(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function R8(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function z8(t, e) {
  return t[e];
}
function G8(t, e, n = 0) {
  return t[n] = e, t;
}
function V8(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Di(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Vf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Vf || (Vf = {}));
const X8 = Vf.Mainnet, K8 = 128, Y8 = 128, d1 = 16, Ii = 32, Xf = 80, Gu = 65, q8 = 32, W8 = 64, iu = 34;
var Gt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Gt || (Gt = {}));
var $e;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})($e || ($e = {}));
var Kf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Kf || (Kf = {}));
var vr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(vr || (vr = {}));
const Dl = ["onChainOnly", "offChainOnly", "any"], qg = {
  [Dl[0]]: vr.OnChainOnly,
  [Dl[1]]: vr.OffChainOnly,
  [Dl[2]]: vr.Any,
  [vr.OnChainOnly]: vr.OnChainOnly,
  [vr.OffChainOnly]: vr.OffChainOnly,
  [vr.Any]: vr.Any
};
function Z8(t) {
  if (t in qg)
    return qg[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Dl.join(", ")}`);
}
var au;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(au || (au = {}));
au.Mainnet;
var ii;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(ii || (ii = {}));
var ur;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(ur || (ur = {}));
var En;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(En || (En = {}));
var rn;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(rn || (rn = {}));
var cu;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(cu || (cu = {}));
var xn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(xn || (xn = {}));
var Oa;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Oa || (Oa = {}));
var Yf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Yf || (Yf = {}));
var Fi;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Fi || (Fi = {}));
var Wg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Wg || (Wg = {}));
var Zg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Zg || (Zg = {}));
function qf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function J8(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function f1(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Q8(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  qf(t.outputLen), qf(t.blockLen);
}
function t5(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function e5(t, e) {
  f1(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ki = {
  number: qf,
  bool: J8,
  bytes: f1,
  hash: Q8,
  exists: t5,
  output: e5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ed = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ks = (t, e) => t << 32 - e | t >>> e, n5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!n5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function r5(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function up(t) {
  if (typeof t == "string" && (t = r5(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let h1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function qi(t) {
  const e = (r) => t().update(up(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function s5(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
class dp extends h1 {
  constructor(e, n, r, o) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Ed(this.buffer);
  }
  update(e) {
    ki.exists(this);
    const { view: n, buffer: r, blockLen: o } = this;
    e = up(e);
    const s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Ed(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ki.exists(this), ki.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    s5(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Ed(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const o5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), p1 = Uint8Array.from({ length: 16 }, (t, e) => e), i5 = p1.map((t) => (9 * t + 5) % 16);
let fp = [p1], hp = [i5];
for (let t = 0; t < 4; t++)
  for (let e of [fp, hp])
    e.push(e[t].map((n) => o5[n]));
const g1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), a5 = fp.map((t, e) => t.map((n) => g1[e][n])), c5 = hp.map((t, e) => t.map((n) => g1[e][n])), l5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), u5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Sl = (t, e) => t << e | t >>> 32 - e;
function Jg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const vl = new Uint32Array(16);
class d5 extends dp {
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
    for (let y = 0; y < 16; y++, n += 4)
      vl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, o = r, s = this.h1 | 0, i = s, c = this.h2 | 0, a = c, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, g = l5[y], A = u5[y], O = fp[y], D = hp[y], k = a5[y], L = c5[y];
      for (let N = 0; N < 16; N++) {
        const Z = Sl(r + Jg(y, s, c, d) + vl[O[N]] + g, k[N]) + u | 0;
        r = u, u = d, d = Sl(c, 10) | 0, c = s, s = Z;
      }
      for (let N = 0; N < 16; N++) {
        const Z = Sl(o + Jg(v, i, a, f) + vl[D[N]] + A, L[N]) + w | 0;
        o = w, w = f, f = Sl(a, 10) | 0, a = i, i = Z;
      }
    }
    this.set(this.h1 + c + f | 0, this.h2 + d + w | 0, this.h3 + u + o | 0, this.h4 + r + i | 0, this.h0 + s + a | 0);
  }
  roundClean() {
    vl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const f5 = qi(() => new d5()), h5 = (t, e, n) => t & e ^ ~t & n, p5 = (t, e, n) => t & e ^ t & n ^ e & n, g5 = new Uint32Array([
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
]), Fo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), jo = new Uint32Array(64);
let y1 = class extends dp {
  constructor() {
    super(64, 32, 8, !1), this.A = Fo[0] | 0, this.B = Fo[1] | 0, this.C = Fo[2] | 0, this.D = Fo[3] | 0, this.E = Fo[4] | 0, this.F = Fo[5] | 0, this.G = Fo[6] | 0, this.H = Fo[7] | 0;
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
      jo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = jo[u - 15], y = jo[u - 2], v = ks(w, 7) ^ ks(w, 18) ^ w >>> 3, g = ks(y, 17) ^ ks(y, 19) ^ y >>> 10;
      jo[u] = g + jo[u - 7] + v + jo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ks(c, 6) ^ ks(c, 11) ^ ks(c, 25), y = f + w + h5(c, a, d) + g5[u] + jo[u] | 0, g = (ks(r, 2) ^ ks(r, 13) ^ ks(r, 22)) + p5(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    jo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class y5 extends y1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const pp = qi(() => new y1());
qi(() => new y5());
const kl = BigInt(2 ** 32 - 1), Wf = BigInt(32);
function w1(t, e = !1) {
  return e ? { h: Number(t & kl), l: Number(t >> Wf & kl) } : { h: Number(t >> Wf & kl) | 0, l: Number(t & kl) | 0 };
}
function w5(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let o = 0; o < t.length; o++) {
    const { h: s, l: i } = w1(t[o], e);
    [n[o], r[o]] = [s, i];
  }
  return [n, r];
}
const m5 = (t, e) => BigInt(t >>> 0) << Wf | BigInt(e >>> 0), b5 = (t, e, n) => t >>> n, x5 = (t, e, n) => t << 32 - n | e >>> n, S5 = (t, e, n) => t >>> n | e << 32 - n, v5 = (t, e, n) => t << 32 - n | e >>> n, k5 = (t, e, n) => t << 64 - n | e >>> n - 32, A5 = (t, e, n) => t >>> n - 32 | e << 64 - n, E5 = (t, e) => e, $5 = (t, e) => t, I5 = (t, e, n) => t << n | e >>> 32 - n, L5 = (t, e, n) => e << n | t >>> 32 - n, C5 = (t, e, n) => e << n - 32 | t >>> 64 - n, T5 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function B5(t, e, n, r) {
  const o = (e >>> 0) + (r >>> 0);
  return { h: t + n + (o / 2 ** 32 | 0) | 0, l: o | 0 };
}
const N5 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), M5 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, _5 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), P5 = (t, e, n, r, o) => e + n + r + o + (t / 2 ** 32 | 0) | 0, H5 = (t, e, n, r, o) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (o >>> 0), U5 = (t, e, n, r, o, s) => e + n + r + o + s + (t / 2 ** 32 | 0) | 0, Se = {
  fromBig: w1,
  split: w5,
  toBig: m5,
  shrSH: b5,
  shrSL: x5,
  rotrSH: S5,
  rotrSL: v5,
  rotrBH: k5,
  rotrBL: A5,
  rotr32H: E5,
  rotr32L: $5,
  rotlSH: I5,
  rotlSL: L5,
  rotlBH: C5,
  rotlBL: T5,
  add: B5,
  add3L: N5,
  add3H: M5,
  add4L: _5,
  add4H: P5,
  add5H: U5,
  add5L: H5
}, [O5, D5] = Se.split([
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
].map((t) => BigInt(t))), Ro = new Uint32Array(80), zo = new Uint32Array(80);
class Vu extends dp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: o, Ch: s, Cl: i, Dh: c, Dl: a, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: g, Hl: A } = this;
    return [e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A];
  }
  // prettier-ignore
  set(e, n, r, o, s, i, c, a, d, f, u, w, y, v, g, A) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = o | 0, this.Ch = s | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = a | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = g | 0, this.Hl = A | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Ro[k] = e.getUint32(n), zo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Ro[k - 15] | 0, N = zo[k - 15] | 0, Z = Se.rotrSH(L, N, 1) ^ Se.rotrSH(L, N, 8) ^ Se.shrSH(L, N, 7), et = Se.rotrSL(L, N, 1) ^ Se.rotrSL(L, N, 8) ^ Se.shrSL(L, N, 7), Q = Ro[k - 2] | 0, z = zo[k - 2] | 0, b = Se.rotrSH(Q, z, 19) ^ Se.rotrBH(Q, z, 61) ^ Se.shrSH(Q, z, 6), C = Se.rotrSL(Q, z, 19) ^ Se.rotrBL(Q, z, 61) ^ Se.shrSL(Q, z, 6), X = Se.add4L(et, C, zo[k - 7], zo[k - 16]), U = Se.add4H(X, Z, b, Ro[k - 7], Ro[k - 16]);
      Ro[k] = U | 0, zo[k] = X | 0;
    }
    let { Ah: r, Al: o, Bh: s, Bl: i, Ch: c, Cl: a, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: g, Gl: A, Hh: O, Hl: D } = this;
    for (let k = 0; k < 80; k++) {
      const L = Se.rotrSH(u, w, 14) ^ Se.rotrSH(u, w, 18) ^ Se.rotrBH(u, w, 41), N = Se.rotrSL(u, w, 14) ^ Se.rotrSL(u, w, 18) ^ Se.rotrBL(u, w, 41), Z = u & y ^ ~u & g, et = w & v ^ ~w & A, Q = Se.add5L(D, N, et, D5[k], zo[k]), z = Se.add5H(Q, O, L, Z, O5[k], Ro[k]), b = Q | 0, C = Se.rotrSH(r, o, 28) ^ Se.rotrBH(r, o, 34) ^ Se.rotrBH(r, o, 39), X = Se.rotrSL(r, o, 28) ^ Se.rotrBL(r, o, 34) ^ Se.rotrBL(r, o, 39), U = r & s ^ r & c ^ s & c, rt = o & i ^ o & a ^ i & a;
      O = g | 0, D = A | 0, g = y | 0, A = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = Se.add(d | 0, f | 0, z | 0, b | 0), d = c | 0, f = a | 0, c = s | 0, a = i | 0, s = r | 0, i = o | 0;
      const J = Se.add3L(b, X, rt);
      r = Se.add3H(J, z, C, U), o = J | 0;
    }
    ({ h: r, l: o } = Se.add(this.Ah | 0, this.Al | 0, r | 0, o | 0)), { h: s, l: i } = Se.add(this.Bh | 0, this.Bl | 0, s | 0, i | 0), { h: c, l: a } = Se.add(this.Ch | 0, this.Cl | 0, c | 0, a | 0), { h: d, l: f } = Se.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = Se.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = Se.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: g, l: A } = Se.add(this.Gh | 0, this.Gl | 0, g | 0, A | 0), { h: O, l: D } = Se.add(this.Hh | 0, this.Hl | 0, O | 0, D | 0), this.set(r, o, s, i, c, a, d, f, u, w, y, v, g, A, O, D);
  }
  roundClean() {
    Ro.fill(0), zo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class F5 extends Vu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class j5 extends Vu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class R5 extends Vu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
qi(() => new Vu());
qi(() => new F5());
const z5 = qi(() => new j5());
qi(() => new R5());
function m1(t) {
  if (pn(t).byteLength != Gu)
    throw Error("Invalid signature");
  return {
    type: Gt.MessageSignature,
    data: t
  };
}
function pc(t, e) {
  return { type: Gt.Address, version: t, hash160: e };
}
function ba(t) {
  return Xi.c32address(t.version, t.hash160);
}
function ai(t, e, n) {
  const r = e || 1, o = n || K8;
  if (O1(t, o))
    throw new Error(`String length exceeds maximum bytes ${o}`);
  return {
    type: Gt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: o
  };
}
function Gc(t) {
  const e = Xi.c32addressDecode(t);
  return {
    type: Gt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function G5(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return V5(e, n);
  } else
    return b1(t);
}
function V5(t, e) {
  const n = Gc(t), r = ai(e);
  return {
    type: Gt.Principal,
    prefix: Fi.Contract,
    address: n,
    contractName: r
  };
}
function b1(t) {
  const e = Gc(t);
  return {
    type: Gt.Principal,
    prefix: Fi.Standard,
    address: e
  };
}
var xt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(xt || (xt = {}));
function X5(t) {
  if (t.type === xt.PrincipalStandard)
    return ba(t.address);
  if (t.type === xt.PrincipalContract)
    return `${ba(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function x1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return Y5(e, n);
  } else
    return S1(t);
}
function S1(t) {
  const e = Gc(t);
  return { type: xt.PrincipalStandard, address: e };
}
function K5(t) {
  return { type: xt.PrincipalStandard, address: t };
}
function Y5(t, e) {
  const n = Gc(t), r = ai(e);
  return v1(n, r);
}
function v1(t, e) {
  if (Ya(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: xt.PrincipalContract, address: t, contractName: e };
}
function $d(t, e = !1) {
  switch (t.type) {
    case xt.BoolTrue:
      return !0;
    case xt.BoolFalse:
      return !1;
    case xt.Int:
    case xt.UInt:
      return e ? t.value.toString() : t.value;
    case xt.Buffer:
      return `0x${Ce(t.buffer)}`;
    case xt.OptionalNone:
      return null;
    case xt.OptionalSome:
      return Ur(t.value);
    case xt.ResponseErr:
      return Ur(t.value);
    case xt.ResponseOk:
      return Ur(t.value);
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return X5(t);
    case xt.List:
      return t.list.map((r) => Ur(r));
    case xt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = Ur(t.data[r]);
      }), n;
    case xt.StringASCII:
      return t.data;
    case xt.StringUTF8:
      return t.data;
  }
}
function Ur(t) {
  switch (t.type) {
    case xt.ResponseErr:
      return { type: qo(t), value: $d(t, !0), success: !1 };
    case xt.ResponseOk:
      return { type: qo(t), value: $d(t, !0), success: !0 };
    default:
      return { type: qo(t), value: $d(t, !0) };
  }
}
function qo(t) {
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
      return `(optional ${qo(t.value)})`;
    case xt.ResponseErr:
      return `(response UnknownType ${qo(t.value)})`;
    case xt.ResponseOk:
      return `(response ${qo(t.value)} UnknownType)`;
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return "principal";
    case xt.List:
      return `(list ${t.list.length} ${t.list.length ? qo(t.list[0]) : "UnknownType"})`;
    case xt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${qo(t.data[e])})`).join(" ")})`;
    case xt.StringASCII:
      return `(string-ascii ${l1(t.data).length})`;
    case xt.StringUTF8:
      return `(string-utf8 ${Ya(t.data).length})`;
  }
}
const k1 = () => ({ type: xt.BoolTrue }), A1 = () => ({ type: xt.BoolFalse }), q5 = (t) => t ? k1() : A1(), Qg = BigInt("0xffffffffffffffffffffffffffffffff"), W5 = BigInt(0), ty = BigInt("0x7fffffffffffffffffffffffffffffff"), ey = BigInt("-170141183460469231731687303715884105728"), Z5 = (t) => {
  const e = cr(t, !0);
  if (e > ty)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${ty}`);
  if (e < ey)
    throw new RangeError(`Cannot construct clarity integer form value less than ${ey}`);
  return { type: xt.Int, value: e };
}, Dn = (t) => {
  const e = cr(t, !1);
  if (e < W5)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > Qg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Qg}`);
  return { type: xt.UInt, value: e };
}, gp = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: xt.Buffer, buffer: t };
};
function E1() {
  return { type: xt.OptionalNone };
}
function $1(t) {
  return { type: xt.OptionalSome, value: t };
}
function J5(t) {
  return { type: xt.ResponseErr, value: t };
}
function Q5(t) {
  return { type: xt.ResponseOk, value: t };
}
function I1(t) {
  return { type: xt.List, list: t };
}
function Ar(t) {
  for (const e in t)
    if (!j6(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: xt.Tuple, data: t };
}
const Re = (t) => ({ type: xt.StringASCII, data: t }), t6 = (t) => ({ type: xt.StringUTF8, data: t });
class L1 extends h1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ki.hash(e);
    const r = up(n);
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
    const { oHash: n, iHash: r, finished: o, destroyed: s, blockLen: i, outputLen: c } = this;
    return e = e, e.finished = o, e.destroyed = s, e.blockLen = i, e.outputLen = c, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const C1 = (t, e, n) => new L1(t, e).update(n).digest();
C1.create = (t, e) => new L1(t, e);
$n.hmacSha256Sync = (t, ...e) => {
  const n = C1.create(pp, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Da(t) {
  return {
    type: Gt.PublicKey,
    data: pn(t)
  };
}
function e6(t, e, n = xn.Compressed) {
  const r = D8(e.data), o = new Fr(Gg(r.r), Gg(r.s)), s = Ie.fromSignature(t, o, r.recoveryId), i = n === xn.Compressed;
  return s.toHex(i);
}
function n6(t) {
  return { type: Gt.PublicKey, data: t };
}
function qa(t) {
  return !Ce(t.data).startsWith("04");
}
function lu(t) {
  return t.data.slice();
}
function r6(t) {
  const e = i6(t), n = Dc(e.data.slice(0, 32), e.compressed);
  return Da(Ce(n));
}
function s6(t) {
  const e = typeof t == "string" ? t : Ce(t), n = Ie.fromHex(e).toHex(!0);
  return Da(n);
}
function o6(t) {
  const e = typeof t == "string" ? t : Ce(t), n = Ie.fromHex(e).toHex(!1);
  return Da(n);
}
function Zf(t) {
  const e = t.readUInt8(), n = e === 4 ? W8 : q8;
  return n6(Bn([e, t.readBytes(n)]));
}
function i6(t) {
  const e = F8(t), n = e.length == u1;
  return { data: e, compressed: n };
}
function a6(t, e) {
  const [n, r] = Au(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const s = zc(r, 1) + Fr.fromHex(n).toCompactHex();
  return m1(s);
}
function c6(t) {
  return r6(t.data);
}
function l6(t, e, n) {
  return typeof t == "string" && (t = x1(t)), typeof n == "string" && (n = sy(n)), {
    type: Gt.Payload,
    payloadType: $e.TokenTransfer,
    recipient: t,
    amount: cr(e, !1),
    memo: n ?? sy("")
  };
}
function u6(t, e, n, r) {
  return typeof t == "string" && (t = Gc(t)), typeof e == "string" && (e = ai(e)), typeof n == "string" && (n = ai(n)), {
    type: Gt.Payload,
    payloadType: $e.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function ny(t, e, n) {
  return typeof t == "string" && (t = ai(t)), typeof e == "string" && (e = b6(e)), typeof n == "number" ? {
    type: Gt.Payload,
    payloadType: $e.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Gt.Payload,
    payloadType: $e.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function d6() {
  return { type: Gt.Payload, payloadType: $e.PoisonMicroblock };
}
function ry(t, e) {
  if (t.byteLength != Ii)
    throw Error(`Coinbase buffer size must be ${Ii} bytes`);
  return e != null ? {
    type: Gt.Payload,
    payloadType: $e.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Gt.Payload,
    payloadType: $e.Coinbase,
    coinbaseBytes: t
  };
}
function f6(t, e, n) {
  if (t.byteLength != Ii)
    throw Error(`Coinbase buffer size must be ${Ii} bytes`);
  if (n.byteLength != Xf)
    throw Error(`VRF proof buffer size must be ${Xf} bytes`);
  return {
    type: Gt.Payload,
    payloadType: $e.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === xt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var Jf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(Jf || (Jf = {}));
function h6(t, e, n, r, o, s, i) {
  return {
    type: Gt.Payload,
    payloadType: $e.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: o,
    cause: s,
    publicKeyHash: i
  };
}
function T1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case $e.TokenTransfer:
      e.push(kn(t.recipient)), e.push(oi(t.amount, !1, 8)), e.push(Ks(t.memo));
      break;
    case $e.ContractCall:
      e.push(Ks(t.contractAddress)), e.push(Ks(t.contractName)), e.push(Ks(t.functionName));
      const n = new Uint8Array(4);
      Di(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(kn(r));
      });
      break;
    case $e.SmartContract:
      e.push(Ks(t.contractName)), e.push(Ks(t.codeBody));
      break;
    case $e.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Ks(t.contractName)), e.push(Ks(t.codeBody));
      break;
    case $e.PoisonMicroblock:
      break;
    case $e.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case $e.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient));
      break;
    case $e.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient ? $1(t.recipient) : E1())), e.push(t.vrfProof);
      break;
    case $e.TenureChange:
      e.push(pn(t.tenureHash)), e.push(pn(t.previousTenureHash)), e.push(pn(t.burnViewHash)), e.push(pn(t.previousTenureEnd)), e.push(Di(new Uint8Array(4), t.previousTenureBlocks)), e.push(G8(new Uint8Array(1), t.cause)), e.push(pn(t.publicKeyHash));
      break;
  }
  return Bn(e);
}
function p6(t) {
  switch (t.readUInt8Enum($e, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case $e.TokenTransfer:
      const n = Jr(t), r = cr(t.readBytes(8), !1), o = N1(t);
      return l6(n, r, o);
    case $e.ContractCall:
      const s = Fa(t), i = Zr(t), c = Zr(t), a = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const L = Jr(t);
        a.push(L);
      }
      return u6(s, i, c, a);
    case $e.SmartContract:
      const f = Zr(t), u = Zr(t, 4, 1e5);
      return ny(f, u);
    case $e.VersionedSmartContract: {
      const k = t.readUInt8Enum(Kf, (Z) => {
        throw new Error(`Cannot recognize ClarityVersion: ${Z}`);
      }), L = Zr(t), N = Zr(t, 4, 1e5);
      return ny(L, N, k);
    }
    case $e.PoisonMicroblock:
      return d6();
    case $e.Coinbase: {
      const k = t.readBytes(Ii);
      return ry(k);
    }
    case $e.CoinbaseToAltRecipient: {
      const k = t.readBytes(Ii), L = Jr(t);
      return ry(k, L);
    }
    case $e.NakamotoCoinbase: {
      const k = t.readBytes(Ii), L = Jr(t), N = t.readBytes(Xf);
      return f6(k, L, N);
    }
    case $e.TenureChange:
      const w = Ce(t.readBytes(20)), y = Ce(t.readBytes(20)), v = Ce(t.readBytes(20)), g = Ce(t.readBytes(32)), A = t.readUInt32BE(), O = t.readUInt8Enum(Jf, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), D = Ce(t.readBytes(20));
      return h6(w, y, v, g, A, O, D);
  }
}
class Xu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class wi extends Xu {
  constructor(e) {
    super(e);
  }
}
class Dr extends Xu {
  constructor(e) {
    super(e);
  }
}
class uu extends Xu {
  constructor(e) {
    super(e);
  }
}
class Ai extends Xu {
  constructor(e) {
    super(e);
  }
}
var ds;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ds || (ds = {}));
function Qf(t) {
  return m1(Ce(t.readBytes(Gu)));
}
function xa(t, e) {
  return {
    pubKeyEncoding: t,
    type: Gt.TransactionAuthField,
    contents: e
  };
}
function g6(t) {
  const e = t.readUInt8Enum(ds, (n) => {
    throw new Dr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case ds.PublicKeyCompressed:
      return xa(xn.Compressed, Zf(t));
    case ds.PublicKeyUncompressed:
      return xa(xn.Uncompressed, o6(Zf(t).data));
    case ds.SignatureCompressed:
      return xa(xn.Compressed, Qf(t));
    case ds.SignatureUncompressed:
      return xa(xn.Uncompressed, Qf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function yp(t) {
  return pn(t.data);
}
function y6(t) {
  const e = [];
  switch (t.contents.type) {
    case Gt.PublicKey:
      e.push(t.pubKeyEncoding === xn.Compressed ? ds.PublicKeyCompressed : ds.PublicKeyUncompressed), e.push(lu(s6(t.contents.data)));
      break;
    case Gt.MessageSignature:
      e.push(t.pubKeyEncoding === xn.Compressed ? ds.SignatureCompressed : ds.SignatureUncompressed), e.push(yp(t.contents));
      break;
  }
  return Bn(e);
}
function Ks(t) {
  switch (t.type) {
    case Gt.Address:
      return Vc(t);
    case Gt.Principal:
      return B1(t);
    case Gt.LengthPrefixedString:
      return ja(t);
    case Gt.MemoString:
      return x6(t);
    case Gt.AssetInfo:
      return M1(t);
    case Gt.PostCondition:
      return P1(t);
    case Gt.PublicKey:
      return lu(t);
    case Gt.LengthPrefixedList:
      return bp(t);
    case Gt.Payload:
      return T1(t);
    case Gt.TransactionAuthField:
      return y6(t);
    case Gt.MessageSignature:
      return yp(t);
  }
}
function w6() {
  return {
    type: Gt.Address,
    version: cu.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function wp(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === rn.SerializeP2PKH || e === rn.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === rn.SerializeP2WPKH || e === rn.SerializeP2WSH || e === rn.SerializeP2WSHNonSequential) && !r.every(qa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case rn.SerializeP2PKH:
      return pc(t, U6(r[0].data));
    case rn.SerializeP2WPKH:
      return pc(t, O6(r[0].data));
    case rn.SerializeP2SH:
    case rn.SerializeP2SHNonSequential:
      return pc(t, D6(n, r.map(lu)));
    case rn.SerializeP2WSH:
    case rn.SerializeP2WSHNonSequential:
      return pc(t, F6(n, r.map(lu)));
  }
}
function Vc(t) {
  const e = [];
  return e.push(pn(zc(t.version, 1))), e.push(pn(t.hash160)), Bn(e);
}
function Fa(t) {
  const e = Ru(Ce(t.readBytes(1))), n = Ce(t.readBytes(20));
  return { type: Gt.Address, version: e, hash160: n };
}
function B1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Vc(t.address)), t.prefix === Fi.Contract && e.push(ja(t.contractName)), Bn(e);
}
function m6(t) {
  const e = t.readUInt8Enum(Fi, (o) => {
    throw new Dr(`Unexpected Principal payload type: ${o}`);
  }), n = Fa(t);
  if (e === Fi.Standard)
    return { type: Gt.Principal, prefix: e, address: n };
  const r = Zr(t);
  return {
    type: Gt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function ja(t) {
  const e = [], n = Ya(t.content), r = n.byteLength;
  return e.push(pn(zc(r, t.lengthPrefixBytes))), e.push(n), Bn(e);
}
function Zr(t, e, n) {
  e = e || 1;
  const r = Ru(Ce(t.readBytes(e))), o = lp(t.readBytes(r));
  return ai(o, e, n ?? 128);
}
function b6(t) {
  return ai(t, 4, 1e5);
}
function sy(t) {
  if (t && O1(t, iu))
    throw new Error(`Memo exceeds maximum length of ${iu} bytes`);
  return { type: Gt.MemoString, content: t };
}
function x6(t) {
  const e = [], n = Ya(t.content), r = H6(Ce(n), iu * 2);
  return e.push(pn(r)), Bn(e);
}
function N1(t) {
  let e = lp(t.readBytes(iu));
  return e = e.replace(/\u0000*$/, ""), { type: Gt.MemoString, content: e };
}
function M1(t) {
  const e = [];
  return e.push(Vc(t.address)), e.push(ja(t.contractName)), e.push(ja(t.assetName)), Bn(e);
}
function th(t) {
  return {
    type: Gt.AssetInfo,
    address: Fa(t),
    contractName: Zr(t),
    assetName: Zr(t)
  };
}
function mp(t, e) {
  return {
    type: Gt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function bp(t) {
  const e = t.values, n = [];
  n.push(pn(zc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Ks(r));
  return Bn(n);
}
function _1(t, e, n) {
  const r = Ru(Ce(t.readBytes(4))), o = [];
  for (let s = 0; s < r; s++)
    switch (e) {
      case Gt.Address:
        o.push(Fa(t));
        break;
      case Gt.LengthPrefixedString:
        o.push(Zr(t));
        break;
      case Gt.MemoString:
        o.push(N1(t));
        break;
      case Gt.AssetInfo:
        o.push(th(t));
        break;
      case Gt.PostCondition:
        o.push(S6(t));
        break;
      case Gt.PublicKey:
        o.push(Zf(t));
        break;
      case Gt.TransactionAuthField:
        o.push(g6(t));
        break;
    }
  return mp(o, n);
}
function P1(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(B1(t.principal)), (t.conditionType === ur.Fungible || t.conditionType === ur.NonFungible) && e.push(M1(t.assetInfo)), t.conditionType === ur.NonFungible && e.push(kn(t.assetName)), e.push(t.conditionCode), t.conditionType === ur.STX || t.conditionType === ur.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new wi("The post-condition amount may not be larger than 8 bytes");
    e.push(oi(t.amount, !1, 8));
  }
  return Bn(e);
}
function S6(t) {
  const e = t.readUInt8Enum(ur, (i) => {
    throw new Dr(`Could not read ${i} as PostConditionType`);
  }), n = m6(t);
  let r, o, s;
  switch (e) {
    case ur.STX:
      return r = t.readUInt8Enum(Oa, (c) => {
        throw new Dr(`Could not read ${c} as FungibleConditionCode`);
      }), s = BigInt(`0x${Ce(t.readBytes(8))}`), {
        type: Gt.PostCondition,
        conditionType: ur.STX,
        principal: n,
        conditionCode: r,
        amount: s
      };
    case ur.Fungible:
      return o = th(t), r = t.readUInt8Enum(Oa, (c) => {
        throw new Dr(`Could not read ${c} as FungibleConditionCode`);
      }), s = BigInt(`0x${Ce(t.readBytes(8))}`), {
        type: Gt.PostCondition,
        conditionType: ur.Fungible,
        principal: n,
        conditionCode: r,
        amount: s,
        assetInfo: o
      };
    case ur.NonFungible:
      o = th(t);
      const i = Jr(t);
      return r = t.readUInt8Enum(Yf, (c) => {
        throw new Dr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Gt.PostCondition,
        conditionType: ur.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: o,
        assetName: i
      };
  }
}
function _s(t, e) {
  return Bn([t, e]);
}
function v6(t) {
  return new Uint8Array([t.type]);
}
function k6(t) {
  return t.type === xt.OptionalNone ? new Uint8Array([t.type]) : _s(t.type, kn(t.value));
}
function A6(t) {
  const e = new Uint8Array(4);
  return Di(e, t.buffer.length, 0), _s(t.type, zu(e, t.buffer));
}
function E6(t) {
  const e = cp(M8(t.value, BigInt(Y8)), d1);
  return _s(t.type, e);
}
function $6(t) {
  const e = cp(t.value, d1);
  return _s(t.type, e);
}
function I6(t) {
  return _s(t.type, Vc(t.address));
}
function L6(t) {
  return _s(t.type, zu(Vc(t.address), ja(t.contractName)));
}
function C6(t) {
  return _s(t.type, kn(t.value));
}
function T6(t) {
  const e = [], n = new Uint8Array(4);
  Di(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const o = kn(r);
    e.push(o);
  }
  return _s(t.type, Bn(e));
}
function B6(t) {
  const e = [], n = new Uint8Array(4);
  Di(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((o, s) => o.localeCompare(s));
  for (const o of r) {
    const s = ai(o);
    e.push(ja(s));
    const i = kn(t.data[o]);
    e.push(i);
  }
  return _s(t.type, Bn(e));
}
function H1(t, e) {
  const n = [], r = e == "ascii" ? l1(t.data) : Ya(t.data), o = new Uint8Array(4);
  return Di(o, r.length, 0), n.push(o), n.push(r), _s(t.type, Bn(n));
}
function N6(t) {
  return H1(t, "ascii");
}
function M6(t) {
  return H1(t, "utf8");
}
function kn(t) {
  switch (t.type) {
    case xt.BoolTrue:
    case xt.BoolFalse:
      return v6(t);
    case xt.OptionalNone:
    case xt.OptionalSome:
      return k6(t);
    case xt.Buffer:
      return A6(t);
    case xt.UInt:
      return $6(t);
    case xt.Int:
      return E6(t);
    case xt.PrincipalStandard:
      return I6(t);
    case xt.PrincipalContract:
      return L6(t);
    case xt.ResponseOk:
    case xt.ResponseErr:
      return C6(t);
    case xt.List:
      return T6(t);
    case xt.Tuple:
      return B6(t);
    case xt.StringASCII:
      return N6(t);
    case xt.StringUTF8:
      return M6(t);
    default:
      throw new wi("Unable to serialize. Invalid Clarity Value.");
  }
}
function _6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const oy = /* @__PURE__ */ new Map();
function U1(t, e) {
  const n = oy.get(t);
  if (n !== void 0)
    return n(e);
  const r = _6(t);
  return oy.set(t, r), U1(t, e);
}
class Sc {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return V8(this.readBytes(4), 0);
  }
  readUInt8() {
    return z8(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return j8(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Ce(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Ce(n);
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
    if (U1(e, r))
      return r;
    throw n(r);
  }
}
function Jr(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new Sc(pn(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new Sc(t) : e = t;
  switch (e.readUInt8Enum(xt, (r) => {
    throw new Dr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case xt.Int:
      return Z5(e.readBytes(16));
    case xt.UInt:
      return Dn(e.readBytes(16));
    case xt.Buffer:
      const r = e.readUInt32BE();
      return gp(e.readBytes(r));
    case xt.BoolTrue:
      return k1();
    case xt.BoolFalse:
      return A1();
    case xt.PrincipalStandard:
      const o = Fa(e);
      return K5(o);
    case xt.PrincipalContract:
      const s = Fa(e), i = Zr(e);
      return v1(s, i);
    case xt.ResponseOk:
      return Q5(Jr(e));
    case xt.ResponseErr:
      return J5(Jr(e));
    case xt.OptionalNone:
      return E1();
    case xt.OptionalSome:
      return $1(Jr(e));
    case xt.List:
      const c = e.readUInt32BE(), a = [];
      for (let g = 0; g < c; g++)
        a.push(Jr(e));
      return I1(a);
    case xt.Tuple:
      const d = e.readUInt32BE(), f = {};
      for (let g = 0; g < d; g++) {
        const A = Zr(e).content;
        if (A === void 0)
          throw new Dr('"content" is undefined');
        f[A] = Jr(e);
      }
      return Ar(f);
    case xt.StringASCII:
      const u = e.readUInt32BE(), w = U8(e.readBytes(u));
      return Re(w);
    case xt.StringUTF8:
      const y = e.readUInt32BE(), v = lp(e.readBytes(y));
      return t6(v);
    default:
      throw new Dr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const P6 = (t) => t.length % 2 == 0 ? t : `0${t}`, H6 = (t, e) => t.padEnd(e, "0"), O1 = (t, e) => t ? Ya(t).length > e : !1;
function eh(t) {
  return tb(t);
}
const Nc = (t) => f5(pp(t)), xp = (t) => Ce(z5(t)), U6 = (t) => Ce(Nc(t)), O6 = (t) => {
  const e = Nc(t), n = zu(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Nc(n);
  return Ce(r);
}, D6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((s) => {
    n.push(s.length), n.push(s);
  }), n.push(80 + e.length), n.push(174);
  const r = Bn(n), o = Nc(r);
  return Ce(o);
}, F6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((a) => {
    n.push(a.length), n.push(a);
  }), n.push(80 + e.length), n.push(174);
  const r = Bn(n), o = pp(r), s = [];
  s.push(0), s.push(o.length), s.push(o);
  const i = Bn(s), c = Nc(i);
  return Ce(c);
};
function j6(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function D1(t) {
  const e = kn(t);
  return `0x${Ce(e)}`;
}
function R6(t) {
  return Jr(t);
}
const ka = (t) => {
  try {
    return Xi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function Sp() {
  return {
    type: Gt.MessageSignature,
    data: Ce(new Uint8Array(Gu))
  };
}
function F1(t, e, n, r) {
  const o = wp(0, t, 1, [Da(e)]).hash160, s = qa(Da(e)) ? xn.Compressed : xn.Uncompressed;
  return {
    hashMode: t,
    signer: o,
    nonce: cr(n, !1),
    fee: cr(r, !1),
    keyEncoding: s,
    signature: Sp()
  };
}
function Mc(t) {
  return "signature" in t;
}
function iy(t) {
  return t === rn.SerializeP2SH || t === rn.SerializeP2WSH;
}
function z6(t) {
  return t === rn.SerializeP2SHNonSequential || t === rn.SerializeP2WSHNonSequential;
}
function ay(t) {
  const e = eh(t);
  return e.nonce = 0, e.fee = 0, Mc(e) ? e.signature = Sp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function G6(t) {
  const e = [
    t.hashMode,
    pn(t.signer),
    oi(t.nonce, !1, 8),
    oi(t.fee, !1, 8),
    t.keyEncoding,
    yp(t.signature)
  ];
  return Bn(e);
}
function V6(t) {
  const e = [
    t.hashMode,
    pn(t.signer),
    oi(t.nonce, !1, 8),
    oi(t.fee, !1, 8)
  ], n = mp(t.fields);
  e.push(bp(n));
  const r = new Uint8Array(2);
  return R8(r, t.signaturesRequired, 0), e.push(r), Bn(e);
}
function X6(t, e) {
  const n = Ce(e.readBytes(20)), r = BigInt(`0x${Ce(e.readBytes(8))}`), o = BigInt(`0x${Ce(e.readBytes(8))}`), s = e.readUInt8Enum(xn, (c) => {
    throw new Dr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (t === rn.SerializeP2WPKH && s != xn.Compressed)
    throw new Dr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Qf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    keyEncoding: s,
    signature: i
  };
}
function K6(t, e) {
  const n = Ce(e.readBytes(20)), r = BigInt("0x" + Ce(e.readBytes(8))), o = BigInt("0x" + Ce(e.readBytes(8))), s = _1(e, Gt.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of s)
    switch (d.contents.type) {
      case Gt.PublicKey:
        qa(d.contents) || (i = !0);
        break;
      case Gt.MessageSignature:
        if (d.pubKeyEncoding === xn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Ai("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const a = e.readUInt16BE();
  if (i && (t === rn.SerializeP2WSH || t === rn.SerializeP2WSHNonSequential))
    throw new Ai("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: o,
    fields: s,
    signaturesRequired: a
  };
}
function Id(t) {
  return Mc(t) ? G6(t) : V6(t);
}
function Ld(t) {
  const e = t.readUInt8Enum(rn, (n) => {
    throw new Dr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === rn.SerializeP2PKH || e === rn.SerializeP2WPKH ? X6(e, t) : K6(e, t);
}
function j1(t, e, n, r) {
  const s = t + Ce(new Uint8Array([e])) + Ce(oi(n, !1, 8)) + Ce(oi(r, !1, 8));
  if (pn(s).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return xp(pn(s));
}
function R1(t, e, n) {
  const r = 33 + Gu, o = qa(e) ? xn.Compressed : xn.Uncompressed, s = t + P6(o.toString(16)) + n.data, i = pn(s);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return xp(i);
}
function Y6(t, e, n, r, o) {
  const s = j1(t, e, n, r), i = a6(o, s), c = c6(o), a = R1(s, c, i);
  return {
    nextSig: i,
    nextSigHash: a
  };
}
function z1(t, e, n, r, o, s) {
  const i = j1(t, e, n, r), c = Da(e6(i, s, o)), a = R1(i, c, s);
  return {
    pubKey: c,
    nextSigHash: a
  };
}
function q6() {
  const t = F1(rn.SerializeP2PKH, "", 0, 0);
  return t.signer = w6().hash160, t.keyEncoding = xn.Compressed, t.signature = Sp(), t;
}
function cy(t, e, n) {
  return Mc(t) ? W6(t, e, n) : Z6(t, e, n);
}
function W6(t, e, n) {
  const { pubKey: r, nextSigHash: o } = z1(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), s = wp(0, t.hashMode, 1, [r]).hash160;
  if (s !== t.signer)
    throw new Ai(`Signer hash does not equal hash of public key(s): ${s} != ${t.signer}`);
  return o;
}
function Z6(t, e, n) {
  const r = [];
  let o = e, s = !1, i = 0;
  for (const a of t.fields)
    switch (a.contents.type) {
      case Gt.PublicKey:
        qa(a.contents) || (s = !0), r.push(a.contents);
        break;
      case Gt.MessageSignature:
        a.pubKeyEncoding === xn.Uncompressed && (s = !0);
        const { pubKey: d, nextSigHash: f } = z1(o, n, t.fee, t.nonce, a.pubKeyEncoding, a.contents);
        if (iy(t.hashMode) && (o = f), r.push(d), i += 1, i === 65536)
          throw new Ai("Too many signatures");
        break;
    }
  if (iy(t.hashMode) && i !== t.signaturesRequired || z6(t.hashMode) && i < t.signaturesRequired)
    throw new Ai("Incorrect number of signatures");
  if (s && (t.hashMode === rn.SerializeP2WSH || t.hashMode === rn.SerializeP2WSHNonSequential))
    throw new Ai("Uncompressed keys are not allowed in this hash mode");
  const c = wp(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (c !== t.signer)
    throw new Ai(`Signer hash does not equal hash of public key(s): ${c} != ${t.signer}`);
  return o;
}
function G1(t) {
  return {
    authType: En.Standard,
    spendingCondition: t
  };
}
function V1(t, e) {
  return {
    authType: En.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || F1(rn.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function ly(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case En.Standard:
        return G1(ay(t.spendingCondition));
      case En.Sponsored:
        return V1(ay(t.spendingCondition), q6());
      default:
        throw new uu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function J6(t, e) {
  switch (t.authType) {
    case En.Standard:
      return cy(t.spendingCondition, e, En.Standard);
    case En.Sponsored:
      return cy(t.spendingCondition, e, En.Standard);
    default:
      throw new uu("Invalid origin auth type");
  }
}
function Q6(t, e) {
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
function tI(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: cr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function eI(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: cr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function nI(t, e) {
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
function rI(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case En.Standard:
      e.push(Id(t.spendingCondition));
      break;
    case En.Sponsored:
      e.push(Id(t.spendingCondition)), e.push(Id(t.sponsorSpendingCondition));
      break;
  }
  return Bn(e);
}
function sI(t) {
  const e = t.readUInt8Enum(En, (r) => {
    throw new Dr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case En.Standard:
      return n = Ld(t), G1(n);
    case En.Sponsored:
      n = Ld(t);
      const r = Ld(t);
      return V1(n, r);
  }
}
function oI(t, e, n) {
  return typeof t == "string" && (t = G5(t)), {
    type: Gt.PostCondition,
    conditionType: ur.STX,
    principal: t,
    conditionCode: e,
    amount: cr(n, !1)
  };
}
class iI {
  constructor(e, n, r, o, s, i, c) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: cr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? X8, this.postConditionMode = s ?? ii.Deny, this.postConditions = o ?? mp([]), i)
      this.anchorMode = Z8(i);
    else
      switch (r.payloadType) {
        case $e.Coinbase:
        case $e.CoinbaseToAltRecipient:
        case $e.NakamotoCoinbase:
        case $e.PoisonMicroblock:
        case $e.TenureChange:
          this.anchorMode = vr.OnChainOnly;
          break;
        case $e.ContractCall:
        case $e.SmartContract:
        case $e.VersionedSmartContract:
        case $e.TokenTransfer:
          this.anchorMode = vr.Any;
          break;
      }
  }
  signBegin() {
    const e = eh(this);
    return e.auth = ly(e.auth), e.txid();
  }
  verifyBegin() {
    const e = eh(this);
    return e.auth = ly(e.auth), e.txid();
  }
  verifyOrigin() {
    return J6(this.auth, this.verifyBegin());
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
    if (n && !Mc(n)) {
      const r = qa(e);
      n.fields.push(xa(r ? xn.Compressed : xn.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, o) {
    const { nextSig: s, nextSigHash: i } = Y6(n, r, e.fee, e.nonce, o);
    return Mc(e) ? e.signature = s : e.fields.push(xa(o.data.byteLength === u1 ? xn.Compressed : xn.Uncompressed, s)), i;
  }
  txid() {
    const e = this.serialize();
    return xp(e);
  }
  setSponsor(e) {
    if (this.auth.authType != En.Sponsored)
      throw new uu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = nI(this.auth, e);
  }
  setFee(e) {
    this.auth = Q6(this.auth, e);
  }
  setNonce(e) {
    this.auth = tI(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != En.Sponsored)
      throw new uu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = eI(this.auth, e);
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
    return Di(n, this.chainId, 0), e.push(n), e.push(rI(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(bp(this.postConditions)), e.push(T1(this.payload)), Bn(e);
  }
}
function mi(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new Sc(pn(t.slice(2))) : e = new Sc(pn(t)) : t instanceof Uint8Array ? e = new Sc(t) : e = t;
  const n = e.readUInt8Enum(au, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), o = sI(e), s = e.readUInt8Enum(vr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(ii, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = _1(e, Gt.PostCondition), a = p6(e);
  return new iI(n, o, a, c, i, s, r);
}
function aI(t, e, n) {
  return oI(b1(t), e, n);
}
const cI = q5, vc = Dn, lI = gp;
const X1 = (t) => {
  let e = "";
  for (const n of t)
    e += n.toString(16).padStart(2, "0");
  return e;
}, uI = /* @__PURE__ */ new Set([4001, -31001]), dI = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], fI = ["result", "data", "payload", "response", "params"], uy = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Ku = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Wi = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, Zs = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, hI = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), K1 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, o) => !!(r != null && r.id) && n.findIndex((s) => hI(s, r)) === o
  );
}, Y1 = (t) => t ? K1(Wi()).some(
  (e) => {
    var n;
    return e.id === t && (Ku(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, q1 = () => {
  if (typeof window > "u")
    return;
  const t = Wi(), e = K1(t).filter(
    (n) => {
      var r;
      return Ku(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = Zs(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of dI) {
    const r = Zs(t, n) ?? (t === window ? void 0 : Zs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, pI = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Wi(), n = Zs(e, t) ?? (e === window ? void 0 : Zs(window, t)) ?? Mu(t);
  if (n)
    return n;
  if (Ku(t) || Y1(t))
    return q1();
}, Jo = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, gI = ["blockstack-session", "blockstack"], yI = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of gI) {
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
yI();
const Yu = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Pr = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, wI = (t) => {
  const e = Pr(t);
  if (!e)
    return null;
  const n = Yu(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, mI = (t) => {
  const e = Pr(t);
  if (!e)
    return null;
  const n = Yu(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, du = (t, e = "mainnet") => {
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
      return du(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return du(r, e);
  }
  return e;
}, hs = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, bI = (t) => typeof t == "string" ? Yu(t) : X1(kn(t)), xI = (t) => typeof t == "string" ? Yu(t) : X1(P1(t)), SI = (t) => t === ii.Allow ? "allow" : "deny", _c = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const o = t.trim();
    return ka(o) ? o : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const o of t) {
      const s = _c(o, e + 1);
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
    const s = _c(n[o], e + 1);
    if (s)
      return s;
  }
  return typeof n.mainnet == "string" && ka(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && ka(n.testnet) ? n.testnet.trim() : null;
}, nh = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, vp = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && uI.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, ji = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Pr(n == null ? void 0 : n.message) ?? Pr(e.message) ?? Pr(e.error) ?? Pr(t) ?? "Wallet provider request failed.", o = new Error(r);
  return o.code = (n == null ? void 0 : n.code) ?? e.code, o.data = (n == null ? void 0 : n.data) ?? e.data, o;
}, Ra = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw ji(e);
    if (e.status === "error")
      throw ji(e.result ?? e);
  }
  return t;
}, rh = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Ra(r);
  } catch (r) {
    throw ji(r);
  }
}, kp = () => q1(), Ap = () => {
  if (typeof window > "u")
    return;
  const t = Wi();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Zs(t, e) ?? (t === window ? void 0 : Zs(window, e));
    if (n)
      return n;
  }
}, dy = () => {
  if (typeof window > "u")
    return;
  const t = Ap();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Wi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Zs(e, n) ?? (e === window ? void 0 : Zs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Aa = (t) => {
  var r, o;
  const e = Qs();
  if (Ku(e) || Y1(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Wi() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((o = n.xverseProviders) == null ? void 0 : o.StacksProvider) || t === kp();
}, Cd = (t) => {
  const e = mI(t);
  if (!e)
    return null;
  try {
    const n = mi(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, fu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = Cd(t), r = wI(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Pr(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const c of t) {
      const a = fu(c, e + 1);
      if (a)
        return a;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const o = t;
  let s = null;
  for (const c of uy)
    if (Cd(o[c])) {
      s = Pr(o[c]);
      break;
    }
  const i = Pr(o.txId) || Pr(o.txid) || Pr(o.transactionId);
  if (i)
    return {
      ...o,
      txId: i,
      txid: i,
      txRaw: s ?? Pr(o.txRaw) ?? void 0
    };
  for (const c of uy) {
    const a = Cd(o[c]);
    if (a)
      return {
        ...o,
        txId: a,
        txid: a,
        txRaw: Pr(o[c]) ?? void 0
      };
  }
  for (const c of fI) {
    const a = o[c], d = fu(a, e + 1);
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
}, kc = (t) => {
  const e = fu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, vI = (t) => {
  const e = fu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, kI = (t) => ({
  ...t,
  fee: hs(t.fee),
  nonce: hs(t.nonce),
  sponsored: t.sponsored === !0
}), AI = (t) => ({
  ...t,
  fee: hs(t.fee),
  nonce: hs(t.nonce),
  sponsored: t.sponsored === !0
}), W1 = (t) => {
  const e = t.postConditions && t.postConditions.length > 0 ? t.postConditions.map((n) => xI(n)) : void 0;
  return {
    contract: `${t.contractAddress}.${t.contractName}`,
    functionName: t.functionName,
    functionArgs: t.functionArgs.map((n) => bI(n)),
    network: du(t.network),
    address: t.stxAddress,
    fee: hs(t.fee),
    nonce: hs(t.nonce),
    sponsored: t.sponsored ?? !1,
    postConditionMode: SI(t.postConditionMode),
    postConditions: e
  };
}, EI = (t) => {
  const e = W1(t);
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
}, fy = (t) => ({
  recipient: t.recipient,
  amount: hs(t.amount) ?? "0",
  memo: t.memo,
  network: du(t.network),
  address: t.stxAddress,
  fee: hs(t.fee),
  nonce: hs(t.nonce),
  sponsored: t.sponsored ?? !1
}), Z1 = "WALLET_ADDRESS_MISMATCH";
let hy = 9e4;
const $I = 45e3;
let Ac = null;
const sh = (t) => {
  t && (Ac = { address: t, at: Date.now() });
}, II = () => {
  Ac = null;
}, LI = () => Ac && Date.now() - Ac.at <= $I ? Ac.address : null, CI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, TI = async (t) => {
  II();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Ra(await t.request("wallet_connect")), n = _c(e);
  return sh(n), n;
}, J1 = async (t, e, n, r) => {
  try {
    return Ra(await t.request(e, n));
  } catch (o) {
    const s = ji(o);
    if (!CI(s))
      throw s;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: s.message
    });
    let i = null;
    try {
      i = await TI(t);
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
        { code: i ? Z1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return Ra(await t.request(e, n));
    } catch (c) {
      throw ji(c);
    }
  }
};
let py = 3e4;
const BI = (t, e) => {
  let n;
  const r = new Promise((o, s) => {
    n = setTimeout(() => {
      s(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${py / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, py);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, Q1 = async (t, e, n) => {
  const r = (a, d) => {
    if (e && a !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${a} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: Z1 }
      );
    return a;
  }, o = LI();
  if (o)
    return Jo(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: o }), r(o, "cached-session");
  let s = null;
  Jo(n, "account-read");
  try {
    const a = Ra(
      await BI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    s = _c(a), console.info("[wallet:xverse-preflight]", {
      stage: s ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: s
    });
  } catch (a) {
    if (vp(a))
      throw ji(a);
    Jo(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: a instanceof Error ? a.message : String(a)
    });
  }
  if (s)
    return sh(s), r(s, "wallet_getAccount");
  let i;
  Jo(n, "account-reconnect");
  try {
    i = Ra(await t.request("wallet_connect"));
  } catch (a) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: a instanceof Error ? a.message : String(a)
    }), ji(a);
  }
  const c = _c(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return sh(c), r(c, "wallet_connect");
}, NI = async (t, e) => {
  if (!Aa(t)) {
    Jo(e.onProgress, "signing-request");
    const a = await rh(
      t,
      "stx_callContract",
      W1(e)
    );
    return kc(a);
  }
  const n = kp();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", o;
  const s = async () => {
    var f;
    o = await Q1(n, e.stxAddress, e.onProgress), r = "stx_callContract", Jo(e.onProgress, "signing-request");
    const a = EI(e);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: Qs(),
      contract: a.contract,
      functionName: a.functionName,
      functionArgCount: a.functionArgs.length,
      postConditionMode: a.postConditionMode,
      postConditionCount: ((f = a.postConditions) == null ? void 0 : f.length) ?? 0,
      expectedAddress: e.stxAddress,
      activeAddress: o
    });
    const d = await J1(
      n,
      "stx_callContract",
      a,
      e.stxAddress ?? o
    );
    return kc(d);
  };
  let i;
  const c = new Promise((a, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              hy / 1e3
            )}s (provider=${Qs() ?? "unknown"}, expected=${e.stxAddress ?? "none"}, active=${o ?? "unknown"}, call=${e.contractAddress}.${e.contractName}::${e.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, hy);
  });
  try {
    return await Promise.race([s(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, MI = async (t, e) => {
  if (!Aa(t)) {
    const s = await rh(
      t,
      "stx_transferStx",
      fy(e)
    );
    return kc(s);
  }
  const n = Ap();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const s = await rh(
      n,
      "stx_transferStx",
      fy(e)
    );
    return kc(s);
  }
  const r = kp();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await Q1(r, e.stxAddress);
  const o = await J1(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: hs(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: hs(e.fee) } : {}
    },
    e.stxAddress
  );
  return kc(o);
}, _I = () => Qs(), Ep = () => {
  var r, o;
  if (typeof window > "u")
    return;
  const t = Qs(), e = t ? pI(t) : void 0;
  if (e)
    return e;
  const n = Wi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((o = n.xverseProviders) == null ? void 0 : o.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, PI = (t, e) => {
  const n = Ep(), r = kI(t);
  return Jo(t.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Jo(t.onProgress, "legacy-request"), zg(r, e)) : void NI(n, t).then((o) => {
    var s;
    (s = t.onFinish) == null || s.call(t, o);
  }).catch((o) => {
    var s, i;
    if (nh(o) && !Aa(n)) {
      zg(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", o), vp(o)) {
      (s = t.onCancel) == null || s.call(t);
      return;
    }
    if (t.onError) {
      t.onError(o);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, gy = (t, e) => {
  const n = Ep(), r = AI({
    ...t,
    onFinish: (o) => {
      var s;
      (s = t.onFinish) == null || s.call(t, vI(o));
    }
  });
  if (!n || typeof n.request != "function")
    return xl(r, e);
  if (Aa(n) && !Ap()) {
    const o = dy();
    if (o)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: Qs(),
        route: "legacy-transaction-request"
      }), xl(r, o);
  }
  return void MI(n, t).then((o) => {
    var s;
    (s = t.onFinish) == null || s.call(t, o);
  }).catch((o) => {
    var s, i;
    if (nh(o) && Aa(n)) {
      const c = dy();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: Qs(),
          route: "legacy-transaction-request"
        }), xl(r, c);
        return;
      }
    }
    if (nh(o) && !Aa(n)) {
      xl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", o), vp(o)) {
      (s = t.onCancel) == null || s.call(t);
      return;
    }
    if (t.onError) {
      t.onError(o);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, HI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), yy = (t) => D1(t).replace(/^0x/, ""), wy = "This wallet cannot sign messages. Try Xverse or Leather.", my = (t) => typeof (t == null ? void 0 : t.request) == "function", by = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", UI = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, OI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function DI(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: yy(e.message),
    domain: yy(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function FI(t, e) {
  const n = await I8({
    domain: e.domain,
    message: e.message,
    network: ju(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? HI()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Td(t) {
  var o, s;
  const e = _I() || "", n = /xverse/i.test(e);
  let r = Ep();
  if (n && !by(r)) {
    const i = window;
    r = ((o = i.XverseProviders) == null ? void 0 : o.StacksProvider) ?? ((s = i.xverseProviders) == null ? void 0 : s.StacksProvider);
  }
  if (by(r))
    try {
      return await FI(r, t);
    } catch (i) {
      if (n || !my(r) || !OI(i)) throw i;
    }
  if (!n && my(r))
    try {
      return await DI(r, t);
    } catch (i) {
      throw UI(i) ? new Error(wy) : i;
    }
  throw new Error(wy);
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function jI(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function qu(t, ...e) {
  if (!jI(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function xy(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function RI(t, e) {
  qu(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function oh(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Bd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function As(t, e) {
  return t << 32 - e | t >>> e;
}
const zI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", GI = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function t2(t) {
  if (qu(t), zI)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += GI[t[n]];
  return e;
}
function VI(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function e2(t) {
  return typeof t == "string" && (t = VI(t)), qu(t), t;
}
class XI {
}
function KI(t) {
  const e = (r) => t().update(e2(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function YI(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const o = BigInt(32), s = BigInt(4294967295), i = Number(n >> o & s), c = Number(n & s), a = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + a, i, r), t.setUint32(e + d, c, r);
}
function qI(t, e, n) {
  return t & e ^ ~t & n;
}
function WI(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class ZI extends XI {
  constructor(e, n, r, o) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = o, this.buffer = new Uint8Array(e), this.view = Bd(this.buffer);
  }
  update(e) {
    xy(this), e = e2(e), qu(e);
    const { view: n, buffer: r, blockLen: o } = this, s = e.length;
    for (let i = 0; i < s; ) {
      const c = Math.min(o - this.pos, s - i);
      if (c === o) {
        const a = Bd(e);
        for (; o <= s - i; i += o)
          this.process(a, i);
        continue;
      }
      r.set(e.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === o && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    xy(this), RI(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: o, isLE: s } = this;
    let { pos: i } = this;
    n[i++] = 128, oh(this.buffer.subarray(i)), this.padOffset > o - i && (this.process(r, 0), i = 0);
    for (let u = i; u < o; u++)
      n[u] = 0;
    YI(r, o - 8, BigInt(this.length * 8), s), this.process(r, 0);
    const c = Bd(e), a = this.outputLen;
    if (a % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = a / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      c.setUint32(4 * u, f[u], s);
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
const Go = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), JI = /* @__PURE__ */ Uint32Array.from([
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
]), Vo = /* @__PURE__ */ new Uint32Array(64);
class QI extends ZI {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Go[0] | 0, this.B = Go[1] | 0, this.C = Go[2] | 0, this.D = Go[3] | 0, this.E = Go[4] | 0, this.F = Go[5] | 0, this.G = Go[6] | 0, this.H = Go[7] | 0;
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
      Vo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Vo[u - 15], y = Vo[u - 2], v = As(w, 7) ^ As(w, 18) ^ w >>> 3, g = As(y, 17) ^ As(y, 19) ^ y >>> 10;
      Vo[u] = g + Vo[u - 7] + v + Vo[u - 16] | 0;
    }
    let { A: r, B: o, C: s, D: i, E: c, F: a, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = As(c, 6) ^ As(c, 11) ^ As(c, 25), y = f + w + qI(c, a, d) + JI[u] + Vo[u] | 0, g = (As(r, 2) ^ As(r, 13) ^ As(r, 22)) + WI(r, o, s) | 0;
      f = d, d = a, a = c, c = i + y | 0, i = s, s = o, o = r, r = y + g | 0;
    }
    r = r + this.A | 0, o = o + this.B | 0, s = s + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, a = a + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, o, s, i, c, a, d, f);
  }
  roundClean() {
    oh(Vo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), oh(this.buffer);
  }
}
const tL = /* @__PURE__ */ KI(() => new QI()), n2 = tL, eL = "xtrata.xyz/radio/listening-wallet", nL = "Link a temporary listening wallet for pay-per-play; no spending permission", kr = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && ka(t), rL = (t) => ({
  domain: Ar({ name: Re(eL), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({
    purpose: Re(nL),
    main: Re(t.main),
    listening: Re(t.listening),
    issued: Dn(t.issued)
  })
}), Sy = 1000000n, qs = 1000000n, hu = 50n, mn = 3000n, ts = 300n, cc = 3000n, sL = 50000n, oL = 300n, iL = 200n, Wu = 15000n, Mn = (t) => t + hu;
function cs(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Sy}.${(n % Sy).toString().padStart(6, "0")}`;
}
function Nd(t, e = ts) {
  return t <= mn ? 0 : Number((t - mn) / Mn(e));
}
function Md(t, e = 0n) {
  const n = qs - t - e;
  return n > 0n ? n : 0n;
}
function aL(t, e = ts) {
  return t > qs ? "over" : t < mn + Mn(e) ? "empty" : t < sL ? "low" : "ok";
}
const r2 = 10000n, $p = 1000000n, pu = 3000n, cL = (t, e) => `${t}#gift=${e}`, lL = 100, lc = (t, e = ts) => t <= mn ? 0 : Number((t - mn) / Mn(e)), vy = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), Ip = "xtrata.xyz/radio/gifts", ky = 40, uL = "Create an Xtrata radio gift player", Fl = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), dL = /^[^\u0000-\u001f\u007f<>]+$/u;
function Ay(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && dL.test(t) : !n;
}
function s2(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!Ay(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!Ay(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > ky) throw new Error(`A player holds 1 to ${ky} songs.`);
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
const o2 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return t2(n2(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, fL = (t) => ({
  domain: Ar({ name: Re(Ip), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({
    purpose: Re(uL),
    admin: Re(t.admin),
    player: Re(t.hash),
    issued: Dn(t.issued)
  })
}), Qr = (t) => t.tracks.filter((e) => !e.hidden), hL = (t) => t.tracks.find((e) => e.hidden) ?? null, _d = [300, 500, 1e3], i2 = "xtrata.xyz/music/release", pL = "Release music on Xtrata Music; no spending permission", gL = (t) => ({
  domain: Ar({ name: Re(i2), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({ purpose: Re(pL), artist: Re(t.artist), release: Re(t.hash), issued: Dn(t.issued) })
}), yL = "Set the price of my release on Xtrata Music; no spending permission", a2 = 100000n, c2 = 1000000000n, wL = (t) => t === 0n || t >= a2 && t <= c2, mL = (t) => ({
  domain: Ar({ name: Re(i2), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({ purpose: Re(yL), artist: Re(t.artist), release: Re(t.release), price: Dn(BigInt(t.price)), issued: Dn(t.issued) })
});
function bL(t) {
  const e = (n, r, o) => Ar({ to: S1(n), ustx: Dn(BigInt(r)), memo: gp(new TextEncoder().encode(o)) });
  return [I1([e(t.artist, t.artistAmount, t.memo), e(t.playsTo, t.plays, t.playsMemo)])];
}
const Xo = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, xL = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, SL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", vL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", kL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function AL(t) {
  var n, r, o, s;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((o = e["holder-payment"]) == null ? void 0 : o.value) !== "50" || ((s = e["receipt-bytes"]) == null ? void 0 : s.value) !== "16" || kL.some((i, c) => {
    var a;
    return ((a = e["core-" + (c + 1)]) == null ? void 0 : a.value) !== SL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const l2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Pd = 3, EL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", $L = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", Ey = 1, [ih, u2] = l2.split("."), Yr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function ah(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function IL(t) {
  return Yr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function ni(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function d2(t, e = []) {
  const n = await ni(`/v2/contracts/call-read/${ih}/${u2}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: ih, arguments: e.map((r) => "0x" + Yr(kn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Ur(Jr(n.result));
}
async function LL() {
  const t = await ni(`/v2/contracts/source/${ih}/${u2}?proof=0`);
  if (typeof t.source != "string" || await IL(t.source) !== vL) throw Error("Deployed source does not match the tested helper.");
  if (AL(await d2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function f2(t) {
  return t.startsWith("SP") && ka(t) && !t.includes(".");
}
async function CL(t) {
  var r;
  if (!f2(t)) throw Error("Invalid mainnet wallet address.");
  const e = await ni(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await ni(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function TL(t) {
  const e = await ni(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function BL(t, e) {
  var o, s;
  const n = await d2("get-owner", [vc(t), vc(e)]), r = (n == null ? void 0 : n.success) === !0 ? (s = (o = n.value) == null ? void 0 : o.value) == null ? void 0 : s.value : null;
  if (typeof r != "string" || !f2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function NL(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: ah(t), signal: AbortSignal.timeout(15e3) });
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
async function ML(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function _L(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = mi(ah(t.raw)), n = e.auth, r = e.payload, o = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || o.hashMode !== 0 || ba(pc(cu.MainnetSingleSig, o.signer)) !== t.address || o.fee !== BigInt(t.fee) || o.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const s = e.postConditions.values[0];
    if (r.payloadType !== 2 || ba(r.contractAddress) + "." + r.contractName.content !== l2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Yr(kn(r.functionArgs[0])) !== Yr(kn(vc(t.core))) || Yr(kn(r.functionArgs[1])) !== Yr(kn(vc(t.song))) || Yr(kn(r.functionArgs[2])) !== Yr(kn(lI(ah(t.id)))) || t.amount !== "50" || e.postConditionMode !== ii.Deny || e.postConditions.values.length !== 1 || s.conditionType !== 0 || s.amount !== 50n || s.conditionCode !== Oa.Equal || s.principal.prefix !== 2 || ba(s.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || ba(r.contractAddress) + "." + r.contractName.content !== EL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Yr(kn(r.functionArgs[0])) !== Yr(kn(vc(t.song))) || typeof t.liked != "boolean" || Yr(kn(r.functionArgs[1])) !== Yr(kn(cI(t.liked))) || t.amount !== "0" || e.postConditionMode !== ii.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Ur(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
const h2 = 100000n, PL = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function HL(t, e) {
  const n = t.filter((o) => !o || typeof o.sender != "string" || o.sender === e || !kr(o.sender) || !/^\d+$/.test(o.amount) ? !1 : BigInt(o.amount) >= h2).sort(PL);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((o) => o.sender)).size };
}
const Al = 50;
function gu(t) {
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
async function UL(t, e, n = 4) {
  if (!kr(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${Al}&offset=${i}`, o = gu(await e(r(0)));
    if (!o || o.total > 0 && !o.transfers.length) return { ok: !1 };
    if (o.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let s = Math.max(0, o.total - Al);
    for (let i = 0; i < n; i++) {
      const c = s === 0 && o.total <= Al ? o : gu(await e(r(s)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const a = HL(c.transfers, t);
      if (a.ok && a.funder) return s > 0 ? { ...a, distinct: Math.max(a.distinct, 2) } : a;
      if (s === 0) return a;
      s = Math.max(0, s - Al);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Gs = 50, OL = 6, DL = 20, $y = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function Iy(t, e) {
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
async function FL(t, e, n) {
  if (!kr(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), s = (a) => {
      o.add(`${a.txId}:${a.txIndex}:${a.transferType ?? ""}`), r.set(`${a.txId}:${a.txIndex}:${a.sender}:${a.amount}`, a);
    }, i = gu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Gs}&offset=0`));
    if (!i || i.total > OL * Gs) return { ok: !1 };
    i.transfers.forEach(s);
    for (let a = Gs; a < i.total; a += Gs) {
      const d = gu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Gs}&offset=${a}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(s);
    }
    if (o.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const a = (u) => `/extended/v1/address/${t}/transactions?limit=${Gs}&offset=${u}`, d = Iy(await e(a(0)), t);
      if (!d || d.total > DL * Gs) return { ok: !1 };
      const f = new Set(d.rows);
      for (const u of d.sent) c.set(u.txId, u);
      for (let u = Gs; u < d.total; u += Gs) {
        const w = Iy(await e(a(u)), t);
        if (!w || !w.rows.length) return { ok: !1 };
        for (const y of w.rows) f.add(y);
        for (const y of w.sent) c.set(y.txId, y);
      }
      if (f.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...c.values()] };
  } catch {
    return { ok: !1 };
  }
}
function jL(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const o = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort($y).map((u, w) => {
    const y = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: y, kind: "gift", to: r.payer, at: w } : kr(u.sender) && y >= h2 ? { sender: u.sender, left: y, kind: "deposit", to: u.sender, at: w } : { sender: u.sender, left: y, kind: "dust", to: null, at: w };
  }), s = o.reduce((u, w) => u + w.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && kr(u.recipient) && u.amount > 0n).sort($y), c = i.reduce((u, w) => u + w.amount, 0n), a = s - n - c;
  if (a < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, w) => {
    let y = w;
    for (const v of u) {
      if (y <= 0n) break;
      const g = v.left < y ? v.left : y;
      v.left -= g, y -= g;
    }
    return y;
  };
  for (const u of i) {
    const w = d(o.filter((y) => y.to === u.recipient), u.amount);
    w > 0n && d(o, w);
  }
  if (d(o, a) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (o.reduce((u, w) => u + w.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const u of o) {
    if (u.left <= 0n) continue;
    const w = `${u.kind}:${u.to ?? ""}`, y = f.get(w);
    y ? (y.amount += u.left, y.newest = Math.max(y.newest, u.at)) : f.set(w, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((u, w) => u.newest - w.newest),
    hasTopUp: o.some((u) => u.kind === "deposit")
  };
}
function RL(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = t.find((d) => d.kind === "gift"), o = t.filter((d) => d.kind === "dust"), s = ((r == null ? void 0 : r.amount) ?? 0n) + o.reduce((d, f) => d + f.amount, 0n), i = [], c = [], a = s > e;
  return n.forEach((d, f) => {
    if (d.amount <= e) {
      c.push(d);
      return;
    }
    const u = f === n.length - 1 && !a;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), a ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: s - e }) : (r && c.push(r), c.push(...o)), { steps: i, tooSmall: c };
}
function Ly(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const ca = 1500n, jl = [100, 250, 500], zL = (t, e) => BigInt(t) * Mn(e), la = ["prepared", "signed", "unknown", "pending"], GL = 30 * 6e4, yu = 6e4, ua = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, VL = 3e3, wu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Hd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function XL(t) {
  let e = null, n = -1 / 0, r, o = null, s = null, i, c = -1 / 0, a = null, d = null, f = !1, u = !1, w = !1, y = null, v = !1, g = "", A = "", O = 0, D, k = null, L, N = [], Z, et = -1 / 0;
  const Q = /* @__PURE__ */ new Set();
  let z = null, b = !1, C = 0, X = null, U = null, rt = !1, J = null, Kt = !1, Pt = null, Ut = !1, H = !1, R = !1, gt = !1, St = !1, kt = 0, Mt = null, fe = Promise.resolve();
  const B = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? ts.toString()), G = (x) => !!s && !(s.features ?? []).includes(x), Y = (x, E) => `xtrata.ppp.v1.${x}:${E}`, P = "xtrata.ppp.v1.as-main", st = () => {
    if (t.main()) return;
    const x = t.store.get(P);
    return x && kr(x) ? x : void 0;
  }, ot = () => t.main() ?? st(), W = (x = s == null ? void 0 : s.address) => {
    if (!x) return [];
    try {
      const E = JSON.parse(t.store.get(Y("entries", x)) || "[]");
      return Array.isArray(E) ? E : [];
    } catch {
      return [];
    }
  }, nt = (x) => {
    const E = [x, ...W(x.address).filter((q) => !(q.txid === x.txid && q.kind === x.kind))].slice(0, 200);
    t.store.set(Y("entries", x.address), JSON.stringify(E));
  }, ut = (x = s == null ? void 0 : s.address) => !!x && t.store.get(Y("on", x)) !== "0", Ht = (x) => {
    s != null && s.address && t.store.set(Y("on", s.address), x ? "1" : "0");
  }, Xt = () => W().filter((x) => la.includes(x.status)), le = () => T() ? [...Xt(), ...W(M()).filter((x) => la.includes(x.status))] : Xt(), mt = () => vt(s == null ? void 0 : s.address), vt = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(t.store.get(Y("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, ue = (x, E = s == null ? void 0 : s.address) => {
    E && t.store.set(Y("deposit", E), JSON.stringify(x));
  };
  let he = null;
  const ln = (x = yu) => {
    const E = t.now();
    he = { since: he && E < he.until ? he.since : E, until: Math.max((he == null ? void 0 : he.until) ?? 0, E + x) };
  }, ze = () => !!he && t.now() < he.until && (i === void 0 || i < mn + Mn(B())), $t = () => !!mt() || ze(), M = () => G("rootLike") ? s == null ? void 0 : s.address : (s == null ? void 0 : s.root) ?? (s == null ? void 0 : s.address), T = () => !!(s != null && s.address) && M() !== s.address, lt = () => T() ? a && a.for === M() ? a.value : void 0 : i, ct = () => G("likeFee") ? iL : oL, It = (x) => x !== void 0 && x < mn + ct(), Vt = () => Xt().filter((x) => t.now() - x.created > GL && Q.has(x.txid)), oe = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!ot() || r === ot() && !e.allowed), Wt = () => oe() && !(s != null && s.linked), Pe = () => {
    const x = ot();
    return !Wt() && !!x && !!(s != null && s.linked) && s.linked !== x;
  }, ee = (x) => Y("return-to", x), In = (x = s == null ? void 0 : s.address) => {
    if (!x) return;
    const E = t.store.get(ee(x));
    return E && kr(E) && E !== x ? E : void 0;
  }, Ln = (x = s == null ? void 0 : s.address) => z && z.for === x ? z.res : null;
  function zt() {
    if (!(s != null && s.address)) return;
    if (s.linked) return { to: s.linked, kind: "linked" };
    const x = In();
    if (x) return { to: x, kind: "chosen" };
    const E = Ln();
    if (E != null && E.ok && E.funder) return { to: E.funder, kind: "funder" };
  }
  const Le = (x) => Y("gift", x);
  function je() {
    const x = s == null ? void 0 : s.address;
    if (!x) return null;
    if ((J == null ? void 0 : J.for) === x) return J.info;
    try {
      const E = JSON.parse(t.store.get(Le(x)) || "null");
      return E && typeof E.returnTo == "string" && typeof E.treasury == "string" ? E : null;
    } catch {
      return null;
    }
  }
  const He = () => (s == null ? void 0 : s.state) === "unlocked" ? s.root ?? s.address : ((s == null ? void 0 : s.slot) ?? 0) === 0 ? s == null ? void 0 : s.address : void 0;
  let ke = null, en = null, Qn = !1;
  const lr = (x) => Y("award-claim", x), $ = (x) => Y("award-send", x), V = (x) => {
    try {
      const E = JSON.parse(t.store.get($(x)) || "null");
      return E && typeof E.txid == "string" && t.now() - E.at < 2 * 36e5 ? E : null;
    } catch {
      return null;
    }
  }, tt = (x) => Y("sent", x), K = (x) => {
    try {
      const E = JSON.parse(t.store.get(tt(x)) || "{}");
      return Object.fromEntries(Object.entries(E && typeof E == "object" ? E : {}).filter(([q, dt]) => /^\d+$/.test(q) && dt && typeof dt.txid == "string" && typeof dt.to == "string" && t.now() - Number(dt.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, it = (x) => {
    try {
      const E = JSON.parse(t.store.get(lr(x)) || "null");
      return E && typeof E.txid == "string" && t.now() - E.at < 2 * 36e5 ? E : null;
    } catch {
      return null;
    }
  };
  async function wt(x = !1) {
    var S;
    const E = He();
    if (!E || !t.awardStatus || Qn) return;
    const q = (ke == null ? void 0 : ke.for) === E ? ke : null, dt = q == null ? void 0 : q.view.state, Dt = dt === "not-a-player" && ((S = je()) == null ? void 0 : S.drop) === "players", at = q ? Dt ? 2e4 : dt === "off" || dt === "not-a-player" ? 30 * 6e4 : it(E) || V(E) ? 2e4 : dt === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(q && !x && t.now() - q.at < at)) {
      Qn = !0;
      try {
        const I = await t.awardStatus(E);
        if (ke = { for: E, view: I, at: t.now() }, I.state === "claimed" && t.store.set(lr(E), ""), I.state === "claimed" && I.holds === !1 && t.store.set($(E), ""), I.state === "ready" && t.awardName && (en == null ? void 0 : en.for) !== E)
          try {
            en = { for: E, name: await t.awardName(E), at: t.now() };
          } catch {
            en = { for: E, name: void 0, at: t.now() };
          }
      } catch {
        ke = { for: E, view: q && q.view.state !== "off" && q.view.state !== "not-a-player" ? { ...q.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        Qn = !1;
      }
    }
  }
  function Yt() {
    const x = He();
    if (!x || (ke == null ? void 0 : ke.for) !== x) return null;
    const E = ke.view;
    if (E.state === "off" || E.state === "not-a-player") return null;
    const q = E.state === "claimed" ? null : it(x), dt = E.state === "claimed" && E.holds !== !1 ? V(x) : null;
    return { ...E, ...(en == null ? void 0 : en.for) === x ? { name: en.name } : {}, ...q ? { claimTx: q.txid } : {}, ...dt ? { sendTx: dt.txid } : {} };
  }
  async function Ft() {
    var Dt;
    const x = s == null ? void 0 : s.address;
    if (!x || !t.giftInfo || !((Dt = e == null ? void 0 : e.gifts) != null && Dt.enabled) || Kt) return;
    const E = (J == null ? void 0 : J.for) === x ? J : null, q = E ? E.ok ? E.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (E && t.now() - E.at < q) return;
    Kt = !0;
    const dt = je();
    try {
      const at = await t.giftInfo(x);
      J = { for: x, info: at, ok: !0, at: t.now() }, t.store.set(Le(x), JSON.stringify(at));
    } catch {
      J = { for: x, info: dt, ok: !1, at: t.now() };
    } finally {
      Kt = !1;
    }
  }
  const ne = (x) => x.reduce((E, q) => la.includes(q.status) ? E + BigInt(q.amount || "0") + BigInt(q.fee || "0") : E, 0n), Ge = () => ne(W());
  function pe() {
    if (i === void 0) return 0;
    if (Ae()) {
      const E = lt() - ne(W(M())) - BigInt(yn.length) * Mn(B());
      return E > 0n ? Nd(E, B()) : 0;
    }
    const x = i - Ge() - BigInt(yn.length) * Mn(B());
    return x > 0n ? Nd(x, B()) : 0;
  }
  function Ae() {
    if (!T() || G("rootPlay") || i === void 0 || i >= mn + Mn(B())) return !1;
    const x = lt();
    return x !== void 0 && x - ne(W(M())) >= mn + Mn(B());
  }
  const Ue = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ne = "EMPTY — ADD STX TO PLAY";
  function un() {
    if (!(e != null && e.here)) return null;
    const x = (E, q) => ({ reason: E, text: q });
    switch (Ir()) {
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
        return $t() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", T() ? Ue : Ne);
      case "ready":
        return !ut() || !(s != null && s.session) || s.session.playsLeft < 1 || s.session.expires <= t.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : R ? pe() < 1 ? x("out", T() ? Ue : Ne) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const gn = () => {
    var x;
    return !!(s != null && s.address) && T() && !!((x = je()) != null && x.player);
  };
  function _n() {
    return gn() ? { locked: !0, known: !0 } : null;
  }
  const dn = 3 * 6e4, $r = () => !!je() && !!t.history && !(s != null && s.linked);
  async function es() {
    const x = s.address, E = je(), { balance: q, nonce: dt } = await t.chain.account(x), Dt = await t.history(x, !0);
    if (!Dt.ok) return null;
    const at = jL({ self: x, balance: q, inbound: Dt.inbound, outgoing: Dt.outgoing, gift: { sender: E.treasury, payer: E.returnTo } });
    if (!at.ok) return null;
    const S = In(), I = at.parts.filter((te) => te.kind === "deposit"), j = S && I.length ? [...at.parts.filter((te) => te.kind !== "deposit"), { to: S, kind: "deposit", amount: I.reduce((te, re) => te + re.amount, 0n), newest: Math.max(...I.map((te) => te.newest)) }].sort((te, re) => te.newest - re.newest) : at.parts, ft = RL(j, cc);
    return { balance: q, nonce: dt, parts: j, steps: ft.steps, tooSmall: ft.tooSmall.length };
  }
  const Zi = () => Ut ? { state: "unavailable" } : !Pt || t.now() - Pt.at > dn || i !== void 0 && i !== Pt.balance ? { state: "none" } : Pt.plan;
  function Ir() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const x = ot();
    if (!Wt()) {
      if (!x) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return s ? s.state === "unsupported" ? "unsupported" : s.state === "none" ? "intro" : Pe() ? "wrong-wallet" : s.state === "known" ? "locked" : !Wt() && s.linked !== x ? "link" : i === void 0 ? "loading" : i > qs && !s.backedUp ? "over" : i < mn + Mn(B()) ? Ae() ? "ready" : "fund" : "ready" : "loading";
  }
  const zr = () => {
    var x, E, q, dt, Dt;
    return {
      step: Ir(),
      busy: d,
      message: g,
      error: A,
      notice: _(),
      gate: e,
      main: ot(),
      mainConnected: !!t.main(),
      standIn: st(),
      listening: s == null ? void 0 : s.address,
      linked: s == null ? void 0 : s.linked,
      award: Yt(),
      unproven: !!(s != null && s.unproven),
      phrase: !!(s != null && s.hasBackup),
      backedUp: !!(s != null && s.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((at) => at === "over" && (s != null && s.backedUp) ? "ok" : at)(aL(i, B())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > qs && !!(s != null && s.backedUp),
      playsLeft: i === void 0 ? 0 : Nd(i, B()),
      allowance: i === void 0 ? qs : Md(i, BigInt(((x = mt()) == null ? void 0 : x.amount) ?? "0")),
      session: (s == null ? void 0 : s.session) ?? null,
      payingOn: ut(),
      entries: W(),
      depositTxid: ((E = mt()) == null ? void 0 : E.txid) ?? D,
      depositPending: $t(),
      arrival: $t() ? { since: ((q = mt()) == null ? void 0 : q.at) ?? (he == null ? void 0 : he.since) ?? t.now(), graceMs: yu } : null,
      walletOutdated: G("like"),
      canAnother: !!s && !G("another"),
      canForget: !!s && !G("forget"),
      passkeyName: s == null ? void 0 : s.passkeyName,
      hadGift: s != null && s.address && (J == null ? void 0 : J.for) === s.address && J.ok ? !!J.info : null,
      linkedListening: Z && Z === ot() ? N.map((at) => at.listening) : [],
      serverLinked: !!k && L === `${ot()}:${s == null ? void 0 : s.address}`,
      stuck: Vt().length,
      armed: gt,
      queued: yn.length,
      solo: Wt(),
      returnTo: (dt = zt()) == null ? void 0 : dt.to,
      returnToKind: (Dt = zt()) == null ? void 0 : Dt.kind,
      funderState: (() => {
        const at = Ln();
        return at ? at.ok ? at.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const at = Ln();
        return !!at && at.ok && at.distinct > 1;
      })(),
      walletCannotSolo: Wt() && G("standalone"),
      walletCannotMulti: G("multi"),
      others: ((s == null ? void 0 : s.others) ?? []).filter((at) => at !== ot() && at !== (s == null ? void 0 : s.linked)),
      creditedTo: Wt() && (s != null && s.address) && (X == null ? void 0 : X.for) === s.address && X.main ? X.main : void 0,
      createdHere: !!(s != null && s.address) && t.store.get(Y("created", s.address)) === "1",
      brandNew: !!(s != null && s.address) && i === 0n && (U == null ? void 0 : U.for) === s.address && U.unused,
      gift: (() => {
        const at = je();
        return at ? { player: at.player, from: at.from, source: at.source, amount: at.amount, ...at.drop !== void 0 ? { drop: at.drop } : {} } : null;
      })(),
      giftPlays: je() ? pe() : 0,
      albumFromMain: Ae(),
      playCost: Mn(B()),
      giftStop: un(),
      albumLock: _n(),
      returnPlan: Zi(),
      slot: (s == null ? void 0 : s.state) === "unlocked" ? s.slot ?? 0 : 0,
      root: (s == null ? void 0 : s.state) === "unlocked" ? s.root ?? s.address : void 0,
      walletCannotAlbums: G("slots"),
      likeFunds: (() => {
        var I;
        const at = M();
        if (!at || (s == null ? void 0 : s.state) !== "unlocked") return null;
        const S = lt();
        return { address: at, balance: S, low: It(S), album: T(), pending: !!vt(at), txid: (I = vt(at)) == null ? void 0 : I.txid, main: ot() };
      })()
    };
  }, _ = () => O ? O < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Et = (x, E = "") => {
    g = x, A = E, t.changed();
  };
  async function Te(x, E) {
    if (!d) {
      d = x, A = "", t.changed();
      try {
        await E();
      } catch (q) {
        const dt = q instanceof Error ? q.message : String(q);
        A = /Cancelled in the listening wallet/.test(dt) ? "" : dt, A || (g = "Not now. Nothing was signed.", St = !0);
      } finally {
        d = null, await wr(!0);
      }
    }
  }
  const ro = () => !!(e != null && e.enabled) && e.here && (Wt() || !!ot() && e.allowed), li = () => ro() && !Pe(), Ps = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Gr = () => {
    if (Pe()) throw new Error(Ps());
  };
  async function Fn() {
    if (!ro()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return o ?? (o = await t.bridge(e.walletOrigin)), o;
  }
  const Pn = (x) => {
    const E = ot();
    return x.request("listening.status", E ? { main: E } : void 0);
  };
  async function Hs(x = !1) {
    s != null && s.address && (!x && t.now() - c < 3e4 || (i = await t.chain.balance(s.address), c = t.now(), await Vr(x)));
  }
  async function Vr(x = !1) {
    const E = M();
    if (!(!T() || !E || (s == null ? void 0 : s.state) !== "unlocked") && !(!x && (a == null ? void 0 : a.for) === E && t.now() - a.at < 3e4))
      try {
        a = { for: E, value: await t.chain.balance(E), at: t.now() };
      } catch {
      }
  }
  async function Wa(x) {
    if ((Z !== x || t.now() - et >= 6e4) && (N = await t.links(x), Z = x, et = t.now()), (s == null ? void 0 : s.state) !== "unlocked" || s.linked === x) return;
    const E = `${x}:${s.address}`;
    L === E && k || (k = N.find((q) => q.listening === s.address) ?? null, L = E);
  }
  async function so() {
    const x = s == null ? void 0 : s.address;
    if (!Wt() || !x || s != null && s.linked || !t.funder || b || !i || i <= 0n) return;
    const E = Ln(x);
    if (E != null && E.ok && E.funder) return;
    const q = E != null && E.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, C - 1), 30 * 6e4);
    if (!(z && z.for === x && t.now() - z.at < q)) {
      b = !0;
      try {
        z = { for: x, res: await t.funder(x), at: t.now() };
      } catch {
        z = { for: x, res: { ok: !1 }, at: t.now() };
      } finally {
        b = !1;
      }
      C = z.res.ok ? 0 : C + 1;
    }
  }
  async function Us() {
    const x = s == null ? void 0 : s.address;
    if (!(!Wt() || !x || s != null && s.linked || !t.mainOf || rt) && !(X && X.for === x && (X.ok || t.now() - X.at < 6e4))) {
      rt = !0;
      try {
        X = { for: x, main: await t.mainOf(x), ok: !0, at: t.now() };
      } catch {
        X = { for: x, main: null, ok: !1, at: t.now() };
      } finally {
        rt = !1;
      }
    }
  }
  async function Za() {
    const x = s == null ? void 0 : s.address;
    if (!(!x || (s == null ? void 0 : s.state) !== "unlocked" || i !== 0n || (U == null ? void 0 : U.for) === x) && t.store.get(Y("created", x)) !== "1")
      try {
        U = { for: x, unused: await t.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function Be() {
    var Dt;
    const x = s == null ? void 0 : s.address;
    if (!x) return !1;
    let E, q = !1;
    const dt = /* @__PURE__ */ new Map();
    for (const at of le())
      try {
        const S = await t.chain.transaction(at.txid);
        if (!S) {
          if (Q.add(at.txid), t.now() - at.created > 15 * 6e4 && !dt.has(at.address) && dt.set(at.address, await t.chain.confirmedNonce(at.address)), E = dt.get(at.address), E !== void 0 && E > BigInt(at.nonce)) {
            nt({ ...at, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((at.status === "unknown" || at.status === "signed") && at.raw)
            try {
              await t.chain.broadcast(at.raw, at.txid), nt({ ...at, status: "pending" });
            } catch (j) {
              ua(j) && nt({ ...at, status: "failed", note: j.message, raw: void 0 });
            }
          continue;
        }
        Q.delete(at.txid);
        const I = String(S.tx_status);
        if (I === "success" && S.canonical !== !1 && S.is_unanchored === !1) {
          if (nt({ ...at, status: "confirmed", confirmedAt: t.now(), actualFee: String(S.fee_rate ?? at.fee), raw: void 0 }), q = !0, at.kind === "like" && (v = !0, at.status !== "confirmed" && typeof at.liked == "boolean"))
            try {
              (Dt = t.likeConfirmed) == null || Dt.call(t, at.song, at.liked);
            } catch {
            }
        } else I.startsWith("abort_") || I.startsWith("dropped_") ? nt({ ...at, status: "failed", note: I, raw: void 0 }) : at.status !== "pending" && nt({ ...at, status: "pending" });
      } catch {
      }
    for (const at of T() ? [x, M()] : [x]) {
      const S = vt(at);
      if (S)
        try {
          const I = await t.chain.transaction(S.txid), j = String((I == null ? void 0 : I.tx_status) ?? "");
          (j === "success" && I.is_unanchored === !1 || j.startsWith("abort_") || j.startsWith("dropped_") || !I && t.now() - S.at > 2 * 36e5) && (ue(null, at), j === "success" && ln(2e4), c = -1 / 0, a = null, /on its way/i.test(g) && (g = ""));
        } catch {
        }
    }
    return q;
  }
  async function wr(x = !1) {
    var E;
    try {
      const q = ot();
      if ((x || !e || r !== q || t.now() - n > 3e5) && (e = await t.config(q), n = t.now(), r = q), !e.enabled || !e.here || !Wt() && (!q || !e.allowed)) {
        o && (s != null && s.session) && await o.request("listening.stop").catch(() => {
        }), gt && ns(), t.changed();
        return;
      }
      await Fn(), s = await Pn(o), Pe() && s.state === "unlocked" && (Xr(), await o.request("listening.lock").catch(() => {
      }), i = void 0, s = await Pn(o)), q && e.allowed && await Wa(q), await Hs(x), await so(), await Us(), await Za(), await Ft(), await wt(), await Be() && await Hs(!0), await Vr(), await ui(), O = 0;
    } catch {
      O++;
    }
    if (Ir() === "locked" ? Ji() : gt && ns(), v) {
      v = !1;
      try {
        (E = t.likesChanged) == null || E.call(t);
      } catch {
      }
    }
    t.changed(), yn.length && !ss && Os();
  }
  async function oo(x) {
    const E = s == null ? void 0 : s.root;
    if (!E || s != null && s.slot || !(s != null && s.address) || G("slots")) return;
    const q = Number(t.store.get(Y("slot", E)));
    if (!(!Number.isSafeInteger(q) || q < 1))
      try {
        const { balance: dt } = await t.chain.account(s.address);
        if (dt >= mn + Mn(B())) return;
        await x.request("listening.openSlot", { slot: q }), s = await Pn(x), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function io(x, E) {
    var at;
    Gr();
    const q = !(s != null && s.address) || ut(s.address), dt = s != null && s.linked ? (at = t.nameOf) == null ? void 0 : at.call(t, s.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: q ? gs() : void 0, anyPasskey: E, ...ot() ? { main: ot() } : {}, ...dt ? { label: dt } : {} }), s = await Pn(x), q && (ut(s.address) ? await Lr() : await x.request("listening.stop")), await oo(x), Et(q ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const Dt = y;
    y = null, Dt && t.now() - Dt.at < 12e4 && setTimeout(() => void wr(!0).then(() => ws(Dt)), 0);
  }
  function Ji() {
    gt || d || St || kt >= 3 || !o || !(s != null && s.address) || (gt = !0, fe = (async () => {
      try {
        await io(o, !1), kt = 0;
      } catch (x) {
        const E = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(E) ? Mt || (St = !0, Et("Not now. Nothing was signed.")) : /did not answer/.test(E) ? await (o == null ? void 0 : o.request("listening.cancel").catch(() => {
        })) : (kt++, A = E);
      } finally {
        gt = !1;
        const x = Mt;
        Mt = null, x ? await x() : await wr(!0);
      }
    })());
  }
  async function ns(x) {
    gt && (Mt = async () => {
    }, await (o == null ? void 0 : o.request("listening.cancel").catch(() => {
    })), await fe), x && await x(), t.changed();
  }
  const gs = () => ({
    fee: B().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: qs.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function Lr() {
    if (!(s != null && s.address)) return !1;
    if (R || (R = await t.tabLock(s.address)), !R)
      throw await (o == null ? void 0 : o.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function ao(x, E) {
    const q = s.address, { balance: dt, nonce: Dt } = E ?? await t.chain.account(q);
    i = dt;
    const at = await o.request("listening.prepareReturn", {
      mode: x.mode,
      balance: dt.toString(),
      nonce: Dt.toString(),
      fee: cc.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (at.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const S = x.mode === "amount" ? x.amount : x.mode === "all" ? dt - cc : dt - qs - cc, I = mi(at.raw);
    if (Ur(I.payload.recipient).value !== x.to || String(I.payload.amount) !== at.amount || S !== void 0 && at.amount !== S.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const j = {
      id: Hd(),
      address: q,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: at.recipient,
      amount: at.amount,
      fee: at.fee,
      nonce: Dt.toString(),
      created: t.now(),
      status: "signed",
      raw: at.raw,
      txid: at.txid
    };
    t.validate(j), nt(j);
    try {
      await t.chain.broadcast(at.raw, at.txid), nt({ ...j, status: "pending" });
    } catch (ft) {
      throw nt({ ...j, status: "unknown", note: ft.message }), ft;
    }
    return at;
  }
  const Qi = Wu, co = cc;
  async function mr(x, E, q) {
    if ((s == null ? void 0 : s.state) !== "unlocked" || !s.address) throw new Error("Unlock the listening wallet first.");
    if (G("slots") || G("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const dt = s.slot ?? 0;
    if (x === E || ![x, E].includes(dt) || ![x, E].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const Dt = s.root ?? s.address, at = x === 0 ? Dt : s.address, S = E === 0 ? Dt : s.address, { balance: I, nonce: j } = await t.chain.account(at);
    if (I < q + co + mn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const ft = await o.request("listening.signMove", { from: x, to: E, amount: q.toString(), fee: co.toString(), nonce: j.toString(), balance: I.toString() }), te = mi(ft.raw);
    if (ft.from !== at || ft.to !== S || ft.amount !== q.toString() || Ur(te.payload.recipient).value !== S || String(te.payload.amount) !== q.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const re = {
      id: Hd(),
      address: at,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: S,
      amount: ft.amount,
      fee: ft.fee,
      nonce: j.toString(),
      created: t.now(),
      status: "signed",
      raw: ft.raw,
      txid: ft.txid
    };
    t.validate(re), nt(re);
    try {
      await t.chain.broadcast(ft.raw, ft.txid), nt({ ...re, status: "pending" });
    } catch (qe) {
      throw nt({ ...re, status: "unknown", note: qe.message }), qe;
    }
    return ue({ txid: ft.txid, amount: ft.amount, at: t.now() }, S), S === Dt && Dt !== s.address ? a = null : c = -1 / 0, ft;
  }
  let tr = !1;
  const rs = /* @__PURE__ */ new Map(), Yn = (x) => Y("float", x);
  async function ui() {
    if (tr || (s == null ? void 0 : s.state) !== "unlocked" || !T() || G("move") || G("rootLike") || !s.address) return;
    const x = s.address;
    if (t.store.get(Yn(x)) === "1") return;
    const E = je();
    if (!(E != null && E.player) || E.state !== "arrived") return;
    const q = lt();
    if (q === void 0 || i === void 0) return;
    if (!It(q)) {
      t.store.set(Yn(x), "1");
      return;
    }
    if (vt(M()) || Rn() || le().length || i < Qi * 4n + mn + co) return;
    const dt = rs.get(x);
    if (!(dt && (dt.n >= 3 || t.now() - dt.at < 5 * 6e4))) {
      tr = !0, rs.set(x, { n: ((dt == null ? void 0 : dt.n) ?? 0) + 1, at: t.now() });
      try {
        await mr(s.slot ?? 0, 0, Qi), t.store.set(Yn(x), "1");
      } catch (Dt) {
        console.warn("[radio] likes float not sent yet", Dt);
      } finally {
        tr = !1;
      }
    }
  }
  async function Cr(x) {
    if (Xt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (G("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const E = await es().catch(() => null);
    if (!E)
      throw Pt = null, Ut = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Ut = !1, i = E.balance;
    const q = { balance: E.balance, nonce: E.nonce };
    if (x === "excess") {
      const I = Ly(E.parts) ?? In();
      if (!I) throw new Error("Choose where to send the excess first.");
      await ao({ mode: "excess", to: I, linked: !1 }, q), Pt = null, Et("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const dt = E.steps;
    if (!dt.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Pt && Pt.balance === E.balance && t.now() - Pt.at <= dn && Pt.steps.length === dt.length && Pt.steps.every((I, j) => I.to === dt[j].to && I.mode === dt[j].mode && I.send === dt[j].send))) {
      Pt = {
        at: t.now(),
        balance: E.balance,
        steps: dt,
        parts: E.parts,
        plan: { state: "ready", steps: dt.map((I) => ({ to: I.to, kind: I.kind, send: I.send.toString() })), kept: E.tooSmall, excess: Ly(E.parts) }
      }, Et(dt.length > 1 ? `This goes back in ${dt.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const at = dt[0], S = at.to ?? In();
    if (!S) throw new Error("Choose where to send the rest first.");
    if (at.mode === "amount" && G("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await ao({ mode: at.mode, to: S, linked: !1, ...at.mode === "amount" ? { amount: at.send } : {} }, q), Pt = null, dt.length === 1 ? (Ht(!1), Et("Returned ✓ Paying is off.")) : Et(`Returned ✓ ${dt.length - 1} more ${dt.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function lo() {
    if (!(s != null && s.unproven)) return;
    const x = await Fn();
    await x.request("listening.prove"), s = await Pn(x);
  }
  const ys = {
    forceRefresh: () => wr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!t.main() && !(x !== null && !kr(x))) {
        if (x === st()) return wr(!0);
        t.store.set(P, x ?? ""), A = "", g = "", i = void 0, c = -1 / 0, a = null, await wr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => Te("Check the listening wallet…", async () => {
      const x = await Fn();
      if (G("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((s == null ? void 0 : s.state) !== "unlocked" || (s.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Xt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Xr(), await x.request("listening.forget"), i = void 0, s = await Pn(x), Ht(!1), Et("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => Te("Waiting for your passkey…", async () => {
      const E = await Fn(), q = !!(x != null && x.another) && !t.main() && !G("another");
      q && (s == null ? void 0 : s.state) === "unlocked" && await E.request("listening.lock"), await E.request("listening.unlock", { mode: "create", terms: gs(), ...t.main() ? { main: t.main() } : {}, ...x != null && x.quick && !t.main() ? { quick: !0 } : {}, ...q ? { another: !0 } : {} }), s = await Pn(E), s.address && t.store.set(Y("created", s.address), "1"), Ht(!0), Et(Wt() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await Lr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      fo = t.now() + uo;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? ln() : he = null, t.changed();
    },
    giftSent: (x, E) => {
      !(s != null && s.address) || mt() || (ue({ txid: x, amount: E.toString(), at: t.now() }), c = -1 / 0, J = null, ke && (ke = { ...ke, at: -1 / 0 }), Et("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (Gr(), (s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (G("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Fn()).request("listening.bindSlot", { slot: x, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, E, q, dt) => {
      ue({ txid: q, amount: dt.toString(), at: t.now() }, E), J = null, await ys.openAlbum(x), Et("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => Te("Opening…", async () => {
      if (Gr(), (s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (G("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || u || w) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((s.slot ?? 0) === x) return;
      Xr(), await o.request("listening.openSlot", { slot: x }), s = await Pn(o), i = void 0, c = -1 / 0, Pt = null, Ut = !1;
      const E = s.root;
      E && x > 0 && t.store.set(Y("slot", E), String(x)), Et(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const E = () => Te("Waiting for your passkey…", async () => io(await Fn(), x));
      return gt ? x ? G("cancel") ? (Et("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : ns(async () => {
        (Ir() === "locked" || Ir() === "intro") && await E();
      }) : fe : E();
    },
    link: () => Te("Sign in your wallet…", async () => {
      Gr();
      const x = t.main();
      if (!x || !(s != null && s.address)) throw new Error("Connect your main wallet first.");
      const E = (await t.links(x)).find((q) => q.listening === s.address);
      if (E)
        await o.request("listening.link", { main: x, issued: E.issued, mainSignature: E.mainSignature });
      else {
        const q = { main: x, listening: s.address, issued: t.now() }, dt = await t.signWithMain(x, rL(q)), Dt = await o.request("listening.link", { main: x, issued: q.issued, mainSignature: dt });
        await t.saveLink({ ...q, mainSignature: dt, listeningSignature: Dt.listeningSignature }), et = -1 / 0;
      }
      Et("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => s != null && s.unproven ? (await Te("One more passkey check…", lo), !(s != null && s.unproven)) : !0,
    deposit: () => Te("Approve the deposit in your wallet…", async () => {
      Gr(), await lo();
      const x = t.main();
      if (!x || !(s != null && s.address)) throw new Error("Connect your main wallet first.");
      if (mt()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (ze()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Hs(!0);
      const E = Md(i ?? 0n);
      if (E <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      D = await t.deposit(x, s.address, E), D && ue({ txid: D, amount: E.toString(), at: t.now() }), Et("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => Te("Approve the top-up in your wallet…", async () => {
      Gr(), await lo();
      const x = t.main(), E = M();
      if (!x || !E) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (vt(E)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const q = await t.chain.balance(E);
      T() ? a = { for: E, value: q, at: t.now() } : (i = q, c = t.now());
      const dt = Md(q);
      if (dt <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const Dt = await t.deposit(x, E, dt);
      Dt && ue({ txid: Dt, amount: dt.toString(), at: t.now() }, E), Et("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => Te("Adding plays…", async () => {
      if (Gr(), !T()) throw new Error("Open the album you want to add plays to first.");
      if (!jl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const E = zL(x, B());
      if (f || u || w) throw new Error("Still sending a payment. Try again in a moment.");
      if (le().length || mt()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await mr(0, s.slot ?? 0, E), Et("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => Te("Confirm in the listening wallet…", async () => {
      if (!li()) throw new Error("Connect your wallet first.");
      await Lr(), await o.request("listening.approveSession", gs()), Ht(!0), Et("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => Te("Clearing…", async () => {
      for (const x of Vt())
        await t.chain.transaction(x.txid) || nt({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Et("Cleared ✓");
    }),
    switchOff: () => Te("Switching off…", async () => {
      Xr(), await (o == null ? void 0 : o.request("listening.stop")), Ht(!1), Et("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => Te("Showing your backup words in the box…", async () => {
      if (!(s != null && s.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await Fn();
      await x.request("listening.backup"), s = await Pn(x), Et("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, E) => {
      if ((s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (G("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Fn()).request("listening.signShelf", { action: x, ...E ? { release: E } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, E, q) => {
      if ((s == null ? void 0 : s.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (G("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (q.plays && q.plays !== "0" && G("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", A = "", t.changed();
      try {
        return await (await Fn()).request("listening.signEdition", { mode: x, content: E, terms: q });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      en = null, await wt(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => Te("Confirm in the listening wallet…", async () => {
      var j, ft, te, re;
      const E = He();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !E) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (G("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (it(E)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || u || w || le().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await Lr();
      const q = await t.awardNote(E, x), { balance: dt, nonce: Dt } = await t.chain.account(E);
      if (dt < ca) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const S = await (await Fn()).request("listening.signAward", {
        cls: q.cls,
        number: q.number,
        plays: q.plays,
        record: q.record,
        signature: q.signature,
        fee: ca.toString(),
        nonce: Dt.toString(),
        balance: dt.toString()
      }), I = mi(S.raw);
      if (S.hero !== E || S.number !== q.number || ((ft = (j = I.payload) == null ? void 0 : j.functionName) == null ? void 0 : ft.content) !== "claim" || ((re = (te = I.payload) == null ? void 0 : te.contractName) == null ? void 0 : re.content) !== $L.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(S.raw, S.txid), t.store.set(lr(E), JSON.stringify({ txid: S.txid, at: t.now() })), c = -1 / 0, ke && (ke = { ...ke, at: -1 / 0 }), Et("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => Te("Confirm in the listening wallet…", async () => {
      var ft, te, re;
      const E = He(), q = Yt();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !E) throw new Error("Unlock your player first.");
      if ((q == null ? void 0 : q.state) !== "claimed" || q.inscription === void 0) throw new Error("There is no record to send yet.");
      if (q.holds === !1) throw new Error("This record has already been sent.");
      if (q.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (V(E)) throw new Error("Your record is already on its way.");
      const dt = x.trim();
      if (!kr(dt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (dt === E) throw new Error("That is your player itself. Enter the address to send it to.");
      if (G("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || u || w || le().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Lr();
      const { balance: Dt, nonce: at } = await t.chain.account(E);
      if (Dt < ca) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const I = await (await Fn()).request("listening.signSendRecord", { inscription: q.inscription, recipient: dt, fee: ca.toString(), nonce: at.toString(), balance: Dt.toString() }), j = mi(I.raw);
      if (I.from !== E || I.recipient !== dt || I.inscription !== q.inscription || ((te = (ft = j.payload) == null ? void 0 : ft.functionName) == null ? void 0 : te.content) !== "transfer" || Ur((re = j.payload.functionArgs) == null ? void 0 : re[2]).value !== dt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(I.raw, I.txid), t.store.set($(E), JSON.stringify({ txid: I.txid, at: t.now() })), c = -1 / 0, ke && (ke = { ...ke, at: -1 / 0 }), Et("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (x, E) => Te("Confirm in the listening wallet…", async () => {
      var te, re, qe, Ze;
      const q = He();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !q) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(x) || x < 0) throw new Error("That cannot be sent.");
      if (K(q)[String(x)]) throw new Error("That is already on its way.");
      const dt = String(E ?? "").trim();
      if (!kr(dt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (dt === q) throw new Error("That is your player itself. Enter the address to send it to.");
      if (G("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (f || u || w || le().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Lr();
      const { balance: Dt, nonce: at } = await t.chain.account(q);
      if (Dt < ca) throw new Error("Your player needs a little STX for the network fee.");
      const I = await (await Fn()).request("listening.signSendRecord", { inscription: x, recipient: dt, fee: ca.toString(), nonce: at.toString(), balance: Dt.toString() }), j = mi(I.raw);
      if (I.from !== q || I.recipient !== dt || I.inscription !== x || ((re = (te = j.payload) == null ? void 0 : te.functionName) == null ? void 0 : re.content) !== "transfer" || Ur((qe = j.payload.functionArgs) == null ? void 0 : qe[0]).value !== String(x) || Ur((Ze = j.payload.functionArgs) == null ? void 0 : Ze[2]).value !== dt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(I.raw, I.txid), t.store.set(tt(q), JSON.stringify({ ...K(q), [String(x)]: { txid: I.txid, at: t.now(), to: dt } }));
      const ft = Yt();
      (ft == null ? void 0 : ft.state) === "claimed" && ft.inscription === x && (t.store.set($(q), JSON.stringify({ txid: I.txid, at: t.now() })), ke && (ke = { ...ke, at: -1 / 0 })), c = -1 / 0, Et(`#${x} sent ✓ It arrives in a minute or two.`);
    }),
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const x = He();
      return x ? K(x) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (x, E, q = {}) => {
      var at;
      const dt = He();
      if ((s == null ? void 0 : s.state) !== "unlocked" || !dt) throw new Error("Unlock your player first.");
      if (G("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const Dt = String(E ?? "").trim();
      if (!kr(Dt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (Dt === dt) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", A = "", t.changed();
      try {
        const I = await (await Fn()).request("listening.signGive", { release: x, to: Dt, ...q });
        if (((at = I == null ? void 0 : I.request) == null ? void 0 : at.release) !== x || I.request.to !== Dt || I.request.from !== dt) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return I;
      } finally {
        d = null, t.changed();
      }
    },
    lock: () => Te("Locking…", async () => {
      Xr(), await (o == null ? void 0 : o.request("listening.lock")), i = void 0, Et("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const E = String(x ?? "").trim();
      if (!(s != null && s.address)) return Et("", "Unlock the listening wallet first.");
      if (!kr(E)) return Et("", "Enter a standard mainnet address (it starts with SP).");
      if (E === s.address) return Et("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(ee(s.address), E), Et("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      s != null && s.address && t.store.set(ee(s.address), ""), t.changed();
    },
    returnFunds: (x) => Te("Check the return in the listening wallet…", async () => {
      if (!li()) throw new Error("Connect your wallet first.");
      if (!(s != null && s.address)) throw new Error("Unlock the listening wallet first.");
      if ($r()) return Cr(x);
      const E = zt();
      if (!E) throw new Error(Wt() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (E.kind !== "linked" && G("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Xt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await ao({ mode: x, to: E.to, linked: E.kind === "linked" }), x === "all" && Ht(!1), Et(x === "all" ? E.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, yn = [], jn = 10, uo = 30 * 6e4;
  let ss = !1, fo = 0;
  const os = (x) => t.now() < fo && (x === "intro" || x === "locked" || x === "link" || x === "fund" && $t()), Rn = () => f || !!d || u || w, Xr = () => {
    yn.length && (yn.length = 0, t.changed());
  };
  async function Ja(x) {
    if (!yn.some((E) => E.id === x.id) && !W().some((E) => E.id === x.id) && (yn.push({ ...x, at: t.now() }), yn.length > jn && yn.shift()), Rn() || Xt().length) {
      const E = yn.length;
      g = `Queued ${E === 1 ? "this song" : E + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await Os();
  }
  async function Os() {
    if (!ss) {
      ss = !0;
      try {
        for (; yn.length; ) {
          for (; yn.length && t.now() - yn[0].at > uo; ) yn.shift();
          if (!yn.length || Rn() || await ho(yn[0]) === "wait") return;
          yn.shift();
        }
      } finally {
        ss = !1, t.changed();
      }
    }
  }
  async function ho(x) {
    var E;
    f = !0;
    try {
      await wr();
      const q = Ir();
      if (q === "loading" || os(q)) return "wait";
      if (q !== "ready" || !ut() || !(s != null && s.session) || s.session.playsLeft < 1 || !R) return "done";
      const dt = Ae();
      if (dt ? W(M()).some((re) => la.includes(re.status)) : Xt().length) return "wait";
      H || (await t.chain.verify(), H = !0);
      const Dt = dt ? M() : s.address, { balance: at, nonce: S } = await t.chain.account(Dt);
      dt ? a = { for: Dt, value: at, at: t.now() } : (i = at, c = t.now());
      const I = await t.chain.owner(Pd, x.song);
      if (I === Dt || I === s.address || I === ot()) return "done";
      const j = await o.request("listening.signPlay", {
        core: Pd,
        song: x.song,
        receipt: x.id,
        fee: B().toString(),
        nonce: S.toString(),
        balance: at.toString(),
        ...dt ? { from: "root" } : {}
      }), ft = {
        id: x.id,
        address: Dt,
        kind: "play",
        core: Pd,
        song: x.song,
        recipient: I,
        amount: "50",
        fee: B().toString(),
        nonce: S.toString(),
        created: t.now(),
        status: "signed",
        raw: j.raw,
        txid: j.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(ft), nt(ft);
      const te = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await t.chain.broadcast(j.raw, j.txid), nt({ ...ft, status: "pending" }), g = `♪ Paid ${te}${dt ? " from your main credits" : ""}`, A = "";
      } catch (re) {
        nt({ ...ft, status: ua(re) ? "failed" : "unknown", note: re.message, ...ua(re) ? { raw: void 0 } : {} }), A = re.message;
      }
      return s = await Pn(o), "done";
    } catch (q) {
      const dt = q instanceof Error ? q.message : "payment unavailable";
      return (E = je()) != null && E.player ? (g = "Payment is taking a moment: " + dt, "wait") : (g = "This song played free: " + dt, "done");
    } finally {
      f = !1, t.changed();
    }
  }
  function ta(x) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Ir()) || G("like") ? !1 : (ws(x), !0);
  }
  async function ws(x) {
    const E = x.title ? `“${x.title}”` : `song #${x.song}`, q = (Ze) => {
      var Ds;
      A = Ze, g = "";
      try {
        (Ds = t.likeFailed) == null || Ds.call(t, x.song);
      } catch {
      }
      t.changed();
    }, dt = T(), Dt = Ir(), at = ot(), S = dt && (Dt === "fund" || Dt === "over") ? "ready" : Dt, I = Wt() ? M() : at;
    if (S === "locked") {
      y = { ...x, at: t.now() }, Et(`Unlock to like ${E}. It sends straight after.`);
      return;
    }
    if (S === "wrong-wallet") return q(Ps());
    if (S === "link") return q("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Wt() && G("standalone")) return q("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (S === "fund") return q("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (S === "over") return q("Return the excess first: the listening wallet holds more than 1 STX.");
    if (dt) {
      await Vr(!0);
      const Ze = lt();
      if (It(Ze))
        return t.changed(), q(wu);
    }
    if (S !== "ready" || !I) return q("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(s != null && s.session)) return q("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!R) return q("Pay-per-play is running in another tab. Like from that tab.");
    const j = W(M()).find((Ze) => Ze.kind === "like" && Ze.song === x.song);
    if (j && la.includes(j.status))
      return q(`Your last like for ${E} is still on its way. It can change again once it confirms.`);
    if (u) return q("One like at a time: your last one is still being sent.");
    if ((j == null ? void 0 : j.status) === "confirmed" && t.now() - (j.confirmedAt ?? 0) < VL)
      return q(`Your like for ${E} has only just confirmed. Try again in a moment.`);
    let ft;
    w = !0;
    try {
      ft = t.likeState ? (await t.likeState(I, x.song)).by : x.likedBy ?? [];
    } catch {
      ft = x.likedBy;
    } finally {
      w = !1;
    }
    if (!ft) return q(`Could not check ${E} right now. Try the heart again.`);
    const te = M(), qe = ((j == null ? void 0 : j.status) === "confirmed" && typeof j.liked == "boolean" && t.now() - (j.confirmedAt ?? j.created) < 5 * 6e4 ? j.liked : void 0) ?? ft.includes(te);
    if (!qe && ft.some((Ze) => Ze !== te)) return q(Wt() ? `${E} was liked from another wallet of yours. Unlike it there.` : `${E} was liked from your main wallet${ft.includes(at) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await di({ song: x.song, liked: !qe, title: x.title, artist: x.artist });
  }
  async function di(x) {
    var dt, Dt, at;
    if (u) {
      Et("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const E = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, q = t.wait ?? ((S) => new Promise((I) => setTimeout(I, S)));
    try {
      Et(`${x.liked ? "Liking" : "Unliking"} ${E}…`);
      const S = t.now() + 12e4;
      for (; f || (T() ? W(M()).some((qe) => la.includes(qe.status)) : Xt().length); ) {
        if (t.now() > S) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await q(5e3), await wr(!0);
      }
      if (!T() && Ir() !== "ready" || (s == null ? void 0 : s.state) !== "unlocked" || !s.session) throw new Error("Paying stopped before the like was sent.");
      const I = M(), { balance: j, nonce: ft } = await t.chain.account(I);
      if (T() ? a = { for: I, value: j, at: t.now() } : (i = j, c = t.now()), It(j)) throw new Error(wu);
      const te = await o.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: ct().toString(),
        nonce: ft.toString(),
        balance: j.toString()
      }), re = {
        id: Hd(),
        address: I,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: ct().toString(),
        nonce: ft.toString(),
        created: t.now(),
        status: "signed",
        raw: te.raw,
        txid: te.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(re), nt(re);
      try {
        await t.chain.broadcast(te.raw, te.txid), nt({ ...re, status: "pending" }), g = `${x.liked ? "♥ Liked" : "Unliked"} ${E}`, A = "";
        try {
          (dt = t.likeSent) == null || dt.call(t, x.song, x.liked);
        } catch {
        }
      } catch (qe) {
        if (nt({ ...re, status: ua(qe) ? "failed" : "unknown", note: qe.message, ...ua(qe) ? { raw: void 0 } : {} }), A = qe.message, ua(qe)) try {
          (Dt = t.likeFailed) == null || Dt.call(t, x.song);
        } catch {
        }
      }
      s = await Pn(o);
    } catch (S) {
      A = "Like not sent: " + (S instanceof Error ? S.message : "the listening wallet is unavailable");
      try {
        (at = t.likeFailed) == null || at.call(t, x.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), Os();
    }
  }
  return { snapshot: zr, refresh: wr, onListened: Ja, heart: ta, toggleLike: ws, ...ys };
}
const p2 = ["Connect", "Passkey", "Link & fund", "Listen"], g2 = ["Passkey", "Add 1 STX", "Listen"], ch = (t) => t ? g2 : p2;
function KL(t) {
  if (t.solo) return YL(t);
  const e = p2.length, n = (r, o, s = !1) => ({ at: r, blocked: s, caption: r >= e ? o : `Step ${r + 1} of ${e} · ${o}` });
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
function YL(t) {
  const e = g2.length, n = (r, o, s = !1) => ({ at: r, blocked: s, caption: r >= e ? o : `Step ${r + 1} of ${e} · ${o}` });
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
function qL(t, e) {
  return !e || e.at >= ch(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const WL = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function ZL(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !WL(r.id)));
}
const JL = {}, QL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, tC = (t) => {
  const e = JL;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, eC = (t) => `/hiro/${t}`, nC = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, rC = (t) => {
  const e = tC(t);
  if (e)
    return [nC(e)];
  const n = QL[t];
  return typeof window < "u" ? [`${window.location.origin}${eC(t)}`, ...n.filter((o) => !o.includes("hiro.so"))] : n;
}, sC = {}, Cy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, oC = "xtrata.log.enabled", iC = "xtrata.log.level", aC = "xtrata.log.tags", cC = "xtrata.log.dedupe", El = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, lC = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, uC = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, dC = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, fC = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, hC = () => {
  const t = sC ?? {}, e = El(oC) ?? t.VITE_LOG_ENABLED, n = El(iC) ?? t.VITE_LOG_LEVEL, r = El(aC) ?? t.VITE_LOG_TAGS, o = El(cC) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: lC(e),
    level: uC(n) ?? "warn",
    tags: fC(r),
    dedupe: dC(o)
  };
}, pC = (t, e, n) => !t.enabled || Cy[n] < Cy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), gC = (t, e, n, r) => {
  const o = hC();
  if (!pC(o, e, t) || wC(o.dedupe))
    return;
  const s = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(s, r) : i(s);
}, yC = /* @__PURE__ */ new Set();
let Ty = null;
const wC = (t, e, n, r, o) => (Ty !== t && (yC.clear(), Ty = t), !1), mC = (t, e, n) => gC("debug", t, e, n), bC = {}, xC = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, SC = (t) => {
  const e = bC, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : xC[t];
}, vC = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, kC = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return vC.test(n) ? n : null;
}, AC = (t) => t.replace(/\/+$/, ""), EC = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), By = (t) => {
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
}, da = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, $C = (t) => {
  var a, d;
  let e;
  try {
    e = Ur(R6(t));
  } catch {
    return null;
  }
  const n = da(e);
  if (!n || n.success === !1)
    return null;
  const r = da(n.value), o = da(r == null ? void 0 : r.value), s = da(o == null ? void 0 : o.value);
  if (!s)
    return null;
  const i = By((a = da(s.name)) == null ? void 0 : a.value), c = By((d = da(s.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : kC(`${i}.${c}`);
}, IC = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${AC(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, o = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [D1(x1(t.address))]
    }),
    signal: t.signal
  });
  if (!o.ok)
    throw new Error(`BNS primary lookup failed (${o.status})`);
  const s = await o.json();
  return !(s != null && s.okay) || typeof s.result != "string" ? null : $C(s.result);
}, LC = async (t) => {
  const e = t.address.trim();
  if (!ka(e))
    return null;
  const n = SC(t.network);
  if (!n)
    return null;
  let r = null;
  for (const o of rC(t.network))
    try {
      return await IC({
        baseUrl: o,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (s) {
      r = s;
    }
  return mC("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: EC(r)
  }), null;
};
function CC(t, e, n = {}) {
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
const Ny = Object.freeze({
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
}), My = Object.freeze({ 139: "melophonic" });
function _y(t, e = "") {
  const n = String(t);
  return Object.hasOwn(Ny, n) ? Ny[n] : Object.hasOwn(My, n) ? My[n] : e;
}
const Py = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Hy(t, e = "") {
  return Object.hasOwn(Py, String(t)) ? Py[String(t)] : e;
}
const gc = lL, TC = "Create a prefunded Xtrata radio gift batch", BC = (t) => ({
  domain: Ar({ name: Re(Ip), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({
    purpose: Re(TC),
    creator: Re(t.creator),
    count: Dn(t.count),
    amount: Dn(BigInt(t.amount)),
    label: Re(t.label),
    issued: Dn(t.issued),
    ...t.player ? { player: Re(t.player) } : {}
  })
}), y2 = (t, e, n = ts) => mn + BigInt(t) * Mn(n) + (e ? Wu : 0n), NC = (t, e = ts) => Number(($p - mn - (t ? Wu : 0n)) / Mn(e)), w2 = (t, e) => BigInt(t) * (e + pu);
function MC(t, e, n, r = ts) {
  const o = n ? Wu : 0n, s = e > mn + o ? e - mn - o : 0n, i = Number(s / Mn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * hu,
    fees: BigInt(i) * r,
    reserve: mn,
    float: o,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: pu,
    perCopy: e + pu,
    total: w2(t, e)
  };
}
const _C = (t) => t >= r2 && t <= $p, PC = 90, Uy = [30, 90], HC = "Extend my prefunded Xtrata radio gift batches; no spending permission", UC = (t) => ({
  domain: Ar({ name: Re(Ip), version: Re("1"), "chain-id": Dn(1) }),
  message: Ar({ purpose: Re(HC), creator: Re(t.creator), batch: Re(t.batch), days: Dn(t.days), issued: Dn(t.issued) })
}), Ec = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], $l = (t) => typeof t == "string" && Ec.some((e) => e.id === t), Ei = (t) => Ec.find((e) => e.id === t), OC = (t) => Ec.find((e) => t >= e.min) ?? Ec[Ec.length - 1];
function DC(t, e = ts) {
  return OC(t <= mn ? 0 : Number((t - mn) / Mn(e)));
}
const m2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], FC = "1000 Players";
function Lp(t = gc) {
  const e = [];
  for (const n of m2) {
    const r = y2(n.plays, !1);
    for (let o = n.count; o > 0; o -= t) {
      const s = Math.min(o, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: s, label: `${FC} ${String(i).padStart(2, "0")}`, amount: r, deposit: w2(s, r) });
    }
  }
  return e;
}
const Cp = (t = Lp()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: m2.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), jC = 23 * 36e5, Oy = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function RC(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < jC ? "unpaid" : "todo";
}
function zC(t, e, n) {
  var c;
  const r = e.filter((a) => a.label === t.label && a.player === null && a.count === t.count && a.amount === t.amount.toString() && a.codes.length === t.count).map((a) => ({ b: a, state: RC(a, n) })).filter((a) => a.state !== "todo").sort((a, d) => Oy(d.state) - Oy(a.state) || d.b.at - a.b.at), o = r[0];
  if (!o) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const s = (c = o.b.view) == null ? void 0 : c.copies, i = o.state === "live" ? `live · all ${t.count} waiting to be claimed` : o.state === "touched" ? `live, but only ${(s == null ? void 0 : s.waiting) ?? 0} of ${t.count} still waiting (${(s == null ? void 0 : s.claimed) ?? 0} claimed)` : o.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: o.state, batch: o.b, extras: r.length - 1, detail: o.b.error ? `${i} (${o.b.error})` : i };
}
function Dy(t, e, n = Lp()) {
  var d;
  const r = n.map((f) => zC(f, t, e)), o = [];
  for (const f of r)
    f.extras && o.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && o.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const s = r.every((f) => f.state === "live"), i = s ? r.flatMap((f) => f.batch.codes) : [], c = Cp(n).players;
  s && new Set(i).size !== c && o.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const a = s && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: a, codes: a ? i : [], problems: o };
}
function GC(t, e = Lp()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = Cp(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const o = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), s = r.tiers.map((d) => {
    var u;
    const f = (u = n.tiers) == null ? void 0 : u.find((w) => w.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = s.map((d) => `${d.got} ${Ei(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), a = n.total === r.players && o === 0 && !!n.tiers && s.every((d) => d.got === d.count) && c.length === 0;
  return a ? { ok: a, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: a, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${o ? `, ${o} no longer available` : ""}.` };
}
const Fy = 1800, Ud = /* @__PURE__ */ new Map();
async function b2(t) {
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
function VC(t, e, n, r, o) {
  const s = document.createElement("button");
  return s.type = "button", s.className = r, s.dataset.feedback = t, (() => {
    const c = Ud.get(t), a = !!c && c.until > Date.now();
    s.textContent = a ? c.label : e, s.classList.toggle("is-done", a && c.ok), s.classList.toggle("is-failed", a && !c.ok);
  })(), s.onclick = async () => {
    const c = await n();
    if (c) {
      Ud.set(t, { ...c, until: Date.now() + Fy });
      for (const a of document.querySelectorAll("button[data-feedback]"))
        a.dataset.feedback === t && (a.textContent = c.label, a.classList.remove("is-done", "is-failed", "is-pop"), a.offsetWidth, a.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Ud.delete(t), o();
      }, Fy + 50);
    }
  }, s;
}
const Hr = (t, e, n, r, o) => VC(t, e, async () => await b2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, o);
function mu() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const hi = "xtrata.radio.gift.incoming.v1", jy = (t) => "xtrata.radio.gift.mine.v1:" + t, Ry = (t) => "xtrata.radio.gift.batches.v1:" + t, Ct = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Sn = (t, e, n = "") => {
  const r = Ct("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, uc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, Sr = (t) => cs(t).replace(/\.?0+$/, "");
function XC(t) {
  let e = null;
  const n = ($) => [5e3, 1e4, 2e4, 3e4][$] ?? 6e4, r = (() => {
    try {
      const $ = new URL(location.href), V = new URLSearchParams($.hash.slice(1)).get("gift") ?? $.searchParams.get("gift");
      return V !== null && ($.searchParams.delete("gift"), history.replaceState(null, "", $.pathname + ($.search || ""))), vy(V) ? V : null;
    } catch {
      return null;
    }
  })(), o = (() => {
    try {
      const $ = JSON.parse(t.store.get(hi) || "null");
      return vy($ == null ? void 0 : $.code) ? $.code : null;
    } catch {
      return null;
    }
  })(), s = r ?? o;
  if (s) {
    e = { code: s }, t.store.set(hi, JSON.stringify({ code: s, at: t.now() }));
    let $ = 0;
    const V = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: s }), signal: AbortSignal.timeout(15e3) }).then(async (tt) => {
      const K = await tt.json().catch(() => ({}));
      if (tt.status === 404) {
        t.store.set(hi, null), e = { ...e, error: (K == null ? void 0 : K.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!tt.ok) throw new Error("busy");
      const it = K;
      e = { ...e, view: it, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(it.status) && t.store.set(hi, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void V(), n($++)));
    });
    V();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, c = () => {
    const $ = e == null ? void 0 : e.view;
    return !($ != null && $.player) || !i() ? null : { player: $.player, from: u($), plays: lc(BigInt($.amount)) };
  }, a = () => {
    const $ = e == null ? void 0 : e.view;
    return !$ || $.player || !i() ? null : { plays: lc(BigInt($.amount)), from: $.from ? t.who($.from) : null };
  }, d = () => {
    const $ = e == null ? void 0 : e.code;
    if (!$) return [];
    const V = `${location.origin}${location.pathname}#gift=${$}`;
    return [Hr("gift-pass-on", "Copy the link to pass on", () => V, "primary", t.changed)];
  }, f = () => {
    e = null, t.store.set(hi, null), t.changed();
  }, u = ($) => $.from ? t.who($.from) : $.label ? `Xtrata Radio · ${$.label}` : "Xtrata Radio";
  let w = {};
  const y = ($) => {
    if (w.box) return w.box;
    const V = Ct("div", "", "ppp-gift-check");
    w.box = V;
    const tt = () => {
      const K = window.turnstile;
      !K || w.rendered || (w.rendered = !0, K.render(V, { sitekey: $, callback: (it) => {
        w.token = it, t.changed();
      }, "expired-callback": () => {
        w.token = void 0;
      } }));
    };
    if (window.turnstile) tt();
    else {
      const K = document.createElement("script");
      K.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", K.async = !0, K.onload = tt, document.head.append(K);
    }
    return V;
  }, v = ($) => {
    queueMicrotask(() => void $());
  };
  let g;
  async function A($) {
    var K, it, wt, Yt, Ft, ne, Ge, pe, Ae;
    if (!e || e.claiming || !$.listening) return;
    const V = !!((K = e.view) != null && K.player);
    if (V && !$.root) return;
    e.claiming = !0, e.error = void 0, (it = t.claiming) == null || it.call(t, !0), t.changed();
    const tt = async (Ue) => {
      const Ne = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: w.token, ...Ue })
      });
      return { res: Ne, r: await Ne.json().catch(() => ({})) };
    };
    try {
      let Ue = 0, Ne = $.listening, un;
      if (V) {
        const dn = Number((wt = await t.json("/radio/gift/slots?root=" + encodeURIComponent($.root))) == null ? void 0 : wt.next);
        if (!Number.isSafeInteger(dn) || dn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Ue = dn;
        for (let $r = 0; ; $r++) {
          const es = await t.album.bind(Ue);
          if (Ne = es.address, un = await tt({ wallet: Ne, binding: es }), un.res.status === 409 && /just taken/.test(((Yt = un.r) == null ? void 0 : Yt.error) || "") && $r < 5) {
            Ue += 1;
            continue;
          }
          break;
        }
      } else un = await tt({ wallet: Ne });
      const { res: gn, r: _n } = un;
      if (gn.status === 503 && /sending another gift/.test((_n == null ? void 0 : _n.error) || "")) {
        e.waiting = !0, (Ft = t.claiming) == null || Ft.call(t, !0), clearTimeout(g), g = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!gn.ok) {
        const dn = String((_n == null ? void 0 : _n.error) || "");
        if (gn.status === 404 || gn.status === 410 || gn.status === 409 && /already had a gift|brand-new|already have this album/.test(dn))
          throw t.store.set(hi, null), new Error(dn || "This gift cannot be opened.");
        if (gn.status === 429 || gn.status === 403 || gn.status === 400 && !/wallet number/i.test(dn)) throw new Error(dn || `Could not open the gift (${gn.status}).`);
        const es = /topping up/.test(dn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(dn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(dn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(es), { retry: !0, slow: /topping up|not paid for yet/.test(dn) });
      }
      e.done = !0, t.store.set(hi, null), V ? await t.album.arrived(Ue, Ne, _n.txid, BigInt(_n.amount)) : t.giftSent(_n.txid, BigInt(_n.amount));
    } catch (Ue) {
      const Ne = Ue, un = Ne.name === "TypeError" || Ne.name === "AbortError" || Ne.name === "TimeoutError" || /wallet number/i.test(Ne.message);
      if (Ne.retry || un) {
        const gn = e.tries ?? 0;
        e.tries = gn + 1, e.retry = { text: Ne.retry ? Ne.message : "Still sending your gift… the network is slow, trying again." }, (ne = t.claiming) == null || ne.call(t, !0), clearTimeout(g), g = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, Ne.slow ? 6e4 : n(gn));
      } else
        e.error = Ne.message, (Ge = t.claiming) == null || Ge.call(t, !1);
      w.token = void 0;
      try {
        (Ae = (pe = window.turnstile) == null ? void 0 : pe.reset) == null || Ae.call(pe, w.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let O = null;
  function D($) {
    if (!$.listening || !$.depositPending || $.step !== "fund")
      return O = null, [];
    if (!O || O.wallet !== $.listening || t.now() - O.at > 3e4) {
      const tt = $.listening;
      O = { ...(O == null ? void 0 : O.wallet) === tt ? O : {}, wallet: tt, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(tt)).then((K) => {
        var it, wt;
        (O == null ? void 0 : O.wallet) === tt && (O.state = (it = K == null ? void 0 : K.gift) == null ? void 0 : it.state, O.problem = ((wt = K == null ? void 0 : K.gift) == null ? void 0 : wt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(O.state === "sending" && O.problem)) return [];
    const V = Ct("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return V.title = `Network reply: ${O.problem}`, [V];
  }
  function k($, V, tt = !1) {
    var ne, Ge;
    const K = V.player, it = BigInt(V.amount), wt = tt ? [] : [Ct("p", `🎁 ${u(V)} sent you “${K.title}”${K.subtitle ? ` by ${K.subtitle}` : ""}: ${Qr(K).length} ${Qr(K).length === 1 ? "song" : "songs"} and ${lc(it).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!$.root && ["fund", "ready", "over", "link"].includes($.step))) {
      if (tt) return wt;
      if (wt.push(Ct("p", $.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : $.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), $.step === "intro") {
        const pe = document.createElement("details");
        pe.className = "ppp-how";
        const Ae = document.createElement("summary");
        Ae.textContent = "How does this work?", pe.append(Ae, Ct("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), wt.push(pe);
      }
      return wt;
    }
    if ($.walletCannotAlbums)
      return wt.push(Ct("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), wt;
    const Ft = (Ge = (ne = $.gate) == null ? void 0 : ne.gifts) == null ? void 0 : Ge.turnstileSiteKey;
    return Ft && !w.token ? wt.push(Ct("p", "One quick check and it is yours:", "ppp-mute"), y(Ft)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => A($)), wt.push(...L($, "Sending your album…")), wt;
  }
  function L($, V) {
    const tt = [];
    return e.claiming || e.waiting ? tt.push(Ct("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : V, "ppp-cyan")) : e.retry && tt.push(Ct("p", e.retry.text, "ppp-warn"), Sn("Try now", () => {
      clearTimeout(g), e.retry = void 0, A($);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? tt.push(Ct("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")) : e.error && tt.push(Ct("p", e.error, "ppp-bad"), Sn("Try again", () => {
      e.error = void 0, A($);
    })), tt;
  }
  const N = ($) => {
    var V;
    return !!e && !e.done && !e.error && i() && !!$.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !$.linked && !$.creditedTo && ($.createdHere || $.brandNew || !!((V = e.view) != null && V.player)) && ($.balance ?? 0n) === 0n && !$.entries.length);
  };
  function Z($, V = {}) {
    var Ne, un, gn, _n;
    const tt = D($);
    if (!e || ["off", "elsewhere"].includes($.step)) return tt;
    const K = e.view;
    if (e.error && !K) return [Ct("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!K) return [Ct("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return tt;
    if (K.status === "claimed" || K.status === "claiming") return [Ct("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(K.status)) return [Ct("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (K.status === "pending-deposit") return [Ct("p", `🎁 ${u(K)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (K.player) return [...k($, K, !!V.bare), ...tt];
    const it = !!$.listening && (!($.createdHere || $.brandNew) || !!$.linked || !!$.creditedTo || ($.balance ?? 0n) > 0n || $.entries.length > 0), wt = it ? ((Ne = t.claimNew) == null ? void 0 : Ne.call(t, $)) ?? null : null, Yt = wt ? ((un = t.replaceOld) == null ? void 0 : un.call(t, $)) ?? null : null;
    if (wt && Yt)
      return [
        Ct("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Sn("Replace my old player", Yt, "primary"),
        Sn("Keep both players", wt, "quiet"),
        Sn("Not now", f, "quiet")
      ];
    if (wt)
      return [
        Ct("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Sn("Claim it as a new player", wt, "primary"),
        Sn("Not now", f, "quiet")
      ];
    if (it)
      return [Ct("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")];
    const Ft = BigInt(K.amount), ne = lc(Ft).toLocaleString(), Ge = Ct(
      "p",
      `🎁 ${u(K)} sent you ${Sr(Ft)} STX of on-chain music: about ${ne} paid plays.`,
      "ppp-gift"
    ), pe = V.bare ? [] : [Ge], Ae = !!$.listening && ($.createdHere || $.brandNew) && !$.linked && !$.creditedTo && $.step === "fund" && ($.balance ?? 1n) === 0n && !$.depositPending && !$.entries.length, Ue = (_n = (gn = $.gate) == null ? void 0 : gn.gifts) == null ? void 0 : _n.turnstileSiteKey;
    return Ae ? (Ue && !w.token ? pe.push(Ct("p", "One quick check and it is yours:", "ppp-mute"), y(Ue)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => A($)), pe.push(...L($, "Sending your gift…"))) : $.step === "intro" ? V.bare || pe.push(Ct("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : $.listening && $.linked ? pe.push(Ct("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")) : $.listening && ($.balance ?? 0n) > 0n && pe.push(Ct("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Sn("Forget this gift link here", f, "quiet")), pe;
  }
  async function et($, V, tt) {
    var K;
    try {
      const it = await t.json("/radio/gift/for?wallet=" + encodeURIComponent($));
      if ((K = it == null ? void 0 : it.gift) != null && K.returnTo) return { ok: !0, funder: it.gift.returnTo, txId: it.gift.txid ?? void 0, amount: it.gift.amount, distinct: 1 };
    } catch {
      if (tt) return { ok: !1 };
    }
    return V();
  }
  const Q = Ct("div", "", "ppp-gift-fold");
  let z = 250000n, b = "", C = "";
  const X = ($) => {
    try {
      const V = JSON.parse(t.store.get(jy($)) || "[]");
      return Array.isArray(V) ? V : [];
    } catch {
      return [];
    }
  }, U = ($, V) => t.store.set(jy($), JSON.stringify(V.slice(0, 50)));
  async function rt($) {
    const V = X($);
    for (const tt of V)
      if (!(tt.view && ["claimed", "refunded", "expired"].includes(tt.view.status)))
        try {
          tt.view = !tt.view || tt.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: tt.id, ...tt.txid ? { txid: tt.txid } : {} }) }) : await t.json("/radio/gift?id=" + tt.id), tt.error = void 0;
        } catch (K) {
          tt.error = K.message;
        }
    U($, V), t.changed();
  }
  async function J($) {
    if (b) return;
    b = "Starting your gift…", C = "", t.changed();
    let V = null;
    try {
      V = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: $, amount: z.toString() }) });
      const tt = X($);
      tt.unshift({ id: V.id, code: V.code, amount: z.toString(), at: t.now() }), U($, tt), b = "Approve the gift in your wallet…", t.changed();
      const K = await t.pay($, V.depositTo, BigInt(V.deposit), V.memo), it = X($), wt = it.find((Yt) => Yt.id === V.id);
      wt && (wt.txid = K, wt.view = { status: "pending-deposit", amount: z.toString(), source: "friend", from: $, label: "", expires: 0 }), U($, it), C = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", rt($);
    } catch (tt) {
      C = tt.message || "Not sent.";
    } finally {
      b = "", t.changed();
    }
  }
  const Kt = ($) => "xtrata.radio.gift.players.v1:" + $, Pt = ($) => {
    try {
      const V = JSON.parse(t.store.get(Kt($)) || "[]");
      return Array.isArray(V) ? V.filter((tt) => tt && /^[0-9a-f]{16}$/.test(tt.id)) : [];
    } catch {
      return [];
    }
  };
  async function Ut($, V) {
    var tt;
    if (!b) {
      b = "Checking the player…", C = "", t.changed();
      try {
        const K = V.tracks.split(/[\s,]+/).filter(Boolean).map((pe) => Number(pe.replace(/^#/, ""))), it = (V.explicit ?? "").split(/[\s,]+/).map((pe) => pe.replace(/^#/, "")).filter(Boolean).map(Number), wt = s2({ title: V.title.trim(), subtitle: V.subtitle.trim(), tracks: K, cover: (tt = V.cover) != null && tt.trim() ? Number(V.cover.trim().replace(/^#/, "")) : null, ...it.length ? { explicit: it } : {} });
        b = "Sign in your wallet…", t.changed();
        const Yt = { admin: $, hash: o2(wt), issued: t.now() }, Ft = await t.sign($, fL(Yt));
        b = "Making the player…", t.changed();
        const ne = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: wt, request: Yt, signature: Ft }) }), Ge = Pt($).filter((pe) => pe.id !== ne.id);
        Ge.unshift({ id: ne.id, title: ne.title, tracks: ne.tracks }), t.store.set(Kt($), JSON.stringify(Ge.slice(0, 30))), C = `${ne.existing ? "That player already exists" : "Player made"} ✓ “${ne.title}” · ${ne.tracks} songs. Pick it below for a batch.`;
      } catch (K) {
        C = K.message || "Not made.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const H = ($, V) => cL($ || location.origin + "/radio.html", V), R = ($) => {
    try {
      const V = JSON.parse(t.store.get(Ry($)) || "[]");
      return Array.isArray(V) ? V.filter((tt) => tt && /^[0-9a-f]{16}$/.test(tt.id) && Array.isArray(tt.codes)) : [];
    } catch {
      return [];
    }
  }, gt = ($, V) => t.store.set(Ry($), JSON.stringify([...V.filter((tt) => tt.codes.length), ...V.filter((tt) => !tt.codes.length)].slice(0, 80))), St = ($) => !!$.view && $.view.status === "live" && $.view.copies.waiting + $.view.copies.claiming + $.view.copies.refunding === 0, kt = ($, V) => t.json($, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(V) });
  let Mt = 0;
  async function fe($) {
    const V = R($);
    for (const K of V)
      if (!St(K))
        try {
          K.view = !K.view || K.view.status === "pending-deposit" ? await kt("/radio/gift/batch/confirm", { id: K.id, ...K.txid ? { txid: K.txid } : {} }) : await t.json("/radio/gift/batch?id=" + K.id), K.error = void 0;
        } catch (it) {
          K.error = it.message;
        }
    try {
      const K = await t.json("/radio/gift/batches?creator=" + encodeURIComponent($));
      for (const it of (K == null ? void 0 : K.batches) ?? []) {
        const wt = V.find((Yt) => Yt.id === it.id);
        if (wt) {
          wt.error || (wt.view = it);
          continue;
        }
        V.push({ id: it.id, codes: [], count: it.count, amount: it.amount, label: it.label, player: it.player, depositTo: "", deposit: it.deposit, memo: it.memo, at: 0, view: it });
      }
    } catch {
    }
    const tt = /* @__PURE__ */ new Map();
    for (const K of R($)) (!tt.has(K.id) || K.codes.length > tt.get(K.id).codes.length) && tt.set(K.id, K);
    for (const K of V) {
      const it = tt.get(K.id);
      it ? tt.set(K.id, { ...it, view: K.view ?? it.view, error: K.error, txid: it.txid ?? K.txid, codes: it.codes.length >= K.codes.length ? it.codes : K.codes, depositTo: it.depositTo || K.depositTo }) : tt.set(K.id, K);
    }
    gt($, [...tt.values()]), t.changed();
  }
  async function B($, V) {
    const tt = R($).find((K) => K.id === V);
    if (!(!tt || !tt.depositTo || b)) {
      b = "Approve the payment in your wallet…", C = "", t.changed();
      try {
        const K = await t.pay($, tt.depositTo, BigInt(tt.deposit), tt.memo), it = R($), wt = it.find((Yt) => Yt.id === V);
        wt && (wt.txid = K), gt($, it), C = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", fe($);
      } catch (K) {
        C = `${/cancel/i.test(K.message) ? "Payment cancelled." : K.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", t.changed();
      }
    }
  }
  async function G($, V, tt, K) {
    if (b) return;
    if (!V.ok) {
      C = V.reason, t.changed();
      return;
    }
    b = "Sign in your wallet…", C = "", t.changed();
    let it = null;
    try {
      const wt = { creator: $, count: V.count, amount: V.amount.toString(), label: tt, issued: t.now(), ...K ? { player: K } : {} }, Yt = await t.sign($, BC(wt));
      b = "Making your links…", t.changed(), it = await kt("/radio/gift/batch", { request: wt, signature: Yt });
      const Ft = R($);
      Ft.unshift({ id: it.id, codes: it.codes, count: V.count, amount: it.amount, label: tt, player: K ?? null, depositTo: it.depositTo, deposit: it.deposit, memo: it.memo, at: t.now() }), gt($, Ft);
    } catch (wt) {
      C = wt.message || "Not made.", b = "", t.changed();
      return;
    }
    b = "", t.changed(), await B($, it.id);
  }
  async function Y($, V, tt) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", C = "", t.changed();
      try {
        const K = { creator: $, batch: V, days: tt, issued: t.now() }, it = await t.sign($, UC(K));
        b = "Extending…", t.changed();
        const wt = await kt("/radio/gift/batch/extend", { request: K, signature: it }), Yt = R($);
        for (const Ft of (wt == null ? void 0 : wt.batches) ?? []) {
          const ne = Yt.find((Ge) => Ge.id === Ft.id);
          ne && (ne.view = Ft, ne.error = void 0);
        }
        gt($, Yt), C = wt != null && wt.extended ? `Extended ✓ ${wt.extended === 1 ? "That batch has" : `${wt.extended} batches have`} ${tt} more days.` : "There was nothing live to extend.";
      } catch (K) {
        C = /cancel/i.test(K.message || "") ? "Cancelled. Nothing changed." : K.message || "Not extended.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const P = ($) => Math.max(0, Math.ceil(($ - t.now()) / 864e5));
  function st($, V) {
    const tt = V.filter((wt) => {
      var Yt;
      return ((Yt = wt.view) == null ? void 0 : Yt.status) === "live" && wt.view.copies.waiting > 0;
    });
    if (!tt.length) return null;
    const K = Math.min(...tt.map((wt) => wt.view.expires)), it = Ct("p", "", "ppp-batch-extend");
    it.append(Ct("span", `${tt.length} live ${tt.length === 1 ? "batch" : "batches"} · the first runs out in ${P(K)} days. Extend ${tt.length === 1 ? "it" : "them all"}: `));
    for (const wt of Uy) {
      const Yt = Sn(`+${wt} days`, () => void Y($, "all", wt), "tiny");
      Yt.disabled = !!b, it.append(Yt);
    }
    return it;
  }
  const ot = () => W(!!T.value, lt.value, ct.value);
  function W($, V, tt) {
    const K = V === "max" ? NC($) : Number(V), it = y2(K, $), wt = Number(tt);
    return !Number.isInteger(wt) || wt < 1 || wt > gc ? { ok: !1, reason: `Make 1 to ${gc} copies at a time.`, album: $, plays: K, amount: it, count: wt } : _C(it) ? { ok: !0, reason: "", album: $, plays: K, amount: it, count: wt, bill: MC(wt, it, $) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: $, plays: K, amount: it, count: wt };
  }
  const nt = () => {
    var $;
    return (($ = t.batchDays) == null ? void 0 : $.call(t)) ?? PC;
  }, ut = ($ = ot()) => {
    if (!$.ok) return $.reason;
    const V = $.bill;
    return `Each copy: ${$.plays.toLocaleString()} paid plays (${Sr(V.holders)} to song holders, ${Sr(V.fees)} network fees)${$.album ? `, ${Sr(V.float)} for the album’s likes` : ""}, ${Sr(V.reserve)} kept so a listener can return what is left, + ${Sr(V.sendFee)} to send it = ${Sr(V.perCopy)} STX. ${$.count} copies = ${Sr(V.total)} STX, paid now in one payment. Copies nobody claims within ${nt()} days come back to you, and you can extend that at any time.`;
  }, Ht = ($, V) => V.codes.map((tt) => H($, tt)), Xt = Ct("input");
  Xt.type = "range", Xt.min = String(r2), Xt.max = String($p), Xt.step = "10000", Xt.value = String(z), Xt.setAttribute("aria-label", "Gift amount");
  const le = Ct("p", "", "ppp-gift-amount"), mt = Sn("", () => {
    const $ = t.main();
    $ && J($);
  }, "primary"), vt = () => {
    le.textContent = ue(), mt.textContent = `Gift ${Sr(z)} STX`;
  };
  Xt.oninput = () => {
    z = BigInt(Xt.value), vt();
  };
  const ue = () => `${Sr(z)} STX · about ${lc(z).toLocaleString()} paid plays · you pay ${Sr(z + pu)} STX with the network fee`;
  vt();
  const he = Ct("input");
  he.maxLength = 60, he.placeholder = "Title, e.g. Proof of Sound", he.setAttribute("aria-label", "Player title");
  const ln = Ct("input");
  ln.maxLength = 80, ln.placeholder = "Artist (optional)", ln.setAttribute("aria-label", "Player subtitle");
  const ze = Ct("textarea");
  ze.rows = 3, ze.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", ze.setAttribute("aria-label", "Songs");
  const $t = Ct("input");
  $t.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", $t.setAttribute("aria-label", "Explicit songs");
  const M = Ct("input");
  M.inputMode = "numeric", M.placeholder = "Cover inscription number (optional), shown when the album loads", M.setAttribute("aria-label", "Cover inscription");
  const T = Ct("select");
  T.setAttribute("aria-label", "Batch album");
  const lt = Ct("select");
  lt.setAttribute("aria-label", "Plays per copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ..._d])].sort((V, tt) => V - tt)) lt.append(uc(`${$.toLocaleString()} plays`, String($)));
  lt.append(uc("Max (1 STX)", "max")), lt.value = String(_d[0]);
  const ct = Ct("input");
  ct.type = "number", ct.min = "1", ct.max = String(gc), ct.value = "10", ct.setAttribute("aria-label", "Copies");
  const It = Ct("input");
  It.maxLength = 40, It.placeholder = "Label, e.g. Opera launch", It.setAttribute("aria-label", "Batch label");
  const Vt = Ct("p", "", "ppp-mute"), oe = () => {
    Vt.textContent = ut();
  };
  for (const $ of [T, lt, ct])
    $.oninput = oe, $.onchange = oe;
  oe();
  let Wt = null, Pe = 0;
  async function ee() {
    Pe = t.now();
    try {
      Wt = GC(await t.json("/radio/giveaway/players"));
    } catch {
      Wt = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const In = ($, V) => {
    var K;
    if (((K = Dy(R($), t.now()).next) == null ? void 0 : K.n) !== V.n) {
      C = "That batch is already made. Check again.", t.changed();
      return;
    }
    G($, W(!1, String(V.plays), String(V.count)), V.label);
  };
  function Ln($) {
    var Yt;
    const V = Dy(R($), t.now()), tt = Cp(), K = Ct("div", "", "ppp-drop");
    K.append(
      Ct("p", `The ${tt.players.toLocaleString("en-GB")} players (admin) · ${V.done} of ${tt.batches} batches live`, "ppp-cyan"),
      Ct("p", `${tt.tiers.map((Ft) => `${Ft.count} ${Ei(Ft.id).name}`).join(", ")}. ${tt.batches} batches, ${Sr(tt.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const it = Ct("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Ft of V.steps) {
      const ne = Ct("li"), Ge = Ft.state === "live" ? "✓" : Ft.state === "touched" ? "!" : Ft.state === "todo" ? "○" : "…";
      if (ne.append(Ct("span", `${Ge} ${Ft.step.n}. ${Ei(Ft.step.tier).name} · ${Ft.step.count} × ${Ft.step.plays.toLocaleString("en-GB")} plays · ${Sr(Ft.step.deposit)} STX`, "t"), Ct("span", Ft.detail, Ft.state === "live" ? "ppp-ok" : Ft.state === "touched" ? "ppp-warn" : "ppp-mute")), Ft.state === "todo" && ((Yt = V.next) == null ? void 0 : Yt.n) === Ft.step.n) {
        const pe = Sn("Sign and pay", () => In($, Ft.step), "tiny");
        pe.disabled = !!b, ne.append(pe);
      }
      if (Ft.state === "unpaid" && Ft.batch) {
        const pe = Sn("Pay now", () => void B($, Ft.batch.id), "tiny");
        pe.disabled = !!b, ne.append(pe);
      }
      it.append(ne);
    }
    K.append(it);
    for (const Ft of V.problems) K.append(Ct("p", Ft, "ppp-warn"));
    V.ready ? K.append(
      Ct("p", `All ${tt.batches} batches are live: ${V.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Hr("drop-copy", `Copy the ${V.codes.length.toLocaleString("en-GB")} links`, () => V.codes.join(`
`), "tiny", t.changed)
    ) : K.append(Ct("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - Pe > 6e4 && ee(), Wt && K.append(Ct("p", Wt.text, Wt.ok ? "ppp-ok" : "ppp-mute"));
    const wt = Sn("Check again", () => {
      Mt = t.now(), fe($), ee();
    }, "tiny");
    return wt.disabled = !!b, K.append(wt), K;
  }
  function zt($, V, tt) {
    const K = V.view, it = K == null ? void 0 : K.copies, wt = V.error ? V.error : !K || K.status === "pending-deposit" ? V.txid ? "payment confirming…" : "waiting for your payment" : `${it.claimed} of ${K.count} claimed${it.refunding + it.refunded ? ` · ${it.refunded} refunded${it.refunding ? `, ${it.refunding} on their way` : ""}` : ""}`, Yt = Ct("li");
    if (Yt.append(Ct("span", `${V.label || "Batch"} · ${V.count} × ${Sr(BigInt(V.amount))} STX`, "t"), Ct("span", wt, "ppp-mute")), !V.txid && V.depositTo && (!K || K.status === "pending-deposit") && Yt.append(Sn("Pay now", () => void B($, V.id), "tiny")), (K == null ? void 0 : K.status) === "live" && it.waiting > 0) {
      Yt.append(Ct("span", `${P(K.expires)} days left`, "ppp-mute"));
      for (const Ft of Uy) {
        const ne = Sn(`+${Ft}`, () => void Y($, V.id, Ft), "tiny");
        ne.title = `Extend this batch by ${Ft} days (a signature, no payment)`, ne.setAttribute("aria-label", `Extend ${V.label || "this batch"} by ${Ft} days`), ne.disabled = !!b, Yt.append(ne);
      }
    }
    if (V.codes.length && (K == null ? void 0 : K.status) === "live") {
      const Ft = Ht(tt, V);
      Yt.append(
        Hr("batch-copy:" + V.id, "Copy all links", () => Ft.join(`
`), "tiny", t.changed),
        Hr("batch-csv:" + V.id, "Copy as CSV", () => ["copy,link", ...Ft.map((ne, Ge) => `${Ge + 1},${ne}`)].join(`
`), "tiny", t.changed)
      );
    } else V.codes.length || Yt.append(Ct("span", "links were made on another device", "ppp-mute"));
    return Yt;
  }
  const Le = Ct("select");
  Le.setAttribute("aria-label", "Plays in each copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ..._d])].sort((V, tt) => V - tt)) Le.append(uc(`${$.toLocaleString()} plays`, String($)));
  Le.value = "50";
  const je = Ct("input");
  je.type = "number", je.min = "1", je.max = String(gc), je.value = "10", je.setAttribute("aria-label", "How many copies");
  const He = Ct("input");
  He.maxLength = 40, He.placeholder = "A note recipients see, e.g. Launch week (optional)", He.setAttribute("aria-label", "Note for recipients");
  const ke = Ct("p", "", "ppp-mute");
  function en($, V, tt) {
    const K = () => W(!0, Le.value, je.value), it = () => {
      ke.textContent = ut(K());
    };
    for (const Ae of [Le, je])
      Ae.oninput = it, Ae.onchange = it;
    it();
    const wt = () => (He.value.trim() || V.title).replace(/[^ -~]/g, "").slice(0, 40), Yt = Sn("Sign, pay and make links", () => {
      G($, K(), wt(), V.id);
    }, "primary");
    Yt.disabled = !!b;
    const Ft = (Ae, Ue) => {
      const Ne = Ct("label", Ae);
      return Ne.append(Ue), Ne;
    }, ne = [
      Ct("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Ft("Plays in each ", Le),
      Ft("Copies ", je),
      He,
      ke,
      Yt
    ];
    t.now() - Mt > 3e4 && (Mt = t.now(), fe($));
    const Ge = R($).filter((Ae) => Ae.player === V.id);
    if (Ge.length) {
      const Ae = Ct("ul", "", "ppp-gift-list");
      for (const Ue of Ge.slice(0, 10)) Ae.append(zt($, Ue, tt));
      ne.push(Ae);
    }
    const pe = st($, R($));
    return pe && ne.push(pe), b && ne.push(Ct("p", b, "ppp-cyan")), C && ne.push(Ct("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), ne;
  }
  function Qn($) {
    var it, wt;
    const V = (it = $.gate) == null ? void 0 : it.gifts;
    if (!(V != null && V.enabled) || !V.admin || ["off", "elsewhere", "unsupported"].includes($.step)) return null;
    const tt = t.main(), K = [Ct("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!tt)
      K.push(Ct("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Sn("Connect Stacks wallet", mu, "primary"));
    else if (V.admin) {
      const Yt = Ct("div", "", "ppp-gift-admin"), Ft = (Ue, Ne) => {
        const un = Ct("label", Ue);
        return un.append(Ne), un;
      }, ne = Pt(tt);
      Yt.append(
        Ct("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        he,
        ln,
        ze,
        M,
        $t,
        Sn("Sign and make player", () => void Ut(tt, { title: he.value, subtitle: ln.value, tracks: ze.value, cover: M.value, explicit: $t.value }))
      );
      const Ge = Sn("Sign, pay and make links", () => {
        G(tt, ot(), It.value.trim(), T.value || void 0);
      });
      Ge.disabled = !!b;
      const pe = T.value;
      T.replaceChildren(uc("No album (starter copies)", ""), ...ne.map((Ue) => uc(`${Ue.title} · ${Ue.tracks} songs`, Ue.id))), ne.some((Ue) => Ue.id === pe) && (T.value = pe), oe(), Yt.append(
        Ct("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${nt()} days unless you extend`, "ppp-cyan"),
        Ft("Album ", T),
        Ft("Plays each ", lt),
        Ft("Copies ", ct),
        It,
        Vt,
        Ge
      ), t.now() - Mt > 3e4 && (Mt = t.now(), fe(tt));
      const Ae = R(tt);
      if (Ae.length) {
        const Ue = Ct("ul", "", "ppp-gift-list");
        for (const un of Ae.slice(0, 20)) Ue.append(zt(tt, un, ((wt = $.gate) == null ? void 0 : wt.radioUrl) ?? null));
        Yt.append(Ue);
        const Ne = st(tt, Ae);
        Ne && Yt.append(Ne);
      }
      Yt.append(Ln(tt)), K.push(Yt);
    }
    return b && K.push(Ct("p", b, "ppp-cyan")), C && K.push(Ct("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), Q.replaceChildren(...K), Q;
  }
  return { banner: Z, funder: et, renderFold: Qn, copies: en, liveGift: i, incomingAlbum: c, incomingStarter: a, setAside: f, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: N };
}
const KC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function YC(t) {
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
const qC = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((o) => !o.hidden).flatMap((o) => [o.title, o.artist])].filter(Boolean).join(" ").toLowerCase();
};
function WC(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((s) => (!e.pinnedOnly || e.pins.has(s.slot)) && (() => {
    const i = qC(s);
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
function ZC(t, e = 100) {
  const n = Object.entries(t).sort((r, o) => o[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, o]) => [Number(r), o]));
}
const lh = /* @__PURE__ */ new Set(), Pc = (t) => (lh.add(t), () => {
  lh.delete(t);
}), bu = () => {
  for (const t of [...lh])
    try {
      t();
    } catch {
    }
}, zy = "xtrata:al-thumb:v1:", Tp = "-", dc = 96, JC = 24 * 1024 * 1024, Kn = /* @__PURE__ */ new Map(), Gy = /* @__PURE__ */ new Set(), uh = [];
let Od = !1, Dd;
const Hc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(zy + t);
    window.localStorage.setItem(zy + t, e);
  } catch {
  }
  return null;
};
function Bp(t) {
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
          r.width = r.height = dc, o.fillStyle = "#143a40", o.fillRect(0, 0, dc, dc), o.drawImage(s, (s.naturalWidth - c) / 2, (s.naturalHeight - c) / 2, c, c, 0, 0, dc, dc), e(r.toDataURL("image/jpeg", 0.82));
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
async function QC(t) {
  var a, d, f, u, w;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((a = e.body) == null ? void 0 : a.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((f = e.body) == null ? void 0 : f.cancel()), "";
  let r = "", o = 0;
  const s = (y) => {
    let v = 0;
    for (; ; ) {
      const g = r.slice(v).search(/<img\b/i);
      if (g < 0)
        return r = y ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const A = v + g, O = r.indexOf(">", A);
      if (O < 0)
        return r = r.slice(A), null;
      const D = r.slice(A, O + 1), k = D.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const L = D.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (L) return "/inscription/" + L[1];
      v = O + 1;
    }
  }, i = (w = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : w.call(u);
  if (!i)
    return r = await e.text(), s(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: y, value: v } = await i.read();
    if (y) break;
    o += v.byteLength, r += c.decode(v, { stream: !0 });
    const g = s(!1);
    if (g)
      return await i.cancel(), g;
    if (o > JC)
      return await i.cancel(), null;
  }
  return r += c.decode(), s(!0) ?? "";
}
async function tT() {
  if (!Od) {
    Od = !0;
    try {
      for (; uh.length; ) {
        const t = uh.shift();
        if (!Kn.has(t))
          try {
            const e = await QC(t);
            if (e === null) continue;
            if (!e) {
              Kn.set(t, ""), Hc(t, Tp), bu();
              continue;
            }
            const n = await Bp(e);
            Kn.set(t, n), n.startsWith("data:image/jpeg") && Hc(t, n), bu();
          } catch {
          }
      }
    } finally {
      Od = !1;
    }
  }
}
function Wo(t, e) {
  if (e && !Kn.get(t) ? (Kn.set(t, e), Bp(e).then((r) => {
    r !== e && (Kn.set(t, r), r.startsWith("data:image/jpeg") && Hc(t, r), bu());
  })) : e === "" && !Kn.has(t) && Kn.set(t, ""), Kn.has(t)) return Kn.get(t);
  const n = Hc(t);
  if (n != null) {
    const r = n === Tp ? "" : n;
    return Kn.set(t, r), r;
  }
  return Gy.has(t) || (Gy.add(t), uh.push(t), Dd || (Dd = setTimeout(() => {
    Dd = void 0, tT();
  }, 1200))), "";
}
function Fd(t) {
  if (Kn.has(t)) return Kn.get(t);
  const e = Hc(t);
  if (e == null) return null;
  const n = e === Tp ? "" : e;
  return Kn.set(t, n), n;
}
const jd = /* @__PURE__ */ new Map(), Rd = /* @__PURE__ */ new Set();
function yc(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : jd.has(t) ? jd.get(t) : (Rd.has(t) || (Rd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, o, s, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((o = e.body) == null ? void 0 : o.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((s = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : s[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    jd.set(t, e), bu();
  }).catch(() => {
    Rd.delete(t);
  })), "");
}
const fa = 12, eT = 5e3, or = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ha = (t, e, n = "") => {
  const r = or("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function nT(t) {
  let e, n = [], r = 0, o = !1, s = !1, i = -1 / 0, c = "", a = "recent", d = !1, f = fa;
  const u = or("div", "", "ppp-shelf-box");
  Pc(() => t.changed());
  const w = (U) => "xtrata.radio.shelf.pins.v1:" + U, y = (U) => "xtrata.radio.shelf.recent.v1:" + U, v = (U, rt) => {
    try {
      return JSON.parse(t.store.get(U) || "null") ?? rt;
    } catch {
      return rt;
    }
  }, g = (U) => new Set(v(w(U), []).filter((rt) => Number.isSafeInteger(rt))), A = (U) => {
    const rt = v(y(U), {}), J = {};
    for (const [Kt, Pt] of Object.entries(rt)) Number.isSafeInteger(Number(Kt)) && typeof Pt == "number" && (J[Number(Kt)] = Pt);
    return J;
  };
  async function O(U) {
    if (!o) {
      o = !0, s = !1;
      try {
        const rt = [];
        let J = 0, Kt = 0;
        for (let Pt = 0; Pt < eT / 100 + 1; Pt++) {
          const Ut = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(U)}&after=${J}&limit=100`);
          if (rt.push(...YC(Ut == null ? void 0 : Ut.shelf)), Kt = Number(Ut == null ? void 0 : Ut.total) || rt.length, !(Ut != null && Ut.next) || !Number.isSafeInteger(Ut.next)) break;
          J = Ut.next;
        }
        U === e && (n = rt, r = Kt, i = t.now());
      } catch {
        s = !0;
      } finally {
        o = !1, t.changed();
      }
    }
  }
  const D = () => {
    i = -1 / 0;
  }, k = or("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    c = k.value, f = fa, t.changed();
  };
  const L = or("select");
  L.setAttribute("aria-label", "Sort albums");
  for (const U of KC) {
    const rt = document.createElement("option");
    rt.value = U.value, rt.textContent = U.label, L.append(rt);
  }
  L.onchange = () => {
    a = L.value, f = fa, t.changed();
  };
  const N = ha("", () => {
    d = !d, f = fa, t.changed();
  }, "tiny"), Z = or("div", "", "ppp-shelf-tools");
  Z.append(k, L, N);
  const et = or("div"), Q = or("div");
  function z(U) {
    const rt = U.step === "off" || U.step === "elsewhere" ? void 0 : U.root;
    if (rt !== e && (e = rt, n = [], r = 0, i = -1 / 0, f = fa), !rt || U.walletCannotAlbums) return null;
    if (!o && t.now() - i > 5 * 6e4 && O(rt), !n.length)
      return s ? (Q.replaceChildren(or("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), ha("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(Q), u) : null;
    const J = g(rt), Kt = A(rt), Pt = WC(n.filter((H) => {
      var R;
      return !((R = t.archived) != null && R.call(t, H.player.id));
    }), { query: c, sort: a, pinnedOnly: d, pins: J, recents: Kt });
    k.value !== c && (k.value = c), L.value = a, N.textContent = d ? "★ Pinned only" : "☆ Pinned only", N.setAttribute("aria-pressed", String(d));
    const Ut = [];
    if (U.slot > 0 && Ut.push(ha("← My player", () => t.open(0), "quiet")), !Pt.length) Ut.push(or("p", "No album matches that.", "ppp-mute"));
    else {
      const H = or("ul", "", "ppp-shelf-list");
      for (const R of Pt.slice(0, f)) {
        const gt = or("li", "", R.slot === U.slot ? "now" : ""), St = J.has(R.slot), kt = ha(St ? "★" : "☆", () => {
          const W = new Set(J);
          St ? W.delete(R.slot) : W.add(R.slot), t.store.set(w(rt), JSON.stringify([...W])), t.changed();
        }, "tiny");
        kt.setAttribute("aria-label", St ? `Unpin ${R.player.title}` : `Pin ${R.player.title}`);
        const Mt = [R.player.subtitle, `${Qr(R.player).length} ${Qr(R.player).length === 1 ? "song" : "songs"}`, R.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), fe = R.slot === U.slot, B = ha(fe ? "Playing" : "Select", () => {
          t.store.set(y(rt), JSON.stringify(ZC({ ...Kt, [R.slot]: t.now() }))), t.open(R.slot);
        }, fe ? "tiny ppp-pick" : "tiny primary ppp-pick");
        B.disabled = fe, B.setAttribute("aria-label", fe ? `${R.player.title}, playing now` : `Open ${R.player.title}`);
        const G = Qr(R.player)[0], Y = R.player.cover ?? (G == null ? void 0 : G.id), P = Y ? Wo(String(Y)) : "", st = or("span", "", "ppp-shelf-art");
        if (P) {
          const W = document.createElement("img");
          W.src = P, W.alt = "", W.decoding = "async", st.append(W);
        } else st.textContent = "💿";
        const ot = or("span", "", "ppp-shelf-txt");
        ot.append(or("span", R.player.title, "t"), or("span", Mt, "ppp-mute")), gt.append(kt, st, ot, B), H.append(gt);
      }
      Ut.push(H), Pt.length > f && Ut.push(ha(`Show more (${Pt.length - f} left)`, () => {
        f += fa, t.changed();
      }, "quiet"));
    }
    return s && Ut.push(or("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), et.replaceChildren(...Ut), u.firstChild !== Z && u.replaceChildren(Z, et), u;
  }
  return { render: z, invalidate: D, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const U = A(e), rt = [...n].filter((J) => J.player).sort((J, Kt) => (U[Kt.slot] ?? 0) - (U[J.slot] ?? 0) || Kt.slot - J.slot)[0];
    return rt ? { slot: rt.slot, title: rt.player.title } : null;
  }, all: () => n };
}
const Vy = "http://www.w3.org/2000/svg", rT = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function xu(t = "", e = !1) {
  const n = document.createElementNS(Vy, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, o] of rT) {
    const s = document.createElementNS(Vy, "path");
    s.setAttribute("fill-rule", "evenodd"), s.setAttribute("fill", e ? "currentColor" : r), s.setAttribute("d", o), n.append(s);
  }
  return n;
}
const ve = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Hn = (t, e, n, r = !1) => {
  const o = ve("button", t, e);
  return o.type = "button", o.disabled = r, o.onclick = n, o;
}, x2 = (t) => t.toLocaleString(), Xy = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, sT = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function Su(t, e) {
  const n = ve("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, o) => {
    const s = ve("li", o < e ? "is-done" : o === e ? "is-now" : "");
    s.append(ve("i", "", o < e ? "✓" : String(o + 1)), ve("span", "", r)), n.append(s);
  }), n;
}
function oT() {
  const t = ve("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(ve("span", "tier-disc__mark", "?")), t;
}
const Vn = {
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
}, iT = (t) => t ? `Disc ${t} is yours` : Vn.gift.title, aT = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${x2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", cT = (t) => t ? `${x2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Ky(t, e = !1) {
  const n = ve("div", "al-now" + (e ? " al-now--big" : "")), r = ve("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const o = ve("div", "al-now__t");
  o.append(ve("b", "", t.title || "Playing now"), ve("span", "", t.artist));
  const s = ve("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return s.setAttribute("aria-hidden", "true"), s.append(ve("s"), ve("s"), ve("s")), n.append(r, o, s), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const lT = (t) => t ? `You got a ${t.name} player` : Vn.landed.title;
function uT(t, e = !0) {
  const n = ve("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(ve("span", "tier-disc__mark", t.mark)), n;
}
function dT(t) {
  const e = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, o = !1) {
      var f, u;
      if (!r) {
        n && !o && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n = !1, delete e.dataset.welcome;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.welcome = r.mode, r.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const s = ve("header", "al-top"), i = ve("a", "al-brand");
      i.href = "/radio", i.append(xu("al-logo"), ve("span", "", "Xtrata "), ve("b", "", "Music")), s.append(i);
      const c = ve("div", "al-body al-body--welcome"), a = ve("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        a.append(ve("p", "al-welcome-wait", Vn.checking));
      else {
        const w = sT(d);
        w >= 0 && a.append(Su(d === "new" ? Xy.fresh : Xy.gift, w)), r.tier && (d === "landed" || d === "back" || d === "empty") ? a.append(uT(r.tier)) : d === "gift" || d === "arriving" ? a.append(oT()) : d === "new" && a.append(xu("al-hero-mark"));
        const y = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (a.append(ve("h1", "", d === "landed" ? lT(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? iT(r.spot) : v ? Vn.installedNew.title : Vn[d].title)), y && d === "arriving" ? a.append(Ky(y, !0)) : a.append(ve("p", "", d === "gift" ? aT(r.plays, r.from, r.mystery) : d === "landed" ? cT(r.plays) : v ? Vn.installedNew.body : Vn[d].body)), y && d !== "arriving" && a.append(Ky(y)), r.status.length) {
          const g = ve("div", "al-status");
          g.setAttribute("role", "status"), g.append(...r.status), a.append(g);
        }
        if (r.asking) a.append(ve("p", "al-hint al-hint--ask", Vn.asking));
        else if (d === "back" && r.claimNew) {
          const g = Vn.backClaim;
          a.append(ve("p", "al-hint", g.body)), r.canStart && r.replaceOld ? a.append(Hn("al-primary", g.replace, r.replaceOld, r.busy), ve("p", "al-hint", g.replaceHint), Hn("al-link", g.both, r.claimNew, r.busy), Hn("al-link", g.unlock, r.unlock, r.busy)) : r.canStart && a.append(Hn("al-primary", g.primary, r.claimNew, r.busy), ve("p", "al-hint", g.hint), Hn("al-link", g.unlock, r.unlock, r.busy)), a.append(Hn("al-link", Vn.back.full, r.full));
        } else if (d === "gift") {
          const g = Vn.gift;
          if (r.canStart) {
            const A = Hn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? g.play : g.primary, r.start, r.busy);
            a.append(A, ve("p", "al-hint", g.hint));
          }
          r.canStart ? a.append(Hn("al-link", g.returning, r.returning, r.busy)) : a.append(Hn("al-link", g.full, r.full));
        } else if (d === "new" && r.installed) {
          const g = Vn.installedNew;
          r.canStart && a.append(Hn("al-primary", g.primary, r.returning, r.busy), ve("p", "al-hint", g.hint), Hn("al-link", g.fresh, r.start, r.busy)), a.append(Hn("al-link", Vn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const g = Vn[d];
          r.canStart && a.append(Hn("al-primary", g.primary, d === "back" ? r.unlock : r.start, r.busy), ve("p", "al-hint", g.hint)), r.canStart && a.append(Hn("al-link", g.returning, r.returning, r.busy)), a.append(Hn("al-link", g.full, r.full));
        } else if (d === "landed") {
          if (a.append(Hn("al-primary", (f = r.now) != null && f.playing ? Vn.landed.playing : Vn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            a.append(ve("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const g of r.albums) {
              const A = Hn("al-album", "", g.run);
              if (g.cover) {
                const D = ve("img", "al-album__art");
                D.src = g.cover, D.alt = "", A.classList.add("al-album--art"), A.append(D);
              }
              const O = ve("span", "al-album__t");
              O.append(ve("b", "", g.title), ve("span", "", g.by)), A.append(O), a.append(A);
            }
          }
        } else d === "empty" && a.append(Hn("al-primary", Vn.empty.primary, r.restock), Hn("al-link", Vn.empty.full, r.full));
      }
      c.append(a), t.hidden = !1, t.replaceChildren(s, c);
    }
  };
}
const fT = 20, hT = ["Album", "Passkey", "Listen"], qn = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, vn = {
  grid: qn('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: qn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: qn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: qn('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: qn('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: qn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: qn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: qn('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: qn('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: qn('<path d="M6 9l6 6 6-6"/>', 18),
  right: qn('<path d="M9 6l6 6-6 6"/>', 16),
  close: qn('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: qn('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: qn('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: qn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: qn('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: qn('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function bt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [o, s] of Object.entries(e))
    s == null || s === !1 || (o === "class" ? r.className = String(s) : o === "html" ? r.innerHTML = String(s) : o.startsWith("on") && typeof s == "function" ? r[o.toLowerCase()] = s : o === "disabled" ? r.disabled = !!s : r.setAttribute(o, s === !0 ? "" : String(s)));
  for (const o of n) o != null && o !== !1 && r.append(o);
  return r;
}
const sr = (t, ...e) => bt("button", { type: "button", ...t }, ...e), Il = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, fc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, pT = { music: "My music", device: "This device", gifts: "Albums (admin)" }, gT = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Yy(t, e, n = {}) {
  const r = !!n.list;
  let o = null, s = "", i = !1;
  const c = document.documentElement;
  function a(b) {
    var X, U, rt;
    if (!b || !Number.isSafeInteger(b)) return "";
    const C = (rt = (U = (X = e.radio()) == null ? void 0 : X.getState) == null ? void 0 : U.call(X)) == null ? void 0 : rt.albumCover;
    return C != null && C.url && Number(C.tokenId) === b ? C.url : yc(b);
  }
  Pc(() => z());
  function d(b) {
    var X;
    s = b, b ? c.dataset.sheet = b : delete c.dataset.sheet;
    const C = document.querySelector(".side");
    if (b && b !== "more") {
      for (const J of gT[b]) {
        const Kt = C == null ? void 0 : C.querySelector(J);
        Kt && (Kt.open = !0);
      }
      const U = document.getElementById("sheetTitle");
      U && (U.textContent = pT[b]);
      const rt = document.getElementById("sheetExtra");
      rt && rt.replaceChildren(...b === "music" ? [u()] : []), (X = C == null ? void 0 : C.scrollTo) == null || X.call(C, { top: 0 });
    }
    z();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && s && c.dataset.view === "album" && d("");
  });
  const u = () => sr(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    bt("span", { class: "al-row-i", html: vn.radio }),
    bt("span", { class: "al-row-t" }, bt("b", {}, "Xtrata Radio"), bt("small", {}, "Every song on-chain · FM, liked, all")),
    bt("span", { class: "al-row-go", html: vn.right })
  );
  let w = null, y = !1;
  const v = () => {
    var C;
    const b = e.radio();
    y || !(b != null && b.subscribe) || (y = !0, b.subscribe((X) => {
      w = X, (o == null ? void 0 : o.mode) === "open" && z();
    }), w = ((C = b.getState) == null ? void 0 : C.call(b)) ?? null);
  };
  r || setInterval(() => {
    var U, rt;
    if ((o == null ? void 0 : o.mode) !== "open" || !(w != null && w.playing)) return;
    const b = (rt = (U = e.radio()) == null ? void 0 : U.getPosition) == null ? void 0 : rt.call(U), C = t.querySelector(".al-bar > i"), X = t.querySelectorAll(".al-times span");
    !b || !C || (C.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", X.length === 2 && (X[0].textContent = Il(b.current || 0), X[1].textContent = b.duration ? Il(b.duration) : "–:––"));
  }, 500);
  let g = "", A = null;
  function O(b, C, X = {}) {
    const U = X.song || a(b.cover), J = [U ? bt("img", { src: U, alt: X.song ? "Song artwork" : `${b.title} cover` }) : bt("div", { class: "al-cover-fallback" }, bt("b", {}, b.title), b.subtitle ? bt("span", {}, b.subtitle) : null), X.paused ? bt("span", { class: "al-paused" }, bt("i", { html: vn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Kt = "al-cover" + (C ? "" : " al-cover--small") + (X.paused ? " is-paused" : "");
    return X.flip ? (J.push(bt("span", { class: "al-flip", "aria-hidden": "true", html: vn.flip })), sr({ class: Kt + " is-flippable", "aria-label": X.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: X.flip }, ...J)) : bt("div", { class: Kt }, ...J);
  }
  function D(b) {
    return b.plays === null || b.plays === void 0 ? bt("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? bt("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : bt("span", { class: "al-chip" + (b.plays <= fT ? " al-chip--low" : "") }, `${fc(b.plays, "play", "plays")} left`);
  }
  function k(b) {
    const C = b.player, X = C.tracks.filter((rt) => !rt.hidden), U = [];
    return b.step !== void 0 && U.push(Su(hT, b.step)), b.mode === "arrive" && b.from && U.push(bt("p", { class: "al-from" }, bt("span", { html: vn.gift }), bt("span", {}, bt("b", {}, b.from), " sent you an album"))), U.push(O(C, !0)), U.push(bt(
      "div",
      { class: "al-intro" },
      bt("h1", {}, C.title),
      C.subtitle ? bt("p", { class: "al-artist" }, C.subtitle) : null,
      X.length ? bt("p", { class: "al-songline" }, X.map((rt) => rt.title || `#${rt.id}`).join(" · ")) : null,
      bt("span", { class: "al-chip" }, [fc(X.length, "song", "songs"), b.offered ? fc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && U.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), U.push(bt("div", { class: "al-grow" })), b.asking ? U.push(bt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && U.push(sr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, bt("span", { html: vn.playSmall }), b.primary.label)), b.hint && !b.asking && U.push(bt("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && U.push(sr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), U;
  }
  function L(b, C) {
    const { songs: X, current: U, started: rt, own: J, out: Kt, waiting: Pt } = C, Ut = b.player, H = e.radio(), R = [];
    R.push(bt("div", { class: "al-listhead" }, bt("span", {}, bt("b", {}, Ut.title), ` · ${fc(X.length, "song", "songs")}`), D(b)));
    const gt = a(Ut.cover), St = "album:" + Ut.cover;
    gt && !Kn.has(St) && (Kn.set(St, gt), Bp(gt).then((Mt) => {
      Mt !== gt && (Kn.set(St, Mt), z());
    }));
    const kt = gt ? Kn.get(St) || gt : "";
    return R.push(bt("ol", { class: "al-tracks" }, ...X.map((Mt, fe) => {
      const B = String(Mt.id) === U, G = Wo(String(Mt.id), B && rt ? J : void 0);
      return bt("li", {}, sr(
        { class: "al-track" + (B ? " is-on" : ""), "aria-label": `Play ${Mt.title || "#" + Mt.id}`, "aria-current": B ? "true" : void 0, disabled: Kt || Pt, onClick: () => {
          var Y;
          return (Y = H == null ? void 0 : H.playToken) == null ? void 0 : Y.call(H, Mt.id);
        } },
        bt(
          "span",
          { class: "al-th" + (G ? "" : " is-blank") },
          G ? bt("img", { src: G, alt: "", decoding: "async" }) : kt ? bt("img", { src: kt, alt: "", decoding: "async" }) : null,
          G ? null : bt("span", { class: "al-n" }, String(fe + 1)),
          B ? bt("span", { class: "al-eq", html: vn.eq }) : null
        ),
        bt("span", { class: "al-tt" }, Mt.title || `#${Mt.id}`, Mt.explicit ? bt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), R;
  }
  function N(b) {
    var G;
    const C = b.player, X = C.tracks.filter((Y) => !Y.hidden), U = e.radio(), rt = w == null ? void 0 : w.nowPlaying, J = rt && C.tracks.some((Y) => String(Y.id) === String(rt.tokenId)) ? String(rt.tokenId) : null, Kt = J ? C.tracks.find((Y) => String(Y.id) === J) : null, Pt = b.plays === 0 && !b.playsComing, Ut = !!b.playsComing && !b.plays, H = !!(w != null && w.playing) && !!J, R = w == null ? void 0 : w.heart, gt = J ? (G = U == null ? void 0 : U.getPosition) == null ? void 0 : G.call(U) : null;
    J && (H || ((gt == null ? void 0 : gt.current) ?? 0) > 0.5) && (g = C.id);
    const St = !!J && g === C.id;
    A && A !== J && (A = null);
    const kt = St ? String((rt == null ? void 0 : rt.cover) || "") : "", Mt = !!kt && A === J, B = [O(C, !Pt, { song: Mt ? "" : kt, paused: St && !H, flip: kt ? () => {
      A = A === J ? null : J, z();
    } : void 0, flipped: Mt })];
    if (B.push(bt(
      "div",
      { class: "al-now" },
      bt(
        "div",
        { class: "al-now-t" },
        bt("div", { class: "al-song" }, Kt ? Kt.title || (rt == null ? void 0 : rt.title) || `#${Kt.id}` : C.title),
        bt("div", { class: "al-artist" }, Kt ? Kt.artist || (rt == null ? void 0 : rt.artist) || C.subtitle : C.subtitle || "Press play")
      ),
      J ? sr({ class: "al-icon" + (R != null && R.liked ? " is-on" : ""), "aria-label": R != null && R.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(R != null && R.liked)), disabled: !!(R != null && R.pending) || !!(R != null && R.locked) || Ut, onClick: () => {
        var Y;
        return (Y = U == null ? void 0 : U.toggleLike) == null ? void 0 : Y.call(U);
      }, html: R != null && R.liked ? vn.heartOn : vn.heart }) : null
    )), Pt)
      B.push(bt(
        "div",
        { class: "al-out" },
        bt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        bt("p", { class: "al-out-t" }, "You've played this album out"),
        bt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        Z(b, !0)
      ));
    else {
      const Y = gt != null && gt.duration ? Math.min(100, gt.current / gt.duration * 100) : 0;
      B.push(bt(
        "div",
        { class: "al-prog" },
        bt("div", { class: "al-bar" }, bt("i", { style: `width: ${Y}%` })),
        bt("div", { class: "al-times" }, bt("span", {}, Il((gt == null ? void 0 : gt.current) || 0)), bt("span", {}, gt != null && gt.duration ? Il(gt.duration) : "–:––"))
      ));
    }
    return B.push(bt(
      "div",
      { class: "al-ctl" + (Pt || Ut ? " is-off" : "") },
      sr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Pt || Ut, onClick: () => {
        var Y;
        return (Y = U == null ? void 0 : U.prev) == null ? void 0 : Y.call(U);
      }, html: vn.prev }),
      sr({ class: "al-play", "aria-label": H ? "Pause" : "Play", disabled: Pt || Ut, onClick: () => {
        var Y;
        return (Y = U == null ? void 0 : U.playPause) == null ? void 0 : Y.call(U);
      }, html: H ? vn.pause : vn.play }),
      sr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Pt || Ut, onClick: () => {
        var Y;
        return (Y = U == null ? void 0 : U.next) == null ? void 0 : Y.call(U);
      }, html: vn.next })
    )), b.status.length && B.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), B.push(...L(b, { songs: X, current: J, started: St, own: kt, out: Pt, waiting: Ut })), B.push(bt("div", { class: "al-grow" })), B.push(sr(
      { class: "al-more", "aria-expanded": String(s === "more"), onClick: () => d(s === "more" ? "" : "more") },
      bt("span", {}, "More ", bt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      bt("span", { html: vn.down })
    )), B;
  }
  function Z(b, C) {
    const X = bt("div", { class: "al-topups" + (C ? " al-topups--primary" : "") }), U = C ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const rt of U) {
      const J = b.myPlays !== void 0 && b.myPlays >= rt && !b.playsComing && !b.busy;
      X.append(sr({ class: "al-topup", disabled: !J, onClick: () => e.topUp(rt) }, C ? `Add ${rt.toLocaleString()} plays` : `+${rt.toLocaleString()}`));
    }
    return C && X.append(sr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), X;
  }
  function et(b) {
    const C = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), X = bt(
      "div",
      { class: "al-card" },
      bt("div", { class: "al-card-h" }, bt("b", {}, `Add plays to ${b.player.title}`), bt("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      Z(b, !1),
      bt("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : C ? `Moved from My player · ${fc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !C && !b.playsComing && b.myPlays !== void 0 ? sr({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), U = (J, Kt, Pt, Ut) => sr(
      { class: "al-row", onClick: Ut },
      bt("span", { class: "al-row-i", html: J }),
      bt("span", { class: "al-row-t" }, bt("b", {}, Kt), bt("small", {}, Pt)),
      bt("span", { class: "al-row-go", html: vn.right })
    ), rt = bt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      U(vn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, z();
      }),
      i ? bt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return bt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      bt("div", { class: "al-sheet-h" }, bt("b", {}, "More"), sr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: vn.close })),
      b.mode === "open" ? X : null,
      bt(
        "div",
        { class: "al-rows" },
        U(vn.grid, "My music", "Your albums and the radio", () => d("music")),
        U(vn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        b.canMake ? U(vn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        U(vn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        rt
      )
    );
  }
  function Q(b) {
    var Pt, Ut;
    const C = b.player, X = w == null ? void 0 : w.nowPlaying, U = X && C.tracks.some((H) => String(H.id) === String(X.tokenId)) ? String(X.tokenId) : null, rt = !!(w != null && w.playing) && !!U, J = U ? (Ut = (Pt = e.radio()) == null ? void 0 : Pt.getPosition) == null ? void 0 : Ut.call(Pt) : null;
    U && (rt || ((J == null ? void 0 : J.current) ?? 0) > 0.5) && (g = C.id);
    const Kt = !!U && g === C.id;
    return L(b, {
      songs: C.tracks.filter((H) => !H.hidden),
      current: U,
      started: Kt,
      own: Kt ? String((X == null ? void 0 : X.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function z() {
    const b = o;
    if (r) {
      if (!b || b.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, c.dataset.albumlist = "1", t.replaceChildren(...Q(b));
      return;
    }
    if (!b) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    v(), t.hidden = !1;
    const C = bt(
      "header",
      { class: "al-top" },
      bt("a", { class: "al-brand", href: "/radio" }, xu("al-logo"), "Xtrata ", bt("b", {}, "Music")),
      b.mode === "open" ? sr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: vn.grid }) : null
    ), X = bt("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? N(b) : k(b));
    t.replaceChildren(C, X, ...s === "more" ? [bt("div", { class: "al-scrim", onClick: () => d("") }), et(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        o = b, z();
        return;
      }
      const C = !!o;
      o = b, !b && (C || s) && (s = "", delete c.dataset.sheet), b ? c.dataset.view = "album" : delete c.dataset.view, b != null && b.asking ? c.dataset.asking = "1" : delete c.dataset.asking, z();
    },
    sheet: () => s,
    setSheet: d
  };
}
const yT = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", wT = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${yT}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, mT = (t) => wT("source|audio", t), bT = 48 * 1024 * 1024;
function xT(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let o = 0; o < n.length; o++) r[o] = n.charCodeAt(o);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function ST(t) {
  const e = t.fetch ?? ((...f) => fetch(...f));
  let n = null, r = null, o = "", s = null;
  const i = (f) => {
    n = f, t.changed();
  }, c = () => {
    var f;
    if (s == null || s.abort(), s = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (f = r.load) == null || f.call(r);
      } catch {
      }
    o.startsWith("blob:") && URL.revokeObjectURL(o), o = "";
  };
  async function a(f, u, w = 0) {
    var k, L, N;
    const y = "/inscription/" + f, v = await e(y, { signal: u }), g = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (g.startsWith("audio/"))
      return await ((L = v.body) == null ? void 0 : L.cancel()), y;
    if (!g.includes("text/html"))
      throw await ((N = v.body) == null ? void 0 : N.cancel()), new Error("not a song");
    const A = await v.text();
    if (A.length > bT) throw new Error("too large");
    const O = A.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (O) return xT(O[1].replace(/&amp;/g, "&"));
    const D = w === 0 ? mT(A) : null;
    if (D) return a(Number(D), u, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var w;
    c();
    const u = s = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const y = await a(f, u.signal);
      if (u.signal.aborted) {
        y.startsWith("blob:") && URL.revokeObjectURL(y);
        return;
      }
      if (o = y, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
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
const vT = ["Earned", "Claim", "Yours"], kT = ["Connect", "Link", "Name"], Qe = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Gn = (t, e, n, r = !1) => {
  const o = Qe("button", t, e);
  return o.type = "button", o.disabled = r, o.onclick = n, o;
}, qy = (t, e, n, r = !1) => {
  const o = Gn("al-album", "", n, r), s = Qe("span", "al-album__t");
  return s.append(Qe("b", "", t), Qe("span", "", e)), o.append(s), o;
}, AT = (t) => `No. ${String(t).padStart(4, "0")}`, ET = (t) => t.main ? t.linked ? 2 : 1 : 0;
function $T(t) {
  const e = document.documentElement;
  let n = !1, r = "", o = null;
  const s = (i) => {
    if (o && r === i.art) return o;
    r = i.art, o = Qe("div", "aw-art");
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
      const a = Qe("header", "al-top"), d = Qe("a", "al-brand");
      d.href = "/radio", d.append(xu("al-logo"), Qe("span", "", "Xtrata "), Qe("b", "", "Music")), a.append(d);
      const f = Qe("div", "al-welcome"), u = i.screen, w = i.tier.name, y = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(u === "have" ? Su(kT, ET(i)) : Su(vT, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const D = Qe("div", "tier-disc tier-disc--mid");
        D.dataset.tier = i.tier.id, D.append(Qe("span", "tier-disc__mark", i.tier.mark)), f.append(D);
      } else if (u !== "have" && u !== "get") {
        const D = s(i);
        D.classList.toggle("aw-art--small", u === "name"), f.append(D);
      }
      const v = u === "ready" ? `Your ${w} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      f.append(Qe("h1", "", v));
      const g = (D, k = "") => f.append(Qe("p", k, D)), A = [];
      if (u === "ready")
        g(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), A.push(Gn("al-primary", `Claim my ${w} record`, () => i.go("name"), i.busy), Qe("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Gn("al-link", "Later", i.later));
      else if (u === "name")
        y ? (g(`Your record will carry ${y} beside your player’s address.`), A.push(Gn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy), Gn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (g("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), A.push(
          qy("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          qy("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Gn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (g("Could not check for a .btc name just now.", "ppp-warn"), A.push(Gn("al-primary", "Check again", i.refresh, i.busy), Gn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), A.push(Qe("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), A.push(Gn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (g(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), A.push(Gn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? y ? (g(`Found it: ${y}. It goes on your plaque beside your player’s address.`), A.push(Gn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy))) : (g(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), A.push(Gn("al-primary", "Check again", i.refresh, i.busy))) : (g(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), A.push(Gn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (g("Connect the Leather or Xverse wallet that holds your .btc name."), A.push(Gn("al-primary", "Connect my wallet", i.connect, i.busy))), A.push(Gn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const D = Qe("ol", "aw-steps"), k = Qe("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const L = Qe("a", "", "Open BNS One ↗");
        L.href = "https://bns.one", L.target = "_blank", L.rel = "noopener", k.append(L);
        const N = Qe("li");
        N.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Qe("span", "ppp-addr-full", i.player), i.copyAddress());
        const Z = Qe("li", "", "Check again, and your name shows on the preview before you claim.");
        D.append(k, N, Z), f.append(D), A.push(Gn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Gn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (g("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const D = Qe("p", "al-hint"), k = Qe("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", D.append(k), f.append(D);
        }
      } else if (g(`${w} record ${AT(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), A.push(Gn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const D = Qe("a", "al-link", "Open it full screen ↗");
        D.href = `/i/${i.inscription}`, D.target = "_blank", D.rel = "noopener", A.push(D);
      }
      if (i.status.length) {
        const D = Qe("div", "al-status");
        D.setAttribute("role", "status"), D.append(...i.status), f.append(D);
      }
      i.asking ? f.append(Qe("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...A);
      const O = Qe("div", "al-body al-body--welcome");
      O.append(f), t.hidden = !1, t.replaceChildren(a, O);
    }
  };
}
const Nt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Un = (t, e, n = "") => {
  const r = Nt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Ll = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), Wy = (t) => {
  const e = Qr(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function Cl(t, e, n = "", r = "") {
  const o = Nt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), s = t || n;
  if (s) {
    const i = document.createElement("img");
    i.src = s, i.alt = "", i.decoding = "async", o.append(i);
  }
  return t || o.append(Nt("span", e)), o;
}
const zd = (t) => !!t && Fl(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function IT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, o = "", s = "";
  const i = (() => {
    try {
      const M = new URLSearchParams(location.search).get("release");
      return Fl(M) ? M : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const a = (M) => "xtrata.radio.releases.shelf.v1:" + M;
  let d = null;
  const f = (M) => "xtrata.radio.rack.archived.v1:" + M;
  let u = null;
  const w = (M, T, lt) => {
    const ct = Array.isArray(T) ? T.filter(Fl) : [];
    u = { for: M, ids: new Set(ct) }, lt && t.store.set(f(M), ct.length ? JSON.stringify(ct) : null);
  }, y = () => {
    const M = t.player().address;
    if (!M) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== M)
      try {
        w(M, JSON.parse(t.store.get(f(M)) || "[]"), !1);
      } catch {
        w(M, [], !1);
      }
    return u.ids;
  };
  let v = !1, g = -1 / 0;
  const A = (M, T, lt) => {
    const ct = Array.isArray(T) ? T.filter(zd).map((It) => ({ ...It, hidden: !!It.hidden })) : [];
    d = { for: M, albums: ct, fresh: lt }, lt && t.store.set(a(M), JSON.stringify(ct));
  }, O = (M) => {
    try {
      A(M, JSON.parse(t.store.get(a(M)) || "[]"), !1);
    } catch {
      A(M, [], !1);
    }
  }, D = () => {
    const M = t.player().address;
    return M && (d == null ? void 0 : d.for) === M ? d.albums : [];
  };
  async function k(M, T = "", lt) {
    const ct = t.player();
    if (!ct.address || !ct.unlocked)
      return s = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, s = "", t.changed();
    try {
      const It = await t.signShelf(M, T), Vt = await t.json("/radio/release/shelf", Ll(lt ? { ...It, fund: lt } : It));
      return A(ct.address, Vt == null ? void 0 : Vt.albums, !0), Array.isArray(Vt == null ? void 0 : Vt.archived) && w(ct.address, Vt.archived, !0), N(Vt == null ? void 0 : Vt.pay) ? et(ct.address, Vt.pay) : M === "add" && et(ct.address, null, T), !0;
    } catch (It) {
      return M !== "list" && (s = It.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const L = (M) => "xtrata.radio.releases.orders.v1:" + M, N = (M) => !!M && /^[0-9a-f]{16}$/.test(M.order) && Fl(M.release) && typeof M.to == "string" && /^\d{1,12}$/.test(M.amount) && typeof M.memo == "string", Z = (M) => {
    if (!M) return {};
    try {
      const T = JSON.parse(t.store.get(L(M)) || "{}");
      return T && typeof T == "object" ? Object.fromEntries(Object.entries(T).filter(([, lt]) => N(lt))) : {};
    } catch {
      return {};
    }
  };
  function et(M, T, lt = (T == null ? void 0 : T.release) ?? "") {
    var It;
    const ct = Z(M);
    T ? ct[T.release] = { ...((It = ct[T.release]) == null ? void 0 : It.order) === T.order ? ct[T.release] : {}, ...T } : delete ct[lt], t.store.set(L(M), Object.keys(ct).length ? JSON.stringify(ct) : null);
  }
  const Q = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Map();
  async function b(M, T, lt = !1) {
    var ct, It;
    if (!Q.has(T.order)) {
      Q.add(T.order), z.set(T.order, t.now()), lt && (s = "", t.changed());
      try {
        const Vt = await t.json("/radio/release/paid", Ll({ order: T.order, ...T.txid ? { txid: T.txid } : {} }));
        (Vt == null ? void 0 : Vt.status) === "paid" ? (et(M, null, T.release), T.split && ((ct = t.albumArrived) == null || ct.call(t)), ((It = c == null ? void 0 : c.view) == null ? void 0 : It.id) === T.release && (c.view = { ...c.view, added: c.view.added + 1 }), s = "", Q.delete(T.order), (d == null ? void 0 : d.for) === M && (d.fresh = !1), t.player().unlocked && await k("list")) : (N(Vt) && et(M, { ...T, ...Vt }), lt && (Vt == null ? void 0 : Vt.status) === "pending" && (s = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (Vt) {
        /did not go through|does not pay this order/.test(Vt.message || "") && et(M, { ...T, txid: void 0, status: "pending" }), (lt || T.txid) && (s = Vt.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        Q.delete(T.order), t.changed();
      }
    }
  }
  async function C(M, T, lt) {
    if (!o) {
      o = "Approve the payment in your wallet…", s = "", t.changed();
      try {
        if (lt.split && !t.paySplit) throw new Error("Paying for this album is not available here.");
        const ct = lt.split ? await t.paySplit(M, lt) : await t.pay(M, lt.to, BigInt(lt.amount), lt.memo), It = { ...lt, txid: ct || void 0, status: "confirming" };
        et(T, It), o = "", b(T, It);
      } catch (ct) {
        s = /cancel/i.test(ct.message || "") ? "Payment cancelled. Nothing was sent." : ct.message || "Not paid. Nothing was sent.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  async function X(M) {
    const T = t.player();
    if (U(M) > 0n) {
      if (!await rt(M) || !T.address) return;
    } else if (!await k("add", M.id) || !T.address) return;
    const lt = Z(T.address)[M.id], ct = t.main();
    lt && ct && await C(ct, T.address, lt);
  }
  const U = (M) => {
    var lt, ct;
    const T = (ct = (lt = M.edition) == null ? void 0 : lt.terms) == null ? void 0 : ct.plays;
    return T && /^\d{1,12}$/.test(T) ? BigInt(T) : 0n;
  };
  async function rt(M) {
    const T = t.player();
    if (!T.address || !t.album)
      return s = "Your player needs an update before it can take this album. Try again shortly.", t.changed(), !1;
    let lt;
    try {
      lt = await t.album.next(T.address);
    } catch {
      return s = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    }
    if (!Number.isSafeInteger(lt) || lt < 1)
      return s = "Could not pick a wallet for this album right now. Try again.", t.changed(), !1;
    for (let ct = 0; ct < 5; ct++, lt++) {
      let It;
      try {
        It = await t.album.bind(lt);
      } catch (Vt) {
        return s = Vt.message || "Your player could not make a wallet for this album.", t.changed(), !1;
      }
      if (await k("add", M.id, It)) return !0;
      if (!/just taken/.test(s)) return !1;
    }
    return !1;
  }
  function J() {
    if (r || (r = !0, t.json("/radio/release/config").then((T) => {
      e = (T == null ? void 0 : T.enabled) === !0, n = { copies: e && (T == null ? void 0 : T.copies) === !0, sales: e && (T == null ? void 0 : T.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (c && !c.view && !c.error) {
      const T = c;
      T.error = "", t.json("/radio/release/view?id=" + T.id).then(
        (lt) => {
          zd(lt) ? (T.view = lt, delete T.error) : T.error = "This release could not be read.";
        },
        (lt) => {
          T.error = lt.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const M = t.player();
    if (M.address) {
      (d == null ? void 0 : d.for) !== M.address && O(M.address), M.unlocked && !(d != null && d.fresh) && !v && t.now() - g > 6e4 && (g = t.now(), k("list"));
      for (const T of Object.values(Z(M.address)))
        if ((T.txid || T.status === "confirming") && !Q.has(T.order) && t.now() - (z.get(T.order) ?? -1 / 0) > 2e4) {
          const lt = M.address;
          b(lt, T).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const Kt = () => e ? D().filter((M) => !M.hidden) : [];
  function Pt(M, T) {
    const lt = Nt("ol", "", "ppp-rel-songs");
    return M.forEach((ct, It) => {
      const Vt = Nt("li");
      Vt.append(Cl(t.art.song(ct.id, !0) || "", String(It + 1), T), Nt("span", ct.title)), lt.append(Vt);
    }), lt;
  }
  function Ut() {
    var In, Ln;
    if (!e || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [Nt("p", `♫ ${c.error}`, "ppp-warn")] : [Nt("p", "♫ Opening this release…", "ppp-mute")];
    const M = c.view, T = Nt("div", "", "ppp-release-in"), lt = Nt("p", "", "ppp-release-in__h"), ct = BigInt(/^\d{1,12}$/.test(M.price ?? "") ? M.price : "0");
    lt.append(Nt("b", M.title), Nt("span", `${M.subtitle || t.who(M.artist)} · ${Wy(M)}${ct > 0n ? ` · ${Xo(ct)} STX` : ""}`));
    const It = Qr(M), Vt = t.art.cover(M.cover) || (M.cover ? "" : It[0] && t.art.song(It[0].id, !0) || ""), oe = Nt("div", "", "ppp-rel-top");
    oe.append(Cl(Vt, "💿", "", "is-cover"), lt), T.append(oe, Pt(It.map((zt) => ({ id: zt.id, title: zt.title || `#${zt.id}` })), t.art.cover(M.cover))), T.append(Nt("p", `Released by ${t.who(M.artist)}. ${M.added === 1 ? "1 player has" : `${M.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const Wt = t.player(), Pe = D().find((zt) => zt.id === M.id), ee = Nt("div", "", "ppp-award__row");
    if (Pe)
      T.append(Nt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), ee.append(Un("Play it", () => t.open(M), "primary"));
    else if (!Wt.address) T.append(Nt("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!Wt.unlocked) T.append(Nt("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (ct > 0n) {
      const zt = Z(Wt.address)[M.id], Le = t.main(), je = `${Xo((zt == null ? void 0 : zt.amount) ?? ct)} STX`;
      if (zt != null && zt.txid || (zt == null ? void 0 : zt.status) === "confirming") {
        T.append(Nt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const He = Un("Check now", () => void b(Wt.address, zt, !0));
        He.disabled = Q.has(zt.order), ee.append(He);
      } else {
        const He = U(M);
        if (He > 0n) {
          const ke = BigInt((zt == null ? void 0 : zt.amount) ?? ct);
          T.append(Nt("p", `This album costs ${je}, paid in one go: ${Xo(ke - He)} STX goes straight to ${t.who(M.artist)}, and ${Xo(He)} STX goes into a new album wallet in your player, as about ${(((Ln = (In = M.edition) == null ? void 0 : In.terms) == null ? void 0 : Ln.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else T.append(Nt("p", `This album costs ${je}. You pay ${t.who(M.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        if (!n.sales && !zt) T.append(Nt("p", "Buying is paused right now.", "ppp-warn"));
        else if (zt) {
          if (Le) {
            const en = Un(`Pay ${je} from my wallet`, () => void C(Le, Wt.address, zt), "primary");
            en.disabled = !!o, ee.append(en);
          } else zt.split ? (T.append(Nt("p", "Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays the artist and your album wallet together.", "ppp-mute")), ee.append(Un("Connect Stacks wallet", mu, "primary"))) : (T.append(Nt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), ee.append(Un("Connect Stacks wallet", mu, "primary")));
          if (!zt.split) {
            const en = Nt("div", "", "ppp-rel-pay"), Qn = (lr, $, V) => {
              const tt = Nt("p");
              return tt.append(Nt("span", lr), Nt("code", $), Hr(`order-${V}:${zt.order}`, "Copy", () => $, "tiny", t.changed)), tt;
            };
            en.append(Qn("Send", Xo(zt.amount) + " STX", "amount"), Qn("To", zt.to, "to"), Qn("Memo", zt.memo, "memo")), T.append(en, Nt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const ke = Un("I have paid: check", () => void b(Wt.address, zt, !0));
          ke.disabled = Q.has(zt.order), ee.append(ke);
        } else {
          const ke = Un(`Buy · ${je}`, () => void X(M), "primary");
          ke.disabled = v || !!o, ee.append(ke);
        }
      }
    } else {
      T.append(Nt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const zt = Un("Add to my player", () => {
        k("add", M.id).then((Le) => {
          Le && (c != null && c.view) && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      zt.disabled = v, ee.append(zt);
    }
    return ee.append(Un("Not now", () => {
      c && (c.dismissed = !0), t.changed();
    }, "quiet")), T.append(ee), o && T.append(Nt("p", o, "ppp-cyan")), s && T.append(Nt("p", s, "ppp-warn")), [T];
  }
  let H = !1;
  function R() {
    const M = e ? D() : [];
    if (!M.length) return null;
    const T = Nt("details", "", "ppp-release-manage");
    T.open = H, T.ontoggle = () => {
      H = T.open;
    };
    const lt = M.filter((It) => It.hidden).length;
    T.append(Nt("summary", `Albums I added (${M.length}${lt ? `, ${lt} hidden` : ""})`));
    const ct = t.player().unlocked;
    ct || T.append(Nt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const It of M) {
      const Vt = Nt("div", "", "ppp-release-row" + (It.hidden ? " is-hidden" : "")), oe = Nt("span", "", "ppp-release-row__t");
      oe.append(Nt("b", It.title), Nt("span", `${It.subtitle || t.who(It.artist)}${It.hidden ? " · hidden" : ""}`));
      const Wt = Un(It.hidden ? "Show" : "Hide", () => void k(It.hidden ? "show" : "hide", It.id), "tiny"), Pe = Un("Remove", () => void k("remove", It.id), "tiny");
      Wt.disabled = Pe.disabled = !ct || v, Vt.append(oe, Wt, Pe), T.append(Vt);
    }
    return T.append(Nt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), s && !c && T.append(Nt("p", s, "ppp-warn")), T;
  }
  let gt = null, St = [], kt = null;
  const Mt = Nt("input");
  Mt.maxLength = 60, Mt.placeholder = "Title of the single, EP or album", Mt.setAttribute("aria-label", "Release title");
  const fe = Nt("input");
  fe.maxLength = 80, fe.placeholder = "Artist name shown under the title", fe.setAttribute("aria-label", "Artist name");
  const B = Nt("input");
  B.inputMode = "numeric", B.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", B.setAttribute("aria-label", "Cover inscription number");
  const G = Nt("input");
  G.inputMode = "decimal", G.placeholder = "Price in STX, e.g. 2 (0 makes it free)", G.setAttribute("aria-label", "Price in STX");
  let Y = null;
  const P = (M, T, lt = "") => {
    Y = (Y == null ? void 0 : Y.id) === M && Y.what === T ? null : { id: M, what: T }, (Y == null ? void 0 : Y.what) === "price" && (G.value = lt), s = "", t.changed();
  };
  async function st(M, T) {
    if (o) return;
    const lt = xL(G.value);
    if (lt === null || !wL(lt)) {
      s = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    o = "Sign in your wallet (nothing is spent)…", s = "", t.changed();
    try {
      const ct = { artist: M, release: T.id, price: lt.toString(), issued: t.now() }, It = await t.sign(M, mL(ct));
      o = "Saving the price…", t.changed(), await t.json("/radio/release/price", Ll({ request: ct, signature: It })), s = lt > 0n ? `Price set ✓ “${T.title}” now costs ${Xo(lt)} STX, paid straight to this wallet.` : `“${T.title}” is free again ✓`, Y = null, nt(M, !0);
    } catch (ct) {
      s = ct.message || "The price was not changed.";
    } finally {
      o = "", t.changed();
    }
  }
  const ot = (M) => `${location.origin}${location.pathname}?release=${M}`;
  function W(M) {
    gt = { for: M, loading: !0 }, St = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(M)).then(
      (T) => {
        const lt = Array.isArray(T == null ? void 0 : T.songs) ? T.songs.filter((ct) => Number.isSafeInteger(ct == null ? void 0 : ct.id) && typeof ct.title == "string") : null;
        gt = lt ? { for: M, songs: lt, more: !!T.more } : { for: M, error: "Your songs could not be read right now." };
      },
      (T) => {
        gt = { for: M, error: T.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function nt(M, T = !1) {
    !T && (kt == null ? void 0 : kt.for) === M && t.now() - kt.at < 6e4 || (kt = { for: M, list: (kt == null ? void 0 : kt.for) === M ? kt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(M)).then((lt) => {
      Array.isArray(lt == null ? void 0 : lt.releases) && (kt = { for: M, list: lt.releases.filter(zd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function ut(M) {
    if (!o) {
      o = "Checking your release…", s = "", t.changed();
      try {
        const T = B.value.trim().replace(/^#/, ""), lt = s2({ title: Mt.value.trim(), subtitle: fe.value.trim(), tracks: [...St], cover: T ? Number(T) : null });
        o = "Sign in your wallet (nothing is spent)…", t.changed();
        const ct = { artist: M, hash: o2(lt), issued: t.now() }, It = await t.sign(M, gL(ct));
        o = "Releasing…", t.changed();
        const Vt = await t.json("/radio/release/create", Ll({ definition: lt, request: ct, signature: It }));
        s = `${Vt.existing ? "Already released" : "Released"} ✓ “${Vt.title}”. Its link is below.`, St = [], Mt.value = "", B.value = "", t.audition.stop(), nt(M, !0);
      } catch (T) {
        s = T.message || "Not released.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  const Ht = () => {
    queueMicrotask(() => t.audition.stop());
  }, Xt = /* @__PURE__ */ new Set();
  function le(M) {
    const T = St.map((Le) => M.find((je) => je.id === Le)).filter((Le) => !!Le), lt = B.value.trim().replace(/^#/, ""), ct = /^\d{1,9}$/.test(lt) ? Number(lt) : null, It = t.art.cover(ct), Vt = T[0] ? t.art.song(T[0].id, !0) : null, oe = Nt("div", "", "ppp-release-preview");
    oe.append(Nt("p", "How it will look", "ppp-featured__h"));
    const Wt = Nt("p", "", "ppp-release-in__h"), Pe = Nt("b", Mt.value.trim() || "Untitled"), ee = Nt("span", `${fe.value.trim() || t.who(t.main())} · ${T.length} ${T.length === 1 ? "song" : "songs"}`);
    Wt.append(Pe, ee);
    const In = Nt("div", "", "ppp-rel-top");
    In.append(Cl(ct ? It : Vt || "", "💿", "", "is-cover"), Wt), oe.append(In, Pt(T.map((Le) => ({ id: Le.id, title: Le.title })), It));
    const Ln = T.filter((Le) => t.art.song(Le.id, !0) === null).length, zt = [];
    ct && !It && zt.push(`Looking for an image in #${ct}… If none appears, that inscription is not a picture.`), Ln && zt.push(`Finding artwork for ${Ln} ${Ln === 1 ? "song" : "songs"}…`), !Ln && T.some((Le) => t.art.song(Le.id, !1) === "") && zt.push(`A numbered square is a song with no artwork of its own${It ? ": it shows the cover, dimmed" : ""}.`);
    for (const Le of zt) oe.append(Nt("p", Le, "ppp-mute"));
    return Mt.oninput = () => {
      Pe.textContent = Mt.value.trim() || "Untitled";
    }, fe.oninput = () => {
      ee.textContent = `${fe.value.trim() || t.who(t.main())} · ${T.length} ${T.length === 1 ? "song" : "songs"}`;
    }, B.onchange = () => t.changed(), oe;
  }
  function mt() {
    var lt;
    const M = t.main();
    if (!e || !M)
      return gt && (gt = null, St = [], Ht()), null;
    const T = [Nt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (gt && gt.for !== M && (gt = null, St = [], Xt.clear(), Ht()), !gt) T.push(Un("Show the songs in my wallet", () => W(M), "primary"));
    else if (gt.loading) T.push(Nt("p", "Reading your wallet…", "ppp-cyan"));
    else if (gt.error) T.push(Nt("p", gt.error, "ppp-warn"), Un("Try again", () => W(M)));
    else if (!gt.songs.length) T.push(Nt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      T.push(Nt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const ct = Nt("div", "", "ppp-release-songs");
      for (const oe of gt.songs) {
        const Wt = St.indexOf(oe.id), Pe = Nt("div", "", "ppp-release-song" + (Wt >= 0 ? " is-on" : "")), ee = t.audition.state(oe.id);
        ee !== "idle" && Xt.add(oe.id);
        const In = Un(ee === "playing" ? "❚❚" : ee === "loading" ? "…" : "▶", () => t.audition.toggle(oe.id), "ppp-release-hear" + (ee === "playing" ? " is-on" : ""));
        In.setAttribute("aria-label", ee === "playing" ? `Stop ${oe.title}` : `Listen to ${oe.title}`), In.title = ee === "error" ? "This song could not be played just now" : ee === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Ln = t.art.song(oe.id, Wt >= 0 || Xt.has(oe.id)), zt = Un("", () => {
          St = Wt >= 0 ? St.filter((Le) => Le !== oe.id) : [...St, oe.id], t.changed();
        }, "ppp-release-pick");
        zt.setAttribute("aria-pressed", String(Wt >= 0)), zt.append(Nt("i", Wt >= 0 ? String(Wt + 1) : "+"), Nt("b", oe.title), Nt("span", ee === "error" ? "could not play" : `${oe.artist ? oe.artist + " · " : ""}#${oe.id}`, ee === "error" ? "ppp-warn" : "")), Pe.append(In, Cl(Ln || "", Ln === "" ? "♪" : "", ""), zt), ct.append(Pe);
      }
      T.push(ct), gt.more && T.push(Nt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !fe.value && St.length && (fe.value = ((lt = gt.songs.find((oe) => oe.id === St[0])) == null ? void 0 : lt.artist) || "");
      const It = St.length === 0 ? "release" : St.length === 1 ? "single" : St.length <= 6 ? "EP" : "album", Vt = Un(St.length ? `Sign and release this ${It} · ${St.length} ${St.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void ut(M), "primary");
      Vt.disabled = !St.length || !!o, T.push(Mt, fe, B), St.length && T.push(le(gt.songs)), T.push(Vt);
    }
    if (o && T.push(Nt("p", o, "ppp-cyan")), s && !c && T.push(Nt("p", s, /✓/.test(s) ? "ppp-ok" : "ppp-warn")), nt(M), (kt == null ? void 0 : kt.for) === M && kt.list.length) {
      T.push(Nt("p", "Your releases", "ppp-featured__h"));
      for (const ct of kt.list) {
        const It = Nt("div", "", "ppp-release-row"), Vt = Nt("span", "", "ppp-release-row__t"), oe = BigInt(/^\d{1,12}$/.test(ct.price ?? "") ? ct.price : "0"), Wt = oe > 0n ? ` · ${Xo(oe)} STX · ${(ct.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Vt.append(Nt("b", ct.title), Nt("span", `${Wy(ct)} · added by ${ct.added.toLocaleString()} ${ct.added === 1 ? "player" : "players"}${Wt}`)), It.append(Vt, Hr("release-link:" + ct.id, "Copy link", () => ot(ct.id), "tiny", t.changed)), n.sales) {
          const ee = Un("Price", () => P(ct.id, "price", oe > 0n ? Xo(oe) : ""), "tiny");
          ee.setAttribute("aria-expanded", String((Y == null ? void 0 : Y.id) === ct.id && Y.what === "price")), It.append(ee);
        }
        if (n.copies && t.copies) {
          const ee = Un("Send copies", () => P(ct.id, "copies"), "tiny");
          ee.setAttribute("aria-expanded", String((Y == null ? void 0 : Y.id) === ct.id && Y.what === "copies")), It.append(ee);
        }
        if (T.push(It), (Y == null ? void 0 : Y.id) !== ct.id) continue;
        const Pe = Nt("div", "", "ppp-release-way");
        if (Y.what === "price" && n.sales) {
          const ee = Un("Sign this price", () => void st(M, ct), "primary");
          ee.disabled = !!o, Pe.append(
            Nt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            G,
            ee
          );
        } else Y.what === "copies" && n.copies && t.copies && Pe.append(...t.copies(M, { id: ct.id, title: ct.title }));
        Pe.childNodes.length && T.push(Pe);
      }
    }
    return T;
  }
  const vt = () => e === !0 && (!!(c != null && c.view) && !c.dismissed || !!(gt != null && gt.songs) && !!t.main()), ue = () => e ? D() : [];
  return { sync: J, albums: Kt, banner: Ut, manage: R, fold: mt, wantsArt: vt, enabled: () => e === !0, all: ue, isArchived: (M) => y().has(M) || ue().some((T) => T.id === M && T.hidden), putAway: (M, T) => k(T ? "hide" : "show", M), removeAlbum: (M) => k("remove", M), gave: (M, T) => {
    const lt = t.player().address;
    lt && (A(lt, M, !0), Array.isArray(T) && w(lt, T, !0), t.changed());
  }, note: () => s, busy: () => v };
}
const Gd = "xtrata.radio.replace.v1", Zn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Vs = (t, e, n = "") => {
  const r = Zn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Zy = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function LT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(Gd) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(Gd, v ? JSON.stringify(v) : null), t.changed();
  };
  let o = null, s = !1, i = "", c = !1;
  function a(v) {
    s || (o == null ? void 0 : o.for) === v && (o.n !== null || Date.now() - o.at < 3e4) || (s = !0, t.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (g) => {
        o = { for: v, n: Number.isSafeInteger(g == null ? void 0 : g.total) ? g.total : null, at: Date.now() };
      },
      () => {
        o = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      s = !1, t.changed();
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
    var N;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Gd, JSON.stringify(n)));
    const g = [], A = (Z, et) => g.push(Zn("p", `Replacing your old player · step ${Z} of 3 · ${et}`, "ppp-cyan")), O = () => Vs("Stop · keep my old player", w, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return w(), null;
      g.push(Zn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? g.push(Zn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Vs("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && g.push(Zn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const Z = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return g.push(Zn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${Z}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), g.push(Vs("Done", w, "quiet")), g;
    }
    if (!v.listening || n.removed)
      return n.removed ? (A(3, "claim your new player"), g.push(Zn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), g.push(Vs("Hide this", w, "quiet")), g) : null;
    if (a(n.old), v.step === "locked" || v.step === "intro")
      return A(1, "empty it"), g.push(Zn("p", "Unlock your old player so it can be emptied."), Vs("Unlock my old player", t.unlock, "primary"), O()), g;
    const D = t.keepBoth(v), k = (Z) => (A(1, "empty it"), g.push(Zn("p", Z, "ppp-warn")), D && g.push(Vs("Keep both players instead", () => {
      w(), D();
    }, "primary")), g.push(O()), g);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((o == null ? void 0 : o.for) !== n.old)
      return A(1, "empty it"), g.push(Zn("p", "Checking what this player has…", "ppp-mute"), O()), g;
    if (o.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (o.n > 0) return k(`This player has ${o.n === 1 ? "an album" : `${o.n} albums`} of its own. Replacing it would leave ${o.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((N = v.award) == null ? void 0 : N.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((Z) => ["prepared", "signed", "unknown", "pending"].includes(String(Z.status))))
      return A(1, "empty it"), g.push(Zn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), O()), g;
    if (v.balance === void 0)
      return A(1, "empty it"), g.push(Zn("p", "Checking what it holds…", "ppp-mute"), O()), g;
    if (v.balance > t.dust(v))
      return A(1, "empty it"), g.push(Zn("p", `It holds ${Zy(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? g.push(Vs("Send everything back", t.returnAll, "primary")) : g.push(Zn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Vs("Connect Stacks wallet", mu, "primary")), g.push(O()), g;
    A(2, "remove it from this device"), g.push(Zn("p", v.balance > 0n ? `Empty ✓ (the ${Zy(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), g.push(Zn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const L = Vs(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (Z) => {
        i = /cancel/i.test((Z == null ? void 0 : Z.message) || "") ? "" : (Z == null ? void 0 : Z.message) || "It was not removed.";
      }).finally(() => {
        c = !1, t.changed();
      }));
    }, "primary");
    return L.disabled = c || !!v.busy, g.push(L, O()), i && g.push(Zn("p", i, "ppp-warn")), g;
  }
  return { active: d, claiming: f, start: u, stop: w, lines: y };
}
const Je = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, pa = (t, e, n = "") => {
  const r = Je("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, CT = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) });
function TT(t) {
  const e = (w) => "xtrata.radio.move.to.v1:" + w;
  let n = null, r = !1, o = "", s = "", i = "", c = null;
  const a = (w) => {
    const y = (t.store.get(e(w)) || "").trim();
    return kr(y) && y !== w ? y : "";
  };
  async function d(w) {
    if (!r) {
      r = !0, t.changed();
      try {
        const y = encodeURIComponent(w), [v, g] = await Promise.all([t.json("/radio/release/songs?wallet=" + y), t.json("/radio/release/images?wallet=" + y)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(g == null ? void 0 : g.images)) throw new Error("unreadable");
        n = { for: w, at: Date.now(), error: "", view: {
          songs: v.songs.filter((A) => Number.isSafeInteger(A == null ? void 0 : A.id)).map((A) => ({ id: A.id, title: String(A.title ?? "") })),
          images: g.images.filter((A) => Number.isSafeInteger(A)),
          more: !!v.more || !!g.more
        } };
      } catch {
        n = { for: w, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, t.changed();
      }
    }
  }
  async function f(w, y) {
    if (!o) {
      o = w.id, s = "", t.changed();
      try {
        const v = await t.signGive(w.id, y, { title: w.title, copy: w.copy }), g = await t.json("/radio/release/give", CT(v));
        t.gave(g == null ? void 0 : g.albums, g == null ? void 0 : g.archived), s = `Given ✓ ${w.title} No. ${w.copy} is now in that player.`;
      } catch (v) {
        const g = (v == null ? void 0 : v.message) || "";
        s = /cancel/i.test(g) ? "" : g || "It was not given. Try again.";
      } finally {
        o = "", t.changed();
      }
    }
  }
  function u(w) {
    const y = t.player();
    if (!y.address) return null;
    const v = y.address, g = [];
    if (g.push(Je("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !y.unlocked)
      return g.push(Je("p", "Unlock your player first.", "ppp-warn")), g;
    const A = a(v);
    if (c || (c = Je("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !A) {
      c.value = i;
      const Q = pa("Move to this player", () => {
        const b = i.trim();
        if (!kr(b)) {
          s = "Enter a Stacks address starting SP (a .btc name will not work here).", t.changed();
          return;
        }
        if (b === v) {
          s = "That is this player itself. Enter the other player’s address.", t.changed();
          return;
        }
        t.store.set(e(v), b), i = "", s = "", t.changed();
      }, "tiny"), z = Je("div", "", "ppp-pick");
      return z.append(c, " ", Q), g.push(z), s && g.push(Je("p", s, "ppp-warn")), g;
    }
    const O = Je("p", "Moving to ", "");
    if (O.append(Je("code", A, "ppp-addr-full"), " ", pa("Change", () => {
      t.store.set(e(v), null), t.changed();
    }, "tiny")), g.push(O), !w) return g;
    const D = t.busy() || !!o, k = t.copies();
    g.push(Je("p", "1 · Your copies of editions", "ppp-cyan")), k.length || g.push(Je("p", "This player has no copies of editions.", "ppp-mute"));
    for (const Q of k) {
      const z = Je("p", `${Q.title} · No. ${Q.copy} `, "");
      if (Q.plays) z.append(Je("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const b = pa(o === Q.id ? "Confirm in the box below…" : "Give to that player", () => void f(Q, A), "tiny");
        b.disabled = D, z.append(b);
      }
      g.push(z);
    }
    g.push(Je("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const L = t.sent(), N = t.record(), Z = (Q, z) => {
      const b = Je("p", `#${Q} · ${z} `, ""), C = L[String(Q)];
      if (C) {
        b.append(Je("span", C.to === A ? "on its way ✓ " : `sent to ${C.to} `, "ppp-ok"));
        const X = Je("a", "tx");
        X.href = t.explorer(C.txid), X.target = "_blank", X.rel = "noopener", b.append(X);
      } else {
        const X = pa("Send", () => void t.sendInscription(Q, A), "tiny");
        X.disabled = D, b.append(X);
      }
      return b;
    };
    if (!n || n.for !== v || r) g.push(Je("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) g.push(Je("p", n.error, "ppp-warn"), pa("Try again", () => void d(v), "tiny"));
    else {
      const Q = n.view;
      Q.songs.length && g.push(Je("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const z of Q.songs) g.push(Z(z.id, `${z.title || "Song"} (song)`));
      for (const z of Q.images) z !== N && g.push(Z(z, "image"));
      Q.more && g.push(Je("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    N !== null && g.push(Z(N, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && N === null && g.push(Je("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), g.push(Je("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), g.push(Je("p", "3 · Last, the STX", "ppp-cyan"));
    const et = t.linked();
    if (et) g.push(Je("p", `This player is linked to ${et}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (t.returnTo() === A) g.push(Je("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      g.push(Je("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const Q = pa("Send returns to that player", () => t.setReturnTo(A), "tiny");
      Q.disabled = D, g.push(Q);
    }
    return g.push(Je("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), s && g.push(Je("p", s, /✓/.test(s) ? "ppp-ok" : "ppp-warn")), g;
  }
  return { body: u };
}
const Jy = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, BT = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, NT = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, Qy = { cd: "CD", vinyl: "Vinyl" }, Vd = 1e4, Xd = { description: 1e3, credits: 1e3, genre: 40 }, MT = 10000n, _T = (t) => Number(t / Mn(ts)), yt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, zn = (t, e, n, r) => {
  const o = yt("button", t, e);
  return o.type = "button", o.onclick = n, r && (o.dataset.k = r), o;
}, PT = 5 * 6e4, Kd = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), HT = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", tw = { single: "Single", ep: "EP", album: "Album" }, gi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Tl = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= a2 && r <= c2 ? r.toString() : null;
}, ew = (t) => t === "0" ? "" : gi(t).replace(/ STX$/, ""), Yd = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= MT ? r.toString() : null;
}, pi = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, UT = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, qd = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1" }), Wd = (t) => `about ${_T(BigInt(t)).toLocaleString()} plays`;
function OT(t, e) {
  let n, r = null, o = null, s = null, i = !1, c = !1, a = !1, d = !1, f = null, u = -1 / 0, w = !1, y, v = "closed", g = qd(), A = null, O = "", D = "", k = "", L = null, N = !1, Z = !1, et = 0, Q = "";
  Pc(() => {
    r != null && r.length && (et++, G());
  });
  const z = () => {
    et++, G();
  }, b = (P) => {
    P !== y && (y = P, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: P } })));
  };
  async function C(P) {
    var ut, Ht, Xt, le;
    if (w) return;
    w = !0, Z || (Z = !0, e.json("/radio/release/config").then((mt) => {
      N = (mt == null ? void 0 : mt.playsIncluded) === !0, et++, e.changed();
    }, () => {
      Z = !1;
    }));
    const [st, ot, W, nt] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(P)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(P)}`),
      f ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(P)}`) : Promise.resolve(null)
    ]);
    if (w = !1, P === n) {
      if (u = e.now(), st.status === "fulfilled" && Array.isArray((ut = st.value) == null ? void 0 : ut.songs) ? (r = st.value.songs.filter((mt) => Number.isSafeInteger(mt == null ? void 0 : mt.id) && typeof (mt == null ? void 0 : mt.title) == "string").map((mt) => ({ id: mt.id, title: mt.title, artist: typeof mt.artist == "string" ? mt.artist : "" })), i = !1) : i = !0, ot.status === "fulfilled" && Array.isArray((Ht = ot.value) == null ? void 0 : Ht.releases) ? (o = ot.value.releases, c = !1) : c = !0, W.status === "fulfilled" && W.value) {
        const mt = /* @__PURE__ */ new Map();
        for (const vt of Array.isArray((Xt = W.value) == null ? void 0 : Xt.tracks) ? W.value.tracks : []) {
          const ue = Number(vt == null ? void 0 : vt.id);
          Number.isSafeInteger(ue) && mt.set(ue, { plays: Number.isFinite(vt == null ? void 0 : vt.paid_plays) ? vt.paid_plays : null, likes: Number.isFinite(vt == null ? void 0 : vt.onchain_likes) ? vt.onchain_likes : null });
        }
        f = mt, a = !1;
      } else W.status === "rejected" && (a = !0);
      nt.status === "fulfilled" && nt.value ? Array.isArray((le = nt.value) == null ? void 0 : le.images) ? (s = nt.value.images.filter((mt) => Number.isSafeInteger(mt)), d = !1) : d = !0 : nt.status === "rejected" && (d = !0), et++, e.changed();
    }
  }
  const X = () => {
    u = -1 / 0, e.changed();
  }, U = (P) => /Cancelled in the listening wallet|cancel/i.test((P == null ? void 0 : P.message) ?? "");
  async function rt(P, st) {
    var ot;
    if (!O) {
      if (!e.signEdition) {
        k = "Signing is not available here.", z();
        return;
      }
      O = P, k = "", D = "", z();
      try {
        return await st();
      } catch (W) {
        k = U(W) ? "Not signed. Nothing changed." : (W == null ? void 0 : W.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        O = "", (ot = e.show) == null || ot.call(e, "masters"), z();
      }
    }
  }
  function J() {
    const P = g, st = Number(P.size), ot = P.free ? "0" : Tl(P.price), W = (Ht) => (k = Ht, z(), null);
    if (!P.tracks.length) return W("Choose at least one song.");
    if (!P.title.trim()) return W("Give it a title.");
    if (P.cover === null) return W("Choose a cover.");
    if (!Number.isSafeInteger(st) || st < 1 || st > Vd) return W(`Copies: 1 to ${Vd.toLocaleString()}.`);
    if (ot === null) return W("A price is free, or 0.1 to 1,000 STX.");
    const nt = N && P.withPlays && ot !== "0" ? Yd(P.plays) : "0";
    if (nt === null || nt !== "0" && BigInt(nt) >= BigInt(ot)) return W("Plays included: at least 0.01 STX, and less than the price.");
    const ut = Object.fromEntries(["genre", "description", "credits"].map((Ht) => [Ht, P[Ht].trim()]).filter(([, Ht]) => Ht));
    return {
      draft: { artist: n, title: P.title.trim(), format: P.format, tracks: P.tracks, cover: P.cover, explicit: [], size: st, notes: ut },
      terms: { price: ot, status: P.start, inShop: P.inShop, ...nt !== "0" ? { plays: nt } : {} }
    };
  }
  async function Kt() {
    const P = J();
    if (!(!P || O)) {
      O = "Checking your edition…", k = "", z();
      try {
        A = await e.json("/radio/release/edition/prepare", Kd({ draft: P.draft })), v = "review";
      } catch (st) {
        k = (st == null ? void 0 : st.message) || "Your edition could not be checked just now.";
      } finally {
        O = "", z();
      }
    }
  }
  async function Pt() {
    var W;
    const P = J();
    if (!P || !A) return;
    const st = A.content, ot = await rt("Waiting for your player…", async () => {
      var ut;
      (ut = e.show) == null || ut.call(e, "you");
      const nt = await e.signEdition("create", st, P.terms);
      return O = "Saving your edition…", z(), e.json("/radio/release/edition/create", Kd({ content: nt.content, signature: nt.signature, terms: nt.terms, termsSignature: nt.termsSignature }));
    });
    if (!ot) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    D = `Made ✓ ${((W = ot == null ? void 0 : ot.edition) == null ? void 0 : W.label) ?? A.name}. ${P.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", g = qd(), A = null, X();
  }
  async function Ut(P, st) {
    var Ht, Xt;
    const ot = P.edition, W = { price: ot.terms.price, status: ot.terms.status, inShop: ot.terms.inShop, ...ot.terms.plays && ot.terms.plays !== "0" ? { plays: ot.terms.plays } : {}, ...st };
    W.plays === "0" && delete W.plays;
    const nt = await rt("Waiting for your player…", async () => {
      var mt;
      (mt = e.show) == null || mt.call(e, "you");
      const le = await e.signEdition("terms", ot.content, W);
      return O = "Saving…", z(), e.json("/radio/release/edition/terms", Kd({ request: le.terms, signature: le.termsSignature }));
    });
    if (!nt) return;
    L = null;
    const ut = ((Xt = (Ht = nt == null ? void 0 : nt.edition) == null ? void 0 : Ht.terms) == null ? void 0 : Xt.status) ?? W.status;
    D = ut === "ended" ? `${ot.label} has ended. No more copies will be sold.` : `Saved ✓ ${ot.label}: ${gi(W.price)}, ${ut === "on-sale" ? "on sale" : "paused"}${W.inShop ? ", in the shop" : ""}.`, X();
  }
  function H(P) {
    const st = yt("span", "mst-art"), ot = P ? Wo(String(P)) : "";
    if (ot) {
      const W = document.createElement("img");
      W.src = ot, W.alt = "", W.decoding = "async", st.append(W);
    }
    return st;
  }
  function R(P) {
    const st = yt("li", "mst-song"), ot = zn("mst-play", "", () => e.play(P.id));
    ot.setAttribute("aria-label", `Play ${P.title}`);
    const W = yt("span", "mst-txt");
    W.append(yt("b", "", P.title), yt("small", "", [P.artist, `#${P.id}`].filter(Boolean).join(" · ")));
    const nt = f == null ? void 0 : f.get(P.id), ut = yt("span", "mst-stats");
    return f && nt ? (ut.append(yt("span", "", nt.plays === null ? "▶ –" : `▶ ${nt.plays.toLocaleString()}`), yt("span", "", nt.likes === null ? "♥ –" : `♥ ${nt.likes.toLocaleString()}`)), ut.title = `${nt.plays === null ? "Paid plays unavailable" : pi(nt.plays, "paid play")} · ${nt.likes === null ? "likes unavailable" : pi(nt.likes, "like")}`) : (a || f) && ut.append(yt("span", "mst-mute", "Plays unavailable")), ot.append(H(P.id), W, ut), st.append(ot), st;
  }
  function gt(P) {
    var ut;
    const st = yt("li", "mst-rel"), ot = yt("span", "mst-txt"), W = P.tracks.length;
    ot.append(yt("b", "", P.title), yt("small", "", `${HT(W)} · ${pi(W, "song")}`));
    const nt = yt("span", "mst-facts");
    return nt.append(yt("span", "mst-price", gi(P.price))), P.price !== "0" && nt.append(yt("span", "", `${pi(P.sold, "sold", "sold")}`)), nt.append(yt("span", "", `In ${pi(P.added, "player")}`)), st.append(H(P.cover ?? ((ut = P.tracks[0]) == null ? void 0 : ut.id)), ot, nt), st;
  }
  function St(P) {
    const st = P.edition, ot = st.content, W = st.terms, nt = yt("li", "mst-ed");
    nt.dataset.ed = P.id;
    const ut = yt("div", "mst-rel"), Ht = yt("span", "mst-txt");
    Ht.append(yt("b", "", ot.title), yt("small", "", `${st.name} · ${Qy[ot.format]} · ${tw[ot.kind]} · ${pi(ot.tracks.length, "song")}`));
    const Xt = yt("span", "mst-facts");
    Xt.append(yt("span", "mst-price", gi(W.price)), yt("span", "", `${st.sold.toLocaleString()} of ${ot.size.toLocaleString()} sold`));
    const le = W.status === "ended" ? UT[W.endedReason ?? "artist"] : W.status === "on-sale" ? W.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (W.plays && W.plays !== "0" && Xt.append(yt("span", "", `+ ${Wd(W.plays)}`)), Xt.append(yt("span", `mst-state mst-${W.status}`, le)), ut.append(H(ot.cover), Ht, Xt), nt.append(ut), W.status === "ended") return nt;
    const mt = yt("div", "mst-acts"), vt = !!O;
    if ((L == null ? void 0 : L.id) === P.id && L.step === "price") {
      const ue = yt("label", "mst-inline"), he = yt("input", "mst-in");
      he.inputMode = "decimal", he.value = L.price, he.dataset.k = `price-${P.id}`, he.placeholder = "0 = free", he.setAttribute("aria-label", "New price in STX (0 for free)"), he.oninput = () => {
        L && (L.price = he.value);
      }, ue.append(he, yt("span", "mst-unit", "STX"));
      const ln = [];
      if (N || W.plays && W.plays !== "0") {
        const ze = yt("label", "mst-inline"), $t = yt("input", "mst-in");
        $t.inputMode = "decimal", $t.value = L.plays, $t.dataset.k = `plays-${P.id}`, $t.placeholder = "0 = album only", $t.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), $t.oninput = () => {
          L && (L.plays = $t.value);
        }, ze.append(yt("span", "mst-unit", "of it as plays"), $t, yt("span", "mst-unit", "STX")), ln.push(ze);
      }
      mt.append(ue, ...ln, zn("mst-go", "Sign new price", () => {
        const ze = (L == null ? void 0 : L.price.trim()) ?? "", $t = ze === "" || ze === "0" ? "0" : Tl(ze);
        if ($t === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", z();
          return;
        }
        const M = (L == null ? void 0 : L.plays.trim()) ?? "", T = !ln.length || M === "" || M === "0" || $t === "0" ? "0" : Yd(M);
        if (T === null || T !== "0" && BigInt(T) >= BigInt($t)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", z();
          return;
        }
        Ut(P, { price: $t, plays: T });
      }, `save-${P.id}`), zn("mst-ghost", "Keep it", () => {
        L = null, z();
      }));
    } else (L == null ? void 0 : L.id) === P.id && L.step === "end" ? mt.append(
      yt("span", "mst-warn", `End it for good? The ${st.remaining.toLocaleString()} unsold ${st.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      zn("mst-danger", "End for good", () => void Ut(P, { status: "ended" })),
      zn("mst-ghost", "Keep it", () => {
        L = null, z();
      })
    ) : mt.append(
      zn("mst-ghost", "Change price", () => {
        L = { id: P.id, step: "price", price: ew(W.price) || "0", plays: W.plays && W.plays !== "0" ? ew(W.plays) : "0" }, k = "", z();
      }, `price-open-${P.id}`),
      zn("mst-ghost", W.status === "on-sale" ? "Pause" : "Put on sale", () => void Ut(P, { status: W.status === "on-sale" ? "paused" : "on-sale" })),
      zn("mst-ghost", W.inShop ? "Take out of shop" : "Put in shop", () => void Ut(P, { inShop: !W.inShop })),
      zn("mst-ghost mst-end", "End…", () => {
        L = { id: P.id, step: "end", price: "", plays: "" }, k = "", z();
      })
    );
    for (const ue of mt.querySelectorAll("button")) ue.disabled = vt;
    return nt.append(mt), nt;
  }
  function kt(P, st, ot) {
    const W = yt("div", "mst-f"), nt = yt("span", "mst-fl", P);
    return W.append(nt, ot), st && W.append(yt("small", "mst-hint", st)), W;
  }
  function Mt(P, st, ot = "", W = !1) {
    const nt = yt(W ? "textarea" : "input", "mst-in");
    return nt.maxLength = st, nt.value = String(g[P]), nt.placeholder = ot, nt.dataset.k = `d-${P}`, nt.oninput = () => {
      g[P] = nt.value;
    }, nt;
  }
  function fe(P, st) {
    const ot = yt("div", "mst-seg");
    ot.setAttribute("role", "radiogroup");
    for (const [W, nt] of st) {
      const ut = zn("mst-segb", nt, () => {
        g[P] = W, z();
      }, `d-${P}-${W}`);
      ut.setAttribute("role", "radio"), ut.setAttribute("aria-checked", String(g[P] === W)), ot.append(ut);
    }
    return ot;
  }
  function B() {
    var ze;
    const P = yt("section", "mst-make");
    if (P.setAttribute("aria-label", "Make an edition"), v === "review" && A) {
      const $t = A.content, M = g, T = M.free ? "Free" : gi(Tl(M.price) ?? "x");
      P.append(yt("h4", "mst-mh", "Check your edition"));
      const lt = yt("div", "mst-rel"), ct = yt("span", "mst-txt");
      ct.append(yt("b", "", $t.title), yt("small", "", `${A.name} · ${Qy[$t.format]} · ${tw[$t.kind]}`)), lt.append(H($t.cover), ct);
      const It = yt("ol", "mst-tl");
      for (const Wt of $t.tracks) It.append(yt("li", "", ((ze = r == null ? void 0 : r.find((Pe) => Pe.id === Wt)) == null ? void 0 : ze.title) ?? `#${Wt}`));
      const Vt = yt("ul", "mst-sum");
      for (const Wt of [
        `${$t.size.toLocaleString()} ${$t.size === 1 ? "copy" : "copies"}, numbered 1 to ${$t.size.toLocaleString()}. One per player.`,
        (() => {
          const Pe = N && M.withPlays && !M.free ? Yd(M.plays) : null;
          return `${T === "Free" ? "Free" : Pe ? `${T} each: ${gi((BigInt(Tl(M.price) ?? "0") - BigInt(Pe)).toString())} paid straight to this player, and ${gi(Pe)} into the buyer's player as ${Wd(Pe)} of this album` : `${T} each, paid straight to this player`}. ${M.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${M.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        $t.art.length ? `Includes ${pi($t.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) Vt.append(yt("li", "", Wt));
      P.append(lt, It, Vt, yt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const oe = yt("div", "mst-acts");
      return oe.append(zn("mst-go", "Sign in my player", () => void Pt(), "sign"), zn("mst-ghost", "Back", () => {
        v = "form", A = null, k = "", z();
      })), P.append(oe), P;
    }
    P.append(yt("h4", "mst-mh", "New edition"));
    const st = yt("ol", "mst-pick");
    for (const $t of r ?? []) {
      const M = g.tracks.indexOf($t.id), T = zn(`mst-pk${M >= 0 ? " on" : ""}`, "", () => {
        g.tracks = M >= 0 ? g.tracks.filter((ct) => ct !== $t.id) : [...g.tracks, $t.id], g.cover !== null && !g.tracks.includes(g.cover) && !(s ?? []).includes(g.cover) && (g.cover = null), g.cover === null && g.tracks.length && !(s ?? []).length && (g.cover = g.tracks[0]), k = "", z();
      }, `pick-${$t.id}`);
      T.setAttribute("aria-pressed", String(M >= 0)), T.append(yt("span", "mst-no", M >= 0 ? String(M + 1) : "+"), H($t.id), yt("span", "mst-pkt", $t.title));
      const lt = yt("li");
      lt.append(T), st.append(lt);
    }
    P.append(kt("Songs", "Tap them in the order they play. Tap again to take one out.", st)), P.append(kt("Title", "", Mt("title", 60, "Name of the release"))), P.append(kt("Format", "CD and vinyl are separate editions, each numbered on its own.", fe("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const ot = yt("div", "mst-covers"), W = [.../* @__PURE__ */ new Set([...g.tracks, ...s ?? []])];
    for (const $t of W) {
      const M = zn(`mst-cv${g.cover === $t ? " on" : ""}`, "", () => {
        g.cover = $t, k = "", z();
      }, `cover-${$t}`);
      M.setAttribute("aria-pressed", String(g.cover === $t)), M.setAttribute("aria-label", g.tracks.includes($t) ? `Cover: the artwork of song #${$t}` : `Cover: image #${$t}`), M.append(H($t), yt("small", "", `#${$t}`)), ot.append(M);
    }
    const nt = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : s === null ? "Reading the images this player holds…" : W.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    P.append(kt("Cover", nt, ot));
    const ut = Mt("size", 5);
    ut.inputMode = "numeric", P.append(kt("Copies", `1 to ${Vd.toLocaleString()}. Each copy is numbered. Fixed for good.`, ut));
    const Ht = yt("div", "mst-inline"), Xt = yt("label", "mst-check"), le = yt("input");
    if (le.type = "checkbox", le.checked = g.free, le.dataset.k = "d-free", le.onchange = () => {
      g.free = le.checked, z();
    }, Xt.append(le, document.createTextNode(" Free")), !g.free) {
      const $t = Mt("price", 12, "1");
      $t.inputMode = "decimal", Ht.append($t, yt("span", "mst-unit", "STX"));
    }
    if (Ht.append(Xt), P.append(kt("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", Ht)), N && !g.free) {
      const $t = yt("div", "mst-f"), M = yt("label", "mst-check"), T = yt("input");
      if (T.type = "checkbox", T.checked = g.withPlays, T.dataset.k = "d-withPlays", T.onchange = () => {
        g.withPlays = T.checked, z();
      }, M.append(T, document.createTextNode(" Include plays with each copy")), $t.append(M), g.withPlays) {
        const lt = yt("div", "mst-inline"), ct = Mt("plays", 12, "0.1");
        ct.inputMode = "decimal", lt.append(ct, yt("span", "mst-unit", "STX of each price")), $t.append(lt, yt("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Wd("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else $t.append(yt("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      P.append($t);
    }
    const mt = yt("details", "mst-more");
    mt.dataset.k = "d-more", mt.append(
      yt("summary", "", "Notes (optional)"),
      kt("Genre", "", Mt("genre", Xd.genre, "e.g. Chiptune")),
      kt("About it", "", Mt("description", Xd.description, "A few words for the shop", !0)),
      kt("Credits", "", Mt("credits", Xd.credits, "Who made it", !0))
    ), (g.genre || g.description || g.credits) && (mt.open = !0), P.append(mt);
    const vt = yt("label", "mst-check"), ue = yt("input");
    ue.type = "checkbox", ue.checked = g.inShop, ue.dataset.k = "d-shop", ue.onchange = () => {
      g.inShop = ue.checked;
    }, vt.append(ue, document.createTextNode(" List it in the Xtrata record shop")), P.append(kt("Start", "", fe("start", [["on-sale", "On sale"], ["paused", "Paused"]])), vt);
    const he = yt("div", "mst-acts"), ln = zn("mst-go", "Check edition", () => void Kt(), "check");
    return ln.disabled = !!O, he.append(ln, zn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", z();
    })), P.append(he), P;
  }
  function G() {
    var le;
    const P = JSON.stringify([et, n, !!r, i, c]);
    if (P === Q && t.childElementCount) return;
    Q = P;
    const st = document.activeElement, ot = st && t.contains(st) ? st.dataset.k : void 0, W = st instanceof HTMLInputElement || st instanceof HTMLTextAreaElement ? [st.selectionStart, st.selectionEnd] : null, nt = (le = t.querySelector('[data-k="d-more"]')) == null ? void 0 : le.open, ut = [];
    if (ut.push(yt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const mt = yt("p", "mst-warn", "Your masters could not be read just now. ");
      mt.append(zn("mst-again", "Try again", X)), ut.push(mt);
    } else if (r) {
      const mt = yt("ol", "mst-songs");
      for (const vt of r) mt.append(R(vt));
      ut.push(yt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), mt);
    }
    if (ut.push(yt("h3", "mst-h", "Your editions")), O && ut.push(yt("p", "mst-work", O)), k && ut.push(yt("p", "mst-warn", k)), D && !O && ut.push(yt("p", "mst-ok", D)), v !== "closed" && (r != null && r.length)) ut.push(B());
    else if (r != null && r.length) {
      const mt = zn("mst-go mst-new", "Make an edition", () => {
        v = "form", D = "", k = "", (s === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((vt) => {
          s = Array.isArray(vt == null ? void 0 : vt.images) ? vt.images : [], d = !Array.isArray(vt == null ? void 0 : vt.images);
        }, () => {
          d = !0;
        }).finally(z), z();
      }, "new");
      e.signEdition || (mt.disabled = !0), ut.push(mt);
    }
    const Ht = (o ?? []).filter((mt) => mt.edition), Xt = (o ?? []).filter((mt) => !mt.edition);
    if (c && !o) ut.push(yt("p", "mst-warn", "Your editions could not be read just now."));
    else if (Ht.length) {
      const mt = yt("ol", "mst-eds");
      for (const vt of Ht) mt.append(St(vt));
      ut.push(mt);
    } else o && v === "closed" && ut.push(yt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (Xt.length) {
      const mt = yt("ol", "mst-rels");
      for (const vt of Xt) mt.append(gt(vt));
      ut.push(yt("h3", "mst-h", "Earlier releases"), mt);
    }
    if (t.replaceChildren(...ut), nt) {
      const mt = t.querySelector('[data-k="d-more"]');
      mt && (mt.open = !0);
    }
    if (ot) {
      const mt = t.querySelector(`[data-k="${CSS.escape(ot)}"]`);
      if (mt == null || mt.focus(), W && (mt instanceof HTMLInputElement || mt instanceof HTMLTextAreaElement))
        try {
          mt.setSelectionRange(W[0], W[1]);
        } catch {
        }
    }
  }
  function Y(P) {
    if (P !== n && (n = P, r = null, o = null, s = null, i = c = d = !1, u = -1 / 0, v = "closed", g = qd(), A = null, L = null, D = k = "", et++, t.replaceChildren()), !P) {
      b(!1);
      return;
    }
    !w && !O && e.now() - u > PT && C(P), b(!!(r != null && r.length)), r != null && r.length && G();
  }
  return { render: Y };
}
const Ot = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Wn = (t, e, n, r) => {
  const o = Ot("button", t, e);
  return o.type = "button", o.onclick = (s) => {
    s.stopPropagation(), n(s);
  }, r && o.setAttribute("aria-label", r), o;
}, DT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Zd = (t) => String(t).padStart(2, "0"), nw = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), FT = (t) => t <= 8 ? 1 : 2;
function jT(t) {
  let e = [...t].reduce((r, o) => r * 33 + o.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const rw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, RT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Jd = (t, e, n) => Math.min(n, Math.max(e, t)), zT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, Bl = (t) => Math.cos(t * Math.PI / 180) > 0;
function GT(t) {
  const e = Ot("section", "rk");
  e.setAttribute("aria-label", "Your albums");
  let n = null, r = "front", o = "book", s = !1, i = "", c = !1;
  const a = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let d = a(), f = a(), u = 0, w = 0, y = null;
  function v() {
    if (!y) return;
    const B = d, { body: G, zoom: Y, faces: P } = y;
    if (Y.style.transform = `translate(${B.panX.toFixed(1)}px, ${B.panY.toFixed(1)}px) scale(${B.zoom.toFixed(3)})`, y.cd) {
      G.style.transformOrigin = `${(50 - 50 * B.lid).toFixed(2)}% 50%`, G.style.transform = `translateX(${(B.shift * 100).toFixed(2)}%) rotateX(${B.pitch.toFixed(2)}deg) rotateY(${B.yaw.toFixed(2)}deg)`;
      const st = -178 * B.lid;
      P.lid && (P.lid.style.transform = `translateZ(6px) rotateY(${st.toFixed(2)}deg)`);
      const ot = Bl(B.yaw), W = Bl(B.yaw + st);
      g(P.tray, ot), g(P.rear, !ot), g(P.out, W && (B.lid > 0.02 || ot)), g(P.in, !W && B.lid > 0.02);
    } else {
      G.style.transform = `rotateX(${B.pitch.toFixed(2)}deg) rotateY(${B.yaw.toFixed(2)}deg)`;
      const st = Bl(B.yaw);
      g(P.front, st), g(P.back, !st), P.rec && (P.rec.style.transform = `translateX(${(B.rec * 100).toFixed(2)}%) translateZ(0)`), P.wrap && (P.wrap.style.transform = `translateX(${(-40 * Math.max(0, B.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const g = (B, G) => {
    if (!B) return;
    const Y = G ? "" : "hidden";
    B.style.visibility !== Y && (B.style.visibility = Y);
  };
  function A(B) {
    u = 0;
    const G = w ? Math.min(0.05, (B - w) / 1e3) : 1 / 60;
    w = B;
    const Y = RT() ? 1 : 1 - Math.exp(-G * 9);
    let P = !1;
    for (const st of Object.keys(d)) {
      const ot = f[st] - d[st];
      Math.abs(ot) < (st === "zoom" || st === "lid" || st === "rec" || st === "shift" ? 1e-3 : 0.05) ? d[st] = f[st] : (d[st] += ot * Y, P = !0);
    }
    v(), P ? u = requestAnimationFrame(A) : w = 0;
  }
  const O = () => {
    u || (w = 0, u = requestAnimationFrame(A));
  }, D = () => {
    d = { ...f }, v();
  };
  function k(B) {
    const G = /* @__PURE__ */ new Map();
    let Y = null, P = !1, st = 0;
    const ot = () => {
      const [ut, Ht] = [...G.values()];
      return ut && Ht ? Math.hypot(ut.x - Ht.x, ut.y - Ht.y) : 0;
    }, W = () => {
      const [ut] = [...G.values()];
      Y = { x: ut.x, y: ut.y, yaw: f.yaw, pitch: f.pitch, panX: f.panX, panY: f.panY, dist: ot(), zoom: f.zoom };
    };
    B.addEventListener("pointerdown", (ut) => {
      G.set(ut.pointerId, { x: ut.clientX, y: ut.clientY }), G.size === 1 && (P = !1), W();
    }), B.addEventListener("pointermove", (ut) => {
      if (!G.has(ut.pointerId) || !Y) return;
      if (G.set(ut.pointerId, { x: ut.clientX, y: ut.clientY }), G.size >= 2) {
        const le = ot();
        Y.dist > 0 && (f.zoom = Jd(Y.zoom * (le / Y.dist), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), P = !0, D());
        return;
      }
      const Ht = ut.clientX - Y.x, Xt = ut.clientY - Y.y;
      if (!(!P && Math.hypot(Ht, Xt) < 6)) {
        if (!P) {
          P = !0;
          try {
            B.setPointerCapture(ut.pointerId);
          } catch {
          }
        }
        f.zoom > 1.02 ? (f.panX = Y.panX + Ht, f.panY = Y.panY + Xt) : (f.yaw = Y.yaw + Ht * 0.6, ut.pointerType === "mouse" && (f.pitch = Jd(Y.pitch - Xt * 0.3, -35, 35))), D();
      }
    });
    const nt = (ut) => {
      if (G.delete(ut.pointerId), G.size) {
        W();
        return;
      }
      if (Y = null, P) {
        N();
        return;
      }
      if (ut.pointerType !== "mouse") {
        const Ht = Date.now();
        Ht - st < 320 ? (L(f.zoom > 1.02 ? 1 : 2.2), st = 0, P = !0) : st = Ht;
      }
    };
    B.addEventListener("pointerup", nt), B.addEventListener("pointercancel", nt), B.addEventListener("click", (ut) => {
      P && (ut.stopPropagation(), ut.preventDefault(), P = !1);
    }, !0), B.addEventListener("dblclick", (ut) => {
      ut.preventDefault(), L(f.zoom > 1.02 ? 1 : 2.2);
    }), B.addEventListener("wheel", (ut) => {
      ut.ctrlKey && (ut.preventDefault(), f.zoom = Jd(f.zoom * Math.exp(-ut.deltaY / 200), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), D());
    }, { passive: !1 });
  }
  function L(B) {
    f.zoom = B, B === 1 && (f.panX = 0, f.panY = 0), O();
  }
  function N() {
    const B = Q();
    if (!B) return;
    const G = !Bl(f.yaw);
    G && r !== "back" ? (r = "back", R(B)) : !G && r === "back" && (r = "front", R(B));
  }
  const Z = (B, G, Y) => (G ? B.style.backgroundImage = `url("${G.replace(/"/g, "%22")}")` : B.style.backgroundColor = `hsl(${DT(Y)} 45% 32%)`, B), et = (B, G) => Z(Ot("span", G), t.art(B), B.id), Q = () => n ? t.albums().find((B) => B.key === n) : void 0;
  function z(B) {
    const G = Wn(`rk-sp${B.playing ? " is-on" : ""}${n === B.key ? " is-out" : ""}`, "", () => C(B.key), `${B.title}${B.by ? ", " + B.by : ""}${B.playing ? ", playing now" : ""}`), Y = Ot("span", "rk-sp-band");
    return Y.append(Ot("span", "rk-sp-t", B.title), ...B.by ? [Ot("span", "rk-sp-b", B.by)] : []), G.append(et(B, "rk-sp-art"), Y), G.setAttribute("aria-expanded", String(n === B.key)), G;
  }
  function b(B) {
    const G = Wn(`rk-lp${B.playing ? " is-on" : ""}${n === B.key ? " is-out" : ""}`, "", () => C(B.key), `${B.title}${B.by ? ", " + B.by : ""}, vinyl${B.playing ? ", playing now" : ""}`);
    return G.append(et(B, "rk-lp-art")), G.setAttribute("aria-expanded", String(n === B.key)), G;
  }
  function C(B) {
    if (n === B) {
      n = null, Mt(!0);
      return;
    }
    n = B, r = "front", s = !1, c = !0, d = a(), f = a(), Mt(!0), requestAnimationFrame(() => {
      var G;
      return (G = e.querySelector(".rk-out")) == null ? void 0 : G.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function X(B, G) {
    const Y = Ot("div", `rk-rear ${G}`);
    Y.append(Ot("b", "rk-rear-t", B.title), Ot("span", "rk-rear-b", [B.by, `${B.songs.length} ${B.songs.length === 1 ? "song" : "songs"}`, B.copy].filter(Boolean).join(" · ")));
    const P = Ot("ol", "rk-songs"), st = FT(B.songs.length);
    P.style.setProperty("--cols", String(st)), P.style.setProperty("--rows", String(Math.ceil(B.songs.length / st))), B.songs.forEach((nt, ut) => {
      const Ht = Ot("li"), Xt = Wn("rk-song", "", () => t.play(B, nt.id), `Play ${nt.title}`);
      Xt.dataset.song = String(nt.id), Xt.append(Ot("span", "rk-n", Zd(ut + 1)), Ot("span", "rk-st", nt.title)), Ht.append(Xt), P.append(Ht);
    });
    const ot = Ot("div", "rk-rear-f"), W = Ot("span", "rk-bars");
    W.setAttribute("aria-hidden", "true");
    for (const nt of jT(B.id)) {
      const ut = Ot("i");
      ut.style.width = `${nt}px`, W.append(ut);
    }
    return ot.append(Ot("span", "rk-mark", B.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), W), Y.append(P, ot), Y;
  }
  function U(B) {
    const G = Wn("rk-cdisc", "", () => t.play(B), `Play ${B.title}`), Y = Z(Ot("span", "rk-cdisc-face"), t.art(B), B.id);
    return Y.append(Ot("b", "rk-cdisc-t", B.title), Ot("span", "rk-cdisc-b", B.by), Ot("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Ot("span", "rk-hub")), G.append(Y), G;
  }
  function rt(B) {
    const G = Ot("div", "rk-book"), Y = Ot("div", "rk-book-h");
    Y.append(Ot("b", "", B.title), Ot("span", "", B.by));
    const P = Ot("div", "rk-tiles");
    return P.style.setProperty("--cols", String(nw(B.songs.length))), P.style.setProperty("--rows", String(Math.ceil(B.songs.length / nw(B.songs.length)))), B.songs.forEach((st, ot) => {
      const W = Wn("rk-tile", "", () => t.play(B, st.id), `Play ${st.title}`);
      W.dataset.song = String(st.id);
      const nt = Ot("span", "rk-tile-art"), ut = t.songArt(st.id);
      ut ? Z(nt, ut, B.id) : (Z(nt, t.art(B), B.id), nt.append(Ot("span", "rk-tile-no", Zd(ot + 1)))), nt.append(Ot("span", "rk-tile-now", "▶ PLAYING")), W.append(nt, Ot("span", "rk-tile-t", `${Zd(ot + 1)} · ${st.title}`)), P.append(W);
    }), G.append(Y, P), G;
  }
  function J(B) {
    const G = Ot("div", "rk-stage rk-cdstage"), Y = Ot("div", "rk-zoom"), P = Ot("div", "rk-case"), st = Ot("div", "rk-face rk-tray");
    st.append(U(B));
    const ot = X(B, "rk-face rk-cd-rear"), W = Ot("div", "rk-lid"), nt = Ot("div", "rk-face rk-lid-out");
    nt.append(et(B, "rk-front-art"), Ot("span", "rk-hinge")), B.copy && nt.append(Ot("span", "rk-sticker", `${B.copy} · CD`)), nt.addEventListener("click", () => H(B, "open"));
    const ut = Ot("div", "rk-face rk-lid-in");
    return ut.append(rt(B)), W.append(nt, ut), P.append(st, ot, W), Y.append(P), G.append(Y), k(G), y = { stage: G, zoom: Y, body: P, faces: { tray: st, rear: ot, lid: W, out: nt, in: ut }, cd: !0 }, G;
  }
  function Kt(B) {
    const G = Ot("div", "rk-stage rk-lpstage"), Y = Ot("div", "rk-zoom"), P = Ot("div", "rk-lpwrap"), st = Ot("div", "rk-jacket"), ot = Wn("rk-rec", "", () => t.play(B), `Play ${B.title}`), W = Ot("span", "rk-rec-spin");
    W.append(Z(Ot("span", "rk-rec-label"), t.art(B), B.id), Ot("span", "rk-rec-hole")), ot.append(W);
    const nt = Ot("div", "rk-face rk-jk-front");
    nt.append(et(B, "rk-front-art")), B.copy && nt.append(Ot("span", "rk-sticker", `${B.copy} · Vinyl`)), nt.addEventListener("click", () => H(B, r === "out" ? "front" : "out"));
    const ut = X(B, "rk-face rk-jk-back");
    return st.append(ot, nt, ut), P.append(st), Y.append(P), G.append(Y), k(G), y = { stage: G, zoom: Y, body: st, faces: { front: nt, back: ut, rec: ot, wrap: P }, cd: !1 }, G;
  }
  function Pt(B) {
    const G = Ot("div", "rk-acts"), Y = B.format === "cd", P = [Wn("rk-play", B.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(B))];
    B.playing && P.push(Wn("rk-btn", "Back to the radio", () => t.stop(B)));
    const st = Wn("rk-btn", r === "back" ? "Front" : "Turn over", () => H(B, r === "back" ? "front" : "back"));
    Y ? P.push(Wn("rk-btn", r === "open" ? "Close case" : "Open case", () => H(B, r === "open" ? "front" : "open")), st) : P.push(Wn("rk-btn", r === "out" ? "Record back in" : "Take record out", () => H(B, r === "out" ? "front" : "out")), st);
    const ot = Wn("rk-btn", "Put away", () => {
      n = null, t.archive(B, !0), Mt(!0);
    });
    ot.disabled = t.busy(), P.push(ot), G.append(...P);
    const W = [];
    if (Y && r === "open") {
      const nt = Ot("div", "rk-parts");
      nt.setAttribute("role", "group"), nt.setAttribute("aria-label", "What to look at");
      const ut = [["book", "Booklet"], ["disc", "Disc"], ...rw() ? [["both", "Both"]] : []];
      for (const [Ht, Xt] of ut) {
        const le = Wn("rk-part", Xt, () => {
          o = Ht, Ut(), R(B);
        });
        le.setAttribute("aria-pressed", String(o === Ht)), nt.append(le);
      }
      W.push(nt);
    }
    return W.push(G, Ot("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom")), W;
  }
  function Ut() {
    const B = Q();
    f.pitch = 0, f.zoom = 1, f.panX = 0, f.panY = 0, f.yaw = zT(f.yaw, r === "back"), f.lid = r === "open" ? 1 : 0, f.rec = r === "out" ? 0.78 : 0.3, f.shift = r === "open" && (B == null ? void 0 : B.format) === "cd" ? o === "book" ? 1 : o === "both" ? 0.5 : 0 : 0, O();
  }
  function H(B, G) {
    G === "open" && r !== "open" && (o = rw() ? "both" : "book"), r = G, Ut(), R(B);
  }
  function R(B, G) {
    const Y = e.querySelector(".rk-out");
    if (!Y) return;
    Y.dataset.view = r, Y.dataset.part = o, Y.querySelectorAll(".rk-parts, .rk-acts, .rk-tip").forEach((st) => st.remove());
    const P = Y.querySelector(".rk-close");
    for (const st of Pt(B)) Y.insertBefore(st, P);
    St();
  }
  function gt(B) {
    const G = Ot("div", `rk-out rk-${B.format}${c ? " is-enter" : ""}`);
    return c = !1, G.dataset.view = r, G.dataset.part = o, G.append(B.format === "cd" ? J(B) : Kt(B), ...Pt(B), Wn("rk-close", "✕", () => {
      n = null, Mt(!0);
    }, "Put it back on the rack")), G;
  }
  function St() {
    const B = t.now(), G = Q(), Y = !!(G != null && G.playing) && B.playing;
    e.querySelectorAll("[data-song]").forEach((P) => P.classList.toggle("is-now", !!(G != null && G.playing) && Number(P.dataset.song) === B.id)), e.querySelectorAll(".rk-cdisc, .rk-rec").forEach((P) => P.classList.toggle("is-spin", Y));
  }
  function kt(B) {
    const G = Ot("div", "rk-arc");
    if (!B.length)
      return G.append(Ot("p", "rk-mute", "Nothing put away.")), G;
    for (const Y of B) {
      const P = Ot("div", "rk-arc-row"), st = Ot("span", "rk-arc-t");
      st.append(Ot("b", "", Y.title), Ot("small", "", [Y.by, Y.format === "vinyl" ? "Vinyl" : "", Y.copy].filter(Boolean).join(" · "))), P.append(et(Y, "rk-arc-art"), st, Wn("rk-btn", "Back on the rack", () => t.archive(Y, !1))), Y.removable && P.append(Wn("rk-btn rk-rm", "Remove", () => t.remove(Y), `Remove ${Y.title} from your player`));
      for (const ot of P.querySelectorAll("button")) ot.disabled = t.busy();
      G.append(P);
    }
    return G.append(Ot("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), G;
  }
  function Mt(B = !1) {
    const G = t.albums(), Y = n ? G.find((vt) => vt.key === n) : void 0, P = JSON.stringify([G.map((vt) => [vt.key, vt.archived, vt.playing, vt.copy, vt.format, !!t.art(vt)]), n, Y == null ? void 0 : Y.songs.map((vt) => !!t.songArt(vt.id)), s, t.note(), t.busy()]);
    if (!B && P === i) {
      St();
      return;
    }
    i = P;
    const st = G.filter((vt) => !vt.archived), ot = G.filter((vt) => vt.archived);
    n && !st.some((vt) => vt.key === n) && (n = null), u && (cancelAnimationFrame(u), u = 0), y = null;
    const W = [], nt = Ot("div", "rk-head");
    if (nt.append(Ot("h3", "rk-h", "Your albums")), ot.length || s) {
      const vt = Wn("rk-arc-btn", `Archived (${ot.length})`, () => {
        s = !s, n = null, Mt(!0);
      });
      vt.setAttribute("aria-expanded", String(s)), nt.append(vt);
    }
    W.push(nt);
    const ut = t.note();
    ut && W.push(Ot("p", "rk-warn", ut)), s && W.push(kt(ot));
    const Ht = st.filter((vt) => vt.format === "cd"), Xt = st.filter((vt) => vt.format === "vinyl");
    st.length || W.push(Ot("p", "rk-mute", ot.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet."));
    const le = (vt, ue, he, ln) => {
      if (!ue.length) return;
      const ze = Ot("div", `rk-shelf ${ln}`);
      ze.setAttribute("role", "list"), ze.setAttribute("aria-label", vt);
      for (const M of ue) {
        const T = he(M);
        T.setAttribute("role", "listitem"), ze.append(T);
      }
      W.push(Ot("p", "rk-lab", `${vt} · ${ue.length.toLocaleString()}`), ze);
      const $t = ue.find((M) => M.key === n);
      $t && W.push(gt($t));
    };
    le("CDs", Ht, z, "rk-cds"), le("Vinyl", Xt, b, "rk-crate");
    const mt = [...e.querySelectorAll(".rk-shelf")].map((vt) => vt.scrollLeft);
    e.replaceChildren(...W), [...e.querySelectorAll(".rk-shelf")].forEach((vt, ue) => {
      mt[ue] && (vt.scrollLeft = mt[ue]);
    }), y && (v(), JSON.stringify(d) !== JSON.stringify(f) && O()), St();
  }
  function fe() {
    return t.albums().length ? (Mt(), e) : null;
  }
  return { render: fe };
}
const VT = [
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
function XT(t) {
  for (const [e, n] of VT) if (n.test(t)) return e;
  return null;
}
const S2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), v2 = (t) => /Android/.test(t);
function KT(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : S2(e) ? "x-safari-" + n.href : v2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const YT = (t) => S2(t) ? "Safari" : v2(t) ? "Chrome" : "your browser", ga = "Xtrata Music player", qT = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function sw(t, e = (n) => n) {
  var s, i, c;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((s = t.gate) == null ? void 0 : s.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: ga, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], o = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((a) => !!a))];
  for (const a of o) {
    const d = t.standIn === a && qT.has(t.step);
    r.push({
      action: "linked",
      main: a,
      label: `${ga} · ${e(a)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(a)}.`
    });
  }
  if ((c = t.gate) != null && c.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: ga, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: ga, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: ga, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: ga, detail: "Open on this device." });
    }
  return r;
}
const Qd = "xtrata.radio.novice", k2 = "xtrata.radio.novice.previewed.v1", ow = 6 * 6e4;
function WT(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(Qd, r), n = r;
    else {
      if (r === "0")
        return e.set(Qd, null), { on: !1, preview: !1 };
      n = e.get(Qd);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const ZT = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, iw = (t) => ZT.test(t ?? ""), JT = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, QT = {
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
}, t7 = (t, e) => QT[t] ?? e;
function e7(t, e) {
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
const n7 = "Make your player once, with Face ID or your fingerprint, and the music starts.", r7 = "Checking your player…", dh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function A2(t) {
  try {
    const e = JSON.parse(t.get(k2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function s7(t, e) {
  const n = A2(t).filter((r) => r !== e);
  n.push(e), t.set(k2, JSON.stringify(n.slice(-50)));
}
function tf(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...dh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : dh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > ow ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > ow ? { ...t, phase: "done" } : t;
  }
}
const Nl = (t) => t.phase === "open" || t.phase === "playing";
function o7(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const i7 = [100, 250, 500, 1e3], a7 = (t, e = ts) => BigInt(t) * Mn(e);
function c7(t, e = ts, n = 0n) {
  const r = qs - t - n;
  return r > 0n ? Number(r / Mn(e)) : 0;
}
function l7(t, e = ts, n = 0n) {
  const r = t === void 0 ? 0 : c7(t, e, n);
  return i7.map((o) => ({ plays: o, stx: a7(o, e), fits: t !== void 0 && o <= r }));
}
const u7 = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, d7 = (t) => u7[t.unit](t.amount), wn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Rl = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function f7(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Rl(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Rl(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Rl(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function h7(t) {
  let e = null, n = 0, r = "stx";
  const o = (i) => {
    var a;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const c = i.filter((d) => d.fits);
    n = ((a = c.find((d) => {
      var f;
      return d.plays === ((f = i[1]) == null ? void 0 : f.plays);
    }) ?? c.at(-1)) == null ? void 0 : a.plays) ?? 0;
  };
  function s() {
    var y;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const c = l7(i.balance, i.fee, i.incoming);
    o(c);
    const a = o7(i.switches);
    (y = a.find((v) => v.id === r)) != null && y.on || (r = "stx");
    const d = [], f = wn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(wn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Rl(i.playsLeft, "play", "plays")} left.`));
    const u = f7(i.done);
    if (u && d.push(wn("p", "ppp-restock__done", u)), i.arriving)
      d.push(wn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(wn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(wn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = wn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const O of c) {
        const D = wn("button", "ppp-restock__pack" + (O.plays === n ? " is-on" : ""));
        D.type = "button", D.disabled = !O.fits, D.setAttribute("aria-pressed", String(O.plays === n)), D.append(wn("b", "", O.plays.toLocaleString()), wn("span", "", "plays")), D.onclick = () => {
          n = O.plays, s();
        }, v.append(D);
      }
      d.push(v);
      const g = wn("div", "ppp-restock__ways");
      g.setAttribute("role", "group"), g.setAttribute("aria-label", "How to pay");
      for (const O of a) {
        const D = wn("button", "ppp-restock__way" + (O.id === r ? " is-on" : ""));
        D.type = "button", D.disabled = !O.on, D.setAttribute("aria-pressed", String(O.id === r)), D.append(wn("b", "", O.label), wn("span", "", O.on ? O.blurb : "Soon")), D.onclick = () => {
          r = O.id, s();
        }, g.append(D);
      }
      d.push(g);
      const A = c.find((O) => O.plays === n);
      if (A && r === "stx") {
        const O = wn("div", "ppp-restock__pay"), D = d7({ unit: "microSTX", amount: A.stx }), k = wn("p", "ppp-restock__amount");
        k.append("Send ", wn("b", "", D), " to your player:"), O.append(k, wn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const L = wn("div", "ppp-restock__row");
        L.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => cs(A.stx), "")), O.append(L), O.append(wn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(O);
      }
    }
    d.push(wn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const w = wn("button", "quiet ppp-connect__cancel", "Close");
    w.type = "button", w.onclick = () => e == null ? void 0 : e.close(), d.push(w), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = wn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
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
const ls = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), p7 = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function g7(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const o of Array.isArray(t) ? t : []) {
    const s = Number(o == null ? void 0 : o.id);
    if (!Number.isSafeInteger(s) || s < 0 || n.has(s)) continue;
    n.add(s);
    const i = e(s, { title: typeof o.title == "string" ? o.title : void 0, artist: typeof o.artist == "string" ? o.artist : void 0 });
    r.push({ id: s, title: p7(i.title) ? `#${s}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((o, s) => o.id - s.id);
}
function y7(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = ls(n.artist), o = e.get(r);
    o ? o.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function w7(t, e, n = "", r = 60) {
  const o = ls(e).split(/\s+/).filter(Boolean), s = ls(n);
  if (!o.length && !s) return { songs: [], total: 0 };
  const i = [];
  for (const c of t) {
    const a = ls(c.artist), d = ls(c.title), f = String(c.id);
    if (s && a !== s) continue;
    let u = 0, w = !0;
    for (const y of o) {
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
const Br = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, aw = 12, m7 = 14, cw = (t) => [...t.trim()].length <= m7;
function b7(t, e) {
  let n = null, r = "idle", o = "", s = "", i = !1;
  const c = Br("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const a = Br("div", "hint"), d = Br("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), f = Br("ol", "likesList find-list");
  a.setAttribute("role", "status");
  const u = Br("div", "likesTools");
  u.append(c), e.artistsMount ? (t.replaceChildren(u, a, f), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, a, d, f), c.oninput = () => {
    o = c.value, y();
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
        const L = Br("button", "find-back", "Back to My player");
        L.type = "button", L.onclick = () => e.leaveAlbum(), a.append(" ", L);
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
      const L = Br("button", "", "Try again");
      L.type = "button", L.onclick = () => {
        r = "idle", w();
      }, a.append(L), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const g = y7(n), A = (L, N, Z, et = "", Q = "") => {
      const z = Br("button", "find-chip" + (Q ? " " + Q : "") + (N ? " is-on" : ""), L);
      return z.type = "button", z.setAttribute("aria-pressed", String(N)), et && (z.title = et), z.onclick = Z, z;
    }, O = (L, N, Z = "") => A(N, ls(L.name) === ls(s), () => {
      var et;
      s = ls(L.name) === ls(s) ? "" : L.name, y(), s && e.artistsMount && ((et = t.scrollIntoView) == null || et.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${L.name}’s ${L.songs === 1 ? "song" : `${L.songs} songs`}`, Z);
    if (e.grid) {
      const L = g.filter((et) => cw(et.name)), N = g.filter((et) => !cw(et.name)), Z = i ? N : N.filter((et) => ls(et.name) === ls(s));
      d.replaceChildren(
        ...L.map((et) => O(et, et.name)),
        ...N.length ? [A(i ? "Fewer artists" : `${N.length} more ${N.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, y();
        }, "", "find-more")] : [],
        ...Z.map((et) => O(et, `${et.name} · ${et.songs}`, "find-chip--long"))
      );
    } else {
      const L = i ? g : g.slice(0, aw);
      d.replaceChildren(
        ...L.map((N) => O(N, `${N.name} · ${N.songs}`)),
        ...g.length > aw ? [A(i ? "Fewer artists" : `All ${g.length} artists`, !1, () => {
          i = !i, y();
        })] : []
      );
    }
    const D = w7(n, o, s), k = e.current();
    f.replaceChildren(...D.songs.map((L) => {
      var et, Q;
      const N = Br("li", "lrow" + (L.id === k ? " now" : "")), Z = Br("button", "lt", L.title);
      if (Z.type = "button", Z.title = `Play “${L.title}”${L.artist ? ` by ${L.artist}` : ""}`, Z.onclick = () => e.play(L.id), (et = e.explicit) != null && et.call(e, L.id)) {
        const z = Br("span", "exp", "E");
        z.title = "Explicit lyrics: only plays when you choose it", Z.append(" ", z);
      }
      if ((Q = e.liked) != null && Q.call(e, L.id)) {
        const z = Br("span", "find-liked", "♥");
        z.title = "You like this song", z.setAttribute("role", "img"), z.setAttribute("aria-label", "Liked"), N.append(Z, z);
      } else N.append(Z);
      return N.append(Br("span", "find-by", `${L.artist ? L.artist + " · " : ""}#${L.id}`)), N;
    })), a.textContent = !o.trim() && !s ? `${n.length.toLocaleString()} songs by ${g.length.toLocaleString()} artists. Search, or pick an artist.` : D.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : D.total > D.songs.length ? `Showing ${D.songs.length} of ${D.total.toLocaleString()}. Type more to narrow it down.` : `${D.total} ${D.total === 1 ? "song" : "songs"}${s ? ` by ${s}` : ""}. Tap one to play it.`;
  }
  return { load: w, refresh: y };
}
function x7(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const lw = (t, e, n) => t2(n2(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), S7 = 317, v7 = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, k7 = 15 * 6e4, A7 = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function ef(t, e) {
  return t.standalone ? null : e ? "prompt" : A7(t) ? "ios" : null;
}
const Sa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function E7(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function $7(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Nr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, I7 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function L7(t, e, n = "safari") {
  const r = $7(n), o = Nr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  o.setAttribute("role", "dialog"), o.setAttribute("aria-modal", "true"), o.setAttribute("aria-label", Sa.title);
  const s = Nr("div", "a2hs-card"), i = Nr("div", "a2hs-head"), c = Nr("img", "a2hs-icon");
  c.src = t, c.alt = "";
  const a = Nr("div");
  a.append(Nr("h2", "", Sa.title), Nr("p", "", Sa.body)), i.append(c, a);
  const d = Nr("ol", "a2hs-steps");
  r.steps.forEach((w, y) => {
    const v = Nr("li");
    v.append(Nr("i", "", String(y + 1)), Nr("span", "", w)), d.append(v);
  });
  const f = Nr("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(I7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Nr("button", "a2hs-close", Sa.close);
  return u.type = "button", u.onclick = e, s.append(i, d, u), o.append(s, f), o.onclick = (w) => {
    w.target === o && e();
  }, o;
}
function C7(t) {
  let e = null, n = null, r = !1;
  const o = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, s = () => {
    const i = r ? null : ef(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", Sa.label), t.button.title = Sa.label, t.button.onclick = () => {
    var c;
    const i = ef(t.env(), !!e);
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
    i === "ios" && !n && (n = L7(t.icon, o, E7(t.env().userAgent)), t.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, s();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, o(), s();
  }), s(), { sync: s, kind: () => r ? null : ef(t.env(), !!e) };
}
const uw = document.getElementById("ppp");
uw && T7(uw);
function T7(t) {
  var Fp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = ox(), o = (l) => t.querySelector(l), s = o(".ppp-frame");
  let i = null;
  const c = async (l, p) => {
    const m = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), h = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${m.status}).`);
    return h;
  }, a = XL({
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
      return ((m = p == null ? void 0 : p.find((h) => h.listening === l)) == null ? void 0 : m.main) ?? null;
    },
    saveLink: async (l) => {
      await c("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((ht, At) => {
        i.addEventListener("load", () => ht(), { once: !0 }), setTimeout(() => At(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", s.replaceChildren(i), await p;
      const m = new W2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), F = (ht, At) => h.has(ht) ? m.request(ht, At) : Promise.race([
        m.request(ht, At),
        new Promise((Lt, ie) => setTimeout(() => ie(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await F("listening.status"), { request: F };
    },
    chain: {
      verify: LL,
      balance: TL,
      account: CL,
      owner: BL,
      broadcast: NL,
      transaction: ML,
      confirmedNonce: async (l) => {
        const p = await ni(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => Td({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, m) => new Promise((h, F) => gy({
      recipient: p,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Ml(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ht) => h(ht.txId || ""),
      onCancel: () => F(new Error("Deposit cancelled. Nothing was sent.")),
      onError: F
    })),
    validate: _L,
    tabLock: (l) => new Promise((p) => {
      const m = navigator.locks;
      if (!(m != null && m.request)) {
        p(!0);
        return;
      }
      m.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (h) => {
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
    changed: () => de(a.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, m;
      return g.funder(l, () => UL(l, ni), !!((m = (p = a.snapshot().gate) == null ? void 0 : p.gifts) != null && m.enabled));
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
    history: (l, p) => FL(l, (m) => ni(m), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const m = await c("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), h = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((F) => (F == null ? void 0 : F.id) === p) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((F) => typeof F == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => so(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, m, h, F, ht) => new Promise((At, Lt) => gy({
    recipient: h,
    amount: F.toString(),
    memo: ht,
    stxAddress: m,
    network: new Ml(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (ie) => At(ie.txId || ""),
    onCancel: () => Lt(new Error(p)),
    onError: Lt
  })), f = (l, p) => new Promise((m, h) => {
    const [F, ht] = p.split.contract.split(".");
    PI({
      contractAddress: F,
      contractName: ht,
      functionName: "send-many",
      functionArgs: bL({ ...p.split, memo: p.memo }),
      postConditionMode: ii.Deny,
      postConditions: [aI(l, Oa.Equal, BigInt(p.amount))],
      network: new Ml(),
      stxAddress: l,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (At) => m(At.txId || ""),
      onCancel: () => h(new Error("Payment cancelled. Nothing was sent.")),
      onError: h
    });
  }), u = (l) => g.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void a.create({ quick: !0, another: !0 }) : null, w = (l) => u(l) && l.canForget ? () => {
    y.start(l), de(a.snapshot());
  } : null, y = LT({
    json: c,
    unlock: () => void a.unlock(),
    returnAll: () => void a.returnFunds("all"),
    forget: () => a.forget(),
    backup: () => void a.backup(),
    keepBoth: (l) => u(l),
    who: (l) => Be(l),
    changed: () => de(a.snapshot()),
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
  }), v = () => ({ quick: !!g.incomingStarter(), ...y.claiming() ? { another: !0 } : {} }), g = XC({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, m, h) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, m, h),
    sign: (l, p) => Td({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => a.giftSent(l, p),
    claiming: (l) => a.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = a.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => u(l),
    replaceOld: (l) => w(l),
    album: { bind: (l) => a.bindAlbum(l), arrived: async (l, p, m, h) => {
      N.invalidate(), await a.albumArriving(l, p, m, h);
    } },
    who: (l) => Be(l),
    changed: () => de(a.snapshot()),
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
  }), A = (l) => {
    Promise.resolve(a.openAlbum(l)).then(() => {
      if (!js()) return;
      const p = a.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let O;
  const D = (l) => {
    l !== O && (O = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, k = document.getElementById("mastersBox"), L = k ? OT(k, {
    json: c,
    now: Date.now,
    changed: () => de(a.snapshot()),
    signEdition: (l, p, m) => a.signEdition(l, p, m),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, N = nT({
    json: c,
    open: A,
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
    changed: () => de(a.snapshot()),
    archived: (l) => U.isArchived(l)
  }), Z = {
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
  }, et = WT(location.search, Z);
  et.on && (document.documentElement.dataset.novice = et.preview ? "preview" : "1");
  const Q = (l) => et.on && l.solo, z = et.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), b = z ? document.getElementById("album") : null, C = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void a.topUpAlbum(l),
    openPlayer: () => void a.openAlbum(0)
  }, X = b ? Yy(b, C) : null, U = IT({
    json: c,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => Td({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => a.signShelf(l, p),
    pay: (l, p, m, h) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, m, h),
    paySplit: f,
    album: { next: async (l) => {
      var p;
      return Number((p = await c("/radio/gift/slots?root=" + encodeURIComponent(l))) == null ? void 0 : p.next);
    }, bind: (l) => a.bindAlbum(l) },
    albumArrived: () => {
      N.invalidate(), de(a.snapshot());
    },
    copies: (l, p) => {
      var m;
      return g.copies(l, p, ((m = a.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => Qn(l, !0),
    who: (l) => Be(l),
    art: { song: (l, p) => p && Wo(String(l)) || Fd(String(l)), cover: (l) => yc(l) },
    audition: ST({
      changed: () => de(a.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => de(a.snapshot()),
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
  }), rt = TT({
    json: c,
    player: () => {
      const l = a.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    record: () => {
      const l = a.snapshot().award;
      return (l == null ? void 0 : l.state) === "claimed" && l.holds === !0 && !l.sendTx && Number.isSafeInteger(l.inscription) ? l.inscription : null;
    },
    copies: () => U.all().filter((l) => Number.isSafeInteger(l.copy) && !!l.edition).map((l) => {
      var p, m;
      return { id: l.id, title: l.title, copy: l.copy, plays: !!((m = (p = l.edition) == null ? void 0 : p.terms) != null && m.plays) && l.edition.terms.plays !== "0" };
    }),
    sendInscription: (l, p) => a.sendInscription(l, p),
    sent: () => a.sentInscriptions(),
    signGive: (l, p, m) => a.signGive(l, p, m),
    gave: (l, p) => U.gave(l, p),
    returnTo: () => {
      const l = a.snapshot();
      return l.returnToKind === "chosen" ? l.returnTo : void 0;
    },
    linked: () => a.snapshot().linked,
    setReturnTo: (l) => a.setReturnAddress(l),
    busy: () => !!a.snapshot().busy,
    changed: () => de(a.snapshot()),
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
  }), J = b ? $T(b) : null, Kt = "xtrata.radio.award.later.v1";
  let Pt = "ready", Ut = !1, H = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Kt) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), R = !1;
  const gt = "xtrata.radio.tier.v1";
  let St = (() => {
    const l = Z.get(gt);
    return $l(l) ? Ei(l) : null;
  })();
  const kt = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Mt(l) {
    var F;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ht = null;
      try {
        ht = l.gift && !l.gift.player && l.gift.drop === "players" ? DC(BigInt(l.gift.amount)) : null;
      } catch {
        ht = null;
      }
      ((F = l.award) == null ? void 0 : F.state) === "claimed" && l.award.holds === !1 && (ht = null), ((ht == null ? void 0 : ht.id) ?? null) !== ((St == null ? void 0 : St.id) ?? null) && (St = ht, Z.set(gt, ht ? ht.id : null));
    }
    const p = document.documentElement;
    St ? p.dataset.tier = St.id : delete p.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let h = m.querySelector(".ppp-tier");
    if (!St) {
      h == null || h.remove();
      return;
    }
    h || (h = _("span", "", "ppp-tier"), m.append(h)), h.dataset.tier = St.id, h.textContent = `${St.mark} ${St.name.toUpperCase()} PLAYER`, h.title = `A ${St.name} player from the Xtrata Music giveaway`;
  }
  const fe = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), B = document.getElementById("a2hs");
  B && C7({
    button: B,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: fe })
  });
  let G = et.on ? S7 : null, Y = !1, P = 0, st = "";
  et.on && c("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : v7(l == null ? void 0 : l.song) ? l.song : G;
    p !== G && !Y && (G = p, de(a.snapshot()));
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
  })(), W = (l) => {
    var h, F, ht;
    if (!Y || G === null) return !1;
    if (Date.now() - P > k7 || l.step === "ready")
      return l.step !== "ready" && (Y = !1), !1;
    const p = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), m = Number((ht = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ht.tokenId);
    return Date.now() - P < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== G ? (Y = !1, !1) : !0;
  };
  function nt() {
    const l = window.XtrataRadio;
    if (!(G === null || !(l != null && l.playToken))) {
      Y = !0, P = Date.now(), a.holdFirstPlay(), de(a.snapshot());
      try {
        l.playToken(G);
      } catch {
        Y = !1;
      }
    }
  }
  const ut = () => {
    var h, F;
    if (!Y || G === null) return null;
    const l = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === G ? l.nowPlaying : null, m = Ju.get(G);
    return { title: (p == null ? void 0 : p.title) || (m == null ? void 0 : m.title) || "", artist: (p == null ? void 0 : p.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${G}`, playing: !!(l != null && l.playing) };
  }, Ht = et.on && b ? dT(b) : null, Xt = Date.now();
  let le = !1, mt = null, vt = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const ue = () => {
    vt = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    de(a.snapshot());
  }, he = (l, p) => {
    var ht;
    if (!Ht || p || vt) return null;
    if (!l.gate || l.step === "loading" || (le = !0), !le) return Date.now() - Xt < 1e4 ? "checking" : null;
    if (!Q(l) || y.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return g.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((ht = l.gift) != null && ht.player), F = h && !l.entries.some((At) => At.kind === "play");
    return l.step === "fund" && F ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (mt === "landed" || mt === "arriving" && (F || Y)) ? "landed" : l.step === "loading" && mt !== "checking" ? mt : null;
  };
  let ln = !1;
  const ze = (() => {
    try {
      return x7(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function $t(l, p, m = [], h) {
    if (!Ht) return;
    const F = h !== void 0 ? h : he(l, p);
    if (mt = F, delete document.documentElement.dataset.noviceBoot, !F) {
      Ht.render(null, p);
      return;
    }
    const ht = [...m];
    F === "arriving" && l.arrival && ht.push(Ds(l.arrival)), l.step === "unsupported" ? ht.push(_("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ht.push(_("p", l.error, "ppp-warn"));
    const At = F === "gift" ? g.incomingStarter() : null;
    At && (G === null || ze) && !ln && l.step === "intro" && !l.busy && !l.armed && !l.error && !Us && (ln = !0, a.create({ quick: !0, ...y.claiming() ? { another: !0 } : {} })), Ht.render({
      mode: F,
      status: ht,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !Us,
      plays: At ? At.plays : F === "landed" ? l.playsLeft : null,
      from: (At == null ? void 0 : At.from) ?? null,
      tier: St,
      mystery: kt,
      spot: ot,
      installed: fe,
      intro: At && G !== null && !ze && l.step === "intro" ? { ready: !0 } : null,
      now: ut(),
      albums: F === "landed" ? zt.map((Lt) => ({ title: Lt.title, by: Lt.subtitle, cover: yc(Lt.cover), run: () => {
        ue(), Qn(Lt, !0);
      } })) : [],
      claimNew: F === "back" ? u(l) : null,
      replaceOld: F === "back" ? w(l) : null,
      start: () => {
        At && G !== null && !ze && nt(), a.create(v());
      },
      unlock: () => void a.unlock(),
      returning: () => void a.unlock(!0),
      restock: () => lt(),
      full: () => {
        var Ve, Ee, qt;
        const Lt = window.XtrataRadio, ie = F === "landed" && !((Ee = (Ve = Lt == null ? void 0 : Lt.getState) == null ? void 0 : Ve.call(Lt)) != null && Ee.playing);
        Y = !1, ue(), ie && ((qt = Lt == null ? void 0 : Lt.playPause) == null || qt.call(Lt));
      }
    });
  }
  Ht && setTimeout(() => {
    le || de(a.snapshot());
  }, 10100), Pc(() => {
    (Ht != null && Ht.showing() || document.documentElement.dataset.asking || U.wantsArt()) && de(a.snapshot());
  });
  const T = h7({
    input: () => {
      var F, ht, At, Lt;
      const l = a.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (F = l.likeFunds) == null ? void 0 : F.balance };
      if (!p.address) return null;
      const m = l.slot === 0 ? l.entries : [], h = m.filter((ie) => ie.kind === "play" && ie.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : es(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ht = l.gate) == null ? void 0 : ht.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((At = l.gate) == null ? void 0 : At.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((ie) => ie.recipient)).size, likes: m.filter((ie) => ie.kind === "like" && ie.status === "confirmed" && ie.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Lt = l.likeFunds) != null && Lt.pending)
      };
    },
    copyButton: (l, p, m, h) => Hr(l, p, m, h, () => {
      de(a.snapshot());
    })
  }), lt = () => {
    if (!a.snapshot().unproven) {
      T.open();
      return;
    }
    a.prove().then((l) => {
      l && T.open();
    });
  }, ct = document.getElementById("albumList"), It = ct ? Yy(ct, C, { list: !0 }) : null, Vt = "xtrata.radio.album.last.v1", oe = () => {
    try {
      const l = JSON.parse(localStorage.getItem(Vt) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Wt = "";
  const Pe = (l) => {
    const p = JSON.stringify(l);
    if (p !== Wt) {
      Wt = p;
      try {
        localStorage.setItem(Vt, p);
      } catch {
      }
    }
  };
  let ee = null;
  window.XtrataRadioLikeHandler = (l) => {
    var m;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (m = a.snapshot().likeFunds) != null && m.album && (un = !0), ns();
    const p = gs(l.song, { title: l.title, artist: l.artist });
    return a.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let In;
  window.XtrataRadioListeningIdentity = () => {
    const l = a.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Ln = (l) => {
    var m, h;
    const p = window.XtrataRadioListeningIdentity();
    p !== In && (In = p, (h = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || h.call(m));
  };
  let zt = [], Le = 0, je = !1, He = null;
  const ke = (l) => {
    var p, m;
    je || !((m = (p = l.gate) == null ? void 0 : p.gifts) != null && m.enabled) || Date.now() - Le < 6e4 || (Le = Date.now(), c("/radio/gift/featured").then((h) => {
      zt = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((F) => F && typeof F.id == "string" && typeof F.title == "string" && Array.isArray(F.tracks) && F.tracks.length > 0).slice(0, 6), je = !0, zt.length && de(a.snapshot());
    }).catch(() => {
    }));
  }, en = (l) => {
    var p;
    return He && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? He : null;
  }, Qn = (l, p = !1) => {
    var h, F;
    He = l, de(a.snapshot());
    const m = l && p ? Qr(l)[0] : null;
    m && ((F = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || F.call(h, m.id));
  }, lr = /* @__PURE__ */ new Map(), $ = () => {
    var Lt, ie, Ve, Ee, qt, De, jt, Me, se;
    const l = a.snapshot(), p = [], m = /* @__PURE__ */ new Set(), h = (Rt) => Qr(Rt).map((sn) => ({ id: sn.id, title: sn.title }));
    lr.clear();
    const F = l.slot === 0 && !((Lt = l.gift) != null && Lt.player);
    for (const Rt of zt)
      m.add(Rt.id), lr.set(Rt.id, Rt), p.push({ key: "f:" + Rt.id, id: Rt.id, title: Rt.title, by: Rt.subtitle, format: "cd", songs: h(Rt), removable: !1, archived: U.isArchived(Rt.id), playing: F && (He == null ? void 0 : He.id) === Rt.id });
    const ht = new Set(N.all().map((Rt) => {
      var sn;
      return (sn = Rt.player) == null ? void 0 : sn.id;
    }).filter(Boolean)), At = new Map(U.all().map((Rt) => [Rt.id, Rt]));
    for (const Rt of U.all()) {
      if (m.has(Rt.id) || ht.has(Rt.id)) continue;
      m.add(Rt.id), lr.set(Rt.id, Rt);
      const sn = (Ve = (ie = Rt.edition) == null ? void 0 : ie.content) == null ? void 0 : Ve.size;
      p.push({
        key: "r:" + Rt.id,
        id: Rt.id,
        title: Rt.title,
        by: Rt.subtitle || Be(Rt.artist),
        format: ((qt = (Ee = Rt.edition) == null ? void 0 : Ee.content) == null ? void 0 : qt.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(Rt),
        ...Rt.copy ? { copy: sn ? `No. ${Rt.copy} of ${sn.toLocaleString()}` : `No. ${Rt.copy}` } : {},
        removable: !0,
        archived: U.isArchived(Rt.id),
        playing: F && (He == null ? void 0 : He.id) === Rt.id
      });
    }
    for (const Rt of N.all()) {
      const sn = Rt.player;
      if (!sn) continue;
      lr.set("s:" + Rt.slot, sn);
      const Cn = At.get(sn.id), Rs = (jt = (De = Cn == null ? void 0 : Cn.edition) == null ? void 0 : De.content) == null ? void 0 : jt.size;
      p.push({
        key: "s:" + Rt.slot,
        id: sn.id,
        title: sn.title,
        by: sn.subtitle,
        format: ((se = (Me = Cn == null ? void 0 : Cn.edition) == null ? void 0 : Me.content) == null ? void 0 : se.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(sn),
        ...Cn != null && Cn.copy ? { copy: Rs ? `No. ${Cn.copy} of ${Rs.toLocaleString()}` : `No. ${Cn.copy}` } : {},
        removable: !1,
        archived: U.isArchived(sn.id),
        playing: l.slot === Rt.slot
      });
    }
    return p;
  }, V = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), tt = (l) => {
    var p, m;
    l && ((m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l));
  }, K = GT({
    albums: $,
    songArt: (l) => Wo(String(l)) || Fd(String(l)) || "",
    now: () => {
      var m, h, F;
      const l = (h = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : h.call(m), p = Number((F = l == null ? void 0 : l.nowPlaying) == null ? void 0 : F.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var h;
      const p = lr.get(l.key.startsWith("s:") ? l.key : l.id), m = p ? (h = Qr(p)[0]) == null ? void 0 : h.id : void 0;
      return (p == null ? void 0 : p.cover) != null && yc(p.cover) || ((p == null ? void 0 : p.cover) != null ? Wo(String(p.cover)) : "") || (m ? Wo(String(m)) : "");
    },
    play: (l, p) => {
      const m = a.snapshot();
      if (l.key.startsWith("s:")) {
        const ht = Number(l.key.slice(2));
        if (m.slot === ht) {
          tt(p), V();
          return;
        }
        Promise.resolve(a.openAlbum(ht)).then(() => {
          const At = a.snapshot();
          if (At.slot !== ht || At.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => tt(p), 300), V();
        });
        return;
      }
      const h = lr.get(l.id);
      if (!h) return;
      const F = () => {
        if (l.playing && !p) {
          V();
          return;
        }
        Qn(h, !p), tt(p), V();
      };
      m.slot > 0 ? Promise.resolve(a.openAlbum(0)).then(() => {
        a.snapshot().slot === 0 && F();
      }) : F();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? a.openAlbum(0) : Qn(null);
    },
    archive: (l, p) => void U.putAway(l.id, p),
    remove: (l) => void U.removeAlbum(l.id),
    note: () => U.note(),
    busy: () => U.busy()
  });
  let it = dh(), wt = null;
  const Yt = (l) => {
    const p = et.preview && !Us && l.step === "intro" ? g.incomingAlbum() : null;
    return p ? (it = tf(it, { kind: "offer", album: p.player.id, already: A2(Z).includes(p.player.id) }), Nl(it) ? p.player : null) : (it = tf(it, { kind: "withdraw" }), null);
  }, Ft = (l) => {
    const p = it.phase;
    it = tf(it, l), it.phase !== p && (it.album && (it.phase === "playing" || it.phase === "done") && s7(Z, it.album), de(a.snapshot()));
  };
  setInterval(() => {
    it.phase === "playing" && Ft({ kind: "tick", at: Date.now() });
  }, 5e3);
  let ne = "", Ge, pe = !1, Ae = !1, Ue;
  const Ne = (l, p) => {
    var sn, Cn, Rs, br, ec, go, Zt, Xe, We, er;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const h = p.depositPending && l.step === "fund" && ((sn = l.giftStop) == null ? void 0 : sn.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, F = wt, ht = W(l), At = h ? Q(l) ? t7(h.reason, h.text) : h.text : null, Lt = F || ht ? null : At ?? (e && (!((Cn = l.gate) != null && Cn.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), ie = l.slot === 0 && !((Rs = l.gift) != null && Rs.player) && !l.entries.some((yo) => yo.kind === "play"), Ve = !!Ht && !vt && Q(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && ie), Ee = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Ve, qt = !!Lt && !Ee, De = qt ? null : Lt;
    qt !== Ue && ((br = m.setSample) == null || br.call(m, qt), Ue = qt), De && De !== Ge && (m.setGiftStop(De), Ge = De);
    const jt = l.step === "off" || l.step === "elsewhere" ? null : ((ec = l.gift) == null ? void 0 : ec.player) ?? F ?? en(l) ?? null, Me = jt ? jt.id + ":" + jt.cover + ":" + jt.tracks.map((yo) => yo.id).join(",") : "";
    Me !== ne && (m.setGiftPlayer(jt ? { id: jt.id, title: jt.title, subtitle: jt.subtitle, tracks: Qr(jt).map((yo) => yo.id), hidden: ((go = hL(jt)) == null ? void 0 : go.id) ?? null, cover: jt.cover } : null), ne = Me), De !== Ge && (m.setGiftStop(De), Ge = De);
    const se = !ht && (h == null ? void 0 : h.reason) === "arriving";
    se !== Ae && ((Zt = m.setGiftWait) == null || Zt.call(m, se), Ae = se);
    const Rt = !!jt && (!!F || !!((Xe = l.albumLock) != null && Xe.locked));
    Rt !== pe && ((We = m.setGiftLock) == null || We.call(m, Rt), pe = Rt), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((er = m.forgetWallets) == null || er.call(m));
  };
  let un = !1;
  const gn = /* @__PURE__ */ new Map(), _n = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let m = gn.get(l.listening);
    return m === void 0 && (m = Date.now(), gn.set(l.listening, m)), Date.now() - m < yu ? m : null;
  }, dn = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && gn.has(l.listening), $r = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", es = (l) => {
    const p = a.snapshot().playCost || 350n;
    return l > mn ? Number((l - mn) / p) : 0;
  }, Zi = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), Ir = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, zr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, _ = (l, p = "", m = "") => {
    const h = document.createElement(l);
    return p && (h.textContent = p), m && (h.className = m), h;
  }, Et = (l, p, m = "") => {
    const h = _("button", l, m);
    return h.type = "button", h.onclick = p, h;
  }, Te = (l, p) => {
    const m = _("a", l);
    return m.href = p, m.target = "_blank", m.rel = "noopener", m;
  }, ro = 6, li = 20;
  let Ps = !1, Gr = !1;
  const Fn = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Pc(() => {
    Gr && de(a.snapshot());
  });
  let Pn = null, Hs = location.hash === "#give";
  Hs && history.replaceState(null, "", location.pathname + location.search);
  let Vr = !1;
  const Wa = CC((l) => LC({ address: l, network: "mainnet" }), () => de(a.snapshot())), so = (l) => Wa.get(l), Us = XT(navigator.userAgent), Za = (l, p) => {
    const m = navigator.userAgent, h = YT(m), F = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ht = [_("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${et.on ? "player" : "listening wallet"}${p ? et.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], At = _("div", "", "ppp-open-row"), Lt = KT(F, m);
    if (Lt) {
      const ie = _("a", `Open in ${h}`, "primary ppp-open-in");
      ie.href = Lt, ie.dataset.homeAction = "radio:open-in-browser", At.append(ie);
    }
    return At.append(Hr("copy-page-link", "Copy link", () => F, Lt ? "" : "primary", () => de(a.snapshot()))), ht.push(At, _("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), ht;
  }, Be = (l) => so(l) ?? $r(l), wr = (l) => l.slice(0, 2).map(Be).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), oo = /* @__PURE__ */ new Map();
  let io = !1;
  const Ji = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), ns = () => {
    io || (io = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const m = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(m) && oo.set(m, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      de(a.snapshot());
    }).catch(() => {
      io = !1;
    }));
  }, gs = (l, p) => {
    const m = oo.get(l), h = Hy(l, [m == null ? void 0 : m.title, p == null ? void 0 : p.title].find((ht) => !Ji(ht)) || ""), F = _y(l, (m == null ? void 0 : m.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: h, artist: F };
  }, Lr = (l) => {
    const { title: p, artist: m } = gs(l.song, l);
    return p ? `“${p}”${m ? ` — ${m}` : ""}` : `Song #${l.song}${m ? ` — ${m}` : ""}`;
  }, ao = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Qi = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function co(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function mr(l, p, m = "", h) {
    const F = _("dt", l), ht = _("dd", p, m);
    return h && ht.append(" ", h), [F, ht];
  }
  const tr = document.getElementById("ppp-top"), rs = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (s.hidden || s.classList.contains("ppp-frame--rest") ? t : s).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, Yn = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, ui = () => {
    var p, m;
    const l = a.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      Yn();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && a.unlock(), l.step === "ready" && ((m = l.giftStop) == null ? void 0 : m.reason) === "off" && !l.busy && a.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      lt();
      return;
    }
    rs();
  };
  tr && (tr.onclick = ui);
  const Cr = (l, p, m, h = "") => l.standIn && !l.mainConnected ? Et(`Connect ${Be(l.standIn)} to add STX`, Yn, h) : Et(p, m, h), lo = (l) => {
    a.useLinked(l).then(() => rs());
  };
  let ys = null;
  const yn = () => {
    const l = sw(a.snapshot(), Be);
    return l.length ? ys || (ys = new Promise((p) => {
      var Ee;
      const m = _("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const F = (qt) => {
        h = qt, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), ys = null, p(h);
      }), m.addEventListener("click", (qt) => {
        qt.target === m && F(null);
      });
      const ht = (qt, De, jt, Me, se = !1) => {
        const Rt = _("button", "", "ppp-connect__opt " + jt);
        return Rt.type = "button", Rt.disabled = se, Rt.onclick = Me, Rt.append(_("b", qt), _("span", De)), Rt;
      }, At = _("h2", "Connect to Xtrata Music", "ppp-connect__title");
      At.id = "ppp-connect-title";
      const Lt = l.map((qt) => ht(qt.label, qt.detail, "is-music", () => {
        if (F("music"), qt.action === "linked" && qt.main) {
          lo(qt.main);
          return;
        }
        const De = sw(a.snapshot(), Be).find((jt) => jt.action !== "linked");
        (De == null ? void 0 : De.action) === "create" ? a.create() : (De == null ? void 0 : De.action) === "unlock" && a.unlock(), rs();
      }, !!qt.disabled)), ie = ht("Xverse or Leather", "If you already use one.", "is-stacks", () => F("stacks")), Ve = Et("Cancel", () => F(null), "quiet ppp-connect__cancel");
      m.append(At, ...Lt, ie, Ve), document.body.appendChild(m), m.showModal(), (Ee = Lt.find((qt) => !qt.disabled)) == null || Ee.focus();
    }), ys) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = yn;
  const jn = document.getElementById("playerId");
  let uo = 0, ss = "";
  jn && (jn.onclick = async () => {
    const l = jn.dataset.address;
    if (!l) return;
    const p = await b2(l);
    uo = Date.now(), jn.classList.toggle("is-copied", p), jn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - uo >= 1400 && (jn.classList.remove("is-copied"), ss = "", fo(a.snapshot()));
    }, 1500);
  });
  function fo(l) {
    if (!jn) return;
    const p = Jy(l);
    if (jn.hidden = !p, !p) {
      delete jn.dataset.address, ss = "";
      return;
    }
    if (Date.now() - uo < 1400) return;
    const m = so(p), h = m ? NT(m) : BT(p);
    if (h + p === ss) return;
    ss = h + p, jn.dataset.address = p, jn.classList.toggle("is-name", !!m), jn.querySelector(".who-t").textContent = h;
    const F = `Your player${m ? ` · ${m}` : ""} · ${p}. Tap to copy the address.`;
    jn.title = F, jn.setAttribute("aria-label", F);
  }
  function os(l) {
    if (fo(l), !tr) return;
    const p = (F, ht, At) => {
      tr.hidden = !1, tr.className = "ppp-top" + (ht ? " is-" + ht : ""), tr.replaceChildren(_("span", "", "dot"), document.createTextNode(F)), tr.title = At;
    }, m = (F) => {
      p("", "on", "Every play counts for the song’s owner");
      const ht = _("span");
      ht.append(`${F.toLocaleString()} plays`, _("span", " left", "ppp-top-left")), tr.append(ht);
    }, h = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        tr.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        tr.hidden = !0;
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
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((F) => F.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return l.phrase ? p("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && h > 0 && !l.giftStop ? m(h) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Rn = document.getElementById("pppNudge"), Xr = document.getElementById("onair");
  (Fp = Rn == null ? void 0 : Rn.querySelector("button")) == null || Fp.addEventListener("click", () => ui());
  const Ja = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, Os = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, ho = document.getElementById("claimCard");
  let ta = !1, ws = 0, di = 0;
  function x(l) {
    if (!ho) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !ta && (ta = !0, c("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (ws = h.free, di = h.total, x(a.snapshot()));
    }).catch(() => {
    })), ho.hidden = !(p && ws > 0);
    const m = ho.querySelector(".claim-n");
    m && ws > 0 && (m.textContent = `${ws.toLocaleString()} of ${di.toLocaleString()} left`);
  }
  const E = document.getElementById("youStatus");
  function q(l) {
    if (!E || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    E.dataset.on = m ? "1" : "0";
    const F = E.querySelector("b"), ht = E.querySelector(".you-status__t > span");
    !F || !ht || (F.textContent = m ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", ht.textContent = m ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function dt(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, m = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, F = l.step === "elsewhere" && !e, ht = m || h || F ? "" : Ja[l.step] ?? "", At = m ? "on" : F ? "free" : ht ? "off" : "";
    At ? document.documentElement.dataset.ppp = At : delete document.documentElement.dataset.ppp, Xr && (Xr.hidden = !At || At === "free", Xr.querySelector(".onair-sub").textContent = m ? `${p.toLocaleString()} plays left` : "Plays off"), Rn && (Rn.hidden = At !== "off" && At !== "free", Rn.classList.toggle("is-free", At === "free"), At === "free" ? (Rn.querySelector(".nudge-t").textContent = "You’re on the free player", Rn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Rn.querySelector("button").textContent = "Get a player") : At === "off" && (Rn.querySelector(".nudge-t").textContent = ht, Rn.querySelector(".nudge-s").textContent = Q(l) && l.step === "intro" ? n7 : "Until then you hear the first 30 seconds of each song.", Rn.querySelector("button").textContent = Os[l.step] ?? "Start"));
  }
  let Dt = "";
  function at(l) {
    var ht;
    let p = t.querySelector(".ppp-move");
    if (!p) {
      const At = t.querySelector(".ppp-wallets");
      if (!At) return;
      p = document.createElement("details"), p.className = "ppp-fold ppp-move", p.append(_("summary", "⇄ Move to another player"), _("div", "", "ppp-move-body")), At.after(p);
    }
    p.ontoggle ?? (p.ontoggle = () => de(a.snapshot()));
    const m = l.slot === 0 && !!l.listening && ["ready", "fund", "over", "link"].includes(l.step);
    if (p.hidden = !m, !m) return;
    const h = p.querySelector(".ppp-move-body"), F = rt.body(p.open);
    h.contains(document.activeElement) && ((ht = document.activeElement) == null ? void 0 : ht.tagName) === "INPUT" || h.replaceChildren(...F ?? []);
  }
  function S(l) {
    const p = _("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(_("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(_("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = _("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = Dt, m.oninput = () => {
      Dt = m.value;
    };
    const h = Et(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      a.setReturnAddress(m.value), Dt = "";
    }, "tiny");
    return p.append(m, " ", h), l.returnToKind === "chosen" && p.append(" ", Et("Back to the funder", () => a.clearReturnAddress(), "tiny")), p;
  }
  const I = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function j() {
    const l = _("p", I + " ", "ppp-mute");
    return l.append(Te("Xverse", "https://www.xverse.app/download"), " · ", Te("Leather", "https://leather.io/install-extension")), l;
  }
  let ft = "";
  const te = (l) => {
    const p = document.documentElement, m = l.solo && !l.main ? l.listening ? $r(l.listening) : "new" : "", h = ZL() ? "1" : "", F = l.standIn && !l.mainConnected ? Be(l.standIn) : "";
    `${m}|${h}|${F}` !== ft && (ft = `${m}|${h}|${F}`, m ? p.dataset.pppSolo = m : delete p.dataset.pppSolo, F ? p.dataset.pppAs = F : delete p.dataset.pppAs, h ? p.dataset.pppWalletInstalled = h : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => de(a.snapshot()), l);
  function re(l, p = "") {
    const m = _("div", "", "ppp-topup"), h = qe(l);
    m.append(_("span", "Add plays from My player: ", "ppp-mute"));
    for (const F of jl) {
      const ht = Et(`+${F.toLocaleString()}`, () => void a.topUpAlbum(F), p);
      ht.disabled = h === void 0 || h < F || l.depositPending || !!l.busy, m.append(ht);
    }
    return h !== void 0 && h < jl[0] && m.append(_("p", "My player needs plays first (switch to My player above).", "ppp-mute")), m;
  }
  const qe = (l) => {
    var h;
    const p = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (p === void 0 || !l.playCost) return;
    const m = p - mn - 6000n;
    return m > 0n ? Number(m / l.playCost) : 0;
  };
  function Ze(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (un = !1), p.low && !un) return [];
    const m = _("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const F = _("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && F.append(Te("View", zr(p.txid))), m.append(F), [m];
    }
    m.append(_("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(_("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(_("p", p.address, "ppp-addr-full"));
    const h = _("div", "", "ppp-open-row");
    if (h.append(Hr("copy-likes-address", "Copy address", () => p.address, "primary", () => de(a.snapshot()))), p.main && !l.solo) {
      const F = qs - (p.balance ?? 0n);
      F > 0n && h.append(Cr(l, `Pay ${cs(F)} STX from my wallet`, () => void a.topUpLikes(), "primary"));
    }
    return m.append(h), m.append(_("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const Ds = (l) => {
    const p = _("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const m = _("p", "", "ppp-wait-t"), h = _("div", "", "ppp-wait-track");
    return h.append(_("div", "", "ppp-wait-fill")), p.append(m, h), Fs(p), p;
  };
  function Fs(l) {
    const p = Number(l.dataset.since), m = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - p), F = l.querySelector(".ppp-wait-fill"), ht = l.querySelector(".ppp-wait-t");
    if (h < m) {
      const At = Math.ceil((m - h) / 1e3);
      F.style.width = Math.max(4, Math.min(95, h / m * 100)).toFixed(0) + "%", ht.textContent = `Loading your plays · ${At}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / m * 100)));
    } else
      F.style.width = "", ht.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Qa = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Qa = 0;
      return;
    }
    l.forEach(Fs), ++Qa % 10 === 0 && de(a.snapshot());
  }, 1e3);
  let ea = null;
  function Xc(l) {
    if (l.step === "loading" && ea !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!g.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    m !== ea && (ea = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function de(l) {
    var Kp, Yp, qp, Wp, Zp, Jp, Qp, t0, e0, n0, r0, s0, o0, i0, a0, c0, l0;
    if (U.sync(), ee && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const pt = ee;
      ee = null, l.root === pt.root && l.slot !== pt.slot && a.openAlbum(pt.slot);
    }
    const p = g.inProgress(l), m = _n(l), h = p && l.step === "fund" ? { ...l, depositPending: !0 } : m !== null ? { ...l, depositPending: !0, arrival: { since: m, graceMs: yu } } : l, F = h.error === wu;
    if (Ln(), ke(l), Mt(l), wt = Yt(l), Ne(l, h), Xc(h), te(h), !p && g.inProgress(l)) return;
    if (os(h), L == null || L.render(Jy(h)), dt(h), x(h), q(h), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? et.on ? r7 : "Checking your listening wallet…" : et.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = h.step === "off", t.hidden) {
      $t(h, !1);
      return;
    }
    const [ht, At] = co(h), Lt = o(".ppp-state");
    Lt.textContent = ht, Lt.className = "ppp-state" + (At ? " ppp-state--" + At : ""), Lt.hidden = !ht;
    const ie = !!h.busy || h.armed, Ve = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (ie || !["intro", "loading"].includes(h.step));
    s.hidden = !Ve, s.classList.toggle("ppp-frame--rest", !ie && !Vr);
    const Ee = o(".ppp-frame-label");
    Ee.hidden = !0;
    const qt = KL(h) ?? Pn;
    Pn = qt;
    const De = "xtrata.radio.ppp.heard.v1", jt = (() => {
      try {
        return localStorage.getItem(De) === "1";
      } catch {
        return !1;
      }
    })();
    if (!jt && h.entries.some((pt) => pt.kind === "play"))
      try {
        localStorage.setItem(De, "1");
      } catch {
      }
    const Me = jt || h.slot > 0 && ((((Kp = h.likeFunds) == null ? void 0 : Kp.balance) ?? 0n) > 0n || N.count() > 1), se = Q(h), Rt = !se && qL({ ...h, heard: Me }, qt);
    o(".ppp-badge").hidden = !Rt;
    const sn = o(".ppp-steps"), Cn = o(".ppp-stage");
    sn.hidden = Cn.hidden = !Rt, qt && Rt && (sn.replaceChildren(...ch(h.solo).map((pt, Bt) => {
      const ae = _("li", "", Bt < qt.at ? "done" : Bt === qt.at ? qt.blocked ? "now blocked" : "now" : "");
      return ae.append(_("span", Bt < qt.at ? "✓" : String(Bt + 1), "n"), pt), Bt === qt.at && ae.setAttribute("aria-current", "step"), ae;
    })), Cn.textContent = qt.caption, Cn.className = "ppp-stage " + (qt.at >= ch(h.solo).length ? "ppp-ok" : qt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Rs = o(".ppp-facts"), br = [];
    h.main && ((Yp = h.gate) != null && Yp.here) && !h.solo && br.push(...mr("Your wallet", Be(h.main), "ppp-addr-short"));
    const ec = () => {
      if (!h.listening) return;
      const pt = Hr("copy-listening", "Copy", () => h.listening || "", "tiny", () => de(a.snapshot()));
      br.push(...mr(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", $r(h.listening), "ppp-addr-short", pt));
    };
    if (h.linked || ec(), h.listening && h.step !== "intro")
      if (h.linked)
        br.push(...mr("Credited to", `${Be(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), ec();
      else if (h.solo) {
        h.creditedTo && br.push(...mr("Credited to", `${Be(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const pt = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${Be(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        br.push(...mr("Returns go to", h.gift ? pt : h.returnTo && !so(h.returnTo) ? pt.replace($r(h.returnTo), h.returnTo) : pt, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else br.push(...mr("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((qp = h.gate) != null && qp.here)) {
      const pt = h.linkedListening.map((Bt) => $r(Bt) + (Bt === h.listening ? " (this one)" : "")).join(", ");
      br.push(...mr(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", pt, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const pt = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      br.push(...mr("Balance", `${cs(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, pt));
    }
    const go = h.entries.find((pt) => pt.kind === "play");
    go && ns(), go && br.push(...mr("Last paid song", `${Lr(go)} → ${Be(go.recipient)}`, ao[go.status] || "")), Rs.replaceChildren(...br), Rs.hidden = !br.length;
    const Zt = [], Xe = [], We = [], er = [], yo = Mn(BigInt(((Wp = h.gate) == null ? void 0 : Wp.limits.playFee) ?? "300")), jp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${cs(hu)} STX to the song holder, plus a ${cs(yo - hu)} STX network fee.`, Rp = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (Zt.push(_("p", "Pay artists as you listen.")), (Zp = h.gate) != null && Zp.radioUrl) {
          const Bt = _("p");
          Bt.append(Te("Open the pay-per-play radio →", h.gate.radioUrl)), Zt.push(Bt);
        }
        Xe.push(_("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const Bt = [h.linked, ...h.others];
          Zt.push(_("p", Bt.length > 1 ? `This device has listening wallets for ${wr(Bt)}.` : `This device has a listening wallet for ${Be(h.linked)}.`)), Xe.push(_("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Bt.slice(0, 3).forEach((ae, on) => We.push(Et(`Open ${Be(ae)}`, () => lo(ae), on === 0 ? "primary" : "")));
        } else
          Zt.push(_("p", "Connect your wallet to pay artists as you listen.")), Xe.push(_("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Zt.push(_("p", `This device's listening wallet belongs to ${Be(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Xe.push(_("p", `You are connected as ${Be(h.main)}. Switch to the linked wallet to continue listening.`)), Xe.push(_("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), We.push(Et("Switch wallet", Yn, "primary"));
        break;
      case "not-invited":
        Zt.push(_("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Zt.push(_("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Zt.push(_("p", "Every play counts for the song’s owner, on-chain.")), Xe.push(_("p", jp)), Xe.push(_("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Xe.push(_("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (Zt.push(_("p", `This device already has a listening wallet for ${wr(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Xe.push(_("p", `Otherwise, set up a new listening wallet for ${Be(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && Xe.push(_("p", `This is the listening wallet for ${Be(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && Xe.push(_("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const pt = g.liveGift();
        We.push(Et(pt ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${Be(h.main)}` : "Start listening", () => void a.create(y.claiming() ? { another: !0 } : void 0), "primary")), !pt && !h.solo && h.main && h.others.length && We.push(Et("Switch wallet", Yn)), !pt && h.solo && We.push(Et("I have a Stacks wallet", Yn)), We.push(Et("I already have a listening wallet", () => void a.unlock(!0))), pt && We.push(Et("Not now", () => g.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (Zt.push(_("p", "Locked.", "ppp-mute")), We.push(Et("Unlock", () => void a.unlock(), "primary"))), h.standIn ? er.push(Et("Use a different listening wallet", () => void yn().then((Bt) => {
          Bt === "stacks" && Yn();
        }), "quiet")) : er.push(Et("Use a different listening wallet", () => void a.unlock(!0), "quiet"));
        break;
      case "link":
        Zt.push(_("p", `Link to ${Be(h.main)} · free`)), Xe.push(_("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Xe.push(_("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), We.push(Et(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void a.link(), "primary"));
        break;
      case "loading":
        Zt.push(_("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && Zt.push(Ds(h.arrival)) : dn(h) ? Zt.push(_("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Jp = h.gift) != null && Jp.player ? Zt.push(_("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? Zt.push(_("p", "No plays left · add plays to keep counting", "ppp-bad")) : Zt.push(_("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / yo)).toLocaleString()} plays`)), h.entries.length && Xe.push(_("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && Xe.push(_("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? Xe.push(_("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? Xe.push(_("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (Xe.push(_("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Xe.push(_("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && We.push(Hr("copy-address", "Copy my address", () => h.listening || "", "primary", () => de(a.snapshot())))) : Xe.push(_("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const Bt = _("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Bt.append(Te("View", zr(h.depositTxid))), Zt.push(Bt);
        } else h.allowance > 0n && !h.solo && !h.depositPending && We.push(Cr(h, `Deposit ${cs(h.allowance)} STX from my wallet`, () => void a.deposit(), "primary"));
        break;
      }
      case "over":
        h.phrase ? (Zt.push(_("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), Zt.push(_("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), We.push(Et("Back up my player · 24 words", () => void a.backup(), "primary"))) : (Zt.push(_("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), Zt.push(_("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), h.solo && !h.returnTo && (Zt.push(_("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Zt.push(S(h))), (!h.solo || h.returnTo) && We.push(Et("Return excess", () => void a.returnFunds("excess"), h.phrase ? "" : "primary"), Et("Return all", () => void a.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && ((Qp = h.giftStop) == null ? void 0 : Qp.reason) !== "off") {
          const Bt = Math.min(h.session.playsLeft, h.playsLeft);
          Zt.push(_("p", `${Bt.toLocaleString()} plays left`, "ppp-ok")), Xe.push(_("p", jp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), We.push(Et("Switch off", () => void a.switchOff()));
        } else
          Zt.push(_("p", "Switch on music support to listen.", "ppp-mute")), We.push(Et("Switch plays on", () => void a.switchOn(), "primary"));
        h.queued && Zt.push(_("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && Zt.push(_("p", "Running low on plays", "ppp-warn")), h.aboveTarget && Zt.push(_("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? Zt.push(_("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && We.push(Cr(h, `Top up ${cs(h.allowance)} STX`, () => void a.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const pt = h.step === "fund", Bt = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      pt ? We.unshift(Et("Add plays", () => lt(), "primary")) : Bt ? We.push(Et("Add plays", () => lt(), "primary")) : h.step === "ready" && er.push(Et("Add plays", () => lt(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && Xe.push(_("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && Xe.push(S(h)), Xe.push(j()), h.slot === 0 && h.step === "ready" && h.entries.some((pt) => pt.kind === "play" && pt.status === "confirmed"))) {
      const pt = _("p", "New to Stacks? ", "ppp-mute");
      pt.append(Te("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Zt.push(pt);
    }
    if (h.walletOutdated && Xe.push(_("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (Zt.push(_("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), We.push(Et("Clear stuck payments", () => void a.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && er.push(Et(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${Be(h.returnTo)}`, () => void a.returnFunds("all"), "quiet")), h.slot > 0 && ((t0 = h.gift) != null && t0.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && er.push(re(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && er.push(Et(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void a.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && er.push(Et("Lock", () => void a.lock(), "quiet")), Ve && !ie && er.push(Et(Vr ? "Hide listening wallet box" : "Show listening wallet box", () => {
      Vr = !Vr, de(a.snapshot());
    }, "quiet")), [...We, ...er].forEach((pt) => pt.disabled = Rp), Rp && (We.length = 0), !se && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((e0 = h.gift) != null && e0.player)) {
      const pt = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", Bt = Zt.at(0);
      h.step === "ready" && Bt ? Bt.append(_("span", ` · ${Zi(h.balance)} STX`, pt)) : Zt.push(_("p", `Balance ${Zi(h.balance)} STX`, pt));
    }
    if (se) {
      for (const ae of [...We, ...er]) {
        const on = JT[ae.textContent ?? ""];
        on && (ae.textContent = on);
      }
      for (let ae = Zt.length - 1; ae >= 0; ae--) iw(Zt[ae].textContent) && Xe.unshift(...Zt.splice(ae, 1));
      for (let ae = We.length - 1; ae >= 0; ae--) iw(We[ae].textContent) && er.unshift(...We.splice(ae, 1));
      const pt = h.entries.some((ae) => ae.kind === "play"), Bt = e7(h.step, { played: pt, arriving: h.depositPending });
      Bt.length && Zt.length && Bt.shift(), Zt.push(...Bt.map((ae) => _("p", ae, "ppp-mute")));
    }
    if ((n0 = h.gift) != null && n0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const pt = _("p", "", "ppp-gift");
      pt.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && pt.append(" · ", h.gift.player.subtitle);
      const Bt = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? _("span", " · plays on their way", "ppp-warn") : _("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Bt && pt.append(Bt);
      const ae = (r0 = Zt.at(0)) == null ? void 0 : r0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && ae && /STX/.test(ae.textContent ?? "") && ae.remove(), Zt.unshift(pt), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          Zt.splice(1, 0, _("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), re(h, "primary"));
        else {
          const on = _("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          on.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), on.append(Te("Xverse", "https://www.xverse.app/download"), " and ", Te("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Zt.splice(1, 0, on);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const pt = h.returnPlan, Bt = _("div", "", "ppp-pick");
      Bt.append(_("p", pt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const ae = _("ul", "", "ppp-gift-list");
      pt.steps.forEach((on, rc) => {
        const xo = on.kind === "gift" ? "the unused gift" : on.kind === "deposit" ? "what was added to it" : "the rest", xr = _("li");
        xr.append(_("span", `${rc + 1}. ${cs(BigInt(on.send))} STX · ${xo}`, "t"), _("span", on.to ? ` → ${Be(on.to)}` : " → choose an address below", on.to ? "ppp-mute" : "ppp-warn")), ae.append(xr);
      }), Bt.append(ae), pt.kept && Bt.append(_("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), pt.steps.some((on) => !on.to) && Bt.append(S(h)), Bt.append(Et(pt.steps.length > 1 ? `Confirm part 1 of ${pt.steps.length}` : "Confirm and return", () => void a.returnFunds("all"), "primary")), Zt.push(Bt);
    }
    const wo = $2(h), zs = z ? wo : null, na = he(h, !!zs), M2 = na === "gift" || na === "arriving" || na === "new", Qu = zs ? null : y.lines(l), td = Qu && !y.claiming() ? Qu : [...Qu ?? [], ...g.banner(l, { bare: !!zs || na === "gift" || na === "arriving" })], Kc = Us && (g.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? Za(Us, g.pendingCode()) : [];
    zs || (Zt.unshift(...td), Zt.push(...Ze(h)), Zt.unshift(...Kc)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && Zt.unshift(_("p", `This is ${Be(h.creditedTo)}'s listening wallet. Plays and likes count for ${Be(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), o(".ppp-key").replaceChildren(...Zt);
    const ed = document.querySelector(".ppp-switch");
    if (ed) {
      const pt = N.latest(), Bt = h.slot > 0, ae = ["fund", "ready", "over"].includes(h.step) && (Bt || !!pt);
      if (ed.hidden = !ae, ae) {
        const on = (xr, qc, Wc, id) => {
          const ia = Et("", id, "ppp-tab");
          return ia.setAttribute("aria-pressed", String(Wc)), ia.append(_("span", xr, "tt"), _("span", qc === void 0 ? "…" : `${es(qc).toLocaleString()} plays`, "ts")), ia.disabled = !!h.busy, ia;
        }, rc = Bt ? ((o0 = (s0 = h.gift) == null ? void 0 : s0.player) == null ? void 0 : o0.title) ?? "Album" : pt.title, xo = Et("View all albums" + (N.count() > 1 ? ` (${N.count()})` : ""), () => {
          if (js()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const xr = document.querySelector(".ppp-shelf");
          xr && (xr.hidden = !1, xr.open = !xr.open, xo.setAttribute("aria-expanded", String(xr.open)), xr.open && requestAnimationFrame(() => xr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        xo.setAttribute("aria-expanded", String(!!((i0 = document.querySelector(".ppp-shelf")) != null && i0.open))), ed.replaceChildren(
          on("🎧 My player", Bt ? (a0 = h.likeFunds) == null ? void 0 : a0.balance : h.balance, !Bt, () => {
            Bt && a.openAlbum(0);
          }),
          on("💿 " + rc, Bt ? h.balance : void 0, Bt, () => {
            !Bt && pt && a.openAlbum(pt.slot);
          }),
          xo
        );
      }
    }
    const mo = N.render(h), ra = document.querySelector(".ppp-shelf"), sa = js() ? document.getElementById("shelfBox") : null;
    if (sa)
      N.count() > 6 ? sa.dataset.many = "1" : delete sa.dataset.many, mo ? sa.firstChild !== mo && sa.replaceChildren(mo) : sa.replaceChildren(), ra && (ra.hidden = !0), D(!!mo);
    else if (ra) {
      ra.hidden = !mo;
      const pt = ra.querySelector("summary");
      pt && (pt.textContent = N.count() > 0 ? `♪ My albums (${N.count()})` : "♪ My albums");
      const Bt = ra.querySelector(".ppp-shelf-body");
      mo && Bt && !Bt.contains(mo) && Bt.replaceChildren(mo);
    }
    const nc = g.renderFold(l);
    if (o(".ppp-gifts").hidden = !nc, nc && !o(".ppp-gift-body").contains(nc) && o(".ppp-gift-body").replaceChildren(nc), nc && Hs) {
      Hs = !1;
      const pt = o(".ppp-gifts");
      pt.open = !0, requestAnimationFrame(() => pt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const bo = document.querySelector("#ppp .ppp-featured"), Yc = js() ? document.getElementById("rackBox") : null, fi = h.step === "ready" ? K.render() : null;
    Yc ? (fi ? Yc.firstChild !== fi && Yc.replaceChildren(fi) : Yc.replaceChildren(), bo && (bo.hidden = !0, bo.firstChild && bo.replaceChildren())) : bo && (bo.hidden = !fi, fi && bo.firstChild !== fi && bo.replaceChildren(fi));
    const nd = document.querySelector("#ppp .ppp-release-in-slot");
    if (nd) {
      const pt = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : U.banner();
      nd.hidden = !pt.length, nd.replaceChildren(...pt);
    }
    const oa = document.querySelector("#ppp .ppp-release");
    if (oa) {
      const pt = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : U.fold();
      if (oa.hidden = !pt, pt) {
        const Bt = document.activeElement instanceof HTMLElement && oa.contains(document.activeElement) ? document.activeElement : null, ae = ((c0 = oa.querySelector(".ppp-release-songs")) == null ? void 0 : c0.scrollTop) ?? 0;
        (l0 = oa.querySelector(".ppp-release-body")) == null || l0.replaceChildren(...pt);
        const on = oa.querySelector(".ppp-release-songs");
        on && ae && (on.scrollTop = ae), Bt && Bt.isConnected && document.activeElement !== Bt && Bt.focus({ preventScroll: !0 });
      }
    }
    B2(h);
    const rd = document.querySelector("#ppp .ppp-yours");
    if (rd) {
      const pt = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      rd.hidden = !pt;
      const Bt = rd.querySelector(".ppp-yours-body");
      if (pt && Bt && Bt.getAttribute("data-for") !== h.listening) {
        Bt.setAttribute("data-for", h.listening);
        const ae = (id, ...ia) => {
          const u0 = _("details", "", "ppp-yours-item");
          return u0.append(_("summary", id), ...ia), u0;
        }, on = _("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        on.append(_("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const rc = _("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), xo = _("p");
        xo.append(Te("Find a name at BNS One →", "https://bns.one"));
        const xr = _("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), qc = _("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), Wc = _("p");
        Wc.append(Te("See the giveaway →", "https://xtrata.xyz/giveaway")), Bt.replaceChildren(
          ae("Give your player a name", on, rc, _("p", h.listening, "ppp-addr-full"), Hr("copy-yours-address", "Copy my player’s code", () => a.snapshot().listening || "", "tiny", () => de(a.snapshot())), xo),
          ae("Link it to a wallet you already have", xr),
          ae("Bring a friend in", qc, Wc)
        );
      }
    }
    o(".ppp-body").replaceChildren(...Xe), o(".ppp-actions").replaceChildren(...We), o(".ppp-actions2").replaceChildren(...er);
    const sd = h.busy || h.message || "", zp = o(".ppp-msg"), od = sd && Zt.some((pt) => (pt.textContent ?? "").startsWith(sd.replace(/[.✓\s]+$/, ""))) ? "" : sd, Gp = !od && !h.error ? h.notice : F && !od ? h.error : "";
    zp.textContent = od || Gp, zp.classList.toggle("is-warn", !!Gp), o(".ppp-err").textContent = F ? "" : h.error;
    const _2 = h.entries.filter((pt) => pt.kind === "play");
    o(".ppp-recent").hidden = !h.entries.length, o(".ppp-recent-list").replaceChildren(..._2.slice(0, 5).map((pt) => {
      const Bt = _("li"), ae = pt.status === "confirmed" ? "ok" : pt.status === "failed" ? "bad" : "warn";
      return Bt.append(_("span", "", "d " + ae), _("span", Lr(pt), "t"), _("span", Ir(pt.created), "ppp-mute")), pt.txid && Bt.append(Te("tx", zr(pt.txid))), Bt;
    })), T2(h), o(".ppp-wallets").hidden = !(Rs.childElementCount || er.length), at(h), o(".ppp-more").hidden = !Xe.length;
    const Vp = o(".ppp-history");
    Vp.hidden = !h.entries.length, h.entries.length && ns(), Vp.replaceChildren(_("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((pt) => {
      const Bt = _("div", "", "ppp-row"), ae = pt.kind === "play" ? [_("span", Lr(pt), "ppp-song"), _("span", ` · ${cs(BigInt(pt.amount))} STX to ${Be(pt.recipient)}`, "ppp-mute")] : pt.kind === "like" ? [_("span", `${pt.liked ? "♥ Liked" : "Unliked"} ${Lr(pt)}`, "ppp-song"), _("span", ` · for ${h.linked ? Be(h.linked) : "this listening wallet"}`, "ppp-mute")] : [_("span", `Returned ${cs(BigInt(pt.amount))} STX`, "ppp-song"), _("span", ` to ${Be(pt.recipient)}`, "ppp-mute")];
      return Bt.append(
        _("span", Qi[pt.status] || pt.status, "ppp-status " + (ao[pt.status] || "")),
        ...ae,
        _("span", ` · ${new Date(pt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), pt.txid && Bt.append(Te("tx ↗", zr(pt.txid))), Bt;
    })), X == null || X.render(zs ? Zu(h, zs, [...Kc, ...td]) : null), $t(h, !!zs, M2 ? [...Kc, ...td] : Kc, na), C2(h, !!zs || !!(Ht != null && Ht.showing())), N2(h, zs), T.isOpen() && T.refresh(), Hp();
    const Xp = (wo == null ? void 0 : wo.mode) === "open" ? null : en(h);
    It == null || It.render((wo == null ? void 0 : wo.mode) === "open" ? Zu(h, wo, []) : Xp ? { ...Zu(h, { mode: "open", player: Xp }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function js() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function $2(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && Pe({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = g.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const m = oe();
    return m && (l.step === "locked" || ee && l.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const I2 = (l, p, m, h, F) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: m, ...F ? { b: F } : {}, p: String(h), s: lw(Ey, p, m) })}`;
  function L2(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? Ut ? "making" : null : p.state === "claimed" ? Ut && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || H || l.step === "link" && Pt !== "have" ? null : Pt === "making" || Pt === "yours" ? "ready" : Pt;
  }
  function C2(l, p) {
    if (!J) return;
    const m = l.award, h = m != null && m.cls && $l(m.cls) ? Ei(m.cls) : null, F = l.slot === 0 ? l.listening : l.root, ht = p || !m || !h || !F || m.number === void 0 ? null : L2(l);
    if (!ht || !m || !h || !F) {
      J.render(null, p);
      return;
    }
    ht === "have" && l.linked && !R && (R = !0, a.awardRefresh());
    const At = typeof m.name == "string" && m.name ? m.name : null, Lt = [];
    l.error && Lt.push(_("p", l.error, "ppp-warn"));
    const ie = (Ve) => {
      Pt = Ve, Ve === "name" && (Ut = !0), de(a.snapshot());
    };
    J.render({
      screen: ht,
      tier: h,
      number: m.number,
      need: m.need ?? 0,
      player: F,
      name: m.name,
      inscription: m.inscription,
      art: ht === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : I2(h, m.number, F, m.need ?? 0, At),
      claimLink: m.claimTx ? zr(m.claimTx) : void 0,
      status: Lt,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Be(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Hr("award-player-address", "Copy my player’s address", () => F, "tiny", () => de(a.snapshot())),
      go: ie,
      claim: (Ve) => {
        Ut = !0, a.claimAward(Ve);
      },
      refresh: () => void a.awardRefresh(),
      connect: () => {
        var Ve;
        return (Ve = document.getElementById("radio-wallet-connect")) == null ? void 0 : Ve.click();
      },
      link: () => void a.link(),
      later: () => {
        H = !0;
        try {
          localStorage.setItem(Kt, String(Date.now()));
        } catch {
        }
        de(a.snapshot());
      },
      done: () => {
        Ut = !1, Pt = "ready", de(a.snapshot());
      }
    }, p);
  }
  function T2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const m = document.documentElement, h = l.entries.filter((Lt) => Lt.kind === "play" && !["failed", "cancelled"].includes(Lt.status)), F = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && h.length > 0;
    if (Gr = F, p.hidden = !F, !F) {
      p.replaceChildren();
      return;
    }
    ns();
    const ht = _("ol");
    for (const Lt of h.slice(0, Ps ? li : ro)) {
      const { title: ie, artist: Ve } = gs(Lt.song, Lt), Ee = ie || `Song #${Lt.song}`, qt = _("li", "", "ppp-paid__row"), De = _("span", "", "ppp-paid__art"), jt = Wo(String(Lt.song));
      if (jt) {
        const se = document.createElement("img");
        se.src = jt, se.alt = "", se.decoding = "async", De.append(se);
      } else
        De.textContent = "♪", De.setAttribute("aria-hidden", "true");
      const Me = _("span", "", "ppp-paid__t");
      if (Me.append(_("b", Ee), _("span", [Ve, Fn(Lt.created)].filter(Boolean).join(" · "))), qt.append(De, Me), Lt.status === "confirmed" && Lt.txid) {
        const se = Te("Receipt", zr(Lt.txid));
        se.className = "ppp-paid__r", se.setAttribute("aria-label", `Receipt for ${Ee}`), qt.append(se);
      } else qt.append(_("span", Lt.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ht.append(qt);
    }
    const At = [_("h4", "Who you have paid"), ht];
    if (h.length > ro) {
      const Lt = Et(Ps ? "Show fewer" : `Show more (${Math.min(h.length, li) - ro})`, () => {
        Ps = !Ps, de(a.snapshot());
      }, "ppp-paid__more");
      At.push(Lt);
    }
    At.push(_("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...At);
  }
  let Np = !1;
  function B2(l) {
    var De;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const m = l.award, h = l.slot === 0 ? l.listening : l.root, F = m != null && m.cls && $l(m.cls) ? Ei(m.cls) : null, ht = !!m && !!F && !!h && ["ready", "fund", "over"].includes(l.step) && !(m.state === "unavailable" && m.number === void 0);
    if (p.hidden = !ht, !ht || !m || !F || !h) {
      p.replaceChildren();
      return;
    }
    const At = JSON.stringify([m, h, !!l.busy]);
    if (p.getAttribute("data-sig") === At) return;
    p.setAttribute("data-sig", At);
    const Lt = (jt) => {
      const Me = _("p", "", "ppp-award__h");
      return Me.append(_("b", `${F.mark} Music Hero award`), _("span", jt)), Me;
    }, ie = `No. ${String(m.number ?? 0).padStart(4, "0")}`, Ve = (jt) => {
      const Me = _("div", "", "ppp-award__art"), se = document.createElement("iframe");
      return se.src = jt, se.title = `${F.name} record`, se.setAttribute("sandbox", "allow-scripts"), se.setAttribute("loading", "lazy"), Me.append(se), Me;
    }, Ee = [];
    let qt = null;
    if (m.state === "claimed") {
      qt = _("details", "", "ppp-award__fold"), qt.open = Np, qt.ontoggle = () => {
        Np = qt.open;
      };
      const jt = _("summary");
      if (jt.append(Lt(`${F.name} record · ${ie}`)), qt.append(jt), m.inscription !== void 0 && Ee.push(Ve(`/i/${m.inscription}`)), Ee.push(_("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${F.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const Me = _("p");
        Me.append(Te("Open it full screen ↗", `/i/${m.inscription}`)), Ee.push(Me);
      }
      if (m.sendTx) {
        const Me = _("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Me.append(Te("View", zr(m.sendTx))), Ee.push(Me);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const Me = _("details", "", "ppp-award__send"), se = document.createElement("input");
        se.type = "text", se.placeholder = "SP… address to send it to", se.autocomplete = "off", se.spellcheck = !1, se.setAttribute("aria-label", "Address to send your record to");
        const Rt = Et("Send my record…", () => void a.sendAward(se.value), "");
        Rt.disabled = !!l.busy, Me.append(
          _("summary", "Send this record to someone"),
          _("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          se,
          Rt
        ), Ee.push(Me);
      }
    } else if (m.claimTx) {
      Ee.push(Lt(`${F.name} record · ${ie}`));
      const jt = _("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      jt.append(Te("View", zr(m.claimTx))), Ee.push(jt);
    } else if (m.state === "ready") {
      Ee.push(Lt(`${F.name} record · ${ie}`));
      const jt = typeof m.name == "string" && m.name ? m.name : null, Me = new URLSearchParams({ n: String(m.number), a: h, ...jt ? { b: jt } : {}, p: String(m.need), s: lw(Ey, m.number, h) });
      Ee.push(Ve(`/awards/${F.id}#${Me}`)), Ee.push(_("p", `Your ${F.name} record is ready. You have paid artists for ${(De = m.need) == null ? void 0 : De.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const se = _("div", "", "ppp-award__row");
      jt ? (Ee.push(_("p", `Its plaque will carry ${jt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), se.append(Et("Claim my record", () => {
        Ut = !0, a.claimAward("auto");
      }, "primary"), Et("Use my address only", () => {
        Ut = !0, a.claimAward("none");
      }, "quiet"))) : m.name === null ? (Ee.push(_("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), se.append(Et("Claim my record", () => {
        Ut = !0, a.claimAward("none");
      }, "primary"), Et("Check for a name again", () => void a.awardRefresh(), "quiet"))) : (Ee.push(_("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), se.append(Et("Check for a name again", () => void a.awardRefresh(), "primary"), Et("Claim with my address only", () => void a.claimAward("none"), "quiet"))), se.querySelectorAll("button").forEach((Rt) => {
        Rt.disabled = !!l.busy;
      }), Ee.push(se, _("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Ee.push(Lt(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const jt = _("div", "", "ppp-award__bar"), Me = document.createElement("i");
      Me.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, jt.append(Me);
      const se = m.need - m.have;
      Ee.push(jt, _("p", `${se.toLocaleString()} more ${se === 1 ? "play" : "plays"} and your ${F.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ee.push(Lt(`${F.name} record · ${ie}`)), Ee.push(_("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    qt ? (qt.append(...Ee), p.replaceChildren(qt)) : p.replaceChildren(...Ee);
  }
  function N2(l, p) {
    var Lt;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!p && (J != null && J.showing()) && ((Lt = l.award) != null && Lt.cls) && $l(l.award.cls) && (l.busy || l.armed)) {
      const ie = Ei(l.award.cls), Ve = _("span", "", "ppp-skin__t");
      Ve.append(_("b", `${ie.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), _("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(_("span", ie.mark, "ppp-skin__art ppp-skin__art--none"), Ve);
      return;
    }
    const h = !!p && (!!l.busy || l.armed);
    if (m.hidden = !h, !h || !p) {
      m.replaceChildren();
      return;
    }
    const F = yc(p.player.cover), ht = F ? _("img", "", "ppp-skin__art") : _("span", "♪", "ppp-skin__art ppp-skin__art--none");
    F && (ht.src = F, ht.alt = "");
    const At = _("span", "", "ppp-skin__t");
    At.append(_("b", p.player.title), _("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), m.replaceChildren(ht, At);
  }
  function Zu(l, p, m) {
    var ie, Ve, Ee, qt, De;
    const h = !!l.busy || l.armed, F = [...m];
    l.depositPending && l.arrival && F.push(Ds(l.arrival)), l.error ? F.push(_("p", l.error, l.error === wu ? "ppp-warn" : "ppp-bad")) : l.message && !h ? F.push(_("p", l.message, "ppp-cyan")) : l.notice && F.push(_("p", l.notice, "ppp-warn")), p.mode === "open" && un && ((ie = l.likeFunds) != null && ie.album) && l.likeFunds.low && !l.likeFunds.pending && F.push(_("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ht = "Kept on this device with Face ID or your passkey. No app or account needed.", At = null, Lt = null;
    if (p.mode === "locked")
      At = { label: "Continue listening", run: () => {
        ee = oe(), a.unlock();
      } }, Lt = { label: "Use a different passkey", run: () => {
        ee = null, a.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Nl(it) && it.album === p.player.id) {
        const jt = window.XtrataRadio, Me = Qr(p.player)[0], se = it.phase === "playing";
        At = { label: se && !!((Ee = (Ve = jt == null ? void 0 : jt.getState) == null ? void 0 : Ve.call(jt)) != null && Ee.playing) ? "Pause" : se ? "Carry on" : "Play the first song", run: () => {
          var sn, Cn;
          se ? (sn = jt == null ? void 0 : jt.playPause) == null || sn.call(jt) : Me && ((Cn = jt == null ? void 0 : jt.playToken) == null || Cn.call(jt, Me.id));
        } }, Lt = { label: "Make my player and hear it all", run: () => void a.create() }, ht = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const jt = it.phase === "done" && it.album === p.player.id;
        jt && !F.length && F.push(_("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), At = { label: jt ? "Keep listening" : "Open album", run: () => void a.create() }, Lt = { label: "I've used Xtrata Music here before", run: () => void a.unlock(!0) };
      } else l.step === "locked" ? (At = { label: "Open album", run: () => void a.unlock() }, Lt = { label: "Use a different passkey", run: () => void a.unlock(!0) }) : l.step === "unsupported" ? F.push(_("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : F.length || F.push(_("p", "Opening your album…", "ppp-cyan"));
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
      primary: At,
      secondary: Lt,
      hint: At ? ht : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: qe(l),
      topUps: jl,
      canMake: !!((De = (qt = l.gate) == null ? void 0 : qt.gifts) != null && De.admin)
    };
  }
  const po = document.getElementById("findBox"), Mp = document.getElementById("findBody"), tc = po && Mp ? b7(Mp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => g7(l == null ? void 0 : l.tracks, (p, m) => ({ title: Hy(p, Ji(m.title) ? "" : m.title), artist: _y(p, m.artist || "") }))),
    play: (l) => {
      var p, m;
      (m = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || m.call(p, l);
    },
    current: () => {
      var p, m, h, F;
      const l = Number((F = (h = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : h.nowPlaying) == null ? void 0 : F.tokenId);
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
    liked: (l) => Pp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => A(0)
  }) : null;
  po == null || po.addEventListener("toggle", () => {
    po.open && (tc == null || tc.load());
  });
  let _p = "";
  const Pp = () => {
    var p, m, h;
    const l = (h = (m = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : m.call(p)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((F) => Number(F == null ? void 0 : F.tokenId)).filter(Number.isSafeInteger) : []);
  }, Hp = () => {
    var p, m, h, F, ht;
    if (!tc || !(po != null && po.open)) return;
    const l = `${!!((p = a.snapshot().albumLock) != null && p.locked)}|${((ht = (F = (h = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : h.call(m)) == null ? void 0 : F.nowPlaying) == null ? void 0 : ht.tokenId) ?? ""}|${[...Pp()].sort((At, Lt) => At - Lt).join(",")}`;
    l !== _p && (_p = l, tc.refresh());
  }, Ju = /* @__PURE__ */ new Map();
  let Up = !1, Op = "";
  const Dp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const m = p == null ? void 0 : p.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && Ju.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const h = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (h !== Op && (Op = h, K.render()), Hp(), Y) {
        const F = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        F !== st && (st = F, de(a.snapshot()));
      }
      if (Nl(it)) {
        const F = !!(p != null && p.playing);
        Ft({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: F, at: Date.now() }), F !== Up && (Up = F, de(a.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Dp()) {
    const l = setInterval(() => {
      Dp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Nl(it) && Ft({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      ns();
      const m = gs(p.song, Ju.get(p.song));
      a.onListened({ song: p.song, id: p.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void a.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || a.refresh();
  }), setInterval(() => {
    !document.hidden && (e || a.snapshot().step !== "off") && a.refresh();
  }, 15e3), a.refresh();
}
const B7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", N7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", o = e.userAgent.includes("Edge"), s = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return s ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && o === !1 && i === !1;
}, M7 = () => N7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, _7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, P7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', E2 = class {
  constructor(t) {
    i8(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && $A(t), this.callback(Mu(t));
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
    var r, o, s, i, c, a, d, f, u, w;
    return n === "IOS" ? (o = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && o !== void 0 ? o : t.webUrl : e === "Chrome" ? (i = (s = t.chromeWebStoreUrl) !== null && s !== void 0 ? s : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (a = (c = t.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(t)) !== null && a !== void 0 ? a : t.webUrl : n === "Android" ? (f = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && f !== void 0 ? f : t.webUrl : (w = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && w !== void 0 ? w : this.getMobileUrl(t);
  }
  render() {
    const t = M7(), e = _7(), n = this.defaultProviders.filter(
      (s) => this.installedProviders.findIndex((i) => i.id === s.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, o = n.length > 0;
    return ge("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, ge("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), ge("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, ge("div", { class: "flex flex-col space-y-[10px]" }, ge("div", { class: "flex items-center" }, ge("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), ge("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, ge("span", { class: "sr-only" }, "Close popup"), ge("img", { src: B7 }))), r ? ge("p", null, "Select the wallet you want to connect to.") : ge("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && ge("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && ge("div", { class: "mt-6" }, ge("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), ge("ul", { class: "space-y-3" }, this.installedProviders.map((s) => ge("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ge("div", { class: "aspect-square basis-9 overflow-hidden" }, ge("img", { src: s.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ge("div", { class: "flex-1" }, ge("div", { class: "text-sm font-medium text-[#242629]" }, s.name), s.webUrl && ge("a", { href: s.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(s.webUrl).hostname)), ge("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(s.id) }, "Connect"))))), o && ge("div", { class: "mt-6" }, r ? ge("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : ge("div", { class: "mb-5 flex justify-between" }, ge("p", { class: "text-sm font-medium" }, "Recommended wallets"), ge("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, ge("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, ge("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), ge("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), ge("p", null, "What is a wallet? ", ge("span", { class: "align-text-bottom text-[9px]" }, "↗")))), ge("ul", { class: "space-y-3" }, n.map((s) => ge("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ge("div", { class: "aspect-square basis-9 overflow-hidden" }, ge("img", { src: s.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ge("div", { class: "flex-1" }, ge("div", { class: "text-sm font-medium text-[#242629]" }, s.name), s.webUrl && ge("a", { href: s.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(s.webUrl).hostname)), this.getInstallUrl(s, t, e) && ge("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(s, t, e), rel: "noopener noreferrer", target: "_blank" }, s.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return j$(this);
  }
};
E2.style = P7;
const H7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: E2
}, Symbol.toStringTag, { value: "Module" }));

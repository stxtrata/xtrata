var y2 = Object.defineProperty;
var w2 = (t, e, n) => e in t ? y2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Za = (t, e, n) => w2(t, typeof e != "symbol" ? e + "" : e, n);
var fr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Jy(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Qy(t) {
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
      typeof fr < "u" && fr || {}, r = {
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
      function a(b) {
        if (typeof b != "string" && (b = String(b)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(b) || b === "")
          throw new TypeError('Invalid character in header field name: "' + b + '"');
        return b.toLowerCase();
      }
      function c(b) {
        return typeof b != "string" && (b = String(b)), b;
      }
      function d(b) {
        var C = {
          next: function() {
            var j = b.shift();
            return { done: j === void 0, value: j };
          }
        };
        return r.iterable && (C[Symbol.iterator] = function() {
          return C;
        }), C;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(C, j) {
          this.append(j, C);
        }, this) : Array.isArray(b) ? b.forEach(function(C) {
          if (C.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + C.length);
          this.append(C[0], C[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(C) {
          this.append(C, b[C]);
        }, this);
      }
      f.prototype.append = function(b, C) {
        b = a(b), C = c(C);
        var j = this.map[b];
        this.map[b] = j ? j + ", " + C : C;
      }, f.prototype.delete = function(b) {
        delete this.map[a(b)];
      }, f.prototype.get = function(b) {
        return b = a(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(a(b));
      }, f.prototype.set = function(b, C) {
        this.map[a(b)] = c(C);
      }, f.prototype.forEach = function(b, C) {
        for (var j in this.map)
          this.map.hasOwnProperty(j) && b.call(C, this.map[j], j, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(C, j) {
          b.push(j);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(C) {
          b.push(C);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(C, j) {
          b.push([j, C]);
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
        return new Promise(function(C, j) {
          b.onload = function() {
            C(b.result);
          }, b.onerror = function() {
            j(b.error);
          };
        });
      }
      function y(b) {
        var C = new FileReader(), j = w(C);
        return C.readAsArrayBuffer(b), j;
      }
      function v(b) {
        var C = new FileReader(), j = w(C), U = /charset=([A-Za-z0-9_-]+)/.exec(b.type), nt = U ? U[1] : "utf-8";
        return C.readAsText(b, nt), j;
      }
      function m(b) {
        for (var C = new Uint8Array(b), j = new Array(C.length), U = 0; U < C.length; U++)
          j[U] = String.fromCharCode(C[U]);
        return j.join("");
      }
      function $(b) {
        if (b.slice)
          return b.slice(0);
        var C = new Uint8Array(b.byteLength);
        return C.set(new Uint8Array(b)), C.buffer;
      }
      function H() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && s(b) ? (this._bodyArrayBuffer = $(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = $(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
          return this.text().then(B);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var O = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(b) {
        var C = b.toUpperCase();
        return O.indexOf(C) > -1 ? C : b;
      }
      function L(b, C) {
        if (!(this instanceof L))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        C = C || {};
        var j = C.body;
        if (b instanceof L) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, C.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !j && b._bodyInit != null && (j = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = C.credentials || this.credentials || "same-origin", (C.headers || !this.headers) && (this.headers = new f(C.headers)), this.method = k(C.method || this.method || "GET"), this.mode = C.mode || this.mode || null, this.signal = C.signal || this.signal || function() {
          if ("AbortController" in n) {
            var J = new AbortController();
            return J.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && j)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(j), (this.method === "GET" || this.method === "HEAD") && (C.cache === "no-store" || C.cache === "no-cache")) {
          var U = /([?&])_=[^&]*/;
          if (U.test(this.url))
            this.url = this.url.replace(U, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var nt = /\?/;
            this.url += (nt.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      L.prototype.clone = function() {
        return new L(this, { body: this._bodyInit });
      };
      function B(b) {
        var C = new FormData();
        return b.trim().split("&").forEach(function(j) {
          if (j) {
            var U = j.split("="), nt = U.shift().replace(/\+/g, " "), J = U.join("=").replace(/\+/g, " ");
            C.append(decodeURIComponent(nt), decodeURIComponent(J));
          }
        }), C;
      }
      function W(b) {
        var C = new f(), j = b.replace(/\r?\n[\t ]+/g, " ");
        return j.split("\r").map(function(U) {
          return U.indexOf(`
`) === 0 ? U.substr(1, U.length) : U;
        }).forEach(function(U) {
          var nt = U.split(":"), J = nt.shift().trim();
          if (J) {
            var Ft = nt.join(":").trim();
            try {
              C.append(J, Ft);
            } catch (Ht) {
              console.warn("Response " + Ht.message);
            }
          }
        }), C;
      }
      H.call(L.prototype);
      function at(b, C) {
        if (!(this instanceof at))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (C || (C = {}), this.type = "default", this.status = C.status === void 0 ? 200 : C.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = C.statusText === void 0 ? "" : "" + C.statusText, this.headers = new f(C.headers), this.url = C.url || "", this._initBody(b);
      }
      H.call(at.prototype), at.prototype.clone = function() {
        return new at(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, at.error = function() {
        var b = new at(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var ut = [301, 302, 303, 307, 308];
      at.redirect = function(b, C) {
        if (ut.indexOf(C) === -1)
          throw new RangeError("Invalid status code");
        return new at(null, { status: C, headers: { location: b } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(C, j) {
          this.message = C, this.name = j;
          var U = Error(C);
          this.stack = U.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function G(b, C) {
        return new Promise(function(j, U) {
          var nt = new L(b, C);
          if (nt.signal && nt.signal.aborted)
            return U(new e.DOMException("Aborted", "AbortError"));
          var J = new XMLHttpRequest();
          function Ft() {
            J.abort();
          }
          J.onload = function() {
            var T = {
              statusText: J.statusText,
              headers: W(J.getAllResponseHeaders() || "")
            };
            nt.url.indexOf("file://") === 0 && (J.status < 200 || J.status > 599) ? T.status = 200 : T.status = J.status, T.url = "responseURL" in J ? J.responseURL : T.headers.get("X-Request-URL");
            var _ = "response" in J ? J.response : J.responseText;
            setTimeout(function() {
              j(new at(_, T));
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
          function Ht(T) {
            try {
              return T === "" && n.location.href ? n.location.href : T;
            } catch {
              return T;
            }
          }
          if (J.open(nt.method, Ht(nt.url), !0), nt.credentials === "include" ? J.withCredentials = !0 : nt.credentials === "omit" && (J.withCredentials = !1), "responseType" in J && (r.blob ? J.responseType = "blob" : r.arrayBuffer && (J.responseType = "arraybuffer")), C && typeof C.headers == "object" && !(C.headers instanceof f || n.Headers && C.headers instanceof n.Headers)) {
            var Rt = [];
            Object.getOwnPropertyNames(C.headers).forEach(function(T) {
              Rt.push(a(T)), J.setRequestHeader(T, c(C.headers[T]));
            }), nt.headers.forEach(function(T, _) {
              Rt.indexOf(_) === -1 && J.setRequestHeader(_, T);
            });
          } else
            nt.headers.forEach(function(T, _) {
              J.setRequestHeader(_, T);
            });
          nt.signal && (nt.signal.addEventListener("abort", Ft), J.onreadystatechange = function() {
            J.readyState === 4 && nt.signal.removeEventListener("abort", Ft);
          }), J.send(typeof nt._bodyInit > "u" ? null : nt._bodyInit);
        });
      }
      return G.polyfill = !0, n.fetch || (n.fetch = G, n.Headers = f, n.Request = L, n.Response = at), e.Headers = f, e.Request = L, e.Response = at, e.fetch = G, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : fr);
})();
const m2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function b2(t, e) {
  const n = {};
  return Object.assign(n, m2, e), await fetch(t, n);
}
function x2(t) {
  let e = b2, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function S2(...t) {
  const { fetchLib: e, middlewares: n } = x2(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: e,
        ...i
      })) ?? i);
    let a = await e(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var wa;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(wa || (wa = {}));
var mi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(mi || (mi = {}));
var Zp;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Zp || (Zp = {}));
const v2 = "https://api.mainnet.hiro.so", k2 = "https://api.testnet.hiro.so", A2 = "http://localhost:3999", E2 = ["mainnet", "testnet", "devnet", "mocknet"];
let ma = class {
  constructor(e) {
    this.version = mi.Mainnet, this.chainId = wa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === mi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? S2();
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
ma.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new qd();
    case "testnet":
      return new $2();
    case "devnet":
      return new I2();
    case "mocknet":
      return new tw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${E2.join(", ")}`);
  }
};
ma.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : ma.fromName(t);
let qd = class extends ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? v2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = mi.Mainnet, this.chainId = wa.Mainnet;
  }
}, $2 = class extends ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? k2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = mi.Testnet, this.chainId = wa.Testnet;
  }
}, tw = class extends ma {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? A2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = mi.Testnet, this.chainId = wa.Testnet;
  }
};
const I2 = tw, ew = "xtrata.wallet.bridge.v1", L2 = (t) => typeof t == "object" && t !== null && t.protocol === ew, C2 = (t) => L2(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", T2 = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class Ja extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const Jp = 12e4;
class B2 {
  constructor(e) {
    Za(this, "pending", /* @__PURE__ */ new Map());
    Za(this, "listenTarget");
    Za(this, "closed", !1);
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
    Za(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !C2(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new Ja("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new Ja("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Ja("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = T2(), o = { protocol: ew, kind: "request", id: s, method: e, params: n };
    return new Promise((i, a) => {
      const c = setTimeout(() => {
        this.pending.delete(s), a(
          new Ja(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? Jp}ms.`
          )
        );
      }, this.options.timeoutMs ?? Jp);
      this.pending.set(s, { resolve: i, reject: a, timer: c }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new Ja("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const _2 = ["SP", "SM"], M2 = ["ST", "SN"], N2 = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return _2.includes(n) ? "mainnet" : M2.includes(n) ? "testnet" : null;
}, P2 = () => {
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
}, H2 = () => typeof window > "u" || !window.localStorage ? P2() : window.localStorage, Qu = "xtrata.v15.1.wallet.session", Qp = "mainnet", Ol = { isConnected: !1 }, U2 = (t) => t.address ? N2(t.address) ?? t.network : t.network, nw = (t) => !t.isConnected || !t.address ? { ...Ol } : U2(t) !== Qp ? { ...Ol } : {
  isConnected: !0,
  address: t.address,
  network: Qp,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, O2 = (t) => {
  if (!t)
    return { ...Ol };
  try {
    const e = JSON.parse(t);
    return nw(e);
  } catch {
    return { ...Ol };
  }
}, D2 = (t) => {
  const e = nw(t);
  return JSON.stringify(e);
}, F2 = (t) => {
  const e = H2();
  return {
    load: () => O2(e.getItem(Qu)),
    save: (n) => {
      e.setItem(Qu, D2(n));
    },
    clear: () => {
      e.removeItem(Qu);
    }
  };
}, j2 = "https://browser.blockstack.org/auth", R2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, rw = ["store_write"], z2 = "blockstack-session", V2 = {
  logLevel: "debug"
}, Ni = {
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
Object.freeze(Ni);
class Pa extends Error {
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
class G2 extends Pa {
  constructor(e, n = "") {
    super({ code: Ni.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class t0 extends Pa {
  constructor(e = "") {
    super({ code: Ni.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class Vc extends Pa {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: Ni.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class e0 extends Pa {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: Ni.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class Wd extends Pa {
  constructor(e) {
    super({ code: Ni.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class sw extends Pa {
  constructor(e) {
    super({ code: Ni.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const n0 = ["debug", "info", "warn", "error", "none"], Zd = {};
for (let t = 0; t < n0.length; t++) {
  const e = n0[t];
  Zd[e] = t;
}
class ca {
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
    return Zd[V2.logLevel] <= Zd[e];
  }
}
function X2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function K2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function td(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Y2() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function q2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function W2(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function sh(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = q2(), s) {
      const o = s[t];
      if (o)
        return o;
    }
  } catch (o) {
    ca.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = W2(s, t.toString(), n);
    throw ca.error(o), new Error(o);
  }
  if (r)
    return {};
}
function Yo(t, e) {
  return oh(or(t), e);
}
function or(t) {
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
  if (Sr(t, Uint8Array))
    return BigInt(`0x${Qt(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function Z2(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function r0(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Bc(t, e = 8) {
  return (typeof t == "bigint" ? t : or(t)).toString(16).padStart(e * 2, "0");
}
function gu(t) {
  return parseInt(t, 16);
}
function oh(t, e = 16) {
  const n = Bc(t, e);
  return Pe(n);
}
function J2(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function Q2(t, e) {
  return t & BigInt(1) << e;
}
function Jd(t) {
  return tx(BigInt(`0x${Qt(t)}`), BigInt(t.byteLength * 8));
}
function tx(t, e) {
  return Q2(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const ex = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Qt(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += ex[n];
  return e;
}
function Pe(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = Z2(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function Pi(t) {
  return new TextEncoder().encode(t);
}
function _c(t) {
  return new TextDecoder().decode(t);
}
function nx(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function rx(t) {
  return String.fromCharCode.apply(null, t);
}
function sx(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function s0(t) {
  if (t.some(sx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function $s(...t) {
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
function An(t) {
  return $s(...t.map((e) => typeof e == "number" ? s0([e]) : e instanceof Array ? s0(e) : e));
}
function Sr(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const ow = "https://api.mainnet.hiro.so", iw = "https://api.testnet.hiro.so", aw = "http://localhost:3999", ox = "https://hub.blockstack.org", ix = 33, ed = 32;
function ax(t) {
  if (t.length < ed * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + ed * 2), r = t.slice(2 + ed * 2);
  return {
    recoveryId: gu(e),
    r: n,
    s: r
  };
}
function ih(t) {
  const e = typeof t == "string" ? Pe(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function cx(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function lx(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function ux(t, e) {
  return t[e];
}
function dx(t, e, n = 0) {
  return t[n] = e, t;
}
function fx(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function bi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const hx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function px(t, e) {
  const n = {};
  return Object.assign(n, hx, e), await fetch(t, n);
}
function gx(t) {
  let e = px, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function yx(...t) {
  const { fetchLib: e, middlewares: n } = gx(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: e,
        ...i
      })) ?? i);
    let a = await e(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class cw {
  constructor(e = rw.slice(), n = ((a) => (a = sh("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = j2) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Qd(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function wx(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function lw(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function mx(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Qd(t.outputLen), Qd(t.blockLen);
}
function bx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function xx(t, e) {
  lw(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ci = {
  number: Qd,
  bool: wx,
  bytes: lw,
  hash: mx,
  exists: bx,
  output: xx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const nd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), hs = (t, e) => t << 32 - e | t >>> e, Sx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Sx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function vx(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function ah(t) {
  if (typeof t == "string" && (t = vx(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let uw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Hi(t) {
  const e = (r) => t().update(ah(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let dw = class extends uw {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ci.hash(e);
    const r = ah(n);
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
    return ci.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    ci.exists(this), ci.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const yu = (t, e, n) => new dw(t, e).update(n).digest();
yu.create = (t, e) => new dw(t, e);
function kx(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let ch = class extends uw {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = nd(this.buffer);
  }
  update(e) {
    ci.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = ah(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = nd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ci.exists(this), ci.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    kx(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = nd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const Ax = (t, e, n) => t & e ^ ~t & n, Ex = (t, e, n) => t & e ^ t & n ^ e & n, $x = new Uint32Array([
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
]), po = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), go = new Uint32Array(64);
let fw = class extends ch {
  constructor() {
    super(64, 32, 8, !1), this.A = po[0] | 0, this.B = po[1] | 0, this.C = po[2] | 0, this.D = po[3] | 0, this.E = po[4] | 0, this.F = po[5] | 0, this.G = po[6] | 0, this.H = po[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      go[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = go[u - 15], y = go[u - 2], v = hs(w, 7) ^ hs(w, 18) ^ w >>> 3, m = hs(y, 17) ^ hs(y, 19) ^ y >>> 10;
      go[u] = m + go[u - 7] + v + go[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = hs(a, 6) ^ hs(a, 11) ^ hs(a, 25), y = f + w + Ax(a, c, d) + $x[u] + go[u] | 0, m = (hs(r, 2) ^ hs(r, 13) ^ hs(r, 22)) + Ex(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    go.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Ix = class extends fw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ba = Hi(() => new fw());
Hi(() => new Ix());
const Lx = {}, hw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Lx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Me = BigInt(0), cn = BigInt(1), zo = BigInt(2), uc = BigInt(3), o0 = BigInt(8), qe = Object.freeze({
  a: Me,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: cn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), i0 = (t, e) => (t + e / zo) / e, Gc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = qe, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -cn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = i0(o * t, e), c = i0(-r * t, e);
    let d = Lt(t - a * n - c * s, e), f = Lt(-a * r - c * o, e);
    const u = d > i, w = f > i;
    if (u && (d = e - d), w && (f = e - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: w, k2: f };
  }
}, is = 32, xi = 32, pw = 32, Dl = is + 1, Fl = 2 * is + 1;
function a0(t) {
  const { a: e, b: n } = qe, r = Lt(t * t), s = Lt(r * t);
  return Lt(s + e * t + n);
}
const Xc = qe.a === Me;
class lh extends Error {
  constructor(e) {
    super(e);
  }
}
function c0(t) {
  if (!(t instanceof Re))
    throw new TypeError("JacobianPoint expected");
}
class Re {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof ke))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(ke.ZERO) ? Re.ZERO : new Re(e.x, e.y, cn);
  }
  static toAffineBatch(e) {
    const n = Mx(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return Re.toAffineBatch(e).map(Re.fromAffine);
  }
  equals(e) {
    c0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = e, c = Lt(s * s), d = Lt(a * a), f = Lt(n * d), u = Lt(o * c), w = Lt(Lt(r * a) * d), y = Lt(Lt(i * s) * c);
    return f === u && w === y;
  }
  negate() {
    return new Re(this.x, Lt(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = Lt(e * e), o = Lt(n * n), i = Lt(o * o), a = e + o, c = Lt(zo * (Lt(a * a) - s - i)), d = Lt(uc * s), f = Lt(d * d), u = Lt(f - zo * c), w = Lt(d * (c - u) - o0 * i), y = Lt(zo * n * r);
    return new Re(u, w, y);
  }
  add(e) {
    c0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = e;
    if (o === Me || i === Me)
      return this;
    if (n === Me || r === Me)
      return e;
    const c = Lt(s * s), d = Lt(a * a), f = Lt(n * d), u = Lt(o * c), w = Lt(Lt(r * a) * d), y = Lt(Lt(i * s) * c), v = Lt(u - f), m = Lt(y - w);
    if (v === Me)
      return m === Me ? this.double() : Re.ZERO;
    const $ = Lt(v * v), H = Lt(v * $), O = Lt(f * $), k = Lt(m * m - H - zo * O), L = Lt(m * (O - k) - w * H), B = Lt(s * a * v);
    return new Re(k, L, B);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Re.ZERO;
    if (typeof e == "bigint" && e === Me)
      return n;
    let r = d0(e);
    if (r === cn)
      return this;
    if (!Xc) {
      let u = n, w = this;
      for (; r > Me; )
        r & cn && (u = u.add(w)), w = w.double(), r >>= cn;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = Gc.splitScalar(r), c = n, d = n, f = this;
    for (; o > Me || a > Me; )
      o & cn && (c = c.add(f)), a & cn && (d = d.add(f)), f = f.double(), o >>= cn, a >>= cn;
    return s && (c = c.negate()), i && (d = d.negate()), d = new Re(Lt(d.x * Gc.beta), d.y, d.z), c.add(d);
  }
  precomputeWindow(e) {
    const n = Xc ? 128 / e + 1 : 256 / e + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let a = 1; a < 2 ** (e - 1); a++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(e, n) {
    !n && this.equals(Re.BASE) && (n = ke.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && tf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Re.normalizeZ(s), tf.set(n, s)));
    let o = Re.ZERO, i = Re.BASE;
    const a = 1 + (Xc ? 128 / r : 256 / r), c = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, u = BigInt(r);
    for (let w = 0; w < a; w++) {
      const y = w * c;
      let v = Number(e & d);
      e >>= u, v > c && (v -= f, e += cn);
      const m = y, $ = y + Math.abs(v) - 1, H = w % 2 !== 0, O = v < 0;
      v === 0 ? i = i.add(Kc(H, s[m])) : o = o.add(Kc(O, s[$]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = d0(e), s, o;
    if (Xc) {
      const { k1neg: i, k1: a, k2neg: c, k2: d } = Gc.splitScalar(r);
      let { p: f, f: u } = this.wNAF(a, n), { p: w, f: y } = this.wNAF(d, n);
      f = Kc(i, f), w = Kc(c, w), w = new Re(Lt(w.x * Gc.beta), w.y, w.z), s = f.add(w), o = u.add(y);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return Re.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Re.ZERO);
    e == null && (e = o ? o0 : Ha(s));
    const i = e, a = Lt(i * i), c = Lt(a * i), d = Lt(n * a), f = Lt(r * c), u = Lt(s * i);
    if (o)
      return ke.ZERO;
    if (u !== cn)
      throw new Error("invZ was invalid");
    return new ke(d, f);
  }
}
Re.BASE = new Re(qe.Gx, qe.Gy, cn);
Re.ZERO = new Re(Me, cn, Me);
function Kc(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const tf = /* @__PURE__ */ new WeakMap();
class ke {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, tf.delete(this);
  }
  hasEvenY() {
    return this.y % zo === Me;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Mr(n ? e : e.subarray(1));
    if (!Ll(r))
      throw new Error("Point is not on curve");
    const s = a0(r);
    let o = _x(s);
    const i = (o & cn) === cn;
    n ? i && (o = Lt(-o)) : (e[0] & 1) === 1 !== i && (o = Lt(-o));
    const a = new ke(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(e) {
    const n = Mr(e.subarray(1, is + 1)), r = Mr(e.subarray(is + 1, is * 2 + 1)), s = new ke(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Is(e), r = n.length, s = n[0];
    if (r === is)
      return this.fromCompressedHex(n);
    if (r === Dl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Fl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Dl} compressed bytes or ${Fl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return ke.BASE.multiply(Si(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = ww(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = uh(Is(e)), { n: a } = qe, c = r === 2 || r === 3 ? s + a : s, d = Ha(c, a), f = Lt(-i * d, a), u = Lt(o * d, a), w = r & 1 ? "03" : "02", y = ke.fromHex(w + Vo(c)), v = ke.BASE.multiplyAndAddUnsafe(y, f, u);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(e = !1) {
    return Go(this.toHex(e));
  }
  toHex(e = !1) {
    const n = Vo(this.x);
    return e ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Vo(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const e = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!Ll(n) || !Ll(r))
      throw new Error(e);
    const s = Lt(r * r), o = a0(n);
    if (Lt(s - o) !== Me)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new ke(this.x, Lt(-this.y));
  }
  double() {
    return Re.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Re.fromAffine(this).add(Re.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Re.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = Re.fromAffine(this), o = n === Me || n === cn || this !== ke.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Re.fromAffine(e).multiplyUnsafe(r), a = o.add(i);
    return a.equals(Re.ZERO) ? void 0 : a.toAffine();
  }
}
ke.BASE = new ke(qe.Gx, qe.Gy);
ke.ZERO = new ke(Me, Me);
function l0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function u0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${xa(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Mr(n), left: t.subarray(e + 2) };
}
function Cx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${xa(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = u0(t.subarray(2)), { data: r, left: s } = u0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${xa(s)}`);
  return { r: e, s: r };
}
class _r {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? xa(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new _r(jl(s.slice(0, 64)), jl(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Cx(n ? e : Go(e));
    return new _r(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!va(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!va(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = qe.n >> cn;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new _r(this.r, Lt(-this.s, qe.n)) : this;
  }
  toDERRawBytes() {
    return Go(this.toDERHex());
  }
  toDERHex() {
    const e = l0(Qa(this.s)), n = l0(Qa(this.r)), r = e.length / 2, s = n.length / 2, o = Qa(r), i = Qa(s);
    return `30${Qa(s + r + 4)}02${i}${n}02${o}${e}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Go(this.toCompactHex());
  }
  toCompactHex() {
    return Vo(this.r) + Vo(this.s);
  }
}
function Fo(...t) {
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
const Tx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function xa(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += Tx[t[n]];
  return e;
}
const Bx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Vo(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Me <= t && t < Bx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function Sa(t) {
  const e = Go(Vo(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function Qa(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function jl(t) {
  if (typeof t != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof t);
  return BigInt(`0x${t}`);
}
function Go(t) {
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
function Mr(t) {
  return jl(xa(t));
}
function Is(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Go(t);
}
function d0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && va(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Lt(t, e = qe.P) {
  const n = t % e;
  return n >= Me ? n : e + n;
}
function jr(t, e) {
  const { P: n } = qe;
  let r = t;
  for (; e-- > Me; )
    r *= r, r %= n;
  return r;
}
function _x(t) {
  const { P: e } = qe, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), c = t * t * t % e, d = c * c * t % e, f = jr(d, uc) * d % e, u = jr(f, uc) * d % e, w = jr(u, zo) * c % e, y = jr(w, r) * w % e, v = jr(y, s) * y % e, m = jr(v, i) * v % e, $ = jr(m, a) * m % e, H = jr($, i) * v % e, O = jr(H, uc) * d % e, k = jr(O, o) * y % e, L = jr(k, n) * c % e, B = jr(L, zo);
  if (B * B % e !== t)
    throw new Error("Cannot find square root");
  return B;
}
function Ha(t, e = qe.P) {
  if (t === Me || e <= Me)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = Lt(t, e), r = e, s = Me, o = cn;
  for (; n !== Me; ) {
    const a = r / n, c = r % n, d = s - o * a;
    r = n, n = c, s = o, o = d;
  }
  if (r !== cn)
    throw new Error("invert: does not exist");
  return Lt(s, e);
}
function Mx(t, e = qe.P) {
  const n = new Array(t.length), r = t.reduce((o, i, a) => i === Me ? o : (n[a] = o, Lt(o * i, e)), cn), s = Ha(r, e);
  return t.reduceRight((o, i, a) => i === Me ? o : (n[a] = Lt(o * n[a], e), Lt(o * i, e)), s), n;
}
function Nx(t) {
  const e = t.length * 8 - xi * 8, n = Mr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function uh(t, e = !1) {
  const n = Nx(t);
  if (e)
    return n;
  const { n: r } = qe;
  return n >= r ? n - r : n;
}
let ga, dc;
class gw {
  constructor(e, n) {
    if (this.hashLen = e, this.qByteLen = n, typeof e != "number" || e < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(e).fill(1), this.k = new Uint8Array(e).fill(0), this.counter = 0;
  }
  hmac(...e) {
    return Sn.hmacSha256(this.k, ...e);
  }
  hmacSync(...e) {
    return dc(this.k, ...e);
  }
  checkSync() {
    if (typeof dc != "function")
      throw new lh("hmacSha256Sync needs to be set");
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
    return Fo(...n);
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
    return Fo(...n);
  }
}
function va(t) {
  return Me < t && t < qe.n;
}
function Ll(t) {
  return Me < t && t < qe.P;
}
function yw(t, e, n, r = !0) {
  const { n: s } = qe, o = uh(t, !0);
  if (!va(o))
    return;
  const i = Ha(o, s), a = ke.BASE.multiply(o), c = Lt(a.x, s);
  if (c === Me)
    return;
  const d = Lt(i * Lt(e + n * c, s), s);
  if (d === Me)
    return;
  let f = new _r(c, d), u = (a.x === f.r ? 0 : 2) | Number(a.y & cn);
  return r && f.hasHighS() && (f = f.normalizeS(), u ^= 1), { sig: f, recovery: u };
}
function Si(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * xi)
      throw new Error("Expected 32 bytes of private key");
    e = jl(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== xi)
      throw new Error("Expected 32 bytes of private key");
    e = Mr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!va(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function dh(t) {
  return t instanceof ke ? (t.assertValidity(), t) : ke.fromHex(t);
}
function ww(t) {
  if (t instanceof _r)
    return t.assertValidity(), t;
  try {
    return _r.fromDER(t);
  } catch {
    return _r.fromCompact(t);
  }
}
function Mc(t, e = !1) {
  return ke.fromPrivateKey(t).toRawBytes(e);
}
function Px(t, e, n, r = !1) {
  return ke.fromSignature(t, e, n).toRawBytes(r);
}
function f0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Dl || r === Fl : n ? r === Dl * 2 || r === Fl * 2 : t instanceof ke;
}
function fh(t, e, n = !1) {
  if (f0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!f0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = dh(e);
  return r.assertValidity(), r.multiply(Si(t)).toRawBytes(n);
}
function mw(t) {
  const e = t.length > is ? t.slice(0, is) : t;
  return Mr(e);
}
function Hx(t) {
  const e = mw(t), n = Lt(e, qe.n);
  return bw(n < Me ? e : n);
}
function bw(t) {
  return Sa(t);
}
function xw(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Is(t), s = Si(e), o = [bw(s), Hx(r)];
  if (n != null) {
    n === !0 && (n = Sn.randomBytes(is));
    const c = Is(n);
    if (c.length !== is)
      throw new Error(`sign: Expected ${is} bytes of extra data`);
    o.push(c);
  }
  const i = Fo(...o), a = mw(r);
  return { seed: i, m: a, d: s };
}
function Sw(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Ux(t, e, n = {}) {
  const { seed: r, m: s, d: o } = xw(t, e, n.extraEntropy), i = new gw(pw, xi);
  await i.reseed(r);
  let a;
  for (; !(a = yw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Sw(a, n);
}
function wu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = xw(t, e, n.extraEntropy), i = new gw(pw, xi);
  i.reseedSync(r);
  let a;
  for (; !(a = yw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Sw(a, n);
}
const Ox = { strict: !0 };
function Dx(t, e, n, r = Ox) {
  let s;
  try {
    s = ww(t), e = Is(e);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = uh(e);
  let c;
  try {
    c = dh(n);
  } catch {
    return !1;
  }
  const { n: d } = qe, f = Ha(i, d), u = Lt(a * f, d), w = Lt(o * f, d), y = ke.BASE.multiplyAndAddUnsafe(c, u, w);
  return y ? Lt(y.x, d) === o : !1;
}
function Rl(t) {
  return Lt(Mr(t), qe.n);
}
class ka {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Is(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Mr(n.subarray(0, 32)), s = Mr(n.subarray(32, 64));
    return new ka(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Ll(e) || !va(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Vo(this.r) + Vo(this.s);
  }
  toRawBytes() {
    return Go(this.toHex());
  }
}
function Fx(t) {
  return ke.fromPrivateKey(t).toRawX();
}
class vw {
  constructor(e, n, r = Sn.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Is(e);
    const { x: s, scalar: o } = this.getScalar(Si(n));
    if (this.px = s, this.d = o, this.rand = Is(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = ke.fromPrivateKey(e), r = n.hasEvenY() ? e : qe.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return Sa(e ^ Mr(n));
  }
  finalizeNonce(e) {
    const n = Lt(Mr(e), qe.n);
    if (n === Me)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new ka(e.x, Lt(n + r * s, qe.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = Sn.taggedHash, i = this.initNonce(n, await o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(await o(Do.nonce, i, r, e)), f = Rl(await o(Do.challenge, c, r, e)), u = this.finalizeSig(a, d, f, n);
    return await Ew(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = Sn.taggedHashSync, i = this.initNonce(n, o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(o(Do.nonce, i, r, e)), f = Rl(o(Do.challenge, c, r, e)), u = this.finalizeSig(a, d, f, n);
    return $w(u, e, r) || this.error(), u;
  }
}
async function jx(t, e, n) {
  return new vw(t, e, n).calc();
}
function Rx(t, e, n) {
  return new vw(t, e, n).calcSync();
}
function kw(t, e, n) {
  const r = t instanceof ka, s = r ? t : ka.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Is(e),
    P: dh(n)
  };
}
function Aw(t, e, n, r) {
  const s = ke.BASE.multiplyAndAddUnsafe(e, Si(n), Lt(-r, qe.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function Ew(t, e, n) {
  try {
    const { r, s, m: o, P: i } = kw(t, e, n), a = Rl(await Sn.taggedHash(Do.challenge, Sa(r), i.toRawX(), o));
    return Aw(r, i, s, a);
  } catch {
    return !1;
  }
}
function $w(t, e, n) {
  try {
    const { r, s, m: o, P: i } = kw(t, e, n), a = Rl(Sn.taggedHashSync(Do.challenge, Sa(r), i.toRawX(), o));
    return Aw(r, i, s, a);
  } catch (r) {
    if (r instanceof lh)
      throw r;
    return !1;
  }
}
const zx = {
  Signature: ka,
  getPublicKey: Fx,
  sign: jx,
  verify: Ew,
  signSync: Rx,
  verifySync: $w
};
ke.BASE._setWindowSize(8);
const kr = {
  node: hw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Do = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Yc = {}, Sn = {
  bytesToHex: xa,
  hexToBytes: Go,
  concatBytes: Fo,
  mod: Lt,
  invert: Ha,
  isValidPrivateKey(t) {
    try {
      return Si(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Sa,
  _normalizePrivateKey: Si,
  hashToPrivateKey: (t) => {
    t = Is(t);
    const e = xi + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Lt(Mr(t), qe.n - cn) + cn;
    return Sa(n);
  },
  randomBytes: (t = 32) => {
    if (kr.web)
      return kr.web.getRandomValues(new Uint8Array(t));
    if (kr.node) {
      const { randomBytes: e } = kr.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Sn.hashToPrivateKey(Sn.randomBytes(xi + 8)),
  precompute(t = 8, e = ke.BASE) {
    const n = e === ke.BASE ? e : new ke(e.x, e.y);
    return n._setWindowSize(t), n.multiply(uc), n;
  },
  sha256: async (...t) => {
    if (kr.web) {
      const e = await kr.web.subtle.digest("SHA-256", Fo(...t));
      return new Uint8Array(e);
    } else if (kr.node) {
      const { createHash: e } = kr.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (kr.web) {
      const n = await kr.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Fo(...e), s = await kr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (kr.node) {
      const { createHmac: n } = kr.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = Yc[t];
    if (n === void 0) {
      const r = await Sn.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Yc[t] = n;
    }
    return Sn.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof ga != "function")
      throw new lh("sha256Sync is undefined, you need to set it");
    let n = Yc[t];
    if (n === void 0) {
      const r = ga(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Yc[t] = n;
    }
    return ga(n, ...e);
  },
  _JacobianPoint: Re
};
Object.defineProperties(Sn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ga;
    },
    set(t) {
      ga || (ga = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return dc;
    },
    set(t) {
      dc || (dc = t);
    }
  }
});
const Vx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: qe,
  Point: ke,
  Signature: _r,
  getPublicKey: Mc,
  getSharedSecret: fh,
  recoverPublicKey: Px,
  schnorr: zx,
  sign: Ux,
  signSync: wu,
  utils: Sn,
  verify: Dx
}, Symbol.toStringTag, { value: "Module" }));
var Nc = {};
Nc.byteLength = qx;
var Gx = Nc.toByteArray = Zx, Xx = Nc.fromByteArray = tS, xs = [], zr = [], Kx = typeof Uint8Array < "u" ? Uint8Array : Array, rd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var ta = 0, Yx = rd.length; ta < Yx; ++ta)
  xs[ta] = rd[ta], zr[rd.charCodeAt(ta)] = ta;
zr[45] = 62;
zr[95] = 63;
function Iw(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function qx(t) {
  var e = Iw(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function Wx(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function Zx(t) {
  var e, n = Iw(t), r = n[0], s = n[1], o = new Kx(Wx(t, r, s)), i = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    e = zr[t.charCodeAt(c)] << 18 | zr[t.charCodeAt(c + 1)] << 12 | zr[t.charCodeAt(c + 2)] << 6 | zr[t.charCodeAt(c + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = zr[t.charCodeAt(c)] << 2 | zr[t.charCodeAt(c + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = zr[t.charCodeAt(c)] << 10 | zr[t.charCodeAt(c + 1)] << 4 | zr[t.charCodeAt(c + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function Jx(t) {
  return xs[t >> 18 & 63] + xs[t >> 12 & 63] + xs[t >> 6 & 63] + xs[t & 63];
}
function Qx(t, e, n) {
  for (var r, s = [], o = e; o < n; o += 3)
    r = (t[o] << 16 & 16711680) + (t[o + 1] << 8 & 65280) + (t[o + 2] & 255), s.push(Jx(r));
  return s.join("");
}
function tS(t) {
  for (var e, n = t.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Qx(t, i, i + o > a ? a : i + o));
  return r === 1 ? (e = t[n - 1], s.push(
    xs[e >> 2] + xs[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    xs[e >> 10] + xs[e >> 4 & 63] + xs[e << 2 & 63] + "="
  )), s.join("");
}
function eS() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const nS = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function rS() {
  if (eS())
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
    throw new Error(nS);
  }
}
class sS {
  constructor(e, n) {
    this.createCipher = e, this.createDecipher = n;
  }
  async encrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createCipher(e, n, r), i = new Uint8Array($s(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(e, n, r, s) {
    if (e !== "aes-128-cbc" && e !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const o = this.createDecipher(e, n, r), i = new Uint8Array($s(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class oS {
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
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), c = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
  async decrypt(e, n, r, s) {
    let o, i;
    if (e === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (e === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${e}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), c = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
}
async function Lw() {
  const t = await rS();
  return t.name === "subtleCrypto" ? new oS(t.lib) : new sS(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function iS(t) {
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
  var i = t.length, a = t.charAt(0), c = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(y) {
    if (y instanceof Uint8Array || (ArrayBuffer.isView(y) ? y = new Uint8Array(y.buffer, y.byteOffset, y.byteLength) : Array.isArray(y) && (y = Uint8Array.from(y))), !(y instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (y.length === 0)
      return "";
    for (var v = 0, m = 0, $ = 0, H = y.length; $ !== H && y[$] === 0; )
      $++, v++;
    for (var O = (H - $) * d + 1 >>> 0, k = new Uint8Array(O); $ !== H; ) {
      for (var L = y[$], B = 0, W = O - 1; (L !== 0 || B < m) && W !== -1; W--, B++)
        L += 256 * k[W] >>> 0, k[W] = L % i >>> 0, L = L / i >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      m = B, $++;
    }
    for (var at = O - m; at !== O && k[at] === 0; )
      at++;
    for (var ut = a.repeat(v); at < O; ++at)
      ut += t.charAt(k[at]);
    return ut;
  }
  function u(y) {
    if (typeof y != "string")
      throw new TypeError("Expected String");
    if (y.length === 0)
      return new Uint8Array();
    for (var v = 0, m = 0, $ = 0; y[v] === a; )
      m++, v++;
    for (var H = (y.length - v) * c + 1 >>> 0, O = new Uint8Array(H); y[v]; ) {
      var k = y.charCodeAt(v);
      if (k > 255)
        return;
      var L = e[k];
      if (L === 255)
        return;
      for (var B = 0, W = H - 1; (L !== 0 || B < $) && W !== -1; W--, B++)
        L += i * O[W] >>> 0, O[W] = L % 256 >>> 0, L = L / 256 >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      $ = B, v++;
    }
    for (var at = H - $; at !== H && O[at] === 0; )
      at++;
    for (var ut = new Uint8Array(m + (H - at)), G = m; at !== H; )
      ut[G++] = O[at++];
    return ut;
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
var Cw = iS;
const aS = Cw, cS = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var lS = aS(cS);
const uS = /* @__PURE__ */ Jy(lS), dS = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Tw = Uint8Array.from({ length: 16 }, (t, e) => e), fS = Tw.map((t) => (9 * t + 5) % 16);
let hh = [Tw], ph = [fS];
for (let t = 0; t < 4; t++)
  for (let e of [hh, ph])
    e.push(e[t].map((n) => dS[n]));
const Bw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), hS = hh.map((t, e) => t.map((n) => Bw[e][n])), pS = ph.map((t, e) => t.map((n) => Bw[e][n])), gS = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), yS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), qc = (t, e) => t << e | t >>> 32 - e;
function h0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const Wc = new Uint32Array(16);
let wS = class extends ch {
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
      Wc[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = gS[y], $ = yS[y], H = hh[y], O = ph[y], k = hS[y], L = pS[y];
      for (let B = 0; B < 16; B++) {
        const W = qc(r + h0(y, o, a, d) + Wc[H[B]] + m, k[B]) + u | 0;
        r = u, u = d, d = qc(a, 10) | 0, a = o, o = W;
      }
      for (let B = 0; B < 16; B++) {
        const W = qc(s + h0(v, i, c, f) + Wc[O[B]] + $, L[B]) + w | 0;
        s = w, w = f, f = qc(c, 10) | 0, c = i, i = W;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Wc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const mS = Hi(() => new wS());
function bS(t) {
  return mS(t);
}
const Zc = BigInt(2 ** 32 - 1), ef = BigInt(32);
function _w(t, e = !1) {
  return e ? { h: Number(t & Zc), l: Number(t >> ef & Zc) } : { h: Number(t >> ef & Zc) | 0, l: Number(t & Zc) | 0 };
}
function xS(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = _w(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const SS = (t, e) => BigInt(t >>> 0) << ef | BigInt(e >>> 0), vS = (t, e, n) => t >>> n, kS = (t, e, n) => t << 32 - n | e >>> n, AS = (t, e, n) => t >>> n | e << 32 - n, ES = (t, e, n) => t << 32 - n | e >>> n, $S = (t, e, n) => t << 64 - n | e >>> n - 32, IS = (t, e, n) => t >>> n - 32 | e << 64 - n, LS = (t, e) => e, CS = (t, e) => t, TS = (t, e, n) => t << n | e >>> 32 - n, BS = (t, e, n) => e << n | t >>> 32 - n, _S = (t, e, n) => e << n - 32 | t >>> 64 - n, MS = (t, e, n) => t << n - 32 | e >>> 64 - n;
function NS(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const PS = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), HS = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, US = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), OS = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, DS = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), FS = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ge = {
  fromBig: _w,
  split: xS,
  toBig: SS,
  shrSH: vS,
  shrSL: kS,
  rotrSH: AS,
  rotrSL: ES,
  rotrBH: $S,
  rotrBL: IS,
  rotr32H: LS,
  rotr32L: CS,
  rotlSH: TS,
  rotlSL: BS,
  rotlBH: _S,
  rotlBL: MS,
  add: NS,
  add3L: PS,
  add3H: HS,
  add4L: US,
  add4H: OS,
  add5H: FS,
  add5L: DS
}, [jS, RS] = ge.split([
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
].map((t) => BigInt(t))), yo = new Uint32Array(80), wo = new Uint32Array(80);
let mu = class extends ch {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      yo[k] = e.getUint32(n), wo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = yo[k - 15] | 0, B = wo[k - 15] | 0, W = ge.rotrSH(L, B, 1) ^ ge.rotrSH(L, B, 8) ^ ge.shrSH(L, B, 7), at = ge.rotrSL(L, B, 1) ^ ge.rotrSL(L, B, 8) ^ ge.shrSL(L, B, 7), ut = yo[k - 2] | 0, G = wo[k - 2] | 0, b = ge.rotrSH(ut, G, 19) ^ ge.rotrBH(ut, G, 61) ^ ge.shrSH(ut, G, 6), C = ge.rotrSL(ut, G, 19) ^ ge.rotrBL(ut, G, 61) ^ ge.shrSL(ut, G, 6), j = ge.add4L(at, C, wo[k - 7], wo[k - 16]), U = ge.add4H(j, W, b, yo[k - 7], yo[k - 16]);
      yo[k] = U | 0, wo[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = ge.rotrSH(u, w, 14) ^ ge.rotrSH(u, w, 18) ^ ge.rotrBH(u, w, 41), B = ge.rotrSL(u, w, 14) ^ ge.rotrSL(u, w, 18) ^ ge.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = ge.add5L(O, B, at, RS[k], wo[k]), G = ge.add5H(ut, H, L, W, jS[k], yo[k]), b = ut | 0, C = ge.rotrSH(r, s, 28) ^ ge.rotrBH(r, s, 34) ^ ge.rotrBH(r, s, 39), j = ge.rotrSL(r, s, 28) ^ ge.rotrBL(r, s, 34) ^ ge.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = ge.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = ge.add3L(b, j, nt);
      r = ge.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = ge.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ge.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ge.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ge.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = ge.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = ge.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = ge.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = ge.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    yo.fill(0), wo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, zS = class extends mu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, VS = class extends mu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, GS = class extends mu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const XS = Hi(() => new mu());
Hi(() => new zS());
Hi(() => new VS());
Hi(() => new GS());
function Mw(t) {
  return ba(t);
}
function KS(t) {
  return XS(t);
}
const YS = 0;
Sn.hmacSha256Sync = (t, ...e) => {
  const n = yu.create(ba, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function qS() {
  return Qt(Sn.randomPrivateKey());
}
function WS(t) {
  const e = ba(ba(t));
  return uS.encode($s(t, e).slice(0, t.length + 4));
}
function ZS(t, e) {
  return WS($s(new Uint8Array([t]), e.slice(0, 20)));
}
function Nw(t, e = YS) {
  const n = typeof t == "string" ? Pe(t) : t, r = bS(Mw(n));
  return ZS(e, r);
}
function Pw(t) {
  const e = ih(t);
  return Qt(Mc(e.slice(0, 32), !0));
}
Sn.hmacSha256Sync = (t, ...e) => {
  const n = yu.create(ba, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var zl;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(zl || (zl = {}));
async function JS(t, e, n) {
  return await (await Lw()).encrypt("aes-256-cbc", e, t, n);
}
async function QS(t, e, n) {
  return await (await Lw()).decrypt("aes-256-cbc", e, t, n);
}
function Hw(t, e) {
  return yu(ba, t, e);
}
function tv(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function Uw(t) {
  const e = KS(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function ev(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function nv(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: zl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: zl.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !ev(t))
    return e;
  try {
    return ke.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function rv(t, e, n, r) {
  const s = nv(t);
  if (!s.result)
    throw s;
  const o = Sn.randomPrivateKey(), i = Mc(o, !0);
  let a = fh(o, t, !0);
  a = a.slice(1);
  const c = Uw(a), d = Sn.randomBytes(16), f = await JS(d, c.encryptionKey, e), u = $s(d, i, f), w = Hw(c.hmacKey, u);
  let y;
  if (!r || r === "hex")
    y = Qt(f);
  else if (r === "base64")
    y = Xx(f);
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
async function Ow(t, e) {
  if (!e.ephemeralPK)
    throw new e0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = fh(t, n, !0);
  r = r.slice(1);
  const s = Uw(r), o = Pe(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Pe(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = Gx(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const a = $s(o, Pe(n), i), c = Hw(s.hmacKey, a), d = Pe(e.mac);
  if (!tv(d, c))
    throw new e0("Decryption failed: failure in MAC check");
  const f = await QS(o, s.encryptionKey, i);
  return e.wasString ? _c(f) : f;
}
function sv(t, e) {
  const n = typeof e == "string" ? Pi(e) : e, r = Pw(t), s = Mw(n), o = wu(s, t);
  return {
    signature: Qt(o),
    publicKey: r
  };
}
async function ov(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Pw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? Pi(t) : t, i = await rv(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = sv(r, a), d = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function iv(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return Ow(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var qn = {}, Aa = {}, lr = {};
Object.defineProperty(lr, "__esModule", { value: !0 });
lr.decode = lr.encode = lr.unescape = lr.escape = lr.pad = void 0;
const Dw = Nc;
function gh(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
lr.pad = gh;
function Fw(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
lr.escape = Fw;
function jw(t) {
  return gh(t).replace(/-/g, "+").replace(/_/g, "/");
}
lr.unescape = jw;
function av(t) {
  return Fw((0, Dw.fromByteArray)(new TextEncoder().encode(t)));
}
lr.encode = av;
function cv(t) {
  return new TextDecoder().decode((0, Dw.toByteArray)(gh(jw(t))));
}
lr.decode = cv;
var bu = {}, xu = {}, Rw = {}, Ys = {}, Su = {};
Object.defineProperty(Su, "__esModule", { value: !0 });
Su.crypto = void 0;
Su.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = a, t.u8 = c, t.u32 = d, t.clean = f, t.createView = u, t.rotr = w, t.rotl = y, t.byteSwap = v, t.byteSwap32 = m, t.bytesToHex = O, t.hexToBytes = B, t.asyncLoop = at, t.utf8ToBytes = ut, t.bytesToUtf8 = G, t.toBytes = b, t.kdfInputToBytes = C, t.concatBytes = j, t.checkOpts = U, t.createHasher = J, t.createOptHasher = Ft, t.createXOFer = Ht, t.randomBytes = Rt;
  const e = Su;
  function n(T) {
    return T instanceof Uint8Array || ArrayBuffer.isView(T) && T.constructor.name === "Uint8Array";
  }
  function r(T) {
    if (!Number.isSafeInteger(T) || T < 0)
      throw new Error("positive integer expected, got " + T);
  }
  function s(T, ..._) {
    if (!n(T))
      throw new Error("Uint8Array expected");
    if (_.length > 0 && !_.includes(T.length))
      throw new Error("Uint8Array expected of length " + _ + ", got length=" + T.length);
  }
  function o(T) {
    if (typeof T != "function" || typeof T.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(T.outputLen), r(T.blockLen);
  }
  function i(T, _ = !0) {
    if (T.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (_ && T.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(T, _) {
    s(T);
    const wt = _.outputLen;
    if (T.length < wt)
      throw new Error("digestInto() expects output buffer of length at least " + wt);
  }
  function c(T) {
    return new Uint8Array(T.buffer, T.byteOffset, T.byteLength);
  }
  function d(T) {
    return new Uint32Array(T.buffer, T.byteOffset, Math.floor(T.byteLength / 4));
  }
  function f(...T) {
    for (let _ = 0; _ < T.length; _++)
      T[_].fill(0);
  }
  function u(T) {
    return new DataView(T.buffer, T.byteOffset, T.byteLength);
  }
  function w(T, _) {
    return T << 32 - _ | T >>> _;
  }
  function y(T, _) {
    return T << _ | T >>> 32 - _ >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(T) {
    return T << 24 & 4278190080 | T << 8 & 16711680 | T >>> 8 & 65280 | T >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (T) => T : (T) => v(T), t.byteSwapIfBE = t.swap8IfBE;
  function m(T) {
    for (let _ = 0; _ < T.length; _++)
      T[_] = v(T[_]);
    return T;
  }
  t.swap32IfBE = t.isLE ? (T) => T : m;
  const $ = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", H = /* @__PURE__ */ Array.from({ length: 256 }, (T, _) => _.toString(16).padStart(2, "0"));
  function O(T) {
    if (s(T), $)
      return T.toHex();
    let _ = "";
    for (let wt = 0; wt < T.length; wt++)
      _ += H[T[wt]];
    return _;
  }
  const k = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function L(T) {
    if (T >= k._0 && T <= k._9)
      return T - k._0;
    if (T >= k.A && T <= k.F)
      return T - (k.A - 10);
    if (T >= k.a && T <= k.f)
      return T - (k.a - 10);
  }
  function B(T) {
    if (typeof T != "string")
      throw new Error("hex string expected, got " + typeof T);
    if ($)
      return Uint8Array.fromHex(T);
    const _ = T.length, wt = _ / 2;
    if (_ % 2)
      throw new Error("hex string expected, got unpadded hex of length " + _);
    const jt = new Uint8Array(wt);
    for (let $t = 0, _t = 0; $t < wt; $t++, _t += 2) {
      const te = L(T.charCodeAt(_t)), A = L(T.charCodeAt(_t + 1));
      if (te === void 0 || A === void 0) {
        const X = T[_t] + T[_t + 1];
        throw new Error('hex string expected, got non-hex character "' + X + '" at index ' + _t);
      }
      jt[$t] = te * 16 + A;
    }
    return jt;
  }
  const W = async () => {
  };
  t.nextTick = W;
  async function at(T, _, wt) {
    let jt = Date.now();
    for (let $t = 0; $t < T; $t++) {
      wt($t);
      const _t = Date.now() - jt;
      _t >= 0 && _t < _ || (await (0, t.nextTick)(), jt += _t);
    }
  }
  function ut(T) {
    if (typeof T != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(T));
  }
  function G(T) {
    return new TextDecoder().decode(T);
  }
  function b(T) {
    return typeof T == "string" && (T = ut(T)), s(T), T;
  }
  function C(T) {
    return typeof T == "string" && (T = ut(T)), s(T), T;
  }
  function j(...T) {
    let _ = 0;
    for (let jt = 0; jt < T.length; jt++) {
      const $t = T[jt];
      s($t), _ += $t.length;
    }
    const wt = new Uint8Array(_);
    for (let jt = 0, $t = 0; jt < T.length; jt++) {
      const _t = T[jt];
      wt.set(_t, $t), $t += _t.length;
    }
    return wt;
  }
  function U(T, _) {
    if (_ !== void 0 && {}.toString.call(_) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(T, _);
  }
  class nt {
  }
  t.Hash = nt;
  function J(T) {
    const _ = (jt) => T().update(b(jt)).digest(), wt = T();
    return _.outputLen = wt.outputLen, _.blockLen = wt.blockLen, _.create = () => T(), _;
  }
  function Ft(T) {
    const _ = (jt, $t) => T($t).update(b(jt)).digest(), wt = T({});
    return _.outputLen = wt.outputLen, _.blockLen = wt.blockLen, _.create = (jt) => T(jt), _;
  }
  function Ht(T) {
    const _ = (jt, $t) => T($t).update(b(jt)).digest(), wt = T({});
    return _.outputLen = wt.outputLen, _.blockLen = wt.blockLen, _.create = (jt) => T(jt), _;
  }
  t.wrapConstructor = J, t.wrapConstructorWithOpts = Ft, t.wrapXOFConstructorWithOpts = Ht;
  function Rt(T = 32) {
    if (e.crypto && typeof e.crypto.getRandomValues == "function")
      return e.crypto.getRandomValues(new Uint8Array(T));
    if (e.crypto && typeof e.crypto.randomBytes == "function")
      return Uint8Array.from(e.crypto.randomBytes(T));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(Ys);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.hmac = t.HMAC = void 0;
  const e = Ys;
  class n extends e.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, e.ahash)(o);
      const a = (0, e.toBytes)(i);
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
  t.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  t.hmac = r, t.hmac.create = (s, o) => new n(s, o);
})(Rw);
var Tr = {}, en = {}, ur = {};
Object.defineProperty(ur, "__esModule", { value: !0 });
ur.SHA512_IV = ur.SHA384_IV = ur.SHA224_IV = ur.SHA256_IV = ur.HashMD = void 0;
ur.setBigUint64 = zw;
ur.Chi = lv;
ur.Maj = uv;
const ps = Ys;
function zw(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
function lv(t, e, n) {
  return t & e ^ ~t & n;
}
function uv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let dv = class extends ps.Hash {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = (0, ps.createView)(this.buffer);
  }
  update(e) {
    (0, ps.aexists)(this), e = (0, ps.toBytes)(e), (0, ps.abytes)(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = (0, ps.createView)(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    (0, ps.aexists)(this), (0, ps.aoutput)(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, ps.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    zw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, ps.createView)(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.destroyed = i, e.finished = o, e.length = s, e.pos = a, s % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
};
ur.HashMD = dv;
ur.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
ur.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
ur.SHA384_IV = Uint32Array.from([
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
ur.SHA512_IV = Uint32Array.from([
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
var ae = {};
Object.defineProperty(ae, "__esModule", { value: !0 });
ae.toBig = ae.shrSL = ae.shrSH = ae.rotrSL = ae.rotrSH = ae.rotrBL = ae.rotrBH = ae.rotr32L = ae.rotr32H = ae.rotlSL = ae.rotlSH = ae.rotlBL = ae.rotlBH = ae.add5L = ae.add5H = ae.add4L = ae.add4H = ae.add3L = ae.add3H = void 0;
ae.add = sm;
ae.fromBig = yh;
ae.split = Vw;
const Jc = /* @__PURE__ */ BigInt(2 ** 32 - 1), nf = /* @__PURE__ */ BigInt(32);
function yh(t, e = !1) {
  return e ? { h: Number(t & Jc), l: Number(t >> nf & Jc) } : { h: Number(t >> nf & Jc) | 0, l: Number(t & Jc) | 0 };
}
function Vw(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = yh(t[o], e);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Gw = (t, e) => BigInt(t >>> 0) << nf | BigInt(e >>> 0);
ae.toBig = Gw;
const Xw = (t, e, n) => t >>> n;
ae.shrSH = Xw;
const Kw = (t, e, n) => t << 32 - n | e >>> n;
ae.shrSL = Kw;
const Yw = (t, e, n) => t >>> n | e << 32 - n;
ae.rotrSH = Yw;
const qw = (t, e, n) => t << 32 - n | e >>> n;
ae.rotrSL = qw;
const Ww = (t, e, n) => t << 64 - n | e >>> n - 32;
ae.rotrBH = Ww;
const Zw = (t, e, n) => t >>> n - 32 | e << 64 - n;
ae.rotrBL = Zw;
const Jw = (t, e) => e;
ae.rotr32H = Jw;
const Qw = (t, e) => t;
ae.rotr32L = Qw;
const tm = (t, e, n) => t << n | e >>> 32 - n;
ae.rotlSH = tm;
const em = (t, e, n) => e << n | t >>> 32 - n;
ae.rotlSL = em;
const nm = (t, e, n) => e << n - 32 | t >>> 64 - n;
ae.rotlBH = nm;
const rm = (t, e, n) => t << n - 32 | e >>> 64 - n;
ae.rotlBL = rm;
function sm(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const om = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
ae.add3L = om;
const im = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
ae.add3H = im;
const am = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
ae.add4L = am;
const cm = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
ae.add4H = cm;
const lm = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
ae.add5L = lm;
const um = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
ae.add5H = um;
const fv = {
  fromBig: yh,
  split: Vw,
  toBig: Gw,
  shrSH: Xw,
  shrSL: Kw,
  rotrSH: Yw,
  rotrSL: qw,
  rotrBH: Ww,
  rotrBL: Zw,
  rotr32H: Jw,
  rotr32L: Qw,
  rotlSH: tm,
  rotlSL: em,
  rotlBH: nm,
  rotlBL: rm,
  add: sm,
  add3L: om,
  add3H: im,
  add4L: am,
  add4H: cm,
  add5H: um,
  add5L: lm
};
ae.default = fv;
Object.defineProperty(en, "__esModule", { value: !0 });
en.sha512_224 = en.sha512_256 = en.sha384 = en.sha512 = en.sha224 = en.sha256 = en.SHA512_256 = en.SHA512_224 = en.SHA384 = en.SHA512 = en.SHA224 = en.SHA256 = void 0;
const Zt = ur, ye = ae, $n = Ys, hv = /* @__PURE__ */ Uint32Array.from([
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
]), mo = /* @__PURE__ */ new Uint32Array(64);
let wh = class extends Zt.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Zt.SHA256_IV[0] | 0, this.B = Zt.SHA256_IV[1] | 0, this.C = Zt.SHA256_IV[2] | 0, this.D = Zt.SHA256_IV[3] | 0, this.E = Zt.SHA256_IV[4] | 0, this.F = Zt.SHA256_IV[5] | 0, this.G = Zt.SHA256_IV[6] | 0, this.H = Zt.SHA256_IV[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      mo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = mo[u - 15], y = mo[u - 2], v = (0, $n.rotr)(w, 7) ^ (0, $n.rotr)(w, 18) ^ w >>> 3, m = (0, $n.rotr)(y, 17) ^ (0, $n.rotr)(y, 19) ^ y >>> 10;
      mo[u] = m + mo[u - 7] + v + mo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = (0, $n.rotr)(a, 6) ^ (0, $n.rotr)(a, 11) ^ (0, $n.rotr)(a, 25), y = f + w + (0, Zt.Chi)(a, c, d) + hv[u] + mo[u] | 0, m = ((0, $n.rotr)(r, 2) ^ (0, $n.rotr)(r, 13) ^ (0, $n.rotr)(r, 22)) + (0, Zt.Maj)(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    (0, $n.clean)(mo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, $n.clean)(this.buffer);
  }
};
en.SHA256 = wh;
let dm = class extends wh {
  constructor() {
    super(28), this.A = Zt.SHA224_IV[0] | 0, this.B = Zt.SHA224_IV[1] | 0, this.C = Zt.SHA224_IV[2] | 0, this.D = Zt.SHA224_IV[3] | 0, this.E = Zt.SHA224_IV[4] | 0, this.F = Zt.SHA224_IV[5] | 0, this.G = Zt.SHA224_IV[6] | 0, this.H = Zt.SHA224_IV[7] | 0;
  }
};
en.SHA224 = dm;
const fm = ye.split([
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
].map((t) => BigInt(t))), pv = fm[0], gv = fm[1], bo = /* @__PURE__ */ new Uint32Array(80), xo = /* @__PURE__ */ new Uint32Array(80);
let Pc = class extends Zt.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = Zt.SHA512_IV[0] | 0, this.Al = Zt.SHA512_IV[1] | 0, this.Bh = Zt.SHA512_IV[2] | 0, this.Bl = Zt.SHA512_IV[3] | 0, this.Ch = Zt.SHA512_IV[4] | 0, this.Cl = Zt.SHA512_IV[5] | 0, this.Dh = Zt.SHA512_IV[6] | 0, this.Dl = Zt.SHA512_IV[7] | 0, this.Eh = Zt.SHA512_IV[8] | 0, this.El = Zt.SHA512_IV[9] | 0, this.Fh = Zt.SHA512_IV[10] | 0, this.Fl = Zt.SHA512_IV[11] | 0, this.Gh = Zt.SHA512_IV[12] | 0, this.Gl = Zt.SHA512_IV[13] | 0, this.Hh = Zt.SHA512_IV[14] | 0, this.Hl = Zt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      bo[k] = e.getUint32(n), xo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = bo[k - 15] | 0, B = xo[k - 15] | 0, W = ye.rotrSH(L, B, 1) ^ ye.rotrSH(L, B, 8) ^ ye.shrSH(L, B, 7), at = ye.rotrSL(L, B, 1) ^ ye.rotrSL(L, B, 8) ^ ye.shrSL(L, B, 7), ut = bo[k - 2] | 0, G = xo[k - 2] | 0, b = ye.rotrSH(ut, G, 19) ^ ye.rotrBH(ut, G, 61) ^ ye.shrSH(ut, G, 6), C = ye.rotrSL(ut, G, 19) ^ ye.rotrBL(ut, G, 61) ^ ye.shrSL(ut, G, 6), j = ye.add4L(at, C, xo[k - 7], xo[k - 16]), U = ye.add4H(j, W, b, bo[k - 7], bo[k - 16]);
      bo[k] = U | 0, xo[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = ye.rotrSH(u, w, 14) ^ ye.rotrSH(u, w, 18) ^ ye.rotrBH(u, w, 41), B = ye.rotrSL(u, w, 14) ^ ye.rotrSL(u, w, 18) ^ ye.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = ye.add5L(O, B, at, gv[k], xo[k]), G = ye.add5H(ut, H, L, W, pv[k], bo[k]), b = ut | 0, C = ye.rotrSH(r, s, 28) ^ ye.rotrBH(r, s, 34) ^ ye.rotrBH(r, s, 39), j = ye.rotrSL(r, s, 28) ^ ye.rotrBL(r, s, 34) ^ ye.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = ye.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = ye.add3L(b, j, nt);
      r = ye.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = ye.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ye.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ye.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ye.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = ye.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = ye.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = ye.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = ye.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    (0, $n.clean)(bo, xo);
  }
  destroy() {
    (0, $n.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
en.SHA512 = Pc;
let hm = class extends Pc {
  constructor() {
    super(48), this.Ah = Zt.SHA384_IV[0] | 0, this.Al = Zt.SHA384_IV[1] | 0, this.Bh = Zt.SHA384_IV[2] | 0, this.Bl = Zt.SHA384_IV[3] | 0, this.Ch = Zt.SHA384_IV[4] | 0, this.Cl = Zt.SHA384_IV[5] | 0, this.Dh = Zt.SHA384_IV[6] | 0, this.Dl = Zt.SHA384_IV[7] | 0, this.Eh = Zt.SHA384_IV[8] | 0, this.El = Zt.SHA384_IV[9] | 0, this.Fh = Zt.SHA384_IV[10] | 0, this.Fl = Zt.SHA384_IV[11] | 0, this.Gh = Zt.SHA384_IV[12] | 0, this.Gl = Zt.SHA384_IV[13] | 0, this.Hh = Zt.SHA384_IV[14] | 0, this.Hl = Zt.SHA384_IV[15] | 0;
  }
};
en.SHA384 = hm;
const tr = /* @__PURE__ */ Uint32Array.from([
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
]), er = /* @__PURE__ */ Uint32Array.from([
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
let pm = class extends Pc {
  constructor() {
    super(28), this.Ah = tr[0] | 0, this.Al = tr[1] | 0, this.Bh = tr[2] | 0, this.Bl = tr[3] | 0, this.Ch = tr[4] | 0, this.Cl = tr[5] | 0, this.Dh = tr[6] | 0, this.Dl = tr[7] | 0, this.Eh = tr[8] | 0, this.El = tr[9] | 0, this.Fh = tr[10] | 0, this.Fl = tr[11] | 0, this.Gh = tr[12] | 0, this.Gl = tr[13] | 0, this.Hh = tr[14] | 0, this.Hl = tr[15] | 0;
  }
};
en.SHA512_224 = pm;
let gm = class extends Pc {
  constructor() {
    super(32), this.Ah = er[0] | 0, this.Al = er[1] | 0, this.Bh = er[2] | 0, this.Bl = er[3] | 0, this.Ch = er[4] | 0, this.Cl = er[5] | 0, this.Dh = er[6] | 0, this.Dl = er[7] | 0, this.Eh = er[8] | 0, this.El = er[9] | 0, this.Fh = er[10] | 0, this.Fl = er[11] | 0, this.Gh = er[12] | 0, this.Gl = er[13] | 0, this.Hh = er[14] | 0, this.Hl = er[15] | 0;
  }
};
en.SHA512_256 = gm;
en.sha256 = (0, $n.createHasher)(() => new wh());
en.sha224 = (0, $n.createHasher)(() => new dm());
en.sha512 = (0, $n.createHasher)(() => new Pc());
en.sha384 = (0, $n.createHasher)(() => new hm());
en.sha512_256 = (0, $n.createHasher)(() => new gm());
en.sha512_224 = (0, $n.createHasher)(() => new pm());
Object.defineProperty(Tr, "__esModule", { value: !0 });
Tr.sha224 = Tr.SHA224 = Tr.sha256 = Tr.SHA256 = void 0;
const vu = en;
Tr.SHA256 = vu.SHA256;
Tr.sha256 = vu.sha256;
Tr.SHA224 = vu.SHA224;
Tr.sha224 = vu.sha224;
const yv = /* @__PURE__ */ Qy(Vx);
var Ea = {};
Object.defineProperty(Ea, "__esModule", { value: !0 });
Ea.joseToDer = Ea.derToJose = void 0;
const ym = Nc, wm = lr;
function sd(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const wv = {
  ES256: sd(256),
  ES384: sd(384),
  ES512: sd(521)
};
function mm(t) {
  const e = wv[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const Vl = 128, bm = 0, mv = 32, bv = 16, xv = 2, xm = bv | mv | bm << 6, Gl = xv | bm << 6;
function Sm(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, ym.toByteArray)((0, wm.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function Sv(t, e) {
  const n = Sm(t), r = mm(e), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== xm)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Vl | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Gl)
    throw new Error('Could not find expected "int" for "r"');
  const c = n[i++];
  if (o - i - 2 < c)
    throw new Error(`"r" specified length of "${c}", only "${o - i - 2}" available`);
  if (s < c)
    throw new Error(`"r" specified length of "${c}", max of "${s}" is acceptable`);
  const d = i;
  if (i += c, n[i++] !== Gl)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const u = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const w = r - c, y = r - f, v = new Uint8Array(w + c + y + f);
  for (i = 0; i < w; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-w, 0), d + c), i), i = r;
  for (const m = i; i < m + y; ++i)
    v[i] = 0;
  return v.set(n.subarray(u + Math.max(-y, 0), u + f), i), (0, wm.escape)((0, ym.fromByteArray)(v));
}
Ea.derToJose = Sv;
function p0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= Vl && --r, r;
}
function vv(t, e) {
  t = Sm(t);
  const n = mm(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = p0(t, 0, n), o = p0(t, n, t.length), i = n - s, a = n - o, c = 2 + i + 1 + 1 + a, d = c < Vl, f = new Uint8Array((d ? 2 : 3) + c);
  let u = 0;
  return f[u++] = xm, d ? f[u++] = c : (f[u++] = Vl | 1, f[u++] = c & 255), f[u++] = Gl, f[u++] = i, s < 0 ? (f[u++] = 0, f.set(t.subarray(0, n), u), u += n) : (f.set(t.subarray(s, n), u), u += n - s), f[u++] = Gl, f[u++] = a, o < 0 ? (f[u++] = 0, f.set(t.subarray(n), u)) : f.set(t.subarray(n + o), u), f;
}
Ea.joseToDer = vv;
var Xs = {};
Object.defineProperty(Xs, "__esModule", { value: !0 });
Xs.InvalidTokenError = Xs.MissingParametersError = void 0;
class kv extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
Xs.MissingParametersError = kv;
class Av extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
Xs.InvalidTokenError = Av;
Object.defineProperty(xu, "__esModule", { value: !0 });
xu.SECP256K1Client = void 0;
const Ev = Rw, $v = Tr, Cl = yv, g0 = Ea, y0 = Xs, w0 = Ys;
Cl.utils.hmacSha256Sync = (t, ...e) => {
  const n = Ev.hmac.create($v.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class vm {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, w0.bytesToHex)(Cl.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new y0.MissingParametersError("a signing input hash and private key are all required");
    const s = Cl.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, w0.bytesToHex)(s);
    if (r === "jose")
      return (0, g0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, g0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new y0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Cl.verify(n, e, r, { strict: !1 });
  }
}
xu.SECP256K1Client = vm;
vm.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = xu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(bu);
var vi = {};
const Iv = /* @__PURE__ */ Qy(hw);
var Lv = fr && fr.__awaiter || function(t, e, n, r) {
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
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(vi, "__esModule", { value: !0 });
vi.hashSha256Async = vi.hashSha256 = void 0;
const Cv = Tr;
function km(t) {
  return (0, Cv.sha256)(t);
}
vi.hashSha256 = km;
function Tv(t) {
  return Lv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = Iv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(km(t));
    }
  });
}
vi.hashSha256Async = Tv;
var Bv = fr && fr.__awaiter || function(t, e, n, r) {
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
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(Aa, "__esModule", { value: !0 });
Aa.TokenSigner = Aa.createUnsecuredToken = void 0;
const rf = lr, m0 = bu, _v = Xs, b0 = vi;
function sf(t, e) {
  const n = [], r = rf.encode(JSON.stringify(e));
  n.push(r);
  const s = rf.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function Mv(t) {
  return sf(t, { typ: "JWT", alg: "none" }) + ".";
}
Aa.createUnsecuredToken = Mv;
class Nv {
  constructor(e, n) {
    if (!(e && n))
      throw new _v.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !m0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = m0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const s = this.header(r), o = sf(e, s), i = (0, b0.hashSha256)(o);
    return this.createWithSignedHash(e, n, s, o, i);
  }
  signAsync(e, n = !1, r = {}) {
    return Bv(this, void 0, void 0, function* () {
      const s = this.header(r), o = sf(e, s), i = yield (0, b0.hashSha256Async)(o);
      return this.createWithSignedHash(e, n, s, o, i);
    });
  }
  createWithSignedHash(e, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [rf.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [s, i].join(".");
  }
}
Aa.TokenSigner = Nv;
var ku = {};
Object.defineProperty(ku, "__esModule", { value: !0 });
ku.TokenVerifier = void 0;
const Pv = lr, x0 = bu, Hv = Xs, Qc = vi;
class Uv {
  constructor(e, n) {
    if (!(e && n))
      throw new Hv.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !x0.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = x0.cryptoClients[e], this.rawPublicKey = n;
  }
  verify(e) {
    return typeof e == "string" ? this.verifyCompact(e, !1) : typeof e == "object" ? this.verifyExpanded(e, !1) : !1;
  }
  verifyAsync(e) {
    return typeof e == "string" ? this.verifyCompact(e, !0) : typeof e == "object" ? this.verifyExpanded(e, !0) : Promise.resolve(!1);
  }
  verifyCompact(e, n) {
    const r = e.split("."), s = r[0] + "." + r[1], o = (i) => {
      const a = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, a, this.rawPublicKey);
    };
    if (n)
      return (0, Qc.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Qc.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), Pv.encode(e.payload)].join(".");
    let s = !0;
    const o = (i) => (e.signature.map((a) => {
      const c = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, c, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Qc.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Qc.hashSha256)(r);
      return o(i);
    }
  }
}
ku.TokenVerifier = Uv;
var Au = {};
Object.defineProperty(Au, "__esModule", { value: !0 });
Au.decodeToken = void 0;
const tl = lr;
function Ov(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(tl.decode(e[0])), r = JSON.parse(tl.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = tl.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(tl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
Au.decodeToken = Ov;
(function(t) {
  var e = fr && fr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = fr && fr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && e(s, r, o);
  };
  Object.defineProperty(t, "__esModule", { value: !0 }), n(Aa, t), n(ku, t), n(Au, t), n(Xs, t), n(bu, t);
})(qn);
function Dv(t) {
  return `did:btc-addr:${t}`;
}
function Fv(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new t0("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new t0('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function Am(t) {
  if (t)
    return Fv(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const jv = "1.4.0";
function Rv() {
  return qS();
}
function zv(t, e, n, r = rw.slice(), s, o = X2().getTime(), i = {}) {
  const a = (y) => {
    const v = sh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${y}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  e || (e = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, i, {
    jti: Y2(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: jv,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = qn.SECP256K1Client.derivePublicKey(t);
  c.public_keys = [d];
  const f = Nw(d);
  return c.iss = Dv(f), new qn.TokenSigner("ES256k", t).sign(c);
}
async function S0(t, e) {
  const n = _c(Pe(e)), r = JSON.parse(n), s = await Ow(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function Vv(t) {
  const e = qn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new qn.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Gv(t) {
  const e = qn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = Am(e.iss);
  if (n.length === 1) {
    if (Nw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Xv(t) {
  const e = qn.decodeToken(t).payload;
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
function Kv(t) {
  const e = qn.decodeToken(t).payload;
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
function Yv(t) {
  const e = [
    Kv(t),
    Xv(t),
    Vv(t),
    Gv(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const v0 = "1.0.0";
class Xo {
  constructor(e) {
    this.version = v0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== v0)
      throw new Wd(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new Xo(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Em {
  constructor(e) {
    if (e) {
      const n = new Xo(e);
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
class k0 extends Em {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new Xo({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new sw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Xo({})), !0;
  }
}
class A0 extends Em {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = z2, !localStorage.getItem(this.key)) {
      const r = new Xo({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new sw("No session data was found in localStorage");
    const n = JSON.parse(e);
    return Xo.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Xo({})), !0;
  }
}
var mc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(mc || (mc = {}));
var Xl;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Xl || (Xl = {}));
mc.Mainnet;
var Vs;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Vs || (Vs = {}));
var ks;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ks || (ks = {}));
Vs.Mainnet;
const $m = {
  chainId: mc.Mainnet,
  transactionVersion: Vs.Mainnet,
  peerNetworkId: Xl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ks.MainnetSingleSig,
    multiSig: ks.MainnetMultiSig
  },
  client: { baseUrl: ow }
}, of = {
  chainId: mc.Testnet,
  transactionVersion: Vs.Testnet,
  peerNetworkId: Xl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ks.TestnetSingleSig,
    multiSig: ks.TestnetMultiSig
  },
  client: { baseUrl: iw }
}, Tl = {
  ...of,
  addressVersion: { ...of.addressVersion },
  magicBytes: "id",
  client: { baseUrl: aw }
}, qv = {
  ...Tl,
  addressVersion: { ...Tl.addressVersion },
  client: { ...Tl.client }
};
function Wv(t) {
  switch (t) {
    case "mainnet":
      return $m;
    case "testnet":
      return of;
    case "devnet":
      return Tl;
    case "mocknet":
      return qv;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function Im(t) {
  return typeof t == "string" ? Wv(t) : t;
}
var E0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(E0 || (E0 = {}));
var $0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})($0 || ($0 = {}));
var Qr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Qr || (Qr = {}));
const od = ["onChainOnly", "offChainOnly", "any"];
od[0] + "", Qr.OnChainOnly, od[1] + "", Qr.OffChainOnly, od[2] + "", Qr.Any, Qr.OnChainOnly + "", Qr.OnChainOnly, Qr.OffChainOnly + "", Qr.OffChainOnly, Qr.Any + "", Qr.Any;
var I0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(I0 || (I0 = {}));
var L0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(L0 || (L0 = {}));
var C0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(C0 || (C0 = {}));
var Rs;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Rs || (Rs = {}));
var T0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(T0 || (T0 = {}));
var B0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(B0 || (B0 = {}));
var _0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(_0 || (_0 = {}));
var M0;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(M0 || (M0 = {}));
var N0;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(N0 || (N0 = {}));
var P0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(P0 || (P0 = {}));
var H0;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(H0 || (H0 = {}));
var U0;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(U0 || (U0 = {}));
var O0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(O0 || (O0 = {}));
function af(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Zv(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Lm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Jv(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  af(t.outputLen), af(t.blockLen);
}
function Qv(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function tk(t, e) {
  Lm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const li = {
  number: af,
  bool: Zv,
  bytes: Lm,
  hash: Jv,
  exists: Qv,
  output: tk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const id = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), gs = (t, e) => t << 32 - e | t >>> e, ek = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!ek)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function nk(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function mh(t) {
  if (typeof t == "string" && (t = nk(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Cm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ui(t) {
  const e = (r) => t().update(mh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Tm = class extends Cm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, li.hash(e);
    const r = mh(n);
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
    return li.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    li.exists(this), li.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Bm = (t, e, n) => new Tm(t, e).update(n).digest();
Bm.create = (t, e) => new Tm(t, e);
function rk(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let bh = class extends Cm {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = id(this.buffer);
  }
  update(e) {
    li.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = mh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = id(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    li.exists(this), li.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    rk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = id(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const sk = (t, e, n) => t & e ^ ~t & n, ok = (t, e, n) => t & e ^ t & n ^ e & n, ik = new Uint32Array([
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
let _m = class extends bh {
  constructor() {
    super(64, 32, 8, !1), this.A = So[0] | 0, this.B = So[1] | 0, this.C = So[2] | 0, this.D = So[3] | 0, this.E = So[4] | 0, this.F = So[5] | 0, this.G = So[6] | 0, this.H = So[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      vo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = vo[u - 15], y = vo[u - 2], v = gs(w, 7) ^ gs(w, 18) ^ w >>> 3, m = gs(y, 17) ^ gs(y, 19) ^ y >>> 10;
      vo[u] = m + vo[u - 7] + v + vo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = gs(a, 6) ^ gs(a, 11) ^ gs(a, 25), y = f + w + sk(a, c, d) + ik[u] + vo[u] | 0, m = (gs(r, 2) ^ gs(r, 13) ^ gs(r, 22)) + ok(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    vo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, ak = class extends _m {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Mm = Ui(() => new _m());
Ui(() => new ak());
var Oi = {}, xh = {};
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32decode = t.c32normalize = t.c32encode = t.c32 = void 0;
  const e = Ys;
  t.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let c = [], d = 0;
    for (let y = i.length - 1; y >= 0; y--)
      if (d < 4) {
        const v = n.indexOf(i[y]) >> d;
        let m = 0;
        y !== 0 && (m = n.indexOf(i[y - 1]));
        const $ = 1 + d, H = m % (1 << $) << 5 - $, O = t.c32[v + H];
        d = $, c.unshift(O);
      } else
        d = 0;
    let f = 0;
    for (let y = 0; y < c.length && c[y] === "0"; y++)
      f++;
    c = c.slice(f);
    const u = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), w = u ? u[0].length : 0;
    for (let y = 0; y < w; y++)
      c.unshift(t.c32[0]);
    if (a) {
      const y = a - c.length;
      for (let v = 0; v < y; v++)
        c.unshift(t.c32[0]);
    }
    return c.join("");
  }
  t.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  t.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${t.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const c = i.match(`^${t.c32[0]}*`), d = c ? c[0].length : 0;
    let f = [], u = 0, w = 0;
    for (let m = i.length - 1; m >= 0; m--) {
      w === 4 && (f.unshift(n[u]), w = 0, u = 0);
      const H = (t.c32.indexOf(i[m]) << w) + u, O = n[H % 16];
      if (w += 1, u = H >> 4, u > 1 << w)
        throw new Error("Panic error in decoding.");
      f.unshift(O);
    }
    f.unshift(n[u]), f.length % 2 === 1 && f.unshift("0");
    let y = 0;
    for (let m = 0; m < f.length && f[m] === "0"; m++)
      y++;
    f = f.slice(y - y % 2);
    let v = f.join("");
    for (let m = 0; m < d; m++)
      v = `00${v}`;
    if (a) {
      const m = a * 2 - v.length;
      for (let $ = 0; $ < m; $ += 2)
        v = `00${v}`;
    }
    return v;
  }
  t.c32decode = o;
})(xh);
var ki = {};
Object.defineProperty(ki, "__esModule", { value: !0 });
ki.c32checkDecode = ki.c32checkEncode = void 0;
const D0 = Tr, F0 = Ys, fc = xh;
function Nm(t) {
  const e = (0, D0.sha256)((0, D0.sha256)((0, F0.hexToBytes)(t)));
  return (0, F0.bytesToHex)(e.slice(0, 4));
}
function ck(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = Nm(`${n}${e}`), s = (0, fc.c32encode)(`${e}${r}`);
  return `${fc.c32[t]}${s}`;
}
ki.c32checkEncode = ck;
function lk(t) {
  t = (0, fc.c32normalize)(t);
  const e = (0, fc.c32decode)(t.slice(1)), n = t[0], r = fc.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), Nm(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
ki.c32checkDecode = lk;
var Pm = {}, $a = {};
Object.defineProperty($a, "__esModule", { value: !0 });
$a.decode = $a.encode = void 0;
const Kl = Tr, j0 = Ys, Hm = Cw, Um = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function uk(t, e = "00") {
  const n = typeof t == "string" ? (0, j0.hexToBytes)(t) : t, r = typeof e == "string" ? (0, j0.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Kl.sha256)((0, Kl.sha256)(new Uint8Array([...r, ...n])));
  return Hm(Um).encode([...r, ...n, ...s.slice(0, 4)]);
}
$a.encode = uk;
function dk(t) {
  const e = Hm(Um).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, Kl.sha256)((0, Kl.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
$a.decode = dk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = ki, n = $a, r = Ys;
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
  function a(f) {
    if (f.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (f[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, e.c32checkDecode)(f.slice(1));
  }
  t.c32addressDecode = a;
  function c(f, u = -1) {
    const w = n.decode(f), y = (0, r.bytesToHex)(w.data), v = parseInt((0, r.bytesToHex)(w.prefix), 16);
    let m;
    return u < 0 ? (m = v, s[v] !== void 0 && (m = s[v])) : m = u, i(m, y);
  }
  t.b58ToC32 = c;
  function d(f, u = -1) {
    const w = a(f), y = w[0], v = w[1];
    let m;
    u < 0 ? (m = y, o[y] !== void 0 && (m = o[y])) : m = u;
    let $ = m.toString(16);
    return $.length === 1 && ($ = `0${$}`), n.encode(v, $);
  }
  t.c32ToB58 = d;
})(Pm);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = xh;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = ki;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Pm;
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
})(Oi);
function fk(t, e) {
  switch (e = Im(e ?? $m), t) {
    case Rs.P2PKH:
      switch (e.transactionVersion) {
        case Vs.Mainnet:
          return ks.MainnetSingleSig;
        case Vs.Testnet:
          return ks.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case Rs.P2SH:
    case Rs.P2SHNonSequential:
    case Rs.P2WPKH:
    case Rs.P2WSH:
    case Rs.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Vs.Mainnet:
          return ks.MainnetMultiSig;
        case Vs.Testnet:
          return ks.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const hk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Om = Uint8Array.from({ length: 16 }, (t, e) => e), pk = Om.map((t) => (9 * t + 5) % 16);
let Sh = [Om], vh = [pk];
for (let t = 0; t < 4; t++)
  for (let e of [Sh, vh])
    e.push(e[t].map((n) => hk[n]));
const Dm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), gk = Sh.map((t, e) => t.map((n) => Dm[e][n])), yk = vh.map((t, e) => t.map((n) => Dm[e][n])), wk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), mk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), el = (t, e) => t << e | t >>> 32 - e;
function R0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const nl = new Uint32Array(16);
let bk = class extends bh {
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
      nl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = wk[y], $ = mk[y], H = Sh[y], O = vh[y], k = gk[y], L = yk[y];
      for (let B = 0; B < 16; B++) {
        const W = el(r + R0(y, o, a, d) + nl[H[B]] + m, k[B]) + u | 0;
        r = u, u = d, d = el(a, 10) | 0, a = o, o = W;
      }
      for (let B = 0; B < 16; B++) {
        const W = el(s + R0(v, i, c, f) + nl[O[B]] + $, L[B]) + w | 0;
        s = w, w = f, f = el(c, 10) | 0, c = i, i = W;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    nl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const xk = Ui(() => new bk()), rl = BigInt(2 ** 32 - 1), cf = BigInt(32);
function Fm(t, e = !1) {
  return e ? { h: Number(t & rl), l: Number(t >> cf & rl) } : { h: Number(t >> cf & rl) | 0, l: Number(t & rl) | 0 };
}
function Sk(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Fm(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const vk = (t, e) => BigInt(t >>> 0) << cf | BigInt(e >>> 0), kk = (t, e, n) => t >>> n, Ak = (t, e, n) => t << 32 - n | e >>> n, Ek = (t, e, n) => t >>> n | e << 32 - n, $k = (t, e, n) => t << 32 - n | e >>> n, Ik = (t, e, n) => t << 64 - n | e >>> n - 32, Lk = (t, e, n) => t >>> n - 32 | e << 64 - n, Ck = (t, e) => e, Tk = (t, e) => t, Bk = (t, e, n) => t << n | e >>> 32 - n, _k = (t, e, n) => e << n | t >>> 32 - n, Mk = (t, e, n) => e << n - 32 | t >>> 64 - n, Nk = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Pk(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Hk = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Uk = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Ok = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Dk = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, Fk = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), jk = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, we = {
  fromBig: Fm,
  split: Sk,
  toBig: vk,
  shrSH: kk,
  shrSL: Ak,
  rotrSH: Ek,
  rotrSL: $k,
  rotrBH: Ik,
  rotrBL: Lk,
  rotr32H: Ck,
  rotr32L: Tk,
  rotlSH: Bk,
  rotlSL: _k,
  rotlBH: Mk,
  rotlBL: Nk,
  add: Pk,
  add3L: Hk,
  add3H: Uk,
  add4L: Ok,
  add4H: Dk,
  add5H: jk,
  add5L: Fk
}, [Rk, zk] = we.split([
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
let Eu = class extends bh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      ko[k] = e.getUint32(n), Ao[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = ko[k - 15] | 0, B = Ao[k - 15] | 0, W = we.rotrSH(L, B, 1) ^ we.rotrSH(L, B, 8) ^ we.shrSH(L, B, 7), at = we.rotrSL(L, B, 1) ^ we.rotrSL(L, B, 8) ^ we.shrSL(L, B, 7), ut = ko[k - 2] | 0, G = Ao[k - 2] | 0, b = we.rotrSH(ut, G, 19) ^ we.rotrBH(ut, G, 61) ^ we.shrSH(ut, G, 6), C = we.rotrSL(ut, G, 19) ^ we.rotrBL(ut, G, 61) ^ we.shrSL(ut, G, 6), j = we.add4L(at, C, Ao[k - 7], Ao[k - 16]), U = we.add4H(j, W, b, ko[k - 7], ko[k - 16]);
      ko[k] = U | 0, Ao[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = we.rotrSH(u, w, 14) ^ we.rotrSH(u, w, 18) ^ we.rotrBH(u, w, 41), B = we.rotrSL(u, w, 14) ^ we.rotrSL(u, w, 18) ^ we.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = we.add5L(O, B, at, zk[k], Ao[k]), G = we.add5H(ut, H, L, W, Rk[k], ko[k]), b = ut | 0, C = we.rotrSH(r, s, 28) ^ we.rotrBH(r, s, 34) ^ we.rotrBH(r, s, 39), j = we.rotrSL(r, s, 28) ^ we.rotrBL(r, s, 34) ^ we.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = we.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = we.add3L(b, j, nt);
      r = we.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = we.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = we.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = we.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = we.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = we.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = we.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = we.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = we.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    ko.fill(0), Ao.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Vk = class extends Eu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Gk = class extends Eu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Xk = class extends Eu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ui(() => new Eu());
Ui(() => new Vk());
Ui(() => new Gk());
Ui(() => new Xk());
var Yl = { exports: {} };
Yl.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", c = "[object Date]", d = "[object Error]", f = "[object Function]", u = "[object GeneratorFunction]", w = "[object Map]", y = "[object Number]", v = "[object Object]", m = "[object Promise]", $ = "[object RegExp]", H = "[object Set]", O = "[object String]", k = "[object Symbol]", L = "[object WeakMap]", B = "[object ArrayBuffer]", W = "[object DataView]", at = "[object Float32Array]", ut = "[object Float64Array]", G = "[object Int8Array]", b = "[object Int16Array]", C = "[object Int32Array]", j = "[object Uint8Array]", U = "[object Uint8ClampedArray]", nt = "[object Uint16Array]", J = "[object Uint32Array]", Ft = /[\\^$.*+?()[\]{}|]/g, Ht = /\w*$/, Rt = /^\[object .+?Constructor\]$/, T = /^(?:0|[1-9]\d*)$/, _ = {};
  _[o] = _[i] = _[B] = _[W] = _[a] = _[c] = _[at] = _[ut] = _[G] = _[b] = _[C] = _[w] = _[y] = _[v] = _[$] = _[H] = _[O] = _[k] = _[j] = _[U] = _[nt] = _[J] = !0, _[d] = _[f] = _[L] = !1;
  var wt = typeof fr == "object" && fr && fr.Object === Object && fr, jt = typeof self == "object" && self && self.Object === Object && self, $t = wt || jt || Function("return this")(), _t = e && !e.nodeType && e, te = _t && !0 && t && !t.nodeType && t, A = te && te.exports === _t;
  function X(x, N) {
    return x.set(N[0], N[1]), x;
  }
  function rt(x, N) {
    return x.add(N), x;
  }
  function M(x, N) {
    for (var et = -1, mt = x ? x.length : 0; ++et < mt && N(x[et], et, x) !== !1; )
      ;
    return x;
  }
  function st(x, N) {
    for (var et = -1, mt = N.length, Ne = x.length; ++et < mt; )
      x[Ne + et] = N[et];
    return x;
  }
  function ot(x, N, et, mt) {
    for (var Ne = -1, Ze = x ? x.length : 0; ++Ne < Ze; )
      et = N(et, x[Ne], Ne, x);
    return et;
  }
  function Z(x, N) {
    for (var et = -1, mt = Array(x); ++et < x; )
      mt[et] = N(et);
    return mt;
  }
  function Q(x, N) {
    return x == null ? void 0 : x[N];
  }
  function lt(x) {
    var N = !1;
    if (x != null && typeof x.toString != "function")
      try {
        N = !!(x + "");
      } catch {
      }
    return N;
  }
  function zt(x) {
    var N = -1, et = Array(x.size);
    return x.forEach(function(mt, Ne) {
      et[++N] = [Ne, mt];
    }), et;
  }
  function Vt(x, N) {
    return function(et) {
      return x(N(et));
    };
  }
  function ce(x) {
    var N = -1, et = Array(x.size);
    return x.forEach(function(mt) {
      et[++N] = mt;
    }), et;
  }
  var St = Array.prototype, vt = Function.prototype, pe = Object.prototype, le = $t["__core-js_shared__"], R = function() {
    var x = /[^.]+$/.exec(le && le.keys && le.keys.IE_PROTO || "");
    return x ? "Symbol(src)_1." + x : "";
  }(), D = vt.toString, K = pe.hasOwnProperty, Y = pe.toString, it = RegExp(
    "^" + D.call(K).replace(Ft, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), ee = A ? $t.Buffer : void 0, Gt = $t.Symbol, ue = $t.Uint8Array, Xe = Vt(Object.getPrototypeOf, Object), re = Object.create, Ct = pe.propertyIsEnumerable, He = St.splice, rn = Object.getOwnPropertySymbols, $e = ee ? ee.isBuffer : void 0, Rn = Vt(Object.keys, Object), Wn = Fr($t, "DataView"), ze = Fr($t, "Map"), We = Fr($t, "Promise"), Ln = Fr($t, "Set"), _e = Fr($t, "WeakMap"), sn = Fr(Object, "create"), Bs = Vn(Wn), qr = Vn(ze), I = Vn(We), z = Vn(Ln), q = Vn(_e), V = Gt ? Gt.prototype : void 0, dt = V ? V.valueOf : void 0;
  function yt(x) {
    var N = -1, et = x ? x.length : 0;
    for (this.clear(); ++N < et; ) {
      var mt = x[N];
      this.set(mt[0], mt[1]);
    }
  }
  function qt() {
    this.__data__ = sn ? sn(null) : {};
  }
  function Dt(x) {
    return this.has(x) && delete this.__data__[x];
  }
  function ne(x) {
    var N = this.__data__;
    if (sn) {
      var et = N[x];
      return et === r ? void 0 : et;
    }
    return K.call(N, x) ? N[x] : void 0;
  }
  function Ue(x) {
    var N = this.__data__;
    return sn ? N[x] !== void 0 : K.call(N, x);
  }
  function de(x, N) {
    var et = this.__data__;
    return et[x] = sn && N === void 0 ? r : N, this;
  }
  yt.prototype.clear = qt, yt.prototype.delete = Dt, yt.prototype.get = ne, yt.prototype.has = Ue, yt.prototype.set = de;
  function Ie(x) {
    var N = -1, et = x ? x.length : 0;
    for (this.clear(); ++N < et; ) {
      var mt = x[N];
      this.set(mt[0], mt[1]);
    }
  }
  function Te() {
    this.__data__ = [];
  }
  function Le(x) {
    var N = this.__data__, et = vr(N, x);
    if (et < 0)
      return !1;
    var mt = N.length - 1;
    return et == mt ? N.pop() : He.call(N, et, 1), !0;
  }
  function vn(x) {
    var N = this.__data__, et = vr(N, x);
    return et < 0 ? void 0 : N[et][1];
  }
  function yn(x) {
    return vr(this.__data__, x) > -1;
  }
  function un(x, N) {
    var et = this.__data__, mt = vr(et, x);
    return mt < 0 ? et.push([x, N]) : et[mt][1] = N, this;
  }
  Ie.prototype.clear = Te, Ie.prototype.delete = Le, Ie.prototype.get = vn, Ie.prototype.has = yn, Ie.prototype.set = un;
  function on(x) {
    var N = -1, et = x ? x.length : 0;
    for (this.clear(); ++N < et; ) {
      var mt = x[N];
      this.set(mt[0], mt[1]);
    }
  }
  function ls() {
    this.__data__ = {
      hash: new yt(),
      map: new (ze || Ie)(),
      string: new yt()
    };
  }
  function Mn(x) {
    return Ns(this, x).delete(x);
  }
  function Hr(x) {
    return Ns(this, x).get(x);
  }
  function P(x) {
    return Ns(this, x).has(x);
  }
  function kt(x, N) {
    return Ns(this, x).set(x, N), this;
  }
  on.prototype.clear = ls, on.prototype.delete = Mn, on.prototype.get = Hr, on.prototype.has = P, on.prototype.set = kt;
  function fe(x) {
    this.__data__ = new Ie(x);
  }
  function Ws() {
    this.__data__ = new Ie();
  }
  function Zo(x) {
    return this.__data__.delete(x);
  }
  function _s(x) {
    return this.__data__.get(x);
  }
  function Ur(x) {
    return this.__data__.has(x);
  }
  function ir(x, N) {
    var et = this.__data__;
    if (et instanceof Ie) {
      var mt = et.__data__;
      if (!ze || mt.length < n - 1)
        return mt.push([x, N]), this;
      et = this.__data__ = new on(mt);
    }
    return et.set(x, N), this;
  }
  fe.prototype.clear = Ws, fe.prototype.delete = Zo, fe.prototype.get = _s, fe.prototype.has = Ur, fe.prototype.set = ir;
  function Zn(x, N) {
    var et = ro(x) || ti(x) ? Z(x.length, String) : [], mt = et.length, Ne = !!mt;
    for (var Ze in x)
      K.call(x, Ze) && !(Ne && (Ze == "length" || Zr(Ze, mt))) && et.push(Ze);
    return et;
  }
  function us(x, N, et) {
    var mt = x[N];
    (!(K.call(x, N) && no(mt, et)) || et === void 0 && !(N in x)) && (x[N] = et);
  }
  function vr(x, N) {
    for (var et = x.length; et--; )
      if (no(x[et][0], N))
        return et;
    return -1;
  }
  function Ra(x, N) {
    return x && zn(N, ct(N), x);
  }
  function ds(x, N, et, mt, Ne, Ze, ar) {
    var Gn;
    if (mt && (Gn = Ze ? mt(x, Ne, Ze, ar) : mt(x)), Gn !== void 0)
      return Gn;
    if (!pt(x))
      return x;
    var Xi = ro(x);
    if (Xi) {
      if (Gn = dn(x), !N)
        return gr(x, Gn);
    } else {
      var so = Jn(x), Ae = so == f || so == u;
      if (S(x))
        return Zs(x, N);
      if (so == v || so == o || Ae && !Ze) {
        if (lt(x))
          return Ze ? x : {};
        if (Gn = Nn(Ae ? {} : x), !N)
          return to(x, Ra(Gn, x));
      } else {
        if (!_[so])
          return Ze ? x : {};
        Gn = eo(x, so, ds, N);
      }
    }
    ar || (ar = new fe());
    var ei = ar.get(x);
    if (ei)
      return ei;
    if (ar.set(x, Gn), !Xi)
      var Dc = et ? Dr(x) : ct(x);
    return M(Dc || x, function(Xa, Ki) {
      Dc && (Ki = Xa, Xa = x[Ki]), us(Gn, Ki, ds(Xa, N, et, mt, Ki, x, ar));
    }), Gn;
  }
  function Ms(x) {
    return pt(x) ? re(x) : {};
  }
  function za(x, N, et) {
    var mt = N(x);
    return ro(x) ? mt : st(mt, et(x));
  }
  function Ce(x) {
    return Y.call(x);
  }
  function pr(x) {
    if (!pt(x) || Va(x))
      return !1;
    var N = E(x) || lt(x) ? it : Rt;
    return N.test(Vn(x));
  }
  function zi(x) {
    if (!Cn(x))
      return Rn(x);
    var N = [];
    for (var et in Object(x))
      K.call(x, et) && et != "constructor" && N.push(et);
    return N;
  }
  function Zs(x, N) {
    if (N)
      return x.slice();
    var et = new x.constructor(x.length);
    return x.copy(et), et;
  }
  function Js(x) {
    var N = new x.constructor(x.byteLength);
    return new ue(N).set(new ue(x)), N;
  }
  function Wr(x, N) {
    var et = N ? Js(x.buffer) : x.buffer;
    return new x.constructor(et, x.byteOffset, x.byteLength);
  }
  function fs(x, N, et) {
    var mt = N ? et(zt(x), !0) : zt(x);
    return ot(mt, X, new x.constructor());
  }
  function Or(x) {
    var N = new x.constructor(x.source, Ht.exec(x));
    return N.lastIndex = x.lastIndex, N;
  }
  function Qs(x, N, et) {
    var mt = N ? et(ce(x), !0) : ce(x);
    return ot(mt, rt, new x.constructor());
  }
  function Vi(x) {
    return dt ? Object(dt.call(x)) : {};
  }
  function Jo(x, N) {
    var et = N ? Js(x.buffer) : x.buffer;
    return new x.constructor(et, x.byteOffset, x.length);
  }
  function gr(x, N) {
    var et = -1, mt = x.length;
    for (N || (N = Array(mt)); ++et < mt; )
      N[et] = x[et];
    return N;
  }
  function zn(x, N, et, mt) {
    et || (et = {});
    for (var Ne = -1, Ze = N.length; ++Ne < Ze; ) {
      var ar = N[Ne], Gn = void 0;
      us(et, ar, Gn === void 0 ? x[ar] : Gn);
    }
    return et;
  }
  function to(x, N) {
    return zn(x, Ps(x), N);
  }
  function Dr(x) {
    return za(x, ct, Ps);
  }
  function Ns(x, N) {
    var et = x.__data__;
    return Qo(N) ? et[typeof N == "string" ? "string" : "hash"] : et.map;
  }
  function Fr(x, N) {
    var et = Q(x, N);
    return pr(et) ? et : void 0;
  }
  var Ps = rn ? Vt(rn, Object) : Xt, Jn = Ce;
  (Wn && Jn(new Wn(new ArrayBuffer(1))) != W || ze && Jn(new ze()) != w || We && Jn(We.resolve()) != m || Ln && Jn(new Ln()) != H || _e && Jn(new _e()) != L) && (Jn = function(x) {
    var N = Y.call(x), et = N == v ? x.constructor : void 0, mt = et ? Vn(et) : void 0;
    if (mt)
      switch (mt) {
        case Bs:
          return W;
        case qr:
          return w;
        case I:
          return m;
        case z:
          return H;
        case q:
          return L;
      }
    return N;
  });
  function dn(x) {
    var N = x.length, et = x.constructor(N);
    return N && typeof x[0] == "string" && K.call(x, "index") && (et.index = x.index, et.input = x.input), et;
  }
  function Nn(x) {
    return typeof x.constructor == "function" && !Cn(x) ? Ms(Xe(x)) : {};
  }
  function eo(x, N, et, mt) {
    var Ne = x.constructor;
    switch (N) {
      case B:
        return Js(x);
      case a:
      case c:
        return new Ne(+x);
      case W:
        return Wr(x, mt);
      case at:
      case ut:
      case G:
      case b:
      case C:
      case j:
      case U:
      case nt:
      case J:
        return Jo(x, mt);
      case w:
        return fs(x, mt, et);
      case y:
      case O:
        return new Ne(x);
      case $:
        return Or(x);
      case H:
        return Qs(x, mt, et);
      case k:
        return Vi(x);
    }
  }
  function Zr(x, N) {
    return N = N ?? s, !!N && (typeof x == "number" || T.test(x)) && x > -1 && x % 1 == 0 && x < N;
  }
  function Qo(x) {
    var N = typeof x;
    return N == "string" || N == "number" || N == "symbol" || N == "boolean" ? x !== "__proto__" : x === null;
  }
  function Va(x) {
    return !!R && R in x;
  }
  function Cn(x) {
    var N = x && x.constructor, et = typeof N == "function" && N.prototype || pe;
    return x === et;
  }
  function Vn(x) {
    if (x != null) {
      try {
        return D.call(x);
      } catch {
      }
      try {
        return x + "";
      } catch {
      }
    }
    return "";
  }
  function Ga(x) {
    return ds(x, !0, !0);
  }
  function no(x, N) {
    return x === N || x !== x && N !== N;
  }
  function ti(x) {
    return Gi(x) && K.call(x, "callee") && (!Ct.call(x, "callee") || Y.call(x) == o);
  }
  var ro = Array.isArray;
  function Jr(x) {
    return x != null && tt(x.length) && !E(x);
  }
  function Gi(x) {
    return Yt(x) && Jr(x);
  }
  var S = $e || Ut;
  function E(x) {
    var N = pt(x) ? Y.call(x) : "";
    return N == f || N == u;
  }
  function tt(x) {
    return typeof x == "number" && x > -1 && x % 1 == 0 && x <= s;
  }
  function pt(x) {
    var N = typeof x;
    return !!x && (N == "object" || N == "function");
  }
  function Yt(x) {
    return !!x && typeof x == "object";
  }
  function ct(x) {
    return Jr(x) ? Zn(x) : zi(x);
  }
  function Xt() {
    return [];
  }
  function Ut() {
    return !1;
  }
  t.exports = Ga;
})(Yl, Yl.exports);
var Kk = Yl.exports;
const jm = /* @__PURE__ */ Jy(Kk);
var lf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(lf || (lf = {}));
function Yk(t, e) {
  return { type: lf.Address, version: t, hash160: e };
}
function qk(t) {
  return Oi.c32address(t.version, t.hash160);
}
const Wk = (t) => xk(Mm(t)), Zk = (t) => Qt(Wk(t));
Sn.hmacSha256Sync = (t, ...e) => {
  const n = Bm.create(Mm, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Jk(t, e = "mainnet") {
  e = Im(e), t = typeof t == "string" ? Pe(t) : t;
  const n = fk(Rs.P2PKH, e), r = Yk(n, Zk(t));
  return qk(r);
}
function Qk(t, e) {
  const n = qn.decodeToken(t), r = n.payload;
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
  const s = r.issuer.publicKey, o = Jk(s);
  if (e !== s) {
    if (e !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new qn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function tA(t, e = null) {
  let n;
  e ? n = Qk(t, e) : n = qn.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const z0 = "_blockstackDidCheckEchoReply", eA = "echoReply", nA = "authContinuation";
function rA(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function sA() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[z0];
  if (typeof e == "boolean")
    return e;
  const n = rA(t.location.search), r = n[eA];
  if (r) {
    t[z0] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const o = n[nA];
      t.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class uf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new cw();
    else
      throw new G2("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new A0(e.sessionOptions) : this.store = new A0() : e ? this.store = new k0(e.sessionOptions) : this.store = new k0();
  }
  makeAuthRequestToken(e, n, r, s, o, i = K2().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new Wd("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, o = o || c.appDomain, zv(e, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = Rv();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = sh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (sA())
        return ca.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      ca.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = yx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Vc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = qn.decodeToken(e).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Yv(e))
      throw new Vc("Invalid authentication response.");
    let a = o.private_key, c = o.core_token;
    if (td(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await S0(s, o.private_key);
          } catch {
            if (ca.warn("Failed decryption of appPrivateKey, will try to use as given"), !Sn.isValidPrivateKey(o.private_key))
              throw new Vc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await S0(s, c);
          } catch {
            ca.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Vc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = ox, f;
    td(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), td(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Am(o.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, w = o.profile_url;
    if (!u.profile && w) {
      const y = await n(w);
      if (!y.ok)
        u.profile = Object.assign({}, R2);
      else {
        const v = await y.text(), m = JSON.parse(v);
        u.profile = tA(m[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new Wd("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), ov(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), iv(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
uf.prototype.makeAuthRequest = uf.prototype.makeAuthRequestToken;
const oA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], iA = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = oA(), n = t.filter((r) => e.find((o) => o.id === r.id) ? !1 : !!$u(r.id));
  return e.concat(n);
}, $u = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), Rm = "STX_PROVIDER", Ai = () => typeof window > "u" ? null : window.localStorage.getItem(Rm), aA = (t) => {
  typeof window < "u" && window.localStorage.setItem(Rm, t);
}, cA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function lA(t, e) {
  const n = {};
  return Object.assign(n, cA, e), await fetch(t, n);
}
function uA(t) {
  let e = lA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function dA(...t) {
  const { fetchLib: e, middlewares: n } = uA(t);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: e,
        ...i
      })) ?? i);
    let a = await e(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: e,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var Ia;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ia || (Ia = {}));
var Ei;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Ei || (Ei = {}));
var V0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(V0 || (V0 = {}));
const fA = "https://api.mainnet.hiro.so", hA = "https://api.testnet.hiro.so", pA = "http://localhost:3999", gA = ["mainnet", "testnet", "devnet", "mocknet"];
class $i {
  constructor(e) {
    this.version = Ei.Mainnet, this.chainId = Ia.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ei.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? dA();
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
$i.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new df();
    case "testnet":
      return new ff();
    case "devnet":
      return new yA();
    case "mocknet":
      return new zm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${gA.join(", ")}`);
  }
};
$i.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : $i.fromName(t);
class df extends $i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? fA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Mainnet, this.chainId = Ia.Mainnet;
  }
}
class ff extends $i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? hA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Testnet, this.chainId = Ia.Testnet;
  }
}
class zm extends $i {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? pA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = Ei.Testnet, this.chainId = Ia.Testnet;
  }
}
const yA = zm;
var Ii;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Ii || (Ii = {}));
var ql;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(ql || (ql = {}));
Ii.Mainnet;
var Li;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Li || (Li = {}));
var Ci;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ci || (Ci = {}));
Li.Mainnet;
const wA = {
  chainId: Ii.Mainnet,
  transactionVersion: Li.Mainnet,
  peerNetworkId: ql.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ci.MainnetSingleSig,
    multiSig: Ci.MainnetMultiSig
  },
  client: { baseUrl: ow }
}, hf = {
  chainId: Ii.Testnet,
  transactionVersion: Li.Testnet,
  peerNetworkId: ql.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ci.TestnetSingleSig,
    multiSig: Ci.TestnetMultiSig
  },
  client: { baseUrl: iw }
}, Bl = {
  ...hf,
  addressVersion: { ...hf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: aw }
}, mA = {
  ...Bl,
  addressVersion: { ...Bl.addressVersion },
  client: { ...Bl.client }
};
function bA(t) {
  switch (t) {
    case "mainnet":
      return wA;
    case "testnet":
      return hf;
    case "devnet":
      return Bl;
    case "mocknet":
      return mA;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function xA(t) {
  return typeof t == "string" ? bA(t) : t;
}
function SA(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const G0 = /* @__PURE__ */ new Map();
function Vm(t, e) {
  const n = G0.get(t);
  if (n !== void 0)
    return n(e);
  const r = SA(t);
  return G0.set(t, r), Vm(t, e);
}
let nn = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Pe(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return fx(this.readBytes(4), 0);
  }
  readUInt8() {
    return ux(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return cx(this.readBytes(2), 0);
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
    if (Vm(e, r))
      return r;
    throw n(r);
  }
};
const vA = 128, kA = 128, Gm = 16, gi = 32, pf = 80, Iu = 65, AA = 32, EA = 64, Wl = 34, $A = 1 + 16 * 1024 * 1024, IA = 165, LA = 16, CA = 16, TA = 20, BA = CA + 2 + TA, _A = BA + 4, MA = $A + (IA + LA * _A);
var Ge;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ge || (Ge = {}));
var gf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(gf || (gf = {}));
var $r;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})($r || ($r = {}));
const ad = ["onChainOnly", "offChainOnly", "any"];
ad[0] + "", $r.OnChainOnly, ad[1] + "", $r.OffChainOnly, ad[2] + "", $r.Any, $r.OnChainOnly + "", $r.OnChainOnly, $r.OffChainOnly + "", $r.OffChainOnly, $r.Any + "", $r.Any;
var Zl;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(Zl || (Zl = {}));
var an;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(an || (an = {}));
var bn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(bn || (bn = {}));
var Je;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Je || (Je = {}));
var pn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(pn || (pn = {}));
var hc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(hc || (hc = {}));
var yf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(yf || (yf = {}));
var wf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(wf || (wf = {}));
var dr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(dr || (dr = {}));
var X0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(X0 || (X0 = {}));
var mf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(mf || (mf = {}));
var rs;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(rs || (rs = {}));
var K0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(K0 || (K0 = {}));
let Lu = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, la = class extends Lu {
  constructor(e) {
    super(e);
  }
}, cr = class extends Lu {
  constructor(e) {
    super(e);
  }
}, Jl = class extends Lu {
  constructor(e) {
    super(e);
  }
}, ui = class extends Lu {
  constructor(e) {
    super(e);
  }
};
function bf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function NA(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Xm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function PA(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  bf(t.outputLen), bf(t.blockLen);
}
function HA(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function UA(t, e) {
  Xm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const di = {
  number: bf,
  bool: NA,
  bytes: Xm,
  hash: PA,
  exists: HA,
  output: UA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const cd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ys = (t, e) => t << 32 - e | t >>> e, OA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!OA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function DA(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function kh(t) {
  if (typeof t == "string" && (t = DA(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Km = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Di(t) {
  const e = (r) => t().update(kh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Ym = class extends Km {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, di.hash(e);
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
    return di.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    di.exists(this), di.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const qm = (t, e, n) => new Ym(t, e).update(n).digest();
qm.create = (t, e) => new Ym(t, e);
function FA(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let Ah = class extends Km {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = cd(this.buffer);
  }
  update(e) {
    di.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = kh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = cd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    di.exists(this), di.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    FA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = cd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const jA = (t, e, n) => t & e ^ ~t & n, RA = (t, e, n) => t & e ^ t & n ^ e & n, zA = new Uint32Array([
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
]), Eo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), $o = new Uint32Array(64);
let Wm = class extends Ah {
  constructor() {
    super(64, 32, 8, !1), this.A = Eo[0] | 0, this.B = Eo[1] | 0, this.C = Eo[2] | 0, this.D = Eo[3] | 0, this.E = Eo[4] | 0, this.F = Eo[5] | 0, this.G = Eo[6] | 0, this.H = Eo[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      $o[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = $o[u - 15], y = $o[u - 2], v = ys(w, 7) ^ ys(w, 18) ^ w >>> 3, m = ys(y, 17) ^ ys(y, 19) ^ y >>> 10;
      $o[u] = m + $o[u - 7] + v + $o[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ys(a, 6) ^ ys(a, 11) ^ ys(a, 25), y = f + w + jA(a, c, d) + zA[u] + $o[u] | 0, m = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + RA(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    $o.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, VA = class extends Wm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Eh = Di(() => new Wm());
Di(() => new VA());
const GA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Zm = Uint8Array.from({ length: 16 }, (t, e) => e), XA = Zm.map((t) => (9 * t + 5) % 16);
let $h = [Zm], Ih = [XA];
for (let t = 0; t < 4; t++)
  for (let e of [$h, Ih])
    e.push(e[t].map((n) => GA[n]));
const Jm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), KA = $h.map((t, e) => t.map((n) => Jm[e][n])), YA = Ih.map((t, e) => t.map((n) => Jm[e][n])), qA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), WA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), sl = (t, e) => t << e | t >>> 32 - e;
function Y0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const ol = new Uint32Array(16);
let ZA = class extends Ah {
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
      ol[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = qA[y], $ = WA[y], H = $h[y], O = Ih[y], k = KA[y], L = YA[y];
      for (let B = 0; B < 16; B++) {
        const W = sl(r + Y0(y, o, a, d) + ol[H[B]] + m, k[B]) + u | 0;
        r = u, u = d, d = sl(a, 10) | 0, a = o, o = W;
      }
      for (let B = 0; B < 16; B++) {
        const W = sl(s + Y0(v, i, c, f) + ol[O[B]] + $, L[B]) + w | 0;
        s = w, w = f, f = sl(c, 10) | 0, c = i, i = W;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    ol.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const JA = Di(() => new ZA()), il = BigInt(2 ** 32 - 1), xf = BigInt(32);
function Qm(t, e = !1) {
  return e ? { h: Number(t & il), l: Number(t >> xf & il) } : { h: Number(t >> xf & il) | 0, l: Number(t & il) | 0 };
}
function QA(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Qm(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const t3 = (t, e) => BigInt(t >>> 0) << xf | BigInt(e >>> 0), e3 = (t, e, n) => t >>> n, n3 = (t, e, n) => t << 32 - n | e >>> n, r3 = (t, e, n) => t >>> n | e << 32 - n, s3 = (t, e, n) => t << 32 - n | e >>> n, o3 = (t, e, n) => t << 64 - n | e >>> n - 32, i3 = (t, e, n) => t >>> n - 32 | e << 64 - n, a3 = (t, e) => e, c3 = (t, e) => t, l3 = (t, e, n) => t << n | e >>> 32 - n, u3 = (t, e, n) => e << n | t >>> 32 - n, d3 = (t, e, n) => e << n - 32 | t >>> 64 - n, f3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function h3(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const p3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), g3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, y3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), w3 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, m3 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), b3 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, me = {
  fromBig: Qm,
  split: QA,
  toBig: t3,
  shrSH: e3,
  shrSL: n3,
  rotrSH: r3,
  rotrSL: s3,
  rotrBH: o3,
  rotrBL: i3,
  rotr32H: a3,
  rotr32L: c3,
  rotlSH: l3,
  rotlSL: u3,
  rotlBH: d3,
  rotlBL: f3,
  add: h3,
  add3L: p3,
  add3H: g3,
  add4L: y3,
  add4H: w3,
  add5H: b3,
  add5L: m3
}, [x3, S3] = me.split([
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
].map((t) => BigInt(t))), Io = new Uint32Array(80), Lo = new Uint32Array(80);
let Cu = class extends Ah {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Io[k] = e.getUint32(n), Lo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Io[k - 15] | 0, B = Lo[k - 15] | 0, W = me.rotrSH(L, B, 1) ^ me.rotrSH(L, B, 8) ^ me.shrSH(L, B, 7), at = me.rotrSL(L, B, 1) ^ me.rotrSL(L, B, 8) ^ me.shrSL(L, B, 7), ut = Io[k - 2] | 0, G = Lo[k - 2] | 0, b = me.rotrSH(ut, G, 19) ^ me.rotrBH(ut, G, 61) ^ me.shrSH(ut, G, 6), C = me.rotrSL(ut, G, 19) ^ me.rotrBL(ut, G, 61) ^ me.shrSL(ut, G, 6), j = me.add4L(at, C, Lo[k - 7], Lo[k - 16]), U = me.add4H(j, W, b, Io[k - 7], Io[k - 16]);
      Io[k] = U | 0, Lo[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = me.rotrSH(u, w, 14) ^ me.rotrSH(u, w, 18) ^ me.rotrBH(u, w, 41), B = me.rotrSL(u, w, 14) ^ me.rotrSL(u, w, 18) ^ me.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = me.add5L(O, B, at, S3[k], Lo[k]), G = me.add5H(ut, H, L, W, x3[k], Io[k]), b = ut | 0, C = me.rotrSH(r, s, 28) ^ me.rotrBH(r, s, 34) ^ me.rotrBH(r, s, 39), j = me.rotrSL(r, s, 28) ^ me.rotrBL(r, s, 34) ^ me.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = me.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = me.add3L(b, j, nt);
      r = me.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = me.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = me.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = me.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = me.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = me.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = me.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = me.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = me.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    Io.fill(0), Lo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, v3 = class extends Cu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, k3 = class extends Cu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, A3 = class extends Cu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Di(() => new Cu());
Di(() => new v3());
const E3 = Di(() => new k3());
Di(() => new A3());
var Be;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Be || (Be = {}));
var _n;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(_n || (_n = {}));
function Lh(t) {
  return _n[t];
}
const $3 = () => ({ type: Be.BoolTrue }), I3 = () => ({ type: Be.BoolFalse }), L3 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Be.Buffer, value: Qt(t) };
}, q0 = BigInt("0xffffffffffffffffffffffffffffffff"), C3 = BigInt(0), W0 = BigInt("0x7fffffffffffffffffffffffffffffff"), Z0 = BigInt("-170141183460469231731687303715884105728"), T3 = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = Jd(Pe(t))), Sr(t, Uint8Array) && (t = Jd(t));
  const e = or(t);
  if (e > W0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${W0}`);
  if (e < Z0)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Z0}`);
  return { type: Be.Int, value: e };
}, B3 = (t) => {
  const e = or(t);
  if (e < C3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > q0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${q0}`);
  return { type: Be.UInt, value: e };
};
function _3(t) {
  return { type: Be.List, value: t };
}
function tb() {
  return { type: Be.OptionalNone };
}
function eb(t) {
  return { type: Be.OptionalSome, value: t };
}
var Mt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Mt || (Mt = {}));
function M3() {
  return {
    type: Mt.Address,
    version: Ci.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function J0(t) {
  if (t && ub(t, Wl))
    throw new Error(`Memo exceeds maximum length of ${Wl} bytes`);
  return { type: Mt.MemoString, content: t };
}
function Ch(t, e) {
  return {
    type: Mt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function Sf(t) {
  if (Pe(t).byteLength != Iu)
    throw Error("Invalid signature");
  return {
    type: Mt.MessageSignature,
    data: t
  };
}
function N3(t, e, n) {
  return typeof t == "string" && (t = W3(t)), typeof n == "string" && (n = J0(n)), {
    type: Mt.Payload,
    payloadType: Ge.TokenTransfer,
    recipient: t,
    amount: or(e),
    memo: n ?? J0("")
  };
}
function P3(t, e, n, r) {
  return typeof e == "string" && (e = as(e)), typeof n == "string" && (n = as(n)), {
    type: Mt.Payload,
    payloadType: Ge.ContractCall,
    contractAddress: typeof t == "string" ? Wo(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function H3(t) {
  return as(t, 4, 1e5);
}
function Q0(t, e, n) {
  return typeof t == "string" && (t = as(t)), typeof e == "string" && (e = H3(e)), typeof n == "number" ? {
    type: Mt.Payload,
    payloadType: Ge.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Mt.Payload,
    payloadType: Ge.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function U3() {
  return { type: Mt.Payload, payloadType: Ge.PoisonMicroblock };
}
function tg(t, e) {
  if (t.byteLength != gi)
    throw Error(`Coinbase buffer size must be ${gi} bytes`);
  return e != null ? {
    type: Mt.Payload,
    payloadType: Ge.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Mt.Payload,
    payloadType: Ge.Coinbase,
    coinbaseBytes: t
  };
}
function O3(t, e, n) {
  if (t.byteLength != gi)
    throw Error(`Coinbase buffer size must be ${gi} bytes`);
  if (n.byteLength != pf)
    throw Error(`VRF proof buffer size must be ${pf} bytes`);
  return {
    type: Mt.Payload,
    payloadType: Ge.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Be.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function D3(t, e, n, r, s, o, i) {
  return {
    type: Mt.Payload,
    payloadType: Ge.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function as(t, e, n) {
  const r = e || 1, s = n || vA;
  if (ub(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Mt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function F3(t, e, n) {
  return {
    type: Mt.Asset,
    address: Wo(t),
    contractName: as(e),
    assetName: as(n)
  };
}
function Wo(t) {
  const e = Oi.c32addressDecode(t);
  return {
    type: Mt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function j3(t, e) {
  const n = Wo(t), r = as(e);
  return {
    type: Mt.Principal,
    prefix: dr.Contract,
    address: n,
    contractName: r
  };
}
function R3(t) {
  const e = Wo(t);
  return {
    type: Mt.Principal,
    prefix: dr.Standard,
    address: e
  };
}
function ua(t, e) {
  return {
    pubKeyEncoding: t,
    type: Mt.TransactionAuthField,
    contents: e
  };
}
function Fs(t) {
  switch (t.type) {
    case Mt.Address:
      return Hc(t);
    case Mt.Principal:
      return nb(t);
    case Mt.LengthPrefixedString:
      return Ca(t);
    case Mt.MemoString:
      return V3(t);
    case Mt.Asset:
      return sb(t);
    case Mt.PostCondition:
      return ib(t);
    case Mt.PublicKey:
      return Af(t);
    case Mt.LengthPrefixedList:
      return Th(t);
    case Mt.Payload:
      return ab(t);
    case Mt.TransactionAuthField:
      return q3(t);
    case Mt.MessageSignature:
      return Bh(t);
  }
}
function Hc(t) {
  const e = [];
  return e.push(Pe(Bc(t.version, 1))), e.push(Pe(t.hash160)), An(e);
}
function La(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = gu(Qt(e.readBytes(1))), r = Qt(e.readBytes(20));
  return { type: Mt.Address, version: n, hash160: r };
}
function nb(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === dr.Standard || t.prefix === dr.Contract) && e.push(Hc(t.address)), t.prefix === dr.Contract && e.push(Ca(t.contractName)), An(e);
}
function z3(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = e.readUInt8Enum(dr, (o) => {
    throw new cr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === dr.Origin)
    return { type: Mt.Principal, prefix: n };
  const r = La(e);
  if (n === dr.Standard)
    return { type: Mt.Principal, prefix: n, address: r };
  const s = Vr(e);
  return {
    type: Mt.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Ca(t) {
  const e = [], n = Pi(t.content), r = n.byteLength;
  return e.push(Pe(Bc(r, t.lengthPrefixBytes))), e.push(n), An(e);
}
function Vr(t, e, n) {
  e = e || 1;
  const r = Sr(t, nn) ? t : new nn(t), s = gu(Qt(r.readBytes(e))), o = _c(r.readBytes(s));
  return as(o, e, n ?? 128);
}
function V3(t) {
  const e = [], n = Pi(t.content), r = m4(Qt(n), Wl * 2);
  return e.push(Pe(r)), An(e);
}
function rb(t) {
  const e = Sr(t, nn) ? t : new nn(t);
  let n = _c(e.readBytes(Wl));
  return n = n.replace(/\u0000*$/, ""), { type: Mt.MemoString, content: n };
}
function sb(t) {
  const e = [];
  return e.push(Hc(t.address)), e.push(Ca(t.contractName)), e.push(Ca(t.assetName)), An(e);
}
function vf(t) {
  const e = Sr(t, nn) ? t : new nn(t);
  return {
    type: Mt.Asset,
    address: La(e),
    contractName: Vr(e),
    assetName: Vr(e)
  };
}
function Th(t) {
  const e = t.values, n = [];
  n.push(Pe(Bc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Fs(r));
  return An(n);
}
function ob(t, e, n) {
  const r = Sr(t, nn) ? t : new nn(t), s = gu(Qt(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Mt.Address:
        o.push(La(r));
        break;
      case Mt.LengthPrefixedString:
        o.push(Vr(r));
        break;
      case Mt.MemoString:
        o.push(rb(r));
        break;
      case Mt.Asset:
        o.push(vf(r));
        break;
      case Mt.PostCondition:
        o.push(X3(r));
        break;
      case Mt.PublicKey:
        o.push(Ef(r));
        break;
      case Mt.TransactionAuthField:
        o.push(Y3(r));
        break;
    }
  return Ch(o, n);
}
function G3(t) {
  return Qt(ib(t));
}
function ib(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(nb(t.principal)), (t.conditionType === an.Fungible || t.conditionType === an.NonFungible) && e.push(sb(t.asset)), t.conditionType === an.NonFungible && e.push(As(t.assetName)), e.push(t.conditionCode), t.conditionType === an.STX || t.conditionType === an.Fungible || t.conditionType === an.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new la("The post-condition amount may not be larger than 8 bytes");
    e.push(Yo(t.amount, 8));
  }
  return An(e);
}
function X3(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = e.readUInt8Enum(an, (a) => {
    throw new cr(`Could not read ${a} as PostConditionType`);
  }), r = z3(e);
  let s, o, i;
  switch (n) {
    case an.STX:
      return s = e.readUInt8Enum(hc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: an.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case an.Fungible:
      return o = vf(e), s = e.readUInt8Enum(hc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: an.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case an.NonFungible:
      o = vf(e);
      const a = Ss(e);
      return s = e.readUInt8Enum(yf, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Mt.PostCondition,
        conditionType: an.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case an.Staking:
      return s = e.readUInt8Enum(hc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Qt(e.readBytes(8))}`), {
        type: Mt.PostCondition,
        conditionType: an.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case an.PoX: {
      const c = e.readUInt8Enum(wf, (d) => {
        throw new cr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Mt.PostCondition,
        conditionType: an.PoX,
        principal: r,
        conditionCode: c
      };
    }
  }
}
function ab(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Ge.TokenTransfer:
      e.push(As(t.recipient)), e.push(Yo(t.amount, 8)), e.push(Fs(t.memo));
      break;
    case Ge.ContractCall:
      e.push(Fs(t.contractAddress)), e.push(Fs(t.contractName)), e.push(Fs(t.functionName));
      const n = new Uint8Array(4);
      bi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(As(r));
      });
      break;
    case Ge.SmartContract:
      e.push(Fs(t.contractName)), e.push(Fs(t.codeBody));
      break;
    case Ge.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Fs(t.contractName)), e.push(Fs(t.codeBody));
      break;
    case Ge.PoisonMicroblock:
      break;
    case Ge.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Ge.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(As(t.recipient));
      break;
    case Ge.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(As(t.recipient ? eb(t.recipient) : tb())), e.push(t.vrfProof);
      break;
    case Ge.TenureChange:
      e.push(Pe(t.tenureHash)), e.push(Pe(t.previousTenureHash)), e.push(Pe(t.burnViewHash)), e.push(Pe(t.previousTenureEnd)), e.push(bi(new Uint8Array(4), t.previousTenureBlocks)), e.push(dx(new Uint8Array(1), t.cause)), e.push(Pe(t.publicKeyHash));
      break;
  }
  return An(e);
}
function K3(t) {
  const e = Sr(t, nn) ? t : new nn(t);
  switch (e.readUInt8Enum(Ge, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Ge.TokenTransfer:
      const r = Ss(e), s = or(e.readBytes(8)), o = rb(e);
      return N3(r, s, o);
    case Ge.ContractCall:
      const i = La(e), a = Vr(e), c = Vr(e), d = [], f = e.readUInt32BE();
      for (let L = 0; L < f; L++) {
        const B = Ss(e);
        d.push(B);
      }
      return P3(i, a, c, d);
    case Ge.SmartContract:
      const u = Vr(e), w = Vr(e, 4, 1e5);
      return Q0(u, w);
    case Ge.VersionedSmartContract: {
      const L = e.readUInt8Enum(gf, (at) => {
        throw new Error(`Cannot recognize ClarityVersion: ${at}`);
      }), B = Vr(e), W = Vr(e, 4, MA);
      return Q0(B, W, L);
    }
    case Ge.PoisonMicroblock:
      return U3();
    case Ge.Coinbase: {
      const L = e.readBytes(gi);
      return tg(L);
    }
    case Ge.CoinbaseToAltRecipient: {
      const L = e.readBytes(gi), B = Ss(e);
      return tg(L, B);
    }
    case Ge.NakamotoCoinbase: {
      const L = e.readBytes(gi), B = Ss(e), W = e.readBytes(pf);
      return O3(L, B, W);
    }
    case Ge.TenureChange:
      const y = Qt(e.readBytes(20)), v = Qt(e.readBytes(20)), m = Qt(e.readBytes(20)), $ = Qt(e.readBytes(32)), H = e.readUInt32BE(), O = e.readUInt8Enum(mf, (L) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${L}`);
      }), k = Qt(e.readBytes(20));
      return D3(y, v, m, $, H, O, k);
  }
}
function kf(t) {
  const e = Sr(t, nn) ? t : new nn(t);
  return Sf(Qt(e.readBytes(Iu)));
}
function Y3(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = e.readUInt8Enum(rs, (r) => {
    throw new cr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case rs.PublicKeyCompressed:
      return ua(pn.Compressed, Ef(e));
    case rs.PublicKeyUncompressed:
      return ua(pn.Uncompressed, Ua(C4(Ef(e).data)));
    case rs.SignatureCompressed:
      return ua(pn.Compressed, kf(e));
    case rs.SignatureUncompressed:
      return ua(pn.Uncompressed, kf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Bh(t) {
  return Pe(t.data);
}
function q3(t) {
  const e = [];
  switch (t.contents.type) {
    case Mt.PublicKey:
      e.push(t.pubKeyEncoding === pn.Compressed ? rs.PublicKeyCompressed : rs.PublicKeyUncompressed), e.push(Pe(L4(t.contents.data)));
      break;
    case Mt.MessageSignature:
      e.push(t.pubKeyEncoding === pn.Compressed ? rs.SignatureCompressed : rs.SignatureUncompressed), e.push(Bh(t.contents));
      break;
  }
  return An(e);
}
function Af(t) {
  return t.data.slice();
}
function Ef(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = e.readUInt8(), r = n === 4 ? EA : AA;
  return Ua(An([n, e.readBytes(r)]));
}
function _h(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === Je.P2PKH || e === Je.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === Je.P2WPKH || e === Je.P2WSH || e === Je.P2WSHNonSequential) && !r.map((s) => s.data).every(Oa))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case Je.P2PKH:
      return al(t, b4(r[0].data));
    case Je.P2WPKH:
      return al(t, x4(r[0].data));
    case Je.P2SH:
    case Je.P2SHNonSequential:
      return al(t, S4(n, r.map(Af)));
    case Je.P2WSH:
    case Je.P2WSHNonSequential:
      return al(t, v4(n, r.map(Af)));
  }
}
function al(t, e) {
  return { type: Mt.Address, version: t, hash160: e };
}
function Mh(t) {
  return Oi.c32address(t.version, t.hash160);
}
function eg(t) {
  const [e, n, r] = t.split(/\.|::/);
  return F3(e, n, r);
}
function tc(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return j3(e, n);
  } else
    return R3(t);
}
function W3(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return Q3(e, n);
  } else
    return Z3(t);
}
function Z3(t) {
  const e = Wo(t);
  return { type: Be.PrincipalStandard, value: Mh(e) };
}
function J3(t) {
  return { type: Be.PrincipalStandard, value: Mh(t) };
}
function Q3(t, e) {
  const n = Wo(t), r = as(e);
  return cb(n, r);
}
function cb(t, e) {
  if (Pi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Be.PrincipalContract,
    value: `${Mh(t)}.${e.content}`
  };
}
function t4(t) {
  return { type: Be.ResponseErr, value: t };
}
function e4(t) {
  return { type: Be.ResponseOk, value: t };
}
const n4 = (t) => ({ type: Be.StringASCII, value: t }), r4 = (t) => ({ type: Be.StringUTF8, value: t });
function s4(t) {
  for (const e in t)
    if (!k4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Be.Tuple, value: t };
}
function Ss(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new nn(Pe(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new nn(t) : e = t;
  switch (e.readUInt8Enum(_n, (r) => {
    throw new cr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case _n.int:
      return T3(Jd(e.readBytes(16)));
    case _n.uint:
      return B3(e.readBytes(16));
    case _n.buffer:
      const r = e.readUInt32BE();
      return L3(e.readBytes(r));
    case _n.true:
      return $3();
    case _n.false:
      return I3();
    case _n.address:
      const s = La(e);
      return J3(s);
    case _n.contract:
      const o = La(e), i = Vr(e);
      return cb(o, i);
    case _n.ok:
      return e4(Ss(e));
    case _n.err:
      return t4(Ss(e));
    case _n.none:
      return tb();
    case _n.some:
      return eb(Ss(e));
    case _n.list:
      const a = e.readUInt32BE(), c = [];
      for (let m = 0; m < a; m++)
        c.push(Ss(e));
      return _3(c);
    case _n.tuple:
      const d = e.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const $ = Vr(e).content;
        if ($ === void 0)
          throw new cr('"content" is undefined');
        f[$] = Ss(e);
      }
      return s4(f);
    case _n.ascii:
      const u = e.readUInt32BE(), w = rx(e.readBytes(u));
      return n4(w);
    case _n.utf8:
      const y = e.readUInt32BE(), v = _c(e.readBytes(y));
      return r4(v);
    default:
      throw new cr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Ls(t, e) {
  return An([Lh(t), e]);
}
function o4(t) {
  return new Uint8Array([Lh(t.type)]);
}
function i4(t) {
  return t.type === Be.OptionalNone ? new Uint8Array([Lh(t.type)]) : Ls(t.type, As(t.value));
}
function a4(t) {
  const e = new Uint8Array(4);
  return bi(e, Math.ceil(t.value.length / 2), 0), Ls(t.type, $s(e, Pe(t.value)));
}
function c4(t) {
  const e = oh(J2(BigInt(t.value), BigInt(kA)), Gm);
  return Ls(t.type, e);
}
function l4(t) {
  const e = oh(BigInt(t.value), Gm);
  return Ls(t.type, e);
}
function u4(t) {
  return Ls(t.type, Hc(Wo(t.value)));
}
function d4(t) {
  const [e, n] = A4(t.value);
  return Ls(t.type, $s(Hc(Wo(e)), Ca(as(n))));
}
function f4(t) {
  return Ls(t.type, As(t.value));
}
function h4(t) {
  const e = [], n = new Uint8Array(4);
  bi(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = As(r);
    e.push(s);
  }
  return Ls(t.type, An(e));
}
function p4(t) {
  const e = [], n = new Uint8Array(4);
  bi(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = as(s);
    e.push(Ca(o));
    const i = As(t.value[s]);
    e.push(i);
  }
  return Ls(t.type, An(e));
}
function lb(t, e) {
  const n = [], r = e == "ascii" ? nx(t.value) : Pi(t.value), s = new Uint8Array(4);
  return bi(s, r.length, 0), n.push(s), n.push(r), Ls(t.type, An(n));
}
function g4(t) {
  return lb(t, "ascii");
}
function y4(t) {
  return lb(t, "utf8");
}
function ng(t) {
  return Qt(As(t));
}
function As(t) {
  switch (t.type) {
    case Be.BoolTrue:
    case Be.BoolFalse:
      return o4(t);
    case Be.OptionalNone:
    case Be.OptionalSome:
      return i4(t);
    case Be.Buffer:
      return a4(t);
    case Be.UInt:
      return l4(t);
    case Be.Int:
      return c4(t);
    case Be.PrincipalStandard:
      return u4(t);
    case Be.PrincipalContract:
      return d4(t);
    case Be.ResponseOk:
    case Be.ResponseErr:
      return f4(t);
    case Be.List:
      return h4(t);
    case Be.Tuple:
      return p4(t);
    case Be.StringASCII:
      return g4(t);
    case Be.StringUTF8:
      return y4(t);
    default:
      throw new la("Unable to serialize. Invalid Clarity Value.");
  }
}
const w4 = (t) => t.length % 2 ? `0${t}` : t, m4 = (t, e) => t.padEnd(e, "0"), ub = (t, e) => t ? Pi(t).length > e : !1;
function $f(t) {
  return jm(t);
}
const bc = (t) => JA(Eh(t)), Nh = (t) => Qt(E3(t)), b4 = (t) => Qt(bc(t)), x4 = (t) => {
  const e = bc(t), n = $s(new Uint8Array([0]), new Uint8Array([e.length]), e), r = bc(n);
  return Qt(r);
}, S4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = An(n), s = bc(r);
  return Qt(s);
}, v4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + e.length), n.push(174);
  const r = An(n), s = Eh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = An(o), a = bc(i);
  return Qt(a);
};
function k4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function A4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
Sn.hmacSha256Sync = (t, ...e) => {
  const n = qm.create(Eh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ua(t) {
  return t = typeof t == "string" ? Pe(t) : t, {
    type: Mt.PublicKey,
    data: t
  };
}
function E4(t, e, n = pn.Compressed) {
  const r = ax(e), s = new _r(r0(r.r), r0(r.s)), o = ke.fromSignature(t, s, r.recoveryId), i = n === pn.Compressed;
  return o.toHex(i);
}
function $4(t) {
  return typeof t == "string" ? t : Qt(t);
}
const Ph = $4;
function db(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === ix;
}
function Oa(t) {
  return !Ph(t).startsWith("04");
}
function I4(t) {
  t = ih(t);
  const e = db(t);
  return Qt(Mc(t.slice(0, 32), e));
}
function L4(t) {
  return ke.fromHex(Ph(t)).toHex(!0);
}
function C4(t) {
  return ke.fromHex(Ph(t)).toHex(!1);
}
function T4(t, e) {
  t = ih(t);
  const [n, r] = wu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Bc(r, 1) + _r.fromHex(n).toCompactHex();
}
function Hh() {
  return {
    type: Mt.MessageSignature,
    data: Qt(new Uint8Array(Iu))
  };
}
function fb(t, e, n, r) {
  const s = _h(0, t, 1, [Ua(e)]).hash160, o = Oa(e) ? pn.Compressed : pn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: or(n),
    fee: or(r),
    keyEncoding: o,
    signature: Hh()
  };
}
function xc(t) {
  return "signature" in t;
}
function rg(t) {
  return t === Je.P2SH || t === Je.P2WSH;
}
function B4(t) {
  return t === Je.P2SHNonSequential || t === Je.P2WSHNonSequential;
}
function sg(t) {
  const e = $f(t);
  return e.nonce = 0, e.fee = 0, xc(e) ? e.signature = Hh() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function _4(t) {
  const e = [
    t.hashMode,
    Pe(t.signer),
    Yo(t.nonce, 8),
    Yo(t.fee, 8),
    t.keyEncoding,
    Bh(t.signature)
  ];
  return An(e);
}
function M4(t) {
  const e = [
    t.hashMode,
    Pe(t.signer),
    Yo(t.nonce, 8),
    Yo(t.fee, 8)
  ], n = Ch(t.fields);
  e.push(Th(n));
  const r = new Uint8Array(2);
  return lx(r, t.signaturesRequired, 0), e.push(r), An(e);
}
function N4(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt(`0x${Qt(e.readBytes(8))}`), s = BigInt(`0x${Qt(e.readBytes(8))}`), o = e.readUInt8Enum(pn, (a) => {
    throw new cr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (t === Je.P2WPKH && o != pn.Compressed)
    throw new cr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = kf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function P4(t, e) {
  const n = Qt(e.readBytes(20)), r = BigInt("0x" + Qt(e.readBytes(8))), s = BigInt("0x" + Qt(e.readBytes(8))), o = ob(e, Mt.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Mt.PublicKey:
        Oa(d.contents.data) || (i = !0);
        break;
      case Mt.MessageSignature:
        if (d.pubKeyEncoding === pn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ui("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = e.readUInt16BE();
  if (i && (t === Je.P2WSH || t === Je.P2WSHNonSequential))
    throw new ui("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function ld(t) {
  return xc(t) ? _4(t) : M4(t);
}
function ud(t) {
  const e = t.readUInt8Enum(Je, (n) => {
    throw new cr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === Je.P2PKH || e === Je.P2WPKH ? N4(e, t) : P4(e, t);
}
function hb(t, e, n, r) {
  const o = t + Qt(new Uint8Array([e])) + Qt(Yo(n, 8)) + Qt(Yo(r, 8));
  if (Pe(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Nh(Pe(o));
}
function pb(t, e, n) {
  const r = 33 + Iu, s = Oa(e.data) ? pn.Compressed : pn.Uncompressed, o = t + w4(s.toString(16)) + n, i = Pe(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Nh(i);
}
function H4(t, e, n, r, s) {
  const o = hb(t, e, n, r), i = T4(s, o), a = Ua(I4(s)), c = pb(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function gb(t, e, n, r, s, o) {
  const i = hb(t, e, n, r), a = Ua(E4(i, o, s)), c = pb(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function U4() {
  const t = fb(Je.P2PKH, "", 0, 0);
  return t.signer = M3().hash160, t.keyEncoding = pn.Compressed, t.signature = Hh(), t;
}
function og(t, e, n) {
  return xc(t) ? O4(t, e, n) : D4(t, e, n);
}
function O4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = gb(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = _h(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new ui(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function D4(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const c of t.fields)
    switch (c.contents.type) {
      case Mt.PublicKey:
        Oa(c.contents.data) || (o = !0), r.push(c.contents);
        break;
      case Mt.MessageSignature:
        c.pubKeyEncoding === pn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = gb(s, n, t.fee, t.nonce, c.pubKeyEncoding, c.contents.data);
        if (rg(t.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new ui("Too many signatures");
        break;
    }
  if (rg(t.hashMode) && i !== t.signaturesRequired || B4(t.hashMode) && i < t.signaturesRequired)
    throw new ui("Incorrect number of signatures");
  if (o && (t.hashMode === Je.P2WSH || t.hashMode === Je.P2WSHNonSequential))
    throw new ui("Uncompressed keys are not allowed in this hash mode");
  const a = _h(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (a !== t.signer)
    throw new ui(`Signer hash does not equal hash of public key(s): ${a} != ${t.signer}`);
  return s;
}
function yb(t) {
  return {
    authType: bn.Standard,
    spendingCondition: t
  };
}
function wb(t, e) {
  return {
    authType: bn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || fb(Je.P2PKH, "0".repeat(66), 0, 0)
  };
}
function ig(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case bn.Standard:
        return yb(sg(t.spendingCondition));
      case bn.Sponsored:
        return wb(sg(t.spendingCondition), U4());
      default:
        throw new Jl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function F4(t, e) {
  switch (t.authType) {
    case bn.Standard:
      return og(t.spendingCondition, e, bn.Standard);
    case bn.Sponsored:
      return og(t.spendingCondition, e, bn.Standard);
    default:
      throw new Jl("Invalid origin auth type");
  }
}
function j4(t, e) {
  switch (t.authType) {
    case bn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: or(e)
      };
      return { ...t, spendingCondition: n };
    case bn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: or(e)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function R4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: or(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function z4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: or(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function V4(t, e) {
  const n = {
    ...e,
    nonce: or(e.nonce),
    fee: or(e.fee)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function G4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case bn.Standard:
      e.push(ld(t.spendingCondition));
      break;
    case bn.Sponsored:
      e.push(ld(t.spendingCondition)), e.push(ld(t.sponsorSpendingCondition));
      break;
  }
  return An(e);
}
function X4(t) {
  const e = t.readUInt8Enum(bn, (r) => {
    throw new cr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case bn.Standard:
      return n = ud(t), yb(n);
    case bn.Sponsored:
      n = ud(t);
      const r = ud(t);
      return wb(n, r);
  }
}
class K4 {
  constructor({ auth: e, payload: n, postConditions: r = Ch([]), postConditionMode: s = Zl.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = xA(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: or(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = $r.Any;
  }
  signBegin() {
    const e = $f(this);
    return e.auth = ig(e.auth), e.txid();
  }
  verifyBegin() {
    const e = $f(this);
    return e.auth = ig(e.auth), e.txid();
  }
  verifyOrigin() {
    return F4(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, bn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === bn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, bn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = typeof e == "object" && "type" in e ? e : Ua(e), r = this.auth.spendingCondition;
    if (r && !xc(r)) {
      const s = Oa(n.data);
      r.fields.push(ua(s ? pn.Compressed : pn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = H4(n, r, e.fee, e.nonce, s);
    if (xc(e))
      e.signature = Sf(o);
    else {
      const a = db(s);
      e.fields.push(ua(a ? pn.Compressed : pn.Uncompressed, Sf(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Nh(e);
  }
  setSponsor(e) {
    if (this.auth.authType != bn.Sponsored)
      throw new Jl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = V4(this.auth, e);
  }
  setFee(e) {
    this.auth = j4(this.auth, e);
  }
  setNonce(e) {
    this.auth = R4(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != bn.Sponsored)
      throw new Jl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = z4(this.auth, e);
  }
  serialize() {
    return Qt(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new la('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new la('"chainId" is undefined');
    if (this.auth === void 0)
      throw new la('"auth" is undefined');
    if (this.payload === void 0)
      throw new la('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return bi(n, this.chainId, 0), e.push(n), e.push(G4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(Th(this.postConditions)), e.push(ab(this.payload)), An(e);
  }
}
function Y4(t) {
  const e = Sr(t, nn) ? t : new nn(t), n = e.readUInt8Enum(Li, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = X4(e), o = e.readUInt8Enum($r, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = e.readUInt8Enum(Zl, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = ob(e, Mt.PostCondition), c = K3(e), d = new K4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: c,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const ag = BigInt("18446744073709551615");
function dd(t) {
  const e = or(t);
  if (e < 0n || e > ag)
    throw new RangeError(`Post-condition amount must be between 0 and ${ag} (u64 max), received: ${e}`);
  return e;
}
var If;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(If || (If = {}));
var Lf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Lf || (Lf = {}));
function q4(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: an.STX,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: dr.Origin } : tc(t.address),
        conditionCode: cl(t.condition),
        amount: dd(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: an.Fungible,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: dr.Origin } : tc(t.address),
        conditionCode: cl(t.condition),
        amount: dd(t.amount),
        asset: eg(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: an.NonFungible,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: dr.Origin } : tc(t.address),
        conditionCode: cl(t.condition),
        asset: eg(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: an.Staking,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: dr.Origin } : tc(t.address),
        conditionCode: cl(t.condition),
        amount: dd(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Mt.PostCondition,
        conditionType: an.PoX,
        principal: t.address === "origin" ? { type: Mt.Principal, prefix: dr.Origin } : tc(t.address),
        conditionCode: W4(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function cl(t) {
  return If[t];
}
function W4(t) {
  return Lf[t];
}
function mb(t) {
  const e = q4(t);
  return G3(e);
}
function Z4(t, e, n) {
  return Oh(bb(t), n);
}
function bb(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Sc(r);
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
    return BigInt(`0x${tE(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Uh(t, e = 8) {
  return (typeof t == "bigint" ? t : bb(t)).toString(16).padStart(e * 2, "0");
}
function Oh(t, e = 16) {
  const n = Uh(t, e);
  return Sc(n);
}
function J4(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const Q4 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function tE(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += Q4[n];
  return e;
}
function Sc(t) {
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
function Dh(t) {
  return new TextEncoder().encode(t);
}
function eE(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function nE(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function cg(t) {
  if (t.some(nE))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Fh(...t) {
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
function qs(t) {
  return Fh(...t.map((e) => typeof e == "number" ? cg([e]) : e instanceof Array ? cg(e) : e));
}
function Tu(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Cf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Cf || (Cf = {}));
Cf.Mainnet;
const rE = 128, sE = 128, xb = 16;
var Tf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Tf || (Tf = {}));
var lg;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(lg || (lg = {}));
var ug;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(ug || (ug = {}));
var ts;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(ts || (ts = {}));
const fd = ["onChainOnly", "offChainOnly", "any"];
fd[0] + "", ts.OnChainOnly, fd[1] + "", ts.OffChainOnly, fd[2] + "", ts.Any, ts.OnChainOnly + "", ts.OnChainOnly, ts.OffChainOnly + "", ts.OffChainOnly, ts.Any + "", ts.Any;
var Bf;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Bf || (Bf = {}));
Bf.Mainnet;
var dg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(dg || (dg = {}));
var ii;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(ii || (ii = {}));
var fg;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(fg || (fg = {}));
var hg;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(hg || (hg = {}));
var pg;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(pg || (pg = {}));
var gg;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(gg || (gg = {}));
var yg;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(yg || (yg = {}));
var wg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(wg || (wg = {}));
var _f;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(_f || (_f = {}));
var mg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(mg || (mg = {}));
var bg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(bg || (bg = {}));
function Mf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function oE(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Sb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function iE(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Mf(t.outputLen), Mf(t.blockLen);
}
function aE(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function cE(t, e) {
  Sb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const hd = {
  number: Mf,
  bool: oE,
  bytes: Sb,
  hash: iE,
  exists: aE,
  output: cE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const pd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ws = (t, e) => t << 32 - e | t >>> e, lE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!lE)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function uE(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function vb(t) {
  if (typeof t == "string" && (t = uE(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let dE = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Fi(t) {
  const e = (r) => t().update(vb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function fE(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let jh = class extends dE {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = pd(this.buffer);
  }
  update(e) {
    hd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = vb(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = pd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    hd.exists(this), hd.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    fE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = pd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
};
const hE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), kb = Uint8Array.from({ length: 16 }, (t, e) => e), pE = kb.map((t) => (9 * t + 5) % 16);
let Rh = [kb], zh = [pE];
for (let t = 0; t < 4; t++)
  for (let e of [Rh, zh])
    e.push(e[t].map((n) => hE[n]));
const Ab = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), gE = Rh.map((t, e) => t.map((n) => Ab[e][n])), yE = zh.map((t, e) => t.map((n) => Ab[e][n])), wE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), mE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ll = (t, e) => t << e | t >>> 32 - e;
function xg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const ul = new Uint32Array(16);
let bE = class extends jh {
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
      ul[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = wE[y], $ = mE[y], H = Rh[y], O = zh[y], k = gE[y], L = yE[y];
      for (let B = 0; B < 16; B++) {
        const W = ll(r + xg(y, o, a, d) + ul[H[B]] + m, k[B]) + u | 0;
        r = u, u = d, d = ll(a, 10) | 0, a = o, o = W;
      }
      for (let B = 0; B < 16; B++) {
        const W = ll(s + xg(v, i, c, f) + ul[O[B]] + $, L[B]) + w | 0;
        s = w, w = f, f = ll(c, 10) | 0, c = i, i = W;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    ul.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Fi(() => new bE());
const xE = (t, e, n) => t & e ^ ~t & n, SE = (t, e, n) => t & e ^ t & n ^ e & n, vE = new Uint32Array([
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
let Eb = class extends jh {
  constructor() {
    super(64, 32, 8, !1), this.A = Co[0] | 0, this.B = Co[1] | 0, this.C = Co[2] | 0, this.D = Co[3] | 0, this.E = Co[4] | 0, this.F = Co[5] | 0, this.G = Co[6] | 0, this.H = Co[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      To[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = To[u - 15], y = To[u - 2], v = ws(w, 7) ^ ws(w, 18) ^ w >>> 3, m = ws(y, 17) ^ ws(y, 19) ^ y >>> 10;
      To[u] = m + To[u - 7] + v + To[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ws(a, 6) ^ ws(a, 11) ^ ws(a, 25), y = f + w + xE(a, c, d) + vE[u] + To[u] | 0, m = (ws(r, 2) ^ ws(r, 13) ^ ws(r, 22)) + SE(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    To.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, kE = class extends Eb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Fi(() => new Eb());
Fi(() => new kE());
const dl = BigInt(2 ** 32 - 1), Nf = BigInt(32);
function $b(t, e = !1) {
  return e ? { h: Number(t & dl), l: Number(t >> Nf & dl) } : { h: Number(t >> Nf & dl) | 0, l: Number(t & dl) | 0 };
}
function AE(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = $b(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const EE = (t, e) => BigInt(t >>> 0) << Nf | BigInt(e >>> 0), $E = (t, e, n) => t >>> n, IE = (t, e, n) => t << 32 - n | e >>> n, LE = (t, e, n) => t >>> n | e << 32 - n, CE = (t, e, n) => t << 32 - n | e >>> n, TE = (t, e, n) => t << 64 - n | e >>> n - 32, BE = (t, e, n) => t >>> n - 32 | e << 64 - n, _E = (t, e) => e, ME = (t, e) => t, NE = (t, e, n) => t << n | e >>> 32 - n, PE = (t, e, n) => e << n | t >>> 32 - n, HE = (t, e, n) => e << n - 32 | t >>> 64 - n, UE = (t, e, n) => t << n - 32 | e >>> 64 - n;
function OE(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const DE = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), FE = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, jE = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), RE = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, zE = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), VE = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, be = {
  fromBig: $b,
  split: AE,
  toBig: EE,
  shrSH: $E,
  shrSL: IE,
  rotrSH: LE,
  rotrSL: CE,
  rotrBH: TE,
  rotrBL: BE,
  rotr32H: _E,
  rotr32L: ME,
  rotlSH: NE,
  rotlSL: PE,
  rotlBH: HE,
  rotlBL: UE,
  add: OE,
  add3L: DE,
  add3H: FE,
  add4L: jE,
  add4H: RE,
  add5H: VE,
  add5L: zE
}, [GE, XE] = be.split([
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
].map((t) => BigInt(t))), Bo = new Uint32Array(80), _o = new Uint32Array(80);
let Bu = class extends jh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Bo[k] = e.getUint32(n), _o[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Bo[k - 15] | 0, B = _o[k - 15] | 0, W = be.rotrSH(L, B, 1) ^ be.rotrSH(L, B, 8) ^ be.shrSH(L, B, 7), at = be.rotrSL(L, B, 1) ^ be.rotrSL(L, B, 8) ^ be.shrSL(L, B, 7), ut = Bo[k - 2] | 0, G = _o[k - 2] | 0, b = be.rotrSH(ut, G, 19) ^ be.rotrBH(ut, G, 61) ^ be.shrSH(ut, G, 6), C = be.rotrSL(ut, G, 19) ^ be.rotrBL(ut, G, 61) ^ be.shrSL(ut, G, 6), j = be.add4L(at, C, _o[k - 7], _o[k - 16]), U = be.add4H(j, W, b, Bo[k - 7], Bo[k - 16]);
      Bo[k] = U | 0, _o[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = be.rotrSH(u, w, 14) ^ be.rotrSH(u, w, 18) ^ be.rotrBH(u, w, 41), B = be.rotrSL(u, w, 14) ^ be.rotrSL(u, w, 18) ^ be.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = be.add5L(O, B, at, XE[k], _o[k]), G = be.add5H(ut, H, L, W, GE[k], Bo[k]), b = ut | 0, C = be.rotrSH(r, s, 28) ^ be.rotrBH(r, s, 34) ^ be.rotrBH(r, s, 39), j = be.rotrSL(r, s, 28) ^ be.rotrBL(r, s, 34) ^ be.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = be.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = be.add3L(b, j, nt);
      r = be.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = be.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = be.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = be.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = be.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = be.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = be.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = be.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = be.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    Bo.fill(0), _o.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, KE = class extends Bu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, YE = class extends Bu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, qE = class extends Bu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Fi(() => new Bu());
Fi(() => new KE());
Fi(() => new YE());
Fi(() => new qE());
function WE(t, e, n) {
  const s = rE;
  if (f8(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Tf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Dn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Dn || (Dn = {}));
let ZE = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ib = class extends ZE {
  constructor(e) {
    super(e);
  }
};
function _u(t) {
  const e = [];
  return e.push(Sc(Uh(t.version, 1))), e.push(Sc(t.hash160)), qs(e);
}
function JE(t) {
  const e = [];
  return e.push(t.prefix), e.push(_u(t.address)), t.prefix === _f.Contract && e.push(vc(t.contractName)), qs(e);
}
function vc(t) {
  const e = [], n = Dh(t.content), r = n.byteLength;
  return e.push(Sc(Uh(r, t.lengthPrefixBytes))), e.push(n), qs(e);
}
function QE(t) {
  const e = [];
  return e.push(_u(t.address)), e.push(vc(t.contractName)), e.push(vc(t.assetName)), qs(e);
}
function Lb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(JE(t.principal)), (t.conditionType === ii.Fungible || t.conditionType === ii.NonFungible) && e.push(QE(t.assetInfo)), t.conditionType === ii.NonFungible && e.push(Ti(t.assetName)), e.push(t.conditionCode), t.conditionType === ii.STX || t.conditionType === ii.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new Ib("The post-condition amount may not be larger than 8 bytes");
    e.push(Z4(t.amount, !1, 8));
  }
  return qs(e);
}
function Cs(t, e) {
  return qs([t, e]);
}
function t8(t) {
  return new Uint8Array([t.type]);
}
function e8(t) {
  return t.type === Dn.OptionalNone ? new Uint8Array([t.type]) : Cs(t.type, Ti(t.value));
}
function n8(t) {
  const e = new Uint8Array(4);
  return Tu(e, t.buffer.length, 0), Cs(t.type, Fh(e, t.buffer));
}
function r8(t) {
  const e = Oh(J4(t.value, BigInt(sE)), xb);
  return Cs(t.type, e);
}
function s8(t) {
  const e = Oh(t.value, xb);
  return Cs(t.type, e);
}
function o8(t) {
  return Cs(t.type, _u(t.address));
}
function i8(t) {
  return Cs(t.type, Fh(_u(t.address), vc(t.contractName)));
}
function a8(t) {
  return Cs(t.type, Ti(t.value));
}
function c8(t) {
  const e = [], n = new Uint8Array(4);
  Tu(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Ti(r);
    e.push(s);
  }
  return Cs(t.type, qs(e));
}
function l8(t) {
  const e = [], n = new Uint8Array(4);
  Tu(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = WE(s);
    e.push(vc(o));
    const i = Ti(t.data[s]);
    e.push(i);
  }
  return Cs(t.type, qs(e));
}
function Cb(t, e) {
  const n = [], r = e == "ascii" ? eE(t.data) : Dh(t.data), s = new Uint8Array(4);
  return Tu(s, r.length, 0), n.push(s), n.push(r), Cs(t.type, qs(n));
}
function u8(t) {
  return Cb(t, "ascii");
}
function d8(t) {
  return Cb(t, "utf8");
}
function Ti(t) {
  switch (t.type) {
    case Dn.BoolTrue:
    case Dn.BoolFalse:
      return t8(t);
    case Dn.OptionalNone:
    case Dn.OptionalSome:
      return e8(t);
    case Dn.Buffer:
      return n8(t);
    case Dn.UInt:
      return s8(t);
    case Dn.Int:
      return r8(t);
    case Dn.PrincipalStandard:
      return o8(t);
    case Dn.PrincipalContract:
      return i8(t);
    case Dn.ResponseOk:
    case Dn.ResponseErr:
      return a8(t);
    case Dn.List:
      return c8(t);
    case Dn.Tuple:
      return l8(t);
    case Dn.StringASCII:
      return u8(t);
    case Dn.StringUTF8:
      return d8(t);
    default:
      throw new Ib("Unable to serialize. Invalid Clarity Value.");
  }
}
const f8 = (t, e) => t ? Dh(t).length > e : !1, h8 = "connect-ui";
let _l, Tb, Ir = !1, Pf = !1;
const Ks = (t, e = "") => () => {
}, p8 = (t, e) => () => {
}, g8 = "{visibility:hidden}.hydrated{visibility:inherit}", Sg = {}, y8 = "http://www.w3.org/2000/svg", w8 = "http://www.w3.org/1999/xhtml", m8 = (t) => t != null, Vh = (t) => (t = typeof t, t === "object" || t === "function");
function Bb(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const he = (t, e, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !Vh(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Hf(null, r) : r), o = s);
  };
  if (a(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const c = Hf(t, null);
  return c.$attrs$ = e, i.length > 0 && (c.$children$ = i), c;
}, Hf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, b8 = {}, x8 = (t) => t && t.$tag$ === b8, S8 = (t, e) => t != null && !Vh(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, v8 = (t) => Da(t).$hostElement$, k8 = (t, e, n) => {
  const r = sr.ce(e, n);
  return t.dispatchEvent(r), r;
}, vg = /* @__PURE__ */ new WeakMap(), A8 = (t, e, n) => {
  let r = Ql.get(t);
  V8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, Ql.set(t, r);
}, E8 = (t, e, n, r) => {
  var s;
  let o = _b(e);
  const i = Ql.get(o);
  if (t = t.nodeType === 11 ? t : Es, i)
    if (typeof i == "string") {
      t = t.head || t;
      let a = vg.get(t), c;
      if (a || vg.set(t, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          c = Es.createElement("style"), c.innerHTML = i;
          const d = (s = sr.$nonce$) !== null && s !== void 0 ? s : Bb(Es);
          d != null && c.setAttribute("nonce", d), t.insertBefore(c, t.querySelector("link"));
        }
        a && a.add(o);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return o;
}, $8 = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = Ks("attachStyles", e.$tagName$), o = E8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, _b = (t, e) => "sc-" + t.$tagName$, kg = (t, e, n, r, s, o) => {
  if (n !== r) {
    let i = Eg(t, e), a = e.toLowerCase();
    if (e === "class") {
      const c = t.classList, d = Ag(n), f = Ag(r);
      c.remove(...d.filter((u) => u && !f.includes(u))), c.add(...f.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : Eg(Mu, a) ? e = a.slice(2) : e = a[2] + e.slice(3), n && sr.rel(t, e, n, !1), r && sr.ael(t, e, r, !1);
    else {
      const c = Vh(r);
      if ((i || c && r !== null) && !s)
        try {
          if (t.tagName.includes("-"))
            t[e] = r;
          else {
            const d = r ?? "";
            e === "list" ? i = !1 : (n == null || t[e] != d) && (t[e] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || t.getAttribute(e) === "") && t.removeAttribute(e) : (!i || o & 4 || s) && !c && (r = r === !0 ? "" : r, t.setAttribute(e, r));
    }
  }
}, I8 = /\s/, Ag = (t) => t ? t.split(I8) : [], Mb = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, o = t && t.$attrs$ || Sg, i = e.$attrs$ || Sg;
  for (r in o)
    r in i || kg(s, r, o[r], void 0, n, e.$flags$);
  for (r in i)
    kg(s, r, o[r], i[r], n, e.$flags$);
}, Gh = (t, e, n, r) => {
  const s = e.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Es.createTextNode(s.$text$);
  else {
    if (Ir || (Ir = s.$tag$ === "svg"), i = s.$elm$ = Es.createElementNS(Ir ? y8 : w8, s.$tag$), Ir && s.$tag$ === "foreignObject" && (Ir = !1), Mb(null, s, Ir), m8(_l) && i["s-si"] !== _l && i.classList.add(i["s-si"] = _l), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Gh(t, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Ir = !1 : i.tagName === "foreignObject" && (Ir = !0);
  }
  return i;
}, Nb = (t, e, n, r, s, o) => {
  let i = t, a;
  for (i.shadowRoot && i.tagName === Tb && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Gh(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, e)));
}, Pb = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, L8 = (t, e, n, r) => {
  let s = 0, o = 0, i = e.length - 1, a = e[0], c = e[i], d = r.length - 1, f = r[0], u = r[d], w;
  for (; s <= i && o <= d; )
    a == null ? a = e[++s] : c == null ? c = e[--i] : f == null ? f = r[++o] : u == null ? u = r[--d] : fl(a, f) ? (ic(a, f), a = e[++s], f = r[++o]) : fl(c, u) ? (ic(c, u), c = e[--i], u = r[--d]) : fl(a, u) ? (ic(a, u), t.insertBefore(a.$elm$, c.$elm$.nextSibling), a = e[++s], u = r[--d]) : fl(c, f) ? (ic(c, f), t.insertBefore(c.$elm$, a.$elm$), c = e[--i], f = r[++o]) : (w = Gh(e && e[o], n, o), f = r[++o], w && a.$elm$.parentNode.insertBefore(w, a.$elm$));
  s > i ? Nb(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && Pb(e, s, i);
}, fl = (t, e) => t.$tag$ === e.$tag$, ic = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (Ir = o === "svg" ? !0 : o === "foreignObject" ? !1 : Ir, Mb(t, e, Ir), r !== null && s !== null ? L8(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), Nb(n, null, e, s, 0, s.length - 1)) : r !== null && Pb(r, 0, r.length - 1), Ir && o === "svg" && (Ir = !1)) : t.$text$ !== i && (n.data = i);
}, C8 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Hf(null, null), s = x8(e) ? e : he(null, null, e);
  Tb = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, _l = n["s-sc"], ic(r, s);
}, Hb = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, Xh = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return Hb(t, t.$ancestorComponent$), X8(() => T8(t, e));
}, T8 = (t, e) => {
  const n = Ks("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), N8(s, () => B8(t, r, e));
}, B8 = async (t, e, n) => {
  const r = t.$hostElement$, s = Ks("update", t.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && $8(t);
  const i = Ks("render", t.$cmpMeta$.$tagName$);
  _8(t, e), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], c = () => M8(t);
    a.length === 0 ? c() : (Promise.all(a).then(c), t.$flags$ |= 4, a.length = 0);
  }
}, _8 = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, C8(t, e);
  } catch (r) {
    kc(r, t.$hostElement$);
  }
  return null;
}, M8 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = Ks("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, Ob(n), r(), t.$onReadyResolve$(n), s || Ub()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && Yh(() => Xh(t, !1)), t.$flags$ &= -517;
}, Ub = (t) => {
  Ob(Es.documentElement), Yh(() => k8(Mu, "appload", { detail: { namespace: h8 } }));
}, N8 = (t, e) => t && t.then ? t.then(e) : e(), Ob = (t) => t.classList.add("hydrated"), P8 = (t, e) => Da(t).$instanceValues$.get(e), H8 = (t, e, n, r) => {
  const s = Da(t), o = s.$instanceValues$.get(e), i = s.$flags$, a = s.$lazyInstance$;
  n = S8(n, r.$members$[e][0]);
  const c = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !c;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(e, n), a && (i & 18) === 2 && Xh(s, !1));
}, Db = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return P8(this, o);
        },
        set(a) {
          H8(this, o, a, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, c) {
        sr.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            c = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == c)
            return;
          this[d] = c === null && typeof this[d] == "boolean" ? !1 : c;
        });
      }, t.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const c = a[1] || i;
        return o.set(c, i), c;
      });
    }
  }
  return t;
}, U8 = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = z8(n), s.then) {
        const c = p8();
        s = await s, c();
      }
      s.isProxied || (Db(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = Ks("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (c) {
        kc(c);
      }
      e.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = _b(n);
      if (!Ql.has(c)) {
        const d = Ks("registerStyles", n.$tagName$);
        A8(c, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = e.$ancestorComponent$, i = () => Xh(e, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, O8 = (t) => {
  if (!(sr.$flags$ & 1)) {
    const e = Da(t), n = e.$cmpMeta$, r = Ks("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            Hb(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && t.hasOwnProperty(s)) {
          const i = t[s];
          delete t[s], t[s] = i;
        }
      }), U8(t, e, n);
    }
    r();
  }
}, D8 = (t) => {
  sr.$flags$ & 1 || Da(t);
}, F8 = (t, e = {}) => {
  var n;
  const r = Ks(), s = [], o = e.exclude || [], i = Mu.customElements, a = Es.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Es.createElement("style"), f = [];
  let u, w = !0;
  Object.assign(sr, e), sr.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Es.baseURI).href, t.map((y) => {
    y[1].map((v) => {
      const m = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      m.$members$ = v[2];
      const $ = m.$tagName$, H = class extends HTMLElement {
        // StencilLazyHost
        constructor(O) {
          super(O), O = this, R8(O, m), m.$flags$ & 1 && O.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), w ? f.push(this) : sr.jmp(() => O8(this));
        }
        disconnectedCallback() {
          sr.jmp(() => D8(this));
        }
        componentOnReady() {
          return Da(this).$onReadyPromise$;
        }
      };
      m.$lazyBundleId$ = y[0], !o.includes($) && !i.get($) && (s.push($), i.define($, Db(
        H,
        m,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + g8, d.setAttribute("data-styles", "");
    const y = (n = sr.$nonce$) !== null && n !== void 0 ? n : Bb(Es);
    y != null && d.setAttribute("nonce", y), a.insertBefore(d, c ? c.nextSibling : a.firstChild);
  }
  w = !1, f.length ? f.map((y) => y.connectedCallback()) : sr.jmp(() => u = setTimeout(Ub, 30)), r();
}, Kh = /* @__PURE__ */ new WeakMap(), Da = (t) => Kh.get(t), j8 = (t, e) => Kh.set(e.$lazyInstance$ = t, e), R8 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], Kh.set(t, n);
}, Eg = (t, e) => e in t, kc = (t, e) => (0, console.error)(t, e), gd = /* @__PURE__ */ new Map(), z8 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = gd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (gd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => u7).then(i, kc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (gd.set(s, i), i[r]), kc);
}, Ql = /* @__PURE__ */ new Map(), Mu = typeof window < "u" ? window : {}, Es = Mu.document || { head: {} }, sr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, Fb = (t) => Promise.resolve(t), V8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), $g = [], jb = [], G8 = (t, e) => (n) => {
  t.push(n), Pf || (Pf = !0, sr.$flags$ & 4 ? Yh(Uf) : sr.raf(Uf));
}, Ig = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      kc(n);
    }
  t.length = 0;
}, Uf = () => {
  Ig($g), Ig(jb), (Pf = $g.length > 0) && sr.raf(Uf);
}, Yh = (t) => Fb().then(t), X8 = /* @__PURE__ */ G8(jb), K8 = () => Fb(), Y8 = (t, e) => typeof window > "u" ? Promise.resolve() : K8().then(() => F8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var q8 = Object.defineProperty, W8 = Object.defineProperties, Z8 = Object.getOwnPropertyDescriptors, tu = Object.getOwnPropertySymbols, Rb = Object.prototype.hasOwnProperty, zb = Object.prototype.propertyIsEnumerable, Lg = (t, e, n) => e in t ? q8(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, Nr = (t, e) => {
  for (var n in e || (e = {})) Rb.call(e, n) && Lg(t, n, e[n]);
  if (tu) for (var n of tu(e)) zb.call(e, n) && Lg(t, n, e[n]);
  return t;
}, cs = (t, e) => W8(t, Z8(e)), Vb = (t, e) => {
  var n = {};
  for (var r in t) Rb.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && tu) for (var r of tu(t)) e.indexOf(r) < 0 && zb.call(t, r) && (n[r] = t[r]);
  return n;
};
function Gb() {
  return $u(Ai()) || window.StacksProvider || window.BlockstackProvider;
}
function Nu(t) {
  return t ? typeof t == "string" ? $i.fromName(t) : "version" in t ? t : "url" in t ? new df({ url: t.url }) : t.transactionVersion === Li.Mainnet ? new df({ url: t.client.baseUrl }) : new ff({ url: t.client.baseUrl }) : new ff();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var J8 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(J8 || {}), Q8 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(Q8 || {}), qh = (t) => {
  let e = t;
  if (!e) {
    let n = new cw(["store_write"], document.location.href);
    e = new uf({ appConfig: n });
  }
  return e;
};
function Xb(t) {
  try {
    return qh(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Kb = (t) => {
  let e = qh(t).loadUserData().appPrivateKey, n = qn.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function t5(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Ii.Mainnet]: "mainnet", [Ii.Testnet]: "testnet" }, a = Nu(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function e5(t) {
  let e = Nu(t.network), n = qh(t.userSession), r = cs(Nr({}, t), { network: e, userSession: n });
  return Nr({ stxAddress: t5(r) }, r);
}
async function n5(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(mb) : n = n.map((r) => Qt(Lb(r)))), new qn.TokenSigner("ES256k", e).signAsync(cs(Nr({}, t), { postConditions: n }));
}
function r5(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(mb) : e = e.map((n) => Qt(Lb(n)))), qn.createUnsecuredToken(cs(Nr({}, t), { postConditions: e }));
}
var s5 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: a } = i, c = Pe(a.replace(/^0x/, "")), d = Y4(c);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, cs(Nr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, cs(Nr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, o5 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = Vb(e, ["amount", "appDetails", "userSession"]);
  if (Xb(s)) {
    let { privateKey: a, publicKey: c } = Kb(s), d = cs(Nr({}, o), { amount: n.toString(10), publicKey: c, txType: "token_transfer" });
    return r && (d.appDetails = r), n5(d, a);
  }
  let i = cs(Nr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), r5(i);
};
async function i5(t, e, n) {
  let r = await e(cs(Nr(Nr({}, e5(t)), t), { network: Nu(t.network) }));
  return s5({ token: r, options: t }, n);
}
function a5(t, e = Gb()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return i5(t, o5, e);
}
function Yb(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? cs(Nr({}, t), { message: ng(e), domain: ng(n) }) : cs(Nr({}, t), { message: Qt(Ti(e)), domain: Qt(Ti(n)) });
}
async function c5(t, e) {
  return new qn.TokenSigner("ES256k", e).signAsync(Yb(t));
}
async function l5(t) {
  let e = t, { userSession: n } = e, r = Vb(e, ["userSession"]);
  if (Xb(n)) {
    let { privateKey: s, publicKey: o } = Kb(n), i = cs(Nr({}, r), { publicKey: o });
    return c5(i, s);
  }
  return qn.createUnsecuredToken(Yb(t));
}
var u5 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(u5 || {}), qb = "asigna-stx", Cg = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === qb && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(f5(t, e), "*");
}), d5 = { authenticationRequest: async (t) => Cg(t, "authenticationRequest"), transactionRequest: async (t) => Cg(t, "transactionRequest") }, f5 = (t, e) => ({ source: qb, [e]: t }), h5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = d5);
};
h5();
var p5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function g5(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let o = Ai(), i = Gb();
    if (o && i) return t(n, i);
    if (typeof window > "u") return;
    Y8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : p5, c = iA(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = c, d.persistSelection = e;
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
var hl = g5(a5);
function qo(t, e, n) {
  return Wh(hr(t, e), n);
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
      r = r.padStart(r.length + r.length % 2, "0"), n = ln(r);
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
      const r = m5(BigInt(`0x${Ee(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Ee(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Tg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Uc(t, e = 8) {
  return (typeof t == "bigint" ? t : hr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Pu(t) {
  return parseInt(t, 16);
}
function Wh(t, e = 16) {
  const n = Uc(t, e);
  return ln(n);
}
function y5(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function w5(t, e) {
  return t & BigInt(1) << e;
}
function m5(t, e) {
  return w5(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const b5 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Ee(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += b5[n];
  return e;
}
function ln(t) {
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
function Fa(t) {
  return new TextEncoder().encode(t);
}
function Zh(t) {
  return new TextDecoder().decode(t);
}
function Wb(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function x5(t) {
  return String.fromCharCode.apply(null, t);
}
function S5(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Bg(t) {
  if (t.some(S5))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Hu(...t) {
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
function En(t) {
  return Hu(...t.map((e) => typeof e == "number" ? Bg([e]) : e instanceof Array ? Bg(e) : e));
}
var _g;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(_g || (_g = {}));
var Mg;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Mg || (Mg = {}));
var Ng;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Ng || (Ng = {}));
const Zb = 33, yd = 32;
function v5(t) {
  if (t.length < yd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + yd * 2), r = t.slice(2 + yd * 2);
  return {
    recoveryId: Pu(e),
    r: n,
    s: r
  };
}
function k5(t) {
  const e = typeof t == "string" ? ln(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function A5(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function E5(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function $5(t, e) {
  return t[e];
}
function I5(t, e, n = 0) {
  return t[n] = e, t;
}
function L5(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Bi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Of;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Of || (Of = {}));
const C5 = Of.Mainnet, T5 = 128, B5 = 128, Jb = 16, yi = 32, Df = 80, Uu = 65, _5 = 32, M5 = 64, eu = 34;
var Wt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Wt || (Wt = {}));
var ve;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(ve || (ve = {}));
var Ff;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Ff || (Ff = {}));
var br;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(br || (br = {}));
const Ml = ["onChainOnly", "offChainOnly", "any"], Pg = {
  [Ml[0]]: br.OnChainOnly,
  [Ml[1]]: br.OffChainOnly,
  [Ml[2]]: br.Any,
  [br.OnChainOnly]: br.OnChainOnly,
  [br.OffChainOnly]: br.OffChainOnly,
  [br.Any]: br.Any
};
function N5(t) {
  if (t in Pg)
    return Pg[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Ml.join(", ")}`);
}
var nu;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(nu || (nu = {}));
nu.Mainnet;
var Ta;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(Ta || (Ta = {}));
var xr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(xr || (xr = {}));
var xn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(xn || (xn = {}));
var Qe;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Qe || (Qe = {}));
var ru;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ru || (ru = {}));
var gn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(gn || (gn = {}));
var Ac;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(Ac || (Ac = {}));
var jf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(jf || (jf = {}));
var Ec;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Ec || (Ec = {}));
var Hg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Hg || (Hg = {}));
var Ug;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Ug || (Ug = {}));
function Rf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function P5(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Qb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function H5(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Rf(t.outputLen), Rf(t.blockLen);
}
function U5(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function O5(t, e) {
  Qb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const fi = {
  number: Rf,
  bool: P5,
  bytes: Qb,
  hash: H5,
  exists: U5,
  output: O5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const wd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ms = (t, e) => t << 32 - e | t >>> e, D5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!D5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function F5(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Jh(t) {
  if (typeof t == "string" && (t = F5(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let t1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ji(t) {
  const e = (r) => t().update(Jh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function j5(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
class Qh extends t1 {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = wd(this.buffer);
  }
  update(e) {
    fi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Jh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = wd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    fi.exists(this), fi.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    j5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = wd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.length = s, e.pos = a, e.finished = o, e.destroyed = i, s % n && e.buffer.set(r), e;
  }
}
const R5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), e1 = Uint8Array.from({ length: 16 }, (t, e) => e), z5 = e1.map((t) => (9 * t + 5) % 16);
let tp = [e1], ep = [z5];
for (let t = 0; t < 4; t++)
  for (let e of [tp, ep])
    e.push(e[t].map((n) => R5[n]));
const n1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), V5 = tp.map((t, e) => t.map((n) => n1[e][n])), G5 = ep.map((t, e) => t.map((n) => n1[e][n])), X5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), K5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), pl = (t, e) => t << e | t >>> 32 - e;
function Og(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const gl = new Uint32Array(16);
class Y5 extends Qh {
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
      gl[y] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, w = u;
    for (let y = 0; y < 5; y++) {
      const v = 4 - y, m = X5[y], $ = K5[y], H = tp[y], O = ep[y], k = V5[y], L = G5[y];
      for (let B = 0; B < 16; B++) {
        const W = pl(r + Og(y, o, a, d) + gl[H[B]] + m, k[B]) + u | 0;
        r = u, u = d, d = pl(a, 10) | 0, a = o, o = W;
      }
      for (let B = 0; B < 16; B++) {
        const W = pl(s + Og(v, i, c, f) + gl[O[B]] + $, L[B]) + w | 0;
        s = w, w = f, f = pl(c, 10) | 0, c = i, i = W;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    gl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const q5 = ji(() => new Y5()), W5 = (t, e, n) => t & e ^ ~t & n, Z5 = (t, e, n) => t & e ^ t & n ^ e & n, J5 = new Uint32Array([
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
]), Mo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), No = new Uint32Array(64);
let r1 = class extends Qh {
  constructor() {
    super(64, 32, 8, !1), this.A = Mo[0] | 0, this.B = Mo[1] | 0, this.C = Mo[2] | 0, this.D = Mo[3] | 0, this.E = Mo[4] | 0, this.F = Mo[5] | 0, this.G = Mo[6] | 0, this.H = Mo[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      No[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = No[u - 15], y = No[u - 2], v = ms(w, 7) ^ ms(w, 18) ^ w >>> 3, m = ms(y, 17) ^ ms(y, 19) ^ y >>> 10;
      No[u] = m + No[u - 7] + v + No[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = ms(a, 6) ^ ms(a, 11) ^ ms(a, 25), y = f + w + W5(a, c, d) + J5[u] + No[u] | 0, m = (ms(r, 2) ^ ms(r, 13) ^ ms(r, 22)) + Z5(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    No.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class Q5 extends r1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const np = ji(() => new r1());
ji(() => new Q5());
const yl = BigInt(2 ** 32 - 1), zf = BigInt(32);
function s1(t, e = !1) {
  return e ? { h: Number(t & yl), l: Number(t >> zf & yl) } : { h: Number(t >> zf & yl) | 0, l: Number(t & yl) | 0 };
}
function t$(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = s1(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const e$ = (t, e) => BigInt(t >>> 0) << zf | BigInt(e >>> 0), n$ = (t, e, n) => t >>> n, r$ = (t, e, n) => t << 32 - n | e >>> n, s$ = (t, e, n) => t >>> n | e << 32 - n, o$ = (t, e, n) => t << 32 - n | e >>> n, i$ = (t, e, n) => t << 64 - n | e >>> n - 32, a$ = (t, e, n) => t >>> n - 32 | e << 64 - n, c$ = (t, e) => e, l$ = (t, e) => t, u$ = (t, e, n) => t << n | e >>> 32 - n, d$ = (t, e, n) => e << n | t >>> 32 - n, f$ = (t, e, n) => e << n - 32 | t >>> 64 - n, h$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function p$(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const g$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), y$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, w$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), m$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, b$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), x$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, xe = {
  fromBig: s1,
  split: t$,
  toBig: e$,
  shrSH: n$,
  shrSL: r$,
  rotrSH: s$,
  rotrSL: o$,
  rotrBH: i$,
  rotrBL: a$,
  rotr32H: c$,
  rotr32L: l$,
  rotlSH: u$,
  rotlSL: d$,
  rotlBH: f$,
  rotlBL: h$,
  add: p$,
  add3L: g$,
  add3H: y$,
  add4L: w$,
  add4H: m$,
  add5H: x$,
  add5L: b$
}, [S$, v$] = xe.split([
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
].map((t) => BigInt(t))), Po = new Uint32Array(80), Ho = new Uint32Array(80);
class Ou extends Qh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: w, Gh: y, Gl: v, Hh: m, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, f, u, w, y, v, m, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = y | 0, this.Gl = v | 0, this.Hh = m | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Po[k] = e.getUint32(n), Ho[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Po[k - 15] | 0, B = Ho[k - 15] | 0, W = xe.rotrSH(L, B, 1) ^ xe.rotrSH(L, B, 8) ^ xe.shrSH(L, B, 7), at = xe.rotrSL(L, B, 1) ^ xe.rotrSL(L, B, 8) ^ xe.shrSL(L, B, 7), ut = Po[k - 2] | 0, G = Ho[k - 2] | 0, b = xe.rotrSH(ut, G, 19) ^ xe.rotrBH(ut, G, 61) ^ xe.shrSH(ut, G, 6), C = xe.rotrSL(ut, G, 19) ^ xe.rotrBL(ut, G, 61) ^ xe.shrSL(ut, G, 6), j = xe.add4L(at, C, Ho[k - 7], Ho[k - 16]), U = xe.add4H(j, W, b, Po[k - 7], Po[k - 16]);
      Po[k] = U | 0, Ho[k] = j | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: w, Fh: y, Fl: v, Gh: m, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = xe.rotrSH(u, w, 14) ^ xe.rotrSH(u, w, 18) ^ xe.rotrBH(u, w, 41), B = xe.rotrSL(u, w, 14) ^ xe.rotrSL(u, w, 18) ^ xe.rotrBL(u, w, 41), W = u & y ^ ~u & m, at = w & v ^ ~w & $, ut = xe.add5L(O, B, at, v$[k], Ho[k]), G = xe.add5H(ut, H, L, W, S$[k], Po[k]), b = ut | 0, C = xe.rotrSH(r, s, 28) ^ xe.rotrBH(r, s, 34) ^ xe.rotrBH(r, s, 39), j = xe.rotrSL(r, s, 28) ^ xe.rotrBL(r, s, 34) ^ xe.rotrBL(r, s, 39), U = r & o ^ r & a ^ o & a, nt = s & i ^ s & c ^ i & c;
      H = m | 0, O = $ | 0, m = y | 0, $ = v | 0, y = u | 0, v = w | 0, { h: u, l: w } = xe.add(d | 0, f | 0, G | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const J = xe.add3L(b, j, nt);
      r = xe.add3H(J, G, C, U), s = J | 0;
    }
    ({ h: r, l: s } = xe.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = xe.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = xe.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = xe.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: w } = xe.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: y, l: v } = xe.add(this.Fh | 0, this.Fl | 0, y | 0, v | 0), { h: m, l: $ } = xe.add(this.Gh | 0, this.Gl | 0, m | 0, $ | 0), { h: H, l: O } = xe.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, f, u, w, y, v, m, $, H, O);
  }
  roundClean() {
    Po.fill(0), Ho.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class k$ extends Ou {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class A$ extends Ou {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class E$ extends Ou {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
ji(() => new Ou());
ji(() => new k$());
const $$ = ji(() => new A$());
ji(() => new E$());
function o1(t) {
  if (ln(t).byteLength != Uu)
    throw Error("Invalid signature");
  return {
    type: Wt.MessageSignature,
    data: t
  };
}
function ac(t, e) {
  return { type: Wt.Address, version: t, hash160: e };
}
function da(t) {
  return Oi.c32address(t.version, t.hash160);
}
function _i(t, e, n) {
  const r = e || 1, s = n || T5;
  if (v1(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Wt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function rp(t) {
  const e = Oi.c32addressDecode(t);
  return {
    type: Wt.Address,
    version: e[0],
    hash160: e[1]
  };
}
var xt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(xt || (xt = {}));
function I$(t) {
  if (t.type === xt.PrincipalStandard)
    return da(t.address);
  if (t.type === xt.PrincipalContract)
    return `${da(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function i1(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return T$(e, n);
  } else
    return L$(t);
}
function L$(t) {
  const e = rp(t);
  return { type: xt.PrincipalStandard, address: e };
}
function C$(t) {
  return { type: xt.PrincipalStandard, address: t };
}
function T$(t, e) {
  const n = rp(t), r = _i(e);
  return a1(n, r);
}
function a1(t, e) {
  if (Fa(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: xt.PrincipalContract, address: t, contractName: e };
}
function md(t, e = !1) {
  switch (t.type) {
    case xt.BoolTrue:
      return !0;
    case xt.BoolFalse:
      return !1;
    case xt.Int:
    case xt.UInt:
      return e ? t.value.toString() : t.value;
    case xt.Buffer:
      return `0x${Ee(t.buffer)}`;
    case xt.OptionalNone:
      return null;
    case xt.OptionalSome:
      return ss(t.value);
    case xt.ResponseErr:
      return ss(t.value);
    case xt.ResponseOk:
      return ss(t.value);
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return I$(t);
    case xt.List:
      return t.list.map((r) => ss(r));
    case xt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = ss(t.data[r]);
      }), n;
    case xt.StringASCII:
      return t.data;
    case xt.StringUTF8:
      return t.data;
  }
}
function ss(t) {
  switch (t.type) {
    case xt.ResponseErr:
      return { type: jo(t), value: md(t, !0), success: !1 };
    case xt.ResponseOk:
      return { type: jo(t), value: md(t, !0), success: !0 };
    default:
      return { type: jo(t), value: md(t, !0) };
  }
}
function jo(t) {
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
      return `(optional ${jo(t.value)})`;
    case xt.ResponseErr:
      return `(response UnknownType ${jo(t.value)})`;
    case xt.ResponseOk:
      return `(response ${jo(t.value)} UnknownType)`;
    case xt.PrincipalStandard:
    case xt.PrincipalContract:
      return "principal";
    case xt.List:
      return `(list ${t.list.length} ${t.list.length ? jo(t.list[0]) : "UnknownType"})`;
    case xt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${jo(t.data[e])})`).join(" ")})`;
    case xt.StringASCII:
      return `(string-ascii ${Wb(t.data).length})`;
    case xt.StringUTF8:
      return `(string-utf8 ${Fa(t.data).length})`;
  }
}
const c1 = () => ({ type: xt.BoolTrue }), l1 = () => ({ type: xt.BoolFalse }), B$ = (t) => t ? c1() : l1(), Dg = BigInt("0xffffffffffffffffffffffffffffffff"), _$ = BigInt(0), Fg = BigInt("0x7fffffffffffffffffffffffffffffff"), jg = BigInt("-170141183460469231731687303715884105728"), M$ = (t) => {
  const e = hr(t, !0);
  if (e > Fg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Fg}`);
  if (e < jg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${jg}`);
  return { type: xt.Int, value: e };
}, jn = (t) => {
  const e = hr(t, !1);
  if (e < _$)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > Dg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Dg}`);
  return { type: xt.UInt, value: e };
}, u1 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: xt.Buffer, buffer: t };
};
function d1() {
  return { type: xt.OptionalNone };
}
function f1(t) {
  return { type: xt.OptionalSome, value: t };
}
function N$(t) {
  return { type: xt.ResponseErr, value: t };
}
function P$(t) {
  return { type: xt.ResponseOk, value: t };
}
function H$(t) {
  return { type: xt.List, list: t };
}
function Pr(t) {
  for (const e in t)
    if (!E6(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: xt.Tuple, data: t };
}
const De = (t) => ({ type: xt.StringASCII, data: t }), U$ = (t) => ({ type: xt.StringUTF8, data: t });
class h1 extends t1 {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, fi.hash(e);
    const r = Jh(n);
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
    return fi.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    fi.exists(this), fi.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
  }
  digest() {
    const e = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(e), e;
  }
  _cloneInto(e) {
    e || (e = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: a } = this;
    return e = e, e.finished = s, e.destroyed = o, e.blockLen = i, e.outputLen = a, e.oHash = n._cloneInto(e.oHash), e.iHash = r._cloneInto(e.iHash), e;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const p1 = (t, e, n) => new h1(t, e).update(n).digest();
p1.create = (t, e) => new h1(t, e);
Sn.hmacSha256Sync = (t, ...e) => {
  const n = p1.create(np, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ba(t) {
  return {
    type: Wt.PublicKey,
    data: ln(t)
  };
}
function O$(t, e, n = gn.Compressed) {
  const r = v5(e.data), s = new _r(Tg(r.r), Tg(r.s)), o = ke.fromSignature(t, s, r.recoveryId), i = n === gn.Compressed;
  return o.toHex(i);
}
function D$(t) {
  return { type: Wt.PublicKey, data: t };
}
function ja(t) {
  return !Ee(t.data).startsWith("04");
}
function su(t) {
  return t.data.slice();
}
function F$(t) {
  const e = z$(t), n = Mc(e.data.slice(0, 32), e.compressed);
  return Ba(Ee(n));
}
function j$(t) {
  const e = typeof t == "string" ? t : Ee(t), n = ke.fromHex(e).toHex(!0);
  return Ba(n);
}
function R$(t) {
  const e = typeof t == "string" ? t : Ee(t), n = ke.fromHex(e).toHex(!1);
  return Ba(n);
}
function Vf(t) {
  const e = t.readUInt8(), n = e === 4 ? M5 : _5;
  return D$(En([e, t.readBytes(n)]));
}
function z$(t) {
  const e = k5(t), n = e.length == Zb;
  return { data: e, compressed: n };
}
function V$(t, e) {
  const [n, r] = wu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Uc(r, 1) + _r.fromHex(n).toCompactHex();
  return o1(o);
}
function G$(t) {
  return F$(t.data);
}
function X$(t, e, n) {
  return typeof t == "string" && (t = i1(t)), typeof n == "string" && (n = Vg(n)), {
    type: Wt.Payload,
    payloadType: ve.TokenTransfer,
    recipient: t,
    amount: hr(e, !1),
    memo: n ?? Vg("")
  };
}
function K$(t, e, n, r) {
  return typeof t == "string" && (t = rp(t)), typeof e == "string" && (e = _i(e)), typeof n == "string" && (n = _i(n)), {
    type: Wt.Payload,
    payloadType: ve.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function Rg(t, e, n) {
  return typeof t == "string" && (t = _i(t)), typeof e == "string" && (e = n6(e)), typeof n == "number" ? {
    type: Wt.Payload,
    payloadType: ve.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Wt.Payload,
    payloadType: ve.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function Y$() {
  return { type: Wt.Payload, payloadType: ve.PoisonMicroblock };
}
function zg(t, e) {
  if (t.byteLength != yi)
    throw Error(`Coinbase buffer size must be ${yi} bytes`);
  return e != null ? {
    type: Wt.Payload,
    payloadType: ve.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Wt.Payload,
    payloadType: ve.Coinbase,
    coinbaseBytes: t
  };
}
function q$(t, e, n) {
  if (t.byteLength != yi)
    throw Error(`Coinbase buffer size must be ${yi} bytes`);
  if (n.byteLength != Df)
    throw Error(`VRF proof buffer size must be ${Df} bytes`);
  return {
    type: Wt.Payload,
    payloadType: ve.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === xt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var Gf;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(Gf || (Gf = {}));
function W$(t, e, n, r, s, o, i) {
  return {
    type: Wt.Payload,
    payloadType: ve.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function g1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case ve.TokenTransfer:
      e.push(kn(t.recipient)), e.push(qo(t.amount, !1, 8)), e.push(js(t.memo));
      break;
    case ve.ContractCall:
      e.push(js(t.contractAddress)), e.push(js(t.contractName)), e.push(js(t.functionName));
      const n = new Uint8Array(4);
      Bi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(kn(r));
      });
      break;
    case ve.SmartContract:
      e.push(js(t.contractName)), e.push(js(t.codeBody));
      break;
    case ve.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(js(t.contractName)), e.push(js(t.codeBody));
      break;
    case ve.PoisonMicroblock:
      break;
    case ve.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case ve.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient));
      break;
    case ve.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(kn(t.recipient ? f1(t.recipient) : d1())), e.push(t.vrfProof);
      break;
    case ve.TenureChange:
      e.push(ln(t.tenureHash)), e.push(ln(t.previousTenureHash)), e.push(ln(t.burnViewHash)), e.push(ln(t.previousTenureEnd)), e.push(Bi(new Uint8Array(4), t.previousTenureBlocks)), e.push(I5(new Uint8Array(1), t.cause)), e.push(ln(t.publicKeyHash));
      break;
  }
  return En(e);
}
function Z$(t) {
  switch (t.readUInt8Enum(ve, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case ve.TokenTransfer:
      const n = Xr(t), r = hr(t.readBytes(8), !1), s = w1(t);
      return X$(n, r, s);
    case ve.ContractCall:
      const o = _a(t), i = Gr(t), a = Gr(t), c = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const L = Xr(t);
        c.push(L);
      }
      return K$(o, i, a, c);
    case ve.SmartContract:
      const f = Gr(t), u = Gr(t, 4, 1e5);
      return Rg(f, u);
    case ve.VersionedSmartContract: {
      const k = t.readUInt8Enum(Ff, (W) => {
        throw new Error(`Cannot recognize ClarityVersion: ${W}`);
      }), L = Gr(t), B = Gr(t, 4, 1e5);
      return Rg(L, B, k);
    }
    case ve.PoisonMicroblock:
      return Y$();
    case ve.Coinbase: {
      const k = t.readBytes(yi);
      return zg(k);
    }
    case ve.CoinbaseToAltRecipient: {
      const k = t.readBytes(yi), L = Xr(t);
      return zg(k, L);
    }
    case ve.NakamotoCoinbase: {
      const k = t.readBytes(yi), L = Xr(t), B = t.readBytes(Df);
      return q$(k, L, B);
    }
    case ve.TenureChange:
      const w = Ee(t.readBytes(20)), y = Ee(t.readBytes(20)), v = Ee(t.readBytes(20)), m = Ee(t.readBytes(32)), $ = t.readUInt32BE(), H = t.readUInt8Enum(Gf, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), O = Ee(t.readBytes(20));
      return W$(w, y, v, m, $, H, O);
  }
}
class Du extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class ai extends Du {
  constructor(e) {
    super(e);
  }
}
class Br extends Du {
  constructor(e) {
    super(e);
  }
}
class ou extends Du {
  constructor(e) {
    super(e);
  }
}
class hi extends Du {
  constructor(e) {
    super(e);
  }
}
var os;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(os || (os = {}));
function Xf(t) {
  return o1(Ee(t.readBytes(Uu)));
}
function fa(t, e) {
  return {
    pubKeyEncoding: t,
    type: Wt.TransactionAuthField,
    contents: e
  };
}
function J$(t) {
  const e = t.readUInt8Enum(os, (n) => {
    throw new Br(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case os.PublicKeyCompressed:
      return fa(gn.Compressed, Vf(t));
    case os.PublicKeyUncompressed:
      return fa(gn.Uncompressed, R$(Vf(t).data));
    case os.SignatureCompressed:
      return fa(gn.Compressed, Xf(t));
    case os.SignatureUncompressed:
      return fa(gn.Uncompressed, Xf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function sp(t) {
  return ln(t.data);
}
function Q$(t) {
  const e = [];
  switch (t.contents.type) {
    case Wt.PublicKey:
      e.push(t.pubKeyEncoding === gn.Compressed ? os.PublicKeyCompressed : os.PublicKeyUncompressed), e.push(su(j$(t.contents.data)));
      break;
    case Wt.MessageSignature:
      e.push(t.pubKeyEncoding === gn.Compressed ? os.SignatureCompressed : os.SignatureUncompressed), e.push(sp(t.contents));
      break;
  }
  return En(e);
}
function js(t) {
  switch (t.type) {
    case Wt.Address:
      return Oc(t);
    case Wt.Principal:
      return y1(t);
    case Wt.LengthPrefixedString:
      return Ma(t);
    case Wt.MemoString:
      return r6(t);
    case Wt.AssetInfo:
      return m1(t);
    case Wt.PostCondition:
      return s6(t);
    case Wt.PublicKey:
      return su(t);
    case Wt.LengthPrefixedList:
      return ap(t);
    case Wt.Payload:
      return g1(t);
    case Wt.TransactionAuthField:
      return Q$(t);
    case Wt.MessageSignature:
      return sp(t);
  }
}
function t6() {
  return {
    type: Wt.Address,
    version: ru.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function op(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === Qe.SerializeP2PKH || e === Qe.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === Qe.SerializeP2WPKH || e === Qe.SerializeP2WSH || e === Qe.SerializeP2WSHNonSequential) && !r.every(ja))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case Qe.SerializeP2PKH:
      return ac(t, S6(r[0].data));
    case Qe.SerializeP2WPKH:
      return ac(t, v6(r[0].data));
    case Qe.SerializeP2SH:
    case Qe.SerializeP2SHNonSequential:
      return ac(t, k6(n, r.map(su)));
    case Qe.SerializeP2WSH:
    case Qe.SerializeP2WSHNonSequential:
      return ac(t, A6(n, r.map(su)));
  }
}
function Oc(t) {
  const e = [];
  return e.push(ln(Uc(t.version, 1))), e.push(ln(t.hash160)), En(e);
}
function _a(t) {
  const e = Pu(Ee(t.readBytes(1))), n = Ee(t.readBytes(20));
  return { type: Wt.Address, version: e, hash160: n };
}
function y1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Oc(t.address)), t.prefix === Ec.Contract && e.push(Ma(t.contractName)), En(e);
}
function e6(t) {
  const e = t.readUInt8Enum(Ec, (s) => {
    throw new Br(`Unexpected Principal payload type: ${s}`);
  }), n = _a(t);
  if (e === Ec.Standard)
    return { type: Wt.Principal, prefix: e, address: n };
  const r = Gr(t);
  return {
    type: Wt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ma(t) {
  const e = [], n = Fa(t.content), r = n.byteLength;
  return e.push(ln(Uc(r, t.lengthPrefixBytes))), e.push(n), En(e);
}
function Gr(t, e, n) {
  e = e || 1;
  const r = Pu(Ee(t.readBytes(e))), s = Zh(t.readBytes(r));
  return _i(s, e, n ?? 128);
}
function n6(t) {
  return _i(t, 4, 1e5);
}
function Vg(t) {
  if (t && v1(t, eu))
    throw new Error(`Memo exceeds maximum length of ${eu} bytes`);
  return { type: Wt.MemoString, content: t };
}
function r6(t) {
  const e = [], n = Fa(t.content), r = x6(Ee(n), eu * 2);
  return e.push(ln(r)), En(e);
}
function w1(t) {
  let e = Zh(t.readBytes(eu));
  return e = e.replace(/\u0000*$/, ""), { type: Wt.MemoString, content: e };
}
function m1(t) {
  const e = [];
  return e.push(Oc(t.address)), e.push(Ma(t.contractName)), e.push(Ma(t.assetName)), En(e);
}
function Kf(t) {
  return {
    type: Wt.AssetInfo,
    address: _a(t),
    contractName: Gr(t),
    assetName: Gr(t)
  };
}
function ip(t, e) {
  return {
    type: Wt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function ap(t) {
  const e = t.values, n = [];
  n.push(ln(Uc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(js(r));
  return En(n);
}
function b1(t, e, n) {
  const r = Pu(Ee(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Wt.Address:
        s.push(_a(t));
        break;
      case Wt.LengthPrefixedString:
        s.push(Gr(t));
        break;
      case Wt.MemoString:
        s.push(w1(t));
        break;
      case Wt.AssetInfo:
        s.push(Kf(t));
        break;
      case Wt.PostCondition:
        s.push(o6(t));
        break;
      case Wt.PublicKey:
        s.push(Vf(t));
        break;
      case Wt.TransactionAuthField:
        s.push(J$(t));
        break;
    }
  return ip(s, n);
}
function s6(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(y1(t.principal)), (t.conditionType === xr.Fungible || t.conditionType === xr.NonFungible) && e.push(m1(t.assetInfo)), t.conditionType === xr.NonFungible && e.push(kn(t.assetName)), e.push(t.conditionCode), t.conditionType === xr.STX || t.conditionType === xr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new ai("The post-condition amount may not be larger than 8 bytes");
    e.push(qo(t.amount, !1, 8));
  }
  return En(e);
}
function o6(t) {
  const e = t.readUInt8Enum(xr, (i) => {
    throw new Br(`Could not read ${i} as PostConditionType`);
  }), n = e6(t);
  let r, s, o;
  switch (e) {
    case xr.STX:
      return r = t.readUInt8Enum(Ac, (a) => {
        throw new Br(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ee(t.readBytes(8))}`), {
        type: Wt.PostCondition,
        conditionType: xr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case xr.Fungible:
      return s = Kf(t), r = t.readUInt8Enum(Ac, (a) => {
        throw new Br(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Ee(t.readBytes(8))}`), {
        type: Wt.PostCondition,
        conditionType: xr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case xr.NonFungible:
      s = Kf(t);
      const i = Xr(t);
      return r = t.readUInt8Enum(jf, (a) => {
        throw new Br(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Wt.PostCondition,
        conditionType: xr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Ts(t, e) {
  return En([t, e]);
}
function i6(t) {
  return new Uint8Array([t.type]);
}
function a6(t) {
  return t.type === xt.OptionalNone ? new Uint8Array([t.type]) : Ts(t.type, kn(t.value));
}
function c6(t) {
  const e = new Uint8Array(4);
  return Bi(e, t.buffer.length, 0), Ts(t.type, Hu(e, t.buffer));
}
function l6(t) {
  const e = Wh(y5(t.value, BigInt(B5)), Jb);
  return Ts(t.type, e);
}
function u6(t) {
  const e = Wh(t.value, Jb);
  return Ts(t.type, e);
}
function d6(t) {
  return Ts(t.type, Oc(t.address));
}
function f6(t) {
  return Ts(t.type, Hu(Oc(t.address), Ma(t.contractName)));
}
function h6(t) {
  return Ts(t.type, kn(t.value));
}
function p6(t) {
  const e = [], n = new Uint8Array(4);
  Bi(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = kn(r);
    e.push(s);
  }
  return Ts(t.type, En(e));
}
function g6(t) {
  const e = [], n = new Uint8Array(4);
  Bi(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = _i(s);
    e.push(Ma(o));
    const i = kn(t.data[s]);
    e.push(i);
  }
  return Ts(t.type, En(e));
}
function x1(t, e) {
  const n = [], r = e == "ascii" ? Wb(t.data) : Fa(t.data), s = new Uint8Array(4);
  return Bi(s, r.length, 0), n.push(s), n.push(r), Ts(t.type, En(n));
}
function y6(t) {
  return x1(t, "ascii");
}
function w6(t) {
  return x1(t, "utf8");
}
function kn(t) {
  switch (t.type) {
    case xt.BoolTrue:
    case xt.BoolFalse:
      return i6(t);
    case xt.OptionalNone:
    case xt.OptionalSome:
      return a6(t);
    case xt.Buffer:
      return c6(t);
    case xt.UInt:
      return u6(t);
    case xt.Int:
      return l6(t);
    case xt.PrincipalStandard:
      return d6(t);
    case xt.PrincipalContract:
      return f6(t);
    case xt.ResponseOk:
    case xt.ResponseErr:
      return h6(t);
    case xt.List:
      return p6(t);
    case xt.Tuple:
      return g6(t);
    case xt.StringASCII:
      return y6(t);
    case xt.StringUTF8:
      return w6(t);
    default:
      throw new ai("Unable to serialize. Invalid Clarity Value.");
  }
}
function m6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const Gg = /* @__PURE__ */ new Map();
function S1(t, e) {
  const n = Gg.get(t);
  if (n !== void 0)
    return n(e);
  const r = m6(t);
  return Gg.set(t, r), S1(t, e);
}
class pc {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return L5(this.readBytes(4), 0);
  }
  readUInt8() {
    return $5(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return A5(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Ee(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Ee(n);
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
    if (S1(e, r))
      return r;
    throw n(r);
  }
}
function Xr(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new pc(ln(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new pc(t) : e = t;
  switch (e.readUInt8Enum(xt, (r) => {
    throw new Br(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case xt.Int:
      return M$(e.readBytes(16));
    case xt.UInt:
      return jn(e.readBytes(16));
    case xt.Buffer:
      const r = e.readUInt32BE();
      return u1(e.readBytes(r));
    case xt.BoolTrue:
      return c1();
    case xt.BoolFalse:
      return l1();
    case xt.PrincipalStandard:
      const s = _a(e);
      return C$(s);
    case xt.PrincipalContract:
      const o = _a(e), i = Gr(e);
      return a1(o, i);
    case xt.ResponseOk:
      return P$(Xr(e));
    case xt.ResponseErr:
      return N$(Xr(e));
    case xt.OptionalNone:
      return d1();
    case xt.OptionalSome:
      return f1(Xr(e));
    case xt.List:
      const a = e.readUInt32BE(), c = [];
      for (let m = 0; m < a; m++)
        c.push(Xr(e));
      return H$(c);
    case xt.Tuple:
      const d = e.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const $ = Gr(e).content;
        if ($ === void 0)
          throw new Br('"content" is undefined');
        f[$] = Xr(e);
      }
      return Pr(f);
    case xt.StringASCII:
      const u = e.readUInt32BE(), w = x5(e.readBytes(u));
      return De(w);
    case xt.StringUTF8:
      const y = e.readUInt32BE(), v = Zh(e.readBytes(y));
      return U$(v);
    default:
      throw new Br("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const b6 = (t) => t.length % 2 == 0 ? t : `0${t}`, x6 = (t, e) => t.padEnd(e, "0"), v1 = (t, e) => t ? Fa(t).length > e : !1;
function Yf(t) {
  return jm(t);
}
const $c = (t) => q5(np(t)), cp = (t) => Ee($$(t)), S6 = (t) => Ee($c(t)), v6 = (t) => {
  const e = $c(t), n = Hu(new Uint8Array([0]), new Uint8Array([e.length]), e), r = $c(n);
  return Ee(r);
}, k6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = En(n), s = $c(r);
  return Ee(s);
}, A6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + e.length), n.push(174);
  const r = En(n), s = np(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = En(o), a = $c(i);
  return Ee(a);
};
function E6(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function k1(t) {
  const e = kn(t);
  return `0x${Ee(e)}`;
}
function $6(t) {
  return Xr(t);
}
const ya = (t) => {
  try {
    return Oi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function lp() {
  return {
    type: Wt.MessageSignature,
    data: Ee(new Uint8Array(Uu))
  };
}
function A1(t, e, n, r) {
  const s = op(0, t, 1, [Ba(e)]).hash160, o = ja(Ba(e)) ? gn.Compressed : gn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: hr(n, !1),
    fee: hr(r, !1),
    keyEncoding: o,
    signature: lp()
  };
}
function Ic(t) {
  return "signature" in t;
}
function Xg(t) {
  return t === Qe.SerializeP2SH || t === Qe.SerializeP2WSH;
}
function I6(t) {
  return t === Qe.SerializeP2SHNonSequential || t === Qe.SerializeP2WSHNonSequential;
}
function Kg(t) {
  const e = Yf(t);
  return e.nonce = 0, e.fee = 0, Ic(e) ? e.signature = lp() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function L6(t) {
  const e = [
    t.hashMode,
    ln(t.signer),
    qo(t.nonce, !1, 8),
    qo(t.fee, !1, 8),
    t.keyEncoding,
    sp(t.signature)
  ];
  return En(e);
}
function C6(t) {
  const e = [
    t.hashMode,
    ln(t.signer),
    qo(t.nonce, !1, 8),
    qo(t.fee, !1, 8)
  ], n = ip(t.fields);
  e.push(ap(n));
  const r = new Uint8Array(2);
  return E5(r, t.signaturesRequired, 0), e.push(r), En(e);
}
function T6(t, e) {
  const n = Ee(e.readBytes(20)), r = BigInt(`0x${Ee(e.readBytes(8))}`), s = BigInt(`0x${Ee(e.readBytes(8))}`), o = e.readUInt8Enum(gn, (a) => {
    throw new Br(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (t === Qe.SerializeP2WPKH && o != gn.Compressed)
    throw new Br("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Xf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function B6(t, e) {
  const n = Ee(e.readBytes(20)), r = BigInt("0x" + Ee(e.readBytes(8))), s = BigInt("0x" + Ee(e.readBytes(8))), o = b1(e, Wt.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Wt.PublicKey:
        ja(d.contents) || (i = !0);
        break;
      case Wt.MessageSignature:
        if (d.pubKeyEncoding === gn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new hi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = e.readUInt16BE();
  if (i && (t === Qe.SerializeP2WSH || t === Qe.SerializeP2WSHNonSequential))
    throw new hi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function bd(t) {
  return Ic(t) ? L6(t) : C6(t);
}
function xd(t) {
  const e = t.readUInt8Enum(Qe, (n) => {
    throw new Br(`Could not parse ${n} as AddressHashMode`);
  });
  return e === Qe.SerializeP2PKH || e === Qe.SerializeP2WPKH ? T6(e, t) : B6(e, t);
}
function E1(t, e, n, r) {
  const o = t + Ee(new Uint8Array([e])) + Ee(qo(n, !1, 8)) + Ee(qo(r, !1, 8));
  if (ln(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return cp(ln(o));
}
function $1(t, e, n) {
  const r = 33 + Uu, s = ja(e) ? gn.Compressed : gn.Uncompressed, o = t + b6(s.toString(16)) + n.data, i = ln(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return cp(i);
}
function _6(t, e, n, r, s) {
  const o = E1(t, e, n, r), i = V$(s, o), a = G$(s), c = $1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function I1(t, e, n, r, s, o) {
  const i = E1(t, e, n, r), a = Ba(O$(i, o, s)), c = $1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function M6() {
  const t = A1(Qe.SerializeP2PKH, "", 0, 0);
  return t.signer = t6().hash160, t.keyEncoding = gn.Compressed, t.signature = lp(), t;
}
function Yg(t, e, n) {
  return Ic(t) ? N6(t, e, n) : P6(t, e, n);
}
function N6(t, e, n) {
  const { pubKey: r, nextSigHash: s } = I1(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = op(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new hi(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function P6(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const c of t.fields)
    switch (c.contents.type) {
      case Wt.PublicKey:
        ja(c.contents) || (o = !0), r.push(c.contents);
        break;
      case Wt.MessageSignature:
        c.pubKeyEncoding === gn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = I1(s, n, t.fee, t.nonce, c.pubKeyEncoding, c.contents);
        if (Xg(t.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new hi("Too many signatures");
        break;
    }
  if (Xg(t.hashMode) && i !== t.signaturesRequired || I6(t.hashMode) && i < t.signaturesRequired)
    throw new hi("Incorrect number of signatures");
  if (o && (t.hashMode === Qe.SerializeP2WSH || t.hashMode === Qe.SerializeP2WSHNonSequential))
    throw new hi("Uncompressed keys are not allowed in this hash mode");
  const a = op(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (a !== t.signer)
    throw new hi(`Signer hash does not equal hash of public key(s): ${a} != ${t.signer}`);
  return s;
}
function L1(t) {
  return {
    authType: xn.Standard,
    spendingCondition: t
  };
}
function C1(t, e) {
  return {
    authType: xn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || A1(Qe.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function qg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case xn.Standard:
        return L1(Kg(t.spendingCondition));
      case xn.Sponsored:
        return C1(Kg(t.spendingCondition), M6());
      default:
        throw new ou("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function H6(t, e) {
  switch (t.authType) {
    case xn.Standard:
      return Yg(t.spendingCondition, e, xn.Standard);
    case xn.Sponsored:
      return Yg(t.spendingCondition, e, xn.Standard);
    default:
      throw new ou("Invalid origin auth type");
  }
}
function U6(t, e) {
  switch (t.authType) {
    case xn.Standard:
      const n = {
        ...t.spendingCondition,
        fee: hr(e, !1)
      };
      return { ...t, spendingCondition: n };
    case xn.Sponsored:
      const r = {
        ...t.sponsorSpendingCondition,
        fee: hr(e, !1)
      };
      return { ...t, sponsorSpendingCondition: r };
  }
}
function O6(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function D6(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function F6(t, e) {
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
function j6(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case xn.Standard:
      e.push(bd(t.spendingCondition));
      break;
    case xn.Sponsored:
      e.push(bd(t.spendingCondition)), e.push(bd(t.sponsorSpendingCondition));
      break;
  }
  return En(e);
}
function R6(t) {
  const e = t.readUInt8Enum(xn, (r) => {
    throw new Br(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case xn.Standard:
      return n = xd(t), L1(n);
    case xn.Sponsored:
      n = xd(t);
      const r = xd(t);
      return C1(n, r);
  }
}
class z6 {
  constructor(e, n, r, s, o, i, a) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: hr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? C5, this.postConditionMode = o ?? Ta.Deny, this.postConditions = s ?? ip([]), i)
      this.anchorMode = N5(i);
    else
      switch (r.payloadType) {
        case ve.Coinbase:
        case ve.CoinbaseToAltRecipient:
        case ve.NakamotoCoinbase:
        case ve.PoisonMicroblock:
        case ve.TenureChange:
          this.anchorMode = br.OnChainOnly;
          break;
        case ve.ContractCall:
        case ve.SmartContract:
        case ve.VersionedSmartContract:
        case ve.TokenTransfer:
          this.anchorMode = br.Any;
          break;
      }
  }
  signBegin() {
    const e = Yf(this);
    return e.auth = qg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = Yf(this);
    return e.auth = qg(e.auth), e.txid();
  }
  verifyOrigin() {
    return H6(this.auth, this.verifyBegin());
  }
  signNextOrigin(e, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, e, xn.Standard, n);
  }
  signNextSponsor(e, n) {
    if (this.auth.authType === xn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, e, xn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(e) {
    const n = this.auth.spendingCondition;
    if (n && !Ic(n)) {
      const r = ja(e);
      n.fields.push(fa(r ? gn.Compressed : gn.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = _6(n, r, e.fee, e.nonce, s);
    return Ic(e) ? e.signature = o : e.fields.push(fa(s.data.byteLength === Zb ? gn.Compressed : gn.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return cp(e);
  }
  setSponsor(e) {
    if (this.auth.authType != xn.Sponsored)
      throw new ou("Cannot sponsor sign a non-sponsored transaction");
    this.auth = F6(this.auth, e);
  }
  setFee(e) {
    this.auth = U6(this.auth, e);
  }
  setNonce(e) {
    this.auth = O6(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != xn.Sponsored)
      throw new ou("Cannot sponsor sign a non-sponsored transaction");
    this.auth = D6(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new ai('"version" is undefined');
    if (this.chainId === void 0)
      throw new ai('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ai('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new ai('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new ai('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Bi(n, this.chainId, 0), e.push(n), e.push(j6(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(ap(this.postConditions)), e.push(g1(this.payload)), En(e);
  }
}
function ha(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new pc(ln(t.slice(2))) : e = new pc(ln(t)) : t instanceof Uint8Array ? e = new pc(t) : e = t;
  const n = e.readUInt8Enum(nu, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = R6(e), o = e.readUInt8Enum(br, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(Ta, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = b1(e, Wt.PostCondition), c = Z$(e);
  return new z6(n, s, c, a, i, o, r);
}
const V6 = B$, gc = jn, G6 = u1;
const X6 = /* @__PURE__ */ new Set([4001, -31001]), K6 = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], Y6 = ["result", "data", "payload", "response", "params"], Wg = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Fu = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Ri = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, Gs = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, q6 = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), T1 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => q6(o, r)) === s
  );
}, B1 = (t) => t ? T1(Ri()).some(
  (e) => {
    var n;
    return e.id === t && (Fu(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, _1 = () => {
  if (typeof window > "u")
    return;
  const t = Ri(), e = T1(t).filter(
    (n) => {
      var r;
      return Fu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = Gs(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of K6) {
    const r = Gs(t, n) ?? (t === window ? void 0 : Gs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, W6 = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Ri(), n = Gs(e, t) ?? (e === window ? void 0 : Gs(window, t)) ?? $u(t);
  if (n)
    return n;
  if (Fu(t) || B1(t))
    return _1();
}, wl = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, Z6 = ["blockstack-session", "blockstack"], J6 = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of Z6) {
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
J6();
const M1 = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Lr = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, Q6 = (t) => {
  const e = Lr(t);
  if (!e)
    return null;
  const n = M1(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, tI = (t) => {
  const e = Lr(t);
  if (!e)
    return null;
  const n = M1(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, qf = (t, e = "mainnet") => {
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
      return qf(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return qf(r, e);
  }
  return e;
}, wi = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, Lc = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return ya(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = Lc(s, e + 1);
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
    const o = Lc(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && ya(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && ya(n.testnet) ? n.testnet.trim() : null;
}, Zg = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, N1 = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && X6.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Mi = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Lr(n == null ? void 0 : n.message) ?? Lr(e.message) ?? Lr(e.error) ?? Lr(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, Na = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Mi(e);
    if (e.status === "error")
      throw Mi(e.result ?? e);
  }
  return t;
}, Jg = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return Na(r);
  } catch (r) {
    throw Mi(r);
  }
}, P1 = () => _1(), up = () => {
  if (typeof window > "u")
    return;
  const t = Ri();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Gs(t, e) ?? (t === window ? void 0 : Gs(window, e));
    if (n)
      return n;
  }
}, Qg = () => {
  if (typeof window > "u")
    return;
  const t = up();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Ri();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Gs(e, n) ?? (e === window ? void 0 : Gs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Nl = (t) => {
  var r, s;
  const e = Ai();
  if (Fu(e) || B1(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Ri() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === P1();
}, Sd = (t) => {
  const e = tI(t);
  if (!e)
    return null;
  try {
    const n = ha(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, iu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = Sd(t), r = Q6(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Lr(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const a of t) {
      const c = iu(a, e + 1);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const s = t;
  let o = null;
  for (const a of Wg)
    if (Sd(s[a])) {
      o = Lr(s[a]);
      break;
    }
  const i = Lr(s.txId) || Lr(s.txid) || Lr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Lr(s.txRaw) ?? void 0
    };
  for (const a of Wg) {
    const c = Sd(s[a]);
    if (c)
      return {
        ...s,
        txId: c,
        txid: c,
        txRaw: Lr(s[a]) ?? void 0
      };
  }
  for (const a of Y6) {
    const c = s[a], d = iu(c, e + 1);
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
}, vd = (t) => {
  const e = iu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, eI = (t) => {
  const e = iu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, nI = (t) => ({
  ...t,
  fee: wi(t.fee),
  nonce: wi(t.nonce),
  sponsored: t.sponsored === !0
}), ty = (t) => ({
  recipient: t.recipient,
  amount: wi(t.amount) ?? "0",
  memo: t.memo,
  network: qf(t.network),
  address: t.stxAddress,
  fee: wi(t.fee),
  nonce: wi(t.nonce),
  sponsored: t.sponsored ?? !1
}), H1 = "WALLET_ADDRESS_MISMATCH", rI = 45e3;
let yc = null;
const Wf = (t) => {
  t && (yc = { address: t, at: Date.now() });
}, sI = () => {
  yc = null;
}, oI = () => yc && Date.now() - yc.at <= rI ? yc.address : null, iI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, aI = async (t) => {
  sI();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = Na(await t.request("wallet_connect")), n = Lc(e);
  return Wf(n), n;
}, cI = async (t, e, n, r) => {
  try {
    return Na(await t.request(e, n));
  } catch (s) {
    const o = Mi(s);
    if (!iI(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: o.message
    });
    let i = null;
    try {
      i = await aI(t);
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
        { code: i ? H1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return Na(await t.request(e, n));
    } catch (a) {
      throw Mi(a);
    }
  }
};
let ey = 3e4;
const lI = (t, e) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${ey / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, ey);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, uI = async (t, e, n) => {
  const r = (c, d) => {
    if (e && c !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${c} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: H1 }
      );
    return c;
  }, s = oI();
  if (s)
    return wl(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  wl(n, "account-read");
  try {
    const c = Na(
      await lI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = Lc(c), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (c) {
    if (N1(c))
      throw Mi(c);
    wl(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: c instanceof Error ? c.message : String(c)
    });
  }
  if (o)
    return Wf(o), r(o, "wallet_getAccount");
  let i;
  wl(n, "account-reconnect");
  try {
    i = Na(await t.request("wallet_connect"));
  } catch (c) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: c instanceof Error ? c.message : String(c)
    }), Mi(c);
  }
  const a = Lc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Wf(a), r(a, "wallet_connect");
}, dI = async (t, e) => {
  if (!Nl(t)) {
    const o = await Jg(
      t,
      "stx_transferStx",
      ty(e)
    );
    return vd(o);
  }
  const n = up();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Jg(
      n,
      "stx_transferStx",
      ty(e)
    );
    return vd(o);
  }
  const r = P1();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await uI(r, e.stxAddress);
  const s = await cI(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: wi(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: wi(e.fee) } : {}
    },
    e.stxAddress
  );
  return vd(s);
}, fI = () => Ai(), U1 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = Ai(), e = t ? W6(t) : void 0;
  if (e)
    return e;
  const n = Ri() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, ny = (t, e) => {
  const n = U1(), r = nI({
    ...t,
    onFinish: (s) => {
      var o;
      (o = t.onFinish) == null || o.call(t, eI(s));
    }
  });
  if (!n || typeof n.request != "function")
    return hl(r, e);
  if (Nl(n) && !up()) {
    const s = Qg();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: Ai(),
        route: "legacy-transaction-request"
      }), hl(r, s);
  }
  return void dI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (Zg(s) && Nl(n)) {
      const a = Qg();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: Ai(),
          route: "legacy-transaction-request"
        }), hl(r, a);
        return;
      }
    }
    if (Zg(s) && !Nl(n)) {
      hl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), N1(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, hI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), ry = (t) => k1(t).replace(/^0x/, ""), sy = "This wallet cannot sign messages. Try Xverse or Leather.", oy = (t) => typeof (t == null ? void 0 : t.request) == "function", iy = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", pI = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, gI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function yI(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: ry(e.message),
    domain: ry(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function wI(t, e) {
  const n = await l5({
    domain: e.domain,
    message: e.message,
    network: Nu(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? hI()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function kd(t) {
  var s, o;
  const e = fI() || "", n = /xverse/i.test(e);
  let r = U1();
  if (n && !iy(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (iy(r))
    try {
      return await wI(r, t);
    } catch (i) {
      if (n || !oy(r) || !gI(i)) throw i;
    }
  if (!n && oy(r))
    try {
      return await yI(r, t);
    } catch (i) {
      throw pI(i) ? new Error(sy) : i;
    }
  throw new Error(sy);
}
const ay = 1000000n, zs = 1000000n, au = 50n, hn = 3000n, Yr = 300n, ec = 3000n, mI = 50000n, bI = 300n, xI = 200n, ju = 15000n, In = (t) => t + au;
function es(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / ay}.${(n % ay).toString().padStart(6, "0")}`;
}
function Ad(t, e = Yr) {
  return t <= hn ? 0 : Number((t - hn) / In(e));
}
function Ed(t, e = 0n) {
  const n = zs - t - e;
  return n > 0n ? n : 0n;
}
function SI(t, e = Yr) {
  return t > zs ? "over" : t < hn + In(e) ? "empty" : t < mI ? "low" : "ok";
}
const vI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", kI = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", AI = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function EI(t) {
  var n, r, s, o;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((s = e["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = e["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || AI.some((i, a) => {
    var c;
    return ((c = e["core-" + (a + 1)]) == null ? void 0 : c.value) !== vI + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const O1 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", $d = 3, $I = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", II = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", cy = 1, [Zf, D1] = O1.split("."), Rr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function Jf(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function LI(t) {
  return Rr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function Ko(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function F1(t, e = []) {
  const n = await Ko(`/v2/contracts/call-read/${Zf}/${D1}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Zf, arguments: e.map((r) => "0x" + Rr(kn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return ss(Xr(n.result));
}
async function CI() {
  const t = await Ko(`/v2/contracts/source/${Zf}/${D1}?proof=0`);
  if (typeof t.source != "string" || await LI(t.source) !== kI) throw Error("Deployed source does not match the tested helper.");
  if (EI(await F1("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function j1(t) {
  return t.startsWith("SP") && ya(t) && !t.includes(".");
}
async function TI(t) {
  var r;
  if (!j1(t)) throw Error("Invalid mainnet wallet address.");
  const e = await Ko(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await Ko(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function BI(t) {
  const e = await Ko(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function _I(t, e) {
  var s, o;
  const n = await F1("get-owner", [gc(t), gc(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !j1(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function MI(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Jf(t), signal: AbortSignal.timeout(15e3) });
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
async function NI(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function PI(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = ha(Jf(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || da(ac(ru.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || da(r.contractAddress) + "." + r.contractName.content !== O1 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Rr(kn(r.functionArgs[0])) !== Rr(kn(gc(t.core))) || Rr(kn(r.functionArgs[1])) !== Rr(kn(gc(t.song))) || Rr(kn(r.functionArgs[2])) !== Rr(kn(G6(Jf(t.id)))) || t.amount !== "50" || e.postConditionMode !== Ta.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Ac.Equal || o.principal.prefix !== 2 || da(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || da(r.contractAddress) + "." + r.contractName.content !== $I || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Rr(kn(r.functionArgs[0])) !== Rr(kn(gc(t.song))) || typeof t.liked != "boolean" || Rr(kn(r.functionArgs[1])) !== Rr(kn(V6(t.liked))) || t.amount !== "0" || e.postConditionMode !== Ta.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || ss(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function HI(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Ru(t, ...e) {
  if (!HI(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function ly(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function UI(t, e) {
  Ru(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Qf(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function Id(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function bs(t, e) {
  return t << 32 - e | t >>> e;
}
const OI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", DI = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function R1(t) {
  if (Ru(t), OI)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += DI[t[n]];
  return e;
}
function FI(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function z1(t) {
  return typeof t == "string" && (t = FI(t)), Ru(t), t;
}
class jI {
}
function RI(t) {
  const e = (r) => t().update(z1(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function zI(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
function VI(t, e, n) {
  return t & e ^ ~t & n;
}
function GI(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class XI extends jI {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = Id(this.buffer);
  }
  update(e) {
    ly(this), e = z1(e), Ru(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Id(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ly(this), UI(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Qf(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    zI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Id(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
  }
  digest() {
    const { buffer: e, outputLen: n } = this;
    this.digestInto(e);
    const r = e.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(e) {
    e || (e = new this.constructor()), e.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: a } = this;
    return e.destroyed = i, e.finished = o, e.length = s, e.pos = a, s % n && e.buffer.set(r), e;
  }
  clone() {
    return this._cloneInto();
  }
}
const Uo = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), KI = /* @__PURE__ */ Uint32Array.from([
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
]), Oo = /* @__PURE__ */ new Uint32Array(64);
class YI extends XI {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Uo[0] | 0, this.B = Uo[1] | 0, this.C = Uo[2] | 0, this.D = Uo[3] | 0, this.E = Uo[4] | 0, this.F = Uo[5] | 0, this.G = Uo[6] | 0, this.H = Uo[7] | 0;
  }
  get() {
    const { A: e, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [e, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c) {
    this.A = e | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(e, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Oo[u] = e.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const w = Oo[u - 15], y = Oo[u - 2], v = bs(w, 7) ^ bs(w, 18) ^ w >>> 3, m = bs(y, 17) ^ bs(y, 19) ^ y >>> 10;
      Oo[u] = m + Oo[u - 7] + v + Oo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const w = bs(a, 6) ^ bs(a, 11) ^ bs(a, 25), y = f + w + VI(a, c, d) + KI[u] + Oo[u] | 0, m = (bs(r, 2) ^ bs(r, 13) ^ bs(r, 22)) + GI(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    Qf(Oo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Qf(this.buffer);
  }
}
const qI = /* @__PURE__ */ RI(() => new YI()), V1 = qI, WI = "xtrata.xyz/radio/listening-wallet", ZI = "Link a temporary listening wallet for pay-per-play; no spending permission", vs = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && ya(t), JI = (t) => ({
  domain: Pr({ name: De(WI), version: De("1"), "chain-id": jn(1) }),
  message: Pr({
    purpose: De(ZI),
    main: De(t.main),
    listening: De(t.listening),
    issued: jn(t.issued)
  })
}), G1 = 100000n, QI = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function tL(t, e) {
  const n = t.filter((s) => !s || typeof s.sender != "string" || s.sender === e || !vs(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= G1).sort(QI);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const ml = 50;
function cu(t) {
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
async function eL(t, e, n = 4) {
  if (!vs(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${ml}&offset=${i}`, s = cu(await e(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - ml);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= ml ? s : cu(await e(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const c = tL(a.transfers, t);
      if (c.ok && c.funder) return o > 0 ? { ...c, distinct: Math.max(c.distinct, 2) } : c;
      if (o === 0) return c;
      o = Math.max(0, o - ml);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Os = 50, nL = 6, rL = 20, uy = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function dy(t, e) {
  const n = t;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== e || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const c = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(c) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: c, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function sL(t, e, n) {
  if (!vs(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = cu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Os}&offset=0`));
    if (!s || s.total > nL * Os) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = Os; i < s.total; i += Os) {
      const a = cu(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Os}&offset=${i}`));
      if (!a || !a.transfers.length) return { ok: !1 };
      for (const c of a.transfers) r.set(c.txId + ":" + c.txIndex, c);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${t}/transactions?limit=${Os}&offset=${d}`, a = dy(await e(i(0)), t);
      if (!a || a.total > rL * Os) return { ok: !1 };
      const c = new Set(a.rows);
      for (const d of a.sent) o.set(d.txId, d);
      for (let d = Os; d < a.total; d += Os) {
        const f = dy(await e(i(d)), t);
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
function oL(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(uy).map((u, w) => {
    const y = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: y, kind: "gift", to: r.payer, at: w } : vs(u.sender) && y >= G1 ? { sender: u.sender, left: y, kind: "deposit", to: u.sender, at: w } : { sender: u.sender, left: y, kind: "dust", to: null, at: w };
  }), o = s.reduce((u, w) => u + w.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && vs(u.recipient) && u.amount > 0n).sort(uy), a = i.reduce((u, w) => u + w.amount, 0n), c = o - n - a;
  if (c < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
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
  if (d(s, c) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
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
function iL(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = t.find((d) => d.kind === "gift"), s = t.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], c = o > e;
  return n.forEach((d, f) => {
    if (d.amount <= e) {
      a.push(d);
      return;
    }
    const u = f === n.length - 1 && !c;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), c ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - e }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function fy(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const bl = 1500n, Pl = [100, 250, 500], aL = (t, e) => BigInt(t) * In(e), ea = ["prepared", "signed", "unknown", "pending"], cL = 30 * 6e4, lu = 6e4, na = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, lL = 3e3, uu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Ld = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function uL(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, c = null, d = null, f = !1, u = !1, w = !1, y = null, v = !1, m = "", $ = "", H = 0, O, k = null, L, B = [], W, at = -1 / 0;
  const ut = /* @__PURE__ */ new Set();
  let G = null, b = !1, C = 0, j = null, U = null, nt = !1, J = null, Ft = !1, Ht = null, Rt = !1, T = !1, _ = !1, wt = !1, jt = !1, $t = 0, _t = null, te = Promise.resolve();
  const A = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? Yr.toString()), X = (S) => !!o && !(o.features ?? []).includes(S), rt = (S, E) => `xtrata.ppp.v1.${S}:${E}`, M = "xtrata.ppp.v1.as-main", st = () => {
    if (t.main()) return;
    const S = t.store.get(M);
    return S && vs(S) ? S : void 0;
  }, ot = () => t.main() ?? st(), Z = (S = o == null ? void 0 : o.address) => {
    if (!S) return [];
    try {
      const E = JSON.parse(t.store.get(rt("entries", S)) || "[]");
      return Array.isArray(E) ? E : [];
    } catch {
      return [];
    }
  }, Q = (S) => {
    const E = [S, ...Z(S.address).filter((tt) => !(tt.txid === S.txid && tt.kind === S.kind))].slice(0, 200);
    t.store.set(rt("entries", S.address), JSON.stringify(E));
  }, lt = (S = o == null ? void 0 : o.address) => !!S && t.store.get(rt("on", S)) !== "0", zt = (S) => {
    o != null && o.address && t.store.set(rt("on", o.address), S ? "1" : "0");
  }, Vt = () => Z().filter((S) => ea.includes(S.status)), ce = () => it() ? [...Vt(), ...Z(Y()).filter((S) => ea.includes(S.status))] : Vt(), St = () => vt(o == null ? void 0 : o.address), vt = (S) => {
    if (!S) return null;
    try {
      return JSON.parse(t.store.get(rt("deposit", S)) || "null");
    } catch {
      return null;
    }
  }, pe = (S, E = o == null ? void 0 : o.address) => {
    E && t.store.set(rt("deposit", E), JSON.stringify(S));
  };
  let le = null;
  const R = (S = lu) => {
    const E = t.now();
    le = { since: le && E < le.until ? le.since : E, until: Math.max((le == null ? void 0 : le.until) ?? 0, E + S) };
  }, D = () => !!le && t.now() < le.until && (i === void 0 || i < hn + In(A())), K = () => !!St() || D(), Y = () => X("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), it = () => !!(o != null && o.address) && Y() !== o.address, ee = () => it() ? c && c.for === Y() ? c.value : void 0 : i, Gt = () => X("likeFee") ? xI : bI, ue = (S) => S !== void 0 && S < hn + Gt(), Xe = () => Vt().filter((S) => t.now() - S.created > cL && ut.has(S.txid)), re = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!ot() || r === ot() && !e.allowed), Ct = () => re() && !(o != null && o.linked), He = () => {
    const S = ot();
    return !Ct() && !!S && !!(o != null && o.linked) && o.linked !== S;
  }, rn = (S) => rt("return-to", S), $e = (S = o == null ? void 0 : o.address) => {
    if (!S) return;
    const E = t.store.get(rn(S));
    return E && vs(E) && E !== S ? E : void 0;
  }, Rn = (S = o == null ? void 0 : o.address) => G && G.for === S ? G.res : null;
  function Wn() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const S = $e();
    if (S) return { to: S, kind: "chosen" };
    const E = Rn();
    if (E != null && E.ok && E.funder) return { to: E.funder, kind: "funder" };
  }
  const ze = (S) => rt("gift", S);
  function We() {
    const S = o == null ? void 0 : o.address;
    if (!S) return null;
    if ((J == null ? void 0 : J.for) === S) return J.info;
    try {
      const E = JSON.parse(t.store.get(ze(S)) || "null");
      return E && typeof E.returnTo == "string" && typeof E.treasury == "string" ? E : null;
    } catch {
      return null;
    }
  }
  const Ln = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let _e = null, sn = null, Bs = !1;
  const qr = (S) => rt("award-claim", S), I = (S) => rt("award-send", S), z = (S) => {
    try {
      const E = JSON.parse(t.store.get(I(S)) || "null");
      return E && typeof E.txid == "string" && t.now() - E.at < 2 * 36e5 ? E : null;
    } catch {
      return null;
    }
  }, q = (S) => {
    try {
      const E = JSON.parse(t.store.get(qr(S)) || "null");
      return E && typeof E.txid == "string" && t.now() - E.at < 2 * 36e5 ? E : null;
    } catch {
      return null;
    }
  };
  async function V(S = !1) {
    var Xt;
    const E = Ln();
    if (!E || !t.awardStatus || Bs) return;
    const tt = (_e == null ? void 0 : _e.for) === E ? _e : null, pt = tt == null ? void 0 : tt.view.state, Yt = pt === "not-a-player" && ((Xt = We()) == null ? void 0 : Xt.drop) === "players", ct = tt ? Yt ? 2e4 : pt === "off" || pt === "not-a-player" ? 30 * 6e4 : q(E) || z(E) ? 2e4 : pt === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(tt && !S && t.now() - tt.at < ct)) {
      Bs = !0;
      try {
        const Ut = await t.awardStatus(E);
        if (_e = { for: E, view: Ut, at: t.now() }, Ut.state === "claimed" && t.store.set(qr(E), ""), Ut.state === "claimed" && Ut.holds === !1 && t.store.set(I(E), ""), Ut.state === "ready" && t.awardName && (sn == null ? void 0 : sn.for) !== E)
          try {
            sn = { for: E, name: await t.awardName(E), at: t.now() };
          } catch {
            sn = { for: E, name: void 0, at: t.now() };
          }
      } catch {
        _e = { for: E, view: tt && tt.view.state !== "off" && tt.view.state !== "not-a-player" ? { ...tt.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        Bs = !1;
      }
    }
  }
  function dt() {
    const S = Ln();
    if (!S || (_e == null ? void 0 : _e.for) !== S) return null;
    const E = _e.view;
    if (E.state === "off" || E.state === "not-a-player") return null;
    const tt = E.state === "claimed" ? null : q(S), pt = E.state === "claimed" && E.holds !== !1 ? z(S) : null;
    return { ...E, ...(sn == null ? void 0 : sn.for) === S ? { name: sn.name } : {}, ...tt ? { claimTx: tt.txid } : {}, ...pt ? { sendTx: pt.txid } : {} };
  }
  async function yt() {
    var Yt;
    const S = o == null ? void 0 : o.address;
    if (!S || !t.giftInfo || !((Yt = e == null ? void 0 : e.gifts) != null && Yt.enabled) || Ft) return;
    const E = (J == null ? void 0 : J.for) === S ? J : null, tt = E ? E.ok ? E.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (E && t.now() - E.at < tt) return;
    Ft = !0;
    const pt = We();
    try {
      const ct = await t.giftInfo(S);
      J = { for: S, info: ct, ok: !0, at: t.now() }, t.store.set(ze(S), JSON.stringify(ct));
    } catch {
      J = { for: S, info: pt, ok: !1, at: t.now() };
    } finally {
      Ft = !1;
    }
  }
  const qt = (S) => S.reduce((E, tt) => ea.includes(tt.status) ? E + BigInt(tt.amount || "0") + BigInt(tt.fee || "0") : E, 0n), Dt = () => qt(Z());
  function ne() {
    if (i === void 0) return 0;
    if (Ue()) {
      const E = ee() - qt(Z(Y())) - BigInt(dn.length) * In(A());
      return E > 0n ? Ad(E, A()) : 0;
    }
    const S = i - Dt() - BigInt(dn.length) * In(A());
    return S > 0n ? Ad(S, A()) : 0;
  }
  function Ue() {
    if (!it() || X("rootPlay") || i === void 0 || i >= hn + In(A())) return !1;
    const S = ee();
    return S !== void 0 && S - qt(Z(Y())) >= hn + In(A());
  }
  const de = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ie = "EMPTY — ADD STX TO PLAY";
  function Te() {
    if (!(e != null && e.here)) return null;
    const S = (E, tt) => ({ reason: E, text: tt });
    switch (Mn()) {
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
        return K() ? S("arriving", "YOUR PLAYS ARE ARRIVING") : S("out", it() ? de : Ie);
      case "ready":
        return !lt() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? S("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : _ ? ne() < 1 ? S("out", it() ? de : Ie) : null : S("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Le = () => {
    var S;
    return !!(o != null && o.address) && it() && !!((S = We()) != null && S.player);
  };
  function vn() {
    return Le() ? { locked: !0, known: !0 } : null;
  }
  const yn = 3 * 6e4, un = () => !!We() && !!t.history && !(o != null && o.linked);
  async function on() {
    const S = o.address, E = We(), { balance: tt, nonce: pt } = await t.chain.account(S), Yt = await t.history(S, !0);
    if (!Yt.ok) return null;
    const ct = oL({ self: S, balance: tt, inbound: Yt.inbound, outgoing: Yt.outgoing, gift: { sender: E.treasury, payer: E.returnTo } });
    if (!ct.ok) return null;
    const Xt = iL(ct.parts, ec);
    return { balance: tt, nonce: pt, parts: ct.parts, steps: Xt.steps, tooSmall: Xt.tooSmall.length };
  }
  const ls = () => Rt ? { state: "unavailable" } : !Ht || t.now() - Ht.at > yn || i !== void 0 && i !== Ht.balance ? { state: "none" } : Ht.plan;
  function Mn() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const S = ot();
    if (!Ct()) {
      if (!S) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : He() ? "wrong-wallet" : o.state === "known" ? "locked" : !Ct() && o.linked !== S ? "link" : i === void 0 ? "loading" : i > zs && !o.backedUp ? "over" : i < hn + In(A()) ? Ue() ? "ready" : "fund" : "ready" : "loading";
  }
  const Hr = () => {
    var S, E, tt, pt, Yt;
    return {
      step: Mn(),
      busy: d,
      message: m,
      error: $,
      notice: P(),
      gate: e,
      main: ot(),
      mainConnected: !!t.main(),
      standIn: st(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: dt(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((ct) => ct === "over" && (o != null && o.backedUp) ? "ok" : ct)(SI(i, A())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > zs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Ad(i, A()),
      allowance: i === void 0 ? zs : Ed(i, BigInt(((S = St()) == null ? void 0 : S.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: lt(),
      entries: Z(),
      depositTxid: ((E = St()) == null ? void 0 : E.txid) ?? O,
      depositPending: K(),
      arrival: K() ? { since: ((tt = St()) == null ? void 0 : tt.at) ?? (le == null ? void 0 : le.since) ?? t.now(), graceMs: lu } : null,
      walletOutdated: X("like"),
      canAnother: !!o && !X("another"),
      canForget: !!o && !X("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (J == null ? void 0 : J.for) === o.address && J.ok ? !!J.info : null,
      linkedListening: W && W === ot() ? B.map((ct) => ct.listening) : [],
      serverLinked: !!k && L === `${ot()}:${o == null ? void 0 : o.address}`,
      stuck: Xe().length,
      armed: wt,
      queued: dn.length,
      solo: Ct(),
      returnTo: (pt = Wn()) == null ? void 0 : pt.to,
      returnToKind: (Yt = Wn()) == null ? void 0 : Yt.kind,
      funderState: (() => {
        const ct = Rn();
        return ct ? ct.ok ? ct.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const ct = Rn();
        return !!ct && ct.ok && ct.distinct > 1;
      })(),
      walletCannotSolo: Ct() && X("standalone"),
      walletCannotMulti: X("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((ct) => ct !== ot() && ct !== (o == null ? void 0 : o.linked)),
      creditedTo: Ct() && (o != null && o.address) && (j == null ? void 0 : j.for) === o.address && j.main ? j.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get(rt("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (U == null ? void 0 : U.for) === o.address && U.unused,
      gift: (() => {
        const ct = We();
        return ct ? { player: ct.player, from: ct.from, source: ct.source, amount: ct.amount, ...ct.drop !== void 0 ? { drop: ct.drop } : {} } : null;
      })(),
      giftPlays: We() ? ne() : 0,
      albumFromMain: Ue(),
      playCost: In(A()),
      giftStop: Te(),
      albumLock: vn(),
      returnPlan: ls(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: X("slots"),
      likeFunds: (() => {
        var Ut;
        const ct = Y();
        if (!ct || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Xt = ee();
        return { address: ct, balance: Xt, low: ue(Xt), album: it(), pending: !!vt(ct), txid: (Ut = vt(ct)) == null ? void 0 : Ut.txid, main: ot() };
      })()
    };
  }, P = () => H ? H < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", kt = (S, E = "") => {
    m = S, $ = E, t.changed();
  };
  async function fe(S, E) {
    if (!d) {
      d = S, $ = "", t.changed();
      try {
        await E();
      } catch (tt) {
        const pt = tt instanceof Error ? tt.message : String(tt);
        $ = /Cancelled in the listening wallet/.test(pt) ? "" : pt, $ || (m = "Not now. Nothing was signed.", jt = !0);
      } finally {
        d = null, await pr(!0);
      }
    }
  }
  const Ws = () => !!(e != null && e.enabled) && e.here && (Ct() || !!ot() && e.allowed), Zo = () => Ws() && !He(), _s = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Ur = () => {
    if (He()) throw new Error(_s());
  };
  async function ir() {
    if (!Ws()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const Zn = (S) => {
    const E = ot();
    return S.request("listening.status", E ? { main: E } : void 0);
  };
  async function us(S = !1) {
    o != null && o.address && (!S && t.now() - a < 3e4 || (i = await t.chain.balance(o.address), a = t.now(), await vr(S)));
  }
  async function vr(S = !1) {
    const E = Y();
    if (!(!it() || !E || (o == null ? void 0 : o.state) !== "unlocked") && !(!S && (c == null ? void 0 : c.for) === E && t.now() - c.at < 3e4))
      try {
        c = { for: E, value: await t.chain.balance(E), at: t.now() };
      } catch {
      }
  }
  async function Ra(S) {
    if ((W !== S || t.now() - at >= 6e4) && (B = await t.links(S), W = S, at = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === S) return;
    const E = `${S}:${o.address}`;
    L === E && k || (k = B.find((tt) => tt.listening === o.address) ?? null, L = E);
  }
  async function ds() {
    const S = o == null ? void 0 : o.address;
    if (!Ct() || !S || o != null && o.linked || !t.funder || b || !i || i <= 0n) return;
    const E = Rn(S);
    if (E != null && E.ok && E.funder) return;
    const tt = E != null && E.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, C - 1), 30 * 6e4);
    if (!(G && G.for === S && t.now() - G.at < tt)) {
      b = !0;
      try {
        G = { for: S, res: await t.funder(S), at: t.now() };
      } catch {
        G = { for: S, res: { ok: !1 }, at: t.now() };
      } finally {
        b = !1;
      }
      C = G.res.ok ? 0 : C + 1;
    }
  }
  async function Ms() {
    const S = o == null ? void 0 : o.address;
    if (!(!Ct() || !S || o != null && o.linked || !t.mainOf || nt) && !(j && j.for === S && (j.ok || t.now() - j.at < 6e4))) {
      nt = !0;
      try {
        j = { for: S, main: await t.mainOf(S), ok: !0, at: t.now() };
      } catch {
        j = { for: S, main: null, ok: !1, at: t.now() };
      } finally {
        nt = !1;
      }
    }
  }
  async function za() {
    const S = o == null ? void 0 : o.address;
    if (!(!S || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (U == null ? void 0 : U.for) === S) && t.store.get(rt("created", S)) !== "1")
      try {
        U = { for: S, unused: await t.chain.confirmedNonce(S) === 0n };
      } catch {
      }
  }
  async function Ce() {
    var Yt;
    const S = o == null ? void 0 : o.address;
    if (!S) return !1;
    let E, tt = !1;
    const pt = /* @__PURE__ */ new Map();
    for (const ct of ce())
      try {
        const Xt = await t.chain.transaction(ct.txid);
        if (!Xt) {
          if (ut.add(ct.txid), t.now() - ct.created > 15 * 6e4 && !pt.has(ct.address) && pt.set(ct.address, await t.chain.confirmedNonce(ct.address)), E = pt.get(ct.address), E !== void 0 && E > BigInt(ct.nonce)) {
            Q({ ...ct, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((ct.status === "unknown" || ct.status === "signed") && ct.raw)
            try {
              await t.chain.broadcast(ct.raw, ct.txid), Q({ ...ct, status: "pending" });
            } catch (x) {
              na(x) && Q({ ...ct, status: "failed", note: x.message, raw: void 0 });
            }
          continue;
        }
        ut.delete(ct.txid);
        const Ut = String(Xt.tx_status);
        if (Ut === "success" && Xt.canonical !== !1 && Xt.is_unanchored === !1) {
          if (Q({ ...ct, status: "confirmed", confirmedAt: t.now(), actualFee: String(Xt.fee_rate ?? ct.fee), raw: void 0 }), tt = !0, ct.kind === "like" && (v = !0, ct.status !== "confirmed" && typeof ct.liked == "boolean"))
            try {
              (Yt = t.likeConfirmed) == null || Yt.call(t, ct.song, ct.liked);
            } catch {
            }
        } else Ut.startsWith("abort_") || Ut.startsWith("dropped_") ? Q({ ...ct, status: "failed", note: Ut, raw: void 0 }) : ct.status !== "pending" && Q({ ...ct, status: "pending" });
      } catch {
      }
    for (const ct of it() ? [S, Y()] : [S]) {
      const Xt = vt(ct);
      if (Xt)
        try {
          const Ut = await t.chain.transaction(Xt.txid), x = String((Ut == null ? void 0 : Ut.tx_status) ?? "");
          (x === "success" && Ut.is_unanchored === !1 || x.startsWith("abort_") || x.startsWith("dropped_") || !Ut && t.now() - Xt.at > 2 * 36e5) && (pe(null, ct), x === "success" && R(2e4), a = -1 / 0, c = null, /on its way/i.test(m) && (m = ""));
        } catch {
        }
    }
    return tt;
  }
  async function pr(S = !1) {
    var E;
    try {
      const tt = ot();
      if ((S || !e || r !== tt || t.now() - n > 3e5) && (e = await t.config(tt), n = t.now(), r = tt), !e.enabled || !e.here || !Ct() && (!tt || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), wt && Wr(), t.changed();
        return;
      }
      await ir(), o = await Zn(s), He() && o.state === "unlocked" && (Vn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Zn(s)), tt && e.allowed && await Ra(tt), await us(S), await ds(), await Ms(), await za(), await yt(), await V(), await Ce() && await us(!0), await vr(), await Ns(), H = 0;
    } catch {
      H++;
    }
    if (Mn() === "locked" ? Js() : wt && Wr(), v) {
      v = !1;
      try {
        (E = t.likesChanged) == null || E.call(t);
      } catch {
      }
    }
    t.changed(), dn.length && !Zr && no();
  }
  async function zi(S) {
    const E = o == null ? void 0 : o.root;
    if (!E || o != null && o.slot || !(o != null && o.address) || X("slots")) return;
    const tt = Number(t.store.get(rt("slot", E)));
    if (!(!Number.isSafeInteger(tt) || tt < 1))
      try {
        const { balance: pt } = await t.chain.account(o.address);
        if (pt >= hn + In(A())) return;
        await S.request("listening.openSlot", { slot: tt }), o = await Zn(S), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Zs(S, E) {
    var ct;
    Ur();
    const tt = !(o != null && o.address) || lt(o.address), pt = o != null && o.linked ? (ct = t.nameOf) == null ? void 0 : ct.call(t, o.linked) : void 0;
    await S.request("listening.unlock", { mode: "unlock", terms: tt ? fs() : void 0, anyPasskey: E, ...ot() ? { main: ot() } : {}, ...pt ? { label: pt } : {} }), o = await Zn(S), tt && (lt(o.address) ? await Or() : await S.request("listening.stop")), await zi(S), kt(tt ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const Yt = y;
    y = null, Yt && t.now() - Yt.at < 12e4 && setTimeout(() => void pr(!0).then(() => Jr(Yt)), 0);
  }
  function Js() {
    wt || d || jt || $t >= 3 || !s || !(o != null && o.address) || (wt = !0, te = (async () => {
      try {
        await Zs(s, !1), $t = 0;
      } catch (S) {
        const E = S instanceof Error ? S.message : String(S);
        /Cancelled in the listening wallet/.test(E) ? _t || (jt = !0, kt("Not now. Nothing was signed.")) : /did not answer/.test(E) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : ($t++, $ = E);
      } finally {
        wt = !1;
        const S = _t;
        _t = null, S ? await S() : await pr(!0);
      }
    })());
  }
  async function Wr(S) {
    wt && (_t = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await te), S && await S(), t.changed();
  }
  const fs = () => ({
    fee: A().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: zs.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function Or() {
    if (!(o != null && o.address)) return !1;
    if (_ || (_ = await t.tabLock(o.address)), !_)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function Qs(S, E) {
    const tt = o.address, { balance: pt, nonce: Yt } = E ?? await t.chain.account(tt);
    i = pt;
    const ct = await s.request("listening.prepareReturn", {
      mode: S.mode,
      balance: pt.toString(),
      nonce: Yt.toString(),
      fee: ec.toString(),
      ...S.amount !== void 0 ? { amount: S.amount.toString() } : {},
      ...S.linked ? {} : { destination: S.to }
    });
    if (ct.recipient !== S.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Xt = S.mode === "amount" ? S.amount : S.mode === "all" ? pt - ec : pt - zs - ec, Ut = ha(ct.raw);
    if (ss(Ut.payload.recipient).value !== S.to || String(Ut.payload.amount) !== ct.amount || Xt !== void 0 && ct.amount !== Xt.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const x = {
      id: Ld(),
      address: tt,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: ct.recipient,
      amount: ct.amount,
      fee: ct.fee,
      nonce: Yt.toString(),
      created: t.now(),
      status: "signed",
      raw: ct.raw,
      txid: ct.txid
    };
    t.validate(x), Q(x);
    try {
      await t.chain.broadcast(ct.raw, ct.txid), Q({ ...x, status: "pending" });
    } catch (N) {
      throw Q({ ...x, status: "unknown", note: N.message }), N;
    }
    return ct;
  }
  const Vi = ju, Jo = ec;
  async function gr(S, E, tt) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (X("slots") || X("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const pt = o.slot ?? 0;
    if (S === E || ![S, E].includes(pt) || ![S, E].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const Yt = o.root ?? o.address, ct = S === 0 ? Yt : o.address, Xt = E === 0 ? Yt : o.address, { balance: Ut, nonce: x } = await t.chain.account(ct);
    if (Ut < tt + Jo + hn) throw new Error(S === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const N = await s.request("listening.signMove", { from: S, to: E, amount: tt.toString(), fee: Jo.toString(), nonce: x.toString(), balance: Ut.toString() }), et = ha(N.raw);
    if (N.from !== ct || N.to !== Xt || N.amount !== tt.toString() || ss(et.payload.recipient).value !== Xt || String(et.payload.amount) !== tt.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const mt = {
      id: Ld(),
      address: ct,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Xt,
      amount: N.amount,
      fee: N.fee,
      nonce: x.toString(),
      created: t.now(),
      status: "signed",
      raw: N.raw,
      txid: N.txid
    };
    t.validate(mt), Q(mt);
    try {
      await t.chain.broadcast(N.raw, N.txid), Q({ ...mt, status: "pending" });
    } catch (Ne) {
      throw Q({ ...mt, status: "unknown", note: Ne.message }), Ne;
    }
    return pe({ txid: N.txid, amount: N.amount, at: t.now() }, Xt), Xt === Yt && Yt !== o.address ? c = null : a = -1 / 0, N;
  }
  let zn = !1;
  const to = /* @__PURE__ */ new Map(), Dr = (S) => rt("float", S);
  async function Ns() {
    if (zn || (o == null ? void 0 : o.state) !== "unlocked" || !it() || X("move") || X("rootLike") || !o.address) return;
    const S = o.address;
    if (t.store.get(Dr(S)) === "1") return;
    const E = We();
    if (!(E != null && E.player) || E.state !== "arrived") return;
    const tt = ee();
    if (tt === void 0 || i === void 0) return;
    if (!ue(tt)) {
      t.store.set(Dr(S), "1");
      return;
    }
    if (vt(Y()) || Cn() || ce().length || i < Vi * 4n + hn + Jo) return;
    const pt = to.get(S);
    if (!(pt && (pt.n >= 3 || t.now() - pt.at < 5 * 6e4))) {
      zn = !0, to.set(S, { n: ((pt == null ? void 0 : pt.n) ?? 0) + 1, at: t.now() });
      try {
        await gr(o.slot ?? 0, 0, Vi), t.store.set(Dr(S), "1");
      } catch (Yt) {
        console.warn("[radio] likes float not sent yet", Yt);
      } finally {
        zn = !1;
      }
    }
  }
  async function Fr(S) {
    if (Vt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (X("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const E = await on().catch(() => null);
    if (!E)
      throw Ht = null, Rt = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Rt = !1, i = E.balance;
    const tt = { balance: E.balance, nonce: E.nonce };
    if (S === "excess") {
      const Ut = fy(E.parts) ?? $e();
      if (!Ut) throw new Error("Choose where to send the excess first.");
      await Qs({ mode: "excess", to: Ut, linked: !1 }, tt), Ht = null, kt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const pt = E.steps;
    if (!pt.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ht && Ht.balance === E.balance && t.now() - Ht.at <= yn && Ht.steps.length === pt.length && Ht.steps.every((Ut, x) => Ut.to === pt[x].to && Ut.mode === pt[x].mode && Ut.send === pt[x].send))) {
      Ht = {
        at: t.now(),
        balance: E.balance,
        steps: pt,
        parts: E.parts,
        plan: { state: "ready", steps: pt.map((Ut) => ({ to: Ut.to, kind: Ut.kind, send: Ut.send.toString() })), kept: E.tooSmall, excess: fy(E.parts) }
      }, kt(pt.length > 1 ? `This goes back in ${pt.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const ct = pt[0], Xt = ct.to ?? $e();
    if (!Xt) throw new Error("Choose where to send the rest first.");
    if (ct.mode === "amount" && X("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await Qs({ mode: ct.mode, to: Xt, linked: !1, ...ct.mode === "amount" ? { amount: ct.send } : {} }, tt), Ht = null, pt.length === 1 ? (zt(!1), kt("Returned ✓ Paying is off.")) : kt(`Returned ✓ ${pt.length - 1} more ${pt.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function Ps() {
    if (!(o != null && o.unproven)) return;
    const S = await ir();
    await S.request("listening.prove"), o = await Zn(S);
  }
  const Jn = {
    forceRefresh: () => pr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (S) => {
      if (!t.main() && !(S !== null && !vs(S))) {
        if (S === st()) return pr(!0);
        t.store.set(M, S ?? ""), $ = "", m = "", i = void 0, a = -1 / 0, c = null, await pr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => fe("Check the listening wallet…", async () => {
      const S = await ir();
      if (X("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Vt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Vn(), await S.request("listening.forget"), i = void 0, o = await Zn(S), zt(!1), kt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (S) => fe("Waiting for your passkey…", async () => {
      const E = await ir(), tt = !!(S != null && S.another) && !t.main() && !X("another");
      tt && (o == null ? void 0 : o.state) === "unlocked" && await E.request("listening.lock"), await E.request("listening.unlock", { mode: "create", terms: fs(), ...t.main() ? { main: t.main() } : {}, ...S != null && S.quick && !t.main() ? { quick: !0 } : {}, ...tt ? { another: !0 } : {} }), o = await Zn(E), o.address && t.store.set(rt("created", o.address), "1"), zt(!0), kt(Ct() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await Or();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Qo = t.now() + eo;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (S) => {
      S ? R() : le = null, t.changed();
    },
    giftSent: (S, E) => {
      !(o != null && o.address) || St() || (pe({ txid: S, amount: E.toString(), at: t.now() }), a = -1 / 0, J = null, _e && (_e = { ..._e, at: -1 / 0 }), kt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (S) => {
      if (Ur(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (X("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await ir()).request("listening.bindSlot", { slot: S, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (S, E, tt, pt) => {
      pe({ txid: tt, amount: pt.toString(), at: t.now() }, E), J = null, await Jn.openAlbum(S), kt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (S) => fe("Opening…", async () => {
      if (Ur(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (X("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || u || w) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === S) return;
      Vn(), await s.request("listening.openSlot", { slot: S }), o = await Zn(s), i = void 0, a = -1 / 0, Ht = null, Rt = !1;
      const E = o.root;
      E && S > 0 && t.store.set(rt("slot", E), String(S)), kt(S === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (S = !1) => {
      const E = () => fe("Waiting for your passkey…", async () => Zs(await ir(), S));
      return wt ? S ? X("cancel") ? (kt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Wr(async () => {
        (Mn() === "locked" || Mn() === "intro") && await E();
      }) : te : E();
    },
    link: () => fe("Sign in your wallet…", async () => {
      Ur();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const E = (await t.links(S)).find((tt) => tt.listening === o.address);
      if (E)
        await s.request("listening.link", { main: S, issued: E.issued, mainSignature: E.mainSignature });
      else {
        const tt = { main: S, listening: o.address, issued: t.now() }, pt = await t.signWithMain(S, JI(tt)), Yt = await s.request("listening.link", { main: S, issued: tt.issued, mainSignature: pt });
        await t.saveLink({ ...tt, mainSignature: pt, listeningSignature: Yt.listeningSignature }), at = -1 / 0;
      }
      kt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await fe("One more passkey check…", Ps), !(o != null && o.unproven)) : !0,
    deposit: () => fe("Approve the deposit in your wallet…", async () => {
      Ur(), await Ps();
      const S = t.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (St()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (D()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await us(!0);
      const E = Ed(i ?? 0n);
      if (E <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      O = await t.deposit(S, o.address, E), O && pe({ txid: O, amount: E.toString(), at: t.now() }), kt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => fe("Approve the top-up in your wallet…", async () => {
      Ur(), await Ps();
      const S = t.main(), E = Y();
      if (!S || !E) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (vt(E)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const tt = await t.chain.balance(E);
      it() ? c = { for: E, value: tt, at: t.now() } : (i = tt, a = t.now());
      const pt = Ed(tt);
      if (pt <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const Yt = await t.deposit(S, E, pt);
      Yt && pe({ txid: Yt, amount: pt.toString(), at: t.now() }, E), kt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (S) => fe("Adding plays…", async () => {
      if (Ur(), !it()) throw new Error("Open the album you want to add plays to first.");
      if (!Pl.includes(S)) throw new Error("Choose one of the amounts offered.");
      const E = aL(S, A());
      if (f || u || w) throw new Error("Still sending a payment. Try again in a moment.");
      if (ce().length || St()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await gr(0, o.slot ?? 0, E), kt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => fe("Confirm in the listening wallet…", async () => {
      if (!Zo()) throw new Error("Connect your wallet first.");
      await Or(), await s.request("listening.approveSession", fs()), zt(!0), kt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => fe("Clearing…", async () => {
      for (const S of Xe())
        await t.chain.transaction(S.txid) || Q({ ...S, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      kt("Cleared ✓");
    }),
    switchOff: () => fe("Switching off…", async () => {
      Vn(), await (s == null ? void 0 : s.request("listening.stop")), zt(!1), kt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => fe("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const S = await ir();
      await S.request("listening.backup"), o = await Zn(S), kt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (S, E) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (X("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await ir()).request("listening.signShelf", { action: S, ...E ? { release: E } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (S, E, tt) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (X("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (tt.plays && tt.plays !== "0" && X("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", $ = "", t.changed();
      try {
        return await (await ir()).request("listening.signEdition", { mode: S, content: E, terms: tt });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      sn = null, await V(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (S) => fe("Confirm in the listening wallet…", async () => {
      var x, N, et, mt;
      const E = Ln();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !E) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (X("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (q(E)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || u || w || ce().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await Or();
      const tt = await t.awardNote(E, S), { balance: pt, nonce: Yt } = await t.chain.account(E);
      if (pt < bl) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Xt = await (await ir()).request("listening.signAward", {
        cls: tt.cls,
        number: tt.number,
        plays: tt.plays,
        record: tt.record,
        signature: tt.signature,
        fee: bl.toString(),
        nonce: Yt.toString(),
        balance: pt.toString()
      }), Ut = ha(Xt.raw);
      if (Xt.hero !== E || Xt.number !== tt.number || ((N = (x = Ut.payload) == null ? void 0 : x.functionName) == null ? void 0 : N.content) !== "claim" || ((mt = (et = Ut.payload) == null ? void 0 : et.contractName) == null ? void 0 : mt.content) !== II.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Xt.raw, Xt.txid), t.store.set(qr(E), JSON.stringify({ txid: Xt.txid, at: t.now() })), a = -1 / 0, _e && (_e = { ..._e, at: -1 / 0 }), kt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (S) => fe("Confirm in the listening wallet…", async () => {
      var N, et, mt;
      const E = Ln(), tt = dt();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !E) throw new Error("Unlock your player first.");
      if ((tt == null ? void 0 : tt.state) !== "claimed" || tt.inscription === void 0) throw new Error("There is no record to send yet.");
      if (tt.holds === !1) throw new Error("This record has already been sent.");
      if (tt.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (z(E)) throw new Error("Your record is already on its way.");
      const pt = S.trim();
      if (!vs(pt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (pt === E) throw new Error("That is your player itself. Enter the address to send it to.");
      if (X("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || u || w || ce().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Or();
      const { balance: Yt, nonce: ct } = await t.chain.account(E);
      if (Yt < bl) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const Ut = await (await ir()).request("listening.signSendRecord", { inscription: tt.inscription, recipient: pt, fee: bl.toString(), nonce: ct.toString(), balance: Yt.toString() }), x = ha(Ut.raw);
      if (Ut.from !== E || Ut.recipient !== pt || Ut.inscription !== tt.inscription || ((et = (N = x.payload) == null ? void 0 : N.functionName) == null ? void 0 : et.content) !== "transfer" || ss((mt = x.payload.functionArgs) == null ? void 0 : mt[2]).value !== pt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Ut.raw, Ut.txid), t.store.set(I(E), JSON.stringify({ txid: Ut.txid, at: t.now() })), a = -1 / 0, _e && (_e = { ..._e, at: -1 / 0 }), kt("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => fe("Locking…", async () => {
      Vn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, kt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (S) => {
      const E = String(S ?? "").trim();
      if (!(o != null && o.address)) return kt("", "Unlock the listening wallet first.");
      if (!vs(E)) return kt("", "Enter a standard mainnet address (it starts with SP).");
      if (E === o.address) return kt("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(rn(o.address), E), kt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(rn(o.address), ""), t.changed();
    },
    returnFunds: (S) => fe("Check the return in the listening wallet…", async () => {
      if (!Zo()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (un()) return Fr(S);
      const E = Wn();
      if (!E) throw new Error(Ct() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (E.kind !== "linked" && X("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Vt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await Qs({ mode: S, to: E.to, linked: E.kind === "linked" }), S === "all" && zt(!1), kt(S === "all" ? E.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, dn = [], Nn = 10, eo = 30 * 6e4;
  let Zr = !1, Qo = 0;
  const Va = (S) => t.now() < Qo && (S === "intro" || S === "locked" || S === "link" || S === "fund" && K()), Cn = () => f || !!d || u || w, Vn = () => {
    dn.length && (dn.length = 0, t.changed());
  };
  async function Ga(S) {
    if (!dn.some((E) => E.id === S.id) && !Z().some((E) => E.id === S.id) && (dn.push({ ...S, at: t.now() }), dn.length > Nn && dn.shift()), Cn() || Vt().length) {
      const E = dn.length;
      m = `Queued ${E === 1 ? "this song" : E + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await no();
  }
  async function no() {
    if (!Zr) {
      Zr = !0;
      try {
        for (; dn.length; ) {
          for (; dn.length && t.now() - dn[0].at > eo; ) dn.shift();
          if (!dn.length || Cn() || await ti(dn[0]) === "wait") return;
          dn.shift();
        }
      } finally {
        Zr = !1, t.changed();
      }
    }
  }
  async function ti(S) {
    var E;
    f = !0;
    try {
      await pr();
      const tt = Mn();
      if (tt === "loading" || Va(tt)) return "wait";
      if (tt !== "ready" || !lt() || !(o != null && o.session) || o.session.playsLeft < 1 || !_) return "done";
      const pt = Ue();
      if (pt ? Z(Y()).some((mt) => ea.includes(mt.status)) : Vt().length) return "wait";
      T || (await t.chain.verify(), T = !0);
      const Yt = pt ? Y() : o.address, { balance: ct, nonce: Xt } = await t.chain.account(Yt);
      pt ? c = { for: Yt, value: ct, at: t.now() } : (i = ct, a = t.now());
      const Ut = await t.chain.owner($d, S.song);
      if (Ut === Yt || Ut === o.address || Ut === ot()) return "done";
      const x = await s.request("listening.signPlay", {
        core: $d,
        song: S.song,
        receipt: S.id,
        fee: A().toString(),
        nonce: Xt.toString(),
        balance: ct.toString(),
        ...pt ? { from: "root" } : {}
      }), N = {
        id: S.id,
        address: Yt,
        kind: "play",
        core: $d,
        song: S.song,
        recipient: Ut,
        amount: "50",
        fee: A().toString(),
        nonce: Xt.toString(),
        created: t.now(),
        status: "signed",
        raw: x.raw,
        txid: x.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(N), Q(N);
      const et = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`;
      try {
        await t.chain.broadcast(x.raw, x.txid), Q({ ...N, status: "pending" }), m = `♪ Paid ${et}${pt ? " from your main credits" : ""}`, $ = "";
      } catch (mt) {
        Q({ ...N, status: na(mt) ? "failed" : "unknown", note: mt.message, ...na(mt) ? { raw: void 0 } : {} }), $ = mt.message;
      }
      return o = await Zn(s), "done";
    } catch (tt) {
      const pt = tt instanceof Error ? tt.message : "payment unavailable";
      return (E = We()) != null && E.player ? (m = "Payment is taking a moment: " + pt, "wait") : (m = "This song played free: " + pt, "done");
    } finally {
      f = !1, t.changed();
    }
  }
  function ro(S) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Mn()) || X("like") ? !1 : (Jr(S), !0);
  }
  async function Jr(S) {
    const E = S.title ? `“${S.title}”` : `song #${S.song}`, tt = (Ze) => {
      var ar;
      $ = Ze, m = "";
      try {
        (ar = t.likeFailed) == null || ar.call(t, S.song);
      } catch {
      }
      t.changed();
    }, pt = it(), Yt = Mn(), ct = ot(), Xt = pt && (Yt === "fund" || Yt === "over") ? "ready" : Yt, Ut = Ct() ? Y() : ct;
    if (Xt === "locked") {
      y = { ...S, at: t.now() }, kt(`Unlock to like ${E}. It sends straight after.`);
      return;
    }
    if (Xt === "wrong-wallet") return tt(_s());
    if (Xt === "link") return tt("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Ct() && X("standalone")) return tt("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Xt === "fund") return tt("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Xt === "over") return tt("Return the excess first: the listening wallet holds more than 1 STX.");
    if (pt) {
      await vr(!0);
      const Ze = ee();
      if (ue(Ze))
        return t.changed(), tt(uu);
    }
    if (Xt !== "ready" || !Ut) return tt("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return tt("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!_) return tt("Pay-per-play is running in another tab. Like from that tab.");
    const x = Z(Y()).find((Ze) => Ze.kind === "like" && Ze.song === S.song);
    if (x && ea.includes(x.status))
      return tt(`Your last like for ${E} is still on its way. It can change again once it confirms.`);
    if (u) return tt("One like at a time: your last one is still being sent.");
    if ((x == null ? void 0 : x.status) === "confirmed" && t.now() - (x.confirmedAt ?? 0) < lL)
      return tt(`Your like for ${E} has only just confirmed. Try again in a moment.`);
    let N;
    w = !0;
    try {
      N = t.likeState ? (await t.likeState(Ut, S.song)).by : S.likedBy ?? [];
    } catch {
      N = S.likedBy;
    } finally {
      w = !1;
    }
    if (!N) return tt(`Could not check ${E} right now. Try the heart again.`);
    const et = Y(), Ne = ((x == null ? void 0 : x.status) === "confirmed" && typeof x.liked == "boolean" && t.now() - (x.confirmedAt ?? x.created) < 5 * 6e4 ? x.liked : void 0) ?? N.includes(et);
    if (!Ne && N.some((Ze) => Ze !== et)) return tt(Ct() ? `${E} was liked from another wallet of yours. Unlike it there.` : `${E} was liked from your main wallet${N.includes(ct) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await Gi({ song: S.song, liked: !Ne, title: S.title, artist: S.artist });
  }
  async function Gi(S) {
    var pt, Yt, ct;
    if (u) {
      kt("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const E = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`, tt = t.wait ?? ((Xt) => new Promise((Ut) => setTimeout(Ut, Xt)));
    try {
      kt(`${S.liked ? "Liking" : "Unliking"} ${E}…`);
      const Xt = t.now() + 12e4;
      for (; f || (it() ? Z(Y()).some((Ne) => ea.includes(Ne.status)) : Vt().length); ) {
        if (t.now() > Xt) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await tt(5e3), await pr(!0);
      }
      if (!it() && Mn() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const Ut = Y(), { balance: x, nonce: N } = await t.chain.account(Ut);
      if (it() ? c = { for: Ut, value: x, at: t.now() } : (i = x, a = t.now()), ue(x)) throw new Error(uu);
      const et = await s.request("listening.signLike", {
        song: S.song,
        liked: S.liked,
        fee: Gt().toString(),
        nonce: N.toString(),
        balance: x.toString()
      }), mt = {
        id: Ld(),
        address: Ut,
        kind: "like",
        core: 0,
        song: S.song,
        liked: S.liked,
        recipient: "",
        amount: "0",
        fee: Gt().toString(),
        nonce: N.toString(),
        created: t.now(),
        status: "signed",
        raw: et.raw,
        txid: et.txid,
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      t.validate(mt), Q(mt);
      try {
        await t.chain.broadcast(et.raw, et.txid), Q({ ...mt, status: "pending" }), m = `${S.liked ? "♥ Liked" : "Unliked"} ${E}`, $ = "";
        try {
          (pt = t.likeSent) == null || pt.call(t, S.song, S.liked);
        } catch {
        }
      } catch (Ne) {
        if (Q({ ...mt, status: na(Ne) ? "failed" : "unknown", note: Ne.message, ...na(Ne) ? { raw: void 0 } : {} }), $ = Ne.message, na(Ne)) try {
          (Yt = t.likeFailed) == null || Yt.call(t, S.song);
        } catch {
        }
      }
      o = await Zn(s);
    } catch (Xt) {
      $ = "Like not sent: " + (Xt instanceof Error ? Xt.message : "the listening wallet is unavailable");
      try {
        (ct = t.likeFailed) == null || ct.call(t, S.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), no();
    }
  }
  return { snapshot: Hr, refresh: pr, onListened: Ga, heart: ro, toggleLike: Jr, ...Jn };
}
const X1 = ["Connect", "Passkey", "Link & fund", "Listen"], K1 = ["Passkey", "Add 1 STX", "Listen"], th = (t) => t ? K1 : X1;
function dL(t) {
  if (t.solo) return fL(t);
  const e = X1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function fL(t) {
  const e = K1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function hL(t, e) {
  return !e || e.at >= th(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const pL = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function gL(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !pL(r.id)));
}
const yL = {}, wL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, mL = (t) => {
  const e = yL;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, bL = (t) => `/hiro/${t}`, xL = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, SL = (t) => {
  const e = mL(t);
  if (e)
    return [xL(e)];
  const n = wL[t];
  return typeof window < "u" ? [`${window.location.origin}${bL(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, vL = {}, hy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, kL = "xtrata.log.enabled", AL = "xtrata.log.level", EL = "xtrata.log.tags", $L = "xtrata.log.dedupe", xl = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, IL = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, LL = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, CL = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, TL = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, BL = () => {
  const t = vL ?? {}, e = xl(kL) ?? t.VITE_LOG_ENABLED, n = xl(AL) ?? t.VITE_LOG_LEVEL, r = xl(EL) ?? t.VITE_LOG_TAGS, s = xl($L) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: IL(e),
    level: LL(n) ?? "warn",
    tags: TL(r),
    dedupe: CL(s)
  };
}, _L = (t, e, n) => !t.enabled || hy[n] < hy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), ML = (t, e, n, r) => {
  const s = BL();
  if (!_L(s, e, t) || PL(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, NL = /* @__PURE__ */ new Set();
let py = null;
const PL = (t, e, n, r, s) => (py !== t && (NL.clear(), py = t), !1), HL = (t, e, n) => ML("debug", t, e, n), UL = {}, OL = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, DL = (t) => {
  const e = UL, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : OL[t];
}, FL = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, jL = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return FL.test(n) ? n : null;
}, RL = (t) => t.replace(/\/+$/, ""), zL = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), gy = (t) => {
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
}, ra = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, VL = (t) => {
  var c, d;
  let e;
  try {
    e = ss($6(t));
  } catch {
    return null;
  }
  const n = ra(e);
  if (!n || n.success === !1)
    return null;
  const r = ra(n.value), s = ra(r == null ? void 0 : r.value), o = ra(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = gy((c = ra(o.name)) == null ? void 0 : c.value), a = gy((d = ra(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : jL(`${i}.${a}`);
}, GL = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${RL(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [k1(i1(t.address))]
    }),
    signal: t.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : VL(o.result);
}, XL = async (t) => {
  const e = t.address.trim();
  if (!ya(e))
    return null;
  const n = DL(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of SL(t.network))
    try {
      return await GL({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return HL("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: zL(r)
  }), null;
};
function KL(t, e, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, c) => {
    c.pending = !0, c.failedAt = void 0, Promise.resolve().then(() => t(a)).then((d) => {
      c.pending = !1, d && (c.name = d, e());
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
const yy = Object.freeze({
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
}), wy = Object.freeze({ 139: "melophonic" });
function my(t, e = "") {
  const n = String(t);
  return Object.hasOwn(yy, n) ? yy[n] : Object.hasOwn(wy, n) ? wy[n] : e;
}
const by = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function xy(t, e = "") {
  return Object.hasOwn(by, String(t)) ? by[String(t)] : e;
}
const Y1 = 10000n, dp = 1000000n, du = 3000n, YL = (t, e) => `${t}#gift=${e}`, qL = 100, nc = (t, e = Yr) => t <= hn ? 0 : Number((t - hn) / In(e)), Sy = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), fp = "xtrata.xyz/radio/gifts", cc = qL, WL = "Create a prefunded Xtrata radio gift batch", ZL = (t) => ({
  domain: Pr({ name: De(fp), version: De("1"), "chain-id": jn(1) }),
  message: Pr({
    purpose: De(WL),
    creator: De(t.creator),
    count: jn(t.count),
    amount: jn(BigInt(t.amount)),
    label: De(t.label),
    issued: jn(t.issued),
    ...t.player ? { player: De(t.player) } : {}
  })
}), q1 = (t, e, n = Yr) => hn + BigInt(t) * In(n) + (e ? ju : 0n), JL = (t, e = Yr) => Number((dp - hn - (t ? ju : 0n)) / In(e)), W1 = (t, e) => BigInt(t) * (e + du);
function QL(t, e, n, r = Yr) {
  const s = n ? ju : 0n, o = e > hn + s ? e - hn - s : 0n, i = Number(o / In(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * au,
    fees: BigInt(i) * r,
    reserve: hn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: du,
    perCopy: e + du,
    total: W1(t, e)
  };
}
const tC = (t) => t >= Y1 && t <= dp, eC = 90, vy = [30, 90], nC = "Extend my prefunded Xtrata radio gift batches; no spending permission", rC = (t) => ({
  domain: Pr({ name: De(fp), version: De("1"), "chain-id": jn(1) }),
  message: Pr({ purpose: De(nC), creator: De(t.creator), batch: De(t.batch), days: jn(t.days), issued: jn(t.issued) })
}), ky = 40, sC = "Create an Xtrata radio gift player", Hl = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), oC = /^[^\u0000-\u001f\u007f<>]+$/u;
function Ay(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && oC.test(t) : !n;
}
function Z1(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!Ay(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!Ay(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > ky) throw new Error(`A player holds 1 to ${ky} songs.`);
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
const J1 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return R1(V1(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, iC = (t) => ({
  domain: Pr({ name: De(fp), version: De("1"), "chain-id": jn(1) }),
  message: Pr({
    purpose: De(sC),
    admin: De(t.admin),
    player: De(t.hash),
    issued: jn(t.issued)
  })
}), Kr = (t) => t.tracks.filter((e) => !e.hidden), aC = (t) => t.tracks.find((e) => e.hidden) ?? null, Cd = [300, 500, 1e3], wc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Sl = (t) => typeof t == "string" && wc.some((e) => e.id === t), pi = (t) => wc.find((e) => e.id === t), cC = (t) => wc.find((e) => t >= e.min) ?? wc[wc.length - 1];
function lC(t, e = Yr) {
  return cC(t <= hn ? 0 : Number((t - hn) / In(e)));
}
const Q1 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], uC = "1000 Players";
function hp(t = cc) {
  const e = [];
  for (const n of Q1) {
    const r = q1(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${uC} ${String(i).padStart(2, "0")}`, amount: r, deposit: W1(o, r) });
    }
  }
  return e;
}
const pp = (t = hp()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: Q1.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), dC = 23 * 36e5, Ey = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function fC(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < dC ? "unpaid" : "todo";
}
function hC(t, e, n) {
  var a;
  const r = e.filter((c) => c.label === t.label && c.player === null && c.count === t.count && c.amount === t.amount.toString() && c.codes.length === t.count).map((c) => ({ b: c, state: fC(c, n) })).filter((c) => c.state !== "todo").sort((c, d) => Ey(d.state) - Ey(c.state) || d.b.at - c.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function $y(t, e, n = hp()) {
  var d;
  const r = n.map((f) => hC(f, t, e)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = pp(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const c = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: c, codes: c ? i : [], problems: s };
}
function pC(t, e = hp()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = pp(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const f = (u = n.tiers) == null ? void 0 : u.find((w) => w.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${pi(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), c = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return c ? { ok: c, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: c, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Iy = 1800, Td = /* @__PURE__ */ new Map();
async function t2(t) {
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
function gC(t, e, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = t, (() => {
    const a = Td.get(t), c = !!a && a.until > Date.now();
    o.textContent = c ? a.label : e, o.classList.toggle("is-done", c && a.ok), o.classList.toggle("is-failed", c && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      Td.set(t, { ...a, until: Date.now() + Iy });
      for (const c of document.querySelectorAll("button[data-feedback]"))
        c.dataset.feedback === t && (c.textContent = a.label, c.classList.remove("is-done", "is-failed", "is-pop"), c.offsetWidth, c.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Td.delete(t), s();
      }, Iy + 50);
    }
  }, o;
}
const Cr = (t, e, n, r, s) => gC(t, e, async () => await t2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function gp() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const ri = "xtrata.radio.gift.incoming.v1", Ly = (t) => "xtrata.radio.gift.mine.v1:" + t, Cy = (t) => "xtrata.radio.gift.batches.v1:" + t, Et = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, wn = (t, e, n = "") => {
  const r = Et("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, rc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, mr = (t) => es(t).replace(/\.?0+$/, "");
function yC(t) {
  let e = null;
  const n = (I) => [5e3, 1e4, 2e4, 3e4][I] ?? 6e4, r = (() => {
    try {
      const I = new URL(location.href), z = new URLSearchParams(I.hash.slice(1)).get("gift") ?? I.searchParams.get("gift");
      return z !== null && (I.searchParams.delete("gift"), history.replaceState(null, "", I.pathname + (I.search || ""))), Sy(z) ? z : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const I = JSON.parse(t.store.get(ri) || "null");
      return Sy(I == null ? void 0 : I.code) ? I.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(ri, JSON.stringify({ code: o, at: t.now() }));
    let I = 0;
    const z = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (q) => {
      const V = await q.json().catch(() => ({}));
      if (q.status === 404) {
        t.store.set(ri, null), e = { ...e, error: (V == null ? void 0 : V.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!q.ok) throw new Error("busy");
      const dt = V;
      e = { ...e, view: dt, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(dt.status) && t.store.set(ri, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void z(), n(I++)));
    });
    z();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, a = () => {
    const I = e == null ? void 0 : e.view;
    return !(I != null && I.player) || !i() ? null : { player: I.player, from: u(I), plays: nc(BigInt(I.amount)) };
  }, c = () => {
    const I = e == null ? void 0 : e.view;
    return !I || I.player || !i() ? null : { plays: nc(BigInt(I.amount)), from: I.from ? t.who(I.from) : null };
  }, d = () => {
    const I = e == null ? void 0 : e.code;
    if (!I) return [];
    const z = `${location.origin}${location.pathname}#gift=${I}`;
    return [Cr("gift-pass-on", "Copy the link to pass on", () => z, "primary", t.changed)];
  }, f = () => {
    e = null, t.store.set(ri, null), t.changed();
  }, u = (I) => I.from ? t.who(I.from) : I.label ? `Xtrata Radio · ${I.label}` : "Xtrata Radio";
  let w = {};
  const y = (I) => {
    if (w.box) return w.box;
    const z = Et("div", "", "ppp-gift-check");
    w.box = z;
    const q = () => {
      const V = window.turnstile;
      !V || w.rendered || (w.rendered = !0, V.render(z, { sitekey: I, callback: (dt) => {
        w.token = dt, t.changed();
      }, "expired-callback": () => {
        w.token = void 0;
      } }));
    };
    if (window.turnstile) q();
    else {
      const V = document.createElement("script");
      V.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", V.async = !0, V.onload = q, document.head.append(V);
    }
    return z;
  }, v = (I) => {
    queueMicrotask(() => void I());
  };
  let m;
  async function $(I) {
    var V, dt, yt, qt, Dt, ne, Ue, de, Ie;
    if (!e || e.claiming || !I.listening) return;
    const z = !!((V = e.view) != null && V.player);
    if (z && !I.root) return;
    e.claiming = !0, e.error = void 0, (dt = t.claiming) == null || dt.call(t, !0), t.changed();
    const q = async (Te) => {
      const Le = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: w.token, ...Te })
      });
      return { res: Le, r: await Le.json().catch(() => ({})) };
    };
    try {
      let Te = 0, Le = I.listening, vn;
      if (z) {
        const on = Number((yt = await t.json("/radio/gift/slots?root=" + encodeURIComponent(I.root))) == null ? void 0 : yt.next);
        if (!Number.isSafeInteger(on) || on < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Te = on;
        for (let ls = 0; ; ls++) {
          const Mn = await t.album.bind(Te);
          if (Le = Mn.address, vn = await q({ wallet: Le, binding: Mn }), vn.res.status === 409 && /just taken/.test(((qt = vn.r) == null ? void 0 : qt.error) || "") && ls < 5) {
            Te += 1;
            continue;
          }
          break;
        }
      } else vn = await q({ wallet: Le });
      const { res: yn, r: un } = vn;
      if (yn.status === 503 && /sending another gift/.test((un == null ? void 0 : un.error) || "")) {
        e.waiting = !0, (Dt = t.claiming) == null || Dt.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!yn.ok) {
        const on = String((un == null ? void 0 : un.error) || "");
        if (yn.status === 404 || yn.status === 410 || yn.status === 409 && /already had a gift|brand-new|already have this album/.test(on))
          throw t.store.set(ri, null), new Error(on || "This gift cannot be opened.");
        if (yn.status === 429 || yn.status === 403 || yn.status === 400 && !/wallet number/i.test(on)) throw new Error(on || `Could not open the gift (${yn.status}).`);
        const Mn = /topping up/.test(on) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(on) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(on) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Mn), { retry: !0, slow: /topping up|not paid for yet/.test(on) });
      }
      e.done = !0, t.store.set(ri, null), z ? await t.album.arrived(Te, Le, un.txid, BigInt(un.amount)) : t.giftSent(un.txid, BigInt(un.amount));
    } catch (Te) {
      const Le = Te, vn = Le.name === "TypeError" || Le.name === "AbortError" || Le.name === "TimeoutError" || /wallet number/i.test(Le.message);
      if (Le.retry || vn) {
        const yn = e.tries ?? 0;
        e.tries = yn + 1, e.retry = { text: Le.retry ? Le.message : "Still sending your gift… the network is slow, trying again." }, (ne = t.claiming) == null || ne.call(t, !0), clearTimeout(m), m = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, Le.slow ? 6e4 : n(yn));
      } else
        e.error = Le.message, (Ue = t.claiming) == null || Ue.call(t, !1);
      w.token = void 0;
      try {
        (Ie = (de = window.turnstile) == null ? void 0 : de.reset) == null || Ie.call(de, w.box);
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
      const q = I.listening;
      H = { ...(H == null ? void 0 : H.wallet) === q ? H : {}, wallet: q, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(q)).then((V) => {
        var dt, yt;
        (H == null ? void 0 : H.wallet) === q && (H.state = (dt = V == null ? void 0 : V.gift) == null ? void 0 : dt.state, H.problem = ((yt = V == null ? void 0 : V.gift) == null ? void 0 : yt.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(H.state === "sending" && H.problem)) return [];
    const z = Et("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return z.title = `Network reply: ${H.problem}`, [z];
  }
  function k(I, z, q = !1) {
    var ne, Ue;
    const V = z.player, dt = BigInt(z.amount), yt = q ? [] : [Et("p", `🎁 ${u(z)} sent you “${V.title}”${V.subtitle ? ` by ${V.subtitle}` : ""}: ${Kr(V).length} ${Kr(V).length === 1 ? "song" : "songs"} and ${nc(dt).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!I.root && ["fund", "ready", "over", "link"].includes(I.step))) {
      if (q) return yt;
      if (yt.push(Et("p", I.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : I.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), I.step === "intro") {
        const de = document.createElement("details");
        de.className = "ppp-how";
        const Ie = document.createElement("summary");
        Ie.textContent = "How does this work?", de.append(Ie, Et("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), yt.push(de);
      }
      return yt;
    }
    if (I.walletCannotAlbums)
      return yt.push(Et("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), yt;
    const Dt = (Ue = (ne = I.gate) == null ? void 0 : ne.gifts) == null ? void 0 : Ue.turnstileSiteKey;
    return Dt && !w.token ? yt.push(Et("p", "One quick check and it is yours:", "ppp-mute"), y(Dt)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => $(I)), yt.push(...L(I, "Sending your album…")), yt;
  }
  function L(I, z) {
    const q = [];
    return e.claiming || e.waiting ? q.push(Et("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : z, "ppp-cyan")) : e.retry && q.push(Et("p", e.retry.text, "ppp-warn"), wn("Try now", () => {
      clearTimeout(m), e.retry = void 0, $(I);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? q.push(Et("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), wn("Forget this gift link here", f, "quiet")) : e.error && q.push(Et("p", e.error, "ppp-bad"), wn("Try again", () => {
      e.error = void 0, $(I);
    })), q;
  }
  const B = (I) => {
    var z;
    return !!e && !e.done && !e.error && i() && !!I.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !I.linked && !I.creditedTo && (I.createdHere || I.brandNew || !!((z = e.view) != null && z.player)) && (I.balance ?? 0n) === 0n && !I.entries.length);
  };
  function W(I, z = {}) {
    var Le, vn, yn, un;
    const q = O(I);
    if (!e || ["off", "elsewhere"].includes(I.step)) return q;
    const V = e.view;
    if (e.error && !V) return [Et("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!V) return [Et("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return q;
    if (V.status === "claimed" || V.status === "claiming") return [Et("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(V.status)) return [Et("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (V.status === "pending-deposit") return [Et("p", `🎁 ${u(V)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (V.player) return [...k(I, V, !!z.bare), ...q];
    const dt = !!I.listening && (!(I.createdHere || I.brandNew) || !!I.linked || !!I.creditedTo || (I.balance ?? 0n) > 0n || I.entries.length > 0), yt = dt ? ((Le = t.claimNew) == null ? void 0 : Le.call(t, I)) ?? null : null, qt = yt ? ((vn = t.replaceOld) == null ? void 0 : vn.call(t, I)) ?? null : null;
    if (yt && qt)
      return [
        Et("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        wn("Replace my old player", qt, "primary"),
        wn("Keep both players", yt, "quiet"),
        wn("Not now", f, "quiet")
      ];
    if (yt)
      return [
        Et("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        wn("Claim it as a new player", yt, "primary"),
        wn("Not now", f, "quiet")
      ];
    if (dt)
      return [Et("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", f, "quiet")];
    const Dt = BigInt(V.amount), ne = nc(Dt).toLocaleString(), Ue = Et(
      "p",
      `🎁 ${u(V)} sent you ${mr(Dt)} STX of on-chain music: about ${ne} paid plays.`,
      "ppp-gift"
    ), de = z.bare ? [] : [Ue], Ie = !!I.listening && (I.createdHere || I.brandNew) && !I.linked && !I.creditedTo && I.step === "fund" && (I.balance ?? 1n) === 0n && !I.depositPending && !I.entries.length, Te = (un = (yn = I.gate) == null ? void 0 : yn.gifts) == null ? void 0 : un.turnstileSiteKey;
    return Ie ? (Te && !w.token ? de.push(Et("p", "One quick check and it is yours:", "ppp-mute"), y(Te)) : !e.claiming && !e.error && !e.waiting && !e.retry && v(() => $(I)), de.push(...L(I, "Sending your gift…"))) : I.step === "intro" ? z.bare || de.push(Et("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : I.listening && I.linked ? de.push(Et("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", f, "quiet")) : I.listening && (I.balance ?? 0n) > 0n && de.push(Et("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", f, "quiet")), de;
  }
  async function at(I, z, q) {
    var V;
    try {
      const dt = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(I));
      if ((V = dt == null ? void 0 : dt.gift) != null && V.returnTo) return { ok: !0, funder: dt.gift.returnTo, txId: dt.gift.txid ?? void 0, amount: dt.gift.amount, distinct: 1 };
    } catch {
      if (q) return { ok: !1 };
    }
    return z();
  }
  const ut = Et("div", "", "ppp-gift-fold");
  let G = 250000n, b = "", C = "";
  const j = (I) => {
    try {
      const z = JSON.parse(t.store.get(Ly(I)) || "[]");
      return Array.isArray(z) ? z : [];
    } catch {
      return [];
    }
  }, U = (I, z) => t.store.set(Ly(I), JSON.stringify(z.slice(0, 50)));
  async function nt(I) {
    const z = j(I);
    for (const q of z)
      if (!(q.view && ["claimed", "refunded", "expired"].includes(q.view.status)))
        try {
          q.view = !q.view || q.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: q.id, ...q.txid ? { txid: q.txid } : {} }) }) : await t.json("/radio/gift?id=" + q.id), q.error = void 0;
        } catch (V) {
          q.error = V.message;
        }
    U(I, z), t.changed();
  }
  async function J(I) {
    if (b) return;
    b = "Starting your gift…", C = "", t.changed();
    let z = null;
    try {
      z = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: I, amount: G.toString() }) });
      const q = j(I);
      q.unshift({ id: z.id, code: z.code, amount: G.toString(), at: t.now() }), U(I, q), b = "Approve the gift in your wallet…", t.changed();
      const V = await t.pay(I, z.depositTo, BigInt(z.deposit), z.memo), dt = j(I), yt = dt.find((qt) => qt.id === z.id);
      yt && (yt.txid = V, yt.view = { status: "pending-deposit", amount: G.toString(), source: "friend", from: I, label: "", expires: 0 }), U(I, dt), C = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", nt(I);
    } catch (q) {
      C = q.message || "Not sent.";
    } finally {
      b = "", t.changed();
    }
  }
  const Ft = (I) => "xtrata.radio.gift.players.v1:" + I, Ht = (I) => {
    try {
      const z = JSON.parse(t.store.get(Ft(I)) || "[]");
      return Array.isArray(z) ? z.filter((q) => q && /^[0-9a-f]{16}$/.test(q.id)) : [];
    } catch {
      return [];
    }
  };
  async function Rt(I, z) {
    var q;
    if (!b) {
      b = "Checking the player…", C = "", t.changed();
      try {
        const V = z.tracks.split(/[\s,]+/).filter(Boolean).map((de) => Number(de.replace(/^#/, ""))), dt = (z.explicit ?? "").split(/[\s,]+/).map((de) => de.replace(/^#/, "")).filter(Boolean).map(Number), yt = Z1({ title: z.title.trim(), subtitle: z.subtitle.trim(), tracks: V, cover: (q = z.cover) != null && q.trim() ? Number(z.cover.trim().replace(/^#/, "")) : null, ...dt.length ? { explicit: dt } : {} });
        b = "Sign in your wallet…", t.changed();
        const qt = { admin: I, hash: J1(yt), issued: t.now() }, Dt = await t.sign(I, iC(qt));
        b = "Making the player…", t.changed();
        const ne = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: yt, request: qt, signature: Dt }) }), Ue = Ht(I).filter((de) => de.id !== ne.id);
        Ue.unshift({ id: ne.id, title: ne.title, tracks: ne.tracks }), t.store.set(Ft(I), JSON.stringify(Ue.slice(0, 30))), C = `${ne.existing ? "That player already exists" : "Player made"} ✓ “${ne.title}” · ${ne.tracks} songs. Pick it below for a batch.`;
      } catch (V) {
        C = V.message || "Not made.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const T = (I, z) => YL(I || location.origin + "/radio.html", z), _ = (I) => {
    try {
      const z = JSON.parse(t.store.get(Cy(I)) || "[]");
      return Array.isArray(z) ? z.filter((q) => q && /^[0-9a-f]{16}$/.test(q.id) && Array.isArray(q.codes)) : [];
    } catch {
      return [];
    }
  }, wt = (I, z) => t.store.set(Cy(I), JSON.stringify([...z.filter((q) => q.codes.length), ...z.filter((q) => !q.codes.length)].slice(0, 80))), jt = (I) => !!I.view && I.view.status === "live" && I.view.copies.waiting + I.view.copies.claiming + I.view.copies.refunding === 0, $t = (I, z) => t.json(I, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(z) });
  let _t = 0;
  async function te(I) {
    const z = _(I);
    for (const V of z)
      if (!jt(V))
        try {
          V.view = !V.view || V.view.status === "pending-deposit" ? await $t("/radio/gift/batch/confirm", { id: V.id, ...V.txid ? { txid: V.txid } : {} }) : await t.json("/radio/gift/batch?id=" + V.id), V.error = void 0;
        } catch (dt) {
          V.error = dt.message;
        }
    try {
      const V = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(I));
      for (const dt of (V == null ? void 0 : V.batches) ?? []) {
        const yt = z.find((qt) => qt.id === dt.id);
        if (yt) {
          yt.error || (yt.view = dt);
          continue;
        }
        z.push({ id: dt.id, codes: [], count: dt.count, amount: dt.amount, label: dt.label, player: dt.player, depositTo: "", deposit: dt.deposit, memo: dt.memo, at: 0, view: dt });
      }
    } catch {
    }
    const q = /* @__PURE__ */ new Map();
    for (const V of _(I)) (!q.has(V.id) || V.codes.length > q.get(V.id).codes.length) && q.set(V.id, V);
    for (const V of z) {
      const dt = q.get(V.id);
      dt ? q.set(V.id, { ...dt, view: V.view ?? dt.view, error: V.error, txid: dt.txid ?? V.txid, codes: dt.codes.length >= V.codes.length ? dt.codes : V.codes, depositTo: dt.depositTo || V.depositTo }) : q.set(V.id, V);
    }
    wt(I, [...q.values()]), t.changed();
  }
  async function A(I, z) {
    const q = _(I).find((V) => V.id === z);
    if (!(!q || !q.depositTo || b)) {
      b = "Approve the payment in your wallet…", C = "", t.changed();
      try {
        const V = await t.pay(I, q.depositTo, BigInt(q.deposit), q.memo), dt = _(I), yt = dt.find((qt) => qt.id === z);
        yt && (yt.txid = V), wt(I, dt), C = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", te(I);
      } catch (V) {
        C = `${/cancel/i.test(V.message) ? "Payment cancelled." : V.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", t.changed();
      }
    }
  }
  async function X(I, z, q, V) {
    if (b) return;
    if (!z.ok) {
      C = z.reason, t.changed();
      return;
    }
    b = "Sign in your wallet…", C = "", t.changed();
    let dt = null;
    try {
      const yt = { creator: I, count: z.count, amount: z.amount.toString(), label: q, issued: t.now(), ...V ? { player: V } : {} }, qt = await t.sign(I, ZL(yt));
      b = "Making your links…", t.changed(), dt = await $t("/radio/gift/batch", { request: yt, signature: qt });
      const Dt = _(I);
      Dt.unshift({ id: dt.id, codes: dt.codes, count: z.count, amount: dt.amount, label: q, player: V ?? null, depositTo: dt.depositTo, deposit: dt.deposit, memo: dt.memo, at: t.now() }), wt(I, Dt);
    } catch (yt) {
      C = yt.message || "Not made.", b = "", t.changed();
      return;
    }
    b = "", t.changed(), await A(I, dt.id);
  }
  async function rt(I, z, q) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", C = "", t.changed();
      try {
        const V = { creator: I, batch: z, days: q, issued: t.now() }, dt = await t.sign(I, rC(V));
        b = "Extending…", t.changed();
        const yt = await $t("/radio/gift/batch/extend", { request: V, signature: dt }), qt = _(I);
        for (const Dt of (yt == null ? void 0 : yt.batches) ?? []) {
          const ne = qt.find((Ue) => Ue.id === Dt.id);
          ne && (ne.view = Dt, ne.error = void 0);
        }
        wt(I, qt), C = yt != null && yt.extended ? `Extended ✓ ${yt.extended === 1 ? "That batch has" : `${yt.extended} batches have`} ${q} more days.` : "There was nothing live to extend.";
      } catch (V) {
        C = /cancel/i.test(V.message || "") ? "Cancelled. Nothing changed." : V.message || "Not extended.";
      } finally {
        b = "", t.changed();
      }
    }
  }
  const M = (I) => Math.max(0, Math.ceil((I - t.now()) / 864e5));
  function st(I, z) {
    const q = z.filter((yt) => {
      var qt;
      return ((qt = yt.view) == null ? void 0 : qt.status) === "live" && yt.view.copies.waiting > 0;
    });
    if (!q.length) return null;
    const V = Math.min(...q.map((yt) => yt.view.expires)), dt = Et("p", "", "ppp-batch-extend");
    dt.append(Et("span", `${q.length} live ${q.length === 1 ? "batch" : "batches"} · the first runs out in ${M(V)} days. Extend ${q.length === 1 ? "it" : "them all"}: `));
    for (const yt of vy) {
      const qt = wn(`+${yt} days`, () => void rt(I, "all", yt), "tiny");
      qt.disabled = !!b, dt.append(qt);
    }
    return dt;
  }
  const ot = () => Z(!!it.value, ee.value, Gt.value);
  function Z(I, z, q) {
    const V = z === "max" ? JL(I) : Number(z), dt = q1(V, I), yt = Number(q);
    return !Number.isInteger(yt) || yt < 1 || yt > cc ? { ok: !1, reason: `Make 1 to ${cc} copies at a time.`, album: I, plays: V, amount: dt, count: yt } : tC(dt) ? { ok: !0, reason: "", album: I, plays: V, amount: dt, count: yt, bill: QL(yt, dt, I) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: I, plays: V, amount: dt, count: yt };
  }
  const Q = () => {
    var I;
    return ((I = t.batchDays) == null ? void 0 : I.call(t)) ?? eC;
  }, lt = (I = ot()) => {
    if (!I.ok) return I.reason;
    const z = I.bill;
    return `Each copy: ${I.plays.toLocaleString()} paid plays (${mr(z.holders)} to song holders, ${mr(z.fees)} network fees)${I.album ? `, ${mr(z.float)} for the album’s likes` : ""}, ${mr(z.reserve)} kept so a listener can return what is left, + ${mr(z.sendFee)} to send it = ${mr(z.perCopy)} STX. ${I.count} copies = ${mr(z.total)} STX, paid now in one payment. Copies nobody claims within ${Q()} days come back to you, and you can extend that at any time.`;
  }, zt = (I, z) => z.codes.map((q) => T(I, q)), Vt = Et("input");
  Vt.type = "range", Vt.min = String(Y1), Vt.max = String(dp), Vt.step = "10000", Vt.value = String(G), Vt.setAttribute("aria-label", "Gift amount");
  const ce = Et("p", "", "ppp-gift-amount"), St = wn("", () => {
    const I = t.main();
    I && J(I);
  }, "primary"), vt = () => {
    ce.textContent = pe(), St.textContent = `Gift ${mr(G)} STX`;
  };
  Vt.oninput = () => {
    G = BigInt(Vt.value), vt();
  };
  const pe = () => `${mr(G)} STX · about ${nc(G).toLocaleString()} paid plays · you pay ${mr(G + du)} STX with the network fee`;
  vt();
  const le = Et("input");
  le.maxLength = 60, le.placeholder = "Title, e.g. Proof of Sound", le.setAttribute("aria-label", "Player title");
  const R = Et("input");
  R.maxLength = 80, R.placeholder = "Artist (optional)", R.setAttribute("aria-label", "Player subtitle");
  const D = Et("textarea");
  D.rows = 3, D.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", D.setAttribute("aria-label", "Songs");
  const K = Et("input");
  K.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", K.setAttribute("aria-label", "Explicit songs");
  const Y = Et("input");
  Y.inputMode = "numeric", Y.placeholder = "Cover inscription number (optional), shown when the album loads", Y.setAttribute("aria-label", "Cover inscription");
  const it = Et("select");
  it.setAttribute("aria-label", "Batch album");
  const ee = Et("select");
  ee.setAttribute("aria-label", "Plays per copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...Cd])].sort((z, q) => z - q)) ee.append(rc(`${I.toLocaleString()} plays`, String(I)));
  ee.append(rc("Max (1 STX)", "max")), ee.value = String(Cd[0]);
  const Gt = Et("input");
  Gt.type = "number", Gt.min = "1", Gt.max = String(cc), Gt.value = "10", Gt.setAttribute("aria-label", "Copies");
  const ue = Et("input");
  ue.maxLength = 40, ue.placeholder = "Label, e.g. Opera launch", ue.setAttribute("aria-label", "Batch label");
  const Xe = Et("p", "", "ppp-mute"), re = () => {
    Xe.textContent = lt();
  };
  for (const I of [it, ee, Gt])
    I.oninput = re, I.onchange = re;
  re();
  let Ct = null, He = 0;
  async function rn() {
    He = t.now();
    try {
      Ct = pC(await t.json("/radio/giveaway/players"));
    } catch {
      Ct = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const $e = (I, z) => {
    var V;
    if (((V = $y(_(I), t.now()).next) == null ? void 0 : V.n) !== z.n) {
      C = "That batch is already made. Check again.", t.changed();
      return;
    }
    X(I, Z(!1, String(z.plays), String(z.count)), z.label);
  };
  function Rn(I) {
    var qt;
    const z = $y(_(I), t.now()), q = pp(), V = Et("div", "", "ppp-drop");
    V.append(
      Et("p", `The ${q.players.toLocaleString("en-GB")} players (admin) · ${z.done} of ${q.batches} batches live`, "ppp-cyan"),
      Et("p", `${q.tiers.map((Dt) => `${Dt.count} ${pi(Dt.id).name}`).join(", ")}. ${q.batches} batches, ${mr(q.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const dt = Et("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Dt of z.steps) {
      const ne = Et("li"), Ue = Dt.state === "live" ? "✓" : Dt.state === "touched" ? "!" : Dt.state === "todo" ? "○" : "…";
      if (ne.append(Et("span", `${Ue} ${Dt.step.n}. ${pi(Dt.step.tier).name} · ${Dt.step.count} × ${Dt.step.plays.toLocaleString("en-GB")} plays · ${mr(Dt.step.deposit)} STX`, "t"), Et("span", Dt.detail, Dt.state === "live" ? "ppp-ok" : Dt.state === "touched" ? "ppp-warn" : "ppp-mute")), Dt.state === "todo" && ((qt = z.next) == null ? void 0 : qt.n) === Dt.step.n) {
        const de = wn("Sign and pay", () => $e(I, Dt.step), "tiny");
        de.disabled = !!b, ne.append(de);
      }
      if (Dt.state === "unpaid" && Dt.batch) {
        const de = wn("Pay now", () => void A(I, Dt.batch.id), "tiny");
        de.disabled = !!b, ne.append(de);
      }
      dt.append(ne);
    }
    V.append(dt);
    for (const Dt of z.problems) V.append(Et("p", Dt, "ppp-warn"));
    z.ready ? V.append(
      Et("p", `All ${q.batches} batches are live: ${z.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Cr("drop-copy", `Copy the ${z.codes.length.toLocaleString("en-GB")} links`, () => z.codes.join(`
`), "tiny", t.changed)
    ) : V.append(Et("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - He > 6e4 && rn(), Ct && V.append(Et("p", Ct.text, Ct.ok ? "ppp-ok" : "ppp-mute"));
    const yt = wn("Check again", () => {
      _t = t.now(), te(I), rn();
    }, "tiny");
    return yt.disabled = !!b, V.append(yt), V;
  }
  function Wn(I, z, q) {
    const V = z.view, dt = V == null ? void 0 : V.copies, yt = z.error ? z.error : !V || V.status === "pending-deposit" ? z.txid ? "payment confirming…" : "waiting for your payment" : `${dt.claimed} of ${V.count} claimed${dt.refunding + dt.refunded ? ` · ${dt.refunded} refunded${dt.refunding ? `, ${dt.refunding} on their way` : ""}` : ""}`, qt = Et("li");
    if (qt.append(Et("span", `${z.label || "Batch"} · ${z.count} × ${mr(BigInt(z.amount))} STX`, "t"), Et("span", yt, "ppp-mute")), !z.txid && z.depositTo && (!V || V.status === "pending-deposit") && qt.append(wn("Pay now", () => void A(I, z.id), "tiny")), (V == null ? void 0 : V.status) === "live" && dt.waiting > 0) {
      qt.append(Et("span", `${M(V.expires)} days left`, "ppp-mute"));
      for (const Dt of vy) {
        const ne = wn(`+${Dt}`, () => void rt(I, z.id, Dt), "tiny");
        ne.title = `Extend this batch by ${Dt} days (a signature, no payment)`, ne.setAttribute("aria-label", `Extend ${z.label || "this batch"} by ${Dt} days`), ne.disabled = !!b, qt.append(ne);
      }
    }
    if (z.codes.length && (V == null ? void 0 : V.status) === "live") {
      const Dt = zt(q, z);
      qt.append(
        Cr("batch-copy:" + z.id, "Copy all links", () => Dt.join(`
`), "tiny", t.changed),
        Cr("batch-csv:" + z.id, "Copy as CSV", () => ["copy,link", ...Dt.map((ne, Ue) => `${Ue + 1},${ne}`)].join(`
`), "tiny", t.changed)
      );
    } else z.codes.length || qt.append(Et("span", "links were made on another device", "ppp-mute"));
    return qt;
  }
  const ze = Et("select");
  ze.setAttribute("aria-label", "Plays in each copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...Cd])].sort((z, q) => z - q)) ze.append(rc(`${I.toLocaleString()} plays`, String(I)));
  ze.value = "50";
  const We = Et("input");
  We.type = "number", We.min = "1", We.max = String(cc), We.value = "10", We.setAttribute("aria-label", "How many copies");
  const Ln = Et("input");
  Ln.maxLength = 40, Ln.placeholder = "A note recipients see, e.g. Launch week (optional)", Ln.setAttribute("aria-label", "Note for recipients");
  const _e = Et("p", "", "ppp-mute");
  function sn(I, z, q) {
    const V = () => Z(!0, ze.value, We.value), dt = () => {
      _e.textContent = lt(V());
    };
    for (const Ie of [ze, We])
      Ie.oninput = dt, Ie.onchange = dt;
    dt();
    const yt = () => (Ln.value.trim() || z.title).replace(/[^ -~]/g, "").slice(0, 40), qt = wn("Sign, pay and make links", () => {
      X(I, V(), yt(), z.id);
    }, "primary");
    qt.disabled = !!b;
    const Dt = (Ie, Te) => {
      const Le = Et("label", Ie);
      return Le.append(Te), Le;
    }, ne = [
      Et("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Dt("Plays in each ", ze),
      Dt("Copies ", We),
      Ln,
      _e,
      qt
    ];
    t.now() - _t > 3e4 && (_t = t.now(), te(I));
    const Ue = _(I).filter((Ie) => Ie.player === z.id);
    if (Ue.length) {
      const Ie = Et("ul", "", "ppp-gift-list");
      for (const Te of Ue.slice(0, 10)) Ie.append(Wn(I, Te, q));
      ne.push(Ie);
    }
    const de = st(I, _(I));
    return de && ne.push(de), b && ne.push(Et("p", b, "ppp-cyan")), C && ne.push(Et("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), ne;
  }
  function Bs(I) {
    var dt, yt;
    const z = (dt = I.gate) == null ? void 0 : dt.gifts;
    if (!(z != null && z.enabled) || !z.admin || ["off", "elsewhere", "unsupported"].includes(I.step)) return null;
    const q = t.main(), V = [Et("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!q)
      V.push(Et("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), wn("Connect Stacks wallet", gp, "primary"));
    else if (z.admin) {
      const qt = Et("div", "", "ppp-gift-admin"), Dt = (Te, Le) => {
        const vn = Et("label", Te);
        return vn.append(Le), vn;
      }, ne = Ht(q);
      qt.append(
        Et("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        le,
        R,
        D,
        Y,
        K,
        wn("Sign and make player", () => void Rt(q, { title: le.value, subtitle: R.value, tracks: D.value, cover: Y.value, explicit: K.value }))
      );
      const Ue = wn("Sign, pay and make links", () => {
        X(q, ot(), ue.value.trim(), it.value || void 0);
      });
      Ue.disabled = !!b;
      const de = it.value;
      it.replaceChildren(rc("No album (starter copies)", ""), ...ne.map((Te) => rc(`${Te.title} · ${Te.tracks} songs`, Te.id))), ne.some((Te) => Te.id === de) && (it.value = de), re(), qt.append(
        Et("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${Q()} days unless you extend`, "ppp-cyan"),
        Dt("Album ", it),
        Dt("Plays each ", ee),
        Dt("Copies ", Gt),
        ue,
        Xe,
        Ue
      ), t.now() - _t > 3e4 && (_t = t.now(), te(q));
      const Ie = _(q);
      if (Ie.length) {
        const Te = Et("ul", "", "ppp-gift-list");
        for (const vn of Ie.slice(0, 20)) Te.append(Wn(q, vn, ((yt = I.gate) == null ? void 0 : yt.radioUrl) ?? null));
        qt.append(Te);
        const Le = st(q, Ie);
        Le && qt.append(Le);
      }
      qt.append(Rn(q)), V.push(qt);
    }
    return b && V.push(Et("p", b, "ppp-cyan")), C && V.push(Et("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), ut.replaceChildren(...V), ut;
  }
  return { banner: W, funder: at, renderFold: Bs, copies: sn, liveGift: i, incomingAlbum: a, incomingStarter: c, setAside: f, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: B };
}
const wC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function mC(t) {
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
const bC = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function xC(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = bC(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (e.recents[i.slot] ?? 0) - (e.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, c;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((c = i.player) == null ? void 0 : c.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(e.pins.has(i.slot)) - Number(e.pins.has(o.slot)) || s[e.sort](o, i));
}
function SC(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const eh = /* @__PURE__ */ new Set(), Cc = (t) => (eh.add(t), () => {
  eh.delete(t);
}), fu = () => {
  for (const t of [...eh])
    try {
      t();
    } catch {
    }
}, Ty = "xtrata:al-thumb:v1:", yp = "-", sc = 96, vC = 24 * 1024 * 1024, Fn = /* @__PURE__ */ new Map(), By = /* @__PURE__ */ new Set(), nh = [];
let Bd = !1, _d;
const Tc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(Ty + t);
    window.localStorage.setItem(Ty + t, e);
  } catch {
  }
  return null;
};
function wp(t) {
  return new Promise((e) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return e(t);
      const o = new Image(), i = setTimeout(() => e(t), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const a = Math.min(o.naturalWidth, o.naturalHeight);
          if (!a) return e(t);
          r.width = r.height = sc, s.fillStyle = "#143a40", s.fillRect(0, 0, sc, sc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, sc, sc), e(r.toDataURL("image/jpeg", 0.82));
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
async function kC(t) {
  var c, d, f, u, w;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((c = e.body) == null ? void 0 : c.cancel()), null;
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
      const $ = v + m, H = r.indexOf(">", $);
      if (H < 0)
        return r = r.slice($), null;
      const O = r.slice($, H + 1), k = O.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const L = O.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (L) return "/inscription/" + L[1];
      v = H + 1;
    }
  }, i = (w = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : w.call(u);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: y, value: v } = await i.read();
    if (y) break;
    s += v.byteLength, r += a.decode(v, { stream: !0 });
    const m = o(!1);
    if (m)
      return await i.cancel(), m;
    if (s > vC)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function AC() {
  if (!Bd) {
    Bd = !0;
    try {
      for (; nh.length; ) {
        const t = nh.shift();
        if (!Fn.has(t))
          try {
            const e = await kC(t);
            if (e === null) continue;
            if (!e) {
              Fn.set(t, ""), Tc(t, yp), fu();
              continue;
            }
            const n = await wp(e);
            Fn.set(t, n), n.startsWith("data:image/jpeg") && Tc(t, n), fu();
          } catch {
          }
      }
    } finally {
      Bd = !1;
    }
  }
}
function Ro(t, e) {
  if (e && !Fn.get(t) ? (Fn.set(t, e), wp(e).then((r) => {
    r !== e && (Fn.set(t, r), r.startsWith("data:image/jpeg") && Tc(t, r), fu());
  })) : e === "" && !Fn.has(t) && Fn.set(t, ""), Fn.has(t)) return Fn.get(t);
  const n = Tc(t);
  if (n != null) {
    const r = n === yp ? "" : n;
    return Fn.set(t, r), r;
  }
  return By.has(t) || (By.add(t), nh.push(t), _d || (_d = setTimeout(() => {
    _d = void 0, AC();
  }, 1200))), "";
}
function Md(t) {
  if (Fn.has(t)) return Fn.get(t);
  const e = Tc(t);
  if (e == null) return null;
  const n = e === yp ? "" : e;
  return Fn.set(t, n), n;
}
const Nd = /* @__PURE__ */ new Map(), Pd = /* @__PURE__ */ new Set();
function lc(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : Nd.has(t) ? Nd.get(t) : (Pd.has(t) || (Pd.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, s, o, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = e.body) == null ? void 0 : s.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((o = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    Nd.set(t, e), fu();
  }).catch(() => {
    Pd.delete(t);
  })), "");
}
const sa = 12, EC = 5e3, rr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, oa = (t, e, n = "") => {
  const r = rr("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function $C(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", c = "recent", d = !1, f = sa;
  const u = rr("div", "", "ppp-shelf-box");
  Cc(() => t.changed());
  const w = (U) => "xtrata.radio.shelf.pins.v1:" + U, y = (U) => "xtrata.radio.shelf.recent.v1:" + U, v = (U, nt) => {
    try {
      return JSON.parse(t.store.get(U) || "null") ?? nt;
    } catch {
      return nt;
    }
  }, m = (U) => new Set(v(w(U), []).filter((nt) => Number.isSafeInteger(nt))), $ = (U) => {
    const nt = v(y(U), {}), J = {};
    for (const [Ft, Ht] of Object.entries(nt)) Number.isSafeInteger(Number(Ft)) && typeof Ht == "number" && (J[Number(Ft)] = Ht);
    return J;
  };
  async function H(U) {
    if (!s) {
      s = !0, o = !1;
      try {
        const nt = [];
        let J = 0, Ft = 0;
        for (let Ht = 0; Ht < EC / 100 + 1; Ht++) {
          const Rt = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(U)}&after=${J}&limit=100`);
          if (nt.push(...mC(Rt == null ? void 0 : Rt.shelf)), Ft = Number(Rt == null ? void 0 : Rt.total) || nt.length, !(Rt != null && Rt.next) || !Number.isSafeInteger(Rt.next)) break;
          J = Rt.next;
        }
        U === e && (n = nt, r = Ft, i = t.now());
      } catch {
        o = !0;
      } finally {
        s = !1, t.changed();
      }
    }
  }
  const O = () => {
    i = -1 / 0;
  }, k = rr("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    a = k.value, f = sa, t.changed();
  };
  const L = rr("select");
  L.setAttribute("aria-label", "Sort albums");
  for (const U of wC) {
    const nt = document.createElement("option");
    nt.value = U.value, nt.textContent = U.label, L.append(nt);
  }
  L.onchange = () => {
    c = L.value, f = sa, t.changed();
  };
  const B = oa("", () => {
    d = !d, f = sa, t.changed();
  }, "tiny"), W = rr("div", "", "ppp-shelf-tools");
  W.append(k, L, B);
  const at = rr("div"), ut = rr("div");
  function G(U) {
    const nt = U.step === "off" || U.step === "elsewhere" ? void 0 : U.root;
    if (nt !== e && (e = nt, n = [], r = 0, i = -1 / 0, f = sa), !nt || U.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && H(nt), !n.length)
      return o ? (ut.replaceChildren(rr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), oa("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(ut), u) : null;
    const J = m(nt), Ft = $(nt), Ht = xC(n.filter((T) => {
      var _;
      return !((_ = t.archived) != null && _.call(t, T.player.id));
    }), { query: a, sort: c, pinnedOnly: d, pins: J, recents: Ft });
    k.value !== a && (k.value = a), L.value = c, B.textContent = d ? "★ Pinned only" : "☆ Pinned only", B.setAttribute("aria-pressed", String(d));
    const Rt = [];
    if (U.slot > 0 && Rt.push(oa("← My player", () => t.open(0), "quiet")), !Ht.length) Rt.push(rr("p", "No album matches that.", "ppp-mute"));
    else {
      const T = rr("ul", "", "ppp-shelf-list");
      for (const _ of Ht.slice(0, f)) {
        const wt = rr("li", "", _.slot === U.slot ? "now" : ""), jt = J.has(_.slot), $t = oa(jt ? "★" : "☆", () => {
          const Z = new Set(J);
          jt ? Z.delete(_.slot) : Z.add(_.slot), t.store.set(w(nt), JSON.stringify([...Z])), t.changed();
        }, "tiny");
        $t.setAttribute("aria-label", jt ? `Unpin ${_.player.title}` : `Pin ${_.player.title}`);
        const _t = [_.player.subtitle, `${Kr(_.player).length} ${Kr(_.player).length === 1 ? "song" : "songs"}`, _.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), te = _.slot === U.slot, A = oa(te ? "Playing" : "Select", () => {
          t.store.set(y(nt), JSON.stringify(SC({ ...Ft, [_.slot]: t.now() }))), t.open(_.slot);
        }, te ? "tiny ppp-pick" : "tiny primary ppp-pick");
        A.disabled = te, A.setAttribute("aria-label", te ? `${_.player.title}, playing now` : `Open ${_.player.title}`);
        const X = Kr(_.player)[0], rt = _.player.cover ?? (X == null ? void 0 : X.id), M = rt ? Ro(String(rt)) : "", st = rr("span", "", "ppp-shelf-art");
        if (M) {
          const Z = document.createElement("img");
          Z.src = M, Z.alt = "", Z.decoding = "async", st.append(Z);
        } else st.textContent = "💿";
        const ot = rr("span", "", "ppp-shelf-txt");
        ot.append(rr("span", _.player.title, "t"), rr("span", _t, "ppp-mute")), wt.append($t, st, ot, A), T.append(wt);
      }
      Rt.push(T), Ht.length > f && Rt.push(oa(`Show more (${Ht.length - f} left)`, () => {
        f += sa, t.changed();
      }, "quiet"));
    }
    return o && Rt.push(rr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), at.replaceChildren(...Rt), u.firstChild !== W && u.replaceChildren(W, at), u;
  }
  return { render: G, invalidate: O, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const U = $(e), nt = [...n].filter((J) => J.player).sort((J, Ft) => (U[Ft.slot] ?? 0) - (U[J.slot] ?? 0) || Ft.slot - J.slot)[0];
    return nt ? { slot: nt.slot, title: nt.player.title } : null;
  }, all: () => n };
}
const _y = "http://www.w3.org/2000/svg", IC = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function hu(t = "", e = !1) {
  const n = document.createElementNS(_y, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of IC) {
    const o = document.createElementNS(_y, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Se = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Bn = (t, e, n, r = !1) => {
  const s = Se("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, e2 = (t) => t.toLocaleString(), My = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, LC = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function pu(t, e) {
  const n = Se("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = Se("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(Se("i", "", s < e ? "✓" : String(s + 1)), Se("span", "", r)), n.append(o);
  }), n;
}
function CC() {
  const t = Se("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(Se("span", "tier-disc__mark", "?")), t;
}
const On = {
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
}, TC = (t) => t ? `Disc ${t} is yours` : On.gift.title, BC = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${e2(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", _C = (t) => t ? `${e2(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Ny(t, e = !1) {
  const n = Se("div", "al-now" + (e ? " al-now--big" : "")), r = Se("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = Se("div", "al-now__t");
  s.append(Se("b", "", t.title || "Playing now"), Se("span", "", t.artist));
  const o = Se("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Se("s"), Se("s"), Se("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const MC = (t) => t ? `You got a ${t.name} player` : On.landed.title;
function NC(t, e = !0) {
  const n = Se("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(Se("span", "tier-disc__mark", t.mark)), n;
}
function PC(t) {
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
      i.href = "/radio", i.append(hu("al-logo"), Se("span", "", "Xtrata "), Se("b", "", "Music")), o.append(i);
      const a = Se("div", "al-body al-body--welcome"), c = Se("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        c.append(Se("p", "al-welcome-wait", On.checking));
      else {
        const w = LC(d);
        w >= 0 && c.append(pu(d === "new" ? My.fresh : My.gift, w)), r.tier && (d === "landed" || d === "back" || d === "empty") ? c.append(NC(r.tier)) : d === "gift" || d === "arriving" ? c.append(CC()) : d === "new" && c.append(hu("al-hero-mark"));
        const y = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (c.append(Se("h1", "", d === "landed" ? MC(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? TC(r.spot) : v ? On.installedNew.title : On[d].title)), y && d === "arriving" ? c.append(Ny(y, !0)) : c.append(Se("p", "", d === "gift" ? BC(r.plays, r.from, r.mystery) : d === "landed" ? _C(r.plays) : v ? On.installedNew.body : On[d].body)), y && d !== "arriving" && c.append(Ny(y)), r.status.length) {
          const m = Se("div", "al-status");
          m.setAttribute("role", "status"), m.append(...r.status), c.append(m);
        }
        if (r.asking) c.append(Se("p", "al-hint al-hint--ask", On.asking));
        else if (d === "back" && r.claimNew) {
          const m = On.backClaim;
          c.append(Se("p", "al-hint", m.body)), r.canStart && r.replaceOld ? c.append(Bn("al-primary", m.replace, r.replaceOld, r.busy), Se("p", "al-hint", m.replaceHint), Bn("al-link", m.both, r.claimNew, r.busy), Bn("al-link", m.unlock, r.unlock, r.busy)) : r.canStart && c.append(Bn("al-primary", m.primary, r.claimNew, r.busy), Se("p", "al-hint", m.hint), Bn("al-link", m.unlock, r.unlock, r.busy)), c.append(Bn("al-link", On.back.full, r.full));
        } else if (d === "gift") {
          const m = On.gift;
          if (r.canStart) {
            const $ = Bn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? m.play : m.primary, r.start, r.busy);
            c.append($, Se("p", "al-hint", m.hint));
          }
          r.canStart ? c.append(Bn("al-link", m.returning, r.returning, r.busy)) : c.append(Bn("al-link", m.full, r.full));
        } else if (d === "new" && r.installed) {
          const m = On.installedNew;
          r.canStart && c.append(Bn("al-primary", m.primary, r.returning, r.busy), Se("p", "al-hint", m.hint), Bn("al-link", m.fresh, r.start, r.busy)), c.append(Bn("al-link", On.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const m = On[d];
          r.canStart && c.append(Bn("al-primary", m.primary, d === "back" ? r.unlock : r.start, r.busy), Se("p", "al-hint", m.hint)), r.canStart && c.append(Bn("al-link", m.returning, r.returning, r.busy)), c.append(Bn("al-link", m.full, r.full));
        } else if (d === "landed") {
          if (c.append(Bn("al-primary", (f = r.now) != null && f.playing ? On.landed.playing : On.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            c.append(Se("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const m of r.albums) {
              const $ = Bn("al-album", "", m.run);
              if (m.cover) {
                const O = Se("img", "al-album__art");
                O.src = m.cover, O.alt = "", $.classList.add("al-album--art"), $.append(O);
              }
              const H = Se("span", "al-album__t");
              H.append(Se("b", "", m.title), Se("span", "", m.by)), $.append(H), c.append($);
            }
          }
        } else d === "empty" && c.append(Bn("al-primary", On.empty.primary, r.restock), Bn("al-link", On.empty.full, r.full));
      }
      a.append(c), t.hidden = !1, t.replaceChildren(o, a);
    }
  };
}
const HC = 20, UC = ["Album", "Passkey", "Listen"], Xn = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, mn = {
  grid: Xn('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: Xn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: Xn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: Xn('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: Xn('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: Xn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: Xn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: Xn('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: Xn('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: Xn('<path d="M6 9l6 6 6-6"/>', 18),
  right: Xn('<path d="M9 6l6 6-6 6"/>', 16),
  close: Xn('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: Xn('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: Xn('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: Xn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: Xn('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: Xn('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function bt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const nr = (t, ...e) => bt("button", { type: "button", ...t }, ...e), vl = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, oc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, OC = { music: "My music", device: "This device", gifts: "Albums (admin)" }, DC = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Py(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function c(b) {
    var j, U, nt;
    if (!b || !Number.isSafeInteger(b)) return "";
    const C = (nt = (U = (j = e.radio()) == null ? void 0 : j.getState) == null ? void 0 : U.call(j)) == null ? void 0 : nt.albumCover;
    return C != null && C.url && Number(C.tokenId) === b ? C.url : lc(b);
  }
  Cc(() => G());
  function d(b) {
    var j;
    o = b, b ? a.dataset.sheet = b : delete a.dataset.sheet;
    const C = document.querySelector(".side");
    if (b && b !== "more") {
      for (const J of DC[b]) {
        const Ft = C == null ? void 0 : C.querySelector(J);
        Ft && (Ft.open = !0);
      }
      const U = document.getElementById("sheetTitle");
      U && (U.textContent = OC[b]);
      const nt = document.getElementById("sheetExtra");
      nt && nt.replaceChildren(...b === "music" ? [u()] : []), (j = C == null ? void 0 : C.scrollTo) == null || j.call(C, { top: 0 });
    }
    G();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const u = () => nr(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    bt("span", { class: "al-row-i", html: mn.radio }),
    bt("span", { class: "al-row-t" }, bt("b", {}, "Xtrata Radio"), bt("small", {}, "Every song on-chain · FM, liked, all")),
    bt("span", { class: "al-row-go", html: mn.right })
  );
  let w = null, y = !1;
  const v = () => {
    var C;
    const b = e.radio();
    y || !(b != null && b.subscribe) || (y = !0, b.subscribe((j) => {
      w = j, (s == null ? void 0 : s.mode) === "open" && G();
    }), w = ((C = b.getState) == null ? void 0 : C.call(b)) ?? null);
  };
  r || setInterval(() => {
    var U, nt;
    if ((s == null ? void 0 : s.mode) !== "open" || !(w != null && w.playing)) return;
    const b = (nt = (U = e.radio()) == null ? void 0 : U.getPosition) == null ? void 0 : nt.call(U), C = t.querySelector(".al-bar > i"), j = t.querySelectorAll(".al-times span");
    !b || !C || (C.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", j.length === 2 && (j[0].textContent = vl(b.current || 0), j[1].textContent = b.duration ? vl(b.duration) : "–:––"));
  }, 500);
  let m = "", $ = null;
  function H(b, C, j = {}) {
    const U = j.song || c(b.cover), J = [U ? bt("img", { src: U, alt: j.song ? "Song artwork" : `${b.title} cover` }) : bt("div", { class: "al-cover-fallback" }, bt("b", {}, b.title), b.subtitle ? bt("span", {}, b.subtitle) : null), j.paused ? bt("span", { class: "al-paused" }, bt("i", { html: mn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Ft = "al-cover" + (C ? "" : " al-cover--small") + (j.paused ? " is-paused" : "");
    return j.flip ? (J.push(bt("span", { class: "al-flip", "aria-hidden": "true", html: mn.flip })), nr({ class: Ft + " is-flippable", "aria-label": j.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: j.flip }, ...J)) : bt("div", { class: Ft }, ...J);
  }
  function O(b) {
    return b.plays === null || b.plays === void 0 ? bt("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? bt("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : bt("span", { class: "al-chip" + (b.plays <= HC ? " al-chip--low" : "") }, `${oc(b.plays, "play", "plays")} left`);
  }
  function k(b) {
    const C = b.player, j = C.tracks.filter((nt) => !nt.hidden), U = [];
    return b.step !== void 0 && U.push(pu(UC, b.step)), b.mode === "arrive" && b.from && U.push(bt("p", { class: "al-from" }, bt("span", { html: mn.gift }), bt("span", {}, bt("b", {}, b.from), " sent you an album"))), U.push(H(C, !0)), U.push(bt(
      "div",
      { class: "al-intro" },
      bt("h1", {}, C.title),
      C.subtitle ? bt("p", { class: "al-artist" }, C.subtitle) : null,
      j.length ? bt("p", { class: "al-songline" }, j.map((nt) => nt.title || `#${nt.id}`).join(" · ")) : null,
      bt("span", { class: "al-chip" }, [oc(j.length, "song", "songs"), b.offered ? oc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && U.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), U.push(bt("div", { class: "al-grow" })), b.asking ? U.push(bt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && U.push(nr({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, bt("span", { html: mn.playSmall }), b.primary.label)), b.hint && !b.asking && U.push(bt("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && U.push(nr({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), U;
  }
  function L(b, C) {
    const { songs: j, current: U, started: nt, own: J, out: Ft, waiting: Ht } = C, Rt = b.player, T = e.radio(), _ = [];
    _.push(bt("div", { class: "al-listhead" }, bt("span", {}, bt("b", {}, Rt.title), ` · ${oc(j.length, "song", "songs")}`), O(b)));
    const wt = c(Rt.cover), jt = "album:" + Rt.cover;
    wt && !Fn.has(jt) && (Fn.set(jt, wt), wp(wt).then((_t) => {
      _t !== wt && (Fn.set(jt, _t), G());
    }));
    const $t = wt ? Fn.get(jt) || wt : "";
    return _.push(bt("ol", { class: "al-tracks" }, ...j.map((_t, te) => {
      const A = String(_t.id) === U, X = Ro(String(_t.id), A && nt ? J : void 0);
      return bt("li", {}, nr(
        { class: "al-track" + (A ? " is-on" : ""), "aria-label": `Play ${_t.title || "#" + _t.id}`, "aria-current": A ? "true" : void 0, disabled: Ft || Ht, onClick: () => {
          var rt;
          return (rt = T == null ? void 0 : T.playToken) == null ? void 0 : rt.call(T, _t.id);
        } },
        bt(
          "span",
          { class: "al-th" + (X ? "" : " is-blank") },
          X ? bt("img", { src: X, alt: "", decoding: "async" }) : $t ? bt("img", { src: $t, alt: "", decoding: "async" }) : null,
          X ? null : bt("span", { class: "al-n" }, String(te + 1)),
          A ? bt("span", { class: "al-eq", html: mn.eq }) : null
        ),
        bt("span", { class: "al-tt" }, _t.title || `#${_t.id}`, _t.explicit ? bt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), _;
  }
  function B(b) {
    var X;
    const C = b.player, j = C.tracks.filter((rt) => !rt.hidden), U = e.radio(), nt = w == null ? void 0 : w.nowPlaying, J = nt && C.tracks.some((rt) => String(rt.id) === String(nt.tokenId)) ? String(nt.tokenId) : null, Ft = J ? C.tracks.find((rt) => String(rt.id) === J) : null, Ht = b.plays === 0 && !b.playsComing, Rt = !!b.playsComing && !b.plays, T = !!(w != null && w.playing) && !!J, _ = w == null ? void 0 : w.heart, wt = J ? (X = U == null ? void 0 : U.getPosition) == null ? void 0 : X.call(U) : null;
    J && (T || ((wt == null ? void 0 : wt.current) ?? 0) > 0.5) && (m = C.id);
    const jt = !!J && m === C.id;
    $ && $ !== J && ($ = null);
    const $t = jt ? String((nt == null ? void 0 : nt.cover) || "") : "", _t = !!$t && $ === J, A = [H(C, !Ht, { song: _t ? "" : $t, paused: jt && !T, flip: $t ? () => {
      $ = $ === J ? null : J, G();
    } : void 0, flipped: _t })];
    if (A.push(bt(
      "div",
      { class: "al-now" },
      bt(
        "div",
        { class: "al-now-t" },
        bt("div", { class: "al-song" }, Ft ? Ft.title || (nt == null ? void 0 : nt.title) || `#${Ft.id}` : C.title),
        bt("div", { class: "al-artist" }, Ft ? Ft.artist || (nt == null ? void 0 : nt.artist) || C.subtitle : C.subtitle || "Press play")
      ),
      J ? nr({ class: "al-icon" + (_ != null && _.liked ? " is-on" : ""), "aria-label": _ != null && _.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(_ != null && _.liked)), disabled: !!(_ != null && _.pending) || !!(_ != null && _.locked) || Rt, onClick: () => {
        var rt;
        return (rt = U == null ? void 0 : U.toggleLike) == null ? void 0 : rt.call(U);
      }, html: _ != null && _.liked ? mn.heartOn : mn.heart }) : null
    )), Ht)
      A.push(bt(
        "div",
        { class: "al-out" },
        bt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        bt("p", { class: "al-out-t" }, "You've played this album out"),
        bt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        W(b, !0)
      ));
    else {
      const rt = wt != null && wt.duration ? Math.min(100, wt.current / wt.duration * 100) : 0;
      A.push(bt(
        "div",
        { class: "al-prog" },
        bt("div", { class: "al-bar" }, bt("i", { style: `width: ${rt}%` })),
        bt("div", { class: "al-times" }, bt("span", {}, vl((wt == null ? void 0 : wt.current) || 0)), bt("span", {}, wt != null && wt.duration ? vl(wt.duration) : "–:––"))
      ));
    }
    return A.push(bt(
      "div",
      { class: "al-ctl" + (Ht || Rt ? " is-off" : "") },
      nr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ht || Rt, onClick: () => {
        var rt;
        return (rt = U == null ? void 0 : U.prev) == null ? void 0 : rt.call(U);
      }, html: mn.prev }),
      nr({ class: "al-play", "aria-label": T ? "Pause" : "Play", disabled: Ht || Rt, onClick: () => {
        var rt;
        return (rt = U == null ? void 0 : U.playPause) == null ? void 0 : rt.call(U);
      }, html: T ? mn.pause : mn.play }),
      nr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ht || Rt, onClick: () => {
        var rt;
        return (rt = U == null ? void 0 : U.next) == null ? void 0 : rt.call(U);
      }, html: mn.next })
    )), b.status.length && A.push(bt("div", { class: "al-status", role: "status" }, ...b.status)), A.push(...L(b, { songs: j, current: J, started: jt, own: $t, out: Ht, waiting: Rt })), A.push(bt("div", { class: "al-grow" })), A.push(nr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      bt("span", {}, "More ", bt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      bt("span", { html: mn.down })
    )), A;
  }
  function W(b, C) {
    const j = bt("div", { class: "al-topups" + (C ? " al-topups--primary" : "") }), U = C ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const nt of U) {
      const J = b.myPlays !== void 0 && b.myPlays >= nt && !b.playsComing && !b.busy;
      j.append(nr({ class: "al-topup", disabled: !J, onClick: () => e.topUp(nt) }, C ? `Add ${nt.toLocaleString()} plays` : `+${nt.toLocaleString()}`));
    }
    return C && j.append(nr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), j;
  }
  function at(b) {
    const C = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), j = bt(
      "div",
      { class: "al-card" },
      bt("div", { class: "al-card-h" }, bt("b", {}, `Add plays to ${b.player.title}`), bt("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      W(b, !1),
      bt("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : C ? `Moved from My player · ${oc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !C && !b.playsComing && b.myPlays !== void 0 ? nr({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), U = (J, Ft, Ht, Rt) => nr(
      { class: "al-row", onClick: Rt },
      bt("span", { class: "al-row-i", html: J }),
      bt("span", { class: "al-row-t" }, bt("b", {}, Ft), bt("small", {}, Ht)),
      bt("span", { class: "al-row-go", html: mn.right })
    ), nt = bt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      U(mn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, G();
      }),
      i ? bt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return bt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      bt("div", { class: "al-sheet-h" }, bt("b", {}, "More"), nr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: mn.close })),
      b.mode === "open" ? j : null,
      bt(
        "div",
        { class: "al-rows" },
        U(mn.grid, "My music", "Your albums and the radio", () => d("music")),
        U(mn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        b.canMake ? U(mn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        U(mn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        nt
      )
    );
  }
  function ut(b) {
    var Ht, Rt;
    const C = b.player, j = w == null ? void 0 : w.nowPlaying, U = j && C.tracks.some((T) => String(T.id) === String(j.tokenId)) ? String(j.tokenId) : null, nt = !!(w != null && w.playing) && !!U, J = U ? (Rt = (Ht = e.radio()) == null ? void 0 : Ht.getPosition) == null ? void 0 : Rt.call(Ht) : null;
    U && (nt || ((J == null ? void 0 : J.current) ?? 0) > 0.5) && (m = C.id);
    const Ft = !!U && m === C.id;
    return L(b, {
      songs: C.tracks.filter((T) => !T.hidden),
      current: U,
      started: Ft,
      own: Ft ? String((j == null ? void 0 : j.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function G() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      v(), t.hidden = !1, a.dataset.albumlist = "1", t.replaceChildren(...ut(b));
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
      bt("a", { class: "al-brand", href: "/radio" }, hu("al-logo"), "Xtrata ", bt("b", {}, "Music")),
      b.mode === "open" ? nr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: mn.grid }) : null
    ), j = bt("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? B(b) : k(b));
    t.replaceChildren(C, j, ...o === "more" ? [bt("div", { class: "al-scrim", onClick: () => d("") }), at(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, G();
        return;
      }
      const C = !!s;
      s = b, !b && (C || o) && (o = "", delete a.dataset.sheet), b ? a.dataset.view = "album" : delete a.dataset.view, b != null && b.asking ? a.dataset.asking = "1" : delete a.dataset.asking, G();
    },
    sheet: () => o,
    setSheet: d
  };
}
const FC = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", jC = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${FC}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, RC = (t) => jC("source|audio", t), zC = 48 * 1024 * 1024;
function VC(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function GC(t) {
  const e = t.fetch ?? ((...f) => fetch(...f));
  let n = null, r = null, s = "", o = null;
  const i = (f) => {
    n = f, t.changed();
  }, a = () => {
    var f;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (f = r.load) == null || f.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function c(f, u, w = 0) {
    var k, L, B;
    const y = "/inscription/" + f, v = await e(y, { signal: u }), m = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await ((k = v.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (m.startsWith("audio/"))
      return await ((L = v.body) == null ? void 0 : L.cancel()), y;
    if (!m.includes("text/html"))
      throw await ((B = v.body) == null ? void 0 : B.cancel()), new Error("not a song");
    const $ = await v.text();
    if ($.length > zC) throw new Error("too large");
    const H = $.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (H) return VC(H[1].replace(/&amp;/g, "&"));
    const O = w === 0 ? RC($) : null;
    if (O) return c(Number(O), u, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var w;
    a();
    const u = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const y = await c(f, u.signal);
      if (u.signal.aborted) {
        y.startsWith("blob:") && URL.revokeObjectURL(y);
        return;
      }
      if (s = y, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          a(), i({ id: v, state: "error" });
        }
      })), (w = t.quiet) == null || w.call(t), r.src = y, await r.play(), u.signal.aborted) return;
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
const XC = ["Earned", "Claim", "Yours"], KC = ["Connect", "Link", "Name"], Ye = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Un = (t, e, n, r = !1) => {
  const s = Ye("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Hy = (t, e, n, r = !1) => {
  const s = Un("al-album", "", n, r), o = Ye("span", "al-album__t");
  return o.append(Ye("b", "", t), Ye("span", "", e)), s.append(o), s;
}, YC = (t) => `No. ${String(t).padStart(4, "0")}`, qC = (t) => t.main ? t.linked ? 2 : 1 : 0;
function WC(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = Ye("div", "aw-art");
    const a = document.createElement("iframe");
    return a.src = i.art, a.title = `${i.tier.name} record. Drag to turn it.`, a.setAttribute("sandbox", "allow-scripts"), s.append(a), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, a = !1) {
      if (!i) {
        n && !a && (t.hidden = !0, t.replaceChildren(), delete e.dataset.view, delete e.dataset.asking), n && (delete e.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, e.dataset.view = "album", e.dataset.award = i.screen, i.asking ? e.dataset.asking = "1" : delete e.dataset.asking;
      const c = Ye("header", "al-top"), d = Ye("a", "al-brand");
      d.href = "/radio", d.append(hu("al-logo"), Ye("span", "", "Xtrata "), Ye("b", "", "Music")), c.append(d);
      const f = Ye("div", "al-welcome"), u = i.screen, w = i.tier.name, y = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(u === "have" ? pu(KC, qC(i)) : pu(XC, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const O = Ye("div", "tier-disc tier-disc--mid");
        O.dataset.tier = i.tier.id, O.append(Ye("span", "tier-disc__mark", i.tier.mark)), f.append(O);
      } else if (u !== "have" && u !== "get") {
        const O = o(i);
        O.classList.toggle("aw-art--small", u === "name"), f.append(O);
      }
      const v = u === "ready" ? `Your ${w} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      f.append(Ye("h1", "", v));
      const m = (O, k = "") => f.append(Ye("p", k, O)), $ = [];
      if (u === "ready")
        m(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), $.push(Un("al-primary", `Claim my ${w} record`, () => i.go("name"), i.busy), Ye("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Un("al-link", "Later", i.later));
      else if (u === "name")
        y ? (m(`Your record will carry ${y} beside your player’s address.`), $.push(Un("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy), Un("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (m("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), $.push(
          Hy("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Hy("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Un("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (m("Could not check for a .btc name just now.", "ppp-warn"), $.push(Un("al-primary", "Check again", i.refresh, i.busy), Un("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), $.push(Ye("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), $.push(Un("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (m(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), $.push(Un("al-primary", "Link my player", i.link, i.busy))) : i.linked ? y ? (m(`Found it: ${y}. It goes on your plaque beside your player’s address.`), $.push(Un("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy))) : (m(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), $.push(Un("al-primary", "Check again", i.refresh, i.busy))) : (m(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), $.push(Un("al-primary", "Show me how", () => i.go("get"), i.busy))) : (m("Connect the Leather or Xverse wallet that holds your .btc name."), $.push(Un("al-primary", "Connect my wallet", i.connect, i.busy))), $.push(Un("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const O = Ye("ol", "aw-steps"), k = Ye("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const L = Ye("a", "", "Open BNS One ↗");
        L.href = "https://bns.one", L.target = "_blank", L.rel = "noopener", k.append(L);
        const B = Ye("li");
        B.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Ye("span", "ppp-addr-full", i.player), i.copyAddress());
        const W = Ye("li", "", "Check again, and your name shows on the preview before you claim.");
        O.append(k, B, W), f.append(O), $.push(Un("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Un("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (m("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const O = Ye("p", "al-hint"), k = Ye("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", O.append(k), f.append(O);
        }
      } else if (m(`${w} record ${YC(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), $.push(Un("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const O = Ye("a", "al-link", "Open it full screen ↗");
        O.href = `/i/${i.inscription}`, O.target = "_blank", O.rel = "noopener", $.push(O);
      }
      if (i.status.length) {
        const O = Ye("div", "al-status");
        O.setAttribute("role", "status"), O.append(...i.status), f.append(O);
      }
      i.asking ? f.append(Ye("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...$);
      const H = Ye("div", "al-body al-body--welcome");
      H.append(f), t.hidden = !1, t.replaceChildren(c, H);
    }
  };
}
const n2 = "xtrata.xyz/music/release", ZC = "Release music on Xtrata Music; no spending permission", JC = (t) => ({
  domain: Pr({ name: De(n2), version: De("1"), "chain-id": jn(1) }),
  message: Pr({ purpose: De(ZC), artist: De(t.artist), release: De(t.hash), issued: jn(t.issued) })
}), QC = "Set the price of my release on Xtrata Music; no spending permission", r2 = 100000n, s2 = 1000000000n, tT = (t) => t === 0n || t >= r2 && t <= s2, eT = (t) => ({
  domain: Pr({ name: De(n2), version: De("1"), "chain-id": jn(1) }),
  message: Pr({ purpose: De(QC), artist: De(t.artist), release: De(t.release), price: jn(BigInt(t.price)), issued: jn(t.issued) })
}), ia = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, nT = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, Nt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Pn = (t, e, n = "") => {
  const r = Nt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, kl = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), Uy = (t) => {
  const e = Kr(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function Al(t, e, n = "", r = "") {
  const s = Nt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(Nt("span", e)), s;
}
const Hd = (t) => !!t && Hl(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function rT(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const R = new URLSearchParams(location.search).get("release");
      return Hl(R) ? R : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const c = (R) => "xtrata.radio.releases.shelf.v1:" + R;
  let d = null;
  const f = (R) => "xtrata.radio.rack.archived.v1:" + R;
  let u = null;
  const w = (R, D, K) => {
    const Y = Array.isArray(D) ? D.filter(Hl) : [];
    u = { for: R, ids: new Set(Y) }, K && t.store.set(f(R), Y.length ? JSON.stringify(Y) : null);
  }, y = () => {
    const R = t.player().address;
    if (!R) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== R)
      try {
        w(R, JSON.parse(t.store.get(f(R)) || "[]"), !1);
      } catch {
        w(R, [], !1);
      }
    return u.ids;
  };
  let v = !1, m = -1 / 0;
  const $ = (R, D, K) => {
    const Y = Array.isArray(D) ? D.filter(Hd).map((it) => ({ ...it, hidden: !!it.hidden })) : [];
    d = { for: R, albums: Y, fresh: K }, K && t.store.set(c(R), JSON.stringify(Y));
  }, H = (R) => {
    try {
      $(R, JSON.parse(t.store.get(c(R)) || "[]"), !1);
    } catch {
      $(R, [], !1);
    }
  }, O = () => {
    const R = t.player().address;
    return R && (d == null ? void 0 : d.for) === R ? d.albums : [];
  };
  async function k(R, D = "") {
    const K = t.player();
    if (!K.address || !K.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (v) return !1;
    v = !0, o = "", t.changed();
    try {
      const Y = await t.signShelf(R, D), it = await t.json("/radio/release/shelf", kl(Y));
      return $(K.address, it == null ? void 0 : it.albums, !0), Array.isArray(it == null ? void 0 : it.archived) && w(K.address, it.archived, !0), B(it == null ? void 0 : it.pay) ? at(K.address, it.pay) : R === "add" && at(K.address, null, D), !0;
    } catch (Y) {
      return R !== "list" && (o = Y.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, t.changed();
    }
  }
  const L = (R) => "xtrata.radio.releases.orders.v1:" + R, B = (R) => !!R && /^[0-9a-f]{16}$/.test(R.order) && Hl(R.release) && typeof R.to == "string" && /^\d{1,12}$/.test(R.amount) && typeof R.memo == "string", W = (R) => {
    if (!R) return {};
    try {
      const D = JSON.parse(t.store.get(L(R)) || "{}");
      return D && typeof D == "object" ? Object.fromEntries(Object.entries(D).filter(([, K]) => B(K))) : {};
    } catch {
      return {};
    }
  };
  function at(R, D, K = (D == null ? void 0 : D.release) ?? "") {
    var it;
    const Y = W(R);
    D ? Y[D.release] = { ...((it = Y[D.release]) == null ? void 0 : it.order) === D.order ? Y[D.release] : {}, ...D } : delete Y[K], t.store.set(L(R), Object.keys(Y).length ? JSON.stringify(Y) : null);
  }
  const ut = /* @__PURE__ */ new Set(), G = /* @__PURE__ */ new Map();
  async function b(R, D, K = !1) {
    var Y;
    if (!ut.has(D.order)) {
      ut.add(D.order), G.set(D.order, t.now()), K && (o = "", t.changed());
      try {
        const it = await t.json("/radio/release/paid", kl({ order: D.order, ...D.txid ? { txid: D.txid } : {} }));
        (it == null ? void 0 : it.status) === "paid" ? (at(R, null, D.release), ((Y = a == null ? void 0 : a.view) == null ? void 0 : Y.id) === D.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", ut.delete(D.order), (d == null ? void 0 : d.for) === R && (d.fresh = !1), t.player().unlocked && await k("list")) : (B(it) && at(R, { ...D, ...it }), K && (it == null ? void 0 : it.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (it) {
        /did not go through|does not pay this order/.test(it.message || "") && at(R, { ...D, txid: void 0, status: "pending" }), (K || D.txid) && (o = it.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        ut.delete(D.order), t.changed();
      }
    }
  }
  async function C(R, D, K) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        const Y = await t.pay(R, K.to, BigInt(K.amount), K.memo), it = { ...K, txid: Y || void 0, status: "confirming" };
        at(D, it), s = "", b(D, it);
      } catch (Y) {
        o = /cancel/i.test(Y.message || "") ? "Payment cancelled. Nothing was sent." : Y.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function j(R) {
    const D = t.player();
    if (!await k("add", R.id) || !D.address) return;
    const K = W(D.address)[R.id], Y = t.main();
    K && Y && await C(Y, D.address, K);
  }
  function U() {
    if (r || (r = !0, t.json("/radio/release/config").then((D) => {
      e = (D == null ? void 0 : D.enabled) === !0, n = { copies: e && (D == null ? void 0 : D.copies) === !0, sales: e && (D == null ? void 0 : D.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (a && !a.view && !a.error) {
      const D = a;
      D.error = "", t.json("/radio/release/view?id=" + D.id).then(
        (K) => {
          Hd(K) ? (D.view = K, delete D.error) : D.error = "This release could not be read.";
        },
        (K) => {
          D.error = K.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const R = t.player();
    if (R.address) {
      (d == null ? void 0 : d.for) !== R.address && H(R.address), R.unlocked && !(d != null && d.fresh) && !v && t.now() - m > 6e4 && (m = t.now(), k("list"));
      for (const D of Object.values(W(R.address)))
        if ((D.txid || D.status === "confirming") && !ut.has(D.order) && t.now() - (G.get(D.order) ?? -1 / 0) > 2e4) {
          const K = R.address;
          b(K, D).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const nt = () => e ? O().filter((R) => !R.hidden) : [];
  function J(R, D) {
    const K = Nt("ol", "", "ppp-rel-songs");
    return R.forEach((Y, it) => {
      const ee = Nt("li");
      ee.append(Al(t.art.song(Y.id, !0) || "", String(it + 1), D), Nt("span", Y.title)), K.append(ee);
    }), K;
  }
  function Ft() {
    if (!e || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Nt("p", `♫ ${a.error}`, "ppp-warn")] : [Nt("p", "♫ Opening this release…", "ppp-mute")];
    const R = a.view, D = Nt("div", "", "ppp-release-in"), K = Nt("p", "", "ppp-release-in__h"), Y = BigInt(/^\d{1,12}$/.test(R.price ?? "") ? R.price : "0");
    K.append(Nt("b", R.title), Nt("span", `${R.subtitle || t.who(R.artist)} · ${Uy(R)}${Y > 0n ? ` · ${ia(Y)} STX` : ""}`));
    const it = Kr(R), ee = t.art.cover(R.cover) || (R.cover ? "" : it[0] && t.art.song(it[0].id, !0) || ""), Gt = Nt("div", "", "ppp-rel-top");
    Gt.append(Al(ee, "💿", "", "is-cover"), K), D.append(Gt, J(it.map((Ct) => ({ id: Ct.id, title: Ct.title || `#${Ct.id}` })), t.art.cover(R.cover))), D.append(Nt("p", `Released by ${t.who(R.artist)}. ${R.added === 1 ? "1 player has" : `${R.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const ue = t.player(), Xe = O().find((Ct) => Ct.id === R.id), re = Nt("div", "", "ppp-award__row");
    if (Xe)
      D.append(Nt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), re.append(Pn("Play it", () => t.open(R), "primary"));
    else if (!ue.address) D.append(Nt("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!ue.unlocked) D.append(Nt("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (Y > 0n) {
      const Ct = W(ue.address)[R.id], He = t.main(), rn = `${ia((Ct == null ? void 0 : Ct.amount) ?? Y)} STX`;
      if (Ct != null && Ct.txid || (Ct == null ? void 0 : Ct.status) === "confirming") {
        D.append(Nt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const $e = Pn("Check now", () => void b(ue.address, Ct, !0));
        $e.disabled = ut.has(Ct.order), re.append($e);
      } else if (D.append(Nt("p", `This album costs ${rn}. You pay ${t.who(R.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute")), !n.sales && !Ct) D.append(Nt("p", "Buying is paused right now.", "ppp-warn"));
      else if (Ct) {
        if (He) {
          const ze = Pn(`Pay ${rn} from my wallet`, () => void C(He, ue.address, Ct), "primary");
          ze.disabled = !!s, re.append(ze);
        } else
          D.append(Nt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), re.append(Pn("Connect Stacks wallet", gp, "primary"));
        const $e = Nt("div", "", "ppp-rel-pay"), Rn = (ze, We, Ln) => {
          const _e = Nt("p");
          return _e.append(Nt("span", ze), Nt("code", We), Cr(`order-${Ln}:${Ct.order}`, "Copy", () => We, "tiny", t.changed)), _e;
        };
        $e.append(Rn("Send", ia(Ct.amount) + " STX", "amount"), Rn("To", Ct.to, "to"), Rn("Memo", Ct.memo, "memo")), D.append($e, Nt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
        const Wn = Pn("I have paid: check", () => void b(ue.address, Ct, !0));
        Wn.disabled = ut.has(Ct.order), re.append(Wn);
      } else {
        const $e = Pn(`Buy · ${rn}`, () => void j(R), "primary");
        $e.disabled = v || !!s, re.append($e);
      }
    } else {
      D.append(Nt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Ct = Pn("Add to my player", () => {
        k("add", R.id).then((He) => {
          He && (a != null && a.view) && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      Ct.disabled = v, re.append(Ct);
    }
    return re.append(Pn("Not now", () => {
      a && (a.dismissed = !0), t.changed();
    }, "quiet")), D.append(re), s && D.append(Nt("p", s, "ppp-cyan")), o && D.append(Nt("p", o, "ppp-warn")), [D];
  }
  let Ht = !1;
  function Rt() {
    const R = e ? O() : [];
    if (!R.length) return null;
    const D = Nt("details", "", "ppp-release-manage");
    D.open = Ht, D.ontoggle = () => {
      Ht = D.open;
    };
    const K = R.filter((it) => it.hidden).length;
    D.append(Nt("summary", `Albums I added (${R.length}${K ? `, ${K} hidden` : ""})`));
    const Y = t.player().unlocked;
    Y || D.append(Nt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const it of R) {
      const ee = Nt("div", "", "ppp-release-row" + (it.hidden ? " is-hidden" : "")), Gt = Nt("span", "", "ppp-release-row__t");
      Gt.append(Nt("b", it.title), Nt("span", `${it.subtitle || t.who(it.artist)}${it.hidden ? " · hidden" : ""}`));
      const ue = Pn(it.hidden ? "Show" : "Hide", () => void k(it.hidden ? "show" : "hide", it.id), "tiny"), Xe = Pn("Remove", () => void k("remove", it.id), "tiny");
      ue.disabled = Xe.disabled = !Y || v, ee.append(Gt, ue, Xe), D.append(ee);
    }
    return D.append(Nt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && D.append(Nt("p", o, "ppp-warn")), D;
  }
  let T = null, _ = [], wt = null;
  const jt = Nt("input");
  jt.maxLength = 60, jt.placeholder = "Title of the single, EP or album", jt.setAttribute("aria-label", "Release title");
  const $t = Nt("input");
  $t.maxLength = 80, $t.placeholder = "Artist name shown under the title", $t.setAttribute("aria-label", "Artist name");
  const _t = Nt("input");
  _t.inputMode = "numeric", _t.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", _t.setAttribute("aria-label", "Cover inscription number");
  const te = Nt("input");
  te.inputMode = "decimal", te.placeholder = "Price in STX, e.g. 2 (0 makes it free)", te.setAttribute("aria-label", "Price in STX");
  let A = null;
  const X = (R, D, K = "") => {
    A = (A == null ? void 0 : A.id) === R && A.what === D ? null : { id: R, what: D }, (A == null ? void 0 : A.what) === "price" && (te.value = K), o = "", t.changed();
  };
  async function rt(R, D) {
    if (s) return;
    const K = nT(te.value);
    if (K === null || !tT(K)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const Y = { artist: R, release: D.id, price: K.toString(), issued: t.now() }, it = await t.sign(R, eT(Y));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", kl({ request: Y, signature: it })), o = K > 0n ? `Price set ✓ “${D.title}” now costs ${ia(K)} STX, paid straight to this wallet.` : `“${D.title}” is free again ✓`, A = null, ot(R, !0);
    } catch (Y) {
      o = Y.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const M = (R) => `${location.origin}${location.pathname}?release=${R}`;
  function st(R) {
    T = { for: R, loading: !0 }, _ = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(R)).then(
      (D) => {
        const K = Array.isArray(D == null ? void 0 : D.songs) ? D.songs.filter((Y) => Number.isSafeInteger(Y == null ? void 0 : Y.id) && typeof Y.title == "string") : null;
        T = K ? { for: R, songs: K, more: !!D.more } : { for: R, error: "Your songs could not be read right now." };
      },
      (D) => {
        T = { for: R, error: D.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function ot(R, D = !1) {
    !D && (wt == null ? void 0 : wt.for) === R && t.now() - wt.at < 6e4 || (wt = { for: R, list: (wt == null ? void 0 : wt.for) === R ? wt.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(R)).then((K) => {
      Array.isArray(K == null ? void 0 : K.releases) && (wt = { for: R, list: K.releases.filter(Hd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function Z(R) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const D = _t.value.trim().replace(/^#/, ""), K = Z1({ title: jt.value.trim(), subtitle: $t.value.trim(), tracks: [..._], cover: D ? Number(D) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const Y = { artist: R, hash: J1(K), issued: t.now() }, it = await t.sign(R, JC(Y));
        s = "Releasing…", t.changed();
        const ee = await t.json("/radio/release/create", kl({ definition: K, request: Y, signature: it }));
        o = `${ee.existing ? "Already released" : "Released"} ✓ “${ee.title}”. Its link is below.`, _ = [], jt.value = "", _t.value = "", t.audition.stop(), ot(R, !0);
      } catch (D) {
        o = D.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const Q = () => {
    queueMicrotask(() => t.audition.stop());
  }, lt = /* @__PURE__ */ new Set();
  function zt(R) {
    const D = _.map(($e) => R.find((Rn) => Rn.id === $e)).filter(($e) => !!$e), K = _t.value.trim().replace(/^#/, ""), Y = /^\d{1,9}$/.test(K) ? Number(K) : null, it = t.art.cover(Y), ee = D[0] ? t.art.song(D[0].id, !0) : null, Gt = Nt("div", "", "ppp-release-preview");
    Gt.append(Nt("p", "How it will look", "ppp-featured__h"));
    const ue = Nt("p", "", "ppp-release-in__h"), Xe = Nt("b", jt.value.trim() || "Untitled"), re = Nt("span", `${$t.value.trim() || t.who(t.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`);
    ue.append(Xe, re);
    const Ct = Nt("div", "", "ppp-rel-top");
    Ct.append(Al(Y ? it : ee || "", "💿", "", "is-cover"), ue), Gt.append(Ct, J(D.map(($e) => ({ id: $e.id, title: $e.title })), it));
    const He = D.filter(($e) => t.art.song($e.id, !0) === null).length, rn = [];
    Y && !it && rn.push(`Looking for an image in #${Y}… If none appears, that inscription is not a picture.`), He && rn.push(`Finding artwork for ${He} ${He === 1 ? "song" : "songs"}…`), !He && D.some(($e) => t.art.song($e.id, !1) === "") && rn.push(`A numbered square is a song with no artwork of its own${it ? ": it shows the cover, dimmed" : ""}.`);
    for (const $e of rn) Gt.append(Nt("p", $e, "ppp-mute"));
    return jt.oninput = () => {
      Xe.textContent = jt.value.trim() || "Untitled";
    }, $t.oninput = () => {
      re.textContent = `${$t.value.trim() || t.who(t.main())} · ${D.length} ${D.length === 1 ? "song" : "songs"}`;
    }, _t.onchange = () => t.changed(), Gt;
  }
  function Vt() {
    var K;
    const R = t.main();
    if (!e || !R)
      return T && (T = null, _ = [], Q()), null;
    const D = [Nt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (T && T.for !== R && (T = null, _ = [], lt.clear(), Q()), !T) D.push(Pn("Show the songs in my wallet", () => st(R), "primary"));
    else if (T.loading) D.push(Nt("p", "Reading your wallet…", "ppp-cyan"));
    else if (T.error) D.push(Nt("p", T.error, "ppp-warn"), Pn("Try again", () => st(R)));
    else if (!T.songs.length) D.push(Nt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      D.push(Nt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const Y = Nt("div", "", "ppp-release-songs");
      for (const Gt of T.songs) {
        const ue = _.indexOf(Gt.id), Xe = Nt("div", "", "ppp-release-song" + (ue >= 0 ? " is-on" : "")), re = t.audition.state(Gt.id);
        re !== "idle" && lt.add(Gt.id);
        const Ct = Pn(re === "playing" ? "❚❚" : re === "loading" ? "…" : "▶", () => t.audition.toggle(Gt.id), "ppp-release-hear" + (re === "playing" ? " is-on" : ""));
        Ct.setAttribute("aria-label", re === "playing" ? `Stop ${Gt.title}` : `Listen to ${Gt.title}`), Ct.title = re === "error" ? "This song could not be played just now" : re === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const He = t.art.song(Gt.id, ue >= 0 || lt.has(Gt.id)), rn = Pn("", () => {
          _ = ue >= 0 ? _.filter(($e) => $e !== Gt.id) : [..._, Gt.id], t.changed();
        }, "ppp-release-pick");
        rn.setAttribute("aria-pressed", String(ue >= 0)), rn.append(Nt("i", ue >= 0 ? String(ue + 1) : "+"), Nt("b", Gt.title), Nt("span", re === "error" ? "could not play" : `${Gt.artist ? Gt.artist + " · " : ""}#${Gt.id}`, re === "error" ? "ppp-warn" : "")), Xe.append(Ct, Al(He || "", He === "" ? "♪" : "", ""), rn), Y.append(Xe);
      }
      D.push(Y), T.more && D.push(Nt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !$t.value && _.length && ($t.value = ((K = T.songs.find((Gt) => Gt.id === _[0])) == null ? void 0 : K.artist) || "");
      const it = _.length === 0 ? "release" : _.length === 1 ? "single" : _.length <= 6 ? "EP" : "album", ee = Pn(_.length ? `Sign and release this ${it} · ${_.length} ${_.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Z(R), "primary");
      ee.disabled = !_.length || !!s, D.push(jt, $t, _t), _.length && D.push(zt(T.songs)), D.push(ee);
    }
    if (s && D.push(Nt("p", s, "ppp-cyan")), o && !a && D.push(Nt("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), ot(R), (wt == null ? void 0 : wt.for) === R && wt.list.length) {
      D.push(Nt("p", "Your releases", "ppp-featured__h"));
      for (const Y of wt.list) {
        const it = Nt("div", "", "ppp-release-row"), ee = Nt("span", "", "ppp-release-row__t"), Gt = BigInt(/^\d{1,12}$/.test(Y.price ?? "") ? Y.price : "0"), ue = Gt > 0n ? ` · ${ia(Gt)} STX · ${(Y.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (ee.append(Nt("b", Y.title), Nt("span", `${Uy(Y)} · added by ${Y.added.toLocaleString()} ${Y.added === 1 ? "player" : "players"}${ue}`)), it.append(ee, Cr("release-link:" + Y.id, "Copy link", () => M(Y.id), "tiny", t.changed)), n.sales) {
          const re = Pn("Price", () => X(Y.id, "price", Gt > 0n ? ia(Gt) : ""), "tiny");
          re.setAttribute("aria-expanded", String((A == null ? void 0 : A.id) === Y.id && A.what === "price")), it.append(re);
        }
        if (n.copies && t.copies) {
          const re = Pn("Send copies", () => X(Y.id, "copies"), "tiny");
          re.setAttribute("aria-expanded", String((A == null ? void 0 : A.id) === Y.id && A.what === "copies")), it.append(re);
        }
        if (D.push(it), (A == null ? void 0 : A.id) !== Y.id) continue;
        const Xe = Nt("div", "", "ppp-release-way");
        if (A.what === "price" && n.sales) {
          const re = Pn("Sign this price", () => void rt(R, Y), "primary");
          re.disabled = !!s, Xe.append(
            Nt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            te,
            re
          );
        } else A.what === "copies" && n.copies && t.copies && Xe.append(...t.copies(R, { id: Y.id, title: Y.title }));
        Xe.childNodes.length && D.push(Xe);
      }
    }
    return D;
  }
  const ce = () => e === !0 && (!!(a != null && a.view) && !a.dismissed || !!(T != null && T.songs) && !!t.main()), St = () => e ? O() : [];
  return { sync: U, albums: nt, banner: Ft, manage: Rt, fold: Vt, wantsArt: ce, enabled: () => e === !0, all: St, isArchived: (R) => y().has(R) || St().some((D) => D.id === R && D.hidden), putAway: (R, D) => k(D ? "hide" : "show", R), removeAlbum: (R) => k("remove", R), note: () => o, busy: () => v };
}
const Ud = "xtrata.radio.replace.v1", Yn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Ds = (t, e, n = "") => {
  const r = Yn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Oy = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function sT(t) {
  let n = (() => {
    try {
      const v = JSON.parse(t.store.get(Ud) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, t.store.set(Ud, v ? JSON.stringify(v) : null), t.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function c(v) {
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
    var B;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, t.store.set(Ud, JSON.stringify(n)));
    const m = [], $ = (W, at) => m.push(Yn("p", `Replacing your old player · step ${W} of 3 · ${at}`, "ppp-cyan")), H = () => Ds("Stop · keep my old player", w, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return w(), null;
      m.push(Yn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? m.push(Yn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Ds("Back up my player · 24 words", t.backup, "primary")) : v.backedUp && m.push(Yn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const W = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return m.push(Yn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${W}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), m.push(Ds("Done", w, "quiet")), m;
    }
    if (!v.listening || n.removed)
      return n.removed ? ($(3, "claim your new player"), m.push(Yn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), m.push(Ds("Hide this", w, "quiet")), m) : null;
    if (c(n.old), v.step === "locked" || v.step === "intro")
      return $(1, "empty it"), m.push(Yn("p", "Unlock your old player so it can be emptied."), Ds("Unlock my old player", t.unlock, "primary"), H()), m;
    const O = t.keepBoth(v), k = (W) => ($(1, "empty it"), m.push(Yn("p", W, "ppp-warn")), O && m.push(Ds("Keep both players instead", () => {
      w(), O();
    }, "primary")), m.push(H()), m);
    if (v.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return $(1, "empty it"), m.push(Yn("p", "Checking what this player has…", "ppp-mute"), H()), m;
    if (s.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return k(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((B = v.award) == null ? void 0 : B.state) === "claimed" && v.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((W) => ["prepared", "signed", "unknown", "pending"].includes(String(W.status))))
      return $(1, "empty it"), m.push(Yn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), H()), m;
    if (v.balance === void 0)
      return $(1, "empty it"), m.push(Yn("p", "Checking what it holds…", "ppp-mute"), H()), m;
    if (v.balance > t.dust(v))
      return $(1, "empty it"), m.push(Yn("p", `It holds ${Oy(v.balance)} STX. Send it back${v.returnTo ? ` to ${t.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? m.push(Ds("Send everything back", t.returnAll, "primary")) : m.push(Yn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Ds("Connect Stacks wallet", gp, "primary")), m.push(H()), m;
    $(2, "remove it from this device"), m.push(Yn("p", v.balance > 0n ? `Empty ✓ (the ${Oy(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), m.push(Yn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const L = Ds(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (W) => {
        i = /cancel/i.test((W == null ? void 0 : W.message) || "") ? "" : (W == null ? void 0 : W.message) || "It was not removed.";
      }).finally(() => {
        a = !1, t.changed();
      }));
    }, "primary");
    return L.disabled = a || !!v.busy, m.push(L, H()), i && m.push(Yn("p", i, "ppp-warn")), m;
  }
  return { active: d, claiming: f, start: u, stop: w, lines: y };
}
const Dy = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, oT = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, iT = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, Fy = { cd: "CD", vinyl: "Vinyl" }, Od = 1e4, Dd = { description: 1e3, credits: 1e3, genre: 40 }, aT = 10000n, cT = (t) => Number(t / In(Yr)), gt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Hn = (t, e, n, r) => {
  const s = gt("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, lT = 5 * 6e4, Fd = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), uT = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", jy = { single: "Single", ep: "EP", album: "Album" }, oi = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, El = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= r2 && r <= s2 ? r.toString() : null;
}, Ry = (t) => t === "0" ? "" : oi(t).replace(/ STX$/, ""), jd = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= aT ? r.toString() : null;
}, si = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, dT = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Rd = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1" }), zd = (t) => `about ${cT(BigInt(t)).toLocaleString()} plays`;
function fT(t, e) {
  let n, r = null, s = null, o = null, i = !1, a = !1, c = !1, d = !1, f = null, u = -1 / 0, w = !1, y, v = "closed", m = Rd(), $ = null, H = "", O = "", k = "", L = null, B = !1, W = !1, at = 0, ut = "";
  Cc(() => {
    r != null && r.length && (at++, X());
  });
  const G = () => {
    at++, X();
  }, b = (M) => {
    M !== y && (y = M, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: M } })));
  };
  async function C(M) {
    var lt, zt, Vt, ce;
    if (w) return;
    w = !0, W || (W = !0, e.json("/radio/release/config").then((St) => {
      B = (St == null ? void 0 : St.playsIncluded) === !0, at++, e.changed();
    }, () => {
      W = !1;
    }));
    const [st, ot, Z, Q] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(M)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(M)}`),
      f ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      v !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(M)}`) : Promise.resolve(null)
    ]);
    if (w = !1, M === n) {
      if (u = e.now(), st.status === "fulfilled" && Array.isArray((lt = st.value) == null ? void 0 : lt.songs) ? (r = st.value.songs.filter((St) => Number.isSafeInteger(St == null ? void 0 : St.id) && typeof (St == null ? void 0 : St.title) == "string").map((St) => ({ id: St.id, title: St.title, artist: typeof St.artist == "string" ? St.artist : "" })), i = !1) : i = !0, ot.status === "fulfilled" && Array.isArray((zt = ot.value) == null ? void 0 : zt.releases) ? (s = ot.value.releases, a = !1) : a = !0, Z.status === "fulfilled" && Z.value) {
        const St = /* @__PURE__ */ new Map();
        for (const vt of Array.isArray((Vt = Z.value) == null ? void 0 : Vt.tracks) ? Z.value.tracks : []) {
          const pe = Number(vt == null ? void 0 : vt.id);
          Number.isSafeInteger(pe) && St.set(pe, { plays: Number.isFinite(vt == null ? void 0 : vt.paid_plays) ? vt.paid_plays : null, likes: Number.isFinite(vt == null ? void 0 : vt.onchain_likes) ? vt.onchain_likes : null });
        }
        f = St, c = !1;
      } else Z.status === "rejected" && (c = !0);
      Q.status === "fulfilled" && Q.value ? Array.isArray((ce = Q.value) == null ? void 0 : ce.images) ? (o = Q.value.images.filter((St) => Number.isSafeInteger(St)), d = !1) : d = !0 : Q.status === "rejected" && (d = !0), at++, e.changed();
    }
  }
  const j = () => {
    u = -1 / 0, e.changed();
  }, U = (M) => /Cancelled in the listening wallet|cancel/i.test((M == null ? void 0 : M.message) ?? "");
  async function nt(M, st) {
    var ot;
    if (!H) {
      if (!e.signEdition) {
        k = "Signing is not available here.", G();
        return;
      }
      H = M, k = "", O = "", G();
      try {
        return await st();
      } catch (Z) {
        k = U(Z) ? "Not signed. Nothing changed." : (Z == null ? void 0 : Z.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        H = "", (ot = e.show) == null || ot.call(e, "masters"), G();
      }
    }
  }
  function J() {
    const M = m, st = Number(M.size), ot = M.free ? "0" : El(M.price), Z = (zt) => (k = zt, G(), null);
    if (!M.tracks.length) return Z("Choose at least one song.");
    if (!M.title.trim()) return Z("Give it a title.");
    if (M.cover === null) return Z("Choose a cover.");
    if (!Number.isSafeInteger(st) || st < 1 || st > Od) return Z(`Copies: 1 to ${Od.toLocaleString()}.`);
    if (ot === null) return Z("A price is free, or 0.1 to 1,000 STX.");
    const Q = B && M.withPlays && ot !== "0" ? jd(M.plays) : "0";
    if (Q === null || Q !== "0" && BigInt(Q) >= BigInt(ot)) return Z("Plays included: at least 0.01 STX, and less than the price.");
    const lt = Object.fromEntries(["genre", "description", "credits"].map((zt) => [zt, M[zt].trim()]).filter(([, zt]) => zt));
    return {
      draft: { artist: n, title: M.title.trim(), format: M.format, tracks: M.tracks, cover: M.cover, explicit: [], size: st, notes: lt },
      terms: { price: ot, status: M.start, inShop: M.inShop, ...Q !== "0" ? { plays: Q } : {} }
    };
  }
  async function Ft() {
    const M = J();
    if (!(!M || H)) {
      H = "Checking your edition…", k = "", G();
      try {
        $ = await e.json("/radio/release/edition/prepare", Fd({ draft: M.draft })), v = "review";
      } catch (st) {
        k = (st == null ? void 0 : st.message) || "Your edition could not be checked just now.";
      } finally {
        H = "", G();
      }
    }
  }
  async function Ht() {
    var Z;
    const M = J();
    if (!M || !$) return;
    const st = $.content, ot = await nt("Waiting for your player…", async () => {
      var lt;
      (lt = e.show) == null || lt.call(e, "you");
      const Q = await e.signEdition("create", st, M.terms);
      return H = "Saving your edition…", G(), e.json("/radio/release/edition/create", Fd({ content: Q.content, signature: Q.signature, terms: Q.terms, termsSignature: Q.termsSignature }));
    });
    if (!ot) {
      k && /changed since|would now be/.test(k) && (v = "form");
      return;
    }
    O = `Made ✓ ${((Z = ot == null ? void 0 : ot.edition) == null ? void 0 : Z.label) ?? $.name}. ${M.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, v = "closed", m = Rd(), $ = null, j();
  }
  async function Rt(M, st) {
    var zt, Vt;
    const ot = M.edition, Z = { price: ot.terms.price, status: ot.terms.status, inShop: ot.terms.inShop, ...ot.terms.plays && ot.terms.plays !== "0" ? { plays: ot.terms.plays } : {}, ...st };
    Z.plays === "0" && delete Z.plays;
    const Q = await nt("Waiting for your player…", async () => {
      var St;
      (St = e.show) == null || St.call(e, "you");
      const ce = await e.signEdition("terms", ot.content, Z);
      return H = "Saving…", G(), e.json("/radio/release/edition/terms", Fd({ request: ce.terms, signature: ce.termsSignature }));
    });
    if (!Q) return;
    L = null;
    const lt = ((Vt = (zt = Q == null ? void 0 : Q.edition) == null ? void 0 : zt.terms) == null ? void 0 : Vt.status) ?? Z.status;
    O = lt === "ended" ? `${ot.label} has ended. No more copies will be sold.` : `Saved ✓ ${ot.label}: ${oi(Z.price)}, ${lt === "on-sale" ? "on sale" : "paused"}${Z.inShop ? ", in the shop" : ""}.`, j();
  }
  function T(M) {
    const st = gt("span", "mst-art"), ot = M ? Ro(String(M)) : "";
    if (ot) {
      const Z = document.createElement("img");
      Z.src = ot, Z.alt = "", Z.decoding = "async", st.append(Z);
    }
    return st;
  }
  function _(M) {
    const st = gt("li", "mst-song"), ot = Hn("mst-play", "", () => e.play(M.id));
    ot.setAttribute("aria-label", `Play ${M.title}`);
    const Z = gt("span", "mst-txt");
    Z.append(gt("b", "", M.title), gt("small", "", [M.artist, `#${M.id}`].filter(Boolean).join(" · ")));
    const Q = f == null ? void 0 : f.get(M.id), lt = gt("span", "mst-stats");
    return f && Q ? (lt.append(gt("span", "", Q.plays === null ? "▶ –" : `▶ ${Q.plays.toLocaleString()}`), gt("span", "", Q.likes === null ? "♥ –" : `♥ ${Q.likes.toLocaleString()}`)), lt.title = `${Q.plays === null ? "Paid plays unavailable" : si(Q.plays, "paid play")} · ${Q.likes === null ? "likes unavailable" : si(Q.likes, "like")}`) : (c || f) && lt.append(gt("span", "mst-mute", "Plays unavailable")), ot.append(T(M.id), Z, lt), st.append(ot), st;
  }
  function wt(M) {
    var lt;
    const st = gt("li", "mst-rel"), ot = gt("span", "mst-txt"), Z = M.tracks.length;
    ot.append(gt("b", "", M.title), gt("small", "", `${uT(Z)} · ${si(Z, "song")}`));
    const Q = gt("span", "mst-facts");
    return Q.append(gt("span", "mst-price", oi(M.price))), M.price !== "0" && Q.append(gt("span", "", `${si(M.sold, "sold", "sold")}`)), Q.append(gt("span", "", `In ${si(M.added, "player")}`)), st.append(T(M.cover ?? ((lt = M.tracks[0]) == null ? void 0 : lt.id)), ot, Q), st;
  }
  function jt(M) {
    const st = M.edition, ot = st.content, Z = st.terms, Q = gt("li", "mst-ed");
    Q.dataset.ed = M.id;
    const lt = gt("div", "mst-rel"), zt = gt("span", "mst-txt");
    zt.append(gt("b", "", ot.title), gt("small", "", `${st.name} · ${Fy[ot.format]} · ${jy[ot.kind]} · ${si(ot.tracks.length, "song")}`));
    const Vt = gt("span", "mst-facts");
    Vt.append(gt("span", "mst-price", oi(Z.price)), gt("span", "", `${st.sold.toLocaleString()} of ${ot.size.toLocaleString()} sold`));
    const ce = Z.status === "ended" ? dT[Z.endedReason ?? "artist"] : Z.status === "on-sale" ? Z.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (Z.plays && Z.plays !== "0" && Vt.append(gt("span", "", `+ ${zd(Z.plays)}`)), Vt.append(gt("span", `mst-state mst-${Z.status}`, ce)), lt.append(T(ot.cover), zt, Vt), Q.append(lt), Z.status === "ended") return Q;
    const St = gt("div", "mst-acts"), vt = !!H;
    if ((L == null ? void 0 : L.id) === M.id && L.step === "price") {
      const pe = gt("label", "mst-inline"), le = gt("input", "mst-in");
      le.inputMode = "decimal", le.value = L.price, le.dataset.k = `price-${M.id}`, le.placeholder = "0 = free", le.setAttribute("aria-label", "New price in STX (0 for free)"), le.oninput = () => {
        L && (L.price = le.value);
      }, pe.append(le, gt("span", "mst-unit", "STX"));
      const R = [];
      if (B || Z.plays && Z.plays !== "0") {
        const D = gt("label", "mst-inline"), K = gt("input", "mst-in");
        K.inputMode = "decimal", K.value = L.plays, K.dataset.k = `plays-${M.id}`, K.placeholder = "0 = album only", K.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), K.oninput = () => {
          L && (L.plays = K.value);
        }, D.append(gt("span", "mst-unit", "of it as plays"), K, gt("span", "mst-unit", "STX")), R.push(D);
      }
      St.append(pe, ...R, Hn("mst-go", "Sign new price", () => {
        const D = (L == null ? void 0 : L.price.trim()) ?? "", K = D === "" || D === "0" ? "0" : El(D);
        if (K === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", G();
          return;
        }
        const Y = (L == null ? void 0 : L.plays.trim()) ?? "", it = !R.length || Y === "" || Y === "0" || K === "0" ? "0" : jd(Y);
        if (it === null || it !== "0" && BigInt(it) >= BigInt(K)) {
          k = "Plays included: at least 0.01 STX, and less than the price.", G();
          return;
        }
        Rt(M, { price: K, plays: it });
      }, `save-${M.id}`), Hn("mst-ghost", "Keep it", () => {
        L = null, G();
      }));
    } else (L == null ? void 0 : L.id) === M.id && L.step === "end" ? St.append(
      gt("span", "mst-warn", `End it for good? The ${st.remaining.toLocaleString()} unsold ${st.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      Hn("mst-danger", "End for good", () => void Rt(M, { status: "ended" })),
      Hn("mst-ghost", "Keep it", () => {
        L = null, G();
      })
    ) : St.append(
      Hn("mst-ghost", "Change price", () => {
        L = { id: M.id, step: "price", price: Ry(Z.price) || "0", plays: Z.plays && Z.plays !== "0" ? Ry(Z.plays) : "0" }, k = "", G();
      }, `price-open-${M.id}`),
      Hn("mst-ghost", Z.status === "on-sale" ? "Pause" : "Put on sale", () => void Rt(M, { status: Z.status === "on-sale" ? "paused" : "on-sale" })),
      Hn("mst-ghost", Z.inShop ? "Take out of shop" : "Put in shop", () => void Rt(M, { inShop: !Z.inShop })),
      Hn("mst-ghost mst-end", "End…", () => {
        L = { id: M.id, step: "end", price: "", plays: "" }, k = "", G();
      })
    );
    for (const pe of St.querySelectorAll("button")) pe.disabled = vt;
    return Q.append(St), Q;
  }
  function $t(M, st, ot) {
    const Z = gt("div", "mst-f"), Q = gt("span", "mst-fl", M);
    return Z.append(Q, ot), st && Z.append(gt("small", "mst-hint", st)), Z;
  }
  function _t(M, st, ot = "", Z = !1) {
    const Q = gt(Z ? "textarea" : "input", "mst-in");
    return Q.maxLength = st, Q.value = String(m[M]), Q.placeholder = ot, Q.dataset.k = `d-${M}`, Q.oninput = () => {
      m[M] = Q.value;
    }, Q;
  }
  function te(M, st) {
    const ot = gt("div", "mst-seg");
    ot.setAttribute("role", "radiogroup");
    for (const [Z, Q] of st) {
      const lt = Hn("mst-segb", Q, () => {
        m[M] = Z, G();
      }, `d-${M}-${Z}`);
      lt.setAttribute("role", "radio"), lt.setAttribute("aria-checked", String(m[M] === Z)), ot.append(lt);
    }
    return ot;
  }
  function A() {
    var D;
    const M = gt("section", "mst-make");
    if (M.setAttribute("aria-label", "Make an edition"), v === "review" && $) {
      const K = $.content, Y = m, it = Y.free ? "Free" : oi(El(Y.price) ?? "x");
      M.append(gt("h4", "mst-mh", "Check your edition"));
      const ee = gt("div", "mst-rel"), Gt = gt("span", "mst-txt");
      Gt.append(gt("b", "", K.title), gt("small", "", `${$.name} · ${Fy[K.format]} · ${jy[K.kind]}`)), ee.append(T(K.cover), Gt);
      const ue = gt("ol", "mst-tl");
      for (const Ct of K.tracks) ue.append(gt("li", "", ((D = r == null ? void 0 : r.find((He) => He.id === Ct)) == null ? void 0 : D.title) ?? `#${Ct}`));
      const Xe = gt("ul", "mst-sum");
      for (const Ct of [
        `${K.size.toLocaleString()} ${K.size === 1 ? "copy" : "copies"}, numbered 1 to ${K.size.toLocaleString()}. One per player.`,
        (() => {
          const He = B && Y.withPlays && !Y.free ? jd(Y.plays) : null;
          return `${it === "Free" ? "Free" : He ? `${it} each: ${oi((BigInt(El(Y.price) ?? "0") - BigInt(He)).toString())} paid straight to this player, and ${oi(He)} into the buyer's player as ${zd(He)} of this album` : `${it} each, paid straight to this player`}. ${Y.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${Y.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        K.art.length ? `Includes ${si(K.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) Xe.append(gt("li", "", Ct));
      M.append(ee, ue, Xe, gt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const re = gt("div", "mst-acts");
      return re.append(Hn("mst-go", "Sign in my player", () => void Ht(), "sign"), Hn("mst-ghost", "Back", () => {
        v = "form", $ = null, k = "", G();
      })), M.append(re), M;
    }
    M.append(gt("h4", "mst-mh", "New edition"));
    const st = gt("ol", "mst-pick");
    for (const K of r ?? []) {
      const Y = m.tracks.indexOf(K.id), it = Hn(`mst-pk${Y >= 0 ? " on" : ""}`, "", () => {
        m.tracks = Y >= 0 ? m.tracks.filter((Gt) => Gt !== K.id) : [...m.tracks, K.id], m.cover !== null && !m.tracks.includes(m.cover) && !(o ?? []).includes(m.cover) && (m.cover = null), m.cover === null && m.tracks.length && !(o ?? []).length && (m.cover = m.tracks[0]), k = "", G();
      }, `pick-${K.id}`);
      it.setAttribute("aria-pressed", String(Y >= 0)), it.append(gt("span", "mst-no", Y >= 0 ? String(Y + 1) : "+"), T(K.id), gt("span", "mst-pkt", K.title));
      const ee = gt("li");
      ee.append(it), st.append(ee);
    }
    M.append($t("Songs", "Tap them in the order they play. Tap again to take one out.", st)), M.append($t("Title", "", _t("title", 60, "Name of the release"))), M.append($t("Format", "CD and vinyl are separate editions, each numbered on its own.", te("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const ot = gt("div", "mst-covers"), Z = [.../* @__PURE__ */ new Set([...m.tracks, ...o ?? []])];
    for (const K of Z) {
      const Y = Hn(`mst-cv${m.cover === K ? " on" : ""}`, "", () => {
        m.cover = K, k = "", G();
      }, `cover-${K}`);
      Y.setAttribute("aria-pressed", String(m.cover === K)), Y.setAttribute("aria-label", m.tracks.includes(K) ? `Cover: the artwork of song #${K}` : `Cover: image #${K}`), Y.append(T(K), gt("small", "", `#${K}`)), ot.append(Y);
    }
    const Q = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : Z.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    M.append($t("Cover", Q, ot));
    const lt = _t("size", 5);
    lt.inputMode = "numeric", M.append($t("Copies", `1 to ${Od.toLocaleString()}. Each copy is numbered. Fixed for good.`, lt));
    const zt = gt("div", "mst-inline"), Vt = gt("label", "mst-check"), ce = gt("input");
    if (ce.type = "checkbox", ce.checked = m.free, ce.dataset.k = "d-free", ce.onchange = () => {
      m.free = ce.checked, G();
    }, Vt.append(ce, document.createTextNode(" Free")), !m.free) {
      const K = _t("price", 12, "1");
      K.inputMode = "decimal", zt.append(K, gt("span", "mst-unit", "STX"));
    }
    if (zt.append(Vt), M.append($t("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", zt)), B && !m.free) {
      const K = gt("div", "mst-f"), Y = gt("label", "mst-check"), it = gt("input");
      if (it.type = "checkbox", it.checked = m.withPlays, it.dataset.k = "d-withPlays", it.onchange = () => {
        m.withPlays = it.checked, G();
      }, Y.append(it, document.createTextNode(" Include plays with each copy")), K.append(Y), m.withPlays) {
        const ee = gt("div", "mst-inline"), Gt = _t("plays", 12, "0.1");
        Gt.inputMode = "decimal", ee.append(Gt, gt("span", "mst-unit", "STX of each price")), K.append(ee, gt("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${zd("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else K.append(gt("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      M.append(K);
    }
    const St = gt("details", "mst-more");
    St.dataset.k = "d-more", St.append(
      gt("summary", "", "Notes (optional)"),
      $t("Genre", "", _t("genre", Dd.genre, "e.g. Chiptune")),
      $t("About it", "", _t("description", Dd.description, "A few words for the shop", !0)),
      $t("Credits", "", _t("credits", Dd.credits, "Who made it", !0))
    ), (m.genre || m.description || m.credits) && (St.open = !0), M.append(St);
    const vt = gt("label", "mst-check"), pe = gt("input");
    pe.type = "checkbox", pe.checked = m.inShop, pe.dataset.k = "d-shop", pe.onchange = () => {
      m.inShop = pe.checked;
    }, vt.append(pe, document.createTextNode(" List it in the Xtrata record shop")), M.append($t("Start", "", te("start", [["on-sale", "On sale"], ["paused", "Paused"]])), vt);
    const le = gt("div", "mst-acts"), R = Hn("mst-go", "Check edition", () => void Ft(), "check");
    return R.disabled = !!H, le.append(R, Hn("mst-ghost", "Cancel", () => {
      v = "closed", k = "", G();
    })), M.append(le), M;
  }
  function X() {
    var ce;
    const M = JSON.stringify([at, n, !!r, i, a]);
    if (M === ut && t.childElementCount) return;
    ut = M;
    const st = document.activeElement, ot = st && t.contains(st) ? st.dataset.k : void 0, Z = st instanceof HTMLInputElement || st instanceof HTMLTextAreaElement ? [st.selectionStart, st.selectionEnd] : null, Q = (ce = t.querySelector('[data-k="d-more"]')) == null ? void 0 : ce.open, lt = [];
    if (lt.push(gt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const St = gt("p", "mst-warn", "Your masters could not be read just now. ");
      St.append(Hn("mst-again", "Try again", j)), lt.push(St);
    } else if (r) {
      const St = gt("ol", "mst-songs");
      for (const vt of r) St.append(_(vt));
      lt.push(gt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), St);
    }
    if (lt.push(gt("h3", "mst-h", "Your editions")), H && lt.push(gt("p", "mst-work", H)), k && lt.push(gt("p", "mst-warn", k)), O && !H && lt.push(gt("p", "mst-ok", O)), v !== "closed" && (r != null && r.length)) lt.push(A());
    else if (r != null && r.length) {
      const St = Hn("mst-go mst-new", "Make an edition", () => {
        v = "form", O = "", k = "", (o === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((vt) => {
          o = Array.isArray(vt == null ? void 0 : vt.images) ? vt.images : [], d = !Array.isArray(vt == null ? void 0 : vt.images);
        }, () => {
          d = !0;
        }).finally(G), G();
      }, "new");
      e.signEdition || (St.disabled = !0), lt.push(St);
    }
    const zt = (s ?? []).filter((St) => St.edition), Vt = (s ?? []).filter((St) => !St.edition);
    if (a && !s) lt.push(gt("p", "mst-warn", "Your editions could not be read just now."));
    else if (zt.length) {
      const St = gt("ol", "mst-eds");
      for (const vt of zt) St.append(jt(vt));
      lt.push(St);
    } else s && v === "closed" && lt.push(gt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (Vt.length) {
      const St = gt("ol", "mst-rels");
      for (const vt of Vt) St.append(wt(vt));
      lt.push(gt("h3", "mst-h", "Earlier releases"), St);
    }
    if (t.replaceChildren(...lt), Q) {
      const St = t.querySelector('[data-k="d-more"]');
      St && (St.open = !0);
    }
    if (ot) {
      const St = t.querySelector(`[data-k="${CSS.escape(ot)}"]`);
      if (St == null || St.focus(), Z && (St instanceof HTMLInputElement || St instanceof HTMLTextAreaElement))
        try {
          St.setSelectionRange(Z[0], Z[1]);
        } catch {
        }
    }
  }
  function rt(M) {
    if (M !== n && (n = M, r = null, s = null, o = null, i = a = d = !1, u = -1 / 0, v = "closed", m = Rd(), $ = null, L = null, O = k = "", at++, t.replaceChildren()), !M) {
      b(!1);
      return;
    }
    !w && !H && e.now() - u > lT && C(M), b(!!(r != null && r.length)), r != null && r.length && X();
  }
  return { render: rt };
}
const Pt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Kn = (t, e, n, r) => {
  const s = Pt("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, hT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Vd = (t) => String(t).padStart(2, "0"), zy = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t)), pT = (t) => t <= 8 ? 1 : 2;
function gT(t) {
  let e = [...t].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const Vy = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, yT = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, Gd = (t, e, n) => Math.min(n, Math.max(e, t)), wT = (t, e) => {
  const n = e ? 180 : 0;
  return n + Math.round((t - n) / 360) * 360;
}, $l = (t) => Math.cos(t * Math.PI / 180) > 0;
function mT(t) {
  const e = Pt("section", "rk");
  e.setAttribute("aria-label", "Your albums");
  let n = null, r = "front", s = "book", o = !1, i = "", a = !1;
  const c = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let d = c(), f = c(), u = 0, w = 0, y = null;
  function v() {
    if (!y) return;
    const A = d, { body: X, zoom: rt, faces: M } = y;
    if (rt.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, y.cd) {
      X.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, X.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const st = -178 * A.lid;
      M.lid && (M.lid.style.transform = `translateZ(6px) rotateY(${st.toFixed(2)}deg)`);
      const ot = $l(A.yaw), Z = $l(A.yaw + st);
      m(M.tray, ot), m(M.rear, !ot), m(M.out, Z && (A.lid > 0.02 || ot)), m(M.in, !Z && A.lid > 0.02);
    } else {
      X.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const st = $l(A.yaw);
      m(M.front, st), m(M.back, !st), M.rec && (M.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), M.wrap && (M.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const m = (A, X) => {
    if (!A) return;
    const rt = X ? "" : "hidden";
    A.style.visibility !== rt && (A.style.visibility = rt);
  };
  function $(A) {
    u = 0;
    const X = w ? Math.min(0.05, (A - w) / 1e3) : 1 / 60;
    w = A;
    const rt = yT() ? 1 : 1 - Math.exp(-X * 9);
    let M = !1;
    for (const st of Object.keys(d)) {
      const ot = f[st] - d[st];
      Math.abs(ot) < (st === "zoom" || st === "lid" || st === "rec" || st === "shift" ? 1e-3 : 0.05) ? d[st] = f[st] : (d[st] += ot * rt, M = !0);
    }
    v(), M ? u = requestAnimationFrame($) : w = 0;
  }
  const H = () => {
    u || (w = 0, u = requestAnimationFrame($));
  }, O = () => {
    d = { ...f }, v();
  };
  function k(A) {
    const X = /* @__PURE__ */ new Map();
    let rt = null, M = !1, st = 0;
    const ot = () => {
      const [lt, zt] = [...X.values()];
      return lt && zt ? Math.hypot(lt.x - zt.x, lt.y - zt.y) : 0;
    }, Z = () => {
      const [lt] = [...X.values()];
      rt = { x: lt.x, y: lt.y, yaw: f.yaw, pitch: f.pitch, panX: f.panX, panY: f.panY, dist: ot(), zoom: f.zoom };
    };
    A.addEventListener("pointerdown", (lt) => {
      X.set(lt.pointerId, { x: lt.clientX, y: lt.clientY }), X.size === 1 && (M = !1), Z();
    }), A.addEventListener("pointermove", (lt) => {
      if (!X.has(lt.pointerId) || !rt) return;
      if (X.set(lt.pointerId, { x: lt.clientX, y: lt.clientY }), X.size >= 2) {
        const ce = ot();
        rt.dist > 0 && (f.zoom = Gd(rt.zoom * (ce / rt.dist), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), M = !0, O());
        return;
      }
      const zt = lt.clientX - rt.x, Vt = lt.clientY - rt.y;
      if (!(!M && Math.hypot(zt, Vt) < 6)) {
        if (!M) {
          M = !0;
          try {
            A.setPointerCapture(lt.pointerId);
          } catch {
          }
        }
        f.zoom > 1.02 ? (f.panX = rt.panX + zt, f.panY = rt.panY + Vt) : (f.yaw = rt.yaw + zt * 0.6, lt.pointerType === "mouse" && (f.pitch = Gd(rt.pitch - Vt * 0.3, -35, 35))), O();
      }
    });
    const Q = (lt) => {
      if (X.delete(lt.pointerId), X.size) {
        Z();
        return;
      }
      if (rt = null, M) {
        B();
        return;
      }
      if (lt.pointerType !== "mouse") {
        const zt = Date.now();
        zt - st < 320 ? (L(f.zoom > 1.02 ? 1 : 2.2), st = 0, M = !0) : st = zt;
      }
    };
    A.addEventListener("pointerup", Q), A.addEventListener("pointercancel", Q), A.addEventListener("click", (lt) => {
      M && (lt.stopPropagation(), lt.preventDefault(), M = !1);
    }, !0), A.addEventListener("dblclick", (lt) => {
      lt.preventDefault(), L(f.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", (lt) => {
      lt.ctrlKey && (lt.preventDefault(), f.zoom = Gd(f.zoom * Math.exp(-lt.deltaY / 200), 1, 3), f.zoom === 1 && (f.panX = 0, f.panY = 0), O());
    }, { passive: !1 });
  }
  function L(A) {
    f.zoom = A, A === 1 && (f.panX = 0, f.panY = 0), H();
  }
  function B() {
    const A = ut();
    if (!A) return;
    const X = !$l(f.yaw);
    X && r !== "back" ? (r = "back", _(A)) : !X && r === "back" && (r = "front", _(A));
  }
  const W = (A, X, rt) => (X ? A.style.backgroundImage = `url("${X.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${hT(rt)} 45% 32%)`, A), at = (A, X) => W(Pt("span", X), t.art(A), A.id), ut = () => n ? t.albums().find((A) => A.key === n) : void 0;
  function G(A) {
    const X = Kn(`rk-sp${A.playing ? " is-on" : ""}${n === A.key ? " is-out" : ""}`, "", () => C(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), rt = Pt("span", "rk-sp-band");
    return rt.append(Pt("span", "rk-sp-t", A.title), ...A.by ? [Pt("span", "rk-sp-b", A.by)] : []), X.append(at(A, "rk-sp-art"), rt), X.setAttribute("aria-expanded", String(n === A.key)), X;
  }
  function b(A) {
    const X = Kn(`rk-lp${A.playing ? " is-on" : ""}${n === A.key ? " is-out" : ""}`, "", () => C(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return X.append(at(A, "rk-lp-art")), X.setAttribute("aria-expanded", String(n === A.key)), X;
  }
  function C(A) {
    if (n === A) {
      n = null, _t(!0);
      return;
    }
    n = A, r = "front", o = !1, a = !0, d = c(), f = c(), _t(!0), requestAnimationFrame(() => {
      var X;
      return (X = e.querySelector(".rk-out")) == null ? void 0 : X.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function j(A, X) {
    const rt = Pt("div", `rk-rear ${X}`);
    rt.append(Pt("b", "rk-rear-t", A.title), Pt("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const M = Pt("ol", "rk-songs"), st = pT(A.songs.length);
    M.style.setProperty("--cols", String(st)), M.style.setProperty("--rows", String(Math.ceil(A.songs.length / st))), A.songs.forEach((Q, lt) => {
      const zt = Pt("li"), Vt = Kn("rk-song", "", () => t.play(A, Q.id), `Play ${Q.title}`);
      Vt.dataset.song = String(Q.id), Vt.append(Pt("span", "rk-n", Vd(lt + 1)), Pt("span", "rk-st", Q.title)), zt.append(Vt), M.append(zt);
    });
    const ot = Pt("div", "rk-rear-f"), Z = Pt("span", "rk-bars");
    Z.setAttribute("aria-hidden", "true");
    for (const Q of gT(A.id)) {
      const lt = Pt("i");
      lt.style.width = `${Q}px`, Z.append(lt);
    }
    return ot.append(Pt("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), Z), rt.append(M, ot), rt;
  }
  function U(A) {
    const X = Kn("rk-cdisc", "", () => t.play(A), `Play ${A.title}`), rt = W(Pt("span", "rk-cdisc-face"), t.art(A), A.id);
    return rt.append(Pt("b", "rk-cdisc-t", A.title), Pt("span", "rk-cdisc-b", A.by), Pt("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Pt("span", "rk-hub")), X.append(rt), X;
  }
  function nt(A) {
    const X = Pt("div", "rk-book"), rt = Pt("div", "rk-book-h");
    rt.append(Pt("b", "", A.title), Pt("span", "", A.by));
    const M = Pt("div", "rk-tiles");
    return M.style.setProperty("--cols", String(zy(A.songs.length))), M.style.setProperty("--rows", String(Math.ceil(A.songs.length / zy(A.songs.length)))), A.songs.forEach((st, ot) => {
      const Z = Kn("rk-tile", "", () => t.play(A, st.id), `Play ${st.title}`);
      Z.dataset.song = String(st.id);
      const Q = Pt("span", "rk-tile-art"), lt = t.songArt(st.id);
      lt ? W(Q, lt, A.id) : (W(Q, t.art(A), A.id), Q.append(Pt("span", "rk-tile-no", Vd(ot + 1)))), Q.append(Pt("span", "rk-tile-now", "▶ PLAYING")), Z.append(Q, Pt("span", "rk-tile-t", `${Vd(ot + 1)} · ${st.title}`)), M.append(Z);
    }), X.append(rt, M), X;
  }
  function J(A) {
    const X = Pt("div", "rk-stage rk-cdstage"), rt = Pt("div", "rk-zoom"), M = Pt("div", "rk-case"), st = Pt("div", "rk-face rk-tray");
    st.append(U(A));
    const ot = j(A, "rk-face rk-cd-rear"), Z = Pt("div", "rk-lid"), Q = Pt("div", "rk-face rk-lid-out");
    Q.append(at(A, "rk-front-art"), Pt("span", "rk-hinge")), A.copy && Q.append(Pt("span", "rk-sticker", `${A.copy} · CD`)), Q.addEventListener("click", () => T(A, "open"));
    const lt = Pt("div", "rk-face rk-lid-in");
    return lt.append(nt(A)), Z.append(Q, lt), M.append(st, ot, Z), rt.append(M), X.append(rt), k(X), y = { stage: X, zoom: rt, body: M, faces: { tray: st, rear: ot, lid: Z, out: Q, in: lt }, cd: !0 }, X;
  }
  function Ft(A) {
    const X = Pt("div", "rk-stage rk-lpstage"), rt = Pt("div", "rk-zoom"), M = Pt("div", "rk-lpwrap"), st = Pt("div", "rk-jacket"), ot = Kn("rk-rec", "", () => t.play(A), `Play ${A.title}`), Z = Pt("span", "rk-rec-spin");
    Z.append(W(Pt("span", "rk-rec-label"), t.art(A), A.id), Pt("span", "rk-rec-hole")), ot.append(Z);
    const Q = Pt("div", "rk-face rk-jk-front");
    Q.append(at(A, "rk-front-art")), A.copy && Q.append(Pt("span", "rk-sticker", `${A.copy} · Vinyl`)), Q.addEventListener("click", () => T(A, r === "out" ? "front" : "out"));
    const lt = j(A, "rk-face rk-jk-back");
    return st.append(ot, Q, lt), M.append(st), rt.append(M), X.append(rt), k(X), y = { stage: X, zoom: rt, body: st, faces: { front: Q, back: lt, rec: ot, wrap: M }, cd: !1 }, X;
  }
  function Ht(A) {
    const X = Pt("div", "rk-acts"), rt = A.format === "cd", M = [Kn("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(A))];
    A.playing && M.push(Kn("rk-btn", "Back to the radio", () => t.stop(A)));
    const st = Kn("rk-btn", r === "back" ? "Front" : "Turn over", () => T(A, r === "back" ? "front" : "back"));
    rt ? M.push(Kn("rk-btn", r === "open" ? "Close case" : "Open case", () => T(A, r === "open" ? "front" : "open")), st) : M.push(Kn("rk-btn", r === "out" ? "Record back in" : "Take record out", () => T(A, r === "out" ? "front" : "out")), st);
    const ot = Kn("rk-btn", "Put away", () => {
      n = null, t.archive(A, !0), _t(!0);
    });
    ot.disabled = t.busy(), M.push(ot), X.append(...M);
    const Z = [];
    if (rt && r === "open") {
      const Q = Pt("div", "rk-parts");
      Q.setAttribute("role", "group"), Q.setAttribute("aria-label", "What to look at");
      const lt = [["book", "Booklet"], ["disc", "Disc"], ...Vy() ? [["both", "Both"]] : []];
      for (const [zt, Vt] of lt) {
        const ce = Kn("rk-part", Vt, () => {
          s = zt, Rt(), _(A);
        });
        ce.setAttribute("aria-pressed", String(s === zt)), Q.append(ce);
      }
      Z.push(Q);
    }
    return Z.push(X, Pt("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom")), Z;
  }
  function Rt() {
    const A = ut();
    f.pitch = 0, f.zoom = 1, f.panX = 0, f.panY = 0, f.yaw = wT(f.yaw, r === "back"), f.lid = r === "open" ? 1 : 0, f.rec = r === "out" ? 0.78 : 0.3, f.shift = r === "open" && (A == null ? void 0 : A.format) === "cd" ? s === "book" ? 1 : s === "both" ? 0.5 : 0 : 0, H();
  }
  function T(A, X) {
    X === "open" && r !== "open" && (s = Vy() ? "both" : "book"), r = X, Rt(), _(A);
  }
  function _(A, X) {
    const rt = e.querySelector(".rk-out");
    if (!rt) return;
    rt.dataset.view = r, rt.dataset.part = s, rt.querySelectorAll(".rk-parts, .rk-acts, .rk-tip").forEach((st) => st.remove());
    const M = rt.querySelector(".rk-close");
    for (const st of Ht(A)) rt.insertBefore(st, M);
    jt();
  }
  function wt(A) {
    const X = Pt("div", `rk-out rk-${A.format}${a ? " is-enter" : ""}`);
    return a = !1, X.dataset.view = r, X.dataset.part = s, X.append(A.format === "cd" ? J(A) : Ft(A), ...Ht(A), Kn("rk-close", "✕", () => {
      n = null, _t(!0);
    }, "Put it back on the rack")), X;
  }
  function jt() {
    const A = t.now(), X = ut(), rt = !!(X != null && X.playing) && A.playing;
    e.querySelectorAll("[data-song]").forEach((M) => M.classList.toggle("is-now", !!(X != null && X.playing) && Number(M.dataset.song) === A.id)), e.querySelectorAll(".rk-cdisc, .rk-rec").forEach((M) => M.classList.toggle("is-spin", rt));
  }
  function $t(A) {
    const X = Pt("div", "rk-arc");
    if (!A.length)
      return X.append(Pt("p", "rk-mute", "Nothing put away.")), X;
    for (const rt of A) {
      const M = Pt("div", "rk-arc-row"), st = Pt("span", "rk-arc-t");
      st.append(Pt("b", "", rt.title), Pt("small", "", [rt.by, rt.format === "vinyl" ? "Vinyl" : "", rt.copy].filter(Boolean).join(" · "))), M.append(at(rt, "rk-arc-art"), st, Kn("rk-btn", "Back on the rack", () => t.archive(rt, !1))), rt.removable && M.append(Kn("rk-btn rk-rm", "Remove", () => t.remove(rt), `Remove ${rt.title} from your player`));
      for (const ot of M.querySelectorAll("button")) ot.disabled = t.busy();
      X.append(M);
    }
    return X.append(Pt("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), X;
  }
  function _t(A = !1) {
    const X = t.albums(), rt = n ? X.find((vt) => vt.key === n) : void 0, M = JSON.stringify([X.map((vt) => [vt.key, vt.archived, vt.playing, vt.copy, vt.format, !!t.art(vt)]), n, rt == null ? void 0 : rt.songs.map((vt) => !!t.songArt(vt.id)), o, t.note(), t.busy()]);
    if (!A && M === i) {
      jt();
      return;
    }
    i = M;
    const st = X.filter((vt) => !vt.archived), ot = X.filter((vt) => vt.archived);
    n && !st.some((vt) => vt.key === n) && (n = null), u && (cancelAnimationFrame(u), u = 0), y = null;
    const Z = [], Q = Pt("div", "rk-head");
    if (Q.append(Pt("h3", "rk-h", "Your albums")), ot.length || o) {
      const vt = Kn("rk-arc-btn", `Archived (${ot.length})`, () => {
        o = !o, n = null, _t(!0);
      });
      vt.setAttribute("aria-expanded", String(o)), Q.append(vt);
    }
    Z.push(Q);
    const lt = t.note();
    lt && Z.push(Pt("p", "rk-warn", lt)), o && Z.push($t(ot));
    const zt = st.filter((vt) => vt.format === "cd"), Vt = st.filter((vt) => vt.format === "vinyl");
    st.length || Z.push(Pt("p", "rk-mute", ot.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet."));
    const ce = (vt, pe, le, R) => {
      if (!pe.length) return;
      const D = Pt("div", `rk-shelf ${R}`);
      D.setAttribute("role", "list"), D.setAttribute("aria-label", vt);
      for (const Y of pe) {
        const it = le(Y);
        it.setAttribute("role", "listitem"), D.append(it);
      }
      Z.push(Pt("p", "rk-lab", `${vt} · ${pe.length.toLocaleString()}`), D);
      const K = pe.find((Y) => Y.key === n);
      K && Z.push(wt(K));
    };
    ce("CDs", zt, G, "rk-cds"), ce("Vinyl", Vt, b, "rk-crate");
    const St = [...e.querySelectorAll(".rk-shelf")].map((vt) => vt.scrollLeft);
    e.replaceChildren(...Z), [...e.querySelectorAll(".rk-shelf")].forEach((vt, pe) => {
      St[pe] && (vt.scrollLeft = St[pe]);
    }), y && (v(), JSON.stringify(d) !== JSON.stringify(f) && H()), jt();
  }
  function te() {
    return t.albums().length ? (_t(), e) : null;
  }
  return { render: te };
}
const bT = [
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
function xT(t) {
  for (const [e, n] of bT) if (n.test(t)) return e;
  return null;
}
const o2 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), i2 = (t) => /Android/.test(t);
function ST(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : o2(e) ? "x-safari-" + n.href : i2(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const vT = (t) => o2(t) ? "Safari" : i2(t) ? "Chrome" : "your browser", aa = "Xtrata Music player", kT = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function Gy(t, e = (n) => n) {
  var o, i, a;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: aa, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((c) => !!c))];
  for (const c of s) {
    const d = t.standIn === c && kT.has(t.step);
    r.push({
      action: "linked",
      main: c,
      label: `${aa} · ${e(c)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(c)}.`
    });
  }
  if ((a = t.gate) != null && a.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: aa, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: aa, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: aa, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: aa, detail: "Open on this device." });
    }
  return r;
}
const Xd = "xtrata.radio.novice", a2 = "xtrata.radio.novice.previewed.v1", Xy = 6 * 6e4;
function AT(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(Xd, r), n = r;
    else {
      if (r === "0")
        return e.set(Xd, null), { on: !1, preview: !1 };
      n = e.get(Xd);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const ET = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Ky = (t) => ET.test(t ?? ""), $T = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, IT = {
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
}, LT = (t, e) => IT[t] ?? e;
function CT(t, e) {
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
const TT = "Make your player once, with Face ID or your fingerprint, and the music starts.", BT = "Checking your player…", rh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function c2(t) {
  try {
    const e = JSON.parse(t.get(a2) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function _T(t, e) {
  const n = c2(t).filter((r) => r !== e);
  n.push(e), t.set(a2, JSON.stringify(n.slice(-50)));
}
function Kd(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...rh(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : rh();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > Xy ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > Xy ? { ...t, phase: "done" } : t;
  }
}
const Il = (t) => t.phase === "open" || t.phase === "playing";
function MT(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const NT = [100, 250, 500, 1e3], PT = (t, e = Yr) => BigInt(t) * In(e);
function HT(t, e = Yr, n = 0n) {
  const r = zs - t - n;
  return r > 0n ? Number(r / In(e)) : 0;
}
function UT(t, e = Yr, n = 0n) {
  const r = t === void 0 ? 0 : HT(t, e, n);
  return NT.map((s) => ({ plays: s, stx: PT(s, e), fits: t !== void 0 && s <= r }));
}
const OT = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, DT = (t) => OT[t.unit](t.amount), fn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Ul = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function FT(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Ul(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Ul(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Ul(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function jT(t) {
  let e = null, n = 0, r = "stx";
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
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const a = UT(i.balance, i.fee, i.incoming);
    s(a);
    const c = MT(i.switches);
    (y = c.find((v) => v.id === r)) != null && y.on || (r = "stx");
    const d = [], f = fn("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(fn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Ul(i.playsLeft, "play", "plays")} left.`));
    const u = FT(i.done);
    if (u && d.push(fn("p", "ppp-restock__done", u)), i.arriving)
      d.push(fn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(fn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((v) => v.fits))
      d.push(fn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = fn("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const H of a) {
        const O = fn("button", "ppp-restock__pack" + (H.plays === n ? " is-on" : ""));
        O.type = "button", O.disabled = !H.fits, O.setAttribute("aria-pressed", String(H.plays === n)), O.append(fn("b", "", H.plays.toLocaleString()), fn("span", "", "plays")), O.onclick = () => {
          n = H.plays, o();
        }, v.append(O);
      }
      d.push(v);
      const m = fn("div", "ppp-restock__ways");
      m.setAttribute("role", "group"), m.setAttribute("aria-label", "How to pay");
      for (const H of c) {
        const O = fn("button", "ppp-restock__way" + (H.id === r ? " is-on" : ""));
        O.type = "button", O.disabled = !H.on, O.setAttribute("aria-pressed", String(H.id === r)), O.append(fn("b", "", H.label), fn("span", "", H.on ? H.blurb : "Soon")), O.onclick = () => {
          r = H.id, o();
        }, m.append(O);
      }
      d.push(m);
      const $ = a.find((H) => H.plays === n);
      if ($ && r === "stx") {
        const H = fn("div", "ppp-restock__pay"), O = DT({ unit: "microSTX", amount: $.stx }), k = fn("p", "ppp-restock__amount");
        k.append("Send ", fn("b", "", O), " to your player:"), H.append(k, fn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const L = fn("div", "ppp-restock__row");
        L.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => es($.stx), "")), H.append(L), H.append(fn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(H);
      }
    }
    d.push(fn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const w = fn("button", "quiet ppp-connect__cancel", "Close");
    w.type = "button", w.onclick = () => e == null ? void 0 : e.close(), d.push(w), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = fn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = e;
      i.addEventListener("close", () => {
        i.remove(), e === i && (e = null);
      }), i.addEventListener("click", (a) => {
        a.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      e == null || e.close();
    }
  };
}
const ns = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), RT = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function zT(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: RT(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function VT(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = ns(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function GT(t, e, n = "", r = 60) {
  const s = ns(e).split(/\s+/).filter(Boolean), o = ns(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of t) {
    const c = ns(a.artist), d = ns(a.title), f = String(a.id);
    if (o && c !== o) continue;
    let u = 0, w = !0;
    for (const y of s) {
      const v = y.replace(/^#/, "");
      if (d.includes(y)) u += d.startsWith(y) ? 0 : 1;
      else if (/^\d+$/.test(v) && f === v) u += 0;
      else if (c.includes(y)) u += 2;
      else if (/^\d+$/.test(v) && f.startsWith(v)) u += 3;
      else {
        w = !1;
        break;
      }
    }
    w && i.push({ s: a, rank: u });
  }
  return i.sort((a, c) => a.rank - c.rank || a.s.id - c.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const Ar = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Yy = 12, XT = 14, qy = (t) => [...t.trim()].length <= XT;
function KT(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = Ar("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const c = Ar("div", "hint"), d = Ar("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), f = Ar("ol", "likesList find-list");
  c.setAttribute("role", "status");
  const u = Ar("div", "likesTools");
  u.append(a), e.artistsMount ? (t.replaceChildren(u, c, f), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, c, d, f), a.oninput = () => {
    s = a.value, y();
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
    if (a.disabled = v, v) {
      if (c.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", e.leaveAlbum) {
        const L = Ar("button", "find-back", "Back to My player");
        L.type = "button", L.onclick = () => e.leaveAlbum(), c.append(" ", L);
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
      const L = Ar("button", "", "Try again");
      L.type = "button", L.onclick = () => {
        r = "idle", w();
      }, c.append(L), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const m = VT(n), $ = (L, B, W, at = "", ut = "") => {
      const G = Ar("button", "find-chip" + (ut ? " " + ut : "") + (B ? " is-on" : ""), L);
      return G.type = "button", G.setAttribute("aria-pressed", String(B)), at && (G.title = at), G.onclick = W, G;
    }, H = (L, B, W = "") => $(B, ns(L.name) === ns(o), () => {
      var at;
      o = ns(L.name) === ns(o) ? "" : L.name, y(), o && e.artistsMount && ((at = t.scrollIntoView) == null || at.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${L.name}’s ${L.songs === 1 ? "song" : `${L.songs} songs`}`, W);
    if (e.grid) {
      const L = m.filter((at) => qy(at.name)), B = m.filter((at) => !qy(at.name)), W = i ? B : B.filter((at) => ns(at.name) === ns(o));
      d.replaceChildren(
        ...L.map((at) => H(at, at.name)),
        ...B.length ? [$(i ? "Fewer artists" : `${B.length} more ${B.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, y();
        }, "", "find-more")] : [],
        ...W.map((at) => H(at, `${at.name} · ${at.songs}`, "find-chip--long"))
      );
    } else {
      const L = i ? m : m.slice(0, Yy);
      d.replaceChildren(
        ...L.map((B) => H(B, `${B.name} · ${B.songs}`)),
        ...m.length > Yy ? [$(i ? "Fewer artists" : `All ${m.length} artists`, !1, () => {
          i = !i, y();
        })] : []
      );
    }
    const O = GT(n, s, o), k = e.current();
    f.replaceChildren(...O.songs.map((L) => {
      var at, ut;
      const B = Ar("li", "lrow" + (L.id === k ? " now" : "")), W = Ar("button", "lt", L.title);
      if (W.type = "button", W.title = `Play “${L.title}”${L.artist ? ` by ${L.artist}` : ""}`, W.onclick = () => e.play(L.id), (at = e.explicit) != null && at.call(e, L.id)) {
        const G = Ar("span", "exp", "E");
        G.title = "Explicit lyrics: only plays when you choose it", W.append(" ", G);
      }
      if ((ut = e.liked) != null && ut.call(e, L.id)) {
        const G = Ar("span", "find-liked", "♥");
        G.title = "You like this song", G.setAttribute("role", "img"), G.setAttribute("aria-label", "Liked"), B.append(W, G);
      } else B.append(W);
      return B.append(Ar("span", "find-by", `${L.artist ? L.artist + " · " : ""}#${L.id}`)), B;
    })), c.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${m.length.toLocaleString()} artists. Search, or pick an artist.` : O.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : O.total > O.songs.length ? `Showing ${O.songs.length} of ${O.total.toLocaleString()}. Type more to narrow it down.` : `${O.total} ${O.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: w, refresh: y };
}
function YT(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const Wy = (t, e, n) => R1(V1(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), qT = 317, WT = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, ZT = 15 * 6e4, JT = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function Yd(t, e) {
  return t.standalone ? null : e ? "prompt" : JT(t) ? "ios" : null;
}
const pa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function QT(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function t7(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Er = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, e7 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function n7(t, e, n = "safari") {
  const r = t7(n), s = Er("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", pa.title);
  const o = Er("div", "a2hs-card"), i = Er("div", "a2hs-head"), a = Er("img", "a2hs-icon");
  a.src = t, a.alt = "";
  const c = Er("div");
  c.append(Er("h2", "", pa.title), Er("p", "", pa.body)), i.append(a, c);
  const d = Er("ol", "a2hs-steps");
  r.steps.forEach((w, y) => {
    const v = Er("li");
    v.append(Er("i", "", String(y + 1)), Er("span", "", w)), d.append(v);
  });
  const f = Er("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(e7(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Er("button", "a2hs-close", pa.close);
  return u.type = "button", u.onclick = e, o.append(i, d, u), s.append(o, f), s.onclick = (w) => {
    w.target === s && e();
  }, s;
}
function r7(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : Yd(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", pa.label), t.button.title = pa.label, t.button.onclick = () => {
    var a;
    const i = Yd(t.env(), !!e);
    if (i === "prompt" && e) {
      const c = e;
      e = null;
      try {
        c.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = n7(t.icon, s, QT(t.env().userAgent)), t.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Yd(t.env(), !!e) };
}
const Zy = document.getElementById("ppp");
Zy && s7(Zy);
function s7(t) {
  var $p;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = F2(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const a = async (l, p) => {
    const g = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), h = await g.json().catch(() => ({}));
    if (!g.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${g.status}).`);
    return h;
  }, c = uL({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => a("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await a("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var g;
      const p = (await a("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((g = p == null ? void 0 : p.find((h) => h.listening === l)) == null ? void 0 : g.main) ?? null;
    },
    saveLink: async (l) => {
      await a("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((ht, It) => {
        i.addEventListener("load", () => ht(), { once: !0 }), setTimeout(() => It(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const g = new B2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), F = (ht, It) => h.has(ht) ? g.request(ht, It) : Promise.race([
        g.request(ht, It),
        new Promise((At, oe) => setTimeout(() => oe(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await F("listening.status"), { request: F };
    },
    chain: {
      verify: CI,
      balance: BI,
      account: TI,
      owner: _I,
      broadcast: MI,
      transaction: NI,
      confirmedNonce: async (l) => {
        const p = await Ko(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => kd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, g) => new Promise((h, F) => ny({
      recipient: p,
      amount: g.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new qd(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ht) => h(ht.txId || ""),
      onCancel: () => F(new Error("Deposit cancelled. Nothing was sent.")),
      onError: F
    })),
    validate: PI,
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
    changed: () => Ae(c.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, g;
      return v.funder(l, () => eL(l, Ko), !!((g = (p = c.snapshot().gate) == null ? void 0 : p.gifts) != null && g.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await a("/radio/gift/for?wallet=" + encodeURIComponent(l)), g = p == null ? void 0 : p.gift;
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
      const g = await a("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (g == null ? void 0 : g.record) != "string" || typeof (g == null ? void 0 : g.signature) != "string" || !Number.isSafeInteger(g == null ? void 0 : g.cls) || !Number.isSafeInteger(g == null ? void 0 : g.number) || !Number.isSafeInteger(g == null ? void 0 : g.plays)) throw new Error("Unreadable award note.");
      return { cls: g.cls, number: g.number, plays: g.plays, record: g.record, signature: g.signature, name: typeof g.name == "string" ? g.name : null };
    },
    history: (l, p) => sL(l, (g) => Ko(g), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const g = await a("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), h = Array.isArray(g == null ? void 0 : g.rows) ? g.rows.find((F) => (F == null ? void 0 : F.id) === p) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((F) => typeof F == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => ds(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, g, h, F, ht) => new Promise((It, At) => ny({
    recipient: h,
    amount: F.toString(),
    memo: ht,
    stxAddress: g,
    network: new qd(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (oe) => It(oe.txId || ""),
    onCancel: () => At(new Error(p)),
    onError: At
  })), f = (l) => v.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void c.create({ quick: !0, another: !0 }) : null, u = (l) => f(l) && l.canForget ? () => {
    w.start(l), Ae(c.snapshot());
  } : null, w = sT({
    json: a,
    unlock: () => void c.unlock(),
    returnAll: () => void c.returnFunds("all"),
    forget: () => c.forget(),
    backup: () => void c.backup(),
    keepBoth: (l) => f(l),
    who: (l) => Ce(l),
    changed: () => Ae(c.snapshot()),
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
  }), y = () => ({ quick: !!v.incomingStarter(), ...w.claiming() ? { another: !0 } : {} }), v = yC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, g, h) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, g, h),
    sign: (l, p) => kd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => c.giftSent(l, p),
    claiming: (l) => c.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = c.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => f(l),
    replaceOld: (l) => u(l),
    album: { bind: (l) => c.bindAlbum(l), arrived: async (l, p, g, h) => {
      L.invalidate(), await c.albumArriving(l, p, g, h);
    } },
    who: (l) => Ce(l),
    changed: () => Ae(c.snapshot()),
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
  }), m = (l) => {
    Promise.resolve(c.openAlbum(l)).then(() => {
      if (!ei()) return;
      const p = c.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let $;
  const H = (l) => {
    l !== $ && ($ = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, O = document.getElementById("mastersBox"), k = O ? fT(O, {
    json: a,
    now: Date.now,
    changed: () => Ae(c.snapshot()),
    signEdition: (l, p, g) => c.signEdition(l, p, g),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, g;
      (g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, L = $C({
    json: a,
    open: m,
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
    changed: () => Ae(c.snapshot()),
    archived: (l) => j.isArchived(l)
  }), B = {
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
  }, W = AT(location.search, B);
  W.on && (document.documentElement.dataset.novice = W.preview ? "preview" : "1");
  const at = (l) => W.on && l.solo, ut = W.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), G = ut ? document.getElementById("album") : null, b = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void c.topUpAlbum(l),
    openPlayer: () => void c.openAlbum(0)
  }, C = G ? Py(G, b) : null, j = rT({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => kd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => c.signShelf(l, p),
    pay: (l, p, g, h) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, g, h),
    copies: (l, p) => {
      var g;
      return v.copies(l, p, ((g = c.snapshot().gate) == null ? void 0 : g.radioUrl) ?? null);
    },
    player: () => {
      const l = c.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => _e(l, !0),
    who: (l) => Ce(l),
    art: { song: (l, p) => p && Ro(String(l)) || Md(String(l)), cover: (l) => lc(l) },
    audition: GC({
      changed: () => Ae(c.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => Ae(c.snapshot()),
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
  }), U = G ? WC(G) : null, nt = "xtrata.radio.award.later.v1";
  let J = "ready", Ft = !1, Ht = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(nt) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), Rt = !1;
  const T = "xtrata.radio.tier.v1";
  let _ = (() => {
    const l = B.get(T);
    return Sl(l) ? pi(l) : null;
  })();
  const wt = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function jt(l) {
    var F;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ht = null;
      try {
        ht = l.gift && !l.gift.player && l.gift.drop === "players" ? lC(BigInt(l.gift.amount)) : null;
      } catch {
        ht = null;
      }
      ((F = l.award) == null ? void 0 : F.state) === "claimed" && l.award.holds === !1 && (ht = null), ((ht == null ? void 0 : ht.id) ?? null) !== ((_ == null ? void 0 : _.id) ?? null) && (_ = ht, B.set(T, ht ? ht.id : null));
    }
    const p = document.documentElement;
    _ ? p.dataset.tier = _.id : delete p.dataset.tier;
    const g = document.querySelector("#ppp .ppp-head h3");
    if (!g) return;
    let h = g.querySelector(".ppp-tier");
    if (!_) {
      h == null || h.remove();
      return;
    }
    h || (h = P("span", "", "ppp-tier"), g.append(h)), h.dataset.tier = _.id, h.textContent = `${_.mark} ${_.name.toUpperCase()} PLAYER`, h.title = `A ${_.name} player from the Xtrata Music giveaway`;
  }
  const $t = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), _t = document.getElementById("a2hs");
  _t && r7({
    button: _t,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: $t })
  });
  let te = W.on ? qT : null, A = !1, X = 0, rt = "";
  W.on && a("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : WT(l == null ? void 0 : l.song) ? l.song : te;
    p !== te && !A && (te = p, Ae(c.snapshot()));
  }).catch(() => {
  });
  const M = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), st = (l) => {
    var h, F, ht;
    if (!A || te === null) return !1;
    if (Date.now() - X > ZT || l.step === "ready")
      return l.step !== "ready" && (A = !1), !1;
    const p = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), g = Number((ht = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ht.tokenId);
    return Date.now() - X < 2e4 && !Number.isSafeInteger(g) ? !0 : g !== te ? (A = !1, !1) : !0;
  };
  function ot() {
    const l = window.XtrataRadio;
    if (!(te === null || !(l != null && l.playToken))) {
      A = !0, X = Date.now(), c.holdFirstPlay(), Ae(c.snapshot());
      try {
        l.playToken(te);
      } catch {
        A = !1;
      }
    }
  }
  const Z = () => {
    var h, F;
    if (!A || te === null) return null;
    const l = (F = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : F.call(h), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === te ? l.nowPlaying : null, g = Vu.get(te);
    return { title: (p == null ? void 0 : p.title) || (g == null ? void 0 : g.title) || "", artist: (p == null ? void 0 : p.artist) || (g == null ? void 0 : g.artist) || "", art: `/radio/artwork?id=${te}`, playing: !!(l != null && l.playing) };
  }, Q = W.on && G ? PC(G) : null, lt = Date.now();
  let zt = !1, Vt = null, ce = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const St = () => {
    ce = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    Ae(c.snapshot());
  }, vt = (l, p) => {
    var ht;
    if (!Q || p || ce) return null;
    if (!l.gate || l.step === "loading" || (zt = !0), !zt) return Date.now() - lt < 1e4 ? "checking" : null;
    if (!at(l) || w.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return v.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((ht = l.gift) != null && ht.player), F = h && !l.entries.some((It) => It.kind === "play");
    return l.step === "fund" && F ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (Vt === "landed" || Vt === "arriving" && (F || A)) ? "landed" : l.step === "loading" && Vt !== "checking" ? Vt : null;
  };
  let pe = !1;
  const le = (() => {
    try {
      return YT(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function R(l, p, g = [], h) {
    if (!Q) return;
    const F = h !== void 0 ? h : vt(l, p);
    if (Vt = F, delete document.documentElement.dataset.noviceBoot, !F) {
      Q.render(null, p);
      return;
    }
    const ht = [...g];
    F === "arriving" && l.arrival && ht.push(Ze(l.arrival)), l.step === "unsupported" ? ht.push(P("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ht.push(P("p", l.error, "ppp-warn"));
    const It = F === "gift" ? v.incomingStarter() : null;
    It && (te === null || le) && !pe && l.step === "intro" && !l.busy && !l.armed && !l.error && !Ms && (pe = !0, c.create({ quick: !0, ...w.claiming() ? { another: !0 } : {} })), Q.render({
      mode: F,
      status: ht,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !Ms,
      plays: It ? It.plays : F === "landed" ? l.playsLeft : null,
      from: (It == null ? void 0 : It.from) ?? null,
      tier: _,
      mystery: wt,
      spot: M,
      installed: $t,
      intro: It && te !== null && !le && l.step === "intro" ? { ready: !0 } : null,
      now: Z(),
      albums: F === "landed" ? $e.map((At) => ({ title: At.title, by: At.subtitle, cover: lc(At.cover), run: () => {
        St(), _e(At, !0);
      } })) : [],
      claimNew: F === "back" ? f(l) : null,
      replaceOld: F === "back" ? u(l) : null,
      start: () => {
        It && te !== null && !le && ot(), c.create(y());
      },
      unlock: () => void c.unlock(),
      returning: () => void c.unlock(!0),
      restock: () => Y(),
      full: () => {
        var Fe, Tt, Ot;
        const At = window.XtrataRadio, oe = F === "landed" && !((Tt = (Fe = At == null ? void 0 : At.getState) == null ? void 0 : Fe.call(At)) != null && Tt.playing);
        A = !1, St(), oe && ((Ot = At == null ? void 0 : At.playPause) == null || Ot.call(At));
      }
    });
  }
  Q && setTimeout(() => {
    zt || Ae(c.snapshot());
  }, 10100), Cc(() => {
    (Q != null && Q.showing() || document.documentElement.dataset.asking || j.wantsArt()) && Ae(c.snapshot());
  });
  const K = jT({
    input: () => {
      var F, ht, It, At;
      const l = c.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (F = l.likeFunds) == null ? void 0 : F.balance };
      if (!p.address) return null;
      const g = l.slot === 0 ? l.entries : [], h = g.filter((oe) => oe.kind === "play" && oe.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : on(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ht = l.gate) == null ? void 0 : ht.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((It = l.gate) == null ? void 0 : It.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((oe) => oe.recipient)).size, likes: g.filter((oe) => oe.kind === "like" && oe.status === "confirmed" && oe.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((At = l.likeFunds) != null && At.pending)
      };
    },
    copyButton: (l, p, g, h) => Cr(l, p, g, h, () => {
      Ae(c.snapshot());
    })
  }), Y = () => {
    if (!c.snapshot().unproven) {
      K.open();
      return;
    }
    c.prove().then((l) => {
      l && K.open();
    });
  }, it = document.getElementById("albumList"), ee = it ? Py(it, b, { list: !0 }) : null, Gt = "xtrata.radio.album.last.v1", ue = () => {
    try {
      const l = JSON.parse(localStorage.getItem(Gt) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Xe = "";
  const re = (l) => {
    const p = JSON.stringify(l);
    if (p !== Xe) {
      Xe = p;
      try {
        localStorage.setItem(Gt, p);
      } catch {
      }
    }
  };
  let Ct = null;
  window.XtrataRadioLikeHandler = (l) => {
    var g;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (g = c.snapshot().likeFunds) != null && g.album && (Te = !0), Wr();
    const p = fs(l.song, { title: l.title, artist: l.artist });
    return c.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let He;
  window.XtrataRadioListeningIdentity = () => {
    const l = c.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const rn = (l) => {
    var g, h;
    const p = window.XtrataRadioListeningIdentity();
    p !== He && (He = p, (h = (g = window.XtrataRadio) == null ? void 0 : g.refreshLikes) == null || h.call(g));
  };
  let $e = [], Rn = 0, Wn = !1, ze = null;
  const We = (l) => {
    var p, g;
    Wn || !((g = (p = l.gate) == null ? void 0 : p.gifts) != null && g.enabled) || Date.now() - Rn < 6e4 || (Rn = Date.now(), a("/radio/gift/featured").then((h) => {
      $e = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((F) => F && typeof F.id == "string" && typeof F.title == "string" && Array.isArray(F.tracks) && F.tracks.length > 0).slice(0, 6), Wn = !0, $e.length && Ae(c.snapshot());
    }).catch(() => {
    }));
  }, Ln = (l) => {
    var p;
    return ze && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? ze : null;
  }, _e = (l, p = !1) => {
    var h, F;
    ze = l, Ae(c.snapshot());
    const g = l && p ? Kr(l)[0] : null;
    g && ((F = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || F.call(h, g.id));
  }, sn = /* @__PURE__ */ new Map(), Bs = () => {
    var ht, It, At, oe, Fe;
    const l = c.snapshot(), p = [], g = /* @__PURE__ */ new Set(), h = (Tt) => Kr(Tt).map((Ot) => ({ id: Ot.id, title: Ot.title }));
    sn.clear();
    const F = l.slot === 0 && !((ht = l.gift) != null && ht.player);
    for (const Tt of $e)
      g.add(Tt.id), sn.set(Tt.id, Tt), p.push({ key: "f:" + Tt.id, id: Tt.id, title: Tt.title, by: Tt.subtitle, format: "cd", songs: h(Tt), removable: !1, archived: j.isArchived(Tt.id), playing: F && (ze == null ? void 0 : ze.id) === Tt.id });
    for (const Tt of j.all()) {
      if (g.has(Tt.id)) continue;
      g.add(Tt.id), sn.set(Tt.id, Tt);
      const Ot = (At = (It = Tt.edition) == null ? void 0 : It.content) == null ? void 0 : At.size;
      p.push({
        key: "r:" + Tt.id,
        id: Tt.id,
        title: Tt.title,
        by: Tt.subtitle || Ce(Tt.artist),
        format: ((Fe = (oe = Tt.edition) == null ? void 0 : oe.content) == null ? void 0 : Fe.format) === "vinyl" ? "vinyl" : "cd",
        songs: h(Tt),
        ...Tt.copy ? { copy: Ot ? `No. ${Tt.copy} of ${Ot.toLocaleString()}` : `No. ${Tt.copy}` } : {},
        removable: !0,
        archived: j.isArchived(Tt.id),
        playing: F && (ze == null ? void 0 : ze.id) === Tt.id
      });
    }
    for (const Tt of L.all()) {
      const Ot = Tt.player;
      Ot && (sn.set("s:" + Tt.slot, Ot), p.push({ key: "s:" + Tt.slot, id: Ot.id, title: Ot.title, by: Ot.subtitle, format: "cd", songs: h(Ot), removable: !1, archived: j.isArchived(Ot.id), playing: l.slot === Tt.slot }));
    }
    return p;
  }, qr = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), I = (l) => {
    var p, g;
    l && ((g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l));
  }, z = mT({
    albums: Bs,
    songArt: (l) => Ro(String(l)) || Md(String(l)) || "",
    now: () => {
      var g, h, F;
      const l = (h = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : h.call(g), p = Number((F = l == null ? void 0 : l.nowPlaying) == null ? void 0 : F.tokenId);
      return { id: Number.isSafeInteger(p) ? p : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var h;
      const p = sn.get(l.key.startsWith("s:") ? l.key : l.id), g = p ? (h = Kr(p)[0]) == null ? void 0 : h.id : void 0;
      return (p == null ? void 0 : p.cover) != null && lc(p.cover) || ((p == null ? void 0 : p.cover) != null ? Ro(String(p.cover)) : "") || (g ? Ro(String(g)) : "");
    },
    play: (l, p) => {
      const g = c.snapshot();
      if (l.key.startsWith("s:")) {
        const ht = Number(l.key.slice(2));
        if (g.slot === ht) {
          I(p), qr();
          return;
        }
        Promise.resolve(c.openAlbum(ht)).then(() => {
          const It = c.snapshot();
          if (It.slot !== ht || It.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => I(p), 300), qr();
        });
        return;
      }
      const h = sn.get(l.id);
      if (!h) return;
      const F = () => {
        if (l.playing && !p) {
          qr();
          return;
        }
        _e(h, !p), I(p), qr();
      };
      g.slot > 0 ? Promise.resolve(c.openAlbum(0)).then(() => {
        c.snapshot().slot === 0 && F();
      }) : F();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? c.openAlbum(0) : _e(null);
    },
    archive: (l, p) => void j.putAway(l.id, p),
    remove: (l) => void j.removeAlbum(l.id),
    note: () => j.note(),
    busy: () => j.busy()
  });
  let q = rh(), V = null;
  const dt = (l) => {
    const p = W.preview && !Ms && l.step === "intro" ? v.incomingAlbum() : null;
    return p ? (q = Kd(q, { kind: "offer", album: p.player.id, already: c2(B).includes(p.player.id) }), Il(q) ? p.player : null) : (q = Kd(q, { kind: "withdraw" }), null);
  }, yt = (l) => {
    const p = q.phase;
    q = Kd(q, l), q.phase !== p && (q.album && (q.phase === "playing" || q.phase === "done") && _T(B, q.album), Ae(c.snapshot()));
  };
  setInterval(() => {
    q.phase === "playing" && yt({ kind: "tick", at: Date.now() });
  }, 5e3);
  let qt = "", Dt, ne = !1, Ue = !1, de;
  const Ie = (l, p) => {
    var io, Hs, Yi, yr, Ya, ao, Jt, je, Ke, Qn;
    const g = window.XtrataRadio;
    if (!(g != null && g.setGiftPlayer) || !(g != null && g.setGiftStop)) return;
    const h = p.depositPending && l.step === "fund" && ((io = l.giftStop) == null ? void 0 : io.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, F = V, ht = st(l), It = h ? at(l) ? LT(h.reason, h.text) : h.text : null, At = F || ht ? null : It ?? (e && (!((Hs = l.gate) != null && Hs.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), oe = l.slot === 0 && !((Yi = l.gift) != null && Yi.player) && !l.entries.some((co) => co.kind === "play"), Fe = !!Q && !ce && at(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && oe), Tt = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Fe, Ot = !!At && !Tt, Ve = Ot ? null : At;
    Ot !== de && ((yr = g.setSample) == null || yr.call(g, Ot), de = Ot), Ve && Ve !== Dt && (g.setGiftStop(Ve), Dt = Ve);
    const Kt = l.step === "off" || l.step === "elsewhere" ? null : ((Ya = l.gift) == null ? void 0 : Ya.player) ?? F ?? Ln(l) ?? null, Oe = Kt ? Kt.id + ":" + Kt.cover + ":" + Kt.tracks.map((co) => co.id).join(",") : "";
    Oe !== qt && (g.setGiftPlayer(Kt ? { id: Kt.id, title: Kt.title, subtitle: Kt.subtitle, tracks: Kr(Kt).map((co) => co.id), hidden: ((ao = aC(Kt)) == null ? void 0 : ao.id) ?? null, cover: Kt.cover } : null), qt = Oe), Ve !== Dt && (g.setGiftStop(Ve), Dt = Ve);
    const se = !ht && (h == null ? void 0 : h.reason) === "arriving";
    se !== Ue && ((Jt = g.setGiftWait) == null || Jt.call(g, se), Ue = se);
    const Tn = !!Kt && (!!F || !!((je = l.albumLock) != null && je.locked));
    Tn !== ne && ((Ke = g.setGiftLock) == null || Ke.call(g, Tn), ne = Tn), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((Qn = g.forgetWallets) == null || Qn.call(g));
  };
  let Te = !1;
  const Le = /* @__PURE__ */ new Map(), vn = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let g = Le.get(l.listening);
    return g === void 0 && (g = Date.now(), Le.set(l.listening, g)), Date.now() - g < lu ? g : null;
  }, yn = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && Le.has(l.listening), un = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", on = (l) => {
    const p = c.snapshot().playCost || 350n;
    return l > hn ? Number((l - hn) / p) : 0;
  }, ls = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), Mn = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Hr = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, P = (l, p = "", g = "") => {
    const h = document.createElement(l);
    return p && (h.textContent = p), g && (h.className = g), h;
  }, kt = (l, p, g = "") => {
    const h = P("button", l, g);
    return h.type = "button", h.onclick = p, h;
  }, fe = (l, p) => {
    const g = P("a", l);
    return g.href = p, g.target = "_blank", g.rel = "noopener", g;
  }, Ws = 6, Zo = 20;
  let _s = !1, Ur = !1;
  const ir = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Cc(() => {
    Ur && Ae(c.snapshot());
  });
  let Zn = null, us = location.hash === "#give";
  us && history.replaceState(null, "", location.pathname + location.search);
  let vr = !1;
  const Ra = KL((l) => XL({ address: l, network: "mainnet" }), () => Ae(c.snapshot())), ds = (l) => Ra.get(l), Ms = xT(navigator.userAgent), za = (l, p) => {
    const g = navigator.userAgent, h = vT(g), F = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ht = [P("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${W.on ? "player" : "listening wallet"}${p ? W.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], It = P("div", "", "ppp-open-row"), At = ST(F, g);
    if (At) {
      const oe = P("a", `Open in ${h}`, "primary ppp-open-in");
      oe.href = At, oe.dataset.homeAction = "radio:open-in-browser", It.append(oe);
    }
    return It.append(Cr("copy-page-link", "Copy link", () => F, At ? "" : "primary", () => Ae(c.snapshot()))), ht.push(It, P("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), ht;
  }, Ce = (l) => ds(l) ?? un(l), pr = (l) => l.slice(0, 2).map(Ce).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), zi = /* @__PURE__ */ new Map();
  let Zs = !1;
  const Js = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), Wr = () => {
    Zs || (Zs = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const g = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(g) && zi.set(g, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      Ae(c.snapshot());
    }).catch(() => {
      Zs = !1;
    }));
  }, fs = (l, p) => {
    const g = zi.get(l), h = xy(l, [g == null ? void 0 : g.title, p == null ? void 0 : p.title].find((ht) => !Js(ht)) || ""), F = my(l, (g == null ? void 0 : g.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: h, artist: F };
  }, Or = (l) => {
    const { title: p, artist: g } = fs(l.song, l);
    return p ? `“${p}”${g ? ` — ${g}` : ""}` : `Song #${l.song}${g ? ` — ${g}` : ""}`;
  }, Qs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Vi = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Jo(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function gr(l, p, g = "", h) {
    const F = P("dt", l), ht = P("dd", p, g);
    return h && ht.append(" ", h), [F, ht];
  }
  const zn = document.getElementById("ppp-top"), to = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, Dr = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, Ns = () => {
    var p, g;
    const l = c.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      Dr();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && c.unlock(), l.step === "ready" && ((g = l.giftStop) == null ? void 0 : g.reason) === "off" && !l.busy && c.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Y();
      return;
    }
    to();
  };
  zn && (zn.onclick = Ns);
  const Fr = (l, p, g, h = "") => l.standIn && !l.mainConnected ? kt(`Connect ${Ce(l.standIn)} to add STX`, Dr, h) : kt(p, g, h), Ps = (l) => {
    c.useLinked(l).then(() => to());
  };
  let Jn = null;
  const dn = () => {
    const l = Gy(c.snapshot(), Ce);
    return l.length ? Jn || (Jn = new Promise((p) => {
      var Tt;
      const g = P("dialog", "", "ppp-connect");
      g.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const F = (Ot) => {
        h = Ot, g.close();
      };
      g.addEventListener("close", () => {
        g.remove(), Jn = null, p(h);
      }), g.addEventListener("click", (Ot) => {
        Ot.target === g && F(null);
      });
      const ht = (Ot, Ve, Kt, Oe, se = !1) => {
        const Tn = P("button", "", "ppp-connect__opt " + Kt);
        return Tn.type = "button", Tn.disabled = se, Tn.onclick = Oe, Tn.append(P("b", Ot), P("span", Ve)), Tn;
      }, It = P("h2", "Connect to Xtrata Music", "ppp-connect__title");
      It.id = "ppp-connect-title";
      const At = l.map((Ot) => ht(Ot.label, Ot.detail, "is-music", () => {
        if (F("music"), Ot.action === "linked" && Ot.main) {
          Ps(Ot.main);
          return;
        }
        const Ve = Gy(c.snapshot(), Ce).find((Kt) => Kt.action !== "linked");
        (Ve == null ? void 0 : Ve.action) === "create" ? c.create() : (Ve == null ? void 0 : Ve.action) === "unlock" && c.unlock(), to();
      }, !!Ot.disabled)), oe = ht("Xverse or Leather", "If you already use one.", "is-stacks", () => F("stacks")), Fe = kt("Cancel", () => F(null), "quiet ppp-connect__cancel");
      g.append(It, ...At, oe, Fe), document.body.appendChild(g), g.showModal(), (Tt = At.find((Ot) => !Ot.disabled)) == null || Tt.focus();
    }), Jn) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = dn;
  const Nn = document.getElementById("playerId");
  let eo = 0, Zr = "";
  Nn && (Nn.onclick = async () => {
    const l = Nn.dataset.address;
    if (!l) return;
    const p = await t2(l);
    eo = Date.now(), Nn.classList.toggle("is-copied", p), Nn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - eo >= 1400 && (Nn.classList.remove("is-copied"), Zr = "", Qo(c.snapshot()));
    }, 1500);
  });
  function Qo(l) {
    if (!Nn) return;
    const p = Dy(l);
    if (Nn.hidden = !p, !p) {
      delete Nn.dataset.address, Zr = "";
      return;
    }
    if (Date.now() - eo < 1400) return;
    const g = ds(p), h = g ? iT(g) : oT(p);
    if (h + p === Zr) return;
    Zr = h + p, Nn.dataset.address = p, Nn.classList.toggle("is-name", !!g), Nn.querySelector(".who-t").textContent = h;
    const F = `Your player${g ? ` · ${g}` : ""} · ${p}. Tap to copy the address.`;
    Nn.title = F, Nn.setAttribute("aria-label", F);
  }
  function Va(l) {
    if (Qo(l), !zn) return;
    const p = (F, ht, It) => {
      zn.hidden = !1, zn.className = "ppp-top" + (ht ? " is-" + ht : ""), zn.replaceChildren(P("span", "", "dot"), document.createTextNode(F)), zn.title = It;
    }, g = (F) => {
      p("", "on", "Every play counts for the song’s owner");
      const ht = P("span");
      ht.append(`${F.toLocaleString()} plays`, P("span", " left", "ppp-top-left")), zn.append(ht);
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
        return p(`Connect ${Ce(l.linked)}`, "warn", `This device's listening wallet belongs to ${Ce(l.linked)}. Connect that wallet to pay artists or like songs.`);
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
        return l.payingOn && h > 0 && !l.giftStop ? g(h) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Cn = document.getElementById("pppNudge"), Vn = document.getElementById("onair");
  ($p = Cn == null ? void 0 : Cn.querySelector("button")) == null || $p.addEventListener("click", () => Ns());
  const Ga = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, no = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, ti = document.getElementById("claimCard");
  let ro = !1, Jr = 0, Gi = 0;
  function S(l) {
    if (!ti) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !ro && (ro = !0, a("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (Jr = h.free, Gi = h.total, S(c.snapshot()));
    }).catch(() => {
    })), ti.hidden = !(p && Jr > 0);
    const g = ti.querySelector(".claim-n");
    g && Jr > 0 && (g.textContent = `${Jr.toLocaleString()} of ${Gi.toLocaleString()} left`);
  }
  const E = document.getElementById("youStatus");
  function tt(l) {
    if (!E || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, g = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    E.dataset.on = g ? "1" : "0";
    const F = E.querySelector("b"), ht = E.querySelector(".you-status__t > span");
    !F || !ht || (F.textContent = g ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", ht.textContent = g ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function pt(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, g = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, F = l.step === "elsewhere" && !e, ht = g || h || F ? "" : Ga[l.step] ?? "", It = g ? "on" : F ? "free" : ht ? "off" : "";
    It ? document.documentElement.dataset.ppp = It : delete document.documentElement.dataset.ppp, Vn && (Vn.hidden = !It || It === "free", Vn.querySelector(".onair-sub").textContent = g ? `${p.toLocaleString()} plays left` : "Plays off"), Cn && (Cn.hidden = It !== "off" && It !== "free", Cn.classList.toggle("is-free", It === "free"), It === "free" ? (Cn.querySelector(".nudge-t").textContent = "You’re on the free player", Cn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Cn.querySelector("button").textContent = "Get a player") : It === "off" && (Cn.querySelector(".nudge-t").textContent = ht, Cn.querySelector(".nudge-s").textContent = at(l) && l.step === "intro" ? TT : "Until then you hear the first 30 seconds of each song.", Cn.querySelector("button").textContent = no[l.step] ?? "Start"));
  }
  let Yt = "";
  function ct(l) {
    const p = P("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(P("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(P("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const g = P("input");
    g.type = "text", g.placeholder = "SP… address to send returns to", g.autocomplete = "off", g.spellcheck = !1, g.setAttribute("aria-label", "Address to return funds to"), g.value = Yt, g.oninput = () => {
      Yt = g.value;
    };
    const h = kt(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      c.setReturnAddress(g.value), Yt = "";
    }, "tiny");
    return p.append(g, " ", h), l.returnToKind === "chosen" && p.append(" ", kt("Back to the funder", () => c.clearReturnAddress(), "tiny")), p;
  }
  const Xt = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function Ut() {
    const l = P("p", Xt + " ", "ppp-mute");
    return l.append(fe("Xverse", "https://www.xverse.app/download"), " · ", fe("Leather", "https://leather.io/install-extension")), l;
  }
  let x = "";
  const N = (l) => {
    const p = document.documentElement, g = l.solo && !l.main ? l.listening ? un(l.listening) : "new" : "", h = gL() ? "1" : "", F = l.standIn && !l.mainConnected ? Ce(l.standIn) : "";
    `${g}|${h}|${F}` !== x && (x = `${g}|${h}|${F}`, g ? p.dataset.pppSolo = g : delete p.dataset.pppSolo, F ? p.dataset.pppAs = F : delete p.dataset.pppAs, h ? p.dataset.pppWalletInstalled = h : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => Ae(c.snapshot()), l);
  function et(l, p = "") {
    const g = P("div", "", "ppp-topup"), h = mt(l);
    g.append(P("span", "Add plays from My player: ", "ppp-mute"));
    for (const F of Pl) {
      const ht = kt(`+${F.toLocaleString()}`, () => void c.topUpAlbum(F), p);
      ht.disabled = h === void 0 || h < F || l.depositPending || !!l.busy, g.append(ht);
    }
    return h !== void 0 && h < Pl[0] && g.append(P("p", "My player needs plays first (switch to My player above).", "ppp-mute")), g;
  }
  const mt = (l) => {
    var h;
    const p = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (p === void 0 || !l.playCost) return;
    const g = p - hn - 6000n;
    return g > 0n ? Number(g / l.playCost) : 0;
  };
  function Ne(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (Te = !1), p.low && !Te) return [];
    const g = P("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const F = P("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && F.append(fe("View", Hr(p.txid))), g.append(F), [g];
    }
    g.append(P("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), g.append(P("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), g.append(P("p", p.address, "ppp-addr-full"));
    const h = P("div", "", "ppp-open-row");
    if (h.append(Cr("copy-likes-address", "Copy address", () => p.address, "primary", () => Ae(c.snapshot()))), p.main && !l.solo) {
      const F = zs - (p.balance ?? 0n);
      F > 0n && h.append(Fr(l, `Pay ${es(F)} STX from my wallet`, () => void c.topUpLikes(), "primary"));
    }
    return g.append(h), g.append(P("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [g];
  }
  const Ze = (l) => {
    const p = P("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const g = P("p", "", "ppp-wait-t"), h = P("div", "", "ppp-wait-track");
    return h.append(P("div", "", "ppp-wait-fill")), p.append(g, h), ar(p), p;
  };
  function ar(l) {
    const p = Number(l.dataset.since), g = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - p), F = l.querySelector(".ppp-wait-fill"), ht = l.querySelector(".ppp-wait-t");
    if (h < g) {
      const It = Math.ceil((g - h) / 1e3);
      F.style.width = Math.max(4, Math.min(95, h / g * 100)).toFixed(0) + "%", ht.textContent = `Loading your plays · ${It}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / g * 100)));
    } else
      F.style.width = "", ht.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Gn = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Gn = 0;
      return;
    }
    l.forEach(ar), ++Gn % 10 === 0 && Ae(c.snapshot());
  }, 1e3);
  let Xi = null;
  function so(l) {
    if (l.step === "loading" && Xi !== null) return;
    const g = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!v.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    g !== Xi && (Xi = g, g ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function Ae(l) {
    var Mp, Np, Pp, Hp, Up, Op, Dp, Fp, jp, Rp, zp, Vp, Gp, Xp, Kp, Yp, qp;
    if (j.sync(), Ct && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const ft = Ct;
      Ct = null, l.root === ft.root && l.slot !== ft.slot && c.openAlbum(ft.slot);
    }
    const p = v.inProgress(l), g = vn(l), h = p && l.step === "fund" ? { ...l, depositPending: !0 } : g !== null ? { ...l, depositPending: !0, arrival: { since: g, graceMs: lu } } : l, F = h.error === uu;
    if (rn(), We(l), jt(l), V = dt(l), Ie(l, h), so(h), N(h), !p && v.inProgress(l)) return;
    if (Va(h), k == null || k.render(Dy(h)), pt(h), S(h), tt(h), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? W.on ? BT : "Checking your listening wallet…" : W.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = h.step === "off", t.hidden) {
      R(h, !1);
      return;
    }
    const [ht, It] = Jo(h), At = s(".ppp-state");
    At.textContent = ht, At.className = "ppp-state" + (It ? " ppp-state--" + It : ""), At.hidden = !ht;
    const oe = !!h.busy || h.armed, Fe = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (oe || !["intro", "loading"].includes(h.step));
    o.hidden = !Fe, o.classList.toggle("ppp-frame--rest", !oe && !vr);
    const Tt = s(".ppp-frame-label");
    Tt.hidden = !0;
    const Ot = dL(h) ?? Zn;
    Zn = Ot;
    const Ve = "xtrata.radio.ppp.heard.v1", Kt = (() => {
      try {
        return localStorage.getItem(Ve) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Kt && h.entries.some((ft) => ft.kind === "play"))
      try {
        localStorage.setItem(Ve, "1");
      } catch {
      }
    const Oe = Kt || h.slot > 0 && ((((Mp = h.likeFunds) == null ? void 0 : Mp.balance) ?? 0n) > 0n || L.count() > 1), se = at(h), Tn = !se && hL({ ...h, heard: Oe }, Ot);
    s(".ppp-badge").hidden = !Tn;
    const io = s(".ppp-steps"), Hs = s(".ppp-stage");
    io.hidden = Hs.hidden = !Tn, Ot && Tn && (io.replaceChildren(...th(h.solo).map((ft, Bt) => {
      const ie = P("li", "", Bt < Ot.at ? "done" : Bt === Ot.at ? Ot.blocked ? "now blocked" : "now" : "");
      return ie.append(P("span", Bt < Ot.at ? "✓" : String(Bt + 1), "n"), ft), Bt === Ot.at && ie.setAttribute("aria-current", "step"), ie;
    })), Hs.textContent = Ot.caption, Hs.className = "ppp-stage " + (Ot.at >= th(h.solo).length ? "ppp-ok" : Ot.blocked ? "ppp-bad" : "ppp-cyan"));
    const Yi = s(".ppp-facts"), yr = [];
    h.main && ((Np = h.gate) != null && Np.here) && !h.solo && yr.push(...gr("Your wallet", Ce(h.main), "ppp-addr-short"));
    const Ya = () => {
      if (!h.listening) return;
      const ft = Cr("copy-listening", "Copy", () => h.listening || "", "tiny", () => Ae(c.snapshot()));
      yr.push(...gr(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", un(h.listening), "ppp-addr-short", ft));
    };
    if (h.linked || Ya(), h.listening && h.step !== "intro")
      if (h.linked)
        yr.push(...gr("Credited to", `${Ce(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), Ya();
      else if (h.solo) {
        h.creditedTo && yr.push(...gr("Credited to", `${Ce(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const ft = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${Ce(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        yr.push(...gr("Returns go to", h.gift ? ft : h.returnTo && !ds(h.returnTo) ? ft.replace(un(h.returnTo), h.returnTo) : ft, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else yr.push(...gr("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((Pp = h.gate) != null && Pp.here)) {
      const ft = h.linkedListening.map((Bt) => un(Bt) + (Bt === h.listening ? " (this one)" : "")).join(", ");
      yr.push(...gr(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ft, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const ft = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      yr.push(...gr("Balance", `${es(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, ft));
    }
    const ao = h.entries.find((ft) => ft.kind === "play");
    ao && Wr(), ao && yr.push(...gr("Last paid song", `${Or(ao)} → ${Ce(ao.recipient)}`, Qs[ao.status] || "")), Yi.replaceChildren(...yr), Yi.hidden = !yr.length;
    const Jt = [], je = [], Ke = [], Qn = [], co = In(BigInt(((Hp = h.gate) == null ? void 0 : Hp.limits.playFee) ?? "300")), Ip = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${es(au)} STX to the song holder, plus a ${es(co - au)} STX network fee.`, Lp = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (Jt.push(P("p", "Pay artists as you listen.")), (Up = h.gate) != null && Up.radioUrl) {
          const Bt = P("p");
          Bt.append(fe("Open the pay-per-play radio →", h.gate.radioUrl)), Jt.push(Bt);
        }
        je.push(P("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const Bt = [h.linked, ...h.others];
          Jt.push(P("p", Bt.length > 1 ? `This device has listening wallets for ${pr(Bt)}.` : `This device has a listening wallet for ${Ce(h.linked)}.`)), je.push(P("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Bt.slice(0, 3).forEach((ie, tn) => Ke.push(kt(`Open ${Ce(ie)}`, () => Ps(ie), tn === 0 ? "primary" : "")));
        } else
          Jt.push(P("p", "Connect your wallet to pay artists as you listen.")), je.push(P("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Jt.push(P("p", `This device's listening wallet belongs to ${Ce(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), je.push(P("p", `You are connected as ${Ce(h.main)}. Switch to the linked wallet to continue listening.`)), je.push(P("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Ke.push(kt("Switch wallet", Dr, "primary"));
        break;
      case "not-invited":
        Jt.push(P("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Jt.push(P("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Jt.push(P("p", "Every play counts for the song’s owner, on-chain.")), je.push(P("p", Ip)), je.push(P("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), je.push(P("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (Jt.push(P("p", `This device already has a listening wallet for ${pr(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), je.push(P("p", `Otherwise, set up a new listening wallet for ${Ce(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && je.push(P("p", `This is the listening wallet for ${Ce(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && je.push(P("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ft = v.liveGift();
        Ke.push(kt(ft ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${Ce(h.main)}` : "Start listening", () => void c.create(w.claiming() ? { another: !0 } : void 0), "primary")), !ft && !h.solo && h.main && h.others.length && Ke.push(kt("Switch wallet", Dr)), !ft && h.solo && Ke.push(kt("I have a Stacks wallet", Dr)), Ke.push(kt("I already have a listening wallet", () => void c.unlock(!0))), ft && Ke.push(kt("Not now", () => v.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (Jt.push(P("p", "Locked.", "ppp-mute")), Ke.push(kt("Unlock", () => void c.unlock(), "primary"))), h.standIn ? Qn.push(kt("Use a different listening wallet", () => void dn().then((Bt) => {
          Bt === "stacks" && Dr();
        }), "quiet")) : Qn.push(kt("Use a different listening wallet", () => void c.unlock(!0), "quiet"));
        break;
      case "link":
        Jt.push(P("p", `Link to ${Ce(h.main)} · free`)), je.push(P("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), je.push(P("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Ke.push(kt(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void c.link(), "primary"));
        break;
      case "loading":
        Jt.push(P("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && Jt.push(Ze(h.arrival)) : yn(h) ? Jt.push(P("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Op = h.gift) != null && Op.player ? Jt.push(P("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? Jt.push(P("p", "No plays left · add plays to keep counting", "ppp-bad")) : Jt.push(P("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / co)).toLocaleString()} plays`)), h.entries.length && je.push(P("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && je.push(P("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? je.push(P("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? je.push(P("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (je.push(P("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), je.push(P("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && Ke.push(Cr("copy-address", "Copy my address", () => h.listening || "", "primary", () => Ae(c.snapshot())))) : je.push(P("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const Bt = P("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Bt.append(fe("View", Hr(h.depositTxid))), Jt.push(Bt);
        } else h.allowance > 0n && !h.solo && !h.depositPending && Ke.push(Fr(h, `Deposit ${es(h.allowance)} STX from my wallet`, () => void c.deposit(), "primary"));
        break;
      }
      case "over":
        Jt.push(P("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), h.phrase && (Jt.push(P("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Ke.push(kt("Back up my player · 24 words", () => void c.backup(), ""))), h.solo && !h.returnTo && (Jt.push(P("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Jt.push(ct(h))), (!h.solo || h.returnTo) && Ke.push(kt("Return excess", () => void c.returnFunds("excess"), "primary"), kt("Return all", () => void c.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && ((Dp = h.giftStop) == null ? void 0 : Dp.reason) !== "off") {
          const Bt = Math.min(h.session.playsLeft, h.playsLeft);
          Jt.push(P("p", `${Bt.toLocaleString()} plays left`, "ppp-ok")), je.push(P("p", Ip + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Ke.push(kt("Switch off", () => void c.switchOff()));
        } else
          Jt.push(P("p", "Switch on music support to listen.", "ppp-mute")), Ke.push(kt("Switch plays on", () => void c.switchOn(), "primary"));
        h.queued && Jt.push(P("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && Jt.push(P("p", "Running low on plays", "ppp-warn")), h.aboveTarget && Jt.push(P("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? Jt.push(P("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && Ke.push(Fr(h, `Top up ${es(h.allowance)} STX`, () => void c.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const ft = h.step === "fund", Bt = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      ft ? Ke.unshift(kt("Add plays", () => Y(), "primary")) : Bt ? Ke.push(kt("Add plays", () => Y(), "primary")) : h.step === "ready" && Qn.push(kt("Add plays", () => Y(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && je.push(P("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && je.push(ct(h)), je.push(Ut()), h.slot === 0 && h.step === "ready" && h.entries.some((ft) => ft.kind === "play" && ft.status === "confirmed"))) {
      const ft = P("p", "New to Stacks? ", "ppp-mute");
      ft.append(fe("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Jt.push(ft);
    }
    if (h.walletOutdated && je.push(P("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (Jt.push(P("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Ke.push(kt("Clear stuck payments", () => void c.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && Qn.push(kt(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${Ce(h.returnTo)}`, () => void c.returnFunds("all"), "quiet")), h.slot > 0 && ((Fp = h.gift) != null && Fp.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && Qn.push(et(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && Qn.push(kt(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void c.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && Qn.push(kt("Lock", () => void c.lock(), "quiet")), Fe && !oe && Qn.push(kt(vr ? "Hide listening wallet box" : "Show listening wallet box", () => {
      vr = !vr, Ae(c.snapshot());
    }, "quiet")), [...Ke, ...Qn].forEach((ft) => ft.disabled = Lp), Lp && (Ke.length = 0), !se && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((jp = h.gift) != null && jp.player)) {
      const ft = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", Bt = Jt.at(0);
      h.step === "ready" && Bt ? Bt.append(P("span", ` · ${ls(h.balance)} STX`, ft)) : Jt.push(P("p", `Balance ${ls(h.balance)} STX`, ft));
    }
    if (se) {
      for (const ie of [...Ke, ...Qn]) {
        const tn = $T[ie.textContent ?? ""];
        tn && (ie.textContent = tn);
      }
      for (let ie = Jt.length - 1; ie >= 0; ie--) Ky(Jt[ie].textContent) && je.unshift(...Jt.splice(ie, 1));
      for (let ie = Ke.length - 1; ie >= 0; ie--) Ky(Ke[ie].textContent) && Qn.unshift(...Ke.splice(ie, 1));
      const ft = h.entries.some((ie) => ie.kind === "play"), Bt = CT(h.step, { played: ft, arriving: h.depositPending });
      Bt.length && Jt.length && Bt.shift(), Jt.push(...Bt.map((ie) => P("p", ie, "ppp-mute")));
    }
    if ((Rp = h.gift) != null && Rp.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const ft = P("p", "", "ppp-gift");
      ft.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && ft.append(" · ", h.gift.player.subtitle);
      const Bt = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? P("span", " · plays on their way", "ppp-warn") : P("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Bt && ft.append(Bt);
      const ie = (zp = Jt.at(0)) == null ? void 0 : zp.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && ie && /STX/.test(ie.textContent ?? "") && ie.remove(), Jt.unshift(ft), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          Jt.splice(1, 0, P("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), et(h, "primary"));
        else {
          const tn = P("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          tn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), tn.append(fe("Xverse", "https://www.xverse.app/download"), " and ", fe("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Jt.splice(1, 0, tn);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const ft = h.returnPlan, Bt = P("div", "", "ppp-pick");
      Bt.append(P("p", ft.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const ie = P("ul", "", "ppp-gift-list");
      ft.steps.forEach((tn, Wa) => {
        const ho = tn.kind === "gift" ? "the unused gift" : tn.kind === "deposit" ? "what was added to it" : "the rest", wr = P("li");
        wr.append(P("span", `${Wa + 1}. ${es(BigInt(tn.send))} STX · ${ho}`, "t"), P("span", tn.to ? ` → ${Ce(tn.to)}` : " → choose an address below", tn.to ? "ppp-mute" : "ppp-warn")), ie.append(wr);
      }), Bt.append(ie), ft.kept && Bt.append(P("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ft.steps.some((tn) => !tn.to) && Bt.append(ct(h)), Bt.append(kt(ft.steps.length > 1 ? `Confirm part 1 of ${ft.steps.length}` : "Confirm and return", () => void c.returnFunds("all"), "primary")), Jt.push(Bt);
    }
    const lo = Dc(h), Us = ut ? lo : null, qi = vt(h, !!Us), p2 = qi === "gift" || qi === "arriving" || qi === "new", Gu = Us ? null : w.lines(l), Xu = Gu && !w.claiming() ? Gu : [...Gu ?? [], ...v.banner(l, { bare: !!Us || qi === "gift" || qi === "arriving" })], Fc = Ms && (v.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? za(Ms, v.pendingCode()) : [];
    Us || (Jt.unshift(...Xu), Jt.push(...Ne(h)), Jt.unshift(...Fc)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && Jt.unshift(P("p", `This is ${Ce(h.creditedTo)}'s listening wallet. Plays and likes count for ${Ce(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Jt);
    const Ku = document.querySelector(".ppp-switch");
    if (Ku) {
      const ft = L.latest(), Bt = h.slot > 0, ie = ["fund", "ready", "over"].includes(h.step) && (Bt || !!ft);
      if (Ku.hidden = !ie, ie) {
        const tn = (wr, Rc, zc, Ju) => {
          const Qi = kt("", Ju, "ppp-tab");
          return Qi.setAttribute("aria-pressed", String(zc)), Qi.append(P("span", wr, "tt"), P("span", Rc === void 0 ? "…" : `${on(Rc).toLocaleString()} plays`, "ts")), Qi.disabled = !!h.busy, Qi;
        }, Wa = Bt ? ((Gp = (Vp = h.gift) == null ? void 0 : Vp.player) == null ? void 0 : Gp.title) ?? "Album" : ft.title, ho = kt("View all albums" + (L.count() > 1 ? ` (${L.count()})` : ""), () => {
          if (ei()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const wr = document.querySelector(".ppp-shelf");
          wr && (wr.hidden = !1, wr.open = !wr.open, ho.setAttribute("aria-expanded", String(wr.open)), wr.open && requestAnimationFrame(() => wr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        ho.setAttribute("aria-expanded", String(!!((Xp = document.querySelector(".ppp-shelf")) != null && Xp.open))), Ku.replaceChildren(
          tn("🎧 My player", Bt ? (Kp = h.likeFunds) == null ? void 0 : Kp.balance : h.balance, !Bt, () => {
            Bt && c.openAlbum(0);
          }),
          tn("💿 " + Wa, Bt ? h.balance : void 0, Bt, () => {
            !Bt && ft && c.openAlbum(ft.slot);
          }),
          ho
        );
      }
    }
    const uo = L.render(h), Wi = document.querySelector(".ppp-shelf"), Zi = ei() ? document.getElementById("shelfBox") : null;
    if (Zi)
      L.count() > 6 ? Zi.dataset.many = "1" : delete Zi.dataset.many, uo ? Zi.firstChild !== uo && Zi.replaceChildren(uo) : Zi.replaceChildren(), Wi && (Wi.hidden = !0), H(!!uo);
    else if (Wi) {
      Wi.hidden = !uo;
      const ft = Wi.querySelector("summary");
      ft && (ft.textContent = L.count() > 0 ? `♪ My albums (${L.count()})` : "♪ My albums");
      const Bt = Wi.querySelector(".ppp-shelf-body");
      uo && Bt && !Bt.contains(uo) && Bt.replaceChildren(uo);
    }
    const qa = v.renderFold(l);
    if (s(".ppp-gifts").hidden = !qa, qa && !s(".ppp-gift-body").contains(qa) && s(".ppp-gift-body").replaceChildren(qa), qa && us) {
      us = !1;
      const ft = s(".ppp-gifts");
      ft.open = !0, requestAnimationFrame(() => ft.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const fo = document.querySelector("#ppp .ppp-featured"), jc = ei() ? document.getElementById("rackBox") : null, ni = h.step === "ready" ? z.render() : null;
    jc ? (ni ? jc.firstChild !== ni && jc.replaceChildren(ni) : jc.replaceChildren(), fo && (fo.hidden = !0, fo.firstChild && fo.replaceChildren())) : fo && (fo.hidden = !ni, ni && fo.firstChild !== ni && fo.replaceChildren(ni));
    const Yu = document.querySelector("#ppp .ppp-release-in-slot");
    if (Yu) {
      const ft = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : j.banner();
      Yu.hidden = !ft.length, Yu.replaceChildren(...ft);
    }
    const Ji = document.querySelector("#ppp .ppp-release");
    if (Ji) {
      const ft = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : j.fold();
      if (Ji.hidden = !ft, ft) {
        const Bt = document.activeElement instanceof HTMLElement && Ji.contains(document.activeElement) ? document.activeElement : null, ie = ((Yp = Ji.querySelector(".ppp-release-songs")) == null ? void 0 : Yp.scrollTop) ?? 0;
        (qp = Ji.querySelector(".ppp-release-body")) == null || qp.replaceChildren(...ft);
        const tn = Ji.querySelector(".ppp-release-songs");
        tn && ie && (tn.scrollTop = ie), Bt && Bt.isConnected && document.activeElement !== Bt && Bt.focus({ preventScroll: !0 });
      }
    }
    f2(h);
    const qu = document.querySelector("#ppp .ppp-yours");
    if (qu) {
      const ft = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      qu.hidden = !ft;
      const Bt = qu.querySelector(".ppp-yours-body");
      if (ft && Bt && Bt.getAttribute("data-for") !== h.listening) {
        Bt.setAttribute("data-for", h.listening);
        const ie = (Ju, ...Qi) => {
          const Wp = P("details", "", "ppp-yours-item");
          return Wp.append(P("summary", Ju), ...Qi), Wp;
        }, tn = P("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        tn.append(P("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Wa = P("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), ho = P("p");
        ho.append(fe("Find a name at BNS One →", "https://bns.one"));
        const wr = P("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Rc = P("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), zc = P("p");
        zc.append(fe("See the giveaway →", "https://xtrata.xyz/giveaway")), Bt.replaceChildren(
          ie("Give your player a name", tn, Wa, P("p", h.listening, "ppp-addr-full"), Cr("copy-yours-address", "Copy my player’s code", () => c.snapshot().listening || "", "tiny", () => Ae(c.snapshot())), ho),
          ie("Link it to a wallet you already have", wr),
          ie("Bring a friend in", Rc, zc)
        );
      }
    }
    s(".ppp-body").replaceChildren(...je), s(".ppp-actions").replaceChildren(...Ke), s(".ppp-actions2").replaceChildren(...Qn);
    const Wu = h.busy || h.message || "", Cp = s(".ppp-msg"), Zu = Wu && Jt.some((ft) => (ft.textContent ?? "").startsWith(Wu.replace(/[.✓\s]+$/, ""))) ? "" : Wu, Tp = !Zu && !h.error ? h.notice : F && !Zu ? h.error : "";
    Cp.textContent = Zu || Tp, Cp.classList.toggle("is-warn", !!Tp), s(".ppp-err").textContent = F ? "" : h.error;
    const g2 = h.entries.filter((ft) => ft.kind === "play");
    s(".ppp-recent").hidden = !h.entries.length, s(".ppp-recent-list").replaceChildren(...g2.slice(0, 5).map((ft) => {
      const Bt = P("li"), ie = ft.status === "confirmed" ? "ok" : ft.status === "failed" ? "bad" : "warn";
      return Bt.append(P("span", "", "d " + ie), P("span", Or(ft), "t"), P("span", Mn(ft.created), "ppp-mute")), ft.txid && Bt.append(fe("tx", Hr(ft.txid))), Bt;
    })), d2(h), s(".ppp-wallets").hidden = !(Yi.childElementCount || Qn.length), s(".ppp-more").hidden = !je.length;
    const Bp = s(".ppp-history");
    Bp.hidden = !h.entries.length, h.entries.length && Wr(), Bp.replaceChildren(P("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((ft) => {
      const Bt = P("div", "", "ppp-row"), ie = ft.kind === "play" ? [P("span", Or(ft), "ppp-song"), P("span", ` · ${es(BigInt(ft.amount))} STX to ${Ce(ft.recipient)}`, "ppp-mute")] : ft.kind === "like" ? [P("span", `${ft.liked ? "♥ Liked" : "Unliked"} ${Or(ft)}`, "ppp-song"), P("span", ` · for ${h.linked ? Ce(h.linked) : "this listening wallet"}`, "ppp-mute")] : [P("span", `Returned ${es(BigInt(ft.amount))} STX`, "ppp-song"), P("span", ` to ${Ce(ft.recipient)}`, "ppp-mute")];
      return Bt.append(
        P("span", Vi[ft.status] || ft.status, "ppp-status " + (Qs[ft.status] || "")),
        ...ie,
        P("span", ` · ${new Date(ft.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ft.txid && Bt.append(fe("tx ↗", Hr(ft.txid))), Bt;
    })), C == null || C.render(Us ? zu(h, Us, [...Fc, ...Xu]) : null), R(h, !!Us, p2 ? [...Fc, ...Xu] : Fc, qi), u2(h, !!Us || !!(Q != null && Q.showing())), h2(h, Us), K.isOpen() && K.refresh(), vp();
    const _p = (lo == null ? void 0 : lo.mode) === "open" ? null : Ln(h);
    ee == null || ee.render((lo == null ? void 0 : lo.mode) === "open" ? zu(h, lo, []) : _p ? { ...zu(h, { mode: "open", player: _p }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function ei() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Dc(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && re({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = v.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const g = ue();
    return g && (l.step === "locked" || Ct && l.step === "loading") ? { mode: "locked", player: g.player } : null;
  }
  const Xa = (l, p, g, h, F) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: g, ...F ? { b: F } : {}, p: String(h), s: Wy(cy, p, g) })}`;
  function Ki(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? Ft ? "making" : null : p.state === "claimed" ? Ft && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || Ht || l.step === "link" && J !== "have" ? null : J === "making" || J === "yours" ? "ready" : J;
  }
  function u2(l, p) {
    if (!U) return;
    const g = l.award, h = g != null && g.cls && Sl(g.cls) ? pi(g.cls) : null, F = l.slot === 0 ? l.listening : l.root, ht = p || !g || !h || !F || g.number === void 0 ? null : Ki(l);
    if (!ht || !g || !h || !F) {
      U.render(null, p);
      return;
    }
    ht === "have" && l.linked && !Rt && (Rt = !0, c.awardRefresh());
    const It = typeof g.name == "string" && g.name ? g.name : null, At = [];
    l.error && At.push(P("p", l.error, "ppp-warn"));
    const oe = (Fe) => {
      J = Fe, Fe === "name" && (Ft = !0), Ae(c.snapshot());
    };
    U.render({
      screen: ht,
      tier: h,
      number: g.number,
      need: g.need ?? 0,
      player: F,
      name: g.name,
      inscription: g.inscription,
      art: ht === "yours" && g.inscription !== void 0 ? `/i/${g.inscription}` : Xa(h, g.number, F, g.need ?? 0, It),
      claimLink: g.claimTx ? Hr(g.claimTx) : void 0,
      status: At,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Ce(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Cr("award-player-address", "Copy my player’s address", () => F, "tiny", () => Ae(c.snapshot())),
      go: oe,
      claim: (Fe) => {
        Ft = !0, c.claimAward(Fe);
      },
      refresh: () => void c.awardRefresh(),
      connect: () => {
        var Fe;
        return (Fe = document.getElementById("radio-wallet-connect")) == null ? void 0 : Fe.click();
      },
      link: () => void c.link(),
      later: () => {
        Ht = !0;
        try {
          localStorage.setItem(nt, String(Date.now()));
        } catch {
        }
        Ae(c.snapshot());
      },
      done: () => {
        Ft = !1, J = "ready", Ae(c.snapshot());
      }
    }, p);
  }
  function d2(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const g = document.documentElement, h = l.entries.filter((At) => At.kind === "play" && !["failed", "cancelled"].includes(At.status)), F = g.hasAttribute("data-skin") && !g.hasAttribute("data-view") && h.length > 0;
    if (Ur = F, p.hidden = !F, !F) {
      p.replaceChildren();
      return;
    }
    Wr();
    const ht = P("ol");
    for (const At of h.slice(0, _s ? Zo : Ws)) {
      const { title: oe, artist: Fe } = fs(At.song, At), Tt = oe || `Song #${At.song}`, Ot = P("li", "", "ppp-paid__row"), Ve = P("span", "", "ppp-paid__art"), Kt = Ro(String(At.song));
      if (Kt) {
        const se = document.createElement("img");
        se.src = Kt, se.alt = "", se.decoding = "async", Ve.append(se);
      } else
        Ve.textContent = "♪", Ve.setAttribute("aria-hidden", "true");
      const Oe = P("span", "", "ppp-paid__t");
      if (Oe.append(P("b", Tt), P("span", [Fe, ir(At.created)].filter(Boolean).join(" · "))), Ot.append(Ve, Oe), At.status === "confirmed" && At.txid) {
        const se = fe("Receipt", Hr(At.txid));
        se.className = "ppp-paid__r", se.setAttribute("aria-label", `Receipt for ${Tt}`), Ot.append(se);
      } else Ot.append(P("span", At.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ht.append(Ot);
    }
    const It = [P("h4", "Who you have paid"), ht];
    if (h.length > Ws) {
      const At = kt(_s ? "Show fewer" : `Show more (${Math.min(h.length, Zo) - Ws})`, () => {
        _s = !_s, Ae(c.snapshot());
      }, "ppp-paid__more");
      It.push(At);
    }
    It.push(P("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...It);
  }
  let mp = !1;
  function f2(l) {
    var Ve;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const g = l.award, h = l.slot === 0 ? l.listening : l.root, F = g != null && g.cls && Sl(g.cls) ? pi(g.cls) : null, ht = !!g && !!F && !!h && ["ready", "fund", "over"].includes(l.step) && !(g.state === "unavailable" && g.number === void 0);
    if (p.hidden = !ht, !ht || !g || !F || !h) {
      p.replaceChildren();
      return;
    }
    const It = JSON.stringify([g, h, !!l.busy]);
    if (p.getAttribute("data-sig") === It) return;
    p.setAttribute("data-sig", It);
    const At = (Kt) => {
      const Oe = P("p", "", "ppp-award__h");
      return Oe.append(P("b", `${F.mark} Music Hero award`), P("span", Kt)), Oe;
    }, oe = `No. ${String(g.number ?? 0).padStart(4, "0")}`, Fe = (Kt) => {
      const Oe = P("div", "", "ppp-award__art"), se = document.createElement("iframe");
      return se.src = Kt, se.title = `${F.name} record`, se.setAttribute("sandbox", "allow-scripts"), se.setAttribute("loading", "lazy"), Oe.append(se), Oe;
    }, Tt = [];
    let Ot = null;
    if (g.state === "claimed") {
      Ot = P("details", "", "ppp-award__fold"), Ot.open = mp, Ot.ontoggle = () => {
        mp = Ot.open;
      };
      const Kt = P("summary");
      if (Kt.append(At(`${F.name} record · ${oe}`)), Ot.append(Kt), g.inscription !== void 0 && Tt.push(Fe(`/i/${g.inscription}`)), Tt.push(P("p", g.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : g.holds === null || g.holds === void 0 ? `Yours: Xtrata inscription #${g.inscription}.` : `Yours for good: Xtrata inscription #${g.inscription}. It gives your player its ${F.name} colours.`, g.holds === !1 ? "ppp-mute" : "ppp-ok")), g.inscription !== void 0) {
        const Oe = P("p");
        Oe.append(fe("Open it full screen ↗", `/i/${g.inscription}`)), Tt.push(Oe);
      }
      if (g.sendTx) {
        const Oe = P("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Oe.append(fe("View", Hr(g.sendTx))), Tt.push(Oe);
      } else if (g.holds === !0 && g.inscription !== void 0) {
        const Oe = P("details", "", "ppp-award__send"), se = document.createElement("input");
        se.type = "text", se.placeholder = "SP… address to send it to", se.autocomplete = "off", se.spellcheck = !1, se.setAttribute("aria-label", "Address to send your record to");
        const Tn = kt("Send my record…", () => void c.sendAward(se.value), "");
        Tn.disabled = !!l.busy, Oe.append(
          P("summary", "Send this record to someone"),
          P("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          se,
          Tn
        ), Tt.push(Oe);
      }
    } else if (g.claimTx) {
      Tt.push(At(`${F.name} record · ${oe}`));
      const Kt = P("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Kt.append(fe("View", Hr(g.claimTx))), Tt.push(Kt);
    } else if (g.state === "ready") {
      Tt.push(At(`${F.name} record · ${oe}`));
      const Kt = typeof g.name == "string" && g.name ? g.name : null, Oe = new URLSearchParams({ n: String(g.number), a: h, ...Kt ? { b: Kt } : {}, p: String(g.need), s: Wy(cy, g.number, h) });
      Tt.push(Fe(`/awards/${F.id}#${Oe}`)), Tt.push(P("p", `Your ${F.name} record is ready. You have paid artists for ${(Ve = g.need) == null ? void 0 : Ve.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const se = P("div", "", "ppp-award__row");
      Kt ? (Tt.push(P("p", `Its plaque will carry ${Kt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), se.append(kt("Claim my record", () => {
        Ft = !0, c.claimAward("auto");
      }, "primary"), kt("Use my address only", () => {
        Ft = !0, c.claimAward("none");
      }, "quiet"))) : g.name === null ? (Tt.push(P("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), se.append(kt("Claim my record", () => {
        Ft = !0, c.claimAward("none");
      }, "primary"), kt("Check for a name again", () => void c.awardRefresh(), "quiet"))) : (Tt.push(P("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), se.append(kt("Check for a name again", () => void c.awardRefresh(), "primary"), kt("Claim with my address only", () => void c.claimAward("none"), "quiet"))), se.querySelectorAll("button").forEach((Tn) => {
        Tn.disabled = !!l.busy;
      }), Tt.push(se, P("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (g.state === "earning" && g.have !== void 0 && g.need) {
      Tt.push(At(`${g.have.toLocaleString()} of ${g.need.toLocaleString()} paid plays`));
      const Kt = P("div", "", "ppp-award__bar"), Oe = document.createElement("i");
      Oe.style.width = `${Math.min(100, Math.round(g.have / g.need * 100))}%`, Kt.append(Oe);
      const se = g.need - g.have;
      Tt.push(Kt, P("p", `${se.toLocaleString()} more ${se === 1 ? "play" : "plays"} and your ${F.name} record is yours to claim.`, "ppp-mute"));
    } else
      Tt.push(At(`${F.name} record · ${oe}`)), Tt.push(P("p", g.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : g.state === "class-full" || g.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    Ot ? (Ot.append(...Tt), p.replaceChildren(Ot)) : p.replaceChildren(...Tt);
  }
  function h2(l, p) {
    var At;
    const g = document.querySelector(".ppp-skin");
    if (!g) return;
    if (!p && (U != null && U.showing()) && ((At = l.award) != null && At.cls) && Sl(l.award.cls) && (l.busy || l.armed)) {
      const oe = pi(l.award.cls), Fe = P("span", "", "ppp-skin__t");
      Fe.append(P("b", `${oe.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), P("span", "Xtrata Music Hero")), g.hidden = !1, g.replaceChildren(P("span", oe.mark, "ppp-skin__art ppp-skin__art--none"), Fe);
      return;
    }
    const h = !!p && (!!l.busy || l.armed);
    if (g.hidden = !h, !h || !p) {
      g.replaceChildren();
      return;
    }
    const F = lc(p.player.cover), ht = F ? P("img", "", "ppp-skin__art") : P("span", "♪", "ppp-skin__art ppp-skin__art--none");
    F && (ht.src = F, ht.alt = "");
    const It = P("span", "", "ppp-skin__t");
    It.append(P("b", p.player.title), P("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), g.replaceChildren(ht, It);
  }
  function zu(l, p, g) {
    var oe, Fe, Tt, Ot, Ve;
    const h = !!l.busy || l.armed, F = [...g];
    l.depositPending && l.arrival && F.push(Ze(l.arrival)), l.error ? F.push(P("p", l.error, l.error === uu ? "ppp-warn" : "ppp-bad")) : l.message && !h ? F.push(P("p", l.message, "ppp-cyan")) : l.notice && F.push(P("p", l.notice, "ppp-warn")), p.mode === "open" && Te && ((oe = l.likeFunds) != null && oe.album) && l.likeFunds.low && !l.likeFunds.pending && F.push(P("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ht = "Kept on this device with Face ID or your passkey. No app or account needed.", It = null, At = null;
    if (p.mode === "locked")
      It = { label: "Continue listening", run: () => {
        Ct = ue(), c.unlock();
      } }, At = { label: "Use a different passkey", run: () => {
        Ct = null, c.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Il(q) && q.album === p.player.id) {
        const Kt = window.XtrataRadio, Oe = Kr(p.player)[0], se = q.phase === "playing";
        It = { label: se && !!((Tt = (Fe = Kt == null ? void 0 : Kt.getState) == null ? void 0 : Fe.call(Kt)) != null && Tt.playing) ? "Pause" : se ? "Carry on" : "Play the first song", run: () => {
          var io, Hs;
          se ? (io = Kt == null ? void 0 : Kt.playPause) == null || io.call(Kt) : Oe && ((Hs = Kt == null ? void 0 : Kt.playToken) == null || Hs.call(Kt, Oe.id));
        } }, At = { label: "Make my player and hear it all", run: () => void c.create() }, ht = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Kt = q.phase === "done" && q.album === p.player.id;
        Kt && !F.length && F.push(P("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), It = { label: Kt ? "Keep listening" : "Open album", run: () => void c.create() }, At = { label: "I've used Xtrata Music here before", run: () => void c.unlock(!0) };
      } else l.step === "locked" ? (It = { label: "Open album", run: () => void c.unlock() }, At = { label: "Use a different passkey", run: () => void c.unlock(!0) }) : l.step === "unsupported" ? F.push(P("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : F.length || F.push(P("p", "Opening your album…", "ppp-cyan"));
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
      primary: It,
      secondary: At,
      hint: It ? ht : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: mt(l),
      topUps: Pl,
      canMake: !!((Ve = (Ot = l.gate) == null ? void 0 : Ot.gifts) != null && Ve.admin)
    };
  }
  const oo = document.getElementById("findBox"), bp = document.getElementById("findBody"), Ka = oo && bp ? KT(bp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => zT(l == null ? void 0 : l.tracks, (p, g) => ({ title: xy(p, Js(g.title) ? "" : g.title), artist: my(p, g.artist || "") }))),
    play: (l) => {
      var p, g;
      (g = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || g.call(p, l);
    },
    current: () => {
      var p, g, h, F;
      const l = Number((F = (h = (g = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : g.call(p)) == null ? void 0 : h.nowPlaying) == null ? void 0 : F.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = c.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, g;
      return !!((g = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && g.call(p, l));
    },
    liked: (l) => Sp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => m(0)
  }) : null;
  oo == null || oo.addEventListener("toggle", () => {
    oo.open && (Ka == null || Ka.load());
  });
  let xp = "";
  const Sp = () => {
    var p, g, h;
    const l = (h = (g = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : g.call(p)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((F) => Number(F == null ? void 0 : F.tokenId)).filter(Number.isSafeInteger) : []);
  }, vp = () => {
    var p, g, h, F, ht;
    if (!Ka || !(oo != null && oo.open)) return;
    const l = `${!!((p = c.snapshot().albumLock) != null && p.locked)}|${((ht = (F = (h = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : h.call(g)) == null ? void 0 : F.nowPlaying) == null ? void 0 : ht.tokenId) ?? ""}|${[...Sp()].sort((It, At) => It - At).join(",")}`;
    l !== xp && (xp = l, Ka.refresh());
  }, Vu = /* @__PURE__ */ new Map();
  let kp = !1, Ap = "";
  const Ep = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const g = p == null ? void 0 : p.nowPlaying;
      g && Number.isSafeInteger(Number(g.tokenId)) && Vu.set(Number(g.tokenId), { title: g.title || void 0, artist: g.artist || void 0 });
      const h = `${(g == null ? void 0 : g.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
      if (h !== Ap && (Ap = h, z.render()), vp(), A) {
        const F = `${(g == null ? void 0 : g.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        F !== rt && (rt = F, Ae(c.snapshot()));
      }
      if (Il(q)) {
        const F = !!(p != null && p.playing);
        yt({ kind: "now", track: g && g.tokenId != null ? String(g.tokenId) : null, playing: F, at: Date.now() }), F !== kp && (kp = F, Ae(c.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Ep()) {
    const l = setInterval(() => {
      Ep() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Il(q) && yt({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      Wr();
      const g = fs(p.song, Vu.get(p.song));
      c.onListened({ song: p.song, id: p.id, title: g.title || void 0, artist: g.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void c.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || c.refresh();
  }), setInterval(() => {
    !document.hidden && (e || c.snapshot().step !== "off") && c.refresh();
  }, 15e3), c.refresh();
}
const o7 = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", i7 = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, a7 = () => i7() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, c7 = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, l7 = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', l2 = class {
  constructor(t) {
    j8(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && aA(t), this.callback($u(t));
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
    var r, s, o, i, a, c, d, f, u, w;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (i = (o = t.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (c = (a = t.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(t)) !== null && c !== void 0 ? c : t.webUrl : n === "Android" ? (f = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && f !== void 0 ? f : t.webUrl : (w = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && w !== void 0 ? w : this.getMobileUrl(t);
  }
  render() {
    const t = a7(), e = c7(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return he("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, he("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), he("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, he("div", { class: "flex flex-col space-y-[10px]" }, he("div", { class: "flex items-center" }, he("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), he("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, he("span", { class: "sr-only" }, "Close popup"), he("img", { src: o7 }))), r ? he("p", null, "Select the wallet you want to connect to.") : he("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && he("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && he("div", { class: "mt-6" }, he("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), he("ul", { class: "space-y-3" }, this.installedProviders.map((o) => he("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, he("div", { class: "aspect-square basis-9 overflow-hidden" }, he("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), he("div", { class: "flex-1" }, he("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && he("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), he("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && he("div", { class: "mt-6" }, r ? he("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : he("div", { class: "mb-5 flex justify-between" }, he("p", { class: "text-sm font-medium" }, "Recommended wallets"), he("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, he("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, he("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), he("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), he("p", null, "What is a wallet? ", he("span", { class: "align-text-bottom text-[9px]" }, "↗")))), he("ul", { class: "space-y-3" }, n.map((o) => he("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, he("div", { class: "aspect-square basis-9 overflow-hidden" }, he("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), he("div", { class: "flex-1" }, he("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && he("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && he("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return v8(this);
  }
};
l2.style = l7;
const u7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: l2
}, Symbol.toStringTag, { value: "Module" }));

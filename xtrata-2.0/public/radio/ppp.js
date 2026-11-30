var c2 = Object.defineProperty;
var l2 = (t, e, n) => e in t ? c2(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var Xa = (t, e, n) => l2(t, typeof e != "symbol" ? e + "" : e, n);
var fr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Vy(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Gy(t) {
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
      function s(p) {
        return p && DataView.prototype.isPrototypeOf(p);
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
        ], i = ArrayBuffer.isView || function(p) {
          return p && o.indexOf(Object.prototype.toString.call(p)) > -1;
        };
      function a(p) {
        if (typeof p != "string" && (p = String(p)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(p) || p === "")
          throw new TypeError('Invalid character in header field name: "' + p + '"');
        return p.toLowerCase();
      }
      function c(p) {
        return typeof p != "string" && (p = String(p)), p;
      }
      function d(p) {
        var A = {
          next: function() {
            var M = p.shift();
            return { done: M === void 0, value: M };
          }
        };
        return r.iterable && (A[Symbol.iterator] = function() {
          return A;
        }), A;
      }
      function h(p) {
        this.map = {}, p instanceof h ? p.forEach(function(A, M) {
          this.append(M, A);
        }, this) : Array.isArray(p) ? p.forEach(function(A) {
          if (A.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + A.length);
          this.append(A[0], A[1]);
        }, this) : p && Object.getOwnPropertyNames(p).forEach(function(A) {
          this.append(A, p[A]);
        }, this);
      }
      h.prototype.append = function(p, A) {
        p = a(p), A = c(A);
        var M = this.map[p];
        this.map[p] = M ? M + ", " + A : A;
      }, h.prototype.delete = function(p) {
        delete this.map[a(p)];
      }, h.prototype.get = function(p) {
        return p = a(p), this.has(p) ? this.map[p] : null;
      }, h.prototype.has = function(p) {
        return this.map.hasOwnProperty(a(p));
      }, h.prototype.set = function(p, A) {
        this.map[a(p)] = c(A);
      }, h.prototype.forEach = function(p, A) {
        for (var M in this.map)
          this.map.hasOwnProperty(M) && p.call(A, this.map[M], M, this);
      }, h.prototype.keys = function() {
        var p = [];
        return this.forEach(function(A, M) {
          p.push(M);
        }), d(p);
      }, h.prototype.values = function() {
        var p = [];
        return this.forEach(function(A) {
          p.push(A);
        }), d(p);
      }, h.prototype.entries = function() {
        var p = [];
        return this.forEach(function(A, M) {
          p.push([M, A]);
        }), d(p);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function u(p) {
        if (!p._noBody) {
          if (p.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          p.bodyUsed = !0;
        }
      }
      function w(p) {
        return new Promise(function(A, M) {
          p.onload = function() {
            A(p.result);
          }, p.onerror = function() {
            M(p.error);
          };
        });
      }
      function m(p) {
        var A = new FileReader(), M = w(A);
        return A.readAsArrayBuffer(p), M;
      }
      function S(p) {
        var A = new FileReader(), M = w(A), C = /charset=([A-Za-z0-9_-]+)/.exec(p.type), G = C ? C[1] : "utf-8";
        return A.readAsText(p, G), M;
      }
      function b(p) {
        for (var A = new Uint8Array(p), M = new Array(A.length), C = 0; C < A.length; C++)
          M[C] = String.fromCharCode(A[C]);
        return M.join("");
      }
      function $(p) {
        if (p.slice)
          return p.slice(0);
        var A = new Uint8Array(p.byteLength);
        return A.set(new Uint8Array(p)), A.buffer;
      }
      function H() {
        return this.bodyUsed = !1, this._initBody = function(p) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = p, p ? typeof p == "string" ? this._bodyText = p : r.blob && Blob.prototype.isPrototypeOf(p) ? this._bodyBlob = p : r.formData && FormData.prototype.isPrototypeOf(p) ? this._bodyFormData = p : r.searchParams && URLSearchParams.prototype.isPrototypeOf(p) ? this._bodyText = p.toString() : r.arrayBuffer && r.blob && s(p) ? (this._bodyArrayBuffer = $(p.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(p) || i(p)) ? this._bodyArrayBuffer = $(p) : this._bodyText = p = Object.prototype.toString.call(p) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof p == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(p) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var p = u(this);
          if (p)
            return p;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var p = u(this);
            return p || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(m);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var p = u(this);
          if (p)
            return p;
          if (this._bodyBlob)
            return S(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(b(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(_);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var O = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function k(p) {
        var A = p.toUpperCase();
        return O.indexOf(A) > -1 ? A : p;
      }
      function L(p, A) {
        if (!(this instanceof L))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        A = A || {};
        var M = A.body;
        if (p instanceof L) {
          if (p.bodyUsed)
            throw new TypeError("Already read");
          this.url = p.url, this.credentials = p.credentials, A.headers || (this.headers = new h(p.headers)), this.method = p.method, this.mode = p.mode, this.signal = p.signal, !M && p._bodyInit != null && (M = p._bodyInit, p.bodyUsed = !0);
        } else
          this.url = String(p);
        if (this.credentials = A.credentials || this.credentials || "same-origin", (A.headers || !this.headers) && (this.headers = new h(A.headers)), this.method = k(A.method || this.method || "GET"), this.mode = A.mode || this.mode || null, this.signal = A.signal || this.signal || function() {
          if ("AbortController" in n) {
            var R = new AbortController();
            return R.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && M)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(M), (this.method === "GET" || this.method === "HEAD") && (A.cache === "no-store" || A.cache === "no-cache")) {
          var C = /([?&])_=[^&]*/;
          if (C.test(this.url))
            this.url = this.url.replace(C, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var G = /\?/;
            this.url += (G.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      L.prototype.clone = function() {
        return new L(this, { body: this._bodyInit });
      };
      function _(p) {
        var A = new FormData();
        return p.trim().split("&").forEach(function(M) {
          if (M) {
            var C = M.split("="), G = C.shift().replace(/\+/g, " "), R = C.join("=").replace(/\+/g, " ");
            A.append(decodeURIComponent(G), decodeURIComponent(R));
          }
        }), A;
      }
      function X(p) {
        var A = new h(), M = p.replace(/\r?\n[\t ]+/g, " ");
        return M.split("\r").map(function(C) {
          return C.indexOf(`
`) === 0 ? C.substr(1, C.length) : C;
        }).forEach(function(C) {
          var G = C.split(":"), R = G.shift().trim();
          if (R) {
            var at = G.join(":").trim();
            try {
              A.append(R, at);
            } catch (wt) {
              console.warn("Response " + wt.message);
            }
          }
        }), A;
      }
      H.call(L.prototype);
      function W(p, A) {
        if (!(this instanceof W))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (A || (A = {}), this.type = "default", this.status = A.status === void 0 ? 200 : A.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = A.statusText === void 0 ? "" : "" + A.statusText, this.headers = new h(A.headers), this.url = A.url || "", this._initBody(p);
      }
      H.call(W.prototype), W.prototype.clone = function() {
        return new W(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, W.error = function() {
        var p = new W(null, { status: 200, statusText: "" });
        return p.ok = !1, p.status = 0, p.type = "error", p;
      };
      var Q = [301, 302, 303, 307, 308];
      W.redirect = function(p, A) {
        if (Q.indexOf(A) === -1)
          throw new RangeError("Invalid status code");
        return new W(null, { status: A, headers: { location: p } });
      }, e.DOMException = n.DOMException;
      try {
        new e.DOMException();
      } catch {
        e.DOMException = function(A, M) {
          this.message = A, this.name = M;
          var C = Error(A);
          this.stack = C.stack;
        }, e.DOMException.prototype = Object.create(Error.prototype), e.DOMException.prototype.constructor = e.DOMException;
      }
      function q(p, A) {
        return new Promise(function(M, C) {
          var G = new L(p, A);
          if (G.signal && G.signal.aborted)
            return C(new e.DOMException("Aborted", "AbortError"));
          var R = new XMLHttpRequest();
          function at() {
            R.abort();
          }
          R.onload = function() {
            var T = {
              statusText: R.statusText,
              headers: X(R.getAllResponseHeaders() || "")
            };
            G.url.indexOf("file://") === 0 && (R.status < 200 || R.status > 599) ? T.status = 200 : T.status = R.status, T.url = "responseURL" in R ? R.responseURL : T.headers.get("X-Request-URL");
            var N = "response" in R ? R.response : R.responseText;
            setTimeout(function() {
              M(new W(N, T));
            }, 0);
          }, R.onerror = function() {
            setTimeout(function() {
              C(new TypeError("Network request failed"));
            }, 0);
          }, R.ontimeout = function() {
            setTimeout(function() {
              C(new TypeError("Network request timed out"));
            }, 0);
          }, R.onabort = function() {
            setTimeout(function() {
              C(new e.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function wt(T) {
            try {
              return T === "" && n.location.href ? n.location.href : T;
            } catch {
              return T;
            }
          }
          if (R.open(G.method, wt(G.url), !0), G.credentials === "include" ? R.withCredentials = !0 : G.credentials === "omit" && (R.withCredentials = !1), "responseType" in R && (r.blob ? R.responseType = "blob" : r.arrayBuffer && (R.responseType = "arraybuffer")), A && typeof A.headers == "object" && !(A.headers instanceof h || n.Headers && A.headers instanceof n.Headers)) {
            var _t = [];
            Object.getOwnPropertyNames(A.headers).forEach(function(T) {
              _t.push(a(T)), R.setRequestHeader(T, c(A.headers[T]));
            }), G.headers.forEach(function(T, N) {
              _t.indexOf(N) === -1 && R.setRequestHeader(N, T);
            });
          } else
            G.headers.forEach(function(T, N) {
              R.setRequestHeader(N, T);
            });
          G.signal && (G.signal.addEventListener("abort", at), R.onreadystatechange = function() {
            R.readyState === 4 && G.signal.removeEventListener("abort", at);
          }), R.send(typeof G._bodyInit > "u" ? null : G._bodyInit);
        });
      }
      return q.polyfill = !0, n.fetch || (n.fetch = q, n.Headers = h, n.Request = L, n.Response = W), e.Headers = h, e.Request = L, e.Response = W, e.fetch = q, Object.defineProperty(e, "__esModule", { value: !0 }), e;
    })({});
  })(typeof self < "u" ? self : fr);
})();
const u2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function d2(t, e) {
  const n = {};
  return Object.assign(n, u2, e), await fetch(t, n);
}
function f2(t) {
  let e = d2, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function h2(...t) {
  const { fetchLib: e, middlewares: n } = f2(t);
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
var ga;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(ga || (ga = {}));
var yi;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(yi || (yi = {}));
var zp;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(zp || (zp = {}));
const p2 = "https://api.mainnet.hiro.so", g2 = "https://api.testnet.hiro.so", y2 = "http://localhost:3999", w2 = ["mainnet", "testnet", "devnet", "mocknet"];
let ya = class {
  constructor(e) {
    this.version = yi.Mainnet, this.chainId = ga.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === yi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? h2();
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
ya.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new Rd();
    case "testnet":
      return new m2();
    case "devnet":
      return new b2();
    case "mocknet":
      return new Ky();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${w2.join(", ")}`);
  }
};
ya.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : ya.fromName(t);
let Rd = class extends ya {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? p2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = yi.Mainnet, this.chainId = ga.Mainnet;
  }
}, m2 = class extends ya {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? g2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = yi.Testnet, this.chainId = ga.Testnet;
  }
}, Ky = class extends ya {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? y2,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = yi.Testnet, this.chainId = ga.Testnet;
  }
};
const b2 = Ky, Xy = "xtrata.wallet.bridge.v1", x2 = (t) => typeof t == "object" && t !== null && t.protocol === Xy, S2 = (t) => x2(t) && t.kind === "response" && typeof t.id == "string" && t.id.length > 0 && typeof t.ok == "boolean", v2 = () => {
  const t = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
};
class qa extends Error {
  constructor(e, n) {
    super(n), this.code = e, this.name = "BridgeClientError";
  }
}
const Vp = 12e4;
class k2 {
  constructor(e) {
    Xa(this, "pending", /* @__PURE__ */ new Map());
    Xa(this, "listenTarget");
    Xa(this, "closed", !1);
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
    Xa(this, "onMessage", (e) => {
      if (e.origin !== this.options.walletOrigin || e.source !== this.options.frame.contentWindow || !S2(e.data)) return;
      const n = this.pending.get(e.data.id);
      if (n)
        if (this.pending.delete(e.data.id), clearTimeout(n.timer), e.data.ok)
          n.resolve(e.data.result);
        else {
          const r = e.data.error;
          n.reject(
            new qa("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = e, this.listenTarget = e.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(e, n) {
    if (this.closed)
      return Promise.reject(new qa("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new qa("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = v2(), o = { protocol: Xy, kind: "request", id: s, method: e, params: n };
    return new Promise((i, a) => {
      const c = setTimeout(() => {
        this.pending.delete(s), a(
          new qa(
            "TIMEOUT",
            `Wallet did not answer "${e}" within ${this.options.timeoutMs ?? Vp}ms.`
          )
        );
      }, this.options.timeoutMs ?? Vp);
      this.pending.set(s, { resolve: i, reject: a, timer: c }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, e] of this.pending)
      clearTimeout(e.timer), e.reject(new qa("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const A2 = ["SP", "SM"], E2 = ["ST", "SN"], $2 = (t) => {
  const [e] = t.split(".");
  if (!e || e.length < 2)
    return null;
  const n = e.slice(0, 2).toUpperCase();
  return A2.includes(n) ? "mainnet" : E2.includes(n) ? "testnet" : null;
}, I2 = () => {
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
}, L2 = () => typeof window > "u" || !window.localStorage ? I2() : window.localStorage, Yu = "xtrata.v15.1.wallet.session", Gp = "mainnet", Nl = { isConnected: !1 }, C2 = (t) => t.address ? $2(t.address) ?? t.network : t.network, qy = (t) => !t.isConnected || !t.address ? { ...Nl } : C2(t) !== Gp ? { ...Nl } : {
  isConnected: !0,
  address: t.address,
  network: Gp,
  ...typeof t.publicKey == "string" && /^[0-9a-f]{66}$/i.test(t.publicKey) ? { publicKey: t.publicKey } : {}
}, T2 = (t) => {
  if (!t)
    return { ...Nl };
  try {
    const e = JSON.parse(t);
    return qy(e);
  } catch {
    return { ...Nl };
  }
}, B2 = (t) => {
  const e = qy(t);
  return JSON.stringify(e);
}, _2 = (t) => {
  const e = L2();
  return {
    load: () => T2(e.getItem(Yu)),
    save: (n) => {
      e.setItem(Yu, B2(n));
    },
    clear: () => {
      e.removeItem(Yu);
    }
  };
}, M2 = "https://browser.blockstack.org/auth", N2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Yy = ["store_write"], P2 = "blockstack-session", H2 = {
  logLevel: "debug"
}, _i = {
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
Object.freeze(_i);
class Ma extends Error {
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
class U2 extends Ma {
  constructor(e, n = "") {
    super({ code: _i.MISSING_PARAMETER, message: n, parameter: e }), this.name = "MissingParametersError";
  }
}
class Kp extends Ma {
  constructor(e = "") {
    super({ code: _i.INVALID_DID_ERROR, message: e }), this.name = "InvalidDIDError";
  }
}
class Rc extends Ma {
  constructor(e) {
    const n = `Failed to login: ${e}`;
    super({ code: _i.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class Xp extends Ma {
  constructor(e = "Unable to decrypt cipher object.") {
    super({ code: _i.FAILED_DECRYPTION_ERROR, message: e }), this.message = e, this.name = "FailedDecryptionError";
  }
}
class zd extends Ma {
  constructor(e) {
    super({ code: _i.INVALID_STATE, message: e }), this.message = e, this.name = "InvalidStateError";
  }
}
class Wy extends Ma {
  constructor(e) {
    super({ code: _i.INVALID_STATE, message: e }), this.message = e, this.name = "NoSessionDataError";
  }
}
const qp = ["debug", "info", "warn", "error", "none"], Vd = {};
for (let t = 0; t < qp.length; t++) {
  const e = qp[t];
  Vd[e] = t;
}
class ia {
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
    return Vd[H2.logLevel] <= Vd[e];
  }
}
function O2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function D2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Wu(t, e) {
  (t === void 0 || t === "") && (t = "0.0.0"), (e === void 0 || t === "") && (e = "0.0.0");
  const n = t.split(".").map((s) => parseInt(s, 10)), r = e.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < e.length; s++)
    if (s >= t.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function F2() {
  let t = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (t += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
    const n = (t + Math.random() * 16) % 16 | 0;
    return t = Math.floor(t / 16), (e === "x" ? n : n & 3 | 8).toString(16);
  });
}
function j2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function R2(t, e, n) {
  return n ? `Use of '${n}' requires \`${e}\` which is unavailable on the '${t}' object within the currently executing environment.` : `\`${e}\` is unavailable on the '${t}' object within the currently executing environment.`;
}
function Zf(t, { throwIfUnavailable: e, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = j2(), s) {
      const o = s[t];
      if (o)
        return o;
    }
  } catch (o) {
    ia.error(`Error getting object '${t}' from global scope '${s}': ${o}`);
  }
  if (e) {
    const o = R2(s, t.toString(), n);
    throw ia.error(o), new Error(o);
  }
  if (r)
    return {};
}
function qo(t, e) {
  return Jf(or(t), e);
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
    return BigInt(`0x${Wt(t)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function z2(t) {
  return /^0x/i.test(t) ? t.slice(2) : t;
}
function Yp(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Cc(t, e = 8) {
  return (typeof t == "bigint" ? t : or(t)).toString(16).padStart(e * 2, "0");
}
function du(t) {
  return parseInt(t, 16);
}
function Jf(t, e = 16) {
  const n = Cc(t, e);
  return Me(n);
}
function V2(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function G2(t, e) {
  return t & BigInt(1) << e;
}
function Gd(t) {
  return K2(BigInt(`0x${Wt(t)}`), BigInt(t.byteLength * 8));
}
function K2(t, e) {
  return G2(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const X2 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Wt(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += X2[n];
  return e;
}
function Me(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof t}`);
  t = z2(t), t = t.length % 2 ? `0${t}` : t;
  const e = new Uint8Array(t.length / 2);
  for (let n = 0; n < e.length; n++) {
    const r = n * 2, s = t.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    e[n] = o;
  }
  return e;
}
function Mi(t) {
  return new TextEncoder().encode(t);
}
function Tc(t) {
  return new TextDecoder().decode(t);
}
function q2(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function Y2(t) {
  return String.fromCharCode.apply(null, t);
}
function W2(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function Wp(t) {
  if (t.some(W2))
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
function In(t) {
  return $s(...t.map((e) => typeof e == "number" ? Wp([e]) : e instanceof Array ? Wp(e) : e));
}
function Sr(t, e) {
  var n, r;
  return t instanceof e || ((r = (n = t == null ? void 0 : t.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === e.name;
}
const Zy = "https://api.mainnet.hiro.so", Jy = "https://api.testnet.hiro.so", Qy = "http://localhost:3999", Z2 = "https://hub.blockstack.org", J2 = 33, Zu = 32;
function Q2(t) {
  if (t.length < Zu * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + Zu * 2), r = t.slice(2 + Zu * 2);
  return {
    recoveryId: du(e),
    r: n,
    s: r
  };
}
function Qf(t) {
  const e = typeof t == "string" ? Me(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function tx(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function ex(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function nx(t, e) {
  return t[e];
}
function rx(t, e, n = 0) {
  return t[n] = e, t;
}
function sx(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function wi(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
const ox = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function ix(t, e) {
  const n = {};
  return Object.assign(n, ox, e), await fetch(t, n);
}
function ax(t) {
  let e = ix, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function cx(...t) {
  const { fetchLib: e, middlewares: n } = ax(t);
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
class tw {
  constructor(e = Yy.slice(), n = ((a) => (a = Zf("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = M2) {
    this.appDomain = n, this.scopes = e, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Kd(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function lx(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function ew(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function ux(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Kd(t.outputLen), Kd(t.blockLen);
}
function dx(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function fx(t, e) {
  ew(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ii = {
  number: Kd,
  bool: lx,
  bytes: ew,
  hash: ux,
  exists: dx,
  output: fx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ju = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), hs = (t, e) => t << 32 - e | t >>> e, hx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!hx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function px(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function th(t) {
  if (typeof t == "string" && (t = px(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let nw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ni(t) {
  const e = (r) => t().update(th(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let rw = class extends nw {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ii.hash(e);
    const r = th(n);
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
    return ii.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    ii.exists(this), ii.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
const fu = (t, e, n) => new rw(t, e).update(n).digest();
fu.create = (t, e) => new rw(t, e);
function gx(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let eh = class extends nw {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = Ju(this.buffer);
  }
  update(e) {
    ii.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = th(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Ju(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ii.exists(this), ii.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    gx(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Ju(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const yx = (t, e, n) => t & e ^ ~t & n, wx = (t, e, n) => t & e ^ t & n ^ e & n, mx = new Uint32Array([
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
let sw = class extends eh {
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
      const w = go[u - 15], m = go[u - 2], S = hs(w, 7) ^ hs(w, 18) ^ w >>> 3, b = hs(m, 17) ^ hs(m, 19) ^ m >>> 10;
      go[u] = b + go[u - 7] + S + go[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = hs(a, 6) ^ hs(a, 11) ^ hs(a, 25), m = h + w + yx(a, c, d) + mx[u] + go[u] | 0, b = (hs(r, 2) ^ hs(r, 13) ^ hs(r, 22)) + wx(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    go.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, bx = class extends sw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const wa = Ni(() => new sw());
Ni(() => new bx());
const xx = {}, ow = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Be = BigInt(0), ln = BigInt(1), zo = BigInt(2), cc = BigInt(3), Zp = BigInt(8), Xe = Object.freeze({
  a: Be,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: ln,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), Jp = (t, e) => (t + e / zo) / e, zc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(t) {
    const { n: e } = Xe, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -ln * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = Jp(o * t, e), c = Jp(-r * t, e);
    let d = At(t - a * n - c * s, e), h = At(-a * r - c * o, e);
    const u = d > i, w = h > i;
    if (u && (d = e - d), w && (h = e - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + t);
    return { k1neg: u, k1: d, k2neg: w, k2: h };
  }
}, rs = 32, mi = 32, iw = 32, Pl = rs + 1, Hl = 2 * rs + 1;
function Qp(t) {
  const { a: e, b: n } = Xe, r = At(t * t), s = At(r * t);
  return At(s + e * t + n);
}
const Vc = Xe.a === Be;
class nh extends Error {
  constructor(e) {
    super(e);
  }
}
function t0(t) {
  if (!(t instanceof Fe))
    throw new TypeError("JacobianPoint expected");
}
class Fe {
  constructor(e, n, r) {
    this.x = e, this.y = n, this.z = r;
  }
  static fromAffine(e) {
    if (!(e instanceof me))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return e.equals(me.ZERO) ? Fe.ZERO : new Fe(e.x, e.y, ln);
  }
  static toAffineBatch(e) {
    const n = Ex(e.map((r) => r.z));
    return e.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(e) {
    return Fe.toAffineBatch(e).map(Fe.fromAffine);
  }
  equals(e) {
    t0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = e, c = At(s * s), d = At(a * a), h = At(n * d), u = At(o * c), w = At(At(r * a) * d), m = At(At(i * s) * c);
    return h === u && w === m;
  }
  negate() {
    return new Fe(this.x, At(-this.y), this.z);
  }
  double() {
    const { x: e, y: n, z: r } = this, s = At(e * e), o = At(n * n), i = At(o * o), a = e + o, c = At(zo * (At(a * a) - s - i)), d = At(cc * s), h = At(d * d), u = At(h - zo * c), w = At(d * (c - u) - Zp * i), m = At(zo * n * r);
    return new Fe(u, w, m);
  }
  add(e) {
    t0(e);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = e;
    if (o === Be || i === Be)
      return this;
    if (n === Be || r === Be)
      return e;
    const c = At(s * s), d = At(a * a), h = At(n * d), u = At(o * c), w = At(At(r * a) * d), m = At(At(i * s) * c), S = At(u - h), b = At(m - w);
    if (S === Be)
      return b === Be ? this.double() : Fe.ZERO;
    const $ = At(S * S), H = At(S * $), O = At(h * $), k = At(b * b - H - zo * O), L = At(b * (O - k) - w * H), _ = At(s * a * S);
    return new Fe(k, L, _);
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiplyUnsafe(e) {
    const n = Fe.ZERO;
    if (typeof e == "bigint" && e === Be)
      return n;
    let r = r0(e);
    if (r === ln)
      return this;
    if (!Vc) {
      let u = n, w = this;
      for (; r > Be; )
        r & ln && (u = u.add(w)), w = w.double(), r >>= ln;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = zc.splitScalar(r), c = n, d = n, h = this;
    for (; o > Be || a > Be; )
      o & ln && (c = c.add(h)), a & ln && (d = d.add(h)), h = h.double(), o >>= ln, a >>= ln;
    return s && (c = c.negate()), i && (d = d.negate()), d = new Fe(At(d.x * zc.beta), d.y, d.z), c.add(d);
  }
  precomputeWindow(e) {
    const n = Vc ? 128 / e + 1 : 256 / e + 1, r = [];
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
    !n && this.equals(Fe.BASE) && (n = me.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Xd.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Fe.normalizeZ(s), Xd.set(n, s)));
    let o = Fe.ZERO, i = Fe.BASE;
    const a = 1 + (Vc ? 128 / r : 256 / r), c = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, u = BigInt(r);
    for (let w = 0; w < a; w++) {
      const m = w * c;
      let S = Number(e & d);
      e >>= u, S > c && (S -= h, e += ln);
      const b = m, $ = m + Math.abs(S) - 1, H = w % 2 !== 0, O = S < 0;
      S === 0 ? i = i.add(Gc(H, s[b])) : o = o.add(Gc(O, s[$]));
    }
    return { p: o, f: i };
  }
  multiply(e, n) {
    let r = r0(e), s, o;
    if (Vc) {
      const { k1neg: i, k1: a, k2neg: c, k2: d } = zc.splitScalar(r);
      let { p: h, f: u } = this.wNAF(a, n), { p: w, f: m } = this.wNAF(d, n);
      h = Gc(i, h), w = Gc(c, w), w = new Fe(At(w.x * zc.beta), w.y, w.z), s = h.add(w), o = u.add(m);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return Fe.normalizeZ([s, o])[0];
  }
  toAffine(e) {
    const { x: n, y: r, z: s } = this, o = this.equals(Fe.ZERO);
    e == null && (e = o ? Zp : Na(s));
    const i = e, a = At(i * i), c = At(a * i), d = At(n * a), h = At(r * c), u = At(s * i);
    if (o)
      return me.ZERO;
    if (u !== ln)
      throw new Error("invZ was invalid");
    return new me(d, h);
  }
}
Fe.BASE = new Fe(Xe.Gx, Xe.Gy, ln);
Fe.ZERO = new Fe(Be, ln, Be);
function Gc(t, e) {
  const n = e.negate();
  return t ? n : e;
}
const Xd = /* @__PURE__ */ new WeakMap();
class me {
  constructor(e, n) {
    this.x = e, this.y = n;
  }
  _setWindowSize(e) {
    this._WINDOW_SIZE = e, Xd.delete(this);
  }
  hasEvenY() {
    return this.y % zo === Be;
  }
  static fromCompressedHex(e) {
    const n = e.length === 32, r = Pr(n ? e : e.subarray(1));
    if (!Al(r))
      throw new Error("Point is not on curve");
    const s = Qp(r);
    let o = Ax(s);
    const i = (o & ln) === ln;
    n ? i && (o = At(-o)) : (e[0] & 1) === 1 !== i && (o = At(-o));
    const a = new me(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(e) {
    const n = Pr(e.subarray(1, rs + 1)), r = Pr(e.subarray(rs + 1, rs * 2 + 1)), s = new me(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(e) {
    const n = Is(e), r = n.length, s = n[0];
    if (r === rs)
      return this.fromCompressedHex(n);
    if (r === Pl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Hl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Pl} compressed bytes or ${Hl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(e) {
    return me.BASE.multiply(bi(e));
  }
  static fromSignature(e, n, r) {
    const { r: s, s: o } = lw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = rh(Is(e)), { n: a } = Xe, c = r === 2 || r === 3 ? s + a : s, d = Na(c, a), h = At(-i * d, a), u = At(o * d, a), w = r & 1 ? "03" : "02", m = me.fromHex(w + Vo(c)), S = me.BASE.multiplyAndAddUnsafe(m, h, u);
    if (!S)
      throw new Error("Cannot recover signature: point at infinify");
    return S.assertValidity(), S;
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
    if (!Al(n) || !Al(r))
      throw new Error(e);
    const s = At(r * r), o = Qp(n);
    if (At(s - o) !== Be)
      throw new Error(e);
  }
  equals(e) {
    return this.x === e.x && this.y === e.y;
  }
  negate() {
    return new me(this.x, At(-this.y));
  }
  double() {
    return Fe.fromAffine(this).double().toAffine();
  }
  add(e) {
    return Fe.fromAffine(this).add(Fe.fromAffine(e)).toAffine();
  }
  subtract(e) {
    return this.add(e.negate());
  }
  multiply(e) {
    return Fe.fromAffine(this).multiply(e, this).toAffine();
  }
  multiplyAndAddUnsafe(e, n, r) {
    const s = Fe.fromAffine(this), o = n === Be || n === ln || this !== me.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Fe.fromAffine(e).multiplyUnsafe(r), a = o.add(i);
    return a.equals(Fe.ZERO) ? void 0 : a.toAffine();
  }
}
me.BASE = new me(Xe.Gx, Xe.Gy);
me.ZERO = new me(Be, Be);
function e0(t) {
  return Number.parseInt(t[0], 16) >= 8 ? "00" + t : t;
}
function n0(t) {
  if (t.length < 2 || t[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${ma(t)}`);
  const e = t[1], n = t.subarray(2, e + 2);
  if (!e || n.length !== e)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Pr(n), left: t.subarray(e + 2) };
}
function Sx(t) {
  if (t.length < 2 || t[0] != 48)
    throw new Error(`Invalid signature tag: ${ma(t)}`);
  if (t[1] !== t.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: e, left: n } = n0(t.subarray(2)), { data: r, left: s } = n0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${ma(s)}`);
  return { r: e, s: r };
}
class Nr {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromCompact(e) {
    const n = e instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof e != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? ma(e) : e;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Nr(Ul(s.slice(0, 64)), Ul(s.slice(64, 128)));
  }
  static fromDER(e) {
    const n = e instanceof Uint8Array;
    if (typeof e != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = Sx(n ? e : Go(e));
    return new Nr(r, s);
  }
  static fromHex(e) {
    return this.fromDER(e);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!xa(e))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!xa(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const e = Xe.n >> ln;
    return this.s > e;
  }
  normalizeS() {
    return this.hasHighS() ? new Nr(this.r, At(-this.s, Xe.n)) : this;
  }
  toDERRawBytes() {
    return Go(this.toDERHex());
  }
  toDERHex() {
    const e = e0(Ya(this.s)), n = e0(Ya(this.r)), r = e.length / 2, s = n.length / 2, o = Ya(r), i = Ya(s);
    return `30${Ya(s + r + 4)}02${i}${n}02${o}${e}`;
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
const vx = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function ma(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += vx[t[n]];
  return e;
}
const kx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Vo(t) {
  if (typeof t != "bigint")
    throw new Error("Expected bigint");
  if (!(Be <= t && t < kx))
    throw new Error("Expected number 0 <= n < 2^256");
  return t.toString(16).padStart(64, "0");
}
function ba(t) {
  const e = Go(Vo(t));
  if (e.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return e;
}
function Ya(t) {
  const e = t.toString(16);
  return e.length & 1 ? `0${e}` : e;
}
function Ul(t) {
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
function Pr(t) {
  return Ul(ma(t));
}
function Is(t) {
  return t instanceof Uint8Array ? Uint8Array.from(t) : Go(t);
}
function r0(t) {
  if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    return BigInt(t);
  if (typeof t == "bigint" && xa(t))
    return t;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function At(t, e = Xe.P) {
  const n = t % e;
  return n >= Be ? n : e + n;
}
function Fr(t, e) {
  const { P: n } = Xe;
  let r = t;
  for (; e-- > Be; )
    r *= r, r %= n;
  return r;
}
function Ax(t) {
  const { P: e } = Xe, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), c = t * t * t % e, d = c * c * t % e, h = Fr(d, cc) * d % e, u = Fr(h, cc) * d % e, w = Fr(u, zo) * c % e, m = Fr(w, r) * w % e, S = Fr(m, s) * m % e, b = Fr(S, i) * S % e, $ = Fr(b, a) * b % e, H = Fr($, i) * S % e, O = Fr(H, cc) * d % e, k = Fr(O, o) * m % e, L = Fr(k, n) * c % e, _ = Fr(L, zo);
  if (_ * _ % e !== t)
    throw new Error("Cannot find square root");
  return _;
}
function Na(t, e = Xe.P) {
  if (t === Be || e <= Be)
    throw new Error(`invert: expected positive integers, got n=${t} mod=${e}`);
  let n = At(t, e), r = e, s = Be, o = ln;
  for (; n !== Be; ) {
    const a = r / n, c = r % n, d = s - o * a;
    r = n, n = c, s = o, o = d;
  }
  if (r !== ln)
    throw new Error("invert: does not exist");
  return At(s, e);
}
function Ex(t, e = Xe.P) {
  const n = new Array(t.length), r = t.reduce((o, i, a) => i === Be ? o : (n[a] = o, At(o * i, e)), ln), s = Na(r, e);
  return t.reduceRight((o, i, a) => i === Be ? o : (n[a] = At(o * n[a], e), At(o * i, e)), s), n;
}
function $x(t) {
  const e = t.length * 8 - mi * 8, n = Pr(t);
  return e > 0 ? n >> BigInt(e) : n;
}
function rh(t, e = !1) {
  const n = $x(t);
  if (e)
    return n;
  const { n: r } = Xe;
  return n >= r ? n - r : n;
}
let ha, lc;
class aw {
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
    return lc(this.k, ...e);
  }
  checkSync() {
    if (typeof lc != "function")
      throw new nh("hmacSha256Sync needs to be set");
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
function xa(t) {
  return Be < t && t < Xe.n;
}
function Al(t) {
  return Be < t && t < Xe.P;
}
function cw(t, e, n, r = !0) {
  const { n: s } = Xe, o = rh(t, !0);
  if (!xa(o))
    return;
  const i = Na(o, s), a = me.BASE.multiply(o), c = At(a.x, s);
  if (c === Be)
    return;
  const d = At(i * At(e + n * c, s), s);
  if (d === Be)
    return;
  let h = new Nr(c, d), u = (a.x === h.r ? 0 : 2) | Number(a.y & ln);
  return r && h.hasHighS() && (h = h.normalizeS(), u ^= 1), { sig: h, recovery: u };
}
function bi(t) {
  let e;
  if (typeof t == "bigint")
    e = t;
  else if (typeof t == "number" && Number.isSafeInteger(t) && t > 0)
    e = BigInt(t);
  else if (typeof t == "string") {
    if (t.length !== 2 * mi)
      throw new Error("Expected 32 bytes of private key");
    e = Ul(t);
  } else if (t instanceof Uint8Array) {
    if (t.length !== mi)
      throw new Error("Expected 32 bytes of private key");
    e = Pr(t);
  } else
    throw new TypeError("Expected valid private key");
  if (!xa(e))
    throw new Error("Expected private key: 0 < key < n");
  return e;
}
function sh(t) {
  return t instanceof me ? (t.assertValidity(), t) : me.fromHex(t);
}
function lw(t) {
  if (t instanceof Nr)
    return t.assertValidity(), t;
  try {
    return Nr.fromDER(t);
  } catch {
    return Nr.fromCompact(t);
  }
}
function Bc(t, e = !1) {
  return me.fromPrivateKey(t).toRawBytes(e);
}
function Ix(t, e, n, r = !1) {
  return me.fromSignature(t, e, n).toRawBytes(r);
}
function s0(t) {
  const e = t instanceof Uint8Array, n = typeof t == "string", r = (e || n) && t.length;
  return e ? r === Pl || r === Hl : n ? r === Pl * 2 || r === Hl * 2 : t instanceof me;
}
function oh(t, e, n = !1) {
  if (s0(t))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!s0(e))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = sh(e);
  return r.assertValidity(), r.multiply(bi(t)).toRawBytes(n);
}
function uw(t) {
  const e = t.length > rs ? t.slice(0, rs) : t;
  return Pr(e);
}
function Lx(t) {
  const e = uw(t), n = At(e, Xe.n);
  return dw(n < Be ? e : n);
}
function dw(t) {
  return ba(t);
}
function fw(t, e, n) {
  if (t == null)
    throw new Error(`sign: expected valid message hash, not "${t}"`);
  const r = Is(t), s = bi(e), o = [dw(s), Lx(r)];
  if (n != null) {
    n === !0 && (n = Sn.randomBytes(rs));
    const c = Is(n);
    if (c.length !== rs)
      throw new Error(`sign: Expected ${rs} bytes of extra data`);
    o.push(c);
  }
  const i = Fo(...o), a = uw(r);
  return { seed: i, m: a, d: s };
}
function hw(t, e) {
  const { sig: n, recovery: r } = t, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, e), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Cx(t, e, n = {}) {
  const { seed: r, m: s, d: o } = fw(t, e, n.extraEntropy), i = new aw(iw, mi);
  await i.reseed(r);
  let a;
  for (; !(a = cw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return hw(a, n);
}
function hu(t, e, n = {}) {
  const { seed: r, m: s, d: o } = fw(t, e, n.extraEntropy), i = new aw(iw, mi);
  i.reseedSync(r);
  let a;
  for (; !(a = cw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return hw(a, n);
}
const Tx = { strict: !0 };
function Bx(t, e, n, r = Tx) {
  let s;
  try {
    s = lw(t), e = Is(e);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = rh(e);
  let c;
  try {
    c = sh(n);
  } catch {
    return !1;
  }
  const { n: d } = Xe, h = Na(i, d), u = At(a * h, d), w = At(o * h, d), m = me.BASE.multiplyAndAddUnsafe(c, u, w);
  return m ? At(m.x, d) === o : !1;
}
function Ol(t) {
  return At(Pr(t), Xe.n);
}
class Sa {
  constructor(e, n) {
    this.r = e, this.s = n, this.assertValidity();
  }
  static fromHex(e) {
    const n = Is(e);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Pr(n.subarray(0, 32)), s = Pr(n.subarray(32, 64));
    return new Sa(r, s);
  }
  assertValidity() {
    const { r: e, s: n } = this;
    if (!Al(e) || !xa(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Vo(this.r) + Vo(this.s);
  }
  toRawBytes() {
    return Go(this.toHex());
  }
}
function _x(t) {
  return me.fromPrivateKey(t).toRawX();
}
class pw {
  constructor(e, n, r = Sn.randomBytes()) {
    if (e == null)
      throw new TypeError(`sign: Expected valid message, not "${e}"`);
    this.m = Is(e);
    const { x: s, scalar: o } = this.getScalar(bi(n));
    if (this.px = s, this.d = o, this.rand = Is(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(e) {
    const n = me.fromPrivateKey(e), r = n.hasEvenY() ? e : Xe.n - e;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(e, n) {
    return ba(e ^ Pr(n));
  }
  finalizeNonce(e) {
    const n = At(Pr(e), Xe.n);
    if (n === Be)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(e, n, r, s) {
    return new Sa(e.x, At(n + r * s, Xe.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: e, d: n, px: r, rand: s } = this, o = Sn.taggedHash, i = this.initNonce(n, await o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(await o(Do.nonce, i, r, e)), h = Ol(await o(Do.challenge, c, r, e)), u = this.finalizeSig(a, d, h, n);
    return await ww(u, e, r) || this.error(), u;
  }
  calcSync() {
    const { m: e, d: n, px: r, rand: s } = this, o = Sn.taggedHashSync, i = this.initNonce(n, o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(o(Do.nonce, i, r, e)), h = Ol(o(Do.challenge, c, r, e)), u = this.finalizeSig(a, d, h, n);
    return mw(u, e, r) || this.error(), u;
  }
}
async function Mx(t, e, n) {
  return new pw(t, e, n).calc();
}
function Nx(t, e, n) {
  return new pw(t, e, n).calcSync();
}
function gw(t, e, n) {
  const r = t instanceof Sa, s = r ? t : Sa.fromHex(t);
  return r && s.assertValidity(), {
    ...s,
    m: Is(e),
    P: sh(n)
  };
}
function yw(t, e, n, r) {
  const s = me.BASE.multiplyAndAddUnsafe(e, bi(n), At(-r, Xe.n));
  return !(!s || !s.hasEvenY() || s.x !== t);
}
async function ww(t, e, n) {
  try {
    const { r, s, m: o, P: i } = gw(t, e, n), a = Ol(await Sn.taggedHash(Do.challenge, ba(r), i.toRawX(), o));
    return yw(r, i, s, a);
  } catch {
    return !1;
  }
}
function mw(t, e, n) {
  try {
    const { r, s, m: o, P: i } = gw(t, e, n), a = Ol(Sn.taggedHashSync(Do.challenge, ba(r), i.toRawX(), o));
    return yw(r, i, s, a);
  } catch (r) {
    if (r instanceof nh)
      throw r;
    return !1;
  }
}
const Px = {
  Signature: Sa,
  getPublicKey: _x,
  sign: Mx,
  verify: ww,
  signSync: Nx,
  verifySync: mw
};
me.BASE._setWindowSize(8);
const Er = {
  node: ow,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Do = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Kc = {}, Sn = {
  bytesToHex: ma,
  hexToBytes: Go,
  concatBytes: Fo,
  mod: At,
  invert: Na,
  isValidPrivateKey(t) {
    try {
      return bi(t), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: ba,
  _normalizePrivateKey: bi,
  hashToPrivateKey: (t) => {
    t = Is(t);
    const e = mi + 8;
    if (t.length < e || t.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = At(Pr(t), Xe.n - ln) + ln;
    return ba(n);
  },
  randomBytes: (t = 32) => {
    if (Er.web)
      return Er.web.getRandomValues(new Uint8Array(t));
    if (Er.node) {
      const { randomBytes: e } = Er.node;
      return Uint8Array.from(e(t));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Sn.hashToPrivateKey(Sn.randomBytes(mi + 8)),
  precompute(t = 8, e = me.BASE) {
    const n = e === me.BASE ? e : new me(e.x, e.y);
    return n._setWindowSize(t), n.multiply(cc), n;
  },
  sha256: async (...t) => {
    if (Er.web) {
      const e = await Er.web.subtle.digest("SHA-256", Fo(...t));
      return new Uint8Array(e);
    } else if (Er.node) {
      const { createHash: e } = Er.node, n = e("sha256");
      return t.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (t, ...e) => {
    if (Er.web) {
      const n = await Er.web.subtle.importKey("raw", t, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Fo(...e), s = await Er.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Er.node) {
      const { createHmac: n } = Er.node, r = n("sha256", t);
      return e.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (t, ...e) => {
    let n = Kc[t];
    if (n === void 0) {
      const r = await Sn.sha256(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Kc[t] = n;
    }
    return Sn.sha256(n, ...e);
  },
  taggedHashSync: (t, ...e) => {
    if (typeof ha != "function")
      throw new nh("sha256Sync is undefined, you need to set it");
    let n = Kc[t];
    if (n === void 0) {
      const r = ha(Uint8Array.from(t, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Kc[t] = n;
    }
    return ha(n, ...e);
  },
  _JacobianPoint: Fe
};
Object.defineProperties(Sn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ha;
    },
    set(t) {
      ha || (ha = t);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return lc;
    },
    set(t) {
      lc || (lc = t);
    }
  }
});
const Hx = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: Xe,
  Point: me,
  Signature: Nr,
  getPublicKey: Bc,
  getSharedSecret: oh,
  recoverPublicKey: Ix,
  schnorr: Px,
  sign: Cx,
  signSync: hu,
  utils: Sn,
  verify: Bx
}, Symbol.toStringTag, { value: "Module" }));
var _c = {};
_c.byteLength = jx;
var Ux = _c.toByteArray = zx, Ox = _c.fromByteArray = Kx, xs = [], Rr = [], Dx = typeof Uint8Array < "u" ? Uint8Array : Array, Qu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Qi = 0, Fx = Qu.length; Qi < Fx; ++Qi)
  xs[Qi] = Qu[Qi], Rr[Qu.charCodeAt(Qi)] = Qi;
Rr[45] = 62;
Rr[95] = 63;
function bw(t) {
  var e = t.length;
  if (e % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = t.indexOf("=");
  n === -1 && (n = e);
  var r = n === e ? 0 : 4 - n % 4;
  return [n, r];
}
function jx(t) {
  var e = bw(t), n = e[0], r = e[1];
  return (n + r) * 3 / 4 - r;
}
function Rx(t, e, n) {
  return (e + n) * 3 / 4 - n;
}
function zx(t) {
  var e, n = bw(t), r = n[0], s = n[1], o = new Dx(Rx(t, r, s)), i = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    e = Rr[t.charCodeAt(c)] << 18 | Rr[t.charCodeAt(c + 1)] << 12 | Rr[t.charCodeAt(c + 2)] << 6 | Rr[t.charCodeAt(c + 3)], o[i++] = e >> 16 & 255, o[i++] = e >> 8 & 255, o[i++] = e & 255;
  return s === 2 && (e = Rr[t.charCodeAt(c)] << 2 | Rr[t.charCodeAt(c + 1)] >> 4, o[i++] = e & 255), s === 1 && (e = Rr[t.charCodeAt(c)] << 10 | Rr[t.charCodeAt(c + 1)] << 4 | Rr[t.charCodeAt(c + 2)] >> 2, o[i++] = e >> 8 & 255, o[i++] = e & 255), o;
}
function Vx(t) {
  return xs[t >> 18 & 63] + xs[t >> 12 & 63] + xs[t >> 6 & 63] + xs[t & 63];
}
function Gx(t, e, n) {
  for (var r, s = [], o = e; o < n; o += 3)
    r = (t[o] << 16 & 16711680) + (t[o + 1] << 8 & 65280) + (t[o + 2] & 255), s.push(Vx(r));
  return s.join("");
}
function Kx(t) {
  for (var e, n = t.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Gx(t, i, i + o > a ? a : i + o));
  return r === 1 ? (e = t[n - 1], s.push(
    xs[e >> 2] + xs[e << 4 & 63] + "=="
  )) : r === 2 && (e = (t[n - 2] << 8) + t[n - 1], s.push(
    xs[e >> 10] + xs[e >> 4 & 63] + xs[e << 2 & 63] + "="
  )), s.join("");
}
function Xx() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const qx = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Yx() {
  if (Xx())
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
    throw new Error(qx);
  }
}
class Wx {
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
class Zx {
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
async function xw() {
  const t = await Yx();
  return t.name === "subtleCrypto" ? new Zx(t.lib) : new Wx(t.lib.createCipheriv, t.lib.createDecipheriv);
}
function Jx(t) {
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
  function h(m) {
    if (m instanceof Uint8Array || (ArrayBuffer.isView(m) ? m = new Uint8Array(m.buffer, m.byteOffset, m.byteLength) : Array.isArray(m) && (m = Uint8Array.from(m))), !(m instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (m.length === 0)
      return "";
    for (var S = 0, b = 0, $ = 0, H = m.length; $ !== H && m[$] === 0; )
      $++, S++;
    for (var O = (H - $) * d + 1 >>> 0, k = new Uint8Array(O); $ !== H; ) {
      for (var L = m[$], _ = 0, X = O - 1; (L !== 0 || _ < b) && X !== -1; X--, _++)
        L += 256 * k[X] >>> 0, k[X] = L % i >>> 0, L = L / i >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      b = _, $++;
    }
    for (var W = O - b; W !== O && k[W] === 0; )
      W++;
    for (var Q = a.repeat(S); W < O; ++W)
      Q += t.charAt(k[W]);
    return Q;
  }
  function u(m) {
    if (typeof m != "string")
      throw new TypeError("Expected String");
    if (m.length === 0)
      return new Uint8Array();
    for (var S = 0, b = 0, $ = 0; m[S] === a; )
      b++, S++;
    for (var H = (m.length - S) * c + 1 >>> 0, O = new Uint8Array(H); m[S]; ) {
      var k = m.charCodeAt(S);
      if (k > 255)
        return;
      var L = e[k];
      if (L === 255)
        return;
      for (var _ = 0, X = H - 1; (L !== 0 || _ < $) && X !== -1; X--, _++)
        L += i * O[X] >>> 0, O[X] = L % 256 >>> 0, L = L / 256 >>> 0;
      if (L !== 0)
        throw new Error("Non-zero carry");
      $ = _, S++;
    }
    for (var W = H - $; W !== H && O[W] === 0; )
      W++;
    for (var Q = new Uint8Array(b + (H - W)), q = b; W !== H; )
      Q[q++] = O[W++];
    return Q;
  }
  function w(m) {
    var S = u(m);
    if (S)
      return S;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: u,
    decode: w
  };
}
var Sw = Jx;
const Qx = Sw, tS = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var eS = Qx(tS);
const nS = /* @__PURE__ */ Vy(eS), rS = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), vw = Uint8Array.from({ length: 16 }, (t, e) => e), sS = vw.map((t) => (9 * t + 5) % 16);
let ih = [vw], ah = [sS];
for (let t = 0; t < 4; t++)
  for (let e of [ih, ah])
    e.push(e[t].map((n) => rS[n]));
const kw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), oS = ih.map((t, e) => t.map((n) => kw[e][n])), iS = ah.map((t, e) => t.map((n) => kw[e][n])), aS = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), cS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Xc = (t, e) => t << e | t >>> 32 - e;
function o0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const qc = new Uint32Array(16);
let lS = class extends eh {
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
    for (let m = 0; m < 16; m++, n += 4)
      qc[m] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, w = u;
    for (let m = 0; m < 5; m++) {
      const S = 4 - m, b = aS[m], $ = cS[m], H = ih[m], O = ah[m], k = oS[m], L = iS[m];
      for (let _ = 0; _ < 16; _++) {
        const X = Xc(r + o0(m, o, a, d) + qc[H[_]] + b, k[_]) + u | 0;
        r = u, u = d, d = Xc(a, 10) | 0, a = o, o = X;
      }
      for (let _ = 0; _ < 16; _++) {
        const X = Xc(s + o0(S, i, c, h) + qc[O[_]] + $, L[_]) + w | 0;
        s = w, w = h, h = Xc(c, 10) | 0, c = i, i = X;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    qc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const uS = Ni(() => new lS());
function dS(t) {
  return uS(t);
}
const Yc = BigInt(2 ** 32 - 1), qd = BigInt(32);
function Aw(t, e = !1) {
  return e ? { h: Number(t & Yc), l: Number(t >> qd & Yc) } : { h: Number(t >> qd & Yc) | 0, l: Number(t & Yc) | 0 };
}
function fS(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Aw(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const hS = (t, e) => BigInt(t >>> 0) << qd | BigInt(e >>> 0), pS = (t, e, n) => t >>> n, gS = (t, e, n) => t << 32 - n | e >>> n, yS = (t, e, n) => t >>> n | e << 32 - n, wS = (t, e, n) => t << 32 - n | e >>> n, mS = (t, e, n) => t << 64 - n | e >>> n - 32, bS = (t, e, n) => t >>> n - 32 | e << 64 - n, xS = (t, e) => e, SS = (t, e) => t, vS = (t, e, n) => t << n | e >>> 32 - n, kS = (t, e, n) => e << n | t >>> 32 - n, AS = (t, e, n) => e << n - 32 | t >>> 64 - n, ES = (t, e, n) => t << n - 32 | e >>> 64 - n;
function $S(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const IS = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), LS = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, CS = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), TS = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, BS = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), _S = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ue = {
  fromBig: Aw,
  split: fS,
  toBig: hS,
  shrSH: pS,
  shrSL: gS,
  rotrSH: yS,
  rotrSL: wS,
  rotrBH: mS,
  rotrBL: bS,
  rotr32H: xS,
  rotr32L: SS,
  rotlSH: vS,
  rotlSL: kS,
  rotlBH: AS,
  rotlBL: ES,
  add: $S,
  add3L: IS,
  add3H: LS,
  add4L: CS,
  add4H: TS,
  add5H: _S,
  add5L: BS
}, [MS, NS] = ue.split([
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
let pu = class extends eh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      yo[k] = e.getUint32(n), wo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = yo[k - 15] | 0, _ = wo[k - 15] | 0, X = ue.rotrSH(L, _, 1) ^ ue.rotrSH(L, _, 8) ^ ue.shrSH(L, _, 7), W = ue.rotrSL(L, _, 1) ^ ue.rotrSL(L, _, 8) ^ ue.shrSL(L, _, 7), Q = yo[k - 2] | 0, q = wo[k - 2] | 0, p = ue.rotrSH(Q, q, 19) ^ ue.rotrBH(Q, q, 61) ^ ue.shrSH(Q, q, 6), A = ue.rotrSL(Q, q, 19) ^ ue.rotrBL(Q, q, 61) ^ ue.shrSL(Q, q, 6), M = ue.add4L(W, A, wo[k - 7], wo[k - 16]), C = ue.add4H(M, X, p, yo[k - 7], yo[k - 16]);
      yo[k] = C | 0, wo[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = ue.rotrSH(u, w, 14) ^ ue.rotrSH(u, w, 18) ^ ue.rotrBH(u, w, 41), _ = ue.rotrSL(u, w, 14) ^ ue.rotrSL(u, w, 18) ^ ue.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = ue.add5L(O, _, W, NS[k], wo[k]), q = ue.add5H(Q, H, L, X, MS[k], yo[k]), p = Q | 0, A = ue.rotrSH(r, s, 28) ^ ue.rotrBH(r, s, 34) ^ ue.rotrBH(r, s, 39), M = ue.rotrSL(r, s, 28) ^ ue.rotrBL(r, s, 34) ^ ue.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = ue.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = ue.add3L(p, M, G);
      r = ue.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = ue.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ue.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ue.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = ue.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = ue.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = ue.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = ue.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = ue.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    yo.fill(0), wo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, PS = class extends pu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, HS = class extends pu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, US = class extends pu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const OS = Ni(() => new pu());
Ni(() => new PS());
Ni(() => new HS());
Ni(() => new US());
function Ew(t) {
  return wa(t);
}
function DS(t) {
  return OS(t);
}
const FS = 0;
Sn.hmacSha256Sync = (t, ...e) => {
  const n = fu.create(wa, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function jS() {
  return Wt(Sn.randomPrivateKey());
}
function RS(t) {
  const e = wa(wa(t));
  return nS.encode($s(t, e).slice(0, t.length + 4));
}
function zS(t, e) {
  return RS($s(new Uint8Array([t]), e.slice(0, 20)));
}
function $w(t, e = FS) {
  const n = typeof t == "string" ? Me(t) : t, r = dS(Ew(n));
  return zS(e, r);
}
function Iw(t) {
  const e = Qf(t);
  return Wt(Bc(e.slice(0, 32), !0));
}
Sn.hmacSha256Sync = (t, ...e) => {
  const n = fu.create(wa, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
var Dl;
(function(t) {
  t.InvalidFormat = "InvalidFormat", t.IsNotPoint = "IsNotPoint";
})(Dl || (Dl = {}));
async function VS(t, e, n) {
  return await (await xw()).encrypt("aes-256-cbc", e, t, n);
}
async function GS(t, e, n) {
  return await (await xw()).decrypt("aes-256-cbc", e, t, n);
}
function Lw(t, e) {
  return fu(wa, t, e);
}
function KS(t, e) {
  if (t.length !== e.length)
    return !1;
  let n = 0;
  for (let r = 0; r < t.length; r++)
    n |= t[r] ^ e[r];
  return n === 0;
}
function Cw(t) {
  const e = DS(t);
  return {
    encryptionKey: e.slice(0, 32),
    hmacKey: e.slice(32)
  };
}
function XS(t) {
  return t.match(/^[0-9a-f]+$/i) !== null;
}
function qS(t) {
  const e = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Dl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Dl.IsNotPoint
  };
  if (t.length !== 66 && t.length !== 130)
    return e;
  const r = t.slice(0, 2);
  if (t.length === 130 && r !== "04" || t.length === 66 && r !== "02" && r !== "03" || !XS(t))
    return e;
  try {
    return me.fromHex(t).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function YS(t, e, n, r) {
  const s = qS(t);
  if (!s.result)
    throw s;
  const o = Sn.randomPrivateKey(), i = Bc(o, !0);
  let a = oh(o, t, !0);
  a = a.slice(1);
  const c = Cw(a), d = Sn.randomBytes(16), h = await VS(d, c.encryptionKey, e), u = $s(d, i, h), w = Lw(c.hmacKey, u);
  let m;
  if (!r || r === "hex")
    m = Wt(h);
  else if (r === "base64")
    m = Ox(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const S = {
    iv: Wt(d),
    ephemeralPK: Wt(i),
    cipherText: m,
    mac: Wt(w),
    wasString: n
  };
  return r && r !== "hex" && (S.cipherTextEncoding = r), S;
}
async function Tw(t, e) {
  if (!e.ephemeralPK)
    throw new Xp("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = e.ephemeralPK;
  let r = oh(t, n, !0);
  r = r.slice(1);
  const s = Cw(r), o = Me(e.iv);
  let i;
  if (!e.cipherTextEncoding || e.cipherTextEncoding === "hex")
    i = Me(e.cipherText);
  else if (e.cipherTextEncoding === "base64")
    i = Ux(e.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${e.cipherText}"`);
  const a = $s(o, Me(n), i), c = Lw(s.hmacKey, a), d = Me(e.mac);
  if (!KS(d, c))
    throw new Xp("Decryption failed: failure in MAC check");
  const h = await GS(o, s.encryptionKey, i);
  return e.wasString ? Tc(h) : h;
}
function WS(t, e) {
  const n = typeof e == "string" ? Mi(e) : e, r = Iw(t), s = Ew(n), o = hu(s, t);
  return {
    signature: Wt(o),
    publicKey: r
  };
}
async function ZS(t, e) {
  const n = Object.assign({}, e);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Iw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof t == "string", o = typeof t == "string" ? Mi(t) : t, i = await YS(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = WS(r, a), d = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function JS(t, e) {
  const n = Object.assign({}, e);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(t);
    return Tw(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var Yn = {}, va = {}, lr = {};
Object.defineProperty(lr, "__esModule", { value: !0 });
lr.decode = lr.encode = lr.unescape = lr.escape = lr.pad = void 0;
const Bw = _c;
function ch(t) {
  return `${t}${"=".repeat(4 - (t.length % 4 || 4))}`;
}
lr.pad = ch;
function _w(t) {
  return t.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
lr.escape = _w;
function Mw(t) {
  return ch(t).replace(/-/g, "+").replace(/_/g, "/");
}
lr.unescape = Mw;
function QS(t) {
  return _w((0, Bw.fromByteArray)(new TextEncoder().encode(t)));
}
lr.encode = QS;
function tv(t) {
  return new TextDecoder().decode((0, Bw.toByteArray)(ch(Mw(t))));
}
lr.decode = tv;
var gu = {}, yu = {}, Nw = {}, Ys = {}, wu = {};
Object.defineProperty(wu, "__esModule", { value: !0 });
wu.crypto = void 0;
wu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(t) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(t, "__esModule", { value: !0 }), t.wrapXOFConstructorWithOpts = t.wrapConstructorWithOpts = t.wrapConstructor = t.Hash = t.nextTick = t.swap32IfBE = t.byteSwapIfBE = t.swap8IfBE = t.isLE = void 0, t.isBytes = n, t.anumber = r, t.abytes = s, t.ahash = o, t.aexists = i, t.aoutput = a, t.u8 = c, t.u32 = d, t.clean = h, t.createView = u, t.rotr = w, t.rotl = m, t.byteSwap = S, t.byteSwap32 = b, t.bytesToHex = O, t.hexToBytes = _, t.asyncLoop = W, t.utf8ToBytes = Q, t.bytesToUtf8 = q, t.toBytes = p, t.kdfInputToBytes = A, t.concatBytes = M, t.checkOpts = C, t.createHasher = R, t.createOptHasher = at, t.createXOFer = wt, t.randomBytes = _t;
  const e = wu;
  function n(T) {
    return T instanceof Uint8Array || ArrayBuffer.isView(T) && T.constructor.name === "Uint8Array";
  }
  function r(T) {
    if (!Number.isSafeInteger(T) || T < 0)
      throw new Error("positive integer expected, got " + T);
  }
  function s(T, ...N) {
    if (!n(T))
      throw new Error("Uint8Array expected");
    if (N.length > 0 && !N.includes(T.length))
      throw new Error("Uint8Array expected of length " + N + ", got length=" + T.length);
  }
  function o(T) {
    if (typeof T != "function" || typeof T.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(T.outputLen), r(T.blockLen);
  }
  function i(T, N = !0) {
    if (T.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (N && T.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(T, N) {
    s(T);
    const it = N.outputLen;
    if (T.length < it)
      throw new Error("digestInto() expects output buffer of length at least " + it);
  }
  function c(T) {
    return new Uint8Array(T.buffer, T.byteOffset, T.byteLength);
  }
  function d(T) {
    return new Uint32Array(T.buffer, T.byteOffset, Math.floor(T.byteLength / 4));
  }
  function h(...T) {
    for (let N = 0; N < T.length; N++)
      T[N].fill(0);
  }
  function u(T) {
    return new DataView(T.buffer, T.byteOffset, T.byteLength);
  }
  function w(T, N) {
    return T << 32 - N | T >>> N;
  }
  function m(T, N) {
    return T << N | T >>> 32 - N >>> 0;
  }
  t.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function S(T) {
    return T << 24 & 4278190080 | T << 8 & 16711680 | T >>> 8 & 65280 | T >>> 24 & 255;
  }
  t.swap8IfBE = t.isLE ? (T) => T : (T) => S(T), t.byteSwapIfBE = t.swap8IfBE;
  function b(T) {
    for (let N = 0; N < T.length; N++)
      T[N] = S(T[N]);
    return T;
  }
  t.swap32IfBE = t.isLE ? (T) => T : b;
  const $ = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", H = /* @__PURE__ */ Array.from({ length: 256 }, (T, N) => N.toString(16).padStart(2, "0"));
  function O(T) {
    if (s(T), $)
      return T.toHex();
    let N = "";
    for (let it = 0; it < T.length; it++)
      N += H[T[it]];
    return N;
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
  function _(T) {
    if (typeof T != "string")
      throw new Error("hex string expected, got " + typeof T);
    if ($)
      return Uint8Array.fromHex(T);
    const N = T.length, it = N / 2;
    if (N % 2)
      throw new Error("hex string expected, got unpadded hex of length " + N);
    const Nt = new Uint8Array(it);
    for (let ut = 0, Pt = 0; ut < it; ut++, Pt += 2) {
      const Zt = L(T.charCodeAt(Pt)), mt = L(T.charCodeAt(Pt + 1));
      if (Zt === void 0 || mt === void 0) {
        const j = T[Pt] + T[Pt + 1];
        throw new Error('hex string expected, got non-hex character "' + j + '" at index ' + Pt);
      }
      Nt[ut] = Zt * 16 + mt;
    }
    return Nt;
  }
  const X = async () => {
  };
  t.nextTick = X;
  async function W(T, N, it) {
    let Nt = Date.now();
    for (let ut = 0; ut < T; ut++) {
      it(ut);
      const Pt = Date.now() - Nt;
      Pt >= 0 && Pt < N || (await (0, t.nextTick)(), Nt += Pt);
    }
  }
  function Q(T) {
    if (typeof T != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(T));
  }
  function q(T) {
    return new TextDecoder().decode(T);
  }
  function p(T) {
    return typeof T == "string" && (T = Q(T)), s(T), T;
  }
  function A(T) {
    return typeof T == "string" && (T = Q(T)), s(T), T;
  }
  function M(...T) {
    let N = 0;
    for (let Nt = 0; Nt < T.length; Nt++) {
      const ut = T[Nt];
      s(ut), N += ut.length;
    }
    const it = new Uint8Array(N);
    for (let Nt = 0, ut = 0; Nt < T.length; Nt++) {
      const Pt = T[Nt];
      it.set(Pt, ut), ut += Pt.length;
    }
    return it;
  }
  function C(T, N) {
    if (N !== void 0 && {}.toString.call(N) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(T, N);
  }
  class G {
  }
  t.Hash = G;
  function R(T) {
    const N = (Nt) => T().update(p(Nt)).digest(), it = T();
    return N.outputLen = it.outputLen, N.blockLen = it.blockLen, N.create = () => T(), N;
  }
  function at(T) {
    const N = (Nt, ut) => T(ut).update(p(Nt)).digest(), it = T({});
    return N.outputLen = it.outputLen, N.blockLen = it.blockLen, N.create = (Nt) => T(Nt), N;
  }
  function wt(T) {
    const N = (Nt, ut) => T(ut).update(p(Nt)).digest(), it = T({});
    return N.outputLen = it.outputLen, N.blockLen = it.blockLen, N.create = (Nt) => T(Nt), N;
  }
  t.wrapConstructor = R, t.wrapConstructorWithOpts = at, t.wrapXOFConstructorWithOpts = wt;
  function _t(T = 32) {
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
      const { oHash: i, iHash: a, finished: c, destroyed: d, blockLen: h, outputLen: u } = this;
      return o = o, o.finished = c, o.destroyed = d, o.blockLen = h, o.outputLen = u, o.oHash = i._cloneInto(o.oHash), o.iHash = a._cloneInto(o.iHash), o;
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
})(Nw);
var _r = {}, tn = {}, ur = {};
Object.defineProperty(ur, "__esModule", { value: !0 });
ur.SHA512_IV = ur.SHA384_IV = ur.SHA224_IV = ur.SHA256_IV = ur.HashMD = void 0;
ur.setBigUint64 = Pw;
ur.Chi = ev;
ur.Maj = nv;
const ps = Ys;
function Pw(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
function ev(t, e, n) {
  return t & e ^ ~t & n;
}
function nv(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
let rv = class extends ps.Hash {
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
    Pw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, ps.createView)(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
ur.HashMD = rv;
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
var se = {};
Object.defineProperty(se, "__esModule", { value: !0 });
se.toBig = se.shrSL = se.shrSH = se.rotrSL = se.rotrSH = se.rotrBL = se.rotrBH = se.rotr32L = se.rotr32H = se.rotlSL = se.rotlSH = se.rotlBL = se.rotlBH = se.add5L = se.add5H = se.add4L = se.add4H = se.add3L = se.add3H = void 0;
se.add = Ww;
se.fromBig = lh;
se.split = Hw;
const Wc = /* @__PURE__ */ BigInt(2 ** 32 - 1), Yd = /* @__PURE__ */ BigInt(32);
function lh(t, e = !1) {
  return e ? { h: Number(t & Wc), l: Number(t >> Yd & Wc) } : { h: Number(t >> Yd & Wc) | 0, l: Number(t & Wc) | 0 };
}
function Hw(t, e = !1) {
  const n = t.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = lh(t[o], e);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Uw = (t, e) => BigInt(t >>> 0) << Yd | BigInt(e >>> 0);
se.toBig = Uw;
const Ow = (t, e, n) => t >>> n;
se.shrSH = Ow;
const Dw = (t, e, n) => t << 32 - n | e >>> n;
se.shrSL = Dw;
const Fw = (t, e, n) => t >>> n | e << 32 - n;
se.rotrSH = Fw;
const jw = (t, e, n) => t << 32 - n | e >>> n;
se.rotrSL = jw;
const Rw = (t, e, n) => t << 64 - n | e >>> n - 32;
se.rotrBH = Rw;
const zw = (t, e, n) => t >>> n - 32 | e << 64 - n;
se.rotrBL = zw;
const Vw = (t, e) => e;
se.rotr32H = Vw;
const Gw = (t, e) => t;
se.rotr32L = Gw;
const Kw = (t, e, n) => t << n | e >>> 32 - n;
se.rotlSH = Kw;
const Xw = (t, e, n) => e << n | t >>> 32 - n;
se.rotlSL = Xw;
const qw = (t, e, n) => e << n - 32 | t >>> 64 - n;
se.rotlBH = qw;
const Yw = (t, e, n) => t << n - 32 | e >>> 64 - n;
se.rotlBL = Yw;
function Ww(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Zw = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0);
se.add3L = Zw;
const Jw = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0;
se.add3H = Jw;
const Qw = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0);
se.add4L = Qw;
const tm = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0;
se.add4H = tm;
const em = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
se.add5L = em;
const nm = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0;
se.add5H = nm;
const sv = {
  fromBig: lh,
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
  rotlSH: Kw,
  rotlSL: Xw,
  rotlBH: qw,
  rotlBL: Yw,
  add: Ww,
  add3L: Zw,
  add3H: Jw,
  add4L: Qw,
  add4H: tm,
  add5H: nm,
  add5L: em
};
se.default = sv;
Object.defineProperty(tn, "__esModule", { value: !0 });
tn.sha512_224 = tn.sha512_256 = tn.sha384 = tn.sha512 = tn.sha224 = tn.sha256 = tn.SHA512_256 = tn.SHA512_224 = tn.SHA384 = tn.SHA512 = tn.SHA224 = tn.SHA256 = void 0;
const Xt = ur, de = se, Cn = Ys, ov = /* @__PURE__ */ Uint32Array.from([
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
let uh = class extends Xt.HashMD {
  constructor(e = 32) {
    super(64, e, 8, !1), this.A = Xt.SHA256_IV[0] | 0, this.B = Xt.SHA256_IV[1] | 0, this.C = Xt.SHA256_IV[2] | 0, this.D = Xt.SHA256_IV[3] | 0, this.E = Xt.SHA256_IV[4] | 0, this.F = Xt.SHA256_IV[5] | 0, this.G = Xt.SHA256_IV[6] | 0, this.H = Xt.SHA256_IV[7] | 0;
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
      const w = mo[u - 15], m = mo[u - 2], S = (0, Cn.rotr)(w, 7) ^ (0, Cn.rotr)(w, 18) ^ w >>> 3, b = (0, Cn.rotr)(m, 17) ^ (0, Cn.rotr)(m, 19) ^ m >>> 10;
      mo[u] = b + mo[u - 7] + S + mo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = (0, Cn.rotr)(a, 6) ^ (0, Cn.rotr)(a, 11) ^ (0, Cn.rotr)(a, 25), m = h + w + (0, Xt.Chi)(a, c, d) + ov[u] + mo[u] | 0, b = ((0, Cn.rotr)(r, 2) ^ (0, Cn.rotr)(r, 13) ^ (0, Cn.rotr)(r, 22)) + (0, Xt.Maj)(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    (0, Cn.clean)(mo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Cn.clean)(this.buffer);
  }
};
tn.SHA256 = uh;
let rm = class extends uh {
  constructor() {
    super(28), this.A = Xt.SHA224_IV[0] | 0, this.B = Xt.SHA224_IV[1] | 0, this.C = Xt.SHA224_IV[2] | 0, this.D = Xt.SHA224_IV[3] | 0, this.E = Xt.SHA224_IV[4] | 0, this.F = Xt.SHA224_IV[5] | 0, this.G = Xt.SHA224_IV[6] | 0, this.H = Xt.SHA224_IV[7] | 0;
  }
};
tn.SHA224 = rm;
const sm = de.split([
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
].map((t) => BigInt(t))), iv = sm[0], av = sm[1], bo = /* @__PURE__ */ new Uint32Array(80), xo = /* @__PURE__ */ new Uint32Array(80);
let Mc = class extends Xt.HashMD {
  constructor(e = 64) {
    super(128, e, 16, !1), this.Ah = Xt.SHA512_IV[0] | 0, this.Al = Xt.SHA512_IV[1] | 0, this.Bh = Xt.SHA512_IV[2] | 0, this.Bl = Xt.SHA512_IV[3] | 0, this.Ch = Xt.SHA512_IV[4] | 0, this.Cl = Xt.SHA512_IV[5] | 0, this.Dh = Xt.SHA512_IV[6] | 0, this.Dl = Xt.SHA512_IV[7] | 0, this.Eh = Xt.SHA512_IV[8] | 0, this.El = Xt.SHA512_IV[9] | 0, this.Fh = Xt.SHA512_IV[10] | 0, this.Fl = Xt.SHA512_IV[11] | 0, this.Gh = Xt.SHA512_IV[12] | 0, this.Gl = Xt.SHA512_IV[13] | 0, this.Hh = Xt.SHA512_IV[14] | 0, this.Hl = Xt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      bo[k] = e.getUint32(n), xo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = bo[k - 15] | 0, _ = xo[k - 15] | 0, X = de.rotrSH(L, _, 1) ^ de.rotrSH(L, _, 8) ^ de.shrSH(L, _, 7), W = de.rotrSL(L, _, 1) ^ de.rotrSL(L, _, 8) ^ de.shrSL(L, _, 7), Q = bo[k - 2] | 0, q = xo[k - 2] | 0, p = de.rotrSH(Q, q, 19) ^ de.rotrBH(Q, q, 61) ^ de.shrSH(Q, q, 6), A = de.rotrSL(Q, q, 19) ^ de.rotrBL(Q, q, 61) ^ de.shrSL(Q, q, 6), M = de.add4L(W, A, xo[k - 7], xo[k - 16]), C = de.add4H(M, X, p, bo[k - 7], bo[k - 16]);
      bo[k] = C | 0, xo[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = de.rotrSH(u, w, 14) ^ de.rotrSH(u, w, 18) ^ de.rotrBH(u, w, 41), _ = de.rotrSL(u, w, 14) ^ de.rotrSL(u, w, 18) ^ de.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = de.add5L(O, _, W, av[k], xo[k]), q = de.add5H(Q, H, L, X, iv[k], bo[k]), p = Q | 0, A = de.rotrSH(r, s, 28) ^ de.rotrBH(r, s, 34) ^ de.rotrBH(r, s, 39), M = de.rotrSL(r, s, 28) ^ de.rotrBL(r, s, 34) ^ de.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = de.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = de.add3L(p, M, G);
      r = de.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = de.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = de.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = de.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = de.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = de.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = de.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = de.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = de.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    (0, Cn.clean)(bo, xo);
  }
  destroy() {
    (0, Cn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
tn.SHA512 = Mc;
let om = class extends Mc {
  constructor() {
    super(48), this.Ah = Xt.SHA384_IV[0] | 0, this.Al = Xt.SHA384_IV[1] | 0, this.Bh = Xt.SHA384_IV[2] | 0, this.Bl = Xt.SHA384_IV[3] | 0, this.Ch = Xt.SHA384_IV[4] | 0, this.Cl = Xt.SHA384_IV[5] | 0, this.Dh = Xt.SHA384_IV[6] | 0, this.Dl = Xt.SHA384_IV[7] | 0, this.Eh = Xt.SHA384_IV[8] | 0, this.El = Xt.SHA384_IV[9] | 0, this.Fh = Xt.SHA384_IV[10] | 0, this.Fl = Xt.SHA384_IV[11] | 0, this.Gh = Xt.SHA384_IV[12] | 0, this.Gl = Xt.SHA384_IV[13] | 0, this.Hh = Xt.SHA384_IV[14] | 0, this.Hl = Xt.SHA384_IV[15] | 0;
  }
};
tn.SHA384 = om;
const Qn = /* @__PURE__ */ Uint32Array.from([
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
]), tr = /* @__PURE__ */ Uint32Array.from([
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
let im = class extends Mc {
  constructor() {
    super(28), this.Ah = Qn[0] | 0, this.Al = Qn[1] | 0, this.Bh = Qn[2] | 0, this.Bl = Qn[3] | 0, this.Ch = Qn[4] | 0, this.Cl = Qn[5] | 0, this.Dh = Qn[6] | 0, this.Dl = Qn[7] | 0, this.Eh = Qn[8] | 0, this.El = Qn[9] | 0, this.Fh = Qn[10] | 0, this.Fl = Qn[11] | 0, this.Gh = Qn[12] | 0, this.Gl = Qn[13] | 0, this.Hh = Qn[14] | 0, this.Hl = Qn[15] | 0;
  }
};
tn.SHA512_224 = im;
let am = class extends Mc {
  constructor() {
    super(32), this.Ah = tr[0] | 0, this.Al = tr[1] | 0, this.Bh = tr[2] | 0, this.Bl = tr[3] | 0, this.Ch = tr[4] | 0, this.Cl = tr[5] | 0, this.Dh = tr[6] | 0, this.Dl = tr[7] | 0, this.Eh = tr[8] | 0, this.El = tr[9] | 0, this.Fh = tr[10] | 0, this.Fl = tr[11] | 0, this.Gh = tr[12] | 0, this.Gl = tr[13] | 0, this.Hh = tr[14] | 0, this.Hl = tr[15] | 0;
  }
};
tn.SHA512_256 = am;
tn.sha256 = (0, Cn.createHasher)(() => new uh());
tn.sha224 = (0, Cn.createHasher)(() => new rm());
tn.sha512 = (0, Cn.createHasher)(() => new Mc());
tn.sha384 = (0, Cn.createHasher)(() => new om());
tn.sha512_256 = (0, Cn.createHasher)(() => new am());
tn.sha512_224 = (0, Cn.createHasher)(() => new im());
Object.defineProperty(_r, "__esModule", { value: !0 });
_r.sha224 = _r.SHA224 = _r.sha256 = _r.SHA256 = void 0;
const mu = tn;
_r.SHA256 = mu.SHA256;
_r.sha256 = mu.sha256;
_r.SHA224 = mu.SHA224;
_r.sha224 = mu.sha224;
const cv = /* @__PURE__ */ Gy(Hx);
var ka = {};
Object.defineProperty(ka, "__esModule", { value: !0 });
ka.joseToDer = ka.derToJose = void 0;
const cm = _c, lm = lr;
function td(t) {
  return (t / 8 | 0) + (t % 8 === 0 ? 0 : 1);
}
const lv = {
  ES256: td(256),
  ES384: td(384),
  ES512: td(521)
};
function um(t) {
  const e = lv[t];
  if (e)
    return e;
  throw new Error(`Unknown algorithm "${t}"`);
}
const Fl = 128, dm = 0, uv = 32, dv = 16, fv = 2, fm = dv | uv | dm << 6, jl = fv | dm << 6;
function hm(t) {
  if (t instanceof Uint8Array)
    return t;
  if (typeof t == "string")
    return (0, cm.toByteArray)((0, lm.pad)(t));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function hv(t, e) {
  const n = hm(t), r = um(e), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== fm)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Fl | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== jl)
    throw new Error('Could not find expected "int" for "r"');
  const c = n[i++];
  if (o - i - 2 < c)
    throw new Error(`"r" specified length of "${c}", only "${o - i - 2}" available`);
  if (s < c)
    throw new Error(`"r" specified length of "${c}", max of "${s}" is acceptable`);
  const d = i;
  if (i += c, n[i++] !== jl)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (o - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${o - i}"`);
  if (s < h)
    throw new Error(`"s" specified length of "${h}", max of "${s}" is acceptable`);
  const u = i;
  if (i += h, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const w = r - c, m = r - h, S = new Uint8Array(w + c + m + h);
  for (i = 0; i < w; ++i)
    S[i] = 0;
  S.set(n.subarray(d + Math.max(-w, 0), d + c), i), i = r;
  for (const b = i; i < b + m; ++i)
    S[i] = 0;
  return S.set(n.subarray(u + Math.max(-m, 0), u + h), i), (0, lm.escape)((0, cm.fromByteArray)(S));
}
ka.derToJose = hv;
function i0(t, e, n) {
  let r = 0;
  for (; e + r < n && t[e + r] === 0; )
    ++r;
  return t[e + r] >= Fl && --r, r;
}
function pv(t, e) {
  t = hm(t);
  const n = um(e), r = t.length;
  if (r !== n * 2)
    throw new TypeError(`"${e}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = i0(t, 0, n), o = i0(t, n, t.length), i = n - s, a = n - o, c = 2 + i + 1 + 1 + a, d = c < Fl, h = new Uint8Array((d ? 2 : 3) + c);
  let u = 0;
  return h[u++] = fm, d ? h[u++] = c : (h[u++] = Fl | 1, h[u++] = c & 255), h[u++] = jl, h[u++] = i, s < 0 ? (h[u++] = 0, h.set(t.subarray(0, n), u), u += n) : (h.set(t.subarray(s, n), u), u += n - s), h[u++] = jl, h[u++] = a, o < 0 ? (h[u++] = 0, h.set(t.subarray(n), u)) : h.set(t.subarray(n + o), u), h;
}
ka.joseToDer = pv;
var Xs = {};
Object.defineProperty(Xs, "__esModule", { value: !0 });
Xs.InvalidTokenError = Xs.MissingParametersError = void 0;
class gv extends Error {
  constructor(e) {
    super(), this.name = "MissingParametersError", this.message = e || "";
  }
}
Xs.MissingParametersError = gv;
class yv extends Error {
  constructor(e) {
    super(), this.name = "InvalidTokenError", this.message = e || "";
  }
}
Xs.InvalidTokenError = yv;
Object.defineProperty(yu, "__esModule", { value: !0 });
yu.SECP256K1Client = void 0;
const wv = Nw, mv = _r, El = cv, a0 = ka, c0 = Xs, l0 = Ys;
El.utils.hmacSha256Sync = (t, ...e) => {
  const n = wv.hmac.create(mv.sha256, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
class pm {
  static derivePublicKey(e, n = !0) {
    return e.length === 66 && (e = e.slice(0, 64)), e.length < 64 && (e = e.padStart(64, "0")), (0, l0.bytesToHex)(El.getPublicKey(e, n));
  }
  static signHash(e, n, r = "jose") {
    if (!e || !n)
      throw new c0.MissingParametersError("a signing input hash and private key are all required");
    const s = El.signSync(e, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, l0.bytesToHex)(s);
    if (r === "jose")
      return (0, a0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(e) {
    return (0, a0.joseToDer)(e, "ES256");
  }
  static verifyHash(e, n, r) {
    if (!e || !n || !r)
      throw new c0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return El.verify(n, e, r, { strict: !1 });
  }
}
yu.SECP256K1Client = pm;
pm.algorithmName = "ES256K";
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.cryptoClients = t.SECP256K1Client = void 0;
  const e = yu;
  Object.defineProperty(t, "SECP256K1Client", { enumerable: !0, get: function() {
    return e.SECP256K1Client;
  } });
  const n = {
    ES256K: e.SECP256K1Client
  };
  t.cryptoClients = n;
})(gu);
var xi = {};
const bv = /* @__PURE__ */ Gy(ow);
var xv = fr && fr.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(h) {
      try {
        d(r.next(h));
      } catch (u) {
        i(u);
      }
    }
    function c(h) {
      try {
        d(r.throw(h));
      } catch (u) {
        i(u);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(a, c);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(xi, "__esModule", { value: !0 });
xi.hashSha256Async = xi.hashSha256 = void 0;
const Sv = _r;
function gm(t) {
  return (0, Sv.sha256)(t);
}
xi.hashSha256 = gm;
function vv(t) {
  return xv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof t == "string" ? new TextEncoder().encode(t) : t, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = bv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(t).digest());
      }
    } catch (e) {
      return console.log(e), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(gm(t));
    }
  });
}
xi.hashSha256Async = vv;
var kv = fr && fr.__awaiter || function(t, e, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function a(h) {
      try {
        d(r.next(h));
      } catch (u) {
        i(u);
      }
    }
    function c(h) {
      try {
        d(r.throw(h));
      } catch (u) {
        i(u);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(a, c);
    }
    d((r = r.apply(t, e || [])).next());
  });
};
Object.defineProperty(va, "__esModule", { value: !0 });
va.TokenSigner = va.createUnsecuredToken = void 0;
const Wd = lr, u0 = gu, Av = Xs, d0 = xi;
function Zd(t, e) {
  const n = [], r = Wd.encode(JSON.stringify(e));
  n.push(r);
  const s = Wd.encode(JSON.stringify(t));
  return n.push(s), n.join(".");
}
function Ev(t) {
  return Zd(t, { typ: "JWT", alg: "none" }) + ".";
}
va.createUnsecuredToken = Ev;
class $v {
  constructor(e, n) {
    if (!(e && n))
      throw new Av.MissingParametersError("a signing algorithm and private key are required");
    if (typeof e != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (e = e.toUpperCase(), !u0.cryptoClients.hasOwnProperty(e))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = u0.cryptoClients[e], this.rawPrivateKey = n;
  }
  header(e = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, e);
  }
  sign(e, n = !1, r = {}) {
    const s = this.header(r), o = Zd(e, s), i = (0, d0.hashSha256)(o);
    return this.createWithSignedHash(e, n, s, o, i);
  }
  signAsync(e, n = !1, r = {}) {
    return kv(this, void 0, void 0, function* () {
      const s = this.header(r), o = Zd(e, s), i = yield (0, d0.hashSha256Async)(o);
      return this.createWithSignedHash(e, n, s, o, i);
    });
  }
  createWithSignedHash(e, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Wd.encode(JSON.stringify(r))],
      payload: JSON.stringify(e),
      signature: [i]
    } : [s, i].join(".");
  }
}
va.TokenSigner = $v;
var bu = {};
Object.defineProperty(bu, "__esModule", { value: !0 });
bu.TokenVerifier = void 0;
const Iv = lr, f0 = gu, Lv = Xs, Zc = xi;
class Cv {
  constructor(e, n) {
    if (!(e && n))
      throw new Lv.MissingParametersError("a signing algorithm and public key are required");
    if (typeof e != "string")
      throw "signing algorithm parameter must be a string";
    if (e = e.toUpperCase(), !f0.cryptoClients.hasOwnProperty(e))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = f0.cryptoClients[e], this.rawPublicKey = n;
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
      return (0, Zc.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Zc.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(e, n) {
    const r = [e.header.join("."), Iv.encode(e.payload)].join(".");
    let s = !0;
    const o = (i) => (e.signature.map((a) => {
      const c = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, c, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Zc.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Zc.hashSha256)(r);
      return o(i);
    }
  }
}
bu.TokenVerifier = Cv;
var xu = {};
Object.defineProperty(xu, "__esModule", { value: !0 });
xu.decodeToken = void 0;
const Jc = lr;
function Tv(t) {
  if (typeof t == "string") {
    const e = t.split("."), n = JSON.parse(Jc.decode(e[0])), r = JSON.parse(Jc.decode(e[1])), s = e[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof t == "object") {
    if (typeof t.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let e = t.payload;
    t.payload[0] !== "{" && (e = Jc.decode(e));
    const n = [];
    return t.header.map((r) => {
      const s = JSON.parse(Jc.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(e),
      signature: t.signature
    };
  }
}
xu.decodeToken = Tv;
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
  Object.defineProperty(t, "__esModule", { value: !0 }), n(va, t), n(bu, t), n(xu, t), n(Xs, t), n(gu, t);
})(Yn);
function Bv(t) {
  return `did:btc-addr:${t}`;
}
function _v(t) {
  const e = t.split(":");
  if (e.length !== 3)
    throw new Kp("Decentralized IDs must have 3 parts");
  if (e[0].toLowerCase() !== "did")
    throw new Kp('Decentralized IDs must start with "did"');
  return e[1].toLowerCase();
}
function ym(t) {
  if (t)
    return _v(t) === "btc-addr" ? t.split(":")[2] : void 0;
}
const Mv = "1.4.0";
function Nv() {
  return jS();
}
function Pv(t, e, n, r = Yy.slice(), s, o = O2().getTime(), i = {}) {
  const a = (m) => {
    const S = Zf("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${m}=undefined])`
    });
    return S == null ? void 0 : S.origin;
  };
  e || (e = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, i, {
    jti: F2(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: e,
    version: Mv,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = Yn.SECP256K1Client.derivePublicKey(t);
  c.public_keys = [d];
  const h = $w(d);
  return c.iss = Bv(h), new Yn.TokenSigner("ES256k", t).sign(c);
}
async function h0(t, e) {
  const n = Tc(Me(e)), r = JSON.parse(n), s = await Tw(t, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function Hv(t) {
  const e = Yn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new Yn.TokenVerifier("ES256k", r).verify(t);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Uv(t) {
  const e = Yn.decodeToken(t).payload;
  if (typeof e == "string")
    throw new Error("Unexpected token payload type of string");
  const n = e.public_keys, r = ym(e.iss);
  if (n.length === 1) {
    if ($w(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Ov(t) {
  const e = Yn.decodeToken(t).payload;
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
function Dv(t) {
  const e = Yn.decodeToken(t).payload;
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
function Fv(t) {
  const e = [
    Dv(t),
    Ov(t),
    Hv(t),
    Uv(t)
  ];
  return Promise.resolve(e.every((n) => n));
}
const p0 = "1.0.0";
class Ko {
  constructor(e) {
    this.version = p0, this.userData = e.userData, this.transitKey = e.transitKey, this.etags = e.etags ? e.etags : {};
  }
  static fromJSON(e) {
    if (e.version !== p0)
      throw new zd(`JSON data version ${e.version} not supported by SessionData`);
    const n = {
      coreNode: e.coreNode,
      userData: e.userData,
      transitKey: e.transitKey,
      etags: e.etags
    };
    return new Ko(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class wm {
  constructor(e) {
    if (e) {
      const n = new Ko(e);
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
class g0 extends wm {
  constructor(e) {
    super(e), this.sessionData || this.setSessionData(new Ko({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Wy("No session data was found.");
    return this.sessionData;
  }
  setSessionData(e) {
    return this.sessionData = e, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Ko({})), !0;
  }
}
class y0 extends wm {
  constructor(e) {
    if (super(e), e && e.storeOptions && e.storeOptions.localStorageKey && typeof e.storeOptions.localStorageKey == "string" ? this.key = e.storeOptions.localStorageKey : this.key = P2, !localStorage.getItem(this.key)) {
      const r = new Ko({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const e = localStorage.getItem(this.key);
    if (!e)
      throw new Wy("No session data was found in localStorage");
    const n = JSON.parse(e);
    return Ko.fromJSON(n);
  }
  setSessionData(e) {
    return localStorage.setItem(this.key, e.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Ko({})), !0;
  }
}
var yc;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(yc || (yc = {}));
var Rl;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Rl || (Rl = {}));
yc.Mainnet;
var Gs;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Gs || (Gs = {}));
var ks;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ks || (ks = {}));
Gs.Mainnet;
const mm = {
  chainId: yc.Mainnet,
  transactionVersion: Gs.Mainnet,
  peerNetworkId: Rl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: ks.MainnetSingleSig,
    multiSig: ks.MainnetMultiSig
  },
  client: { baseUrl: Zy }
}, Jd = {
  chainId: yc.Testnet,
  transactionVersion: Gs.Testnet,
  peerNetworkId: Rl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: ks.TestnetSingleSig,
    multiSig: ks.TestnetMultiSig
  },
  client: { baseUrl: Jy }
}, $l = {
  ...Jd,
  addressVersion: { ...Jd.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Qy }
}, jv = {
  ...$l,
  addressVersion: { ...$l.addressVersion },
  client: { ...$l.client }
};
function Rv(t) {
  switch (t) {
    case "mainnet":
      return mm;
    case "testnet":
      return Jd;
    case "devnet":
      return $l;
    case "mocknet":
      return jv;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function bm(t) {
  return typeof t == "string" ? Rv(t) : t;
}
var w0;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(w0 || (w0 = {}));
var m0;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(m0 || (m0 = {}));
var Wr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Wr || (Wr = {}));
const ed = ["onChainOnly", "offChainOnly", "any"];
ed[0] + "", Wr.OnChainOnly, ed[1] + "", Wr.OffChainOnly, ed[2] + "", Wr.Any, Wr.OnChainOnly + "", Wr.OnChainOnly, Wr.OffChainOnly + "", Wr.OffChainOnly, Wr.Any + "", Wr.Any;
var b0;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(b0 || (b0 = {}));
var x0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(x0 || (x0 = {}));
var S0;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(S0 || (S0 = {}));
var zs;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(zs || (zs = {}));
var v0;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(v0 || (v0 = {}));
var k0;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(k0 || (k0 = {}));
var A0;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(A0 || (A0 = {}));
var E0;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(E0 || (E0 = {}));
var $0;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})($0 || ($0 = {}));
var I0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(I0 || (I0 = {}));
var L0;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(L0 || (L0 = {}));
var C0;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(C0 || (C0 = {}));
var T0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(T0 || (T0 = {}));
function Qd(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function zv(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function xm(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function Vv(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Qd(t.outputLen), Qd(t.blockLen);
}
function Gv(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function Kv(t, e) {
  xm(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ai = {
  number: Qd,
  bool: zv,
  bytes: xm,
  hash: Vv,
  exists: Gv,
  output: Kv
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const nd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), gs = (t, e) => t << 32 - e | t >>> e, Xv = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Xv)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function qv(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function dh(t) {
  if (typeof t == "string" && (t = qv(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Sm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Pi(t) {
  const e = (r) => t().update(dh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let vm = class extends Sm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ai.hash(e);
    const r = dh(n);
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
    return ai.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    ai.exists(this), ai.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
const km = (t, e, n) => new vm(t, e).update(n).digest();
km.create = (t, e) => new vm(t, e);
function Yv(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let fh = class extends Sm {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = nd(this.buffer);
  }
  update(e) {
    ai.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = dh(e);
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
    ai.exists(this), ai.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Yv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = nd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const Wv = (t, e, n) => t & e ^ ~t & n, Zv = (t, e, n) => t & e ^ t & n ^ e & n, Jv = new Uint32Array([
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
let Am = class extends fh {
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
      const w = vo[u - 15], m = vo[u - 2], S = gs(w, 7) ^ gs(w, 18) ^ w >>> 3, b = gs(m, 17) ^ gs(m, 19) ^ m >>> 10;
      vo[u] = b + vo[u - 7] + S + vo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = gs(a, 6) ^ gs(a, 11) ^ gs(a, 25), m = h + w + Wv(a, c, d) + Jv[u] + vo[u] | 0, b = (gs(r, 2) ^ gs(r, 13) ^ gs(r, 22)) + Zv(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    vo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Qv = class extends Am {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Em = Pi(() => new Am());
Pi(() => new Qv());
var Hi = {}, hh = {};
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
    for (let m = i.length - 1; m >= 0; m--)
      if (d < 4) {
        const S = n.indexOf(i[m]) >> d;
        let b = 0;
        m !== 0 && (b = n.indexOf(i[m - 1]));
        const $ = 1 + d, H = b % (1 << $) << 5 - $, O = t.c32[S + H];
        d = $, c.unshift(O);
      } else
        d = 0;
    let h = 0;
    for (let m = 0; m < c.length && c[m] === "0"; m++)
      h++;
    c = c.slice(h);
    const u = new TextDecoder().decode((0, e.hexToBytes)(i)).match(/^\u0000*/), w = u ? u[0].length : 0;
    for (let m = 0; m < w; m++)
      c.unshift(t.c32[0]);
    if (a) {
      const m = a - c.length;
      for (let S = 0; S < m; S++)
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
    let h = [], u = 0, w = 0;
    for (let b = i.length - 1; b >= 0; b--) {
      w === 4 && (h.unshift(n[u]), w = 0, u = 0);
      const H = (t.c32.indexOf(i[b]) << w) + u, O = n[H % 16];
      if (w += 1, u = H >> 4, u > 1 << w)
        throw new Error("Panic error in decoding.");
      h.unshift(O);
    }
    h.unshift(n[u]), h.length % 2 === 1 && h.unshift("0");
    let m = 0;
    for (let b = 0; b < h.length && h[b] === "0"; b++)
      m++;
    h = h.slice(m - m % 2);
    let S = h.join("");
    for (let b = 0; b < d; b++)
      S = `00${S}`;
    if (a) {
      const b = a * 2 - S.length;
      for (let $ = 0; $ < b; $ += 2)
        S = `00${S}`;
    }
    return S;
  }
  t.c32decode = o;
})(hh);
var Si = {};
Object.defineProperty(Si, "__esModule", { value: !0 });
Si.c32checkDecode = Si.c32checkEncode = void 0;
const B0 = _r, _0 = Ys, uc = hh;
function $m(t) {
  const e = (0, B0.sha256)((0, B0.sha256)((0, _0.hexToBytes)(t)));
  return (0, _0.bytesToHex)(e.slice(0, 4));
}
function tk(t, e) {
  if (t < 0 || t >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!e.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  e = e.toLowerCase(), e.length % 2 !== 0 && (e = `0${e}`);
  let n = t.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = $m(`${n}${e}`), s = (0, uc.c32encode)(`${e}${r}`);
  return `${uc.c32[t]}${s}`;
}
Si.c32checkEncode = tk;
function ek(t) {
  t = (0, uc.c32normalize)(t);
  const e = (0, uc.c32decode)(t.slice(1)), n = t[0], r = uc.c32.indexOf(n), s = e.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), $m(`${o}${e.substring(0, e.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, e.substring(0, e.length - 8)];
}
Si.c32checkDecode = ek;
var Im = {}, Aa = {};
Object.defineProperty(Aa, "__esModule", { value: !0 });
Aa.decode = Aa.encode = void 0;
const zl = _r, M0 = Ys, Lm = Sw, Cm = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function nk(t, e = "00") {
  const n = typeof t == "string" ? (0, M0.hexToBytes)(t) : t, r = typeof e == "string" ? (0, M0.hexToBytes)(e) : t;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, zl.sha256)((0, zl.sha256)(new Uint8Array([...r, ...n])));
  return Lm(Cm).encode([...r, ...n, ...s.slice(0, 4)]);
}
Aa.encode = nk;
function rk(t) {
  const e = Lm(Cm).decode(t), n = e.slice(0, 1), r = e.slice(1, -4), s = (0, zl.sha256)((0, zl.sha256)(new Uint8Array([...n, ...r])));
  return e.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Aa.decode = rk;
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.c32ToB58 = t.b58ToC32 = t.c32addressDecode = t.c32address = t.versions = void 0;
  const e = Si, n = Aa, r = Ys;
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
  function a(h) {
    if (h.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (h[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, e.c32checkDecode)(h.slice(1));
  }
  t.c32addressDecode = a;
  function c(h, u = -1) {
    const w = n.decode(h), m = (0, r.bytesToHex)(w.data), S = parseInt((0, r.bytesToHex)(w.prefix), 16);
    let b;
    return u < 0 ? (b = S, s[S] !== void 0 && (b = s[S])) : b = u, i(b, m);
  }
  t.b58ToC32 = c;
  function d(h, u = -1) {
    const w = a(h), m = w[0], S = w[1];
    let b;
    u < 0 ? (b = m, o[m] !== void 0 && (b = o[m])) : b = u;
    let $ = b.toString(16);
    return $.length === 1 && ($ = `0${$}`), n.encode(S, $);
  }
  t.c32ToB58 = d;
})(Im);
(function(t) {
  Object.defineProperty(t, "__esModule", { value: !0 }), t.b58ToC32 = t.c32ToB58 = t.versions = t.c32normalize = t.c32addressDecode = t.c32address = t.c32checkDecode = t.c32checkEncode = t.c32decode = t.c32encode = void 0;
  const e = hh;
  Object.defineProperty(t, "c32encode", { enumerable: !0, get: function() {
    return e.c32encode;
  } }), Object.defineProperty(t, "c32decode", { enumerable: !0, get: function() {
    return e.c32decode;
  } }), Object.defineProperty(t, "c32normalize", { enumerable: !0, get: function() {
    return e.c32normalize;
  } });
  const n = Si;
  Object.defineProperty(t, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(t, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Im;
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
})(Hi);
function sk(t, e) {
  switch (e = bm(e ?? mm), t) {
    case zs.P2PKH:
      switch (e.transactionVersion) {
        case Gs.Mainnet:
          return ks.MainnetSingleSig;
        case Gs.Testnet:
          return ks.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    case zs.P2SH:
    case zs.P2SHNonSequential:
    case zs.P2WPKH:
    case zs.P2WSH:
    case zs.P2WSHNonSequential:
      switch (e.transactionVersion) {
        case Gs.Mainnet:
          return ks.MainnetMultiSig;
        case Gs.Testnet:
          return ks.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${e.transactionVersion} for hashMode ${t}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${t}`);
  }
}
const ok = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Tm = Uint8Array.from({ length: 16 }, (t, e) => e), ik = Tm.map((t) => (9 * t + 5) % 16);
let ph = [Tm], gh = [ik];
for (let t = 0; t < 4; t++)
  for (let e of [ph, gh])
    e.push(e[t].map((n) => ok[n]));
const Bm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), ak = ph.map((t, e) => t.map((n) => Bm[e][n])), ck = gh.map((t, e) => t.map((n) => Bm[e][n])), lk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), uk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Qc = (t, e) => t << e | t >>> 32 - e;
function N0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const tl = new Uint32Array(16);
let dk = class extends fh {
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
    for (let m = 0; m < 16; m++, n += 4)
      tl[m] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, w = u;
    for (let m = 0; m < 5; m++) {
      const S = 4 - m, b = lk[m], $ = uk[m], H = ph[m], O = gh[m], k = ak[m], L = ck[m];
      for (let _ = 0; _ < 16; _++) {
        const X = Qc(r + N0(m, o, a, d) + tl[H[_]] + b, k[_]) + u | 0;
        r = u, u = d, d = Qc(a, 10) | 0, a = o, o = X;
      }
      for (let _ = 0; _ < 16; _++) {
        const X = Qc(s + N0(S, i, c, h) + tl[O[_]] + $, L[_]) + w | 0;
        s = w, w = h, h = Qc(c, 10) | 0, c = i, i = X;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const fk = Pi(() => new dk()), el = BigInt(2 ** 32 - 1), tf = BigInt(32);
function _m(t, e = !1) {
  return e ? { h: Number(t & el), l: Number(t >> tf & el) } : { h: Number(t >> tf & el) | 0, l: Number(t & el) | 0 };
}
function hk(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = _m(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const pk = (t, e) => BigInt(t >>> 0) << tf | BigInt(e >>> 0), gk = (t, e, n) => t >>> n, yk = (t, e, n) => t << 32 - n | e >>> n, wk = (t, e, n) => t >>> n | e << 32 - n, mk = (t, e, n) => t << 32 - n | e >>> n, bk = (t, e, n) => t << 64 - n | e >>> n - 32, xk = (t, e, n) => t >>> n - 32 | e << 64 - n, Sk = (t, e) => e, vk = (t, e) => t, kk = (t, e, n) => t << n | e >>> 32 - n, Ak = (t, e, n) => e << n | t >>> 32 - n, Ek = (t, e, n) => e << n - 32 | t >>> 64 - n, $k = (t, e, n) => t << n - 32 | e >>> 64 - n;
function Ik(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Lk = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), Ck = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, Tk = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), Bk = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, _k = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), Mk = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, fe = {
  fromBig: _m,
  split: hk,
  toBig: pk,
  shrSH: gk,
  shrSL: yk,
  rotrSH: wk,
  rotrSL: mk,
  rotrBH: bk,
  rotrBL: xk,
  rotr32H: Sk,
  rotr32L: vk,
  rotlSH: kk,
  rotlSL: Ak,
  rotlBH: Ek,
  rotlBL: $k,
  add: Ik,
  add3L: Lk,
  add3H: Ck,
  add4L: Tk,
  add4H: Bk,
  add5H: Mk,
  add5L: _k
}, [Nk, Pk] = fe.split([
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
let Su = class extends fh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      ko[k] = e.getUint32(n), Ao[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = ko[k - 15] | 0, _ = Ao[k - 15] | 0, X = fe.rotrSH(L, _, 1) ^ fe.rotrSH(L, _, 8) ^ fe.shrSH(L, _, 7), W = fe.rotrSL(L, _, 1) ^ fe.rotrSL(L, _, 8) ^ fe.shrSL(L, _, 7), Q = ko[k - 2] | 0, q = Ao[k - 2] | 0, p = fe.rotrSH(Q, q, 19) ^ fe.rotrBH(Q, q, 61) ^ fe.shrSH(Q, q, 6), A = fe.rotrSL(Q, q, 19) ^ fe.rotrBL(Q, q, 61) ^ fe.shrSL(Q, q, 6), M = fe.add4L(W, A, Ao[k - 7], Ao[k - 16]), C = fe.add4H(M, X, p, ko[k - 7], ko[k - 16]);
      ko[k] = C | 0, Ao[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = fe.rotrSH(u, w, 14) ^ fe.rotrSH(u, w, 18) ^ fe.rotrBH(u, w, 41), _ = fe.rotrSL(u, w, 14) ^ fe.rotrSL(u, w, 18) ^ fe.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = fe.add5L(O, _, W, Pk[k], Ao[k]), q = fe.add5H(Q, H, L, X, Nk[k], ko[k]), p = Q | 0, A = fe.rotrSH(r, s, 28) ^ fe.rotrBH(r, s, 34) ^ fe.rotrBH(r, s, 39), M = fe.rotrSL(r, s, 28) ^ fe.rotrBL(r, s, 34) ^ fe.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = fe.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = fe.add3L(p, M, G);
      r = fe.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = fe.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = fe.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = fe.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = fe.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = fe.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = fe.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = fe.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = fe.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    ko.fill(0), Ao.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Hk = class extends Su {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, Uk = class extends Su {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Ok = class extends Su {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Pi(() => new Su());
Pi(() => new Hk());
Pi(() => new Uk());
Pi(() => new Ok());
var Vl = { exports: {} };
Vl.exports;
(function(t, e) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", c = "[object Date]", d = "[object Error]", h = "[object Function]", u = "[object GeneratorFunction]", w = "[object Map]", m = "[object Number]", S = "[object Object]", b = "[object Promise]", $ = "[object RegExp]", H = "[object Set]", O = "[object String]", k = "[object Symbol]", L = "[object WeakMap]", _ = "[object ArrayBuffer]", X = "[object DataView]", W = "[object Float32Array]", Q = "[object Float64Array]", q = "[object Int8Array]", p = "[object Int16Array]", A = "[object Int32Array]", M = "[object Uint8Array]", C = "[object Uint8ClampedArray]", G = "[object Uint16Array]", R = "[object Uint32Array]", at = /[\\^$.*+?()[\]{}|]/g, wt = /\w*$/, _t = /^\[object .+?Constructor\]$/, T = /^(?:0|[1-9]\d*)$/, N = {};
  N[o] = N[i] = N[_] = N[X] = N[a] = N[c] = N[W] = N[Q] = N[q] = N[p] = N[A] = N[w] = N[m] = N[S] = N[$] = N[H] = N[O] = N[k] = N[M] = N[C] = N[G] = N[R] = !0, N[d] = N[h] = N[L] = !1;
  var it = typeof fr == "object" && fr && fr.Object === Object && fr, Nt = typeof self == "object" && self && self.Object === Object && self, ut = it || Nt || Function("return this")(), Pt = e && !e.nodeType && e, Zt = Pt && !0 && t && !t.nodeType && t, mt = Zt && Zt.exports === Pt;
  function j(v, F) {
    return v.set(F[0], F[1]), v;
  }
  function et(v, F) {
    return v.add(F), v;
  }
  function It(v, F) {
    for (var Z = -1, Ct = v ? v.length : 0; ++Z < Ct && F(v[Z], Z, v) !== !1; )
      ;
    return v;
  }
  function ht(v, F) {
    for (var Z = -1, Ct = F.length, yn = v.length; ++Z < Ct; )
      v[yn + Z] = F[Z];
    return v;
  }
  function pt(v, F, Z, Ct) {
    for (var yn = -1, Nn = v ? v.length : 0; ++yn < Nn; )
      Z = F(Z, v[yn], yn, v);
    return Z;
  }
  function xt(v, F) {
    for (var Z = -1, Ct = Array(v); ++Z < v; )
      Ct[Z] = F(Z);
    return Ct;
  }
  function jt(v, F) {
    return v == null ? void 0 : v[F];
  }
  function _e(v) {
    var F = !1;
    if (v != null && typeof v.toString != "function")
      try {
        F = !!(v + "");
      } catch {
      }
    return F;
  }
  function Ee(v) {
    var F = -1, Z = Array(v.size);
    return v.forEach(function(Ct, yn) {
      Z[++F] = [yn, Ct];
    }), Z;
  }
  function dt(v, F) {
    return function(Z) {
      return v(F(Z));
    };
  }
  function Qt(v) {
    var F = -1, Z = Array(v.size);
    return v.forEach(function(Ct) {
      Z[++F] = Ct;
    }), Z;
  }
  var Ne = Array.prototype, qe = Function.prototype, sn = Object.prototype, Ce = ut["__core-js_shared__"], P = function() {
    var v = /[^.]+$/.exec(Ce && Ce.keys && Ce.keys.IE_PROTO || "");
    return v ? "Symbol(src)_1." + v : "";
  }(), U = qe.toString, st = sn.hasOwnProperty, J = sn.toString, rt = RegExp(
    "^" + U.call(st).replace(at, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), ce = mt ? ut.Buffer : void 0, zt = ut.Symbol, ie = ut.Uint8Array, Ue = dt(Object.getPrototypeOf, Object), ee = Object.create, Mt = sn.propertyIsEnumerable, nn = Ne.splice, on = Object.getOwnPropertySymbols, ke = ce ? ce.isBuffer : void 0, Rn = dt(Object.keys, Object), Wn = Ar(ut, "DataView"), je = Ar(ut, "Map"), Ye = Ar(ut, "Promise"), Tn = Ar(ut, "Set"), Te = Ar(ut, "WeakMap"), rn = Ar(Object, "create"), Bs = ar(Wn), Xr = ar(je), E = ar(Ye), z = ar(Tn), K = ar(Te), V = zt ? zt.prototype : void 0, ot = V ? V.valueOf : void 0;
  function ft(v) {
    var F = -1, Z = v ? v.length : 0;
    for (this.clear(); ++F < Z; ) {
      var Ct = v[F];
      this.set(Ct[0], Ct[1]);
    }
  }
  function Vt() {
    this.__data__ = rn ? rn(null) : {};
  }
  function Ht(v) {
    return this.has(v) && delete this.__data__[v];
  }
  function Jt(v) {
    var F = this.__data__;
    if (rn) {
      var Z = F[v];
      return Z === r ? void 0 : Z;
    }
    return st.call(F, v) ? F[v] : void 0;
  }
  function Re(v) {
    var F = this.__data__;
    return rn ? F[v] !== void 0 : st.call(F, v);
  }
  function le(v, F) {
    var Z = this.__data__;
    return Z[v] = rn && F === void 0 ? r : F, this;
  }
  ft.prototype.clear = Vt, ft.prototype.delete = Ht, ft.prototype.get = Jt, ft.prototype.has = Re, ft.prototype.set = le;
  function $e(v) {
    var F = -1, Z = v ? v.length : 0;
    for (this.clear(); ++F < Z; ) {
      var Ct = v[F];
      this.set(Ct[0], Ct[1]);
    }
  }
  function Ie() {
    this.__data__ = [];
  }
  function ve(v) {
    var F = this.__data__, Z = qr(F, v);
    if (Z < 0)
      return !1;
    var Ct = F.length - 1;
    return Z == Ct ? F.pop() : nn.call(F, Z, 1), !0;
  }
  function vn(v) {
    var F = this.__data__, Z = qr(F, v);
    return Z < 0 ? void 0 : F[Z][1];
  }
  function kn(v) {
    return qr(this.__data__, v) > -1;
  }
  function dn(v, F) {
    var Z = this.__data__, Ct = qr(Z, v);
    return Ct < 0 ? Z.push([v, F]) : Z[Ct][1] = F, this;
  }
  $e.prototype.clear = Ie, $e.prototype.delete = ve, $e.prototype.get = vn, $e.prototype.has = kn, $e.prototype.set = dn;
  function Pe(v) {
    var F = -1, Z = v ? v.length : 0;
    for (this.clear(); ++F < Z; ) {
      var Ct = v[F];
      this.set(Ct[0], Ct[1]);
    }
  }
  function as() {
    this.__data__ = {
      hash: new ft(),
      map: new (je || $e)(),
      string: new ft()
    };
  }
  function cs(v) {
    return Yr(this, v).delete(v);
  }
  function oe(v) {
    return Yr(this, v).get(v);
  }
  function B(v) {
    return Yr(this, v).has(v);
  }
  function te(v, F) {
    return Yr(this, v).set(v, F), this;
  }
  Pe.prototype.clear = as, Pe.prototype.delete = cs, Pe.prototype.get = oe, Pe.prototype.has = B, Pe.prototype.set = te;
  function Je(v) {
    this.__data__ = new $e(v);
  }
  function Zs() {
    this.__data__ = new $e();
  }
  function Or(v) {
    return this.__data__.delete(v);
  }
  function Mn(v) {
    return this.__data__.get(v);
  }
  function Zn(v) {
    return this.__data__.has(v);
  }
  function Zo(v, F) {
    var Z = this.__data__;
    if (Z instanceof $e) {
      var Ct = Z.__data__;
      if (!je || Ct.length < n - 1)
        return Ct.push([v, F]), this;
      Z = this.__data__ = new Pe(Ct);
    }
    return Z.set(v, F), this;
  }
  Je.prototype.clear = Zs, Je.prototype.delete = Or, Je.prototype.get = Mn, Je.prototype.has = Zn, Je.prototype.set = Zo;
  function Js(v, F) {
    var Z = so(v) || Hs(v) ? xt(v.length, String) : [], Ct = Z.length, yn = !!Ct;
    for (var Nn in v)
      st.call(v, Nn) && !(yn && (Nn == "length" || no(Nn, Ct))) && Z.push(Nn);
    return Z;
  }
  function Qs(v, F, Z) {
    var Ct = v[F];
    (!(st.call(v, F) && zi(Ct, Z)) || Z === void 0 && !(F in v)) && (v[F] = Z);
  }
  function qr(v, F) {
    for (var Z = v.length; Z--; )
      if (zi(v[Z][0], F))
        return Z;
    return -1;
  }
  function Fa(v, F) {
    return v && zn(F, Bt(F), v);
  }
  function ls(v, F, Z, Ct, yn, Nn, Dr) {
    var Gn;
    if (Ct && (Gn = Nn ? Ct(v, yn, Nn, Dr) : Ct(v)), Gn !== void 0)
      return Gn;
    if (!tt(v))
      return v;
    var Vi = so(v);
    if (Vi) {
      if (Gn = ei(v), !F)
        return pr(v, Gn);
    } else {
      var oo = ir(v), xe = oo == h || oo == u;
      if (Y(v))
        return Ms(v, F);
      if (oo == S || oo == o || xe && !Nn) {
        if (_e(v))
          return Nn ? v : {};
        if (Gn = An(xe ? {} : v), !F)
          return ti(v, Fa(Gn, v));
      } else {
        if (!N[oo])
          return Nn ? v : {};
        Gn = eo(v, oo, ls, F);
      }
    }
    Dr || (Dr = new Je());
    var Gi = Dr.get(v);
    if (Gi)
      return Gi;
    if (Dr.set(v, Gn), !Vi)
      var Uc = Z ? fs(v) : Bt(v);
    return It(Uc || v, function(Ra, Ki) {
      Uc && (Ki = Ra, Ra = v[Ki]), Qs(Gn, Ki, ls(Ra, F, Z, Ct, Ki, v, Dr));
    }), Gn;
  }
  function _s(v) {
    return tt(v) ? ee(v) : {};
  }
  function vr(v, F, Z) {
    var Ct = F(v);
    return so(v) ? Ct : ht(Ct, Z(v));
  }
  function Ae(v) {
    return J.call(v);
  }
  function Jo(v) {
    if (!tt(v) || Ps(v))
      return !1;
    var F = lt(v) || _e(v) ? rt : _t;
    return F.test(ar(v));
  }
  function ji(v) {
    if (!Vn(v))
      return Rn(v);
    var F = [];
    for (var Z in Object(v))
      st.call(v, Z) && Z != "constructor" && F.push(Z);
    return F;
  }
  function Ms(v, F) {
    if (F)
      return v.slice();
    var Z = new v.constructor(v.length);
    return v.copy(Z), Z;
  }
  function us(v) {
    var F = new v.constructor(v.byteLength);
    return new ie(F).set(new ie(v)), F;
  }
  function kr(v, F) {
    var Z = F ? us(v.buffer) : v.buffer;
    return new v.constructor(Z, v.byteOffset, v.byteLength);
  }
  function ds(v, F, Z) {
    var Ct = F ? Z(Ee(v), !0) : Ee(v);
    return pt(Ct, j, new v.constructor());
  }
  function Ns(v) {
    var F = new v.constructor(v.source, wt.exec(v));
    return F.lastIndex = v.lastIndex, F;
  }
  function to(v, F, Z) {
    var Ct = F ? Z(Qt(v), !0) : Qt(v);
    return pt(Ct, et, new v.constructor());
  }
  function Ri(v) {
    return ot ? Object(ot.call(v)) : {};
  }
  function Qo(v, F) {
    var Z = F ? us(v.buffer) : v.buffer;
    return new v.constructor(Z, v.byteOffset, v.length);
  }
  function pr(v, F) {
    var Z = -1, Ct = v.length;
    for (F || (F = Array(Ct)); ++Z < Ct; )
      F[Z] = v[Z];
    return F;
  }
  function zn(v, F, Z, Ct) {
    Z || (Z = {});
    for (var yn = -1, Nn = F.length; ++yn < Nn; ) {
      var Dr = F[yn], Gn = void 0;
      Qs(Z, Dr, Gn === void 0 ? v[Dr] : Gn);
    }
    return Z;
  }
  function ti(v, F) {
    return zn(v, fn(v), F);
  }
  function fs(v) {
    return vr(v, Bt, fn);
  }
  function Yr(v, F) {
    var Z = v.__data__;
    return ro(F) ? Z[typeof F == "string" ? "string" : "hash"] : Z.map;
  }
  function Ar(v, F) {
    var Z = jt(v, F);
    return Jo(Z) ? Z : void 0;
  }
  var fn = on ? dt(on, Object) : Kt, ir = Ae;
  (Wn && ir(new Wn(new ArrayBuffer(1))) != X || je && ir(new je()) != w || Ye && ir(Ye.resolve()) != b || Tn && ir(new Tn()) != H || Te && ir(new Te()) != L) && (ir = function(v) {
    var F = J.call(v), Z = F == S ? v.constructor : void 0, Ct = Z ? ar(Z) : void 0;
    if (Ct)
      switch (Ct) {
        case Bs:
          return X;
        case Xr:
          return w;
        case E:
          return b;
        case z:
          return H;
        case K:
          return L;
      }
    return F;
  });
  function ei(v) {
    var F = v.length, Z = v.constructor(F);
    return F && typeof v[0] == "string" && st.call(v, "index") && (Z.index = v.index, Z.input = v.input), Z;
  }
  function An(v) {
    return typeof v.constructor == "function" && !Vn(v) ? _s(Ue(v)) : {};
  }
  function eo(v, F, Z, Ct) {
    var yn = v.constructor;
    switch (F) {
      case _:
        return us(v);
      case a:
      case c:
        return new yn(+v);
      case X:
        return kr(v, Ct);
      case W:
      case Q:
      case q:
      case p:
      case A:
      case M:
      case C:
      case G:
      case R:
        return Qo(v, Ct);
      case w:
        return ds(v, Ct, Z);
      case m:
      case O:
        return new yn(v);
      case $:
        return Ns(v);
      case H:
        return to(v, Ct, Z);
      case k:
        return Ri(v);
    }
  }
  function no(v, F) {
    return F = F ?? s, !!F && (typeof v == "number" || T.test(v)) && v > -1 && v % 1 == 0 && v < F;
  }
  function ro(v) {
    var F = typeof v;
    return F == "string" || F == "number" || F == "symbol" || F == "boolean" ? v !== "__proto__" : v === null;
  }
  function Ps(v) {
    return !!P && P in v;
  }
  function Vn(v) {
    var F = v && v.constructor, Z = typeof F == "function" && F.prototype || sn;
    return v === Z;
  }
  function ar(v) {
    if (v != null) {
      try {
        return U.call(v);
      } catch {
      }
      try {
        return v + "";
      } catch {
      }
    }
    return "";
  }
  function ja(v) {
    return ls(v, !0, !0);
  }
  function zi(v, F) {
    return v === F || v !== v && F !== F;
  }
  function Hs(v) {
    return I(v) && st.call(v, "callee") && (!Mt.call(v, "callee") || J.call(v) == o);
  }
  var so = Array.isArray;
  function x(v) {
    return v != null && Gt(v.length) && !lt(v);
  }
  function I(v) {
    return Ot(v) && x(v);
  }
  var Y = ke || be;
  function lt(v) {
    var F = tt(v) ? J.call(v) : "";
    return F == h || F == u;
  }
  function Gt(v) {
    return typeof v == "number" && v > -1 && v % 1 == 0 && v <= s;
  }
  function tt(v) {
    var F = typeof v;
    return !!v && (F == "object" || F == "function");
  }
  function Ot(v) {
    return !!v && typeof v == "object";
  }
  function Bt(v) {
    return x(v) ? Js(v) : ji(v);
  }
  function Kt() {
    return [];
  }
  function be() {
    return !1;
  }
  t.exports = ja;
})(Vl, Vl.exports);
var Dk = Vl.exports;
const Mm = /* @__PURE__ */ Vy(Dk);
var ef;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(ef || (ef = {}));
function Fk(t, e) {
  return { type: ef.Address, version: t, hash160: e };
}
function jk(t) {
  return Hi.c32address(t.version, t.hash160);
}
const Rk = (t) => fk(Em(t)), zk = (t) => Wt(Rk(t));
Sn.hmacSha256Sync = (t, ...e) => {
  const n = km.create(Em, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Vk(t, e = "mainnet") {
  e = bm(e), t = typeof t == "string" ? Me(t) : t;
  const n = sk(zs.P2PKH, e), r = Fk(n, zk(t));
  return jk(r);
}
function Gk(t, e) {
  const n = Yn.decodeToken(t), r = n.payload;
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
  const s = r.issuer.publicKey, o = Vk(s);
  if (e !== s) {
    if (e !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new Yn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(t))
    throw new Error("Token verification failed");
  return n;
}
function Kk(t, e = null) {
  let n;
  e ? n = Gk(t, e) : n = Yn.decodeToken(t);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const P0 = "_blockstackDidCheckEchoReply", Xk = "echoReply", qk = "authContinuation";
function Yk(t) {
  return t ? (/^[?#]/.test(t) ? t.slice(1) : t).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function Wk() {
  let t;
  if (typeof self < "u")
    t = self;
  else if (typeof window < "u")
    t = window;
  else
    return !1;
  if (!t.location || !t.localStorage)
    return !1;
  const e = t[P0];
  if (typeof e == "boolean")
    return e;
  const n = Yk(t.location.search), r = n[Xk];
  if (r) {
    t[P0] = !0;
    const s = `echo-reply-${r}`;
    return t.localStorage.setItem(s, "success"), t.setTimeout(() => {
      const o = n[qk];
      t.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class nf {
  constructor(e) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), e && e.appConfig)
      this.appConfig = e.appConfig;
    else if (n)
      this.appConfig = new tw();
    else
      throw new U2("You need to specify options.appConfig");
    e && e.sessionStore ? this.store = e.sessionStore : n ? e ? this.store = new y0(e.sessionOptions) : this.store = new y0() : e ? this.store = new g0(e.sessionOptions) : this.store = new g0();
  }
  makeAuthRequestToken(e, n, r, s, o, i = D2().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new zd("Missing AppConfig");
    return e = e || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, o = o || c.appDomain, Pv(e, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const e = this.store.getSessionData(), n = Nv();
    return e.transitKey = n, this.store.setSessionData(e), n;
  }
  getAuthResponseToken() {
    var r;
    const e = (r = Zf("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(e).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (Wk())
        return ia.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (e) {
      ia.error(`Error checking for protocol echo reply isSignInPending: ${e}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(e = this.getAuthResponseToken(), n = cx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Rc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = Yn.decodeToken(e).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Fv(e))
      throw new Rc("Invalid authentication response.");
    let a = o.private_key, c = o.core_token;
    if (Wu(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await h0(s, o.private_key);
          } catch {
            if (ia.warn("Failed decryption of appPrivateKey, will try to use as given"), !Sn.isValidPrivateKey(o.private_key))
              throw new Rc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await h0(s, c);
          } catch {
            ia.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Rc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = Z2, h;
    Wu(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Wu(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: ym(o.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: e,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, w = o.profile_url;
    if (!u.profile && w) {
      const m = await n(w);
      if (!m.ok)
        u.profile = Object.assign({}, N2);
      else {
        const S = await m.text(), b = JSON.parse(S);
        u.profile = Kk(b[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const e = this.store.getSessionData().userData;
    if (!e)
      throw new zd("No user data found. Did the user sign in?");
    return e;
  }
  encryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), ZS(e, r);
  }
  decryptContent(e, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), JS(e, r);
  }
  signUserOut(e) {
    this.store.deleteSessionData(), e && typeof location < "u" && location.href && (location.href = e);
  }
}
nf.prototype.makeAuthRequest = nf.prototype.makeAuthRequestToken;
const Zk = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], Jk = (t = []) => {
  if (typeof window > "u")
    return [];
  const e = Zk(), n = t.filter((r) => e.find((o) => o.id === r.id) ? !1 : !!vu(r.id));
  return e.concat(n);
}, vu = (t) => t == null ? void 0 : t.split(".").reduce((e, n) => e == null ? void 0 : e[n], window), Nm = "STX_PROVIDER", vi = () => typeof window > "u" ? null : window.localStorage.getItem(Nm), Qk = (t) => {
  typeof window < "u" && window.localStorage.setItem(Nm, t);
}, tA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function eA(t, e) {
  const n = {};
  return Object.assign(n, tA, e), await fetch(t, n);
}
function nA(t) {
  let e = eA, n = [];
  return t.length > 0 && typeof t[0] == "function" && (e = t.shift()), t.length > 0 && (n = t), { fetchLib: e, middlewares: n };
}
function rA(...t) {
  const { fetchLib: e, middlewares: n } = nA(t);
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
var Ea;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ea || (Ea = {}));
var ki;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(ki || (ki = {}));
var H0;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(H0 || (H0 = {}));
const sA = "https://api.mainnet.hiro.so", oA = "https://api.testnet.hiro.so", iA = "http://localhost:3999", aA = ["mainnet", "testnet", "devnet", "mocknet"];
class Ai {
  constructor(e) {
    this.version = ki.Mainnet, this.chainId = Ea.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === ki.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = e.url, this.fetchFn = e.fetchFn ?? rA();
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
Ai.fromName = (t) => {
  switch (t) {
    case "mainnet":
      return new rf();
    case "testnet":
      return new sf();
    case "devnet":
      return new cA();
    case "mocknet":
      return new Pm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${aA.join(", ")}`);
  }
};
Ai.fromNameOrNetwork = (t) => typeof t != "string" && "version" in t ? t : Ai.fromName(t);
class rf extends Ai {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? sA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = ki.Mainnet, this.chainId = Ea.Mainnet;
  }
}
class sf extends Ai {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? oA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = ki.Testnet, this.chainId = Ea.Testnet;
  }
}
class Pm extends Ai {
  constructor(e) {
    super({
      url: (e == null ? void 0 : e.url) ?? iA,
      fetchFn: e == null ? void 0 : e.fetchFn
    }), this.version = ki.Testnet, this.chainId = Ea.Testnet;
  }
}
const cA = Pm;
var Ei;
(function(t) {
  t[t.Mainnet = 1] = "Mainnet", t[t.Testnet = 2147483648] = "Testnet";
})(Ei || (Ei = {}));
var Gl;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})(Gl || (Gl = {}));
Ei.Mainnet;
var $i;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})($i || ($i = {}));
var Ii;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ii || (Ii = {}));
$i.Mainnet;
const lA = {
  chainId: Ei.Mainnet,
  transactionVersion: $i.Mainnet,
  peerNetworkId: Gl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ii.MainnetSingleSig,
    multiSig: Ii.MainnetMultiSig
  },
  client: { baseUrl: Zy }
}, of = {
  chainId: Ei.Testnet,
  transactionVersion: $i.Testnet,
  peerNetworkId: Gl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ii.TestnetSingleSig,
    multiSig: Ii.TestnetMultiSig
  },
  client: { baseUrl: Jy }
}, Il = {
  ...of,
  addressVersion: { ...of.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Qy }
}, uA = {
  ...Il,
  addressVersion: { ...Il.addressVersion },
  client: { ...Il.client }
};
function dA(t) {
  switch (t) {
    case "mainnet":
      return lA;
    case "testnet":
      return of;
    case "devnet":
      return Il;
    case "mocknet":
      return uA;
    default:
      throw new Error(`Unknown network name: ${t}`);
  }
}
function fA(t) {
  return typeof t == "string" ? dA(t) : t;
}
function hA(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const U0 = /* @__PURE__ */ new Map();
function Hm(t, e) {
  const n = U0.get(t);
  if (n !== void 0)
    return n(e);
  const r = hA(t);
  return U0.set(t, r), Hm(t, e);
}
let en = class {
  constructor(e) {
    this.consumed = 0, this.source = typeof e == "string" ? Me(e) : e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return sx(this.readBytes(4), 0);
  }
  readUInt8() {
    return nx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return tx(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Wt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Wt(n);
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
    if (Hm(e, r))
      return r;
    throw n(r);
  }
};
const pA = 128, gA = 128, Um = 16, hi = 32, af = 80, ku = 65, yA = 32, wA = 64, Kl = 34, mA = 1 + 16 * 1024 * 1024, bA = 165, xA = 16, SA = 16, vA = 20, kA = SA + 2 + vA, AA = kA + 4, EA = mA + (bA + xA * AA);
var Ve;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ve || (Ve = {}));
var cf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3", t[t.Clarity4 = 4] = "Clarity4", t[t.Clarity5 = 5] = "Clarity5", t[t.Clarity6 = 6] = "Clarity6";
})(cf || (cf = {}));
var Lr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Lr || (Lr = {}));
const rd = ["onChainOnly", "offChainOnly", "any"];
rd[0] + "", Lr.OnChainOnly, rd[1] + "", Lr.OffChainOnly, rd[2] + "", Lr.Any, Lr.OnChainOnly + "", Lr.OnChainOnly, Lr.OffChainOnly + "", Lr.OffChainOnly, Lr.Any + "", Lr.Any;
var Xl;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny", t[t.Originator = 3] = "Originator";
})(Xl || (Xl = {}));
var cn;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible", t[t.Staking = 3] = "Staking", t[t.PoX = 4] = "PoX";
})(cn || (cn = {}));
var bn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(bn || (bn = {}));
var We;
(function(t) {
  t[t.P2PKH = 0] = "P2PKH", t[t.P2SH = 1] = "P2SH", t[t.P2WPKH = 2] = "P2WPKH", t[t.P2WSH = 3] = "P2WSH", t[t.P2SHNonSequential = 5] = "P2SHNonSequential", t[t.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(We || (We = {}));
var pn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(pn || (pn = {}));
var dc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(dc || (dc = {}));
var lf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend", t[t.MaybeSent = 18] = "MaybeSent";
})(lf || (lf = {}));
var uf;
(function(t) {
  t[t.WillNotPerform = 48] = "WillNotPerform", t[t.MayPerform = 49] = "MayPerform", t[t.WillPerform = 50] = "WillPerform";
})(uf || (uf = {}));
var dr;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(dr || (dr = {}));
var O0;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(O0 || (O0 = {}));
var df;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended", t[t.ExtendedRuntime = 2] = "ExtendedRuntime", t[t.ExtendedReadCount = 3] = "ExtendedReadCount", t[t.ExtendedReadLength = 4] = "ExtendedReadLength", t[t.ExtendedWriteCount = 5] = "ExtendedWriteCount", t[t.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(df || (df = {}));
var ts;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ts || (ts = {}));
var D0;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.ServerFailureDatabase = "ServerFailureDatabase", t.ServerFailureOther = "ServerFailureOther";
})(D0 || (D0 = {}));
let Au = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, aa = class extends Au {
  constructor(e) {
    super(e);
  }
}, cr = class extends Au {
  constructor(e) {
    super(e);
  }
}, ql = class extends Au {
  constructor(e) {
    super(e);
  }
}, ci = class extends Au {
  constructor(e) {
    super(e);
  }
};
function ff(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function $A(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Om(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function IA(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  ff(t.outputLen), ff(t.blockLen);
}
function LA(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function CA(t, e) {
  Om(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const li = {
  number: ff,
  bool: $A,
  bytes: Om,
  hash: IA,
  exists: LA,
  output: CA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const sd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ys = (t, e) => t << 32 - e | t >>> e, TA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!TA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function BA(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function yh(t) {
  if (typeof t == "string" && (t = BA(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Dm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ui(t) {
  const e = (r) => t().update(yh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
let Fm = class extends Dm {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, li.hash(e);
    const r = yh(n);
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
const jm = (t, e, n) => new Fm(t, e).update(n).digest();
jm.create = (t, e) => new Fm(t, e);
function _A(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let wh = class extends Dm {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = sd(this.buffer);
  }
  update(e) {
    li.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = yh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = sd(e);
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
    _A(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = sd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const MA = (t, e, n) => t & e ^ ~t & n, NA = (t, e, n) => t & e ^ t & n ^ e & n, PA = new Uint32Array([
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
let Rm = class extends wh {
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
      const w = $o[u - 15], m = $o[u - 2], S = ys(w, 7) ^ ys(w, 18) ^ w >>> 3, b = ys(m, 17) ^ ys(m, 19) ^ m >>> 10;
      $o[u] = b + $o[u - 7] + S + $o[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = ys(a, 6) ^ ys(a, 11) ^ ys(a, 25), m = h + w + MA(a, c, d) + PA[u] + $o[u] | 0, b = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + NA(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    $o.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, HA = class extends Rm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const mh = Ui(() => new Rm());
Ui(() => new HA());
const UA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), zm = Uint8Array.from({ length: 16 }, (t, e) => e), OA = zm.map((t) => (9 * t + 5) % 16);
let bh = [zm], xh = [OA];
for (let t = 0; t < 4; t++)
  for (let e of [bh, xh])
    e.push(e[t].map((n) => UA[n]));
const Vm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), DA = bh.map((t, e) => t.map((n) => Vm[e][n])), FA = xh.map((t, e) => t.map((n) => Vm[e][n])), jA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), RA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), nl = (t, e) => t << e | t >>> 32 - e;
function F0(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const rl = new Uint32Array(16);
let zA = class extends wh {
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
    for (let m = 0; m < 16; m++, n += 4)
      rl[m] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, w = u;
    for (let m = 0; m < 5; m++) {
      const S = 4 - m, b = jA[m], $ = RA[m], H = bh[m], O = xh[m], k = DA[m], L = FA[m];
      for (let _ = 0; _ < 16; _++) {
        const X = nl(r + F0(m, o, a, d) + rl[H[_]] + b, k[_]) + u | 0;
        r = u, u = d, d = nl(a, 10) | 0, a = o, o = X;
      }
      for (let _ = 0; _ < 16; _++) {
        const X = nl(s + F0(S, i, c, h) + rl[O[_]] + $, L[_]) + w | 0;
        s = w, w = h, h = nl(c, 10) | 0, c = i, i = X;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    rl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const VA = Ui(() => new zA()), sl = BigInt(2 ** 32 - 1), hf = BigInt(32);
function Gm(t, e = !1) {
  return e ? { h: Number(t & sl), l: Number(t >> hf & sl) } : { h: Number(t >> hf & sl) | 0, l: Number(t & sl) | 0 };
}
function GA(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Gm(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const KA = (t, e) => BigInt(t >>> 0) << hf | BigInt(e >>> 0), XA = (t, e, n) => t >>> n, qA = (t, e, n) => t << 32 - n | e >>> n, YA = (t, e, n) => t >>> n | e << 32 - n, WA = (t, e, n) => t << 32 - n | e >>> n, ZA = (t, e, n) => t << 64 - n | e >>> n - 32, JA = (t, e, n) => t >>> n - 32 | e << 64 - n, QA = (t, e) => e, t3 = (t, e) => t, e3 = (t, e, n) => t << n | e >>> 32 - n, n3 = (t, e, n) => e << n | t >>> 32 - n, r3 = (t, e, n) => e << n - 32 | t >>> 64 - n, s3 = (t, e, n) => t << n - 32 | e >>> 64 - n;
function o3(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const i3 = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), a3 = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, c3 = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), l3 = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, u3 = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), d3 = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, he = {
  fromBig: Gm,
  split: GA,
  toBig: KA,
  shrSH: XA,
  shrSL: qA,
  rotrSH: YA,
  rotrSL: WA,
  rotrBH: ZA,
  rotrBL: JA,
  rotr32H: QA,
  rotr32L: t3,
  rotlSH: e3,
  rotlSL: n3,
  rotlBH: r3,
  rotlBL: s3,
  add: o3,
  add3L: i3,
  add3H: a3,
  add4L: c3,
  add4H: l3,
  add5H: d3,
  add5L: u3
}, [f3, h3] = he.split([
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
let Eu = class extends wh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Io[k] = e.getUint32(n), Lo[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Io[k - 15] | 0, _ = Lo[k - 15] | 0, X = he.rotrSH(L, _, 1) ^ he.rotrSH(L, _, 8) ^ he.shrSH(L, _, 7), W = he.rotrSL(L, _, 1) ^ he.rotrSL(L, _, 8) ^ he.shrSL(L, _, 7), Q = Io[k - 2] | 0, q = Lo[k - 2] | 0, p = he.rotrSH(Q, q, 19) ^ he.rotrBH(Q, q, 61) ^ he.shrSH(Q, q, 6), A = he.rotrSL(Q, q, 19) ^ he.rotrBL(Q, q, 61) ^ he.shrSL(Q, q, 6), M = he.add4L(W, A, Lo[k - 7], Lo[k - 16]), C = he.add4H(M, X, p, Io[k - 7], Io[k - 16]);
      Io[k] = C | 0, Lo[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = he.rotrSH(u, w, 14) ^ he.rotrSH(u, w, 18) ^ he.rotrBH(u, w, 41), _ = he.rotrSL(u, w, 14) ^ he.rotrSL(u, w, 18) ^ he.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = he.add5L(O, _, W, h3[k], Lo[k]), q = he.add5H(Q, H, L, X, f3[k], Io[k]), p = Q | 0, A = he.rotrSH(r, s, 28) ^ he.rotrBH(r, s, 34) ^ he.rotrBH(r, s, 39), M = he.rotrSL(r, s, 28) ^ he.rotrBL(r, s, 34) ^ he.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = he.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = he.add3L(p, M, G);
      r = he.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = he.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = he.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = he.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = he.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = he.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = he.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = he.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = he.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    Io.fill(0), Lo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, p3 = class extends Eu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, g3 = class extends Eu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, y3 = class extends Eu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ui(() => new Eu());
Ui(() => new p3());
const w3 = Ui(() => new g3());
Ui(() => new y3());
var Le;
(function(t) {
  t.Int = "int", t.UInt = "uint", t.Buffer = "buffer", t.BoolTrue = "true", t.BoolFalse = "false", t.PrincipalStandard = "address", t.PrincipalContract = "contract", t.ResponseOk = "ok", t.ResponseErr = "err", t.OptionalNone = "none", t.OptionalSome = "some", t.List = "list", t.Tuple = "tuple", t.StringASCII = "ascii", t.StringUTF8 = "utf8";
})(Le || (Le = {}));
var _n;
(function(t) {
  t[t.int = 0] = "int", t[t.uint = 1] = "uint", t[t.buffer = 2] = "buffer", t[t.true = 3] = "true", t[t.false = 4] = "false", t[t.address = 5] = "address", t[t.contract = 6] = "contract", t[t.ok = 7] = "ok", t[t.err = 8] = "err", t[t.none = 9] = "none", t[t.some = 10] = "some", t[t.list = 11] = "list", t[t.tuple = 12] = "tuple", t[t.ascii = 13] = "ascii", t[t.utf8 = 14] = "utf8";
})(_n || (_n = {}));
function Sh(t) {
  return _n[t];
}
const m3 = () => ({ type: Le.BoolTrue }), b3 = () => ({ type: Le.BoolFalse }), x3 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Le.Buffer, value: Wt(t) };
}, j0 = BigInt("0xffffffffffffffffffffffffffffffff"), S3 = BigInt(0), R0 = BigInt("0x7fffffffffffffffffffffffffffffff"), z0 = BigInt("-170141183460469231731687303715884105728"), v3 = (t) => {
  typeof t == "string" && t.toLowerCase().startsWith("0x") && (t = Gd(Me(t))), Sr(t, Uint8Array) && (t = Gd(t));
  const e = or(t);
  if (e > R0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${R0}`);
  if (e < z0)
    throw new RangeError(`Cannot construct clarity integer form value less than ${z0}`);
  return { type: Le.Int, value: e };
}, k3 = (t) => {
  const e = or(t);
  if (e < S3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > j0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${j0}`);
  return { type: Le.UInt, value: e };
};
function A3(t) {
  return { type: Le.List, value: t };
}
function Km() {
  return { type: Le.OptionalNone };
}
function Xm(t) {
  return { type: Le.OptionalSome, value: t };
}
var Lt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.Asset = 4] = "Asset", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Lt || (Lt = {}));
function E3() {
  return {
    type: Lt.Address,
    version: Ii.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function V0(t) {
  if (t && nb(t, Kl))
    throw new Error(`Memo exceeds maximum length of ${Kl} bytes`);
  return { type: Lt.MemoString, content: t };
}
function vh(t, e) {
  return {
    type: Lt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function pf(t) {
  if (Me(t).byteLength != ku)
    throw Error("Invalid signature");
  return {
    type: Lt.MessageSignature,
    data: t
  };
}
function $3(t, e, n) {
  return typeof t == "string" && (t = R3(t)), typeof n == "string" && (n = V0(n)), {
    type: Lt.Payload,
    payloadType: Ve.TokenTransfer,
    recipient: t,
    amount: or(e),
    memo: n ?? V0("")
  };
}
function I3(t, e, n, r) {
  return typeof e == "string" && (e = ss(e)), typeof n == "string" && (n = ss(n)), {
    type: Lt.Payload,
    payloadType: Ve.ContractCall,
    contractAddress: typeof t == "string" ? Wo(t) : t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function L3(t) {
  return ss(t, 4, 1e5);
}
function G0(t, e, n) {
  return typeof t == "string" && (t = ss(t)), typeof e == "string" && (e = L3(e)), typeof n == "number" ? {
    type: Lt.Payload,
    payloadType: Ve.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Lt.Payload,
    payloadType: Ve.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function C3() {
  return { type: Lt.Payload, payloadType: Ve.PoisonMicroblock };
}
function K0(t, e) {
  if (t.byteLength != hi)
    throw Error(`Coinbase buffer size must be ${hi} bytes`);
  return e != null ? {
    type: Lt.Payload,
    payloadType: Ve.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Lt.Payload,
    payloadType: Ve.Coinbase,
    coinbaseBytes: t
  };
}
function T3(t, e, n) {
  if (t.byteLength != hi)
    throw Error(`Coinbase buffer size must be ${hi} bytes`);
  if (n.byteLength != af)
    throw Error(`VRF proof buffer size must be ${af} bytes`);
  return {
    type: Lt.Payload,
    payloadType: Ve.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === Le.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
function B3(t, e, n, r, s, o, i) {
  return {
    type: Lt.Payload,
    payloadType: Ve.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function ss(t, e, n) {
  const r = e || 1, s = n || pA;
  if (nb(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Lt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function _3(t, e, n) {
  return {
    type: Lt.Asset,
    address: Wo(t),
    contractName: ss(e),
    assetName: ss(n)
  };
}
function Wo(t) {
  const e = Hi.c32addressDecode(t);
  return {
    type: Lt.Address,
    version: e[0],
    hash160: e[1]
  };
}
function M3(t, e) {
  const n = Wo(t), r = ss(e);
  return {
    type: Lt.Principal,
    prefix: dr.Contract,
    address: n,
    contractName: r
  };
}
function N3(t) {
  const e = Wo(t);
  return {
    type: Lt.Principal,
    prefix: dr.Standard,
    address: e
  };
}
function ca(t, e) {
  return {
    pubKeyEncoding: t,
    type: Lt.TransactionAuthField,
    contents: e
  };
}
function js(t) {
  switch (t.type) {
    case Lt.Address:
      return Nc(t);
    case Lt.Principal:
      return qm(t);
    case Lt.LengthPrefixedString:
      return Ia(t);
    case Lt.MemoString:
      return H3(t);
    case Lt.Asset:
      return Wm(t);
    case Lt.PostCondition:
      return Jm(t);
    case Lt.PublicKey:
      return wf(t);
    case Lt.LengthPrefixedList:
      return kh(t);
    case Lt.Payload:
      return Qm(t);
    case Lt.TransactionAuthField:
      return j3(t);
    case Lt.MessageSignature:
      return Ah(t);
  }
}
function Nc(t) {
  const e = [];
  return e.push(Me(Cc(t.version, 1))), e.push(Me(t.hash160)), In(e);
}
function $a(t) {
  const e = Sr(t, en) ? t : new en(t), n = du(Wt(e.readBytes(1))), r = Wt(e.readBytes(20));
  return { type: Lt.Address, version: n, hash160: r };
}
function qm(t) {
  const e = [];
  return e.push(t.prefix), (t.prefix === dr.Standard || t.prefix === dr.Contract) && e.push(Nc(t.address)), t.prefix === dr.Contract && e.push(Ia(t.contractName)), In(e);
}
function P3(t) {
  const e = Sr(t, en) ? t : new en(t), n = e.readUInt8Enum(dr, (o) => {
    throw new cr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === dr.Origin)
    return { type: Lt.Principal, prefix: n };
  const r = $a(e);
  if (n === dr.Standard)
    return { type: Lt.Principal, prefix: n, address: r };
  const s = zr(e);
  return {
    type: Lt.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Ia(t) {
  const e = [], n = Mi(t.content), r = n.byteLength;
  return e.push(Me(Cc(r, t.lengthPrefixBytes))), e.push(n), In(e);
}
function zr(t, e, n) {
  e = e || 1;
  const r = Sr(t, en) ? t : new en(t), s = du(Wt(r.readBytes(e))), o = Tc(r.readBytes(s));
  return ss(o, e, n ?? 128);
}
function H3(t) {
  const e = [], n = Mi(t.content), r = u4(Wt(n), Kl * 2);
  return e.push(Me(r)), In(e);
}
function Ym(t) {
  const e = Sr(t, en) ? t : new en(t);
  let n = Tc(e.readBytes(Kl));
  return n = n.replace(/\u0000*$/, ""), { type: Lt.MemoString, content: n };
}
function Wm(t) {
  const e = [];
  return e.push(Nc(t.address)), e.push(Ia(t.contractName)), e.push(Ia(t.assetName)), In(e);
}
function gf(t) {
  const e = Sr(t, en) ? t : new en(t);
  return {
    type: Lt.Asset,
    address: $a(e),
    contractName: zr(e),
    assetName: zr(e)
  };
}
function kh(t) {
  const e = t.values, n = [];
  n.push(Me(Cc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(js(r));
  return In(n);
}
function Zm(t, e, n) {
  const r = Sr(t, en) ? t : new en(t), s = du(Wt(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (e) {
      case Lt.Address:
        o.push($a(r));
        break;
      case Lt.LengthPrefixedString:
        o.push(zr(r));
        break;
      case Lt.MemoString:
        o.push(Ym(r));
        break;
      case Lt.Asset:
        o.push(gf(r));
        break;
      case Lt.PostCondition:
        o.push(O3(r));
        break;
      case Lt.PublicKey:
        o.push(mf(r));
        break;
      case Lt.TransactionAuthField:
        o.push(F3(r));
        break;
    }
  return vh(o, n);
}
function U3(t) {
  return Wt(Jm(t));
}
function Jm(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(qm(t.principal)), (t.conditionType === cn.Fungible || t.conditionType === cn.NonFungible) && e.push(Wm(t.asset)), t.conditionType === cn.NonFungible && e.push(As(t.assetName)), e.push(t.conditionCode), t.conditionType === cn.STX || t.conditionType === cn.Fungible || t.conditionType === cn.Staking) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new aa("The post-condition amount may not be larger than 8 bytes");
    e.push(qo(t.amount, 8));
  }
  return In(e);
}
function O3(t) {
  const e = Sr(t, en) ? t : new en(t), n = e.readUInt8Enum(cn, (a) => {
    throw new cr(`Could not read ${a} as PostConditionType`);
  }), r = P3(e);
  let s, o, i;
  switch (n) {
    case cn.STX:
      return s = e.readUInt8Enum(dc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Wt(e.readBytes(8))}`), {
        type: Lt.PostCondition,
        conditionType: cn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case cn.Fungible:
      return o = gf(e), s = e.readUInt8Enum(dc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Wt(e.readBytes(8))}`), {
        type: Lt.PostCondition,
        conditionType: cn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case cn.NonFungible:
      o = gf(e);
      const a = Ss(e);
      return s = e.readUInt8Enum(lf, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Lt.PostCondition,
        conditionType: cn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case cn.Staking:
      return s = e.readUInt8Enum(dc, (c) => {
        throw new cr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Wt(e.readBytes(8))}`), {
        type: Lt.PostCondition,
        conditionType: cn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case cn.PoX: {
      const c = e.readUInt8Enum(uf, (d) => {
        throw new cr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Lt.PostCondition,
        conditionType: cn.PoX,
        principal: r,
        conditionCode: c
      };
    }
  }
}
function Qm(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case Ve.TokenTransfer:
      e.push(As(t.recipient)), e.push(qo(t.amount, 8)), e.push(js(t.memo));
      break;
    case Ve.ContractCall:
      e.push(js(t.contractAddress)), e.push(js(t.contractName)), e.push(js(t.functionName));
      const n = new Uint8Array(4);
      wi(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(As(r));
      });
      break;
    case Ve.SmartContract:
      e.push(js(t.contractName)), e.push(js(t.codeBody));
      break;
    case Ve.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(js(t.contractName)), e.push(js(t.codeBody));
      break;
    case Ve.PoisonMicroblock:
      break;
    case Ve.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case Ve.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(As(t.recipient));
      break;
    case Ve.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(As(t.recipient ? Xm(t.recipient) : Km())), e.push(t.vrfProof);
      break;
    case Ve.TenureChange:
      e.push(Me(t.tenureHash)), e.push(Me(t.previousTenureHash)), e.push(Me(t.burnViewHash)), e.push(Me(t.previousTenureEnd)), e.push(wi(new Uint8Array(4), t.previousTenureBlocks)), e.push(rx(new Uint8Array(1), t.cause)), e.push(Me(t.publicKeyHash));
      break;
  }
  return In(e);
}
function D3(t) {
  const e = Sr(t, en) ? t : new en(t);
  switch (e.readUInt8Enum(Ve, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Ve.TokenTransfer:
      const r = Ss(e), s = or(e.readBytes(8)), o = Ym(e);
      return $3(r, s, o);
    case Ve.ContractCall:
      const i = $a(e), a = zr(e), c = zr(e), d = [], h = e.readUInt32BE();
      for (let L = 0; L < h; L++) {
        const _ = Ss(e);
        d.push(_);
      }
      return I3(i, a, c, d);
    case Ve.SmartContract:
      const u = zr(e), w = zr(e, 4, 1e5);
      return G0(u, w);
    case Ve.VersionedSmartContract: {
      const L = e.readUInt8Enum(cf, (W) => {
        throw new Error(`Cannot recognize ClarityVersion: ${W}`);
      }), _ = zr(e), X = zr(e, 4, EA);
      return G0(_, X, L);
    }
    case Ve.PoisonMicroblock:
      return C3();
    case Ve.Coinbase: {
      const L = e.readBytes(hi);
      return K0(L);
    }
    case Ve.CoinbaseToAltRecipient: {
      const L = e.readBytes(hi), _ = Ss(e);
      return K0(L, _);
    }
    case Ve.NakamotoCoinbase: {
      const L = e.readBytes(hi), _ = Ss(e), X = e.readBytes(af);
      return T3(L, _, X);
    }
    case Ve.TenureChange:
      const m = Wt(e.readBytes(20)), S = Wt(e.readBytes(20)), b = Wt(e.readBytes(20)), $ = Wt(e.readBytes(32)), H = e.readUInt32BE(), O = e.readUInt8Enum(df, (L) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${L}`);
      }), k = Wt(e.readBytes(20));
      return B3(m, S, b, $, H, O, k);
  }
}
function yf(t) {
  const e = Sr(t, en) ? t : new en(t);
  return pf(Wt(e.readBytes(ku)));
}
function F3(t) {
  const e = Sr(t, en) ? t : new en(t), n = e.readUInt8Enum(ts, (r) => {
    throw new cr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case ts.PublicKeyCompressed:
      return ca(pn.Compressed, mf(e));
    case ts.PublicKeyUncompressed:
      return ca(pn.Uncompressed, Pa(S4(mf(e).data)));
    case ts.SignatureCompressed:
      return ca(pn.Compressed, yf(e));
    case ts.SignatureUncompressed:
      return ca(pn.Uncompressed, yf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function Ah(t) {
  return Me(t.data);
}
function j3(t) {
  const e = [];
  switch (t.contents.type) {
    case Lt.PublicKey:
      e.push(t.pubKeyEncoding === pn.Compressed ? ts.PublicKeyCompressed : ts.PublicKeyUncompressed), e.push(Me(x4(t.contents.data)));
      break;
    case Lt.MessageSignature:
      e.push(t.pubKeyEncoding === pn.Compressed ? ts.SignatureCompressed : ts.SignatureUncompressed), e.push(Ah(t.contents));
      break;
  }
  return In(e);
}
function wf(t) {
  return t.data.slice();
}
function mf(t) {
  const e = Sr(t, en) ? t : new en(t), n = e.readUInt8(), r = n === 4 ? wA : yA;
  return Pa(In([n, e.readBytes(r)]));
}
function Eh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === We.P2PKH || e === We.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === We.P2WPKH || e === We.P2WSH || e === We.P2WSHNonSequential) && !r.map((s) => s.data).every(Ha))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case We.P2PKH:
      return ol(t, d4(r[0].data));
    case We.P2WPKH:
      return ol(t, f4(r[0].data));
    case We.P2SH:
    case We.P2SHNonSequential:
      return ol(t, h4(n, r.map(wf)));
    case We.P2WSH:
    case We.P2WSHNonSequential:
      return ol(t, p4(n, r.map(wf)));
  }
}
function ol(t, e) {
  return { type: Lt.Address, version: t, hash160: e };
}
function $h(t) {
  return Hi.c32address(t.version, t.hash160);
}
function X0(t) {
  const [e, n, r] = t.split(/\.|::/);
  return _3(e, n, r);
}
function Wa(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return M3(e, n);
  } else
    return N3(t);
}
function R3(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return G3(e, n);
  } else
    return z3(t);
}
function z3(t) {
  const e = Wo(t);
  return { type: Le.PrincipalStandard, value: $h(e) };
}
function V3(t) {
  return { type: Le.PrincipalStandard, value: $h(t) };
}
function G3(t, e) {
  const n = Wo(t), r = ss(e);
  return tb(n, r);
}
function tb(t, e) {
  if (Mi(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Le.PrincipalContract,
    value: `${$h(t)}.${e.content}`
  };
}
function K3(t) {
  return { type: Le.ResponseErr, value: t };
}
function X3(t) {
  return { type: Le.ResponseOk, value: t };
}
const q3 = (t) => ({ type: Le.StringASCII, value: t }), Y3 = (t) => ({ type: Le.StringUTF8, value: t });
function W3(t) {
  for (const e in t)
    if (!g4(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: Le.Tuple, value: t };
}
function Ss(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new en(Me(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new en(t) : e = t;
  switch (e.readUInt8Enum(_n, (r) => {
    throw new cr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case _n.int:
      return v3(Gd(e.readBytes(16)));
    case _n.uint:
      return k3(e.readBytes(16));
    case _n.buffer:
      const r = e.readUInt32BE();
      return x3(e.readBytes(r));
    case _n.true:
      return m3();
    case _n.false:
      return b3();
    case _n.address:
      const s = $a(e);
      return V3(s);
    case _n.contract:
      const o = $a(e), i = zr(e);
      return tb(o, i);
    case _n.ok:
      return X3(Ss(e));
    case _n.err:
      return K3(Ss(e));
    case _n.none:
      return Km();
    case _n.some:
      return Xm(Ss(e));
    case _n.list:
      const a = e.readUInt32BE(), c = [];
      for (let b = 0; b < a; b++)
        c.push(Ss(e));
      return A3(c);
    case _n.tuple:
      const d = e.readUInt32BE(), h = {};
      for (let b = 0; b < d; b++) {
        const $ = zr(e).content;
        if ($ === void 0)
          throw new cr('"content" is undefined');
        h[$] = Ss(e);
      }
      return W3(h);
    case _n.ascii:
      const u = e.readUInt32BE(), w = Y2(e.readBytes(u));
      return q3(w);
    case _n.utf8:
      const m = e.readUInt32BE(), S = Tc(e.readBytes(m));
      return Y3(S);
    default:
      throw new cr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Ls(t, e) {
  return In([Sh(t), e]);
}
function Z3(t) {
  return new Uint8Array([Sh(t.type)]);
}
function J3(t) {
  return t.type === Le.OptionalNone ? new Uint8Array([Sh(t.type)]) : Ls(t.type, As(t.value));
}
function Q3(t) {
  const e = new Uint8Array(4);
  return wi(e, Math.ceil(t.value.length / 2), 0), Ls(t.type, $s(e, Me(t.value)));
}
function t4(t) {
  const e = Jf(V2(BigInt(t.value), BigInt(gA)), Um);
  return Ls(t.type, e);
}
function e4(t) {
  const e = Jf(BigInt(t.value), Um);
  return Ls(t.type, e);
}
function n4(t) {
  return Ls(t.type, Nc(Wo(t.value)));
}
function r4(t) {
  const [e, n] = y4(t.value);
  return Ls(t.type, $s(Nc(Wo(e)), Ia(ss(n))));
}
function s4(t) {
  return Ls(t.type, As(t.value));
}
function o4(t) {
  const e = [], n = new Uint8Array(4);
  wi(n, t.value.length, 0), e.push(n);
  for (const r of t.value) {
    const s = As(r);
    e.push(s);
  }
  return Ls(t.type, In(e));
}
function i4(t) {
  const e = [], n = new Uint8Array(4);
  wi(n, Object.keys(t.value).length, 0), e.push(n);
  const r = Object.keys(t.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ss(s);
    e.push(Ia(o));
    const i = As(t.value[s]);
    e.push(i);
  }
  return Ls(t.type, In(e));
}
function eb(t, e) {
  const n = [], r = e == "ascii" ? q2(t.value) : Mi(t.value), s = new Uint8Array(4);
  return wi(s, r.length, 0), n.push(s), n.push(r), Ls(t.type, In(n));
}
function a4(t) {
  return eb(t, "ascii");
}
function c4(t) {
  return eb(t, "utf8");
}
function q0(t) {
  return Wt(As(t));
}
function As(t) {
  switch (t.type) {
    case Le.BoolTrue:
    case Le.BoolFalse:
      return Z3(t);
    case Le.OptionalNone:
    case Le.OptionalSome:
      return J3(t);
    case Le.Buffer:
      return Q3(t);
    case Le.UInt:
      return e4(t);
    case Le.Int:
      return t4(t);
    case Le.PrincipalStandard:
      return n4(t);
    case Le.PrincipalContract:
      return r4(t);
    case Le.ResponseOk:
    case Le.ResponseErr:
      return s4(t);
    case Le.List:
      return o4(t);
    case Le.Tuple:
      return i4(t);
    case Le.StringASCII:
      return a4(t);
    case Le.StringUTF8:
      return c4(t);
    default:
      throw new aa("Unable to serialize. Invalid Clarity Value.");
  }
}
const l4 = (t) => t.length % 2 ? `0${t}` : t, u4 = (t, e) => t.padEnd(e, "0"), nb = (t, e) => t ? Mi(t).length > e : !1;
function bf(t) {
  return Mm(t);
}
const wc = (t) => VA(mh(t)), Ih = (t) => Wt(w3(t)), d4 = (t) => Wt(wc(t)), f4 = (t) => {
  const e = wc(t), n = $s(new Uint8Array([0]), new Uint8Array([e.length]), e), r = wc(n);
  return Wt(r);
}, h4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = In(n), s = wc(r);
  return Wt(s);
}, p4 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + e.length), n.push(174);
  const r = In(n), s = mh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = In(o), a = wc(i);
  return Wt(a);
};
function g4(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function y4(t) {
  const [e, n] = t.split(".");
  if (!e || !n)
    throw new Error(`Invalid contract identifier: ${t}`);
  return [e, n];
}
Sn.hmacSha256Sync = (t, ...e) => {
  const n = jm.create(mh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Pa(t) {
  return t = typeof t == "string" ? Me(t) : t, {
    type: Lt.PublicKey,
    data: t
  };
}
function w4(t, e, n = pn.Compressed) {
  const r = Q2(e), s = new Nr(Yp(r.r), Yp(r.s)), o = me.fromSignature(t, s, r.recoveryId), i = n === pn.Compressed;
  return o.toHex(i);
}
function m4(t) {
  return typeof t == "string" ? t : Wt(t);
}
const Lh = m4;
function rb(t) {
  return (typeof t == "string" ? t.length / 2 : t.byteLength) === J2;
}
function Ha(t) {
  return !Lh(t).startsWith("04");
}
function b4(t) {
  t = Qf(t);
  const e = rb(t);
  return Wt(Bc(t.slice(0, 32), e));
}
function x4(t) {
  return me.fromHex(Lh(t)).toHex(!0);
}
function S4(t) {
  return me.fromHex(Lh(t)).toHex(!1);
}
function v4(t, e) {
  t = Qf(t);
  const [n, r] = hu(e, t.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Cc(r, 1) + Nr.fromHex(n).toCompactHex();
}
function Ch() {
  return {
    type: Lt.MessageSignature,
    data: Wt(new Uint8Array(ku))
  };
}
function sb(t, e, n, r) {
  const s = Eh(0, t, 1, [Pa(e)]).hash160, o = Ha(e) ? pn.Compressed : pn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: or(n),
    fee: or(r),
    keyEncoding: o,
    signature: Ch()
  };
}
function mc(t) {
  return "signature" in t;
}
function Y0(t) {
  return t === We.P2SH || t === We.P2WSH;
}
function k4(t) {
  return t === We.P2SHNonSequential || t === We.P2WSHNonSequential;
}
function W0(t) {
  const e = bf(t);
  return e.nonce = 0, e.fee = 0, mc(e) ? e.signature = Ch() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function A4(t) {
  const e = [
    t.hashMode,
    Me(t.signer),
    qo(t.nonce, 8),
    qo(t.fee, 8),
    t.keyEncoding,
    Ah(t.signature)
  ];
  return In(e);
}
function E4(t) {
  const e = [
    t.hashMode,
    Me(t.signer),
    qo(t.nonce, 8),
    qo(t.fee, 8)
  ], n = vh(t.fields);
  e.push(kh(n));
  const r = new Uint8Array(2);
  return ex(r, t.signaturesRequired, 0), e.push(r), In(e);
}
function $4(t, e) {
  const n = Wt(e.readBytes(20)), r = BigInt(`0x${Wt(e.readBytes(8))}`), s = BigInt(`0x${Wt(e.readBytes(8))}`), o = e.readUInt8Enum(pn, (a) => {
    throw new cr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (t === We.P2WPKH && o != pn.Compressed)
    throw new cr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = yf(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function I4(t, e) {
  const n = Wt(e.readBytes(20)), r = BigInt("0x" + Wt(e.readBytes(8))), s = BigInt("0x" + Wt(e.readBytes(8))), o = Zm(e, Lt.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Lt.PublicKey:
        Ha(d.contents.data) || (i = !0);
        break;
      case Lt.MessageSignature:
        if (d.pubKeyEncoding === pn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ci("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = e.readUInt16BE();
  if (i && (t === We.P2WSH || t === We.P2WSHNonSequential))
    throw new ci("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function od(t) {
  return mc(t) ? A4(t) : E4(t);
}
function id(t) {
  const e = t.readUInt8Enum(We, (n) => {
    throw new cr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === We.P2PKH || e === We.P2WPKH ? $4(e, t) : I4(e, t);
}
function ob(t, e, n, r) {
  const o = t + Wt(new Uint8Array([e])) + Wt(qo(n, 8)) + Wt(qo(r, 8));
  if (Me(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ih(Me(o));
}
function ib(t, e, n) {
  const r = 33 + ku, s = Ha(e.data) ? pn.Compressed : pn.Uncompressed, o = t + l4(s.toString(16)) + n, i = Me(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Ih(i);
}
function L4(t, e, n, r, s) {
  const o = ob(t, e, n, r), i = v4(s, o), a = Pa(b4(s)), c = ib(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function ab(t, e, n, r, s, o) {
  const i = ob(t, e, n, r), a = Pa(w4(i, o, s)), c = ib(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function C4() {
  const t = sb(We.P2PKH, "", 0, 0);
  return t.signer = E3().hash160, t.keyEncoding = pn.Compressed, t.signature = Ch(), t;
}
function Z0(t, e, n) {
  return mc(t) ? T4(t, e, n) : B4(t, e, n);
}
function T4(t, e, n) {
  const { pubKey: r, nextSigHash: s } = ab(e, n, t.fee, t.nonce, t.keyEncoding, t.signature.data), o = Eh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new ci(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function B4(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const c of t.fields)
    switch (c.contents.type) {
      case Lt.PublicKey:
        Ha(c.contents.data) || (o = !0), r.push(c.contents);
        break;
      case Lt.MessageSignature:
        c.pubKeyEncoding === pn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = ab(s, n, t.fee, t.nonce, c.pubKeyEncoding, c.contents.data);
        if (Y0(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new ci("Too many signatures");
        break;
    }
  if (Y0(t.hashMode) && i !== t.signaturesRequired || k4(t.hashMode) && i < t.signaturesRequired)
    throw new ci("Incorrect number of signatures");
  if (o && (t.hashMode === We.P2WSH || t.hashMode === We.P2WSHNonSequential))
    throw new ci("Uncompressed keys are not allowed in this hash mode");
  const a = Eh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (a !== t.signer)
    throw new ci(`Signer hash does not equal hash of public key(s): ${a} != ${t.signer}`);
  return s;
}
function cb(t) {
  return {
    authType: bn.Standard,
    spendingCondition: t
  };
}
function lb(t, e) {
  return {
    authType: bn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || sb(We.P2PKH, "0".repeat(66), 0, 0)
  };
}
function J0(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case bn.Standard:
        return cb(W0(t.spendingCondition));
      case bn.Sponsored:
        return lb(W0(t.spendingCondition), C4());
      default:
        throw new ql("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function _4(t, e) {
  switch (t.authType) {
    case bn.Standard:
      return Z0(t.spendingCondition, e, bn.Standard);
    case bn.Sponsored:
      return Z0(t.spendingCondition, e, bn.Standard);
    default:
      throw new ql("Invalid origin auth type");
  }
}
function M4(t, e) {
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
function N4(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: or(e)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function P4(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: or(e)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function H4(t, e) {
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
function U4(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case bn.Standard:
      e.push(od(t.spendingCondition));
      break;
    case bn.Sponsored:
      e.push(od(t.spendingCondition)), e.push(od(t.sponsorSpendingCondition));
      break;
  }
  return In(e);
}
function O4(t) {
  const e = t.readUInt8Enum(bn, (r) => {
    throw new cr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case bn.Standard:
      return n = id(t), cb(n);
    case bn.Sponsored:
      n = id(t);
      const r = id(t);
      return lb(n, r);
  }
}
class D4 {
  constructor({ auth: e, payload: n, postConditions: r = vh([]), postConditionMode: s = Xl.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = fA(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = e, "amount" in n ? this.payload = {
      ...n,
      amount: or(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Lr.Any;
  }
  signBegin() {
    const e = bf(this);
    return e.auth = J0(e.auth), e.txid();
  }
  verifyBegin() {
    const e = bf(this);
    return e.auth = J0(e.auth), e.txid();
  }
  verifyOrigin() {
    return _4(this.auth, this.verifyBegin());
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
    const n = typeof e == "object" && "type" in e ? e : Pa(e), r = this.auth.spendingCondition;
    if (r && !mc(r)) {
      const s = Ha(n.data);
      r.fields.push(ca(s ? pn.Compressed : pn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = L4(n, r, e.fee, e.nonce, s);
    if (mc(e))
      e.signature = pf(o);
    else {
      const a = rb(s);
      e.fields.push(ca(a ? pn.Compressed : pn.Uncompressed, pf(o)));
    }
    return i;
  }
  txid() {
    const e = this.serializeBytes();
    return Ih(e);
  }
  setSponsor(e) {
    if (this.auth.authType != bn.Sponsored)
      throw new ql("Cannot sponsor sign a non-sponsored transaction");
    this.auth = H4(this.auth, e);
  }
  setFee(e) {
    this.auth = M4(this.auth, e);
  }
  setNonce(e) {
    this.auth = N4(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != bn.Sponsored)
      throw new ql("Cannot sponsor sign a non-sponsored transaction");
    this.auth = P4(this.auth, e);
  }
  serialize() {
    return Wt(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new aa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new aa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new aa('"auth" is undefined');
    if (this.payload === void 0)
      throw new aa('"payload" is undefined');
    const e = [];
    e.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return wi(n, this.chainId, 0), e.push(n), e.push(U4(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(kh(this.postConditions)), e.push(Qm(this.payload)), In(e);
  }
}
function F4(t) {
  const e = Sr(t, en) ? t : new en(t), n = e.readUInt8Enum($i, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = O4(e), o = e.readUInt8Enum(Lr, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = e.readUInt8Enum(Xl, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), a = Zm(e, Lt.PostCondition), c = D3(e), d = new D4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: c,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const Q0 = BigInt("18446744073709551615");
function ad(t) {
  const e = or(t);
  if (e < 0n || e > Q0)
    throw new RangeError(`Post-condition amount must be between 0 and ${Q0} (u64 max), received: ${e}`);
  return e;
}
var xf;
(function(t) {
  t[t.eq = 1] = "eq", t[t.gt = 2] = "gt", t[t.lt = 4] = "lt", t[t.gte = 3] = "gte", t[t.lte = 5] = "lte", t[t.sent = 16] = "sent", t[t["not-sent"] = 17] = "not-sent", t[t["maybe-sent"] = 18] = "maybe-sent";
})(xf || (xf = {}));
var Sf;
(function(t) {
  t[t["will-not-perform"] = 48] = "will-not-perform", t[t["may-perform"] = 49] = "may-perform", t[t["will-perform"] = 50] = "will-perform";
})(Sf || (Sf = {}));
function j4(t) {
  switch (t.type) {
    case "stx-postcondition":
      return {
        type: Lt.PostCondition,
        conditionType: cn.STX,
        principal: t.address === "origin" ? { type: Lt.Principal, prefix: dr.Origin } : Wa(t.address),
        conditionCode: il(t.condition),
        amount: ad(t.amount)
      };
    case "ft-postcondition":
      return {
        type: Lt.PostCondition,
        conditionType: cn.Fungible,
        principal: t.address === "origin" ? { type: Lt.Principal, prefix: dr.Origin } : Wa(t.address),
        conditionCode: il(t.condition),
        amount: ad(t.amount),
        asset: X0(t.asset)
      };
    case "nft-postcondition":
      return {
        type: Lt.PostCondition,
        conditionType: cn.NonFungible,
        principal: t.address === "origin" ? { type: Lt.Principal, prefix: dr.Origin } : Wa(t.address),
        conditionCode: il(t.condition),
        asset: X0(t.asset),
        assetName: t.assetId
      };
    case "staking-postcondition":
      return {
        type: Lt.PostCondition,
        conditionType: cn.Staking,
        principal: t.address === "origin" ? { type: Lt.Principal, prefix: dr.Origin } : Wa(t.address),
        conditionCode: il(t.condition),
        amount: ad(t.amount)
      };
    case "pox-postcondition":
      return {
        type: Lt.PostCondition,
        conditionType: cn.PoX,
        principal: t.address === "origin" ? { type: Lt.Principal, prefix: dr.Origin } : Wa(t.address),
        conditionCode: R4(t.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function il(t) {
  return xf[t];
}
function R4(t) {
  return Sf[t];
}
function ub(t) {
  const e = j4(t);
  return U3(e);
}
function z4(t, e, n) {
  return Bh(db(t), n);
}
function db(t, e) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = bc(r);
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
    return BigInt(`0x${K4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Th(t, e = 8) {
  return (typeof t == "bigint" ? t : db(t)).toString(16).padStart(e * 2, "0");
}
function Bh(t, e = 16) {
  const n = Th(t, e);
  return bc(n);
}
function V4(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
const G4 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function K4(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += G4[n];
  return e;
}
function bc(t) {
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
function _h(t) {
  return new TextEncoder().encode(t);
}
function X4(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function q4(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function tg(t) {
  if (t.some(q4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function Mh(...t) {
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
function Ws(t) {
  return Mh(...t.map((e) => typeof e == "number" ? tg([e]) : e instanceof Array ? tg(e) : e));
}
function $u(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var vf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(vf || (vf = {}));
vf.Mainnet;
const Y4 = 128, W4 = 128, fb = 16;
var kf;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(kf || (kf = {}));
var eg;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(eg || (eg = {}));
var ng;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(ng || (ng = {}));
var Zr;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(Zr || (Zr = {}));
const cd = ["onChainOnly", "offChainOnly", "any"];
cd[0] + "", Zr.OnChainOnly, cd[1] + "", Zr.OffChainOnly, cd[2] + "", Zr.Any, Zr.OnChainOnly + "", Zr.OnChainOnly, Zr.OffChainOnly + "", Zr.OffChainOnly, Zr.Any + "", Zr.Any;
var Af;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Af || (Af = {}));
Af.Mainnet;
var rg;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(rg || (rg = {}));
var si;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(si || (si = {}));
var sg;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(sg || (sg = {}));
var og;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(og || (og = {}));
var ig;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ig || (ig = {}));
var ag;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(ag || (ag = {}));
var cg;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(cg || (cg = {}));
var lg;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(lg || (lg = {}));
var Ef;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(Ef || (Ef = {}));
var ug;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(ug || (ug = {}));
var dg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(dg || (dg = {}));
function $f(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function Z4(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function hb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function J4(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  $f(t.outputLen), $f(t.blockLen);
}
function Q4(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function tE(t, e) {
  hb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ld = {
  number: $f,
  bool: Z4,
  bytes: hb,
  hash: J4,
  exists: Q4,
  output: tE
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ud = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ws = (t, e) => t << 32 - e | t >>> e, eE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!eE)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function nE(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function pb(t) {
  if (typeof t == "string" && (t = nE(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let rE = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Oi(t) {
  const e = (r) => t().update(pb(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function sE(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
let Nh = class extends rE {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = ud(this.buffer);
  }
  update(e) {
    ld.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = pb(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = ud(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ld.exists(this), ld.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    sE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ud(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const oE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), gb = Uint8Array.from({ length: 16 }, (t, e) => e), iE = gb.map((t) => (9 * t + 5) % 16);
let Ph = [gb], Hh = [iE];
for (let t = 0; t < 4; t++)
  for (let e of [Ph, Hh])
    e.push(e[t].map((n) => oE[n]));
const yb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), aE = Ph.map((t, e) => t.map((n) => yb[e][n])), cE = Hh.map((t, e) => t.map((n) => yb[e][n])), lE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), uE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), al = (t, e) => t << e | t >>> 32 - e;
function fg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const cl = new Uint32Array(16);
let dE = class extends Nh {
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
    for (let m = 0; m < 16; m++, n += 4)
      cl[m] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, w = u;
    for (let m = 0; m < 5; m++) {
      const S = 4 - m, b = lE[m], $ = uE[m], H = Ph[m], O = Hh[m], k = aE[m], L = cE[m];
      for (let _ = 0; _ < 16; _++) {
        const X = al(r + fg(m, o, a, d) + cl[H[_]] + b, k[_]) + u | 0;
        r = u, u = d, d = al(a, 10) | 0, a = o, o = X;
      }
      for (let _ = 0; _ < 16; _++) {
        const X = al(s + fg(S, i, c, h) + cl[O[_]] + $, L[_]) + w | 0;
        s = w, w = h, h = al(c, 10) | 0, c = i, i = X;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    cl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Oi(() => new dE());
const fE = (t, e, n) => t & e ^ ~t & n, hE = (t, e, n) => t & e ^ t & n ^ e & n, pE = new Uint32Array([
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
let wb = class extends Nh {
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
      const w = To[u - 15], m = To[u - 2], S = ws(w, 7) ^ ws(w, 18) ^ w >>> 3, b = ws(m, 17) ^ ws(m, 19) ^ m >>> 10;
      To[u] = b + To[u - 7] + S + To[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = ws(a, 6) ^ ws(a, 11) ^ ws(a, 25), m = h + w + fE(a, c, d) + pE[u] + To[u] | 0, b = (ws(r, 2) ^ ws(r, 13) ^ ws(r, 22)) + hE(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    To.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, gE = class extends wb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Oi(() => new wb());
Oi(() => new gE());
const ll = BigInt(2 ** 32 - 1), If = BigInt(32);
function mb(t, e = !1) {
  return e ? { h: Number(t & ll), l: Number(t >> If & ll) } : { h: Number(t >> If & ll) | 0, l: Number(t & ll) | 0 };
}
function yE(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = mb(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const wE = (t, e) => BigInt(t >>> 0) << If | BigInt(e >>> 0), mE = (t, e, n) => t >>> n, bE = (t, e, n) => t << 32 - n | e >>> n, xE = (t, e, n) => t >>> n | e << 32 - n, SE = (t, e, n) => t << 32 - n | e >>> n, vE = (t, e, n) => t << 64 - n | e >>> n - 32, kE = (t, e, n) => t >>> n - 32 | e << 64 - n, AE = (t, e) => e, EE = (t, e) => t, $E = (t, e, n) => t << n | e >>> 32 - n, IE = (t, e, n) => e << n | t >>> 32 - n, LE = (t, e, n) => e << n - 32 | t >>> 64 - n, CE = (t, e, n) => t << n - 32 | e >>> 64 - n;
function TE(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const BE = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), _E = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, ME = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), NE = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, PE = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), HE = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, pe = {
  fromBig: mb,
  split: yE,
  toBig: wE,
  shrSH: mE,
  shrSL: bE,
  rotrSH: xE,
  rotrSL: SE,
  rotrBH: vE,
  rotrBL: kE,
  rotr32H: AE,
  rotr32L: EE,
  rotlSH: $E,
  rotlSL: IE,
  rotlBH: LE,
  rotlBL: CE,
  add: TE,
  add3L: BE,
  add3H: _E,
  add4L: ME,
  add4H: NE,
  add5H: HE,
  add5L: PE
}, [UE, OE] = pe.split([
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
let Iu = class extends Nh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Bo[k] = e.getUint32(n), _o[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Bo[k - 15] | 0, _ = _o[k - 15] | 0, X = pe.rotrSH(L, _, 1) ^ pe.rotrSH(L, _, 8) ^ pe.shrSH(L, _, 7), W = pe.rotrSL(L, _, 1) ^ pe.rotrSL(L, _, 8) ^ pe.shrSL(L, _, 7), Q = Bo[k - 2] | 0, q = _o[k - 2] | 0, p = pe.rotrSH(Q, q, 19) ^ pe.rotrBH(Q, q, 61) ^ pe.shrSH(Q, q, 6), A = pe.rotrSL(Q, q, 19) ^ pe.rotrBL(Q, q, 61) ^ pe.shrSL(Q, q, 6), M = pe.add4L(W, A, _o[k - 7], _o[k - 16]), C = pe.add4H(M, X, p, Bo[k - 7], Bo[k - 16]);
      Bo[k] = C | 0, _o[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = pe.rotrSH(u, w, 14) ^ pe.rotrSH(u, w, 18) ^ pe.rotrBH(u, w, 41), _ = pe.rotrSL(u, w, 14) ^ pe.rotrSL(u, w, 18) ^ pe.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = pe.add5L(O, _, W, OE[k], _o[k]), q = pe.add5H(Q, H, L, X, UE[k], Bo[k]), p = Q | 0, A = pe.rotrSH(r, s, 28) ^ pe.rotrBH(r, s, 34) ^ pe.rotrBH(r, s, 39), M = pe.rotrSL(r, s, 28) ^ pe.rotrBL(r, s, 34) ^ pe.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = pe.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = pe.add3L(p, M, G);
      r = pe.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = pe.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = pe.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = pe.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = pe.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = pe.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = pe.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = pe.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = pe.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    Bo.fill(0), _o.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, DE = class extends Iu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, FE = class extends Iu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, jE = class extends Iu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Oi(() => new Iu());
Oi(() => new DE());
Oi(() => new FE());
Oi(() => new jE());
function RE(t, e, n) {
  const s = Y4;
  if (s8(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: kf.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Dn;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(Dn || (Dn = {}));
let zE = class extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, bb = class extends zE {
  constructor(e) {
    super(e);
  }
};
function Lu(t) {
  const e = [];
  return e.push(bc(Th(t.version, 1))), e.push(bc(t.hash160)), Ws(e);
}
function VE(t) {
  const e = [];
  return e.push(t.prefix), e.push(Lu(t.address)), t.prefix === Ef.Contract && e.push(xc(t.contractName)), Ws(e);
}
function xc(t) {
  const e = [], n = _h(t.content), r = n.byteLength;
  return e.push(bc(Th(r, t.lengthPrefixBytes))), e.push(n), Ws(e);
}
function GE(t) {
  const e = [];
  return e.push(Lu(t.address)), e.push(xc(t.contractName)), e.push(xc(t.assetName)), Ws(e);
}
function xb(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(VE(t.principal)), (t.conditionType === si.Fungible || t.conditionType === si.NonFungible) && e.push(GE(t.assetInfo)), t.conditionType === si.NonFungible && e.push(Li(t.assetName)), e.push(t.conditionCode), t.conditionType === si.STX || t.conditionType === si.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new bb("The post-condition amount may not be larger than 8 bytes");
    e.push(z4(t.amount, !1, 8));
  }
  return Ws(e);
}
function Cs(t, e) {
  return Ws([t, e]);
}
function KE(t) {
  return new Uint8Array([t.type]);
}
function XE(t) {
  return t.type === Dn.OptionalNone ? new Uint8Array([t.type]) : Cs(t.type, Li(t.value));
}
function qE(t) {
  const e = new Uint8Array(4);
  return $u(e, t.buffer.length, 0), Cs(t.type, Mh(e, t.buffer));
}
function YE(t) {
  const e = Bh(V4(t.value, BigInt(W4)), fb);
  return Cs(t.type, e);
}
function WE(t) {
  const e = Bh(t.value, fb);
  return Cs(t.type, e);
}
function ZE(t) {
  return Cs(t.type, Lu(t.address));
}
function JE(t) {
  return Cs(t.type, Mh(Lu(t.address), xc(t.contractName)));
}
function QE(t) {
  return Cs(t.type, Li(t.value));
}
function t8(t) {
  const e = [], n = new Uint8Array(4);
  $u(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = Li(r);
    e.push(s);
  }
  return Cs(t.type, Ws(e));
}
function e8(t) {
  const e = [], n = new Uint8Array(4);
  $u(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = RE(s);
    e.push(xc(o));
    const i = Li(t.data[s]);
    e.push(i);
  }
  return Cs(t.type, Ws(e));
}
function Sb(t, e) {
  const n = [], r = e == "ascii" ? X4(t.data) : _h(t.data), s = new Uint8Array(4);
  return $u(s, r.length, 0), n.push(s), n.push(r), Cs(t.type, Ws(n));
}
function n8(t) {
  return Sb(t, "ascii");
}
function r8(t) {
  return Sb(t, "utf8");
}
function Li(t) {
  switch (t.type) {
    case Dn.BoolTrue:
    case Dn.BoolFalse:
      return KE(t);
    case Dn.OptionalNone:
    case Dn.OptionalSome:
      return XE(t);
    case Dn.Buffer:
      return qE(t);
    case Dn.UInt:
      return WE(t);
    case Dn.Int:
      return YE(t);
    case Dn.PrincipalStandard:
      return ZE(t);
    case Dn.PrincipalContract:
      return JE(t);
    case Dn.ResponseOk:
    case Dn.ResponseErr:
      return QE(t);
    case Dn.List:
      return t8(t);
    case Dn.Tuple:
      return e8(t);
    case Dn.StringASCII:
      return n8(t);
    case Dn.StringUTF8:
      return r8(t);
    default:
      throw new bb("Unable to serialize. Invalid Clarity Value.");
  }
}
const s8 = (t, e) => t ? _h(t).length > e : !1, o8 = "connect-ui";
let Ll, vb, Cr = !1, Lf = !1;
const qs = (t, e = "") => () => {
}, i8 = (t, e) => () => {
}, a8 = "{visibility:hidden}.hydrated{visibility:inherit}", hg = {}, c8 = "http://www.w3.org/2000/svg", l8 = "http://www.w3.org/1999/xhtml", u8 = (t) => t != null, Uh = (t) => (t = typeof t, t === "object" || t === "function");
function kb(t) {
  var e, n, r;
  return (r = (n = (e = t.head) === null || e === void 0 ? void 0 : e.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const ae = (t, e, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof t != "function" && !Uh(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Cf(null, r) : r), o = s);
  };
  if (a(n), e) {
    const d = e.className || e.class;
    d && (e.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const c = Cf(t, null);
  return c.$attrs$ = e, i.length > 0 && (c.$children$ = i), c;
}, Cf = (t, e) => {
  const n = {
    $flags$: 0,
    $tag$: t,
    $text$: e,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, d8 = {}, f8 = (t) => t && t.$tag$ === d8, h8 = (t, e) => t != null && !Uh(t) && e & 4 ? t === "false" ? !1 : t === "" || !!t : t, p8 = (t) => Ua(t).$hostElement$, g8 = (t, e, n) => {
  const r = rr.ce(e, n);
  return t.dispatchEvent(r), r;
}, pg = /* @__PURE__ */ new WeakMap(), y8 = (t, e, n) => {
  let r = Yl.get(t);
  H8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = e : r.replaceSync(e)) : r = e, Yl.set(t, r);
}, w8 = (t, e, n, r) => {
  var s;
  let o = Ab(e);
  const i = Yl.get(o);
  if (t = t.nodeType === 11 ? t : Es, i)
    if (typeof i == "string") {
      t = t.head || t;
      let a = pg.get(t), c;
      if (a || pg.set(t, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          c = Es.createElement("style"), c.innerHTML = i;
          const d = (s = rr.$nonce$) !== null && s !== void 0 ? s : kb(Es);
          d != null && c.setAttribute("nonce", d), t.insertBefore(c, t.querySelector("link"));
        }
        a && a.add(o);
      }
    } else t.adoptedStyleSheets.includes(i) || (t.adoptedStyleSheets = [...t.adoptedStyleSheets, i]);
  return o;
}, m8 = (t) => {
  const e = t.$cmpMeta$, n = t.$hostElement$, r = e.$flags$, s = qs("attachStyles", e.$tagName$), o = w8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), e);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, Ab = (t, e) => "sc-" + t.$tagName$, gg = (t, e, n, r, s, o) => {
  if (n !== r) {
    let i = wg(t, e), a = e.toLowerCase();
    if (e === "class") {
      const c = t.classList, d = yg(n), h = yg(r);
      c.remove(...d.filter((u) => u && !h.includes(u))), c.add(...h.filter((u) => u && !d.includes(u)));
    } else if (!i && e[0] === "o" && e[1] === "n")
      e[2] === "-" ? e = e.slice(3) : wg(Cu, a) ? e = a.slice(2) : e = a[2] + e.slice(3), n && rr.rel(t, e, n, !1), r && rr.ael(t, e, r, !1);
    else {
      const c = Uh(r);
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
}, b8 = /\s/, yg = (t) => t ? t.split(b8) : [], Eb = (t, e, n, r) => {
  const s = e.$elm$.nodeType === 11 && e.$elm$.host ? e.$elm$.host : e.$elm$, o = t && t.$attrs$ || hg, i = e.$attrs$ || hg;
  for (r in o)
    r in i || gg(s, r, o[r], void 0, n, e.$flags$);
  for (r in i)
    gg(s, r, o[r], i[r], n, e.$flags$);
}, Oh = (t, e, n, r) => {
  const s = e.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Es.createTextNode(s.$text$);
  else {
    if (Cr || (Cr = s.$tag$ === "svg"), i = s.$elm$ = Es.createElementNS(Cr ? c8 : l8, s.$tag$), Cr && s.$tag$ === "foreignObject" && (Cr = !1), Eb(null, s, Cr), u8(Ll) && i["s-si"] !== Ll && i.classList.add(i["s-si"] = Ll), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Oh(t, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Cr = !1 : i.tagName === "foreignObject" && (Cr = !0);
  }
  return i;
}, $b = (t, e, n, r, s, o) => {
  let i = t, a;
  for (i.shadowRoot && i.tagName === vb && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Oh(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, e)));
}, Ib = (t, e, n, r, s) => {
  for (; e <= n; ++e)
    (r = t[e]) && (s = r.$elm$, s.remove());
}, x8 = (t, e, n, r) => {
  let s = 0, o = 0, i = e.length - 1, a = e[0], c = e[i], d = r.length - 1, h = r[0], u = r[d], w;
  for (; s <= i && o <= d; )
    a == null ? a = e[++s] : c == null ? c = e[--i] : h == null ? h = r[++o] : u == null ? u = r[--d] : ul(a, h) ? (rc(a, h), a = e[++s], h = r[++o]) : ul(c, u) ? (rc(c, u), c = e[--i], u = r[--d]) : ul(a, u) ? (rc(a, u), t.insertBefore(a.$elm$, c.$elm$.nextSibling), a = e[++s], u = r[--d]) : ul(c, h) ? (rc(c, h), t.insertBefore(c.$elm$, a.$elm$), c = e[--i], h = r[++o]) : (w = Oh(e && e[o], n, o), h = r[++o], w && a.$elm$.parentNode.insertBefore(w, a.$elm$));
  s > i ? $b(t, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && Ib(e, s, i);
}, ul = (t, e) => t.$tag$ === e.$tag$, rc = (t, e) => {
  const n = e.$elm$ = t.$elm$, r = t.$children$, s = e.$children$, o = e.$tag$, i = e.$text$;
  i === null ? (Cr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Cr, Eb(t, e, Cr), r !== null && s !== null ? x8(n, r, e, s) : s !== null ? (t.$text$ !== null && (n.textContent = ""), $b(n, null, e, s, 0, s.length - 1)) : r !== null && Ib(r, 0, r.length - 1), Cr && o === "svg" && (Cr = !1)) : t.$text$ !== i && (n.data = i);
}, S8 = (t, e) => {
  const n = t.$hostElement$, r = t.$vnode$ || Cf(null, null), s = f8(e) ? e : ae(null, null, e);
  vb = n.tagName, s.$tag$ = null, s.$flags$ |= 4, t.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Ll = n["s-sc"], rc(r, s);
}, Lb = (t, e) => {
  e && !t.$onRenderResolve$ && e["s-p"] && e["s-p"].push(new Promise((n) => t.$onRenderResolve$ = n));
}, Dh = (t, e) => {
  if (t.$flags$ |= 16, t.$flags$ & 4) {
    t.$flags$ |= 512;
    return;
  }
  return Lb(t, t.$ancestorComponent$), O8(() => v8(t, e));
}, v8 = (t, e) => {
  const n = qs("scheduleUpdate", t.$cmpMeta$.$tagName$), r = t.$lazyInstance$;
  let s;
  return n(), $8(s, () => k8(t, r, e));
}, k8 = async (t, e, n) => {
  const r = t.$hostElement$, s = qs("update", t.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && m8(t);
  const i = qs("render", t.$cmpMeta$.$tagName$);
  A8(t, e), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], c = () => E8(t);
    a.length === 0 ? c() : (Promise.all(a).then(c), t.$flags$ |= 4, a.length = 0);
  }
}, A8 = (t, e, n) => {
  try {
    e = e.render(), t.$flags$ &= -17, t.$flags$ |= 2, S8(t, e);
  } catch (r) {
    Sc(r, t.$hostElement$);
  }
  return null;
}, E8 = (t) => {
  const e = t.$cmpMeta$.$tagName$, n = t.$hostElement$, r = qs("postUpdate", e), s = t.$ancestorComponent$;
  t.$flags$ & 64 ? r() : (t.$flags$ |= 64, Tb(n), r(), t.$onReadyResolve$(n), s || Cb()), t.$onRenderResolve$ && (t.$onRenderResolve$(), t.$onRenderResolve$ = void 0), t.$flags$ & 512 && jh(() => Dh(t, !1)), t.$flags$ &= -517;
}, Cb = (t) => {
  Tb(Es.documentElement), jh(() => g8(Cu, "appload", { detail: { namespace: o8 } }));
}, $8 = (t, e) => t && t.then ? t.then(e) : e(), Tb = (t) => t.classList.add("hydrated"), I8 = (t, e) => Ua(t).$instanceValues$.get(e), L8 = (t, e, n, r) => {
  const s = Ua(t), o = s.$instanceValues$.get(e), i = s.$flags$, a = s.$lazyInstance$;
  n = h8(n, r.$members$[e][0]);
  const c = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !c;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(e, n), a && (i & 18) === 2 && Dh(s, !1));
}, Bb = (t, e, n) => {
  if (e.$members$) {
    const r = Object.entries(e.$members$), s = t.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return I8(this, o);
        },
        set(a) {
          L8(this, o, a, e);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, c) {
        rr.jmp(() => {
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
}, C8 = async (t, e, n, r, s) => {
  if (!(e.$flags$ & 32)) {
    {
      if (e.$flags$ |= 32, s = P8(n), s.then) {
        const c = i8();
        s = await s, c();
      }
      s.isProxied || (Bb(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = qs("createInstance", n.$tagName$);
      e.$flags$ |= 8;
      try {
        new s(e);
      } catch (c) {
        Sc(c);
      }
      e.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = Ab(n);
      if (!Yl.has(c)) {
        const d = qs("registerStyles", n.$tagName$);
        y8(c, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = e.$ancestorComponent$, i = () => Dh(e, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, T8 = (t) => {
  if (!(rr.$flags$ & 1)) {
    const e = Ua(t), n = e.$cmpMeta$, r = qs("connectedCallback", n.$tagName$);
    if (!(e.$flags$ & 1)) {
      e.$flags$ |= 1;
      {
        let s = t;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            Lb(e, e.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && t.hasOwnProperty(s)) {
          const i = t[s];
          delete t[s], t[s] = i;
        }
      }), C8(t, e, n);
    }
    r();
  }
}, B8 = (t) => {
  rr.$flags$ & 1 || Ua(t);
}, _8 = (t, e = {}) => {
  var n;
  const r = qs(), s = [], o = e.exclude || [], i = Cu.customElements, a = Es.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Es.createElement("style"), h = [];
  let u, w = !0;
  Object.assign(rr, e), rr.$resourcesUrl$ = new URL(e.resourcesUrl || "./", Es.baseURI).href, t.map((m) => {
    m[1].map((S) => {
      const b = {
        $flags$: S[0],
        $tagName$: S[1],
        $members$: S[2],
        $listeners$: S[3]
      };
      b.$members$ = S[2];
      const $ = b.$tagName$, H = class extends HTMLElement {
        // StencilLazyHost
        constructor(O) {
          super(O), O = this, N8(O, b), b.$flags$ & 1 && O.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), w ? h.push(this) : rr.jmp(() => T8(this));
        }
        disconnectedCallback() {
          rr.jmp(() => B8(this));
        }
        componentOnReady() {
          return Ua(this).$onReadyPromise$;
        }
      };
      b.$lazyBundleId$ = m[0], !o.includes($) && !i.get($) && (s.push($), i.define($, Bb(
        H,
        b,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + a8, d.setAttribute("data-styles", "");
    const m = (n = rr.$nonce$) !== null && n !== void 0 ? n : kb(Es);
    m != null && d.setAttribute("nonce", m), a.insertBefore(d, c ? c.nextSibling : a.firstChild);
  }
  w = !1, h.length ? h.map((m) => m.connectedCallback()) : rr.jmp(() => u = setTimeout(Cb, 30)), r();
}, Fh = /* @__PURE__ */ new WeakMap(), Ua = (t) => Fh.get(t), M8 = (t, e) => Fh.set(e.$lazyInstance$ = t, e), N8 = (t, e) => {
  const n = {
    $flags$: 0,
    $hostElement$: t,
    $cmpMeta$: e,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), t["s-p"] = [], t["s-rc"] = [], Fh.set(t, n);
}, wg = (t, e) => e in t, Sc = (t, e) => (0, console.error)(t, e), dd = /* @__PURE__ */ new Map(), P8 = (t, e, n) => {
  const r = t.$tagName$.replace(/-/g, "_"), s = t.$lazyBundleId$, o = dd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (dd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => JT).then(i, Sc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (dd.set(s, i), i[r]), Sc);
}, Yl = /* @__PURE__ */ new Map(), Cu = typeof window < "u" ? window : {}, Es = Cu.document || { head: {} }, rr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (t) => t(),
  raf: (t) => requestAnimationFrame(t),
  ael: (t, e, n, r) => t.addEventListener(e, n, r),
  rel: (t, e, n, r) => t.removeEventListener(e, n, r),
  ce: (t, e) => new CustomEvent(t, e)
}, _b = (t) => Promise.resolve(t), H8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), mg = [], Mb = [], U8 = (t, e) => (n) => {
  t.push(n), Lf || (Lf = !0, rr.$flags$ & 4 ? jh(Tf) : rr.raf(Tf));
}, bg = (t) => {
  for (let e = 0; e < t.length; e++)
    try {
      t[e](performance.now());
    } catch (n) {
      Sc(n);
    }
  t.length = 0;
}, Tf = () => {
  bg(mg), bg(Mb), (Lf = mg.length > 0) && rr.raf(Tf);
}, jh = (t) => _b().then(t), O8 = /* @__PURE__ */ U8(Mb), D8 = () => _b(), F8 = (t, e) => typeof window > "u" ? Promise.resolve() : D8().then(() => _8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], e));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var t = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(t, [], this.constructor);
    }, HTMLElement.prototype = t.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, t);
  }
})();
var j8 = Object.defineProperty, R8 = Object.defineProperties, z8 = Object.getOwnPropertyDescriptors, Wl = Object.getOwnPropertySymbols, Nb = Object.prototype.hasOwnProperty, Pb = Object.prototype.propertyIsEnumerable, xg = (t, e, n) => e in t ? j8(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, Hr = (t, e) => {
  for (var n in e || (e = {})) Nb.call(e, n) && xg(t, n, e[n]);
  if (Wl) for (var n of Wl(e)) Pb.call(e, n) && xg(t, n, e[n]);
  return t;
}, os = (t, e) => R8(t, z8(e)), Hb = (t, e) => {
  var n = {};
  for (var r in t) Nb.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && Wl) for (var r of Wl(t)) e.indexOf(r) < 0 && Pb.call(t, r) && (n[r] = t[r]);
  return n;
};
function Ub() {
  return vu(vi()) || window.StacksProvider || window.BlockstackProvider;
}
function Tu(t) {
  return t ? typeof t == "string" ? Ai.fromName(t) : "version" in t ? t : "url" in t ? new rf({ url: t.url }) : t.transactionVersion === $i.Mainnet ? new rf({ url: t.client.baseUrl }) : new sf({ url: t.client.baseUrl }) : new sf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var V8 = ((t) => (t.ContractCall = "contract_call", t.ContractDeploy = "smart_contract", t.STXTransfer = "token_transfer", t))(V8 || {}), G8 = ((t) => (t.BUFFER = "buffer", t.UINT = "uint", t.INT = "int", t.PRINCIPAL = "principal", t.BOOL = "bool", t))(G8 || {}), Rh = (t) => {
  let e = t;
  if (!e) {
    let n = new tw(["store_write"], document.location.href);
    e = new nf({ appConfig: n });
  }
  return e;
};
function Ob(t) {
  try {
    return Rh(t).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Db = (t) => {
  let e = Rh(t).loadUserData().appPrivateKey, n = Yn.SECP256K1Client.derivePublicKey(e);
  return { privateKey: e, publicKey: n };
};
function K8(t) {
  var e;
  let { stxAddress: n, userSession: r, network: s } = t;
  if (n) return n;
  if (!r || !s) return;
  let o = (e = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : e.stxAddress, i = { [Ei.Mainnet]: "mainnet", [Ei.Testnet]: "testnet" }, a = Tu(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function X8(t) {
  let e = Tu(t.network), n = Rh(t.userSession), r = os(Hr({}, t), { network: e, userSession: n });
  return Hr({ stxAddress: K8(r) }, r);
}
async function q8(t, e) {
  let { postConditions: n } = t;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(ub) : n = n.map((r) => Wt(xb(r)))), new Yn.TokenSigner("ES256k", e).signAsync(os(Hr({}, t), { postConditions: n }));
}
function Y8(t) {
  let { postConditions: e } = t;
  return e && e.length > 0 && typeof e[0] != "string" && (typeof e[0].type == "string" ? e = e.map(ub) : e = e.map((n) => Wt(xb(n)))), Yn.createUnsecuredToken(os(Hr({}, t), { postConditions: e }));
}
var W8 = async ({ token: t, options: e }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(t), { txRaw: a } = i, c = Me(a.replace(/^0x/, "")), d = F4(c);
    if ("sponsored" in e && e.sponsored) {
      (r = e.onFinish) == null || r.call(e, os(Hr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = e.onFinish) == null || s.call(e, os(Hr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = e.onCancel) == null || o.call(e);
  }
}, Z8 = async (t) => {
  let e = t, { amount: n, appDetails: r, userSession: s } = e, o = Hb(e, ["amount", "appDetails", "userSession"]);
  if (Ob(s)) {
    let { privateKey: a, publicKey: c } = Db(s), d = os(Hr({}, o), { amount: n.toString(10), publicKey: c, txType: "token_transfer" });
    return r && (d.appDetails = r), q8(d, a);
  }
  let i = os(Hr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), Y8(i);
};
async function J8(t, e, n) {
  let r = await e(os(Hr(Hr({}, X8(t)), t), { network: Tu(t.network) }));
  return W8({ token: r, options: t }, n);
}
function Q8(t, e = Ub()) {
  if (!e) throw new Error("[Connect] No installed Stacks wallet found");
  return J8(t, Z8, e);
}
function Fb(t) {
  let { message: e, domain: n } = t;
  return typeof e.type == "string" && typeof n.type == "string" ? os(Hr({}, t), { message: q0(e), domain: q0(n) }) : os(Hr({}, t), { message: Wt(Li(e)), domain: Wt(Li(n)) });
}
async function t5(t, e) {
  return new Yn.TokenSigner("ES256k", e).signAsync(Fb(t));
}
async function e5(t) {
  let e = t, { userSession: n } = e, r = Hb(e, ["userSession"]);
  if (Ob(n)) {
    let { privateKey: s, publicKey: o } = Db(n), i = os(Hr({}, r), { publicKey: o });
    return t5(i, s);
  }
  return Yn.createUnsecuredToken(Fb(t));
}
var n5 = ((t) => (t[t.DEFAULT = 0] = "DEFAULT", t[t.ALL = 1] = "ALL", t[t.NONE = 2] = "NONE", t[t.SINGLE = 3] = "SINGLE", t[t.ANYONECANPAY = 128] = "ANYONECANPAY", t))(n5 || {}), jb = "asigna-stx", Sg = (t, e) => new Promise((n) => {
  function r(s) {
    s.data.source === jb && s.data[e] && (n(s.data[e]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(s5(t, e), "*");
}), r5 = { authenticationRequest: async (t) => Sg(t, "authenticationRequest"), transactionRequest: async (t) => Sg(t, "transactionRequest") }, s5 = (t, e) => ({ source: jb, [e]: t }), o5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = r5);
};
o5();
var i5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function a5(t, e = !0) {
  return function(n, r) {
    var s;
    if (r) return t(n, r);
    let o = vi(), i = Ub();
    if (o && i) return t(n, i);
    if (typeof window > "u") return;
    F8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : i5, c = Jk(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = c, d.persistSelection = e;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = h;
    };
    d.callback = (m) => {
      u(), t(n, m);
    }, d.cancelCallback = () => {
      var m;
      u(), (m = n.onCancel) == null || m.call(n);
    }, document.body.appendChild(d);
    let w = (m) => {
      m.key === "Escape" && (document.removeEventListener("keydown", w), d.remove());
    };
    document.addEventListener("keydown", w);
  };
}
var dl = a5(Q8);
function Yo(t, e, n) {
  return zh(hr(t, e), n);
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
      r = r.padStart(r.length + r.length % 2, "0"), n = un(r);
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
      const r = u5(BigInt(`0x${Se(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Se(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function vg(t) {
  if (typeof t != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof t}`);
  return BigInt(`0x${t}`);
}
function Pc(t, e = 8) {
  return (typeof t == "bigint" ? t : hr(t, !1)).toString(16).padStart(e * 2, "0");
}
function Bu(t) {
  return parseInt(t, 16);
}
function zh(t, e = 16) {
  const n = Pc(t, e);
  return un(n);
}
function c5(t, e) {
  if (t < -(BigInt(1) << e - BigInt(1)) || (BigInt(1) << e - BigInt(1)) - BigInt(1) < t)
    throw `Unable to represent integer in width: ${e}`;
  return t >= BigInt(0) ? BigInt(t) : t + (BigInt(1) << e);
}
function l5(t, e) {
  return t & BigInt(1) << e;
}
function u5(t, e) {
  return l5(t, e - BigInt(1)) ? t - (BigInt(1) << e) : t;
}
const d5 = Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function Se(t) {
  if (!(t instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let e = "";
  for (const n of t)
    e += d5[n];
  return e;
}
function un(t) {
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
function Oa(t) {
  return new TextEncoder().encode(t);
}
function Vh(t) {
  return new TextDecoder().decode(t);
}
function Rb(t) {
  const e = [];
  for (let n = 0; n < t.length; n++)
    e.push(t.charCodeAt(n) & 255);
  return new Uint8Array(e);
}
function f5(t) {
  return String.fromCharCode.apply(null, t);
}
function h5(t) {
  return !Number.isInteger(t) || t < 0 || t > 255;
}
function kg(t) {
  if (t.some(h5))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(t);
}
function _u(...t) {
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
function Ln(t) {
  return _u(...t.map((e) => typeof e == "number" ? kg([e]) : e instanceof Array ? kg(e) : e));
}
var Ag;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Ag || (Ag = {}));
var Eg;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Eg || (Eg = {}));
var $g;
(function(t) {
  t[t.Mainnet = 385875968] = "Mainnet", t[t.Testnet = 4278190080] = "Testnet";
})($g || ($g = {}));
const zb = 33, fd = 32;
function p5(t) {
  if (t.length < fd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const e = t.slice(0, 2), n = t.slice(2, 2 + fd * 2), r = t.slice(2 + fd * 2);
  return {
    recoveryId: Bu(e),
    r: n,
    s: r
  };
}
function g5(t) {
  const e = typeof t == "string" ? un(t) : t;
  if (e.length != 32 && e.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${e.length}`);
  if (e.length == 33 && e[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return e;
}
function y5(t, e) {
  return (t[e + 0] << 8 | t[e + 1]) >>> 0;
}
function w5(t, e, n = 0) {
  return t[n + 0] = e >>> 8, t[n + 1] = e >>> 0, t;
}
function m5(t, e) {
  return t[e];
}
function b5(t, e, n = 0) {
  return t[n] = e, t;
}
function x5(t, e) {
  return t[e] * 2 ** 24 + t[e + 1] * 2 ** 16 + t[e + 2] * 2 ** 8 + t[e + 3];
}
function Ci(t, e, n = 0) {
  return t[n + 3] = e, e >>>= 8, t[n + 2] = e, e >>>= 8, t[n + 1] = e, e >>>= 8, t[n] = e, t;
}
var Bf;
(function(t) {
  t[t.Testnet = 2147483648] = "Testnet", t[t.Mainnet = 1] = "Mainnet";
})(Bf || (Bf = {}));
const S5 = Bf.Mainnet, v5 = 128, k5 = 128, Vb = 16, pi = 32, _f = 80, Mu = 65, A5 = 32, E5 = 64, Zl = 34;
var Rt;
(function(t) {
  t[t.Address = 0] = "Address", t[t.Principal = 1] = "Principal", t[t.LengthPrefixedString = 2] = "LengthPrefixedString", t[t.MemoString = 3] = "MemoString", t[t.AssetInfo = 4] = "AssetInfo", t[t.PostCondition = 5] = "PostCondition", t[t.PublicKey = 6] = "PublicKey", t[t.LengthPrefixedList = 7] = "LengthPrefixedList", t[t.Payload = 8] = "Payload", t[t.MessageSignature = 9] = "MessageSignature", t[t.StructuredDataSignature = 10] = "StructuredDataSignature", t[t.TransactionAuthField = 11] = "TransactionAuthField";
})(Rt || (Rt = {}));
var we;
(function(t) {
  t[t.TokenTransfer = 0] = "TokenTransfer", t[t.SmartContract = 1] = "SmartContract", t[t.VersionedSmartContract = 6] = "VersionedSmartContract", t[t.ContractCall = 2] = "ContractCall", t[t.PoisonMicroblock = 3] = "PoisonMicroblock", t[t.Coinbase = 4] = "Coinbase", t[t.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", t[t.TenureChange = 7] = "TenureChange", t[t.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(we || (we = {}));
var Mf;
(function(t) {
  t[t.Clarity1 = 1] = "Clarity1", t[t.Clarity2 = 2] = "Clarity2", t[t.Clarity3 = 3] = "Clarity3";
})(Mf || (Mf = {}));
var br;
(function(t) {
  t[t.OnChainOnly = 1] = "OnChainOnly", t[t.OffChainOnly = 2] = "OffChainOnly", t[t.Any = 3] = "Any";
})(br || (br = {}));
const Cl = ["onChainOnly", "offChainOnly", "any"], Ig = {
  [Cl[0]]: br.OnChainOnly,
  [Cl[1]]: br.OffChainOnly,
  [Cl[2]]: br.Any,
  [br.OnChainOnly]: br.OnChainOnly,
  [br.OffChainOnly]: br.OffChainOnly,
  [br.Any]: br.Any
};
function $5(t) {
  if (t in Ig)
    return Ig[t];
  throw new Error(`Invalid anchor mode "${t}", must be one of: ${Cl.join(", ")}`);
}
var Jl;
(function(t) {
  t[t.Mainnet = 0] = "Mainnet", t[t.Testnet = 128] = "Testnet";
})(Jl || (Jl = {}));
Jl.Mainnet;
var La;
(function(t) {
  t[t.Allow = 1] = "Allow", t[t.Deny = 2] = "Deny";
})(La || (La = {}));
var xr;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(xr || (xr = {}));
var xn;
(function(t) {
  t[t.Standard = 4] = "Standard", t[t.Sponsored = 5] = "Sponsored";
})(xn || (xn = {}));
var Ze;
(function(t) {
  t[t.SerializeP2PKH = 0] = "SerializeP2PKH", t[t.SerializeP2SH = 1] = "SerializeP2SH", t[t.SerializeP2WPKH = 2] = "SerializeP2WPKH", t[t.SerializeP2WSH = 3] = "SerializeP2WSH", t[t.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", t[t.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Ze || (Ze = {}));
var Ql;
(function(t) {
  t[t.MainnetSingleSig = 22] = "MainnetSingleSig", t[t.MainnetMultiSig = 20] = "MainnetMultiSig", t[t.TestnetSingleSig = 26] = "TestnetSingleSig", t[t.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ql || (Ql = {}));
var gn;
(function(t) {
  t[t.Compressed = 0] = "Compressed", t[t.Uncompressed = 1] = "Uncompressed";
})(gn || (gn = {}));
var vc;
(function(t) {
  t[t.Equal = 1] = "Equal", t[t.Greater = 2] = "Greater", t[t.GreaterEqual = 3] = "GreaterEqual", t[t.Less = 4] = "Less", t[t.LessEqual = 5] = "LessEqual";
})(vc || (vc = {}));
var Nf;
(function(t) {
  t[t.Sends = 16] = "Sends", t[t.DoesNotSend = 17] = "DoesNotSend";
})(Nf || (Nf = {}));
var kc;
(function(t) {
  t[t.Origin = 1] = "Origin", t[t.Standard = 2] = "Standard", t[t.Contract = 3] = "Contract";
})(kc || (kc = {}));
var Lg;
(function(t) {
  t[t.STX = 0] = "STX", t[t.Fungible = 1] = "Fungible", t[t.NonFungible = 2] = "NonFungible";
})(Lg || (Lg = {}));
var Cg;
(function(t) {
  t.Serialization = "Serialization", t.Deserialization = "Deserialization", t.SignatureValidation = "SignatureValidation", t.FeeTooLow = "FeeTooLow", t.BadNonce = "BadNonce", t.NotEnoughFunds = "NotEnoughFunds", t.NoSuchContract = "NoSuchContract", t.NoSuchPublicFunction = "NoSuchPublicFunction", t.BadFunctionArgument = "BadFunctionArgument", t.ContractAlreadyExists = "ContractAlreadyExists", t.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", t.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", t.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", t.BadAddressVersionByte = "BadAddressVersionByte", t.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", t.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", t.TooMuchChaining = "TooMuchChaining", t.ConflictingNonceInMempool = "ConflictingNonceInMempool", t.BadTransactionVersion = "BadTransactionVersion", t.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", t.TransferAmountMustBePositive = "TransferAmountMustBePositive", t.ServerFailureDatabase = "ServerFailureDatabase", t.EstimatorError = "EstimatorError", t.TemporarilyBlacklisted = "TemporarilyBlacklisted", t.ServerFailureOther = "ServerFailureOther";
})(Cg || (Cg = {}));
function Pf(t) {
  if (!Number.isSafeInteger(t) || t < 0)
    throw new Error(`Wrong positive integer: ${t}`);
}
function I5(t) {
  if (typeof t != "boolean")
    throw new Error(`Expected boolean, not ${t}`);
}
function Gb(t, ...e) {
  if (!(t instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (e.length > 0 && !e.includes(t.length))
    throw new TypeError(`Expected Uint8Array of length ${e}, not of length=${t.length}`);
}
function L5(t) {
  if (typeof t != "function" || typeof t.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Pf(t.outputLen), Pf(t.blockLen);
}
function C5(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function T5(t, e) {
  Gb(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ui = {
  number: Pf,
  bool: I5,
  bytes: Gb,
  hash: L5,
  exists: C5,
  output: T5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const hd = (t) => new DataView(t.buffer, t.byteOffset, t.byteLength), ms = (t, e) => t << 32 - e | t >>> e, B5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!B5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function _5(t) {
  if (typeof t != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof t}`);
  return new TextEncoder().encode(t);
}
function Gh(t) {
  if (typeof t == "string" && (t = _5(t)), !(t instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof t})`);
  return t;
}
let Kb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Di(t) {
  const e = (r) => t().update(Gh(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function M5(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
class Kh extends Kb {
  constructor(e, n, r, s) {
    super(), this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(e), this.view = hd(this.buffer);
  }
  update(e) {
    ui.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    e = Gh(e);
    const o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = hd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ui.exists(this), ui.output(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    M5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = hd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const N5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Xb = Uint8Array.from({ length: 16 }, (t, e) => e), P5 = Xb.map((t) => (9 * t + 5) % 16);
let Xh = [Xb], qh = [P5];
for (let t = 0; t < 4; t++)
  for (let e of [Xh, qh])
    e.push(e[t].map((n) => N5[n]));
const qb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((t) => new Uint8Array(t)), H5 = Xh.map((t, e) => t.map((n) => qb[e][n])), U5 = qh.map((t, e) => t.map((n) => qb[e][n])), O5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), D5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), fl = (t, e) => t << e | t >>> 32 - e;
function Tg(t, e, n, r) {
  return t === 0 ? e ^ n ^ r : t === 1 ? e & n | ~e & r : t === 2 ? (e | ~n) ^ r : t === 3 ? e & r | n & ~r : e ^ (n | ~r);
}
const hl = new Uint32Array(16);
class F5 extends Kh {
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
    for (let m = 0; m < 16; m++, n += 4)
      hl[m] = e.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, w = u;
    for (let m = 0; m < 5; m++) {
      const S = 4 - m, b = O5[m], $ = D5[m], H = Xh[m], O = qh[m], k = H5[m], L = U5[m];
      for (let _ = 0; _ < 16; _++) {
        const X = fl(r + Tg(m, o, a, d) + hl[H[_]] + b, k[_]) + u | 0;
        r = u, u = d, d = fl(a, 10) | 0, a = o, o = X;
      }
      for (let _ = 0; _ < 16; _++) {
        const X = fl(s + Tg(S, i, c, h) + hl[O[_]] + $, L[_]) + w | 0;
        s = w, w = h, h = fl(c, 10) | 0, c = i, i = X;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + w | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    hl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const j5 = Di(() => new F5()), R5 = (t, e, n) => t & e ^ ~t & n, z5 = (t, e, n) => t & e ^ t & n ^ e & n, V5 = new Uint32Array([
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
let Yb = class extends Kh {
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
      const w = No[u - 15], m = No[u - 2], S = ms(w, 7) ^ ms(w, 18) ^ w >>> 3, b = ms(m, 17) ^ ms(m, 19) ^ m >>> 10;
      No[u] = b + No[u - 7] + S + No[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = ms(a, 6) ^ ms(a, 11) ^ ms(a, 25), m = h + w + R5(a, c, d) + V5[u] + No[u] | 0, b = (ms(r, 2) ^ ms(r, 13) ^ ms(r, 22)) + z5(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    No.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class G5 extends Yb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Yh = Di(() => new Yb());
Di(() => new G5());
const pl = BigInt(2 ** 32 - 1), Hf = BigInt(32);
function Wb(t, e = !1) {
  return e ? { h: Number(t & pl), l: Number(t >> Hf & pl) } : { h: Number(t >> Hf & pl) | 0, l: Number(t & pl) | 0 };
}
function K5(t, e = !1) {
  let n = new Uint32Array(t.length), r = new Uint32Array(t.length);
  for (let s = 0; s < t.length; s++) {
    const { h: o, l: i } = Wb(t[s], e);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const X5 = (t, e) => BigInt(t >>> 0) << Hf | BigInt(e >>> 0), q5 = (t, e, n) => t >>> n, Y5 = (t, e, n) => t << 32 - n | e >>> n, W5 = (t, e, n) => t >>> n | e << 32 - n, Z5 = (t, e, n) => t << 32 - n | e >>> n, J5 = (t, e, n) => t << 64 - n | e >>> n - 32, Q5 = (t, e, n) => t >>> n - 32 | e << 64 - n, t$ = (t, e) => e, e$ = (t, e) => t, n$ = (t, e, n) => t << n | e >>> 32 - n, r$ = (t, e, n) => e << n | t >>> 32 - n, s$ = (t, e, n) => e << n - 32 | t >>> 64 - n, o$ = (t, e, n) => t << n - 32 | e >>> 64 - n;
function i$(t, e, n, r) {
  const s = (e >>> 0) + (r >>> 0);
  return { h: t + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const a$ = (t, e, n) => (t >>> 0) + (e >>> 0) + (n >>> 0), c$ = (t, e, n, r) => e + n + r + (t / 2 ** 32 | 0) | 0, l$ = (t, e, n, r) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0), u$ = (t, e, n, r, s) => e + n + r + s + (t / 2 ** 32 | 0) | 0, d$ = (t, e, n, r, s) => (t >>> 0) + (e >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), f$ = (t, e, n, r, s, o) => e + n + r + s + o + (t / 2 ** 32 | 0) | 0, ge = {
  fromBig: Wb,
  split: K5,
  toBig: X5,
  shrSH: q5,
  shrSL: Y5,
  rotrSH: W5,
  rotrSL: Z5,
  rotrBH: J5,
  rotrBL: Q5,
  rotr32H: t$,
  rotr32L: e$,
  rotlSH: n$,
  rotlSL: r$,
  rotlBH: s$,
  rotlBL: o$,
  add: i$,
  add3L: a$,
  add3H: c$,
  add4L: l$,
  add4H: u$,
  add5H: f$,
  add5L: d$
}, [h$, p$] = ge.split([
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
class Nu extends Kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: e, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: w, Gh: m, Gl: S, Hh: b, Hl: $ } = this;
    return [e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $];
  }
  // prettier-ignore
  set(e, n, r, s, o, i, a, c, d, h, u, w, m, S, b, $) {
    this.Ah = e | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = w | 0, this.Gh = m | 0, this.Gl = S | 0, this.Hh = b | 0, this.Hl = $ | 0;
  }
  process(e, n) {
    for (let k = 0; k < 16; k++, n += 4)
      Po[k] = e.getUint32(n), Ho[k] = e.getUint32(n += 4);
    for (let k = 16; k < 80; k++) {
      const L = Po[k - 15] | 0, _ = Ho[k - 15] | 0, X = ge.rotrSH(L, _, 1) ^ ge.rotrSH(L, _, 8) ^ ge.shrSH(L, _, 7), W = ge.rotrSL(L, _, 1) ^ ge.rotrSL(L, _, 8) ^ ge.shrSL(L, _, 7), Q = Po[k - 2] | 0, q = Ho[k - 2] | 0, p = ge.rotrSH(Q, q, 19) ^ ge.rotrBH(Q, q, 61) ^ ge.shrSH(Q, q, 6), A = ge.rotrSL(Q, q, 19) ^ ge.rotrBL(Q, q, 61) ^ ge.shrSL(Q, q, 6), M = ge.add4L(W, A, Ho[k - 7], Ho[k - 16]), C = ge.add4H(M, X, p, Po[k - 7], Po[k - 16]);
      Po[k] = C | 0, Ho[k] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: w, Fh: m, Fl: S, Gh: b, Gl: $, Hh: H, Hl: O } = this;
    for (let k = 0; k < 80; k++) {
      const L = ge.rotrSH(u, w, 14) ^ ge.rotrSH(u, w, 18) ^ ge.rotrBH(u, w, 41), _ = ge.rotrSL(u, w, 14) ^ ge.rotrSL(u, w, 18) ^ ge.rotrBL(u, w, 41), X = u & m ^ ~u & b, W = w & S ^ ~w & $, Q = ge.add5L(O, _, W, p$[k], Ho[k]), q = ge.add5H(Q, H, L, X, h$[k], Po[k]), p = Q | 0, A = ge.rotrSH(r, s, 28) ^ ge.rotrBH(r, s, 34) ^ ge.rotrBH(r, s, 39), M = ge.rotrSL(r, s, 28) ^ ge.rotrBL(r, s, 34) ^ ge.rotrBL(r, s, 39), C = r & o ^ r & a ^ o & a, G = s & i ^ s & c ^ i & c;
      H = b | 0, O = $ | 0, b = m | 0, $ = S | 0, m = u | 0, S = w | 0, { h: u, l: w } = ge.add(d | 0, h | 0, q | 0, p | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const R = ge.add3L(p, M, G);
      r = ge.add3H(R, q, A, C), s = R | 0;
    }
    ({ h: r, l: s } = ge.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ge.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ge.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = ge.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: w } = ge.add(this.Eh | 0, this.El | 0, u | 0, w | 0), { h: m, l: S } = ge.add(this.Fh | 0, this.Fl | 0, m | 0, S | 0), { h: b, l: $ } = ge.add(this.Gh | 0, this.Gl | 0, b | 0, $ | 0), { h: H, l: O } = ge.add(this.Hh | 0, this.Hl | 0, H | 0, O | 0), this.set(r, s, o, i, a, c, d, h, u, w, m, S, b, $, H, O);
  }
  roundClean() {
    Po.fill(0), Ho.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class g$ extends Nu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class y$ extends Nu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class w$ extends Nu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Di(() => new Nu());
Di(() => new g$());
const m$ = Di(() => new y$());
Di(() => new w$());
function Zb(t) {
  if (un(t).byteLength != Mu)
    throw Error("Invalid signature");
  return {
    type: Rt.MessageSignature,
    data: t
  };
}
function sc(t, e) {
  return { type: Rt.Address, version: t, hash160: e };
}
function la(t) {
  return Hi.c32address(t.version, t.hash160);
}
function Ti(t, e, n) {
  const r = e || 1, s = n || v5;
  if (p1(t, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Rt.LengthPrefixedString,
    content: t,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Wh(t) {
  const e = Hi.c32addressDecode(t);
  return {
    type: Rt.Address,
    version: e[0],
    hash160: e[1]
  };
}
var yt;
(function(t) {
  t[t.Int = 0] = "Int", t[t.UInt = 1] = "UInt", t[t.Buffer = 2] = "Buffer", t[t.BoolTrue = 3] = "BoolTrue", t[t.BoolFalse = 4] = "BoolFalse", t[t.PrincipalStandard = 5] = "PrincipalStandard", t[t.PrincipalContract = 6] = "PrincipalContract", t[t.ResponseOk = 7] = "ResponseOk", t[t.ResponseErr = 8] = "ResponseErr", t[t.OptionalNone = 9] = "OptionalNone", t[t.OptionalSome = 10] = "OptionalSome", t[t.List = 11] = "List", t[t.Tuple = 12] = "Tuple", t[t.StringASCII = 13] = "StringASCII", t[t.StringUTF8 = 14] = "StringUTF8";
})(yt || (yt = {}));
function b$(t) {
  if (t.type === yt.PrincipalStandard)
    return la(t.address);
  if (t.type === yt.PrincipalContract)
    return `${la(t.address)}.${t.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(t)}`);
}
function Jb(t) {
  if (t.includes(".")) {
    const [e, n] = t.split(".");
    return v$(e, n);
  } else
    return x$(t);
}
function x$(t) {
  const e = Wh(t);
  return { type: yt.PrincipalStandard, address: e };
}
function S$(t) {
  return { type: yt.PrincipalStandard, address: t };
}
function v$(t, e) {
  const n = Wh(t), r = Ti(e);
  return Qb(n, r);
}
function Qb(t, e) {
  if (Oa(e.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: yt.PrincipalContract, address: t, contractName: e };
}
function pd(t, e = !1) {
  switch (t.type) {
    case yt.BoolTrue:
      return !0;
    case yt.BoolFalse:
      return !1;
    case yt.Int:
    case yt.UInt:
      return e ? t.value.toString() : t.value;
    case yt.Buffer:
      return `0x${Se(t.buffer)}`;
    case yt.OptionalNone:
      return null;
    case yt.OptionalSome:
      return es(t.value);
    case yt.ResponseErr:
      return es(t.value);
    case yt.ResponseOk:
      return es(t.value);
    case yt.PrincipalStandard:
    case yt.PrincipalContract:
      return b$(t);
    case yt.List:
      return t.list.map((r) => es(r));
    case yt.Tuple:
      const n = {};
      return Object.keys(t.data).forEach((r) => {
        n[r] = es(t.data[r]);
      }), n;
    case yt.StringASCII:
      return t.data;
    case yt.StringUTF8:
      return t.data;
  }
}
function es(t) {
  switch (t.type) {
    case yt.ResponseErr:
      return { type: jo(t), value: pd(t, !0), success: !1 };
    case yt.ResponseOk:
      return { type: jo(t), value: pd(t, !0), success: !0 };
    default:
      return { type: jo(t), value: pd(t, !0) };
  }
}
function jo(t) {
  switch (t.type) {
    case yt.BoolTrue:
    case yt.BoolFalse:
      return "bool";
    case yt.Int:
      return "int";
    case yt.UInt:
      return "uint";
    case yt.Buffer:
      return `(buff ${t.buffer.length})`;
    case yt.OptionalNone:
      return "(optional none)";
    case yt.OptionalSome:
      return `(optional ${jo(t.value)})`;
    case yt.ResponseErr:
      return `(response UnknownType ${jo(t.value)})`;
    case yt.ResponseOk:
      return `(response ${jo(t.value)} UnknownType)`;
    case yt.PrincipalStandard:
    case yt.PrincipalContract:
      return "principal";
    case yt.List:
      return `(list ${t.list.length} ${t.list.length ? jo(t.list[0]) : "UnknownType"})`;
    case yt.Tuple:
      return `(tuple ${Object.keys(t.data).map((e) => `(${e} ${jo(t.data[e])})`).join(" ")})`;
    case yt.StringASCII:
      return `(string-ascii ${Rb(t.data).length})`;
    case yt.StringUTF8:
      return `(string-utf8 ${Oa(t.data).length})`;
  }
}
const t1 = () => ({ type: yt.BoolTrue }), e1 = () => ({ type: yt.BoolFalse }), k$ = (t) => t ? t1() : e1(), Bg = BigInt("0xffffffffffffffffffffffffffffffff"), A$ = BigInt(0), _g = BigInt("0x7fffffffffffffffffffffffffffffff"), Mg = BigInt("-170141183460469231731687303715884105728"), E$ = (t) => {
  const e = hr(t, !0);
  if (e > _g)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${_g}`);
  if (e < Mg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Mg}`);
  return { type: yt.Int, value: e };
}, jn = (t) => {
  const e = hr(t, !1);
  if (e < A$)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (e > Bg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Bg}`);
  return { type: yt.UInt, value: e };
}, n1 = (t) => {
  if (t.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: yt.Buffer, buffer: t };
};
function r1() {
  return { type: yt.OptionalNone };
}
function s1(t) {
  return { type: yt.OptionalSome, value: t };
}
function $$(t) {
  return { type: yt.ResponseErr, value: t };
}
function I$(t) {
  return { type: yt.ResponseOk, value: t };
}
function L$(t) {
  return { type: yt.List, list: t };
}
function Ur(t) {
  for (const e in t)
    if (!w6(e))
      throw new Error(`"${e}" is not a valid Clarity name`);
  return { type: yt.Tuple, data: t };
}
const He = (t) => ({ type: yt.StringASCII, data: t }), C$ = (t) => ({ type: yt.StringUTF8, data: t });
class o1 extends Kb {
  constructor(e, n) {
    super(), this.finished = !1, this.destroyed = !1, ui.hash(e);
    const r = Gh(n);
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
    return ui.exists(this), this.iHash.update(e), this;
  }
  digestInto(e) {
    ui.exists(this), ui.bytes(e, this.outputLen), this.finished = !0, this.iHash.digestInto(e), this.oHash.update(e), this.oHash.digestInto(e), this.destroy();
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
const i1 = (t, e, n) => new o1(t, e).update(n).digest();
i1.create = (t, e) => new o1(t, e);
Sn.hmacSha256Sync = (t, ...e) => {
  const n = i1.create(Yh, t);
  return e.forEach((r) => n.update(r)), n.digest();
};
function Ca(t) {
  return {
    type: Rt.PublicKey,
    data: un(t)
  };
}
function T$(t, e, n = gn.Compressed) {
  const r = p5(e.data), s = new Nr(vg(r.r), vg(r.s)), o = me.fromSignature(t, s, r.recoveryId), i = n === gn.Compressed;
  return o.toHex(i);
}
function B$(t) {
  return { type: Rt.PublicKey, data: t };
}
function Da(t) {
  return !Se(t.data).startsWith("04");
}
function tu(t) {
  return t.data.slice();
}
function _$(t) {
  const e = P$(t), n = Bc(e.data.slice(0, 32), e.compressed);
  return Ca(Se(n));
}
function M$(t) {
  const e = typeof t == "string" ? t : Se(t), n = me.fromHex(e).toHex(!0);
  return Ca(n);
}
function N$(t) {
  const e = typeof t == "string" ? t : Se(t), n = me.fromHex(e).toHex(!1);
  return Ca(n);
}
function Uf(t) {
  const e = t.readUInt8(), n = e === 4 ? E5 : A5;
  return B$(Ln([e, t.readBytes(n)]));
}
function P$(t) {
  const e = g5(t), n = e.length == zb;
  return { data: e, compressed: n };
}
function H$(t, e) {
  const [n, r] = hu(e, t.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Pc(r, 1) + Nr.fromHex(n).toCompactHex();
  return Zb(o);
}
function U$(t) {
  return _$(t.data);
}
function O$(t, e, n) {
  return typeof t == "string" && (t = Jb(t)), typeof n == "string" && (n = Hg(n)), {
    type: Rt.Payload,
    payloadType: we.TokenTransfer,
    recipient: t,
    amount: hr(e, !1),
    memo: n ?? Hg("")
  };
}
function D$(t, e, n, r) {
  return typeof t == "string" && (t = Wh(t)), typeof e == "string" && (e = Ti(e)), typeof n == "string" && (n = Ti(n)), {
    type: Rt.Payload,
    payloadType: we.ContractCall,
    contractAddress: t,
    contractName: e,
    functionName: n,
    functionArgs: r
  };
}
function Ng(t, e, n) {
  return typeof t == "string" && (t = Ti(t)), typeof e == "string" && (e = q$(e)), typeof n == "number" ? {
    type: Rt.Payload,
    payloadType: we.VersionedSmartContract,
    clarityVersion: n,
    contractName: t,
    codeBody: e
  } : {
    type: Rt.Payload,
    payloadType: we.SmartContract,
    contractName: t,
    codeBody: e
  };
}
function F$() {
  return { type: Rt.Payload, payloadType: we.PoisonMicroblock };
}
function Pg(t, e) {
  if (t.byteLength != pi)
    throw Error(`Coinbase buffer size must be ${pi} bytes`);
  return e != null ? {
    type: Rt.Payload,
    payloadType: we.CoinbaseToAltRecipient,
    coinbaseBytes: t,
    recipient: e
  } : {
    type: Rt.Payload,
    payloadType: we.Coinbase,
    coinbaseBytes: t
  };
}
function j$(t, e, n) {
  if (t.byteLength != pi)
    throw Error(`Coinbase buffer size must be ${pi} bytes`);
  if (n.byteLength != _f)
    throw Error(`VRF proof buffer size must be ${_f} bytes`);
  return {
    type: Rt.Payload,
    payloadType: we.NakamotoCoinbase,
    coinbaseBytes: t,
    recipient: e.type === yt.OptionalSome ? e.value : void 0,
    vrfProof: n
  };
}
var Of;
(function(t) {
  t[t.BlockFound = 0] = "BlockFound", t[t.Extended = 1] = "Extended";
})(Of || (Of = {}));
function R$(t, e, n, r, s, o, i) {
  return {
    type: Rt.Payload,
    payloadType: we.TenureChange,
    tenureHash: t,
    previousTenureHash: e,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function a1(t) {
  const e = [];
  switch (e.push(t.payloadType), t.payloadType) {
    case we.TokenTransfer:
      e.push(En(t.recipient)), e.push(Yo(t.amount, !1, 8)), e.push(Rs(t.memo));
      break;
    case we.ContractCall:
      e.push(Rs(t.contractAddress)), e.push(Rs(t.contractName)), e.push(Rs(t.functionName));
      const n = new Uint8Array(4);
      Ci(n, t.functionArgs.length, 0), e.push(n), t.functionArgs.forEach((r) => {
        e.push(En(r));
      });
      break;
    case we.SmartContract:
      e.push(Rs(t.contractName)), e.push(Rs(t.codeBody));
      break;
    case we.VersionedSmartContract:
      e.push(t.clarityVersion), e.push(Rs(t.contractName)), e.push(Rs(t.codeBody));
      break;
    case we.PoisonMicroblock:
      break;
    case we.Coinbase:
      e.push(t.coinbaseBytes);
      break;
    case we.CoinbaseToAltRecipient:
      e.push(t.coinbaseBytes), e.push(En(t.recipient));
      break;
    case we.NakamotoCoinbase:
      e.push(t.coinbaseBytes), e.push(En(t.recipient ? s1(t.recipient) : r1())), e.push(t.vrfProof);
      break;
    case we.TenureChange:
      e.push(un(t.tenureHash)), e.push(un(t.previousTenureHash)), e.push(un(t.burnViewHash)), e.push(un(t.previousTenureEnd)), e.push(Ci(new Uint8Array(4), t.previousTenureBlocks)), e.push(b5(new Uint8Array(1), t.cause)), e.push(un(t.publicKeyHash));
      break;
  }
  return Ln(e);
}
function z$(t) {
  switch (t.readUInt8Enum(we, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case we.TokenTransfer:
      const n = Gr(t), r = hr(t.readBytes(8), !1), s = l1(t);
      return O$(n, r, s);
    case we.ContractCall:
      const o = Ta(t), i = Vr(t), a = Vr(t), c = [], d = t.readUInt32BE();
      for (let k = 0; k < d; k++) {
        const L = Gr(t);
        c.push(L);
      }
      return D$(o, i, a, c);
    case we.SmartContract:
      const h = Vr(t), u = Vr(t, 4, 1e5);
      return Ng(h, u);
    case we.VersionedSmartContract: {
      const k = t.readUInt8Enum(Mf, (X) => {
        throw new Error(`Cannot recognize ClarityVersion: ${X}`);
      }), L = Vr(t), _ = Vr(t, 4, 1e5);
      return Ng(L, _, k);
    }
    case we.PoisonMicroblock:
      return F$();
    case we.Coinbase: {
      const k = t.readBytes(pi);
      return Pg(k);
    }
    case we.CoinbaseToAltRecipient: {
      const k = t.readBytes(pi), L = Gr(t);
      return Pg(k, L);
    }
    case we.NakamotoCoinbase: {
      const k = t.readBytes(pi), L = Gr(t), _ = t.readBytes(_f);
      return j$(k, L, _);
    }
    case we.TenureChange:
      const w = Se(t.readBytes(20)), m = Se(t.readBytes(20)), S = Se(t.readBytes(20)), b = Se(t.readBytes(32)), $ = t.readUInt32BE(), H = t.readUInt8Enum(Of, (k) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${k}`);
      }), O = Se(t.readBytes(20));
      return R$(w, m, S, b, $, H, O);
  }
}
class Pu extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class oi extends Pu {
  constructor(e) {
    super(e);
  }
}
class Mr extends Pu {
  constructor(e) {
    super(e);
  }
}
class eu extends Pu {
  constructor(e) {
    super(e);
  }
}
class di extends Pu {
  constructor(e) {
    super(e);
  }
}
var ns;
(function(t) {
  t[t.PublicKeyCompressed = 0] = "PublicKeyCompressed", t[t.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", t[t.SignatureCompressed = 2] = "SignatureCompressed", t[t.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ns || (ns = {}));
function Df(t) {
  return Zb(Se(t.readBytes(Mu)));
}
function ua(t, e) {
  return {
    pubKeyEncoding: t,
    type: Rt.TransactionAuthField,
    contents: e
  };
}
function V$(t) {
  const e = t.readUInt8Enum(ns, (n) => {
    throw new Mr(`Could not read ${n} as AuthFieldType`);
  });
  switch (e) {
    case ns.PublicKeyCompressed:
      return ua(gn.Compressed, Uf(t));
    case ns.PublicKeyUncompressed:
      return ua(gn.Uncompressed, N$(Uf(t).data));
    case ns.SignatureCompressed:
      return ua(gn.Compressed, Df(t));
    case ns.SignatureUncompressed:
      return ua(gn.Uncompressed, Df(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(e)}`);
  }
}
function Zh(t) {
  return un(t.data);
}
function G$(t) {
  const e = [];
  switch (t.contents.type) {
    case Rt.PublicKey:
      e.push(t.pubKeyEncoding === gn.Compressed ? ns.PublicKeyCompressed : ns.PublicKeyUncompressed), e.push(tu(M$(t.contents.data)));
      break;
    case Rt.MessageSignature:
      e.push(t.pubKeyEncoding === gn.Compressed ? ns.SignatureCompressed : ns.SignatureUncompressed), e.push(Zh(t.contents));
      break;
  }
  return Ln(e);
}
function Rs(t) {
  switch (t.type) {
    case Rt.Address:
      return Hc(t);
    case Rt.Principal:
      return c1(t);
    case Rt.LengthPrefixedString:
      return Ba(t);
    case Rt.MemoString:
      return Y$(t);
    case Rt.AssetInfo:
      return u1(t);
    case Rt.PostCondition:
      return W$(t);
    case Rt.PublicKey:
      return tu(t);
    case Rt.LengthPrefixedList:
      return tp(t);
    case Rt.Payload:
      return a1(t);
    case Rt.TransactionAuthField:
      return G$(t);
    case Rt.MessageSignature:
      return Zh(t);
  }
}
function K$() {
  return {
    type: Rt.Address,
    version: Ql.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Jh(t, e, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((e === Ze.SerializeP2PKH || e === Ze.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((e === Ze.SerializeP2WPKH || e === Ze.SerializeP2WSH || e === Ze.SerializeP2WSHNonSequential) && !r.every(Da))
    throw Error("Public keys must be compressed for segwit");
  switch (e) {
    case Ze.SerializeP2PKH:
      return sc(t, h6(r[0].data));
    case Ze.SerializeP2WPKH:
      return sc(t, p6(r[0].data));
    case Ze.SerializeP2SH:
    case Ze.SerializeP2SHNonSequential:
      return sc(t, g6(n, r.map(tu)));
    case Ze.SerializeP2WSH:
    case Ze.SerializeP2WSHNonSequential:
      return sc(t, y6(n, r.map(tu)));
  }
}
function Hc(t) {
  const e = [];
  return e.push(un(Pc(t.version, 1))), e.push(un(t.hash160)), Ln(e);
}
function Ta(t) {
  const e = Bu(Se(t.readBytes(1))), n = Se(t.readBytes(20));
  return { type: Rt.Address, version: e, hash160: n };
}
function c1(t) {
  const e = [];
  return e.push(t.prefix), e.push(Hc(t.address)), t.prefix === kc.Contract && e.push(Ba(t.contractName)), Ln(e);
}
function X$(t) {
  const e = t.readUInt8Enum(kc, (s) => {
    throw new Mr(`Unexpected Principal payload type: ${s}`);
  }), n = Ta(t);
  if (e === kc.Standard)
    return { type: Rt.Principal, prefix: e, address: n };
  const r = Vr(t);
  return {
    type: Rt.Principal,
    prefix: e,
    address: n,
    contractName: r
  };
}
function Ba(t) {
  const e = [], n = Oa(t.content), r = n.byteLength;
  return e.push(un(Pc(r, t.lengthPrefixBytes))), e.push(n), Ln(e);
}
function Vr(t, e, n) {
  e = e || 1;
  const r = Bu(Se(t.readBytes(e))), s = Vh(t.readBytes(r));
  return Ti(s, e, n ?? 128);
}
function q$(t) {
  return Ti(t, 4, 1e5);
}
function Hg(t) {
  if (t && p1(t, Zl))
    throw new Error(`Memo exceeds maximum length of ${Zl} bytes`);
  return { type: Rt.MemoString, content: t };
}
function Y$(t) {
  const e = [], n = Oa(t.content), r = f6(Se(n), Zl * 2);
  return e.push(un(r)), Ln(e);
}
function l1(t) {
  let e = Vh(t.readBytes(Zl));
  return e = e.replace(/\u0000*$/, ""), { type: Rt.MemoString, content: e };
}
function u1(t) {
  const e = [];
  return e.push(Hc(t.address)), e.push(Ba(t.contractName)), e.push(Ba(t.assetName)), Ln(e);
}
function Ff(t) {
  return {
    type: Rt.AssetInfo,
    address: Ta(t),
    contractName: Vr(t),
    assetName: Vr(t)
  };
}
function Qh(t, e) {
  return {
    type: Rt.LengthPrefixedList,
    lengthPrefixBytes: e || 4,
    values: t
  };
}
function tp(t) {
  const e = t.values, n = [];
  n.push(un(Pc(e.length, t.lengthPrefixBytes)));
  for (const r of e)
    n.push(Rs(r));
  return Ln(n);
}
function d1(t, e, n) {
  const r = Bu(Se(t.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (e) {
      case Rt.Address:
        s.push(Ta(t));
        break;
      case Rt.LengthPrefixedString:
        s.push(Vr(t));
        break;
      case Rt.MemoString:
        s.push(l1(t));
        break;
      case Rt.AssetInfo:
        s.push(Ff(t));
        break;
      case Rt.PostCondition:
        s.push(Z$(t));
        break;
      case Rt.PublicKey:
        s.push(Uf(t));
        break;
      case Rt.TransactionAuthField:
        s.push(V$(t));
        break;
    }
  return Qh(s, n);
}
function W$(t) {
  const e = [];
  if (e.push(t.conditionType), e.push(c1(t.principal)), (t.conditionType === xr.Fungible || t.conditionType === xr.NonFungible) && e.push(u1(t.assetInfo)), t.conditionType === xr.NonFungible && e.push(En(t.assetName)), e.push(t.conditionCode), t.conditionType === xr.STX || t.conditionType === xr.Fungible) {
    if (t.amount > BigInt("0xffffffffffffffff"))
      throw new oi("The post-condition amount may not be larger than 8 bytes");
    e.push(Yo(t.amount, !1, 8));
  }
  return Ln(e);
}
function Z$(t) {
  const e = t.readUInt8Enum(xr, (i) => {
    throw new Mr(`Could not read ${i} as PostConditionType`);
  }), n = X$(t);
  let r, s, o;
  switch (e) {
    case xr.STX:
      return r = t.readUInt8Enum(vc, (a) => {
        throw new Mr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Se(t.readBytes(8))}`), {
        type: Rt.PostCondition,
        conditionType: xr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case xr.Fungible:
      return s = Ff(t), r = t.readUInt8Enum(vc, (a) => {
        throw new Mr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${Se(t.readBytes(8))}`), {
        type: Rt.PostCondition,
        conditionType: xr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case xr.NonFungible:
      s = Ff(t);
      const i = Gr(t);
      return r = t.readUInt8Enum(Nf, (a) => {
        throw new Mr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Rt.PostCondition,
        conditionType: xr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Ts(t, e) {
  return Ln([t, e]);
}
function J$(t) {
  return new Uint8Array([t.type]);
}
function Q$(t) {
  return t.type === yt.OptionalNone ? new Uint8Array([t.type]) : Ts(t.type, En(t.value));
}
function t6(t) {
  const e = new Uint8Array(4);
  return Ci(e, t.buffer.length, 0), Ts(t.type, _u(e, t.buffer));
}
function e6(t) {
  const e = zh(c5(t.value, BigInt(k5)), Vb);
  return Ts(t.type, e);
}
function n6(t) {
  const e = zh(t.value, Vb);
  return Ts(t.type, e);
}
function r6(t) {
  return Ts(t.type, Hc(t.address));
}
function s6(t) {
  return Ts(t.type, _u(Hc(t.address), Ba(t.contractName)));
}
function o6(t) {
  return Ts(t.type, En(t.value));
}
function i6(t) {
  const e = [], n = new Uint8Array(4);
  Ci(n, t.list.length, 0), e.push(n);
  for (const r of t.list) {
    const s = En(r);
    e.push(s);
  }
  return Ts(t.type, Ln(e));
}
function a6(t) {
  const e = [], n = new Uint8Array(4);
  Ci(n, Object.keys(t.data).length, 0), e.push(n);
  const r = Object.keys(t.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Ti(s);
    e.push(Ba(o));
    const i = En(t.data[s]);
    e.push(i);
  }
  return Ts(t.type, Ln(e));
}
function f1(t, e) {
  const n = [], r = e == "ascii" ? Rb(t.data) : Oa(t.data), s = new Uint8Array(4);
  return Ci(s, r.length, 0), n.push(s), n.push(r), Ts(t.type, Ln(n));
}
function c6(t) {
  return f1(t, "ascii");
}
function l6(t) {
  return f1(t, "utf8");
}
function En(t) {
  switch (t.type) {
    case yt.BoolTrue:
    case yt.BoolFalse:
      return J$(t);
    case yt.OptionalNone:
    case yt.OptionalSome:
      return Q$(t);
    case yt.Buffer:
      return t6(t);
    case yt.UInt:
      return n6(t);
    case yt.Int:
      return e6(t);
    case yt.PrincipalStandard:
      return r6(t);
    case yt.PrincipalContract:
      return s6(t);
    case yt.ResponseOk:
    case yt.ResponseErr:
      return o6(t);
    case yt.List:
      return i6(t);
    case yt.Tuple:
      return a6(t);
    case yt.StringASCII:
      return c6(t);
    case yt.StringUTF8:
      return l6(t);
    default:
      throw new oi("Unable to serialize. Invalid Clarity Value.");
  }
}
function u6(t) {
  const e = Object.values(t).filter((r) => typeof r == "number"), n = new Set(e);
  return (r) => n.has(r);
}
const Ug = /* @__PURE__ */ new Map();
function h1(t, e) {
  const n = Ug.get(t);
  if (n !== void 0)
    return n(e);
  const r = u6(t);
  return Ug.set(t, r), h1(t, e);
}
class fc {
  constructor(e) {
    this.consumed = 0, this.source = e;
  }
  readBytes(e) {
    const n = this.source.subarray(this.consumed, this.consumed + e);
    return this.consumed += e, n;
  }
  readUInt32BE() {
    return x5(this.readBytes(4), 0);
  }
  readUInt8() {
    return m5(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return y5(this.readBytes(2), 0);
  }
  readBigUIntLE(e) {
    const n = this.readBytes(e).slice().reverse(), r = Se(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(e) {
    const n = this.readBytes(e), r = Se(n);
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
    if (h1(e, r))
      return r;
    throw n(r);
  }
}
function Gr(t) {
  let e;
  if (typeof t == "string") {
    const r = t.slice(0, 2).toLowerCase() === "0x";
    e = new fc(un(r ? t.slice(2) : t));
  } else t instanceof Uint8Array ? e = new fc(t) : e = t;
  switch (e.readUInt8Enum(yt, (r) => {
    throw new Mr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case yt.Int:
      return E$(e.readBytes(16));
    case yt.UInt:
      return jn(e.readBytes(16));
    case yt.Buffer:
      const r = e.readUInt32BE();
      return n1(e.readBytes(r));
    case yt.BoolTrue:
      return t1();
    case yt.BoolFalse:
      return e1();
    case yt.PrincipalStandard:
      const s = Ta(e);
      return S$(s);
    case yt.PrincipalContract:
      const o = Ta(e), i = Vr(e);
      return Qb(o, i);
    case yt.ResponseOk:
      return I$(Gr(e));
    case yt.ResponseErr:
      return $$(Gr(e));
    case yt.OptionalNone:
      return r1();
    case yt.OptionalSome:
      return s1(Gr(e));
    case yt.List:
      const a = e.readUInt32BE(), c = [];
      for (let b = 0; b < a; b++)
        c.push(Gr(e));
      return L$(c);
    case yt.Tuple:
      const d = e.readUInt32BE(), h = {};
      for (let b = 0; b < d; b++) {
        const $ = Vr(e).content;
        if ($ === void 0)
          throw new Mr('"content" is undefined');
        h[$] = Gr(e);
      }
      return Ur(h);
    case yt.StringASCII:
      const u = e.readUInt32BE(), w = f5(e.readBytes(u));
      return He(w);
    case yt.StringUTF8:
      const m = e.readUInt32BE(), S = Vh(e.readBytes(m));
      return C$(S);
    default:
      throw new Mr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const d6 = (t) => t.length % 2 == 0 ? t : `0${t}`, f6 = (t, e) => t.padEnd(e, "0"), p1 = (t, e) => t ? Oa(t).length > e : !1;
function jf(t) {
  return Mm(t);
}
const Ac = (t) => j5(Yh(t)), ep = (t) => Se(m$(t)), h6 = (t) => Se(Ac(t)), p6 = (t) => {
  const e = Ac(t), n = _u(new Uint8Array([0]), new Uint8Array([e.length]), e), r = Ac(n);
  return Se(r);
}, g6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + e.length), n.push(174);
  const r = Ln(n), s = Ac(r);
  return Se(s);
}, y6 = (t, e) => {
  if (t > 15 || e.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + t), e.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + e.length), n.push(174);
  const r = Ln(n), s = Yh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Ln(o), a = Ac(i);
  return Se(a);
};
function w6(t) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(t) && t.length < 128;
}
function g1(t) {
  const e = En(t);
  return `0x${Se(e)}`;
}
function m6(t) {
  return Gr(t);
}
const pa = (t) => {
  try {
    return Hi.c32addressDecode(t), !0;
  } catch {
    return !1;
  }
};
function np() {
  return {
    type: Rt.MessageSignature,
    data: Se(new Uint8Array(Mu))
  };
}
function y1(t, e, n, r) {
  const s = Jh(0, t, 1, [Ca(e)]).hash160, o = Da(Ca(e)) ? gn.Compressed : gn.Uncompressed;
  return {
    hashMode: t,
    signer: s,
    nonce: hr(n, !1),
    fee: hr(r, !1),
    keyEncoding: o,
    signature: np()
  };
}
function Ec(t) {
  return "signature" in t;
}
function Og(t) {
  return t === Ze.SerializeP2SH || t === Ze.SerializeP2WSH;
}
function b6(t) {
  return t === Ze.SerializeP2SHNonSequential || t === Ze.SerializeP2WSHNonSequential;
}
function Dg(t) {
  const e = jf(t);
  return e.nonce = 0, e.fee = 0, Ec(e) ? e.signature = np() : e.fields = [], {
    ...e,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function x6(t) {
  const e = [
    t.hashMode,
    un(t.signer),
    Yo(t.nonce, !1, 8),
    Yo(t.fee, !1, 8),
    t.keyEncoding,
    Zh(t.signature)
  ];
  return Ln(e);
}
function S6(t) {
  const e = [
    t.hashMode,
    un(t.signer),
    Yo(t.nonce, !1, 8),
    Yo(t.fee, !1, 8)
  ], n = Qh(t.fields);
  e.push(tp(n));
  const r = new Uint8Array(2);
  return w5(r, t.signaturesRequired, 0), e.push(r), Ln(e);
}
function v6(t, e) {
  const n = Se(e.readBytes(20)), r = BigInt(`0x${Se(e.readBytes(8))}`), s = BigInt(`0x${Se(e.readBytes(8))}`), o = e.readUInt8Enum(gn, (a) => {
    throw new Mr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (t === Ze.SerializeP2WPKH && o != gn.Compressed)
    throw new Mr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Df(e);
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function k6(t, e) {
  const n = Se(e.readBytes(20)), r = BigInt("0x" + Se(e.readBytes(8))), s = BigInt("0x" + Se(e.readBytes(8))), o = d1(e, Rt.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Rt.PublicKey:
        Da(d.contents) || (i = !0);
        break;
      case Rt.MessageSignature:
        if (d.pubKeyEncoding === gn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new di("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = e.readUInt16BE();
  if (i && (t === Ze.SerializeP2WSH || t === Ze.SerializeP2WSHNonSequential))
    throw new di("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: t,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function gd(t) {
  return Ec(t) ? x6(t) : S6(t);
}
function yd(t) {
  const e = t.readUInt8Enum(Ze, (n) => {
    throw new Mr(`Could not parse ${n} as AddressHashMode`);
  });
  return e === Ze.SerializeP2PKH || e === Ze.SerializeP2WPKH ? v6(e, t) : k6(e, t);
}
function w1(t, e, n, r) {
  const o = t + Se(new Uint8Array([e])) + Se(Yo(n, !1, 8)) + Se(Yo(r, !1, 8));
  if (un(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return ep(un(o));
}
function m1(t, e, n) {
  const r = 33 + Mu, s = Da(e) ? gn.Compressed : gn.Uncompressed, o = t + d6(s.toString(16)) + n.data, i = un(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return ep(i);
}
function A6(t, e, n, r, s) {
  const o = w1(t, e, n, r), i = H$(s, o), a = U$(s), c = m1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function b1(t, e, n, r, s, o) {
  const i = w1(t, e, n, r), a = Ca(T$(i, o, s)), c = m1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function E6() {
  const t = y1(Ze.SerializeP2PKH, "", 0, 0);
  return t.signer = K$().hash160, t.keyEncoding = gn.Compressed, t.signature = np(), t;
}
function Fg(t, e, n) {
  return Ec(t) ? $6(t, e, n) : I6(t, e, n);
}
function $6(t, e, n) {
  const { pubKey: r, nextSigHash: s } = b1(e, n, t.fee, t.nonce, t.keyEncoding, t.signature), o = Jh(0, t.hashMode, 1, [r]).hash160;
  if (o !== t.signer)
    throw new di(`Signer hash does not equal hash of public key(s): ${o} != ${t.signer}`);
  return s;
}
function I6(t, e, n) {
  const r = [];
  let s = e, o = !1, i = 0;
  for (const c of t.fields)
    switch (c.contents.type) {
      case Rt.PublicKey:
        Da(c.contents) || (o = !0), r.push(c.contents);
        break;
      case Rt.MessageSignature:
        c.pubKeyEncoding === gn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = b1(s, n, t.fee, t.nonce, c.pubKeyEncoding, c.contents);
        if (Og(t.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new di("Too many signatures");
        break;
    }
  if (Og(t.hashMode) && i !== t.signaturesRequired || b6(t.hashMode) && i < t.signaturesRequired)
    throw new di("Incorrect number of signatures");
  if (o && (t.hashMode === Ze.SerializeP2WSH || t.hashMode === Ze.SerializeP2WSHNonSequential))
    throw new di("Uncompressed keys are not allowed in this hash mode");
  const a = Jh(0, t.hashMode, t.signaturesRequired, r).hash160;
  if (a !== t.signer)
    throw new di(`Signer hash does not equal hash of public key(s): ${a} != ${t.signer}`);
  return s;
}
function x1(t) {
  return {
    authType: xn.Standard,
    spendingCondition: t
  };
}
function S1(t, e) {
  return {
    authType: xn.Sponsored,
    spendingCondition: t,
    sponsorSpendingCondition: e || y1(Ze.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function jg(t) {
  if (t.spendingCondition)
    switch (t.authType) {
      case xn.Standard:
        return x1(Dg(t.spendingCondition));
      case xn.Sponsored:
        return S1(Dg(t.spendingCondition), E6());
      default:
        throw new eu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function L6(t, e) {
  switch (t.authType) {
    case xn.Standard:
      return Fg(t.spendingCondition, e, xn.Standard);
    case xn.Sponsored:
      return Fg(t.spendingCondition, e, xn.Standard);
    default:
      throw new eu("Invalid origin auth type");
  }
}
function C6(t, e) {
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
function T6(t, e) {
  const n = {
    ...t.spendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    spendingCondition: n
  };
}
function B6(t, e) {
  const n = {
    ...t.sponsorSpendingCondition,
    nonce: hr(e, !1)
  };
  return {
    ...t,
    sponsorSpendingCondition: n
  };
}
function _6(t, e) {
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
function M6(t) {
  const e = [];
  switch (e.push(t.authType), t.authType) {
    case xn.Standard:
      e.push(gd(t.spendingCondition));
      break;
    case xn.Sponsored:
      e.push(gd(t.spendingCondition)), e.push(gd(t.sponsorSpendingCondition));
      break;
  }
  return Ln(e);
}
function N6(t) {
  const e = t.readUInt8Enum(xn, (r) => {
    throw new Mr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (e) {
    case xn.Standard:
      return n = yd(t), x1(n);
    case xn.Sponsored:
      n = yd(t);
      const r = yd(t);
      return S1(n, r);
  }
}
class P6 {
  constructor(e, n, r, s, o, i, a) {
    if (this.version = e, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: hr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? S5, this.postConditionMode = o ?? La.Deny, this.postConditions = s ?? Qh([]), i)
      this.anchorMode = $5(i);
    else
      switch (r.payloadType) {
        case we.Coinbase:
        case we.CoinbaseToAltRecipient:
        case we.NakamotoCoinbase:
        case we.PoisonMicroblock:
        case we.TenureChange:
          this.anchorMode = br.OnChainOnly;
          break;
        case we.ContractCall:
        case we.SmartContract:
        case we.VersionedSmartContract:
        case we.TokenTransfer:
          this.anchorMode = br.Any;
          break;
      }
  }
  signBegin() {
    const e = jf(this);
    return e.auth = jg(e.auth), e.txid();
  }
  verifyBegin() {
    const e = jf(this);
    return e.auth = jg(e.auth), e.txid();
  }
  verifyOrigin() {
    return L6(this.auth, this.verifyBegin());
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
    if (n && !Ec(n)) {
      const r = Da(e);
      n.fields.push(ua(r ? gn.Compressed : gn.Uncompressed, e));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(e, n, r, s) {
    const { nextSig: o, nextSigHash: i } = A6(n, r, e.fee, e.nonce, s);
    return Ec(e) ? e.signature = o : e.fields.push(ua(s.data.byteLength === zb ? gn.Compressed : gn.Uncompressed, o)), i;
  }
  txid() {
    const e = this.serialize();
    return ep(e);
  }
  setSponsor(e) {
    if (this.auth.authType != xn.Sponsored)
      throw new eu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = _6(this.auth, e);
  }
  setFee(e) {
    this.auth = C6(this.auth, e);
  }
  setNonce(e) {
    this.auth = T6(this.auth, e);
  }
  setSponsorNonce(e) {
    if (this.auth.authType != xn.Sponsored)
      throw new eu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = B6(this.auth, e);
  }
  serialize() {
    if (this.version === void 0)
      throw new oi('"version" is undefined');
    if (this.chainId === void 0)
      throw new oi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new oi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new oi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new oi('"payload" is undefined');
    const e = [];
    e.push(this.version);
    const n = new Uint8Array(4);
    return Ci(n, this.chainId, 0), e.push(n), e.push(M6(this.auth)), e.push(this.anchorMode), e.push(this.postConditionMode), e.push(tp(this.postConditions)), e.push(a1(this.payload)), Ln(e);
  }
}
function da(t) {
  let e;
  typeof t == "string" ? t.slice(0, 2).toLowerCase() === "0x" ? e = new fc(un(t.slice(2))) : e = new fc(un(t)) : t instanceof Uint8Array ? e = new fc(t) : e = t;
  const n = e.readUInt8Enum(Jl, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = e.readUInt32BE(), s = N6(e), o = e.readUInt8Enum(br, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = e.readUInt8Enum(La, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = d1(e, Rt.PostCondition), c = z$(e);
  return new P6(n, s, c, a, i, o, r);
}
const H6 = k$, hc = jn, U6 = n1;
const O6 = /* @__PURE__ */ new Set([4001, -31001]), D6 = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], F6 = ["result", "data", "payload", "response", "params"], Rg = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Hu = (t) => typeof t == "string" && t.toLowerCase().includes("xverse"), Fi = () => {
  if (!(typeof window > "u")) {
    try {
      const t = window.top;
      if (t && t !== window.self && t.location.origin === window.location.origin)
        return t;
    } catch {
    }
    return window;
  }
}, Ks = (t, e) => {
  if (!(!t || !e))
    return e.split(".").reduce((n, r) => n == null ? void 0 : n[r], t);
}, j6 = (t, e) => t.id === e.id || !!(t.name && e.name && t.name.toLowerCase() === e.name.toLowerCase()), v1 = (t) => {
  if (!t)
    return [];
  const e = t, n = [
    ...e.btc_providers ?? [],
    ...e.webbtc_providers ?? [],
    ...e.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => j6(o, r)) === s
  );
}, k1 = (t) => t ? v1(Fi()).some(
  (e) => {
    var n;
    return e.id === t && (Hu(e.id) || ((n = e.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, A1 = () => {
  if (typeof window > "u")
    return;
  const t = Fi(), e = v1(t).filter(
    (n) => {
      var r;
      return Hu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of e) {
    const r = Ks(t, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of D6) {
    const r = Ks(t, n) ?? (t === window ? void 0 : Ks(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, R6 = (t) => {
  if (typeof window > "u" || !t)
    return;
  const e = Fi(), n = Ks(e, t) ?? (e === window ? void 0 : Ks(window, t)) ?? vu(t);
  if (n)
    return n;
  if (Hu(t) || k1(t))
    return A1();
}, gl = (t, e) => {
  try {
    t == null || t(e);
  } catch {
  }
}, z6 = ["blockstack-session", "blockstack"], V6 = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const t of z6) {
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
V6();
const E1 = (t) => t.startsWith("0x") || t.startsWith("0X") ? t.slice(2) : t, Tr = (t) => {
  if (typeof t != "string")
    return null;
  const e = t.trim();
  return e.length > 0 ? e : null;
}, G6 = (t) => {
  const e = Tr(t);
  if (!e)
    return null;
  const n = E1(e);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : e.startsWith("0x") || e.startsWith("0X") ? e : `0x${n}`;
}, K6 = (t) => {
  const e = Tr(t);
  if (!e)
    return null;
  const n = E1(e);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Rf = (t, e = "mainnet") => {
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
      return Rf(n.network, e);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Rf(r, e);
  }
  return e;
}, gi = (t) => {
  if (typeof t > "u" || t === null)
    return;
  if (typeof t == "bigint")
    return t.toString(10);
  if (typeof t == "number")
    return Number.isFinite(t) ? String(t) : void 0;
  const e = String(t).trim();
  return e.length > 0 ? e : void 0;
}, $c = (t, e = 0) => {
  if (e > 8)
    return null;
  if (typeof t == "string") {
    const s = t.trim();
    return pa(s) ? s : null;
  }
  if (!t)
    return null;
  if (Array.isArray(t)) {
    for (const s of t) {
      const o = $c(s, e + 1);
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
    const o = $c(n[s], e + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && pa(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && pa(n.testnet) ? n.testnet.trim() : null;
}, zg = (t) => {
  const e = t && typeof t == "object" && "code" in t ? t.code : void 0, r = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, $1 = (t) => {
  if (t && typeof t == "object") {
    const r = "code" in t ? t.code : void 0;
    if (typeof r == "number" && O6.has(r))
      return !0;
  }
  const n = (t instanceof Error ? t.message : String(t ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Bi = (t) => {
  if (t instanceof Error)
    return t;
  const e = t && typeof t == "object" ? t : {}, n = e.error && typeof e.error == "object" ? e.error : null, r = Tr(n == null ? void 0 : n.message) ?? Tr(e.message) ?? Tr(e.error) ?? Tr(t) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? e.code, s.data = (n == null ? void 0 : n.data) ?? e.data, s;
}, _a = (t) => {
  if (t && typeof t == "object") {
    const e = t;
    if (e.error)
      throw Bi(e);
    if (e.status === "error")
      throw Bi(e.result ?? e);
  }
  return t;
}, Vg = async (t, e, n) => {
  if (typeof t.request != "function")
    throw new Error(`Wallet provider does not support request("${e}").`);
  try {
    const r = await t.request(e, n);
    return _a(r);
  } catch (r) {
    throw Bi(r);
  }
}, I1 = () => A1(), rp = () => {
  if (typeof window > "u")
    return;
  const t = Fi();
  for (const e of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Ks(t, e) ?? (t === window ? void 0 : Ks(window, e));
    if (n)
      return n;
  }
}, Gg = () => {
  if (typeof window > "u")
    return;
  const t = rp();
  if (typeof (t == null ? void 0 : t.transactionRequest) == "function")
    return t;
  const e = Fi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Ks(e, n) ?? (e === window ? void 0 : Ks(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Tl = (t) => {
  var r, s;
  const e = vi();
  if (Hu(e) || k1(e))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Fi() ?? window;
  return t === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || t === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || t === I1();
}, wd = (t) => {
  const e = K6(t);
  if (!e)
    return null;
  try {
    const n = da(e).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, nu = (t, e = 0) => {
  if (e > 6 || typeof t > "u" || t === null)
    return null;
  const n = wd(t), r = G6(t) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Tr(t) ?? void 0 : void 0
    };
  if (Array.isArray(t)) {
    for (const a of t) {
      const c = nu(a, e + 1);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof t != "object")
    return null;
  const s = t;
  let o = null;
  for (const a of Rg)
    if (wd(s[a])) {
      o = Tr(s[a]);
      break;
    }
  const i = Tr(s.txId) || Tr(s.txid) || Tr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Tr(s.txRaw) ?? void 0
    };
  for (const a of Rg) {
    const c = wd(s[a]);
    if (c)
      return {
        ...s,
        txId: c,
        txid: c,
        txRaw: Tr(s[a]) ?? void 0
      };
  }
  for (const a of F6) {
    const c = s[a], d = nu(c, e + 1);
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
}, md = (t) => {
  const e = nu(t);
  if (e)
    return e;
  throw new Error("Wallet response did not include a transaction id.");
}, X6 = (t) => {
  const e = nu(t);
  return e || (t && typeof t == "object" ? t : { result: t });
}, q6 = (t) => ({
  ...t,
  fee: gi(t.fee),
  nonce: gi(t.nonce),
  sponsored: t.sponsored === !0
}), Kg = (t) => ({
  recipient: t.recipient,
  amount: gi(t.amount) ?? "0",
  memo: t.memo,
  network: Rf(t.network),
  address: t.stxAddress,
  fee: gi(t.fee),
  nonce: gi(t.nonce),
  sponsored: t.sponsored ?? !1
}), L1 = "WALLET_ADDRESS_MISMATCH", Y6 = 45e3;
let pc = null;
const zf = (t) => {
  t && (pc = { address: t, at: Date.now() });
}, W6 = () => {
  pc = null;
}, Z6 = () => pc && Date.now() - pc.at <= Y6 ? pc.address : null, J6 = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e.includes("network mismatch") || e.includes("mismatch") && e.includes("network");
}, Q6 = async (t) => {
  W6();
  try {
    await t.request("wallet_disconnect");
  } catch {
  }
  const e = _a(await t.request("wallet_connect")), n = $c(e);
  return zf(n), n;
}, tI = async (t, e, n, r) => {
  try {
    return _a(await t.request(e, n));
  } catch (s) {
    const o = Bi(s);
    if (!J6(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: e,
      message: o.message
    });
    let i = null;
    try {
      i = await Q6(t);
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
        { code: i ? L1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: e, address: i });
    try {
      return _a(await t.request(e, n));
    } catch (a) {
      throw Bi(a);
    }
  }
};
let Xg = 3e4;
const eI = (t, e) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${e} within ${Xg / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, Xg);
  });
  return Promise.race([t, r]).finally(() => {
    n && clearTimeout(n);
  });
}, nI = async (t, e, n) => {
  const r = (c, d) => {
    if (e && c !== e)
      throw Object.assign(
        new Error(
          `Xverse active account ${c} (via ${d}) does not match the connected address ${e}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: L1 }
      );
    return c;
  }, s = Z6();
  if (s)
    return gl(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  gl(n, "account-read");
  try {
    const c = _a(
      await eI(t.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = $c(c), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (c) {
    if ($1(c))
      throw Bi(c);
    gl(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: c instanceof Error ? c.message : String(c)
    });
  }
  if (o)
    return zf(o), r(o, "wallet_getAccount");
  let i;
  gl(n, "account-reconnect");
  try {
    i = _a(await t.request("wallet_connect"));
  } catch (c) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: c instanceof Error ? c.message : String(c)
    }), Bi(c);
  }
  const a = $c(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return zf(a), r(a, "wallet_connect");
}, rI = async (t, e) => {
  if (!Tl(t)) {
    const o = await Vg(
      t,
      "stx_transferStx",
      Kg(e)
    );
    return md(o);
  }
  const n = rp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Vg(
      n,
      "stx_transferStx",
      Kg(e)
    );
    return md(o);
  }
  const r = I1();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await nI(r, e.stxAddress);
  const s = await tI(
    r,
    "stx_transferStx",
    {
      recipient: e.recipient,
      amount: gi(e.amount) ?? "0",
      ...e.memo ? { memo: e.memo } : {},
      ...e.fee !== void 0 ? { fee: gi(e.fee) } : {}
    },
    e.stxAddress
  );
  return md(s);
}, sI = () => vi(), C1 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const t = vi(), e = t ? R6(t) : void 0;
  if (e)
    return e;
  const n = Fi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, qg = (t, e) => {
  const n = C1(), r = q6({
    ...t,
    onFinish: (s) => {
      var o;
      (o = t.onFinish) == null || o.call(t, X6(s));
    }
  });
  if (!n || typeof n.request != "function")
    return dl(r, e);
  if (Tl(n) && !rp()) {
    const s = Gg();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: vi(),
        route: "legacy-transaction-request"
      }), dl(r, s);
  }
  return void rI(n, t).then((s) => {
    var o;
    (o = t.onFinish) == null || o.call(t, s);
  }).catch((s) => {
    var o, i;
    if (zg(s) && Tl(n)) {
      const a = Gg();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: vi(),
          route: "legacy-transaction-request"
        }), dl(r, a);
        return;
      }
    }
    if (zg(s) && !Tl(n)) {
      dl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), $1(s)) {
      (o = t.onCancel) == null || o.call(t);
      return;
    }
    if (t.onError) {
      t.onError(s);
      return;
    }
    (i = t.onCancel) == null || i.call(t);
  });
}, oI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Yg = (t) => g1(t).replace(/^0x/, ""), Wg = "This wallet cannot sign messages. Try Xverse or Leather.", Zg = (t) => typeof (t == null ? void 0 : t.request) == "function", Jg = (t) => typeof (t == null ? void 0 : t.structuredDataSignatureRequest) == "function", iI = (t) => {
  const e = t && typeof t == "object" ? t.code : void 0, n = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return e === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, aI = (t) => {
  const e = (t instanceof Error ? t.message : String(t ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(e) || e.includes("no longer supported") || e.includes("request() rpc") || e.includes("upgrade to the");
};
async function cI(t, e) {
  const n = await t.request("stx_signStructuredMessage", {
    message: Yg(e.message),
    domain: Yg(e.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function lI(t, e) {
  const n = await e5({
    domain: e.domain,
    message: e.message,
    network: Tu(e.network),
    stxAddress: e.stxAddress,
    appDetails: e.appDetails ?? oI()
  }), r = await t.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function bd(t) {
  var s, o;
  const e = sI() || "", n = /xverse/i.test(e);
  let r = C1();
  if (n && !Jg(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (Jg(r))
    try {
      return await lI(r, t);
    } catch (i) {
      if (n || !Zg(r) || !aI(i)) throw i;
    }
  if (!n && Zg(r))
    try {
      return await cI(r, t);
    } catch (i) {
      throw iI(i) ? new Error(Wg) : i;
    }
  throw new Error(Wg);
}
const Qg = 1000000n, Vs = 1000000n, ru = 50n, $n = 3000n, is = 300n, Za = 3000n, uI = 50000n, dI = 300n, fI = 200n, Uu = 15000n, sr = (t) => t + ru;
function Jr(t) {
  const e = t < 0n ? "-" : "", n = t < 0n ? -t : t;
  return `${e}${n / Qg}.${(n % Qg).toString().padStart(6, "0")}`;
}
function ty(t, e = is) {
  return t <= $n ? 0 : Number((t - $n) / sr(e));
}
function xd(t, e = 0n) {
  const n = Vs - t - e;
  return n > 0n ? n : 0n;
}
function hI(t, e = is) {
  return t > Vs ? "over" : t < $n + sr(e) ? "empty" : t < uI ? "low" : "ok";
}
const pI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", gI = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", yI = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function wI(t) {
  var n, r, s, o;
  const e = (t == null ? void 0 : t.success) === !0 ? (n = t.value) == null ? void 0 : n.value : null;
  return !e || ((r = e.version) == null ? void 0 : r.value) !== "1" || ((s = e["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = e["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || yI.some((i, a) => {
    var c;
    return ((c = e["core-" + (a + 1)]) == null ? void 0 : c.value) !== pI + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const T1 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Sd = 3, mI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", bI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", ey = 1, [Vf, B1] = T1.split("."), jr = (t) => Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
function Gf(t) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(t)) throw Error("Invalid encoded data.");
  return Uint8Array.from(t.match(/../g), (e) => parseInt(e, 16));
}
async function xI(t) {
  return jr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))));
}
async function Xo(t, e = {}) {
  const n = await fetch("/hiro/mainnet" + t, { ...e, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function _1(t, e = []) {
  const n = await Xo(`/v2/contracts/call-read/${Vf}/${B1}/${t}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Vf, arguments: e.map((r) => "0x" + jr(En(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return es(Gr(n.result));
}
async function SI() {
  const t = await Xo(`/v2/contracts/source/${Vf}/${B1}?proof=0`);
  if (typeof t.source != "string" || await xI(t.source) !== gI) throw Error("Deployed source does not match the tested helper.");
  if (wI(await _1("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function M1(t) {
  return t.startsWith("SP") && pa(t) && !t.includes(".");
}
async function vI(t) {
  var r;
  if (!M1(t)) throw Error("Invalid mainnet wallet address.");
  const e = await Xo(`/v2/accounts/${t}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(e.balance) || !Number.isSafeInteger(e.nonce) || e.nonce < 0) throw Error("Malformed account data.");
  const n = await Xo(`/extended/v1/address/${t}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== e.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= e.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(e.balance), nonce: BigInt(e.nonce) };
}
async function kI(t) {
  const e = await Xo(`/v2/accounts/${t}?proof=0`);
  return BigInt(e.balance);
}
async function AI(t, e) {
  var s, o;
  const n = await _1("get-owner", [hc(t), hc(e)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !M1(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function EI(t, e) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Gf(t), signal: AbortSignal.timeout(15e3) });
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
async function $I(t) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(t)) throw Error("Invalid transaction ID.");
  const e = await fetch(`/hiro/mainnet/extended/v1/tx/${t}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (e.status === 404) return null;
  if (!e.ok) throw Error("Transaction lookup unavailable.");
  return e.json();
}
function II(t) {
  if (!t.raw || t.raw.length > 16384 || !t.txid) throw Error("Missing or oversized signed transaction.");
  const e = da(Gf(t.raw)), n = e.auth, r = e.payload, s = n.spendingCondition;
  if (e.version !== 0 || e.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || la(sc(Ql.MainnetSingleSig, s.signer)) !== t.address || s.fee !== BigInt(t.fee) || s.nonce !== BigInt(t.nonce) || e.txid() !== t.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (e.verifyOrigin(), t.kind === "play") {
    const o = e.postConditions.values[0];
    if (r.payloadType !== 2 || la(r.contractAddress) + "." + r.contractName.content !== T1 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || jr(En(r.functionArgs[0])) !== jr(En(hc(t.core))) || jr(En(r.functionArgs[1])) !== jr(En(hc(t.song))) || jr(En(r.functionArgs[2])) !== jr(En(U6(Gf(t.id)))) || t.amount !== "50" || e.postConditionMode !== La.Deny || e.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== vc.Equal || o.principal.prefix !== 2 || la(o.principal.address) !== t.address) throw Error("Saved play protection or master does not match.");
  } else if (t.kind === "like") {
    if (r.payloadType !== 2 || la(r.contractAddress) + "." + r.contractName.content !== mI || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || jr(En(r.functionArgs[0])) !== jr(En(hc(t.song))) || typeof t.liked != "boolean" || jr(En(r.functionArgs[1])) !== jr(En(H6(t.liked))) || t.amount !== "0" || e.postConditionMode !== La.Deny || e.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || es(r.recipient).value !== t.recipient || r.amount !== BigInt(t.amount)) throw Error("Saved withdrawal does not match.");
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function LI(t) {
  return t instanceof Uint8Array || ArrayBuffer.isView(t) && t.constructor.name === "Uint8Array";
}
function Ou(t, ...e) {
  if (!LI(t))
    throw new Error("Uint8Array expected");
  if (e.length > 0 && !e.includes(t.length))
    throw new Error("Uint8Array expected of length " + e + ", got length=" + t.length);
}
function ny(t, e = !0) {
  if (t.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (e && t.finished)
    throw new Error("Hash#digest() has already been called");
}
function CI(t, e) {
  Ou(t);
  const n = e.outputLen;
  if (t.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Kf(...t) {
  for (let e = 0; e < t.length; e++)
    t[e].fill(0);
}
function vd(t) {
  return new DataView(t.buffer, t.byteOffset, t.byteLength);
}
function bs(t, e) {
  return t << 32 - e | t >>> e;
}
const TI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", BI = /* @__PURE__ */ Array.from({ length: 256 }, (t, e) => e.toString(16).padStart(2, "0"));
function N1(t) {
  if (Ou(t), TI)
    return t.toHex();
  let e = "";
  for (let n = 0; n < t.length; n++)
    e += BI[t[n]];
  return e;
}
function _I(t) {
  if (typeof t != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(t));
}
function P1(t) {
  return typeof t == "string" && (t = _I(t)), Ou(t), t;
}
class MI {
}
function NI(t) {
  const e = (r) => t().update(P1(r)).digest(), n = t();
  return e.outputLen = n.outputLen, e.blockLen = n.blockLen, e.create = () => t(), e;
}
function PI(t, e, n, r) {
  if (typeof t.setBigUint64 == "function")
    return t.setBigUint64(e, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  t.setUint32(e + c, i, r), t.setUint32(e + d, a, r);
}
function HI(t, e, n) {
  return t & e ^ ~t & n;
}
function UI(t, e, n) {
  return t & e ^ t & n ^ e & n;
}
class OI extends MI {
  constructor(e, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = e, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(e), this.view = vd(this.buffer);
  }
  update(e) {
    ny(this), e = P1(e), Ou(e);
    const { view: n, buffer: r, blockLen: s } = this, o = e.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = vd(e);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(e.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += e.length, this.roundClean(), this;
  }
  digestInto(e) {
    ny(this), CI(e, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Kf(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    PI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = vd(e), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
]), DI = /* @__PURE__ */ Uint32Array.from([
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
class FI extends OI {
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
      const w = Oo[u - 15], m = Oo[u - 2], S = bs(w, 7) ^ bs(w, 18) ^ w >>> 3, b = bs(m, 17) ^ bs(m, 19) ^ m >>> 10;
      Oo[u] = b + Oo[u - 7] + S + Oo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const w = bs(a, 6) ^ bs(a, 11) ^ bs(a, 25), m = h + w + HI(a, c, d) + DI[u] + Oo[u] | 0, b = (bs(r, 2) ^ bs(r, 13) ^ bs(r, 22)) + UI(r, s, o) | 0;
      h = d, d = c, c = a, a = i + m | 0, i = o, o = s, s = r, r = m + b | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    Kf(Oo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Kf(this.buffer);
  }
}
const jI = /* @__PURE__ */ NI(() => new FI()), H1 = jI, RI = "xtrata.xyz/radio/listening-wallet", zI = "Link a temporary listening wallet for pay-per-play; no spending permission", vs = (t) => typeof t == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(t) && pa(t), VI = (t) => ({
  domain: Ur({ name: He(RI), version: He("1"), "chain-id": jn(1) }),
  message: Ur({
    purpose: He(zI),
    main: He(t.main),
    listening: He(t.listening),
    issued: jn(t.issued)
  })
}), U1 = 100000n, GI = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function KI(t, e) {
  const n = t.filter((s) => !s || typeof s.sender != "string" || s.sender === e || !vs(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= U1).sort(GI);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const yl = 50;
function su(t) {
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
async function XI(t, e, n = 4) {
  if (!vs(t)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${t}/stx_inbound?limit=${yl}&offset=${i}`, s = su(await e(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - yl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= yl ? s : su(await e(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const c = KI(a.transfers, t);
      if (c.ok && c.funder) return o > 0 ? { ...c, distinct: Math.max(c.distinct, 2) } : c;
      if (o === 0) return c;
      o = Math.max(0, o - yl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Ds = 50, qI = 6, YI = 20, ry = (t, e) => t.blockHeight - e.blockHeight || t.txIndex - e.txIndex;
function sy(t, e) {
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
async function WI(t, e, n) {
  if (!vs(t)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = su(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Ds}&offset=0`));
    if (!s || s.total > qI * Ds) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = Ds; i < s.total; i += Ds) {
      const a = su(await e(`/extended/v1/address/${t}/stx_inbound?limit=${Ds}&offset=${i}`));
      if (!a || !a.transfers.length) return { ok: !1 };
      for (const c of a.transfers) r.set(c.txId + ":" + c.txIndex, c);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${t}/transactions?limit=${Ds}&offset=${d}`, a = sy(await e(i(0)), t);
      if (!a || a.total > YI * Ds) return { ok: !1 };
      const c = new Set(a.rows);
      for (const d of a.sent) o.set(d.txId, d);
      for (let d = Ds; d < a.total; d += Ds) {
        const h = sy(await e(i(d)), t);
        if (!h || !h.rows.length) return { ok: !1 };
        for (const u of h.rows) c.add(u);
        for (const u of h.sent) o.set(u.txId, u);
      }
      if (c.size !== a.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...o.values()] };
  } catch {
    return { ok: !1 };
  }
}
function ZI(t) {
  const { self: e, balance: n, gift: r } = t;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...t.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== e && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(ry).map((u, w) => {
    const m = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: m, kind: "gift", to: r.payer, at: w } : vs(u.sender) && m >= U1 ? { sender: u.sender, left: m, kind: "deposit", to: u.sender, at: w } : { sender: u.sender, left: m, kind: "dust", to: null, at: w };
  }), o = s.reduce((u, w) => u + w.left, 0n), i = [...t.outgoing].filter((u) => u && u.recipient !== e && vs(u.recipient) && u.amount > 0n).sort(ry), a = i.reduce((u, w) => u + w.amount, 0n), c = o - n - a;
  if (c < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, w) => {
    let m = w;
    for (const S of u) {
      if (m <= 0n) break;
      const b = S.left < m ? S.left : m;
      S.left -= b, m -= b;
    }
    return m;
  };
  for (const u of i) {
    const w = d(s.filter((m) => m.to === u.recipient), u.amount);
    w > 0n && d(s, w);
  }
  if (d(s, c) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, w) => u + w.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const w = `${u.kind}:${u.to ?? ""}`, m = h.get(w);
    m ? (m.amount += u.left, m.newest = Math.max(m.newest, u.at)) : h.set(w, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((u, w) => u.newest - w.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function JI(t, e) {
  const n = t.filter((d) => d.kind === "deposit").sort((d, h) => d.newest - h.newest), r = t.find((d) => d.kind === "gift"), s = t.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, h) => d + h.amount, 0n), i = [], a = [], c = o > e;
  return n.forEach((d, h) => {
    if (d.amount <= e) {
      a.push(d);
      return;
    }
    const u = h === n.length - 1 && !c;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - e });
  }), c ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - e }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function oy(t) {
  const e = t.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (e == null ? void 0 : e.to) ?? null;
}
const wl = 1500n, Bl = [100, 250, 500], QI = (t, e) => BigInt(t) * sr(e), Ja = ["prepared", "signed", "unknown", "pending"], tL = 30 * 6e4, ou = 6e4, ta = (t) => {
  const e = t;
  return (e == null ? void 0 : e.feeRejected) === !0 || /\(400\)/.test((e == null ? void 0 : e.message) ?? "");
}, eL = 3e3, iu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", kd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (t) => t.toString(16).padStart(2, "0")).join("");
function nL(t) {
  let e = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, c = null, d = null, h = !1, u = !1, w = !1, m = null, S = !1, b = "", $ = "", H = 0, O, k = null, L, _ = [], X, W = -1 / 0;
  const Q = /* @__PURE__ */ new Set();
  let q = null, p = !1, A = 0, M = null, C = null, G = !1, R = null, at = !1, wt = null, _t = !1, T = !1, N = !1, it = !1, Nt = !1, ut = 0, Pt = null, Zt = Promise.resolve();
  const mt = () => BigInt((e == null ? void 0 : e.limits.playFee) ?? is.toString()), j = (x) => !!o && !(o.features ?? []).includes(x), et = (x, I) => `xtrata.ppp.v1.${x}:${I}`, It = "xtrata.ppp.v1.as-main", ht = () => {
    if (t.main()) return;
    const x = t.store.get(It);
    return x && vs(x) ? x : void 0;
  }, pt = () => t.main() ?? ht(), xt = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const I = JSON.parse(t.store.get(et("entries", x)) || "[]");
      return Array.isArray(I) ? I : [];
    } catch {
      return [];
    }
  }, jt = (x) => {
    const I = [x, ...xt(x.address).filter((Y) => !(Y.txid === x.txid && Y.kind === x.kind))].slice(0, 200);
    t.store.set(et("entries", x.address), JSON.stringify(I));
  }, _e = (x = o == null ? void 0 : o.address) => !!x && t.store.get(et("on", x)) !== "0", Ee = (x) => {
    o != null && o.address && t.store.set(et("on", o.address), x ? "1" : "0");
  }, dt = () => xt().filter((x) => Ja.includes(x.status)), Qt = () => rt() ? [...dt(), ...xt(J()).filter((x) => Ja.includes(x.status))] : dt(), Ne = () => qe(o == null ? void 0 : o.address), qe = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(t.store.get(et("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, sn = (x, I = o == null ? void 0 : o.address) => {
    I && t.store.set(et("deposit", I), JSON.stringify(x));
  };
  let Ce = null;
  const P = (x = ou) => {
    const I = t.now();
    Ce = { since: Ce && I < Ce.until ? Ce.since : I, until: Math.max((Ce == null ? void 0 : Ce.until) ?? 0, I + x) };
  }, U = () => !!Ce && t.now() < Ce.until && (i === void 0 || i < $n + sr(mt())), st = () => !!Ne() || U(), J = () => j("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), rt = () => !!(o != null && o.address) && J() !== o.address, ce = () => rt() ? c && c.for === J() ? c.value : void 0 : i, zt = () => j("likeFee") ? fI : dI, ie = (x) => x !== void 0 && x < $n + zt(), Ue = () => dt().filter((x) => t.now() - x.created > tL && Q.has(x.txid)), ee = () => (e == null ? void 0 : e.passkeyOnly) === !0 && (!pt() || r === pt() && !e.allowed), Mt = () => ee() && !(o != null && o.linked), nn = () => {
    const x = pt();
    return !Mt() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, on = (x) => et("return-to", x), ke = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const I = t.store.get(on(x));
    return I && vs(I) && I !== x ? I : void 0;
  }, Rn = (x = o == null ? void 0 : o.address) => q && q.for === x ? q.res : null;
  function Wn() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = ke();
    if (x) return { to: x, kind: "chosen" };
    const I = Rn();
    if (I != null && I.ok && I.funder) return { to: I.funder, kind: "funder" };
  }
  const je = (x) => et("gift", x);
  function Ye() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((R == null ? void 0 : R.for) === x) return R.info;
    try {
      const I = JSON.parse(t.store.get(je(x)) || "null");
      return I && typeof I.returnTo == "string" && typeof I.treasury == "string" ? I : null;
    } catch {
      return null;
    }
  }
  const Tn = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Te = null, rn = null, Bs = !1;
  const Xr = (x) => et("award-claim", x), E = (x) => et("award-send", x), z = (x) => {
    try {
      const I = JSON.parse(t.store.get(E(x)) || "null");
      return I && typeof I.txid == "string" && t.now() - I.at < 2 * 36e5 ? I : null;
    } catch {
      return null;
    }
  }, K = (x) => {
    try {
      const I = JSON.parse(t.store.get(Xr(x)) || "null");
      return I && typeof I.txid == "string" && t.now() - I.at < 2 * 36e5 ? I : null;
    } catch {
      return null;
    }
  };
  async function V(x = !1) {
    var Ot;
    const I = Tn();
    if (!I || !t.awardStatus || Bs) return;
    const Y = (Te == null ? void 0 : Te.for) === I ? Te : null, lt = Y == null ? void 0 : Y.view.state, Gt = lt === "not-a-player" && ((Ot = Ye()) == null ? void 0 : Ot.drop) === "players", tt = Y ? Gt ? 2e4 : lt === "off" || lt === "not-a-player" ? 30 * 6e4 : K(I) || z(I) ? 2e4 : lt === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(Y && !x && t.now() - Y.at < tt)) {
      Bs = !0;
      try {
        const Bt = await t.awardStatus(I);
        if (Te = { for: I, view: Bt, at: t.now() }, Bt.state === "claimed" && t.store.set(Xr(I), ""), Bt.state === "claimed" && Bt.holds === !1 && t.store.set(E(I), ""), Bt.state === "ready" && t.awardName && (rn == null ? void 0 : rn.for) !== I)
          try {
            rn = { for: I, name: await t.awardName(I), at: t.now() };
          } catch {
            rn = { for: I, name: void 0, at: t.now() };
          }
      } catch {
        Te = { for: I, view: Y && Y.view.state !== "off" && Y.view.state !== "not-a-player" ? { ...Y.view, state: "unavailable" } : { state: "unavailable" }, at: t.now() };
      } finally {
        Bs = !1;
      }
    }
  }
  function ot() {
    const x = Tn();
    if (!x || (Te == null ? void 0 : Te.for) !== x) return null;
    const I = Te.view;
    if (I.state === "off" || I.state === "not-a-player") return null;
    const Y = I.state === "claimed" ? null : K(x), lt = I.state === "claimed" && I.holds !== !1 ? z(x) : null;
    return { ...I, ...(rn == null ? void 0 : rn.for) === x ? { name: rn.name } : {}, ...Y ? { claimTx: Y.txid } : {}, ...lt ? { sendTx: lt.txid } : {} };
  }
  async function ft() {
    var Gt;
    const x = o == null ? void 0 : o.address;
    if (!x || !t.giftInfo || !((Gt = e == null ? void 0 : e.gifts) != null && Gt.enabled) || at) return;
    const I = (R == null ? void 0 : R.for) === x ? R : null, Y = I ? I.ok ? I.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (I && t.now() - I.at < Y) return;
    at = !0;
    const lt = Ye();
    try {
      const tt = await t.giftInfo(x);
      R = { for: x, info: tt, ok: !0, at: t.now() }, t.store.set(je(x), JSON.stringify(tt));
    } catch {
      R = { for: x, info: lt, ok: !1, at: t.now() };
    } finally {
      at = !1;
    }
  }
  const Vt = () => xt().reduce((x, I) => Ja.includes(I.status) ? x + BigInt(I.amount || "0") + BigInt(I.fee || "0") : x, 0n);
  function Ht() {
    if (i === void 0) return 0;
    const x = i - Vt() - BigInt(fn.length) * sr(mt());
    return x > 0n ? ty(x, mt()) : 0;
  }
  const Jt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Re = "EMPTY — ADD STX TO PLAY";
  function le() {
    if (!(e != null && e.here)) return null;
    const x = (I, Y) => ({ reason: I, text: Y });
    switch (Pe()) {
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
        return st() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", rt() ? Jt : Re);
      case "ready":
        return !_e() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= t.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : N ? Ht() < 1 ? x("out", rt() ? Jt : Re) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const $e = () => {
    var x;
    return !!(o != null && o.address) && rt() && !!((x = Ye()) != null && x.player);
  };
  function Ie() {
    return $e() ? { locked: !0, known: !0 } : null;
  }
  const ve = 3 * 6e4, vn = () => !!Ye() && !!t.history && !(o != null && o.linked);
  async function kn() {
    const x = o.address, I = Ye(), { balance: Y, nonce: lt } = await t.chain.account(x), Gt = await t.history(x, !0);
    if (!Gt.ok) return null;
    const tt = ZI({ self: x, balance: Y, inbound: Gt.inbound, outgoing: Gt.outgoing, gift: { sender: I.treasury, payer: I.returnTo } });
    if (!tt.ok) return null;
    const Ot = JI(tt.parts, Za);
    return { balance: Y, nonce: lt, parts: tt.parts, steps: Ot.steps, tooSmall: Ot.tooSmall.length };
  }
  const dn = () => _t ? { state: "unavailable" } : !wt || t.now() - wt.at > ve || i !== void 0 && i !== wt.balance ? { state: "none" } : wt.plan;
  function Pe() {
    if (!(e != null && e.enabled)) return "off";
    if (!e.here) return "elsewhere";
    const x = pt();
    if (!Mt()) {
      if (!x) return "connect";
      if (!e.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : nn() ? "wrong-wallet" : o.state === "known" ? "locked" : !Mt() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > Vs && !o.backedUp ? "over" : i < $n + sr(mt()) ? "fund" : "ready" : "loading";
  }
  const as = () => {
    var x, I, Y, lt, Gt;
    return {
      step: Pe(),
      busy: d,
      message: b,
      error: $,
      notice: cs(),
      gate: e,
      main: pt(),
      mainConnected: !!t.main(),
      standIn: ht(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: ot(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((tt) => tt === "over" && (o != null && o.backedUp) ? "ok" : tt)(hI(i, mt())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Vs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : ty(i, mt()),
      allowance: i === void 0 ? Vs : xd(i, BigInt(((x = Ne()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: _e(),
      entries: xt(),
      depositTxid: ((I = Ne()) == null ? void 0 : I.txid) ?? O,
      depositPending: st(),
      arrival: st() ? { since: ((Y = Ne()) == null ? void 0 : Y.at) ?? (Ce == null ? void 0 : Ce.since) ?? t.now(), graceMs: ou } : null,
      walletOutdated: j("like"),
      canAnother: !!o && !j("another"),
      canForget: !!o && !j("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (R == null ? void 0 : R.for) === o.address && R.ok ? !!R.info : null,
      linkedListening: X && X === pt() ? _.map((tt) => tt.listening) : [],
      serverLinked: !!k && L === `${pt()}:${o == null ? void 0 : o.address}`,
      stuck: Ue().length,
      armed: it,
      queued: fn.length,
      solo: Mt(),
      returnTo: (lt = Wn()) == null ? void 0 : lt.to,
      returnToKind: (Gt = Wn()) == null ? void 0 : Gt.kind,
      funderState: (() => {
        const tt = Rn();
        return tt ? tt.ok ? tt.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const tt = Rn();
        return !!tt && tt.ok && tt.distinct > 1;
      })(),
      walletCannotSolo: Mt() && j("standalone"),
      walletCannotMulti: j("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((tt) => tt !== pt() && tt !== (o == null ? void 0 : o.linked)),
      creditedTo: Mt() && (o != null && o.address) && (M == null ? void 0 : M.for) === o.address && M.main ? M.main : void 0,
      createdHere: !!(o != null && o.address) && t.store.get(et("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (C == null ? void 0 : C.for) === o.address && C.unused,
      gift: (() => {
        const tt = Ye();
        return tt ? { player: tt.player, from: tt.from, source: tt.source, amount: tt.amount, ...tt.drop !== void 0 ? { drop: tt.drop } : {} } : null;
      })(),
      giftPlays: Ye() ? Ht() : 0,
      playCost: sr(mt()),
      giftStop: le(),
      albumLock: Ie(),
      returnPlan: dn(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: j("slots"),
      likeFunds: (() => {
        var Bt;
        const tt = J();
        if (!tt || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Ot = ce();
        return { address: tt, balance: Ot, low: ie(Ot), album: rt(), pending: !!qe(tt), txid: (Bt = qe(tt)) == null ? void 0 : Bt.txid, main: pt() };
      })()
    };
  }, cs = () => H ? H < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", oe = (x, I = "") => {
    b = x, $ = I, t.changed();
  };
  async function B(x, I) {
    if (!d) {
      d = x, $ = "", t.changed();
      try {
        await I();
      } catch (Y) {
        const lt = Y instanceof Error ? Y.message : String(Y);
        $ = /Cancelled in the listening wallet/.test(lt) ? "" : lt, $ || (b = "Not now. Nothing was signed.", Nt = !0);
      } finally {
        d = null, await vr(!0);
      }
    }
  }
  const te = () => !!(e != null && e.enabled) && e.here && (Mt() || !!pt() && e.allowed), Je = () => te() && !nn(), Zs = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Or = () => {
    if (nn()) throw new Error(Zs());
  };
  async function Mn() {
    if (!te()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(e != null && e.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await t.bridge(e.walletOrigin)), s;
  }
  const Zn = (x) => {
    const I = pt();
    return x.request("listening.status", I ? { main: I } : void 0);
  };
  async function Zo(x = !1) {
    o != null && o.address && (!x && t.now() - a < 3e4 || (i = await t.chain.balance(o.address), a = t.now(), await Js(x)));
  }
  async function Js(x = !1) {
    const I = J();
    if (!(!rt() || !I || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (c == null ? void 0 : c.for) === I && t.now() - c.at < 3e4))
      try {
        c = { for: I, value: await t.chain.balance(I), at: t.now() };
      } catch {
      }
  }
  async function Qs(x) {
    if ((X !== x || t.now() - W >= 6e4) && (_ = await t.links(x), X = x, W = t.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const I = `${x}:${o.address}`;
    L === I && k || (k = _.find((Y) => Y.listening === o.address) ?? null, L = I);
  }
  async function qr() {
    const x = o == null ? void 0 : o.address;
    if (!Mt() || !x || o != null && o.linked || !t.funder || p || !i || i <= 0n) return;
    const I = Rn(x);
    if (I != null && I.ok && I.funder) return;
    const Y = I != null && I.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, A - 1), 30 * 6e4);
    if (!(q && q.for === x && t.now() - q.at < Y)) {
      p = !0;
      try {
        q = { for: x, res: await t.funder(x), at: t.now() };
      } catch {
        q = { for: x, res: { ok: !1 }, at: t.now() };
      } finally {
        p = !1;
      }
      A = q.res.ok ? 0 : A + 1;
    }
  }
  async function Fa() {
    const x = o == null ? void 0 : o.address;
    if (!(!Mt() || !x || o != null && o.linked || !t.mainOf || G) && !(M && M.for === x && (M.ok || t.now() - M.at < 6e4))) {
      G = !0;
      try {
        M = { for: x, main: await t.mainOf(x), ok: !0, at: t.now() };
      } catch {
        M = { for: x, main: null, ok: !1, at: t.now() };
      } finally {
        G = !1;
      }
    }
  }
  async function ls() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (C == null ? void 0 : C.for) === x) && t.store.get(et("created", x)) !== "1")
      try {
        C = { for: x, unused: await t.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function _s() {
    var Gt;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let I, Y = !1;
    const lt = /* @__PURE__ */ new Map();
    for (const tt of Qt())
      try {
        const Ot = await t.chain.transaction(tt.txid);
        if (!Ot) {
          if (Q.add(tt.txid), t.now() - tt.created > 15 * 6e4 && !lt.has(tt.address) && lt.set(tt.address, await t.chain.confirmedNonce(tt.address)), I = lt.get(tt.address), I !== void 0 && I > BigInt(tt.nonce)) {
            jt({ ...tt, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((tt.status === "unknown" || tt.status === "signed") && tt.raw)
            try {
              await t.chain.broadcast(tt.raw, tt.txid), jt({ ...tt, status: "pending" });
            } catch (Kt) {
              ta(Kt) && jt({ ...tt, status: "failed", note: Kt.message, raw: void 0 });
            }
          continue;
        }
        Q.delete(tt.txid);
        const Bt = String(Ot.tx_status);
        if (Bt === "success" && Ot.canonical !== !1 && Ot.is_unanchored === !1) {
          if (jt({ ...tt, status: "confirmed", confirmedAt: t.now(), actualFee: String(Ot.fee_rate ?? tt.fee), raw: void 0 }), Y = !0, tt.kind === "like" && (S = !0, tt.status !== "confirmed" && typeof tt.liked == "boolean"))
            try {
              (Gt = t.likeConfirmed) == null || Gt.call(t, tt.song, tt.liked);
            } catch {
            }
        } else Bt.startsWith("abort_") || Bt.startsWith("dropped_") ? jt({ ...tt, status: "failed", note: Bt, raw: void 0 }) : tt.status !== "pending" && jt({ ...tt, status: "pending" });
      } catch {
      }
    for (const tt of rt() ? [x, J()] : [x]) {
      const Ot = qe(tt);
      if (Ot)
        try {
          const Bt = await t.chain.transaction(Ot.txid), Kt = String((Bt == null ? void 0 : Bt.tx_status) ?? "");
          (Kt === "success" && Bt.is_unanchored === !1 || Kt.startsWith("abort_") || Kt.startsWith("dropped_") || !Bt && t.now() - Ot.at > 2 * 36e5) && (sn(null, tt), Kt === "success" && P(2e4), a = -1 / 0, c = null, /on its way/i.test(b) && (b = ""));
        } catch {
        }
    }
    return Y;
  }
  async function vr(x = !1) {
    var I;
    try {
      const Y = pt();
      if ((x || !e || r !== Y || t.now() - n > 3e5) && (e = await t.config(Y), n = t.now(), r = Y), !e.enabled || !e.here || !Mt() && (!Y || !e.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), it && Ms(), t.changed();
        return;
      }
      await Mn(), o = await Zn(s), nn() && o.state === "unlocked" && (Ps(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Zn(s)), Y && e.allowed && await Qs(Y), await Zo(x), await qr(), await Fa(), await ls(), await ft(), await V(), await _s() && await Zo(!0), await Js(), await ti(), H = 0;
    } catch {
      H++;
    }
    if (Pe() === "locked" ? ji() : it && Ms(), S) {
      S = !1;
      try {
        (I = t.likesChanged) == null || I.call(t);
      } catch {
      }
    }
    t.changed(), fn.length && !An && ar();
  }
  async function Ae(x) {
    const I = o == null ? void 0 : o.root;
    if (!I || o != null && o.slot || !(o != null && o.address) || j("slots")) return;
    const Y = Number(t.store.get(et("slot", I)));
    if (!(!Number.isSafeInteger(Y) || Y < 1))
      try {
        const { balance: lt } = await t.chain.account(o.address);
        if (lt >= $n + sr(mt())) return;
        await x.request("listening.openSlot", { slot: Y }), o = await Zn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Jo(x, I) {
    var tt;
    Or();
    const Y = !(o != null && o.address) || _e(o.address), lt = o != null && o.linked ? (tt = t.nameOf) == null ? void 0 : tt.call(t, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: Y ? us() : void 0, anyPasskey: I, ...pt() ? { main: pt() } : {}, ...lt ? { label: lt } : {} }), o = await Zn(x), Y && (_e(o.address) ? await kr() : await x.request("listening.stop")), await Ae(x), oe(Y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const Gt = m;
    m = null, Gt && t.now() - Gt.at < 12e4 && setTimeout(() => void vr(!0).then(() => Hs(Gt)), 0);
  }
  function ji() {
    it || d || Nt || ut >= 3 || !s || !(o != null && o.address) || (it = !0, Zt = (async () => {
      try {
        await Jo(s, !1), ut = 0;
      } catch (x) {
        const I = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(I) ? Pt || (Nt = !0, oe("Not now. Nothing was signed.")) : /did not answer/.test(I) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (ut++, $ = I);
      } finally {
        it = !1;
        const x = Pt;
        Pt = null, x ? await x() : await vr(!0);
      }
    })());
  }
  async function Ms(x) {
    it && (Pt = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Zt), x && await x(), t.changed();
  }
  const us = () => ({
    fee: mt().toString(),
    maxPlays: e.limits.maxSessionPlays,
    budget: Vs.toString(),
    expires: t.now() + e.limits.sessionHours * 36e5
  });
  async function kr() {
    if (!(o != null && o.address)) return !1;
    if (N || (N = await t.tabLock(o.address)), !N)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function ds(x, I) {
    const Y = o.address, { balance: lt, nonce: Gt } = I ?? await t.chain.account(Y);
    i = lt;
    const tt = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: lt.toString(),
      nonce: Gt.toString(),
      fee: Za.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (tt.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Ot = x.mode === "amount" ? x.amount : x.mode === "all" ? lt - Za : lt - Vs - Za, Bt = da(tt.raw);
    if (es(Bt.payload.recipient).value !== x.to || String(Bt.payload.amount) !== tt.amount || Ot !== void 0 && tt.amount !== Ot.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Kt = {
      id: kd(),
      address: Y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: tt.recipient,
      amount: tt.amount,
      fee: tt.fee,
      nonce: Gt.toString(),
      created: t.now(),
      status: "signed",
      raw: tt.raw,
      txid: tt.txid
    };
    t.validate(Kt), jt(Kt);
    try {
      await t.chain.broadcast(tt.raw, tt.txid), jt({ ...Kt, status: "pending" });
    } catch (be) {
      throw jt({ ...Kt, status: "unknown", note: be.message }), be;
    }
    return tt;
  }
  const Ns = Uu, to = Za;
  async function Ri(x, I, Y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (j("slots") || j("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const lt = o.slot ?? 0;
    if (x === I || ![x, I].includes(lt) || ![x, I].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const Gt = o.root ?? o.address, tt = x === 0 ? Gt : o.address, Ot = I === 0 ? Gt : o.address, { balance: Bt, nonce: Kt } = await t.chain.account(tt);
    if (Bt < Y + to + $n) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const be = await s.request("listening.signMove", { from: x, to: I, amount: Y.toString(), fee: to.toString(), nonce: Kt.toString(), balance: Bt.toString() }), v = da(be.raw);
    if (be.from !== tt || be.to !== Ot || be.amount !== Y.toString() || es(v.payload.recipient).value !== Ot || String(v.payload.amount) !== Y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const F = {
      id: kd(),
      address: tt,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Ot,
      amount: be.amount,
      fee: be.fee,
      nonce: Kt.toString(),
      created: t.now(),
      status: "signed",
      raw: be.raw,
      txid: be.txid
    };
    t.validate(F), jt(F);
    try {
      await t.chain.broadcast(be.raw, be.txid), jt({ ...F, status: "pending" });
    } catch (Z) {
      throw jt({ ...F, status: "unknown", note: Z.message }), Z;
    }
    return sn({ txid: be.txid, amount: be.amount, at: t.now() }, Ot), Ot === Gt && Gt !== o.address ? c = null : a = -1 / 0, be;
  }
  let Qo = !1;
  const pr = /* @__PURE__ */ new Map(), zn = (x) => et("float", x);
  async function ti() {
    if (Qo || (o == null ? void 0 : o.state) !== "unlocked" || !rt() || j("move") || j("rootLike") || !o.address) return;
    const x = o.address;
    if (t.store.get(zn(x)) === "1") return;
    const I = Ye();
    if (!(I != null && I.player) || I.state !== "arrived") return;
    const Y = ce();
    if (Y === void 0 || i === void 0) return;
    if (!ie(Y)) {
      t.store.set(zn(x), "1");
      return;
    }
    if (qe(J()) || ro() || Qt().length || i < Ns * 4n + $n + to) return;
    const lt = pr.get(x);
    if (!(lt && (lt.n >= 3 || t.now() - lt.at < 5 * 6e4))) {
      Qo = !0, pr.set(x, { n: ((lt == null ? void 0 : lt.n) ?? 0) + 1, at: t.now() });
      try {
        await Ri(o.slot ?? 0, 0, Ns), t.store.set(zn(x), "1");
      } catch (Gt) {
        console.warn("[radio] likes float not sent yet", Gt);
      } finally {
        Qo = !1;
      }
    }
  }
  async function fs(x) {
    if (dt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (j("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const I = await kn().catch(() => null);
    if (!I)
      throw wt = null, _t = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    _t = !1, i = I.balance;
    const Y = { balance: I.balance, nonce: I.nonce };
    if (x === "excess") {
      const Bt = oy(I.parts) ?? ke();
      if (!Bt) throw new Error("Choose where to send the excess first.");
      await ds({ mode: "excess", to: Bt, linked: !1 }, Y), wt = null, oe("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const lt = I.steps;
    if (!lt.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!wt && wt.balance === I.balance && t.now() - wt.at <= ve && wt.steps.length === lt.length && wt.steps.every((Bt, Kt) => Bt.to === lt[Kt].to && Bt.mode === lt[Kt].mode && Bt.send === lt[Kt].send))) {
      wt = {
        at: t.now(),
        balance: I.balance,
        steps: lt,
        parts: I.parts,
        plan: { state: "ready", steps: lt.map((Bt) => ({ to: Bt.to, kind: Bt.kind, send: Bt.send.toString() })), kept: I.tooSmall, excess: oy(I.parts) }
      }, oe(lt.length > 1 ? `This goes back in ${lt.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const tt = lt[0], Ot = tt.to ?? ke();
    if (!Ot) throw new Error("Choose where to send the rest first.");
    if (tt.mode === "amount" && j("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await ds({ mode: tt.mode, to: Ot, linked: !1, ...tt.mode === "amount" ? { amount: tt.send } : {} }, Y), wt = null, lt.length === 1 ? (Ee(!1), oe("Returned ✓ Paying is off.")) : oe(`Returned ✓ ${lt.length - 1} more ${lt.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function Yr() {
    if (!(o != null && o.unproven)) return;
    const x = await Mn();
    await x.request("listening.prove"), o = await Zn(x);
  }
  const Ar = {
    forceRefresh: () => vr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!t.main() && !(x !== null && !vs(x))) {
        if (x === ht()) return vr(!0);
        t.store.set(It, x ?? ""), $ = "", b = "", i = void 0, a = -1 / 0, c = null, await vr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => B("Check the listening wallet…", async () => {
      const x = await Mn();
      if (j("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((e == null ? void 0 : e.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (dt().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Ps(), await x.request("listening.forget"), i = void 0, o = await Zn(x), Ee(!1), oe("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => B("Waiting for your passkey…", async () => {
      const I = await Mn(), Y = !!(x != null && x.another) && !t.main() && !j("another");
      Y && (o == null ? void 0 : o.state) === "unlocked" && await I.request("listening.lock"), await I.request("listening.unlock", { mode: "create", terms: us(), ...t.main() ? { main: t.main() } : {}, ...x != null && x.quick && !t.main() ? { quick: !0 } : {}, ...Y ? { another: !0 } : {} }), o = await Zn(I), o.address && t.store.set(et("created", o.address), "1"), Ee(!0), oe(Mt() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await kr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      eo = t.now() + ei;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? P() : Ce = null, t.changed();
    },
    giftSent: (x, I) => {
      !(o != null && o.address) || Ne() || (sn({ txid: x, amount: I.toString(), at: t.now() }), a = -1 / 0, R = null, Te && (Te = { ...Te, at: -1 / 0 }), oe("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (Or(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (j("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Mn()).request("listening.bindSlot", { slot: x, issued: t.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, I, Y, lt) => {
      sn({ txid: Y, amount: lt.toString(), at: t.now() }, I), R = null, await Ar.openAlbum(x), oe("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => B("Opening…", async () => {
      if (Or(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (j("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || u || w) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Ps(), await s.request("listening.openSlot", { slot: x }), o = await Zn(s), i = void 0, a = -1 / 0, wt = null, _t = !1;
      const I = o.root;
      I && x > 0 && t.store.set(et("slot", I), String(x)), oe(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const I = () => B("Waiting for your passkey…", async () => Jo(await Mn(), x));
      return it ? x ? j("cancel") ? (oe("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Ms(async () => {
        (Pe() === "locked" || Pe() === "intro") && await I();
      }) : Zt : I();
    },
    link: () => B("Sign in your wallet…", async () => {
      Or();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const I = (await t.links(x)).find((Y) => Y.listening === o.address);
      if (I)
        await s.request("listening.link", { main: x, issued: I.issued, mainSignature: I.mainSignature });
      else {
        const Y = { main: x, listening: o.address, issued: t.now() }, lt = await t.signWithMain(x, VI(Y)), Gt = await s.request("listening.link", { main: x, issued: Y.issued, mainSignature: lt });
        await t.saveLink({ ...Y, mainSignature: lt, listeningSignature: Gt.listeningSignature }), W = -1 / 0;
      }
      oe("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await B("One more passkey check…", Yr), !(o != null && o.unproven)) : !0,
    deposit: () => B("Approve the deposit in your wallet…", async () => {
      Or(), await Yr();
      const x = t.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (Ne()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (U()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Zo(!0);
      const I = xd(i ?? 0n);
      if (I <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      O = await t.deposit(x, o.address, I), O && sn({ txid: O, amount: I.toString(), at: t.now() }), oe("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => B("Approve the top-up in your wallet…", async () => {
      Or(), await Yr();
      const x = t.main(), I = J();
      if (!x || !I) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (qe(I)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const Y = await t.chain.balance(I);
      rt() ? c = { for: I, value: Y, at: t.now() } : (i = Y, a = t.now());
      const lt = xd(Y);
      if (lt <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const Gt = await t.deposit(x, I, lt);
      Gt && sn({ txid: Gt, amount: lt.toString(), at: t.now() }, I), oe("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => B("Adding plays…", async () => {
      if (Or(), !rt()) throw new Error("Open the album you want to add plays to first.");
      if (!Bl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const I = QI(x, mt());
      if (h || u || w) throw new Error("Still sending a payment. Try again in a moment.");
      if (Qt().length || Ne()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Ri(0, o.slot ?? 0, I), oe("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => B("Confirm in the listening wallet…", async () => {
      if (!Je()) throw new Error("Connect your wallet first.");
      await kr(), await s.request("listening.approveSession", us()), Ee(!0), oe("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => B("Clearing…", async () => {
      for (const x of Ue())
        await t.chain.transaction(x.txid) || jt({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      oe("Cleared ✓");
    }),
    switchOff: () => B("Switching off…", async () => {
      Ps(), await (s == null ? void 0 : s.request("listening.stop")), Ee(!1), oe("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => B("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await Mn();
      await x.request("listening.backup"), o = await Zn(x), oe("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, I) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (j("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Mn()).request("listening.signShelf", { action: x, ...I ? { release: I } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, I, Y) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (j("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", $ = "", t.changed();
      try {
        return await (await Mn()).request("listening.signEdition", { mode: x, content: I, terms: Y });
      } finally {
        d = null, t.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      rn = null, await V(!0), t.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => B("Confirm in the listening wallet…", async () => {
      var Kt, be, v, F;
      const I = Tn();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if (!t.awardNote) throw new Error("Awards are not available here.");
      if (j("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (K(I)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || u || w || Qt().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await kr();
      const Y = await t.awardNote(I, x), { balance: lt, nonce: Gt } = await t.chain.account(I);
      if (lt < wl) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Ot = await (await Mn()).request("listening.signAward", {
        cls: Y.cls,
        number: Y.number,
        plays: Y.plays,
        record: Y.record,
        signature: Y.signature,
        fee: wl.toString(),
        nonce: Gt.toString(),
        balance: lt.toString()
      }), Bt = da(Ot.raw);
      if (Ot.hero !== I || Ot.number !== Y.number || ((be = (Kt = Bt.payload) == null ? void 0 : Kt.functionName) == null ? void 0 : be.content) !== "claim" || ((F = (v = Bt.payload) == null ? void 0 : v.contractName) == null ? void 0 : F.content) !== bI.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Ot.raw, Ot.txid), t.store.set(Xr(I), JSON.stringify({ txid: Ot.txid, at: t.now() })), a = -1 / 0, Te && (Te = { ...Te, at: -1 / 0 }), oe("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => B("Confirm in the listening wallet…", async () => {
      var be, v, F;
      const I = Tn(), Y = ot();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !I) throw new Error("Unlock your player first.");
      if ((Y == null ? void 0 : Y.state) !== "claimed" || Y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (Y.holds === !1) throw new Error("This record has already been sent.");
      if (Y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (z(I)) throw new Error("Your record is already on its way.");
      const lt = x.trim();
      if (!vs(lt)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (lt === I) throw new Error("That is your player itself. Enter the address to send it to.");
      if (j("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || u || w || Qt().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await kr();
      const { balance: Gt, nonce: tt } = await t.chain.account(I);
      if (Gt < wl) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const Bt = await (await Mn()).request("listening.signSendRecord", { inscription: Y.inscription, recipient: lt, fee: wl.toString(), nonce: tt.toString(), balance: Gt.toString() }), Kt = da(Bt.raw);
      if (Bt.from !== I || Bt.recipient !== lt || Bt.inscription !== Y.inscription || ((v = (be = Kt.payload) == null ? void 0 : be.functionName) == null ? void 0 : v.content) !== "transfer" || es((F = Kt.payload.functionArgs) == null ? void 0 : F[2]).value !== lt)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await t.chain.broadcast(Bt.raw, Bt.txid), t.store.set(E(I), JSON.stringify({ txid: Bt.txid, at: t.now() })), a = -1 / 0, Te && (Te = { ...Te, at: -1 / 0 }), oe("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => B("Locking…", async () => {
      Ps(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, oe("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const I = String(x ?? "").trim();
      if (!(o != null && o.address)) return oe("", "Unlock the listening wallet first.");
      if (!vs(I)) return oe("", "Enter a standard mainnet address (it starts with SP).");
      if (I === o.address) return oe("", "That is this listening wallet itself. Enter a different address.");
      t.store.set(on(o.address), I), oe("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && t.store.set(on(o.address), ""), t.changed();
    },
    returnFunds: (x) => B("Check the return in the listening wallet…", async () => {
      if (!Je()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (vn()) return fs(x);
      const I = Wn();
      if (!I) throw new Error(Mt() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (I.kind !== "linked" && j("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (dt().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await ds({ mode: x, to: I.to, linked: I.kind === "linked" }), x === "all" && Ee(!1), oe(x === "all" ? I.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, fn = [], ir = 10, ei = 30 * 6e4;
  let An = !1, eo = 0;
  const no = (x) => t.now() < eo && (x === "intro" || x === "locked" || x === "link" || x === "fund" && st()), ro = () => h || !!d || u || w, Ps = () => {
    fn.length && (fn.length = 0, t.changed());
  };
  async function Vn(x) {
    if (!fn.some((I) => I.id === x.id) && !xt().some((I) => I.id === x.id) && (fn.push({ ...x, at: t.now() }), fn.length > ir && fn.shift()), ro() || dt().length) {
      const I = fn.length;
      b = `Queued ${I === 1 ? "this song" : I + " songs"}: paid as soon as the wallet is free.`, t.changed();
    }
    await ar();
  }
  async function ar() {
    if (!An) {
      An = !0;
      try {
        for (; fn.length; ) {
          for (; fn.length && t.now() - fn[0].at > ei; ) fn.shift();
          if (!fn.length || ro() || await ja(fn[0]) === "wait") return;
          fn.shift();
        }
      } finally {
        An = !1, t.changed();
      }
    }
  }
  async function ja(x) {
    var I;
    h = !0;
    try {
      await vr();
      const Y = Pe();
      if (Y === "loading" || no(Y)) return "wait";
      if (Y !== "ready" || !_e() || !(o != null && o.session) || o.session.playsLeft < 1 || !N) return "done";
      if (dt().length) return "wait";
      T || (await t.chain.verify(), T = !0);
      const lt = o.address, { balance: Gt, nonce: tt } = await t.chain.account(lt);
      i = Gt, a = t.now();
      const Ot = await t.chain.owner(Sd, x.song);
      if (Ot === lt || Ot === pt()) return "done";
      const Bt = await s.request("listening.signPlay", {
        core: Sd,
        song: x.song,
        receipt: x.id,
        fee: mt().toString(),
        nonce: tt.toString(),
        balance: Gt.toString()
      }), Kt = {
        id: x.id,
        address: lt,
        kind: "play",
        core: Sd,
        song: x.song,
        recipient: Ot,
        amount: "50",
        fee: mt().toString(),
        nonce: tt.toString(),
        created: t.now(),
        status: "signed",
        raw: Bt.raw,
        txid: Bt.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(Kt), jt(Kt);
      const be = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await t.chain.broadcast(Bt.raw, Bt.txid), jt({ ...Kt, status: "pending" }), b = `♪ Paid ${be}`, $ = "";
      } catch (v) {
        jt({ ...Kt, status: ta(v) ? "failed" : "unknown", note: v.message, ...ta(v) ? { raw: void 0 } : {} }), $ = v.message;
      }
      return o = await Zn(s), "done";
    } catch (Y) {
      const lt = Y instanceof Error ? Y.message : "payment unavailable";
      return (I = Ye()) != null && I.player ? (b = "Payment is taking a moment: " + lt, "wait") : (b = "This song played free: " + lt, "done");
    } finally {
      h = !1, t.changed();
    }
  }
  function zi(x) {
    return !(e != null && e.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Pe()) || j("like") ? !1 : (Hs(x), !0);
  }
  async function Hs(x) {
    const I = x.title ? `“${x.title}”` : `song #${x.song}`, Y = (Ct) => {
      var yn;
      $ = Ct, b = "";
      try {
        (yn = t.likeFailed) == null || yn.call(t, x.song);
      } catch {
      }
      t.changed();
    }, lt = rt(), Gt = Pe(), tt = pt(), Ot = lt && (Gt === "fund" || Gt === "over") ? "ready" : Gt, Bt = Mt() ? J() : tt;
    if (Ot === "locked") {
      m = { ...x, at: t.now() }, oe(`Unlock to like ${I}. It sends straight after.`);
      return;
    }
    if (Ot === "wrong-wallet") return Y(Zs());
    if (Ot === "link") return Y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Mt() && j("standalone")) return Y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Ot === "fund") return Y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Ot === "over") return Y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (lt) {
      await Js(!0);
      const Ct = ce();
      if (ie(Ct))
        return t.changed(), Y(iu);
    }
    if (Ot !== "ready" || !Bt) return Y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return Y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!N) return Y("Pay-per-play is running in another tab. Like from that tab.");
    const Kt = xt(J()).find((Ct) => Ct.kind === "like" && Ct.song === x.song);
    if (Kt && Ja.includes(Kt.status))
      return Y(`Your last like for ${I} is still on its way. It can change again once it confirms.`);
    if (u) return Y("One like at a time: your last one is still being sent.");
    if ((Kt == null ? void 0 : Kt.status) === "confirmed" && t.now() - (Kt.confirmedAt ?? 0) < eL)
      return Y(`Your like for ${I} has only just confirmed. Try again in a moment.`);
    let be;
    w = !0;
    try {
      be = t.likeState ? (await t.likeState(Bt, x.song)).by : x.likedBy ?? [];
    } catch {
      be = x.likedBy;
    } finally {
      w = !1;
    }
    if (!be) return Y(`Could not check ${I} right now. Try the heart again.`);
    const v = J(), Z = ((Kt == null ? void 0 : Kt.status) === "confirmed" && typeof Kt.liked == "boolean" && t.now() - (Kt.confirmedAt ?? Kt.created) < 5 * 6e4 ? Kt.liked : void 0) ?? be.includes(v);
    if (!Z && be.some((Ct) => Ct !== v)) return Y(Mt() ? `${I} was liked from another wallet of yours. Unlike it there.` : `${I} was liked from your main wallet${be.includes(tt) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await so({ song: x.song, liked: !Z, title: x.title, artist: x.artist });
  }
  async function so(x) {
    var lt, Gt, tt;
    if (u) {
      oe("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const I = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, Y = t.wait ?? ((Ot) => new Promise((Bt) => setTimeout(Bt, Ot)));
    try {
      oe(`${x.liked ? "Liking" : "Unliking"} ${I}…`);
      const Ot = t.now() + 12e4;
      for (; h || (rt() ? xt(J()).some((Z) => Ja.includes(Z.status)) : dt().length); ) {
        if (t.now() > Ot) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await Y(5e3), await vr(!0);
      }
      if (!rt() && Pe() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const Bt = J(), { balance: Kt, nonce: be } = await t.chain.account(Bt);
      if (rt() ? c = { for: Bt, value: Kt, at: t.now() } : (i = Kt, a = t.now()), ie(Kt)) throw new Error(iu);
      const v = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: zt().toString(),
        nonce: be.toString(),
        balance: Kt.toString()
      }), F = {
        id: kd(),
        address: Bt,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: zt().toString(),
        nonce: be.toString(),
        created: t.now(),
        status: "signed",
        raw: v.raw,
        txid: v.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      t.validate(F), jt(F);
      try {
        await t.chain.broadcast(v.raw, v.txid), jt({ ...F, status: "pending" }), b = `${x.liked ? "♥ Liked" : "Unliked"} ${I}`, $ = "";
        try {
          (lt = t.likeSent) == null || lt.call(t, x.song, x.liked);
        } catch {
        }
      } catch (Z) {
        if (jt({ ...F, status: ta(Z) ? "failed" : "unknown", note: Z.message, ...ta(Z) ? { raw: void 0 } : {} }), $ = Z.message, ta(Z)) try {
          (Gt = t.likeFailed) == null || Gt.call(t, x.song);
        } catch {
        }
      }
      o = await Zn(s);
    } catch (Ot) {
      $ = "Like not sent: " + (Ot instanceof Error ? Ot.message : "the listening wallet is unavailable");
      try {
        (tt = t.likeFailed) == null || tt.call(t, x.song);
      } catch {
      }
    } finally {
      u = !1, t.changed(), ar();
    }
  }
  return { snapshot: as, refresh: vr, onListened: Vn, heart: zi, toggleLike: Hs, ...Ar };
}
const O1 = ["Connect", "Passkey", "Link & fund", "Listen"], D1 = ["Passkey", "Add 1 STX", "Listen"], Xf = (t) => t ? D1 : O1;
function rL(t) {
  if (t.solo) return sL(t);
  const e = O1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function sL(t) {
  const e = D1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= e ? s : `Step ${r + 1} of ${e} · ${s}` });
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
function oL(t, e) {
  return !e || e.at >= Xf(!!t.solo).length || t.heard || t.step === "wrong-wallet" || t.entries.some((n) => n.kind === "play") || t.creditedTo ? !1 : !(t.step === "locked" && t.linked);
}
const iL = (t) => typeof t == "string" && t.toLowerCase().includes("asigna");
function aL(t = typeof window > "u" ? void 0 : window) {
  if (!t) return !1;
  let e = t;
  try {
    const n = t;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (e = n.top);
  } catch {
  }
  return e.LeatherProvider || e.XverseProviders || e.HiroWalletProvider || e.StacksProvider ? !0 : [e.btc_providers, e.webbtc_providers, e.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !iL(r.id)));
}
const cL = {}, lL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, uL = (t) => {
  const e = cL;
  return t === "mainnet" ? e.VITE_STACKS_API_MAINNET : e.VITE_STACKS_API_TESTNET;
}, dL = (t) => `/hiro/${t}`, fL = (t) => t.startsWith("/") && typeof window < "u" ? `${window.location.origin}${t}` : t, hL = (t) => {
  const e = uL(t);
  if (e)
    return [fL(e)];
  const n = lL[t];
  return typeof window < "u" ? [`${window.location.origin}${dL(t)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, pL = {}, iy = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, gL = "xtrata.log.enabled", yL = "xtrata.log.level", wL = "xtrata.log.tags", mL = "xtrata.log.dedupe", ml = (t) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(t);
  } catch {
    return null;
  }
}, bL = (t) => {
  if (!t)
    return !0;
  const e = t.toLowerCase();
  return e !== "false" && e !== "0" && e !== "off";
}, xL = (t) => {
  if (!t)
    return null;
  const e = t.toLowerCase();
  return e === "debug" || e === "info" || e === "warn" || e === "error" ? e : null;
}, SL = (t) => {
  if (!t)
    return !1;
  const e = t.toLowerCase();
  return e === "true" || e === "1" || e === "on";
}, vL = (t) => {
  if (!t)
    return null;
  const e = t.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return e.length === 0 ? null : e.includes("*") || e.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(e);
}, kL = () => {
  const t = pL ?? {}, e = ml(gL) ?? t.VITE_LOG_ENABLED, n = ml(yL) ?? t.VITE_LOG_LEVEL, r = ml(wL) ?? t.VITE_LOG_TAGS, s = ml(mL) ?? t.VITE_LOG_DEDUPE;
  return {
    enabled: bL(e),
    level: xL(n) ?? "warn",
    tags: vL(r),
    dedupe: SL(s)
  };
}, AL = (t, e, n) => !t.enabled || iy[n] < iy[t.level] ? !1 : !t.tags || t.tags.has("*") ? !0 : t.tags.has(e.toLowerCase()), EL = (t, e, n, r) => {
  const s = kL();
  if (!AL(s, e, t) || IL(s.dedupe))
    return;
  const o = `[xtrata:${e}] ${n}`, i = console[t] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, $L = /* @__PURE__ */ new Set();
let ay = null;
const IL = (t, e, n, r, s) => (ay !== t && ($L.clear(), ay = t), !1), LL = (t, e, n) => EL("debug", t, e, n), CL = {}, TL = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, BL = (t) => {
  const e = CL, n = t === "testnet" ? e.VITE_BNSV2_CONTRACT_TESTNET : e.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : TL[t];
}, _L = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, ML = (t) => {
  if (!t)
    return null;
  const e = t.trim();
  if (!e)
    return null;
  const n = e.toLowerCase();
  return _L.test(n) ? n : null;
}, NL = (t) => t.replace(/\/+$/, ""), PL = (t) => t instanceof Error ? t.message || t.name || "Error" : typeof t == "string" ? t : String(t), cy = (t) => {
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
}, ea = (t) => t && typeof t == "object" && !Array.isArray(t) ? t : null, HL = (t) => {
  var c, d;
  let e;
  try {
    e = es(m6(t));
  } catch {
    return null;
  }
  const n = ea(e);
  if (!n || n.success === !1)
    return null;
  const r = ea(n.value), s = ea(r == null ? void 0 : r.value), o = ea(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = cy((c = ea(o.name)) == null ? void 0 : c.value), a = cy((d = ea(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : ML(`${i}.${a}`);
}, UL = async (t) => {
  const [e, n] = t.contractId.split("."), r = `${NL(
    t.baseUrl
  )}/v2/contracts/call-read/${e}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: t.address,
      arguments: [g1(Jb(t.address))]
    }),
    signal: t.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : HL(o.result);
}, OL = async (t) => {
  const e = t.address.trim();
  if (!pa(e))
    return null;
  const n = BL(t.network);
  if (!n)
    return null;
  let r = null;
  for (const s of hL(t.network))
    try {
      return await UL({
        baseUrl: s,
        contractId: n,
        address: e,
        signal: t.signal
      });
    } catch (o) {
      r = o;
    }
  return LL("bns", "Primary BNS name lookup unavailable", {
    address: e,
    network: t.network,
    error: PL(r)
  }), null;
};
function DL(t, e, n = {}) {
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
const ly = Object.freeze({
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
}), uy = Object.freeze({ 139: "melophonic" });
function dy(t, e = "") {
  const n = String(t);
  return Object.hasOwn(ly, n) ? ly[n] : Object.hasOwn(uy, n) ? uy[n] : e;
}
const fy = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function hy(t, e = "") {
  return Object.hasOwn(fy, String(t)) ? fy[String(t)] : e;
}
const F1 = 10000n, sp = 1000000n, au = 3000n, FL = (t, e) => `${t}#gift=${e}`, jL = 100, Qa = (t, e = is) => t <= $n ? 0 : Number((t - $n) / sr(e)), py = (t) => typeof t == "string" && /^[A-Za-z0-9_-]{22}$/.test(t), op = "xtrata.xyz/radio/gifts", oc = jL, RL = "Create a prefunded Xtrata radio gift batch", zL = (t) => ({
  domain: Ur({ name: He(op), version: He("1"), "chain-id": jn(1) }),
  message: Ur({
    purpose: He(RL),
    creator: He(t.creator),
    count: jn(t.count),
    amount: jn(BigInt(t.amount)),
    label: He(t.label),
    issued: jn(t.issued),
    ...t.player ? { player: He(t.player) } : {}
  })
}), j1 = (t, e, n = is) => $n + BigInt(t) * sr(n) + (e ? Uu : 0n), VL = (t, e = is) => Number((sp - $n - (t ? Uu : 0n)) / sr(e)), R1 = (t, e) => BigInt(t) * (e + au);
function GL(t, e, n, r = is) {
  const s = n ? Uu : 0n, o = e > $n + s ? e - $n - s : 0n, i = Number(o / sr(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * ru,
    fees: BigInt(i) * r,
    reserve: $n,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: au,
    perCopy: e + au,
    total: R1(t, e)
  };
}
const KL = (t) => t >= F1 && t <= sp, XL = 90, gy = [30, 90], qL = "Extend my prefunded Xtrata radio gift batches; no spending permission", YL = (t) => ({
  domain: Ur({ name: He(op), version: He("1"), "chain-id": jn(1) }),
  message: Ur({ purpose: He(qL), creator: He(t.creator), batch: He(t.batch), days: jn(t.days), issued: jn(t.issued) })
}), yy = 40, WL = "Create an Xtrata radio gift player", _l = (t) => typeof t == "string" && /^[0-9a-f]{16}$/.test(t), ZL = /^[^\u0000-\u001f\u007f<>]+$/u;
function wy(t, e, n) {
  return typeof t != "string" ? !1 : t.length ? t.length <= e && t === t.trim() && ZL.test(t) : !n;
}
function z1(t) {
  if (!t || typeof t != "object") throw new Error("A player needs a definition.");
  if (!wy(t.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!wy(t.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(t.tracks) || t.tracks.length < 1 || t.tracks.length > yy) throw new Error(`A player holds 1 to ${yy} songs.`);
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
const V1 = (t) => {
  const e = [...new Set(t.explicit ?? [])].sort((n, r) => n - r);
  return N1(H1(new TextEncoder().encode(JSON.stringify({ title: t.title, subtitle: t.subtitle ?? "", tracks: t.tracks, cover: t.cover ?? null, ...e.length ? { explicit: e } : {} }))));
}, JL = (t) => ({
  domain: Ur({ name: He(op), version: He("1"), "chain-id": jn(1) }),
  message: Ur({
    purpose: He(WL),
    admin: He(t.admin),
    player: He(t.hash),
    issued: jn(t.issued)
  })
}), Kr = (t) => t.tracks.filter((e) => !e.hidden), QL = (t) => t.tracks.find((e) => e.hidden) ?? null, Ad = [300, 500, 1e3], gc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], bl = (t) => typeof t == "string" && gc.some((e) => e.id === t), fi = (t) => gc.find((e) => e.id === t), tC = (t) => gc.find((e) => t >= e.min) ?? gc[gc.length - 1];
function eC(t, e = is) {
  return tC(t <= $n ? 0 : Number((t - $n) / sr(e)));
}
const G1 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], nC = "1000 Players";
function ip(t = oc) {
  const e = [];
  for (const n of G1) {
    const r = j1(n.plays, !1);
    for (let s = n.count; s > 0; s -= t) {
      const o = Math.min(s, t), i = e.length + 1;
      e.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${nC} ${String(i).padStart(2, "0")}`, amount: r, deposit: R1(o, r) });
    }
  }
  return e;
}
const ap = (t = ip()) => ({
  batches: t.length,
  players: t.reduce((e, n) => e + n.count, 0),
  deposit: t.reduce((e, n) => e + n.deposit, 0n),
  tiers: G1.map((e) => ({ id: e.tier, plays: e.plays, count: e.count }))
}), rC = 23 * 36e5, my = (t) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(t);
function sC(t, e) {
  const n = t.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === t.count ? "live" : "touched" : t.txid ? "confirming" : e - t.at < rC ? "unpaid" : "todo";
}
function oC(t, e, n) {
  var a;
  const r = e.filter((c) => c.label === t.label && c.player === null && c.count === t.count && c.amount === t.amount.toString() && c.codes.length === t.count).map((c) => ({ b: c, state: sC(c, n) })).filter((c) => c.state !== "todo").sort((c, d) => my(d.state) - my(c.state) || d.b.at - c.b.at), s = r[0];
  if (!s) return { step: t, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${t.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${t.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: t, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function by(t, e, n = ip()) {
  var d;
  const r = n.map((h) => oC(h, t, e)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], a = ap(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const c = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: c, codes: c ? i : [], problems: s };
}
function iC(t, e = ip()) {
  const n = t;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = ap(e);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const h = (u = n.tiers) == null ? void 0 : u.find((w) => w.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${fi(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), c = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return c ? { ok: c, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: c, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const xy = 1800, Ed = /* @__PURE__ */ new Map();
async function K1(t) {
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
function aC(t, e, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = t, (() => {
    const a = Ed.get(t), c = !!a && a.until > Date.now();
    o.textContent = c ? a.label : e, o.classList.toggle("is-done", c && a.ok), o.classList.toggle("is-failed", c && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      Ed.set(t, { ...a, until: Date.now() + xy });
      for (const c of document.querySelectorAll("button[data-feedback]"))
        c.dataset.feedback === t && (c.textContent = a.label, c.classList.remove("is-done", "is-failed", "is-pop"), c.offsetWidth, c.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Ed.delete(t), s();
      }, xy + 50);
    }
  }, o;
}
const Br = (t, e, n, r, s) => aC(t, e, async () => await K1(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function cp() {
  var e;
  const t = window.XtrataRadioConnectStacks;
  t ? t() : (e = document.getElementById("radio-wallet-connect")) == null || e.click();
}
const ni = "xtrata.radio.gift.incoming.v1", Sy = (t) => "xtrata.radio.gift.mine.v1:" + t, vy = (t) => "xtrata.radio.gift.batches.v1:" + t, vt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, wn = (t, e, n = "") => {
  const r = vt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, tc = (t, e) => {
  const n = document.createElement("option");
  return n.textContent = t, n.value = e, n;
}, mr = (t) => Jr(t).replace(/\.?0+$/, "");
function cC(t) {
  let e = null;
  const n = (E) => [5e3, 1e4, 2e4, 3e4][E] ?? 6e4, r = (() => {
    try {
      const E = new URL(location.href), z = new URLSearchParams(E.hash.slice(1)).get("gift") ?? E.searchParams.get("gift");
      return z !== null && (E.searchParams.delete("gift"), history.replaceState(null, "", E.pathname + (E.search || ""))), py(z) ? z : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const E = JSON.parse(t.store.get(ni) || "null");
      return py(E == null ? void 0 : E.code) ? E.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    e = { code: o }, t.store.set(ni, JSON.stringify({ code: o, at: t.now() }));
    let E = 0;
    const z = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (K) => {
      const V = await K.json().catch(() => ({}));
      if (K.status === 404) {
        t.store.set(ni, null), e = { ...e, error: (V == null ? void 0 : V.error) || "That gift link is not valid." }, t.changed();
        return;
      }
      if (!K.ok) throw new Error("busy");
      const ot = V;
      e = { ...e, view: ot, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ot.status) && t.store.set(ni, null), t.changed();
    }).catch(() => {
      !e || e.view || (e = { ...e, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, t.changed(), setTimeout(() => void z(), n(E++)));
    });
    z();
  }
  const i = () => !!(e != null && e.view) && e.view.status === "live" && !e.done, a = () => {
    const E = e == null ? void 0 : e.view;
    return !(E != null && E.player) || !i() ? null : { player: E.player, from: u(E), plays: Qa(BigInt(E.amount)) };
  }, c = () => {
    const E = e == null ? void 0 : e.view;
    return !E || E.player || !i() ? null : { plays: Qa(BigInt(E.amount)), from: E.from ? t.who(E.from) : null };
  }, d = () => {
    const E = e == null ? void 0 : e.code;
    if (!E) return [];
    const z = `${location.origin}${location.pathname}#gift=${E}`;
    return [Br("gift-pass-on", "Copy the link to pass on", () => z, "primary", t.changed)];
  }, h = () => {
    e = null, t.store.set(ni, null), t.changed();
  }, u = (E) => E.from ? t.who(E.from) : E.label ? `Xtrata Radio · ${E.label}` : "Xtrata Radio";
  let w = {};
  const m = (E) => {
    if (w.box) return w.box;
    const z = vt("div", "", "ppp-gift-check");
    w.box = z;
    const K = () => {
      const V = window.turnstile;
      !V || w.rendered || (w.rendered = !0, V.render(z, { sitekey: E, callback: (ot) => {
        w.token = ot, t.changed();
      }, "expired-callback": () => {
        w.token = void 0;
      } }));
    };
    if (window.turnstile) K();
    else {
      const V = document.createElement("script");
      V.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", V.async = !0, V.onload = K, document.head.append(V);
    }
    return z;
  }, S = (E) => {
    queueMicrotask(() => void E());
  };
  let b;
  async function $(E) {
    var V, ot, ft, Vt, Ht, Jt, Re, le, $e;
    if (!e || e.claiming || !E.listening) return;
    const z = !!((V = e.view) != null && V.player);
    if (z && !E.root) return;
    e.claiming = !0, e.error = void 0, (ot = t.claiming) == null || ot.call(t, !0), t.changed();
    const K = async (Ie) => {
      const ve = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: e.code, turnstile: w.token, ...Ie })
      });
      return { res: ve, r: await ve.json().catch(() => ({})) };
    };
    try {
      let Ie = 0, ve = E.listening, vn;
      if (z) {
        const Pe = Number((ft = await t.json("/radio/gift/slots?root=" + encodeURIComponent(E.root))) == null ? void 0 : ft.next);
        if (!Number.isSafeInteger(Pe) || Pe < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Ie = Pe;
        for (let as = 0; ; as++) {
          const cs = await t.album.bind(Ie);
          if (ve = cs.address, vn = await K({ wallet: ve, binding: cs }), vn.res.status === 409 && /just taken/.test(((Vt = vn.r) == null ? void 0 : Vt.error) || "") && as < 5) {
            Ie += 1;
            continue;
          }
          break;
        }
      } else vn = await K({ wallet: ve });
      const { res: kn, r: dn } = vn;
      if (kn.status === 503 && /sending another gift/.test((dn == null ? void 0 : dn.error) || "")) {
        e.waiting = !0, (Ht = t.claiming) == null || Ht.call(t, !0), clearTimeout(b), b = setTimeout(() => {
          e && (e.waiting = !1, t.changed());
        }, 12e3);
        return;
      }
      if (!kn.ok) {
        const Pe = String((dn == null ? void 0 : dn.error) || "");
        if (kn.status === 404 || kn.status === 410 || kn.status === 409 && /already had a gift|brand-new|already have this album/.test(Pe))
          throw t.store.set(ni, null), new Error(Pe || "This gift cannot be opened.");
        if (kn.status === 429 || kn.status === 403 || kn.status === 400 && !/wallet number/i.test(Pe)) throw new Error(Pe || `Could not open the gift (${kn.status}).`);
        const cs = /topping up/.test(Pe) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(Pe) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(Pe) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(cs), { retry: !0, slow: /topping up|not paid for yet/.test(Pe) });
      }
      e.done = !0, t.store.set(ni, null), z ? await t.album.arrived(Ie, ve, dn.txid, BigInt(dn.amount)) : t.giftSent(dn.txid, BigInt(dn.amount));
    } catch (Ie) {
      const ve = Ie, vn = ve.name === "TypeError" || ve.name === "AbortError" || ve.name === "TimeoutError" || /wallet number/i.test(ve.message);
      if (ve.retry || vn) {
        const kn = e.tries ?? 0;
        e.tries = kn + 1, e.retry = { text: ve.retry ? ve.message : "Still sending your gift… the network is slow, trying again." }, (Jt = t.claiming) == null || Jt.call(t, !0), clearTimeout(b), b = setTimeout(() => {
          e && (e.retry = void 0, t.changed());
        }, ve.slow ? 6e4 : n(kn));
      } else
        e.error = ve.message, (Re = t.claiming) == null || Re.call(t, !1);
      w.token = void 0;
      try {
        ($e = (le = window.turnstile) == null ? void 0 : le.reset) == null || $e.call(le, w.box);
      } catch {
      }
    } finally {
      e.claiming = !1, t.changed();
    }
  }
  let H = null;
  function O(E) {
    if (!E.listening || !E.depositPending || E.step !== "fund")
      return H = null, [];
    if (!H || H.wallet !== E.listening || t.now() - H.at > 3e4) {
      const K = E.listening;
      H = { ...(H == null ? void 0 : H.wallet) === K ? H : {}, wallet: K, at: t.now() }, t.json("/radio/gift/for?wallet=" + encodeURIComponent(K)).then((V) => {
        var ot, ft;
        (H == null ? void 0 : H.wallet) === K && (H.state = (ot = V == null ? void 0 : V.gift) == null ? void 0 : ot.state, H.problem = ((ft = V == null ? void 0 : V.gift) == null ? void 0 : ft.problem) ?? null, t.changed());
      }).catch(() => {
      });
    }
    if (!(H.state === "sending" && H.problem)) return [];
    const z = vt("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return z.title = `Network reply: ${H.problem}`, [z];
  }
  function k(E, z, K = !1) {
    var Jt, Re;
    const V = z.player, ot = BigInt(z.amount), ft = K ? [] : [vt("p", `🎁 ${u(z)} sent you “${V.title}”${V.subtitle ? ` by ${V.subtitle}` : ""}: ${Kr(V).length} ${Kr(V).length === 1 ? "song" : "songs"} and ${Qa(ot).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!E.root && ["fund", "ready", "over", "link"].includes(E.step))) {
      if (K) return ft;
      if (ft.push(vt("p", E.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : E.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), E.step === "intro") {
        const le = document.createElement("details");
        le.className = "ppp-how";
        const $e = document.createElement("summary");
        $e.textContent = "How does this work?", le.append($e, vt("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), ft.push(le);
      }
      return ft;
    }
    if (E.walletCannotAlbums)
      return ft.push(vt("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), ft;
    const Ht = (Re = (Jt = E.gate) == null ? void 0 : Jt.gifts) == null ? void 0 : Re.turnstileSiteKey;
    return Ht && !w.token ? ft.push(vt("p", "One quick check and it is yours:", "ppp-mute"), m(Ht)) : !e.claiming && !e.error && !e.waiting && !e.retry && S(() => $(E)), ft.push(...L(E, "Sending your album…")), ft;
  }
  function L(E, z) {
    const K = [];
    return e.claiming || e.waiting ? K.push(vt("p", e.waiting ? "Another gift is on its way out first. Yours is next…" : z, "ppp-cyan")) : e.retry && K.push(vt("p", e.retry.text, "ppp-warn"), wn("Try now", () => {
      clearTimeout(b), e.retry = void 0, $(E);
    }, "quiet")), e.error && /already have this album/i.test(e.error) ? K.push(vt("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")) : e.error && K.push(vt("p", e.error, "ppp-bad"), wn("Try again", () => {
      e.error = void 0, $(E);
    })), K;
  }
  const _ = (E) => {
    var z;
    return !!e && !e.done && !e.error && i() && !!E.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(e.claiming || e.waiting || e.retry) || !E.linked && !E.creditedTo && (E.createdHere || E.brandNew || !!((z = e.view) != null && z.player)) && (E.balance ?? 0n) === 0n && !E.entries.length);
  };
  function X(E, z = {}) {
    var ve, vn, kn, dn;
    const K = O(E);
    if (!e || ["off", "elsewhere"].includes(E.step)) return K;
    const V = e.view;
    if (e.error && !V) return [vt("p", `🎁 ${e.error}`, "ppp-warn")];
    if (!V) return [vt("p", e.retry ? `🎁 ${e.retry.text}` : "🎁 Checking your gift…", e.retry ? "ppp-warn" : "ppp-mute")];
    if (e.done) return K;
    if (V.status === "claimed" || V.status === "claiming") return [vt("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(V.status)) return [vt("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (V.status === "pending-deposit") return [vt("p", `🎁 ${u(V)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (V.player) return [...k(E, V, !!z.bare), ...K];
    const ot = !!E.listening && (!(E.createdHere || E.brandNew) || !!E.linked || !!E.creditedTo || (E.balance ?? 0n) > 0n || E.entries.length > 0), ft = ot ? ((ve = t.claimNew) == null ? void 0 : ve.call(t, E)) ?? null : null, Vt = ft ? ((vn = t.replaceOld) == null ? void 0 : vn.call(t, E)) ?? null : null;
    if (ft && Vt)
      return [
        vt("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        wn("Replace my old player", Vt, "primary"),
        wn("Keep both players", ft, "quiet"),
        wn("Not now", h, "quiet")
      ];
    if (ft)
      return [
        vt("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        wn("Claim it as a new player", ft, "primary"),
        wn("Not now", h, "quiet")
      ];
    if (ot)
      return [vt("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")];
    const Ht = BigInt(V.amount), Jt = Qa(Ht).toLocaleString(), Re = vt(
      "p",
      `🎁 ${u(V)} sent you ${mr(Ht)} STX of on-chain music: about ${Jt} paid plays.`,
      "ppp-gift"
    ), le = z.bare ? [] : [Re], $e = !!E.listening && (E.createdHere || E.brandNew) && !E.linked && !E.creditedTo && E.step === "fund" && (E.balance ?? 1n) === 0n && !E.depositPending && !E.entries.length, Ie = (dn = (kn = E.gate) == null ? void 0 : kn.gifts) == null ? void 0 : dn.turnstileSiteKey;
    return $e ? (Ie && !w.token ? le.push(vt("p", "One quick check and it is yours:", "ppp-mute"), m(Ie)) : !e.claiming && !e.error && !e.waiting && !e.retry && S(() => $(E)), le.push(...L(E, "Sending your gift…"))) : E.step === "intro" ? z.bare || le.push(vt("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : E.listening && E.linked ? le.push(vt("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")) : E.listening && (E.balance ?? 0n) > 0n && le.push(vt("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")), le;
  }
  async function W(E, z, K) {
    var V;
    try {
      const ot = await t.json("/radio/gift/for?wallet=" + encodeURIComponent(E));
      if ((V = ot == null ? void 0 : ot.gift) != null && V.returnTo) return { ok: !0, funder: ot.gift.returnTo, txId: ot.gift.txid ?? void 0, amount: ot.gift.amount, distinct: 1 };
    } catch {
      if (K) return { ok: !1 };
    }
    return z();
  }
  const Q = vt("div", "", "ppp-gift-fold");
  let q = 250000n, p = "", A = "";
  const M = (E) => {
    try {
      const z = JSON.parse(t.store.get(Sy(E)) || "[]");
      return Array.isArray(z) ? z : [];
    } catch {
      return [];
    }
  }, C = (E, z) => t.store.set(Sy(E), JSON.stringify(z.slice(0, 50)));
  async function G(E) {
    const z = M(E);
    for (const K of z)
      if (!(K.view && ["claimed", "refunded", "expired"].includes(K.view.status)))
        try {
          K.view = !K.view || K.view.status === "pending-deposit" ? await t.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: K.id, ...K.txid ? { txid: K.txid } : {} }) }) : await t.json("/radio/gift?id=" + K.id), K.error = void 0;
        } catch (V) {
          K.error = V.message;
        }
    C(E, z), t.changed();
  }
  async function R(E) {
    if (p) return;
    p = "Starting your gift…", A = "", t.changed();
    let z = null;
    try {
      z = await t.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: E, amount: q.toString() }) });
      const K = M(E);
      K.unshift({ id: z.id, code: z.code, amount: q.toString(), at: t.now() }), C(E, K), p = "Approve the gift in your wallet…", t.changed();
      const V = await t.pay(E, z.depositTo, BigInt(z.deposit), z.memo), ot = M(E), ft = ot.find((Vt) => Vt.id === z.id);
      ft && (ft.txid = V, ft.view = { status: "pending-deposit", amount: q.toString(), source: "friend", from: E, label: "", expires: 0 }), C(E, ot), A = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", G(E);
    } catch (K) {
      A = K.message || "Not sent.";
    } finally {
      p = "", t.changed();
    }
  }
  const at = (E) => "xtrata.radio.gift.players.v1:" + E, wt = (E) => {
    try {
      const z = JSON.parse(t.store.get(at(E)) || "[]");
      return Array.isArray(z) ? z.filter((K) => K && /^[0-9a-f]{16}$/.test(K.id)) : [];
    } catch {
      return [];
    }
  };
  async function _t(E, z) {
    var K;
    if (!p) {
      p = "Checking the player…", A = "", t.changed();
      try {
        const V = z.tracks.split(/[\s,]+/).filter(Boolean).map((le) => Number(le.replace(/^#/, ""))), ot = (z.explicit ?? "").split(/[\s,]+/).map((le) => le.replace(/^#/, "")).filter(Boolean).map(Number), ft = z1({ title: z.title.trim(), subtitle: z.subtitle.trim(), tracks: V, cover: (K = z.cover) != null && K.trim() ? Number(z.cover.trim().replace(/^#/, "")) : null, ...ot.length ? { explicit: ot } : {} });
        p = "Sign in your wallet…", t.changed();
        const Vt = { admin: E, hash: V1(ft), issued: t.now() }, Ht = await t.sign(E, JL(Vt));
        p = "Making the player…", t.changed();
        const Jt = await t.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: ft, request: Vt, signature: Ht }) }), Re = wt(E).filter((le) => le.id !== Jt.id);
        Re.unshift({ id: Jt.id, title: Jt.title, tracks: Jt.tracks }), t.store.set(at(E), JSON.stringify(Re.slice(0, 30))), A = `${Jt.existing ? "That player already exists" : "Player made"} ✓ “${Jt.title}” · ${Jt.tracks} songs. Pick it below for a batch.`;
      } catch (V) {
        A = V.message || "Not made.";
      } finally {
        p = "", t.changed();
      }
    }
  }
  const T = (E, z) => FL(E || location.origin + "/radio.html", z), N = (E) => {
    try {
      const z = JSON.parse(t.store.get(vy(E)) || "[]");
      return Array.isArray(z) ? z.filter((K) => K && /^[0-9a-f]{16}$/.test(K.id) && Array.isArray(K.codes)) : [];
    } catch {
      return [];
    }
  }, it = (E, z) => t.store.set(vy(E), JSON.stringify([...z.filter((K) => K.codes.length), ...z.filter((K) => !K.codes.length)].slice(0, 80))), Nt = (E) => !!E.view && E.view.status === "live" && E.view.copies.waiting + E.view.copies.claiming + E.view.copies.refunding === 0, ut = (E, z) => t.json(E, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(z) });
  let Pt = 0;
  async function Zt(E) {
    const z = N(E);
    for (const V of z)
      if (!Nt(V))
        try {
          V.view = !V.view || V.view.status === "pending-deposit" ? await ut("/radio/gift/batch/confirm", { id: V.id, ...V.txid ? { txid: V.txid } : {} }) : await t.json("/radio/gift/batch?id=" + V.id), V.error = void 0;
        } catch (ot) {
          V.error = ot.message;
        }
    try {
      const V = await t.json("/radio/gift/batches?creator=" + encodeURIComponent(E));
      for (const ot of (V == null ? void 0 : V.batches) ?? []) {
        const ft = z.find((Vt) => Vt.id === ot.id);
        if (ft) {
          ft.error || (ft.view = ot);
          continue;
        }
        z.push({ id: ot.id, codes: [], count: ot.count, amount: ot.amount, label: ot.label, player: ot.player, depositTo: "", deposit: ot.deposit, memo: ot.memo, at: 0, view: ot });
      }
    } catch {
    }
    const K = /* @__PURE__ */ new Map();
    for (const V of N(E)) (!K.has(V.id) || V.codes.length > K.get(V.id).codes.length) && K.set(V.id, V);
    for (const V of z) {
      const ot = K.get(V.id);
      ot ? K.set(V.id, { ...ot, view: V.view ?? ot.view, error: V.error, txid: ot.txid ?? V.txid, codes: ot.codes.length >= V.codes.length ? ot.codes : V.codes, depositTo: ot.depositTo || V.depositTo }) : K.set(V.id, V);
    }
    it(E, [...K.values()]), t.changed();
  }
  async function mt(E, z) {
    const K = N(E).find((V) => V.id === z);
    if (!(!K || !K.depositTo || p)) {
      p = "Approve the payment in your wallet…", A = "", t.changed();
      try {
        const V = await t.pay(E, K.depositTo, BigInt(K.deposit), K.memo), ot = N(E), ft = ot.find((Vt) => Vt.id === z);
        ft && (ft.txid = V), it(E, ot), A = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", p = "", Zt(E);
      } catch (V) {
        A = `${/cancel/i.test(V.message) ? "Payment cancelled." : V.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        p = "", t.changed();
      }
    }
  }
  async function j(E, z, K, V) {
    if (p) return;
    if (!z.ok) {
      A = z.reason, t.changed();
      return;
    }
    p = "Sign in your wallet…", A = "", t.changed();
    let ot = null;
    try {
      const ft = { creator: E, count: z.count, amount: z.amount.toString(), label: K, issued: t.now(), ...V ? { player: V } : {} }, Vt = await t.sign(E, zL(ft));
      p = "Making your links…", t.changed(), ot = await ut("/radio/gift/batch", { request: ft, signature: Vt });
      const Ht = N(E);
      Ht.unshift({ id: ot.id, codes: ot.codes, count: z.count, amount: ot.amount, label: K, player: V ?? null, depositTo: ot.depositTo, deposit: ot.deposit, memo: ot.memo, at: t.now() }), it(E, Ht);
    } catch (ft) {
      A = ft.message || "Not made.", p = "", t.changed();
      return;
    }
    p = "", t.changed(), await mt(E, ot.id);
  }
  async function et(E, z, K) {
    if (!p) {
      p = "Sign in your wallet (nothing is spent)…", A = "", t.changed();
      try {
        const V = { creator: E, batch: z, days: K, issued: t.now() }, ot = await t.sign(E, YL(V));
        p = "Extending…", t.changed();
        const ft = await ut("/radio/gift/batch/extend", { request: V, signature: ot }), Vt = N(E);
        for (const Ht of (ft == null ? void 0 : ft.batches) ?? []) {
          const Jt = Vt.find((Re) => Re.id === Ht.id);
          Jt && (Jt.view = Ht, Jt.error = void 0);
        }
        it(E, Vt), A = ft != null && ft.extended ? `Extended ✓ ${ft.extended === 1 ? "That batch has" : `${ft.extended} batches have`} ${K} more days.` : "There was nothing live to extend.";
      } catch (V) {
        A = /cancel/i.test(V.message || "") ? "Cancelled. Nothing changed." : V.message || "Not extended.";
      } finally {
        p = "", t.changed();
      }
    }
  }
  const It = (E) => Math.max(0, Math.ceil((E - t.now()) / 864e5));
  function ht(E, z) {
    const K = z.filter((ft) => {
      var Vt;
      return ((Vt = ft.view) == null ? void 0 : Vt.status) === "live" && ft.view.copies.waiting > 0;
    });
    if (!K.length) return null;
    const V = Math.min(...K.map((ft) => ft.view.expires)), ot = vt("p", "", "ppp-batch-extend");
    ot.append(vt("span", `${K.length} live ${K.length === 1 ? "batch" : "batches"} · the first runs out in ${It(V)} days. Extend ${K.length === 1 ? "it" : "them all"}: `));
    for (const ft of gy) {
      const Vt = wn(`+${ft} days`, () => void et(E, "all", ft), "tiny");
      Vt.disabled = !!p, ot.append(Vt);
    }
    return ot;
  }
  const pt = () => xt(!!rt.value, ce.value, zt.value);
  function xt(E, z, K) {
    const V = z === "max" ? VL(E) : Number(z), ot = j1(V, E), ft = Number(K);
    return !Number.isInteger(ft) || ft < 1 || ft > oc ? { ok: !1, reason: `Make 1 to ${oc} copies at a time.`, album: E, plays: V, amount: ot, count: ft } : KL(ot) ? { ok: !0, reason: "", album: E, plays: V, amount: ot, count: ft, bill: GL(ft, ot, E) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: E, plays: V, amount: ot, count: ft };
  }
  const jt = () => {
    var E;
    return ((E = t.batchDays) == null ? void 0 : E.call(t)) ?? XL;
  }, _e = (E = pt()) => {
    if (!E.ok) return E.reason;
    const z = E.bill;
    return `Each copy: ${E.plays.toLocaleString()} paid plays (${mr(z.holders)} to song holders, ${mr(z.fees)} network fees)${E.album ? `, ${mr(z.float)} for the album’s likes` : ""}, ${mr(z.reserve)} kept so a listener can return what is left, + ${mr(z.sendFee)} to send it = ${mr(z.perCopy)} STX. ${E.count} copies = ${mr(z.total)} STX, paid now in one payment. Copies nobody claims within ${jt()} days come back to you, and you can extend that at any time.`;
  }, Ee = (E, z) => z.codes.map((K) => T(E, K)), dt = vt("input");
  dt.type = "range", dt.min = String(F1), dt.max = String(sp), dt.step = "10000", dt.value = String(q), dt.setAttribute("aria-label", "Gift amount");
  const Qt = vt("p", "", "ppp-gift-amount"), Ne = wn("", () => {
    const E = t.main();
    E && R(E);
  }, "primary"), qe = () => {
    Qt.textContent = sn(), Ne.textContent = `Gift ${mr(q)} STX`;
  };
  dt.oninput = () => {
    q = BigInt(dt.value), qe();
  };
  const sn = () => `${mr(q)} STX · about ${Qa(q).toLocaleString()} paid plays · you pay ${mr(q + au)} STX with the network fee`;
  qe();
  const Ce = vt("input");
  Ce.maxLength = 60, Ce.placeholder = "Title, e.g. Proof of Sound", Ce.setAttribute("aria-label", "Player title");
  const P = vt("input");
  P.maxLength = 80, P.placeholder = "Artist (optional)", P.setAttribute("aria-label", "Player subtitle");
  const U = vt("textarea");
  U.rows = 3, U.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", U.setAttribute("aria-label", "Songs");
  const st = vt("input");
  st.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", st.setAttribute("aria-label", "Explicit songs");
  const J = vt("input");
  J.inputMode = "numeric", J.placeholder = "Cover inscription number (optional), shown when the album loads", J.setAttribute("aria-label", "Cover inscription");
  const rt = vt("select");
  rt.setAttribute("aria-label", "Batch album");
  const ce = vt("select");
  ce.setAttribute("aria-label", "Plays per copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...Ad])].sort((z, K) => z - K)) ce.append(tc(`${E.toLocaleString()} plays`, String(E)));
  ce.append(tc("Max (1 STX)", "max")), ce.value = String(Ad[0]);
  const zt = vt("input");
  zt.type = "number", zt.min = "1", zt.max = String(oc), zt.value = "10", zt.setAttribute("aria-label", "Copies");
  const ie = vt("input");
  ie.maxLength = 40, ie.placeholder = "Label, e.g. Opera launch", ie.setAttribute("aria-label", "Batch label");
  const Ue = vt("p", "", "ppp-mute"), ee = () => {
    Ue.textContent = _e();
  };
  for (const E of [rt, ce, zt])
    E.oninput = ee, E.onchange = ee;
  ee();
  let Mt = null, nn = 0;
  async function on() {
    nn = t.now();
    try {
      Mt = iC(await t.json("/radio/giveaway/players"));
    } catch {
      Mt = { ok: !1, text: "The wall could not be read just now." };
    }
    t.changed();
  }
  const ke = (E, z) => {
    var V;
    if (((V = by(N(E), t.now()).next) == null ? void 0 : V.n) !== z.n) {
      A = "That batch is already made. Check again.", t.changed();
      return;
    }
    j(E, xt(!1, String(z.plays), String(z.count)), z.label);
  };
  function Rn(E) {
    var Vt;
    const z = by(N(E), t.now()), K = ap(), V = vt("div", "", "ppp-drop");
    V.append(
      vt("p", `The ${K.players.toLocaleString("en-GB")} players (admin) · ${z.done} of ${K.batches} batches live`, "ppp-cyan"),
      vt("p", `${K.tiers.map((Ht) => `${Ht.count} ${fi(Ht.id).name}`).join(", ")}. ${K.batches} batches, ${mr(K.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ot = vt("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Ht of z.steps) {
      const Jt = vt("li"), Re = Ht.state === "live" ? "✓" : Ht.state === "touched" ? "!" : Ht.state === "todo" ? "○" : "…";
      if (Jt.append(vt("span", `${Re} ${Ht.step.n}. ${fi(Ht.step.tier).name} · ${Ht.step.count} × ${Ht.step.plays.toLocaleString("en-GB")} plays · ${mr(Ht.step.deposit)} STX`, "t"), vt("span", Ht.detail, Ht.state === "live" ? "ppp-ok" : Ht.state === "touched" ? "ppp-warn" : "ppp-mute")), Ht.state === "todo" && ((Vt = z.next) == null ? void 0 : Vt.n) === Ht.step.n) {
        const le = wn("Sign and pay", () => ke(E, Ht.step), "tiny");
        le.disabled = !!p, Jt.append(le);
      }
      if (Ht.state === "unpaid" && Ht.batch) {
        const le = wn("Pay now", () => void mt(E, Ht.batch.id), "tiny");
        le.disabled = !!p, Jt.append(le);
      }
      ot.append(Jt);
    }
    V.append(ot);
    for (const Ht of z.problems) V.append(vt("p", Ht, "ppp-warn"));
    z.ready ? V.append(
      vt("p", `All ${K.batches} batches are live: ${z.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Br("drop-copy", `Copy the ${z.codes.length.toLocaleString("en-GB")} links`, () => z.codes.join(`
`), "tiny", t.changed)
    ) : V.append(vt("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), t.now() - nn > 6e4 && on(), Mt && V.append(vt("p", Mt.text, Mt.ok ? "ppp-ok" : "ppp-mute"));
    const ft = wn("Check again", () => {
      Pt = t.now(), Zt(E), on();
    }, "tiny");
    return ft.disabled = !!p, V.append(ft), V;
  }
  function Wn(E, z, K) {
    const V = z.view, ot = V == null ? void 0 : V.copies, ft = z.error ? z.error : !V || V.status === "pending-deposit" ? z.txid ? "payment confirming…" : "waiting for your payment" : `${ot.claimed} of ${V.count} claimed${ot.refunding + ot.refunded ? ` · ${ot.refunded} refunded${ot.refunding ? `, ${ot.refunding} on their way` : ""}` : ""}`, Vt = vt("li");
    if (Vt.append(vt("span", `${z.label || "Batch"} · ${z.count} × ${mr(BigInt(z.amount))} STX`, "t"), vt("span", ft, "ppp-mute")), !z.txid && z.depositTo && (!V || V.status === "pending-deposit") && Vt.append(wn("Pay now", () => void mt(E, z.id), "tiny")), (V == null ? void 0 : V.status) === "live" && ot.waiting > 0) {
      Vt.append(vt("span", `${It(V.expires)} days left`, "ppp-mute"));
      for (const Ht of gy) {
        const Jt = wn(`+${Ht}`, () => void et(E, z.id, Ht), "tiny");
        Jt.title = `Extend this batch by ${Ht} days (a signature, no payment)`, Jt.setAttribute("aria-label", `Extend ${z.label || "this batch"} by ${Ht} days`), Jt.disabled = !!p, Vt.append(Jt);
      }
    }
    if (z.codes.length && (V == null ? void 0 : V.status) === "live") {
      const Ht = Ee(K, z);
      Vt.append(
        Br("batch-copy:" + z.id, "Copy all links", () => Ht.join(`
`), "tiny", t.changed),
        Br("batch-csv:" + z.id, "Copy as CSV", () => ["copy,link", ...Ht.map((Jt, Re) => `${Re + 1},${Jt}`)].join(`
`), "tiny", t.changed)
      );
    } else z.codes.length || Vt.append(vt("span", "links were made on another device", "ppp-mute"));
    return Vt;
  }
  const je = vt("select");
  je.setAttribute("aria-label", "Plays in each copy");
  for (const E of [.../* @__PURE__ */ new Set([50, 100, 250, ...Ad])].sort((z, K) => z - K)) je.append(tc(`${E.toLocaleString()} plays`, String(E)));
  je.value = "50";
  const Ye = vt("input");
  Ye.type = "number", Ye.min = "1", Ye.max = String(oc), Ye.value = "10", Ye.setAttribute("aria-label", "How many copies");
  const Tn = vt("input");
  Tn.maxLength = 40, Tn.placeholder = "A note recipients see, e.g. Launch week (optional)", Tn.setAttribute("aria-label", "Note for recipients");
  const Te = vt("p", "", "ppp-mute");
  function rn(E, z, K) {
    const V = () => xt(!0, je.value, Ye.value), ot = () => {
      Te.textContent = _e(V());
    };
    for (const $e of [je, Ye])
      $e.oninput = ot, $e.onchange = ot;
    ot();
    const ft = () => (Tn.value.trim() || z.title).replace(/[^ -~]/g, "").slice(0, 40), Vt = wn("Sign, pay and make links", () => {
      j(E, V(), ft(), z.id);
    }, "primary");
    Vt.disabled = !!p;
    const Ht = ($e, Ie) => {
      const ve = vt("label", $e);
      return ve.append(Ie), ve;
    }, Jt = [
      vt("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Ht("Plays in each ", je),
      Ht("Copies ", Ye),
      Tn,
      Te,
      Vt
    ];
    t.now() - Pt > 3e4 && (Pt = t.now(), Zt(E));
    const Re = N(E).filter(($e) => $e.player === z.id);
    if (Re.length) {
      const $e = vt("ul", "", "ppp-gift-list");
      for (const Ie of Re.slice(0, 10)) $e.append(Wn(E, Ie, K));
      Jt.push($e);
    }
    const le = ht(E, N(E));
    return le && Jt.push(le), p && Jt.push(vt("p", p, "ppp-cyan")), A && Jt.push(vt("p", A, /✓/.test(A) ? "ppp-ok" : "ppp-warn")), Jt;
  }
  function Bs(E) {
    var ot, ft;
    const z = (ot = E.gate) == null ? void 0 : ot.gifts;
    if (!(z != null && z.enabled) || !z.admin || ["off", "elsewhere", "unsupported"].includes(E.step)) return null;
    const K = t.main(), V = [vt("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!K)
      V.push(vt("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), wn("Connect Stacks wallet", cp, "primary"));
    else if (z.admin) {
      const Vt = vt("div", "", "ppp-gift-admin"), Ht = (Ie, ve) => {
        const vn = vt("label", Ie);
        return vn.append(ve), vn;
      }, Jt = wt(K);
      Vt.append(
        vt("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Ce,
        P,
        U,
        J,
        st,
        wn("Sign and make player", () => void _t(K, { title: Ce.value, subtitle: P.value, tracks: U.value, cover: J.value, explicit: st.value }))
      );
      const Re = wn("Sign, pay and make links", () => {
        j(K, pt(), ie.value.trim(), rt.value || void 0);
      });
      Re.disabled = !!p;
      const le = rt.value;
      rt.replaceChildren(tc("No album (starter copies)", ""), ...Jt.map((Ie) => tc(`${Ie.title} · ${Ie.tracks} songs`, Ie.id))), Jt.some((Ie) => Ie.id === le) && (rt.value = le), ee(), Vt.append(
        vt("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${jt()} days unless you extend`, "ppp-cyan"),
        Ht("Album ", rt),
        Ht("Plays each ", ce),
        Ht("Copies ", zt),
        ie,
        Ue,
        Re
      ), t.now() - Pt > 3e4 && (Pt = t.now(), Zt(K));
      const $e = N(K);
      if ($e.length) {
        const Ie = vt("ul", "", "ppp-gift-list");
        for (const vn of $e.slice(0, 20)) Ie.append(Wn(K, vn, ((ft = E.gate) == null ? void 0 : ft.radioUrl) ?? null));
        Vt.append(Ie);
        const ve = ht(K, $e);
        ve && Vt.append(ve);
      }
      Vt.append(Rn(K)), V.push(Vt);
    }
    return p && V.push(vt("p", p, "ppp-cyan")), A && V.push(vt("p", A, /✓/.test(A) ? "ppp-ok" : "ppp-warn")), Q.replaceChildren(...V), Q;
  }
  return { banner: X, funder: W, renderFold: Bs, copies: rn, liveGift: i, incomingAlbum: a, incomingStarter: c, setAside: h, pendingCode: () => e && !e.done && (!e.view || e.view.status === "live") ? e.code : null, inProgress: _ };
}
const lC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function uC(t) {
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
const dC = (t) => {
  var e, n, r;
  return [(e = t.player) == null ? void 0 : e.title, (n = t.player) == null ? void 0 : n.subtitle, t.label, `#${t.slot}`, ...(((r = t.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function fC(t, e) {
  const n = e.query.toLowerCase().split(/\s+/).filter(Boolean), r = t.filter((o) => (!e.pinnedOnly || e.pins.has(o.slot)) && (() => {
    const i = dC(o);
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
function hC(t, e = 100) {
  const n = Object.entries(t).sort((r, s) => s[1] - r[1]).slice(0, e);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const qf = /* @__PURE__ */ new Set(), Ic = (t) => (qf.add(t), () => {
  qf.delete(t);
}), cu = () => {
  for (const t of [...qf])
    try {
      t();
    } catch {
    }
}, ky = "xtrata:al-thumb:v1:", lp = "-", ec = 96, pC = 24 * 1024 * 1024, Fn = /* @__PURE__ */ new Map(), Ay = /* @__PURE__ */ new Set(), Yf = [];
let $d = !1, Id;
const Lc = (t, e) => {
  try {
    if (e === void 0) return window.localStorage.getItem(ky + t);
    window.localStorage.setItem(ky + t, e);
  } catch {
  }
  return null;
};
function up(t) {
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
          r.width = r.height = ec, s.fillStyle = "#143a40", s.fillRect(0, 0, ec, ec), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, ec, ec), e(r.toDataURL("image/jpeg", 0.82));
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
async function gC(t) {
  var c, d, h, u, w;
  const e = await fetch("/inscription/" + t, { signal: AbortSignal.timeout(6e4) }), n = (e.headers.get("content-type") || "").toLowerCase();
  if (!e.ok)
    return await ((c = e.body) == null ? void 0 : c.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = e.body) == null ? void 0 : d.cancel()), "/inscription/" + t;
  if (!n.includes("text/html"))
    return await ((h = e.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (m) => {
    let S = 0;
    for (; ; ) {
      const b = r.slice(S).search(/<img\b/i);
      if (b < 0)
        return r = m ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const $ = S + b, H = r.indexOf(">", $);
      if (H < 0)
        return r = r.slice($), null;
      const O = r.slice($, H + 1), k = O.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (k) return k[1].replace(/&amp;/g, "&");
      const L = O.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (L) return "/inscription/" + L[1];
      S = H + 1;
    }
  }, i = (w = (u = e.body) == null ? void 0 : u.getReader) == null ? void 0 : w.call(u);
  if (!i)
    return r = await e.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: m, value: S } = await i.read();
    if (m) break;
    s += S.byteLength, r += a.decode(S, { stream: !0 });
    const b = o(!1);
    if (b)
      return await i.cancel(), b;
    if (s > pC)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function yC() {
  if (!$d) {
    $d = !0;
    try {
      for (; Yf.length; ) {
        const t = Yf.shift();
        if (!Fn.has(t))
          try {
            const e = await gC(t);
            if (e === null) continue;
            if (!e) {
              Fn.set(t, ""), Lc(t, lp), cu();
              continue;
            }
            const n = await up(e);
            Fn.set(t, n), n.startsWith("data:image/jpeg") && Lc(t, n), cu();
          } catch {
          }
      }
    } finally {
      $d = !1;
    }
  }
}
function Ro(t, e) {
  if (e && !Fn.get(t) ? (Fn.set(t, e), up(e).then((r) => {
    r !== e && (Fn.set(t, r), r.startsWith("data:image/jpeg") && Lc(t, r), cu());
  })) : e === "" && !Fn.has(t) && Fn.set(t, ""), Fn.has(t)) return Fn.get(t);
  const n = Lc(t);
  if (n != null) {
    const r = n === lp ? "" : n;
    return Fn.set(t, r), r;
  }
  return Ay.has(t) || (Ay.add(t), Yf.push(t), Id || (Id = setTimeout(() => {
    Id = void 0, yC();
  }, 1200))), "";
}
function Ld(t) {
  if (Fn.has(t)) return Fn.get(t);
  const e = Lc(t);
  if (e == null) return null;
  const n = e === lp ? "" : e;
  return Fn.set(t, n), n;
}
const Cd = /* @__PURE__ */ new Map(), Td = /* @__PURE__ */ new Set();
function ic(t) {
  return !t || !Number.isSafeInteger(t) || t < 0 ? "" : Cd.has(t) ? Cd.get(t) : (Td.has(t) || (Td.add(t), fetch("/inscription/" + t, { signal: AbortSignal.timeout(2e4) }).then(async (e) => {
    var r, s, o, i;
    const n = (e.headers.get("content-type") || "").toLowerCase();
    if (!e.ok)
      throw await ((r = e.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = e.body) == null ? void 0 : s.cancel()), "/inscription/" + t) : n.includes("text/html") ? (((o = (await e.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = e.body) == null ? void 0 : i.cancel()), "");
  }).then((e) => {
    Cd.set(t, e), cu();
  }).catch(() => {
    Td.delete(t);
  })), "");
}
const na = 12, wC = 5e3, nr = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, ra = (t, e, n = "") => {
  const r = nr("button", t, n);
  return r.type = "button", r.onclick = e, r;
};
function mC(t) {
  let e, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", c = "recent", d = !1, h = na;
  const u = nr("div", "", "ppp-shelf-box");
  Ic(() => t.changed());
  const w = (C) => "xtrata.radio.shelf.pins.v1:" + C, m = (C) => "xtrata.radio.shelf.recent.v1:" + C, S = (C, G) => {
    try {
      return JSON.parse(t.store.get(C) || "null") ?? G;
    } catch {
      return G;
    }
  }, b = (C) => new Set(S(w(C), []).filter((G) => Number.isSafeInteger(G))), $ = (C) => {
    const G = S(m(C), {}), R = {};
    for (const [at, wt] of Object.entries(G)) Number.isSafeInteger(Number(at)) && typeof wt == "number" && (R[Number(at)] = wt);
    return R;
  };
  async function H(C) {
    if (!s) {
      s = !0, o = !1;
      try {
        const G = [];
        let R = 0, at = 0;
        for (let wt = 0; wt < wC / 100 + 1; wt++) {
          const _t = await t.json(`/radio/gift/shelf?root=${encodeURIComponent(C)}&after=${R}&limit=100`);
          if (G.push(...uC(_t == null ? void 0 : _t.shelf)), at = Number(_t == null ? void 0 : _t.total) || G.length, !(_t != null && _t.next) || !Number.isSafeInteger(_t.next)) break;
          R = _t.next;
        }
        C === e && (n = G, r = at, i = t.now());
      } catch {
        o = !0;
      } finally {
        s = !1, t.changed();
      }
    }
  }
  const O = () => {
    i = -1 / 0;
  }, k = nr("input");
  k.type = "search", k.placeholder = "Search title, artist or #", k.setAttribute("aria-label", "Search your albums"), k.oninput = () => {
    a = k.value, h = na, t.changed();
  };
  const L = nr("select");
  L.setAttribute("aria-label", "Sort albums");
  for (const C of lC) {
    const G = document.createElement("option");
    G.value = C.value, G.textContent = C.label, L.append(G);
  }
  L.onchange = () => {
    c = L.value, h = na, t.changed();
  };
  const _ = ra("", () => {
    d = !d, h = na, t.changed();
  }, "tiny"), X = nr("div", "", "ppp-shelf-tools");
  X.append(k, L, _);
  const W = nr("div"), Q = nr("div");
  function q(C) {
    const G = C.step === "off" || C.step === "elsewhere" ? void 0 : C.root;
    if (G !== e && (e = G, n = [], r = 0, i = -1 / 0, h = na), !G || C.walletCannotAlbums) return null;
    if (!s && t.now() - i > 5 * 6e4 && H(G), !n.length)
      return o ? (Q.replaceChildren(nr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), ra("Try again", () => {
        i = -1 / 0, t.changed();
      }, "quiet")), u.replaceChildren(Q), u) : null;
    const R = b(G), at = $(G), wt = fC(n.filter((T) => {
      var N;
      return !((N = t.archived) != null && N.call(t, T.player.id));
    }), { query: a, sort: c, pinnedOnly: d, pins: R, recents: at });
    k.value !== a && (k.value = a), L.value = c, _.textContent = d ? "★ Pinned only" : "☆ Pinned only", _.setAttribute("aria-pressed", String(d));
    const _t = [];
    if (C.slot > 0 && _t.push(ra("← My player", () => t.open(0), "quiet")), !wt.length) _t.push(nr("p", "No album matches that.", "ppp-mute"));
    else {
      const T = nr("ul", "", "ppp-shelf-list");
      for (const N of wt.slice(0, h)) {
        const it = nr("li", "", N.slot === C.slot ? "now" : ""), Nt = R.has(N.slot), ut = ra(Nt ? "★" : "☆", () => {
          const xt = new Set(R);
          Nt ? xt.delete(N.slot) : xt.add(N.slot), t.store.set(w(G), JSON.stringify([...xt])), t.changed();
        }, "tiny");
        ut.setAttribute("aria-label", Nt ? `Unpin ${N.player.title}` : `Pin ${N.player.title}`);
        const Pt = [N.player.subtitle, `${Kr(N.player).length} ${Kr(N.player).length === 1 ? "song" : "songs"}`, N.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Zt = N.slot === C.slot, mt = ra(Zt ? "Playing" : "Select", () => {
          t.store.set(m(G), JSON.stringify(hC({ ...at, [N.slot]: t.now() }))), t.open(N.slot);
        }, Zt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        mt.disabled = Zt, mt.setAttribute("aria-label", Zt ? `${N.player.title}, playing now` : `Open ${N.player.title}`);
        const j = Kr(N.player)[0], et = N.player.cover ?? (j == null ? void 0 : j.id), It = et ? Ro(String(et)) : "", ht = nr("span", "", "ppp-shelf-art");
        if (It) {
          const xt = document.createElement("img");
          xt.src = It, xt.alt = "", xt.decoding = "async", ht.append(xt);
        } else ht.textContent = "💿";
        const pt = nr("span", "", "ppp-shelf-txt");
        pt.append(nr("span", N.player.title, "t"), nr("span", Pt, "ppp-mute")), it.append(ut, ht, pt, mt), T.append(it);
      }
      _t.push(T), wt.length > h && _t.push(ra(`Show more (${wt.length - h} left)`, () => {
        h += na, t.changed();
      }, "quiet"));
    }
    return o && _t.push(nr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), W.replaceChildren(..._t), u.firstChild !== X && u.replaceChildren(X, W), u;
  }
  return { render: q, invalidate: O, count: () => r || n.length, latest: () => {
    if (!e || !n.length) return null;
    const C = $(e), G = [...n].filter((R) => R.player).sort((R, at) => (C[at.slot] ?? 0) - (C[R.slot] ?? 0) || at.slot - R.slot)[0];
    return G ? { slot: G.slot, title: G.player.title } : null;
  }, all: () => n };
}
const Ey = "http://www.w3.org/2000/svg", bC = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function lu(t = "", e = !1) {
  const n = document.createElementNS(Ey, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), t && n.setAttribute("class", t);
  for (const [r, s] of bC) {
    const o = document.createElementNS(Ey, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", e ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const ye = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Bn = (t, e, n, r = !1) => {
  const s = ye("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, X1 = (t) => t.toLocaleString(), $y = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, xC = (t) => t === "gift" || t === "new" ? 1 : t === "arriving" ? 2 : t === "landed" ? 3 : -1;
function uu(t, e) {
  const n = ye("ol", "al-steps");
  return n.setAttribute("aria-label", e >= t.length ? "All steps done" : `Step ${e + 1} of ${t.length}: ${t[e]}`), t.forEach((r, s) => {
    const o = ye("li", s < e ? "is-done" : s === e ? "is-now" : "");
    o.append(ye("i", "", s < e ? "✓" : String(s + 1)), ye("span", "", r)), n.append(o);
  }), n;
}
function SC() {
  const t = ye("div", "tier-disc tier-disc--mid");
  return t.dataset.tier = "mystery", t.setAttribute("role", "img"), t.setAttribute("aria-label", "A player waiting to be opened"), t.append(ye("span", "tier-disc__mark", "?")), t;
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
}, vC = (t) => t ? `Disc ${t} is yours` : On.gift.title, kC = (t, e, n = !1) => n ? "What is inside? Play it to find out." : t ? `${X1(t)} plays inside. Every play pays the artist.` : "Every play pays the artist.", AC = (t) => t ? `${X1(t)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Iy(t, e = !1) {
  const n = ye("div", "al-now" + (e ? " al-now--big" : "")), r = ye("img", "al-now__art");
  r.src = t.art, r.alt = "";
  const s = ye("div", "al-now__t");
  s.append(ye("b", "", t.title || "Playing now"), ye("span", "", t.artist));
  const o = ye("i", "al-now__eq" + (t.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(ye("s"), ye("s"), ye("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${t.playing ? "Playing" : "Starting"}: ${t.title || "your first song"}${t.artist ? ` by ${t.artist}` : ""}`), n;
}
const EC = (t) => t ? `You got a ${t.name} player` : On.landed.title;
function $C(t, e = !0) {
  const n = ye("div", "tier-disc" + (e ? " tier-disc--big" : ""));
  return n.dataset.tier = t.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${t.name} player`), n.append(ye("span", "tier-disc__mark", t.mark)), n;
}
function IC(t) {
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
      const o = ye("header", "al-top"), i = ye("a", "al-brand");
      i.href = "/radio", i.append(lu("al-logo"), ye("span", "", "Xtrata "), ye("b", "", "Music")), o.append(i);
      const a = ye("div", "al-body al-body--welcome"), c = ye("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        c.append(ye("p", "al-welcome-wait", On.checking));
      else {
        const w = xC(d);
        w >= 0 && c.append(uu(d === "new" ? $y.fresh : $y.gift, w)), r.tier && (d === "landed" || d === "back" || d === "empty") ? c.append($C(r.tier)) : d === "gift" || d === "arriving" ? c.append(SC()) : d === "new" && c.append(lu("al-hero-mark"));
        const m = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, S = d === "new" && !!r.installed;
        if (c.append(ye("h1", "", d === "landed" ? EC(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? vC(r.spot) : S ? On.installedNew.title : On[d].title)), m && d === "arriving" ? c.append(Iy(m, !0)) : c.append(ye("p", "", d === "gift" ? kC(r.plays, r.from, r.mystery) : d === "landed" ? AC(r.plays) : S ? On.installedNew.body : On[d].body)), m && d !== "arriving" && c.append(Iy(m)), r.status.length) {
          const b = ye("div", "al-status");
          b.setAttribute("role", "status"), b.append(...r.status), c.append(b);
        }
        if (r.asking) c.append(ye("p", "al-hint al-hint--ask", On.asking));
        else if (d === "back" && r.claimNew) {
          const b = On.backClaim;
          c.append(ye("p", "al-hint", b.body)), r.canStart && r.replaceOld ? c.append(Bn("al-primary", b.replace, r.replaceOld, r.busy), ye("p", "al-hint", b.replaceHint), Bn("al-link", b.both, r.claimNew, r.busy), Bn("al-link", b.unlock, r.unlock, r.busy)) : r.canStart && c.append(Bn("al-primary", b.primary, r.claimNew, r.busy), ye("p", "al-hint", b.hint), Bn("al-link", b.unlock, r.unlock, r.busy)), c.append(Bn("al-link", On.back.full, r.full));
        } else if (d === "gift") {
          const b = On.gift;
          if (r.canStart) {
            const $ = Bn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? b.play : b.primary, r.start, r.busy);
            c.append($, ye("p", "al-hint", b.hint));
          }
          r.canStart ? c.append(Bn("al-link", b.returning, r.returning, r.busy)) : c.append(Bn("al-link", b.full, r.full));
        } else if (d === "new" && r.installed) {
          const b = On.installedNew;
          r.canStart && c.append(Bn("al-primary", b.primary, r.returning, r.busy), ye("p", "al-hint", b.hint), Bn("al-link", b.fresh, r.start, r.busy)), c.append(Bn("al-link", On.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const b = On[d];
          r.canStart && c.append(Bn("al-primary", b.primary, d === "back" ? r.unlock : r.start, r.busy), ye("p", "al-hint", b.hint)), r.canStart && c.append(Bn("al-link", b.returning, r.returning, r.busy)), c.append(Bn("al-link", b.full, r.full));
        } else if (d === "landed") {
          if (c.append(Bn("al-primary", (h = r.now) != null && h.playing ? On.landed.playing : On.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            c.append(ye("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const b of r.albums) {
              const $ = Bn("al-album", "", b.run);
              if (b.cover) {
                const O = ye("img", "al-album__art");
                O.src = b.cover, O.alt = "", $.classList.add("al-album--art"), $.append(O);
              }
              const H = ye("span", "al-album__t");
              H.append(ye("b", "", b.title), ye("span", "", b.by)), $.append(H), c.append($);
            }
          }
        } else d === "empty" && c.append(Bn("al-primary", On.empty.primary, r.restock), Bn("al-link", On.empty.full, r.full));
      }
      a.append(c), t.hidden = !1, t.replaceChildren(o, a);
    }
  };
}
const LC = 20, CC = ["Album", "Passkey", "Listen"], Kn = (t, e = 22, n = !1) => `<svg width="${e}" height="${e}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${t}</svg>`, mn = {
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
function gt(t, e = {}, ...n) {
  const r = document.createElement(t);
  for (const [s, o] of Object.entries(e))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const er = (t, ...e) => gt("button", { type: "button", ...t }, ...e), xl = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`, nc = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`, TC = { music: "My music", device: "This device", gifts: "Albums (admin)" }, BC = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Ly(t, e, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function c(p) {
    var M, C, G;
    if (!p || !Number.isSafeInteger(p)) return "";
    const A = (G = (C = (M = e.radio()) == null ? void 0 : M.getState) == null ? void 0 : C.call(M)) == null ? void 0 : G.albumCover;
    return A != null && A.url && Number(A.tokenId) === p ? A.url : ic(p);
  }
  Ic(() => q());
  function d(p) {
    var M;
    o = p, p ? a.dataset.sheet = p : delete a.dataset.sheet;
    const A = document.querySelector(".side");
    if (p && p !== "more") {
      for (const R of BC[p]) {
        const at = A == null ? void 0 : A.querySelector(R);
        at && (at.open = !0);
      }
      const C = document.getElementById("sheetTitle");
      C && (C.textContent = TC[p]);
      const G = document.getElementById("sheetExtra");
      G && G.replaceChildren(...p === "music" ? [u()] : []), (M = A == null ? void 0 : A.scrollTo) == null || M.call(A, { top: 0 });
    }
    q();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (p) => {
    p.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const u = () => er(
    { class: "al-row", onClick: () => {
      d(""), e.openPlayer();
    } },
    gt("span", { class: "al-row-i", html: mn.radio }),
    gt("span", { class: "al-row-t" }, gt("b", {}, "Xtrata Radio"), gt("small", {}, "Every song on-chain · FM, liked, all")),
    gt("span", { class: "al-row-go", html: mn.right })
  );
  let w = null, m = !1;
  const S = () => {
    var A;
    const p = e.radio();
    m || !(p != null && p.subscribe) || (m = !0, p.subscribe((M) => {
      w = M, (s == null ? void 0 : s.mode) === "open" && q();
    }), w = ((A = p.getState) == null ? void 0 : A.call(p)) ?? null);
  };
  r || setInterval(() => {
    var C, G;
    if ((s == null ? void 0 : s.mode) !== "open" || !(w != null && w.playing)) return;
    const p = (G = (C = e.radio()) == null ? void 0 : C.getPosition) == null ? void 0 : G.call(C), A = t.querySelector(".al-bar > i"), M = t.querySelectorAll(".al-times span");
    !p || !A || (A.style.width = p.duration ? `${Math.min(100, p.current / p.duration * 100)}%` : "0%", M.length === 2 && (M[0].textContent = xl(p.current || 0), M[1].textContent = p.duration ? xl(p.duration) : "–:––"));
  }, 500);
  let b = "", $ = null;
  function H(p, A, M = {}) {
    const C = M.song || c(p.cover), R = [C ? gt("img", { src: C, alt: M.song ? "Song artwork" : `${p.title} cover` }) : gt("div", { class: "al-cover-fallback" }, gt("b", {}, p.title), p.subtitle ? gt("span", {}, p.subtitle) : null), M.paused ? gt("span", { class: "al-paused" }, gt("i", { html: mn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], at = "al-cover" + (A ? "" : " al-cover--small") + (M.paused ? " is-paused" : "");
    return M.flip ? (R.push(gt("span", { class: "al-flip", "aria-hidden": "true", html: mn.flip })), er({ class: at + " is-flippable", "aria-label": M.flipped ? "Show this song’s artwork" : `Show the ${p.title} cover`, onClick: M.flip }, ...R)) : gt("div", { class: at }, ...R);
  }
  function O(p) {
    return p.plays === null || p.plays === void 0 ? gt("span", { class: "al-chip al-chip--quiet" }, p.playsComing ? "Plays on their way…" : "…") : p.plays === 0 ? gt("span", { class: "al-chip al-chip--out" }, p.playsComing ? "Plays on their way…" : "No plays left") : gt("span", { class: "al-chip" + (p.plays <= LC ? " al-chip--low" : "") }, `${nc(p.plays, "play", "plays")} left`);
  }
  function k(p) {
    const A = p.player, M = A.tracks.filter((G) => !G.hidden), C = [];
    return p.step !== void 0 && C.push(uu(CC, p.step)), p.mode === "arrive" && p.from && C.push(gt("p", { class: "al-from" }, gt("span", { html: mn.gift }), gt("span", {}, gt("b", {}, p.from), " sent you an album"))), C.push(H(A, !0)), C.push(gt(
      "div",
      { class: "al-intro" },
      gt("h1", {}, A.title),
      A.subtitle ? gt("p", { class: "al-artist" }, A.subtitle) : null,
      M.length ? gt("p", { class: "al-songline" }, M.map((G) => G.title || `#${G.id}`).join(" · ")) : null,
      gt("span", { class: "al-chip" }, [nc(M.length, "song", "songs"), p.offered ? nc(p.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), p.status.length && C.push(gt("div", { class: "al-status", role: "status" }, ...p.status)), C.push(gt("div", { class: "al-grow" })), p.asking ? C.push(gt("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : p.primary && C.push(er({ class: "al-primary", onClick: p.primary.run, disabled: p.busy }, gt("span", { html: mn.playSmall }), p.primary.label)), p.hint && !p.asking && C.push(gt("p", { class: "al-hint" }, p.hint)), p.secondary && !p.asking && C.push(er({ class: "al-link", onClick: p.secondary.run, disabled: p.busy }, p.secondary.label)), C;
  }
  function L(p, A) {
    const { songs: M, current: C, started: G, own: R, out: at, waiting: wt } = A, _t = p.player, T = e.radio(), N = [];
    N.push(gt("div", { class: "al-listhead" }, gt("span", {}, gt("b", {}, _t.title), ` · ${nc(M.length, "song", "songs")}`), O(p)));
    const it = c(_t.cover), Nt = "album:" + _t.cover;
    it && !Fn.has(Nt) && (Fn.set(Nt, it), up(it).then((Pt) => {
      Pt !== it && (Fn.set(Nt, Pt), q());
    }));
    const ut = it ? Fn.get(Nt) || it : "";
    return N.push(gt("ol", { class: "al-tracks" }, ...M.map((Pt, Zt) => {
      const mt = String(Pt.id) === C, j = Ro(String(Pt.id), mt && G ? R : void 0);
      return gt("li", {}, er(
        { class: "al-track" + (mt ? " is-on" : ""), "aria-label": `Play ${Pt.title || "#" + Pt.id}`, "aria-current": mt ? "true" : void 0, disabled: at || wt, onClick: () => {
          var et;
          return (et = T == null ? void 0 : T.playToken) == null ? void 0 : et.call(T, Pt.id);
        } },
        gt(
          "span",
          { class: "al-th" + (j ? "" : " is-blank") },
          j ? gt("img", { src: j, alt: "", decoding: "async" }) : ut ? gt("img", { src: ut, alt: "", decoding: "async" }) : null,
          j ? null : gt("span", { class: "al-n" }, String(Zt + 1)),
          mt ? gt("span", { class: "al-eq", html: mn.eq }) : null
        ),
        gt("span", { class: "al-tt" }, Pt.title || `#${Pt.id}`, Pt.explicit ? gt("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), N;
  }
  function _(p) {
    var j;
    const A = p.player, M = A.tracks.filter((et) => !et.hidden), C = e.radio(), G = w == null ? void 0 : w.nowPlaying, R = G && A.tracks.some((et) => String(et.id) === String(G.tokenId)) ? String(G.tokenId) : null, at = R ? A.tracks.find((et) => String(et.id) === R) : null, wt = p.plays === 0 && !p.playsComing, _t = !!p.playsComing && !p.plays, T = !!(w != null && w.playing) && !!R, N = w == null ? void 0 : w.heart, it = R ? (j = C == null ? void 0 : C.getPosition) == null ? void 0 : j.call(C) : null;
    R && (T || ((it == null ? void 0 : it.current) ?? 0) > 0.5) && (b = A.id);
    const Nt = !!R && b === A.id;
    $ && $ !== R && ($ = null);
    const ut = Nt ? String((G == null ? void 0 : G.cover) || "") : "", Pt = !!ut && $ === R, mt = [H(A, !wt, { song: Pt ? "" : ut, paused: Nt && !T, flip: ut ? () => {
      $ = $ === R ? null : R, q();
    } : void 0, flipped: Pt })];
    if (mt.push(gt(
      "div",
      { class: "al-now" },
      gt(
        "div",
        { class: "al-now-t" },
        gt("div", { class: "al-song" }, at ? at.title || (G == null ? void 0 : G.title) || `#${at.id}` : A.title),
        gt("div", { class: "al-artist" }, at ? at.artist || (G == null ? void 0 : G.artist) || A.subtitle : A.subtitle || "Press play")
      ),
      R ? er({ class: "al-icon" + (N != null && N.liked ? " is-on" : ""), "aria-label": N != null && N.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(N != null && N.liked)), disabled: !!(N != null && N.pending) || !!(N != null && N.locked) || _t, onClick: () => {
        var et;
        return (et = C == null ? void 0 : C.toggleLike) == null ? void 0 : et.call(C);
      }, html: N != null && N.liked ? mn.heartOn : mn.heart }) : null
    )), wt)
      mt.push(gt(
        "div",
        { class: "al-out" },
        gt("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        gt("p", { class: "al-out-t" }, "You've played this album out"),
        gt("p", { class: "al-out-s" }, "Add plays to keep listening."),
        X(p, !0)
      ));
    else {
      const et = it != null && it.duration ? Math.min(100, it.current / it.duration * 100) : 0;
      mt.push(gt(
        "div",
        { class: "al-prog" },
        gt("div", { class: "al-bar" }, gt("i", { style: `width: ${et}%` })),
        gt("div", { class: "al-times" }, gt("span", {}, xl((it == null ? void 0 : it.current) || 0)), gt("span", {}, it != null && it.duration ? xl(it.duration) : "–:––"))
      ));
    }
    return mt.push(gt(
      "div",
      { class: "al-ctl" + (wt || _t ? " is-off" : "") },
      er({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: wt || _t, onClick: () => {
        var et;
        return (et = C == null ? void 0 : C.prev) == null ? void 0 : et.call(C);
      }, html: mn.prev }),
      er({ class: "al-play", "aria-label": T ? "Pause" : "Play", disabled: wt || _t, onClick: () => {
        var et;
        return (et = C == null ? void 0 : C.playPause) == null ? void 0 : et.call(C);
      }, html: T ? mn.pause : mn.play }),
      er({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: wt || _t, onClick: () => {
        var et;
        return (et = C == null ? void 0 : C.next) == null ? void 0 : et.call(C);
      }, html: mn.next })
    )), p.status.length && mt.push(gt("div", { class: "al-status", role: "status" }, ...p.status)), mt.push(...L(p, { songs: M, current: R, started: Nt, own: ut, out: wt, waiting: _t })), mt.push(gt("div", { class: "al-grow" })), mt.push(er(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      gt("span", {}, "More ", gt("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      gt("span", { html: mn.down })
    )), mt;
  }
  function X(p, A) {
    const M = gt("div", { class: "al-topups" + (A ? " al-topups--primary" : "") }), C = A ? [p.topUps[1] ?? p.topUps[0]] : [...p.topUps];
    for (const G of C) {
      const R = p.myPlays !== void 0 && p.myPlays >= G && !p.playsComing && !p.busy;
      M.append(er({ class: "al-topup", disabled: !R, onClick: () => e.topUp(G) }, A ? `Add ${G.toLocaleString()} plays` : `+${G.toLocaleString()}`));
    }
    return A && M.append(er({ class: "al-link", onClick: () => d("more") }, "Other amounts")), M;
  }
  function W(p) {
    const A = p.myPlays !== void 0 && p.myPlays >= (p.topUps[0] ?? 0), M = gt(
      "div",
      { class: "al-card" },
      gt("div", { class: "al-card-h" }, gt("b", {}, `Add plays to ${p.player.title}`), gt("span", { class: "al-mono" }, p.plays === null || p.plays === void 0 ? "" : `${p.plays.toLocaleString()} left`)),
      X(p, !1),
      gt("p", { class: "al-mute al-small" }, p.playsComing ? "Plays are on their way. Add more once they arrive." : p.myPlays === void 0 ? "Checking My player…" : A ? `Moved from My player · ${nc(p.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !A && !p.playsComing && p.myPlays !== void 0 ? er({ class: "al-link", onClick: () => {
        d(""), e.openPlayer();
      } }, "Open My player") : null
    ), C = (R, at, wt, _t) => er(
      { class: "al-row", onClick: _t },
      gt("span", { class: "al-row-i", html: R }),
      gt("span", { class: "al-row-t" }, gt("b", {}, at), gt("small", {}, wt)),
      gt("span", { class: "al-row-go", html: mn.right })
    ), G = gt(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      C(mn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, q();
      }),
      i ? gt("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return gt(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      gt("div", { class: "al-sheet-h" }, gt("b", {}, "More"), er({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: mn.close })),
      p.mode === "open" ? M : null,
      gt(
        "div",
        { class: "al-rows" },
        C(mn.grid, "My music", "Your albums and the radio", () => d("music")),
        C(mn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), e.openPlayer();
        }),
        p.canMake ? C(mn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        C(mn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        G
      )
    );
  }
  function Q(p) {
    var wt, _t;
    const A = p.player, M = w == null ? void 0 : w.nowPlaying, C = M && A.tracks.some((T) => String(T.id) === String(M.tokenId)) ? String(M.tokenId) : null, G = !!(w != null && w.playing) && !!C, R = C ? (_t = (wt = e.radio()) == null ? void 0 : wt.getPosition) == null ? void 0 : _t.call(wt) : null;
    C && (G || ((R == null ? void 0 : R.current) ?? 0) > 0.5) && (b = A.id);
    const at = !!C && b === A.id;
    return L(p, {
      songs: A.tracks.filter((T) => !T.hidden),
      current: C,
      started: at,
      own: at ? String((M == null ? void 0 : M.cover) || "") : "",
      out: p.plays === 0 && !p.playsComing,
      waiting: !!p.playsComing && !p.plays
    });
  }
  function q() {
    const p = s;
    if (r) {
      if (!p || p.mode !== "open") {
        t.hidden = !0, t.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      S(), t.hidden = !1, a.dataset.albumlist = "1", t.replaceChildren(...Q(p));
      return;
    }
    if (!p) {
      t.hidden = !0, t.replaceChildren();
      return;
    }
    S(), t.hidden = !1;
    const A = gt(
      "header",
      { class: "al-top" },
      gt("a", { class: "al-brand", href: "/radio" }, lu("al-logo"), "Xtrata ", gt("b", {}, "Music")),
      p.mode === "open" ? er({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: mn.grid }) : null
    ), M = gt("div", { class: "al-body al-body--" + p.mode }, ...p.mode === "open" ? _(p) : k(p));
    t.replaceChildren(A, M, ...o === "more" ? [gt("div", { class: "al-scrim", onClick: () => d("") }), W(p)] : []);
  }
  return {
    render(p) {
      if (r) {
        s = p, q();
        return;
      }
      const A = !!s;
      s = p, !p && (A || o) && (o = "", delete a.dataset.sheet), p ? a.dataset.view = "album" : delete a.dataset.view, p != null && p.asking ? a.dataset.asking = "1" : delete a.dataset.asking, q();
    },
    sheet: () => o,
    setSheet: d
  };
}
const _C = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", MC = (t, e) => {
  if (typeof e != "string") return null;
  const n = e.match(new RegExp(`<(?:${t})\\b[^>]*\\bsrc=["']${_C}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, NC = (t) => MC("source|audio", t), PC = 48 * 1024 * 1024;
function HC(t) {
  const e = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(t);
  if (!e) throw new Error("unreadable audio");
  if (!e[2]) return t;
  const n = atob(e[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: e[1] }));
}
function UC(t) {
  const e = t.fetch ?? ((...h) => fetch(...h));
  let n = null, r = null, s = "", o = null;
  const i = (h) => {
    n = h, t.changed();
  }, a = () => {
    var h;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (h = r.load) == null || h.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function c(h, u, w = 0) {
    var k, L, _;
    const m = "/inscription/" + h, S = await e(m, { signal: u }), b = (S.headers.get("content-type") || "").toLowerCase();
    if (!S.ok)
      throw await ((k = S.body) == null ? void 0 : k.cancel()), new Error("not found");
    if (b.startsWith("audio/"))
      return await ((L = S.body) == null ? void 0 : L.cancel()), m;
    if (!b.includes("text/html"))
      throw await ((_ = S.body) == null ? void 0 : _.cancel()), new Error("not a song");
    const $ = await S.text();
    if ($.length > PC) throw new Error("too large");
    const H = $.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (H) return HC(H[1].replace(/&amp;/g, "&"));
    const O = w === 0 ? NC($) : null;
    if (O) return c(Number(O), u, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var w;
    a();
    const u = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const m = await c(h, u.signal);
      if (u.signal.aborted) {
        m.startsWith("blob:") && URL.revokeObjectURL(m);
        return;
      }
      if (s = m, r || (r = t.audio ? t.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const S = n.id;
          a(), i({ id: S, state: "error" });
        }
      })), (w = t.quiet) == null || w.call(t), r.src = m, await r.play(), u.signal.aborted) return;
      i({ id: h, state: "playing" });
    } catch {
      if (u.signal.aborted) return;
      a(), i({ id: h, state: "error" });
    }
  }
  return {
    state: (h) => (n == null ? void 0 : n.id) === h ? n.state : "idle",
    toggle: (h) => {
      (n == null ? void 0 : n.id) === h && n.state !== "error" ? (a(), i(null)) : d(h);
    },
    stop: () => {
      n && (a(), i(null));
    }
  };
}
const OC = ["Earned", "Claim", "Yours"], DC = ["Connect", "Link", "Name"], Ke = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Un = (t, e, n, r = !1) => {
  const s = Ke("button", t, e);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Cy = (t, e, n, r = !1) => {
  const s = Un("al-album", "", n, r), o = Ke("span", "al-album__t");
  return o.append(Ke("b", "", t), Ke("span", "", e)), s.append(o), s;
}, FC = (t) => `No. ${String(t).padStart(4, "0")}`, jC = (t) => t.main ? t.linked ? 2 : 1 : 0;
function RC(t) {
  const e = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = Ke("div", "aw-art");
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
      const c = Ke("header", "al-top"), d = Ke("a", "al-brand");
      d.href = "/radio", d.append(lu("al-logo"), Ke("span", "", "Xtrata "), Ke("b", "", "Music")), c.append(d);
      const h = Ke("div", "al-welcome"), u = i.screen, w = i.tier.name, m = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(u === "have" ? uu(DC, jC(i)) : uu(OC, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const O = Ke("div", "tier-disc tier-disc--mid");
        O.dataset.tier = i.tier.id, O.append(Ke("span", "tier-disc__mark", i.tier.mark)), h.append(O);
      } else if (u !== "have" && u !== "get") {
        const O = o(i);
        O.classList.toggle("aw-art--small", u === "name"), h.append(O);
      }
      const S = u === "ready" ? `Your ${w} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      h.append(Ke("h1", "", S));
      const b = (O, k = "") => h.append(Ke("p", k, O)), $ = [];
      if (u === "ready")
        b(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), $.push(Un("al-primary", `Claim my ${w} record`, () => i.go("name"), i.busy), Ke("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Un("al-link", "Later", i.later));
      else if (u === "name")
        m ? (b(`Your record will carry ${m} beside your player’s address.`), $.push(Un("al-primary", `Claim with ${m}`, () => i.claim("auto"), i.busy), Un("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (b("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), $.push(
          Cy("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Cy("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Un("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (b("Could not check for a .btc name just now.", "ppp-warn"), $.push(Un("al-primary", "Check again", i.refresh, i.busy), Un("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), $.push(Ke("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), $.push(Un("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (b(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), $.push(Un("al-primary", "Link my player", i.link, i.busy))) : i.linked ? m ? (b(`Found it: ${m}. It goes on your plaque beside your player’s address.`), $.push(Un("al-primary", `Claim with ${m}`, () => i.claim("auto"), i.busy))) : (b(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), $.push(Un("al-primary", "Check again", i.refresh, i.busy))) : (b(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), $.push(Un("al-primary", "Show me how", () => i.go("get"), i.busy))) : (b("Connect the Leather or Xverse wallet that holds your .btc name."), $.push(Un("al-primary", "Connect my wallet", i.connect, i.busy))), $.push(Un("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const O = Ke("ol", "aw-steps"), k = Ke("li");
        k.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const L = Ke("a", "", "Open BNS One ↗");
        L.href = "https://bns.one", L.target = "_blank", L.rel = "noopener", k.append(L);
        const _ = Ke("li");
        _.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Ke("span", "ppp-addr-full", i.player), i.copyAddress());
        const X = Ke("li", "", "Check again, and your name shows on the preview before you claim.");
        O.append(k, _, X), h.append(O), $.push(Un("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Un("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (b("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const O = Ke("p", "al-hint"), k = Ke("a", "", "See the claim on-chain ↗");
          k.href = i.claimLink, k.target = "_blank", k.rel = "noopener", O.append(k), h.append(O);
        }
      } else if (b(`${w} record ${FC(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), $.push(Un("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const O = Ke("a", "al-link", "Open it full screen ↗");
        O.href = `/i/${i.inscription}`, O.target = "_blank", O.rel = "noopener", $.push(O);
      }
      if (i.status.length) {
        const O = Ke("div", "al-status");
        O.setAttribute("role", "status"), O.append(...i.status), h.append(O);
      }
      i.asking ? h.append(Ke("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...$);
      const H = Ke("div", "al-body al-body--welcome");
      H.append(h), t.hidden = !1, t.replaceChildren(c, H);
    }
  };
}
const q1 = "xtrata.xyz/music/release", zC = "Release music on Xtrata Music; no spending permission", VC = (t) => ({
  domain: Ur({ name: He(q1), version: He("1"), "chain-id": jn(1) }),
  message: Ur({ purpose: He(zC), artist: He(t.artist), release: He(t.hash), issued: jn(t.issued) })
}), GC = "Set the price of my release on Xtrata Music; no spending permission", Y1 = 100000n, W1 = 1000000000n, KC = (t) => t === 0n || t >= Y1 && t <= W1, XC = (t) => ({
  domain: Ur({ name: He(q1), version: He("1"), "chain-id": jn(1) }),
  message: Ur({ purpose: He(GC), artist: He(t.artist), release: He(t.release), price: jn(BigInt(t.price)), issued: jn(t.issued) })
}), sa = (t) => {
  const e = BigInt(t), n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, qC = (t) => {
  const e = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(t);
  return e ? BigInt(e[1]) * 1000000n + BigInt((e[2] ?? "").padEnd(6, "0") || "0") : null;
}, Tt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Pn = (t, e, n = "") => {
  const r = Tt("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, Sl = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), Ty = (t) => {
  const e = Kr(t).length;
  return `${e} ${e === 1 ? "song" : "songs"}`;
};
function vl(t, e, n = "", r = "") {
  const s = Tt("span", "", "ppp-rel-art" + (t ? "" : " is-blank") + (r ? " " + r : "")), o = t || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return t || s.append(Tt("span", e)), s;
}
const Bd = (t) => !!t && _l(t.id) && typeof t.title == "string" && Array.isArray(t.tracks) && t.tracks.length > 0 && typeof t.artist == "string";
function YC(t) {
  let e = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const P = new URLSearchParams(location.search).get("release");
      return _l(P) ? P : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const c = (P) => "xtrata.radio.releases.shelf.v1:" + P;
  let d = null;
  const h = (P) => "xtrata.radio.rack.archived.v1:" + P;
  let u = null;
  const w = (P, U, st) => {
    const J = Array.isArray(U) ? U.filter(_l) : [];
    u = { for: P, ids: new Set(J) }, st && t.store.set(h(P), J.length ? JSON.stringify(J) : null);
  }, m = () => {
    const P = t.player().address;
    if (!P) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== P)
      try {
        w(P, JSON.parse(t.store.get(h(P)) || "[]"), !1);
      } catch {
        w(P, [], !1);
      }
    return u.ids;
  };
  let S = !1, b = -1 / 0;
  const $ = (P, U, st) => {
    const J = Array.isArray(U) ? U.filter(Bd).map((rt) => ({ ...rt, hidden: !!rt.hidden })) : [];
    d = { for: P, albums: J, fresh: st }, st && t.store.set(c(P), JSON.stringify(J));
  }, H = (P) => {
    try {
      $(P, JSON.parse(t.store.get(c(P)) || "[]"), !1);
    } catch {
      $(P, [], !1);
    }
  }, O = () => {
    const P = t.player().address;
    return P && (d == null ? void 0 : d.for) === P ? d.albums : [];
  };
  async function k(P, U = "") {
    const st = t.player();
    if (!st.address || !st.unlocked)
      return o = "Unlock your player first.", t.changed(), !1;
    if (S) return !1;
    S = !0, o = "", t.changed();
    try {
      const J = await t.signShelf(P, U), rt = await t.json("/radio/release/shelf", Sl(J));
      return $(st.address, rt == null ? void 0 : rt.albums, !0), Array.isArray(rt == null ? void 0 : rt.archived) && w(st.address, rt.archived, !0), _(rt == null ? void 0 : rt.pay) ? W(st.address, rt.pay) : P === "add" && W(st.address, null, U), !0;
    } catch (J) {
      return P !== "list" && (o = J.message || "That did not work. Try again."), !1;
    } finally {
      S = !1, t.changed();
    }
  }
  const L = (P) => "xtrata.radio.releases.orders.v1:" + P, _ = (P) => !!P && /^[0-9a-f]{16}$/.test(P.order) && _l(P.release) && typeof P.to == "string" && /^\d{1,12}$/.test(P.amount) && typeof P.memo == "string", X = (P) => {
    if (!P) return {};
    try {
      const U = JSON.parse(t.store.get(L(P)) || "{}");
      return U && typeof U == "object" ? Object.fromEntries(Object.entries(U).filter(([, st]) => _(st))) : {};
    } catch {
      return {};
    }
  };
  function W(P, U, st = (U == null ? void 0 : U.release) ?? "") {
    var rt;
    const J = X(P);
    U ? J[U.release] = { ...((rt = J[U.release]) == null ? void 0 : rt.order) === U.order ? J[U.release] : {}, ...U } : delete J[st], t.store.set(L(P), Object.keys(J).length ? JSON.stringify(J) : null);
  }
  const Q = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Map();
  async function p(P, U, st = !1) {
    var J;
    if (!Q.has(U.order)) {
      Q.add(U.order), q.set(U.order, t.now()), st && (o = "", t.changed());
      try {
        const rt = await t.json("/radio/release/paid", Sl({ order: U.order, ...U.txid ? { txid: U.txid } : {} }));
        (rt == null ? void 0 : rt.status) === "paid" ? (W(P, null, U.release), ((J = a == null ? void 0 : a.view) == null ? void 0 : J.id) === U.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", Q.delete(U.order), (d == null ? void 0 : d.for) === P && (d.fresh = !1), t.player().unlocked && await k("list")) : (_(rt) && W(P, { ...U, ...rt }), st && (rt == null ? void 0 : rt.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (rt) {
        /did not go through|does not pay this order/.test(rt.message || "") && W(P, { ...U, txid: void 0, status: "pending" }), (st || U.txid) && (o = rt.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        Q.delete(U.order), t.changed();
      }
    }
  }
  async function A(P, U, st) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", t.changed();
      try {
        const J = await t.pay(P, st.to, BigInt(st.amount), st.memo), rt = { ...st, txid: J || void 0, status: "confirming" };
        W(U, rt), s = "", p(U, rt);
      } catch (J) {
        o = /cancel/i.test(J.message || "") ? "Payment cancelled. Nothing was sent." : J.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  async function M(P) {
    const U = t.player();
    if (!await k("add", P.id) || !U.address) return;
    const st = X(U.address)[P.id], J = t.main();
    st && J && await A(J, U.address, st);
  }
  function C() {
    if (r || (r = !0, t.json("/radio/release/config").then((U) => {
      e = (U == null ? void 0 : U.enabled) === !0, n = { copies: e && (U == null ? void 0 : U.copies) === !0, sales: e && (U == null ? void 0 : U.sales) === !0 };
    }, () => {
      e = !1, r = !1;
    }).finally(t.changed)), !e) return;
    if (a && !a.view && !a.error) {
      const U = a;
      U.error = "", t.json("/radio/release/view?id=" + U.id).then(
        (st) => {
          Bd(st) ? (U.view = st, delete U.error) : U.error = "This release could not be read.";
        },
        (st) => {
          U.error = st.message || "This release could not be opened right now.";
        }
      ).finally(t.changed);
    }
    const P = t.player();
    if (P.address) {
      (d == null ? void 0 : d.for) !== P.address && H(P.address), P.unlocked && !(d != null && d.fresh) && !S && t.now() - b > 6e4 && (b = t.now(), k("list"));
      for (const U of Object.values(X(P.address)))
        if ((U.txid || U.status === "confirming") && !Q.has(U.order) && t.now() - (q.get(U.order) ?? -1 / 0) > 2e4) {
          const st = P.address;
          p(st, U).then(() => {
            setTimeout(() => t.changed(), 20500);
          });
        }
    }
  }
  const G = () => e ? O().filter((P) => !P.hidden) : [];
  function R(P, U) {
    const st = Tt("ol", "", "ppp-rel-songs");
    return P.forEach((J, rt) => {
      const ce = Tt("li");
      ce.append(vl(t.art.song(J.id, !0) || "", String(rt + 1), U), Tt("span", J.title)), st.append(ce);
    }), st;
  }
  function at() {
    if (!e || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Tt("p", `♫ ${a.error}`, "ppp-warn")] : [Tt("p", "♫ Opening this release…", "ppp-mute")];
    const P = a.view, U = Tt("div", "", "ppp-release-in"), st = Tt("p", "", "ppp-release-in__h"), J = BigInt(/^\d{1,12}$/.test(P.price ?? "") ? P.price : "0");
    st.append(Tt("b", P.title), Tt("span", `${P.subtitle || t.who(P.artist)} · ${Ty(P)}${J > 0n ? ` · ${sa(J)} STX` : ""}`));
    const rt = Kr(P), ce = t.art.cover(P.cover) || (P.cover ? "" : rt[0] && t.art.song(rt[0].id, !0) || ""), zt = Tt("div", "", "ppp-rel-top");
    zt.append(vl(ce, "💿", "", "is-cover"), st), U.append(zt, R(rt.map((Mt) => ({ id: Mt.id, title: Mt.title || `#${Mt.id}` })), t.art.cover(P.cover))), U.append(Tt("p", `Released by ${t.who(P.artist)}. ${P.added === 1 ? "1 player has" : `${P.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const ie = t.player(), Ue = O().find((Mt) => Mt.id === P.id), ee = Tt("div", "", "ppp-award__row");
    if (Ue)
      U.append(Tt("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), ee.append(Pn("Play it", () => t.open(P), "primary"));
    else if (!ie.address) U.append(Tt("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!ie.unlocked) U.append(Tt("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (J > 0n) {
      const Mt = X(ie.address)[P.id], nn = t.main(), on = `${sa((Mt == null ? void 0 : Mt.amount) ?? J)} STX`;
      if (Mt != null && Mt.txid || (Mt == null ? void 0 : Mt.status) === "confirming") {
        U.append(Tt("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const ke = Pn("Check now", () => void p(ie.address, Mt, !0));
        ke.disabled = Q.has(Mt.order), ee.append(ke);
      } else if (U.append(Tt("p", `This album costs ${on}. You pay ${t.who(P.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute")), !n.sales && !Mt) U.append(Tt("p", "Buying is paused right now.", "ppp-warn"));
      else if (Mt) {
        if (nn) {
          const je = Pn(`Pay ${on} from my wallet`, () => void A(nn, ie.address, Mt), "primary");
          je.disabled = !!s, ee.append(je);
        } else
          U.append(Tt("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), ee.append(Pn("Connect Stacks wallet", cp, "primary"));
        const ke = Tt("div", "", "ppp-rel-pay"), Rn = (je, Ye, Tn) => {
          const Te = Tt("p");
          return Te.append(Tt("span", je), Tt("code", Ye), Br(`order-${Tn}:${Mt.order}`, "Copy", () => Ye, "tiny", t.changed)), Te;
        };
        ke.append(Rn("Send", sa(Mt.amount) + " STX", "amount"), Rn("To", Mt.to, "to"), Rn("Memo", Mt.memo, "memo")), U.append(ke, Tt("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
        const Wn = Pn("I have paid: check", () => void p(ie.address, Mt, !0));
        Wn.disabled = Q.has(Mt.order), ee.append(Wn);
      } else {
        const ke = Pn(`Buy · ${on}`, () => void M(P), "primary");
        ke.disabled = S || !!s, ee.append(ke);
      }
    } else {
      U.append(Tt("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Mt = Pn("Add to my player", () => {
        k("add", P.id).then((nn) => {
          nn && (a != null && a.view) && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      Mt.disabled = S, ee.append(Mt);
    }
    return ee.append(Pn("Not now", () => {
      a && (a.dismissed = !0), t.changed();
    }, "quiet")), U.append(ee), s && U.append(Tt("p", s, "ppp-cyan")), o && U.append(Tt("p", o, "ppp-warn")), [U];
  }
  let wt = !1;
  function _t() {
    const P = e ? O() : [];
    if (!P.length) return null;
    const U = Tt("details", "", "ppp-release-manage");
    U.open = wt, U.ontoggle = () => {
      wt = U.open;
    };
    const st = P.filter((rt) => rt.hidden).length;
    U.append(Tt("summary", `Albums I added (${P.length}${st ? `, ${st} hidden` : ""})`));
    const J = t.player().unlocked;
    J || U.append(Tt("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const rt of P) {
      const ce = Tt("div", "", "ppp-release-row" + (rt.hidden ? " is-hidden" : "")), zt = Tt("span", "", "ppp-release-row__t");
      zt.append(Tt("b", rt.title), Tt("span", `${rt.subtitle || t.who(rt.artist)}${rt.hidden ? " · hidden" : ""}`));
      const ie = Pn(rt.hidden ? "Show" : "Hide", () => void k(rt.hidden ? "show" : "hide", rt.id), "tiny"), Ue = Pn("Remove", () => void k("remove", rt.id), "tiny");
      ie.disabled = Ue.disabled = !J || S, ce.append(zt, ie, Ue), U.append(ce);
    }
    return U.append(Tt("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && U.append(Tt("p", o, "ppp-warn")), U;
  }
  let T = null, N = [], it = null;
  const Nt = Tt("input");
  Nt.maxLength = 60, Nt.placeholder = "Title of the single, EP or album", Nt.setAttribute("aria-label", "Release title");
  const ut = Tt("input");
  ut.maxLength = 80, ut.placeholder = "Artist name shown under the title", ut.setAttribute("aria-label", "Artist name");
  const Pt = Tt("input");
  Pt.inputMode = "numeric", Pt.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", Pt.setAttribute("aria-label", "Cover inscription number");
  const Zt = Tt("input");
  Zt.inputMode = "decimal", Zt.placeholder = "Price in STX, e.g. 2 (0 makes it free)", Zt.setAttribute("aria-label", "Price in STX");
  let mt = null;
  const j = (P, U, st = "") => {
    mt = (mt == null ? void 0 : mt.id) === P && mt.what === U ? null : { id: P, what: U }, (mt == null ? void 0 : mt.what) === "price" && (Zt.value = st), o = "", t.changed();
  };
  async function et(P, U) {
    if (s) return;
    const st = qC(Zt.value);
    if (st === null || !KC(st)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", t.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", t.changed();
    try {
      const J = { artist: P, release: U.id, price: st.toString(), issued: t.now() }, rt = await t.sign(P, XC(J));
      s = "Saving the price…", t.changed(), await t.json("/radio/release/price", Sl({ request: J, signature: rt })), o = st > 0n ? `Price set ✓ “${U.title}” now costs ${sa(st)} STX, paid straight to this wallet.` : `“${U.title}” is free again ✓`, mt = null, pt(P, !0);
    } catch (J) {
      o = J.message || "The price was not changed.";
    } finally {
      s = "", t.changed();
    }
  }
  const It = (P) => `${location.origin}${location.pathname}?release=${P}`;
  function ht(P) {
    T = { for: P, loading: !0 }, N = [], t.changed(), t.json("/radio/release/songs?wallet=" + encodeURIComponent(P)).then(
      (U) => {
        const st = Array.isArray(U == null ? void 0 : U.songs) ? U.songs.filter((J) => Number.isSafeInteger(J == null ? void 0 : J.id) && typeof J.title == "string") : null;
        T = st ? { for: P, songs: st, more: !!U.more } : { for: P, error: "Your songs could not be read right now." };
      },
      (U) => {
        T = { for: P, error: U.message || "Your songs could not be read right now." };
      }
    ).finally(t.changed);
  }
  function pt(P, U = !1) {
    !U && (it == null ? void 0 : it.for) === P && t.now() - it.at < 6e4 || (it = { for: P, list: (it == null ? void 0 : it.for) === P ? it.list : [], at: t.now() }, t.json("/radio/release/by?artist=" + encodeURIComponent(P)).then((st) => {
      Array.isArray(st == null ? void 0 : st.releases) && (it = { for: P, list: st.releases.filter(Bd), at: t.now() });
    }, () => {
    }).finally(t.changed));
  }
  async function xt(P) {
    if (!s) {
      s = "Checking your release…", o = "", t.changed();
      try {
        const U = Pt.value.trim().replace(/^#/, ""), st = z1({ title: Nt.value.trim(), subtitle: ut.value.trim(), tracks: [...N], cover: U ? Number(U) : null });
        s = "Sign in your wallet (nothing is spent)…", t.changed();
        const J = { artist: P, hash: V1(st), issued: t.now() }, rt = await t.sign(P, VC(J));
        s = "Releasing…", t.changed();
        const ce = await t.json("/radio/release/create", Sl({ definition: st, request: J, signature: rt }));
        o = `${ce.existing ? "Already released" : "Released"} ✓ “${ce.title}”. Its link is below.`, N = [], Nt.value = "", Pt.value = "", t.audition.stop(), pt(P, !0);
      } catch (U) {
        o = U.message || "Not released.";
      } finally {
        s = "", t.changed();
      }
    }
  }
  const jt = () => {
    queueMicrotask(() => t.audition.stop());
  }, _e = /* @__PURE__ */ new Set();
  function Ee(P) {
    const U = N.map((ke) => P.find((Rn) => Rn.id === ke)).filter((ke) => !!ke), st = Pt.value.trim().replace(/^#/, ""), J = /^\d{1,9}$/.test(st) ? Number(st) : null, rt = t.art.cover(J), ce = U[0] ? t.art.song(U[0].id, !0) : null, zt = Tt("div", "", "ppp-release-preview");
    zt.append(Tt("p", "How it will look", "ppp-featured__h"));
    const ie = Tt("p", "", "ppp-release-in__h"), Ue = Tt("b", Nt.value.trim() || "Untitled"), ee = Tt("span", `${ut.value.trim() || t.who(t.main())} · ${U.length} ${U.length === 1 ? "song" : "songs"}`);
    ie.append(Ue, ee);
    const Mt = Tt("div", "", "ppp-rel-top");
    Mt.append(vl(J ? rt : ce || "", "💿", "", "is-cover"), ie), zt.append(Mt, R(U.map((ke) => ({ id: ke.id, title: ke.title })), rt));
    const nn = U.filter((ke) => t.art.song(ke.id, !0) === null).length, on = [];
    J && !rt && on.push(`Looking for an image in #${J}… If none appears, that inscription is not a picture.`), nn && on.push(`Finding artwork for ${nn} ${nn === 1 ? "song" : "songs"}…`), !nn && U.some((ke) => t.art.song(ke.id, !1) === "") && on.push(`A numbered square is a song with no artwork of its own${rt ? ": it shows the cover, dimmed" : ""}.`);
    for (const ke of on) zt.append(Tt("p", ke, "ppp-mute"));
    return Nt.oninput = () => {
      Ue.textContent = Nt.value.trim() || "Untitled";
    }, ut.oninput = () => {
      ee.textContent = `${ut.value.trim() || t.who(t.main())} · ${U.length} ${U.length === 1 ? "song" : "songs"}`;
    }, Pt.onchange = () => t.changed(), zt;
  }
  function dt() {
    var st;
    const P = t.main();
    if (!e || !P)
      return T && (T = null, N = [], jt()), null;
    const U = [Tt("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (T && T.for !== P && (T = null, N = [], _e.clear(), jt()), !T) U.push(Pn("Show the songs in my wallet", () => ht(P), "primary"));
    else if (T.loading) U.push(Tt("p", "Reading your wallet…", "ppp-cyan"));
    else if (T.error) U.push(Tt("p", T.error, "ppp-warn"), Pn("Try again", () => ht(P)));
    else if (!T.songs.length) U.push(Tt("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      U.push(Tt("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const J = Tt("div", "", "ppp-release-songs");
      for (const zt of T.songs) {
        const ie = N.indexOf(zt.id), Ue = Tt("div", "", "ppp-release-song" + (ie >= 0 ? " is-on" : "")), ee = t.audition.state(zt.id);
        ee !== "idle" && _e.add(zt.id);
        const Mt = Pn(ee === "playing" ? "❚❚" : ee === "loading" ? "…" : "▶", () => t.audition.toggle(zt.id), "ppp-release-hear" + (ee === "playing" ? " is-on" : ""));
        Mt.setAttribute("aria-label", ee === "playing" ? `Stop ${zt.title}` : `Listen to ${zt.title}`), Mt.title = ee === "error" ? "This song could not be played just now" : ee === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const nn = t.art.song(zt.id, ie >= 0 || _e.has(zt.id)), on = Pn("", () => {
          N = ie >= 0 ? N.filter((ke) => ke !== zt.id) : [...N, zt.id], t.changed();
        }, "ppp-release-pick");
        on.setAttribute("aria-pressed", String(ie >= 0)), on.append(Tt("i", ie >= 0 ? String(ie + 1) : "+"), Tt("b", zt.title), Tt("span", ee === "error" ? "could not play" : `${zt.artist ? zt.artist + " · " : ""}#${zt.id}`, ee === "error" ? "ppp-warn" : "")), Ue.append(Mt, vl(nn || "", nn === "" ? "♪" : "", ""), on), J.append(Ue);
      }
      U.push(J), T.more && U.push(Tt("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !ut.value && N.length && (ut.value = ((st = T.songs.find((zt) => zt.id === N[0])) == null ? void 0 : st.artist) || "");
      const rt = N.length === 0 ? "release" : N.length === 1 ? "single" : N.length <= 6 ? "EP" : "album", ce = Pn(N.length ? `Sign and release this ${rt} · ${N.length} ${N.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void xt(P), "primary");
      ce.disabled = !N.length || !!s, U.push(Nt, ut, Pt), N.length && U.push(Ee(T.songs)), U.push(ce);
    }
    if (s && U.push(Tt("p", s, "ppp-cyan")), o && !a && U.push(Tt("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), pt(P), (it == null ? void 0 : it.for) === P && it.list.length) {
      U.push(Tt("p", "Your releases", "ppp-featured__h"));
      for (const J of it.list) {
        const rt = Tt("div", "", "ppp-release-row"), ce = Tt("span", "", "ppp-release-row__t"), zt = BigInt(/^\d{1,12}$/.test(J.price ?? "") ? J.price : "0"), ie = zt > 0n ? ` · ${sa(zt)} STX · ${(J.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (ce.append(Tt("b", J.title), Tt("span", `${Ty(J)} · added by ${J.added.toLocaleString()} ${J.added === 1 ? "player" : "players"}${ie}`)), rt.append(ce, Br("release-link:" + J.id, "Copy link", () => It(J.id), "tiny", t.changed)), n.sales) {
          const ee = Pn("Price", () => j(J.id, "price", zt > 0n ? sa(zt) : ""), "tiny");
          ee.setAttribute("aria-expanded", String((mt == null ? void 0 : mt.id) === J.id && mt.what === "price")), rt.append(ee);
        }
        if (n.copies && t.copies) {
          const ee = Pn("Send copies", () => j(J.id, "copies"), "tiny");
          ee.setAttribute("aria-expanded", String((mt == null ? void 0 : mt.id) === J.id && mt.what === "copies")), rt.append(ee);
        }
        if (U.push(rt), (mt == null ? void 0 : mt.id) !== J.id) continue;
        const Ue = Tt("div", "", "ppp-release-way");
        if (mt.what === "price" && n.sales) {
          const ee = Pn("Sign this price", () => void et(P, J), "primary");
          ee.disabled = !!s, Ue.append(
            Tt("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            Zt,
            ee
          );
        } else mt.what === "copies" && n.copies && t.copies && Ue.append(...t.copies(P, { id: J.id, title: J.title }));
        Ue.childNodes.length && U.push(Ue);
      }
    }
    return U;
  }
  const Qt = () => e === !0 && (!!(a != null && a.view) && !a.dismissed || !!(T != null && T.songs) && !!t.main()), Ne = () => e ? O() : [];
  return { sync: C, albums: G, banner: at, manage: _t, fold: dt, wantsArt: Qt, enabled: () => e === !0, all: Ne, isArchived: (P) => m().has(P) || Ne().some((U) => U.id === P && U.hidden), putAway: (P, U) => k(U ? "hide" : "show", P), removeAlbum: (P) => k("remove", P), note: () => o, busy: () => S };
}
const _d = "xtrata.radio.replace.v1", qn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.textContent = e), n && (r.className = n), r;
}, Fs = (t, e, n = "") => {
  const r = qn("button", t, n);
  return r.type = "button", r.onclick = e, r;
}, By = (t) => (Number(t) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function WC(t) {
  let n = (() => {
    try {
      const S = JSON.parse(t.store.get(_d) || "null");
      return S && typeof S.old == "string" ? S : null;
    } catch {
      return null;
    }
  })();
  const r = (S) => {
    n = S, t.store.set(_d, S ? JSON.stringify(S) : null), t.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function c(S) {
    o || (s == null ? void 0 : s.for) === S && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, t.json("/radio/gift/shelf?root=" + encodeURIComponent(S) + "&limit=1").then(
      (b) => {
        s = { for: S, n: Number.isSafeInteger(b == null ? void 0 : b.total) ? b.total : null, at: Date.now() };
      },
      () => {
        s = { for: S, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, t.changed();
    }));
  }
  const d = () => !!n, h = () => !!(n != null && n.removed);
  function u(S) {
    S.listening && (i = "", r({ old: S.listening }));
  }
  const w = () => {
    i = "", r(null);
  };
  function m(S) {
    var _;
    if (!n) return null;
    n.removed && S.listening === n.old && (n = { old: n.old }, t.store.set(_d, JSON.stringify(n)));
    const b = [], $ = (X, W) => b.push(qn("p", `Replacing your old player · step ${X} of 3 · ${W}`, "ppp-cyan")), H = () => Fs("Stop · keep my old player", w, "quiet");
    if (S.listening && S.listening !== n.old) {
      if (!n.removed)
        return w(), null;
      b.push(qn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), S.phrase && !S.backedUp ? b.push(qn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Fs("Back up my player · 24 words", t.backup, "primary")) : S.backedUp && b.push(qn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const X = S.passkeyName ? `the one called “${S.passkeyName}”` : "the newest one";
      return b.push(qn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${X}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), b.push(Fs("Done", w, "quiet")), b;
    }
    if (!S.listening || n.removed)
      return n.removed ? ($(3, "claim your new player"), b.push(qn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), b.push(Fs("Hide this", w, "quiet")), b) : null;
    if (c(n.old), S.step === "locked" || S.step === "intro")
      return $(1, "empty it"), b.push(qn("p", "Unlock your old player so it can be emptied."), Fs("Unlock my old player", t.unlock, "primary"), H()), b;
    const O = t.keepBoth(S), k = (X) => ($(1, "empty it"), b.push(qn("p", X, "ppp-warn")), O && b.push(Fs("Keep both players instead", () => {
      w(), O();
    }, "primary")), b.push(H()), b);
    if (S.slot !== 0) return k("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return $(1, "empty it"), b.push(qn("p", "Checking what this player has…", "ppp-mute"), H()), b;
    if (s.n === null) return k("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return k(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((_ = S.award) == null ? void 0 : _.state) === "claimed" && S.award.holds !== !1) return k("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (S.depositPending || S.entries.some((X) => ["prepared", "signed", "unknown", "pending"].includes(String(X.status))))
      return $(1, "empty it"), b.push(qn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), H()), b;
    if (S.balance === void 0)
      return $(1, "empty it"), b.push(qn("p", "Checking what it holds…", "ppp-mute"), H()), b;
    if (S.balance > t.dust(S))
      return $(1, "empty it"), b.push(qn("p", `It holds ${By(S.balance)} STX. Send it back${S.returnTo ? ` to ${t.who(S.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), S.returnTo || S.gift ? b.push(Fs("Send everything back", t.returnAll, "primary")) : b.push(qn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Fs("Connect Stacks wallet", cp, "primary")), b.push(H()), b;
    $(2, "remove it from this device"), b.push(qn("p", S.balance > 0n ? `Empty ✓ (the ${By(S.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), b.push(qn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const L = Fs(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", t.changed(), t.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (X) => {
        i = /cancel/i.test((X == null ? void 0 : X.message) || "") ? "" : (X == null ? void 0 : X.message) || "It was not removed.";
      }).finally(() => {
        a = !1, t.changed();
      }));
    }, "primary");
    return L.disabled = a || !!S.busy, b.push(L, H()), i && b.push(qn("p", i, "ppp-warn")), b;
  }
  return { active: d, claiming: h, start: u, stop: w, lines: m };
}
const _y = (t) => {
  if (t.step === "off" || t.step === "elsewhere" || t.step === "not-invited" || t.step === "unsupported") return;
  const e = t.root ?? t.listening;
  return e && /^S[PM][0-9A-Z]{20,60}$/.test(e) ? e : void 0;
}, ZC = (t) => t.length > 12 ? `${t.slice(0, 6)}…${t.slice(-4)}` : t, JC = (t, e = 16) => {
  const n = [...t];
  if (n.length <= e) return t;
  const r = Math.min(7, Math.max(4, Math.floor((e - 1) / 2)));
  return n.slice(0, e - 1 - r).join("") + "…" + n.slice(-r).join("");
}, My = { cd: "CD", vinyl: "Vinyl" }, Md = 1e4, Nd = { description: 1e3, credits: 1e3, genre: 40 }, bt = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Hn = (t, e, n, r) => {
  const s = bt("button", t, e);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, QC = 5 * 6e4, Pd = (t) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(t) }), tT = (t) => t <= 1 ? "Single" : t <= 5 ? "EP" : "Album", Ny = { single: "Single", ep: "EP", album: "Album" }, ac = (t) => {
  if (!/^\d{1,18}$/.test(t)) return "Price unavailable";
  const e = BigInt(t);
  if (e === 0n) return "Free";
  const n = e / 1000000n, r = (e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Hd = (t) => {
  const e = t.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(e);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= Y1 && r <= W1 ? r.toString() : null;
}, eT = (t) => t === "0" ? "" : ac(t).replace(/ STX$/, ""), ri = (t, e, n = e + "s") => `${t.toLocaleString()} ${t === 1 ? e : n}`, nT = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Ud = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale" });
function rT(t, e) {
  let n, r = null, s = null, o = null, i = !1, a = !1, c = !1, d = !1, h = null, u = -1 / 0, w = !1, m, S = "closed", b = Ud(), $ = null, H = "", O = "", k = "", L = null, _ = 0, X = "";
  Ic(() => {
    r != null && r.length && (_++, Zt());
  });
  const W = () => {
    _++, Zt();
  }, Q = (j) => {
    j !== m && (m = j, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: j } })));
  };
  async function q(j) {
    var xt, jt, _e, Ee;
    if (w) return;
    w = !0;
    const [et, It, ht, pt] = await Promise.allSettled([
      e.json(`/radio/release/songs?wallet=${encodeURIComponent(j)}`),
      e.json(`/radio/release/by?artist=${encodeURIComponent(j)}`),
      h ? Promise.resolve(null) : e.json("/radio/counts?range=all&chainLikes=0"),
      S !== "closed" ? e.json(`/radio/release/images?wallet=${encodeURIComponent(j)}`) : Promise.resolve(null)
    ]);
    if (w = !1, j === n) {
      if (u = e.now(), et.status === "fulfilled" && Array.isArray((xt = et.value) == null ? void 0 : xt.songs) ? (r = et.value.songs.filter((dt) => Number.isSafeInteger(dt == null ? void 0 : dt.id) && typeof (dt == null ? void 0 : dt.title) == "string").map((dt) => ({ id: dt.id, title: dt.title, artist: typeof dt.artist == "string" ? dt.artist : "" })), i = !1) : i = !0, It.status === "fulfilled" && Array.isArray((jt = It.value) == null ? void 0 : jt.releases) ? (s = It.value.releases, a = !1) : a = !0, ht.status === "fulfilled" && ht.value) {
        const dt = /* @__PURE__ */ new Map();
        for (const Qt of Array.isArray((_e = ht.value) == null ? void 0 : _e.tracks) ? ht.value.tracks : []) {
          const Ne = Number(Qt == null ? void 0 : Qt.id);
          Number.isSafeInteger(Ne) && dt.set(Ne, { plays: Number.isFinite(Qt == null ? void 0 : Qt.paid_plays) ? Qt.paid_plays : null, likes: Number.isFinite(Qt == null ? void 0 : Qt.onchain_likes) ? Qt.onchain_likes : null });
        }
        h = dt, c = !1;
      } else ht.status === "rejected" && (c = !0);
      pt.status === "fulfilled" && pt.value ? Array.isArray((Ee = pt.value) == null ? void 0 : Ee.images) ? (o = pt.value.images.filter((dt) => Number.isSafeInteger(dt)), d = !1) : d = !0 : pt.status === "rejected" && (d = !0), _++, e.changed();
    }
  }
  const p = () => {
    u = -1 / 0, e.changed();
  }, A = (j) => /Cancelled in the listening wallet|cancel/i.test((j == null ? void 0 : j.message) ?? "");
  async function M(j, et) {
    var It;
    if (!H) {
      if (!e.signEdition) {
        k = "Signing is not available here.", W();
        return;
      }
      H = j, k = "", O = "", W();
      try {
        return await et();
      } catch (ht) {
        k = A(ht) ? "Not signed. Nothing changed." : (ht == null ? void 0 : ht.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        H = "", (It = e.show) == null || It.call(e, "masters"), W();
      }
    }
  }
  function C() {
    const j = b, et = Number(j.size), It = j.free ? "0" : Hd(j.price), ht = (xt) => (k = xt, W(), null);
    if (!j.tracks.length) return ht("Choose at least one song.");
    if (!j.title.trim()) return ht("Give it a title.");
    if (j.cover === null) return ht("Choose a cover.");
    if (!Number.isSafeInteger(et) || et < 1 || et > Md) return ht(`Copies: 1 to ${Md.toLocaleString()}.`);
    if (It === null) return ht("A price is free, or 0.1 to 1,000 STX.");
    const pt = Object.fromEntries(["genre", "description", "credits"].map((xt) => [xt, j[xt].trim()]).filter(([, xt]) => xt));
    return {
      draft: { artist: n, title: j.title.trim(), format: j.format, tracks: j.tracks, cover: j.cover, explicit: [], size: et, notes: pt },
      terms: { price: It, status: j.start, inShop: j.inShop }
    };
  }
  async function G() {
    const j = C();
    if (!(!j || H)) {
      H = "Checking your edition…", k = "", W();
      try {
        $ = await e.json("/radio/release/edition/prepare", Pd({ draft: j.draft })), S = "review";
      } catch (et) {
        k = (et == null ? void 0 : et.message) || "Your edition could not be checked just now.";
      } finally {
        H = "", W();
      }
    }
  }
  async function R() {
    var ht;
    const j = C();
    if (!j || !$) return;
    const et = $.content, It = await M("Waiting for your player…", async () => {
      var xt;
      (xt = e.show) == null || xt.call(e, "you");
      const pt = await e.signEdition("create", et, j.terms);
      return H = "Saving your edition…", W(), e.json("/radio/release/edition/create", Pd({ content: pt.content, signature: pt.signature, terms: pt.terms, termsSignature: pt.termsSignature }));
    });
    if (!It) {
      k && /changed since|would now be/.test(k) && (S = "form");
      return;
    }
    O = `Made ✓ ${((ht = It == null ? void 0 : It.edition) == null ? void 0 : ht.label) ?? $.name}. ${j.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, S = "closed", b = Ud(), $ = null, p();
  }
  async function at(j, et) {
    var jt, _e;
    const It = j.edition, ht = { price: It.terms.price, status: It.terms.status, inShop: It.terms.inShop, ...et }, pt = await M("Waiting for your player…", async () => {
      var dt;
      (dt = e.show) == null || dt.call(e, "you");
      const Ee = await e.signEdition("terms", It.content, ht);
      return H = "Saving…", W(), e.json("/radio/release/edition/terms", Pd({ request: Ee.terms, signature: Ee.termsSignature }));
    });
    if (!pt) return;
    L = null;
    const xt = ((_e = (jt = pt == null ? void 0 : pt.edition) == null ? void 0 : jt.terms) == null ? void 0 : _e.status) ?? ht.status;
    O = xt === "ended" ? `${It.label} has ended. No more copies will be sold.` : `Saved ✓ ${It.label}: ${ac(ht.price)}, ${xt === "on-sale" ? "on sale" : "paused"}${ht.inShop ? ", in the shop" : ""}.`, p();
  }
  function wt(j) {
    const et = bt("span", "mst-art"), It = j ? Ro(String(j)) : "";
    if (It) {
      const ht = document.createElement("img");
      ht.src = It, ht.alt = "", ht.decoding = "async", et.append(ht);
    }
    return et;
  }
  function _t(j) {
    const et = bt("li", "mst-song"), It = Hn("mst-play", "", () => e.play(j.id));
    It.setAttribute("aria-label", `Play ${j.title}`);
    const ht = bt("span", "mst-txt");
    ht.append(bt("b", "", j.title), bt("small", "", [j.artist, `#${j.id}`].filter(Boolean).join(" · ")));
    const pt = h == null ? void 0 : h.get(j.id), xt = bt("span", "mst-stats");
    return h && pt ? (xt.append(bt("span", "", pt.plays === null ? "▶ –" : `▶ ${pt.plays.toLocaleString()}`), bt("span", "", pt.likes === null ? "♥ –" : `♥ ${pt.likes.toLocaleString()}`)), xt.title = `${pt.plays === null ? "Paid plays unavailable" : ri(pt.plays, "paid play")} · ${pt.likes === null ? "likes unavailable" : ri(pt.likes, "like")}`) : (c || h) && xt.append(bt("span", "mst-mute", "Plays unavailable")), It.append(wt(j.id), ht, xt), et.append(It), et;
  }
  function T(j) {
    var xt;
    const et = bt("li", "mst-rel"), It = bt("span", "mst-txt"), ht = j.tracks.length;
    It.append(bt("b", "", j.title), bt("small", "", `${tT(ht)} · ${ri(ht, "song")}`));
    const pt = bt("span", "mst-facts");
    return pt.append(bt("span", "mst-price", ac(j.price))), j.price !== "0" && pt.append(bt("span", "", `${ri(j.sold, "sold", "sold")}`)), pt.append(bt("span", "", `In ${ri(j.added, "player")}`)), et.append(wt(j.cover ?? ((xt = j.tracks[0]) == null ? void 0 : xt.id)), It, pt), et;
  }
  function N(j) {
    const et = j.edition, It = et.content, ht = et.terms, pt = bt("li", "mst-ed");
    pt.dataset.ed = j.id;
    const xt = bt("div", "mst-rel"), jt = bt("span", "mst-txt");
    jt.append(bt("b", "", It.title), bt("small", "", `${et.name} · ${My[It.format]} · ${Ny[It.kind]} · ${ri(It.tracks.length, "song")}`));
    const _e = bt("span", "mst-facts");
    _e.append(bt("span", "mst-price", ac(ht.price)), bt("span", "", `${et.sold.toLocaleString()} of ${It.size.toLocaleString()} sold`));
    const Ee = ht.status === "ended" ? nT[ht.endedReason ?? "artist"] : ht.status === "on-sale" ? ht.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (_e.append(bt("span", `mst-state mst-${ht.status}`, Ee)), xt.append(wt(It.cover), jt, _e), pt.append(xt), ht.status === "ended") return pt;
    const dt = bt("div", "mst-acts"), Qt = !!H;
    if ((L == null ? void 0 : L.id) === j.id && L.step === "price") {
      const Ne = bt("label", "mst-inline"), qe = bt("input", "mst-in");
      qe.inputMode = "decimal", qe.value = L.price, qe.dataset.k = `price-${j.id}`, qe.placeholder = "0 = free", qe.setAttribute("aria-label", "New price in STX (0 for free)"), qe.oninput = () => {
        L && (L.price = qe.value);
      }, Ne.append(qe, bt("span", "mst-unit", "STX")), dt.append(Ne, Hn("mst-go", "Sign new price", () => {
        const sn = (L == null ? void 0 : L.price.trim()) ?? "", Ce = sn === "" || sn === "0" ? "0" : Hd(sn);
        if (Ce === null) {
          k = "A price is free (0), or 0.1 to 1,000 STX.", W();
          return;
        }
        at(j, { price: Ce });
      }, `save-${j.id}`), Hn("mst-ghost", "Keep it", () => {
        L = null, W();
      }));
    } else (L == null ? void 0 : L.id) === j.id && L.step === "end" ? dt.append(
      bt("span", "mst-warn", `End it for good? The ${et.remaining.toLocaleString()} unsold ${et.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      Hn("mst-danger", "End for good", () => void at(j, { status: "ended" })),
      Hn("mst-ghost", "Keep it", () => {
        L = null, W();
      })
    ) : dt.append(
      Hn("mst-ghost", "Change price", () => {
        L = { id: j.id, step: "price", price: eT(ht.price) || "0" }, k = "", W();
      }, `price-open-${j.id}`),
      Hn("mst-ghost", ht.status === "on-sale" ? "Pause" : "Put on sale", () => void at(j, { status: ht.status === "on-sale" ? "paused" : "on-sale" })),
      Hn("mst-ghost", ht.inShop ? "Take out of shop" : "Put in shop", () => void at(j, { inShop: !ht.inShop })),
      Hn("mst-ghost mst-end", "End…", () => {
        L = { id: j.id, step: "end", price: "" }, k = "", W();
      })
    );
    for (const Ne of dt.querySelectorAll("button")) Ne.disabled = Qt;
    return pt.append(dt), pt;
  }
  function it(j, et, It) {
    const ht = bt("div", "mst-f"), pt = bt("span", "mst-fl", j);
    return ht.append(pt, It), et && ht.append(bt("small", "mst-hint", et)), ht;
  }
  function Nt(j, et, It = "", ht = !1) {
    const pt = bt(ht ? "textarea" : "input", "mst-in");
    return pt.maxLength = et, pt.value = String(b[j]), pt.placeholder = It, pt.dataset.k = `d-${j}`, pt.oninput = () => {
      b[j] = pt.value;
    }, pt;
  }
  function ut(j, et) {
    const It = bt("div", "mst-seg");
    It.setAttribute("role", "radiogroup");
    for (const [ht, pt] of et) {
      const xt = Hn("mst-segb", pt, () => {
        b[j] = ht, W();
      }, `d-${j}-${ht}`);
      xt.setAttribute("role", "radio"), xt.setAttribute("aria-checked", String(b[j] === ht)), It.append(xt);
    }
    return It;
  }
  function Pt() {
    var Ce;
    const j = bt("section", "mst-make");
    if (j.setAttribute("aria-label", "Make an edition"), S === "review" && $) {
      const P = $.content, U = b, st = U.free ? "Free" : ac(Hd(U.price) ?? "x");
      j.append(bt("h4", "mst-mh", "Check your edition"));
      const J = bt("div", "mst-rel"), rt = bt("span", "mst-txt");
      rt.append(bt("b", "", P.title), bt("small", "", `${$.name} · ${My[P.format]} · ${Ny[P.kind]}`)), J.append(wt(P.cover), rt);
      const ce = bt("ol", "mst-tl");
      for (const Ue of P.tracks) ce.append(bt("li", "", ((Ce = r == null ? void 0 : r.find((ee) => ee.id === Ue)) == null ? void 0 : Ce.title) ?? `#${Ue}`));
      const zt = bt("ul", "mst-sum");
      for (const Ue of [
        `${P.size.toLocaleString()} ${P.size === 1 ? "copy" : "copies"}, numbered 1 to ${P.size.toLocaleString()}. One per player.`,
        `${st}${st === "Free" ? "" : " each, paid straight to this player"}. ${U.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${U.inShop ? ", in the Xtrata record shop" : ""}.`,
        P.art.length ? `Includes ${ri(P.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) zt.append(bt("li", "", Ue));
      j.append(J, ce, zt, bt("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const ie = bt("div", "mst-acts");
      return ie.append(Hn("mst-go", "Sign in my player", () => void R(), "sign"), Hn("mst-ghost", "Back", () => {
        S = "form", $ = null, k = "", W();
      })), j.append(ie), j;
    }
    j.append(bt("h4", "mst-mh", "New edition"));
    const et = bt("ol", "mst-pick");
    for (const P of r ?? []) {
      const U = b.tracks.indexOf(P.id), st = Hn(`mst-pk${U >= 0 ? " on" : ""}`, "", () => {
        b.tracks = U >= 0 ? b.tracks.filter((rt) => rt !== P.id) : [...b.tracks, P.id], b.cover !== null && !b.tracks.includes(b.cover) && !(o ?? []).includes(b.cover) && (b.cover = null), b.cover === null && b.tracks.length && !(o ?? []).length && (b.cover = b.tracks[0]), k = "", W();
      }, `pick-${P.id}`);
      st.setAttribute("aria-pressed", String(U >= 0)), st.append(bt("span", "mst-no", U >= 0 ? String(U + 1) : "+"), wt(P.id), bt("span", "mst-pkt", P.title));
      const J = bt("li");
      J.append(st), et.append(J);
    }
    j.append(it("Songs", "Tap them in the order they play. Tap again to take one out.", et)), j.append(it("Title", "", Nt("title", 60, "Name of the release"))), j.append(it("Format", "CD and vinyl are separate editions, each numbered on its own.", ut("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const It = bt("div", "mst-covers"), ht = [.../* @__PURE__ */ new Set([...b.tracks, ...o ?? []])];
    for (const P of ht) {
      const U = Hn(`mst-cv${b.cover === P ? " on" : ""}`, "", () => {
        b.cover = P, k = "", W();
      }, `cover-${P}`);
      U.setAttribute("aria-pressed", String(b.cover === P)), U.setAttribute("aria-label", b.tracks.includes(P) ? `Cover: the artwork of song #${P}` : `Cover: image #${P}`), U.append(wt(P), bt("small", "", `#${P}`)), It.append(U);
    }
    const pt = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : ht.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    j.append(it("Cover", pt, It));
    const xt = Nt("size", 5);
    xt.inputMode = "numeric", j.append(it("Copies", `1 to ${Md.toLocaleString()}. Each copy is numbered. Fixed for good.`, xt));
    const jt = bt("div", "mst-inline"), _e = bt("label", "mst-check"), Ee = bt("input");
    if (Ee.type = "checkbox", Ee.checked = b.free, Ee.dataset.k = "d-free", Ee.onchange = () => {
      b.free = Ee.checked, W();
    }, _e.append(Ee, document.createTextNode(" Free")), !b.free) {
      const P = Nt("price", 12, "1");
      P.inputMode = "decimal", jt.append(P, bt("span", "mst-unit", "STX"));
    }
    jt.append(_e), j.append(it("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", jt));
    const dt = bt("details", "mst-more");
    dt.dataset.k = "d-more", dt.append(
      bt("summary", "", "Notes (optional)"),
      it("Genre", "", Nt("genre", Nd.genre, "e.g. Chiptune")),
      it("About it", "", Nt("description", Nd.description, "A few words for the shop", !0)),
      it("Credits", "", Nt("credits", Nd.credits, "Who made it", !0))
    ), (b.genre || b.description || b.credits) && (dt.open = !0), j.append(dt);
    const Qt = bt("label", "mst-check"), Ne = bt("input");
    Ne.type = "checkbox", Ne.checked = b.inShop, Ne.dataset.k = "d-shop", Ne.onchange = () => {
      b.inShop = Ne.checked;
    }, Qt.append(Ne, document.createTextNode(" List it in the Xtrata record shop")), j.append(it("Start", "", ut("start", [["on-sale", "On sale"], ["paused", "Paused"]])), Qt);
    const qe = bt("div", "mst-acts"), sn = Hn("mst-go", "Check edition", () => void G(), "check");
    return sn.disabled = !!H, qe.append(sn, Hn("mst-ghost", "Cancel", () => {
      S = "closed", k = "", W();
    })), j.append(qe), j;
  }
  function Zt() {
    var Ee;
    const j = JSON.stringify([_, n, !!r, i, a]);
    if (j === X && t.childElementCount) return;
    X = j;
    const et = document.activeElement, It = et && t.contains(et) ? et.dataset.k : void 0, ht = et instanceof HTMLInputElement || et instanceof HTMLTextAreaElement ? [et.selectionStart, et.selectionEnd] : null, pt = (Ee = t.querySelector('[data-k="d-more"]')) == null ? void 0 : Ee.open, xt = [];
    if (xt.push(bt("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const dt = bt("p", "mst-warn", "Your masters could not be read just now. ");
      dt.append(Hn("mst-again", "Try again", p)), xt.push(dt);
    } else if (r) {
      const dt = bt("ol", "mst-songs");
      for (const Qt of r) dt.append(_t(Qt));
      xt.push(bt("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), dt);
    }
    if (xt.push(bt("h3", "mst-h", "Your editions")), H && xt.push(bt("p", "mst-work", H)), k && xt.push(bt("p", "mst-warn", k)), O && !H && xt.push(bt("p", "mst-ok", O)), S !== "closed" && (r != null && r.length)) xt.push(Pt());
    else if (r != null && r.length) {
      const dt = Hn("mst-go mst-new", "Make an edition", () => {
        S = "form", O = "", k = "", (o === null || d) && e.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((Qt) => {
          o = Array.isArray(Qt == null ? void 0 : Qt.images) ? Qt.images : [], d = !Array.isArray(Qt == null ? void 0 : Qt.images);
        }, () => {
          d = !0;
        }).finally(W), W();
      }, "new");
      e.signEdition || (dt.disabled = !0), xt.push(dt);
    }
    const jt = (s ?? []).filter((dt) => dt.edition), _e = (s ?? []).filter((dt) => !dt.edition);
    if (a && !s) xt.push(bt("p", "mst-warn", "Your editions could not be read just now."));
    else if (jt.length) {
      const dt = bt("ol", "mst-eds");
      for (const Qt of jt) dt.append(N(Qt));
      xt.push(dt);
    } else s && S === "closed" && xt.push(bt("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (_e.length) {
      const dt = bt("ol", "mst-rels");
      for (const Qt of _e) dt.append(T(Qt));
      xt.push(bt("h3", "mst-h", "Earlier releases"), dt);
    }
    if (t.replaceChildren(...xt), pt) {
      const dt = t.querySelector('[data-k="d-more"]');
      dt && (dt.open = !0);
    }
    if (It) {
      const dt = t.querySelector(`[data-k="${CSS.escape(It)}"]`);
      if (dt == null || dt.focus(), ht && (dt instanceof HTMLInputElement || dt instanceof HTMLTextAreaElement))
        try {
          dt.setSelectionRange(ht[0], ht[1]);
        } catch {
        }
    }
  }
  function mt(j) {
    if (j !== n && (n = j, r = null, s = null, o = null, i = a = d = !1, u = -1 / 0, S = "closed", b = Ud(), $ = null, L = null, O = k = "", _++, t.replaceChildren()), !j) {
      Q(!1);
      return;
    }
    !w && !H && e.now() - u > QC && q(j), Q(!!(r != null && r.length)), r != null && r.length && Zt();
  }
  return { render: mt };
}
const Ut = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Xn = (t, e, n, r) => {
  const s = Ut("button", t, e);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, sT = (t) => [...t].reduce((e, n) => e * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Od = (t) => String(t).padStart(2, "0"), Py = (t) => t <= 1 ? 1 : t <= 4 ? 2 : t <= 9 ? 3 : Math.ceil(Math.sqrt(t));
function oT(t) {
  let e = [...t].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    e = e * 1103515245 + 12345 >>> 0, n.push(1 + (e >>> 16) % 4);
  return n;
}
const Hy = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
};
function iT(t) {
  const e = Ut("section", "rk");
  e.setAttribute("aria-label", "Your albums");
  let n = null, r = "front", s = "book", o = !1, i = "", a = !1;
  const c = (p, A, M) => (A ? p.style.backgroundImage = `url("${A.replace(/"/g, "%22")}")` : p.style.backgroundColor = `hsl(${sT(M)} 45% 32%)`, p), d = (p, A) => c(Ut("span", A), t.art(p), p.id);
  function h(p) {
    const A = Xn(`rk-sp${p.playing ? " is-on" : ""}${n === p.key ? " is-out" : ""}`, "", () => w(p.key), `${p.title}${p.by ? ", " + p.by : ""}${p.playing ? ", playing now" : ""}`);
    return A.append(d(p, "rk-sp-art"), Ut("span", "rk-sp-t", p.title), ...p.by ? [Ut("span", "rk-sp-b", p.by)] : []), A.setAttribute("aria-expanded", String(n === p.key)), A;
  }
  function u(p) {
    const A = Xn(`rk-lp${p.playing ? " is-on" : ""}${n === p.key ? " is-out" : ""}`, "", () => w(p.key), `${p.title}${p.by ? ", " + p.by : ""}, vinyl${p.playing ? ", playing now" : ""}`);
    return A.append(d(p, "rk-lp-art")), A.setAttribute("aria-expanded", String(n === p.key)), A;
  }
  function w(p) {
    if (n === p) {
      n = null, Q(!0);
      return;
    }
    n = p, r = "front", o = !1, a = !0, Q(!0), requestAnimationFrame(() => {
      var A;
      return (A = e.querySelector(".rk-out")) == null ? void 0 : A.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function m(p, A) {
    const M = Ut("div", `rk-rear ${A}`);
    M.append(Ut("b", "rk-rear-t", p.title), Ut("span", "rk-rear-b", [p.by, `${p.songs.length} ${p.songs.length === 1 ? "song" : "songs"}`, p.copy].filter(Boolean).join(" · ")));
    const C = Ut("ol", "rk-songs");
    p.songs.forEach((at, wt) => {
      const _t = Ut("li"), T = Xn("rk-song", "", () => t.play(p, at.id), `Play ${at.title}`);
      T.dataset.song = String(at.id), T.append(Ut("span", "rk-n", Od(wt + 1)), Ut("span", "rk-st", at.title), Ut("span", "rk-id", `#${at.id}`)), _t.append(T), C.append(_t);
    });
    const G = Ut("div", "rk-rear-f"), R = Ut("span", "rk-bars");
    R.setAttribute("aria-hidden", "true");
    for (const at of oT(p.id)) {
      const wt = Ut("i");
      wt.style.width = `${at}px`, R.append(wt);
    }
    return G.append(Ut("span", "rk-mark", p.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), R), M.append(C, G), M;
  }
  function S(p) {
    const A = Xn("rk-cdisc", "", () => t.play(p), `Play ${p.title}`), M = c(Ut("span", "rk-cdisc-face"), t.art(p), p.id);
    return M.append(Ut("b", "rk-cdisc-t", p.title), Ut("span", "rk-cdisc-b", p.by), Ut("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), Ut("span", "rk-hub")), A.append(M), A;
  }
  function b(p) {
    const A = Ut("div", "rk-book"), M = Ut("div", "rk-book-h");
    M.append(Ut("b", "", p.title), Ut("span", "", p.by));
    const C = Ut("div", "rk-tiles");
    return C.style.setProperty("--cols", String(Py(p.songs.length))), C.style.setProperty("--rows", String(Math.ceil(p.songs.length / Py(p.songs.length)))), p.songs.forEach((G, R) => {
      const at = Xn("rk-tile", "", () => t.play(p, G.id), `Play ${G.title}`);
      at.dataset.song = String(G.id);
      const wt = Ut("span", "rk-tile-art"), _t = t.songArt(G.id);
      _t ? c(wt, _t, p.id) : (c(wt, t.art(p), p.id), wt.append(Ut("span", "rk-tile-no", Od(R + 1)))), wt.append(Ut("span", "rk-tile-now", "▶ PLAYING")), at.append(wt, Ut("span", "rk-tile-t", `${Od(R + 1)} · ${G.title}`)), C.append(at);
    }), A.append(M, C), A;
  }
  function $(p) {
    const A = Ut("div", "rk-stage rk-cdstage"), M = Ut("div", "rk-case"), C = Ut("div", "rk-tray");
    C.append(S(p));
    const G = Ut("div", "rk-lid"), R = Ut("div", "rk-lid-out");
    R.append(d(p, "rk-front-art"), Ut("span", "rk-hinge")), p.copy && R.append(Ut("span", "rk-sticker", `${p.copy} · CD`)), R.addEventListener("click", () => k(p, "open"));
    const at = Ut("div", "rk-lid-in");
    return at.append(b(p)), G.append(R, at), M.append(C, G, m(p, "rk-cd-rear")), A.append(M), A;
  }
  function H(p) {
    const A = Ut("div", "rk-stage rk-lpstage"), M = Ut("div", "rk-lpwrap"), C = Xn("rk-rec", "", () => t.play(p), `Play ${p.title}`), G = Ut("span", "rk-rec-spin");
    G.append(c(Ut("span", "rk-rec-label"), t.art(p), p.id), Ut("span", "rk-rec-hole")), C.append(G);
    const R = Ut("div", "rk-jacket"), at = Ut("div", "rk-jk-front");
    return at.append(d(p, "rk-front-art")), p.copy && at.append(Ut("span", "rk-sticker", `${p.copy} · Vinyl`)), at.addEventListener("click", () => k(p, r === "out" ? "front" : "out")), R.append(at, m(p, "rk-jk-back")), M.append(C, R), A.append(M), A;
  }
  function O(p) {
    const A = Ut("div", "rk-acts"), M = p.format === "cd", C = [Xn("rk-play", p.playing ? "▶ Playing · go to it" : "▶ Play album", () => t.play(p))];
    p.playing && C.push(Xn("rk-btn", "Back to the radio", () => t.stop(p)));
    const G = Xn("rk-btn", r === "back" ? "Front" : "Turn over", () => k(p, r === "back" ? "front" : "back"));
    M ? C.push(Xn("rk-btn", r === "open" ? "Close case" : "Open case", () => k(p, r === "open" ? "front" : "open")), G) : C.push(Xn("rk-btn", r === "out" ? "Record back in" : "Take record out", () => k(p, r === "out" ? "front" : "out")), G);
    const R = Xn("rk-btn", "Put away", () => {
      n = null, t.archive(p, !0), Q(!0);
    });
    if (R.disabled = t.busy(), C.push(R), A.append(...C), M && r === "open") {
      const at = Ut("div", "rk-parts");
      at.setAttribute("role", "group"), at.setAttribute("aria-label", "What to look at");
      const wt = [["book", "Booklet"], ["disc", "Disc"], ...Hy() ? [["both", "Both"]] : []];
      for (const [_t, T] of wt) {
        const N = Xn("rk-part", T, () => {
          s = _t, L(p);
        });
        N.setAttribute("aria-pressed", String(s === _t)), at.append(N);
      }
      return [at, A];
    }
    return [A];
  }
  function k(p, A) {
    A === "open" && r !== "open" && (s = Hy() ? "both" : "book"), r = A, L(p);
  }
  function L(p) {
    const A = e.querySelector(".rk-out");
    A && (A.dataset.view = r, A.dataset.part = s, A.querySelectorAll(".rk-parts, .rk-acts").forEach((M) => M.remove()), A.append(...O(p)), X());
  }
  function _(p) {
    const A = Ut("div", `rk-out rk-${p.format}${a ? " is-enter" : ""}`);
    return a = !1, A.dataset.view = r, A.dataset.part = s, A.append(p.format === "cd" ? $(p) : H(p), ...O(p), Xn("rk-close", "✕", () => {
      n = null, Q(!0);
    }, "Put it back on the rack")), A;
  }
  function X() {
    const p = t.now(), A = n ? t.albums().find((C) => C.key === n) : void 0, M = !!(A != null && A.playing) && p.playing;
    e.querySelectorAll("[data-song]").forEach((C) => C.classList.toggle("is-now", !!(A != null && A.playing) && Number(C.dataset.song) === p.id)), e.querySelectorAll(".rk-cdisc, .rk-rec").forEach((C) => C.classList.toggle("is-spin", M));
  }
  function W(p) {
    const A = Ut("div", "rk-arc");
    if (!p.length)
      return A.append(Ut("p", "rk-mute", "Nothing put away.")), A;
    for (const M of p) {
      const C = Ut("div", "rk-arc-row"), G = Ut("span", "rk-arc-t");
      G.append(Ut("b", "", M.title), Ut("small", "", [M.by, M.format === "vinyl" ? "Vinyl" : "", M.copy].filter(Boolean).join(" · "))), C.append(d(M, "rk-arc-art"), G, Xn("rk-btn", "Back on the rack", () => t.archive(M, !1))), M.removable && C.append(Xn("rk-btn rk-rm", "Remove", () => t.remove(M), `Remove ${M.title} from your player`));
      for (const R of C.querySelectorAll("button")) R.disabled = t.busy();
      A.append(C);
    }
    return A.append(Ut("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), A;
  }
  function Q(p = !1) {
    const A = t.albums(), M = n ? A.find((ut) => ut.key === n) : void 0, C = JSON.stringify([A.map((ut) => [ut.key, ut.archived, ut.playing, ut.copy, !!t.art(ut)]), n, M == null ? void 0 : M.songs.map((ut) => !!t.songArt(ut.id)), o, t.note(), t.busy()]);
    if (!p && C === i) {
      X();
      return;
    }
    i = C;
    const G = A.filter((ut) => !ut.archived), R = A.filter((ut) => ut.archived);
    n && !G.some((ut) => ut.key === n) && (n = null);
    const at = [], wt = Ut("div", "rk-head");
    if (wt.append(Ut("h3", "rk-h", "Your albums")), R.length || o) {
      const ut = Xn("rk-arc-btn", `Archived (${R.length})`, () => {
        o = !o, n = null, Q(!0);
      });
      ut.setAttribute("aria-expanded", String(o)), wt.append(ut);
    }
    at.push(wt);
    const _t = t.note();
    _t && at.push(Ut("p", "rk-warn", _t)), o && at.push(W(R));
    const T = G.filter((ut) => ut.format === "cd"), N = G.filter((ut) => ut.format === "vinyl");
    G.length || at.push(Ut("p", "rk-mute", R.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet."));
    const it = (ut, Pt, Zt, mt) => {
      if (!Pt.length) return;
      const j = Ut("div", `rk-shelf ${mt}`);
      j.setAttribute("role", "list"), j.setAttribute("aria-label", ut);
      for (const It of Pt) {
        const ht = Zt(It);
        ht.setAttribute("role", "listitem"), j.append(ht);
      }
      at.push(Ut("p", "rk-lab", `${ut} · ${Pt.length.toLocaleString()}`), j);
      const et = Pt.find((It) => It.key === n);
      et && at.push(_(et));
    };
    it("CDs", T, h, "rk-cds"), it("Vinyl", N, u, "rk-crate");
    const Nt = [...e.querySelectorAll(".rk-shelf")].map((ut) => ut.scrollLeft);
    e.replaceChildren(...at), [...e.querySelectorAll(".rk-shelf")].forEach((ut, Pt) => {
      Nt[Pt] && (ut.scrollLeft = Nt[Pt]);
    }), X();
  }
  function q() {
    return t.albums().length ? (Q(), e) : null;
  }
  return { render: q };
}
const aT = [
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
function cT(t) {
  for (const [e, n] of aT) if (n.test(t)) return e;
  return null;
}
const Z1 = (t) => /iP(hone|ad|od)/.test(t) || /Macintosh/.test(t) && /Mobile\//.test(t), J1 = (t) => /Android/.test(t);
function lT(t, e) {
  const n = new URL(t);
  return n.protocol !== "https:" ? null : Z1(e) ? "x-safari-" + n.href : J1(e) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const uT = (t) => Z1(t) ? "Safari" : J1(t) ? "Chrome" : "your browser", oa = "Xtrata Music player", dT = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function Uy(t, e = (n) => n) {
  var o, i, a;
  if (t.mainConnected ?? !!t.main) return [];
  if (t.step === "off" || t.step === "elsewhere") return [];
  if (t.gate && (t.gate.enabled === !1 || t.gate.here === !1)) return [];
  if (t.step === "unsupported")
    return ((o = t.gate) == null ? void 0 : o.passkeyOnly) || t.linked || ((i = t.others) == null ? void 0 : i.length) ? [{ action: null, label: oa, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([t.standIn, t.linked, ...t.others ?? []].filter((c) => !!c))];
  for (const c of s) {
    const d = t.standIn === c && dT.has(t.step);
    r.push({
      action: "linked",
      main: c,
      label: `${oa} · ${e(c)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${e(c)}.`
    });
  }
  if ((a = t.gate) != null && a.passkeyOnly && t.solo)
    switch (t.step) {
      case "intro":
        r.push({ action: "create", label: oa, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: oa, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: oa, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: oa, detail: "Open on this device." });
    }
  return r;
}
const Dd = "xtrata.radio.novice", Q1 = "xtrata.radio.novice.previewed.v1", Oy = 6 * 6e4;
function fT(t, e) {
  let n = null;
  try {
    const r = new URLSearchParams(t).get("novice");
    if (r === "1" || r === "preview")
      e.set(Dd, r), n = r;
    else {
      if (r === "0")
        return e.set(Dd, null), { on: !1, preview: !1 };
      n = e.get(Dd);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const hT = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Dy = (t) => hT.test(t ?? ""), pT = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, gT = {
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
}, yT = (t, e) => gT[t] ?? e;
function wT(t, e) {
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
const mT = "Make your player once, with Face ID or your fingerprint, and the music starts.", bT = "Checking your player…", Wf = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function t2(t) {
  try {
    const e = JSON.parse(t.get(Q1) || "[]");
    return Array.isArray(e) ? e.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function xT(t, e) {
  const n = t2(t).filter((r) => r !== e);
  n.push(e), t.set(Q1, JSON.stringify(n.slice(-50)));
}
function Fd(t, e) {
  switch (e.kind) {
    case "offer":
      return t.album === e.album && t.phase !== "idle" ? t : { ...Wf(), album: e.album, phase: e.already ? "done" : "open" };
    case "withdraw":
      return t.phase === "idle" ? t : Wf();
    case "now":
      return t.phase === "open" && e.playing && e.track ? { ...t, phase: "playing", track: e.track, since: e.at } : t.phase === "playing" && e.track && e.track !== t.track ? { ...t, phase: "done" } : t.phase === "playing" && e.at - t.since > Oy ? { ...t, phase: "done" } : t;
    case "listened":
      return t.phase !== "playing" ? t : t.heard >= 1 ? { ...t, phase: "done" } : { ...t, heard: t.heard + 1 };
    case "tick":
      return t.phase === "playing" && e.at - t.since > Oy ? { ...t, phase: "done" } : t;
  }
}
const kl = (t) => t.phase === "open" || t.phase === "playing";
function ST(t = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: t.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: t.sbtc === !0 }
  ];
}
const vT = [100, 250, 500, 1e3], kT = (t, e = is) => BigInt(t) * sr(e);
function AT(t, e = is, n = 0n) {
  const r = Vs - t - n;
  return r > 0n ? Number(r / sr(e)) : 0;
}
function ET(t, e = is, n = 0n) {
  const r = t === void 0 ? 0 : AT(t, e, n);
  return vT.map((s) => ({ plays: s, stx: kT(s, e), fits: t !== void 0 && s <= r }));
}
const $T = {
  microSTX: (t) => `${t / 1000000n}.${(t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (t) => `${t.toLocaleString("en-GB")} sats`,
  pence: (t) => `£${t / 100n}.${(t % 100n).toString().padStart(2, "0")}`
}, IT = (t) => $T[t.unit](t.amount), hn = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Ml = (t, e, n) => `${t.toLocaleString()} ${t === 1 ? e : n}`;
function LT(t) {
  if (!t || t.plays < 1) return "";
  const e = [`paid for ${Ml(t.plays, "play", "plays")}${t.artists > 0 ? ` to ${Ml(t.artists, "artist", "artists")}` : ""}`];
  return t.likes > 0 && e.push(`saved ${Ml(t.likes, "like", "likes")}`), `So far your player has ${e.join(" and ")}, all on the public record.`;
}
function CT(t) {
  let e = null, n = 0, r = "stx";
  const s = (i) => {
    var c;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const a = i.filter((d) => d.fits);
    n = ((c = a.find((d) => {
      var h;
      return d.plays === ((h = i[1]) == null ? void 0 : h.plays);
    }) ?? a.at(-1)) == null ? void 0 : c.plays) ?? 0;
  };
  function o() {
    var m;
    if (!e) return;
    const i = t.input();
    if (!i) {
      e.close();
      return;
    }
    const a = ET(i.balance, i.fee, i.incoming);
    s(a);
    const c = ST(i.switches);
    (m = c.find((S) => S.id === r)) != null && m.on || (r = "stx");
    const d = [], h = hn("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(hn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Ml(i.playsLeft, "play", "plays")} left.`));
    const u = LT(i.done);
    if (u && d.push(hn("p", "ppp-restock__done", u)), i.arriving)
      d.push(hn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(hn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((S) => S.fits))
      d.push(hn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const S = hn("div", "ppp-restock__packs");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How many plays");
      for (const H of a) {
        const O = hn("button", "ppp-restock__pack" + (H.plays === n ? " is-on" : ""));
        O.type = "button", O.disabled = !H.fits, O.setAttribute("aria-pressed", String(H.plays === n)), O.append(hn("b", "", H.plays.toLocaleString()), hn("span", "", "plays")), O.onclick = () => {
          n = H.plays, o();
        }, S.append(O);
      }
      d.push(S);
      const b = hn("div", "ppp-restock__ways");
      b.setAttribute("role", "group"), b.setAttribute("aria-label", "How to pay");
      for (const H of c) {
        const O = hn("button", "ppp-restock__way" + (H.id === r ? " is-on" : ""));
        O.type = "button", O.disabled = !H.on, O.setAttribute("aria-pressed", String(H.id === r)), O.append(hn("b", "", H.label), hn("span", "", H.on ? H.blurb : "Soon")), O.onclick = () => {
          r = H.id, o();
        }, b.append(O);
      }
      d.push(b);
      const $ = a.find((H) => H.plays === n);
      if ($ && r === "stx") {
        const H = hn("div", "ppp-restock__pay"), O = IT({ unit: "microSTX", amount: $.stx }), k = hn("p", "ppp-restock__amount");
        k.append("Send ", hn("b", "", O), " to your player:"), H.append(k, hn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const L = hn("div", "ppp-restock__row");
        L.append(t.copyButton("restock-address", "Copy address", () => i.address, "primary"), t.copyButton("restock-amount", "Copy amount", () => Jr($.stx), "")), H.append(L), H.append(hn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(H);
      }
    }
    d.push(hn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const w = hn("button", "quiet ppp-connect__cancel", "Close");
    w.type = "button", w.onclick = () => e == null ? void 0 : e.close(), d.push(w), e.replaceChildren(...d);
  }
  return {
    isOpen: () => !!e,
    open() {
      if (e || !t.input()) return;
      e = hn("dialog", "ppp-connect ppp-restock"), e.setAttribute("aria-labelledby", "ppp-restock-title");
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
const Qr = (t) => t.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), TT = (t) => !t || /^(?:Inscription )?#\d+$/.test(t.trim());
function BT(t, e) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(t) ? t : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = e(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: TT(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function _T(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.artist) continue;
    const r = Qr(n.artist), s = e.get(r);
    s ? s.songs++ : e.set(r, { name: n.artist, songs: 1 });
  }
  return [...e.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function MT(t, e, n = "", r = 60) {
  const s = Qr(e).split(/\s+/).filter(Boolean), o = Qr(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of t) {
    const c = Qr(a.artist), d = Qr(a.title), h = String(a.id);
    if (o && c !== o) continue;
    let u = 0, w = !0;
    for (const m of s) {
      const S = m.replace(/^#/, "");
      if (d.includes(m)) u += d.startsWith(m) ? 0 : 1;
      else if (/^\d+$/.test(S) && h === S) u += 0;
      else if (c.includes(m)) u += 2;
      else if (/^\d+$/.test(S) && h.startsWith(S)) u += 3;
      else {
        w = !1;
        break;
      }
    }
    w && i.push({ s: a, rank: u });
  }
  return i.sort((a, c) => a.rank - c.rank || a.s.id - c.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const $r = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, Fy = 12, NT = 14, jy = (t) => [...t.trim()].length <= NT;
function PT(t, e) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = $r("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const c = $r("div", "hint"), d = $r("div", "find-artists" + (e.grid ? " find-artists--grid" : "")), h = $r("ol", "likesList find-list");
  c.setAttribute("role", "status");
  const u = $r("div", "likesTools");
  u.append(a), e.artistsMount ? (t.replaceChildren(u, c, h), e.artistsMount.replaceChildren(d)) : t.replaceChildren(u, c, d, h), a.oninput = () => {
    s = a.value, m();
  };
  function w() {
    r === "loading" || r === "ready" || (r = "loading", m(), e.load().then((S) => {
      n = S, r = "ready", m();
    }, () => {
      r = "failed", m();
    }));
  }
  function m() {
    const S = e.locked();
    if (a.disabled = S, S) {
      if (c.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", e.leaveAlbum) {
        const L = $r("button", "find-back", "Back to My player");
        L.type = "button", L.onclick = () => e.leaveAlbum(), c.append(" ", L);
      }
      d.replaceChildren(), h.replaceChildren();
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
      const L = $r("button", "", "Try again");
      L.type = "button", L.onclick = () => {
        r = "idle", w();
      }, c.append(L), d.replaceChildren(), h.replaceChildren();
      return;
    }
    const b = _T(n), $ = (L, _, X, W = "", Q = "") => {
      const q = $r("button", "find-chip" + (Q ? " " + Q : "") + (_ ? " is-on" : ""), L);
      return q.type = "button", q.setAttribute("aria-pressed", String(_)), W && (q.title = W), q.onclick = X, q;
    }, H = (L, _, X = "") => $(_, Qr(L.name) === Qr(o), () => {
      var W;
      o = Qr(L.name) === Qr(o) ? "" : L.name, m(), o && e.artistsMount && ((W = t.scrollIntoView) == null || W.call(t, { block: "start", behavior: "smooth" }));
    }, `Show ${L.name}’s ${L.songs === 1 ? "song" : `${L.songs} songs`}`, X);
    if (e.grid) {
      const L = b.filter((W) => jy(W.name)), _ = b.filter((W) => !jy(W.name)), X = i ? _ : _.filter((W) => Qr(W.name) === Qr(o));
      d.replaceChildren(
        ...L.map((W) => H(W, W.name)),
        ..._.length ? [$(i ? "Fewer artists" : `${_.length} more ${_.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, m();
        }, "", "find-more")] : [],
        ...X.map((W) => H(W, `${W.name} · ${W.songs}`, "find-chip--long"))
      );
    } else {
      const L = i ? b : b.slice(0, Fy);
      d.replaceChildren(
        ...L.map((_) => H(_, `${_.name} · ${_.songs}`)),
        ...b.length > Fy ? [$(i ? "Fewer artists" : `All ${b.length} artists`, !1, () => {
          i = !i, m();
        })] : []
      );
    }
    const O = MT(n, s, o), k = e.current();
    h.replaceChildren(...O.songs.map((L) => {
      var W, Q;
      const _ = $r("li", "lrow" + (L.id === k ? " now" : "")), X = $r("button", "lt", L.title);
      if (X.type = "button", X.title = `Play “${L.title}”${L.artist ? ` by ${L.artist}` : ""}`, X.onclick = () => e.play(L.id), (W = e.explicit) != null && W.call(e, L.id)) {
        const q = $r("span", "exp", "E");
        q.title = "Explicit lyrics: only plays when you choose it", X.append(" ", q);
      }
      if ((Q = e.liked) != null && Q.call(e, L.id)) {
        const q = $r("span", "find-liked", "♥");
        q.title = "You like this song", q.setAttribute("role", "img"), q.setAttribute("aria-label", "Liked"), _.append(X, q);
      } else _.append(X);
      return _.append($r("span", "find-by", `${L.artist ? L.artist + " · " : ""}#${L.id}`)), _;
    })), c.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${b.length.toLocaleString()} artists. Search, or pick an artist.` : O.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : O.total > O.songs.length ? `Showing ${O.songs.length} of ${O.total.toLocaleString()}. Type more to narrow it down.` : `${O.total} ${O.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: w, refresh: m };
}
function HT(t) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(t) || /iP(hone|ad|od)/.test(t) ? !0 : /AppleWebKit\//.test(t) && /Safari\//.test(t) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(t);
}
const Ry = (t, e, n) => N1(H1(new TextEncoder().encode(`xtrata-music-hero:${t}:${e}:${n}`))).slice(0, 8), UT = 317, OT = (t) => typeof t == "number" && Number.isSafeInteger(t) && t >= 1 && t <= 999999999, DT = 15 * 6e4, FT = (t) => /iPhone|iPad|iPod/.test(t.userAgent) || /Macintosh/.test(t.userAgent) && t.maxTouchPoints > 1;
function jd(t, e) {
  return t.standalone ? null : e ? "prompt" : FT(t) ? "ios" : null;
}
const fa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function jT(t) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(t) ? "other" : Number(((n = /Version\/(\d+)/.exec(t)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function RT(t) {
  return t === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : t === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Ir = (t, e = "", n = "") => {
  const r = document.createElement(t);
  return e && (r.className = e), n && (r.textContent = n), r;
}, zT = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", "0 0 26 26"), e.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", t), e.append(n), e;
};
function VT(t, e, n = "safari") {
  const r = RT(n), s = Ir("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", fa.title);
  const o = Ir("div", "a2hs-card"), i = Ir("div", "a2hs-head"), a = Ir("img", "a2hs-icon");
  a.src = t, a.alt = "";
  const c = Ir("div");
  c.append(Ir("h2", "", fa.title), Ir("p", "", fa.body)), i.append(a, c);
  const d = Ir("ol", "a2hs-steps");
  r.steps.forEach((w, m) => {
    const S = Ir("li");
    S.append(Ir("i", "", String(m + 1)), Ir("span", "", w)), d.append(S);
  });
  const h = Ir("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(zT(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Ir("button", "a2hs-close", fa.close);
  return u.type = "button", u.onclick = e, o.append(i, d, u), s.append(o, h), s.onclick = (w) => {
    w.target === s && e();
  }, s;
}
function GT(t) {
  let e = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, t.button.focus();
  }, o = () => {
    const i = r ? null : jd(t.env(), !!e);
    t.button.hidden = !i, t.button.dataset.kind = i ?? "";
  };
  return t.button.setAttribute("aria-label", fa.label), t.button.title = fa.label, t.button.onclick = () => {
    var a;
    const i = jd(t.env(), !!e);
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
    i === "ios" && !n && (n = VT(t.icon, s, jT(t.env().userAgent)), t.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, t.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), e = i, o();
  }), t.target.addEventListener("appinstalled", () => {
    r = !0, e = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : jd(t.env(), !!e) };
}
const zy = document.getElementById("ppp");
zy && KT(zy);
function KT(t) {
  var mp;
  const e = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = _2(), s = (l) => t.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const a = async (l, g) => {
    const y = await fetch(l, { cache: "no-store", ...g, signal: AbortSignal.timeout(15e3) }), f = await y.json().catch(() => ({}));
    if (!y.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${y.status}).`);
    return f;
  }, c = nL({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => a("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await a("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var y;
      const g = (await a("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((y = g == null ? void 0 : g.find((f) => f.listening === l)) == null ? void 0 : y.main) ?? null;
    },
    saveLink: async (l) => {
      await a("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const g = new Promise((ct, kt) => {
        i.addEventListener("load", () => ct(), { once: !0 }), setTimeout(() => kt(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await g;
      const y = new k2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), D = (ct, kt) => f.has(ct) ? y.request(ct, kt) : Promise.race([
        y.request(ct, kt),
        new Promise((St, ne) => setTimeout(() => ne(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await D("listening.status"), { request: D };
    },
    chain: {
      verify: SI,
      balance: kI,
      account: vI,
      owner: AI,
      broadcast: EI,
      transaction: $I,
      confirmedNonce: async (l) => {
        const g = await Xo(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(g == null ? void 0 : g.nonce) || g.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(g.nonce);
      }
    },
    signWithMain: (l, g) => bd({ ...g, network: "mainnet", stxAddress: l }),
    deposit: (l, g, y) => new Promise((f, D) => qg({
      recipient: g,
      amount: y.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Rd(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ct) => f(ct.txId || ""),
      onCancel: () => D(new Error("Deposit cancelled. Nothing was sent.")),
      onError: D
    })),
    validate: II,
    tabLock: (l) => new Promise((g) => {
      const y = navigator.locks;
      if (!(y != null && y.request)) {
        g(!0);
        return;
      }
      y.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (f) => {
        g(!!f), f && await new Promise(() => {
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
      set: (l, g) => {
        try {
          localStorage.setItem(l, g);
        } catch {
        }
      }
    },
    changed: () => xe(c.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var g, y;
      return S.funder(l, () => XI(l, Xo), !!((y = (g = c.snapshot().gate) == null ? void 0 : g.gifts) != null && y.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const g = await a("/radio/gift/for?wallet=" + encodeURIComponent(l)), y = g == null ? void 0 : g.gift;
      if (!y) return null;
      if (typeof y.returnTo != "string" || typeof y.treasury != "string") throw new Error("Unreadable gift record.");
      return {
        returnTo: y.returnTo,
        from: typeof y.from == "string" ? y.from : null,
        source: String(y.source ?? ""),
        amount: String(y.amount ?? "0"),
        treasury: y.treasury,
        state: y.state === "sending" ? "sending" : "arrived",
        player: y.player ?? null,
        ...y.drop === "players" || y.drop === null ? { drop: y.drop } : {}
      };
    },
    // Music Hero awards: a failed request throws (shown as "can't check"), it is never read as "no award" or "no plays".
    awardStatus: async (l) => {
      const g = await a("/radio/awards/status?address=" + encodeURIComponent(l));
      if (typeof (g == null ? void 0 : g.state) != "string") throw new Error("Unreadable award status.");
      return g;
    },
    awardName: async (l) => {
      const g = await a("/radio/awards/name?address=" + encodeURIComponent(l));
      if ((g == null ? void 0 : g.name) !== null && typeof (g == null ? void 0 : g.name) != "string") throw new Error("Unreadable name.");
      return g.name;
    },
    awardNote: async (l, g) => {
      const y = await a("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: g }) });
      if (typeof (y == null ? void 0 : y.record) != "string" || typeof (y == null ? void 0 : y.signature) != "string" || !Number.isSafeInteger(y == null ? void 0 : y.cls) || !Number.isSafeInteger(y == null ? void 0 : y.number) || !Number.isSafeInteger(y == null ? void 0 : y.plays)) throw new Error("Unreadable award note.");
      return { cls: y.cls, number: y.number, plays: y.plays, record: y.record, signature: y.signature, name: typeof y.name == "string" ? y.name : null };
    },
    history: (l, g) => WI(l, (y) => Xo(y), g),
    likesChanged: () => {
      var l, g;
      (g = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || g.call(l);
    },
    likeState: async (l, g) => {
      const y = await a("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(g) })), f = Array.isArray(y == null ? void 0 : y.rows) ? y.rows.find((D) => (D == null ? void 0 : D.id) === g) : null;
      if (!f || typeof f.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: f.liked, by: Array.isArray(f.by) ? f.by.filter((D) => typeof D == "string") : f.liked ? [l] : [] };
    },
    likeSent: (l, g) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: g } })),
    nameOf: (l) => ls(l) ?? void 0,
    likeConfirmed: (l, g) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: g } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, g, y, f, D, ct) => new Promise((kt, St) => qg({
    recipient: f,
    amount: D.toString(),
    memo: ct,
    stxAddress: y,
    network: new Rd(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (ne) => kt(ne.txId || ""),
    onCancel: () => St(new Error(g)),
    onError: St
  })), h = (l) => S.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void c.create({ quick: !0, another: !0 }) : null, u = (l) => h(l) && l.canForget ? () => {
    w.start(l), xe(c.snapshot());
  } : null, w = WC({
    json: a,
    unlock: () => void c.unlock(),
    returnAll: () => void c.returnFunds("all"),
    forget: () => c.forget(),
    backup: () => void c.backup(),
    keepBoth: (l) => h(l),
    who: (l) => Ae(l),
    changed: () => xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, g) => {
        try {
          g === null ? localStorage.removeItem(l) : localStorage.setItem(l, g);
        } catch {
        }
      }
    },
    dust: (l) => {
      var g;
      return BigInt(((g = l.gate) == null ? void 0 : g.limits.returnFee) ?? "3000");
    }
  }), m = () => ({ quick: !!S.incomingStarter(), ...w.claiming() ? { another: !0 } : {} }), S = cC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, g, y, f) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, g, y, f),
    sign: (l, g) => bd({ ...g, network: "mainnet", stxAddress: l }),
    giftSent: (l, g) => c.giftSent(l, g),
    claiming: (l) => c.giftClaiming(l),
    batchDays: () => {
      var l, g;
      return (g = (l = c.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : g.batchDays;
    },
    claimNew: (l) => h(l),
    replaceOld: (l) => u(l),
    album: { bind: (l) => c.bindAlbum(l), arrived: async (l, g, y, f) => {
      L.invalidate(), await c.albumArriving(l, g, y, f);
    } },
    who: (l) => Ae(l),
    changed: () => xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, g) => {
        try {
          g === null ? localStorage.removeItem(l) : localStorage.setItem(l, g);
        } catch {
        }
      }
    },
    now: Date.now
  }), b = (l) => {
    Promise.resolve(c.openAlbum(l)).then(() => {
      if (!Gi()) return;
      const g = c.snapshot();
      window.dispatchEvent(new CustomEvent(g.slot === l && !g.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let $;
  const H = (l) => {
    l !== $ && ($ = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, O = document.getElementById("mastersBox"), k = O ? rT(O, {
    json: a,
    now: Date.now,
    changed: () => xe(c.snapshot()),
    signEdition: (l, g, y) => c.signEdition(l, g, y),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var g, y;
      (y = (g = window.XtrataRadio) == null ? void 0 : g.playToken) == null || y.call(g, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, L = mC({
    json: a,
    open: b,
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, g) => {
        try {
          g === null ? localStorage.removeItem(l) : localStorage.setItem(l, g);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => xe(c.snapshot()),
    archived: (l) => M.isArchived(l)
  }), _ = {
    get: (l) => {
      try {
        return localStorage.getItem(l);
      } catch {
        return null;
      }
    },
    set: (l, g) => {
      try {
        g === null ? localStorage.removeItem(l) : localStorage.setItem(l, g);
      } catch {
      }
    }
  }, X = fT(location.search, _);
  X.on && (document.documentElement.dataset.novice = X.preview ? "preview" : "1");
  const W = (l) => X.on && l.solo, Q = X.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), q = Q ? document.getElementById("album") : null, p = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void c.topUpAlbum(l),
    openPlayer: () => void c.openAlbum(0)
  }, A = q ? Ly(q, p) : null, M = YC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, g) => bd({ ...g, network: "mainnet", stxAddress: l }),
    signShelf: (l, g) => c.signShelf(l, g),
    pay: (l, g, y, f) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, g, y, f),
    copies: (l, g) => {
      var y;
      return S.copies(l, g, ((y = c.snapshot().gate) == null ? void 0 : y.radioUrl) ?? null);
    },
    player: () => {
      const l = c.snapshot(), g = l.slot === 0 ? l.listening : l.root;
      return { address: g, unlocked: !!g && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => Te(l, !0),
    who: (l) => Ae(l),
    art: { song: (l, g) => g && Ro(String(l)) || Ld(String(l)), cover: (l) => ic(l) },
    audition: UC({
      changed: () => xe(c.snapshot()),
      quiet: () => {
        var g;
        const l = window.XtrataRadio;
        try {
          (g = l == null ? void 0 : l.getState) != null && g.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => xe(c.snapshot()),
    store: {
      get: (l) => {
        try {
          return localStorage.getItem(l);
        } catch {
          return null;
        }
      },
      set: (l, g) => {
        try {
          g === null ? localStorage.removeItem(l) : localStorage.setItem(l, g);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), C = q ? RC(q) : null, G = "xtrata.radio.award.later.v1";
  let R = "ready", at = !1, wt = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(G) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), _t = !1;
  const T = "xtrata.radio.tier.v1";
  let N = (() => {
    const l = _.get(T);
    return bl(l) ? fi(l) : null;
  })();
  const it = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Nt(l) {
    var D;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ct = null;
      try {
        ct = l.gift && !l.gift.player && l.gift.drop === "players" ? eC(BigInt(l.gift.amount)) : null;
      } catch {
        ct = null;
      }
      ((D = l.award) == null ? void 0 : D.state) === "claimed" && l.award.holds === !1 && (ct = null), ((ct == null ? void 0 : ct.id) ?? null) !== ((N == null ? void 0 : N.id) ?? null) && (N = ct, _.set(T, ct ? ct.id : null));
    }
    const g = document.documentElement;
    N ? g.dataset.tier = N.id : delete g.dataset.tier;
    const y = document.querySelector("#ppp .ppp-head h3");
    if (!y) return;
    let f = y.querySelector(".ppp-tier");
    if (!N) {
      f == null || f.remove();
      return;
    }
    f || (f = B("span", "", "ppp-tier"), y.append(f)), f.dataset.tier = N.id, f.textContent = `${N.mark} ${N.name.toUpperCase()} PLAYER`, f.title = `A ${N.name} player from the Xtrata Music giveaway`;
  }
  const ut = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), Pt = document.getElementById("a2hs");
  Pt && GT({
    button: Pt,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: ut })
  });
  let Zt = X.on ? UT : null, mt = !1, j = 0, et = "";
  X.on && a("/radio/giveaway/players/intro").then((l) => {
    const g = l && l.song === null ? null : OT(l == null ? void 0 : l.song) ? l.song : Zt;
    g !== Zt && !mt && (Zt = g, xe(c.snapshot()));
  }).catch(() => {
  });
  const It = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const g = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(g) && g >= 1 ? g : null;
    } catch {
      return null;
    }
  })(), ht = (l) => {
    var f, D, ct;
    if (!mt || Zt === null) return !1;
    if (Date.now() - j > DT || l.step === "ready")
      return l.step !== "ready" && (mt = !1), !1;
    const g = (D = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : D.call(f), y = Number((ct = g == null ? void 0 : g.nowPlaying) == null ? void 0 : ct.tokenId);
    return Date.now() - j < 2e4 && !Number.isSafeInteger(y) ? !0 : y !== Zt ? (mt = !1, !1) : !0;
  };
  function pt() {
    const l = window.XtrataRadio;
    if (!(Zt === null || !(l != null && l.playToken))) {
      mt = !0, j = Date.now(), c.holdFirstPlay(), xe(c.snapshot());
      try {
        l.playToken(Zt);
      } catch {
        mt = !1;
      }
    }
  }
  const xt = () => {
    var f, D;
    if (!mt || Zt === null) return null;
    const l = (D = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : D.call(f), g = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === Zt ? l.nowPlaying : null, y = Fu.get(Zt);
    return { title: (g == null ? void 0 : g.title) || (y == null ? void 0 : y.title) || "", artist: (g == null ? void 0 : g.artist) || (y == null ? void 0 : y.artist) || "", art: `/radio/artwork?id=${Zt}`, playing: !!(l != null && l.playing) };
  }, jt = X.on && q ? IC(q) : null, _e = Date.now();
  let Ee = !1, dt = null, Qt = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Ne = () => {
    Qt = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    xe(c.snapshot());
  }, qe = (l, g) => {
    var ct;
    if (!jt || g || Qt) return null;
    if (!l.gate || l.step === "loading" || (Ee = !0), !Ee) return Date.now() - _e < 1e4 ? "checking" : null;
    if (!W(l) || w.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return S.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((ct = l.gift) != null && ct.player), D = f && !l.entries.some((kt) => kt.kind === "play");
    return l.step === "fund" && D ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (dt === "landed" || dt === "arriving" && (D || mt)) ? "landed" : l.step === "loading" && dt !== "checking" ? dt : null;
  };
  let sn = !1;
  const Ce = (() => {
    try {
      return HT(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function P(l, g, y = [], f) {
    if (!jt) return;
    const D = f !== void 0 ? f : qe(l, g);
    if (dt = D, delete document.documentElement.dataset.noviceBoot, !D) {
      jt.render(null, g);
      return;
    }
    const ct = [...y];
    D === "arriving" && l.arrival && ct.push(Nn(l.arrival)), l.step === "unsupported" ? ct.push(B("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ct.push(B("p", l.error, "ppp-warn"));
    const kt = D === "gift" ? S.incomingStarter() : null;
    kt && (Zt === null || Ce) && !sn && l.step === "intro" && !l.busy && !l.armed && !l.error && !_s && (sn = !0, c.create({ quick: !0, ...w.claiming() ? { another: !0 } : {} })), jt.render({
      mode: D,
      status: ct,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !_s,
      plays: kt ? kt.plays : D === "landed" ? l.playsLeft : null,
      from: (kt == null ? void 0 : kt.from) ?? null,
      tier: N,
      mystery: it,
      spot: It,
      installed: ut,
      intro: kt && Zt !== null && !Ce && l.step === "intro" ? { ready: !0 } : null,
      now: xt(),
      albums: D === "landed" ? ke.map((St) => ({ title: St.title, by: St.subtitle, cover: ic(St.cover), run: () => {
        Ne(), Te(St, !0);
      } })) : [],
      claimNew: D === "back" ? h(l) : null,
      replaceOld: D === "back" ? u(l) : null,
      start: () => {
        kt && Zt !== null && !Ce && pt(), c.create(m());
      },
      unlock: () => void c.unlock(),
      returning: () => void c.unlock(!0),
      restock: () => J(),
      full: () => {
        var Oe, Et, Ft;
        const St = window.XtrataRadio, ne = D === "landed" && !((Et = (Oe = St == null ? void 0 : St.getState) == null ? void 0 : Oe.call(St)) != null && Et.playing);
        mt = !1, Ne(), ne && ((Ft = St == null ? void 0 : St.playPause) == null || Ft.call(St));
      }
    });
  }
  jt && setTimeout(() => {
    Ee || xe(c.snapshot());
  }, 10100), Ic(() => {
    (jt != null && jt.showing() || document.documentElement.dataset.asking || M.wantsArt()) && xe(c.snapshot());
  });
  const st = CT({
    input: () => {
      var D, ct, kt, St;
      const l = c.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const g = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (D = l.likeFunds) == null ? void 0 : D.balance };
      if (!g.address) return null;
      const y = l.slot === 0 ? l.entries : [], f = y.filter((ne) => ne.kind === "play" && ne.status === "confirmed");
      return {
        playsLeft: g.balance === void 0 ? null : Pe(g.balance),
        balance: g.balance,
        incoming: 0n,
        fee: BigInt(((ct = l.gate) == null ? void 0 : ct.limits.playFee) ?? "300"),
        address: g.address,
        switches: ((kt = l.gate) == null ? void 0 : kt.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((ne) => ne.recipient)).size, likes: y.filter((ne) => ne.kind === "like" && ne.status === "confirmed" && ne.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((St = l.likeFunds) != null && St.pending)
      };
    },
    copyButton: (l, g, y, f) => Br(l, g, y, f, () => {
      xe(c.snapshot());
    })
  }), J = () => {
    if (!c.snapshot().unproven) {
      st.open();
      return;
    }
    c.prove().then((l) => {
      l && st.open();
    });
  }, rt = document.getElementById("albumList"), ce = rt ? Ly(rt, p, { list: !0 }) : null, zt = "xtrata.radio.album.last.v1", ie = () => {
    try {
      const l = JSON.parse(localStorage.getItem(zt) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Ue = "";
  const ee = (l) => {
    const g = JSON.stringify(l);
    if (g !== Ue) {
      Ue = g;
      try {
        localStorage.setItem(zt, g);
      } catch {
      }
    }
  };
  let Mt = null;
  window.XtrataRadioLikeHandler = (l) => {
    var y;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (y = c.snapshot().likeFunds) != null && y.album && (Ie = !0), kr();
    const g = ds(l.song, { title: l.title, artist: l.artist });
    return c.heart({ song: l.song, title: g.title || void 0, artist: g.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let nn;
  window.XtrataRadioListeningIdentity = () => {
    const l = c.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const on = (l) => {
    var y, f;
    const g = window.XtrataRadioListeningIdentity();
    g !== nn && (nn = g, (f = (y = window.XtrataRadio) == null ? void 0 : y.refreshLikes) == null || f.call(y));
  };
  let ke = [], Rn = 0, Wn = !1, je = null;
  const Ye = (l) => {
    var g, y;
    Wn || !((y = (g = l.gate) == null ? void 0 : g.gifts) != null && y.enabled) || Date.now() - Rn < 6e4 || (Rn = Date.now(), a("/radio/gift/featured").then((f) => {
      ke = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((D) => D && typeof D.id == "string" && typeof D.title == "string" && Array.isArray(D.tracks) && D.tracks.length > 0).slice(0, 6), Wn = !0, ke.length && xe(c.snapshot());
    }).catch(() => {
    }));
  }, Tn = (l) => {
    var g;
    return je && l.slot === 0 && !((g = l.gift) != null && g.player) && ["ready", "fund", "loading"].includes(l.step) ? je : null;
  }, Te = (l, g = !1) => {
    var f, D;
    je = l, xe(c.snapshot());
    const y = l && g ? Kr(l)[0] : null;
    y && ((D = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || D.call(f, y.id));
  }, rn = /* @__PURE__ */ new Map(), Bs = () => {
    var ct, kt, St, ne, Oe;
    const l = c.snapshot(), g = [], y = /* @__PURE__ */ new Set(), f = (Et) => Kr(Et).map((Ft) => ({ id: Ft.id, title: Ft.title }));
    rn.clear();
    const D = l.slot === 0 && !((ct = l.gift) != null && ct.player);
    for (const Et of ke)
      y.add(Et.id), rn.set(Et.id, Et), g.push({ key: "f:" + Et.id, id: Et.id, title: Et.title, by: Et.subtitle, format: "cd", songs: f(Et), removable: !1, archived: M.isArchived(Et.id), playing: D && (je == null ? void 0 : je.id) === Et.id });
    for (const Et of M.all()) {
      if (y.has(Et.id)) continue;
      y.add(Et.id), rn.set(Et.id, Et);
      const Ft = (St = (kt = Et.edition) == null ? void 0 : kt.content) == null ? void 0 : St.size;
      g.push({
        key: "r:" + Et.id,
        id: Et.id,
        title: Et.title,
        by: Et.subtitle || Ae(Et.artist),
        format: ((Oe = (ne = Et.edition) == null ? void 0 : ne.content) == null ? void 0 : Oe.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(Et),
        ...Et.copy ? { copy: Ft ? `No. ${Et.copy} of ${Ft.toLocaleString()}` : `No. ${Et.copy}` } : {},
        removable: !0,
        archived: M.isArchived(Et.id),
        playing: D && (je == null ? void 0 : je.id) === Et.id
      });
    }
    for (const Et of L.all()) {
      const Ft = Et.player;
      Ft && (rn.set("s:" + Et.slot, Ft), g.push({ key: "s:" + Et.slot, id: Ft.id, title: Ft.title, by: Ft.subtitle, format: "cd", songs: f(Ft), removable: !1, archived: M.isArchived(Ft.id), playing: l.slot === Et.slot }));
    }
    return g;
  }, Xr = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), E = (l) => {
    var g, y;
    l && ((y = (g = window.XtrataRadio) == null ? void 0 : g.playToken) == null || y.call(g, l));
  }, z = iT({
    albums: Bs,
    songArt: (l) => Ro(String(l)) || Ld(String(l)) || "",
    now: () => {
      var y, f, D;
      const l = (f = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : f.call(y), g = Number((D = l == null ? void 0 : l.nowPlaying) == null ? void 0 : D.tokenId);
      return { id: Number.isSafeInteger(g) ? g : null, playing: !!(l != null && l.playing) };
    },
    art: (l) => {
      var f;
      const g = rn.get(l.key.startsWith("s:") ? l.key : l.id), y = g ? (f = Kr(g)[0]) == null ? void 0 : f.id : void 0;
      return (g == null ? void 0 : g.cover) != null && ic(g.cover) || ((g == null ? void 0 : g.cover) != null ? Ro(String(g.cover)) : "") || (y ? Ro(String(y)) : "");
    },
    play: (l, g) => {
      const y = c.snapshot();
      if (l.key.startsWith("s:")) {
        const ct = Number(l.key.slice(2));
        if (y.slot === ct) {
          E(g), Xr();
          return;
        }
        Promise.resolve(c.openAlbum(ct)).then(() => {
          const kt = c.snapshot();
          if (kt.slot !== ct || kt.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => E(g), 300), Xr();
        });
        return;
      }
      const f = rn.get(l.id);
      if (!f) return;
      const D = () => {
        if (l.playing && !g) {
          Xr();
          return;
        }
        Te(f, !g), E(g), Xr();
      };
      y.slot > 0 ? Promise.resolve(c.openAlbum(0)).then(() => {
        c.snapshot().slot === 0 && D();
      }) : D();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? c.openAlbum(0) : Te(null);
    },
    archive: (l, g) => void M.putAway(l.id, g),
    remove: (l) => void M.removeAlbum(l.id),
    note: () => M.note(),
    busy: () => M.busy()
  });
  let K = Wf(), V = null;
  const ot = (l) => {
    const g = X.preview && !_s && l.step === "intro" ? S.incomingAlbum() : null;
    return g ? (K = Fd(K, { kind: "offer", album: g.player.id, already: t2(_).includes(g.player.id) }), kl(K) ? g.player : null) : (K = Fd(K, { kind: "withdraw" }), null);
  }, ft = (l) => {
    const g = K.phase;
    K = Fd(K, l), K.phase !== g && (K.album && (K.phase === "playing" || K.phase === "done") && xT(_, K.album), xe(c.snapshot()));
  };
  setInterval(() => {
    K.phase === "playing" && ft({ kind: "tick", at: Date.now() });
  }, 5e3);
  let Vt = "", Ht, Jt = !1, Re = !1, le;
  const $e = (l, g) => {
    var ao, Us, Xi, yr, Va, co, Yt, De, Ge, Jn;
    const y = window.XtrataRadio;
    if (!(y != null && y.setGiftPlayer) || !(y != null && y.setGiftStop)) return;
    const f = g.depositPending && l.step === "fund" && ((ao = l.giftStop) == null ? void 0 : ao.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, D = V, ct = ht(l), kt = f ? W(l) ? yT(f.reason, f.text) : f.text : null, St = D || ct ? null : kt ?? (e && (!((Us = l.gate) != null && Us.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), ne = l.slot === 0 && !((Xi = l.gift) != null && Xi.player) && !l.entries.some((lo) => lo.kind === "play"), Oe = !!jt && !Qt && W(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && ne), Et = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || Oe, Ft = !!St && !Et, qt = Ft ? null : St;
    Ft !== le && ((yr = y.setSample) == null || yr.call(y, Ft), le = Ft), qt && qt !== Ht && (y.setGiftStop(qt), Ht = qt);
    const Dt = l.step === "off" || l.step === "elsewhere" ? null : ((Va = l.gift) == null ? void 0 : Va.player) ?? D ?? Tn(l) ?? null, ze = Dt ? Dt.id + ":" + Dt.cover + ":" + Dt.tracks.map((lo) => lo.id).join(",") : "";
    ze !== Vt && (y.setGiftPlayer(Dt ? { id: Dt.id, title: Dt.title, subtitle: Dt.subtitle, tracks: Kr(Dt).map((lo) => lo.id), hidden: ((co = QL(Dt)) == null ? void 0 : co.id) ?? null, cover: Dt.cover } : null), Vt = ze), qt !== Ht && (y.setGiftStop(qt), Ht = qt);
    const an = !ct && (f == null ? void 0 : f.reason) === "arriving";
    an !== Re && ((Yt = y.setGiftWait) == null || Yt.call(y, an), Re = an);
    const gr = !!Dt && (!!D || !!((De = l.albumLock) != null && De.locked));
    gr !== Jt && ((Ge = y.setGiftLock) == null || Ge.call(y, gr), Jt = gr), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((Jn = y.forgetWallets) == null || Jn.call(y));
  };
  let Ie = !1;
  const ve = /* @__PURE__ */ new Map(), vn = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let y = ve.get(l.listening);
    return y === void 0 && (y = Date.now(), ve.set(l.listening, y)), Date.now() - y < ou ? y : null;
  }, kn = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((g) => g.kind === "play") && !!l.listening && ve.has(l.listening), dn = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", Pe = (l) => {
    const g = c.snapshot().playCost || 350n;
    return l > $n ? Number((l - $n) / g) : 0;
  }, as = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), cs = (l) => {
    const g = Math.round((Date.now() - l) / 6e4);
    return g < 1 ? "now" : g < 60 ? `${g}m` : g < 1440 ? `${Math.round(g / 60)}h` : `${Math.round(g / 1440)}d`;
  }, oe = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, B = (l, g = "", y = "") => {
    const f = document.createElement(l);
    return g && (f.textContent = g), y && (f.className = y), f;
  }, te = (l, g, y = "") => {
    const f = B("button", l, y);
    return f.type = "button", f.onclick = g, f;
  }, Je = (l, g) => {
    const y = B("a", l);
    return y.href = g, y.target = "_blank", y.rel = "noopener", y;
  }, Zs = 6, Or = 20;
  let Mn = !1, Zn = !1;
  const Zo = (l) => {
    const g = Math.round((Date.now() - l) / 6e4);
    return g < 1 ? "just now" : g < 60 ? `${g} min ago` : g < 1440 ? `${Math.round(g / 60)} h ago` : `${Math.round(g / 1440)} ${Math.round(g / 1440) === 1 ? "day" : "days"} ago`;
  };
  Ic(() => {
    Zn && xe(c.snapshot());
  });
  let Js = null, Qs = location.hash === "#give";
  Qs && history.replaceState(null, "", location.pathname + location.search);
  let qr = !1;
  const Fa = DL((l) => OL({ address: l, network: "mainnet" }), () => xe(c.snapshot())), ls = (l) => Fa.get(l), _s = cT(navigator.userAgent), vr = (l, g) => {
    const y = navigator.userAgent, f = uT(y), D = `${location.origin}${location.pathname}${g ? `#gift=${g}` : ""}`, ct = [B("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${X.on ? "player" : "listening wallet"}${g ? X.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], kt = B("div", "", "ppp-open-row"), St = lT(D, y);
    if (St) {
      const ne = B("a", `Open in ${f}`, "primary ppp-open-in");
      ne.href = St, ne.dataset.homeAction = "radio:open-in-browser", kt.append(ne);
    }
    return kt.append(Br("copy-page-link", "Copy link", () => D, St ? "" : "primary", () => xe(c.snapshot()))), ct.push(kt, B("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), ct;
  }, Ae = (l) => ls(l) ?? dn(l), Jo = (l) => l.slice(0, 2).map(Ae).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), ji = /* @__PURE__ */ new Map();
  let Ms = !1;
  const us = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), kr = () => {
    Ms || (Ms = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const g of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const y = Number(g == null ? void 0 : g.id);
        Number.isSafeInteger(y) && ji.set(y, { title: typeof g.title == "string" ? g.title : void 0, artist: typeof g.artist == "string" ? g.artist : void 0 });
      }
      xe(c.snapshot());
    }).catch(() => {
      Ms = !1;
    }));
  }, ds = (l, g) => {
    const y = ji.get(l), f = hy(l, [y == null ? void 0 : y.title, g == null ? void 0 : g.title].find((ct) => !us(ct)) || ""), D = dy(l, (y == null ? void 0 : y.artist) || (g == null ? void 0 : g.artist) || "");
    return { title: f, artist: D };
  }, Ns = (l) => {
    const { title: g, artist: y } = ds(l.song, l);
    return g ? `“${g}”${y ? ` — ${y}` : ""}` : `Song #${l.song}${y ? ` — ${y}` : ""}`;
  }, to = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Ri = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Qo(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function pr(l, g, y = "", f) {
    const D = B("dt", l), ct = B("dd", g, y);
    return f && ct.append(" ", f), [D, ct];
  }
  const zn = document.getElementById("ppp-top"), ti = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? t : o).scrollIntoView({ behavior: "smooth", block: "center" }), t.classList.remove("ppp-flash"), t.offsetWidth, t.classList.add("ppp-flash");
  }, fs = () => {
    var g;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (g = document.getElementById("radio-wallet-connect")) == null || g.click();
  }, Yr = () => {
    var g, y;
    const l = c.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      fs();
      return;
    }
    if (l.step === "elsewhere" && ((g = l.gate) != null && g.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && c.unlock(), l.step === "ready" && ((y = l.giftStop) == null ? void 0 : y.reason) === "off" && !l.busy && c.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      J();
      return;
    }
    ti();
  };
  zn && (zn.onclick = Yr);
  const Ar = (l, g, y, f = "") => l.standIn && !l.mainConnected ? te(`Connect ${Ae(l.standIn)} to add STX`, fs, f) : te(g, y, f), fn = (l) => {
    c.useLinked(l).then(() => ti());
  };
  let ir = null;
  const ei = () => {
    const l = Uy(c.snapshot(), Ae);
    return l.length ? ir || (ir = new Promise((g) => {
      var Et;
      const y = B("dialog", "", "ppp-connect");
      y.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const D = (Ft) => {
        f = Ft, y.close();
      };
      y.addEventListener("close", () => {
        y.remove(), ir = null, g(f);
      }), y.addEventListener("click", (Ft) => {
        Ft.target === y && D(null);
      });
      const ct = (Ft, qt, Dt, ze, an = !1) => {
        const gr = B("button", "", "ppp-connect__opt " + Dt);
        return gr.type = "button", gr.disabled = an, gr.onclick = ze, gr.append(B("b", Ft), B("span", qt)), gr;
      }, kt = B("h2", "Connect to Xtrata Music", "ppp-connect__title");
      kt.id = "ppp-connect-title";
      const St = l.map((Ft) => ct(Ft.label, Ft.detail, "is-music", () => {
        if (D("music"), Ft.action === "linked" && Ft.main) {
          fn(Ft.main);
          return;
        }
        const qt = Uy(c.snapshot(), Ae).find((Dt) => Dt.action !== "linked");
        (qt == null ? void 0 : qt.action) === "create" ? c.create() : (qt == null ? void 0 : qt.action) === "unlock" && c.unlock(), ti();
      }, !!Ft.disabled)), ne = ct("Xverse or Leather", "If you already use one.", "is-stacks", () => D("stacks")), Oe = te("Cancel", () => D(null), "quiet ppp-connect__cancel");
      y.append(kt, ...St, ne, Oe), document.body.appendChild(y), y.showModal(), (Et = St.find((Ft) => !Ft.disabled)) == null || Et.focus();
    }), ir) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = ei;
  const An = document.getElementById("playerId");
  let eo = 0, no = "";
  An && (An.onclick = async () => {
    const l = An.dataset.address;
    if (!l) return;
    const g = await K1(l);
    eo = Date.now(), An.classList.toggle("is-copied", g), An.querySelector(".who-t").textContent = g ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - eo >= 1400 && (An.classList.remove("is-copied"), no = "", ro(c.snapshot()));
    }, 1500);
  });
  function ro(l) {
    if (!An) return;
    const g = _y(l);
    if (An.hidden = !g, !g) {
      delete An.dataset.address, no = "";
      return;
    }
    if (Date.now() - eo < 1400) return;
    const y = ls(g), f = y ? JC(y) : ZC(g);
    if (f + g === no) return;
    no = f + g, An.dataset.address = g, An.classList.toggle("is-name", !!y), An.querySelector(".who-t").textContent = f;
    const D = `Your player${y ? ` · ${y}` : ""} · ${g}. Tap to copy the address.`;
    An.title = D, An.setAttribute("aria-label", D);
  }
  function Ps(l) {
    if (ro(l), !zn) return;
    const g = (D, ct, kt) => {
      zn.hidden = !1, zn.className = "ppp-top" + (ct ? " is-" + ct : ""), zn.replaceChildren(B("span", "", "dot"), document.createTextNode(D)), zn.title = kt;
    }, y = (D) => {
      g("", "on", "Every play counts for the song’s owner");
      const ct = B("span");
      ct.append(`${D.toLocaleString()} plays`, B("span", " left", "ppp-top-left")), zn.append(ct);
    }, f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        zn.hidden = !0;
        return;
      case "elsewhere":
        return g("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        zn.hidden = !0;
        return;
      case "intro":
        return g("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return g(`Connect ${Ae(l.linked)}`, "warn", `This device's listening wallet belongs to ${Ae(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return g("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return g("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? g("Plays on their way", "quiet", "Plays start by themselves when they land") : g(l.entries.some((D) => D.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return g("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return g("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && f > 0 && !l.giftStop ? y(f) : g("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Vn = document.getElementById("pppNudge"), ar = document.getElementById("onair");
  (mp = Vn == null ? void 0 : Vn.querySelector("button")) == null || mp.addEventListener("click", () => Yr());
  const ja = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, zi = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, Hs = document.getElementById("claimCard");
  let so = !1, x = 0, I = 0;
  function Y(l) {
    if (!Hs) return;
    const g = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    g && !so && (so = !0, a("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (x = f.free, I = f.total, Y(c.snapshot()));
    }).catch(() => {
    })), Hs.hidden = !(g && x > 0);
    const y = Hs.querySelector(".claim-n");
    y && x > 0 && (y.textContent = `${x.toLocaleString()} of ${I.toLocaleString()} left`);
  }
  const lt = document.getElementById("youStatus");
  function Gt(l) {
    if (!lt || l.step === "loading") return;
    const g = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, y = l.step === "ready" && l.payingOn && g > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    lt.dataset.on = y ? "1" : "0";
    const D = lt.querySelector("b"), ct = lt.querySelector(".you-status__t > span");
    !D || !ct || (D.textContent = y ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", ct.textContent = y ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function tt(l) {
    if (l.step === "loading") return;
    const g = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, y = l.step === "ready" && l.payingOn && g > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, D = l.step === "elsewhere" && !e, ct = y || f || D ? "" : ja[l.step] ?? "", kt = y ? "on" : D ? "free" : ct ? "off" : "";
    kt ? document.documentElement.dataset.ppp = kt : delete document.documentElement.dataset.ppp, ar && (ar.hidden = !kt || kt === "free", ar.querySelector(".onair-sub").textContent = y ? `${g.toLocaleString()} plays left` : "Plays off"), Vn && (Vn.hidden = kt !== "off" && kt !== "free", Vn.classList.toggle("is-free", kt === "free"), kt === "free" ? (Vn.querySelector(".nudge-t").textContent = "You’re on the free player", Vn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Vn.querySelector("button").textContent = "Get a player") : kt === "off" && (Vn.querySelector(".nudge-t").textContent = ct, Vn.querySelector(".nudge-s").textContent = W(l) && l.step === "intro" ? mT : "Until then you hear the first 30 seconds of each song.", Vn.querySelector("button").textContent = zi[l.step] ?? "Start"));
  }
  let Ot = "";
  function Bt(l) {
    const g = B("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && g.append(B("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && g.append(B("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const y = B("input");
    y.type = "text", y.placeholder = "SP… address to send returns to", y.autocomplete = "off", y.spellcheck = !1, y.setAttribute("aria-label", "Address to return funds to"), y.value = Ot, y.oninput = () => {
      Ot = y.value;
    };
    const f = te(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      c.setReturnAddress(y.value), Ot = "";
    }, "tiny");
    return g.append(y, " ", f), l.returnToKind === "chosen" && g.append(" ", te("Back to the funder", () => c.clearReturnAddress(), "tiny")), g;
  }
  const Kt = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function be() {
    const l = B("p", Kt + " ", "ppp-mute");
    return l.append(Je("Xverse", "https://www.xverse.app/download"), " · ", Je("Leather", "https://leather.io/install-extension")), l;
  }
  let v = "";
  const F = (l) => {
    const g = document.documentElement, y = l.solo && !l.main ? l.listening ? dn(l.listening) : "new" : "", f = aL() ? "1" : "", D = l.standIn && !l.mainConnected ? Ae(l.standIn) : "";
    `${y}|${f}|${D}` !== v && (v = `${y}|${f}|${D}`, y ? g.dataset.pppSolo = y : delete g.dataset.pppSolo, D ? g.dataset.pppAs = D : delete g.dataset.pppAs, f ? g.dataset.pppWalletInstalled = f : delete g.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => xe(c.snapshot()), l);
  function Z(l, g = "") {
    const y = B("div", "", "ppp-topup"), f = Ct(l);
    y.append(B("span", "Add plays from My player: ", "ppp-mute"));
    for (const D of Bl) {
      const ct = te(`+${D.toLocaleString()}`, () => void c.topUpAlbum(D), g);
      ct.disabled = f === void 0 || f < D || l.depositPending || !!l.busy, y.append(ct);
    }
    return f !== void 0 && f < Bl[0] && y.append(B("p", "My player needs plays first (switch to My player above).", "ppp-mute")), y;
  }
  const Ct = (l) => {
    var f;
    const g = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (g === void 0 || !l.playCost) return;
    const y = g - $n - 6000n;
    return y > 0n ? Number(y / l.playCost) : 0;
  };
  function yn(l) {
    const g = l.likeFunds;
    if (!g || !g.album || !g.low && !g.pending) return [];
    if (g.low || (Ie = !1), g.low && !Ie) return [];
    const y = B("div", "", "ppp-pick ppp-lowbox");
    if (!g.low) {
      if (!g.txid) return [];
      const D = B("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return g.txid && D.append(Je("View", oe(g.txid))), y.append(D), [y];
    }
    y.append(B("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), y.append(B("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), y.append(B("p", g.address, "ppp-addr-full"));
    const f = B("div", "", "ppp-open-row");
    if (f.append(Br("copy-likes-address", "Copy address", () => g.address, "primary", () => xe(c.snapshot()))), g.main && !l.solo) {
      const D = Vs - (g.balance ?? 0n);
      D > 0n && f.append(Ar(l, `Pay ${Jr(D)} STX from my wallet`, () => void c.topUpLikes(), "primary"));
    }
    return y.append(f), y.append(B("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [y];
  }
  const Nn = (l) => {
    const g = B("div", "", "ppp-wait");
    g.dataset.since = String(l.since), g.dataset.grace = String(l.graceMs), g.setAttribute("role", "progressbar"), g.setAttribute("aria-label", "Your plays are arriving");
    const y = B("p", "", "ppp-wait-t"), f = B("div", "", "ppp-wait-track");
    return f.append(B("div", "", "ppp-wait-fill")), g.append(y, f), Dr(g), g;
  };
  function Dr(l) {
    const g = Number(l.dataset.since), y = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - g), D = l.querySelector(".ppp-wait-fill"), ct = l.querySelector(".ppp-wait-t");
    if (f < y) {
      const kt = Math.ceil((y - f) / 1e3);
      D.style.width = Math.max(4, Math.min(95, f / y * 100)).toFixed(0) + "%", ct.textContent = `Loading your plays · ${kt}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / y * 100)));
    } else
      D.style.width = "", ct.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Gn = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Gn = 0;
      return;
    }
    l.forEach(Dr), ++Gn % 10 === 0 && xe(c.snapshot());
  }, 1e3);
  let Vi = null;
  function oo(l) {
    if (l.step === "loading" && Vi !== null) return;
    const y = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!S.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    y !== Vi && (Vi = y, y ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function xe(l) {
    var Ep, $p, Ip, Lp, Cp, Tp, Bp, _p, Mp, Np, Pp, Hp, Up, Op, Dp, Fp, jp;
    if (M.sync(), Mt && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const nt = Mt;
      Mt = null, l.root === nt.root && l.slot !== nt.slot && c.openAlbum(nt.slot);
    }
    const g = S.inProgress(l), y = vn(l), f = g && l.step === "fund" ? { ...l, depositPending: !0 } : y !== null ? { ...l, depositPending: !0, arrival: { since: y, graceMs: ou } } : l, D = f.error === iu;
    if (on(), Ye(l), Nt(l), V = ot(l), $e(l, f), oo(f), F(f), !g && S.inProgress(l)) return;
    if (Ps(f), k == null || k.render(_y(f)), tt(f), Y(f), Gt(f), e && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? X.on ? bT : "Checking your listening wallet…" : X.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), t.hidden = f.step === "off", t.hidden) {
      P(f, !1);
      return;
    }
    const [ct, kt] = Qo(f), St = s(".ppp-state");
    St.textContent = ct, St.className = "ppp-state" + (kt ? " ppp-state--" + kt : ""), St.hidden = !ct;
    const ne = !!f.busy || f.armed, Oe = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (ne || !["intro", "loading"].includes(f.step));
    o.hidden = !Oe, o.classList.toggle("ppp-frame--rest", !ne && !qr);
    const Et = s(".ppp-frame-label");
    Et.hidden = !0;
    const Ft = rL(f) ?? Js;
    Js = Ft;
    const qt = "xtrata.radio.ppp.heard.v1", Dt = (() => {
      try {
        return localStorage.getItem(qt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Dt && f.entries.some((nt) => nt.kind === "play"))
      try {
        localStorage.setItem(qt, "1");
      } catch {
      }
    const ze = Dt || f.slot > 0 && ((((Ep = f.likeFunds) == null ? void 0 : Ep.balance) ?? 0n) > 0n || L.count() > 1), an = W(f), gr = !an && oL({ ...f, heard: ze }, Ft);
    s(".ppp-badge").hidden = !gr;
    const ao = s(".ppp-steps"), Us = s(".ppp-stage");
    ao.hidden = Us.hidden = !gr, Ft && gr && (ao.replaceChildren(...Xf(f.solo).map((nt, $t) => {
      const re = B("li", "", $t < Ft.at ? "done" : $t === Ft.at ? Ft.blocked ? "now blocked" : "now" : "");
      return re.append(B("span", $t < Ft.at ? "✓" : String($t + 1), "n"), nt), $t === Ft.at && re.setAttribute("aria-current", "step"), re;
    })), Us.textContent = Ft.caption, Us.className = "ppp-stage " + (Ft.at >= Xf(f.solo).length ? "ppp-ok" : Ft.blocked ? "ppp-bad" : "ppp-cyan"));
    const Xi = s(".ppp-facts"), yr = [];
    f.main && (($p = f.gate) != null && $p.here) && !f.solo && yr.push(...pr("Your wallet", Ae(f.main), "ppp-addr-short"));
    const Va = () => {
      if (!f.listening) return;
      const nt = Br("copy-listening", "Copy", () => f.listening || "", "tiny", () => xe(c.snapshot()));
      yr.push(...pr(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", dn(f.listening), "ppp-addr-short", nt));
    };
    if (f.linked || Va(), f.listening && f.step !== "intro")
      if (f.linked)
        yr.push(...pr("Credited to", `${Ae(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), Va();
      else if (f.solo) {
        f.creditedTo && yr.push(...pr("Credited to", `${Ae(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const nt = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${Ae(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        yr.push(...pr("Returns go to", f.gift ? nt : f.returnTo && !ls(f.returnTo) ? nt.replace(dn(f.returnTo), f.returnTo) : nt, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else yr.push(...pr("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((Ip = f.gate) != null && Ip.here)) {
      const nt = f.linkedListening.map(($t) => dn($t) + ($t === f.listening ? " (this one)" : "")).join(", ");
      yr.push(...pr(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", nt, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const nt = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      yr.push(...pr("Balance", `${Jr(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, nt));
    }
    const co = f.entries.find((nt) => nt.kind === "play");
    co && kr(), co && yr.push(...pr("Last paid song", `${Ns(co)} → ${Ae(co.recipient)}`, to[co.status] || "")), Xi.replaceChildren(...yr), Xi.hidden = !yr.length;
    const Yt = [], De = [], Ge = [], Jn = [], lo = sr(BigInt(((Lp = f.gate) == null ? void 0 : Lp.limits.playFee) ?? "300")), bp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${Jr(ru)} STX to the song holder, plus a ${Jr(lo - ru)} STX network fee.`, xp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (Yt.push(B("p", "Pay artists as you listen.")), (Cp = f.gate) != null && Cp.radioUrl) {
          const $t = B("p");
          $t.append(Je("Open the pay-per-play radio →", f.gate.radioUrl)), Yt.push($t);
        }
        De.push(B("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const $t = [f.linked, ...f.others];
          Yt.push(B("p", $t.length > 1 ? `This device has listening wallets for ${Jo($t)}.` : `This device has a listening wallet for ${Ae(f.linked)}.`)), De.push(B("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), $t.slice(0, 3).forEach((re, Qe) => Ge.push(te(`Open ${Ae(re)}`, () => fn(re), Qe === 0 ? "primary" : "")));
        } else
          Yt.push(B("p", "Connect your wallet to pay artists as you listen.")), De.push(B("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Yt.push(B("p", `This device's listening wallet belongs to ${Ae(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), De.push(B("p", `You are connected as ${Ae(f.main)}. Switch to the linked wallet to continue listening.`)), De.push(B("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Ge.push(te("Switch wallet", fs, "primary"));
        break;
      case "not-invited":
        Yt.push(B("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Yt.push(B("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Yt.push(B("p", "Every play counts for the song’s owner, on-chain.")), De.push(B("p", bp)), De.push(B("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), De.push(B("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (Yt.push(B("p", `This device already has a listening wallet for ${Jo(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), De.push(B("p", `Otherwise, set up a new listening wallet for ${Ae(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && De.push(B("p", `This is the listening wallet for ${Ae(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && De.push(B("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const nt = S.liveGift();
        Ge.push(te(nt ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${Ae(f.main)}` : "Start listening", () => void c.create(w.claiming() ? { another: !0 } : void 0), "primary")), !nt && !f.solo && f.main && f.others.length && Ge.push(te("Switch wallet", fs)), !nt && f.solo && Ge.push(te("I have a Stacks wallet", fs)), Ge.push(te("I already have a listening wallet", () => void c.unlock(!0))), nt && Ge.push(te("Not now", () => S.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (Yt.push(B("p", "Locked.", "ppp-mute")), Ge.push(te("Unlock", () => void c.unlock(), "primary"))), f.standIn ? Jn.push(te("Use a different listening wallet", () => void ei().then(($t) => {
          $t === "stacks" && fs();
        }), "quiet")) : Jn.push(te("Use a different listening wallet", () => void c.unlock(!0), "quiet"));
        break;
      case "link":
        Yt.push(B("p", `Link to ${Ae(f.main)} · free`)), De.push(B("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), De.push(B("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Ge.push(te(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void c.link(), "primary"));
        break;
      case "loading":
        Yt.push(B("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && Yt.push(Nn(f.arrival)) : kn(f) ? Yt.push(B("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Tp = f.gift) != null && Tp.player ? Yt.push(B("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? Yt.push(B("p", "No plays left · add plays to keep counting", "ppp-bad")) : Yt.push(B("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / lo)).toLocaleString()} plays`)), f.entries.length && De.push(B("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && De.push(B("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), g ? De.push(B("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? De.push(B("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (De.push(B("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), De.push(B("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && Ge.push(Br("copy-address", "Copy my address", () => f.listening || "", "primary", () => xe(c.snapshot())))) : De.push(B("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const $t = B("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          $t.append(Je("View", oe(f.depositTxid))), Yt.push($t);
        } else f.allowance > 0n && !f.solo && !f.depositPending && Ge.push(Ar(f, `Deposit ${Jr(f.allowance)} STX from my wallet`, () => void c.deposit(), "primary"));
        break;
      }
      case "over":
        Yt.push(B("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), f.phrase && (Yt.push(B("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Ge.push(te("Back up my player · 24 words", () => void c.backup(), ""))), f.solo && !f.returnTo && (Yt.push(B("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Yt.push(Bt(f))), (!f.solo || f.returnTo) && Ge.push(te("Return excess", () => void c.returnFunds("excess"), "primary"), te("Return all", () => void c.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((Bp = f.giftStop) == null ? void 0 : Bp.reason) !== "off") {
          const $t = Math.min(f.session.playsLeft, f.playsLeft);
          Yt.push(B("p", `${$t.toLocaleString()} plays left`, "ppp-ok")), De.push(B("p", bp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Ge.push(te("Switch off", () => void c.switchOff()));
        } else
          Yt.push(B("p", "Switch on music support to listen.", "ppp-mute")), Ge.push(te("Switch plays on", () => void c.switchOn(), "primary"));
        f.queued && Yt.push(B("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && Yt.push(B("p", "Running low on plays", "ppp-warn")), f.aboveTarget && Yt.push(B("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? Yt.push(B("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && Ge.push(Ar(f, `Top up ${Jr(f.allowance)} STX`, () => void c.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const nt = f.step === "fund", $t = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      nt ? Ge.unshift(te("Add plays", () => J(), "primary")) : $t ? Ge.push(te("Add plays", () => J(), "primary")) : f.step === "ready" && Jn.push(te("Add plays", () => J(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && De.push(B("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && De.push(Bt(f)), De.push(be()), f.slot === 0 && f.step === "ready" && f.entries.some((nt) => nt.kind === "play" && nt.status === "confirmed"))) {
      const nt = B("p", "New to Stacks? ", "ppp-mute");
      nt.append(Je("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Yt.push(nt);
    }
    if (f.walletOutdated && De.push(B("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (Yt.push(B("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Ge.push(te("Clear stuck payments", () => void c.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && Jn.push(te(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${Ae(f.returnTo)}`, () => void c.returnFunds("all"), "quiet")), f.slot > 0 && ((_p = f.gift) != null && _p.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && Jn.push(Z(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && Jn.push(te(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void c.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && Jn.push(te("Lock", () => void c.lock(), "quiet")), Oe && !ne && Jn.push(te(qr ? "Hide listening wallet box" : "Show listening wallet box", () => {
      qr = !qr, xe(c.snapshot());
    }, "quiet")), [...Ge, ...Jn].forEach((nt) => nt.disabled = xp), xp && (Ge.length = 0), !an && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((Mp = f.gift) != null && Mp.player)) {
      const nt = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", $t = Yt.at(0);
      f.step === "ready" && $t ? $t.append(B("span", ` · ${as(f.balance)} STX`, nt)) : Yt.push(B("p", `Balance ${as(f.balance)} STX`, nt));
    }
    if (an) {
      for (const re of [...Ge, ...Jn]) {
        const Qe = pT[re.textContent ?? ""];
        Qe && (re.textContent = Qe);
      }
      for (let re = Yt.length - 1; re >= 0; re--) Dy(Yt[re].textContent) && De.unshift(...Yt.splice(re, 1));
      for (let re = Ge.length - 1; re >= 0; re--) Dy(Ge[re].textContent) && Jn.unshift(...Ge.splice(re, 1));
      const nt = f.entries.some((re) => re.kind === "play"), $t = wT(f.step, { played: nt, arriving: f.depositPending });
      $t.length && Yt.length && $t.shift(), Yt.push(...$t.map((re) => B("p", re, "ppp-mute")));
    }
    if ((Np = f.gift) != null && Np.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const nt = B("p", "", "ppp-gift");
      nt.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && nt.append(" · ", f.gift.player.subtitle);
      const $t = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? B("span", " · plays on their way", "ppp-warn") : B("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      $t && nt.append($t);
      const re = (Pp = Yt.at(0)) == null ? void 0 : Pp.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && re && /STX/.test(re.textContent ?? "") && re.remove(), Yt.unshift(nt), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          Yt.splice(1, 0, B("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), Z(f, "primary"));
        else {
          const Qe = B("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          Qe.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), Qe.append(Je("Xverse", "https://www.xverse.app/download"), " and ", Je("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Yt.splice(1, 0, Qe);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const nt = f.returnPlan, $t = B("div", "", "ppp-pick");
      $t.append(B("p", nt.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const re = B("ul", "", "ppp-gift-list");
      nt.steps.forEach((Qe, Ka) => {
        const ho = Qe.kind === "gift" ? "the unused gift" : Qe.kind === "deposit" ? "what was added to it" : "the rest", wr = B("li");
        wr.append(B("span", `${Ka + 1}. ${Jr(BigInt(Qe.send))} STX · ${ho}`, "t"), B("span", Qe.to ? ` → ${Ae(Qe.to)}` : " → choose an address below", Qe.to ? "ppp-mute" : "ppp-warn")), re.append(wr);
      }), $t.append(re), nt.kept && $t.append(B("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), nt.steps.some((Qe) => !Qe.to) && $t.append(Bt(f)), $t.append(te(nt.steps.length > 1 ? `Confirm part 1 of ${nt.steps.length}` : "Confirm and return", () => void c.returnFunds("all"), "primary")), Yt.push($t);
    }
    const uo = Uc(f), Os = Q ? uo : null, qi = qe(f, !!Os), i2 = qi === "gift" || qi === "arriving" || qi === "new", ju = Os ? null : w.lines(l), Ru = ju && !w.claiming() ? ju : [...ju ?? [], ...S.banner(l, { bare: !!Os || qi === "gift" || qi === "arriving" })], Oc = _s && (S.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? vr(_s, S.pendingCode()) : [];
    Os || (Yt.unshift(...Ru), Yt.push(...yn(f)), Yt.unshift(...Oc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && Yt.unshift(B("p", `This is ${Ae(f.creditedTo)}'s listening wallet. Plays and likes count for ${Ae(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Yt);
    const zu = document.querySelector(".ppp-switch");
    if (zu) {
      const nt = L.latest(), $t = f.slot > 0, re = ["fund", "ready", "over"].includes(f.step) && ($t || !!nt);
      if (zu.hidden = !re, re) {
        const Qe = (wr, Fc, jc, qu) => {
          const Ji = te("", qu, "ppp-tab");
          return Ji.setAttribute("aria-pressed", String(jc)), Ji.append(B("span", wr, "tt"), B("span", Fc === void 0 ? "…" : `${Pe(Fc).toLocaleString()} plays`, "ts")), Ji.disabled = !!f.busy, Ji;
        }, Ka = $t ? ((Up = (Hp = f.gift) == null ? void 0 : Hp.player) == null ? void 0 : Up.title) ?? "Album" : nt.title, ho = te("View all albums" + (L.count() > 1 ? ` (${L.count()})` : ""), () => {
          if (Gi()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const wr = document.querySelector(".ppp-shelf");
          wr && (wr.hidden = !1, wr.open = !wr.open, ho.setAttribute("aria-expanded", String(wr.open)), wr.open && requestAnimationFrame(() => wr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        ho.setAttribute("aria-expanded", String(!!((Op = document.querySelector(".ppp-shelf")) != null && Op.open))), zu.replaceChildren(
          Qe("🎧 My player", $t ? (Dp = f.likeFunds) == null ? void 0 : Dp.balance : f.balance, !$t, () => {
            $t && c.openAlbum(0);
          }),
          Qe("💿 " + Ka, $t ? f.balance : void 0, $t, () => {
            !$t && nt && c.openAlbum(nt.slot);
          }),
          ho
        );
      }
    }
    const fo = L.render(f), Yi = document.querySelector(".ppp-shelf"), Wi = Gi() ? document.getElementById("shelfBox") : null;
    if (Wi)
      L.count() > 6 ? Wi.dataset.many = "1" : delete Wi.dataset.many, fo ? Wi.firstChild !== fo && Wi.replaceChildren(fo) : Wi.replaceChildren(), Yi && (Yi.hidden = !0), H(!!fo);
    else if (Yi) {
      Yi.hidden = !fo;
      const nt = Yi.querySelector("summary");
      nt && (nt.textContent = L.count() > 0 ? `♪ My albums (${L.count()})` : "♪ My albums");
      const $t = Yi.querySelector(".ppp-shelf-body");
      fo && $t && !$t.contains(fo) && $t.replaceChildren(fo);
    }
    const Ga = S.renderFold(l);
    if (s(".ppp-gifts").hidden = !Ga, Ga && !s(".ppp-gift-body").contains(Ga) && s(".ppp-gift-body").replaceChildren(Ga), Ga && Qs) {
      Qs = !1;
      const nt = s(".ppp-gifts");
      nt.open = !0, requestAnimationFrame(() => nt.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Dc = document.querySelector("#ppp .ppp-featured");
    if (Dc) {
      const nt = f.step === "ready" ? z.render() : null;
      Dc.hidden = !nt, nt && Dc.firstChild !== nt && Dc.replaceChildren(nt);
    }
    const Vu = document.querySelector("#ppp .ppp-release-in-slot");
    if (Vu) {
      const nt = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : M.banner();
      Vu.hidden = !nt.length, Vu.replaceChildren(...nt);
    }
    const Zi = document.querySelector("#ppp .ppp-release");
    if (Zi) {
      const nt = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : M.fold();
      if (Zi.hidden = !nt, nt) {
        const $t = document.activeElement instanceof HTMLElement && Zi.contains(document.activeElement) ? document.activeElement : null, re = ((Fp = Zi.querySelector(".ppp-release-songs")) == null ? void 0 : Fp.scrollTop) ?? 0;
        (jp = Zi.querySelector(".ppp-release-body")) == null || jp.replaceChildren(...nt);
        const Qe = Zi.querySelector(".ppp-release-songs");
        Qe && re && (Qe.scrollTop = re), $t && $t.isConnected && document.activeElement !== $t && $t.focus({ preventScroll: !0 });
      }
    }
    s2(f);
    const Gu = document.querySelector("#ppp .ppp-yours");
    if (Gu) {
      const nt = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      Gu.hidden = !nt;
      const $t = Gu.querySelector(".ppp-yours-body");
      if (nt && $t && $t.getAttribute("data-for") !== f.listening) {
        $t.setAttribute("data-for", f.listening);
        const re = (qu, ...Ji) => {
          const Rp = B("details", "", "ppp-yours-item");
          return Rp.append(B("summary", qu), ...Ji), Rp;
        }, Qe = B("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        Qe.append(B("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Ka = B("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), ho = B("p");
        ho.append(Je("Find a name at BNS One →", "https://bns.one"));
        const wr = B("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Fc = B("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), jc = B("p");
        jc.append(Je("See the giveaway →", "https://xtrata.xyz/giveaway")), $t.replaceChildren(
          re("Give your player a name", Qe, Ka, B("p", f.listening, "ppp-addr-full"), Br("copy-yours-address", "Copy my player’s code", () => c.snapshot().listening || "", "tiny", () => xe(c.snapshot())), ho),
          re("Link it to a wallet you already have", wr),
          re("Bring a friend in", Fc, jc)
        );
      }
    }
    s(".ppp-body").replaceChildren(...De), s(".ppp-actions").replaceChildren(...Ge), s(".ppp-actions2").replaceChildren(...Jn);
    const Ku = f.busy || f.message || "", Sp = s(".ppp-msg"), Xu = Ku && Yt.some((nt) => (nt.textContent ?? "").startsWith(Ku.replace(/[.✓\s]+$/, ""))) ? "" : Ku, vp = !Xu && !f.error ? f.notice : D && !Xu ? f.error : "";
    Sp.textContent = Xu || vp, Sp.classList.toggle("is-warn", !!vp), s(".ppp-err").textContent = D ? "" : f.error;
    const a2 = f.entries.filter((nt) => nt.kind === "play");
    s(".ppp-recent").hidden = !f.entries.length, s(".ppp-recent-list").replaceChildren(...a2.slice(0, 5).map((nt) => {
      const $t = B("li"), re = nt.status === "confirmed" ? "ok" : nt.status === "failed" ? "bad" : "warn";
      return $t.append(B("span", "", "d " + re), B("span", Ns(nt), "t"), B("span", cs(nt.created), "ppp-mute")), nt.txid && $t.append(Je("tx", oe(nt.txid))), $t;
    })), r2(f), s(".ppp-wallets").hidden = !(Xi.childElementCount || Jn.length), s(".ppp-more").hidden = !De.length;
    const kp = s(".ppp-history");
    kp.hidden = !f.entries.length, f.entries.length && kr(), kp.replaceChildren(B("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((nt) => {
      const $t = B("div", "", "ppp-row"), re = nt.kind === "play" ? [B("span", Ns(nt), "ppp-song"), B("span", ` · ${Jr(BigInt(nt.amount))} STX to ${Ae(nt.recipient)}`, "ppp-mute")] : nt.kind === "like" ? [B("span", `${nt.liked ? "♥ Liked" : "Unliked"} ${Ns(nt)}`, "ppp-song"), B("span", ` · for ${f.linked ? Ae(f.linked) : "this listening wallet"}`, "ppp-mute")] : [B("span", `Returned ${Jr(BigInt(nt.amount))} STX`, "ppp-song"), B("span", ` to ${Ae(nt.recipient)}`, "ppp-mute")];
      return $t.append(
        B("span", Ri[nt.status] || nt.status, "ppp-status " + (to[nt.status] || "")),
        ...re,
        B("span", ` · ${new Date(nt.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), nt.txid && $t.append(Je("tx ↗", oe(nt.txid))), $t;
    })), A == null || A.render(Os ? Du(f, Os, [...Oc, ...Ru]) : null), P(f, !!Os, i2 ? [...Oc, ...Ru] : Oc, qi), n2(f, !!Os || !!(jt != null && jt.showing())), o2(f, Os), st.isOpen() && st.refresh(), pp();
    const Ap = (uo == null ? void 0 : uo.mode) === "open" ? null : Tn(f);
    ce == null || ce.render((uo == null ? void 0 : uo.mode) === "open" ? Du(f, uo, []) : Ap ? { ...Du(f, { mode: "open", player: Ap }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Gi() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Uc(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && ee({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const g = S.incomingAlbum();
    if (g) return { mode: "arrive", player: g.player, from: g.from, offered: g.plays };
    const y = ie();
    return y && (l.step === "locked" || Mt && l.step === "loading") ? { mode: "locked", player: y.player } : null;
  }
  const Ra = (l, g, y, f, D) => `/awards/${l.id}#${new URLSearchParams({ n: String(g), a: y, ...D ? { b: D } : {}, p: String(f), s: Ry(ey, g, y) })}`;
  function Ki(l) {
    const g = l.award;
    return !g || !["ready", "fund", "over", "link"].includes(l.step) ? null : g.claimTx ? at ? "making" : null : g.state === "claimed" ? at && g.inscription !== void 0 ? "yours" : null : g.state !== "ready" || wt || l.step === "link" && R !== "have" ? null : R === "making" || R === "yours" ? "ready" : R;
  }
  function n2(l, g) {
    if (!C) return;
    const y = l.award, f = y != null && y.cls && bl(y.cls) ? fi(y.cls) : null, D = l.slot === 0 ? l.listening : l.root, ct = g || !y || !f || !D || y.number === void 0 ? null : Ki(l);
    if (!ct || !y || !f || !D) {
      C.render(null, g);
      return;
    }
    ct === "have" && l.linked && !_t && (_t = !0, c.awardRefresh());
    const kt = typeof y.name == "string" && y.name ? y.name : null, St = [];
    l.error && St.push(B("p", l.error, "ppp-warn"));
    const ne = (Oe) => {
      R = Oe, Oe === "name" && (at = !0), xe(c.snapshot());
    };
    C.render({
      screen: ct,
      tier: f,
      number: y.number,
      need: y.need ?? 0,
      player: D,
      name: y.name,
      inscription: y.inscription,
      art: ct === "yours" && y.inscription !== void 0 ? `/i/${y.inscription}` : Ra(f, y.number, D, y.need ?? 0, kt),
      claimLink: y.claimTx ? oe(y.claimTx) : void 0,
      status: St,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Ae(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Br("award-player-address", "Copy my player’s address", () => D, "tiny", () => xe(c.snapshot())),
      go: ne,
      claim: (Oe) => {
        at = !0, c.claimAward(Oe);
      },
      refresh: () => void c.awardRefresh(),
      connect: () => {
        var Oe;
        return (Oe = document.getElementById("radio-wallet-connect")) == null ? void 0 : Oe.click();
      },
      link: () => void c.link(),
      later: () => {
        wt = !0;
        try {
          localStorage.setItem(G, String(Date.now()));
        } catch {
        }
        xe(c.snapshot());
      },
      done: () => {
        at = !1, R = "ready", xe(c.snapshot());
      }
    }, g);
  }
  function r2(l) {
    const g = document.querySelector("#ppp .ppp-paid");
    if (!g) return;
    const y = document.documentElement, f = l.entries.filter((St) => St.kind === "play" && !["failed", "cancelled"].includes(St.status)), D = y.hasAttribute("data-skin") && !y.hasAttribute("data-view") && f.length > 0;
    if (Zn = D, g.hidden = !D, !D) {
      g.replaceChildren();
      return;
    }
    kr();
    const ct = B("ol");
    for (const St of f.slice(0, Mn ? Or : Zs)) {
      const { title: ne, artist: Oe } = ds(St.song, St), Et = ne || `Song #${St.song}`, Ft = B("li", "", "ppp-paid__row"), qt = B("span", "", "ppp-paid__art"), Dt = Ro(String(St.song));
      if (Dt) {
        const an = document.createElement("img");
        an.src = Dt, an.alt = "", an.decoding = "async", qt.append(an);
      } else
        qt.textContent = "♪", qt.setAttribute("aria-hidden", "true");
      const ze = B("span", "", "ppp-paid__t");
      if (ze.append(B("b", Et), B("span", [Oe, Zo(St.created)].filter(Boolean).join(" · "))), Ft.append(qt, ze), St.status === "confirmed" && St.txid) {
        const an = Je("Receipt", oe(St.txid));
        an.className = "ppp-paid__r", an.setAttribute("aria-label", `Receipt for ${Et}`), Ft.append(an);
      } else Ft.append(B("span", St.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ct.append(Ft);
    }
    const kt = [B("h4", "Who you have paid"), ct];
    if (f.length > Zs) {
      const St = te(Mn ? "Show fewer" : `Show more (${Math.min(f.length, Or) - Zs})`, () => {
        Mn = !Mn, xe(c.snapshot());
      }, "ppp-paid__more");
      kt.push(St);
    }
    kt.push(B("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), g.replaceChildren(...kt);
  }
  function s2(l) {
    var Ft;
    const g = document.querySelector("#ppp .ppp-award");
    if (!g) return;
    const y = l.award, f = l.slot === 0 ? l.listening : l.root, D = y != null && y.cls && bl(y.cls) ? fi(y.cls) : null, ct = !!y && !!D && !!f && ["ready", "fund", "over"].includes(l.step) && !(y.state === "unavailable" && y.number === void 0);
    if (g.hidden = !ct, !ct || !y || !D || !f) {
      g.replaceChildren();
      return;
    }
    const kt = JSON.stringify([y, f, !!l.busy]);
    if (g.getAttribute("data-sig") === kt) return;
    g.setAttribute("data-sig", kt);
    const St = (qt) => {
      const Dt = B("p", "", "ppp-award__h");
      return Dt.append(B("b", `${D.mark} Music Hero award`), B("span", qt)), Dt;
    }, ne = `No. ${String(y.number ?? 0).padStart(4, "0")}`, Oe = (qt) => {
      const Dt = B("div", "", "ppp-award__art"), ze = document.createElement("iframe");
      return ze.src = qt, ze.title = `${D.name} record`, ze.setAttribute("sandbox", "allow-scripts"), ze.setAttribute("loading", "lazy"), Dt.append(ze), Dt;
    }, Et = [];
    if (y.state === "claimed") {
      if (Et.push(St(`${D.name} record · ${ne}`)), y.inscription !== void 0 && Et.push(Oe(`/i/${y.inscription}`)), Et.push(B("p", y.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : y.holds === null || y.holds === void 0 ? `Yours: Xtrata inscription #${y.inscription}.` : `Yours for good: Xtrata inscription #${y.inscription}. It gives your player its ${D.name} colours.`, y.holds === !1 ? "ppp-mute" : "ppp-ok")), y.inscription !== void 0) {
        const qt = B("p");
        qt.append(Je("Open it full screen ↗", `/i/${y.inscription}`)), Et.push(qt);
      }
      if (y.sendTx) {
        const qt = B("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        qt.append(Je("View", oe(y.sendTx))), Et.push(qt);
      } else if (y.holds === !0 && y.inscription !== void 0) {
        const qt = B("details", "", "ppp-award__send"), Dt = document.createElement("input");
        Dt.type = "text", Dt.placeholder = "SP… address to send it to", Dt.autocomplete = "off", Dt.spellcheck = !1, Dt.setAttribute("aria-label", "Address to send your record to");
        const ze = te("Send my record…", () => void c.sendAward(Dt.value), "");
        ze.disabled = !!l.busy, qt.append(
          B("summary", "Send this record to someone"),
          B("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          Dt,
          ze
        ), Et.push(qt);
      }
    } else if (y.claimTx) {
      Et.push(St(`${D.name} record · ${ne}`));
      const qt = B("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      qt.append(Je("View", oe(y.claimTx))), Et.push(qt);
    } else if (y.state === "ready") {
      Et.push(St(`${D.name} record · ${ne}`));
      const qt = typeof y.name == "string" && y.name ? y.name : null, Dt = new URLSearchParams({ n: String(y.number), a: f, ...qt ? { b: qt } : {}, p: String(y.need), s: Ry(ey, y.number, f) });
      Et.push(Oe(`/awards/${D.id}#${Dt}`)), Et.push(B("p", `Your ${D.name} record is ready. You have paid artists for ${(Ft = y.need) == null ? void 0 : Ft.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const ze = B("div", "", "ppp-award__row");
      qt ? (Et.push(B("p", `Its plaque will carry ${qt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), ze.append(te("Claim my record", () => {
        at = !0, c.claimAward("auto");
      }, "primary"), te("Use my address only", () => {
        at = !0, c.claimAward("none");
      }, "quiet"))) : y.name === null ? (Et.push(B("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), ze.append(te("Claim my record", () => {
        at = !0, c.claimAward("none");
      }, "primary"), te("Check for a name again", () => void c.awardRefresh(), "quiet"))) : (Et.push(B("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), ze.append(te("Check for a name again", () => void c.awardRefresh(), "primary"), te("Claim with my address only", () => void c.claimAward("none"), "quiet"))), ze.querySelectorAll("button").forEach((an) => {
        an.disabled = !!l.busy;
      }), Et.push(ze, B("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (y.state === "earning" && y.have !== void 0 && y.need) {
      Et.push(St(`${y.have.toLocaleString()} of ${y.need.toLocaleString()} paid plays`));
      const qt = B("div", "", "ppp-award__bar"), Dt = document.createElement("i");
      Dt.style.width = `${Math.min(100, Math.round(y.have / y.need * 100))}%`, qt.append(Dt);
      const ze = y.need - y.have;
      Et.push(qt, B("p", `${ze.toLocaleString()} more ${ze === 1 ? "play" : "plays"} and your ${D.name} record is yours to claim.`, "ppp-mute"));
    } else
      Et.push(St(`${D.name} record · ${ne}`)), Et.push(B("p", y.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : y.state === "class-full" || y.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    g.replaceChildren(...Et);
  }
  function o2(l, g) {
    var St;
    const y = document.querySelector(".ppp-skin");
    if (!y) return;
    if (!g && (C != null && C.showing()) && ((St = l.award) != null && St.cls) && bl(l.award.cls) && (l.busy || l.armed)) {
      const ne = fi(l.award.cls), Oe = B("span", "", "ppp-skin__t");
      Oe.append(B("b", `${ne.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), B("span", "Xtrata Music Hero")), y.hidden = !1, y.replaceChildren(B("span", ne.mark, "ppp-skin__art ppp-skin__art--none"), Oe);
      return;
    }
    const f = !!g && (!!l.busy || l.armed);
    if (y.hidden = !f, !f || !g) {
      y.replaceChildren();
      return;
    }
    const D = ic(g.player.cover), ct = D ? B("img", "", "ppp-skin__art") : B("span", "♪", "ppp-skin__art ppp-skin__art--none");
    D && (ct.src = D, ct.alt = "");
    const kt = B("span", "", "ppp-skin__t");
    kt.append(B("b", g.player.title), B("span", g.mode === "arrive" && g.from ? `A gift from ${g.from}` : g.player.subtitle || "Your album")), y.replaceChildren(ct, kt);
  }
  function Du(l, g, y) {
    var ne, Oe, Et, Ft, qt;
    const f = !!l.busy || l.armed, D = [...y];
    l.depositPending && l.arrival && D.push(Nn(l.arrival)), l.error ? D.push(B("p", l.error, l.error === iu ? "ppp-warn" : "ppp-bad")) : l.message && !f ? D.push(B("p", l.message, "ppp-cyan")) : l.notice && D.push(B("p", l.notice, "ppp-warn")), g.mode === "open" && Ie && ((ne = l.likeFunds) != null && ne.album) && l.likeFunds.low && !l.likeFunds.pending && D.push(B("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ct = "Kept on this device with Face ID or your passkey. No app or account needed.", kt = null, St = null;
    if (g.mode === "locked")
      kt = { label: "Continue listening", run: () => {
        Mt = ie(), c.unlock();
      } }, St = { label: "Use a different passkey", run: () => {
        Mt = null, c.unlock(!0);
      } };
    else if (g.mode === "arrive")
      if (l.step === "intro" && kl(K) && K.album === g.player.id) {
        const Dt = window.XtrataRadio, ze = Kr(g.player)[0], an = K.phase === "playing";
        kt = { label: an && !!((Et = (Oe = Dt == null ? void 0 : Dt.getState) == null ? void 0 : Oe.call(Dt)) != null && Et.playing) ? "Pause" : an ? "Carry on" : "Play the first song", run: () => {
          var ao, Us;
          an ? (ao = Dt == null ? void 0 : Dt.playPause) == null || ao.call(Dt) : ze && ((Us = Dt == null ? void 0 : Dt.playToken) == null || Us.call(Dt, ze.id));
        } }, St = { label: "Make my player and hear it all", run: () => void c.create() }, ct = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const Dt = K.phase === "done" && K.album === g.player.id;
        Dt && !D.length && D.push(B("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), kt = { label: Dt ? "Keep listening" : "Open album", run: () => void c.create() }, St = { label: "I've used Xtrata Music here before", run: () => void c.unlock(!0) };
      } else l.step === "locked" ? (kt = { label: "Open album", run: () => void c.unlock() }, St = { label: "Use a different passkey", run: () => void c.unlock(!0) }) : l.step === "unsupported" ? D.push(B("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : D.length || D.push(B("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: g.mode,
      player: g.player,
      from: g.from,
      offered: g.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: g.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: g.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: D,
      primary: kt,
      secondary: St,
      hint: kt ? ct : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: Ct(l),
      topUps: Bl,
      canMake: !!((qt = (Ft = l.gate) == null ? void 0 : Ft.gifts) != null && qt.admin)
    };
  }
  const io = document.getElementById("findBox"), dp = document.getElementById("findBody"), za = io && dp ? PT(dp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => BT(l == null ? void 0 : l.tracks, (g, y) => ({ title: hy(g, us(y.title) ? "" : y.title), artist: dy(g, y.artist || "") }))),
    play: (l) => {
      var g, y;
      (y = (g = window.XtrataRadio) == null ? void 0 : g.playToken) == null || y.call(g, l);
    },
    current: () => {
      var g, y, f, D;
      const l = Number((D = (f = (y = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : y.call(g)) == null ? void 0 : f.nowPlaying) == null ? void 0 : D.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = c.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var g, y;
      return !!((y = (g = window.XtrataRadio) == null ? void 0 : g.isExplicit) != null && y.call(g, l));
    },
    liked: (l) => hp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => b(0)
  }) : null;
  io == null || io.addEventListener("toggle", () => {
    io.open && (za == null || za.load());
  });
  let fp = "";
  const hp = () => {
    var g, y, f;
    const l = (f = (y = (g = window.XtrataRadio) == null ? void 0 : g.getState) == null ? void 0 : y.call(g)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((D) => Number(D == null ? void 0 : D.tokenId)).filter(Number.isSafeInteger) : []);
  }, pp = () => {
    var g, y, f, D, ct;
    if (!za || !(io != null && io.open)) return;
    const l = `${!!((g = c.snapshot().albumLock) != null && g.locked)}|${((ct = (D = (f = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : f.call(y)) == null ? void 0 : D.nowPlaying) == null ? void 0 : ct.tokenId) ?? ""}|${[...hp()].sort((kt, St) => kt - St).join(",")}`;
    l !== fp && (fp = l, za.refresh());
  }, Fu = /* @__PURE__ */ new Map();
  let gp = !1, yp = "";
  const wp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((g) => {
      const y = g == null ? void 0 : g.nowPlaying;
      y && Number.isSafeInteger(Number(y.tokenId)) && Fu.set(Number(y.tokenId), { title: y.title || void 0, artist: y.artist || void 0 });
      const f = `${(y == null ? void 0 : y.tokenId) ?? ""}|${!!(g != null && g.playing)}`;
      if (f !== yp && (yp = f, z.render()), pp(), mt) {
        const D = `${(y == null ? void 0 : y.tokenId) ?? ""}|${!!(g != null && g.playing)}`;
        D !== et && (et = D, xe(c.snapshot()));
      }
      if (kl(K)) {
        const D = !!(g != null && g.playing);
        ft({ kind: "now", track: y && y.tokenId != null ? String(y.tokenId) : null, playing: D, at: Date.now() }), D !== gp && (gp = D, xe(c.snapshot()));
      }
    }), !0) : !1;
  };
  if (!wp()) {
    const l = setInterval(() => {
      wp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const g = l.detail;
    if (kl(K) && ft({ kind: "listened", at: Date.now() }), g && Number.isSafeInteger(g.song) && typeof g.id == "string" && /^[0-9a-f]{32}$/.test(g.id)) {
      kr();
      const y = ds(g.song, Fu.get(g.song));
      c.onListened({ song: g.song, id: g.id, title: y.title || void 0, artist: y.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void c.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || c.refresh();
  }), setInterval(() => {
    !document.hidden && (e || c.snapshot().step !== "off") && c.refresh();
  }, 15e3), c.refresh();
}
const XT = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", qT = () => {
  const t = !!window.chrome, e = window.navigator, n = e.vendor, r = typeof window.opr < "u", s = e.userAgent.includes("Edge"), o = /CriOS/.exec(e.userAgent), i = e.userAgent.includes("Mobile");
  return o ? !1 : t !== null && typeof t < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, YT = () => qT() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, WT = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, ZT = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', e2 = class {
  constructor(t) {
    M8(this, t), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(t) {
    this.persistSelection && Qk(t), this.callback(vu(t));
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
    var r, s, o, i, a, c, d, h, u, w;
    return n === "IOS" ? (s = (r = t.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(t)) !== null && s !== void 0 ? s : t.webUrl : e === "Chrome" ? (i = (o = t.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(t)) !== null && i !== void 0 ? i : t.webUrl : e === "Firefox" ? (c = (a = t.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(t)) !== null && c !== void 0 ? c : t.webUrl : n === "Android" ? (h = (d = t.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(t)) !== null && h !== void 0 ? h : t.webUrl : (w = (u = this.getBrowserUrl(t)) !== null && u !== void 0 ? u : t.webUrl) !== null && w !== void 0 ? w : this.getMobileUrl(t);
  }
  render() {
    const t = YT(), e = WT(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return ae("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, ae("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), ae("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, ae("div", { class: "flex flex-col space-y-[10px]" }, ae("div", { class: "flex items-center" }, ae("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), ae("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, ae("span", { class: "sr-only" }, "Close popup"), ae("img", { src: XT }))), r ? ae("p", null, "Select the wallet you want to connect to.") : ae("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !e && !t && ae("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && ae("div", { class: "mt-6" }, ae("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), ae("ul", { class: "space-y-3" }, this.installedProviders.map((o) => ae("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ae("div", { class: "aspect-square basis-9 overflow-hidden" }, ae("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ae("div", { class: "flex-1" }, ae("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && ae("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), ae("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && ae("div", { class: "mt-6" }, r ? ae("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : ae("div", { class: "mb-5 flex justify-between" }, ae("p", { class: "text-sm font-medium" }, "Recommended wallets"), ae("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, ae("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, ae("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), ae("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), ae("p", null, "What is a wallet? ", ae("span", { class: "align-text-bottom text-[9px]" }, "↗")))), ae("ul", { class: "space-y-3" }, n.map((o) => ae("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, ae("div", { class: "aspect-square basis-9 overflow-hidden" }, ae("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), ae("div", { class: "flex-1" }, ae("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && ae("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, t, e) && ae("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, t, e), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return p8(this);
  }
};
e2.style = ZT;
const JT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: e2
}, Symbol.toStringTag, { value: "Module" }));

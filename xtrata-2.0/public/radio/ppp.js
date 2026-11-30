var Q1 = Object.defineProperty;
var e2 = (e, t, n) => t in e ? Q1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ja = (e, t, n) => e2(e, typeof t != "symbol" ? t + "" : t, n);
var ar = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Dy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Fy(e) {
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
      typeof ar < "u" && ar || {}, r = {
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
            var M = b.shift();
            return { done: M === void 0, value: M };
          }
        };
        return r.iterable && (C[Symbol.iterator] = function() {
          return C;
        }), C;
      }
      function f(b) {
        this.map = {}, b instanceof f ? b.forEach(function(C, M) {
          this.append(M, C);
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
        var M = this.map[b];
        this.map[b] = M ? M + ", " + C : C;
      }, f.prototype.delete = function(b) {
        delete this.map[a(b)];
      }, f.prototype.get = function(b) {
        return b = a(b), this.has(b) ? this.map[b] : null;
      }, f.prototype.has = function(b) {
        return this.map.hasOwnProperty(a(b));
      }, f.prototype.set = function(b, C) {
        this.map[a(b)] = c(C);
      }, f.prototype.forEach = function(b, C) {
        for (var M in this.map)
          this.map.hasOwnProperty(M) && b.call(C, this.map[M], M, this);
      }, f.prototype.keys = function() {
        var b = [];
        return this.forEach(function(C, M) {
          b.push(M);
        }), d(b);
      }, f.prototype.values = function() {
        var b = [];
        return this.forEach(function(C) {
          b.push(C);
        }), d(b);
      }, f.prototype.entries = function() {
        var b = [];
        return this.forEach(function(C, M) {
          b.push([M, C]);
        }), d(b);
      }, r.iterable && (f.prototype[Symbol.iterator] = f.prototype.entries);
      function u(b) {
        if (!b._noBody) {
          if (b.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          b.bodyUsed = !0;
        }
      }
      function g(b) {
        return new Promise(function(C, M) {
          b.onload = function() {
            C(b.result);
          }, b.onerror = function() {
            M(b.error);
          };
        });
      }
      function y(b) {
        var C = new FileReader(), M = g(C);
        return C.readAsArrayBuffer(b), M;
      }
      function S(b) {
        var C = new FileReader(), M = g(C), N = /charset=([A-Za-z0-9_-]+)/.exec(b.type), ee = N ? N[1] : "utf-8";
        return C.readAsText(b, ee), M;
      }
      function m(b) {
        for (var C = new Uint8Array(b), M = new Array(C.length), N = 0; N < C.length; N++)
          M[N] = String.fromCharCode(C[N]);
        return M.join("");
      }
      function E(b) {
        if (b.slice)
          return b.slice(0);
        var C = new Uint8Array(b.byteLength);
        return C.set(new Uint8Array(b)), C.buffer;
      }
      function _() {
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
            return S(this._bodyBlob);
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
      var H = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(b) {
        var C = b.toUpperCase();
        return H.indexOf(C) > -1 ? C : b;
      }
      function I(b, C) {
        if (!(this instanceof I))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        C = C || {};
        var M = C.body;
        if (b instanceof I) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, C.headers || (this.headers = new f(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !M && b._bodyInit != null && (M = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = C.credentials || this.credentials || "same-origin", (C.headers || !this.headers) && (this.headers = new f(C.headers)), this.method = A(C.method || this.method || "GET"), this.mode = C.mode || this.mode || null, this.signal = C.signal || this.signal || function() {
          if ("AbortController" in n) {
            var G = new AbortController();
            return G.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && M)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(M), (this.method === "GET" || this.method === "HEAD") && (C.cache === "no-store" || C.cache === "no-cache")) {
          var N = /([?&])_=[^&]*/;
          if (N.test(this.url))
            this.url = this.url.replace(N, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var ee = /\?/;
            this.url += (ee.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      I.prototype.clone = function() {
        return new I(this, { body: this._bodyInit });
      };
      function B(b) {
        var C = new FormData();
        return b.trim().split("&").forEach(function(M) {
          if (M) {
            var N = M.split("="), ee = N.shift().replace(/\+/g, " "), G = N.join("=").replace(/\+/g, " ");
            C.append(decodeURIComponent(ee), decodeURIComponent(G));
          }
        }), C;
      }
      function K(b) {
        var C = new f(), M = b.replace(/\r?\n[\t ]+/g, " ");
        return M.split("\r").map(function(N) {
          return N.indexOf(`
`) === 0 ? N.substr(1, N.length) : N;
        }).forEach(function(N) {
          var ee = N.split(":"), G = ee.shift().trim();
          if (G) {
            var ge = ee.join(":").trim();
            try {
              C.append(G, ge);
            } catch (ie) {
              console.warn("Response " + ie.message);
            }
          }
        }), C;
      }
      _.call(I.prototype);
      function Z(b, C) {
        if (!(this instanceof Z))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (C || (C = {}), this.type = "default", this.status = C.status === void 0 ? 200 : C.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = C.statusText === void 0 ? "" : "" + C.statusText, this.headers = new f(C.headers), this.url = C.url || "", this._initBody(b);
      }
      _.call(Z.prototype), Z.prototype.clone = function() {
        return new Z(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new f(this.headers),
          url: this.url
        });
      }, Z.error = function() {
        var b = new Z(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var re = [301, 302, 303, 307, 308];
      Z.redirect = function(b, C) {
        if (re.indexOf(C) === -1)
          throw new RangeError("Invalid status code");
        return new Z(null, { status: C, headers: { location: b } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(C, M) {
          this.message = C, this.name = M;
          var N = Error(C);
          this.stack = N.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function q(b, C) {
        return new Promise(function(M, N) {
          var ee = new I(b, C);
          if (ee.signal && ee.signal.aborted)
            return N(new t.DOMException("Aborted", "AbortError"));
          var G = new XMLHttpRequest();
          function ge() {
            G.abort();
          }
          G.onload = function() {
            var T = {
              statusText: G.statusText,
              headers: K(G.getAllResponseHeaders() || "")
            };
            ee.url.indexOf("file://") === 0 && (G.status < 200 || G.status > 599) ? T.status = 200 : T.status = G.status, T.url = "responseURL" in G ? G.responseURL : T.headers.get("X-Request-URL");
            var V = "response" in G ? G.response : G.responseText;
            setTimeout(function() {
              M(new Z(V, T));
            }, 0);
          }, G.onerror = function() {
            setTimeout(function() {
              N(new TypeError("Network request failed"));
            }, 0);
          }, G.ontimeout = function() {
            setTimeout(function() {
              N(new TypeError("Network request timed out"));
            }, 0);
          }, G.onabort = function() {
            setTimeout(function() {
              N(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function ie(T) {
            try {
              return T === "" && n.location.href ? n.location.href : T;
            } catch {
              return T;
            }
          }
          if (G.open(ee.method, ie(ee.url), !0), ee.credentials === "include" ? G.withCredentials = !0 : ee.credentials === "omit" && (G.withCredentials = !1), "responseType" in G && (r.blob ? G.responseType = "blob" : r.arrayBuffer && (G.responseType = "arraybuffer")), C && typeof C.headers == "object" && !(C.headers instanceof f || n.Headers && C.headers instanceof n.Headers)) {
            var Je = [];
            Object.getOwnPropertyNames(C.headers).forEach(function(T) {
              Je.push(a(T)), G.setRequestHeader(T, c(C.headers[T]));
            }), ee.headers.forEach(function(T, V) {
              Je.indexOf(V) === -1 && G.setRequestHeader(V, T);
            });
          } else
            ee.headers.forEach(function(T, V) {
              G.setRequestHeader(V, T);
            });
          ee.signal && (ee.signal.addEventListener("abort", ge), G.onreadystatechange = function() {
            G.readyState === 4 && ee.signal.removeEventListener("abort", ge);
          }), G.send(typeof ee._bodyInit > "u" ? null : ee._bodyInit);
        });
      }
      return q.polyfill = !0, n.fetch || (n.fetch = q, n.Headers = f, n.Request = I, n.Response = Z), t.Headers = f, t.Request = I, t.Response = Z, t.fetch = q, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : ar);
})();
const t2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function n2(e, t) {
  const n = {};
  return Object.assign(n, t2, t), await fetch(e, n);
}
function r2(e) {
  let t = n2, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function s2(...e) {
  const { fetchLib: t, middlewares: n } = r2(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var fa;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(fa || (fa = {}));
var pi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(pi || (pi = {}));
var Dp;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Dp || (Dp = {}));
const o2 = "https://api.mainnet.hiro.so", i2 = "https://api.testnet.hiro.so", a2 = "http://localhost:3999", c2 = ["mainnet", "testnet", "devnet", "mocknet"];
let ha = class {
  constructor(t) {
    this.version = pi.Mainnet, this.chainId = fa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === pi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? s2();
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
ha.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Ud();
    case "testnet":
      return new l2();
    case "devnet":
      return new u2();
    case "mocknet":
      return new jy();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${c2.join(", ")}`);
  }
};
ha.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ha.fromName(e);
let Ud = class extends ha {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? o2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = pi.Mainnet, this.chainId = fa.Mainnet;
  }
}, l2 = class extends ha {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? i2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = pi.Testnet, this.chainId = fa.Testnet;
  }
}, jy = class extends ha {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? a2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = pi.Testnet, this.chainId = fa.Testnet;
  }
};
const u2 = jy, Ry = "xtrata.wallet.bridge.v1", d2 = (e) => typeof e == "object" && e !== null && e.protocol === Ry, f2 = (e) => d2(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", h2 = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class Ra extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const Fp = 12e4;
class p2 {
  constructor(t) {
    ja(this, "pending", /* @__PURE__ */ new Map());
    ja(this, "listenTarget");
    ja(this, "closed", !1);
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
    ja(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !f2(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new Ra("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new Ra("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Ra("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = h2(), o = { protocol: Ry, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const c = setTimeout(() => {
        this.pending.delete(s), a(
          new Ra(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? Fp}ms.`
          )
        );
      }, this.options.timeoutMs ?? Fp);
      this.pending.set(s, { resolve: i, reject: a, timer: c }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Ra("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const g2 = ["SP", "SM"], y2 = ["ST", "SN"], w2 = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return g2.includes(n) ? "mainnet" : y2.includes(n) ? "testnet" : null;
}, m2 = () => {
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
}, b2 = () => typeof window > "u" || !window.localStorage ? m2() : window.localStorage, Ku = "xtrata.v15.1.wallet.session", jp = "mainnet", Tl = { isConnected: !1 }, x2 = (e) => e.address ? w2(e.address) ?? e.network : e.network, zy = (e) => !e.isConnected || !e.address ? { ...Tl } : x2(e) !== jp ? { ...Tl } : {
  isConnected: !0,
  address: e.address,
  network: jp,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, S2 = (e) => {
  if (!e)
    return { ...Tl };
  try {
    const t = JSON.parse(e);
    return zy(t);
  } catch {
    return { ...Tl };
  }
}, v2 = (e) => {
  const t = zy(e);
  return JSON.stringify(t);
}, A2 = (e) => {
  const t = b2();
  return {
    load: () => S2(t.getItem(Ku)),
    save: (n) => {
      t.setItem(Ku, v2(n));
    },
    clear: () => {
      t.removeItem(Ku);
    }
  };
}, k2 = "https://browser.blockstack.org/auth", E2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Vy = ["store_write"], $2 = "blockstack-session", I2 = {
  logLevel: "debug"
}, Ti = {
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
Object.freeze(Ti);
class Ta extends Error {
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
class L2 extends Ta {
  constructor(t, n = "") {
    super({ code: Ti.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class Rp extends Ta {
  constructor(t = "") {
    super({ code: Ti.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class Oc extends Ta {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: Ti.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class zp extends Ta {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: Ti.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Od extends Ta {
  constructor(t) {
    super({ code: Ti.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Gy extends Ta {
  constructor(t) {
    super({ code: Ti.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const Vp = ["debug", "info", "warn", "error", "none"], Dd = {};
for (let e = 0; e < Vp.length; e++) {
  const t = Vp[e];
  Dd[t] = e;
}
class ra {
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
    return Dd[I2.logLevel] <= Dd[t];
  }
}
function C2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function T2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Xu(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function B2() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function _2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function M2(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Xf(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = _2(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    ra.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = M2(s, e.toString(), n);
    throw ra.error(o), new Error(o);
  }
  if (r)
    return {};
}
function Vo(e, t) {
  return Yf(tr(e), t);
}
function tr(e) {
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
  if (mr(e, Uint8Array))
    return BigInt(`0x${Xe(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function N2(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function Gp(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Ac(e, t = 8) {
  return (typeof e == "bigint" ? e : tr(e)).toString(16).padStart(t * 2, "0");
}
function au(e) {
  return parseInt(e, 16);
}
function Yf(e, t = 16) {
  const n = Ac(e, t);
  return Ct(n);
}
function H2(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function P2(e, t) {
  return e & BigInt(1) << t;
}
function Fd(e) {
  return U2(BigInt(`0x${Xe(e)}`), BigInt(e.byteLength * 8));
}
function U2(e, t) {
  return P2(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const O2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Xe(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += O2[n];
  return t;
}
function Ct(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = N2(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Bi(e) {
  return new TextEncoder().encode(e);
}
function kc(e) {
  return new TextDecoder().decode(e);
}
function D2(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function F2(e) {
  return String.fromCharCode.apply(null, e);
}
function j2(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Kp(e) {
  if (e.some(j2))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function ks(...e) {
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
function Sn(e) {
  return ks(...e.map((t) => typeof t == "number" ? Kp([t]) : t instanceof Array ? Kp(t) : t));
}
function mr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Ky = "https://api.mainnet.hiro.so", Xy = "https://api.testnet.hiro.so", Yy = "http://localhost:3999", R2 = "https://hub.blockstack.org", z2 = 33, Yu = 32;
function V2(e) {
  if (e.length < Yu * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Yu * 2), r = e.slice(2 + Yu * 2);
  return {
    recoveryId: au(t),
    r: n,
    s: r
  };
}
function qf(e) {
  const t = typeof e == "string" ? Ct(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function G2(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function K2(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function X2(e, t) {
  return e[t];
}
function Y2(e, t, n = 0) {
  return e[n] = t, e;
}
function q2(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function gi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const W2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Z2(e, t) {
  const n = {};
  return Object.assign(n, W2, t), await fetch(e, n);
}
function J2(e) {
  let t = Z2, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function Q2(...e) {
  const { fetchLib: t, middlewares: n } = J2(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
class qy {
  constructor(t = Vy.slice(), n = ((a) => (a = Xf("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = k2) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function jd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ex(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Wy(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function tx(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  jd(e.outputLen), jd(e.blockLen);
}
function nx(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function rx(e, t) {
  Wy(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const si = {
  number: jd,
  bool: ex,
  bytes: Wy,
  hash: tx,
  exists: nx,
  output: rx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const qu = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ds = (e, t) => e << 32 - t | e >>> t, sx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!sx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ox(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Wf(e) {
  if (typeof e == "string" && (e = ox(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Zy = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function _i(e) {
  const t = (r) => e().update(Wf(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Jy = class extends Zy {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, si.hash(t);
    const r = Wf(n);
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
    return si.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    si.exists(this), si.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const cu = (e, t, n) => new Jy(e, t).update(n).digest();
cu.create = (e, t) => new Jy(e, t);
function ix(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let Zf = class extends Zy {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = qu(this.buffer);
  }
  update(t) {
    si.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Wf(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = qu(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    si.exists(this), si.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    ix(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = qu(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const ax = (e, t, n) => e & t ^ ~e & n, cx = (e, t, n) => e & t ^ e & n ^ t & n, lx = new Uint32Array([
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
]), uo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), fo = new Uint32Array(64);
let Qy = class extends Zf {
  constructor() {
    super(64, 32, 8, !1), this.A = uo[0] | 0, this.B = uo[1] | 0, this.C = uo[2] | 0, this.D = uo[3] | 0, this.E = uo[4] | 0, this.F = uo[5] | 0, this.G = uo[6] | 0, this.H = uo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      fo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = fo[u - 15], y = fo[u - 2], S = ds(g, 7) ^ ds(g, 18) ^ g >>> 3, m = ds(y, 17) ^ ds(y, 19) ^ y >>> 10;
      fo[u] = m + fo[u - 7] + S + fo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ds(a, 6) ^ ds(a, 11) ^ ds(a, 25), y = f + g + ax(a, c, d) + lx[u] + fo[u] | 0, m = (ds(r, 2) ^ ds(r, 13) ^ ds(r, 22)) + cx(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    fo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, ux = class extends Qy {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const pa = _i(() => new Qy());
_i(() => new ux());
const dx = {}, ew = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const It = BigInt(0), rn = BigInt(1), Do = BigInt(2), tc = BigInt(3), Xp = BigInt(8), Vt = Object.freeze({
  a: It,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: rn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), Yp = (e, t) => (e + t / Do) / t, Dc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = Vt, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -rn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = Yp(o * e, t), c = Yp(-r * e, t);
    let d = xe(e - a * n - c * s, t), f = xe(-a * r - c * o, t);
    const u = d > i, g = f > i;
    if (u && (d = t - d), g && (f = t - f), d > i || f > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: u, k1: d, k2neg: g, k2: f };
  }
}, Qr = 32, yi = 32, tw = 32, Bl = Qr + 1, _l = 2 * Qr + 1;
function qp(e) {
  const { a: t, b: n } = Vt, r = xe(e * e), s = xe(r * e);
  return xe(s + t * e + n);
}
const Fc = Vt.a === It;
class Jf extends Error {
  constructor(t) {
    super(t);
  }
}
function Wp(e) {
  if (!(e instanceof Mt))
    throw new TypeError("JacobianPoint expected");
}
class Mt {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof mt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(mt.ZERO) ? Mt.ZERO : new Mt(t.x, t.y, rn);
  }
  static toAffineBatch(t) {
    const n = yx(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return Mt.toAffineBatch(t).map(Mt.fromAffine);
  }
  equals(t) {
    Wp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, c = xe(s * s), d = xe(a * a), f = xe(n * d), u = xe(o * c), g = xe(xe(r * a) * d), y = xe(xe(i * s) * c);
    return f === u && g === y;
  }
  negate() {
    return new Mt(this.x, xe(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = xe(t * t), o = xe(n * n), i = xe(o * o), a = t + o, c = xe(Do * (xe(a * a) - s - i)), d = xe(tc * s), f = xe(d * d), u = xe(f - Do * c), g = xe(d * (c - u) - Xp * i), y = xe(Do * n * r);
    return new Mt(u, g, y);
  }
  add(t) {
    Wp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === It || i === It)
      return this;
    if (n === It || r === It)
      return t;
    const c = xe(s * s), d = xe(a * a), f = xe(n * d), u = xe(o * c), g = xe(xe(r * a) * d), y = xe(xe(i * s) * c), S = xe(u - f), m = xe(y - g);
    if (S === It)
      return m === It ? this.double() : Mt.ZERO;
    const E = xe(S * S), _ = xe(S * E), H = xe(f * E), A = xe(m * m - _ - Do * H), I = xe(m * (H - A) - g * _), B = xe(s * a * S);
    return new Mt(A, I, B);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = Mt.ZERO;
    if (typeof t == "bigint" && t === It)
      return n;
    let r = Qp(t);
    if (r === rn)
      return this;
    if (!Fc) {
      let u = n, g = this;
      for (; r > It; )
        r & rn && (u = u.add(g)), g = g.double(), r >>= rn;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = Dc.splitScalar(r), c = n, d = n, f = this;
    for (; o > It || a > It; )
      o & rn && (c = c.add(f)), a & rn && (d = d.add(f)), f = f.double(), o >>= rn, a >>= rn;
    return s && (c = c.negate()), i && (d = d.negate()), d = new Mt(xe(d.x * Dc.beta), d.y, d.z), c.add(d);
  }
  precomputeWindow(t) {
    const n = Fc ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(Mt.BASE) && (n = mt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Rd.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Mt.normalizeZ(s), Rd.set(n, s)));
    let o = Mt.ZERO, i = Mt.BASE;
    const a = 1 + (Fc ? 128 / r : 256 / r), c = 2 ** (r - 1), d = BigInt(2 ** r - 1), f = 2 ** r, u = BigInt(r);
    for (let g = 0; g < a; g++) {
      const y = g * c;
      let S = Number(t & d);
      t >>= u, S > c && (S -= f, t += rn);
      const m = y, E = y + Math.abs(S) - 1, _ = g % 2 !== 0, H = S < 0;
      S === 0 ? i = i.add(jc(_, s[m])) : o = o.add(jc(H, s[E]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = Qp(t), s, o;
    if (Fc) {
      const { k1neg: i, k1: a, k2neg: c, k2: d } = Dc.splitScalar(r);
      let { p: f, f: u } = this.wNAF(a, n), { p: g, f: y } = this.wNAF(d, n);
      f = jc(i, f), g = jc(c, g), g = new Mt(xe(g.x * Dc.beta), g.y, g.z), s = f.add(g), o = u.add(y);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return Mt.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(Mt.ZERO);
    t == null && (t = o ? Xp : Ba(s));
    const i = t, a = xe(i * i), c = xe(a * i), d = xe(n * a), f = xe(r * c), u = xe(s * i);
    if (o)
      return mt.ZERO;
    if (u !== rn)
      throw new Error("invZ was invalid");
    return new mt(d, f);
  }
}
Mt.BASE = new Mt(Vt.Gx, Vt.Gy, rn);
Mt.ZERO = new Mt(It, rn, It);
function jc(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Rd = /* @__PURE__ */ new WeakMap();
class mt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Rd.delete(this);
  }
  hasEvenY() {
    return this.y % Do === It;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Br(n ? t : t.subarray(1));
    if (!xl(r))
      throw new Error("Point is not on curve");
    const s = qp(r);
    let o = gx(s);
    const i = (o & rn) === rn;
    n ? i && (o = xe(-o)) : (t[0] & 1) === 1 !== i && (o = xe(-o));
    const a = new mt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Br(t.subarray(1, Qr + 1)), r = Br(t.subarray(Qr + 1, Qr * 2 + 1)), s = new mt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Es(t), r = n.length, s = n[0];
    if (r === Qr)
      return this.fromCompressedHex(n);
    if (r === Bl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === _l && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Bl} compressed bytes or ${_l} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return mt.BASE.multiply(wi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = sw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Qf(Es(t)), { n: a } = Vt, c = r === 2 || r === 3 ? s + a : s, d = Ba(c, a), f = xe(-i * d, a), u = xe(o * d, a), g = r & 1 ? "03" : "02", y = mt.fromHex(g + Fo(c)), S = mt.BASE.multiplyAndAddUnsafe(y, f, u);
    if (!S)
      throw new Error("Cannot recover signature: point at infinify");
    return S.assertValidity(), S;
  }
  toRawBytes(t = !1) {
    return jo(this.toHex(t));
  }
  toHex(t = !1) {
    const n = Fo(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Fo(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!xl(n) || !xl(r))
      throw new Error(t);
    const s = xe(r * r), o = qp(n);
    if (xe(s - o) !== It)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new mt(this.x, xe(-this.y));
  }
  double() {
    return Mt.fromAffine(this).double().toAffine();
  }
  add(t) {
    return Mt.fromAffine(this).add(Mt.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return Mt.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = Mt.fromAffine(this), o = n === It || n === rn || this !== mt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Mt.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(Mt.ZERO) ? void 0 : a.toAffine();
  }
}
mt.BASE = new mt(Vt.Gx, Vt.Gy);
mt.ZERO = new mt(It, It);
function Zp(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function Jp(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${ga(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Br(n), left: e.subarray(t + 2) };
}
function fx(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${ga(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = Jp(e.subarray(2)), { data: r, left: s } = Jp(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${ga(s)}`);
  return { r: t, s: r };
}
class Tr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? ga(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Tr(Ml(s.slice(0, 64)), Ml(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = fx(n ? t : jo(t));
    return new Tr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!wa(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!wa(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = Vt.n >> rn;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Tr(this.r, xe(-this.s, Vt.n)) : this;
  }
  toDERRawBytes() {
    return jo(this.toDERHex());
  }
  toDERHex() {
    const t = Zp(za(this.s)), n = Zp(za(this.r)), r = t.length / 2, s = n.length / 2, o = za(r), i = za(s);
    return `30${za(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return jo(this.toCompactHex());
  }
  toCompactHex() {
    return Fo(this.r) + Fo(this.s);
  }
}
function Uo(...e) {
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
const hx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ga(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += hx[e[n]];
  return t;
}
const px = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Fo(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(It <= e && e < px))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function ya(e) {
  const t = jo(Fo(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function za(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Ml(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function jo(e) {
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
function Br(e) {
  return Ml(ga(e));
}
function Es(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : jo(e);
}
function Qp(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && wa(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function xe(e, t = Vt.P) {
  const n = e % t;
  return n >= It ? n : t + n;
}
function Or(e, t) {
  const { P: n } = Vt;
  let r = e;
  for (; t-- > It; )
    r *= r, r %= n;
  return r;
}
function gx(e) {
  const { P: t } = Vt, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), c = e * e * e % t, d = c * c * e % t, f = Or(d, tc) * d % t, u = Or(f, tc) * d % t, g = Or(u, Do) * c % t, y = Or(g, r) * g % t, S = Or(y, s) * y % t, m = Or(S, i) * S % t, E = Or(m, a) * m % t, _ = Or(E, i) * S % t, H = Or(_, tc) * d % t, A = Or(H, o) * y % t, I = Or(A, n) * c % t, B = Or(I, Do);
  if (B * B % t !== e)
    throw new Error("Cannot find square root");
  return B;
}
function Ba(e, t = Vt.P) {
  if (e === It || t <= It)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = xe(e, t), r = t, s = It, o = rn;
  for (; n !== It; ) {
    const a = r / n, c = r % n, d = s - o * a;
    r = n, n = c, s = o, o = d;
  }
  if (r !== rn)
    throw new Error("invert: does not exist");
  return xe(s, t);
}
function yx(e, t = Vt.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === It ? o : (n[a] = o, xe(o * i, t)), rn), s = Ba(r, t);
  return e.reduceRight((o, i, a) => i === It ? o : (n[a] = xe(o * n[a], t), xe(o * i, t)), s), n;
}
function wx(e) {
  const t = e.length * 8 - yi * 8, n = Br(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Qf(e, t = !1) {
  const n = wx(e);
  if (t)
    return n;
  const { n: r } = Vt;
  return n >= r ? n - r : n;
}
let ua, nc;
class nw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return wn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return nc(this.k, ...t);
  }
  checkSync() {
    if (typeof nc != "function")
      throw new Jf("hmacSha256Sync needs to be set");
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
    return Uo(...n);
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
    return Uo(...n);
  }
}
function wa(e) {
  return It < e && e < Vt.n;
}
function xl(e) {
  return It < e && e < Vt.P;
}
function rw(e, t, n, r = !0) {
  const { n: s } = Vt, o = Qf(e, !0);
  if (!wa(o))
    return;
  const i = Ba(o, s), a = mt.BASE.multiply(o), c = xe(a.x, s);
  if (c === It)
    return;
  const d = xe(i * xe(t + n * c, s), s);
  if (d === It)
    return;
  let f = new Tr(c, d), u = (a.x === f.r ? 0 : 2) | Number(a.y & rn);
  return r && f.hasHighS() && (f = f.normalizeS(), u ^= 1), { sig: f, recovery: u };
}
function wi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * yi)
      throw new Error("Expected 32 bytes of private key");
    t = Ml(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== yi)
      throw new Error("Expected 32 bytes of private key");
    t = Br(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!wa(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function eh(e) {
  return e instanceof mt ? (e.assertValidity(), e) : mt.fromHex(e);
}
function sw(e) {
  if (e instanceof Tr)
    return e.assertValidity(), e;
  try {
    return Tr.fromDER(e);
  } catch {
    return Tr.fromCompact(e);
  }
}
function Ec(e, t = !1) {
  return mt.fromPrivateKey(e).toRawBytes(t);
}
function mx(e, t, n, r = !1) {
  return mt.fromSignature(e, t, n).toRawBytes(r);
}
function e0(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === Bl || r === _l : n ? r === Bl * 2 || r === _l * 2 : e instanceof mt;
}
function th(e, t, n = !1) {
  if (e0(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!e0(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = eh(t);
  return r.assertValidity(), r.multiply(wi(e)).toRawBytes(n);
}
function ow(e) {
  const t = e.length > Qr ? e.slice(0, Qr) : e;
  return Br(t);
}
function bx(e) {
  const t = ow(e), n = xe(t, Vt.n);
  return iw(n < It ? t : n);
}
function iw(e) {
  return ya(e);
}
function aw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Es(e), s = wi(t), o = [iw(s), bx(r)];
  if (n != null) {
    n === !0 && (n = wn.randomBytes(Qr));
    const c = Es(n);
    if (c.length !== Qr)
      throw new Error(`sign: Expected ${Qr} bytes of extra data`);
    o.push(c);
  }
  const i = Uo(...o), a = ow(r);
  return { seed: i, m: a, d: s };
}
function cw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function xx(e, t, n = {}) {
  const { seed: r, m: s, d: o } = aw(e, t, n.extraEntropy), i = new nw(tw, yi);
  await i.reseed(r);
  let a;
  for (; !(a = rw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return cw(a, n);
}
function lu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = aw(e, t, n.extraEntropy), i = new nw(tw, yi);
  i.reseedSync(r);
  let a;
  for (; !(a = rw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return cw(a, n);
}
const Sx = { strict: !0 };
function vx(e, t, n, r = Sx) {
  let s;
  try {
    s = sw(e), t = Es(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = Qf(t);
  let c;
  try {
    c = eh(n);
  } catch {
    return !1;
  }
  const { n: d } = Vt, f = Ba(i, d), u = xe(a * f, d), g = xe(o * f, d), y = mt.BASE.multiplyAndAddUnsafe(c, u, g);
  return y ? xe(y.x, d) === o : !1;
}
function Nl(e) {
  return xe(Br(e), Vt.n);
}
class ma {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Es(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Br(n.subarray(0, 32)), s = Br(n.subarray(32, 64));
    return new ma(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!xl(t) || !wa(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Fo(this.r) + Fo(this.s);
  }
  toRawBytes() {
    return jo(this.toHex());
  }
}
function Ax(e) {
  return mt.fromPrivateKey(e).toRawX();
}
class lw {
  constructor(t, n, r = wn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Es(t);
    const { x: s, scalar: o } = this.getScalar(wi(n));
    if (this.px = s, this.d = o, this.rand = Es(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = mt.fromPrivateKey(t), r = n.hasEvenY() ? t : Vt.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return ya(t ^ Br(n));
  }
  finalizeNonce(t) {
    const n = xe(Br(t), Vt.n);
    if (n === It)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new ma(t.x, xe(n + r * s, Vt.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = wn.taggedHash, i = this.initNonce(n, await o(Po.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(await o(Po.nonce, i, r, t)), f = Nl(await o(Po.challenge, c, r, t)), u = this.finalizeSig(a, d, f, n);
    return await fw(u, t, r) || this.error(), u;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = wn.taggedHashSync, i = this.initNonce(n, o(Po.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(o(Po.nonce, i, r, t)), f = Nl(o(Po.challenge, c, r, t)), u = this.finalizeSig(a, d, f, n);
    return hw(u, t, r) || this.error(), u;
  }
}
async function kx(e, t, n) {
  return new lw(e, t, n).calc();
}
function Ex(e, t, n) {
  return new lw(e, t, n).calcSync();
}
function uw(e, t, n) {
  const r = e instanceof ma, s = r ? e : ma.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Es(t),
    P: eh(n)
  };
}
function dw(e, t, n, r) {
  const s = mt.BASE.multiplyAndAddUnsafe(t, wi(n), xe(-r, Vt.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function fw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = uw(e, t, n), a = Nl(await wn.taggedHash(Po.challenge, ya(r), i.toRawX(), o));
    return dw(r, i, s, a);
  } catch {
    return !1;
  }
}
function hw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = uw(e, t, n), a = Nl(wn.taggedHashSync(Po.challenge, ya(r), i.toRawX(), o));
    return dw(r, i, s, a);
  } catch (r) {
    if (r instanceof Jf)
      throw r;
    return !1;
  }
}
const $x = {
  Signature: ma,
  getPublicKey: Ax,
  sign: kx,
  verify: fw,
  signSync: Ex,
  verifySync: hw
};
mt.BASE._setWindowSize(8);
const Sr = {
  node: ew,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Po = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Rc = {}, wn = {
  bytesToHex: ga,
  hexToBytes: jo,
  concatBytes: Uo,
  mod: xe,
  invert: Ba,
  isValidPrivateKey(e) {
    try {
      return wi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: ya,
  _normalizePrivateKey: wi,
  hashToPrivateKey: (e) => {
    e = Es(e);
    const t = yi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = xe(Br(e), Vt.n - rn) + rn;
    return ya(n);
  },
  randomBytes: (e = 32) => {
    if (Sr.web)
      return Sr.web.getRandomValues(new Uint8Array(e));
    if (Sr.node) {
      const { randomBytes: t } = Sr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => wn.hashToPrivateKey(wn.randomBytes(yi + 8)),
  precompute(e = 8, t = mt.BASE) {
    const n = t === mt.BASE ? t : new mt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(tc), n;
  },
  sha256: async (...e) => {
    if (Sr.web) {
      const t = await Sr.web.subtle.digest("SHA-256", Uo(...e));
      return new Uint8Array(t);
    } else if (Sr.node) {
      const { createHash: t } = Sr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Sr.web) {
      const n = await Sr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Uo(...t), s = await Sr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Sr.node) {
      const { createHmac: n } = Sr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = Rc[e];
    if (n === void 0) {
      const r = await wn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Uo(r, r), Rc[e] = n;
    }
    return wn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof ua != "function")
      throw new Jf("sha256Sync is undefined, you need to set it");
    let n = Rc[e];
    if (n === void 0) {
      const r = ua(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Uo(r, r), Rc[e] = n;
    }
    return ua(n, ...t);
  },
  _JacobianPoint: Mt
};
Object.defineProperties(wn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ua;
    },
    set(e) {
      ua || (ua = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return nc;
    },
    set(e) {
      nc || (nc = e);
    }
  }
});
const Ix = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: Vt,
  Point: mt,
  Signature: Tr,
  getPublicKey: Ec,
  getSharedSecret: th,
  recoverPublicKey: mx,
  schnorr: $x,
  sign: xx,
  signSync: lu,
  utils: wn,
  verify: vx
}, Symbol.toStringTag, { value: "Module" }));
var $c = {};
$c.byteLength = _x;
var Lx = $c.toByteArray = Nx, Cx = $c.fromByteArray = Ux, ms = [], Fr = [], Tx = typeof Uint8Array < "u" ? Uint8Array : Array, Wu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Wi = 0, Bx = Wu.length; Wi < Bx; ++Wi)
  ms[Wi] = Wu[Wi], Fr[Wu.charCodeAt(Wi)] = Wi;
Fr[45] = 62;
Fr[95] = 63;
function pw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function _x(e) {
  var t = pw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Mx(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Nx(e) {
  var t, n = pw(e), r = n[0], s = n[1], o = new Tx(Mx(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    t = Fr[e.charCodeAt(c)] << 18 | Fr[e.charCodeAt(c + 1)] << 12 | Fr[e.charCodeAt(c + 2)] << 6 | Fr[e.charCodeAt(c + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = Fr[e.charCodeAt(c)] << 2 | Fr[e.charCodeAt(c + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = Fr[e.charCodeAt(c)] << 10 | Fr[e.charCodeAt(c + 1)] << 4 | Fr[e.charCodeAt(c + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function Hx(e) {
  return ms[e >> 18 & 63] + ms[e >> 12 & 63] + ms[e >> 6 & 63] + ms[e & 63];
}
function Px(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(Hx(r));
  return s.join("");
}
function Ux(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(Px(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    ms[t >> 2] + ms[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    ms[t >> 10] + ms[t >> 4 & 63] + ms[t << 2 & 63] + "="
  )), s.join("");
}
function Ox() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Dx = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Fx() {
  if (Ox())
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
    throw new Error(Dx);
  }
}
class jx {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(ks(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(ks(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Rx {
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
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), c = await this.subtleCrypto.encrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
  async decrypt(t, n, r, s) {
    let o, i;
    if (t === "aes-128-cbc")
      o = "AES-CBC", i = 128;
    else if (t === "aes-256-cbc")
      o = "AES-CBC", i = 256;
    else
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const a = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), c = await this.subtleCrypto.decrypt({ name: o, iv: r }, a, s);
    return new Uint8Array(c);
  }
}
async function gw() {
  const e = await Fx();
  return e.name === "subtleCrypto" ? new Rx(e.lib) : new jx(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function zx(e) {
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
  var i = e.length, a = e.charAt(0), c = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function f(y) {
    if (y instanceof Uint8Array || (ArrayBuffer.isView(y) ? y = new Uint8Array(y.buffer, y.byteOffset, y.byteLength) : Array.isArray(y) && (y = Uint8Array.from(y))), !(y instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (y.length === 0)
      return "";
    for (var S = 0, m = 0, E = 0, _ = y.length; E !== _ && y[E] === 0; )
      E++, S++;
    for (var H = (_ - E) * d + 1 >>> 0, A = new Uint8Array(H); E !== _; ) {
      for (var I = y[E], B = 0, K = H - 1; (I !== 0 || B < m) && K !== -1; K--, B++)
        I += 256 * A[K] >>> 0, A[K] = I % i >>> 0, I = I / i >>> 0;
      if (I !== 0)
        throw new Error("Non-zero carry");
      m = B, E++;
    }
    for (var Z = H - m; Z !== H && A[Z] === 0; )
      Z++;
    for (var re = a.repeat(S); Z < H; ++Z)
      re += e.charAt(A[Z]);
    return re;
  }
  function u(y) {
    if (typeof y != "string")
      throw new TypeError("Expected String");
    if (y.length === 0)
      return new Uint8Array();
    for (var S = 0, m = 0, E = 0; y[S] === a; )
      m++, S++;
    for (var _ = (y.length - S) * c + 1 >>> 0, H = new Uint8Array(_); y[S]; ) {
      var A = y.charCodeAt(S);
      if (A > 255)
        return;
      var I = t[A];
      if (I === 255)
        return;
      for (var B = 0, K = _ - 1; (I !== 0 || B < E) && K !== -1; K--, B++)
        I += i * H[K] >>> 0, H[K] = I % 256 >>> 0, I = I / 256 >>> 0;
      if (I !== 0)
        throw new Error("Non-zero carry");
      E = B, S++;
    }
    for (var Z = _ - E; Z !== _ && H[Z] === 0; )
      Z++;
    for (var re = new Uint8Array(m + (_ - Z)), q = m; Z !== _; )
      re[q++] = H[Z++];
    return re;
  }
  function g(y) {
    var S = u(y);
    if (S)
      return S;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: f,
    decodeUnsafe: u,
    decode: g
  };
}
var yw = zx;
const Vx = yw, Gx = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Kx = Vx(Gx);
const Xx = /* @__PURE__ */ Dy(Kx), Yx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ww = Uint8Array.from({ length: 16 }, (e, t) => t), qx = ww.map((e) => (9 * e + 5) % 16);
let nh = [ww], rh = [qx];
for (let e = 0; e < 4; e++)
  for (let t of [nh, rh])
    t.push(t[e].map((n) => Yx[n]));
const mw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Wx = nh.map((e, t) => e.map((n) => mw[t][n])), Zx = rh.map((e, t) => e.map((n) => mw[t][n])), Jx = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Qx = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), zc = (e, t) => e << t | e >>> 32 - t;
function t0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Vc = new Uint32Array(16);
let eS = class extends Zf {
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
    for (let y = 0; y < 16; y++, n += 4)
      Vc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, m = Jx[y], E = Qx[y], _ = nh[y], H = rh[y], A = Wx[y], I = Zx[y];
      for (let B = 0; B < 16; B++) {
        const K = zc(r + t0(y, o, a, d) + Vc[_[B]] + m, A[B]) + u | 0;
        r = u, u = d, d = zc(a, 10) | 0, a = o, o = K;
      }
      for (let B = 0; B < 16; B++) {
        const K = zc(s + t0(S, i, c, f) + Vc[H[B]] + E, I[B]) + g | 0;
        s = g, g = f, f = zc(c, 10) | 0, c = i, i = K;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Vc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const tS = _i(() => new eS());
function nS(e) {
  return tS(e);
}
const Gc = BigInt(2 ** 32 - 1), zd = BigInt(32);
function bw(e, t = !1) {
  return t ? { h: Number(e & Gc), l: Number(e >> zd & Gc) } : { h: Number(e >> zd & Gc) | 0, l: Number(e & Gc) | 0 };
}
function rS(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = bw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const sS = (e, t) => BigInt(e >>> 0) << zd | BigInt(t >>> 0), oS = (e, t, n) => e >>> n, iS = (e, t, n) => e << 32 - n | t >>> n, aS = (e, t, n) => e >>> n | t << 32 - n, cS = (e, t, n) => e << 32 - n | t >>> n, lS = (e, t, n) => e << 64 - n | t >>> n - 32, uS = (e, t, n) => e >>> n - 32 | t << 64 - n, dS = (e, t) => t, fS = (e, t) => e, hS = (e, t, n) => e << n | t >>> 32 - n, pS = (e, t, n) => t << n | e >>> 32 - n, gS = (e, t, n) => t << n - 32 | e >>> 64 - n, yS = (e, t, n) => e << n - 32 | t >>> 64 - n;
function wS(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const mS = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), bS = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, xS = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), SS = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, vS = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), AS = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ct = {
  fromBig: bw,
  split: rS,
  toBig: sS,
  shrSH: oS,
  shrSL: iS,
  rotrSH: aS,
  rotrSL: cS,
  rotrBH: lS,
  rotrBL: uS,
  rotr32H: dS,
  rotr32L: fS,
  rotlSH: hS,
  rotlSL: pS,
  rotlBH: gS,
  rotlBL: yS,
  add: wS,
  add3L: mS,
  add3H: bS,
  add4L: xS,
  add4H: SS,
  add5H: AS,
  add5L: vS
}, [kS, ES] = ct.split([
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
].map((e) => BigInt(e))), ho = new Uint32Array(80), po = new Uint32Array(80);
let uu = class extends Zf {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      ho[A] = t.getUint32(n), po[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = ho[A - 15] | 0, B = po[A - 15] | 0, K = ct.rotrSH(I, B, 1) ^ ct.rotrSH(I, B, 8) ^ ct.shrSH(I, B, 7), Z = ct.rotrSL(I, B, 1) ^ ct.rotrSL(I, B, 8) ^ ct.shrSL(I, B, 7), re = ho[A - 2] | 0, q = po[A - 2] | 0, b = ct.rotrSH(re, q, 19) ^ ct.rotrBH(re, q, 61) ^ ct.shrSH(re, q, 6), C = ct.rotrSL(re, q, 19) ^ ct.rotrBL(re, q, 61) ^ ct.shrSL(re, q, 6), M = ct.add4L(Z, C, po[A - 7], po[A - 16]), N = ct.add4H(M, K, b, ho[A - 7], ho[A - 16]);
      ho[A] = N | 0, po[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = ct.rotrSH(u, g, 14) ^ ct.rotrSH(u, g, 18) ^ ct.rotrBH(u, g, 41), B = ct.rotrSL(u, g, 14) ^ ct.rotrSL(u, g, 18) ^ ct.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = ct.add5L(H, B, Z, ES[A], po[A]), q = ct.add5H(re, _, I, K, kS[A], ho[A]), b = re | 0, C = ct.rotrSH(r, s, 28) ^ ct.rotrBH(r, s, 34) ^ ct.rotrBH(r, s, 39), M = ct.rotrSL(r, s, 28) ^ ct.rotrBL(r, s, 34) ^ ct.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = ct.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = ct.add3L(b, M, ee);
      r = ct.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = ct.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ct.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ct.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ct.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = ct.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = ct.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = ct.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = ct.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    ho.fill(0), po.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, $S = class extends uu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, IS = class extends uu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, LS = class extends uu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const CS = _i(() => new uu());
_i(() => new $S());
_i(() => new IS());
_i(() => new LS());
function xw(e) {
  return pa(e);
}
function TS(e) {
  return CS(e);
}
const BS = 0;
wn.hmacSha256Sync = (e, ...t) => {
  const n = cu.create(pa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function _S() {
  return Xe(wn.randomPrivateKey());
}
function MS(e) {
  const t = pa(pa(e));
  return Xx.encode(ks(e, t).slice(0, e.length + 4));
}
function NS(e, t) {
  return MS(ks(new Uint8Array([e]), t.slice(0, 20)));
}
function Sw(e, t = BS) {
  const n = typeof e == "string" ? Ct(e) : e, r = nS(xw(n));
  return NS(t, r);
}
function vw(e) {
  const t = qf(e);
  return Xe(Ec(t.slice(0, 32), !0));
}
wn.hmacSha256Sync = (e, ...t) => {
  const n = cu.create(pa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var Hl;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(Hl || (Hl = {}));
async function HS(e, t, n) {
  return await (await gw()).encrypt("aes-256-cbc", t, e, n);
}
async function PS(e, t, n) {
  return await (await gw()).decrypt("aes-256-cbc", t, e, n);
}
function Aw(e, t) {
  return cu(pa, e, t);
}
function US(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function kw(e) {
  const t = TS(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function OS(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function DS(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Hl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Hl.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !OS(e))
    return t;
  try {
    return mt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function FS(e, t, n, r) {
  const s = DS(e);
  if (!s.result)
    throw s;
  const o = wn.randomPrivateKey(), i = Ec(o, !0);
  let a = th(o, e, !0);
  a = a.slice(1);
  const c = kw(a), d = wn.randomBytes(16), f = await HS(d, c.encryptionKey, t), u = ks(d, i, f), g = Aw(c.hmacKey, u);
  let y;
  if (!r || r === "hex")
    y = Xe(f);
  else if (r === "base64")
    y = Cx(f);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const S = {
    iv: Xe(d),
    ephemeralPK: Xe(i),
    cipherText: y,
    mac: Xe(g),
    wasString: n
  };
  return r && r !== "hex" && (S.cipherTextEncoding = r), S;
}
async function Ew(e, t) {
  if (!t.ephemeralPK)
    throw new zp("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = th(e, n, !0);
  r = r.slice(1);
  const s = kw(r), o = Ct(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = Ct(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Lx(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = ks(o, Ct(n), i), c = Aw(s.hmacKey, a), d = Ct(t.mac);
  if (!US(d, c))
    throw new zp("Decryption failed: failure in MAC check");
  const f = await PS(o, s.encryptionKey, i);
  return t.wasString ? kc(f) : f;
}
function jS(e, t) {
  const n = typeof t == "string" ? Bi(t) : t, r = vw(e), s = xw(n), o = lu(s, e);
  return {
    signature: Xe(o),
    publicKey: r
  };
}
async function RS(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = vw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? Bi(e) : e, i = await FS(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = jS(r, a), d = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function zS(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return Ew(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var zn = {}, ba = {}, sr = {};
Object.defineProperty(sr, "__esModule", { value: !0 });
sr.decode = sr.encode = sr.unescape = sr.escape = sr.pad = void 0;
const $w = $c;
function sh(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
sr.pad = sh;
function Iw(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
sr.escape = Iw;
function Lw(e) {
  return sh(e).replace(/-/g, "+").replace(/_/g, "/");
}
sr.unescape = Lw;
function VS(e) {
  return Iw((0, $w.fromByteArray)(new TextEncoder().encode(e)));
}
sr.encode = VS;
function GS(e) {
  return new TextDecoder().decode((0, $w.toByteArray)(sh(Lw(e))));
}
sr.decode = GS;
var du = {}, fu = {}, Cw = {}, Xs = {}, hu = {};
Object.defineProperty(hu, "__esModule", { value: !0 });
hu.crypto = void 0;
hu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = c, e.u32 = d, e.clean = f, e.createView = u, e.rotr = g, e.rotl = y, e.byteSwap = S, e.byteSwap32 = m, e.bytesToHex = H, e.hexToBytes = B, e.asyncLoop = Z, e.utf8ToBytes = re, e.bytesToUtf8 = q, e.toBytes = b, e.kdfInputToBytes = C, e.concatBytes = M, e.checkOpts = N, e.createHasher = G, e.createOptHasher = ge, e.createXOFer = ie, e.randomBytes = Je;
  const t = hu;
  function n(T) {
    return T instanceof Uint8Array || ArrayBuffer.isView(T) && T.constructor.name === "Uint8Array";
  }
  function r(T) {
    if (!Number.isSafeInteger(T) || T < 0)
      throw new Error("positive integer expected, got " + T);
  }
  function s(T, ...V) {
    if (!n(T))
      throw new Error("Uint8Array expected");
    if (V.length > 0 && !V.includes(T.length))
      throw new Error("Uint8Array expected of length " + V + ", got length=" + T.length);
  }
  function o(T) {
    if (typeof T != "function" || typeof T.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(T.outputLen), r(T.blockLen);
  }
  function i(T, V = !0) {
    if (T.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (V && T.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(T, V) {
    s(T);
    const oe = V.outputLen;
    if (T.length < oe)
      throw new Error("digestInto() expects output buffer of length at least " + oe);
  }
  function c(T) {
    return new Uint8Array(T.buffer, T.byteOffset, T.byteLength);
  }
  function d(T) {
    return new Uint32Array(T.buffer, T.byteOffset, Math.floor(T.byteLength / 4));
  }
  function f(...T) {
    for (let V = 0; V < T.length; V++)
      T[V].fill(0);
  }
  function u(T) {
    return new DataView(T.buffer, T.byteOffset, T.byteLength);
  }
  function g(T, V) {
    return T << 32 - V | T >>> V;
  }
  function y(T, V) {
    return T << V | T >>> 32 - V >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function S(T) {
    return T << 24 & 4278190080 | T << 8 & 16711680 | T >>> 8 & 65280 | T >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (T) => T : (T) => S(T), e.byteSwapIfBE = e.swap8IfBE;
  function m(T) {
    for (let V = 0; V < T.length; V++)
      T[V] = S(T[V]);
    return T;
  }
  e.swap32IfBE = e.isLE ? (T) => T : m;
  const E = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", _ = /* @__PURE__ */ Array.from({ length: 256 }, (T, V) => V.toString(16).padStart(2, "0"));
  function H(T) {
    if (s(T), E)
      return T.toHex();
    let V = "";
    for (let oe = 0; oe < T.length; oe++)
      V += _[T[oe]];
    return V;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function I(T) {
    if (T >= A._0 && T <= A._9)
      return T - A._0;
    if (T >= A.A && T <= A.F)
      return T - (A.A - 10);
    if (T >= A.a && T <= A.f)
      return T - (A.a - 10);
  }
  function B(T) {
    if (typeof T != "string")
      throw new Error("hex string expected, got " + typeof T);
    if (E)
      return Uint8Array.fromHex(T);
    const V = T.length, oe = V / 2;
    if (V % 2)
      throw new Error("hex string expected, got unpadded hex of length " + V);
    const me = new Uint8Array(oe);
    for (let Re = 0, Oe = 0; Re < oe; Re++, Oe += 2) {
      const Nt = I(T.charCodeAt(Oe)), Ne = I(T.charCodeAt(Oe + 1));
      if (Nt === void 0 || Ne === void 0) {
        const O = T[Oe] + T[Oe + 1];
        throw new Error('hex string expected, got non-hex character "' + O + '" at index ' + Oe);
      }
      me[Re] = Nt * 16 + Ne;
    }
    return me;
  }
  const K = async () => {
  };
  e.nextTick = K;
  async function Z(T, V, oe) {
    let me = Date.now();
    for (let Re = 0; Re < T; Re++) {
      oe(Re);
      const Oe = Date.now() - me;
      Oe >= 0 && Oe < V || (await (0, e.nextTick)(), me += Oe);
    }
  }
  function re(T) {
    if (typeof T != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(T));
  }
  function q(T) {
    return new TextDecoder().decode(T);
  }
  function b(T) {
    return typeof T == "string" && (T = re(T)), s(T), T;
  }
  function C(T) {
    return typeof T == "string" && (T = re(T)), s(T), T;
  }
  function M(...T) {
    let V = 0;
    for (let me = 0; me < T.length; me++) {
      const Re = T[me];
      s(Re), V += Re.length;
    }
    const oe = new Uint8Array(V);
    for (let me = 0, Re = 0; me < T.length; me++) {
      const Oe = T[me];
      oe.set(Oe, Re), Re += Oe.length;
    }
    return oe;
  }
  function N(T, V) {
    if (V !== void 0 && {}.toString.call(V) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(T, V);
  }
  class ee {
  }
  e.Hash = ee;
  function G(T) {
    const V = (me) => T().update(b(me)).digest(), oe = T();
    return V.outputLen = oe.outputLen, V.blockLen = oe.blockLen, V.create = () => T(), V;
  }
  function ge(T) {
    const V = (me, Re) => T(Re).update(b(me)).digest(), oe = T({});
    return V.outputLen = oe.outputLen, V.blockLen = oe.blockLen, V.create = (me) => T(me), V;
  }
  function ie(T) {
    const V = (me, Re) => T(Re).update(b(me)).digest(), oe = T({});
    return V.outputLen = oe.outputLen, V.blockLen = oe.blockLen, V.create = (me) => T(me), V;
  }
  e.wrapConstructor = G, e.wrapConstructorWithOpts = ge, e.wrapXOFConstructorWithOpts = ie;
  function Je(T = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(T));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(T));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(Xs);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = Xs;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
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
  e.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  e.hmac = r, e.hmac.create = (s, o) => new n(s, o);
})(Cw);
var Lr = {}, qt = {}, or = {};
Object.defineProperty(or, "__esModule", { value: !0 });
or.SHA512_IV = or.SHA384_IV = or.SHA224_IV = or.SHA256_IV = or.HashMD = void 0;
or.setBigUint64 = Tw;
or.Chi = KS;
or.Maj = XS;
const fs = Xs;
function Tw(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function KS(e, t, n) {
  return e & t ^ ~e & n;
}
function XS(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let YS = class extends fs.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, fs.createView)(this.buffer);
  }
  update(t) {
    (0, fs.aexists)(this), t = (0, fs.toBytes)(t), (0, fs.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = (0, fs.createView)(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, fs.aexists)(this), (0, fs.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, fs.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Tw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, fs.createView)(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
or.HashMD = YS;
or.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
or.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
or.SHA384_IV = Uint32Array.from([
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
or.SHA512_IV = Uint32Array.from([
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
var st = {};
Object.defineProperty(st, "__esModule", { value: !0 });
st.toBig = st.shrSL = st.shrSH = st.rotrSL = st.rotrSH = st.rotrBL = st.rotrBH = st.rotr32L = st.rotr32H = st.rotlSL = st.rotlSH = st.rotlBL = st.rotlBH = st.add5L = st.add5H = st.add4L = st.add4H = st.add3L = st.add3H = void 0;
st.add = Gw;
st.fromBig = oh;
st.split = Bw;
const Kc = /* @__PURE__ */ BigInt(2 ** 32 - 1), Vd = /* @__PURE__ */ BigInt(32);
function oh(e, t = !1) {
  return t ? { h: Number(e & Kc), l: Number(e >> Vd & Kc) } : { h: Number(e >> Vd & Kc) | 0, l: Number(e & Kc) | 0 };
}
function Bw(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = oh(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const _w = (e, t) => BigInt(e >>> 0) << Vd | BigInt(t >>> 0);
st.toBig = _w;
const Mw = (e, t, n) => e >>> n;
st.shrSH = Mw;
const Nw = (e, t, n) => e << 32 - n | t >>> n;
st.shrSL = Nw;
const Hw = (e, t, n) => e >>> n | t << 32 - n;
st.rotrSH = Hw;
const Pw = (e, t, n) => e << 32 - n | t >>> n;
st.rotrSL = Pw;
const Uw = (e, t, n) => e << 64 - n | t >>> n - 32;
st.rotrBH = Uw;
const Ow = (e, t, n) => e >>> n - 32 | t << 64 - n;
st.rotrBL = Ow;
const Dw = (e, t) => t;
st.rotr32H = Dw;
const Fw = (e, t) => e;
st.rotr32L = Fw;
const jw = (e, t, n) => e << n | t >>> 32 - n;
st.rotlSH = jw;
const Rw = (e, t, n) => t << n | e >>> 32 - n;
st.rotlSL = Rw;
const zw = (e, t, n) => t << n - 32 | e >>> 64 - n;
st.rotlBH = zw;
const Vw = (e, t, n) => e << n - 32 | t >>> 64 - n;
st.rotlBL = Vw;
function Gw(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Kw = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
st.add3L = Kw;
const Xw = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
st.add3H = Xw;
const Yw = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
st.add4L = Yw;
const qw = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
st.add4H = qw;
const Ww = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
st.add5L = Ww;
const Zw = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
st.add5H = Zw;
const qS = {
  fromBig: oh,
  split: Bw,
  toBig: _w,
  shrSH: Mw,
  shrSL: Nw,
  rotrSH: Hw,
  rotrSL: Pw,
  rotrBH: Uw,
  rotrBL: Ow,
  rotr32H: Dw,
  rotr32L: Fw,
  rotlSH: jw,
  rotlSL: Rw,
  rotlBH: zw,
  rotlBL: Vw,
  add: Gw,
  add3L: Kw,
  add3H: Xw,
  add4L: Yw,
  add4H: qw,
  add5H: Zw,
  add5L: Ww
};
st.default = qS;
Object.defineProperty(qt, "__esModule", { value: !0 });
qt.sha512_224 = qt.sha512_256 = qt.sha384 = qt.sha512 = qt.sha224 = qt.sha256 = qt.SHA512_256 = qt.SHA512_224 = qt.SHA384 = qt.SHA512 = qt.SHA224 = qt.SHA256 = void 0;
const Ve = or, lt = st, kn = Xs, WS = /* @__PURE__ */ Uint32Array.from([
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
]), go = /* @__PURE__ */ new Uint32Array(64);
let ih = class extends Ve.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Ve.SHA256_IV[0] | 0, this.B = Ve.SHA256_IV[1] | 0, this.C = Ve.SHA256_IV[2] | 0, this.D = Ve.SHA256_IV[3] | 0, this.E = Ve.SHA256_IV[4] | 0, this.F = Ve.SHA256_IV[5] | 0, this.G = Ve.SHA256_IV[6] | 0, this.H = Ve.SHA256_IV[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      go[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = go[u - 15], y = go[u - 2], S = (0, kn.rotr)(g, 7) ^ (0, kn.rotr)(g, 18) ^ g >>> 3, m = (0, kn.rotr)(y, 17) ^ (0, kn.rotr)(y, 19) ^ y >>> 10;
      go[u] = m + go[u - 7] + S + go[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = (0, kn.rotr)(a, 6) ^ (0, kn.rotr)(a, 11) ^ (0, kn.rotr)(a, 25), y = f + g + (0, Ve.Chi)(a, c, d) + WS[u] + go[u] | 0, m = ((0, kn.rotr)(r, 2) ^ (0, kn.rotr)(r, 13) ^ (0, kn.rotr)(r, 22)) + (0, Ve.Maj)(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    (0, kn.clean)(go);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, kn.clean)(this.buffer);
  }
};
qt.SHA256 = ih;
let Jw = class extends ih {
  constructor() {
    super(28), this.A = Ve.SHA224_IV[0] | 0, this.B = Ve.SHA224_IV[1] | 0, this.C = Ve.SHA224_IV[2] | 0, this.D = Ve.SHA224_IV[3] | 0, this.E = Ve.SHA224_IV[4] | 0, this.F = Ve.SHA224_IV[5] | 0, this.G = Ve.SHA224_IV[6] | 0, this.H = Ve.SHA224_IV[7] | 0;
  }
};
qt.SHA224 = Jw;
const Qw = lt.split([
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
].map((e) => BigInt(e))), ZS = Qw[0], JS = Qw[1], yo = /* @__PURE__ */ new Uint32Array(80), wo = /* @__PURE__ */ new Uint32Array(80);
let Ic = class extends Ve.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = Ve.SHA512_IV[0] | 0, this.Al = Ve.SHA512_IV[1] | 0, this.Bh = Ve.SHA512_IV[2] | 0, this.Bl = Ve.SHA512_IV[3] | 0, this.Ch = Ve.SHA512_IV[4] | 0, this.Cl = Ve.SHA512_IV[5] | 0, this.Dh = Ve.SHA512_IV[6] | 0, this.Dl = Ve.SHA512_IV[7] | 0, this.Eh = Ve.SHA512_IV[8] | 0, this.El = Ve.SHA512_IV[9] | 0, this.Fh = Ve.SHA512_IV[10] | 0, this.Fl = Ve.SHA512_IV[11] | 0, this.Gh = Ve.SHA512_IV[12] | 0, this.Gl = Ve.SHA512_IV[13] | 0, this.Hh = Ve.SHA512_IV[14] | 0, this.Hl = Ve.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      yo[A] = t.getUint32(n), wo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = yo[A - 15] | 0, B = wo[A - 15] | 0, K = lt.rotrSH(I, B, 1) ^ lt.rotrSH(I, B, 8) ^ lt.shrSH(I, B, 7), Z = lt.rotrSL(I, B, 1) ^ lt.rotrSL(I, B, 8) ^ lt.shrSL(I, B, 7), re = yo[A - 2] | 0, q = wo[A - 2] | 0, b = lt.rotrSH(re, q, 19) ^ lt.rotrBH(re, q, 61) ^ lt.shrSH(re, q, 6), C = lt.rotrSL(re, q, 19) ^ lt.rotrBL(re, q, 61) ^ lt.shrSL(re, q, 6), M = lt.add4L(Z, C, wo[A - 7], wo[A - 16]), N = lt.add4H(M, K, b, yo[A - 7], yo[A - 16]);
      yo[A] = N | 0, wo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = lt.rotrSH(u, g, 14) ^ lt.rotrSH(u, g, 18) ^ lt.rotrBH(u, g, 41), B = lt.rotrSL(u, g, 14) ^ lt.rotrSL(u, g, 18) ^ lt.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = lt.add5L(H, B, Z, JS[A], wo[A]), q = lt.add5H(re, _, I, K, ZS[A], yo[A]), b = re | 0, C = lt.rotrSH(r, s, 28) ^ lt.rotrBH(r, s, 34) ^ lt.rotrBH(r, s, 39), M = lt.rotrSL(r, s, 28) ^ lt.rotrBL(r, s, 34) ^ lt.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = lt.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = lt.add3L(b, M, ee);
      r = lt.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = lt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = lt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = lt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = lt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = lt.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = lt.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = lt.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = lt.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    (0, kn.clean)(yo, wo);
  }
  destroy() {
    (0, kn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
qt.SHA512 = Ic;
let em = class extends Ic {
  constructor() {
    super(48), this.Ah = Ve.SHA384_IV[0] | 0, this.Al = Ve.SHA384_IV[1] | 0, this.Bh = Ve.SHA384_IV[2] | 0, this.Bl = Ve.SHA384_IV[3] | 0, this.Ch = Ve.SHA384_IV[4] | 0, this.Cl = Ve.SHA384_IV[5] | 0, this.Dh = Ve.SHA384_IV[6] | 0, this.Dl = Ve.SHA384_IV[7] | 0, this.Eh = Ve.SHA384_IV[8] | 0, this.El = Ve.SHA384_IV[9] | 0, this.Fh = Ve.SHA384_IV[10] | 0, this.Fl = Ve.SHA384_IV[11] | 0, this.Gh = Ve.SHA384_IV[12] | 0, this.Gl = Ve.SHA384_IV[13] | 0, this.Hh = Ve.SHA384_IV[14] | 0, this.Hl = Ve.SHA384_IV[15] | 0;
  }
};
qt.SHA384 = em;
const qn = /* @__PURE__ */ Uint32Array.from([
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
]), Wn = /* @__PURE__ */ Uint32Array.from([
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
let tm = class extends Ic {
  constructor() {
    super(28), this.Ah = qn[0] | 0, this.Al = qn[1] | 0, this.Bh = qn[2] | 0, this.Bl = qn[3] | 0, this.Ch = qn[4] | 0, this.Cl = qn[5] | 0, this.Dh = qn[6] | 0, this.Dl = qn[7] | 0, this.Eh = qn[8] | 0, this.El = qn[9] | 0, this.Fh = qn[10] | 0, this.Fl = qn[11] | 0, this.Gh = qn[12] | 0, this.Gl = qn[13] | 0, this.Hh = qn[14] | 0, this.Hl = qn[15] | 0;
  }
};
qt.SHA512_224 = tm;
let nm = class extends Ic {
  constructor() {
    super(32), this.Ah = Wn[0] | 0, this.Al = Wn[1] | 0, this.Bh = Wn[2] | 0, this.Bl = Wn[3] | 0, this.Ch = Wn[4] | 0, this.Cl = Wn[5] | 0, this.Dh = Wn[6] | 0, this.Dl = Wn[7] | 0, this.Eh = Wn[8] | 0, this.El = Wn[9] | 0, this.Fh = Wn[10] | 0, this.Fl = Wn[11] | 0, this.Gh = Wn[12] | 0, this.Gl = Wn[13] | 0, this.Hh = Wn[14] | 0, this.Hl = Wn[15] | 0;
  }
};
qt.SHA512_256 = nm;
qt.sha256 = (0, kn.createHasher)(() => new ih());
qt.sha224 = (0, kn.createHasher)(() => new Jw());
qt.sha512 = (0, kn.createHasher)(() => new Ic());
qt.sha384 = (0, kn.createHasher)(() => new em());
qt.sha512_256 = (0, kn.createHasher)(() => new nm());
qt.sha512_224 = (0, kn.createHasher)(() => new tm());
Object.defineProperty(Lr, "__esModule", { value: !0 });
Lr.sha224 = Lr.SHA224 = Lr.sha256 = Lr.SHA256 = void 0;
const pu = qt;
Lr.SHA256 = pu.SHA256;
Lr.sha256 = pu.sha256;
Lr.SHA224 = pu.SHA224;
Lr.sha224 = pu.sha224;
const QS = /* @__PURE__ */ Fy(Ix);
var xa = {};
Object.defineProperty(xa, "__esModule", { value: !0 });
xa.joseToDer = xa.derToJose = void 0;
const rm = $c, sm = sr;
function Zu(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const ev = {
  ES256: Zu(256),
  ES384: Zu(384),
  ES512: Zu(521)
};
function om(e) {
  const t = ev[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Pl = 128, im = 0, tv = 32, nv = 16, rv = 2, am = nv | tv | im << 6, Ul = rv | im << 6;
function cm(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, rm.toByteArray)((0, sm.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function sv(e, t) {
  const n = cm(e), r = om(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== am)
    throw new Error('Could not find expected "seq"');
  let a = n[i++];
  if (a === (Pl | 1) && (a = n[i++]), o - i < a)
    throw new Error(`"seq" specified length of "${a}", only "${o - i}" remaining`);
  if (n[i++] !== Ul)
    throw new Error('Could not find expected "int" for "r"');
  const c = n[i++];
  if (o - i - 2 < c)
    throw new Error(`"r" specified length of "${c}", only "${o - i - 2}" available`);
  if (s < c)
    throw new Error(`"r" specified length of "${c}", max of "${s}" is acceptable`);
  const d = i;
  if (i += c, n[i++] !== Ul)
    throw new Error('Could not find expected "int" for "s"');
  const f = n[i++];
  if (o - i !== f)
    throw new Error(`"s" specified length of "${f}", expected "${o - i}"`);
  if (s < f)
    throw new Error(`"s" specified length of "${f}", max of "${s}" is acceptable`);
  const u = i;
  if (i += f, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - c, y = r - f, S = new Uint8Array(g + c + y + f);
  for (i = 0; i < g; ++i)
    S[i] = 0;
  S.set(n.subarray(d + Math.max(-g, 0), d + c), i), i = r;
  for (const m = i; i < m + y; ++i)
    S[i] = 0;
  return S.set(n.subarray(u + Math.max(-y, 0), u + f), i), (0, sm.escape)((0, rm.fromByteArray)(S));
}
xa.derToJose = sv;
function n0(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Pl && --r, r;
}
function ov(e, t) {
  e = cm(e);
  const n = om(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = n0(e, 0, n), o = n0(e, n, e.length), i = n - s, a = n - o, c = 2 + i + 1 + 1 + a, d = c < Pl, f = new Uint8Array((d ? 2 : 3) + c);
  let u = 0;
  return f[u++] = am, d ? f[u++] = c : (f[u++] = Pl | 1, f[u++] = c & 255), f[u++] = Ul, f[u++] = i, s < 0 ? (f[u++] = 0, f.set(e.subarray(0, n), u), u += n) : (f.set(e.subarray(s, n), u), u += n - s), f[u++] = Ul, f[u++] = a, o < 0 ? (f[u++] = 0, f.set(e.subarray(n), u)) : f.set(e.subarray(n + o), u), f;
}
xa.joseToDer = ov;
var Gs = {};
Object.defineProperty(Gs, "__esModule", { value: !0 });
Gs.InvalidTokenError = Gs.MissingParametersError = void 0;
class iv extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
Gs.MissingParametersError = iv;
class av extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
Gs.InvalidTokenError = av;
Object.defineProperty(fu, "__esModule", { value: !0 });
fu.SECP256K1Client = void 0;
const cv = Cw, lv = Lr, Sl = QS, r0 = xa, s0 = Gs, o0 = Xs;
Sl.utils.hmacSha256Sync = (e, ...t) => {
  const n = cv.hmac.create(lv.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class lm {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, o0.bytesToHex)(Sl.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new s0.MissingParametersError("a signing input hash and private key are all required");
    const s = Sl.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, o0.bytesToHex)(s);
    if (r === "jose")
      return (0, r0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, r0.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new s0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Sl.verify(n, t, r, { strict: !1 });
  }
}
fu.SECP256K1Client = lm;
lm.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = fu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(du);
var mi = {};
const uv = /* @__PURE__ */ Fy(ew);
var dv = ar && ar.__awaiter || function(e, t, n, r) {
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
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(mi, "__esModule", { value: !0 });
mi.hashSha256Async = mi.hashSha256 = void 0;
const fv = Lr;
function um(e) {
  return (0, fv.sha256)(e);
}
mi.hashSha256 = um;
function hv(e) {
  return dv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = uv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(um(e));
    }
  });
}
mi.hashSha256Async = hv;
var pv = ar && ar.__awaiter || function(e, t, n, r) {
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
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(ba, "__esModule", { value: !0 });
ba.TokenSigner = ba.createUnsecuredToken = void 0;
const Gd = sr, i0 = du, gv = Gs, a0 = mi;
function Kd(e, t) {
  const n = [], r = Gd.encode(JSON.stringify(t));
  n.push(r);
  const s = Gd.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function yv(e) {
  return Kd(e, { typ: "JWT", alg: "none" }) + ".";
}
ba.createUnsecuredToken = yv;
class wv {
  constructor(t, n) {
    if (!(t && n))
      throw new gv.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !i0.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = i0.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Kd(t, s), i = (0, a0.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return pv(this, void 0, void 0, function* () {
      const s = this.header(r), o = Kd(t, s), i = yield (0, a0.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Gd.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
ba.TokenSigner = wv;
var gu = {};
Object.defineProperty(gu, "__esModule", { value: !0 });
gu.TokenVerifier = void 0;
const mv = sr, c0 = du, bv = Gs, Xc = mi;
class xv {
  constructor(t, n) {
    if (!(t && n))
      throw new bv.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !c0.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = c0.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, Xc.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Xc.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), mv.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
      const c = this.cryptoClient.loadSignature(a);
      this.cryptoClient.verifyHash(i, c, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, Xc.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, Xc.hashSha256)(r);
      return o(i);
    }
  }
}
gu.TokenVerifier = xv;
var yu = {};
Object.defineProperty(yu, "__esModule", { value: !0 });
yu.decodeToken = void 0;
const Yc = sr;
function Sv(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(Yc.decode(t[0])), r = JSON.parse(Yc.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = Yc.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(Yc.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
yu.decodeToken = Sv;
(function(e) {
  var t = ar && ar.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = ar && ar.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(ba, e), n(gu, e), n(yu, e), n(Gs, e), n(du, e);
})(zn);
function vv(e) {
  return `did:btc-addr:${e}`;
}
function Av(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new Rp("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new Rp('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function dm(e) {
  if (e)
    return Av(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const kv = "1.4.0";
function Ev() {
  return _S();
}
function $v(e, t, n, r = Vy.slice(), s, o = C2().getTime(), i = {}) {
  const a = (y) => {
    const S = Xf("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${y}=undefined])`
    });
    return S == null ? void 0 : S.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, i, {
    jti: B2(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: kv,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = zn.SECP256K1Client.derivePublicKey(e);
  c.public_keys = [d];
  const f = Sw(d);
  return c.iss = vv(f), new zn.TokenSigner("ES256k", e).sign(c);
}
async function l0(e, t) {
  const n = kc(Ct(t)), r = JSON.parse(n), s = await Ew(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function Iv(e) {
  const t = zn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new zn.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Lv(e) {
  const t = zn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = dm(t.iss);
  if (n.length === 1) {
    if (Sw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Cv(e) {
  const t = zn.decodeToken(e).payload;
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
function Tv(e) {
  const t = zn.decodeToken(e).payload;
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
function Bv(e) {
  const t = [
    Tv(e),
    Cv(e),
    Iv(e),
    Lv(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const u0 = "1.0.0";
class Ro {
  constructor(t) {
    this.version = u0, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== u0)
      throw new Od(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new Ro(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class fm {
  constructor(t) {
    if (t) {
      const n = new Ro(t);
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
class d0 extends fm {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new Ro({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Gy("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Ro({})), !0;
  }
}
class f0 extends fm {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = $2, !localStorage.getItem(this.key)) {
      const r = new Ro({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Gy("No session data was found in localStorage");
    const n = JSON.parse(t);
    return Ro.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Ro({})), !0;
  }
}
var lc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(lc || (lc = {}));
var Ol;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Ol || (Ol = {}));
lc.Mainnet;
var zs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(zs || (zs = {}));
var Ss;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ss || (Ss = {}));
zs.Mainnet;
const hm = {
  chainId: lc.Mainnet,
  transactionVersion: zs.Mainnet,
  peerNetworkId: Ol.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ss.MainnetSingleSig,
    multiSig: Ss.MainnetMultiSig
  },
  client: { baseUrl: Ky }
}, Xd = {
  chainId: lc.Testnet,
  transactionVersion: zs.Testnet,
  peerNetworkId: Ol.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ss.TestnetSingleSig,
    multiSig: Ss.TestnetMultiSig
  },
  client: { baseUrl: Xy }
}, vl = {
  ...Xd,
  addressVersion: { ...Xd.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Yy }
}, _v = {
  ...vl,
  addressVersion: { ...vl.addressVersion },
  client: { ...vl.client }
};
function Mv(e) {
  switch (e) {
    case "mainnet":
      return hm;
    case "testnet":
      return Xd;
    case "devnet":
      return vl;
    case "mocknet":
      return _v;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function pm(e) {
  return typeof e == "string" ? Mv(e) : e;
}
var h0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(h0 || (h0 = {}));
var p0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(p0 || (p0 = {}));
var Kr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Kr || (Kr = {}));
const Ju = ["onChainOnly", "offChainOnly", "any"];
Ju[0] + "", Kr.OnChainOnly, Ju[1] + "", Kr.OffChainOnly, Ju[2] + "", Kr.Any, Kr.OnChainOnly + "", Kr.OnChainOnly, Kr.OffChainOnly + "", Kr.OffChainOnly, Kr.Any + "", Kr.Any;
var g0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(g0 || (g0 = {}));
var y0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(y0 || (y0 = {}));
var w0;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(w0 || (w0 = {}));
var js;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(js || (js = {}));
var m0;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(m0 || (m0 = {}));
var b0;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(b0 || (b0 = {}));
var x0;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(x0 || (x0 = {}));
var S0;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(S0 || (S0 = {}));
var v0;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(v0 || (v0 = {}));
var A0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(A0 || (A0 = {}));
var k0;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(k0 || (k0 = {}));
var E0;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(E0 || (E0 = {}));
var $0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})($0 || ($0 = {}));
function Yd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Nv(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function gm(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Hv(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Yd(e.outputLen), Yd(e.blockLen);
}
function Pv(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Uv(e, t) {
  gm(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const oi = {
  number: Yd,
  bool: Nv,
  bytes: gm,
  hash: Hv,
  exists: Pv,
  output: Uv
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Qu = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), hs = (e, t) => e << 32 - t | e >>> t, Ov = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Ov)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Dv(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function ah(e) {
  if (typeof e == "string" && (e = Dv(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let ym = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Mi(e) {
  const t = (r) => e().update(ah(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let wm = class extends ym {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, oi.hash(t);
    const r = ah(n);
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
    return oi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    oi.exists(this), oi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const mm = (e, t, n) => new wm(e, t).update(n).digest();
mm.create = (e, t) => new wm(e, t);
function Fv(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let ch = class extends ym {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Qu(this.buffer);
  }
  update(t) {
    oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = ah(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Qu(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    oi.exists(this), oi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Fv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Qu(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const jv = (e, t, n) => e & t ^ ~e & n, Rv = (e, t, n) => e & t ^ e & n ^ t & n, zv = new Uint32Array([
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
]), mo = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), bo = new Uint32Array(64);
let bm = class extends ch {
  constructor() {
    super(64, 32, 8, !1), this.A = mo[0] | 0, this.B = mo[1] | 0, this.C = mo[2] | 0, this.D = mo[3] | 0, this.E = mo[4] | 0, this.F = mo[5] | 0, this.G = mo[6] | 0, this.H = mo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      bo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = bo[u - 15], y = bo[u - 2], S = hs(g, 7) ^ hs(g, 18) ^ g >>> 3, m = hs(y, 17) ^ hs(y, 19) ^ y >>> 10;
      bo[u] = m + bo[u - 7] + S + bo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = hs(a, 6) ^ hs(a, 11) ^ hs(a, 25), y = f + g + jv(a, c, d) + zv[u] + bo[u] | 0, m = (hs(r, 2) ^ hs(r, 13) ^ hs(r, 22)) + Rv(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    bo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Vv = class extends bm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const xm = Mi(() => new bm());
Mi(() => new Vv());
var Ni = {}, lh = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = Xs;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let c = [], d = 0;
    for (let y = i.length - 1; y >= 0; y--)
      if (d < 4) {
        const S = n.indexOf(i[y]) >> d;
        let m = 0;
        y !== 0 && (m = n.indexOf(i[y - 1]));
        const E = 1 + d, _ = m % (1 << E) << 5 - E, H = e.c32[S + _];
        d = E, c.unshift(H);
      } else
        d = 0;
    let f = 0;
    for (let y = 0; y < c.length && c[y] === "0"; y++)
      f++;
    c = c.slice(f);
    const u = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = u ? u[0].length : 0;
    for (let y = 0; y < g; y++)
      c.unshift(e.c32[0]);
    if (a) {
      const y = a - c.length;
      for (let S = 0; S < y; S++)
        c.unshift(e.c32[0]);
    }
    return c.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, a) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const c = i.match(`^${e.c32[0]}*`), d = c ? c[0].length : 0;
    let f = [], u = 0, g = 0;
    for (let m = i.length - 1; m >= 0; m--) {
      g === 4 && (f.unshift(n[u]), g = 0, u = 0);
      const _ = (e.c32.indexOf(i[m]) << g) + u, H = n[_ % 16];
      if (g += 1, u = _ >> 4, u > 1 << g)
        throw new Error("Panic error in decoding.");
      f.unshift(H);
    }
    f.unshift(n[u]), f.length % 2 === 1 && f.unshift("0");
    let y = 0;
    for (let m = 0; m < f.length && f[m] === "0"; m++)
      y++;
    f = f.slice(y - y % 2);
    let S = f.join("");
    for (let m = 0; m < d; m++)
      S = `00${S}`;
    if (a) {
      const m = a * 2 - S.length;
      for (let E = 0; E < m; E += 2)
        S = `00${S}`;
    }
    return S;
  }
  e.c32decode = o;
})(lh);
var bi = {};
Object.defineProperty(bi, "__esModule", { value: !0 });
bi.c32checkDecode = bi.c32checkEncode = void 0;
const I0 = Lr, L0 = Xs, rc = lh;
function Sm(e) {
  const t = (0, I0.sha256)((0, I0.sha256)((0, L0.hexToBytes)(e)));
  return (0, L0.bytesToHex)(t.slice(0, 4));
}
function Gv(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = Sm(`${n}${t}`), s = (0, rc.c32encode)(`${t}${r}`);
  return `${rc.c32[e]}${s}`;
}
bi.c32checkEncode = Gv;
function Kv(e) {
  e = (0, rc.c32normalize)(e);
  const t = (0, rc.c32decode)(e.slice(1)), n = e[0], r = rc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), Sm(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
bi.c32checkDecode = Kv;
var vm = {}, Sa = {};
Object.defineProperty(Sa, "__esModule", { value: !0 });
Sa.decode = Sa.encode = void 0;
const Dl = Lr, C0 = Xs, Am = yw, km = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Xv(e, t = "00") {
  const n = typeof e == "string" ? (0, C0.hexToBytes)(e) : e, r = typeof t == "string" ? (0, C0.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Dl.sha256)((0, Dl.sha256)(new Uint8Array([...r, ...n])));
  return Am(km).encode([...r, ...n, ...s.slice(0, 4)]);
}
Sa.encode = Xv;
function Yv(e) {
  const t = Am(km).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Dl.sha256)((0, Dl.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Sa.decode = Yv;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = bi, n = Sa, r = Xs;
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
  function i(f, u) {
    if (!u.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(f, u)}`;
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
  function c(f, u = -1) {
    const g = n.decode(f), y = (0, r.bytesToHex)(g.data), S = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let m;
    return u < 0 ? (m = S, s[S] !== void 0 && (m = s[S])) : m = u, i(m, y);
  }
  e.b58ToC32 = c;
  function d(f, u = -1) {
    const g = a(f), y = g[0], S = g[1];
    let m;
    u < 0 ? (m = y, o[y] !== void 0 && (m = o[y])) : m = u;
    let E = m.toString(16);
    return E.length === 1 && (E = `0${E}`), n.encode(S, E);
  }
  e.c32ToB58 = d;
})(vm);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = lh;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = bi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = vm;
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
})(Ni);
function qv(e, t) {
  switch (t = pm(t ?? hm), e) {
    case js.P2PKH:
      switch (t.transactionVersion) {
        case zs.Mainnet:
          return Ss.MainnetSingleSig;
        case zs.Testnet:
          return Ss.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case js.P2SH:
    case js.P2SHNonSequential:
    case js.P2WPKH:
    case js.P2WSH:
    case js.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case zs.Mainnet:
          return Ss.MainnetMultiSig;
        case zs.Testnet:
          return Ss.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const Wv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Em = Uint8Array.from({ length: 16 }, (e, t) => t), Zv = Em.map((e) => (9 * e + 5) % 16);
let uh = [Em], dh = [Zv];
for (let e = 0; e < 4; e++)
  for (let t of [uh, dh])
    t.push(t[e].map((n) => Wv[n]));
const $m = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Jv = uh.map((e, t) => e.map((n) => $m[t][n])), Qv = dh.map((e, t) => e.map((n) => $m[t][n])), e3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), t3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), qc = (e, t) => e << t | e >>> 32 - t;
function T0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Wc = new Uint32Array(16);
let n3 = class extends ch {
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
    for (let y = 0; y < 16; y++, n += 4)
      Wc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, m = e3[y], E = t3[y], _ = uh[y], H = dh[y], A = Jv[y], I = Qv[y];
      for (let B = 0; B < 16; B++) {
        const K = qc(r + T0(y, o, a, d) + Wc[_[B]] + m, A[B]) + u | 0;
        r = u, u = d, d = qc(a, 10) | 0, a = o, o = K;
      }
      for (let B = 0; B < 16; B++) {
        const K = qc(s + T0(S, i, c, f) + Wc[H[B]] + E, I[B]) + g | 0;
        s = g, g = f, f = qc(c, 10) | 0, c = i, i = K;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Wc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const r3 = Mi(() => new n3()), Zc = BigInt(2 ** 32 - 1), qd = BigInt(32);
function Im(e, t = !1) {
  return t ? { h: Number(e & Zc), l: Number(e >> qd & Zc) } : { h: Number(e >> qd & Zc) | 0, l: Number(e & Zc) | 0 };
}
function s3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Im(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const o3 = (e, t) => BigInt(e >>> 0) << qd | BigInt(t >>> 0), i3 = (e, t, n) => e >>> n, a3 = (e, t, n) => e << 32 - n | t >>> n, c3 = (e, t, n) => e >>> n | t << 32 - n, l3 = (e, t, n) => e << 32 - n | t >>> n, u3 = (e, t, n) => e << 64 - n | t >>> n - 32, d3 = (e, t, n) => e >>> n - 32 | t << 64 - n, f3 = (e, t) => t, h3 = (e, t) => e, p3 = (e, t, n) => e << n | t >>> 32 - n, g3 = (e, t, n) => t << n | e >>> 32 - n, y3 = (e, t, n) => t << n - 32 | e >>> 64 - n, w3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function m3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const b3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), x3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, S3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), v3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, A3 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), k3 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ut = {
  fromBig: Im,
  split: s3,
  toBig: o3,
  shrSH: i3,
  shrSL: a3,
  rotrSH: c3,
  rotrSL: l3,
  rotrBH: u3,
  rotrBL: d3,
  rotr32H: f3,
  rotr32L: h3,
  rotlSH: p3,
  rotlSL: g3,
  rotlBH: y3,
  rotlBL: w3,
  add: m3,
  add3L: b3,
  add3H: x3,
  add4L: S3,
  add4H: v3,
  add5H: k3,
  add5L: A3
}, [E3, $3] = ut.split([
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
].map((e) => BigInt(e))), xo = new Uint32Array(80), So = new Uint32Array(80);
let wu = class extends ch {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      xo[A] = t.getUint32(n), So[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = xo[A - 15] | 0, B = So[A - 15] | 0, K = ut.rotrSH(I, B, 1) ^ ut.rotrSH(I, B, 8) ^ ut.shrSH(I, B, 7), Z = ut.rotrSL(I, B, 1) ^ ut.rotrSL(I, B, 8) ^ ut.shrSL(I, B, 7), re = xo[A - 2] | 0, q = So[A - 2] | 0, b = ut.rotrSH(re, q, 19) ^ ut.rotrBH(re, q, 61) ^ ut.shrSH(re, q, 6), C = ut.rotrSL(re, q, 19) ^ ut.rotrBL(re, q, 61) ^ ut.shrSL(re, q, 6), M = ut.add4L(Z, C, So[A - 7], So[A - 16]), N = ut.add4H(M, K, b, xo[A - 7], xo[A - 16]);
      xo[A] = N | 0, So[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = ut.rotrSH(u, g, 14) ^ ut.rotrSH(u, g, 18) ^ ut.rotrBH(u, g, 41), B = ut.rotrSL(u, g, 14) ^ ut.rotrSL(u, g, 18) ^ ut.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = ut.add5L(H, B, Z, $3[A], So[A]), q = ut.add5H(re, _, I, K, E3[A], xo[A]), b = re | 0, C = ut.rotrSH(r, s, 28) ^ ut.rotrBH(r, s, 34) ^ ut.rotrBH(r, s, 39), M = ut.rotrSL(r, s, 28) ^ ut.rotrBL(r, s, 34) ^ ut.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = ut.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = ut.add3L(b, M, ee);
      r = ut.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ut.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ut.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = ut.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = ut.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = ut.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = ut.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    xo.fill(0), So.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, I3 = class extends wu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, L3 = class extends wu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, C3 = class extends wu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Mi(() => new wu());
Mi(() => new I3());
Mi(() => new L3());
Mi(() => new C3());
var Fl = { exports: {} };
Fl.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", c = "[object Date]", d = "[object Error]", f = "[object Function]", u = "[object GeneratorFunction]", g = "[object Map]", y = "[object Number]", S = "[object Object]", m = "[object Promise]", E = "[object RegExp]", _ = "[object Set]", H = "[object String]", A = "[object Symbol]", I = "[object WeakMap]", B = "[object ArrayBuffer]", K = "[object DataView]", Z = "[object Float32Array]", re = "[object Float64Array]", q = "[object Int8Array]", b = "[object Int16Array]", C = "[object Int32Array]", M = "[object Uint8Array]", N = "[object Uint8ClampedArray]", ee = "[object Uint16Array]", G = "[object Uint32Array]", ge = /[\\^$.*+?()[\]{}|]/g, ie = /\w*$/, Je = /^\[object .+?Constructor\]$/, T = /^(?:0|[1-9]\d*)$/, V = {};
  V[o] = V[i] = V[B] = V[K] = V[a] = V[c] = V[Z] = V[re] = V[q] = V[b] = V[C] = V[g] = V[y] = V[S] = V[E] = V[_] = V[H] = V[A] = V[M] = V[N] = V[ee] = V[G] = !0, V[d] = V[f] = V[I] = !1;
  var oe = typeof ar == "object" && ar && ar.Object === Object && ar, me = typeof self == "object" && self && self.Object === Object && self, Re = oe || me || Function("return this")(), Oe = t && !t.nodeType && t, Nt = Oe && !0 && e && !e.nodeType && e, Ne = Nt && Nt.exports === Oe;
  function O(v, U) {
    return v.set(U[0], U[1]), v;
  }
  function te(v, U) {
    return v.add(U), v;
  }
  function Ae(v, U) {
    for (var Y = -1, ke = v ? v.length : 0; ++Y < ke && U(v[Y], Y, v) !== !1; )
      ;
    return v;
  }
  function pe(v, U) {
    for (var Y = -1, ke = U.length, en = v.length; ++Y < ke; )
      v[en + Y] = U[Y];
    return v;
  }
  function le(v, U, Y, ke) {
    for (var en = -1, Xn = v ? v.length : 0; ++en < Xn; )
      Y = U(Y, v[en], en, v);
    return Y;
  }
  function $e(v, U) {
    for (var Y = -1, ke = Array(v); ++Y < v; )
      ke[Y] = U(Y);
    return ke;
  }
  function ot(v, U) {
    return v == null ? void 0 : v[U];
  }
  function D(v) {
    var U = !1;
    if (v != null && typeof v.toString != "function")
      try {
        U = !!(v + "");
      } catch {
      }
    return U;
  }
  function P(v) {
    var U = -1, Y = Array(v.size);
    return v.forEach(function(ke, en) {
      Y[++U] = [en, ke];
    }), Y;
  }
  function R(v, U) {
    return function(Y) {
      return v(U(Y));
    };
  }
  function J(v) {
    var U = -1, Y = Array(v.size);
    return v.forEach(function(ke) {
      Y[++U] = ke;
    }), Y;
  }
  var ae = Array.prototype, et = Function.prototype, Pe = Object.prototype, De = Re["__core-js_shared__"], Te = function() {
    var v = /[^.]+$/.exec(De && De.keys && De.keys.IE_PROTO || "");
    return v ? "Symbol(src)_1." + v : "";
  }(), Be = et.toString, Ce = Pe.hasOwnProperty, Ze = Pe.toString, Ye = RegExp(
    "^" + Be.call(Ce).replace(ge, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), rt = Ne ? Re.Buffer : void 0, jt = Re.Symbol, ln = Re.Uint8Array, An = R(Object.getPrototypeOf, Object), Vn = Object.create, Gt = Pe.propertyIsEnumerable, En = ae.splice, Nr = Object.getOwnPropertySymbols, Cs = rt ? rt.isBuffer : void 0, lr = R(Object.keys, Object), br = Jt(Re, "DataView"), Ln = Jt(Re, "Map"), Ut = Jt(Re, "Promise"), Gn = Jt(Re, "Set"), Ot = Jt(Re, "WeakMap"), un = Jt(Object, "create"), Dt = fr(br), Ts = fr(Ln), k = fr(Ut), F = fr(Gn), W = fr(Ot), j = jt ? jt.prototype : void 0, se = j ? j.valueOf : void 0;
  function de(v) {
    var U = -1, Y = v ? v.length : 0;
    for (this.clear(); ++U < Y; ) {
      var ke = v[U];
      this.set(ke[0], ke[1]);
    }
  }
  function Fe() {
    this.__data__ = un ? un(null) : {};
  }
  function _e(v) {
    return this.has(v) && delete this.__data__[v];
  }
  function qe(v) {
    var U = this.__data__;
    if (un) {
      var Y = U[v];
      return Y === r ? void 0 : Y;
    }
    return Ce.call(U, v) ? U[v] : void 0;
  }
  function Bt(v) {
    var U = this.__data__;
    return un ? U[v] !== void 0 : Ce.call(U, v);
  }
  function gt(v, U) {
    var Y = this.__data__;
    return Y[v] = un && U === void 0 ? r : U, this;
  }
  de.prototype.clear = Fe, de.prototype.delete = _e, de.prototype.get = qe, de.prototype.has = Bt, de.prototype.set = gt;
  function kt(v) {
    var U = -1, Y = v ? v.length : 0;
    for (this.clear(); ++U < Y; ) {
      var ke = v[U];
      this.set(ke[0], ke[1]);
    }
  }
  function St() {
    this.__data__ = [];
  }
  function vt(v) {
    var U = this.__data__, Y = qs(U, v);
    if (Y < 0)
      return !1;
    var ke = U.length - 1;
    return Y == ke ? U.pop() : En.call(U, Y, 1), !0;
  }
  function dn(v) {
    var U = this.__data__, Y = qs(U, v);
    return Y < 0 ? void 0 : U[Y][1];
  }
  function mn(v) {
    return qs(this.__data__, v) > -1;
  }
  function Yt(v, U) {
    var Y = this.__data__, ke = qs(Y, v);
    return ke < 0 ? Y.push([v, U]) : Y[ke][1] = U, this;
  }
  kt.prototype.clear = St, kt.prototype.delete = vt, kt.prototype.get = dn, kt.prototype.has = mn, kt.prototype.set = Yt;
  function L(v) {
    var U = -1, Y = v ? v.length : 0;
    for (this.clear(); ++U < Y; ) {
      var ke = v[U];
      this.set(ke[0], ke[1]);
    }
  }
  function We() {
    this.__data__ = {
      hash: new de(),
      map: new (Ln || kt)(),
      string: new de()
    };
  }
  function Zt(v) {
    return Vr(this, v).delete(v);
  }
  function xt(v) {
    return Vr(this, v).get(v);
  }
  function fn(v) {
    return Vr(this, v).has(v);
  }
  function Bs(v, U) {
    return Vr(this, v).set(v, U), this;
  }
  L.prototype.clear = We, L.prototype.delete = Zt, L.prototype.get = xt, L.prototype.has = fn, L.prototype.set = Bs;
  function Hr(v) {
    this.__data__ = new kt(v);
  }
  function Di() {
    this.__data__ = new kt();
  }
  function Pr(v) {
    return this.__data__.delete(v);
  }
  function On(v) {
    return this.__data__.get(v);
  }
  function Cn(v) {
    return this.__data__.has(v);
  }
  function Xo(v, U) {
    var Y = this.__data__;
    if (Y instanceof kt) {
      var ke = Y.__data__;
      if (!Ln || ke.length < n - 1)
        return ke.push([v, U]), this;
      Y = this.__data__ = new L(ke);
    }
    return Y.set(v, U), this;
  }
  Hr.prototype.clear = Di, Hr.prototype.delete = Pr, Hr.prototype.get = On, Hr.prototype.has = Cn, Hr.prototype.set = Xo;
  function ss(v, U) {
    var Y = us(v) || no(v) ? $e(v.length, String) : [], ke = Y.length, en = !!ke;
    for (var Xn in v)
      Ce.call(v, Xn) && !(en && (Xn == "length" || Zo(Xn, ke))) && Y.push(Xn);
    return Y;
  }
  function os(v, U, Y) {
    var ke = v[U];
    (!(Ce.call(v, U) && Qo(ke, Y)) || Y === void 0 && !(U in v)) && (v[U] = Y);
  }
  function qs(v, U) {
    for (var Y = v.length; Y--; )
      if (Qo(v[Y][0], U))
        return Y;
    return -1;
  }
  function Et(v, U) {
    return v && ls(U, Ie(U), v);
  }
  function Ws(v, U, Y, ke, en, Xn, tt) {
    var Tn;
    if (ke && (Tn = Xn ? ke(v, en, Xn, tt) : ke(v)), Tn !== void 0)
      return Tn;
    if (!Q(v))
      return v;
    var Bc = us(v);
    if (Bc) {
      if (Tn = Wo(v), !U)
        return qo(v, Tn);
    } else {
      var ro = dr(v), _c = ro == f || ro == u;
      if (X(v))
        return as(v, U);
      if (ro == S || ro == o || _c && !Xn) {
        if (D(v))
          return Xn ? v : {};
        if (Tn = Qs(_c ? {} : v), !U)
          return Ri(v, Et(Tn, v));
      } else {
        if (!V[ro])
          return Xn ? v : {};
        Tn = Dn(v, ro, Ws, U);
      }
    }
    tt || (tt = new Hr());
    var Mc = tt.get(v);
    if (Mc)
      return Mc;
    if (tt.set(v, Tn), !Bc)
      var Nc = Y ? Ms(v) : Ie(v);
    return Ae(Nc || v, function(Ua, zi) {
      Nc && (zi = Ua, Ua = v[zi]), os(Tn, zi, Ws(Ua, U, Y, ke, zi, v, tt));
    }), Tn;
  }
  function Fi(v) {
    return Q(v) ? Vn(v) : {};
  }
  function nr(v, U, Y) {
    var ke = U(v);
    return us(v) ? ke : pe(ke, Y(v));
  }
  function ji(v) {
    return Ze.call(v);
  }
  function is(v) {
    if (!Q(v) || Ns(v))
      return !1;
    var U = ce(v) || D(v) ? Ye : Je;
    return U.test(fr(v));
  }
  function Zs(v) {
    if (!eo(v))
      return lr(v);
    var U = [];
    for (var Y in Object(v))
      Ce.call(v, Y) && Y != "constructor" && U.push(Y);
    return U;
  }
  function as(v, U) {
    if (U)
      return v.slice();
    var Y = new v.constructor(v.length);
    return v.copy(Y), Y;
  }
  function cs(v) {
    var U = new v.constructor(v.byteLength);
    return new ln(U).set(new ln(v)), U;
  }
  function _s(v, U) {
    var Y = U ? cs(v.buffer) : v.buffer;
    return new v.constructor(Y, v.byteOffset, v.byteLength);
  }
  function Yo(v, U, Y) {
    var ke = U ? Y(P(v), !0) : P(v);
    return le(ke, O, new v.constructor());
  }
  function ur(v) {
    var U = new v.constructor(v.source, ie.exec(v));
    return U.lastIndex = v.lastIndex, U;
  }
  function Kn(v, U, Y) {
    var ke = U ? Y(J(v), !0) : J(v);
    return le(ke, te, new v.constructor());
  }
  function Js(v) {
    return se ? Object(se.call(v)) : {};
  }
  function Ur(v, U) {
    var Y = U ? cs(v.buffer) : v.buffer;
    return new v.constructor(Y, v.byteOffset, v.length);
  }
  function qo(v, U) {
    var Y = -1, ke = v.length;
    for (U || (U = Array(ke)); ++Y < ke; )
      U[Y] = v[Y];
    return U;
  }
  function ls(v, U, Y, ke) {
    Y || (Y = {});
    for (var en = -1, Xn = U.length; ++en < Xn; ) {
      var tt = U[en], Tn = void 0;
      os(Y, tt, Tn === void 0 ? v[tt] : Tn);
    }
    return Y;
  }
  function Ri(v, U) {
    return ls(v, Qt(v), U);
  }
  function Ms(v) {
    return nr(v, Ie, Qt);
  }
  function Vr(v, U) {
    var Y = v.__data__;
    return Jo(U) ? Y[typeof U == "string" ? "string" : "hash"] : Y.map;
  }
  function Jt(v, U) {
    var Y = ot(v, U);
    return is(Y) ? Y : void 0;
  }
  var Qt = Nr ? R(Nr, Object) : je, dr = ji;
  (br && dr(new br(new ArrayBuffer(1))) != K || Ln && dr(new Ln()) != g || Ut && dr(Ut.resolve()) != m || Gn && dr(new Gn()) != _ || Ot && dr(new Ot()) != I) && (dr = function(v) {
    var U = Ze.call(v), Y = U == S ? v.constructor : void 0, ke = Y ? fr(Y) : void 0;
    if (ke)
      switch (ke) {
        case Dt:
          return K;
        case Ts:
          return g;
        case k:
          return m;
        case F:
          return _;
        case W:
          return I;
      }
    return U;
  });
  function Wo(v) {
    var U = v.length, Y = v.constructor(U);
    return U && typeof v[0] == "string" && Ce.call(v, "index") && (Y.index = v.index, Y.input = v.input), Y;
  }
  function Qs(v) {
    return typeof v.constructor == "function" && !eo(v) ? Fi(An(v)) : {};
  }
  function Dn(v, U, Y, ke) {
    var en = v.constructor;
    switch (U) {
      case B:
        return cs(v);
      case a:
      case c:
        return new en(+v);
      case K:
        return _s(v, ke);
      case Z:
      case re:
      case q:
      case b:
      case C:
      case M:
      case N:
      case ee:
      case G:
        return Ur(v, ke);
      case g:
        return Yo(v, ke, Y);
      case y:
      case H:
        return new en(v);
      case E:
        return ur(v);
      case _:
        return Kn(v, ke, Y);
      case A:
        return Js(v);
    }
  }
  function Zo(v, U) {
    return U = U ?? s, !!U && (typeof v == "number" || T.test(v)) && v > -1 && v % 1 == 0 && v < U;
  }
  function Jo(v) {
    var U = typeof v;
    return U == "string" || U == "number" || U == "symbol" || U == "boolean" ? v !== "__proto__" : v === null;
  }
  function Ns(v) {
    return !!Te && Te in v;
  }
  function eo(v) {
    var U = v && v.constructor, Y = typeof U == "function" && U.prototype || Pe;
    return v === Y;
  }
  function fr(v) {
    if (v != null) {
      try {
        return Be.call(v);
      } catch {
      }
      try {
        return v + "";
      } catch {
      }
    }
    return "";
  }
  function to(v) {
    return Ws(v, !0, !0);
  }
  function Qo(v, U) {
    return v === U || v !== v && U !== U;
  }
  function no(v) {
    return $(v) && Ce.call(v, "callee") && (!Gt.call(v, "callee") || Ze.call(v) == o);
  }
  var us = Array.isArray;
  function x(v) {
    return v != null && ze(v.length) && !ce(v);
  }
  function $(v) {
    return Me(v) && x(v);
  }
  var X = Cs || yt;
  function ce(v) {
    var U = Q(v) ? Ze.call(v) : "";
    return U == f || U == u;
  }
  function ze(v) {
    return typeof v == "number" && v > -1 && v % 1 == 0 && v <= s;
  }
  function Q(v) {
    var U = typeof v;
    return !!v && (U == "object" || U == "function");
  }
  function Me(v) {
    return !!v && typeof v == "object";
  }
  function Ie(v) {
    return x(v) ? ss(v) : Zs(v);
  }
  function je() {
    return [];
  }
  function yt() {
    return !1;
  }
  e.exports = to;
})(Fl, Fl.exports);
var T3 = Fl.exports;
const Lm = /* @__PURE__ */ Dy(T3);
var Wd;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Wd || (Wd = {}));
function B3(e, t) {
  return { type: Wd.Address, version: e, hash160: t };
}
function _3(e) {
  return Ni.c32address(e.version, e.hash160);
}
const M3 = (e) => r3(xm(e)), N3 = (e) => Xe(M3(e));
wn.hmacSha256Sync = (e, ...t) => {
  const n = mm.create(xm, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function H3(e, t = "mainnet") {
  t = pm(t), e = typeof e == "string" ? Ct(e) : e;
  const n = qv(js.P2PKH, t), r = B3(n, N3(e));
  return _3(r);
}
function P3(e, t) {
  const n = zn.decodeToken(e), r = n.payload;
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
  const s = r.issuer.publicKey, o = H3(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new zn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function U3(e, t = null) {
  let n;
  t ? n = P3(e, t) : n = zn.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const B0 = "_blockstackDidCheckEchoReply", O3 = "echoReply", D3 = "authContinuation";
function F3(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function j3() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[B0];
  if (typeof t == "boolean")
    return t;
  const n = F3(e.location.search), r = n[O3];
  if (r) {
    e[B0] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[D3];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Zd {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new qy();
    else
      throw new L2("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new f0(t.sessionOptions) : this.store = new f0() : t ? this.store = new d0(t.sessionOptions) : this.store = new d0();
  }
  makeAuthRequestToken(t, n, r, s, o, i = T2().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new Od("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, o = o || c.appDomain, $v(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = Ev();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Xf("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (j3())
        return ra.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      ra.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = Q2()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Oc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = zn.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Bv(t))
      throw new Oc("Invalid authentication response.");
    let a = o.private_key, c = o.core_token;
    if (Xu(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await l0(s, o.private_key);
          } catch {
            if (ra.warn("Failed decryption of appPrivateKey, will try to use as given"), !wn.isValidPrivateKey(o.private_key))
              throw new Oc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await l0(s, c);
          } catch {
            ra.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Oc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = R2, f;
    Xu(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Xu(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (f = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: dm(o.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: f
    }, g = o.profile_url;
    if (!u.profile && g) {
      const y = await n(g);
      if (!y.ok)
        u.profile = Object.assign({}, E2);
      else {
        const S = await y.text(), m = JSON.parse(S);
        u.profile = U3(m[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new Od("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), RS(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), zS(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Zd.prototype.makeAuthRequest = Zd.prototype.makeAuthRequestToken;
const R3 = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], z3 = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = R3(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!mu(r.id));
  return t.concat(n);
}, mu = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), Cm = "STX_PROVIDER", xi = () => typeof window > "u" ? null : window.localStorage.getItem(Cm), V3 = (e) => {
  typeof window < "u" && window.localStorage.setItem(Cm, e);
}, G3 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function K3(e, t) {
  const n = {};
  return Object.assign(n, G3, t), await fetch(e, n);
}
function X3(e) {
  let t = K3, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function Y3(...e) {
  const { fetchLib: t, middlewares: n } = X3(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const c of n)
      typeof c.pre == "function" && (i = await Promise.resolve(c.pre({
        fetch: t,
        ...i
      })) ?? i);
    let a = await t(i.url, i.init);
    for (const c of n)
      typeof c.post == "function" && (a = await Promise.resolve(c.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (a == null ? void 0 : a.clone()) ?? a
      })) ?? a);
    return a;
  };
}
var va;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(va || (va = {}));
var Si;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Si || (Si = {}));
var _0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(_0 || (_0 = {}));
const q3 = "https://api.mainnet.hiro.so", W3 = "https://api.testnet.hiro.so", Z3 = "http://localhost:3999", J3 = ["mainnet", "testnet", "devnet", "mocknet"];
class vi {
  constructor(t) {
    this.version = Si.Mainnet, this.chainId = va.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Si.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? Y3();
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
vi.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Jd();
    case "testnet":
      return new Qd();
    case "devnet":
      return new Q3();
    case "mocknet":
      return new Tm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${J3.join(", ")}`);
  }
};
vi.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : vi.fromName(e);
class Jd extends vi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? q3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Si.Mainnet, this.chainId = va.Mainnet;
  }
}
class Qd extends vi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? W3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Si.Testnet, this.chainId = va.Testnet;
  }
}
class Tm extends vi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? Z3,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Si.Testnet, this.chainId = va.Testnet;
  }
}
const Q3 = Tm;
var Ai;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Ai || (Ai = {}));
var jl;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(jl || (jl = {}));
Ai.Mainnet;
var ki;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(ki || (ki = {}));
var Ei;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ei || (Ei = {}));
ki.Mainnet;
const eA = {
  chainId: Ai.Mainnet,
  transactionVersion: ki.Mainnet,
  peerNetworkId: jl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ei.MainnetSingleSig,
    multiSig: Ei.MainnetMultiSig
  },
  client: { baseUrl: Ky }
}, ef = {
  chainId: Ai.Testnet,
  transactionVersion: ki.Testnet,
  peerNetworkId: jl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ei.TestnetSingleSig,
    multiSig: Ei.TestnetMultiSig
  },
  client: { baseUrl: Xy }
}, Al = {
  ...ef,
  addressVersion: { ...ef.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Yy }
}, tA = {
  ...Al,
  addressVersion: { ...Al.addressVersion },
  client: { ...Al.client }
};
function nA(e) {
  switch (e) {
    case "mainnet":
      return eA;
    case "testnet":
      return ef;
    case "devnet":
      return Al;
    case "mocknet":
      return tA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function rA(e) {
  return typeof e == "string" ? nA(e) : e;
}
function sA(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const M0 = /* @__PURE__ */ new Map();
function Bm(e, t) {
  const n = M0.get(e);
  if (n !== void 0)
    return n(t);
  const r = sA(e);
  return M0.set(e, r), Bm(e, t);
}
let Wt = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? Ct(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return q2(this.readBytes(4), 0);
  }
  readUInt8() {
    return X2(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return G2(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Xe(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Xe(n);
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
    if (Bm(t, r))
      return r;
    throw n(r);
  }
};
const oA = 128, iA = 128, _m = 16, di = 32, tf = 80, bu = 65, aA = 32, cA = 64, Rl = 34, lA = 1 + 16 * 1024 * 1024, uA = 165, dA = 16, fA = 16, hA = 20, pA = fA + 2 + hA, gA = pA + 4, yA = lA + (uA + dA * gA);
var Pt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Pt || (Pt = {}));
var nf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(nf || (nf = {}));
var kr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(kr || (kr = {}));
const ed = ["onChainOnly", "offChainOnly", "any"];
ed[0] + "", kr.OnChainOnly, ed[1] + "", kr.OffChainOnly, ed[2] + "", kr.Any, kr.OnChainOnly + "", kr.OnChainOnly, kr.OffChainOnly + "", kr.OffChainOnly, kr.Any + "", kr.Any;
var zl;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(zl || (zl = {}));
var nn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(nn || (nn = {}));
var gn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(gn || (gn = {}));
var Kt;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Kt || (Kt = {}));
var an;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(an || (an = {}));
var sc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(sc || (sc = {}));
var rf;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(rf || (rf = {}));
var sf;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(sf || (sf = {}));
var ir;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(ir || (ir = {}));
var N0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(N0 || (N0 = {}));
var of;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(of || (of = {}));
var Wr;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Wr || (Wr = {}));
var H0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(H0 || (H0 = {}));
let xu = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, sa = class extends xu {
  constructor(t) {
    super(t);
  }
}, rr = class extends xu {
  constructor(t) {
    super(t);
  }
}, Vl = class extends xu {
  constructor(t) {
    super(t);
  }
}, ii = class extends xu {
  constructor(t) {
    super(t);
  }
};
function af(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function wA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Mm(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function mA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  af(e.outputLen), af(e.blockLen);
}
function bA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function xA(e, t) {
  Mm(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ai = {
  number: af,
  bool: wA,
  bytes: Mm,
  hash: mA,
  exists: bA,
  output: xA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const td = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ps = (e, t) => e << 32 - t | e >>> t, SA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!SA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function vA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function fh(e) {
  if (typeof e == "string" && (e = vA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Nm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Hi(e) {
  const t = (r) => e().update(fh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Hm = class extends Nm {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ai.hash(t);
    const r = fh(n);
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
    return ai.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ai.exists(this), ai.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const Pm = (e, t, n) => new Hm(e, t).update(n).digest();
Pm.create = (e, t) => new Hm(e, t);
function AA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let hh = class extends Nm {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = td(this.buffer);
  }
  update(t) {
    ai.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = fh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = td(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ai.exists(this), ai.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    AA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = td(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const kA = (e, t, n) => e & t ^ ~e & n, EA = (e, t, n) => e & t ^ e & n ^ t & n, $A = new Uint32Array([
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
]), Ao = new Uint32Array(64);
let Um = class extends hh {
  constructor() {
    super(64, 32, 8, !1), this.A = vo[0] | 0, this.B = vo[1] | 0, this.C = vo[2] | 0, this.D = vo[3] | 0, this.E = vo[4] | 0, this.F = vo[5] | 0, this.G = vo[6] | 0, this.H = vo[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ao[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ao[u - 15], y = Ao[u - 2], S = ps(g, 7) ^ ps(g, 18) ^ g >>> 3, m = ps(y, 17) ^ ps(y, 19) ^ y >>> 10;
      Ao[u] = m + Ao[u - 7] + S + Ao[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ps(a, 6) ^ ps(a, 11) ^ ps(a, 25), y = f + g + kA(a, c, d) + $A[u] + Ao[u] | 0, m = (ps(r, 2) ^ ps(r, 13) ^ ps(r, 22)) + EA(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    Ao.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, IA = class extends Um {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const ph = Hi(() => new Um());
Hi(() => new IA());
const LA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Om = Uint8Array.from({ length: 16 }, (e, t) => t), CA = Om.map((e) => (9 * e + 5) % 16);
let gh = [Om], yh = [CA];
for (let e = 0; e < 4; e++)
  for (let t of [gh, yh])
    t.push(t[e].map((n) => LA[n]));
const Dm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), TA = gh.map((e, t) => e.map((n) => Dm[t][n])), BA = yh.map((e, t) => e.map((n) => Dm[t][n])), _A = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), MA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Jc = (e, t) => e << t | e >>> 32 - t;
function P0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Qc = new Uint32Array(16);
let NA = class extends hh {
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
    for (let y = 0; y < 16; y++, n += 4)
      Qc[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, m = _A[y], E = MA[y], _ = gh[y], H = yh[y], A = TA[y], I = BA[y];
      for (let B = 0; B < 16; B++) {
        const K = Jc(r + P0(y, o, a, d) + Qc[_[B]] + m, A[B]) + u | 0;
        r = u, u = d, d = Jc(a, 10) | 0, a = o, o = K;
      }
      for (let B = 0; B < 16; B++) {
        const K = Jc(s + P0(S, i, c, f) + Qc[H[B]] + E, I[B]) + g | 0;
        s = g, g = f, f = Jc(c, 10) | 0, c = i, i = K;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Qc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const HA = Hi(() => new NA()), el = BigInt(2 ** 32 - 1), cf = BigInt(32);
function Fm(e, t = !1) {
  return t ? { h: Number(e & el), l: Number(e >> cf & el) } : { h: Number(e >> cf & el) | 0, l: Number(e & el) | 0 };
}
function PA(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Fm(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const UA = (e, t) => BigInt(e >>> 0) << cf | BigInt(t >>> 0), OA = (e, t, n) => e >>> n, DA = (e, t, n) => e << 32 - n | t >>> n, FA = (e, t, n) => e >>> n | t << 32 - n, jA = (e, t, n) => e << 32 - n | t >>> n, RA = (e, t, n) => e << 64 - n | t >>> n - 32, zA = (e, t, n) => e >>> n - 32 | t << 64 - n, VA = (e, t) => t, GA = (e, t) => e, KA = (e, t, n) => e << n | t >>> 32 - n, XA = (e, t, n) => t << n | e >>> 32 - n, YA = (e, t, n) => t << n - 32 | e >>> 64 - n, qA = (e, t, n) => e << n - 32 | t >>> 64 - n;
function WA(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const ZA = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), JA = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, QA = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), e4 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, t4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), n4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, dt = {
  fromBig: Fm,
  split: PA,
  toBig: UA,
  shrSH: OA,
  shrSL: DA,
  rotrSH: FA,
  rotrSL: jA,
  rotrBH: RA,
  rotrBL: zA,
  rotr32H: VA,
  rotr32L: GA,
  rotlSH: KA,
  rotlSL: XA,
  rotlBH: YA,
  rotlBL: qA,
  add: WA,
  add3L: ZA,
  add3H: JA,
  add4L: QA,
  add4H: e4,
  add5H: n4,
  add5L: t4
}, [r4, s4] = dt.split([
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
].map((e) => BigInt(e))), ko = new Uint32Array(80), Eo = new Uint32Array(80);
let Su = class extends hh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      ko[A] = t.getUint32(n), Eo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = ko[A - 15] | 0, B = Eo[A - 15] | 0, K = dt.rotrSH(I, B, 1) ^ dt.rotrSH(I, B, 8) ^ dt.shrSH(I, B, 7), Z = dt.rotrSL(I, B, 1) ^ dt.rotrSL(I, B, 8) ^ dt.shrSL(I, B, 7), re = ko[A - 2] | 0, q = Eo[A - 2] | 0, b = dt.rotrSH(re, q, 19) ^ dt.rotrBH(re, q, 61) ^ dt.shrSH(re, q, 6), C = dt.rotrSL(re, q, 19) ^ dt.rotrBL(re, q, 61) ^ dt.shrSL(re, q, 6), M = dt.add4L(Z, C, Eo[A - 7], Eo[A - 16]), N = dt.add4H(M, K, b, ko[A - 7], ko[A - 16]);
      ko[A] = N | 0, Eo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = dt.rotrSH(u, g, 14) ^ dt.rotrSH(u, g, 18) ^ dt.rotrBH(u, g, 41), B = dt.rotrSL(u, g, 14) ^ dt.rotrSL(u, g, 18) ^ dt.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = dt.add5L(H, B, Z, s4[A], Eo[A]), q = dt.add5H(re, _, I, K, r4[A], ko[A]), b = re | 0, C = dt.rotrSH(r, s, 28) ^ dt.rotrBH(r, s, 34) ^ dt.rotrBH(r, s, 39), M = dt.rotrSL(r, s, 28) ^ dt.rotrBL(r, s, 34) ^ dt.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = dt.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = dt.add3L(b, M, ee);
      r = dt.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = dt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = dt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = dt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = dt.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = dt.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = dt.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = dt.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = dt.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    ko.fill(0), Eo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, o4 = class extends Su {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, i4 = class extends Su {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, a4 = class extends Su {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Hi(() => new Su());
Hi(() => new o4());
const c4 = Hi(() => new i4());
Hi(() => new a4());
var $t;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})($t || ($t = {}));
var In;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(In || (In = {}));
function wh(e) {
  return In[e];
}
const l4 = () => ({ type: $t.BoolTrue }), u4 = () => ({ type: $t.BoolFalse }), d4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: $t.Buffer, value: Xe(e) };
}, U0 = BigInt("0xffffffffffffffffffffffffffffffff"), f4 = BigInt(0), O0 = BigInt("0x7fffffffffffffffffffffffffffffff"), D0 = BigInt("-170141183460469231731687303715884105728"), h4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = Fd(Ct(e))), mr(e, Uint8Array) && (e = Fd(e));
  const t = tr(e);
  if (t > O0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${O0}`);
  if (t < D0)
    throw new RangeError(`Cannot construct clarity integer form value less than ${D0}`);
  return { type: $t.Int, value: t };
}, p4 = (e) => {
  const t = tr(e);
  if (t < f4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > U0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${U0}`);
  return { type: $t.UInt, value: t };
};
function g4(e) {
  return { type: $t.List, value: e };
}
function jm() {
  return { type: $t.OptionalNone };
}
function Rm(e) {
  return { type: $t.OptionalSome, value: e };
}
var ve;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(ve || (ve = {}));
function y4() {
  return {
    type: ve.Address,
    version: Ei.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function F0(e) {
  if (e && Zm(e, Rl))
    throw new Error(`Memo exceeds maximum length of ${Rl} bytes`);
  return { type: ve.MemoString, content: e };
}
function mh(e, t) {
  return {
    type: ve.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function lf(e) {
  if (Ct(e).byteLength != bu)
    throw Error("Invalid signature");
  return {
    type: ve.MessageSignature,
    data: e
  };
}
function w4(e, t, n) {
  return typeof e == "string" && (e = M4(e)), typeof n == "string" && (n = F0(n)), {
    type: ve.Payload,
    payloadType: Pt.TokenTransfer,
    recipient: e,
    amount: tr(t),
    memo: n ?? F0("")
  };
}
function m4(e, t, n, r) {
  return typeof t == "string" && (t = ts(t)), typeof n == "string" && (n = ts(n)), {
    type: ve.Payload,
    payloadType: Pt.ContractCall,
    contractAddress: typeof e == "string" ? Ko(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function b4(e) {
  return ts(e, 4, 1e5);
}
function j0(e, t, n) {
  return typeof e == "string" && (e = ts(e)), typeof t == "string" && (t = b4(t)), typeof n == "number" ? {
    type: ve.Payload,
    payloadType: Pt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: ve.Payload,
    payloadType: Pt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function x4() {
  return { type: ve.Payload, payloadType: Pt.PoisonMicroblock };
}
function R0(e, t) {
  if (e.byteLength != di)
    throw Error(`Coinbase buffer size must be ${di} bytes`);
  return t != null ? {
    type: ve.Payload,
    payloadType: Pt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: ve.Payload,
    payloadType: Pt.Coinbase,
    coinbaseBytes: e
  };
}
function S4(e, t, n) {
  if (e.byteLength != di)
    throw Error(`Coinbase buffer size must be ${di} bytes`);
  if (n.byteLength != tf)
    throw Error(`VRF proof buffer size must be ${tf} bytes`);
  return {
    type: ve.Payload,
    payloadType: Pt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === $t.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function v4(e, t, n, r, s, o, i) {
  return {
    type: ve.Payload,
    payloadType: Pt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function ts(e, t, n) {
  const r = t || 1, s = n || oA;
  if (Zm(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: ve.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function A4(e, t, n) {
  return {
    type: ve.Asset,
    address: Ko(e),
    contractName: ts(t),
    assetName: ts(n)
  };
}
function Ko(e) {
  const t = Ni.c32addressDecode(e);
  return {
    type: ve.Address,
    version: t[0],
    hash160: t[1]
  };
}
function k4(e, t) {
  const n = Ko(e), r = ts(t);
  return {
    type: ve.Principal,
    prefix: ir.Contract,
    address: n,
    contractName: r
  };
}
function E4(e) {
  const t = Ko(e);
  return {
    type: ve.Principal,
    prefix: ir.Standard,
    address: t
  };
}
function oa(e, t) {
  return {
    pubKeyEncoding: e,
    type: ve.TransactionAuthField,
    contents: t
  };
}
function Ds(e) {
  switch (e.type) {
    case ve.Address:
      return Lc(e);
    case ve.Principal:
      return zm(e);
    case ve.LengthPrefixedString:
      return ka(e);
    case ve.MemoString:
      return I4(e);
    case ve.Asset:
      return Gm(e);
    case ve.PostCondition:
      return Xm(e);
    case ve.PublicKey:
      return ff(e);
    case ve.LengthPrefixedList:
      return bh(e);
    case ve.Payload:
      return Ym(e);
    case ve.TransactionAuthField:
      return _4(e);
    case ve.MessageSignature:
      return xh(e);
  }
}
function Lc(e) {
  const t = [];
  return t.push(Ct(Ac(e.version, 1))), t.push(Ct(e.hash160)), Sn(t);
}
function Aa(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = au(Xe(t.readBytes(1))), r = Xe(t.readBytes(20));
  return { type: ve.Address, version: n, hash160: r };
}
function zm(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === ir.Standard || e.prefix === ir.Contract) && t.push(Lc(e.address)), e.prefix === ir.Contract && t.push(ka(e.contractName)), Sn(t);
}
function $4(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = t.readUInt8Enum(ir, (o) => {
    throw new rr(`Unexpected Principal payload type: ${o}`);
  });
  if (n === ir.Origin)
    return { type: ve.Principal, prefix: n };
  const r = Aa(t);
  if (n === ir.Standard)
    return { type: ve.Principal, prefix: n, address: r };
  const s = jr(t);
  return {
    type: ve.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function ka(e) {
  const t = [], n = Bi(e.content), r = n.byteLength;
  return t.push(Ct(Ac(r, e.lengthPrefixBytes))), t.push(n), Sn(t);
}
function jr(e, t, n) {
  t = t || 1;
  const r = mr(e, Wt) ? e : new Wt(e), s = au(Xe(r.readBytes(t))), o = kc(r.readBytes(s));
  return ts(o, t, n ?? 128);
}
function I4(e) {
  const t = [], n = Bi(e.content), r = tk(Xe(n), Rl * 2);
  return t.push(Ct(r)), Sn(t);
}
function Vm(e) {
  const t = mr(e, Wt) ? e : new Wt(e);
  let n = kc(t.readBytes(Rl));
  return n = n.replace(/\u0000*$/, ""), { type: ve.MemoString, content: n };
}
function Gm(e) {
  const t = [];
  return t.push(Lc(e.address)), t.push(ka(e.contractName)), t.push(ka(e.assetName)), Sn(t);
}
function uf(e) {
  const t = mr(e, Wt) ? e : new Wt(e);
  return {
    type: ve.Asset,
    address: Aa(t),
    contractName: jr(t),
    assetName: jr(t)
  };
}
function bh(e) {
  const t = e.values, n = [];
  n.push(Ct(Ac(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(Ds(r));
  return Sn(n);
}
function Km(e, t, n) {
  const r = mr(e, Wt) ? e : new Wt(e), s = au(Xe(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case ve.Address:
        o.push(Aa(r));
        break;
      case ve.LengthPrefixedString:
        o.push(jr(r));
        break;
      case ve.MemoString:
        o.push(Vm(r));
        break;
      case ve.Asset:
        o.push(uf(r));
        break;
      case ve.PostCondition:
        o.push(C4(r));
        break;
      case ve.PublicKey:
        o.push(hf(r));
        break;
      case ve.TransactionAuthField:
        o.push(B4(r));
        break;
    }
  return mh(o, n);
}
function L4(e) {
  return Xe(Xm(e));
}
function Xm(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(zm(e.principal)), (e.conditionType === nn.Fungible || e.conditionType === nn.NonFungible) && t.push(Gm(e.asset)), e.conditionType === nn.NonFungible && t.push(vs(e.assetName)), t.push(e.conditionCode), e.conditionType === nn.STX || e.conditionType === nn.Fungible || e.conditionType === nn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new sa("The post-condition amount may not be larger than 8 bytes");
    t.push(Vo(e.amount, 8));
  }
  return Sn(t);
}
function C4(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = t.readUInt8Enum(nn, (a) => {
    throw new rr(`Could not read ${a} as PostConditionType`);
  }), r = $4(t);
  let s, o, i;
  switch (n) {
    case nn.STX:
      return s = t.readUInt8Enum(sc, (c) => {
        throw new rr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Xe(t.readBytes(8))}`), {
        type: ve.PostCondition,
        conditionType: nn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case nn.Fungible:
      return o = uf(t), s = t.readUInt8Enum(sc, (c) => {
        throw new rr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Xe(t.readBytes(8))}`), {
        type: ve.PostCondition,
        conditionType: nn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case nn.NonFungible:
      o = uf(t);
      const a = bs(t);
      return s = t.readUInt8Enum(rf, (c) => {
        throw new rr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: ve.PostCondition,
        conditionType: nn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case nn.Staking:
      return s = t.readUInt8Enum(sc, (c) => {
        throw new rr(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${Xe(t.readBytes(8))}`), {
        type: ve.PostCondition,
        conditionType: nn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case nn.PoX: {
      const c = t.readUInt8Enum(sf, (d) => {
        throw new rr(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: ve.PostCondition,
        conditionType: nn.PoX,
        principal: r,
        conditionCode: c
      };
    }
  }
}
function Ym(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Pt.TokenTransfer:
      t.push(vs(e.recipient)), t.push(Vo(e.amount, 8)), t.push(Ds(e.memo));
      break;
    case Pt.ContractCall:
      t.push(Ds(e.contractAddress)), t.push(Ds(e.contractName)), t.push(Ds(e.functionName));
      const n = new Uint8Array(4);
      gi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(vs(r));
      });
      break;
    case Pt.SmartContract:
      t.push(Ds(e.contractName)), t.push(Ds(e.codeBody));
      break;
    case Pt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(Ds(e.contractName)), t.push(Ds(e.codeBody));
      break;
    case Pt.PoisonMicroblock:
      break;
    case Pt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Pt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(vs(e.recipient));
      break;
    case Pt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(vs(e.recipient ? Rm(e.recipient) : jm())), t.push(e.vrfProof);
      break;
    case Pt.TenureChange:
      t.push(Ct(e.tenureHash)), t.push(Ct(e.previousTenureHash)), t.push(Ct(e.burnViewHash)), t.push(Ct(e.previousTenureEnd)), t.push(gi(new Uint8Array(4), e.previousTenureBlocks)), t.push(Y2(new Uint8Array(1), e.cause)), t.push(Ct(e.publicKeyHash));
      break;
  }
  return Sn(t);
}
function T4(e) {
  const t = mr(e, Wt) ? e : new Wt(e);
  switch (t.readUInt8Enum(Pt, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Pt.TokenTransfer:
      const r = bs(t), s = tr(t.readBytes(8)), o = Vm(t);
      return w4(r, s, o);
    case Pt.ContractCall:
      const i = Aa(t), a = jr(t), c = jr(t), d = [], f = t.readUInt32BE();
      for (let I = 0; I < f; I++) {
        const B = bs(t);
        d.push(B);
      }
      return m4(i, a, c, d);
    case Pt.SmartContract:
      const u = jr(t), g = jr(t, 4, 1e5);
      return j0(u, g);
    case Pt.VersionedSmartContract: {
      const I = t.readUInt8Enum(nf, (Z) => {
        throw new Error(`Cannot recognize ClarityVersion: ${Z}`);
      }), B = jr(t), K = jr(t, 4, yA);
      return j0(B, K, I);
    }
    case Pt.PoisonMicroblock:
      return x4();
    case Pt.Coinbase: {
      const I = t.readBytes(di);
      return R0(I);
    }
    case Pt.CoinbaseToAltRecipient: {
      const I = t.readBytes(di), B = bs(t);
      return R0(I, B);
    }
    case Pt.NakamotoCoinbase: {
      const I = t.readBytes(di), B = bs(t), K = t.readBytes(tf);
      return S4(I, B, K);
    }
    case Pt.TenureChange:
      const y = Xe(t.readBytes(20)), S = Xe(t.readBytes(20)), m = Xe(t.readBytes(20)), E = Xe(t.readBytes(32)), _ = t.readUInt32BE(), H = t.readUInt8Enum(of, (I) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${I}`);
      }), A = Xe(t.readBytes(20));
      return v4(y, S, m, E, _, H, A);
  }
}
function df(e) {
  const t = mr(e, Wt) ? e : new Wt(e);
  return lf(Xe(t.readBytes(bu)));
}
function B4(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = t.readUInt8Enum(Wr, (r) => {
    throw new rr(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case Wr.PublicKeyCompressed:
      return oa(an.Compressed, hf(t));
    case Wr.PublicKeyUncompressed:
      return oa(an.Uncompressed, _a(fk(hf(t).data)));
    case Wr.SignatureCompressed:
      return oa(an.Compressed, df(t));
    case Wr.SignatureUncompressed:
      return oa(an.Uncompressed, df(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function xh(e) {
  return Ct(e.data);
}
function _4(e) {
  const t = [];
  switch (e.contents.type) {
    case ve.PublicKey:
      t.push(e.pubKeyEncoding === an.Compressed ? Wr.PublicKeyCompressed : Wr.PublicKeyUncompressed), t.push(Ct(dk(e.contents.data)));
      break;
    case ve.MessageSignature:
      t.push(e.pubKeyEncoding === an.Compressed ? Wr.SignatureCompressed : Wr.SignatureUncompressed), t.push(xh(e.contents));
      break;
  }
  return Sn(t);
}
function ff(e) {
  return e.data.slice();
}
function hf(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = t.readUInt8(), r = n === 4 ? cA : aA;
  return _a(Sn([n, t.readBytes(r)]));
}
function Sh(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Kt.P2PKH || t === Kt.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Kt.P2WPKH || t === Kt.P2WSH || t === Kt.P2WSHNonSequential) && !r.map((s) => s.data).every(Ma))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Kt.P2PKH:
      return tl(e, nk(r[0].data));
    case Kt.P2WPKH:
      return tl(e, rk(r[0].data));
    case Kt.P2SH:
    case Kt.P2SHNonSequential:
      return tl(e, sk(n, r.map(ff)));
    case Kt.P2WSH:
    case Kt.P2WSHNonSequential:
      return tl(e, ok(n, r.map(ff)));
  }
}
function tl(e, t) {
  return { type: ve.Address, version: e, hash160: t };
}
function vh(e) {
  return Ni.c32address(e.version, e.hash160);
}
function z0(e) {
  const [t, n, r] = e.split(/\.|::/);
  return A4(t, n, r);
}
function Va(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return k4(t, n);
  } else
    return E4(e);
}
function M4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return P4(t, n);
  } else
    return N4(e);
}
function N4(e) {
  const t = Ko(e);
  return { type: $t.PrincipalStandard, value: vh(t) };
}
function H4(e) {
  return { type: $t.PrincipalStandard, value: vh(e) };
}
function P4(e, t) {
  const n = Ko(e), r = ts(t);
  return qm(n, r);
}
function qm(e, t) {
  if (Bi(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: $t.PrincipalContract,
    value: `${vh(e)}.${t.content}`
  };
}
function U4(e) {
  return { type: $t.ResponseErr, value: e };
}
function O4(e) {
  return { type: $t.ResponseOk, value: e };
}
const D4 = (e) => ({ type: $t.StringASCII, value: e }), F4 = (e) => ({ type: $t.StringUTF8, value: e });
function j4(e) {
  for (const t in e)
    if (!ik(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: $t.Tuple, value: e };
}
function bs(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Wt(Ct(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Wt(e) : t = e;
  switch (t.readUInt8Enum(In, (r) => {
    throw new rr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case In.int:
      return h4(Fd(t.readBytes(16)));
    case In.uint:
      return p4(t.readBytes(16));
    case In.buffer:
      const r = t.readUInt32BE();
      return d4(t.readBytes(r));
    case In.true:
      return l4();
    case In.false:
      return u4();
    case In.address:
      const s = Aa(t);
      return H4(s);
    case In.contract:
      const o = Aa(t), i = jr(t);
      return qm(o, i);
    case In.ok:
      return O4(bs(t));
    case In.err:
      return U4(bs(t));
    case In.none:
      return jm();
    case In.some:
      return Rm(bs(t));
    case In.list:
      const a = t.readUInt32BE(), c = [];
      for (let m = 0; m < a; m++)
        c.push(bs(t));
      return g4(c);
    case In.tuple:
      const d = t.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const E = jr(t).content;
        if (E === void 0)
          throw new rr('"content" is undefined');
        f[E] = bs(t);
      }
      return j4(f);
    case In.ascii:
      const u = t.readUInt32BE(), g = F2(t.readBytes(u));
      return D4(g);
    case In.utf8:
      const y = t.readUInt32BE(), S = kc(t.readBytes(y));
      return F4(S);
    default:
      throw new rr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function $s(e, t) {
  return Sn([wh(e), t]);
}
function R4(e) {
  return new Uint8Array([wh(e.type)]);
}
function z4(e) {
  return e.type === $t.OptionalNone ? new Uint8Array([wh(e.type)]) : $s(e.type, vs(e.value));
}
function V4(e) {
  const t = new Uint8Array(4);
  return gi(t, Math.ceil(e.value.length / 2), 0), $s(e.type, ks(t, Ct(e.value)));
}
function G4(e) {
  const t = Yf(H2(BigInt(e.value), BigInt(iA)), _m);
  return $s(e.type, t);
}
function K4(e) {
  const t = Yf(BigInt(e.value), _m);
  return $s(e.type, t);
}
function X4(e) {
  return $s(e.type, Lc(Ko(e.value)));
}
function Y4(e) {
  const [t, n] = ak(e.value);
  return $s(e.type, ks(Lc(Ko(t)), ka(ts(n))));
}
function q4(e) {
  return $s(e.type, vs(e.value));
}
function W4(e) {
  const t = [], n = new Uint8Array(4);
  gi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = vs(r);
    t.push(s);
  }
  return $s(e.type, Sn(t));
}
function Z4(e) {
  const t = [], n = new Uint8Array(4);
  gi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ts(s);
    t.push(ka(o));
    const i = vs(e.value[s]);
    t.push(i);
  }
  return $s(e.type, Sn(t));
}
function Wm(e, t) {
  const n = [], r = t == "ascii" ? D2(e.value) : Bi(e.value), s = new Uint8Array(4);
  return gi(s, r.length, 0), n.push(s), n.push(r), $s(e.type, Sn(n));
}
function J4(e) {
  return Wm(e, "ascii");
}
function Q4(e) {
  return Wm(e, "utf8");
}
function V0(e) {
  return Xe(vs(e));
}
function vs(e) {
  switch (e.type) {
    case $t.BoolTrue:
    case $t.BoolFalse:
      return R4(e);
    case $t.OptionalNone:
    case $t.OptionalSome:
      return z4(e);
    case $t.Buffer:
      return V4(e);
    case $t.UInt:
      return K4(e);
    case $t.Int:
      return G4(e);
    case $t.PrincipalStandard:
      return X4(e);
    case $t.PrincipalContract:
      return Y4(e);
    case $t.ResponseOk:
    case $t.ResponseErr:
      return q4(e);
    case $t.List:
      return W4(e);
    case $t.Tuple:
      return Z4(e);
    case $t.StringASCII:
      return J4(e);
    case $t.StringUTF8:
      return Q4(e);
    default:
      throw new sa("Unable to serialize. Invalid Clarity Value.");
  }
}
const ek = (e) => e.length % 2 ? `0${e}` : e, tk = (e, t) => e.padEnd(t, "0"), Zm = (e, t) => e ? Bi(e).length > t : !1;
function pf(e) {
  return Lm(e);
}
const uc = (e) => HA(ph(e)), Ah = (e) => Xe(c4(e)), nk = (e) => Xe(uc(e)), rk = (e) => {
  const t = uc(e), n = ks(new Uint8Array([0]), new Uint8Array([t.length]), t), r = uc(n);
  return Xe(r);
}, sk = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Sn(n), s = uc(r);
  return Xe(s);
}, ok = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = Sn(n), s = ph(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Sn(o), a = uc(i);
  return Xe(a);
};
function ik(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function ak(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
wn.hmacSha256Sync = (e, ...t) => {
  const n = Pm.create(ph, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function _a(e) {
  return e = typeof e == "string" ? Ct(e) : e, {
    type: ve.PublicKey,
    data: e
  };
}
function ck(e, t, n = an.Compressed) {
  const r = V2(t), s = new Tr(Gp(r.r), Gp(r.s)), o = mt.fromSignature(e, s, r.recoveryId), i = n === an.Compressed;
  return o.toHex(i);
}
function lk(e) {
  return typeof e == "string" ? e : Xe(e);
}
const kh = lk;
function Jm(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === z2;
}
function Ma(e) {
  return !kh(e).startsWith("04");
}
function uk(e) {
  e = qf(e);
  const t = Jm(e);
  return Xe(Ec(e.slice(0, 32), t));
}
function dk(e) {
  return mt.fromHex(kh(e)).toHex(!0);
}
function fk(e) {
  return mt.fromHex(kh(e)).toHex(!1);
}
function hk(e, t) {
  e = qf(e);
  const [n, r] = lu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Ac(r, 1) + Tr.fromHex(n).toCompactHex();
}
function Eh() {
  return {
    type: ve.MessageSignature,
    data: Xe(new Uint8Array(bu))
  };
}
function Qm(e, t, n, r) {
  const s = Sh(0, e, 1, [_a(t)]).hash160, o = Ma(t) ? an.Compressed : an.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: tr(n),
    fee: tr(r),
    keyEncoding: o,
    signature: Eh()
  };
}
function dc(e) {
  return "signature" in e;
}
function G0(e) {
  return e === Kt.P2SH || e === Kt.P2WSH;
}
function pk(e) {
  return e === Kt.P2SHNonSequential || e === Kt.P2WSHNonSequential;
}
function K0(e) {
  const t = pf(e);
  return t.nonce = 0, t.fee = 0, dc(t) ? t.signature = Eh() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function gk(e) {
  const t = [
    e.hashMode,
    Ct(e.signer),
    Vo(e.nonce, 8),
    Vo(e.fee, 8),
    e.keyEncoding,
    xh(e.signature)
  ];
  return Sn(t);
}
function yk(e) {
  const t = [
    e.hashMode,
    Ct(e.signer),
    Vo(e.nonce, 8),
    Vo(e.fee, 8)
  ], n = mh(e.fields);
  t.push(bh(n));
  const r = new Uint8Array(2);
  return K2(r, e.signaturesRequired, 0), t.push(r), Sn(t);
}
function wk(e, t) {
  const n = Xe(t.readBytes(20)), r = BigInt(`0x${Xe(t.readBytes(8))}`), s = BigInt(`0x${Xe(t.readBytes(8))}`), o = t.readUInt8Enum(an, (a) => {
    throw new rr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Kt.P2WPKH && o != an.Compressed)
    throw new rr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = df(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function mk(e, t) {
  const n = Xe(t.readBytes(20)), r = BigInt("0x" + Xe(t.readBytes(8))), s = BigInt("0x" + Xe(t.readBytes(8))), o = Km(t, ve.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case ve.PublicKey:
        Ma(d.contents.data) || (i = !0);
        break;
      case ve.MessageSignature:
        if (d.pubKeyEncoding === an.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ii("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === Kt.P2WSH || e === Kt.P2WSHNonSequential))
    throw new ii("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function nd(e) {
  return dc(e) ? gk(e) : yk(e);
}
function rd(e) {
  const t = e.readUInt8Enum(Kt, (n) => {
    throw new rr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Kt.P2PKH || t === Kt.P2WPKH ? wk(t, e) : mk(t, e);
}
function eb(e, t, n, r) {
  const o = e + Xe(new Uint8Array([t])) + Xe(Vo(n, 8)) + Xe(Vo(r, 8));
  if (Ct(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Ah(Ct(o));
}
function tb(e, t, n) {
  const r = 33 + bu, s = Ma(t.data) ? an.Compressed : an.Uncompressed, o = e + ek(s.toString(16)) + n, i = Ct(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Ah(i);
}
function bk(e, t, n, r, s) {
  const o = eb(e, t, n, r), i = hk(s, o), a = _a(uk(s)), c = tb(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function nb(e, t, n, r, s, o) {
  const i = eb(e, t, n, r), a = _a(ck(i, o, s)), c = tb(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function xk() {
  const e = Qm(Kt.P2PKH, "", 0, 0);
  return e.signer = y4().hash160, e.keyEncoding = an.Compressed, e.signature = Eh(), e;
}
function X0(e, t, n) {
  return dc(e) ? Sk(e, t, n) : vk(e, t, n);
}
function Sk(e, t, n) {
  const { pubKey: r, nextSigHash: s } = nb(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = Sh(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new ii(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function vk(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case ve.PublicKey:
        Ma(c.contents.data) || (o = !0), r.push(c.contents);
        break;
      case ve.MessageSignature:
        c.pubKeyEncoding === an.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = nb(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents.data);
        if (G0(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new ii("Too many signatures");
        break;
    }
  if (G0(e.hashMode) && i !== e.signaturesRequired || pk(e.hashMode) && i < e.signaturesRequired)
    throw new ii("Incorrect number of signatures");
  if (o && (e.hashMode === Kt.P2WSH || e.hashMode === Kt.P2WSHNonSequential))
    throw new ii("Uncompressed keys are not allowed in this hash mode");
  const a = Sh(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new ii(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function rb(e) {
  return {
    authType: gn.Standard,
    spendingCondition: e
  };
}
function sb(e, t) {
  return {
    authType: gn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || Qm(Kt.P2PKH, "0".repeat(66), 0, 0)
  };
}
function Y0(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case gn.Standard:
        return rb(K0(e.spendingCondition));
      case gn.Sponsored:
        return sb(K0(e.spendingCondition), xk());
      default:
        throw new Vl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function Ak(e, t) {
  switch (e.authType) {
    case gn.Standard:
      return X0(e.spendingCondition, t, gn.Standard);
    case gn.Sponsored:
      return X0(e.spendingCondition, t, gn.Standard);
    default:
      throw new Vl("Invalid origin auth type");
  }
}
function kk(e, t) {
  switch (e.authType) {
    case gn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: tr(t)
      };
      return { ...e, spendingCondition: n };
    case gn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: tr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function Ek(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: tr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function $k(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: tr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function Ik(e, t) {
  const n = {
    ...t,
    nonce: tr(t.nonce),
    fee: tr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function Lk(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case gn.Standard:
      t.push(nd(e.spendingCondition));
      break;
    case gn.Sponsored:
      t.push(nd(e.spendingCondition)), t.push(nd(e.sponsorSpendingCondition));
      break;
  }
  return Sn(t);
}
function Ck(e) {
  const t = e.readUInt8Enum(gn, (r) => {
    throw new rr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case gn.Standard:
      return n = rd(e), rb(n);
    case gn.Sponsored:
      n = rd(e);
      const r = rd(e);
      return sb(n, r);
  }
}
class Tk {
  constructor({ auth: t, payload: n, postConditions: r = mh([]), postConditionMode: s = zl.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = rA(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: tr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = kr.Any;
  }
  signBegin() {
    const t = pf(this);
    return t.auth = Y0(t.auth), t.txid();
  }
  verifyBegin() {
    const t = pf(this);
    return t.auth = Y0(t.auth), t.txid();
  }
  verifyOrigin() {
    return Ak(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, gn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === gn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, gn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : _a(t), r = this.auth.spendingCondition;
    if (r && !dc(r)) {
      const s = Ma(n.data);
      r.fields.push(oa(s ? an.Compressed : an.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = bk(n, r, t.fee, t.nonce, s);
    if (dc(t))
      t.signature = lf(o);
    else {
      const a = Jm(s);
      t.fields.push(oa(a ? an.Compressed : an.Uncompressed, lf(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return Ah(t);
  }
  setSponsor(t) {
    if (this.auth.authType != gn.Sponsored)
      throw new Vl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = Ik(this.auth, t);
  }
  setFee(t) {
    this.auth = kk(this.auth, t);
  }
  setNonce(t) {
    this.auth = Ek(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != gn.Sponsored)
      throw new Vl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = $k(this.auth, t);
  }
  serialize() {
    return Xe(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new sa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new sa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new sa('"auth" is undefined');
    if (this.payload === void 0)
      throw new sa('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return gi(n, this.chainId, 0), t.push(n), t.push(Lk(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(bh(this.postConditions)), t.push(Ym(this.payload)), Sn(t);
  }
}
function Bk(e) {
  const t = mr(e, Wt) ? e : new Wt(e), n = t.readUInt8Enum(ki, (f) => {
    throw new Error(`Could not parse ${f} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = Ck(t), o = t.readUInt8Enum(kr, (f) => {
    throw new Error(`Could not parse ${f} as AnchorMode`);
  }), i = t.readUInt8Enum(zl, (f) => {
    throw new Error(`Could not parse ${f} as PostConditionMode`);
  }), a = Km(t, ve.PostCondition), c = T4(t), d = new Tk({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: c,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const q0 = BigInt("18446744073709551615");
function sd(e) {
  const t = tr(e);
  if (t < 0n || t > q0)
    throw new RangeError(`Post-condition amount must be between 0 and ${q0} (u64 max), received: ${t}`);
  return t;
}
var gf;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(gf || (gf = {}));
var yf;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(yf || (yf = {}));
function _k(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: ve.PostCondition,
        conditionType: nn.STX,
        principal: e.address === "origin" ? { type: ve.Principal, prefix: ir.Origin } : Va(e.address),
        conditionCode: nl(e.condition),
        amount: sd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: ve.PostCondition,
        conditionType: nn.Fungible,
        principal: e.address === "origin" ? { type: ve.Principal, prefix: ir.Origin } : Va(e.address),
        conditionCode: nl(e.condition),
        amount: sd(e.amount),
        asset: z0(e.asset)
      };
    case "nft-postcondition":
      return {
        type: ve.PostCondition,
        conditionType: nn.NonFungible,
        principal: e.address === "origin" ? { type: ve.Principal, prefix: ir.Origin } : Va(e.address),
        conditionCode: nl(e.condition),
        asset: z0(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: ve.PostCondition,
        conditionType: nn.Staking,
        principal: e.address === "origin" ? { type: ve.Principal, prefix: ir.Origin } : Va(e.address),
        conditionCode: nl(e.condition),
        amount: sd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: ve.PostCondition,
        conditionType: nn.PoX,
        principal: e.address === "origin" ? { type: ve.Principal, prefix: ir.Origin } : Va(e.address),
        conditionCode: Mk(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function nl(e) {
  return gf[e];
}
function Mk(e) {
  return yf[e];
}
function ob(e) {
  const t = _k(e);
  return L4(t);
}
function Nk(e, t, n) {
  return Ih(ib(e), n);
}
function ib(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = fc(r);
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
    return BigInt(`0x${Uk(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function $h(e, t = 8) {
  return (typeof e == "bigint" ? e : ib(e)).toString(16).padStart(t * 2, "0");
}
function Ih(e, t = 16) {
  const n = $h(e, t);
  return fc(n);
}
function Hk(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const Pk = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Uk(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Pk[n];
  return t;
}
function fc(e) {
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
function Lh(e) {
  return new TextEncoder().encode(e);
}
function Ok(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Dk(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function W0(e) {
  if (e.some(Dk))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Ch(...e) {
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
function Ys(e) {
  return Ch(...e.map((t) => typeof t == "number" ? W0([t]) : t instanceof Array ? W0(t) : t));
}
function vu(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var wf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(wf || (wf = {}));
wf.Mainnet;
const Fk = 128, jk = 128, ab = 16;
var mf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(mf || (mf = {}));
var Z0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Z0 || (Z0 = {}));
var J0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(J0 || (J0 = {}));
var Xr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Xr || (Xr = {}));
const od = ["onChainOnly", "offChainOnly", "any"];
od[0] + "", Xr.OnChainOnly, od[1] + "", Xr.OffChainOnly, od[2] + "", Xr.Any, Xr.OnChainOnly + "", Xr.OnChainOnly, Xr.OffChainOnly + "", Xr.OffChainOnly, Xr.Any + "", Xr.Any;
var bf;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(bf || (bf = {}));
bf.Mainnet;
var Q0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Q0 || (Q0 = {}));
var ni;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ni || (ni = {}));
var eg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(eg || (eg = {}));
var tg;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(tg || (tg = {}));
var ng;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ng || (ng = {}));
var rg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(rg || (rg = {}));
var sg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(sg || (sg = {}));
var og;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(og || (og = {}));
var xf;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(xf || (xf = {}));
var ig;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ig || (ig = {}));
var ag;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(ag || (ag = {}));
function Sf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Rk(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function cb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function zk(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Sf(e.outputLen), Sf(e.blockLen);
}
function Vk(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Gk(e, t) {
  cb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const id = {
  number: Sf,
  bool: Rk,
  bytes: cb,
  hash: zk,
  exists: Vk,
  output: Gk
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ad = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), gs = (e, t) => e << 32 - t | e >>> t, Kk = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Kk)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Xk(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function lb(e) {
  if (typeof e == "string" && (e = Xk(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Yk = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Pi(e) {
  const t = (r) => e().update(lb(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function qk(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let Th = class extends Yk {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = ad(this.buffer);
  }
  update(t) {
    id.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = lb(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = ad(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    id.exists(this), id.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    qk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ad(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const Wk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), ub = Uint8Array.from({ length: 16 }, (e, t) => t), Zk = ub.map((e) => (9 * e + 5) % 16);
let Bh = [ub], _h = [Zk];
for (let e = 0; e < 4; e++)
  for (let t of [Bh, _h])
    t.push(t[e].map((n) => Wk[n]));
const db = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Jk = Bh.map((e, t) => e.map((n) => db[t][n])), Qk = _h.map((e, t) => e.map((n) => db[t][n])), eE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), tE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), rl = (e, t) => e << t | e >>> 32 - t;
function cg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const sl = new Uint32Array(16);
let nE = class extends Th {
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
    for (let y = 0; y < 16; y++, n += 4)
      sl[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, m = eE[y], E = tE[y], _ = Bh[y], H = _h[y], A = Jk[y], I = Qk[y];
      for (let B = 0; B < 16; B++) {
        const K = rl(r + cg(y, o, a, d) + sl[_[B]] + m, A[B]) + u | 0;
        r = u, u = d, d = rl(a, 10) | 0, a = o, o = K;
      }
      for (let B = 0; B < 16; B++) {
        const K = rl(s + cg(S, i, c, f) + sl[H[B]] + E, I[B]) + g | 0;
        s = g, g = f, f = rl(c, 10) | 0, c = i, i = K;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    sl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Pi(() => new nE());
const rE = (e, t, n) => e & t ^ ~e & n, sE = (e, t, n) => e & t ^ e & n ^ t & n, oE = new Uint32Array([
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
let fb = class extends Th {
  constructor() {
    super(64, 32, 8, !1), this.A = $o[0] | 0, this.B = $o[1] | 0, this.C = $o[2] | 0, this.D = $o[3] | 0, this.E = $o[4] | 0, this.F = $o[5] | 0, this.G = $o[6] | 0, this.H = $o[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Io[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Io[u - 15], y = Io[u - 2], S = gs(g, 7) ^ gs(g, 18) ^ g >>> 3, m = gs(y, 17) ^ gs(y, 19) ^ y >>> 10;
      Io[u] = m + Io[u - 7] + S + Io[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = gs(a, 6) ^ gs(a, 11) ^ gs(a, 25), y = f + g + rE(a, c, d) + oE[u] + Io[u] | 0, m = (gs(r, 2) ^ gs(r, 13) ^ gs(r, 22)) + sE(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    Io.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, iE = class extends fb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Pi(() => new fb());
Pi(() => new iE());
const ol = BigInt(2 ** 32 - 1), vf = BigInt(32);
function hb(e, t = !1) {
  return t ? { h: Number(e & ol), l: Number(e >> vf & ol) } : { h: Number(e >> vf & ol) | 0, l: Number(e & ol) | 0 };
}
function aE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = hb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const cE = (e, t) => BigInt(e >>> 0) << vf | BigInt(t >>> 0), lE = (e, t, n) => e >>> n, uE = (e, t, n) => e << 32 - n | t >>> n, dE = (e, t, n) => e >>> n | t << 32 - n, fE = (e, t, n) => e << 32 - n | t >>> n, hE = (e, t, n) => e << 64 - n | t >>> n - 32, pE = (e, t, n) => e >>> n - 32 | t << 64 - n, gE = (e, t) => t, yE = (e, t) => e, wE = (e, t, n) => e << n | t >>> 32 - n, mE = (e, t, n) => t << n | e >>> 32 - n, bE = (e, t, n) => t << n - 32 | e >>> 64 - n, xE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function SE(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const vE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), AE = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, kE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), EE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, $E = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), IE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ft = {
  fromBig: hb,
  split: aE,
  toBig: cE,
  shrSH: lE,
  shrSL: uE,
  rotrSH: dE,
  rotrSL: fE,
  rotrBH: hE,
  rotrBL: pE,
  rotr32H: gE,
  rotr32L: yE,
  rotlSH: wE,
  rotlSL: mE,
  rotlBH: bE,
  rotlBL: xE,
  add: SE,
  add3L: vE,
  add3H: AE,
  add4L: kE,
  add4H: EE,
  add5H: IE,
  add5L: $E
}, [LE, CE] = ft.split([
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
].map((e) => BigInt(e))), Lo = new Uint32Array(80), Co = new Uint32Array(80);
let Au = class extends Th {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Lo[A] = t.getUint32(n), Co[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = Lo[A - 15] | 0, B = Co[A - 15] | 0, K = ft.rotrSH(I, B, 1) ^ ft.rotrSH(I, B, 8) ^ ft.shrSH(I, B, 7), Z = ft.rotrSL(I, B, 1) ^ ft.rotrSL(I, B, 8) ^ ft.shrSL(I, B, 7), re = Lo[A - 2] | 0, q = Co[A - 2] | 0, b = ft.rotrSH(re, q, 19) ^ ft.rotrBH(re, q, 61) ^ ft.shrSH(re, q, 6), C = ft.rotrSL(re, q, 19) ^ ft.rotrBL(re, q, 61) ^ ft.shrSL(re, q, 6), M = ft.add4L(Z, C, Co[A - 7], Co[A - 16]), N = ft.add4H(M, K, b, Lo[A - 7], Lo[A - 16]);
      Lo[A] = N | 0, Co[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = ft.rotrSH(u, g, 14) ^ ft.rotrSH(u, g, 18) ^ ft.rotrBH(u, g, 41), B = ft.rotrSL(u, g, 14) ^ ft.rotrSL(u, g, 18) ^ ft.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = ft.add5L(H, B, Z, CE[A], Co[A]), q = ft.add5H(re, _, I, K, LE[A], Lo[A]), b = re | 0, C = ft.rotrSH(r, s, 28) ^ ft.rotrBH(r, s, 34) ^ ft.rotrBH(r, s, 39), M = ft.rotrSL(r, s, 28) ^ ft.rotrBL(r, s, 34) ^ ft.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = ft.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = ft.add3L(b, M, ee);
      r = ft.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = ft.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ft.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ft.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ft.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = ft.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = ft.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = ft.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = ft.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    Lo.fill(0), Co.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, TE = class extends Au {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, BE = class extends Au {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, _E = class extends Au {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Pi(() => new Au());
Pi(() => new TE());
Pi(() => new BE());
Pi(() => new _E());
function ME(e, t, n) {
  const s = Fk;
  if (qE(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: mf.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Hn;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Hn || (Hn = {}));
let NE = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, pb = class extends NE {
  constructor(t) {
    super(t);
  }
};
function ku(e) {
  const t = [];
  return t.push(fc($h(e.version, 1))), t.push(fc(e.hash160)), Ys(t);
}
function HE(e) {
  const t = [];
  return t.push(e.prefix), t.push(ku(e.address)), e.prefix === xf.Contract && t.push(hc(e.contractName)), Ys(t);
}
function hc(e) {
  const t = [], n = Lh(e.content), r = n.byteLength;
  return t.push(fc($h(r, e.lengthPrefixBytes))), t.push(n), Ys(t);
}
function PE(e) {
  const t = [];
  return t.push(ku(e.address)), t.push(hc(e.contractName)), t.push(hc(e.assetName)), Ys(t);
}
function gb(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(HE(e.principal)), (e.conditionType === ni.Fungible || e.conditionType === ni.NonFungible) && t.push(PE(e.assetInfo)), e.conditionType === ni.NonFungible && t.push($i(e.assetName)), t.push(e.conditionCode), e.conditionType === ni.STX || e.conditionType === ni.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new pb("The post-condition amount may not be larger than 8 bytes");
    t.push(Nk(e.amount, !1, 8));
  }
  return Ys(t);
}
function Is(e, t) {
  return Ys([e, t]);
}
function UE(e) {
  return new Uint8Array([e.type]);
}
function OE(e) {
  return e.type === Hn.OptionalNone ? new Uint8Array([e.type]) : Is(e.type, $i(e.value));
}
function DE(e) {
  const t = new Uint8Array(4);
  return vu(t, e.buffer.length, 0), Is(e.type, Ch(t, e.buffer));
}
function FE(e) {
  const t = Ih(Hk(e.value, BigInt(jk)), ab);
  return Is(e.type, t);
}
function jE(e) {
  const t = Ih(e.value, ab);
  return Is(e.type, t);
}
function RE(e) {
  return Is(e.type, ku(e.address));
}
function zE(e) {
  return Is(e.type, Ch(ku(e.address), hc(e.contractName)));
}
function VE(e) {
  return Is(e.type, $i(e.value));
}
function GE(e) {
  const t = [], n = new Uint8Array(4);
  vu(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = $i(r);
    t.push(s);
  }
  return Is(e.type, Ys(t));
}
function KE(e) {
  const t = [], n = new Uint8Array(4);
  vu(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ME(s);
    t.push(hc(o));
    const i = $i(e.data[s]);
    t.push(i);
  }
  return Is(e.type, Ys(t));
}
function yb(e, t) {
  const n = [], r = t == "ascii" ? Ok(e.data) : Lh(e.data), s = new Uint8Array(4);
  return vu(s, r.length, 0), n.push(s), n.push(r), Is(e.type, Ys(n));
}
function XE(e) {
  return yb(e, "ascii");
}
function YE(e) {
  return yb(e, "utf8");
}
function $i(e) {
  switch (e.type) {
    case Hn.BoolTrue:
    case Hn.BoolFalse:
      return UE(e);
    case Hn.OptionalNone:
    case Hn.OptionalSome:
      return OE(e);
    case Hn.Buffer:
      return DE(e);
    case Hn.UInt:
      return jE(e);
    case Hn.Int:
      return FE(e);
    case Hn.PrincipalStandard:
      return RE(e);
    case Hn.PrincipalContract:
      return zE(e);
    case Hn.ResponseOk:
    case Hn.ResponseErr:
      return VE(e);
    case Hn.List:
      return GE(e);
    case Hn.Tuple:
      return KE(e);
    case Hn.StringASCII:
      return XE(e);
    case Hn.StringUTF8:
      return YE(e);
    default:
      throw new pb("Unable to serialize. Invalid Clarity Value.");
  }
}
const qE = (e, t) => e ? Lh(e).length > t : !1, WE = "connect-ui";
let kl, wb, Er = !1, Af = !1;
const Ks = (e, t = "") => () => {
}, ZE = (e, t) => () => {
}, JE = "{visibility:hidden}.hydrated{visibility:inherit}", lg = {}, QE = "http://www.w3.org/2000/svg", e8 = "http://www.w3.org/1999/xhtml", t8 = (e) => e != null, Mh = (e) => (e = typeof e, e === "object" || e === "function");
function mb(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const at = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let f = 0; f < d.length; f++)
      r = d[f], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Mh(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? kf(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((f) => d[f]).join(" "));
  }
  const c = kf(e, null);
  return c.$attrs$ = t, i.length > 0 && (c.$children$ = i), c;
}, kf = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, n8 = {}, r8 = (e) => e && e.$tag$ === n8, s8 = (e, t) => e != null && !Mh(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, o8 = (e) => Na(e).$hostElement$, i8 = (e, t, n) => {
  const r = Qn.ce(t, n);
  return e.dispatchEvent(r), r;
}, ug = /* @__PURE__ */ new WeakMap(), a8 = (e, t, n) => {
  let r = Gl.get(e);
  I8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Gl.set(e, r);
}, c8 = (e, t, n, r) => {
  var s;
  let o = bb(t);
  const i = Gl.get(o);
  if (e = e.nodeType === 11 ? e : As, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = ug.get(e), c;
      if (a || ug.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          c = As.createElement("style"), c.innerHTML = i;
          const d = (s = Qn.$nonce$) !== null && s !== void 0 ? s : mb(As);
          d != null && c.setAttribute("nonce", d), e.insertBefore(c, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, l8 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = Ks("attachStyles", t.$tagName$), o = c8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, bb = (e, t) => "sc-" + e.$tagName$, dg = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = hg(e, t), a = t.toLowerCase();
    if (t === "class") {
      const c = e.classList, d = fg(n), f = fg(r);
      c.remove(...d.filter((u) => u && !f.includes(u))), c.add(...f.filter((u) => u && !d.includes(u)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : hg(Eu, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && Qn.rel(e, t, n, !1), r && Qn.ael(e, t, r, !1);
    else {
      const c = Mh(r);
      if ((i || c && r !== null) && !s)
        try {
          if (e.tagName.includes("-"))
            e[t] = r;
          else {
            const d = r ?? "";
            t === "list" ? i = !1 : (n == null || e[t] != d) && (e[t] = d);
          }
        } catch {
        }
      r == null || r === !1 ? (r !== !1 || e.getAttribute(t) === "") && e.removeAttribute(t) : (!i || o & 4 || s) && !c && (r = r === !0 ? "" : r, e.setAttribute(t, r));
    }
  }
}, u8 = /\s/, fg = (e) => e ? e.split(u8) : [], xb = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || lg, i = t.$attrs$ || lg;
  for (r in o)
    r in i || dg(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    dg(s, r, o[r], i[r], n, t.$flags$);
}, Nh = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = As.createTextNode(s.$text$);
  else {
    if (Er || (Er = s.$tag$ === "svg"), i = s.$elm$ = As.createElementNS(Er ? QE : e8, s.$tag$), Er && s.$tag$ === "foreignObject" && (Er = !1), xb(null, s, Er), t8(kl) && i["s-si"] !== kl && i.classList.add(i["s-si"] = kl), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Nh(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Er = !1 : i.tagName === "foreignObject" && (Er = !0);
  }
  return i;
}, Sb = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === wb && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Nh(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, vb = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, d8 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], c = t[i], d = r.length - 1, f = r[0], u = r[d], g;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : c == null ? c = t[--i] : f == null ? f = r[++o] : u == null ? u = r[--d] : il(a, f) ? (Za(a, f), a = t[++s], f = r[++o]) : il(c, u) ? (Za(c, u), c = t[--i], u = r[--d]) : il(a, u) ? (Za(a, u), e.insertBefore(a.$elm$, c.$elm$.nextSibling), a = t[++s], u = r[--d]) : il(c, f) ? (Za(c, f), e.insertBefore(c.$elm$, a.$elm$), c = t[--i], f = r[++o]) : (g = Nh(t && t[o], n, o), f = r[++o], g && a.$elm$.parentNode.insertBefore(g, a.$elm$));
  s > i ? Sb(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && vb(t, s, i);
}, il = (e, t) => e.$tag$ === t.$tag$, Za = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Er = o === "svg" ? !0 : o === "foreignObject" ? !1 : Er, xb(e, t, Er), r !== null && s !== null ? d8(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), Sb(n, null, t, s, 0, s.length - 1)) : r !== null && vb(r, 0, r.length - 1), Er && o === "svg" && (Er = !1)) : e.$text$ !== i && (n.data = i);
}, f8 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || kf(null, null), s = r8(t) ? t : at(null, null, t);
  wb = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, kl = n["s-sc"], Za(r, s);
}, Ab = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Hh = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return Ab(e, e.$ancestorComponent$), C8(() => h8(e, t));
}, h8 = (e, t) => {
  const n = Ks("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), w8(s, () => p8(e, r, t));
}, p8 = async (e, t, n) => {
  const r = e.$hostElement$, s = Ks("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && l8(e);
  const i = Ks("render", e.$cmpMeta$.$tagName$);
  g8(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], c = () => y8(e);
    a.length === 0 ? c() : (Promise.all(a).then(c), e.$flags$ |= 4, a.length = 0);
  }
}, g8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, f8(e, t);
  } catch (r) {
    pc(r, e.$hostElement$);
  }
  return null;
}, y8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = Ks("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, Eb(n), r(), e.$onReadyResolve$(n), s || kb()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Uh(() => Hh(e, !1)), e.$flags$ &= -517;
}, kb = (e) => {
  Eb(As.documentElement), Uh(() => i8(Eu, "appload", { detail: { namespace: WE } }));
}, w8 = (e, t) => e && e.then ? e.then(t) : t(), Eb = (e) => e.classList.add("hydrated"), m8 = (e, t) => Na(e).$instanceValues$.get(t), b8 = (e, t, n, r) => {
  const s = Na(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = s8(n, r.$members$[t][0]);
  const c = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !c;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && Hh(s, !1));
}, $b = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return m8(this, o);
        },
        set(a) {
          b8(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, c) {
        Qn.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            c = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == c)
            return;
          this[d] = c === null && typeof this[d] == "boolean" ? !1 : c;
        });
      }, e.observedAttributes = r.filter(
        ([i, a]) => a[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, a]) => {
        const c = a[1] || i;
        return o.set(c, i), c;
      });
    }
  }
  return e;
}, x8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = $8(n), s.then) {
        const c = ZE();
        s = await s, c();
      }
      s.isProxied || ($b(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = Ks("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (c) {
        pc(c);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = bb(n);
      if (!Gl.has(c)) {
        const d = Ks("registerStyles", n.$tagName$);
        a8(c, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Hh(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, S8 = (e) => {
  if (!(Qn.$flags$ & 1)) {
    const t = Na(e), n = t.$cmpMeta$, r = Ks("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            Ab(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), x8(e, t, n);
    }
    r();
  }
}, v8 = (e) => {
  Qn.$flags$ & 1 || Na(e);
}, A8 = (e, t = {}) => {
  var n;
  const r = Ks(), s = [], o = t.exclude || [], i = Eu.customElements, a = As.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ As.createElement("style"), f = [];
  let u, g = !0;
  Object.assign(Qn, t), Qn.$resourcesUrl$ = new URL(t.resourcesUrl || "./", As.baseURI).href, e.map((y) => {
    y[1].map((S) => {
      const m = {
        $flags$: S[0],
        $tagName$: S[1],
        $members$: S[2],
        $listeners$: S[3]
      };
      m.$members$ = S[2];
      const E = m.$tagName$, _ = class extends HTMLElement {
        // StencilLazyHost
        constructor(H) {
          super(H), H = this, E8(H, m), m.$flags$ & 1 && H.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), g ? f.push(this) : Qn.jmp(() => S8(this));
        }
        disconnectedCallback() {
          Qn.jmp(() => v8(this));
        }
        componentOnReady() {
          return Na(this).$onReadyPromise$;
        }
      };
      m.$lazyBundleId$ = y[0], !o.includes(E) && !i.get(E) && (s.push(E), i.define(E, $b(
        _,
        m,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + JE, d.setAttribute("data-styles", "");
    const y = (n = Qn.$nonce$) !== null && n !== void 0 ? n : mb(As);
    y != null && d.setAttribute("nonce", y), a.insertBefore(d, c ? c.nextSibling : a.firstChild);
  }
  g = !1, f.length ? f.map((y) => y.connectedCallback()) : Qn.jmp(() => u = setTimeout(kb, 30)), r();
}, Ph = /* @__PURE__ */ new WeakMap(), Na = (e) => Ph.get(e), k8 = (e, t) => Ph.set(t.$lazyInstance$ = e, t), E8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Ph.set(e, n);
}, hg = (e, t) => t in e, pc = (e, t) => (0, console.error)(e, t), cd = /* @__PURE__ */ new Map(), $8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = cd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (cd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => FT).then(i, pc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (cd.set(s, i), i[r]), pc);
}, Gl = /* @__PURE__ */ new Map(), Eu = typeof window < "u" ? window : {}, As = Eu.document || { head: {} }, Qn = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, Ib = (e) => Promise.resolve(e), I8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), pg = [], Lb = [], L8 = (e, t) => (n) => {
  e.push(n), Af || (Af = !0, Qn.$flags$ & 4 ? Uh(Ef) : Qn.raf(Ef));
}, gg = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      pc(n);
    }
  e.length = 0;
}, Ef = () => {
  gg(pg), gg(Lb), (Af = pg.length > 0) && Qn.raf(Ef);
}, Uh = (e) => Ib().then(e), C8 = /* @__PURE__ */ L8(Lb), T8 = () => Ib(), B8 = (e, t) => typeof window > "u" ? Promise.resolve() : T8().then(() => A8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var _8 = Object.defineProperty, M8 = Object.defineProperties, N8 = Object.getOwnPropertyDescriptors, Kl = Object.getOwnPropertySymbols, Cb = Object.prototype.hasOwnProperty, Tb = Object.prototype.propertyIsEnumerable, yg = (e, t, n) => t in e ? _8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, _r = (e, t) => {
  for (var n in t || (t = {})) Cb.call(t, n) && yg(e, n, t[n]);
  if (Kl) for (var n of Kl(t)) Tb.call(t, n) && yg(e, n, t[n]);
  return e;
}, ns = (e, t) => M8(e, N8(t)), Bb = (e, t) => {
  var n = {};
  for (var r in e) Cb.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Kl) for (var r of Kl(e)) t.indexOf(r) < 0 && Tb.call(e, r) && (n[r] = e[r]);
  return n;
};
function _b() {
  return mu(xi()) || window.StacksProvider || window.BlockstackProvider;
}
function $u(e) {
  return e ? typeof e == "string" ? vi.fromName(e) : "version" in e ? e : "url" in e ? new Jd({ url: e.url }) : e.transactionVersion === ki.Mainnet ? new Jd({ url: e.client.baseUrl }) : new Qd({ url: e.client.baseUrl }) : new Qd();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var H8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(H8 || {}), P8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(P8 || {}), Oh = (e) => {
  let t = e;
  if (!t) {
    let n = new qy(["store_write"], document.location.href);
    t = new Zd({ appConfig: n });
  }
  return t;
};
function Mb(e) {
  try {
    return Oh(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Nb = (e) => {
  let t = Oh(e).loadUserData().appPrivateKey, n = zn.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function U8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Ai.Mainnet]: "mainnet", [Ai.Testnet]: "testnet" }, a = $u(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function O8(e) {
  let t = $u(e.network), n = Oh(e.userSession), r = ns(_r({}, e), { network: t, userSession: n });
  return _r({ stxAddress: U8(r) }, r);
}
async function D8(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(ob) : n = n.map((r) => Xe(gb(r)))), new zn.TokenSigner("ES256k", t).signAsync(ns(_r({}, e), { postConditions: n }));
}
function F8(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(ob) : t = t.map((n) => Xe(gb(n)))), zn.createUnsecuredToken(ns(_r({}, e), { postConditions: t }));
}
var j8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, c = Ct(a.replace(/^0x/, "")), d = Bk(c);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, ns(_r({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, ns(_r({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, R8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Bb(t, ["amount", "appDetails", "userSession"]);
  if (Mb(s)) {
    let { privateKey: a, publicKey: c } = Nb(s), d = ns(_r({}, o), { amount: n.toString(10), publicKey: c, txType: "token_transfer" });
    return r && (d.appDetails = r), D8(d, a);
  }
  let i = ns(_r({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), F8(i);
};
async function z8(e, t, n) {
  let r = await t(ns(_r(_r({}, O8(e)), e), { network: $u(e.network) }));
  return j8({ token: r, options: e }, n);
}
function V8(e, t = _b()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return z8(e, R8, t);
}
function Hb(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? ns(_r({}, e), { message: V0(t), domain: V0(n) }) : ns(_r({}, e), { message: Xe($i(t)), domain: Xe($i(n)) });
}
async function G8(e, t) {
  return new zn.TokenSigner("ES256k", t).signAsync(Hb(e));
}
async function K8(e) {
  let t = e, { userSession: n } = t, r = Bb(t, ["userSession"]);
  if (Mb(n)) {
    let { privateKey: s, publicKey: o } = Nb(n), i = ns(_r({}, r), { publicKey: o });
    return G8(i, s);
  }
  return zn.createUnsecuredToken(Hb(e));
}
var X8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(X8 || {}), Pb = "asigna-stx", wg = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === Pb && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(q8(e, t), "*");
}), Y8 = { authenticationRequest: async (e) => wg(e, "authenticationRequest"), transactionRequest: async (e) => wg(e, "transactionRequest") }, q8 = (e, t) => ({ source: Pb, [t]: e }), W8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Y8);
};
W8();
var Z8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function J8(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = xi(), i = _b();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    B8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : Z8, c = z3(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = c, d.persistSelection = t;
    let f = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = f;
    };
    d.callback = (y) => {
      u(), e(n, y);
    }, d.cancelCallback = () => {
      var y;
      u(), (y = n.onCancel) == null || y.call(n);
    }, document.body.appendChild(d);
    let g = (y) => {
      y.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var al = J8(V8);
function Go(e, t, n) {
  return Dh(cr(e, t), n);
}
function cr(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = sn(r);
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
      const r = t5(BigInt(`0x${bt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${bt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function mg(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Cc(e, t = 8) {
  return (typeof e == "bigint" ? e : cr(e, !1)).toString(16).padStart(t * 2, "0");
}
function Iu(e) {
  return parseInt(e, 16);
}
function Dh(e, t = 16) {
  const n = Cc(e, t);
  return sn(n);
}
function Q8(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function e5(e, t) {
  return e & BigInt(1) << t;
}
function t5(e, t) {
  return e5(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const n5 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function bt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += n5[n];
  return t;
}
function sn(e) {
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
function Ha(e) {
  return new TextEncoder().encode(e);
}
function Fh(e) {
  return new TextDecoder().decode(e);
}
function Ub(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function r5(e) {
  return String.fromCharCode.apply(null, e);
}
function s5(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function bg(e) {
  if (e.some(s5))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Lu(...e) {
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
function vn(e) {
  return Lu(...e.map((t) => typeof t == "number" ? bg([t]) : t instanceof Array ? bg(t) : t));
}
var xg;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(xg || (xg = {}));
var Sg;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Sg || (Sg = {}));
var vg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(vg || (vg = {}));
const Ob = 33, ld = 32;
function o5(e) {
  if (e.length < ld * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + ld * 2), r = e.slice(2 + ld * 2);
  return {
    recoveryId: Iu(t),
    r: n,
    s: r
  };
}
function i5(e) {
  const t = typeof e == "string" ? sn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function a5(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function c5(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function l5(e, t) {
  return e[t];
}
function u5(e, t, n = 0) {
  return e[n] = t, e;
}
function d5(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Ii(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var $f;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})($f || ($f = {}));
const f5 = $f.Mainnet, h5 = 128, p5 = 128, Db = 16, fi = 32, If = 80, Cu = 65, g5 = 32, y5 = 64, Xl = 34;
var Ue;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ue || (Ue = {}));
var wt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(wt || (wt = {}));
var Lf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Lf || (Lf = {}));
var yr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(yr || (yr = {}));
const El = ["onChainOnly", "offChainOnly", "any"], Ag = {
  [El[0]]: yr.OnChainOnly,
  [El[1]]: yr.OffChainOnly,
  [El[2]]: yr.Any,
  [yr.OnChainOnly]: yr.OnChainOnly,
  [yr.OffChainOnly]: yr.OffChainOnly,
  [yr.Any]: yr.Any
};
function w5(e) {
  if (e in Ag)
    return Ag[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${El.join(", ")}`);
}
var Yl;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Yl || (Yl = {}));
Yl.Mainnet;
var Ea;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(Ea || (Ea = {}));
var wr;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(wr || (wr = {}));
var yn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(yn || (yn = {}));
var Xt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Xt || (Xt = {}));
var ql;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(ql || (ql = {}));
var cn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(cn || (cn = {}));
var gc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(gc || (gc = {}));
var Cf;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Cf || (Cf = {}));
var yc;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(yc || (yc = {}));
var kg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(kg || (kg = {}));
var Eg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Eg || (Eg = {}));
function Tf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function m5(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Fb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function b5(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Tf(e.outputLen), Tf(e.blockLen);
}
function x5(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function S5(e, t) {
  Fb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ci = {
  number: Tf,
  bool: m5,
  bytes: Fb,
  hash: b5,
  exists: x5,
  output: S5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ud = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ys = (e, t) => e << 32 - t | e >>> t, v5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!v5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function A5(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function jh(e) {
  if (typeof e == "string" && (e = A5(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let jb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ui(e) {
  const t = (r) => e().update(jh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function k5(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
class Rh extends jb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = ud(this.buffer);
  }
  update(t) {
    ci.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = jh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = ud(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ci.exists(this), ci.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    k5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ud(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const E5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Rb = Uint8Array.from({ length: 16 }, (e, t) => t), $5 = Rb.map((e) => (9 * e + 5) % 16);
let zh = [Rb], Vh = [$5];
for (let e = 0; e < 4; e++)
  for (let t of [zh, Vh])
    t.push(t[e].map((n) => E5[n]));
const zb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), I5 = zh.map((e, t) => e.map((n) => zb[t][n])), L5 = Vh.map((e, t) => e.map((n) => zb[t][n])), C5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), T5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), cl = (e, t) => e << t | e >>> 32 - t;
function $g(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const ll = new Uint32Array(16);
class B5 extends Rh {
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
    for (let y = 0; y < 16; y++, n += 4)
      ll[y] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, f = d, u = this.h4 | 0, g = u;
    for (let y = 0; y < 5; y++) {
      const S = 4 - y, m = C5[y], E = T5[y], _ = zh[y], H = Vh[y], A = I5[y], I = L5[y];
      for (let B = 0; B < 16; B++) {
        const K = cl(r + $g(y, o, a, d) + ll[_[B]] + m, A[B]) + u | 0;
        r = u, u = d, d = cl(a, 10) | 0, a = o, o = K;
      }
      for (let B = 0; B < 16; B++) {
        const K = cl(s + $g(S, i, c, f) + ll[H[B]] + E, I[B]) + g | 0;
        s = g, g = f, f = cl(c, 10) | 0, c = i, i = K;
      }
    }
    this.set(this.h1 + a + f | 0, this.h2 + d + g | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    ll.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const _5 = Ui(() => new B5()), M5 = (e, t, n) => e & t ^ ~e & n, N5 = (e, t, n) => e & t ^ e & n ^ t & n, H5 = new Uint32Array([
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
let Vb = class extends Rh {
  constructor() {
    super(64, 32, 8, !1), this.A = To[0] | 0, this.B = To[1] | 0, this.C = To[2] | 0, this.D = To[3] | 0, this.E = To[4] | 0, this.F = To[5] | 0, this.G = To[6] | 0, this.H = To[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Bo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Bo[u - 15], y = Bo[u - 2], S = ys(g, 7) ^ ys(g, 18) ^ g >>> 3, m = ys(y, 17) ^ ys(y, 19) ^ y >>> 10;
      Bo[u] = m + Bo[u - 7] + S + Bo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ys(a, 6) ^ ys(a, 11) ^ ys(a, 25), y = f + g + M5(a, c, d) + H5[u] + Bo[u] | 0, m = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + N5(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    Bo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
};
class P5 extends Vb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Gh = Ui(() => new Vb());
Ui(() => new P5());
const ul = BigInt(2 ** 32 - 1), Bf = BigInt(32);
function Gb(e, t = !1) {
  return t ? { h: Number(e & ul), l: Number(e >> Bf & ul) } : { h: Number(e >> Bf & ul) | 0, l: Number(e & ul) | 0 };
}
function U5(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Gb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const O5 = (e, t) => BigInt(e >>> 0) << Bf | BigInt(t >>> 0), D5 = (e, t, n) => e >>> n, F5 = (e, t, n) => e << 32 - n | t >>> n, j5 = (e, t, n) => e >>> n | t << 32 - n, R5 = (e, t, n) => e << 32 - n | t >>> n, z5 = (e, t, n) => e << 64 - n | t >>> n - 32, V5 = (e, t, n) => e >>> n - 32 | t << 64 - n, G5 = (e, t) => t, K5 = (e, t) => e, X5 = (e, t, n) => e << n | t >>> 32 - n, Y5 = (e, t, n) => t << n | e >>> 32 - n, q5 = (e, t, n) => t << n - 32 | e >>> 64 - n, W5 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function Z5(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const J5 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), Q5 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, e6 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), t6 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, n6 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), r6 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ht = {
  fromBig: Gb,
  split: U5,
  toBig: O5,
  shrSH: D5,
  shrSL: F5,
  rotrSH: j5,
  rotrSL: R5,
  rotrBH: z5,
  rotrBL: V5,
  rotr32H: G5,
  rotr32L: K5,
  rotlSH: X5,
  rotlSL: Y5,
  rotlBH: q5,
  rotlBL: W5,
  add: Z5,
  add3L: J5,
  add3H: Q5,
  add4L: e6,
  add4H: t6,
  add5H: r6,
  add5L: n6
}, [s6, o6] = ht.split([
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
].map((e) => BigInt(e))), _o = new Uint32Array(80), Mo = new Uint32Array(80);
class Tu extends Rh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: f, Fh: u, Fl: g, Gh: y, Gl: S, Hh: m, Hl: E } = this;
    return [t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, f, u, g, y, S, m, E) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = f | 0, this.Fh = u | 0, this.Fl = g | 0, this.Gh = y | 0, this.Gl = S | 0, this.Hh = m | 0, this.Hl = E | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      _o[A] = t.getUint32(n), Mo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const I = _o[A - 15] | 0, B = Mo[A - 15] | 0, K = ht.rotrSH(I, B, 1) ^ ht.rotrSH(I, B, 8) ^ ht.shrSH(I, B, 7), Z = ht.rotrSL(I, B, 1) ^ ht.rotrSL(I, B, 8) ^ ht.shrSL(I, B, 7), re = _o[A - 2] | 0, q = Mo[A - 2] | 0, b = ht.rotrSH(re, q, 19) ^ ht.rotrBH(re, q, 61) ^ ht.shrSH(re, q, 6), C = ht.rotrSL(re, q, 19) ^ ht.rotrBL(re, q, 61) ^ ht.shrSL(re, q, 6), M = ht.add4L(Z, C, Mo[A - 7], Mo[A - 16]), N = ht.add4H(M, K, b, _o[A - 7], _o[A - 16]);
      _o[A] = N | 0, Mo[A] = M | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: f, Eh: u, El: g, Fh: y, Fl: S, Gh: m, Gl: E, Hh: _, Hl: H } = this;
    for (let A = 0; A < 80; A++) {
      const I = ht.rotrSH(u, g, 14) ^ ht.rotrSH(u, g, 18) ^ ht.rotrBH(u, g, 41), B = ht.rotrSL(u, g, 14) ^ ht.rotrSL(u, g, 18) ^ ht.rotrBL(u, g, 41), K = u & y ^ ~u & m, Z = g & S ^ ~g & E, re = ht.add5L(H, B, Z, o6[A], Mo[A]), q = ht.add5H(re, _, I, K, s6[A], _o[A]), b = re | 0, C = ht.rotrSH(r, s, 28) ^ ht.rotrBH(r, s, 34) ^ ht.rotrBH(r, s, 39), M = ht.rotrSL(r, s, 28) ^ ht.rotrBL(r, s, 34) ^ ht.rotrBL(r, s, 39), N = r & o ^ r & a ^ o & a, ee = s & i ^ s & c ^ i & c;
      _ = m | 0, H = E | 0, m = y | 0, E = S | 0, y = u | 0, S = g | 0, { h: u, l: g } = ht.add(d | 0, f | 0, q | 0, b | 0), d = a | 0, f = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const G = ht.add3L(b, M, ee);
      r = ht.add3H(G, q, C, N), s = G | 0;
    }
    ({ h: r, l: s } = ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ht.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: f } = ht.add(this.Dh | 0, this.Dl | 0, d | 0, f | 0), { h: u, l: g } = ht.add(this.Eh | 0, this.El | 0, u | 0, g | 0), { h: y, l: S } = ht.add(this.Fh | 0, this.Fl | 0, y | 0, S | 0), { h: m, l: E } = ht.add(this.Gh | 0, this.Gl | 0, m | 0, E | 0), { h: _, l: H } = ht.add(this.Hh | 0, this.Hl | 0, _ | 0, H | 0), this.set(r, s, o, i, a, c, d, f, u, g, y, S, m, E, _, H);
  }
  roundClean() {
    _o.fill(0), Mo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class i6 extends Tu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class a6 extends Tu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class c6 extends Tu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Ui(() => new Tu());
Ui(() => new i6());
const l6 = Ui(() => new a6());
Ui(() => new c6());
function Kb(e) {
  if (sn(e).byteLength != Cu)
    throw Error("Invalid signature");
  return {
    type: Ue.MessageSignature,
    data: e
  };
}
function Ja(e, t) {
  return { type: Ue.Address, version: e, hash160: t };
}
function ia(e) {
  return Ni.c32address(e.version, e.hash160);
}
function Li(e, t, n) {
  const r = t || 1, s = n || h5;
  if (l1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ue.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Kh(e) {
  const t = Ni.c32addressDecode(e);
  return {
    type: Ue.Address,
    version: t[0],
    hash160: t[1]
  };
}
var he;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(he || (he = {}));
function u6(e) {
  if (e.type === he.PrincipalStandard)
    return ia(e.address);
  if (e.type === he.PrincipalContract)
    return `${ia(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function Xb(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return h6(t, n);
  } else
    return d6(e);
}
function d6(e) {
  const t = Kh(e);
  return { type: he.PrincipalStandard, address: t };
}
function f6(e) {
  return { type: he.PrincipalStandard, address: e };
}
function h6(e, t) {
  const n = Kh(e), r = Li(t);
  return Yb(n, r);
}
function Yb(e, t) {
  if (Ha(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: he.PrincipalContract, address: e, contractName: t };
}
function dd(e, t = !1) {
  switch (e.type) {
    case he.BoolTrue:
      return !0;
    case he.BoolFalse:
      return !1;
    case he.Int:
    case he.UInt:
      return t ? e.value.toString() : e.value;
    case he.Buffer:
      return `0x${bt(e.buffer)}`;
    case he.OptionalNone:
      return null;
    case he.OptionalSome:
      return Zr(e.value);
    case he.ResponseErr:
      return Zr(e.value);
    case he.ResponseOk:
      return Zr(e.value);
    case he.PrincipalStandard:
    case he.PrincipalContract:
      return u6(e);
    case he.List:
      return e.list.map((r) => Zr(r));
    case he.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Zr(e.data[r]);
      }), n;
    case he.StringASCII:
      return e.data;
    case he.StringUTF8:
      return e.data;
  }
}
function Zr(e) {
  switch (e.type) {
    case he.ResponseErr:
      return { type: Oo(e), value: dd(e, !0), success: !1 };
    case he.ResponseOk:
      return { type: Oo(e), value: dd(e, !0), success: !0 };
    default:
      return { type: Oo(e), value: dd(e, !0) };
  }
}
function Oo(e) {
  switch (e.type) {
    case he.BoolTrue:
    case he.BoolFalse:
      return "bool";
    case he.Int:
      return "int";
    case he.UInt:
      return "uint";
    case he.Buffer:
      return `(buff ${e.buffer.length})`;
    case he.OptionalNone:
      return "(optional none)";
    case he.OptionalSome:
      return `(optional ${Oo(e.value)})`;
    case he.ResponseErr:
      return `(response UnknownType ${Oo(e.value)})`;
    case he.ResponseOk:
      return `(response ${Oo(e.value)} UnknownType)`;
    case he.PrincipalStandard:
    case he.PrincipalContract:
      return "principal";
    case he.List:
      return `(list ${e.list.length} ${e.list.length ? Oo(e.list[0]) : "UnknownType"})`;
    case he.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${Oo(e.data[t])})`).join(" ")})`;
    case he.StringASCII:
      return `(string-ascii ${Ub(e.data).length})`;
    case he.StringUTF8:
      return `(string-utf8 ${Ha(e.data).length})`;
  }
}
const qb = () => ({ type: he.BoolTrue }), Wb = () => ({ type: he.BoolFalse }), p6 = (e) => e ? qb() : Wb(), Ig = BigInt("0xffffffffffffffffffffffffffffffff"), g6 = BigInt(0), Lg = BigInt("0x7fffffffffffffffffffffffffffffff"), Cg = BigInt("-170141183460469231731687303715884105728"), y6 = (e) => {
  const t = cr(e, !0);
  if (t > Lg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Lg}`);
  if (t < Cg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Cg}`);
  return { type: he.Int, value: t };
}, Un = (e) => {
  const t = cr(e, !1);
  if (t < g6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Ig)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Ig}`);
  return { type: he.UInt, value: t };
}, Zb = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: he.Buffer, buffer: e };
};
function Jb() {
  return { type: he.OptionalNone };
}
function Qb(e) {
  return { type: he.OptionalSome, value: e };
}
function w6(e) {
  return { type: he.ResponseErr, value: e };
}
function m6(e) {
  return { type: he.ResponseOk, value: e };
}
function b6(e) {
  return { type: he.List, list: e };
}
function Mr(e) {
  for (const t in e)
    if (!c$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: he.Tuple, data: e };
}
const Tt = (e) => ({ type: he.StringASCII, data: e }), x6 = (e) => ({ type: he.StringUTF8, data: e });
class e1 extends jb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ci.hash(t);
    const r = jh(n);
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
    return ci.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ci.exists(this), ci.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const t1 = (e, t, n) => new e1(e, t).update(n).digest();
t1.create = (e, t) => new e1(e, t);
wn.hmacSha256Sync = (e, ...t) => {
  const n = t1.create(Gh, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function $a(e) {
  return {
    type: Ue.PublicKey,
    data: sn(e)
  };
}
function S6(e, t, n = cn.Compressed) {
  const r = o5(t.data), s = new Tr(mg(r.r), mg(r.s)), o = mt.fromSignature(e, s, r.recoveryId), i = n === cn.Compressed;
  return o.toHex(i);
}
function v6(e) {
  return { type: Ue.PublicKey, data: e };
}
function Pa(e) {
  return !bt(e.data).startsWith("04");
}
function Wl(e) {
  return e.data.slice();
}
function A6(e) {
  const t = $6(e), n = Ec(t.data.slice(0, 32), t.compressed);
  return $a(bt(n));
}
function k6(e) {
  const t = typeof e == "string" ? e : bt(e), n = mt.fromHex(t).toHex(!0);
  return $a(n);
}
function E6(e) {
  const t = typeof e == "string" ? e : bt(e), n = mt.fromHex(t).toHex(!1);
  return $a(n);
}
function _f(e) {
  const t = e.readUInt8(), n = t === 4 ? y5 : g5;
  return v6(vn([t, e.readBytes(n)]));
}
function $6(e) {
  const t = i5(e), n = t.length == Ob;
  return { data: t, compressed: n };
}
function I6(e, t) {
  const [n, r] = lu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Cc(r, 1) + Tr.fromHex(n).toCompactHex();
  return Kb(o);
}
function L6(e) {
  return A6(e.data);
}
function C6(e, t, n) {
  return typeof e == "string" && (e = Xb(e)), typeof n == "string" && (n = _g(n)), {
    type: Ue.Payload,
    payloadType: wt.TokenTransfer,
    recipient: e,
    amount: cr(t, !1),
    memo: n ?? _g("")
  };
}
function T6(e, t, n, r) {
  return typeof e == "string" && (e = Kh(e)), typeof t == "string" && (t = Li(t)), typeof n == "string" && (n = Li(n)), {
    type: Ue.Payload,
    payloadType: wt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function Tg(e, t, n) {
  return typeof e == "string" && (e = Li(e)), typeof t == "string" && (t = D6(t)), typeof n == "number" ? {
    type: Ue.Payload,
    payloadType: wt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ue.Payload,
    payloadType: wt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function B6() {
  return { type: Ue.Payload, payloadType: wt.PoisonMicroblock };
}
function Bg(e, t) {
  if (e.byteLength != fi)
    throw Error(`Coinbase buffer size must be ${fi} bytes`);
  return t != null ? {
    type: Ue.Payload,
    payloadType: wt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ue.Payload,
    payloadType: wt.Coinbase,
    coinbaseBytes: e
  };
}
function _6(e, t, n) {
  if (e.byteLength != fi)
    throw Error(`Coinbase buffer size must be ${fi} bytes`);
  if (n.byteLength != If)
    throw Error(`VRF proof buffer size must be ${If} bytes`);
  return {
    type: Ue.Payload,
    payloadType: wt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === he.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Mf;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Mf || (Mf = {}));
function M6(e, t, n, r, s, o, i) {
  return {
    type: Ue.Payload,
    payloadType: wt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function n1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case wt.TokenTransfer:
      t.push(bn(e.recipient)), t.push(Go(e.amount, !1, 8)), t.push(Fs(e.memo));
      break;
    case wt.ContractCall:
      t.push(Fs(e.contractAddress)), t.push(Fs(e.contractName)), t.push(Fs(e.functionName));
      const n = new Uint8Array(4);
      Ii(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(bn(r));
      });
      break;
    case wt.SmartContract:
      t.push(Fs(e.contractName)), t.push(Fs(e.codeBody));
      break;
    case wt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(Fs(e.contractName)), t.push(Fs(e.codeBody));
      break;
    case wt.PoisonMicroblock:
      break;
    case wt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case wt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(bn(e.recipient));
      break;
    case wt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(bn(e.recipient ? Qb(e.recipient) : Jb())), t.push(e.vrfProof);
      break;
    case wt.TenureChange:
      t.push(sn(e.tenureHash)), t.push(sn(e.previousTenureHash)), t.push(sn(e.burnViewHash)), t.push(sn(e.previousTenureEnd)), t.push(Ii(new Uint8Array(4), e.previousTenureBlocks)), t.push(u5(new Uint8Array(1), e.cause)), t.push(sn(e.publicKeyHash));
      break;
  }
  return vn(t);
}
function N6(e) {
  switch (e.readUInt8Enum(wt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case wt.TokenTransfer:
      const n = zr(e), r = cr(e.readBytes(8), !1), s = s1(e);
      return C6(n, r, s);
    case wt.ContractCall:
      const o = Ia(e), i = Rr(e), a = Rr(e), c = [], d = e.readUInt32BE();
      for (let A = 0; A < d; A++) {
        const I = zr(e);
        c.push(I);
      }
      return T6(o, i, a, c);
    case wt.SmartContract:
      const f = Rr(e), u = Rr(e, 4, 1e5);
      return Tg(f, u);
    case wt.VersionedSmartContract: {
      const A = e.readUInt8Enum(Lf, (K) => {
        throw new Error(`Cannot recognize ClarityVersion: ${K}`);
      }), I = Rr(e), B = Rr(e, 4, 1e5);
      return Tg(I, B, A);
    }
    case wt.PoisonMicroblock:
      return B6();
    case wt.Coinbase: {
      const A = e.readBytes(fi);
      return Bg(A);
    }
    case wt.CoinbaseToAltRecipient: {
      const A = e.readBytes(fi), I = zr(e);
      return Bg(A, I);
    }
    case wt.NakamotoCoinbase: {
      const A = e.readBytes(fi), I = zr(e), B = e.readBytes(If);
      return _6(A, I, B);
    }
    case wt.TenureChange:
      const g = bt(e.readBytes(20)), y = bt(e.readBytes(20)), S = bt(e.readBytes(20)), m = bt(e.readBytes(32)), E = e.readUInt32BE(), _ = e.readUInt8Enum(Mf, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), H = bt(e.readBytes(20));
      return M6(g, y, S, m, E, _, H);
  }
}
class Bu extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class ri extends Bu {
  constructor(t) {
    super(t);
  }
}
class Cr extends Bu {
  constructor(t) {
    super(t);
  }
}
class Zl extends Bu {
  constructor(t) {
    super(t);
  }
}
class li extends Bu {
  constructor(t) {
    super(t);
  }
}
var Jr;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Jr || (Jr = {}));
function Nf(e) {
  return Kb(bt(e.readBytes(Cu)));
}
function aa(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ue.TransactionAuthField,
    contents: t
  };
}
function H6(e) {
  const t = e.readUInt8Enum(Jr, (n) => {
    throw new Cr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Jr.PublicKeyCompressed:
      return aa(cn.Compressed, _f(e));
    case Jr.PublicKeyUncompressed:
      return aa(cn.Uncompressed, E6(_f(e).data));
    case Jr.SignatureCompressed:
      return aa(cn.Compressed, Nf(e));
    case Jr.SignatureUncompressed:
      return aa(cn.Uncompressed, Nf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Xh(e) {
  return sn(e.data);
}
function P6(e) {
  const t = [];
  switch (e.contents.type) {
    case Ue.PublicKey:
      t.push(e.pubKeyEncoding === cn.Compressed ? Jr.PublicKeyCompressed : Jr.PublicKeyUncompressed), t.push(Wl(k6(e.contents.data)));
      break;
    case Ue.MessageSignature:
      t.push(e.pubKeyEncoding === cn.Compressed ? Jr.SignatureCompressed : Jr.SignatureUncompressed), t.push(Xh(e.contents));
      break;
  }
  return vn(t);
}
function Fs(e) {
  switch (e.type) {
    case Ue.Address:
      return Tc(e);
    case Ue.Principal:
      return r1(e);
    case Ue.LengthPrefixedString:
      return La(e);
    case Ue.MemoString:
      return F6(e);
    case Ue.AssetInfo:
      return o1(e);
    case Ue.PostCondition:
      return j6(e);
    case Ue.PublicKey:
      return Wl(e);
    case Ue.LengthPrefixedList:
      return Wh(e);
    case Ue.Payload:
      return n1(e);
    case Ue.TransactionAuthField:
      return P6(e);
    case Ue.MessageSignature:
      return Xh(e);
  }
}
function U6() {
  return {
    type: Ue.Address,
    version: ql.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Yh(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Xt.SerializeP2PKH || t === Xt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Xt.SerializeP2WPKH || t === Xt.SerializeP2WSH || t === Xt.SerializeP2WSHNonSequential) && !r.every(Pa))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Xt.SerializeP2PKH:
      return Ja(e, s$(r[0].data));
    case Xt.SerializeP2WPKH:
      return Ja(e, o$(r[0].data));
    case Xt.SerializeP2SH:
    case Xt.SerializeP2SHNonSequential:
      return Ja(e, i$(n, r.map(Wl)));
    case Xt.SerializeP2WSH:
    case Xt.SerializeP2WSHNonSequential:
      return Ja(e, a$(n, r.map(Wl)));
  }
}
function Tc(e) {
  const t = [];
  return t.push(sn(Cc(e.version, 1))), t.push(sn(e.hash160)), vn(t);
}
function Ia(e) {
  const t = Iu(bt(e.readBytes(1))), n = bt(e.readBytes(20));
  return { type: Ue.Address, version: t, hash160: n };
}
function r1(e) {
  const t = [];
  return t.push(e.prefix), t.push(Tc(e.address)), e.prefix === yc.Contract && t.push(La(e.contractName)), vn(t);
}
function O6(e) {
  const t = e.readUInt8Enum(yc, (s) => {
    throw new Cr(`Unexpected Principal payload type: ${s}`);
  }), n = Ia(e);
  if (t === yc.Standard)
    return { type: Ue.Principal, prefix: t, address: n };
  const r = Rr(e);
  return {
    type: Ue.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function La(e) {
  const t = [], n = Ha(e.content), r = n.byteLength;
  return t.push(sn(Cc(r, e.lengthPrefixBytes))), t.push(n), vn(t);
}
function Rr(e, t, n) {
  t = t || 1;
  const r = Iu(bt(e.readBytes(t))), s = Fh(e.readBytes(r));
  return Li(s, t, n ?? 128);
}
function D6(e) {
  return Li(e, 4, 1e5);
}
function _g(e) {
  if (e && l1(e, Xl))
    throw new Error(`Memo exceeds maximum length of ${Xl} bytes`);
  return { type: Ue.MemoString, content: e };
}
function F6(e) {
  const t = [], n = Ha(e.content), r = r$(bt(n), Xl * 2);
  return t.push(sn(r)), vn(t);
}
function s1(e) {
  let t = Fh(e.readBytes(Xl));
  return t = t.replace(/\u0000*$/, ""), { type: Ue.MemoString, content: t };
}
function o1(e) {
  const t = [];
  return t.push(Tc(e.address)), t.push(La(e.contractName)), t.push(La(e.assetName)), vn(t);
}
function Hf(e) {
  return {
    type: Ue.AssetInfo,
    address: Ia(e),
    contractName: Rr(e),
    assetName: Rr(e)
  };
}
function qh(e, t) {
  return {
    type: Ue.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function Wh(e) {
  const t = e.values, n = [];
  n.push(sn(Cc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(Fs(r));
  return vn(n);
}
function i1(e, t, n) {
  const r = Iu(bt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case Ue.Address:
        s.push(Ia(e));
        break;
      case Ue.LengthPrefixedString:
        s.push(Rr(e));
        break;
      case Ue.MemoString:
        s.push(s1(e));
        break;
      case Ue.AssetInfo:
        s.push(Hf(e));
        break;
      case Ue.PostCondition:
        s.push(R6(e));
        break;
      case Ue.PublicKey:
        s.push(_f(e));
        break;
      case Ue.TransactionAuthField:
        s.push(H6(e));
        break;
    }
  return qh(s, n);
}
function j6(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(r1(e.principal)), (e.conditionType === wr.Fungible || e.conditionType === wr.NonFungible) && t.push(o1(e.assetInfo)), e.conditionType === wr.NonFungible && t.push(bn(e.assetName)), t.push(e.conditionCode), e.conditionType === wr.STX || e.conditionType === wr.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new ri("The post-condition amount may not be larger than 8 bytes");
    t.push(Go(e.amount, !1, 8));
  }
  return vn(t);
}
function R6(e) {
  const t = e.readUInt8Enum(wr, (i) => {
    throw new Cr(`Could not read ${i} as PostConditionType`);
  }), n = O6(e);
  let r, s, o;
  switch (t) {
    case wr.STX:
      return r = e.readUInt8Enum(gc, (a) => {
        throw new Cr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${bt(e.readBytes(8))}`), {
        type: Ue.PostCondition,
        conditionType: wr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case wr.Fungible:
      return s = Hf(e), r = e.readUInt8Enum(gc, (a) => {
        throw new Cr(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${bt(e.readBytes(8))}`), {
        type: Ue.PostCondition,
        conditionType: wr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case wr.NonFungible:
      s = Hf(e);
      const i = zr(e);
      return r = e.readUInt8Enum(Cf, (a) => {
        throw new Cr(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: Ue.PostCondition,
        conditionType: wr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Ls(e, t) {
  return vn([e, t]);
}
function z6(e) {
  return new Uint8Array([e.type]);
}
function V6(e) {
  return e.type === he.OptionalNone ? new Uint8Array([e.type]) : Ls(e.type, bn(e.value));
}
function G6(e) {
  const t = new Uint8Array(4);
  return Ii(t, e.buffer.length, 0), Ls(e.type, Lu(t, e.buffer));
}
function K6(e) {
  const t = Dh(Q8(e.value, BigInt(p5)), Db);
  return Ls(e.type, t);
}
function X6(e) {
  const t = Dh(e.value, Db);
  return Ls(e.type, t);
}
function Y6(e) {
  return Ls(e.type, Tc(e.address));
}
function q6(e) {
  return Ls(e.type, Lu(Tc(e.address), La(e.contractName)));
}
function W6(e) {
  return Ls(e.type, bn(e.value));
}
function Z6(e) {
  const t = [], n = new Uint8Array(4);
  Ii(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = bn(r);
    t.push(s);
  }
  return Ls(e.type, vn(t));
}
function J6(e) {
  const t = [], n = new Uint8Array(4);
  Ii(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Li(s);
    t.push(La(o));
    const i = bn(e.data[s]);
    t.push(i);
  }
  return Ls(e.type, vn(t));
}
function a1(e, t) {
  const n = [], r = t == "ascii" ? Ub(e.data) : Ha(e.data), s = new Uint8Array(4);
  return Ii(s, r.length, 0), n.push(s), n.push(r), Ls(e.type, vn(n));
}
function Q6(e) {
  return a1(e, "ascii");
}
function e$(e) {
  return a1(e, "utf8");
}
function bn(e) {
  switch (e.type) {
    case he.BoolTrue:
    case he.BoolFalse:
      return z6(e);
    case he.OptionalNone:
    case he.OptionalSome:
      return V6(e);
    case he.Buffer:
      return G6(e);
    case he.UInt:
      return X6(e);
    case he.Int:
      return K6(e);
    case he.PrincipalStandard:
      return Y6(e);
    case he.PrincipalContract:
      return q6(e);
    case he.ResponseOk:
    case he.ResponseErr:
      return W6(e);
    case he.List:
      return Z6(e);
    case he.Tuple:
      return J6(e);
    case he.StringASCII:
      return Q6(e);
    case he.StringUTF8:
      return e$(e);
    default:
      throw new ri("Unable to serialize. Invalid Clarity Value.");
  }
}
function t$(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Mg = /* @__PURE__ */ new Map();
function c1(e, t) {
  const n = Mg.get(e);
  if (n !== void 0)
    return n(t);
  const r = t$(e);
  return Mg.set(e, r), c1(e, t);
}
class oc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return d5(this.readBytes(4), 0);
  }
  readUInt8() {
    return l5(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return a5(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = bt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = bt(n);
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
    if (c1(t, r))
      return r;
    throw n(r);
  }
}
function zr(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new oc(sn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new oc(e) : t = e;
  switch (t.readUInt8Enum(he, (r) => {
    throw new Cr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case he.Int:
      return y6(t.readBytes(16));
    case he.UInt:
      return Un(t.readBytes(16));
    case he.Buffer:
      const r = t.readUInt32BE();
      return Zb(t.readBytes(r));
    case he.BoolTrue:
      return qb();
    case he.BoolFalse:
      return Wb();
    case he.PrincipalStandard:
      const s = Ia(t);
      return f6(s);
    case he.PrincipalContract:
      const o = Ia(t), i = Rr(t);
      return Yb(o, i);
    case he.ResponseOk:
      return m6(zr(t));
    case he.ResponseErr:
      return w6(zr(t));
    case he.OptionalNone:
      return Jb();
    case he.OptionalSome:
      return Qb(zr(t));
    case he.List:
      const a = t.readUInt32BE(), c = [];
      for (let m = 0; m < a; m++)
        c.push(zr(t));
      return b6(c);
    case he.Tuple:
      const d = t.readUInt32BE(), f = {};
      for (let m = 0; m < d; m++) {
        const E = Rr(t).content;
        if (E === void 0)
          throw new Cr('"content" is undefined');
        f[E] = zr(t);
      }
      return Mr(f);
    case he.StringASCII:
      const u = t.readUInt32BE(), g = r5(t.readBytes(u));
      return Tt(g);
    case he.StringUTF8:
      const y = t.readUInt32BE(), S = Fh(t.readBytes(y));
      return x6(S);
    default:
      throw new Cr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const n$ = (e) => e.length % 2 == 0 ? e : `0${e}`, r$ = (e, t) => e.padEnd(t, "0"), l1 = (e, t) => e ? Ha(e).length > t : !1;
function Pf(e) {
  return Lm(e);
}
const wc = (e) => _5(Gh(e)), Zh = (e) => bt(l6(e)), s$ = (e) => bt(wc(e)), o$ = (e) => {
  const t = wc(e), n = Lu(new Uint8Array([0]), new Uint8Array([t.length]), t), r = wc(n);
  return bt(r);
}, i$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = vn(n), s = wc(r);
  return bt(s);
}, a$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = vn(n), s = Gh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = vn(o), a = wc(i);
  return bt(a);
};
function c$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function u1(e) {
  const t = bn(e);
  return `0x${bt(t)}`;
}
function l$(e) {
  return zr(e);
}
const da = (e) => {
  try {
    return Ni.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function Jh() {
  return {
    type: Ue.MessageSignature,
    data: bt(new Uint8Array(Cu))
  };
}
function d1(e, t, n, r) {
  const s = Yh(0, e, 1, [$a(t)]).hash160, o = Pa($a(t)) ? cn.Compressed : cn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: cr(n, !1),
    fee: cr(r, !1),
    keyEncoding: o,
    signature: Jh()
  };
}
function mc(e) {
  return "signature" in e;
}
function Ng(e) {
  return e === Xt.SerializeP2SH || e === Xt.SerializeP2WSH;
}
function u$(e) {
  return e === Xt.SerializeP2SHNonSequential || e === Xt.SerializeP2WSHNonSequential;
}
function Hg(e) {
  const t = Pf(e);
  return t.nonce = 0, t.fee = 0, mc(t) ? t.signature = Jh() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function d$(e) {
  const t = [
    e.hashMode,
    sn(e.signer),
    Go(e.nonce, !1, 8),
    Go(e.fee, !1, 8),
    e.keyEncoding,
    Xh(e.signature)
  ];
  return vn(t);
}
function f$(e) {
  const t = [
    e.hashMode,
    sn(e.signer),
    Go(e.nonce, !1, 8),
    Go(e.fee, !1, 8)
  ], n = qh(e.fields);
  t.push(Wh(n));
  const r = new Uint8Array(2);
  return c5(r, e.signaturesRequired, 0), t.push(r), vn(t);
}
function h$(e, t) {
  const n = bt(t.readBytes(20)), r = BigInt(`0x${bt(t.readBytes(8))}`), s = BigInt(`0x${bt(t.readBytes(8))}`), o = t.readUInt8Enum(cn, (a) => {
    throw new Cr(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Xt.SerializeP2WPKH && o != cn.Compressed)
    throw new Cr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Nf(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function p$(e, t) {
  const n = bt(t.readBytes(20)), r = BigInt("0x" + bt(t.readBytes(8))), s = BigInt("0x" + bt(t.readBytes(8))), o = i1(t, Ue.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ue.PublicKey:
        Pa(d.contents) || (i = !0);
        break;
      case Ue.MessageSignature:
        if (d.pubKeyEncoding === cn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new li("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === Xt.SerializeP2WSH || e === Xt.SerializeP2WSHNonSequential))
    throw new li("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function fd(e) {
  return mc(e) ? d$(e) : f$(e);
}
function hd(e) {
  const t = e.readUInt8Enum(Xt, (n) => {
    throw new Cr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Xt.SerializeP2PKH || t === Xt.SerializeP2WPKH ? h$(t, e) : p$(t, e);
}
function f1(e, t, n, r) {
  const o = e + bt(new Uint8Array([t])) + bt(Go(n, !1, 8)) + bt(Go(r, !1, 8));
  if (sn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Zh(sn(o));
}
function h1(e, t, n) {
  const r = 33 + Cu, s = Pa(t) ? cn.Compressed : cn.Uncompressed, o = e + n$(s.toString(16)) + n.data, i = sn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Zh(i);
}
function g$(e, t, n, r, s) {
  const o = f1(e, t, n, r), i = I6(s, o), a = L6(s), c = h1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function p1(e, t, n, r, s, o) {
  const i = f1(e, t, n, r), a = $a(S6(i, o, s)), c = h1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function y$() {
  const e = d1(Xt.SerializeP2PKH, "", 0, 0);
  return e.signer = U6().hash160, e.keyEncoding = cn.Compressed, e.signature = Jh(), e;
}
function Pg(e, t, n) {
  return mc(e) ? w$(e, t, n) : m$(e, t, n);
}
function w$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = p1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Yh(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new li(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function m$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case Ue.PublicKey:
        Pa(c.contents) || (o = !0), r.push(c.contents);
        break;
      case Ue.MessageSignature:
        c.pubKeyEncoding === cn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: f } = p1(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents);
        if (Ng(e.hashMode) && (s = f), r.push(d), i += 1, i === 65536)
          throw new li("Too many signatures");
        break;
    }
  if (Ng(e.hashMode) && i !== e.signaturesRequired || u$(e.hashMode) && i < e.signaturesRequired)
    throw new li("Incorrect number of signatures");
  if (o && (e.hashMode === Xt.SerializeP2WSH || e.hashMode === Xt.SerializeP2WSHNonSequential))
    throw new li("Uncompressed keys are not allowed in this hash mode");
  const a = Yh(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new li(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function g1(e) {
  return {
    authType: yn.Standard,
    spendingCondition: e
  };
}
function y1(e, t) {
  return {
    authType: yn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || d1(Xt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Ug(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case yn.Standard:
        return g1(Hg(e.spendingCondition));
      case yn.Sponsored:
        return y1(Hg(e.spendingCondition), y$());
      default:
        throw new Zl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function b$(e, t) {
  switch (e.authType) {
    case yn.Standard:
      return Pg(e.spendingCondition, t, yn.Standard);
    case yn.Sponsored:
      return Pg(e.spendingCondition, t, yn.Standard);
    default:
      throw new Zl("Invalid origin auth type");
  }
}
function x$(e, t) {
  switch (e.authType) {
    case yn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: cr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case yn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: cr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function S$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: cr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function v$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: cr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function A$(e, t) {
  const n = {
    ...t,
    nonce: cr(t.nonce, !1),
    fee: cr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function k$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case yn.Standard:
      t.push(fd(e.spendingCondition));
      break;
    case yn.Sponsored:
      t.push(fd(e.spendingCondition)), t.push(fd(e.sponsorSpendingCondition));
      break;
  }
  return vn(t);
}
function E$(e) {
  const t = e.readUInt8Enum(yn, (r) => {
    throw new Cr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case yn.Standard:
      return n = hd(e), g1(n);
    case yn.Sponsored:
      n = hd(e);
      const r = hd(e);
      return y1(n, r);
  }
}
class $$ {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: cr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? f5, this.postConditionMode = o ?? Ea.Deny, this.postConditions = s ?? qh([]), i)
      this.anchorMode = w5(i);
    else
      switch (r.payloadType) {
        case wt.Coinbase:
        case wt.CoinbaseToAltRecipient:
        case wt.NakamotoCoinbase:
        case wt.PoisonMicroblock:
        case wt.TenureChange:
          this.anchorMode = yr.OnChainOnly;
          break;
        case wt.ContractCall:
        case wt.SmartContract:
        case wt.VersionedSmartContract:
        case wt.TokenTransfer:
          this.anchorMode = yr.Any;
          break;
      }
  }
  signBegin() {
    const t = Pf(this);
    return t.auth = Ug(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Pf(this);
    return t.auth = Ug(t.auth), t.txid();
  }
  verifyOrigin() {
    return b$(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, yn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === yn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, yn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !mc(n)) {
      const r = Pa(t);
      n.fields.push(aa(r ? cn.Compressed : cn.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = g$(n, r, t.fee, t.nonce, s);
    return mc(t) ? t.signature = o : t.fields.push(aa(s.data.byteLength === Ob ? cn.Compressed : cn.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return Zh(t);
  }
  setSponsor(t) {
    if (this.auth.authType != yn.Sponsored)
      throw new Zl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = A$(this.auth, t);
  }
  setFee(t) {
    this.auth = x$(this.auth, t);
  }
  setNonce(t) {
    this.auth = S$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != yn.Sponsored)
      throw new Zl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = v$(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new ri('"version" is undefined');
    if (this.chainId === void 0)
      throw new ri('"chainId" is undefined');
    if (this.auth === void 0)
      throw new ri('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new ri('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new ri('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return Ii(n, this.chainId, 0), t.push(n), t.push(k$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Wh(this.postConditions)), t.push(n1(this.payload)), vn(t);
  }
}
function ca(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new oc(sn(e.slice(2))) : t = new oc(sn(e)) : e instanceof Uint8Array ? t = new oc(e) : t = e;
  const n = t.readUInt8Enum(Yl, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = E$(t), o = t.readUInt8Enum(yr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(Ea, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = i1(t, Ue.PostCondition), c = N6(t);
  return new $$(n, s, c, a, i, o, r);
}
const I$ = p6, ic = Un, L$ = Zb;
const C$ = /* @__PURE__ */ new Set([4001, -31001]), T$ = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], B$ = ["result", "data", "payload", "response", "params"], Og = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], _u = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), Oi = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, Vs = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, _$ = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), w1 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => _$(o, r)) === s
  );
}, m1 = (e) => e ? w1(Oi()).some(
  (t) => {
    var n;
    return t.id === e && (_u(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, b1 = () => {
  if (typeof window > "u")
    return;
  const e = Oi(), t = w1(e).filter(
    (n) => {
      var r;
      return _u(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = Vs(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of T$) {
    const r = Vs(e, n) ?? (e === window ? void 0 : Vs(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, M$ = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = Oi(), n = Vs(t, e) ?? (t === window ? void 0 : Vs(window, e)) ?? mu(e);
  if (n)
    return n;
  if (_u(e) || m1(e))
    return b1();
}, dl = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, N$ = ["blockstack-session", "blockstack"], H$ = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of N$) {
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
H$();
const x1 = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, $r = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, P$ = (e) => {
  const t = $r(e);
  if (!t)
    return null;
  const n = x1(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, U$ = (e) => {
  const t = $r(e);
  if (!t)
    return null;
  const n = x1(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Uf = (e, t = "mainnet") => {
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
      return Uf(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Uf(r, t);
  }
  return t;
}, hi = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, bc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return da(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = bc(s, t + 1);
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
    const o = bc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && da(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && da(n.testnet) ? n.testnet.trim() : null;
}, Dg = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, S1 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && C$.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Ci = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = $r(n == null ? void 0 : n.message) ?? $r(t.message) ?? $r(t.error) ?? $r(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, Ca = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw Ci(t);
    if (t.status === "error")
      throw Ci(t.result ?? t);
  }
  return e;
}, Fg = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return Ca(r);
  } catch (r) {
    throw Ci(r);
  }
}, v1 = () => b1(), Qh = () => {
  if (typeof window > "u")
    return;
  const e = Oi();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Vs(e, t) ?? (e === window ? void 0 : Vs(window, t));
    if (n)
      return n;
  }
}, jg = () => {
  if (typeof window > "u")
    return;
  const e = Qh();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = Oi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Vs(t, n) ?? (t === window ? void 0 : Vs(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, $l = (e) => {
  var r, s;
  const t = xi();
  if (_u(t) || m1(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Oi() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === v1();
}, pd = (e) => {
  const t = U$(e);
  if (!t)
    return null;
  try {
    const n = ca(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Jl = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = pd(e), r = P$(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? $r(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const c = Jl(a, t + 1);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of Og)
    if (pd(s[a])) {
      o = $r(s[a]);
      break;
    }
  const i = $r(s.txId) || $r(s.txid) || $r(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? $r(s.txRaw) ?? void 0
    };
  for (const a of Og) {
    const c = pd(s[a]);
    if (c)
      return {
        ...s,
        txId: c,
        txid: c,
        txRaw: $r(s[a]) ?? void 0
      };
  }
  for (const a of B$) {
    const c = s[a], d = Jl(c, t + 1);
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
}, gd = (e) => {
  const t = Jl(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, O$ = (e) => {
  const t = Jl(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, D$ = (e) => ({
  ...e,
  fee: hi(e.fee),
  nonce: hi(e.nonce),
  sponsored: e.sponsored === !0
}), Rg = (e) => ({
  recipient: e.recipient,
  amount: hi(e.amount) ?? "0",
  memo: e.memo,
  network: Uf(e.network),
  address: e.stxAddress,
  fee: hi(e.fee),
  nonce: hi(e.nonce),
  sponsored: e.sponsored ?? !1
}), A1 = "WALLET_ADDRESS_MISMATCH", F$ = 45e3;
let ac = null;
const Of = (e) => {
  e && (ac = { address: e, at: Date.now() });
}, j$ = () => {
  ac = null;
}, R$ = () => ac && Date.now() - ac.at <= F$ ? ac.address : null, z$ = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, V$ = async (e) => {
  j$();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = Ca(await e.request("wallet_connect")), n = bc(t);
  return Of(n), n;
}, G$ = async (e, t, n, r) => {
  try {
    return Ca(await e.request(t, n));
  } catch (s) {
    const o = Ci(s);
    if (!z$(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await V$(e);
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
        { code: i ? A1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return Ca(await e.request(t, n));
    } catch (a) {
      throw Ci(a);
    }
  }
};
let zg = 3e4;
const K$ = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${zg / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, zg);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, X$ = async (e, t, n) => {
  const r = (c, d) => {
    if (t && c !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${c} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: A1 }
      );
    return c;
  }, s = R$();
  if (s)
    return dl(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  dl(n, "account-read");
  try {
    const c = Ca(
      await K$(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = bc(c), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (c) {
    if (S1(c))
      throw Ci(c);
    dl(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: c instanceof Error ? c.message : String(c)
    });
  }
  if (o)
    return Of(o), r(o, "wallet_getAccount");
  let i;
  dl(n, "account-reconnect");
  try {
    i = Ca(await e.request("wallet_connect"));
  } catch (c) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: c instanceof Error ? c.message : String(c)
    }), Ci(c);
  }
  const a = bc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: a }), !a)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Of(a), r(a, "wallet_connect");
}, Y$ = async (e, t) => {
  if (!$l(e)) {
    const o = await Fg(
      e,
      "stx_transferStx",
      Rg(t)
    );
    return gd(o);
  }
  const n = Qh();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Fg(
      n,
      "stx_transferStx",
      Rg(t)
    );
    return gd(o);
  }
  const r = v1();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await X$(r, t.stxAddress);
  const s = await G$(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: hi(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: hi(t.fee) } : {}
    },
    t.stxAddress
  );
  return gd(s);
}, q$ = () => xi(), k1 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = xi(), t = e ? M$(e) : void 0;
  if (t)
    return t;
  const n = Oi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, Vg = (e, t) => {
  const n = k1(), r = D$({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, O$(s));
    }
  });
  if (!n || typeof n.request != "function")
    return al(r, t);
  if ($l(n) && !Qh()) {
    const s = jg();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: xi(),
        route: "legacy-transaction-request"
      }), al(r, s);
  }
  return void Y$(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Dg(s) && $l(n)) {
      const a = jg();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: xi(),
          route: "legacy-transaction-request"
        }), al(r, a);
        return;
      }
    }
    if (Dg(s) && !$l(n)) {
      al(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), S1(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, W$ = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Gg = (e) => u1(e).replace(/^0x/, ""), Kg = "This wallet cannot sign messages. Try Xverse or Leather.", Xg = (e) => typeof (e == null ? void 0 : e.request) == "function", Yg = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", Z$ = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, J$ = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function Q$(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: Gg(t.message),
    domain: Gg(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function eI(e, t) {
  const n = await K8({
    domain: t.domain,
    message: t.message,
    network: $u(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? W$()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function yd(e) {
  var s, o;
  const t = q$() || "", n = /xverse/i.test(t);
  let r = k1();
  if (n && !Yg(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (Yg(r))
    try {
      return await eI(r, e);
    } catch (i) {
      if (n || !Xg(r) || !J$(i)) throw i;
    }
  if (!n && Xg(r))
    try {
      return await Q$(r, e);
    } catch (i) {
      throw Z$(i) ? new Error(Kg) : i;
    }
  throw new Error(Kg);
}
const qg = 1000000n, Rs = 1000000n, Ql = 50n, xn = 3000n, rs = 300n, Ga = 3000n, tI = 50000n, nI = 300n, rI = 200n, Mu = 15000n, er = (e) => e + Ql;
function Yr(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / qg}.${(n % qg).toString().padStart(6, "0")}`;
}
function Wg(e, t = rs) {
  return e <= xn ? 0 : Number((e - xn) / er(t));
}
function wd(e, t = 0n) {
  const n = Rs - e - t;
  return n > 0n ? n : 0n;
}
function sI(e, t = rs) {
  return e > Rs ? "over" : e < xn + er(t) ? "empty" : e < tI ? "low" : "ok";
}
const oI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", iI = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", aI = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function cI(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || aI.some((i, a) => {
    var c;
    return ((c = t["core-" + (a + 1)]) == null ? void 0 : c.value) !== oI + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const E1 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", md = 3, lI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", uI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", Zg = 1, [Df, $1] = E1.split("."), Dr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Ff(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function dI(e) {
  return Dr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function zo(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function I1(e, t = []) {
  const n = await zo(`/v2/contracts/call-read/${Df}/${$1}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Df, arguments: t.map((r) => "0x" + Dr(bn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Zr(zr(n.result));
}
async function fI() {
  const e = await zo(`/v2/contracts/source/${Df}/${$1}?proof=0`);
  if (typeof e.source != "string" || await dI(e.source) !== iI) throw Error("Deployed source does not match the tested helper.");
  if (cI(await I1("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function L1(e) {
  return e.startsWith("SP") && da(e) && !e.includes(".");
}
async function hI(e) {
  var r;
  if (!L1(e)) throw Error("Invalid mainnet wallet address.");
  const t = await zo(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await zo(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function pI(e) {
  const t = await zo(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function gI(e, t) {
  var s, o;
  const n = await I1("get-owner", [ic(e), ic(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !L1(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function yI(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Ff(e), signal: AbortSignal.timeout(15e3) });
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
async function wI(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function mI(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ca(Ff(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || ia(Ja(ql.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || ia(r.contractAddress) + "." + r.contractName.content !== E1 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Dr(bn(r.functionArgs[0])) !== Dr(bn(ic(e.core))) || Dr(bn(r.functionArgs[1])) !== Dr(bn(ic(e.song))) || Dr(bn(r.functionArgs[2])) !== Dr(bn(L$(Ff(e.id)))) || e.amount !== "50" || t.postConditionMode !== Ea.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== gc.Equal || o.principal.prefix !== 2 || ia(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || ia(r.contractAddress) + "." + r.contractName.content !== lI || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Dr(bn(r.functionArgs[0])) !== Dr(bn(ic(e.song))) || typeof e.liked != "boolean" || Dr(bn(r.functionArgs[1])) !== Dr(bn(I$(e.liked))) || e.amount !== "0" || t.postConditionMode !== Ea.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Zr(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function bI(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Nu(e, ...t) {
  if (!bI(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Jg(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function xI(e, t) {
  Nu(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function jf(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function bd(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function ws(e, t) {
  return e << 32 - t | e >>> t;
}
const SI = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", vI = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function C1(e) {
  if (Nu(e), SI)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += vI[e[n]];
  return t;
}
function AI(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function T1(e) {
  return typeof e == "string" && (e = AI(e)), Nu(e), e;
}
class kI {
}
function EI(e) {
  const t = (r) => e().update(T1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function $I(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function II(e, t, n) {
  return e & t ^ ~e & n;
}
function LI(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class CI extends kI {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = bd(this.buffer);
  }
  update(t) {
    Jg(this), t = T1(t), Nu(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = bd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Jg(this), xI(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, jf(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    $I(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = bd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, f = this.get();
    if (d > f.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, f[u], o);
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
const No = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), TI = /* @__PURE__ */ Uint32Array.from([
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
]), Ho = /* @__PURE__ */ new Uint32Array(64);
class BI extends CI {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = No[0] | 0, this.B = No[1] | 0, this.C = No[2] | 0, this.D = No[3] | 0, this.E = No[4] | 0, this.F = No[5] | 0, this.G = No[6] | 0, this.H = No[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: a, H: c } = this;
    return [t, n, r, s, o, i, a, c];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = a | 0, this.H = c | 0;
  }
  process(t, n) {
    for (let u = 0; u < 16; u++, n += 4)
      Ho[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const g = Ho[u - 15], y = Ho[u - 2], S = ws(g, 7) ^ ws(g, 18) ^ g >>> 3, m = ws(y, 17) ^ ws(y, 19) ^ y >>> 10;
      Ho[u] = m + Ho[u - 7] + S + Ho[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: f } = this;
    for (let u = 0; u < 64; u++) {
      const g = ws(a, 6) ^ ws(a, 11) ^ ws(a, 25), y = f + g + II(a, c, d) + TI[u] + Ho[u] | 0, m = (ws(r, 2) ^ ws(r, 13) ^ ws(r, 22)) + LI(r, s, o) | 0;
      f = d, d = c, c = a, a = i + y | 0, i = o, o = s, s = r, r = y + m | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, f = f + this.H | 0, this.set(r, s, o, i, a, c, d, f);
  }
  roundClean() {
    jf(Ho);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), jf(this.buffer);
  }
}
const _I = /* @__PURE__ */ EI(() => new BI()), B1 = _I, MI = "xtrata.xyz/radio/listening-wallet", NI = "Link a temporary listening wallet for pay-per-play; no spending permission", xs = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && da(e), HI = (e) => ({
  domain: Mr({ name: Tt(MI), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({
    purpose: Tt(NI),
    main: Tt(e.main),
    listening: Tt(e.listening),
    issued: Un(e.issued)
  })
}), _1 = 100000n, PI = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function UI(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !xs(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= _1).sort(PI);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const fl = 50;
function eu(e) {
  const t = e;
  if (!t || typeof t.total != "number" || !Number.isSafeInteger(t.total) || t.total < 0 || !Array.isArray(t.results)) return null;
  const n = [];
  for (const r of t.results) {
    if (typeof (r == null ? void 0 : r.sender) != "string" || typeof r.amount != "string" || typeof r.tx_id != "string") return null;
    const s = Number(r.block_height), o = Number(r.tx_index ?? 0);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(o)) return null;
    n.push({ sender: r.sender, amount: r.amount, txId: r.tx_id, blockHeight: s, txIndex: o });
  }
  return { total: t.total, transfers: n };
}
async function OI(e, t, n = 4) {
  if (!xs(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${fl}&offset=${i}`, s = eu(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - fl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= fl ? s : eu(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const c = UI(a.transfers, e);
      if (c.ok && c.funder) return o > 0 ? { ...c, distinct: Math.max(c.distinct, 2) } : c;
      if (o === 0) return c;
      o = Math.max(0, o - fl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Us = 50, DI = 6, FI = 20, Qg = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function ey(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const a = i.token_transfer;
    if (!a || typeof a.recipient_address != "string" || typeof a.amount != "string" || !/^\d+$/.test(a.amount)) return null;
    const c = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(c) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: a.recipient_address, amount: BigInt(a.amount), txId: i.tx_id, blockHeight: c, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function jI(e, t, n) {
  if (!xs(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = eu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Us}&offset=0`));
    if (!s || s.total > DI * Us) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = Us; i < s.total; i += Us) {
      const a = eu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Us}&offset=${i}`));
      if (!a || !a.transfers.length) return { ok: !1 };
      for (const c of a.transfers) r.set(c.txId + ":" + c.txIndex, c);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${e}/transactions?limit=${Us}&offset=${d}`, a = ey(await t(i(0)), e);
      if (!a || a.total > FI * Us) return { ok: !1 };
      const c = new Set(a.rows);
      for (const d of a.sent) o.set(d.txId, d);
      for (let d = Us; d < a.total; d += Us) {
        const f = ey(await t(i(d)), e);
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
function RI(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== t && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(Qg).map((u, g) => {
    const y = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: y, kind: "gift", to: r.payer, at: g } : xs(u.sender) && y >= _1 ? { sender: u.sender, left: y, kind: "deposit", to: u.sender, at: g } : { sender: u.sender, left: y, kind: "dust", to: null, at: g };
  }), o = s.reduce((u, g) => u + g.left, 0n), i = [...e.outgoing].filter((u) => u && u.recipient !== t && xs(u.recipient) && u.amount > 0n).sort(Qg), a = i.reduce((u, g) => u + g.amount, 0n), c = o - n - a;
  if (c < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, g) => {
    let y = g;
    for (const S of u) {
      if (y <= 0n) break;
      const m = S.left < y ? S.left : y;
      S.left -= m, y -= m;
    }
    return y;
  };
  for (const u of i) {
    const g = d(s.filter((y) => y.to === u.recipient), u.amount);
    g > 0n && d(s, g);
  }
  if (d(s, c) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, g) => u + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const f = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const g = `${u.kind}:${u.to ?? ""}`, y = f.get(g);
    y ? (y.amount += u.left, y.newest = Math.max(y.newest, u.at)) : f.set(g, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...f.values()].sort((u, g) => u.newest - g.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function zI(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, f) => d.newest - f.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, f) => d + f.amount, 0n), i = [], a = [], c = o > t;
  return n.forEach((d, f) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const u = f === n.length - 1 && !c;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - t });
  }), c ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function ty(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const hl = 1500n, Il = [100, 250, 500], VI = (e, t) => BigInt(e) * er(t), Ka = ["prepared", "signed", "unknown", "pending"], GI = 30 * 6e4, tu = 6e4, Zi = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, KI = 3e3, nu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", xd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function XI(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, c = null, d = null, f = !1, u = !1, g = !1, y = null, S = !1, m = "", E = "", _ = 0, H, A = null, I, B = [], K, Z = -1 / 0;
  const re = /* @__PURE__ */ new Set();
  let q = null, b = !1, C = 0, M = null, N = null, ee = !1, G = null, ge = !1, ie = null, Je = !1, T = !1, V = !1, oe = !1, me = !1, Re = 0, Oe = null, Nt = Promise.resolve();
  const Ne = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? rs.toString()), O = (x) => !!o && !(o.features ?? []).includes(x), te = (x, $) => `xtrata.ppp.v1.${x}:${$}`, Ae = "xtrata.ppp.v1.as-main", pe = () => {
    if (e.main()) return;
    const x = e.store.get(Ae);
    return x && xs(x) ? x : void 0;
  }, le = () => e.main() ?? pe(), $e = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const $ = JSON.parse(e.store.get(te("entries", x)) || "[]");
      return Array.isArray($) ? $ : [];
    } catch {
      return [];
    }
  }, ot = (x) => {
    const $ = [x, ...$e(x.address).filter((X) => !(X.txid === x.txid && X.kind === x.kind))].slice(0, 200);
    e.store.set(te("entries", x.address), JSON.stringify($));
  }, D = (x = o == null ? void 0 : o.address) => !!x && e.store.get(te("on", x)) !== "0", P = (x) => {
    o != null && o.address && e.store.set(te("on", o.address), x ? "1" : "0");
  }, R = () => $e().filter((x) => Ka.includes(x.status)), J = () => Ye() ? [...R(), ...$e(Ze()).filter((x) => Ka.includes(x.status))] : R(), ae = () => et(o == null ? void 0 : o.address), et = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(te("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, Pe = (x, $ = o == null ? void 0 : o.address) => {
    $ && e.store.set(te("deposit", $), JSON.stringify(x));
  };
  let De = null;
  const Te = (x = tu) => {
    const $ = e.now();
    De = { since: De && $ < De.until ? De.since : $, until: Math.max((De == null ? void 0 : De.until) ?? 0, $ + x) };
  }, Be = () => !!De && e.now() < De.until && (i === void 0 || i < xn + er(Ne())), Ce = () => !!ae() || Be(), Ze = () => O("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), Ye = () => !!(o != null && o.address) && Ze() !== o.address, rt = () => Ye() ? c && c.for === Ze() ? c.value : void 0 : i, jt = () => O("likeFee") ? rI : nI, ln = (x) => x !== void 0 && x < xn + jt(), An = () => R().filter((x) => e.now() - x.created > GI && re.has(x.txid)), Vn = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!le() || r === le() && !t.allowed), Gt = () => Vn() && !(o != null && o.linked), En = () => {
    const x = le();
    return !Gt() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, Nr = (x) => te("return-to", x), Cs = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const $ = e.store.get(Nr(x));
    return $ && xs($) && $ !== x ? $ : void 0;
  }, lr = (x = o == null ? void 0 : o.address) => q && q.for === x ? q.res : null;
  function br() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = Cs();
    if (x) return { to: x, kind: "chosen" };
    const $ = lr();
    if ($ != null && $.ok && $.funder) return { to: $.funder, kind: "funder" };
  }
  const Ln = (x) => te("gift", x);
  function Ut() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((G == null ? void 0 : G.for) === x) return G.info;
    try {
      const $ = JSON.parse(e.store.get(Ln(x)) || "null");
      return $ && typeof $.returnTo == "string" && typeof $.treasury == "string" ? $ : null;
    } catch {
      return null;
    }
  }
  const Gn = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Ot = null, un = null, Dt = !1;
  const Ts = (x) => te("award-claim", x), k = (x) => te("award-send", x), F = (x) => {
    try {
      const $ = JSON.parse(e.store.get(k(x)) || "null");
      return $ && typeof $.txid == "string" && e.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  }, W = (x) => {
    try {
      const $ = JSON.parse(e.store.get(Ts(x)) || "null");
      return $ && typeof $.txid == "string" && e.now() - $.at < 2 * 36e5 ? $ : null;
    } catch {
      return null;
    }
  };
  async function j(x = !1) {
    var Me;
    const $ = Gn();
    if (!$ || !e.awardStatus || Dt) return;
    const X = (Ot == null ? void 0 : Ot.for) === $ ? Ot : null, ce = X == null ? void 0 : X.view.state, ze = ce === "not-a-player" && ((Me = Ut()) == null ? void 0 : Me.drop) === "players", Q = X ? ze ? 2e4 : ce === "off" || ce === "not-a-player" ? 30 * 6e4 : W($) || F($) ? 2e4 : ce === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(X && !x && e.now() - X.at < Q)) {
      Dt = !0;
      try {
        const Ie = await e.awardStatus($);
        if (Ot = { for: $, view: Ie, at: e.now() }, Ie.state === "claimed" && e.store.set(Ts($), ""), Ie.state === "claimed" && Ie.holds === !1 && e.store.set(k($), ""), Ie.state === "ready" && e.awardName && (un == null ? void 0 : un.for) !== $)
          try {
            un = { for: $, name: await e.awardName($), at: e.now() };
          } catch {
            un = { for: $, name: void 0, at: e.now() };
          }
      } catch {
        Ot = { for: $, view: X && X.view.state !== "off" && X.view.state !== "not-a-player" ? { ...X.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        Dt = !1;
      }
    }
  }
  function se() {
    const x = Gn();
    if (!x || (Ot == null ? void 0 : Ot.for) !== x) return null;
    const $ = Ot.view;
    if ($.state === "off" || $.state === "not-a-player") return null;
    const X = $.state === "claimed" ? null : W(x), ce = $.state === "claimed" && $.holds !== !1 ? F(x) : null;
    return { ...$, ...(un == null ? void 0 : un.for) === x ? { name: un.name } : {}, ...X ? { claimTx: X.txid } : {}, ...ce ? { sendTx: ce.txid } : {} };
  }
  async function de() {
    var ze;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((ze = t == null ? void 0 : t.gifts) != null && ze.enabled) || ge) return;
    const $ = (G == null ? void 0 : G.for) === x ? G : null, X = $ ? $.ok ? $.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if ($ && e.now() - $.at < X) return;
    ge = !0;
    const ce = Ut();
    try {
      const Q = await e.giftInfo(x);
      G = { for: x, info: Q, ok: !0, at: e.now() }, e.store.set(Ln(x), JSON.stringify(Q));
    } catch {
      G = { for: x, info: ce, ok: !1, at: e.now() };
    } finally {
      ge = !1;
    }
  }
  const Fe = () => $e().reduce((x, $) => Ka.includes($.status) ? x + BigInt($.amount || "0") + BigInt($.fee || "0") : x, 0n);
  function _e() {
    if (i === void 0) return 0;
    const x = i - Fe() - BigInt(Qt.length) * er(Ne());
    return x > 0n ? Wg(x, Ne()) : 0;
  }
  const qe = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Bt = "EMPTY — ADD STX TO PLAY";
  function gt() {
    if (!(t != null && t.here)) return null;
    const x = ($, X) => ({ reason: $, text: X });
    switch (L()) {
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
        return Ce() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", Ye() ? qe : Bt);
      case "ready":
        return !D() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : V ? _e() < 1 ? x("out", Ye() ? qe : Bt) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const kt = () => {
    var x;
    return !!(o != null && o.address) && Ye() && !!((x = Ut()) != null && x.player);
  };
  function St() {
    return kt() ? { locked: !0, known: !0 } : null;
  }
  const vt = 3 * 6e4, dn = () => !!Ut() && !!e.history && !(o != null && o.linked);
  async function mn() {
    const x = o.address, $ = Ut(), { balance: X, nonce: ce } = await e.chain.account(x), ze = await e.history(x, !0);
    if (!ze.ok) return null;
    const Q = RI({ self: x, balance: X, inbound: ze.inbound, outgoing: ze.outgoing, gift: { sender: $.treasury, payer: $.returnTo } });
    if (!Q.ok) return null;
    const Me = zI(Q.parts, Ga);
    return { balance: X, nonce: ce, parts: Q.parts, steps: Me.steps, tooSmall: Me.tooSmall.length };
  }
  const Yt = () => Je ? { state: "unavailable" } : !ie || e.now() - ie.at > vt || i !== void 0 && i !== ie.balance ? { state: "none" } : ie.plan;
  function L() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = le();
    if (!Gt()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : En() ? "wrong-wallet" : o.state === "known" ? "locked" : !Gt() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > Rs && !o.backedUp ? "over" : i < xn + er(Ne()) ? "fund" : "ready" : "loading";
  }
  const We = () => {
    var x, $, X, ce, ze;
    return {
      step: L(),
      busy: d,
      message: m,
      error: E,
      notice: Zt(),
      gate: t,
      main: le(),
      mainConnected: !!e.main(),
      standIn: pe(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: se(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((Q) => Q === "over" && (o != null && o.backedUp) ? "ok" : Q)(sI(i, Ne())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Rs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Wg(i, Ne()),
      allowance: i === void 0 ? Rs : wd(i, BigInt(((x = ae()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: D(),
      entries: $e(),
      depositTxid: (($ = ae()) == null ? void 0 : $.txid) ?? H,
      depositPending: Ce(),
      arrival: Ce() ? { since: ((X = ae()) == null ? void 0 : X.at) ?? (De == null ? void 0 : De.since) ?? e.now(), graceMs: tu } : null,
      walletOutdated: O("like"),
      canAnother: !!o && !O("another"),
      canForget: !!o && !O("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (G == null ? void 0 : G.for) === o.address && G.ok ? !!G.info : null,
      linkedListening: K && K === le() ? B.map((Q) => Q.listening) : [],
      serverLinked: !!A && I === `${le()}:${o == null ? void 0 : o.address}`,
      stuck: An().length,
      armed: oe,
      queued: Qt.length,
      solo: Gt(),
      returnTo: (ce = br()) == null ? void 0 : ce.to,
      returnToKind: (ze = br()) == null ? void 0 : ze.kind,
      funderState: (() => {
        const Q = lr();
        return Q ? Q.ok ? Q.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const Q = lr();
        return !!Q && Q.ok && Q.distinct > 1;
      })(),
      walletCannotSolo: Gt() && O("standalone"),
      walletCannotMulti: O("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((Q) => Q !== le() && Q !== (o == null ? void 0 : o.linked)),
      creditedTo: Gt() && (o != null && o.address) && (M == null ? void 0 : M.for) === o.address && M.main ? M.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(te("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (N == null ? void 0 : N.for) === o.address && N.unused,
      gift: (() => {
        const Q = Ut();
        return Q ? { player: Q.player, from: Q.from, source: Q.source, amount: Q.amount, ...Q.drop !== void 0 ? { drop: Q.drop } : {} } : null;
      })(),
      giftPlays: Ut() ? _e() : 0,
      playCost: er(Ne()),
      giftStop: gt(),
      albumLock: St(),
      returnPlan: Yt(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: O("slots"),
      likeFunds: (() => {
        var Ie;
        const Q = Ze();
        if (!Q || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Me = rt();
        return { address: Q, balance: Me, low: ln(Me), album: Ye(), pending: !!et(Q), txid: (Ie = et(Q)) == null ? void 0 : Ie.txid, main: le() };
      })()
    };
  }, Zt = () => _ ? _ < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", xt = (x, $ = "") => {
    m = x, E = $, e.changed();
  };
  async function fn(x, $) {
    if (!d) {
      d = x, E = "", e.changed();
      try {
        await $();
      } catch (X) {
        const ce = X instanceof Error ? X.message : String(X);
        E = /Cancelled in the listening wallet/.test(ce) ? "" : ce, E || (m = "Not now. Nothing was signed.", me = !0);
      } finally {
        d = null, await nr(!0);
      }
    }
  }
  const Bs = () => !!(t != null && t.enabled) && t.here && (Gt() || !!le() && t.allowed), Hr = () => Bs() && !En(), Di = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Pr = () => {
    if (En()) throw new Error(Di());
  };
  async function On() {
    if (!Bs()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Cn = (x) => {
    const $ = le();
    return x.request("listening.status", $ ? { main: $ } : void 0);
  };
  async function Xo(x = !1) {
    o != null && o.address && (!x && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await ss(x)));
  }
  async function ss(x = !1) {
    const $ = Ze();
    if (!(!Ye() || !$ || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (c == null ? void 0 : c.for) === $ && e.now() - c.at < 3e4))
      try {
        c = { for: $, value: await e.chain.balance($), at: e.now() };
      } catch {
      }
  }
  async function os(x) {
    if ((K !== x || e.now() - Z >= 6e4) && (B = await e.links(x), K = x, Z = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const $ = `${x}:${o.address}`;
    I === $ && A || (A = B.find((X) => X.listening === o.address) ?? null, I = $);
  }
  async function qs() {
    const x = o == null ? void 0 : o.address;
    if (!Gt() || !x || o != null && o.linked || !e.funder || b || !i || i <= 0n) return;
    const $ = lr(x);
    if ($ != null && $.ok && $.funder) return;
    const X = $ != null && $.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, C - 1), 30 * 6e4);
    if (!(q && q.for === x && e.now() - q.at < X)) {
      b = !0;
      try {
        q = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        q = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        b = !1;
      }
      C = q.res.ok ? 0 : C + 1;
    }
  }
  async function Et() {
    const x = o == null ? void 0 : o.address;
    if (!(!Gt() || !x || o != null && o.linked || !e.mainOf || ee) && !(M && M.for === x && (M.ok || e.now() - M.at < 6e4))) {
      ee = !0;
      try {
        M = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        M = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        ee = !1;
      }
    }
  }
  async function Ws() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (N == null ? void 0 : N.for) === x) && e.store.get(te("created", x)) !== "1")
      try {
        N = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function Fi() {
    var ze;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let $, X = !1;
    const ce = /* @__PURE__ */ new Map();
    for (const Q of J())
      try {
        const Me = await e.chain.transaction(Q.txid);
        if (!Me) {
          if (re.add(Q.txid), e.now() - Q.created > 15 * 6e4 && !ce.has(Q.address) && ce.set(Q.address, await e.chain.confirmedNonce(Q.address)), $ = ce.get(Q.address), $ !== void 0 && $ > BigInt(Q.nonce)) {
            ot({ ...Q, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((Q.status === "unknown" || Q.status === "signed") && Q.raw)
            try {
              await e.chain.broadcast(Q.raw, Q.txid), ot({ ...Q, status: "pending" });
            } catch (je) {
              Zi(je) && ot({ ...Q, status: "failed", note: je.message, raw: void 0 });
            }
          continue;
        }
        re.delete(Q.txid);
        const Ie = String(Me.tx_status);
        if (Ie === "success" && Me.canonical !== !1 && Me.is_unanchored === !1) {
          if (ot({ ...Q, status: "confirmed", confirmedAt: e.now(), actualFee: String(Me.fee_rate ?? Q.fee), raw: void 0 }), X = !0, Q.kind === "like" && (S = !0, Q.status !== "confirmed" && typeof Q.liked == "boolean"))
            try {
              (ze = e.likeConfirmed) == null || ze.call(e, Q.song, Q.liked);
            } catch {
            }
        } else Ie.startsWith("abort_") || Ie.startsWith("dropped_") ? ot({ ...Q, status: "failed", note: Ie, raw: void 0 }) : Q.status !== "pending" && ot({ ...Q, status: "pending" });
      } catch {
      }
    for (const Q of Ye() ? [x, Ze()] : [x]) {
      const Me = et(Q);
      if (Me)
        try {
          const Ie = await e.chain.transaction(Me.txid), je = String((Ie == null ? void 0 : Ie.tx_status) ?? "");
          (je === "success" && Ie.is_unanchored === !1 || je.startsWith("abort_") || je.startsWith("dropped_") || !Ie && e.now() - Me.at > 2 * 36e5) && (Pe(null, Q), je === "success" && Te(2e4), a = -1 / 0, c = null, /on its way/i.test(m) && (m = ""));
        } catch {
        }
    }
    return X;
  }
  async function nr(x = !1) {
    var $;
    try {
      const X = le();
      if ((x || !t || r !== X || e.now() - n > 3e5) && (t = await e.config(X), n = e.now(), r = X), !t.enabled || !t.here || !Gt() && (!X || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), oe && as(), e.changed();
        return;
      }
      await On(), o = await Cn(s), En() && o.state === "unlocked" && (Ns(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Cn(s)), X && t.allowed && await os(X), await Xo(x), await qs(), await Et(), await Ws(), await de(), await j(), await Fi() && await Xo(!0), await ss(), await Ri(), _ = 0;
    } catch {
      _++;
    }
    if (L() === "locked" ? Zs() : oe && as(), S) {
      S = !1;
      try {
        ($ = e.likesChanged) == null || $.call(e);
      } catch {
      }
    }
    e.changed(), Qt.length && !Qs && fr();
  }
  async function ji(x) {
    const $ = o == null ? void 0 : o.root;
    if (!$ || o != null && o.slot || !(o != null && o.address) || O("slots")) return;
    const X = Number(e.store.get(te("slot", $)));
    if (!(!Number.isSafeInteger(X) || X < 1))
      try {
        const { balance: ce } = await e.chain.account(o.address);
        if (ce >= xn + er(Ne())) return;
        await x.request("listening.openSlot", { slot: X }), o = await Cn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function is(x, $) {
    var Q;
    Pr();
    const X = !(o != null && o.address) || D(o.address), ce = o != null && o.linked ? (Q = e.nameOf) == null ? void 0 : Q.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: X ? cs() : void 0, anyPasskey: $, ...le() ? { main: le() } : {}, ...ce ? { label: ce } : {} }), o = await Cn(x), X && (D(o.address) ? await _s() : await x.request("listening.stop")), await ji(x), xt(X ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const ze = y;
    y = null, ze && e.now() - ze.at < 12e4 && setTimeout(() => void nr(!0).then(() => no(ze)), 0);
  }
  function Zs() {
    oe || d || me || Re >= 3 || !s || !(o != null && o.address) || (oe = !0, Nt = (async () => {
      try {
        await is(s, !1), Re = 0;
      } catch (x) {
        const $ = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test($) ? Oe || (me = !0, xt("Not now. Nothing was signed.")) : /did not answer/.test($) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Re++, E = $);
      } finally {
        oe = !1;
        const x = Oe;
        Oe = null, x ? await x() : await nr(!0);
      }
    })());
  }
  async function as(x) {
    oe && (Oe = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Nt), x && await x(), e.changed();
  }
  const cs = () => ({
    fee: Ne().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: Rs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function _s() {
    if (!(o != null && o.address)) return !1;
    if (V || (V = await e.tabLock(o.address)), !V)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function Yo(x, $) {
    const X = o.address, { balance: ce, nonce: ze } = $ ?? await e.chain.account(X);
    i = ce;
    const Q = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: ce.toString(),
      nonce: ze.toString(),
      fee: Ga.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (Q.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Me = x.mode === "amount" ? x.amount : x.mode === "all" ? ce - Ga : ce - Rs - Ga, Ie = ca(Q.raw);
    if (Zr(Ie.payload.recipient).value !== x.to || String(Ie.payload.amount) !== Q.amount || Me !== void 0 && Q.amount !== Me.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const je = {
      id: xd(),
      address: X,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Q.recipient,
      amount: Q.amount,
      fee: Q.fee,
      nonce: ze.toString(),
      created: e.now(),
      status: "signed",
      raw: Q.raw,
      txid: Q.txid
    };
    e.validate(je), ot(je);
    try {
      await e.chain.broadcast(Q.raw, Q.txid), ot({ ...je, status: "pending" });
    } catch (yt) {
      throw ot({ ...je, status: "unknown", note: yt.message }), yt;
    }
    return Q;
  }
  const ur = Mu, Kn = Ga;
  async function Js(x, $, X) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (O("slots") || O("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const ce = o.slot ?? 0;
    if (x === $ || ![x, $].includes(ce) || ![x, $].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const ze = o.root ?? o.address, Q = x === 0 ? ze : o.address, Me = $ === 0 ? ze : o.address, { balance: Ie, nonce: je } = await e.chain.account(Q);
    if (Ie < X + Kn + xn) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const yt = await s.request("listening.signMove", { from: x, to: $, amount: X.toString(), fee: Kn.toString(), nonce: je.toString(), balance: Ie.toString() }), v = ca(yt.raw);
    if (yt.from !== Q || yt.to !== Me || yt.amount !== X.toString() || Zr(v.payload.recipient).value !== Me || String(v.payload.amount) !== X.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const U = {
      id: xd(),
      address: Q,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Me,
      amount: yt.amount,
      fee: yt.fee,
      nonce: je.toString(),
      created: e.now(),
      status: "signed",
      raw: yt.raw,
      txid: yt.txid
    };
    e.validate(U), ot(U);
    try {
      await e.chain.broadcast(yt.raw, yt.txid), ot({ ...U, status: "pending" });
    } catch (Y) {
      throw ot({ ...U, status: "unknown", note: Y.message }), Y;
    }
    return Pe({ txid: yt.txid, amount: yt.amount, at: e.now() }, Me), Me === ze && ze !== o.address ? c = null : a = -1 / 0, yt;
  }
  let Ur = !1;
  const qo = /* @__PURE__ */ new Map(), ls = (x) => te("float", x);
  async function Ri() {
    if (Ur || (o == null ? void 0 : o.state) !== "unlocked" || !Ye() || O("move") || O("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(ls(x)) === "1") return;
    const $ = Ut();
    if (!($ != null && $.player) || $.state !== "arrived") return;
    const X = rt();
    if (X === void 0 || i === void 0) return;
    if (!ln(X)) {
      e.store.set(ls(x), "1");
      return;
    }
    if (et(Ze()) || Jo() || J().length || i < ur * 4n + xn + Kn) return;
    const ce = qo.get(x);
    if (!(ce && (ce.n >= 3 || e.now() - ce.at < 5 * 6e4))) {
      Ur = !0, qo.set(x, { n: ((ce == null ? void 0 : ce.n) ?? 0) + 1, at: e.now() });
      try {
        await Js(o.slot ?? 0, 0, ur), e.store.set(ls(x), "1");
      } catch (ze) {
        console.warn("[radio] likes float not sent yet", ze);
      } finally {
        Ur = !1;
      }
    }
  }
  async function Ms(x) {
    if (R().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (O("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const $ = await mn().catch(() => null);
    if (!$)
      throw ie = null, Je = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Je = !1, i = $.balance;
    const X = { balance: $.balance, nonce: $.nonce };
    if (x === "excess") {
      const Ie = ty($.parts) ?? Cs();
      if (!Ie) throw new Error("Choose where to send the excess first.");
      await Yo({ mode: "excess", to: Ie, linked: !1 }, X), ie = null, xt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const ce = $.steps;
    if (!ce.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!ie && ie.balance === $.balance && e.now() - ie.at <= vt && ie.steps.length === ce.length && ie.steps.every((Ie, je) => Ie.to === ce[je].to && Ie.mode === ce[je].mode && Ie.send === ce[je].send))) {
      ie = {
        at: e.now(),
        balance: $.balance,
        steps: ce,
        parts: $.parts,
        plan: { state: "ready", steps: ce.map((Ie) => ({ to: Ie.to, kind: Ie.kind, send: Ie.send.toString() })), kept: $.tooSmall, excess: ty($.parts) }
      }, xt(ce.length > 1 ? `This goes back in ${ce.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const Q = ce[0], Me = Q.to ?? Cs();
    if (!Me) throw new Error("Choose where to send the rest first.");
    if (Q.mode === "amount" && O("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await Yo({ mode: Q.mode, to: Me, linked: !1, ...Q.mode === "amount" ? { amount: Q.send } : {} }, X), ie = null, ce.length === 1 ? (P(!1), xt("Returned ✓ Paying is off.")) : xt(`Returned ✓ ${ce.length - 1} more ${ce.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function Vr() {
    if (!(o != null && o.unproven)) return;
    const x = await On();
    await x.request("listening.prove"), o = await Cn(x);
  }
  const Jt = {
    forceRefresh: () => nr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !xs(x))) {
        if (x === pe()) return nr(!0);
        e.store.set(Ae, x ?? ""), E = "", m = "", i = void 0, a = -1 / 0, c = null, await nr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => fn("Check the listening wallet…", async () => {
      const x = await On();
      if (O("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (R().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Ns(), await x.request("listening.forget"), i = void 0, o = await Cn(x), P(!1), xt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => fn("Waiting for your passkey…", async () => {
      const $ = await On(), X = !!(x != null && x.another) && !e.main() && !O("another");
      X && (o == null ? void 0 : o.state) === "unlocked" && await $.request("listening.lock"), await $.request("listening.unlock", { mode: "create", terms: cs(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...X ? { another: !0 } : {} }), o = await Cn($), o.address && e.store.set(te("created", o.address), "1"), P(!0), xt(Gt() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await _s();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      Dn = e.now() + Wo;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? Te() : De = null, e.changed();
    },
    giftSent: (x, $) => {
      !(o != null && o.address) || ae() || (Pe({ txid: x, amount: $.toString(), at: e.now() }), a = -1 / 0, G = null, Ot && (Ot = { ...Ot, at: -1 / 0 }), xt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (Pr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (O("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await On()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, $, X, ce) => {
      Pe({ txid: X, amount: ce.toString(), at: e.now() }, $), G = null, await Jt.openAlbum(x), xt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => fn("Opening…", async () => {
      if (Pr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (O("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (f || u || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Ns(), await s.request("listening.openSlot", { slot: x }), o = await Cn(s), i = void 0, a = -1 / 0, ie = null, Je = !1;
      const $ = o.root;
      $ && x > 0 && e.store.set(te("slot", $), String(x)), xt(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const $ = () => fn("Waiting for your passkey…", async () => is(await On(), x));
      return oe ? x ? O("cancel") ? (xt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : as(async () => {
        (L() === "locked" || L() === "intro") && await $();
      }) : Nt : $();
    },
    link: () => fn("Sign in your wallet…", async () => {
      Pr();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const $ = (await e.links(x)).find((X) => X.listening === o.address);
      if ($)
        await s.request("listening.link", { main: x, issued: $.issued, mainSignature: $.mainSignature });
      else {
        const X = { main: x, listening: o.address, issued: e.now() }, ce = await e.signWithMain(x, HI(X)), ze = await s.request("listening.link", { main: x, issued: X.issued, mainSignature: ce });
        await e.saveLink({ ...X, mainSignature: ce, listeningSignature: ze.listeningSignature }), Z = -1 / 0;
      }
      xt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await fn("One more passkey check…", Vr), !(o != null && o.unproven)) : !0,
    deposit: () => fn("Approve the deposit in your wallet…", async () => {
      Pr(), await Vr();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (ae()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Be()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Xo(!0);
      const $ = wd(i ?? 0n);
      if ($ <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      H = await e.deposit(x, o.address, $), H && Pe({ txid: H, amount: $.toString(), at: e.now() }), xt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => fn("Approve the top-up in your wallet…", async () => {
      Pr(), await Vr();
      const x = e.main(), $ = Ze();
      if (!x || !$) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (et($)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const X = await e.chain.balance($);
      Ye() ? c = { for: $, value: X, at: e.now() } : (i = X, a = e.now());
      const ce = wd(X);
      if (ce <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const ze = await e.deposit(x, $, ce);
      ze && Pe({ txid: ze, amount: ce.toString(), at: e.now() }, $), xt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => fn("Adding plays…", async () => {
      if (Pr(), !Ye()) throw new Error("Open the album you want to add plays to first.");
      if (!Il.includes(x)) throw new Error("Choose one of the amounts offered.");
      const $ = VI(x, Ne());
      if (f || u || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (J().length || ae()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Js(0, o.slot ?? 0, $), xt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => fn("Confirm in the listening wallet…", async () => {
      if (!Hr()) throw new Error("Connect your wallet first.");
      await _s(), await s.request("listening.approveSession", cs()), P(!0), xt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => fn("Clearing…", async () => {
      for (const x of An())
        await e.chain.transaction(x.txid) || ot({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      xt("Cleared ✓");
    }),
    switchOff: () => fn("Switching off…", async () => {
      Ns(), await (s == null ? void 0 : s.request("listening.stop")), P(!1), xt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => fn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await On();
      await x.request("listening.backup"), o = await Cn(x), xt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, $) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (O("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await On()).request("listening.signShelf", { action: x, ...$ ? { release: $ } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, $, X) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (O("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", E = "", e.changed();
      try {
        return await (await On()).request("listening.signEdition", { mode: x, content: $, terms: X });
      } finally {
        d = null, e.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      un = null, await j(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => fn("Confirm in the listening wallet…", async () => {
      var je, yt, v, U;
      const $ = Gn();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (O("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (W($)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (f || u || g || J().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await _s();
      const X = await e.awardNote($, x), { balance: ce, nonce: ze } = await e.chain.account($);
      if (ce < hl) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Me = await (await On()).request("listening.signAward", {
        cls: X.cls,
        number: X.number,
        plays: X.plays,
        record: X.record,
        signature: X.signature,
        fee: hl.toString(),
        nonce: ze.toString(),
        balance: ce.toString()
      }), Ie = ca(Me.raw);
      if (Me.hero !== $ || Me.number !== X.number || ((yt = (je = Ie.payload) == null ? void 0 : je.functionName) == null ? void 0 : yt.content) !== "claim" || ((U = (v = Ie.payload) == null ? void 0 : v.contractName) == null ? void 0 : U.content) !== uI.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Me.raw, Me.txid), e.store.set(Ts($), JSON.stringify({ txid: Me.txid, at: e.now() })), a = -1 / 0, Ot && (Ot = { ...Ot, at: -1 / 0 }), xt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => fn("Confirm in the listening wallet…", async () => {
      var yt, v, U;
      const $ = Gn(), X = se();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !$) throw new Error("Unlock your player first.");
      if ((X == null ? void 0 : X.state) !== "claimed" || X.inscription === void 0) throw new Error("There is no record to send yet.");
      if (X.holds === !1) throw new Error("This record has already been sent.");
      if (X.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (F($)) throw new Error("Your record is already on its way.");
      const ce = x.trim();
      if (!xs(ce)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (ce === $) throw new Error("That is your player itself. Enter the address to send it to.");
      if (O("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (f || u || g || J().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await _s();
      const { balance: ze, nonce: Q } = await e.chain.account($);
      if (ze < hl) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const Ie = await (await On()).request("listening.signSendRecord", { inscription: X.inscription, recipient: ce, fee: hl.toString(), nonce: Q.toString(), balance: ze.toString() }), je = ca(Ie.raw);
      if (Ie.from !== $ || Ie.recipient !== ce || Ie.inscription !== X.inscription || ((v = (yt = je.payload) == null ? void 0 : yt.functionName) == null ? void 0 : v.content) !== "transfer" || Zr((U = je.payload.functionArgs) == null ? void 0 : U[2]).value !== ce)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Ie.raw, Ie.txid), e.store.set(k($), JSON.stringify({ txid: Ie.txid, at: e.now() })), a = -1 / 0, Ot && (Ot = { ...Ot, at: -1 / 0 }), xt("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => fn("Locking…", async () => {
      Ns(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, xt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const $ = String(x ?? "").trim();
      if (!(o != null && o.address)) return xt("", "Unlock the listening wallet first.");
      if (!xs($)) return xt("", "Enter a standard mainnet address (it starts with SP).");
      if ($ === o.address) return xt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(Nr(o.address), $), xt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(Nr(o.address), ""), e.changed();
    },
    returnFunds: (x) => fn("Check the return in the listening wallet…", async () => {
      if (!Hr()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (dn()) return Ms(x);
      const $ = br();
      if (!$) throw new Error(Gt() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if ($.kind !== "linked" && O("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (R().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await Yo({ mode: x, to: $.to, linked: $.kind === "linked" }), x === "all" && P(!1), xt(x === "all" ? $.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, Qt = [], dr = 10, Wo = 30 * 6e4;
  let Qs = !1, Dn = 0;
  const Zo = (x) => e.now() < Dn && (x === "intro" || x === "locked" || x === "link" || x === "fund" && Ce()), Jo = () => f || !!d || u || g, Ns = () => {
    Qt.length && (Qt.length = 0, e.changed());
  };
  async function eo(x) {
    if (!Qt.some(($) => $.id === x.id) && !$e().some(($) => $.id === x.id) && (Qt.push({ ...x, at: e.now() }), Qt.length > dr && Qt.shift()), Jo() || R().length) {
      const $ = Qt.length;
      m = `Queued ${$ === 1 ? "this song" : $ + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await fr();
  }
  async function fr() {
    if (!Qs) {
      Qs = !0;
      try {
        for (; Qt.length; ) {
          for (; Qt.length && e.now() - Qt[0].at > Wo; ) Qt.shift();
          if (!Qt.length || Jo() || await to(Qt[0]) === "wait") return;
          Qt.shift();
        }
      } finally {
        Qs = !1, e.changed();
      }
    }
  }
  async function to(x) {
    var $;
    f = !0;
    try {
      await nr();
      const X = L();
      if (X === "loading" || Zo(X)) return "wait";
      if (X !== "ready" || !D() || !(o != null && o.session) || o.session.playsLeft < 1 || !V) return "done";
      if (R().length) return "wait";
      T || (await e.chain.verify(), T = !0);
      const ce = o.address, { balance: ze, nonce: Q } = await e.chain.account(ce);
      i = ze, a = e.now();
      const Me = await e.chain.owner(md, x.song);
      if (Me === ce || Me === le()) return "done";
      const Ie = await s.request("listening.signPlay", {
        core: md,
        song: x.song,
        receipt: x.id,
        fee: Ne().toString(),
        nonce: Q.toString(),
        balance: ze.toString()
      }), je = {
        id: x.id,
        address: ce,
        kind: "play",
        core: md,
        song: x.song,
        recipient: Me,
        amount: "50",
        fee: Ne().toString(),
        nonce: Q.toString(),
        created: e.now(),
        status: "signed",
        raw: Ie.raw,
        txid: Ie.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(je), ot(je);
      const yt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(Ie.raw, Ie.txid), ot({ ...je, status: "pending" }), m = `♪ Paid ${yt}`, E = "";
      } catch (v) {
        ot({ ...je, status: Zi(v) ? "failed" : "unknown", note: v.message, ...Zi(v) ? { raw: void 0 } : {} }), E = v.message;
      }
      return o = await Cn(s), "done";
    } catch (X) {
      const ce = X instanceof Error ? X.message : "payment unavailable";
      return ($ = Ut()) != null && $.player ? (m = "Payment is taking a moment: " + ce, "wait") : (m = "This song played free: " + ce, "done");
    } finally {
      f = !1, e.changed();
    }
  }
  function Qo(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(L()) || O("like") ? !1 : (no(x), !0);
  }
  async function no(x) {
    const $ = x.title ? `“${x.title}”` : `song #${x.song}`, X = (ke) => {
      var en;
      E = ke, m = "";
      try {
        (en = e.likeFailed) == null || en.call(e, x.song);
      } catch {
      }
      e.changed();
    }, ce = Ye(), ze = L(), Q = le(), Me = ce && (ze === "fund" || ze === "over") ? "ready" : ze, Ie = Gt() ? Ze() : Q;
    if (Me === "locked") {
      y = { ...x, at: e.now() }, xt(`Unlock to like ${$}. It sends straight after.`);
      return;
    }
    if (Me === "wrong-wallet") return X(Di());
    if (Me === "link") return X("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Gt() && O("standalone")) return X("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Me === "fund") return X("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Me === "over") return X("Return the excess first: the listening wallet holds more than 1 STX.");
    if (ce) {
      await ss(!0);
      const ke = rt();
      if (ln(ke))
        return e.changed(), X(nu);
    }
    if (Me !== "ready" || !Ie) return X("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return X("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!V) return X("Pay-per-play is running in another tab. Like from that tab.");
    const je = $e(Ze()).find((ke) => ke.kind === "like" && ke.song === x.song);
    if (je && Ka.includes(je.status))
      return X(`Your last like for ${$} is still on its way. It can change again once it confirms.`);
    if (u) return X("One like at a time: your last one is still being sent.");
    if ((je == null ? void 0 : je.status) === "confirmed" && e.now() - (je.confirmedAt ?? 0) < KI)
      return X(`Your like for ${$} has only just confirmed. Try again in a moment.`);
    let yt;
    g = !0;
    try {
      yt = e.likeState ? (await e.likeState(Ie, x.song)).by : x.likedBy ?? [];
    } catch {
      yt = x.likedBy;
    } finally {
      g = !1;
    }
    if (!yt) return X(`Could not check ${$} right now. Try the heart again.`);
    const v = Ze(), Y = ((je == null ? void 0 : je.status) === "confirmed" && typeof je.liked == "boolean" && e.now() - (je.confirmedAt ?? je.created) < 5 * 6e4 ? je.liked : void 0) ?? yt.includes(v);
    if (!Y && yt.some((ke) => ke !== v)) return X(Gt() ? `${$} was liked from another wallet of yours. Unlike it there.` : `${$} was liked from your main wallet${yt.includes(Q) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await us({ song: x.song, liked: !Y, title: x.title, artist: x.artist });
  }
  async function us(x) {
    var ce, ze, Q;
    if (u) {
      xt("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const $ = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, X = e.wait ?? ((Me) => new Promise((Ie) => setTimeout(Ie, Me)));
    try {
      xt(`${x.liked ? "Liking" : "Unliking"} ${$}…`);
      const Me = e.now() + 12e4;
      for (; f || (Ye() ? $e(Ze()).some((Y) => Ka.includes(Y.status)) : R().length); ) {
        if (e.now() > Me) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await X(5e3), await nr(!0);
      }
      if (!Ye() && L() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const Ie = Ze(), { balance: je, nonce: yt } = await e.chain.account(Ie);
      if (Ye() ? c = { for: Ie, value: je, at: e.now() } : (i = je, a = e.now()), ln(je)) throw new Error(nu);
      const v = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: jt().toString(),
        nonce: yt.toString(),
        balance: je.toString()
      }), U = {
        id: xd(),
        address: Ie,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: jt().toString(),
        nonce: yt.toString(),
        created: e.now(),
        status: "signed",
        raw: v.raw,
        txid: v.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(U), ot(U);
      try {
        await e.chain.broadcast(v.raw, v.txid), ot({ ...U, status: "pending" }), m = `${x.liked ? "♥ Liked" : "Unliked"} ${$}`, E = "";
        try {
          (ce = e.likeSent) == null || ce.call(e, x.song, x.liked);
        } catch {
        }
      } catch (Y) {
        if (ot({ ...U, status: Zi(Y) ? "failed" : "unknown", note: Y.message, ...Zi(Y) ? { raw: void 0 } : {} }), E = Y.message, Zi(Y)) try {
          (ze = e.likeFailed) == null || ze.call(e, x.song);
        } catch {
        }
      }
      o = await Cn(s);
    } catch (Me) {
      E = "Like not sent: " + (Me instanceof Error ? Me.message : "the listening wallet is unavailable");
      try {
        (Q = e.likeFailed) == null || Q.call(e, x.song);
      } catch {
      }
    } finally {
      u = !1, e.changed(), fr();
    }
  }
  return { snapshot: We, refresh: nr, onListened: eo, heart: Qo, toggleLike: no, ...Jt };
}
const M1 = ["Connect", "Passkey", "Link & fund", "Listen"], N1 = ["Passkey", "Add 1 STX", "Listen"], Rf = (e) => e ? N1 : M1;
function YI(e) {
  if (e.solo) return qI(e);
  const t = M1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function qI(e) {
  const t = N1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function WI(e, t) {
  return !t || t.at >= Rf(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const ZI = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function JI(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !ZI(r.id)));
}
const QI = {}, eL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, tL = (e) => {
  const t = QI;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, nL = (e) => `/hiro/${e}`, rL = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, sL = (e) => {
  const t = tL(e);
  if (t)
    return [rL(t)];
  const n = eL[e];
  return typeof window < "u" ? [`${window.location.origin}${nL(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, oL = {}, ny = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, iL = "xtrata.log.enabled", aL = "xtrata.log.level", cL = "xtrata.log.tags", lL = "xtrata.log.dedupe", pl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, uL = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, dL = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, fL = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, hL = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, pL = () => {
  const e = oL ?? {}, t = pl(iL) ?? e.VITE_LOG_ENABLED, n = pl(aL) ?? e.VITE_LOG_LEVEL, r = pl(cL) ?? e.VITE_LOG_TAGS, s = pl(lL) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: uL(t),
    level: dL(n) ?? "warn",
    tags: hL(r),
    dedupe: fL(s)
  };
}, gL = (e, t, n) => !e.enabled || ny[n] < ny[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), yL = (e, t, n, r) => {
  const s = pL();
  if (!gL(s, t, e) || mL(s.dedupe))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, wL = /* @__PURE__ */ new Set();
let ry = null;
const mL = (e, t, n, r, s) => (ry !== e && (wL.clear(), ry = e), !1), bL = (e, t, n) => yL("debug", e, t, n), xL = {}, SL = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, vL = (e) => {
  const t = xL, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : SL[e];
}, AL = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, kL = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return AL.test(n) ? n : null;
}, EL = (e) => e.replace(/\/+$/, ""), $L = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), sy = (e) => {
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
}, Ji = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, IL = (e) => {
  var c, d;
  let t;
  try {
    t = Zr(l$(e));
  } catch {
    return null;
  }
  const n = Ji(t);
  if (!n || n.success === !1)
    return null;
  const r = Ji(n.value), s = Ji(r == null ? void 0 : r.value), o = Ji(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = sy((c = Ji(o.name)) == null ? void 0 : c.value), a = sy((d = Ji(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : kL(`${i}.${a}`);
}, LL = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${EL(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [u1(Xb(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : IL(o.result);
}, CL = async (e) => {
  const t = e.address.trim();
  if (!da(t))
    return null;
  const n = vL(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of sL(e.network))
    try {
      return await LL({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return bL("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: $L(r)
  }), null;
};
function TL(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (a, c) => {
    c.pending = !0, c.failedAt = void 0, Promise.resolve().then(() => e(a)).then((d) => {
      c.pending = !1, d && (c.name = d, t());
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
const oy = Object.freeze({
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
}), iy = Object.freeze({ 139: "melophonic" });
function ay(e, t = "") {
  const n = String(e);
  return Object.hasOwn(oy, n) ? oy[n] : Object.hasOwn(iy, n) ? iy[n] : t;
}
const cy = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function ly(e, t = "") {
  return Object.hasOwn(cy, String(e)) ? cy[String(e)] : t;
}
const H1 = 10000n, ep = 1000000n, ru = 3000n, BL = (e, t) => `${e}#gift=${t}`, _L = 100, Xa = (e, t = rs) => e <= xn ? 0 : Number((e - xn) / er(t)), uy = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), tp = "xtrata.xyz/radio/gifts", Qa = _L, ML = "Create a prefunded Xtrata radio gift batch", NL = (e) => ({
  domain: Mr({ name: Tt(tp), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({
    purpose: Tt(ML),
    creator: Tt(e.creator),
    count: Un(e.count),
    amount: Un(BigInt(e.amount)),
    label: Tt(e.label),
    issued: Un(e.issued),
    ...e.player ? { player: Tt(e.player) } : {}
  })
}), P1 = (e, t, n = rs) => xn + BigInt(e) * er(n) + (t ? Mu : 0n), HL = (e, t = rs) => Number((ep - xn - (e ? Mu : 0n)) / er(t)), U1 = (e, t) => BigInt(e) * (t + ru);
function PL(e, t, n, r = rs) {
  const s = n ? Mu : 0n, o = t > xn + s ? t - xn - s : 0n, i = Number(o / er(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Ql,
    fees: BigInt(i) * r,
    reserve: xn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: ru,
    perCopy: t + ru,
    total: U1(e, t)
  };
}
const UL = (e) => e >= H1 && e <= ep, OL = 90, dy = [30, 90], DL = "Extend my prefunded Xtrata radio gift batches; no spending permission", FL = (e) => ({
  domain: Mr({ name: Tt(tp), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({ purpose: Tt(DL), creator: Tt(e.creator), batch: Tt(e.batch), days: Un(e.days), issued: Un(e.issued) })
}), fy = 40, jL = "Create an Xtrata radio gift player", zf = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), RL = /^[^\u0000-\u001f\u007f<>]+$/u;
function hy(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && RL.test(e) : !n;
}
function O1(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!hy(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!hy(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > fy) throw new Error(`A player holds 1 to ${fy} songs.`);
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
const D1 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return C1(B1(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, zL = (e) => ({
  domain: Mr({ name: Tt(tp), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({
    purpose: Tt(jL),
    admin: Tt(e.admin),
    player: Tt(e.hash),
    issued: Un(e.issued)
  })
}), es = (e) => e.tracks.filter((t) => !t.hidden), VL = (e) => e.tracks.find((t) => t.hidden) ?? null, Sd = [300, 500, 1e3], cc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], gl = (e) => typeof e == "string" && cc.some((t) => t.id === e), ui = (e) => cc.find((t) => t.id === e), GL = (e) => cc.find((t) => e >= t.min) ?? cc[cc.length - 1];
function KL(e, t = rs) {
  return GL(e <= xn ? 0 : Number((e - xn) / er(t)));
}
const F1 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], XL = "1000 Players";
function np(e = Qa) {
  const t = [];
  for (const n of F1) {
    const r = P1(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${XL} ${String(i).padStart(2, "0")}`, amount: r, deposit: U1(o, r) });
    }
  }
  return t;
}
const rp = (e = np()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: F1.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), YL = 23 * 36e5, py = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function qL(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < YL ? "unpaid" : "todo";
}
function WL(e, t, n) {
  var a;
  const r = t.filter((c) => c.label === e.label && c.player === null && c.count === e.count && c.amount === e.amount.toString() && c.codes.length === e.count).map((c) => ({ b: c, state: qL(c, n) })).filter((c) => c.state !== "todo").sort((c, d) => py(d.state) - py(c.state) || d.b.at - c.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function gy(e, t, n = np()) {
  var d;
  const r = n.map((f) => WL(f, e, t)), s = [];
  for (const f of r)
    f.extras && s.push(`Batch ${f.step.n} was made more than once. The extra ${f.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${f.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), f.state === "touched" && s.push(`Batch ${f.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((f) => f.state === "live"), i = o ? r.flatMap((f) => f.batch.codes) : [], a = rp(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const c = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((f) => f.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((f) => f.state === "live").length, ready: c, codes: c ? i : [], problems: s };
}
function ZL(e, t = np()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = rp(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const f = (u = n.tiers) == null ? void 0 : u.find((g) => g.plays === d.plays);
    return { ...d, got: (f == null ? void 0 : f.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${ui(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((f) => f.plays === d.plays)), c = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return c ? { ok: c, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: c, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, f) => d + f.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const yy = 1800, vd = /* @__PURE__ */ new Map();
async function j1(e) {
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
function JL(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = vd.get(e), c = !!a && a.until > Date.now();
    o.textContent = c ? a.label : t, o.classList.toggle("is-done", c && a.ok), o.classList.toggle("is-failed", c && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      vd.set(e, { ...a, until: Date.now() + yy });
      for (const c of document.querySelectorAll("button[data-feedback]"))
        c.dataset.feedback === e && (c.textContent = a.label, c.classList.remove("is-done", "is-failed", "is-pop"), c.offsetWidth, c.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        vd.delete(e), s();
      }, yy + 50);
    }
  }, o;
}
const Ir = (e, t, n, r, s) => JL(e, t, async () => await j1(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function sp() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const ei = "xtrata.radio.gift.incoming.v1", wy = (e) => "xtrata.radio.gift.mine.v1:" + e, my = (e) => "xtrata.radio.gift.batches.v1:" + e, be = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, hn = (e, t, n = "") => {
  const r = be("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ya = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, gr = (e) => Yr(e).replace(/\.?0+$/, "");
function QL(e) {
  let t = null;
  const n = (k) => [5e3, 1e4, 2e4, 3e4][k] ?? 6e4, r = (() => {
    try {
      const k = new URL(location.href), F = new URLSearchParams(k.hash.slice(1)).get("gift") ?? k.searchParams.get("gift");
      return F !== null && (k.searchParams.delete("gift"), history.replaceState(null, "", k.pathname + (k.search || ""))), uy(F) ? F : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const k = JSON.parse(e.store.get(ei) || "null");
      return uy(k == null ? void 0 : k.code) ? k.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(ei, JSON.stringify({ code: o, at: e.now() }));
    let k = 0;
    const F = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (W) => {
      const j = await W.json().catch(() => ({}));
      if (W.status === 404) {
        e.store.set(ei, null), t = { ...t, error: (j == null ? void 0 : j.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!W.ok) throw new Error("busy");
      const se = j;
      t = { ...t, view: se, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(se.status) && e.store.set(ei, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void F(), n(k++)));
    });
    F();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const k = t == null ? void 0 : t.view;
    return !(k != null && k.player) || !i() ? null : { player: k.player, from: u(k), plays: Xa(BigInt(k.amount)) };
  }, c = () => {
    const k = t == null ? void 0 : t.view;
    return !k || k.player || !i() ? null : { plays: Xa(BigInt(k.amount)), from: k.from ? e.who(k.from) : null };
  }, d = () => {
    const k = t == null ? void 0 : t.code;
    if (!k) return [];
    const F = `${location.origin}${location.pathname}#gift=${k}`;
    return [Ir("gift-pass-on", "Copy the link to pass on", () => F, "primary", e.changed)];
  }, f = () => {
    t = null, e.store.set(ei, null), e.changed();
  }, u = (k) => k.from ? e.who(k.from) : k.label ? `Xtrata Radio · ${k.label}` : "Xtrata Radio";
  let g = {};
  const y = (k) => {
    if (g.box) return g.box;
    const F = be("div", "", "ppp-gift-check");
    g.box = F;
    const W = () => {
      const j = window.turnstile;
      !j || g.rendered || (g.rendered = !0, j.render(F, { sitekey: k, callback: (se) => {
        g.token = se, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) W();
    else {
      const j = document.createElement("script");
      j.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", j.async = !0, j.onload = W, document.head.append(j);
    }
    return F;
  }, S = (k) => {
    queueMicrotask(() => void k());
  };
  let m;
  async function E(k) {
    var j, se, de, Fe, _e, qe, Bt, gt, kt;
    if (!t || t.claiming || !k.listening) return;
    const F = !!((j = t.view) != null && j.player);
    if (F && !k.root) return;
    t.claiming = !0, t.error = void 0, (se = e.claiming) == null || se.call(e, !0), e.changed();
    const W = async (St) => {
      const vt = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...St })
      });
      return { res: vt, r: await vt.json().catch(() => ({})) };
    };
    try {
      let St = 0, vt = k.listening, dn;
      if (F) {
        const L = Number((de = await e.json("/radio/gift/slots?root=" + encodeURIComponent(k.root))) == null ? void 0 : de.next);
        if (!Number.isSafeInteger(L) || L < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        St = L;
        for (let We = 0; ; We++) {
          const Zt = await e.album.bind(St);
          if (vt = Zt.address, dn = await W({ wallet: vt, binding: Zt }), dn.res.status === 409 && /just taken/.test(((Fe = dn.r) == null ? void 0 : Fe.error) || "") && We < 5) {
            St += 1;
            continue;
          }
          break;
        }
      } else dn = await W({ wallet: vt });
      const { res: mn, r: Yt } = dn;
      if (mn.status === 503 && /sending another gift/.test((Yt == null ? void 0 : Yt.error) || "")) {
        t.waiting = !0, (_e = e.claiming) == null || _e.call(e, !0), clearTimeout(m), m = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!mn.ok) {
        const L = String((Yt == null ? void 0 : Yt.error) || "");
        if (mn.status === 404 || mn.status === 410 || mn.status === 409 && /already had a gift|brand-new|already have this album/.test(L))
          throw e.store.set(ei, null), new Error(L || "This gift cannot be opened.");
        if (mn.status === 429 || mn.status === 403 || mn.status === 400 && !/wallet number/i.test(L)) throw new Error(L || `Could not open the gift (${mn.status}).`);
        const Zt = /topping up/.test(L) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(L) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(L) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Zt), { retry: !0, slow: /topping up|not paid for yet/.test(L) });
      }
      t.done = !0, e.store.set(ei, null), F ? await e.album.arrived(St, vt, Yt.txid, BigInt(Yt.amount)) : e.giftSent(Yt.txid, BigInt(Yt.amount));
    } catch (St) {
      const vt = St, dn = vt.name === "TypeError" || vt.name === "AbortError" || vt.name === "TimeoutError" || /wallet number/i.test(vt.message);
      if (vt.retry || dn) {
        const mn = t.tries ?? 0;
        t.tries = mn + 1, t.retry = { text: vt.retry ? vt.message : "Still sending your gift… the network is slow, trying again." }, (qe = e.claiming) == null || qe.call(e, !0), clearTimeout(m), m = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, vt.slow ? 6e4 : n(mn));
      } else
        t.error = vt.message, (Bt = e.claiming) == null || Bt.call(e, !1);
      g.token = void 0;
      try {
        (kt = (gt = window.turnstile) == null ? void 0 : gt.reset) == null || kt.call(gt, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let _ = null;
  function H(k) {
    if (!k.listening || !k.depositPending || k.step !== "fund")
      return _ = null, [];
    if (!_ || _.wallet !== k.listening || e.now() - _.at > 3e4) {
      const W = k.listening;
      _ = { ...(_ == null ? void 0 : _.wallet) === W ? _ : {}, wallet: W, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(W)).then((j) => {
        var se, de;
        (_ == null ? void 0 : _.wallet) === W && (_.state = (se = j == null ? void 0 : j.gift) == null ? void 0 : se.state, _.problem = ((de = j == null ? void 0 : j.gift) == null ? void 0 : de.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(_.state === "sending" && _.problem)) return [];
    const F = be("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return F.title = `Network reply: ${_.problem}`, [F];
  }
  function A(k, F, W = !1) {
    var qe, Bt;
    const j = F.player, se = BigInt(F.amount), de = W ? [] : [be("p", `🎁 ${u(F)} sent you “${j.title}”${j.subtitle ? ` by ${j.subtitle}` : ""}: ${es(j).length} ${es(j).length === 1 ? "song" : "songs"} and ${Xa(se).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!k.root && ["fund", "ready", "over", "link"].includes(k.step))) {
      if (W) return de;
      if (de.push(be("p", k.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : k.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), k.step === "intro") {
        const gt = document.createElement("details");
        gt.className = "ppp-how";
        const kt = document.createElement("summary");
        kt.textContent = "How does this work?", gt.append(kt, be("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), de.push(gt);
      }
      return de;
    }
    if (k.walletCannotAlbums)
      return de.push(be("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), de;
    const _e = (Bt = (qe = k.gate) == null ? void 0 : qe.gifts) == null ? void 0 : Bt.turnstileSiteKey;
    return _e && !g.token ? de.push(be("p", "One quick check and it is yours:", "ppp-mute"), y(_e)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => E(k)), de.push(...I(k, "Sending your album…")), de;
  }
  function I(k, F) {
    const W = [];
    return t.claiming || t.waiting ? W.push(be("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : F, "ppp-cyan")) : t.retry && W.push(be("p", t.retry.text, "ppp-warn"), hn("Try now", () => {
      clearTimeout(m), t.retry = void 0, E(k);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? W.push(be("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), hn("Forget this gift link here", f, "quiet")) : t.error && W.push(be("p", t.error, "ppp-bad"), hn("Try again", () => {
      t.error = void 0, E(k);
    })), W;
  }
  const B = (k) => {
    var F;
    return !!t && !t.done && !t.error && i() && !!k.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !k.linked && !k.creditedTo && (k.createdHere || k.brandNew || !!((F = t.view) != null && F.player)) && (k.balance ?? 0n) === 0n && !k.entries.length);
  };
  function K(k, F = {}) {
    var vt, dn, mn, Yt;
    const W = H(k);
    if (!t || ["off", "elsewhere"].includes(k.step)) return W;
    const j = t.view;
    if (t.error && !j) return [be("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!j) return [be("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return W;
    if (j.status === "claimed" || j.status === "claiming") return [be("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(j.status)) return [be("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (j.status === "pending-deposit") return [be("p", `🎁 ${u(j)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (j.player) return [...A(k, j, !!F.bare), ...W];
    const se = !!k.listening && (!(k.createdHere || k.brandNew) || !!k.linked || !!k.creditedTo || (k.balance ?? 0n) > 0n || k.entries.length > 0), de = se ? ((vt = e.claimNew) == null ? void 0 : vt.call(e, k)) ?? null : null, Fe = de ? ((dn = e.replaceOld) == null ? void 0 : dn.call(e, k)) ?? null : null;
    if (de && Fe)
      return [
        be("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        hn("Replace my old player", Fe, "primary"),
        hn("Keep both players", de, "quiet"),
        hn("Not now", f, "quiet")
      ];
    if (de)
      return [
        be("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        hn("Claim it as a new player", de, "primary"),
        hn("Not now", f, "quiet")
      ];
    if (se)
      return [be("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), hn("Forget this gift link here", f, "quiet")];
    const _e = BigInt(j.amount), qe = Xa(_e).toLocaleString(), Bt = be(
      "p",
      `🎁 ${u(j)} sent you ${gr(_e)} STX of on-chain music: about ${qe} paid plays.`,
      "ppp-gift"
    ), gt = F.bare ? [] : [Bt], kt = !!k.listening && (k.createdHere || k.brandNew) && !k.linked && !k.creditedTo && k.step === "fund" && (k.balance ?? 1n) === 0n && !k.depositPending && !k.entries.length, St = (Yt = (mn = k.gate) == null ? void 0 : mn.gifts) == null ? void 0 : Yt.turnstileSiteKey;
    return kt ? (St && !g.token ? gt.push(be("p", "One quick check and it is yours:", "ppp-mute"), y(St)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => E(k)), gt.push(...I(k, "Sending your gift…"))) : k.step === "intro" ? F.bare || gt.push(be("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : k.listening && k.linked ? gt.push(be("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), hn("Forget this gift link here", f, "quiet")) : k.listening && (k.balance ?? 0n) > 0n && gt.push(be("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), hn("Forget this gift link here", f, "quiet")), gt;
  }
  async function Z(k, F, W) {
    var j;
    try {
      const se = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(k));
      if ((j = se == null ? void 0 : se.gift) != null && j.returnTo) return { ok: !0, funder: se.gift.returnTo, txId: se.gift.txid ?? void 0, amount: se.gift.amount, distinct: 1 };
    } catch {
      if (W) return { ok: !1 };
    }
    return F();
  }
  const re = be("div", "", "ppp-gift-fold");
  let q = 250000n, b = "", C = "";
  const M = (k) => {
    try {
      const F = JSON.parse(e.store.get(wy(k)) || "[]");
      return Array.isArray(F) ? F : [];
    } catch {
      return [];
    }
  }, N = (k, F) => e.store.set(wy(k), JSON.stringify(F.slice(0, 50)));
  async function ee(k) {
    const F = M(k);
    for (const W of F)
      if (!(W.view && ["claimed", "refunded", "expired"].includes(W.view.status)))
        try {
          W.view = !W.view || W.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: W.id, ...W.txid ? { txid: W.txid } : {} }) }) : await e.json("/radio/gift?id=" + W.id), W.error = void 0;
        } catch (j) {
          W.error = j.message;
        }
    N(k, F), e.changed();
  }
  async function G(k) {
    if (b) return;
    b = "Starting your gift…", C = "", e.changed();
    let F = null;
    try {
      F = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: k, amount: q.toString() }) });
      const W = M(k);
      W.unshift({ id: F.id, code: F.code, amount: q.toString(), at: e.now() }), N(k, W), b = "Approve the gift in your wallet…", e.changed();
      const j = await e.pay(k, F.depositTo, BigInt(F.deposit), F.memo), se = M(k), de = se.find((Fe) => Fe.id === F.id);
      de && (de.txid = j, de.view = { status: "pending-deposit", amount: q.toString(), source: "friend", from: k, label: "", expires: 0 }), N(k, se), C = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", ee(k);
    } catch (W) {
      C = W.message || "Not sent.";
    } finally {
      b = "", e.changed();
    }
  }
  const ge = (k) => "xtrata.radio.gift.players.v1:" + k, ie = (k) => {
    try {
      const F = JSON.parse(e.store.get(ge(k)) || "[]");
      return Array.isArray(F) ? F.filter((W) => W && /^[0-9a-f]{16}$/.test(W.id)) : [];
    } catch {
      return [];
    }
  };
  async function Je(k, F) {
    var W;
    if (!b) {
      b = "Checking the player…", C = "", e.changed();
      try {
        const j = F.tracks.split(/[\s,]+/).filter(Boolean).map((gt) => Number(gt.replace(/^#/, ""))), se = (F.explicit ?? "").split(/[\s,]+/).map((gt) => gt.replace(/^#/, "")).filter(Boolean).map(Number), de = O1({ title: F.title.trim(), subtitle: F.subtitle.trim(), tracks: j, cover: (W = F.cover) != null && W.trim() ? Number(F.cover.trim().replace(/^#/, "")) : null, ...se.length ? { explicit: se } : {} });
        b = "Sign in your wallet…", e.changed();
        const Fe = { admin: k, hash: D1(de), issued: e.now() }, _e = await e.sign(k, zL(Fe));
        b = "Making the player…", e.changed();
        const qe = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: de, request: Fe, signature: _e }) }), Bt = ie(k).filter((gt) => gt.id !== qe.id);
        Bt.unshift({ id: qe.id, title: qe.title, tracks: qe.tracks }), e.store.set(ge(k), JSON.stringify(Bt.slice(0, 30))), C = `${qe.existing ? "That player already exists" : "Player made"} ✓ “${qe.title}” · ${qe.tracks} songs. Pick it below for a batch.`;
      } catch (j) {
        C = j.message || "Not made.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const T = (k, F) => BL(k || location.origin + "/radio.html", F), V = (k) => {
    try {
      const F = JSON.parse(e.store.get(my(k)) || "[]");
      return Array.isArray(F) ? F.filter((W) => W && /^[0-9a-f]{16}$/.test(W.id) && Array.isArray(W.codes)) : [];
    } catch {
      return [];
    }
  }, oe = (k, F) => e.store.set(my(k), JSON.stringify([...F.filter((W) => W.codes.length), ...F.filter((W) => !W.codes.length)].slice(0, 80))), me = (k) => !!k.view && k.view.status === "live" && k.view.copies.waiting + k.view.copies.claiming + k.view.copies.refunding === 0, Re = (k, F) => e.json(k, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(F) });
  let Oe = 0;
  async function Nt(k) {
    const F = V(k);
    for (const j of F)
      if (!me(j))
        try {
          j.view = !j.view || j.view.status === "pending-deposit" ? await Re("/radio/gift/batch/confirm", { id: j.id, ...j.txid ? { txid: j.txid } : {} }) : await e.json("/radio/gift/batch?id=" + j.id), j.error = void 0;
        } catch (se) {
          j.error = se.message;
        }
    try {
      const j = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(k));
      for (const se of (j == null ? void 0 : j.batches) ?? []) {
        const de = F.find((Fe) => Fe.id === se.id);
        if (de) {
          de.error || (de.view = se);
          continue;
        }
        F.push({ id: se.id, codes: [], count: se.count, amount: se.amount, label: se.label, player: se.player, depositTo: "", deposit: se.deposit, memo: se.memo, at: 0, view: se });
      }
    } catch {
    }
    const W = /* @__PURE__ */ new Map();
    for (const j of V(k)) (!W.has(j.id) || j.codes.length > W.get(j.id).codes.length) && W.set(j.id, j);
    for (const j of F) {
      const se = W.get(j.id);
      se ? W.set(j.id, { ...se, view: j.view ?? se.view, error: j.error, txid: se.txid ?? j.txid, codes: se.codes.length >= j.codes.length ? se.codes : j.codes, depositTo: se.depositTo || j.depositTo }) : W.set(j.id, j);
    }
    oe(k, [...W.values()]), e.changed();
  }
  async function Ne(k, F) {
    const W = V(k).find((j) => j.id === F);
    if (!(!W || !W.depositTo || b)) {
      b = "Approve the payment in your wallet…", C = "", e.changed();
      try {
        const j = await e.pay(k, W.depositTo, BigInt(W.deposit), W.memo), se = V(k), de = se.find((Fe) => Fe.id === F);
        de && (de.txid = j), oe(k, se), C = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", Nt(k);
      } catch (j) {
        C = `${/cancel/i.test(j.message) ? "Payment cancelled." : j.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", e.changed();
      }
    }
  }
  async function O(k, F, W, j) {
    if (b) return;
    if (!F.ok) {
      C = F.reason, e.changed();
      return;
    }
    b = "Sign in your wallet…", C = "", e.changed();
    let se = null;
    try {
      const de = { creator: k, count: F.count, amount: F.amount.toString(), label: W, issued: e.now(), ...j ? { player: j } : {} }, Fe = await e.sign(k, NL(de));
      b = "Making your links…", e.changed(), se = await Re("/radio/gift/batch", { request: de, signature: Fe });
      const _e = V(k);
      _e.unshift({ id: se.id, codes: se.codes, count: F.count, amount: se.amount, label: W, player: j ?? null, depositTo: se.depositTo, deposit: se.deposit, memo: se.memo, at: e.now() }), oe(k, _e);
    } catch (de) {
      C = de.message || "Not made.", b = "", e.changed();
      return;
    }
    b = "", e.changed(), await Ne(k, se.id);
  }
  async function te(k, F, W) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", C = "", e.changed();
      try {
        const j = { creator: k, batch: F, days: W, issued: e.now() }, se = await e.sign(k, FL(j));
        b = "Extending…", e.changed();
        const de = await Re("/radio/gift/batch/extend", { request: j, signature: se }), Fe = V(k);
        for (const _e of (de == null ? void 0 : de.batches) ?? []) {
          const qe = Fe.find((Bt) => Bt.id === _e.id);
          qe && (qe.view = _e, qe.error = void 0);
        }
        oe(k, Fe), C = de != null && de.extended ? `Extended ✓ ${de.extended === 1 ? "That batch has" : `${de.extended} batches have`} ${W} more days.` : "There was nothing live to extend.";
      } catch (j) {
        C = /cancel/i.test(j.message || "") ? "Cancelled. Nothing changed." : j.message || "Not extended.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const Ae = (k) => Math.max(0, Math.ceil((k - e.now()) / 864e5));
  function pe(k, F) {
    const W = F.filter((de) => {
      var Fe;
      return ((Fe = de.view) == null ? void 0 : Fe.status) === "live" && de.view.copies.waiting > 0;
    });
    if (!W.length) return null;
    const j = Math.min(...W.map((de) => de.view.expires)), se = be("p", "", "ppp-batch-extend");
    se.append(be("span", `${W.length} live ${W.length === 1 ? "batch" : "batches"} · the first runs out in ${Ae(j)} days. Extend ${W.length === 1 ? "it" : "them all"}: `));
    for (const de of dy) {
      const Fe = hn(`+${de} days`, () => void te(k, "all", de), "tiny");
      Fe.disabled = !!b, se.append(Fe);
    }
    return se;
  }
  const le = () => $e(!!Ye.value, rt.value, jt.value);
  function $e(k, F, W) {
    const j = F === "max" ? HL(k) : Number(F), se = P1(j, k), de = Number(W);
    return !Number.isInteger(de) || de < 1 || de > Qa ? { ok: !1, reason: `Make 1 to ${Qa} copies at a time.`, album: k, plays: j, amount: se, count: de } : UL(se) ? { ok: !0, reason: "", album: k, plays: j, amount: se, count: de, bill: PL(de, se, k) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: k, plays: j, amount: se, count: de };
  }
  const ot = () => {
    var k;
    return ((k = e.batchDays) == null ? void 0 : k.call(e)) ?? OL;
  }, D = (k = le()) => {
    if (!k.ok) return k.reason;
    const F = k.bill;
    return `Each copy: ${k.plays.toLocaleString()} paid plays (${gr(F.holders)} to song holders, ${gr(F.fees)} network fees)${k.album ? `, ${gr(F.float)} for the album’s likes` : ""}, ${gr(F.reserve)} kept so a listener can return what is left, + ${gr(F.sendFee)} to send it = ${gr(F.perCopy)} STX. ${k.count} copies = ${gr(F.total)} STX, paid now in one payment. Copies nobody claims within ${ot()} days come back to you, and you can extend that at any time.`;
  }, P = (k, F) => F.codes.map((W) => T(k, W)), R = be("input");
  R.type = "range", R.min = String(H1), R.max = String(ep), R.step = "10000", R.value = String(q), R.setAttribute("aria-label", "Gift amount");
  const J = be("p", "", "ppp-gift-amount"), ae = hn("", () => {
    const k = e.main();
    k && G(k);
  }, "primary"), et = () => {
    J.textContent = Pe(), ae.textContent = `Gift ${gr(q)} STX`;
  };
  R.oninput = () => {
    q = BigInt(R.value), et();
  };
  const Pe = () => `${gr(q)} STX · about ${Xa(q).toLocaleString()} paid plays · you pay ${gr(q + ru)} STX with the network fee`;
  et();
  const De = be("input");
  De.maxLength = 60, De.placeholder = "Title, e.g. Proof of Sound", De.setAttribute("aria-label", "Player title");
  const Te = be("input");
  Te.maxLength = 80, Te.placeholder = "Artist (optional)", Te.setAttribute("aria-label", "Player subtitle");
  const Be = be("textarea");
  Be.rows = 3, Be.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Be.setAttribute("aria-label", "Songs");
  const Ce = be("input");
  Ce.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", Ce.setAttribute("aria-label", "Explicit songs");
  const Ze = be("input");
  Ze.inputMode = "numeric", Ze.placeholder = "Cover inscription number (optional), shown when the album loads", Ze.setAttribute("aria-label", "Cover inscription");
  const Ye = be("select");
  Ye.setAttribute("aria-label", "Batch album");
  const rt = be("select");
  rt.setAttribute("aria-label", "Plays per copy");
  for (const k of [.../* @__PURE__ */ new Set([50, 100, 250, ...Sd])].sort((F, W) => F - W)) rt.append(Ya(`${k.toLocaleString()} plays`, String(k)));
  rt.append(Ya("Max (1 STX)", "max")), rt.value = String(Sd[0]);
  const jt = be("input");
  jt.type = "number", jt.min = "1", jt.max = String(Qa), jt.value = "10", jt.setAttribute("aria-label", "Copies");
  const ln = be("input");
  ln.maxLength = 40, ln.placeholder = "Label, e.g. Opera launch", ln.setAttribute("aria-label", "Batch label");
  const An = be("p", "", "ppp-mute"), Vn = () => {
    An.textContent = D();
  };
  for (const k of [Ye, rt, jt])
    k.oninput = Vn, k.onchange = Vn;
  Vn();
  let Gt = null, En = 0;
  async function Nr() {
    En = e.now();
    try {
      Gt = ZL(await e.json("/radio/giveaway/players"));
    } catch {
      Gt = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const Cs = (k, F) => {
    var j;
    if (((j = gy(V(k), e.now()).next) == null ? void 0 : j.n) !== F.n) {
      C = "That batch is already made. Check again.", e.changed();
      return;
    }
    O(k, $e(!1, String(F.plays), String(F.count)), F.label);
  };
  function lr(k) {
    var Fe;
    const F = gy(V(k), e.now()), W = rp(), j = be("div", "", "ppp-drop");
    j.append(
      be("p", `The ${W.players.toLocaleString("en-GB")} players (admin) · ${F.done} of ${W.batches} batches live`, "ppp-cyan"),
      be("p", `${W.tiers.map((_e) => `${_e.count} ${ui(_e.id).name}`).join(", ")}. ${W.batches} batches, ${gr(W.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const se = be("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const _e of F.steps) {
      const qe = be("li"), Bt = _e.state === "live" ? "✓" : _e.state === "touched" ? "!" : _e.state === "todo" ? "○" : "…";
      if (qe.append(be("span", `${Bt} ${_e.step.n}. ${ui(_e.step.tier).name} · ${_e.step.count} × ${_e.step.plays.toLocaleString("en-GB")} plays · ${gr(_e.step.deposit)} STX`, "t"), be("span", _e.detail, _e.state === "live" ? "ppp-ok" : _e.state === "touched" ? "ppp-warn" : "ppp-mute")), _e.state === "todo" && ((Fe = F.next) == null ? void 0 : Fe.n) === _e.step.n) {
        const gt = hn("Sign and pay", () => Cs(k, _e.step), "tiny");
        gt.disabled = !!b, qe.append(gt);
      }
      if (_e.state === "unpaid" && _e.batch) {
        const gt = hn("Pay now", () => void Ne(k, _e.batch.id), "tiny");
        gt.disabled = !!b, qe.append(gt);
      }
      se.append(qe);
    }
    j.append(se);
    for (const _e of F.problems) j.append(be("p", _e, "ppp-warn"));
    F.ready ? j.append(
      be("p", `All ${W.batches} batches are live: ${F.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Ir("drop-copy", `Copy the ${F.codes.length.toLocaleString("en-GB")} links`, () => F.codes.join(`
`), "tiny", e.changed)
    ) : j.append(be("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - En > 6e4 && Nr(), Gt && j.append(be("p", Gt.text, Gt.ok ? "ppp-ok" : "ppp-mute"));
    const de = hn("Check again", () => {
      Oe = e.now(), Nt(k), Nr();
    }, "tiny");
    return de.disabled = !!b, j.append(de), j;
  }
  function br(k, F, W) {
    const j = F.view, se = j == null ? void 0 : j.copies, de = F.error ? F.error : !j || j.status === "pending-deposit" ? F.txid ? "payment confirming…" : "waiting for your payment" : `${se.claimed} of ${j.count} claimed${se.refunding + se.refunded ? ` · ${se.refunded} refunded${se.refunding ? `, ${se.refunding} on their way` : ""}` : ""}`, Fe = be("li");
    if (Fe.append(be("span", `${F.label || "Batch"} · ${F.count} × ${gr(BigInt(F.amount))} STX`, "t"), be("span", de, "ppp-mute")), !F.txid && F.depositTo && (!j || j.status === "pending-deposit") && Fe.append(hn("Pay now", () => void Ne(k, F.id), "tiny")), (j == null ? void 0 : j.status) === "live" && se.waiting > 0) {
      Fe.append(be("span", `${Ae(j.expires)} days left`, "ppp-mute"));
      for (const _e of dy) {
        const qe = hn(`+${_e}`, () => void te(k, F.id, _e), "tiny");
        qe.title = `Extend this batch by ${_e} days (a signature, no payment)`, qe.setAttribute("aria-label", `Extend ${F.label || "this batch"} by ${_e} days`), qe.disabled = !!b, Fe.append(qe);
      }
    }
    if (F.codes.length && (j == null ? void 0 : j.status) === "live") {
      const _e = P(W, F);
      Fe.append(
        Ir("batch-copy:" + F.id, "Copy all links", () => _e.join(`
`), "tiny", e.changed),
        Ir("batch-csv:" + F.id, "Copy as CSV", () => ["copy,link", ..._e.map((qe, Bt) => `${Bt + 1},${qe}`)].join(`
`), "tiny", e.changed)
      );
    } else F.codes.length || Fe.append(be("span", "links were made on another device", "ppp-mute"));
    return Fe;
  }
  const Ln = be("select");
  Ln.setAttribute("aria-label", "Plays in each copy");
  for (const k of [.../* @__PURE__ */ new Set([50, 100, 250, ...Sd])].sort((F, W) => F - W)) Ln.append(Ya(`${k.toLocaleString()} plays`, String(k)));
  Ln.value = "50";
  const Ut = be("input");
  Ut.type = "number", Ut.min = "1", Ut.max = String(Qa), Ut.value = "10", Ut.setAttribute("aria-label", "How many copies");
  const Gn = be("input");
  Gn.maxLength = 40, Gn.placeholder = "A note recipients see, e.g. Launch week (optional)", Gn.setAttribute("aria-label", "Note for recipients");
  const Ot = be("p", "", "ppp-mute");
  function un(k, F, W) {
    const j = () => $e(!0, Ln.value, Ut.value), se = () => {
      Ot.textContent = D(j());
    };
    for (const kt of [Ln, Ut])
      kt.oninput = se, kt.onchange = se;
    se();
    const de = () => (Gn.value.trim() || F.title).replace(/[^ -~]/g, "").slice(0, 40), Fe = hn("Sign, pay and make links", () => {
      O(k, j(), de(), F.id);
    }, "primary");
    Fe.disabled = !!b;
    const _e = (kt, St) => {
      const vt = be("label", kt);
      return vt.append(St), vt;
    }, qe = [
      be("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      _e("Plays in each ", Ln),
      _e("Copies ", Ut),
      Gn,
      Ot,
      Fe
    ];
    e.now() - Oe > 3e4 && (Oe = e.now(), Nt(k));
    const Bt = V(k).filter((kt) => kt.player === F.id);
    if (Bt.length) {
      const kt = be("ul", "", "ppp-gift-list");
      for (const St of Bt.slice(0, 10)) kt.append(br(k, St, W));
      qe.push(kt);
    }
    const gt = pe(k, V(k));
    return gt && qe.push(gt), b && qe.push(be("p", b, "ppp-cyan")), C && qe.push(be("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), qe;
  }
  function Dt(k) {
    var se, de;
    const F = (se = k.gate) == null ? void 0 : se.gifts;
    if (!(F != null && F.enabled) || !F.admin || ["off", "elsewhere", "unsupported"].includes(k.step)) return null;
    const W = e.main(), j = [be("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!W)
      j.push(be("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), hn("Connect Stacks wallet", sp, "primary"));
    else if (F.admin) {
      const Fe = be("div", "", "ppp-gift-admin"), _e = (St, vt) => {
        const dn = be("label", St);
        return dn.append(vt), dn;
      }, qe = ie(W);
      Fe.append(
        be("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        De,
        Te,
        Be,
        Ze,
        Ce,
        hn("Sign and make player", () => void Je(W, { title: De.value, subtitle: Te.value, tracks: Be.value, cover: Ze.value, explicit: Ce.value }))
      );
      const Bt = hn("Sign, pay and make links", () => {
        O(W, le(), ln.value.trim(), Ye.value || void 0);
      });
      Bt.disabled = !!b;
      const gt = Ye.value;
      Ye.replaceChildren(Ya("No album (starter copies)", ""), ...qe.map((St) => Ya(`${St.title} · ${St.tracks} songs`, St.id))), qe.some((St) => St.id === gt) && (Ye.value = gt), Vn(), Fe.append(
        be("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${ot()} days unless you extend`, "ppp-cyan"),
        _e("Album ", Ye),
        _e("Plays each ", rt),
        _e("Copies ", jt),
        ln,
        An,
        Bt
      ), e.now() - Oe > 3e4 && (Oe = e.now(), Nt(W));
      const kt = V(W);
      if (kt.length) {
        const St = be("ul", "", "ppp-gift-list");
        for (const dn of kt.slice(0, 20)) St.append(br(W, dn, ((de = k.gate) == null ? void 0 : de.radioUrl) ?? null));
        Fe.append(St);
        const vt = pe(W, kt);
        vt && Fe.append(vt);
      }
      Fe.append(lr(W)), j.push(Fe);
    }
    return b && j.push(be("p", b, "ppp-cyan")), C && j.push(be("p", C, /✓/.test(C) ? "ppp-ok" : "ppp-warn")), re.replaceChildren(...j), re;
  }
  return { banner: K, funder: Z, renderFold: Dt, copies: un, liveGift: i, incomingAlbum: a, incomingStarter: c, setAside: f, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: B };
}
const eC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function tC(e) {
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
const nC = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function rC(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = nC(o);
    return n.every((a) => i.includes(a));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var a, c;
      return (((a = o.player) == null ? void 0 : a.title) ?? "").localeCompare(((c = i.player) == null ? void 0 : c.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function sC(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Vf = /* @__PURE__ */ new Set(), xc = (e) => (Vf.add(e), () => {
  Vf.delete(e);
}), su = () => {
  for (const e of [...Vf])
    try {
      e();
    } catch {
    }
}, by = "xtrata:al-thumb:v1:", op = "-", qa = 96, oC = 24 * 1024 * 1024, Pn = /* @__PURE__ */ new Map(), xy = /* @__PURE__ */ new Set(), Gf = [];
let Ad = !1, kd;
const Sc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(by + e);
    window.localStorage.setItem(by + e, t);
  } catch {
  }
  return null;
};
function ip(e) {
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
          r.width = r.height = qa, s.fillStyle = "#143a40", s.fillRect(0, 0, qa, qa), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, qa, qa), t(r.toDataURL("image/jpeg", 0.82));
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
async function iC(e) {
  var c, d, f, u, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((c = t.body) == null ? void 0 : c.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((f = t.body) == null ? void 0 : f.cancel()), "";
  let r = "", s = 0;
  const o = (y) => {
    let S = 0;
    for (; ; ) {
      const m = r.slice(S).search(/<img\b/i);
      if (m < 0)
        return r = y ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const E = S + m, _ = r.indexOf(">", E);
      if (_ < 0)
        return r = r.slice(E), null;
      const H = r.slice(E, _ + 1), A = H.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const I = H.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (I) return "/inscription/" + I[1];
      S = _ + 1;
    }
  }, i = (g = (u = t.body) == null ? void 0 : u.getReader) == null ? void 0 : g.call(u);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: y, value: S } = await i.read();
    if (y) break;
    s += S.byteLength, r += a.decode(S, { stream: !0 });
    const m = o(!1);
    if (m)
      return await i.cancel(), m;
    if (s > oC)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function aC() {
  if (!Ad) {
    Ad = !0;
    try {
      for (; Gf.length; ) {
        const e = Gf.shift();
        if (!Pn.has(e))
          try {
            const t = await iC(e);
            if (t === null) continue;
            if (!t) {
              Pn.set(e, ""), Sc(e, op), su();
              continue;
            }
            const n = await ip(t);
            Pn.set(e, n), n.startsWith("data:image/jpeg") && Sc(e, n), su();
          } catch {
          }
      }
    } finally {
      Ad = !1;
    }
  }
}
function vc(e, t) {
  if (t && !Pn.get(e) ? (Pn.set(e, t), ip(t).then((r) => {
    r !== t && (Pn.set(e, r), r.startsWith("data:image/jpeg") && Sc(e, r), su());
  })) : t === "" && !Pn.has(e) && Pn.set(e, ""), Pn.has(e)) return Pn.get(e);
  const n = Sc(e);
  if (n != null) {
    const r = n === op ? "" : n;
    return Pn.set(e, r), r;
  }
  return xy.has(e) || (xy.add(e), Gf.push(e), kd || (kd = setTimeout(() => {
    kd = void 0, aC();
  }, 1200))), "";
}
function Sy(e) {
  if (Pn.has(e)) return Pn.get(e);
  const t = Sc(e);
  if (t == null) return null;
  const n = t === op ? "" : t;
  return Pn.set(e, n), n;
}
const Ed = /* @__PURE__ */ new Map(), $d = /* @__PURE__ */ new Set();
function Ll(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : Ed.has(e) ? Ed.get(e) : ($d.has(e) || ($d.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    Ed.set(e, t), su();
  }).catch(() => {
    $d.delete(e);
  })), "");
}
const Qi = 12, cC = 5e3, Jn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, ea = (e, t, n = "") => {
  const r = Jn("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function lC(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", c = "recent", d = !1, f = Qi;
  const u = Jn("div", "", "ppp-shelf-box");
  xc(() => e.changed());
  const g = (M) => "xtrata.radio.shelf.pins.v1:" + M, y = (M) => "xtrata.radio.shelf.recent.v1:" + M, S = (M, N) => {
    try {
      return JSON.parse(e.store.get(M) || "null") ?? N;
    } catch {
      return N;
    }
  }, m = (M) => new Set(S(g(M), []).filter((N) => Number.isSafeInteger(N))), E = (M) => {
    const N = S(y(M), {}), ee = {};
    for (const [G, ge] of Object.entries(N)) Number.isSafeInteger(Number(G)) && typeof ge == "number" && (ee[Number(G)] = ge);
    return ee;
  };
  async function _(M) {
    if (!s) {
      s = !0, o = !1;
      try {
        const N = [];
        let ee = 0, G = 0;
        for (let ge = 0; ge < cC / 100 + 1; ge++) {
          const ie = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(M)}&after=${ee}&limit=100`);
          if (N.push(...tC(ie == null ? void 0 : ie.shelf)), G = Number(ie == null ? void 0 : ie.total) || N.length, !(ie != null && ie.next) || !Number.isSafeInteger(ie.next)) break;
          ee = ie.next;
        }
        M === t && (n = N, r = G, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const H = () => {
    i = -1 / 0;
  }, A = Jn("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    a = A.value, f = Qi, e.changed();
  };
  const I = Jn("select");
  I.setAttribute("aria-label", "Sort albums");
  for (const M of eC) {
    const N = document.createElement("option");
    N.value = M.value, N.textContent = M.label, I.append(N);
  }
  I.onchange = () => {
    c = I.value, f = Qi, e.changed();
  };
  const B = ea("", () => {
    d = !d, f = Qi, e.changed();
  }, "tiny"), K = Jn("div", "", "ppp-shelf-tools");
  K.append(A, I, B);
  const Z = Jn("div"), re = Jn("div");
  function q(M) {
    const N = M.step === "off" || M.step === "elsewhere" ? void 0 : M.root;
    if (N !== t && (t = N, n = [], r = 0, i = -1 / 0, f = Qi), !N || M.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && _(N), !n.length)
      return o ? (re.replaceChildren(Jn("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), ea("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), u.replaceChildren(re), u) : null;
    const ee = m(N), G = E(N), ge = rC(n, { query: a, sort: c, pinnedOnly: d, pins: ee, recents: G });
    A.value !== a && (A.value = a), I.value = c, B.textContent = d ? "★ Pinned only" : "☆ Pinned only", B.setAttribute("aria-pressed", String(d));
    const ie = [];
    if (M.slot > 0 && ie.push(ea("← My player", () => e.open(0), "quiet")), !ge.length) ie.push(Jn("p", "No album matches that.", "ppp-mute"));
    else {
      const Je = Jn("ul", "", "ppp-shelf-list");
      for (const T of ge.slice(0, f)) {
        const V = Jn("li", "", T.slot === M.slot ? "now" : ""), oe = ee.has(T.slot), me = ea(oe ? "★" : "☆", () => {
          const le = new Set(ee);
          oe ? le.delete(T.slot) : le.add(T.slot), e.store.set(g(N), JSON.stringify([...le])), e.changed();
        }, "tiny");
        me.setAttribute("aria-label", oe ? `Unpin ${T.player.title}` : `Pin ${T.player.title}`);
        const Re = [T.player.subtitle, `${es(T.player).length} ${es(T.player).length === 1 ? "song" : "songs"}`, T.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Oe = T.slot === M.slot, Nt = ea(Oe ? "Playing" : "Select", () => {
          e.store.set(y(N), JSON.stringify(sC({ ...G, [T.slot]: e.now() }))), e.open(T.slot);
        }, Oe ? "tiny ppp-pick" : "tiny primary ppp-pick");
        Nt.disabled = Oe, Nt.setAttribute("aria-label", Oe ? `${T.player.title}, playing now` : `Open ${T.player.title}`);
        const Ne = es(T.player)[0], O = T.player.cover ?? (Ne == null ? void 0 : Ne.id), te = O ? vc(String(O)) : "", Ae = Jn("span", "", "ppp-shelf-art");
        if (te) {
          const le = document.createElement("img");
          le.src = te, le.alt = "", le.decoding = "async", Ae.append(le);
        } else Ae.textContent = "💿";
        const pe = Jn("span", "", "ppp-shelf-txt");
        pe.append(Jn("span", T.player.title, "t"), Jn("span", Re, "ppp-mute")), V.append(me, Ae, pe, Nt), Je.append(V);
      }
      ie.push(Je), ge.length > f && ie.push(ea(`Show more (${ge.length - f} left)`, () => {
        f += Qi, e.changed();
      }, "quiet"));
    }
    return o && ie.push(Jn("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), Z.replaceChildren(...ie), u.firstChild !== K && u.replaceChildren(K, Z), u;
  }
  return { render: q, invalidate: H, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const M = E(t), N = [...n].filter((ee) => ee.player).sort((ee, G) => (M[G.slot] ?? 0) - (M[ee.slot] ?? 0) || G.slot - ee.slot)[0];
    return N ? { slot: N.slot, title: N.player.title } : null;
  } };
}
const vy = "http://www.w3.org/2000/svg", uC = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function ou(e = "", t = !1) {
  const n = document.createElementNS(vy, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of uC) {
    const o = document.createElementNS(vy, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const pt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, $n = (e, t, n, r = !1) => {
  const s = pt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, R1 = (e) => e.toLocaleString(), Ay = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, dC = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function iu(e, t) {
  const n = pt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = pt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(pt("i", "", s < t ? "✓" : String(s + 1)), pt("span", "", r)), n.append(o);
  }), n;
}
function fC() {
  const e = pt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(pt("span", "tier-disc__mark", "?")), e;
}
const Nn = {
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
}, hC = (e) => e ? `Disc ${e} is yours` : Nn.gift.title, pC = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${R1(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", gC = (e) => e ? `${R1(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function ky(e, t = !1) {
  const n = pt("div", "al-now" + (t ? " al-now--big" : "")), r = pt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = pt("div", "al-now__t");
  s.append(pt("b", "", e.title || "Playing now"), pt("span", "", e.artist));
  const o = pt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(pt("s"), pt("s"), pt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const yC = (e) => e ? `You got a ${e.name} player` : Nn.landed.title;
function wC(e, t = !0) {
  const n = pt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(pt("span", "tier-disc__mark", e.mark)), n;
}
function mC(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var f, u;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = pt("header", "al-top"), i = pt("a", "al-brand");
      i.href = "/radio", i.append(ou("al-logo"), pt("span", "", "Xtrata "), pt("b", "", "Music")), o.append(i);
      const a = pt("div", "al-body al-body--welcome"), c = pt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        c.append(pt("p", "al-welcome-wait", Nn.checking));
      else {
        const g = dC(d);
        g >= 0 && c.append(iu(d === "new" ? Ay.fresh : Ay.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? c.append(wC(r.tier)) : d === "gift" || d === "arriving" ? c.append(fC()) : d === "new" && c.append(ou("al-hero-mark"));
        const y = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, S = d === "new" && !!r.installed;
        if (c.append(pt("h1", "", d === "landed" ? yC(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? hC(r.spot) : S ? Nn.installedNew.title : Nn[d].title)), y && d === "arriving" ? c.append(ky(y, !0)) : c.append(pt("p", "", d === "gift" ? pC(r.plays, r.from, r.mystery) : d === "landed" ? gC(r.plays) : S ? Nn.installedNew.body : Nn[d].body)), y && d !== "arriving" && c.append(ky(y)), r.status.length) {
          const m = pt("div", "al-status");
          m.setAttribute("role", "status"), m.append(...r.status), c.append(m);
        }
        if (r.asking) c.append(pt("p", "al-hint al-hint--ask", Nn.asking));
        else if (d === "back" && r.claimNew) {
          const m = Nn.backClaim;
          c.append(pt("p", "al-hint", m.body)), r.canStart && r.replaceOld ? c.append($n("al-primary", m.replace, r.replaceOld, r.busy), pt("p", "al-hint", m.replaceHint), $n("al-link", m.both, r.claimNew, r.busy), $n("al-link", m.unlock, r.unlock, r.busy)) : r.canStart && c.append($n("al-primary", m.primary, r.claimNew, r.busy), pt("p", "al-hint", m.hint), $n("al-link", m.unlock, r.unlock, r.busy)), c.append($n("al-link", Nn.back.full, r.full));
        } else if (d === "gift") {
          const m = Nn.gift;
          if (r.canStart) {
            const E = $n("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? m.play : m.primary, r.start, r.busy);
            c.append(E, pt("p", "al-hint", m.hint));
          }
          r.canStart ? c.append($n("al-link", m.returning, r.returning, r.busy)) : c.append($n("al-link", m.full, r.full));
        } else if (d === "new" && r.installed) {
          const m = Nn.installedNew;
          r.canStart && c.append($n("al-primary", m.primary, r.returning, r.busy), pt("p", "al-hint", m.hint), $n("al-link", m.fresh, r.start, r.busy)), c.append($n("al-link", Nn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const m = Nn[d];
          r.canStart && c.append($n("al-primary", m.primary, d === "back" ? r.unlock : r.start, r.busy), pt("p", "al-hint", m.hint)), r.canStart && c.append($n("al-link", m.returning, r.returning, r.busy)), c.append($n("al-link", m.full, r.full));
        } else if (d === "landed") {
          if (c.append($n("al-primary", (f = r.now) != null && f.playing ? Nn.landed.playing : Nn.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            c.append(pt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const m of r.albums) {
              const E = $n("al-album", "", m.run);
              if (m.cover) {
                const H = pt("img", "al-album__art");
                H.src = m.cover, H.alt = "", E.classList.add("al-album--art"), E.append(H);
              }
              const _ = pt("span", "al-album__t");
              _.append(pt("b", "", m.title), pt("span", "", m.by)), E.append(_), c.append(E);
            }
          }
        } else d === "empty" && c.append($n("al-primary", Nn.empty.primary, r.restock), $n("al-link", Nn.empty.full, r.full));
      }
      a.append(c), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const bC = 20, xC = ["Album", "Passkey", "Listen"], jn = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, pn = {
  grid: jn('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: jn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: jn('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: jn('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: jn('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: jn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: jn('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: jn('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: jn('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: jn('<path d="M6 9l6 6 6-6"/>', 18),
  right: jn('<path d="M9 6l6 6-6 6"/>', 16),
  close: jn('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: jn('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: jn('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: jn('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: jn('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: jn('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function fe(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const Zn = (e, ...t) => fe("button", { type: "button", ...e }, ...t), yl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Wa = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, SC = { music: "My music", device: "This device", gifts: "Albums (admin)" }, vC = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Ey(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function c(b) {
    var M, N, ee;
    if (!b || !Number.isSafeInteger(b)) return "";
    const C = (ee = (N = (M = t.radio()) == null ? void 0 : M.getState) == null ? void 0 : N.call(M)) == null ? void 0 : ee.albumCover;
    return C != null && C.url && Number(C.tokenId) === b ? C.url : Ll(b);
  }
  xc(() => q());
  function d(b) {
    var M;
    o = b, b ? a.dataset.sheet = b : delete a.dataset.sheet;
    const C = document.querySelector(".side");
    if (b && b !== "more") {
      for (const G of vC[b]) {
        const ge = C == null ? void 0 : C.querySelector(G);
        ge && (ge.open = !0);
      }
      const N = document.getElementById("sheetTitle");
      N && (N.textContent = SC[b]);
      const ee = document.getElementById("sheetExtra");
      ee && ee.replaceChildren(...b === "music" ? [u()] : []), (M = C == null ? void 0 : C.scrollTo) == null || M.call(C, { top: 0 });
    }
    q();
  }
  const f = r ? null : document.getElementById("sheetClose");
  f && (f.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const u = () => Zn(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    fe("span", { class: "al-row-i", html: pn.radio }),
    fe("span", { class: "al-row-t" }, fe("b", {}, "Xtrata Radio"), fe("small", {}, "Every song on-chain · FM, liked, all")),
    fe("span", { class: "al-row-go", html: pn.right })
  );
  let g = null, y = !1;
  const S = () => {
    var C;
    const b = t.radio();
    y || !(b != null && b.subscribe) || (y = !0, b.subscribe((M) => {
      g = M, (s == null ? void 0 : s.mode) === "open" && q();
    }), g = ((C = b.getState) == null ? void 0 : C.call(b)) ?? null);
  };
  r || setInterval(() => {
    var N, ee;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const b = (ee = (N = t.radio()) == null ? void 0 : N.getPosition) == null ? void 0 : ee.call(N), C = e.querySelector(".al-bar > i"), M = e.querySelectorAll(".al-times span");
    !b || !C || (C.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", M.length === 2 && (M[0].textContent = yl(b.current || 0), M[1].textContent = b.duration ? yl(b.duration) : "–:––"));
  }, 500);
  let m = "", E = null;
  function _(b, C, M = {}) {
    const N = M.song || c(b.cover), G = [N ? fe("img", { src: N, alt: M.song ? "Song artwork" : `${b.title} cover` }) : fe("div", { class: "al-cover-fallback" }, fe("b", {}, b.title), b.subtitle ? fe("span", {}, b.subtitle) : null), M.paused ? fe("span", { class: "al-paused" }, fe("i", { html: pn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ge = "al-cover" + (C ? "" : " al-cover--small") + (M.paused ? " is-paused" : "");
    return M.flip ? (G.push(fe("span", { class: "al-flip", "aria-hidden": "true", html: pn.flip })), Zn({ class: ge + " is-flippable", "aria-label": M.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: M.flip }, ...G)) : fe("div", { class: ge }, ...G);
  }
  function H(b) {
    return b.plays === null || b.plays === void 0 ? fe("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? fe("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : fe("span", { class: "al-chip" + (b.plays <= bC ? " al-chip--low" : "") }, `${Wa(b.plays, "play", "plays")} left`);
  }
  function A(b) {
    const C = b.player, M = C.tracks.filter((ee) => !ee.hidden), N = [];
    return b.step !== void 0 && N.push(iu(xC, b.step)), b.mode === "arrive" && b.from && N.push(fe("p", { class: "al-from" }, fe("span", { html: pn.gift }), fe("span", {}, fe("b", {}, b.from), " sent you an album"))), N.push(_(C, !0)), N.push(fe(
      "div",
      { class: "al-intro" },
      fe("h1", {}, C.title),
      C.subtitle ? fe("p", { class: "al-artist" }, C.subtitle) : null,
      M.length ? fe("p", { class: "al-songline" }, M.map((ee) => ee.title || `#${ee.id}`).join(" · ")) : null,
      fe("span", { class: "al-chip" }, [Wa(M.length, "song", "songs"), b.offered ? Wa(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && N.push(fe("div", { class: "al-status", role: "status" }, ...b.status)), N.push(fe("div", { class: "al-grow" })), b.asking ? N.push(fe("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && N.push(Zn({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, fe("span", { html: pn.playSmall }), b.primary.label)), b.hint && !b.asking && N.push(fe("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && N.push(Zn({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), N;
  }
  function I(b, C) {
    const { songs: M, current: N, started: ee, own: G, out: ge, waiting: ie } = C, Je = b.player, T = t.radio(), V = [];
    V.push(fe("div", { class: "al-listhead" }, fe("span", {}, fe("b", {}, Je.title), ` · ${Wa(M.length, "song", "songs")}`), H(b)));
    const oe = c(Je.cover), me = "album:" + Je.cover;
    oe && !Pn.has(me) && (Pn.set(me, oe), ip(oe).then((Oe) => {
      Oe !== oe && (Pn.set(me, Oe), q());
    }));
    const Re = oe ? Pn.get(me) || oe : "";
    return V.push(fe("ol", { class: "al-tracks" }, ...M.map((Oe, Nt) => {
      const Ne = String(Oe.id) === N, O = vc(String(Oe.id), Ne && ee ? G : void 0);
      return fe("li", {}, Zn(
        { class: "al-track" + (Ne ? " is-on" : ""), "aria-label": `Play ${Oe.title || "#" + Oe.id}`, "aria-current": Ne ? "true" : void 0, disabled: ge || ie, onClick: () => {
          var te;
          return (te = T == null ? void 0 : T.playToken) == null ? void 0 : te.call(T, Oe.id);
        } },
        fe(
          "span",
          { class: "al-th" + (O ? "" : " is-blank") },
          O ? fe("img", { src: O, alt: "", decoding: "async" }) : Re ? fe("img", { src: Re, alt: "", decoding: "async" }) : null,
          O ? null : fe("span", { class: "al-n" }, String(Nt + 1)),
          Ne ? fe("span", { class: "al-eq", html: pn.eq }) : null
        ),
        fe("span", { class: "al-tt" }, Oe.title || `#${Oe.id}`, Oe.explicit ? fe("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), V;
  }
  function B(b) {
    var O;
    const C = b.player, M = C.tracks.filter((te) => !te.hidden), N = t.radio(), ee = g == null ? void 0 : g.nowPlaying, G = ee && C.tracks.some((te) => String(te.id) === String(ee.tokenId)) ? String(ee.tokenId) : null, ge = G ? C.tracks.find((te) => String(te.id) === G) : null, ie = b.plays === 0 && !b.playsComing, Je = !!b.playsComing && !b.plays, T = !!(g != null && g.playing) && !!G, V = g == null ? void 0 : g.heart, oe = G ? (O = N == null ? void 0 : N.getPosition) == null ? void 0 : O.call(N) : null;
    G && (T || ((oe == null ? void 0 : oe.current) ?? 0) > 0.5) && (m = C.id);
    const me = !!G && m === C.id;
    E && E !== G && (E = null);
    const Re = me ? String((ee == null ? void 0 : ee.cover) || "") : "", Oe = !!Re && E === G, Ne = [_(C, !ie, { song: Oe ? "" : Re, paused: me && !T, flip: Re ? () => {
      E = E === G ? null : G, q();
    } : void 0, flipped: Oe })];
    if (Ne.push(fe(
      "div",
      { class: "al-now" },
      fe(
        "div",
        { class: "al-now-t" },
        fe("div", { class: "al-song" }, ge ? ge.title || (ee == null ? void 0 : ee.title) || `#${ge.id}` : C.title),
        fe("div", { class: "al-artist" }, ge ? ge.artist || (ee == null ? void 0 : ee.artist) || C.subtitle : C.subtitle || "Press play")
      ),
      G ? Zn({ class: "al-icon" + (V != null && V.liked ? " is-on" : ""), "aria-label": V != null && V.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(V != null && V.liked)), disabled: !!(V != null && V.pending) || !!(V != null && V.locked) || Je, onClick: () => {
        var te;
        return (te = N == null ? void 0 : N.toggleLike) == null ? void 0 : te.call(N);
      }, html: V != null && V.liked ? pn.heartOn : pn.heart }) : null
    )), ie)
      Ne.push(fe(
        "div",
        { class: "al-out" },
        fe("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        fe("p", { class: "al-out-t" }, "You've played this album out"),
        fe("p", { class: "al-out-s" }, "Add plays to keep listening."),
        K(b, !0)
      ));
    else {
      const te = oe != null && oe.duration ? Math.min(100, oe.current / oe.duration * 100) : 0;
      Ne.push(fe(
        "div",
        { class: "al-prog" },
        fe("div", { class: "al-bar" }, fe("i", { style: `width: ${te}%` })),
        fe("div", { class: "al-times" }, fe("span", {}, yl((oe == null ? void 0 : oe.current) || 0)), fe("span", {}, oe != null && oe.duration ? yl(oe.duration) : "–:––"))
      ));
    }
    return Ne.push(fe(
      "div",
      { class: "al-ctl" + (ie || Je ? " is-off" : "") },
      Zn({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: ie || Je, onClick: () => {
        var te;
        return (te = N == null ? void 0 : N.prev) == null ? void 0 : te.call(N);
      }, html: pn.prev }),
      Zn({ class: "al-play", "aria-label": T ? "Pause" : "Play", disabled: ie || Je, onClick: () => {
        var te;
        return (te = N == null ? void 0 : N.playPause) == null ? void 0 : te.call(N);
      }, html: T ? pn.pause : pn.play }),
      Zn({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: ie || Je, onClick: () => {
        var te;
        return (te = N == null ? void 0 : N.next) == null ? void 0 : te.call(N);
      }, html: pn.next })
    )), b.status.length && Ne.push(fe("div", { class: "al-status", role: "status" }, ...b.status)), Ne.push(...I(b, { songs: M, current: G, started: me, own: Re, out: ie, waiting: Je })), Ne.push(fe("div", { class: "al-grow" })), Ne.push(Zn(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      fe("span", {}, "More ", fe("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      fe("span", { html: pn.down })
    )), Ne;
  }
  function K(b, C) {
    const M = fe("div", { class: "al-topups" + (C ? " al-topups--primary" : "") }), N = C ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const ee of N) {
      const G = b.myPlays !== void 0 && b.myPlays >= ee && !b.playsComing && !b.busy;
      M.append(Zn({ class: "al-topup", disabled: !G, onClick: () => t.topUp(ee) }, C ? `Add ${ee.toLocaleString()} plays` : `+${ee.toLocaleString()}`));
    }
    return C && M.append(Zn({ class: "al-link", onClick: () => d("more") }, "Other amounts")), M;
  }
  function Z(b) {
    const C = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), M = fe(
      "div",
      { class: "al-card" },
      fe("div", { class: "al-card-h" }, fe("b", {}, `Add plays to ${b.player.title}`), fe("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      K(b, !1),
      fe("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : C ? `Moved from My player · ${Wa(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !C && !b.playsComing && b.myPlays !== void 0 ? Zn({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), N = (G, ge, ie, Je) => Zn(
      { class: "al-row", onClick: Je },
      fe("span", { class: "al-row-i", html: G }),
      fe("span", { class: "al-row-t" }, fe("b", {}, ge), fe("small", {}, ie)),
      fe("span", { class: "al-row-go", html: pn.right })
    ), ee = fe(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      N(pn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, q();
      }),
      i ? fe("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return fe(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      fe("div", { class: "al-sheet-h" }, fe("b", {}, "More"), Zn({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: pn.close })),
      b.mode === "open" ? M : null,
      fe(
        "div",
        { class: "al-rows" },
        N(pn.grid, "My music", "Your albums and the radio", () => d("music")),
        N(pn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        b.canMake ? N(pn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        N(pn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        ee
      )
    );
  }
  function re(b) {
    var ie, Je;
    const C = b.player, M = g == null ? void 0 : g.nowPlaying, N = M && C.tracks.some((T) => String(T.id) === String(M.tokenId)) ? String(M.tokenId) : null, ee = !!(g != null && g.playing) && !!N, G = N ? (Je = (ie = t.radio()) == null ? void 0 : ie.getPosition) == null ? void 0 : Je.call(ie) : null;
    N && (ee || ((G == null ? void 0 : G.current) ?? 0) > 0.5) && (m = C.id);
    const ge = !!N && m === C.id;
    return I(b, {
      songs: C.tracks.filter((T) => !T.hidden),
      current: N,
      started: ge,
      own: ge ? String((M == null ? void 0 : M.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function q() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      S(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...re(b));
      return;
    }
    if (!b) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    S(), e.hidden = !1;
    const C = fe(
      "header",
      { class: "al-top" },
      fe("a", { class: "al-brand", href: "/radio" }, ou("al-logo"), "Xtrata ", fe("b", {}, "Music")),
      b.mode === "open" ? Zn({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: pn.grid }) : null
    ), M = fe("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? B(b) : A(b));
    e.replaceChildren(C, M, ...o === "more" ? [fe("div", { class: "al-scrim", onClick: () => d("") }), Z(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, q();
        return;
      }
      const C = !!s;
      s = b, !b && (C || o) && (o = "", delete a.dataset.sheet), b ? a.dataset.view = "album" : delete a.dataset.view, b != null && b.asking ? a.dataset.asking = "1" : delete a.dataset.asking, q();
    },
    sheet: () => o,
    setSheet: d
  };
}
const AC = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", kC = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${AC}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, EC = (e) => kC("source|audio", e), $C = 48 * 1024 * 1024;
function IC(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function LC(e) {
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
  async function c(f, u, g = 0) {
    var A, I, B;
    const y = "/inscription/" + f, S = await t(y, { signal: u }), m = (S.headers.get("content-type") || "").toLowerCase();
    if (!S.ok)
      throw await ((A = S.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (m.startsWith("audio/"))
      return await ((I = S.body) == null ? void 0 : I.cancel()), y;
    if (!m.includes("text/html"))
      throw await ((B = S.body) == null ? void 0 : B.cancel()), new Error("not a song");
    const E = await S.text();
    if (E.length > $C) throw new Error("too large");
    const _ = E.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (_) return IC(_[1].replace(/&amp;/g, "&"));
    const H = g === 0 ? EC(E) : null;
    if (H) return c(Number(H), u, 1);
    throw new Error("no audio");
  }
  async function d(f) {
    var g;
    a();
    const u = o = new AbortController();
    i({ id: f, state: "loading" });
    try {
      const y = await c(f, u.signal);
      if (u.signal.aborted) {
        y.startsWith("blob:") && URL.revokeObjectURL(y);
        return;
      }
      if (s = y, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const S = n.id;
          a(), i({ id: S, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = y, await r.play(), u.signal.aborted) return;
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
const CC = ["Earned", "Claim", "Yours"], TC = ["Connect", "Link", "Name"], zt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Mn = (e, t, n, r = !1) => {
  const s = zt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, $y = (e, t, n, r = !1) => {
  const s = Mn("al-album", "", n, r), o = zt("span", "al-album__t");
  return o.append(zt("b", "", e), zt("span", "", t)), s.append(o), s;
}, BC = (e) => `No. ${String(e).padStart(4, "0")}`, _C = (e) => e.main ? e.linked ? 2 : 1 : 0;
function MC(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = zt("div", "aw-art");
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
      const c = zt("header", "al-top"), d = zt("a", "al-brand");
      d.href = "/radio", d.append(ou("al-logo"), zt("span", "", "Xtrata "), zt("b", "", "Music")), c.append(d);
      const f = zt("div", "al-welcome"), u = i.screen, g = i.tier.name, y = typeof i.name == "string" && i.name ? i.name : null;
      if (f.append(u === "have" ? iu(TC, _C(i)) : iu(CC, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const H = zt("div", "tier-disc tier-disc--mid");
        H.dataset.tier = i.tier.id, H.append(zt("span", "tier-disc__mark", i.tier.mark)), f.append(H);
      } else if (u !== "have" && u !== "get") {
        const H = o(i);
        H.classList.toggle("aw-art--small", u === "name"), f.append(H);
      }
      const S = u === "ready" ? `Your ${g} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      f.append(zt("h1", "", S));
      const m = (H, A = "") => f.append(zt("p", A, H)), E = [];
      if (u === "ready")
        m(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), E.push(Mn("al-primary", `Claim my ${g} record`, () => i.go("name"), i.busy), zt("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Mn("al-link", "Later", i.later));
      else if (u === "name")
        y ? (m(`Your record will carry ${y} beside your player’s address.`), E.push(Mn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy), Mn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (m("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), E.push(
          $y("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          $y("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Mn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (m("Could not check for a .btc name just now.", "ppp-warn"), E.push(Mn("al-primary", "Check again", i.refresh, i.busy), Mn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), E.push(zt("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), E.push(Mn("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (m(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), E.push(Mn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? y ? (m(`Found it: ${y}. It goes on your plaque beside your player’s address.`), E.push(Mn("al-primary", `Claim with ${y}`, () => i.claim("auto"), i.busy))) : (m(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), E.push(Mn("al-primary", "Check again", i.refresh, i.busy))) : (m(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), E.push(Mn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (m("Connect the Leather or Xverse wallet that holds your .btc name."), E.push(Mn("al-primary", "Connect my wallet", i.connect, i.busy))), E.push(Mn("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const H = zt("ol", "aw-steps"), A = zt("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const I = zt("a", "", "Open BNS One ↗");
        I.href = "https://bns.one", I.target = "_blank", I.rel = "noopener", A.append(I);
        const B = zt("li");
        B.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", zt("span", "ppp-addr-full", i.player), i.copyAddress());
        const K = zt("li", "", "Check again, and your name shows on the preview before you claim.");
        H.append(A, B, K), f.append(H), E.push(Mn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Mn("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (m("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const H = zt("p", "al-hint"), A = zt("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", H.append(A), f.append(H);
        }
      } else if (m(`${g} record ${BC(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), E.push(Mn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const H = zt("a", "al-link", "Open it full screen ↗");
        H.href = `/i/${i.inscription}`, H.target = "_blank", H.rel = "noopener", E.push(H);
      }
      if (i.status.length) {
        const H = zt("div", "al-status");
        H.setAttribute("role", "status"), H.append(...i.status), f.append(H);
      }
      i.asking ? f.append(zt("p", "al-hint al-hint--ask", "Continue in the box below.")) : f.append(...E);
      const _ = zt("div", "al-body al-body--welcome");
      _.append(f), e.hidden = !1, e.replaceChildren(c, _);
    }
  };
}
const z1 = "xtrata.xyz/music/release", NC = "Release music on Xtrata Music; no spending permission", HC = (e) => ({
  domain: Mr({ name: Tt(z1), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({ purpose: Tt(NC), artist: Tt(e.artist), release: Tt(e.hash), issued: Un(e.issued) })
}), PC = "Set the price of my release on Xtrata Music; no spending permission", V1 = 100000n, G1 = 1000000000n, UC = (e) => e === 0n || e >= V1 && e <= G1, OC = (e) => ({
  domain: Mr({ name: Tt(z1), version: Tt("1"), "chain-id": Un(1) }),
  message: Mr({ purpose: Tt(PC), artist: Tt(e.artist), release: Tt(e.release), price: Un(BigInt(e.price)), issued: Un(e.issued) })
}), ta = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, DC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, Ee = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Bn = (e, t, n = "") => {
  const r = Ee("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, wl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Iy = (e) => {
  const t = es(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function ml(e, t, n = "", r = "") {
  const s = Ee("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(Ee("span", t)), s;
}
const Id = (e) => !!e && zf(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function FC(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const D = new URLSearchParams(location.search).get("release");
      return zf(D) ? D : null;
    } catch {
      return null;
    }
  })();
  let a = i ? { id: i } : null;
  const c = (D) => "xtrata.radio.releases.shelf.v1:" + D;
  let d = null, f = !1, u = -1 / 0;
  const g = (D, P, R) => {
    const J = Array.isArray(P) ? P.filter(Id).map((ae) => ({ ...ae, hidden: !!ae.hidden })) : [];
    d = { for: D, albums: J, fresh: R }, R && e.store.set(c(D), JSON.stringify(J));
  }, y = (D) => {
    try {
      g(D, JSON.parse(e.store.get(c(D)) || "[]"), !1);
    } catch {
      g(D, [], !1);
    }
  }, S = () => {
    const D = e.player().address;
    return D && (d == null ? void 0 : d.for) === D ? d.albums : [];
  };
  async function m(D, P = "") {
    const R = e.player();
    if (!R.address || !R.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (f) return !1;
    f = !0, o = "", e.changed();
    try {
      const J = await e.signShelf(D, P), ae = await e.json("/radio/release/shelf", wl(J));
      return g(R.address, ae == null ? void 0 : ae.albums, !0), _(ae == null ? void 0 : ae.pay) ? A(R.address, ae.pay) : D === "add" && A(R.address, null, P), !0;
    } catch (J) {
      return D !== "list" && (o = J.message || "That did not work. Try again."), !1;
    } finally {
      f = !1, e.changed();
    }
  }
  const E = (D) => "xtrata.radio.releases.orders.v1:" + D, _ = (D) => !!D && /^[0-9a-f]{16}$/.test(D.order) && zf(D.release) && typeof D.to == "string" && /^\d{1,12}$/.test(D.amount) && typeof D.memo == "string", H = (D) => {
    if (!D) return {};
    try {
      const P = JSON.parse(e.store.get(E(D)) || "{}");
      return P && typeof P == "object" ? Object.fromEntries(Object.entries(P).filter(([, R]) => _(R))) : {};
    } catch {
      return {};
    }
  };
  function A(D, P, R = (P == null ? void 0 : P.release) ?? "") {
    var ae;
    const J = H(D);
    P ? J[P.release] = { ...((ae = J[P.release]) == null ? void 0 : ae.order) === P.order ? J[P.release] : {}, ...P } : delete J[R], e.store.set(E(D), Object.keys(J).length ? JSON.stringify(J) : null);
  }
  const I = /* @__PURE__ */ new Set(), B = /* @__PURE__ */ new Map();
  async function K(D, P, R = !1) {
    var J;
    if (!I.has(P.order)) {
      I.add(P.order), B.set(P.order, e.now()), R && (o = "", e.changed());
      try {
        const ae = await e.json("/radio/release/paid", wl({ order: P.order, ...P.txid ? { txid: P.txid } : {} }));
        (ae == null ? void 0 : ae.status) === "paid" ? (A(D, null, P.release), ((J = a == null ? void 0 : a.view) == null ? void 0 : J.id) === P.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", I.delete(P.order), (d == null ? void 0 : d.for) === D && (d.fresh = !1), e.player().unlocked && await m("list")) : (_(ae) && A(D, { ...P, ...ae }), R && (ae == null ? void 0 : ae.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (ae) {
        /did not go through|does not pay this order/.test(ae.message || "") && A(D, { ...P, txid: void 0, status: "pending" }), (R || P.txid) && (o = ae.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        I.delete(P.order), e.changed();
      }
    }
  }
  async function Z(D, P, R) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        const J = await e.pay(D, R.to, BigInt(R.amount), R.memo), ae = { ...R, txid: J || void 0, status: "confirming" };
        A(P, ae), s = "", K(P, ae);
      } catch (J) {
        o = /cancel/i.test(J.message || "") ? "Payment cancelled. Nothing was sent." : J.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function re(D) {
    const P = e.player();
    if (!await m("add", D.id) || !P.address) return;
    const R = H(P.address)[D.id], J = e.main();
    R && J && await Z(J, P.address, R);
  }
  function q() {
    if (r || (r = !0, e.json("/radio/release/config").then((P) => {
      t = (P == null ? void 0 : P.enabled) === !0, n = { copies: t && (P == null ? void 0 : P.copies) === !0, sales: t && (P == null ? void 0 : P.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const P = a;
      P.error = "", e.json("/radio/release/view?id=" + P.id).then(
        (R) => {
          Id(R) ? (P.view = R, delete P.error) : P.error = "This release could not be read.";
        },
        (R) => {
          P.error = R.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const D = e.player();
    if (D.address) {
      (d == null ? void 0 : d.for) !== D.address && y(D.address), D.unlocked && !(d != null && d.fresh) && !f && e.now() - u > 6e4 && (u = e.now(), m("list"));
      for (const P of Object.values(H(D.address)))
        if ((P.txid || P.status === "confirming") && !I.has(P.order) && e.now() - (B.get(P.order) ?? -1 / 0) > 2e4) {
          const R = D.address;
          K(R, P).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const b = () => t ? S().filter((D) => !D.hidden) : [];
  function C(D, P) {
    const R = Ee("ol", "", "ppp-rel-songs");
    return D.forEach((J, ae) => {
      const et = Ee("li");
      et.append(ml(e.art.song(J.id, !0) || "", String(ae + 1), P), Ee("span", J.title)), R.append(et);
    }), R;
  }
  function M() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Ee("p", `♫ ${a.error}`, "ppp-warn")] : [Ee("p", "♫ Opening this release…", "ppp-mute")];
    const D = a.view, P = Ee("div", "", "ppp-release-in"), R = Ee("p", "", "ppp-release-in__h"), J = BigInt(/^\d{1,12}$/.test(D.price ?? "") ? D.price : "0");
    R.append(Ee("b", D.title), Ee("span", `${D.subtitle || e.who(D.artist)} · ${Iy(D)}${J > 0n ? ` · ${ta(J)} STX` : ""}`));
    const ae = es(D), et = e.art.cover(D.cover) || (D.cover ? "" : ae[0] && e.art.song(ae[0].id, !0) || ""), Pe = Ee("div", "", "ppp-rel-top");
    Pe.append(ml(et, "💿", "", "is-cover"), R), P.append(Pe, C(ae.map((Ce) => ({ id: Ce.id, title: Ce.title || `#${Ce.id}` })), e.art.cover(D.cover))), P.append(Ee("p", `Released by ${e.who(D.artist)}. ${D.added === 1 ? "1 player has" : `${D.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const De = e.player(), Te = S().find((Ce) => Ce.id === D.id), Be = Ee("div", "", "ppp-award__row");
    if (Te)
      P.append(Ee("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), Be.append(Bn("Play it", () => e.open(D), "primary"));
    else if (!De.address) P.append(Ee("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!De.unlocked) P.append(Ee("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (J > 0n) {
      const Ce = H(De.address)[D.id], Ze = e.main(), Ye = `${ta((Ce == null ? void 0 : Ce.amount) ?? J)} STX`;
      if (Ce != null && Ce.txid || (Ce == null ? void 0 : Ce.status) === "confirming") {
        P.append(Ee("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const rt = Bn("Check now", () => void K(De.address, Ce, !0));
        rt.disabled = I.has(Ce.order), Be.append(rt);
      } else if (P.append(Ee("p", `This album costs ${Ye}. You pay ${e.who(D.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute")), !n.sales && !Ce) P.append(Ee("p", "Buying is paused right now.", "ppp-warn"));
      else if (Ce) {
        if (Ze) {
          const An = Bn(`Pay ${Ye} from my wallet`, () => void Z(Ze, De.address, Ce), "primary");
          An.disabled = !!s, Be.append(An);
        } else
          P.append(Ee("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), Be.append(Bn("Connect Stacks wallet", sp, "primary"));
        const rt = Ee("div", "", "ppp-rel-pay"), jt = (An, Vn, Gt) => {
          const En = Ee("p");
          return En.append(Ee("span", An), Ee("code", Vn), Ir(`order-${Gt}:${Ce.order}`, "Copy", () => Vn, "tiny", e.changed)), En;
        };
        rt.append(jt("Send", ta(Ce.amount) + " STX", "amount"), jt("To", Ce.to, "to"), jt("Memo", Ce.memo, "memo")), P.append(rt, Ee("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
        const ln = Bn("I have paid: check", () => void K(De.address, Ce, !0));
        ln.disabled = I.has(Ce.order), Be.append(ln);
      } else {
        const rt = Bn(`Buy · ${Ye}`, () => void re(D), "primary");
        rt.disabled = f || !!s, Be.append(rt);
      }
    } else {
      P.append(Ee("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Ce = Bn("Add to my player", () => {
        m("add", D.id).then((Ze) => {
          Ze && (a != null && a.view) && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      Ce.disabled = f, Be.append(Ce);
    }
    return Be.append(Bn("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), P.append(Be), s && P.append(Ee("p", s, "ppp-cyan")), o && P.append(Ee("p", o, "ppp-warn")), [P];
  }
  let N = !1;
  function ee() {
    const D = t ? S() : [];
    if (!D.length) return null;
    const P = Ee("details", "", "ppp-release-manage");
    P.open = N, P.ontoggle = () => {
      N = P.open;
    };
    const R = D.filter((ae) => ae.hidden).length;
    P.append(Ee("summary", `Albums I added (${D.length}${R ? `, ${R} hidden` : ""})`));
    const J = e.player().unlocked;
    J || P.append(Ee("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const ae of D) {
      const et = Ee("div", "", "ppp-release-row" + (ae.hidden ? " is-hidden" : "")), Pe = Ee("span", "", "ppp-release-row__t");
      Pe.append(Ee("b", ae.title), Ee("span", `${ae.subtitle || e.who(ae.artist)}${ae.hidden ? " · hidden" : ""}`));
      const De = Bn(ae.hidden ? "Show" : "Hide", () => void m(ae.hidden ? "show" : "hide", ae.id), "tiny"), Te = Bn("Remove", () => void m("remove", ae.id), "tiny");
      De.disabled = Te.disabled = !J || f, et.append(Pe, De, Te), P.append(et);
    }
    return P.append(Ee("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && P.append(Ee("p", o, "ppp-warn")), P;
  }
  let G = null, ge = [], ie = null;
  const Je = Ee("input");
  Je.maxLength = 60, Je.placeholder = "Title of the single, EP or album", Je.setAttribute("aria-label", "Release title");
  const T = Ee("input");
  T.maxLength = 80, T.placeholder = "Artist name shown under the title", T.setAttribute("aria-label", "Artist name");
  const V = Ee("input");
  V.inputMode = "numeric", V.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", V.setAttribute("aria-label", "Cover inscription number");
  const oe = Ee("input");
  oe.inputMode = "decimal", oe.placeholder = "Price in STX, e.g. 2 (0 makes it free)", oe.setAttribute("aria-label", "Price in STX");
  let me = null;
  const Re = (D, P, R = "") => {
    me = (me == null ? void 0 : me.id) === D && me.what === P ? null : { id: D, what: P }, (me == null ? void 0 : me.what) === "price" && (oe.value = R), o = "", e.changed();
  };
  async function Oe(D, P) {
    if (s) return;
    const R = DC(oe.value);
    if (R === null || !UC(R)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const J = { artist: D, release: P.id, price: R.toString(), issued: e.now() }, ae = await e.sign(D, OC(J));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", wl({ request: J, signature: ae })), o = R > 0n ? `Price set ✓ “${P.title}” now costs ${ta(R)} STX, paid straight to this wallet.` : `“${P.title}” is free again ✓`, me = null, O(D, !0);
    } catch (J) {
      o = J.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const Nt = (D) => `${location.origin}${location.pathname}?release=${D}`;
  function Ne(D) {
    G = { for: D, loading: !0 }, ge = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(D)).then(
      (P) => {
        const R = Array.isArray(P == null ? void 0 : P.songs) ? P.songs.filter((J) => Number.isSafeInteger(J == null ? void 0 : J.id) && typeof J.title == "string") : null;
        G = R ? { for: D, songs: R, more: !!P.more } : { for: D, error: "Your songs could not be read right now." };
      },
      (P) => {
        G = { for: D, error: P.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function O(D, P = !1) {
    !P && (ie == null ? void 0 : ie.for) === D && e.now() - ie.at < 6e4 || (ie = { for: D, list: (ie == null ? void 0 : ie.for) === D ? ie.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(D)).then((R) => {
      Array.isArray(R == null ? void 0 : R.releases) && (ie = { for: D, list: R.releases.filter(Id), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function te(D) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const P = V.value.trim().replace(/^#/, ""), R = O1({ title: Je.value.trim(), subtitle: T.value.trim(), tracks: [...ge], cover: P ? Number(P) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const J = { artist: D, hash: D1(R), issued: e.now() }, ae = await e.sign(D, HC(J));
        s = "Releasing…", e.changed();
        const et = await e.json("/radio/release/create", wl({ definition: R, request: J, signature: ae }));
        o = `${et.existing ? "Already released" : "Released"} ✓ “${et.title}”. Its link is below.`, ge = [], Je.value = "", V.value = "", e.audition.stop(), O(D, !0);
      } catch (P) {
        o = P.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const Ae = () => {
    queueMicrotask(() => e.audition.stop());
  }, pe = /* @__PURE__ */ new Set();
  function le(D) {
    const P = ge.map((rt) => D.find((jt) => jt.id === rt)).filter((rt) => !!rt), R = V.value.trim().replace(/^#/, ""), J = /^\d{1,9}$/.test(R) ? Number(R) : null, ae = e.art.cover(J), et = P[0] ? e.art.song(P[0].id, !0) : null, Pe = Ee("div", "", "ppp-release-preview");
    Pe.append(Ee("p", "How it will look", "ppp-featured__h"));
    const De = Ee("p", "", "ppp-release-in__h"), Te = Ee("b", Je.value.trim() || "Untitled"), Be = Ee("span", `${T.value.trim() || e.who(e.main())} · ${P.length} ${P.length === 1 ? "song" : "songs"}`);
    De.append(Te, Be);
    const Ce = Ee("div", "", "ppp-rel-top");
    Ce.append(ml(J ? ae : et || "", "💿", "", "is-cover"), De), Pe.append(Ce, C(P.map((rt) => ({ id: rt.id, title: rt.title })), ae));
    const Ze = P.filter((rt) => e.art.song(rt.id, !0) === null).length, Ye = [];
    J && !ae && Ye.push(`Looking for an image in #${J}… If none appears, that inscription is not a picture.`), Ze && Ye.push(`Finding artwork for ${Ze} ${Ze === 1 ? "song" : "songs"}…`), !Ze && P.some((rt) => e.art.song(rt.id, !1) === "") && Ye.push(`A numbered square is a song with no artwork of its own${ae ? ": it shows the cover, dimmed" : ""}.`);
    for (const rt of Ye) Pe.append(Ee("p", rt, "ppp-mute"));
    return Je.oninput = () => {
      Te.textContent = Je.value.trim() || "Untitled";
    }, T.oninput = () => {
      Be.textContent = `${T.value.trim() || e.who(e.main())} · ${P.length} ${P.length === 1 ? "song" : "songs"}`;
    }, V.onchange = () => e.changed(), Pe;
  }
  function $e() {
    var R;
    const D = e.main();
    if (!t || !D)
      return G && (G = null, ge = [], Ae()), null;
    const P = [Ee("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (G && G.for !== D && (G = null, ge = [], pe.clear(), Ae()), !G) P.push(Bn("Show the songs in my wallet", () => Ne(D), "primary"));
    else if (G.loading) P.push(Ee("p", "Reading your wallet…", "ppp-cyan"));
    else if (G.error) P.push(Ee("p", G.error, "ppp-warn"), Bn("Try again", () => Ne(D)));
    else if (!G.songs.length) P.push(Ee("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      P.push(Ee("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const J = Ee("div", "", "ppp-release-songs");
      for (const Pe of G.songs) {
        const De = ge.indexOf(Pe.id), Te = Ee("div", "", "ppp-release-song" + (De >= 0 ? " is-on" : "")), Be = e.audition.state(Pe.id);
        Be !== "idle" && pe.add(Pe.id);
        const Ce = Bn(Be === "playing" ? "❚❚" : Be === "loading" ? "…" : "▶", () => e.audition.toggle(Pe.id), "ppp-release-hear" + (Be === "playing" ? " is-on" : ""));
        Ce.setAttribute("aria-label", Be === "playing" ? `Stop ${Pe.title}` : `Listen to ${Pe.title}`), Ce.title = Be === "error" ? "This song could not be played just now" : Be === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const Ze = e.art.song(Pe.id, De >= 0 || pe.has(Pe.id)), Ye = Bn("", () => {
          ge = De >= 0 ? ge.filter((rt) => rt !== Pe.id) : [...ge, Pe.id], e.changed();
        }, "ppp-release-pick");
        Ye.setAttribute("aria-pressed", String(De >= 0)), Ye.append(Ee("i", De >= 0 ? String(De + 1) : "+"), Ee("b", Pe.title), Ee("span", Be === "error" ? "could not play" : `${Pe.artist ? Pe.artist + " · " : ""}#${Pe.id}`, Be === "error" ? "ppp-warn" : "")), Te.append(Ce, ml(Ze || "", Ze === "" ? "♪" : "", ""), Ye), J.append(Te);
      }
      P.push(J), G.more && P.push(Ee("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !T.value && ge.length && (T.value = ((R = G.songs.find((Pe) => Pe.id === ge[0])) == null ? void 0 : R.artist) || "");
      const ae = ge.length === 0 ? "release" : ge.length === 1 ? "single" : ge.length <= 6 ? "EP" : "album", et = Bn(ge.length ? `Sign and release this ${ae} · ${ge.length} ${ge.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void te(D), "primary");
      et.disabled = !ge.length || !!s, P.push(Je, T, V), ge.length && P.push(le(G.songs)), P.push(et);
    }
    if (s && P.push(Ee("p", s, "ppp-cyan")), o && !a && P.push(Ee("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), O(D), (ie == null ? void 0 : ie.for) === D && ie.list.length) {
      P.push(Ee("p", "Your releases", "ppp-featured__h"));
      for (const J of ie.list) {
        const ae = Ee("div", "", "ppp-release-row"), et = Ee("span", "", "ppp-release-row__t"), Pe = BigInt(/^\d{1,12}$/.test(J.price ?? "") ? J.price : "0"), De = Pe > 0n ? ` · ${ta(Pe)} STX · ${(J.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (et.append(Ee("b", J.title), Ee("span", `${Iy(J)} · added by ${J.added.toLocaleString()} ${J.added === 1 ? "player" : "players"}${De}`)), ae.append(et, Ir("release-link:" + J.id, "Copy link", () => Nt(J.id), "tiny", e.changed)), n.sales) {
          const Be = Bn("Price", () => Re(J.id, "price", Pe > 0n ? ta(Pe) : ""), "tiny");
          Be.setAttribute("aria-expanded", String((me == null ? void 0 : me.id) === J.id && me.what === "price")), ae.append(Be);
        }
        if (n.copies && e.copies) {
          const Be = Bn("Send copies", () => Re(J.id, "copies"), "tiny");
          Be.setAttribute("aria-expanded", String((me == null ? void 0 : me.id) === J.id && me.what === "copies")), ae.append(Be);
        }
        if (P.push(ae), (me == null ? void 0 : me.id) !== J.id) continue;
        const Te = Ee("div", "", "ppp-release-way");
        if (me.what === "price" && n.sales) {
          const Be = Bn("Sign this price", () => void Oe(D, J), "primary");
          Be.disabled = !!s, Te.append(
            Ee("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            oe,
            Be
          );
        } else me.what === "copies" && n.copies && e.copies && Te.append(...e.copies(D, { id: J.id, title: J.title }));
        Te.childNodes.length && P.push(Te);
      }
    }
    return P;
  }
  return { sync: q, albums: b, banner: M, manage: ee, fold: $e, wantsArt: () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(G != null && G.songs) && !!e.main()), enabled: () => t === !0 };
}
const Ld = "xtrata.radio.replace.v1", Rn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Os = (e, t, n = "") => {
  const r = Rn("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ly = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function jC(e) {
  let n = (() => {
    try {
      const S = JSON.parse(e.store.get(Ld) || "null");
      return S && typeof S.old == "string" ? S : null;
    } catch {
      return null;
    }
  })();
  const r = (S) => {
    n = S, e.store.set(Ld, S ? JSON.stringify(S) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function c(S) {
    o || (s == null ? void 0 : s.for) === S && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(S) + "&limit=1").then(
      (m) => {
        s = { for: S, n: Number.isSafeInteger(m == null ? void 0 : m.total) ? m.total : null, at: Date.now() };
      },
      () => {
        s = { for: S, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, f = () => !!(n != null && n.removed);
  function u(S) {
    S.listening && (i = "", r({ old: S.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function y(S) {
    var B;
    if (!n) return null;
    n.removed && S.listening === n.old && (n = { old: n.old }, e.store.set(Ld, JSON.stringify(n)));
    const m = [], E = (K, Z) => m.push(Rn("p", `Replacing your old player · step ${K} of 3 · ${Z}`, "ppp-cyan")), _ = () => Os("Stop · keep my old player", g, "quiet");
    if (S.listening && S.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      m.push(Rn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), S.phrase && !S.backedUp ? m.push(Rn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Os("Back up my player · 24 words", e.backup, "primary")) : S.backedUp && m.push(Rn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const K = S.passkeyName ? `the one called “${S.passkeyName}”` : "the newest one";
      return m.push(Rn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${K}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), m.push(Os("Done", g, "quiet")), m;
    }
    if (!S.listening || n.removed)
      return n.removed ? (E(3, "claim your new player"), m.push(Rn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), m.push(Os("Hide this", g, "quiet")), m) : null;
    if (c(n.old), S.step === "locked" || S.step === "intro")
      return E(1, "empty it"), m.push(Rn("p", "Unlock your old player so it can be emptied."), Os("Unlock my old player", e.unlock, "primary"), _()), m;
    const H = e.keepBoth(S), A = (K) => (E(1, "empty it"), m.push(Rn("p", K, "ppp-warn")), H && m.push(Os("Keep both players instead", () => {
      g(), H();
    }, "primary")), m.push(_()), m);
    if (S.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return E(1, "empty it"), m.push(Rn("p", "Checking what this player has…", "ppp-mute"), _()), m;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((B = S.award) == null ? void 0 : B.state) === "claimed" && S.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (S.depositPending || S.entries.some((K) => ["prepared", "signed", "unknown", "pending"].includes(String(K.status))))
      return E(1, "empty it"), m.push(Rn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), _()), m;
    if (S.balance === void 0)
      return E(1, "empty it"), m.push(Rn("p", "Checking what it holds…", "ppp-mute"), _()), m;
    if (S.balance > e.dust(S))
      return E(1, "empty it"), m.push(Rn("p", `It holds ${Ly(S.balance)} STX. Send it back${S.returnTo ? ` to ${e.who(S.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), S.returnTo || S.gift ? m.push(Os("Send everything back", e.returnAll, "primary")) : m.push(Rn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Os("Connect Stacks wallet", sp, "primary")), m.push(_()), m;
    E(2, "remove it from this device"), m.push(Rn("p", S.balance > 0n ? `Empty ✓ (the ${Ly(S.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), m.push(Rn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const I = Os(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (K) => {
        i = /cancel/i.test((K == null ? void 0 : K.message) || "") ? "" : (K == null ? void 0 : K.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return I.disabled = a || !!S.busy, m.push(I, _()), i && m.push(Rn("p", i, "ppp-warn")), m;
  }
  return { active: d, claiming: f, start: u, stop: g, lines: y };
}
const Cy = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, RC = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, zC = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, Ty = { cd: "CD", vinyl: "Vinyl" }, Cd = 1e4, Td = { description: 1e3, credits: 1e3, genre: 40 }, ye = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, _n = (e, t, n, r) => {
  const s = ye("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, VC = 5 * 6e4, Bd = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), GC = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", By = { single: "Single", ep: "EP", album: "Album" }, ec = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, _d = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= V1 && r <= G1 ? r.toString() : null;
}, KC = (e) => e === "0" ? "" : ec(e).replace(/ STX$/, ""), ti = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, XC = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Md = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale" });
function YC(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, c = !1, d = !1, f = null, u = -1 / 0, g = !1, y, S = "closed", m = Md(), E = null, _ = "", H = "", A = "", I = null, B = 0, K = "";
  xc(() => {
    r != null && r.length && (B++, Nt());
  });
  const Z = () => {
    B++, Nt();
  }, re = (O) => {
    O !== y && (y = O, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: O } })));
  };
  async function q(O) {
    var $e, ot, D, P;
    if (g) return;
    g = !0;
    const [te, Ae, pe, le] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(O)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(O)}`),
      f ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      S !== "closed" ? t.json(`/radio/release/images?wallet=${encodeURIComponent(O)}`) : Promise.resolve(null)
    ]);
    if (g = !1, O === n) {
      if (u = t.now(), te.status === "fulfilled" && Array.isArray(($e = te.value) == null ? void 0 : $e.songs) ? (r = te.value.songs.filter((R) => Number.isSafeInteger(R == null ? void 0 : R.id) && typeof (R == null ? void 0 : R.title) == "string").map((R) => ({ id: R.id, title: R.title, artist: typeof R.artist == "string" ? R.artist : "" })), i = !1) : i = !0, Ae.status === "fulfilled" && Array.isArray((ot = Ae.value) == null ? void 0 : ot.releases) ? (s = Ae.value.releases, a = !1) : a = !0, pe.status === "fulfilled" && pe.value) {
        const R = /* @__PURE__ */ new Map();
        for (const J of Array.isArray((D = pe.value) == null ? void 0 : D.tracks) ? pe.value.tracks : []) {
          const ae = Number(J == null ? void 0 : J.id);
          Number.isSafeInteger(ae) && R.set(ae, { plays: Number.isFinite(J == null ? void 0 : J.paid_plays) ? J.paid_plays : null, likes: Number.isFinite(J == null ? void 0 : J.onchain_likes) ? J.onchain_likes : null });
        }
        f = R, c = !1;
      } else pe.status === "rejected" && (c = !0);
      le.status === "fulfilled" && le.value ? Array.isArray((P = le.value) == null ? void 0 : P.images) ? (o = le.value.images.filter((R) => Number.isSafeInteger(R)), d = !1) : d = !0 : le.status === "rejected" && (d = !0), B++, t.changed();
    }
  }
  const b = () => {
    u = -1 / 0, t.changed();
  }, C = (O) => /Cancelled in the listening wallet|cancel/i.test((O == null ? void 0 : O.message) ?? "");
  async function M(O, te) {
    var Ae;
    if (!_) {
      if (!t.signEdition) {
        A = "Signing is not available here.", Z();
        return;
      }
      _ = O, A = "", H = "", Z();
      try {
        return await te();
      } catch (pe) {
        A = C(pe) ? "Not signed. Nothing changed." : (pe == null ? void 0 : pe.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        _ = "", (Ae = t.show) == null || Ae.call(t, "masters"), Z();
      }
    }
  }
  function N() {
    const O = m, te = Number(O.size), Ae = O.free ? "0" : _d(O.price), pe = ($e) => (A = $e, Z(), null);
    if (!O.tracks.length) return pe("Choose at least one song.");
    if (!O.title.trim()) return pe("Give it a title.");
    if (O.cover === null) return pe("Choose a cover.");
    if (!Number.isSafeInteger(te) || te < 1 || te > Cd) return pe(`Copies: 1 to ${Cd.toLocaleString()}.`);
    if (Ae === null) return pe("A price is free, or 0.1 to 1,000 STX.");
    const le = Object.fromEntries(["genre", "description", "credits"].map(($e) => [$e, O[$e].trim()]).filter(([, $e]) => $e));
    return {
      draft: { artist: n, title: O.title.trim(), format: O.format, tracks: O.tracks, cover: O.cover, explicit: [], size: te, notes: le },
      terms: { price: Ae, status: O.start, inShop: O.inShop }
    };
  }
  async function ee() {
    const O = N();
    if (!(!O || _)) {
      _ = "Checking your edition…", A = "", Z();
      try {
        E = await t.json("/radio/release/edition/prepare", Bd({ draft: O.draft })), S = "review";
      } catch (te) {
        A = (te == null ? void 0 : te.message) || "Your edition could not be checked just now.";
      } finally {
        _ = "", Z();
      }
    }
  }
  async function G() {
    var pe;
    const O = N();
    if (!O || !E) return;
    const te = E.content, Ae = await M("Waiting for your player…", async () => {
      var $e;
      ($e = t.show) == null || $e.call(t, "you");
      const le = await t.signEdition("create", te, O.terms);
      return _ = "Saving your edition…", Z(), t.json("/radio/release/edition/create", Bd({ content: le.content, signature: le.signature, terms: le.terms, termsSignature: le.termsSignature }));
    });
    if (!Ae) {
      A && /changed since|would now be/.test(A) && (S = "form");
      return;
    }
    H = `Made ✓ ${((pe = Ae == null ? void 0 : Ae.edition) == null ? void 0 : pe.label) ?? E.name}. ${O.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, S = "closed", m = Md(), E = null, b();
  }
  async function ge(O, te) {
    var ot, D;
    const Ae = O.edition, pe = { price: Ae.terms.price, status: Ae.terms.status, inShop: Ae.terms.inShop, ...te }, le = await M("Waiting for your player…", async () => {
      var R;
      (R = t.show) == null || R.call(t, "you");
      const P = await t.signEdition("terms", Ae.content, pe);
      return _ = "Saving…", Z(), t.json("/radio/release/edition/terms", Bd({ request: P.terms, signature: P.termsSignature }));
    });
    if (!le) return;
    I = null;
    const $e = ((D = (ot = le == null ? void 0 : le.edition) == null ? void 0 : ot.terms) == null ? void 0 : D.status) ?? pe.status;
    H = $e === "ended" ? `${Ae.label} has ended. No more copies will be sold.` : `Saved ✓ ${Ae.label}: ${ec(pe.price)}, ${$e === "on-sale" ? "on sale" : "paused"}${pe.inShop ? ", in the shop" : ""}.`, b();
  }
  function ie(O) {
    const te = ye("span", "mst-art"), Ae = O ? vc(String(O)) : "";
    if (Ae) {
      const pe = document.createElement("img");
      pe.src = Ae, pe.alt = "", pe.decoding = "async", te.append(pe);
    }
    return te;
  }
  function Je(O) {
    const te = ye("li", "mst-song"), Ae = _n("mst-play", "", () => t.play(O.id));
    Ae.setAttribute("aria-label", `Play ${O.title}`);
    const pe = ye("span", "mst-txt");
    pe.append(ye("b", "", O.title), ye("small", "", [O.artist, `#${O.id}`].filter(Boolean).join(" · ")));
    const le = f == null ? void 0 : f.get(O.id), $e = ye("span", "mst-stats");
    return f && le ? ($e.append(ye("span", "", le.plays === null ? "▶ –" : `▶ ${le.plays.toLocaleString()}`), ye("span", "", le.likes === null ? "♥ –" : `♥ ${le.likes.toLocaleString()}`)), $e.title = `${le.plays === null ? "Paid plays unavailable" : ti(le.plays, "paid play")} · ${le.likes === null ? "likes unavailable" : ti(le.likes, "like")}`) : (c || f) && $e.append(ye("span", "mst-mute", "Plays unavailable")), Ae.append(ie(O.id), pe, $e), te.append(Ae), te;
  }
  function T(O) {
    var $e;
    const te = ye("li", "mst-rel"), Ae = ye("span", "mst-txt"), pe = O.tracks.length;
    Ae.append(ye("b", "", O.title), ye("small", "", `${GC(pe)} · ${ti(pe, "song")}`));
    const le = ye("span", "mst-facts");
    return le.append(ye("span", "mst-price", ec(O.price))), O.price !== "0" && le.append(ye("span", "", `${ti(O.sold, "sold", "sold")}`)), le.append(ye("span", "", `In ${ti(O.added, "player")}`)), te.append(ie(O.cover ?? (($e = O.tracks[0]) == null ? void 0 : $e.id)), Ae, le), te;
  }
  function V(O) {
    const te = O.edition, Ae = te.content, pe = te.terms, le = ye("li", "mst-ed");
    le.dataset.ed = O.id;
    const $e = ye("div", "mst-rel"), ot = ye("span", "mst-txt");
    ot.append(ye("b", "", Ae.title), ye("small", "", `${te.name} · ${Ty[Ae.format]} · ${By[Ae.kind]} · ${ti(Ae.tracks.length, "song")}`));
    const D = ye("span", "mst-facts");
    D.append(ye("span", "mst-price", ec(pe.price)), ye("span", "", `${te.sold.toLocaleString()} of ${Ae.size.toLocaleString()} sold`));
    const P = pe.status === "ended" ? XC[pe.endedReason ?? "artist"] : pe.status === "on-sale" ? pe.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (D.append(ye("span", `mst-state mst-${pe.status}`, P)), $e.append(ie(Ae.cover), ot, D), le.append($e), pe.status === "ended") return le;
    const R = ye("div", "mst-acts"), J = !!_;
    if ((I == null ? void 0 : I.id) === O.id && I.step === "price") {
      const ae = ye("label", "mst-inline"), et = ye("input", "mst-in");
      et.inputMode = "decimal", et.value = I.price, et.dataset.k = `price-${O.id}`, et.placeholder = "0 = free", et.setAttribute("aria-label", "New price in STX (0 for free)"), et.oninput = () => {
        I && (I.price = et.value);
      }, ae.append(et, ye("span", "mst-unit", "STX")), R.append(ae, _n("mst-go", "Sign new price", () => {
        const Pe = (I == null ? void 0 : I.price.trim()) ?? "", De = Pe === "" || Pe === "0" ? "0" : _d(Pe);
        if (De === null) {
          A = "A price is free (0), or 0.1 to 1,000 STX.", Z();
          return;
        }
        ge(O, { price: De });
      }, `save-${O.id}`), _n("mst-ghost", "Keep it", () => {
        I = null, Z();
      }));
    } else (I == null ? void 0 : I.id) === O.id && I.step === "end" ? R.append(
      ye("span", "mst-warn", `End it for good? The ${te.remaining.toLocaleString()} unsold ${te.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      _n("mst-danger", "End for good", () => void ge(O, { status: "ended" })),
      _n("mst-ghost", "Keep it", () => {
        I = null, Z();
      })
    ) : R.append(
      _n("mst-ghost", "Change price", () => {
        I = { id: O.id, step: "price", price: KC(pe.price) || "0" }, A = "", Z();
      }, `price-open-${O.id}`),
      _n("mst-ghost", pe.status === "on-sale" ? "Pause" : "Put on sale", () => void ge(O, { status: pe.status === "on-sale" ? "paused" : "on-sale" })),
      _n("mst-ghost", pe.inShop ? "Take out of shop" : "Put in shop", () => void ge(O, { inShop: !pe.inShop })),
      _n("mst-ghost mst-end", "End…", () => {
        I = { id: O.id, step: "end", price: "" }, A = "", Z();
      })
    );
    for (const ae of R.querySelectorAll("button")) ae.disabled = J;
    return le.append(R), le;
  }
  function oe(O, te, Ae) {
    const pe = ye("div", "mst-f"), le = ye("span", "mst-fl", O);
    return pe.append(le, Ae), te && pe.append(ye("small", "mst-hint", te)), pe;
  }
  function me(O, te, Ae = "", pe = !1) {
    const le = ye(pe ? "textarea" : "input", "mst-in");
    return le.maxLength = te, le.value = String(m[O]), le.placeholder = Ae, le.dataset.k = `d-${O}`, le.oninput = () => {
      m[O] = le.value;
    }, le;
  }
  function Re(O, te) {
    const Ae = ye("div", "mst-seg");
    Ae.setAttribute("role", "radiogroup");
    for (const [pe, le] of te) {
      const $e = _n("mst-segb", le, () => {
        m[O] = pe, Z();
      }, `d-${O}-${pe}`);
      $e.setAttribute("role", "radio"), $e.setAttribute("aria-checked", String(m[O] === pe)), Ae.append($e);
    }
    return Ae;
  }
  function Oe() {
    var De;
    const O = ye("section", "mst-make");
    if (O.setAttribute("aria-label", "Make an edition"), S === "review" && E) {
      const Te = E.content, Be = m, Ce = Be.free ? "Free" : ec(_d(Be.price) ?? "x");
      O.append(ye("h4", "mst-mh", "Check your edition"));
      const Ze = ye("div", "mst-rel"), Ye = ye("span", "mst-txt");
      Ye.append(ye("b", "", Te.title), ye("small", "", `${E.name} · ${Ty[Te.format]} · ${By[Te.kind]}`)), Ze.append(ie(Te.cover), Ye);
      const rt = ye("ol", "mst-tl");
      for (const An of Te.tracks) rt.append(ye("li", "", ((De = r == null ? void 0 : r.find((Vn) => Vn.id === An)) == null ? void 0 : De.title) ?? `#${An}`));
      const jt = ye("ul", "mst-sum");
      for (const An of [
        `${Te.size.toLocaleString()} ${Te.size === 1 ? "copy" : "copies"}, numbered 1 to ${Te.size.toLocaleString()}. One per player.`,
        `${Ce}${Ce === "Free" ? "" : " each, paid straight to this player"}. ${Be.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${Be.inShop ? ", in the Xtrata record shop" : ""}.`,
        Te.art.length ? `Includes ${ti(Te.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) jt.append(ye("li", "", An));
      O.append(Ze, rt, jt, ye("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const ln = ye("div", "mst-acts");
      return ln.append(_n("mst-go", "Sign in my player", () => void G(), "sign"), _n("mst-ghost", "Back", () => {
        S = "form", E = null, A = "", Z();
      })), O.append(ln), O;
    }
    O.append(ye("h4", "mst-mh", "New edition"));
    const te = ye("ol", "mst-pick");
    for (const Te of r ?? []) {
      const Be = m.tracks.indexOf(Te.id), Ce = _n(`mst-pk${Be >= 0 ? " on" : ""}`, "", () => {
        m.tracks = Be >= 0 ? m.tracks.filter((Ye) => Ye !== Te.id) : [...m.tracks, Te.id], m.cover !== null && !m.tracks.includes(m.cover) && !(o ?? []).includes(m.cover) && (m.cover = null), m.cover === null && m.tracks.length && !(o ?? []).length && (m.cover = m.tracks[0]), A = "", Z();
      }, `pick-${Te.id}`);
      Ce.setAttribute("aria-pressed", String(Be >= 0)), Ce.append(ye("span", "mst-no", Be >= 0 ? String(Be + 1) : "+"), ie(Te.id), ye("span", "mst-pkt", Te.title));
      const Ze = ye("li");
      Ze.append(Ce), te.append(Ze);
    }
    O.append(oe("Songs", "Tap them in the order they play. Tap again to take one out.", te)), O.append(oe("Title", "", me("title", 60, "Name of the release"))), O.append(oe("Format", "CD and vinyl are separate editions, each numbered on its own.", Re("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const Ae = ye("div", "mst-covers"), pe = [.../* @__PURE__ */ new Set([...m.tracks, ...o ?? []])];
    for (const Te of pe) {
      const Be = _n(`mst-cv${m.cover === Te ? " on" : ""}`, "", () => {
        m.cover = Te, A = "", Z();
      }, `cover-${Te}`);
      Be.setAttribute("aria-pressed", String(m.cover === Te)), Be.setAttribute("aria-label", m.tracks.includes(Te) ? `Cover: the artwork of song #${Te}` : `Cover: image #${Te}`), Be.append(ie(Te), ye("small", "", `#${Te}`)), Ae.append(Be);
    }
    const le = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : pe.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    O.append(oe("Cover", le, Ae));
    const $e = me("size", 5);
    $e.inputMode = "numeric", O.append(oe("Copies", `1 to ${Cd.toLocaleString()}. Each copy is numbered. Fixed for good.`, $e));
    const ot = ye("div", "mst-inline"), D = ye("label", "mst-check"), P = ye("input");
    if (P.type = "checkbox", P.checked = m.free, P.dataset.k = "d-free", P.onchange = () => {
      m.free = P.checked, Z();
    }, D.append(P, document.createTextNode(" Free")), !m.free) {
      const Te = me("price", 12, "1");
      Te.inputMode = "decimal", ot.append(Te, ye("span", "mst-unit", "STX"));
    }
    ot.append(D), O.append(oe("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", ot));
    const R = ye("details", "mst-more");
    R.dataset.k = "d-more", R.append(
      ye("summary", "", "Notes (optional)"),
      oe("Genre", "", me("genre", Td.genre, "e.g. Chiptune")),
      oe("About it", "", me("description", Td.description, "A few words for the shop", !0)),
      oe("Credits", "", me("credits", Td.credits, "Who made it", !0))
    ), (m.genre || m.description || m.credits) && (R.open = !0), O.append(R);
    const J = ye("label", "mst-check"), ae = ye("input");
    ae.type = "checkbox", ae.checked = m.inShop, ae.dataset.k = "d-shop", ae.onchange = () => {
      m.inShop = ae.checked;
    }, J.append(ae, document.createTextNode(" List it in the Xtrata record shop")), O.append(oe("Start", "", Re("start", [["on-sale", "On sale"], ["paused", "Paused"]])), J);
    const et = ye("div", "mst-acts"), Pe = _n("mst-go", "Check edition", () => void ee(), "check");
    return Pe.disabled = !!_, et.append(Pe, _n("mst-ghost", "Cancel", () => {
      S = "closed", A = "", Z();
    })), O.append(et), O;
  }
  function Nt() {
    var P;
    const O = JSON.stringify([B, n, !!r, i, a]);
    if (O === K && e.childElementCount) return;
    K = O;
    const te = document.activeElement, Ae = te && e.contains(te) ? te.dataset.k : void 0, pe = te instanceof HTMLInputElement || te instanceof HTMLTextAreaElement ? [te.selectionStart, te.selectionEnd] : null, le = (P = e.querySelector('[data-k="d-more"]')) == null ? void 0 : P.open, $e = [];
    if ($e.push(ye("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const R = ye("p", "mst-warn", "Your masters could not be read just now. ");
      R.append(_n("mst-again", "Try again", b)), $e.push(R);
    } else if (r) {
      const R = ye("ol", "mst-songs");
      for (const J of r) R.append(Je(J));
      $e.push(ye("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), R);
    }
    if ($e.push(ye("h3", "mst-h", "Your editions")), _ && $e.push(ye("p", "mst-work", _)), A && $e.push(ye("p", "mst-warn", A)), H && !_ && $e.push(ye("p", "mst-ok", H)), S !== "closed" && (r != null && r.length)) $e.push(Oe());
    else if (r != null && r.length) {
      const R = _n("mst-go mst-new", "Make an edition", () => {
        S = "form", H = "", A = "", (o === null || d) && t.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((J) => {
          o = Array.isArray(J == null ? void 0 : J.images) ? J.images : [], d = !Array.isArray(J == null ? void 0 : J.images);
        }, () => {
          d = !0;
        }).finally(Z), Z();
      }, "new");
      t.signEdition || (R.disabled = !0), $e.push(R);
    }
    const ot = (s ?? []).filter((R) => R.edition), D = (s ?? []).filter((R) => !R.edition);
    if (a && !s) $e.push(ye("p", "mst-warn", "Your editions could not be read just now."));
    else if (ot.length) {
      const R = ye("ol", "mst-eds");
      for (const J of ot) R.append(V(J));
      $e.push(R);
    } else s && S === "closed" && $e.push(ye("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (D.length) {
      const R = ye("ol", "mst-rels");
      for (const J of D) R.append(T(J));
      $e.push(ye("h3", "mst-h", "Earlier releases"), R);
    }
    if (e.replaceChildren(...$e), le) {
      const R = e.querySelector('[data-k="d-more"]');
      R && (R.open = !0);
    }
    if (Ae) {
      const R = e.querySelector(`[data-k="${CSS.escape(Ae)}"]`);
      if (R == null || R.focus(), pe && (R instanceof HTMLInputElement || R instanceof HTMLTextAreaElement))
        try {
          R.setSelectionRange(pe[0], pe[1]);
        } catch {
        }
    }
  }
  function Ne(O) {
    if (O !== n && (n = O, r = null, s = null, o = null, i = a = d = !1, u = -1 / 0, S = "closed", m = Md(), E = null, I = null, H = A = "", B++, e.replaceChildren()), !O) {
      re(!1);
      return;
    }
    !g && !_ && t.now() - u > VC && q(O), re(!!(r != null && r.length)), r != null && r.length && Nt();
  }
  return { render: Ne };
}
const qC = [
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
function WC(e) {
  for (const [t, n] of qC) if (n.test(e)) return t;
  return null;
}
const K1 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), X1 = (e) => /Android/.test(e);
function ZC(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : K1(t) ? "x-safari-" + n.href : X1(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const JC = (e) => K1(e) ? "Safari" : X1(e) ? "Chrome" : "your browser", na = "Xtrata Music player", QC = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function _y(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: na, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((c) => !!c))];
  for (const c of s) {
    const d = e.standIn === c && QC.has(e.step);
    r.push({
      action: "linked",
      main: c,
      label: `${na} · ${t(c)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(c)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: na, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: na, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: na, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: na, detail: "Open on this device." });
    }
  return r;
}
const Nd = "xtrata.radio.novice", Y1 = "xtrata.radio.novice.previewed.v1", My = 6 * 6e4;
function eT(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Nd, r), n = r;
    else {
      if (r === "0")
        return t.set(Nd, null), { on: !1, preview: !1 };
      n = t.get(Nd);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const tT = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Ny = (e) => tT.test(e ?? ""), nT = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, rT = {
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
}, sT = (e, t) => rT[e] ?? t;
function oT(e, t) {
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
const iT = "Make your player once, with Face ID or your fingerprint, and the music starts.", aT = "Checking your player…", Kf = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function q1(e) {
  try {
    const t = JSON.parse(e.get(Y1) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function cT(e, t) {
  const n = q1(e).filter((r) => r !== t);
  n.push(t), e.set(Y1, JSON.stringify(n.slice(-50)));
}
function Hd(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Kf(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Kf();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > My ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > My ? { ...e, phase: "done" } : e;
  }
}
const bl = (e) => e.phase === "open" || e.phase === "playing";
function lT(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const uT = [100, 250, 500, 1e3], dT = (e, t = rs) => BigInt(e) * er(t);
function fT(e, t = rs, n = 0n) {
  const r = Rs - e - n;
  return r > 0n ? Number(r / er(t)) : 0;
}
function hT(e, t = rs, n = 0n) {
  const r = e === void 0 ? 0 : fT(e, t, n);
  return uT.map((s) => ({ plays: s, stx: dT(s, t), fits: e !== void 0 && s <= r }));
}
const pT = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, gT = (e) => pT[e.unit](e.amount), on = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Cl = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function yT(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${Cl(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${Cl(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${Cl(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function wT(e) {
  let t = null, n = 0, r = "stx";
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
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = hT(i.balance, i.fee, i.incoming);
    s(a);
    const c = lT(i.switches);
    (y = c.find((S) => S.id === r)) != null && y.on || (r = "stx");
    const d = [], f = on("h2", "ppp-connect__title", "Add plays");
    f.id = "ppp-restock-title", d.push(f), d.push(on("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Cl(i.playsLeft, "play", "plays")} left.`));
    const u = yT(i.done);
    if (u && d.push(on("p", "ppp-restock__done", u)), i.arriving)
      d.push(on("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(on("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((S) => S.fits))
      d.push(on("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const S = on("div", "ppp-restock__packs");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How many plays");
      for (const _ of a) {
        const H = on("button", "ppp-restock__pack" + (_.plays === n ? " is-on" : ""));
        H.type = "button", H.disabled = !_.fits, H.setAttribute("aria-pressed", String(_.plays === n)), H.append(on("b", "", _.plays.toLocaleString()), on("span", "", "plays")), H.onclick = () => {
          n = _.plays, o();
        }, S.append(H);
      }
      d.push(S);
      const m = on("div", "ppp-restock__ways");
      m.setAttribute("role", "group"), m.setAttribute("aria-label", "How to pay");
      for (const _ of c) {
        const H = on("button", "ppp-restock__way" + (_.id === r ? " is-on" : ""));
        H.type = "button", H.disabled = !_.on, H.setAttribute("aria-pressed", String(_.id === r)), H.append(on("b", "", _.label), on("span", "", _.on ? _.blurb : "Soon")), H.onclick = () => {
          r = _.id, o();
        }, m.append(H);
      }
      d.push(m);
      const E = a.find((_) => _.plays === n);
      if (E && r === "stx") {
        const _ = on("div", "ppp-restock__pay"), H = gT({ unit: "microSTX", amount: E.stx }), A = on("p", "ppp-restock__amount");
        A.append("Send ", on("b", "", H), " to your player:"), _.append(A, on("p", "ppp-addr-full ppp-restock__addr", i.address));
        const I = on("div", "ppp-restock__row");
        I.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => Yr(E.stx), "")), _.append(I), _.append(on("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(_);
      }
    }
    d.push(on("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = on("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = on("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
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
const qr = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), mT = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function bT(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: mT(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function xT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = qr(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function ST(e, t, n = "", r = 60) {
  const s = qr(t).split(/\s+/).filter(Boolean), o = qr(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const c = qr(a.artist), d = qr(a.title), f = String(a.id);
    if (o && c !== o) continue;
    let u = 0, g = !0;
    for (const y of s) {
      const S = y.replace(/^#/, "");
      if (d.includes(y)) u += d.startsWith(y) ? 0 : 1;
      else if (/^\d+$/.test(S) && f === S) u += 0;
      else if (c.includes(y)) u += 2;
      else if (/^\d+$/.test(S) && f.startsWith(S)) u += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: a, rank: u });
  }
  return i.sort((a, c) => a.rank - c.rank || a.s.id - c.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const vr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Hy = 12, vT = 14, Py = (e) => [...e.trim()].length <= vT;
function AT(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = vr("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const c = vr("div", "hint"), d = vr("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), f = vr("ol", "likesList find-list");
  c.setAttribute("role", "status");
  const u = vr("div", "likesTools");
  u.append(a), t.artistsMount ? (e.replaceChildren(u, c, f), t.artistsMount.replaceChildren(d)) : e.replaceChildren(u, c, d, f), a.oninput = () => {
    s = a.value, y();
  };
  function g() {
    r === "loading" || r === "ready" || (r = "loading", y(), t.load().then((S) => {
      n = S, r = "ready", y();
    }, () => {
      r = "failed", y();
    }));
  }
  function y() {
    const S = t.locked();
    if (a.disabled = S, S) {
      if (c.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const I = vr("button", "find-back", "Back to My player");
        I.type = "button", I.onclick = () => t.leaveAlbum(), c.append(" ", I);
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
      const I = vr("button", "", "Try again");
      I.type = "button", I.onclick = () => {
        r = "idle", g();
      }, c.append(I), d.replaceChildren(), f.replaceChildren();
      return;
    }
    const m = xT(n), E = (I, B, K, Z = "", re = "") => {
      const q = vr("button", "find-chip" + (re ? " " + re : "") + (B ? " is-on" : ""), I);
      return q.type = "button", q.setAttribute("aria-pressed", String(B)), Z && (q.title = Z), q.onclick = K, q;
    }, _ = (I, B, K = "") => E(B, qr(I.name) === qr(o), () => {
      var Z;
      o = qr(I.name) === qr(o) ? "" : I.name, y(), o && t.artistsMount && ((Z = e.scrollIntoView) == null || Z.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${I.name}’s ${I.songs === 1 ? "song" : `${I.songs} songs`}`, K);
    if (t.grid) {
      const I = m.filter((Z) => Py(Z.name)), B = m.filter((Z) => !Py(Z.name)), K = i ? B : B.filter((Z) => qr(Z.name) === qr(o));
      d.replaceChildren(
        ...I.map((Z) => _(Z, Z.name)),
        ...B.length ? [E(i ? "Fewer artists" : `${B.length} more ${B.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, y();
        }, "", "find-more")] : [],
        ...K.map((Z) => _(Z, `${Z.name} · ${Z.songs}`, "find-chip--long"))
      );
    } else {
      const I = i ? m : m.slice(0, Hy);
      d.replaceChildren(
        ...I.map((B) => _(B, `${B.name} · ${B.songs}`)),
        ...m.length > Hy ? [E(i ? "Fewer artists" : `All ${m.length} artists`, !1, () => {
          i = !i, y();
        })] : []
      );
    }
    const H = ST(n, s, o), A = t.current();
    f.replaceChildren(...H.songs.map((I) => {
      var Z, re;
      const B = vr("li", "lrow" + (I.id === A ? " now" : "")), K = vr("button", "lt", I.title);
      if (K.type = "button", K.title = `Play “${I.title}”${I.artist ? ` by ${I.artist}` : ""}`, K.onclick = () => t.play(I.id), (Z = t.explicit) != null && Z.call(t, I.id)) {
        const q = vr("span", "exp", "E");
        q.title = "Explicit lyrics: only plays when you choose it", K.append(" ", q);
      }
      if ((re = t.liked) != null && re.call(t, I.id)) {
        const q = vr("span", "find-liked", "♥");
        q.title = "You like this song", q.setAttribute("role", "img"), q.setAttribute("aria-label", "Liked"), B.append(K, q);
      } else B.append(K);
      return B.append(vr("span", "find-by", `${I.artist ? I.artist + " · " : ""}#${I.id}`)), B;
    })), c.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${m.length.toLocaleString()} artists. Search, or pick an artist.` : H.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : H.total > H.songs.length ? `Showing ${H.songs.length} of ${H.total.toLocaleString()}. Type more to narrow it down.` : `${H.total} ${H.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: g, refresh: y };
}
function kT(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const Uy = (e, t, n) => C1(B1(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), ET = 317, $T = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, IT = 15 * 6e4, LT = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Pd(e, t) {
  return e.standalone ? null : t ? "prompt" : LT(e) ? "ios" : null;
}
const la = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function CT(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function TT(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const Ar = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, BT = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function _T(e, t, n = "safari") {
  const r = TT(n), s = Ar("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", la.title);
  const o = Ar("div", "a2hs-card"), i = Ar("div", "a2hs-head"), a = Ar("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const c = Ar("div");
  c.append(Ar("h2", "", la.title), Ar("p", "", la.body)), i.append(a, c);
  const d = Ar("ol", "a2hs-steps");
  r.steps.forEach((g, y) => {
    const S = Ar("li");
    S.append(Ar("i", "", String(y + 1)), Ar("span", "", g)), d.append(S);
  });
  const f = Ar("div", "a2hs-arrow");
  f.setAttribute("aria-hidden", "true"), f.append(BT(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = Ar("button", "a2hs-close", la.close);
  return u.type = "button", u.onclick = t, o.append(i, d, u), s.append(o, f), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function MT(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Pd(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", la.label), e.button.title = la.label, e.button.onclick = () => {
    var a;
    const i = Pd(e.env(), !!t);
    if (i === "prompt" && t) {
      const c = t;
      t = null;
      try {
        c.prompt();
      } catch {
      }
      o();
      return;
    }
    i === "ios" && !n && (n = _T(e.icon, s, CT(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Pd(e.env(), !!t) };
}
const Oy = document.getElementById("ppp");
Oy && NT(Oy);
function NT(e) {
  var hp;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = A2(), s = (l) => e.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const a = async (l, p) => {
    const w = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), h = await w.json().catch(() => ({}));
    if (!w.ok) throw new Error((h == null ? void 0 : h.error) || `Request failed (${w.status}).`);
    return h;
  }, c = XI({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => a("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await a("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var w;
      const p = (await a("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((w = p == null ? void 0 : p.find((h) => h.listening === l)) == null ? void 0 : w.main) ?? null;
    },
    saveLink: async (l) => {
      await a("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((ue, Le) => {
        i.addEventListener("load", () => ue(), { once: !0 }), setTimeout(() => Le(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const w = new p2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), h = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), z = (ue, Le) => h.has(ue) ? w.request(ue, Le) : Promise.race([
        w.request(ue, Le),
        new Promise((Se, it) => setTimeout(() => it(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await z("listening.status"), { request: z };
    },
    chain: {
      verify: fI,
      balance: pI,
      account: hI,
      owner: gI,
      broadcast: yI,
      transaction: wI,
      confirmedNonce: async (l) => {
        const p = await zo(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => yd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, w) => new Promise((h, z) => Vg({
      recipient: p,
      amount: w.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Ud(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ue) => h(ue.txId || ""),
      onCancel: () => z(new Error("Deposit cancelled. Nothing was sent.")),
      onError: z
    })),
    validate: mI,
    tabLock: (l) => new Promise((p) => {
      const w = navigator.locks;
      if (!(w != null && w.request)) {
        p(!0);
        return;
      }
      w.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (h) => {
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
    changed: () => tt(c.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, w;
      return S.funder(l, () => OI(l, zo), !!((w = (p = c.snapshot().gate) == null ? void 0 : p.gifts) != null && w.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await a("/radio/gift/for?wallet=" + encodeURIComponent(l)), w = p == null ? void 0 : p.gift;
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
      const w = await a("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (w == null ? void 0 : w.record) != "string" || typeof (w == null ? void 0 : w.signature) != "string" || !Number.isSafeInteger(w == null ? void 0 : w.cls) || !Number.isSafeInteger(w == null ? void 0 : w.number) || !Number.isSafeInteger(w == null ? void 0 : w.plays)) throw new Error("Unreadable award note.");
      return { cls: w.cls, number: w.number, plays: w.plays, record: w.record, signature: w.signature, name: typeof w.name == "string" ? w.name : null };
    },
    history: (l, p) => jI(l, (w) => zo(w), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const w = await a("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), h = Array.isArray(w == null ? void 0 : w.rows) ? w.rows.find((z) => (z == null ? void 0 : z.id) === p) : null;
      if (!h || typeof h.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: h.liked, by: Array.isArray(h.by) ? h.by.filter((z) => typeof z == "string") : h.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => ss(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, w, h, z, ue) => new Promise((Le, Se) => Vg({
    recipient: h,
    amount: z.toString(),
    memo: ue,
    stxAddress: w,
    network: new Ud(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (it) => Le(it.txId || ""),
    onCancel: () => Se(new Error(p)),
    onError: Se
  })), f = (l) => S.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void c.create({ quick: !0, another: !0 }) : null, u = (l) => f(l) && l.canForget ? () => {
    g.start(l), tt(c.snapshot());
  } : null, g = jC({
    json: a,
    unlock: () => void c.unlock(),
    returnAll: () => void c.returnFunds("all"),
    forget: () => c.forget(),
    backup: () => void c.backup(),
    keepBoth: (l) => f(l),
    who: (l) => Et(l),
    changed: () => tt(c.snapshot()),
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
  }), y = () => ({ quick: !!S.incomingStarter(), ...g.claiming() ? { another: !0 } : {} }), S = QL({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, w, h) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, w, h),
    sign: (l, p) => yd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => c.giftSent(l, p),
    claiming: (l) => c.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = c.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => f(l),
    replaceOld: (l) => u(l),
    album: { bind: (l) => c.bindAlbum(l), arrived: async (l, p, w, h) => {
      I.invalidate(), await c.albumArriving(l, p, w, h);
    } },
    who: (l) => Et(l),
    changed: () => tt(c.snapshot()),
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
      if (!Tn()) return;
      const p = c.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let E;
  const _ = (l) => {
    l !== E && (E = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, H = document.getElementById("mastersBox"), A = H ? YC(H, {
    json: a,
    now: Date.now,
    changed: () => tt(c.snapshot()),
    signEdition: (l, p, w) => c.signEdition(l, p, w),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, I = lC({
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
    changed: () => tt(c.snapshot())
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
  }, K = eT(location.search, B);
  K.on && (document.documentElement.dataset.novice = K.preview ? "preview" : "1");
  const Z = (l) => K.on && l.solo, re = K.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), q = re ? document.getElementById("album") : null, b = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void c.topUpAlbum(l),
    openPlayer: () => void c.openAlbum(0)
  }, C = q ? Ey(q, b) : null, M = FC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => yd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => c.signShelf(l, p),
    pay: (l, p, w, h) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, w, h),
    copies: (l, p) => {
      var w;
      return S.copies(l, p, ((w = c.snapshot().gate) == null ? void 0 : w.radioUrl) ?? null);
    },
    player: () => {
      const l = c.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => un(l, !0),
    who: (l) => Et(l),
    art: { song: (l, p) => p && vc(String(l)) || Sy(String(l)), cover: (l) => Ll(l) },
    audition: LC({
      changed: () => tt(c.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => tt(c.snapshot()),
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
  }), N = () => {
    const l = new Set(lr.map((p) => p.id));
    return [...lr, ...M.albums().filter((p) => !l.has(p.id))];
  }, ee = q ? MC(q) : null, G = "xtrata.radio.award.later.v1";
  let ge = "ready", ie = !1, Je = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(G) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), T = !1;
  const V = "xtrata.radio.tier.v1";
  let oe = (() => {
    const l = B.get(V);
    return gl(l) ? ui(l) : null;
  })();
  const me = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Re(l) {
    var z;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ue = null;
      try {
        ue = l.gift && !l.gift.player && l.gift.drop === "players" ? KL(BigInt(l.gift.amount)) : null;
      } catch {
        ue = null;
      }
      ((z = l.award) == null ? void 0 : z.state) === "claimed" && l.award.holds === !1 && (ue = null), ((ue == null ? void 0 : ue.id) ?? null) !== ((oe == null ? void 0 : oe.id) ?? null) && (oe = ue, B.set(V, ue ? ue.id : null));
    }
    const p = document.documentElement;
    oe ? p.dataset.tier = oe.id : delete p.dataset.tier;
    const w = document.querySelector("#ppp .ppp-head h3");
    if (!w) return;
    let h = w.querySelector(".ppp-tier");
    if (!oe) {
      h == null || h.remove();
      return;
    }
    h || (h = L("span", "", "ppp-tier"), w.append(h)), h.dataset.tier = oe.id, h.textContent = `${oe.mark} ${oe.name.toUpperCase()} PLAYER`, h.title = `A ${oe.name} player from the Xtrata Music giveaway`;
  }
  const Oe = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), Nt = document.getElementById("a2hs");
  Nt && MT({
    button: Nt,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Oe })
  });
  let Ne = K.on ? ET : null, O = !1, te = 0, Ae = "";
  K.on && a("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : $T(l == null ? void 0 : l.song) ? l.song : Ne;
    p !== Ne && !O && (Ne = p, tt(c.snapshot()));
  }).catch(() => {
  });
  const pe = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), le = (l) => {
    var h, z, ue;
    if (!O || Ne === null) return !1;
    if (Date.now() - te > IT || l.step === "ready")
      return l.step !== "ready" && (O = !1), !1;
    const p = (z = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : z.call(h), w = Number((ue = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ue.tokenId);
    return Date.now() - te < 2e4 && !Number.isSafeInteger(w) ? !0 : w !== Ne ? (O = !1, !1) : !0;
  };
  function $e() {
    const l = window.XtrataRadio;
    if (!(Ne === null || !(l != null && l.playToken))) {
      O = !0, te = Date.now(), c.holdFirstPlay(), tt(c.snapshot());
      try {
        l.playToken(Ne);
      } catch {
        O = !1;
      }
    }
  }
  const ot = () => {
    var h, z;
    if (!O || Ne === null) return null;
    const l = (z = (h = window.XtrataRadio) == null ? void 0 : h.getState) == null ? void 0 : z.call(h), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === Ne ? l.nowPlaying : null, w = Pu.get(Ne);
    return { title: (p == null ? void 0 : p.title) || (w == null ? void 0 : w.title) || "", artist: (p == null ? void 0 : p.artist) || (w == null ? void 0 : w.artist) || "", art: `/radio/artwork?id=${Ne}`, playing: !!(l != null && l.playing) };
  }, D = K.on && q ? mC(q) : null, P = Date.now();
  let R = !1, J = null, ae = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const et = () => {
    ae = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    tt(c.snapshot());
  }, Pe = (l, p) => {
    var ue;
    if (!D || p || ae) return null;
    if (!l.gate || l.step === "loading" || (R = !0), !R) return Date.now() - P < 1e4 ? "checking" : null;
    if (!Z(l) || g.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return S.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const h = l.slot === 0 && !((ue = l.gift) != null && ue.player), z = h && !l.entries.some((Le) => Le.kind === "play");
    return l.step === "fund" && z ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && h && (J === "landed" || J === "arriving" && (z || O)) ? "landed" : l.step === "loading" && J !== "checking" ? J : null;
  };
  let De = !1;
  const Te = (() => {
    try {
      return kT(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function Be(l, p, w = [], h) {
    if (!D) return;
    const z = h !== void 0 ? h : Pe(l, p);
    if (J = z, delete document.documentElement.dataset.noviceBoot, !z) {
      D.render(null, p);
      return;
    }
    const ue = [...w];
    z === "arriving" && l.arrival && ue.push(U(l.arrival)), l.step === "unsupported" ? ue.push(L("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ue.push(L("p", l.error, "ppp-warn"));
    const Le = z === "gift" ? S.incomingStarter() : null;
    Le && (Ne === null || Te) && !De && l.step === "intro" && !l.busy && !l.armed && !l.error && !os && (De = !0, c.create({ quick: !0, ...g.claiming() ? { another: !0 } : {} })), D.render({
      mode: z,
      status: ue,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !os,
      plays: Le ? Le.plays : z === "landed" ? l.playsLeft : null,
      from: (Le == null ? void 0 : Le.from) ?? null,
      tier: oe,
      mystery: me,
      spot: pe,
      installed: Oe,
      intro: Le && Ne !== null && !Te && l.step === "intro" ? { ready: !0 } : null,
      now: ot(),
      albums: z === "landed" ? lr.map((Se) => ({ title: Se.title, by: Se.subtitle, cover: Ll(Se.cover), run: () => {
        et(), un(Se, !0);
      } })) : [],
      claimNew: z === "back" ? f(l) : null,
      replaceOld: z === "back" ? u(l) : null,
      start: () => {
        Le && Ne !== null && !Te && $e(), c.create(y());
      },
      unlock: () => void c.unlock(),
      returning: () => void c.unlock(!0),
      restock: () => Ye(),
      full: () => {
        var Rt, At, nt;
        const Se = window.XtrataRadio, it = z === "landed" && !((At = (Rt = Se == null ? void 0 : Se.getState) == null ? void 0 : Rt.call(Se)) != null && At.playing);
        O = !1, et(), it && ((nt = Se == null ? void 0 : Se.playPause) == null || nt.call(Se));
      }
    });
  }
  D && setTimeout(() => {
    R || tt(c.snapshot());
  }, 10100), xc(() => {
    (D != null && D.showing() || document.documentElement.dataset.asking || M.wantsArt()) && tt(c.snapshot());
  });
  const Ze = wT({
    input: () => {
      var z, ue, Le, Se;
      const l = c.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (z = l.likeFunds) == null ? void 0 : z.balance };
      if (!p.address) return null;
      const w = l.slot === 0 ? l.entries : [], h = w.filter((it) => it.kind === "play" && it.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : vt(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ue = l.gate) == null ? void 0 : ue.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((Le = l.gate) == null ? void 0 : Le.restock) ?? {},
        backedUp: l.backedUp,
        done: h.length ? { plays: h.length, artists: new Set(h.map((it) => it.recipient)).size, likes: w.filter((it) => it.kind === "like" && it.status === "confirmed" && it.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((Se = l.likeFunds) != null && Se.pending)
      };
    },
    copyButton: (l, p, w, h) => Ir(l, p, w, h, () => {
      tt(c.snapshot());
    })
  }), Ye = () => {
    if (!c.snapshot().unproven) {
      Ze.open();
      return;
    }
    c.prove().then((l) => {
      l && Ze.open();
    });
  }, rt = document.getElementById("albumList"), jt = rt ? Ey(rt, b, { list: !0 }) : null, ln = "xtrata.radio.album.last.v1", An = () => {
    try {
      const l = JSON.parse(localStorage.getItem(ln) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Vn = "";
  const Gt = (l) => {
    const p = JSON.stringify(l);
    if (p !== Vn) {
      Vn = p;
      try {
        localStorage.setItem(ln, p);
      } catch {
      }
    }
  };
  let En = null;
  window.XtrataRadioLikeHandler = (l) => {
    var w;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (w = c.snapshot().likeFunds) != null && w.album && (qe = !0), is();
    const p = Zs(l.song, { title: l.title, artist: l.artist });
    return c.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let Nr;
  window.XtrataRadioListeningIdentity = () => {
    const l = c.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const Cs = (l) => {
    var w, h;
    const p = window.XtrataRadioListeningIdentity();
    p !== Nr && (Nr = p, (h = (w = window.XtrataRadio) == null ? void 0 : w.refreshLikes) == null || h.call(w));
  };
  let lr = [], br = 0, Ln = !1, Ut = null;
  const Gn = (l) => {
    var p, w;
    Ln || !((w = (p = l.gate) == null ? void 0 : p.gifts) != null && w.enabled) || Date.now() - br < 6e4 || (br = Date.now(), a("/radio/gift/featured").then((h) => {
      lr = (Array.isArray(h == null ? void 0 : h.players) ? h.players : []).filter((z) => z && typeof z.id == "string" && typeof z.title == "string" && Array.isArray(z.tracks) && z.tracks.length > 0).slice(0, 6), Ln = !0, lr.length && tt(c.snapshot());
    }).catch(() => {
    }));
  }, Ot = (l) => {
    var p;
    return Ut && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? Ut : null;
  }, un = (l, p = !1) => {
    var h, z;
    Ut = l, tt(c.snapshot());
    const w = l && p ? es(l)[0] : null;
    w && ((z = (h = window.XtrataRadio) == null ? void 0 : h.playToken) == null || z.call(h, w.id));
  };
  let Dt = Kf(), Ts = null;
  const k = (l) => {
    const p = K.preview && !os && l.step === "intro" ? S.incomingAlbum() : null;
    return p ? (Dt = Hd(Dt, { kind: "offer", album: p.player.id, already: q1(B).includes(p.player.id) }), bl(Dt) ? p.player : null) : (Dt = Hd(Dt, { kind: "withdraw" }), null);
  }, F = (l) => {
    const p = Dt.phase;
    Dt = Hd(Dt, l), Dt.phase !== p && (Dt.album && (Dt.phase === "playing" || Dt.phase === "done") && cT(B, Dt.album), tt(c.snapshot()));
  };
  setInterval(() => {
    Dt.phase === "playing" && F({ kind: "tick", at: Date.now() });
  }, 5e3);
  let W = "", j, se = !1, de = !1, Fe;
  const _e = (l, p) => {
    var oo, Hs, Vi, pr, Da, io, Ke, _t, Ft, Yn;
    const w = window.XtrataRadio;
    if (!(w != null && w.setGiftPlayer) || !(w != null && w.setGiftStop)) return;
    const h = p.depositPending && l.step === "fund" && ((oo = l.giftStop) == null ? void 0 : oo.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, z = Ts, ue = le(l), Le = h ? Z(l) ? sT(h.reason, h.text) : h.text : null, Se = z || ue ? null : Le ?? (t && (!((Hs = l.gate) != null && Hs.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), it = l.slot === 0 && !((Vi = l.gift) != null && Vi.player) && !l.entries.some((ao) => ao.kind === "play"), Rt = !!D && !ae && Z(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && it), At = (h == null ? void 0 : h.reason) === "arriving" || (h == null ? void 0 : h.reason) === "tab" || Rt, nt = !!Se && !At, Ge = nt ? null : Se;
    nt !== Fe && ((pr = w.setSample) == null || pr.call(w, nt), Fe = nt), Ge && Ge !== j && (w.setGiftStop(Ge), j = Ge);
    const He = l.step === "off" || l.step === "elsewhere" ? null : ((Da = l.gift) == null ? void 0 : Da.player) ?? z ?? Ot(l) ?? null, Ht = He ? He.id + ":" + He.cover + ":" + He.tracks.map((ao) => ao.id).join(",") : "";
    Ht !== W && (w.setGiftPlayer(He ? { id: He.id, title: He.title, subtitle: He.subtitle, tracks: es(He).map((ao) => ao.id), hidden: ((io = VL(He)) == null ? void 0 : io.id) ?? null, cover: He.cover } : null), W = Ht), Ge !== j && (w.setGiftStop(Ge), j = Ge);
    const tn = !ue && (h == null ? void 0 : h.reason) === "arriving";
    tn !== de && ((Ke = w.setGiftWait) == null || Ke.call(w, tn), de = tn);
    const hr = !!He && (!!z || !!((_t = l.albumLock) != null && _t.locked));
    hr !== se && ((Ft = w.setGiftLock) == null || Ft.call(w, hr), se = hr), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((Yn = w.forgetWallets) == null || Yn.call(w));
  };
  let qe = !1;
  const Bt = /* @__PURE__ */ new Map(), gt = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((h) => h.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let w = Bt.get(l.listening);
    return w === void 0 && (w = Date.now(), Bt.set(l.listening, w)), Date.now() - w < tu ? w : null;
  }, kt = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && Bt.has(l.listening), St = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", vt = (l) => {
    const p = c.snapshot().playCost || 350n;
    return l > xn ? Number((l - xn) / p) : 0;
  }, dn = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), mn = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, Yt = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, L = (l, p = "", w = "") => {
    const h = document.createElement(l);
    return p && (h.textContent = p), w && (h.className = w), h;
  }, We = (l, p, w = "") => {
    const h = L("button", l, w);
    return h.type = "button", h.onclick = p, h;
  }, Zt = (l, p) => {
    const w = L("a", l);
    return w.href = p, w.target = "_blank", w.rel = "noopener", w;
  }, xt = 6, fn = 20;
  let Bs = !1, Hr = !1;
  const Di = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  xc(() => {
    Hr && tt(c.snapshot());
  });
  let Pr = null, On = location.hash === "#give";
  On && history.replaceState(null, "", location.pathname + location.search);
  let Cn = !1;
  const Xo = TL((l) => CL({ address: l, network: "mainnet" }), () => tt(c.snapshot())), ss = (l) => Xo.get(l), os = WC(navigator.userAgent), qs = (l, p) => {
    const w = navigator.userAgent, h = JC(w), z = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ue = [L("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${h} to make your ${K.on ? "player" : "listening wallet"}${p ? K.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Le = L("div", "", "ppp-open-row"), Se = ZC(z, w);
    if (Se) {
      const it = L("a", `Open in ${h}`, "primary ppp-open-in");
      it.href = Se, it.dataset.homeAction = "radio:open-in-browser", Le.append(it);
    }
    return Le.append(Ir("copy-page-link", "Copy link", () => z, Se ? "" : "primary", () => tt(c.snapshot()))), ue.push(Le, L("p", `If that does not open ${h}, use ${l}'s menu (••• or ⋮) and choose "Open in ${h === "your browser" ? "browser" : h}", or paste the copied link there.`, "ppp-mute")), ue;
  }, Et = (l) => ss(l) ?? St(l), Ws = (l) => l.slice(0, 2).map(Et).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), Fi = /* @__PURE__ */ new Map();
  let nr = !1;
  const ji = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), is = () => {
    nr || (nr = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const w = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(w) && Fi.set(w, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      tt(c.snapshot());
    }).catch(() => {
      nr = !1;
    }));
  }, Zs = (l, p) => {
    const w = Fi.get(l), h = ly(l, [w == null ? void 0 : w.title, p == null ? void 0 : p.title].find((ue) => !ji(ue)) || ""), z = ay(l, (w == null ? void 0 : w.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: h, artist: z };
  }, as = (l) => {
    const { title: p, artist: w } = Zs(l.song, l);
    return p ? `“${p}”${w ? ` — ${w}` : ""}` : `Song #${l.song}${w ? ` — ${w}` : ""}`;
  }, cs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, _s = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Yo(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function ur(l, p, w = "", h) {
    const z = L("dt", l), ue = L("dd", p, w);
    return h && ue.append(" ", h), [z, ue];
  }
  const Kn = document.getElementById("ppp-top"), Js = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, Ur = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, qo = () => {
    var p, w;
    const l = c.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      Ur();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && c.unlock(), l.step === "ready" && ((w = l.giftStop) == null ? void 0 : w.reason) === "off" && !l.busy && c.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Ye();
      return;
    }
    Js();
  };
  Kn && (Kn.onclick = qo);
  const ls = (l, p, w, h = "") => l.standIn && !l.mainConnected ? We(`Connect ${Et(l.standIn)} to add STX`, Ur, h) : We(p, w, h), Ri = (l) => {
    c.useLinked(l).then(() => Js());
  };
  let Ms = null;
  const Vr = () => {
    const l = _y(c.snapshot(), Et);
    return l.length ? Ms || (Ms = new Promise((p) => {
      var At;
      const w = L("dialog", "", "ppp-connect");
      w.setAttribute("aria-labelledby", "ppp-connect-title");
      let h = null;
      const z = (nt) => {
        h = nt, w.close();
      };
      w.addEventListener("close", () => {
        w.remove(), Ms = null, p(h);
      }), w.addEventListener("click", (nt) => {
        nt.target === w && z(null);
      });
      const ue = (nt, Ge, He, Ht, tn = !1) => {
        const hr = L("button", "", "ppp-connect__opt " + He);
        return hr.type = "button", hr.disabled = tn, hr.onclick = Ht, hr.append(L("b", nt), L("span", Ge)), hr;
      }, Le = L("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Le.id = "ppp-connect-title";
      const Se = l.map((nt) => ue(nt.label, nt.detail, "is-music", () => {
        if (z("music"), nt.action === "linked" && nt.main) {
          Ri(nt.main);
          return;
        }
        const Ge = _y(c.snapshot(), Et).find((He) => He.action !== "linked");
        (Ge == null ? void 0 : Ge.action) === "create" ? c.create() : (Ge == null ? void 0 : Ge.action) === "unlock" && c.unlock(), Js();
      }, !!nt.disabled)), it = ue("Xverse or Leather", "If you already use one.", "is-stacks", () => z("stacks")), Rt = We("Cancel", () => z(null), "quiet ppp-connect__cancel");
      w.append(Le, ...Se, it, Rt), document.body.appendChild(w), w.showModal(), (At = Se.find((nt) => !nt.disabled)) == null || At.focus();
    }), Ms) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = Vr;
  const Jt = document.getElementById("playerId");
  let Qt = 0, dr = "";
  Jt && (Jt.onclick = async () => {
    const l = Jt.dataset.address;
    if (!l) return;
    const p = await j1(l);
    Qt = Date.now(), Jt.classList.toggle("is-copied", p), Jt.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Qt >= 1400 && (Jt.classList.remove("is-copied"), dr = "", Wo(c.snapshot()));
    }, 1500);
  });
  function Wo(l) {
    if (!Jt) return;
    const p = Cy(l);
    if (Jt.hidden = !p, !p) {
      delete Jt.dataset.address, dr = "";
      return;
    }
    if (Date.now() - Qt < 1400) return;
    const w = ss(p), h = w ? zC(w) : RC(p);
    if (h + p === dr) return;
    dr = h + p, Jt.dataset.address = p, Jt.classList.toggle("is-name", !!w), Jt.querySelector(".who-t").textContent = h;
    const z = `Your player${w ? ` · ${w}` : ""} · ${p}. Tap to copy the address.`;
    Jt.title = z, Jt.setAttribute("aria-label", z);
  }
  function Qs(l) {
    if (Wo(l), !Kn) return;
    const p = (z, ue, Le) => {
      Kn.hidden = !1, Kn.className = "ppp-top" + (ue ? " is-" + ue : ""), Kn.replaceChildren(L("span", "", "dot"), document.createTextNode(z)), Kn.title = Le;
    }, w = (z) => {
      p("", "on", "Every play counts for the song’s owner");
      const ue = L("span");
      ue.append(`${z.toLocaleString()} plays`, L("span", " left", "ppp-top-left")), Kn.append(ue);
    }, h = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
    switch (l.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        Kn.hidden = !0;
        return;
      case "elsewhere":
        return p("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        Kn.hidden = !0;
        return;
      case "intro":
        return p("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return p(`Connect ${Et(l.linked)}`, "warn", `This device's listening wallet belongs to ${Et(l.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return p("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return p("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return l.depositPending ? p("Plays on their way", "quiet", "Plays start by themselves when they land") : p(l.entries.some((z) => z.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return p("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return p("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return l.payingOn && h > 0 && !l.giftStop ? w(h) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Dn = document.getElementById("pppNudge"), Zo = document.getElementById("onair");
  (hp = Dn == null ? void 0 : Dn.querySelector("button")) == null || hp.addEventListener("click", () => qo());
  const Jo = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, Ns = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, eo = document.getElementById("claimCard");
  let fr = !1, to = 0, Qo = 0;
  function no(l) {
    if (!eo) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !fr && (fr = !0, a("/radio/giveaway/players").then((h) => {
      (h == null ? void 0 : h.state) !== "open" || typeof h.free != "number" || typeof h.total != "number" || h.free <= 0 || (to = h.free, Qo = h.total, no(c.snapshot()));
    }).catch(() => {
    })), eo.hidden = !(p && to > 0);
    const w = eo.querySelector(".claim-n");
    w && to > 0 && (w.textContent = `${to.toLocaleString()} of ${Qo.toLocaleString()} left`);
  }
  const us = document.getElementById("youStatus");
  function x(l) {
    if (!us || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    us.dataset.on = w ? "1" : "0";
    const z = us.querySelector("b"), ue = us.querySelector(".you-status__t > span");
    !z || !ue || (z.textContent = w ? "Connected to Xtrata Music" : h ? "No player connected" : "Your player is not connected", ue.textContent = w ? "Every play goes to the artist, and your likes are saved." : h ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function $(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, w = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, h = l.step === "fund" && l.depositPending, z = l.step === "elsewhere" && !t, ue = w || h || z ? "" : Jo[l.step] ?? "", Le = w ? "on" : z ? "free" : ue ? "off" : "";
    Le ? document.documentElement.dataset.ppp = Le : delete document.documentElement.dataset.ppp, Zo && (Zo.hidden = !Le || Le === "free", Zo.querySelector(".onair-sub").textContent = w ? `${p.toLocaleString()} plays left` : "Plays off"), Dn && (Dn.hidden = Le !== "off" && Le !== "free", Dn.classList.toggle("is-free", Le === "free"), Le === "free" ? (Dn.querySelector(".nudge-t").textContent = "You’re on the free player", Dn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Dn.querySelector("button").textContent = "Get a player") : Le === "off" && (Dn.querySelector(".nudge-t").textContent = ue, Dn.querySelector(".nudge-s").textContent = Z(l) && l.step === "intro" ? iT : "Until then you hear the first 30 seconds of each song.", Dn.querySelector("button").textContent = Ns[l.step] ?? "Start"));
  }
  let X = "";
  function ce(l) {
    const p = L("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(L("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(L("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const w = L("input");
    w.type = "text", w.placeholder = "SP… address to send returns to", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Address to return funds to"), w.value = X, w.oninput = () => {
      X = w.value;
    };
    const h = We(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      c.setReturnAddress(w.value), X = "";
    }, "tiny");
    return p.append(w, " ", h), l.returnToKind === "chosen" && p.append(" ", We("Back to the funder", () => c.clearReturnAddress(), "tiny")), p;
  }
  const ze = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function Q() {
    const l = L("p", ze + " ", "ppp-mute");
    return l.append(Zt("Xverse", "https://www.xverse.app/download"), " · ", Zt("Leather", "https://leather.io/install-extension")), l;
  }
  let Me = "";
  const Ie = (l) => {
    const p = document.documentElement, w = l.solo && !l.main ? l.listening ? St(l.listening) : "new" : "", h = JI() ? "1" : "", z = l.standIn && !l.mainConnected ? Et(l.standIn) : "";
    `${w}|${h}|${z}` !== Me && (Me = `${w}|${h}|${z}`, w ? p.dataset.pppSolo = w : delete p.dataset.pppSolo, z ? p.dataset.pppAs = z : delete p.dataset.pppAs, h ? p.dataset.pppWalletInstalled = h : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => tt(c.snapshot()), l);
  function je(l, p = "") {
    const w = L("div", "", "ppp-topup"), h = yt(l);
    w.append(L("span", "Add plays from My player: ", "ppp-mute"));
    for (const z of Il) {
      const ue = We(`+${z.toLocaleString()}`, () => void c.topUpAlbum(z), p);
      ue.disabled = h === void 0 || h < z || l.depositPending || !!l.busy, w.append(ue);
    }
    return h !== void 0 && h < Il[0] && w.append(L("p", "My player needs plays first (switch to My player above).", "ppp-mute")), w;
  }
  const yt = (l) => {
    var h;
    const p = (h = l.likeFunds) == null ? void 0 : h.balance;
    if (p === void 0 || !l.playCost) return;
    const w = p - xn - 6000n;
    return w > 0n ? Number(w / l.playCost) : 0;
  };
  function v(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || (qe = !1), p.low && !qe) return [];
    const w = L("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const z = L("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && z.append(Zt("View", Yt(p.txid))), w.append(z), [w];
    }
    w.append(L("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), w.append(L("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), w.append(L("p", p.address, "ppp-addr-full"));
    const h = L("div", "", "ppp-open-row");
    if (h.append(Ir("copy-likes-address", "Copy address", () => p.address, "primary", () => tt(c.snapshot()))), p.main && !l.solo) {
      const z = Rs - (p.balance ?? 0n);
      z > 0n && h.append(ls(l, `Pay ${Yr(z)} STX from my wallet`, () => void c.topUpLikes(), "primary"));
    }
    return w.append(h), w.append(L("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [w];
  }
  const U = (l) => {
    const p = L("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const w = L("p", "", "ppp-wait-t"), h = L("div", "", "ppp-wait-track");
    return h.append(L("div", "", "ppp-wait-fill")), p.append(w, h), Y(p), p;
  };
  function Y(l) {
    const p = Number(l.dataset.since), w = Number(l.dataset.grace) || 6e4, h = Math.max(0, Date.now() - p), z = l.querySelector(".ppp-wait-fill"), ue = l.querySelector(".ppp-wait-t");
    if (h < w) {
      const Le = Math.ceil((w - h) / 1e3);
      z.style.width = Math.max(4, Math.min(95, h / w * 100)).toFixed(0) + "%", ue.textContent = `Loading your plays · ${Le}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(h / w * 100)));
    } else
      z.style.width = "", ue.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let ke = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      ke = 0;
      return;
    }
    l.forEach(Y), ++ke % 10 === 0 && tt(c.snapshot());
  }, 1e3);
  let en = null;
  function Xn(l) {
    if (l.step === "loading" && en !== null) return;
    const w = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!S.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    w !== en && (en = w, w ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function tt(l) {
    var xp, Sp, vp, Ap, kp, Ep, $p, Ip, Lp, Cp, Tp, Bp, _p, Mp, Np, Hp, Pp, Up;
    if (M.sync(), En && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const ne = En;
      En = null, l.root === ne.root && l.slot !== ne.slot && c.openAlbum(ne.slot);
    }
    const p = S.inProgress(l), w = gt(l), h = p && l.step === "fund" ? { ...l, depositPending: !0 } : w !== null ? { ...l, depositPending: !0, arrival: { since: w, graceMs: tu } } : l, z = h.error === nu;
    if (Cs(), Gn(l), Re(l), Ts = k(l), _e(l, h), Xn(h), Ie(h), !p && S.inProgress(l)) return;
    if (Qs(h), A == null || A.render(Cy(h)), $(h), no(h), x(h), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(h.step), n.textContent = h.step === "loading" || !h.gate ? K.on ? aT : "Checking your listening wallet…" : K.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = h.step === "off", e.hidden) {
      Be(h, !1);
      return;
    }
    const [ue, Le] = Yo(h), Se = s(".ppp-state");
    Se.textContent = ue, Se.className = "ppp-state" + (Le ? " ppp-state--" + Le : ""), Se.hidden = !ue;
    const it = !!h.busy || h.armed, Rt = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(h.step) && (it || !["intro", "loading"].includes(h.step));
    o.hidden = !Rt, o.classList.toggle("ppp-frame--rest", !it && !Cn);
    const At = s(".ppp-frame-label");
    At.hidden = !0;
    const nt = YI(h) ?? Pr;
    Pr = nt;
    const Ge = "xtrata.radio.ppp.heard.v1", He = (() => {
      try {
        return localStorage.getItem(Ge) === "1";
      } catch {
        return !1;
      }
    })();
    if (!He && h.entries.some((ne) => ne.kind === "play"))
      try {
        localStorage.setItem(Ge, "1");
      } catch {
      }
    const Ht = He || h.slot > 0 && ((((xp = h.likeFunds) == null ? void 0 : xp.balance) ?? 0n) > 0n || I.count() > 1), tn = Z(h), hr = !tn && WI({ ...h, heard: Ht }, nt);
    s(".ppp-badge").hidden = !hr;
    const oo = s(".ppp-steps"), Hs = s(".ppp-stage");
    oo.hidden = Hs.hidden = !hr, nt && hr && (oo.replaceChildren(...Rf(h.solo).map((ne, we) => {
      const Qe = L("li", "", we < nt.at ? "done" : we === nt.at ? nt.blocked ? "now blocked" : "now" : "");
      return Qe.append(L("span", we < nt.at ? "✓" : String(we + 1), "n"), ne), we === nt.at && Qe.setAttribute("aria-current", "step"), Qe;
    })), Hs.textContent = nt.caption, Hs.className = "ppp-stage " + (nt.at >= Rf(h.solo).length ? "ppp-ok" : nt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Vi = s(".ppp-facts"), pr = [];
    h.main && ((Sp = h.gate) != null && Sp.here) && !h.solo && pr.push(...ur("Your wallet", Et(h.main), "ppp-addr-short"));
    const Da = () => {
      if (!h.listening) return;
      const ne = Ir("copy-listening", "Copy", () => h.listening || "", "tiny", () => tt(c.snapshot()));
      pr.push(...ur(h.slot > 0 ? "Album wallet" : h.linked ? "My player (technical)" : "My player wallet", St(h.listening), "ppp-addr-short", ne));
    };
    if (h.linked || Da(), h.listening && h.step !== "intro")
      if (h.linked)
        pr.push(...ur("Credited to", `${Et(h.linked)} · plays, likes and returns`, h.linked === h.main || h.solo ? "ppp-ok" : "ppp-warn")), Da();
      else if (h.solo) {
        h.creditedTo && pr.push(...ur("Credited to", `${Et(h.creditedTo)} · plays and likes`, "ppp-ok"));
        const ne = h.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : h.returnTo ? `${Et(h.returnTo)} · ${h.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : h.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        pr.push(...ur("Returns go to", h.gift ? ne : h.returnTo && !ss(h.returnTo) ? ne.replace(St(h.returnTo), h.returnTo) : ne, h.returnTo && !h.gift ? "ppp-addr-full" : "ppp-mute"));
      } else pr.push(...ur("Linked to", "not linked yet", "ppp-warn"));
    if (h.linkedListening.length && ((vp = h.gate) != null && vp.here)) {
      const ne = h.linkedListening.map((we) => St(we) + (we === h.listening ? " (this one)" : "")).join(", ");
      pr.push(...ur(h.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ne, "ppp-addr-short"));
    }
    if (h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step)) {
      const ne = h.step === "fund" && h.depositPending ? "ppp-mute" : h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      pr.push(...ur("Balance", `${Yr(h.balance)} STX · about ${h.playsLeft.toLocaleString()} plays`, ne));
    }
    const io = h.entries.find((ne) => ne.kind === "play");
    io && is(), io && pr.push(...ur("Last paid song", `${as(io)} → ${Et(io.recipient)}`, cs[io.status] || "")), Vi.replaceChildren(...pr), Vi.hidden = !pr.length;
    const Ke = [], _t = [], Ft = [], Yn = [], ao = er(BigInt(((Ap = h.gate) == null ? void 0 : Ap.limits.playFee) ?? "300")), pp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${Yr(Ql)} STX to the song holder, plus a ${Yr(ao - Ql)} STX network fee.`, gp = !!h.busy;
    switch (h.step) {
      case "elsewhere": {
        if (Ke.push(L("p", "Pay artists as you listen.")), (kp = h.gate) != null && kp.radioUrl) {
          const we = L("p");
          we.append(Zt("Open the pay-per-play radio →", h.gate.radioUrl)), Ke.push(we);
        }
        _t.push(L("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (h.linked) {
          const we = [h.linked, ...h.others];
          Ke.push(L("p", we.length > 1 ? `This device has listening wallets for ${Ws(we)}.` : `This device has a listening wallet for ${Et(h.linked)}.`)), _t.push(L("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), we.slice(0, 3).forEach((Qe, Lt) => Ft.push(We(`Open ${Et(Qe)}`, () => Ri(Qe), Lt === 0 ? "primary" : "")));
        } else
          Ke.push(L("p", "Connect your wallet to pay artists as you listen.")), _t.push(L("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Ke.push(L("p", `This device's listening wallet belongs to ${Et(h.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), _t.push(L("p", `You are connected as ${Et(h.main)}. Switch to the linked wallet to continue listening.`)), _t.push(L("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Ft.push(We("Switch wallet", Ur, "primary"));
        break;
      case "not-invited":
        Ke.push(L("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Ke.push(L("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Ke.push(L("p", "Every play counts for the song’s owner, on-chain.")), _t.push(L("p", pp)), _t.push(L("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), _t.push(L("p", h.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !h.solo && h.main && h.others.length ? (Ke.push(L("p", `This device already has a listening wallet for ${Ws(h.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), _t.push(L("p", `Otherwise, set up a new listening wallet for ${Et(h.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !h.solo && h.main && _t.push(L("p", `This is the listening wallet for ${Et(h.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), h.solo && _t.push(L("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ne = S.liveGift();
        Ft.push(We(ne ? "Claim my gift · no wallet needed" : h.solo ? "Start listening · no wallet needed" : h.others.length && h.main ? `Set up for ${Et(h.main)}` : "Start listening", () => void c.create(g.claiming() ? { another: !0 } : void 0), "primary")), !ne && !h.solo && h.main && h.others.length && Ft.push(We("Switch wallet", Ur)), !ne && h.solo && Ft.push(We("I have a Stacks wallet", Ur)), Ft.push(We("I already have a listening wallet", () => void c.unlock(!0))), ne && Ft.push(We("Not now", () => S.setAside(), "quiet"));
        break;
      case "locked":
        h.armed || (Ke.push(L("p", "Locked.", "ppp-mute")), Ft.push(We("Unlock", () => void c.unlock(), "primary"))), h.standIn ? Yn.push(We("Use a different listening wallet", () => void Vr().then((we) => {
          we === "stacks" && Ur();
        }), "quiet")) : Yn.push(We("Use a different listening wallet", () => void c.unlock(!0), "quiet"));
        break;
      case "link":
        Ke.push(L("p", `Link to ${Et(h.main)} · free`)), _t.push(L("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), _t.push(L("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Ft.push(We(h.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void c.link(), "primary"));
        break;
      case "loading":
        Ke.push(L("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (h.depositPending ? h.arrival && Ke.push(U(h.arrival)) : kt(h) ? Ke.push(L("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Ep = h.gift) != null && Ep.player ? Ke.push(L("p", "Out of plays · add more to keep listening", "ppp-bad")) : h.entries.length ? Ke.push(L("p", "No plays left · add plays to keep counting", "ppp-bad")) : Ke.push(L("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / ao)).toLocaleString()} plays`)), h.entries.length && _t.push(L("p", "Playback is paused until your top-up confirms.")), h.payingOn && !h.entries.length && _t.push(L("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? _t.push(L("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : h.depositPending ? _t.push(L("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : h.solo ? (_t.push(L("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), _t.push(L("p", h.listening || "", "ppp-addr-full")), h.listening && !h.depositPending && Ft.push(Ir("copy-address", "Copy my address", () => h.listening || "", "primary", () => tt(c.snapshot())))) : _t.push(L("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), h.depositPending && h.depositTxid) {
          const we = L("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          we.append(Zt("View", Yt(h.depositTxid))), Ke.push(we);
        } else h.allowance > 0n && !h.solo && !h.depositPending && Ft.push(ls(h, `Deposit ${Yr(h.allowance)} STX from my wallet`, () => void c.deposit(), "primary"));
        break;
      }
      case "over":
        Ke.push(L("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), h.phrase && (Ke.push(L("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Ft.push(We("Back up my player · 24 words", () => void c.backup(), ""))), h.solo && !h.returnTo && (Ke.push(L("p", h.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Ke.push(ce(h))), (!h.solo || h.returnTo) && Ft.push(We("Return excess", () => void c.returnFunds("excess"), "primary"), We("Return all", () => void c.returnFunds("all")));
        break;
      case "ready":
        if (h.payingOn && h.session && h.session.playsLeft > 0 && (($p = h.giftStop) == null ? void 0 : $p.reason) !== "off") {
          const we = Math.min(h.session.playsLeft, h.playsLeft);
          Ke.push(L("p", `${we.toLocaleString()} plays left`, "ppp-ok")), _t.push(L("p", pp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Ft.push(We("Switch off", () => void c.switchOff()));
        } else
          Ke.push(L("p", "Switch on music support to listen.", "ppp-mute")), Ft.push(We("Switch plays on", () => void c.switchOn(), "primary"));
        h.queued && Ke.push(L("p", h.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${h.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), h.balanceState === "low" && Ke.push(L("p", "Running low on plays", "ppp-warn")), h.aboveTarget && Ke.push(L("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), h.depositPending ? Ke.push(L("p", "Plays on their way…", "ppp-warn")) : h.allowance > 0n && h.balanceState !== "ok" && !h.solo && Ft.push(ls(h, `Top up ${Yr(h.allowance)} STX`, () => void c.deposit()));
        break;
    }
    if (h.solo && h.listening && !h.depositPending) {
      const ne = h.step === "fund", we = h.step === "ready" && (h.balanceState === "low" || !!h.gift && h.giftPlays <= 20);
      ne ? Ft.unshift(We("Add plays", () => Ye(), "primary")) : we ? Ft.push(We("Add plays", () => Ye(), "primary")) : h.step === "ready" && Yn.push(We("Add plays", () => Ye(), "quiet"));
    }
    if (h.solo && h.walletCannotSolo && _t.push(L("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), h.solo && ["fund", "ready"].includes(h.step) && ((h.balance ?? 0n) > 0n && h.slot === 0 && _t.push(ce(h)), _t.push(Q()), h.slot === 0 && h.step === "ready" && h.entries.some((ne) => ne.kind === "play" && ne.status === "confirmed"))) {
      const ne = L("p", "New to Stacks? ", "ppp-mute");
      ne.append(Zt("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Ke.push(ne);
    }
    if (h.walletOutdated && _t.push(L("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), h.stuck && (Ke.push(L("p", h.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${h.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Ft.push(We("Clear stuck payments", () => void c.clearStuck()))), ["ready", "fund"].includes(h.step) && (h.returnTo || h.gift) && (h.balance ?? 0n) > 0n && Yn.push(We(h.linked ? "Return all to my wallet" : h.gift ? "Return what is left…" : `Return all to ${Et(h.returnTo)}`, () => void c.returnFunds("all"), "quiet")), h.slot > 0 && ((Ip = h.gift) != null && Ip.player) && ["ready", "fund"].includes(h.step) && h.giftPlays > 20 && Yn.push(je(h, "quiet")), h.phrase && ["ready", "fund", "over"].includes(h.step) && Yn.push(We(h.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void c.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(h.step) && Yn.push(We("Lock", () => void c.lock(), "quiet")), Rt && !it && Yn.push(We(Cn ? "Hide listening wallet box" : "Show listening wallet box", () => {
      Cn = !Cn, tt(c.snapshot());
    }, "quiet")), [...Ft, ...Yn].forEach((ne) => ne.disabled = gp), gp && (Ft.length = 0), !tn && h.balance !== void 0 && ["fund", "ready", "over"].includes(h.step) && !(h.step === "fund" && h.depositPending && h.balance === 0n) && !((Lp = h.gift) != null && Lp.player)) {
      const ne = h.balanceState === "ok" ? "ppp-ok" : h.balanceState === "low" ? "ppp-warn" : "ppp-bad", we = Ke.at(0);
      h.step === "ready" && we ? we.append(L("span", ` · ${dn(h.balance)} STX`, ne)) : Ke.push(L("p", `Balance ${dn(h.balance)} STX`, ne));
    }
    if (tn) {
      for (const Qe of [...Ft, ...Yn]) {
        const Lt = nT[Qe.textContent ?? ""];
        Lt && (Qe.textContent = Lt);
      }
      for (let Qe = Ke.length - 1; Qe >= 0; Qe--) Ny(Ke[Qe].textContent) && _t.unshift(...Ke.splice(Qe, 1));
      for (let Qe = Ft.length - 1; Qe >= 0; Qe--) Ny(Ft[Qe].textContent) && Yn.unshift(...Ft.splice(Qe, 1));
      const ne = h.entries.some((Qe) => Qe.kind === "play"), we = oT(h.step, { played: ne, arriving: h.depositPending });
      we.length && Ke.length && we.shift(), Ke.push(...we.map((Qe) => L("p", Qe, "ppp-mute")));
    }
    if ((Cp = h.gift) != null && Cp.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(h.step)) {
      const ne = L("p", "", "ppp-gift");
      ne.append(`💿 Album · ${h.gift.player.title}`), h.gift.player.subtitle && ne.append(" · ", h.gift.player.subtitle);
      const we = ["ready", "fund", "over"].includes(h.step) && h.balance !== void 0 ? h.giftPlays === 0 && h.depositPending ? L("span", " · plays on their way", "ppp-warn") : L("span", h.giftPlays === 0 ? " · no plays left" : ` · ${h.giftPlays.toLocaleString()} ${h.giftPlays === 1 ? "play" : "plays"} left`, h.giftPlays === 0 ? "ppp-bad" : h.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      we && ne.append(we);
      const Qe = (Tp = Ke.at(0)) == null ? void 0 : Tp.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (h.step === "ready" && Qe && /STX/.test(Qe.textContent ?? "") && Qe.remove(), Ke.unshift(ne), h.giftPlays <= 20 && ["ready", "fund"].includes(h.step) && !h.depositPending)
        if (h.slot > 0)
          Ke.splice(1, 0, L("p", h.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), je(h, "primary"));
        else {
          const Lt = L("p", h.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          Lt.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), Lt.append(Zt("Xverse", "https://www.xverse.app/download"), " and ", Zt("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Ke.splice(1, 0, Lt);
        }
    }
    if (h.gift && !h.linked && ["fund", "ready", "over"].includes(h.step) && h.returnPlan.state === "ready") {
      const ne = h.returnPlan, we = L("div", "", "ppp-pick");
      we.append(L("p", ne.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const Qe = L("ul", "", "ppp-gift-list");
      ne.steps.forEach((Lt, Gr) => {
        const xr = Lt.kind === "gift" ? "the unused gift" : Lt.kind === "deposit" ? "what was added to it" : "the rest", Fn = L("li");
        Fn.append(L("span", `${Gr + 1}. ${Yr(BigInt(Lt.send))} STX · ${xr}`, "t"), L("span", Lt.to ? ` → ${Et(Lt.to)}` : " → choose an address below", Lt.to ? "ppp-mute" : "ppp-warn")), Qe.append(Fn);
      }), we.append(Qe), ne.kept && we.append(L("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ne.steps.some((Lt) => !Lt.to) && we.append(ce(h)), we.append(We(ne.steps.length > 1 ? `Confirm part 1 of ${ne.steps.length}` : "Confirm and return", () => void c.returnFunds("all"), "primary")), Ke.push(we);
    }
    const co = Bc(h), Ps = re ? co : null, Gi = Pe(h, !!Ps), Z1 = Gi === "gift" || Gi === "arriving" || Gi === "new", Uu = Ps ? null : g.lines(l), Ou = Uu && !g.claiming() ? Uu : [...Uu ?? [], ...S.banner(l, { bare: !!Ps || Gi === "gift" || Gi === "arriving" })], Hc = os && (S.pendingCode() || ["intro", "locked", "unsupported"].includes(h.step)) ? qs(os, S.pendingCode()) : [];
    Ps || (Ke.unshift(...Ou), Ke.push(...v(h)), Ke.unshift(...Hc)), h.solo && h.creditedTo && h.listening && !["intro", "off", "elsewhere", "loading"].includes(h.step) && Ke.unshift(L("p", `This is ${Et(h.creditedTo)}'s listening wallet. Plays and likes count for ${Et(h.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Ke);
    const Du = document.querySelector(".ppp-switch");
    if (Du) {
      const ne = I.latest(), we = h.slot > 0, Qe = ["fund", "ready", "over"].includes(h.step) && (we || !!ne);
      if (Du.hidden = !Qe, Qe) {
        const Lt = (Fn, Pc, Uc, Gu) => {
          const qi = We("", Gu, "ppp-tab");
          return qi.setAttribute("aria-pressed", String(Uc)), qi.append(L("span", Fn, "tt"), L("span", Pc === void 0 ? "…" : `${vt(Pc).toLocaleString()} plays`, "ts")), qi.disabled = !!h.busy, qi;
        }, Gr = we ? ((_p = (Bp = h.gift) == null ? void 0 : Bp.player) == null ? void 0 : _p.title) ?? "Album" : ne.title, xr = We("View all albums" + (I.count() > 1 ? ` (${I.count()})` : ""), () => {
          if (Tn()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Fn = document.querySelector(".ppp-shelf");
          Fn && (Fn.hidden = !1, Fn.open = !Fn.open, xr.setAttribute("aria-expanded", String(Fn.open)), Fn.open && requestAnimationFrame(() => Fn.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        xr.setAttribute("aria-expanded", String(!!((Mp = document.querySelector(".ppp-shelf")) != null && Mp.open))), Du.replaceChildren(
          Lt("🎧 My player", we ? (Np = h.likeFunds) == null ? void 0 : Np.balance : h.balance, !we, () => {
            we && c.openAlbum(0);
          }),
          Lt("💿 " + Gr, we ? h.balance : void 0, we, () => {
            !we && ne && c.openAlbum(ne.slot);
          }),
          xr
        );
      }
    }
    const lo = I.render(h), Ki = document.querySelector(".ppp-shelf"), Xi = Tn() ? document.getElementById("shelfBox") : null;
    if (Xi)
      I.count() > 6 ? Xi.dataset.many = "1" : delete Xi.dataset.many, lo ? Xi.firstChild !== lo && Xi.replaceChildren(lo) : Xi.replaceChildren(), Ki && (Ki.hidden = !0), _(!!lo);
    else if (Ki) {
      Ki.hidden = !lo;
      const ne = Ki.querySelector("summary");
      ne && (ne.textContent = I.count() > 0 ? `♪ My albums (${I.count()})` : "♪ My albums");
      const we = Ki.querySelector(".ppp-shelf-body");
      lo && we && !we.contains(lo) && we.replaceChildren(lo);
    }
    const Fa = S.renderFold(l);
    if (s(".ppp-gifts").hidden = !Fa, Fa && !s(".ppp-gift-body").contains(Fa) && s(".ppp-gift-body").replaceChildren(Fa), Fa && On) {
      On = !1;
      const ne = s(".ppp-gifts");
      ne.open = !0, requestAnimationFrame(() => ne.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Fu = document.querySelector("#ppp .ppp-featured");
    if (Fu) {
      const ne = N(), we = M.manage(), Qe = (ne.length > 0 || !!we) && h.slot === 0 && !((Hp = h.gift) != null && Hp.player) && h.step === "ready";
      Fu.hidden = !Qe, Qe && Fu.replaceChildren(...ne.length ? [L("p", "Albums in your player", "ppp-featured__h")] : [], ...ne.map((Lt) => {
        const Gr = (Ut == null ? void 0 : Ut.id) === Lt.id, xr = We("", () => un(Gr ? null : Lt, !Gr), "ppp-featured__a" + (Gr ? " is-on" : "")), Fn = es(Lt).length;
        return xr.append(L("b", Lt.title), L("span", Gr ? "Playing now · tap to go back to the radio" : `${Lt.subtitle ? Lt.subtitle + " · " : ""}${Fn} ${Fn === 1 ? "song" : "songs"}`)), xr.setAttribute("aria-pressed", String(Gr)), xr.disabled = !!h.busy, xr;
      }), ...we ? [we] : []);
    }
    const ju = document.querySelector("#ppp .ppp-release-in-slot");
    if (ju) {
      const ne = ["off", "elsewhere", "unsupported"].includes(h.step) ? [] : M.banner();
      ju.hidden = !ne.length, ju.replaceChildren(...ne);
    }
    const Yi = document.querySelector("#ppp .ppp-release");
    if (Yi) {
      const ne = ["off", "elsewhere", "unsupported"].includes(h.step) ? null : M.fold();
      if (Yi.hidden = !ne, ne) {
        const we = document.activeElement instanceof HTMLElement && Yi.contains(document.activeElement) ? document.activeElement : null, Qe = ((Pp = Yi.querySelector(".ppp-release-songs")) == null ? void 0 : Pp.scrollTop) ?? 0;
        (Up = Yi.querySelector(".ppp-release-body")) == null || Up.replaceChildren(...ne);
        const Lt = Yi.querySelector(".ppp-release-songs");
        Lt && Qe && (Lt.scrollTop = Qe), we && we.isConnected && document.activeElement !== we && we.focus({ preventScroll: !0 });
      }
    }
    Ua(h);
    const Ru = document.querySelector("#ppp .ppp-yours");
    if (Ru) {
      const ne = h.solo && !!h.listening && h.slot === 0 && ["fund", "ready"].includes(h.step);
      Ru.hidden = !ne;
      const we = Ru.querySelector(".ppp-yours-body");
      if (ne && we && we.getAttribute("data-for") !== h.listening) {
        we.setAttribute("data-for", h.listening);
        const Qe = (Gu, ...qi) => {
          const Op = L("details", "", "ppp-yours-item");
          return Op.append(L("summary", Gu), ...qi), Op;
        }, Lt = L("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        Lt.append(L("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Gr = L("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), xr = L("p");
        xr.append(Zt("Find a name at BNS One →", "https://bns.one"));
        const Fn = L("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Pc = L("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), Uc = L("p");
        Uc.append(Zt("See the giveaway →", "https://xtrata.xyz/giveaway")), we.replaceChildren(
          Qe("Give your player a name", Lt, Gr, L("p", h.listening, "ppp-addr-full"), Ir("copy-yours-address", "Copy my player’s code", () => c.snapshot().listening || "", "tiny", () => tt(c.snapshot())), xr),
          Qe("Link it to a wallet you already have", Fn),
          Qe("Bring a friend in", Pc, Uc)
        );
      }
    }
    s(".ppp-body").replaceChildren(..._t), s(".ppp-actions").replaceChildren(...Ft), s(".ppp-actions2").replaceChildren(...Yn);
    const zu = h.busy || h.message || "", yp = s(".ppp-msg"), Vu = zu && Ke.some((ne) => (ne.textContent ?? "").startsWith(zu.replace(/[.✓\s]+$/, ""))) ? "" : zu, wp = !Vu && !h.error ? h.notice : z && !Vu ? h.error : "";
    yp.textContent = Vu || wp, yp.classList.toggle("is-warn", !!wp), s(".ppp-err").textContent = z ? "" : h.error;
    const J1 = h.entries.filter((ne) => ne.kind === "play");
    s(".ppp-recent").hidden = !h.entries.length, s(".ppp-recent-list").replaceChildren(...J1.slice(0, 5).map((ne) => {
      const we = L("li"), Qe = ne.status === "confirmed" ? "ok" : ne.status === "failed" ? "bad" : "warn";
      return we.append(L("span", "", "d " + Qe), L("span", as(ne), "t"), L("span", mn(ne.created), "ppp-mute")), ne.txid && we.append(Zt("tx", Yt(ne.txid))), we;
    })), Nc(h), s(".ppp-wallets").hidden = !(Vi.childElementCount || Yn.length), s(".ppp-more").hidden = !_t.length;
    const mp = s(".ppp-history");
    mp.hidden = !h.entries.length, h.entries.length && is(), mp.replaceChildren(L("summary", `All activity (${h.entries.length})`), ...h.entries.slice(0, 20).map((ne) => {
      const we = L("div", "", "ppp-row"), Qe = ne.kind === "play" ? [L("span", as(ne), "ppp-song"), L("span", ` · ${Yr(BigInt(ne.amount))} STX to ${Et(ne.recipient)}`, "ppp-mute")] : ne.kind === "like" ? [L("span", `${ne.liked ? "♥ Liked" : "Unliked"} ${as(ne)}`, "ppp-song"), L("span", ` · for ${h.linked ? Et(h.linked) : "this listening wallet"}`, "ppp-mute")] : [L("span", `Returned ${Yr(BigInt(ne.amount))} STX`, "ppp-song"), L("span", ` to ${Et(ne.recipient)}`, "ppp-mute")];
      return we.append(
        L("span", _s[ne.status] || ne.status, "ppp-status " + (cs[ne.status] || "")),
        ...Qe,
        L("span", ` · ${new Date(ne.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ne.txid && we.append(Zt("tx ↗", Yt(ne.txid))), we;
    })), C == null || C.render(Ps ? Hu(h, Ps, [...Hc, ...Ou]) : null), Be(h, !!Ps, Z1 ? [...Hc, ...Ou] : Hc, Gi), Mc(h, !!Ps || !!(D != null && D.showing())), zi(h, Ps), Ze.isOpen() && Ze.refresh(), up();
    const bp = (co == null ? void 0 : co.mode) === "open" ? null : Ot(h);
    jt == null || jt.render((co == null ? void 0 : co.mode) === "open" ? Hu(h, co, []) : bp ? { ...Hu(h, { mode: "open", player: bp }, []), plays: h.balance === void 0 ? null : h.playsLeft } : null);
  }
  function Tn() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Bc(l) {
    var h;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((h = l.gift) != null && h.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && Gt({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = S.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const w = An();
    return w && (l.step === "locked" || En && l.step === "loading") ? { mode: "locked", player: w.player } : null;
  }
  const ro = (l, p, w, h, z) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: w, ...z ? { b: z } : {}, p: String(h), s: Uy(Zg, p, w) })}`;
  function _c(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? ie ? "making" : null : p.state === "claimed" ? ie && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || Je || l.step === "link" && ge !== "have" ? null : ge === "making" || ge === "yours" ? "ready" : ge;
  }
  function Mc(l, p) {
    if (!ee) return;
    const w = l.award, h = w != null && w.cls && gl(w.cls) ? ui(w.cls) : null, z = l.slot === 0 ? l.listening : l.root, ue = p || !w || !h || !z || w.number === void 0 ? null : _c(l);
    if (!ue || !w || !h || !z) {
      ee.render(null, p);
      return;
    }
    ue === "have" && l.linked && !T && (T = !0, c.awardRefresh());
    const Le = typeof w.name == "string" && w.name ? w.name : null, Se = [];
    l.error && Se.push(L("p", l.error, "ppp-warn"));
    const it = (Rt) => {
      ge = Rt, Rt === "name" && (ie = !0), tt(c.snapshot());
    };
    ee.render({
      screen: ue,
      tier: h,
      number: w.number,
      need: w.need ?? 0,
      player: z,
      name: w.name,
      inscription: w.inscription,
      art: ue === "yours" && w.inscription !== void 0 ? `/i/${w.inscription}` : ro(h, w.number, z, w.need ?? 0, Le),
      claimLink: w.claimTx ? Yt(w.claimTx) : void 0,
      status: Se,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? Et(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Ir("award-player-address", "Copy my player’s address", () => z, "tiny", () => tt(c.snapshot())),
      go: it,
      claim: (Rt) => {
        ie = !0, c.claimAward(Rt);
      },
      refresh: () => void c.awardRefresh(),
      connect: () => {
        var Rt;
        return (Rt = document.getElementById("radio-wallet-connect")) == null ? void 0 : Rt.click();
      },
      link: () => void c.link(),
      later: () => {
        Je = !0;
        try {
          localStorage.setItem(G, String(Date.now()));
        } catch {
        }
        tt(c.snapshot());
      },
      done: () => {
        ie = !1, ge = "ready", tt(c.snapshot());
      }
    }, p);
  }
  function Nc(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const w = document.documentElement, h = l.entries.filter((Se) => Se.kind === "play" && !["failed", "cancelled"].includes(Se.status)), z = w.hasAttribute("data-skin") && !w.hasAttribute("data-view") && h.length > 0;
    if (Hr = z, p.hidden = !z, !z) {
      p.replaceChildren();
      return;
    }
    is();
    const ue = L("ol");
    for (const Se of h.slice(0, Bs ? fn : xt)) {
      const { title: it, artist: Rt } = Zs(Se.song, Se), At = it || `Song #${Se.song}`, nt = L("li", "", "ppp-paid__row"), Ge = L("span", "", "ppp-paid__art"), He = vc(String(Se.song));
      if (He) {
        const tn = document.createElement("img");
        tn.src = He, tn.alt = "", tn.decoding = "async", Ge.append(tn);
      } else
        Ge.textContent = "♪", Ge.setAttribute("aria-hidden", "true");
      const Ht = L("span", "", "ppp-paid__t");
      if (Ht.append(L("b", At), L("span", [Rt, Di(Se.created)].filter(Boolean).join(" · "))), nt.append(Ge, Ht), Se.status === "confirmed" && Se.txid) {
        const tn = Zt("Receipt", Yt(Se.txid));
        tn.className = "ppp-paid__r", tn.setAttribute("aria-label", `Receipt for ${At}`), nt.append(tn);
      } else nt.append(L("span", Se.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ue.append(nt);
    }
    const Le = [L("h4", "Who you have paid"), ue];
    if (h.length > xt) {
      const Se = We(Bs ? "Show fewer" : `Show more (${Math.min(h.length, fn) - xt})`, () => {
        Bs = !Bs, tt(c.snapshot());
      }, "ppp-paid__more");
      Le.push(Se);
    }
    Le.push(L("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...Le);
  }
  function Ua(l) {
    var nt;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const w = l.award, h = l.slot === 0 ? l.listening : l.root, z = w != null && w.cls && gl(w.cls) ? ui(w.cls) : null, ue = !!w && !!z && !!h && ["ready", "fund", "over"].includes(l.step) && !(w.state === "unavailable" && w.number === void 0);
    if (p.hidden = !ue, !ue || !w || !z || !h) {
      p.replaceChildren();
      return;
    }
    const Le = JSON.stringify([w, h, !!l.busy]);
    if (p.getAttribute("data-sig") === Le) return;
    p.setAttribute("data-sig", Le);
    const Se = (Ge) => {
      const He = L("p", "", "ppp-award__h");
      return He.append(L("b", `${z.mark} Music Hero award`), L("span", Ge)), He;
    }, it = `No. ${String(w.number ?? 0).padStart(4, "0")}`, Rt = (Ge) => {
      const He = L("div", "", "ppp-award__art"), Ht = document.createElement("iframe");
      return Ht.src = Ge, Ht.title = `${z.name} record`, Ht.setAttribute("sandbox", "allow-scripts"), Ht.setAttribute("loading", "lazy"), He.append(Ht), He;
    }, At = [];
    if (w.state === "claimed") {
      if (At.push(Se(`${z.name} record · ${it}`)), w.inscription !== void 0 && At.push(Rt(`/i/${w.inscription}`)), At.push(L("p", w.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : w.holds === null || w.holds === void 0 ? `Yours: Xtrata inscription #${w.inscription}.` : `Yours for good: Xtrata inscription #${w.inscription}. It gives your player its ${z.name} colours.`, w.holds === !1 ? "ppp-mute" : "ppp-ok")), w.inscription !== void 0) {
        const Ge = L("p");
        Ge.append(Zt("Open it full screen ↗", `/i/${w.inscription}`)), At.push(Ge);
      }
      if (w.sendTx) {
        const Ge = L("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Ge.append(Zt("View", Yt(w.sendTx))), At.push(Ge);
      } else if (w.holds === !0 && w.inscription !== void 0) {
        const Ge = L("details", "", "ppp-award__send"), He = document.createElement("input");
        He.type = "text", He.placeholder = "SP… address to send it to", He.autocomplete = "off", He.spellcheck = !1, He.setAttribute("aria-label", "Address to send your record to");
        const Ht = We("Send my record…", () => void c.sendAward(He.value), "");
        Ht.disabled = !!l.busy, Ge.append(
          L("summary", "Send this record to someone"),
          L("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          He,
          Ht
        ), At.push(Ge);
      }
    } else if (w.claimTx) {
      At.push(Se(`${z.name} record · ${it}`));
      const Ge = L("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Ge.append(Zt("View", Yt(w.claimTx))), At.push(Ge);
    } else if (w.state === "ready") {
      At.push(Se(`${z.name} record · ${it}`));
      const Ge = typeof w.name == "string" && w.name ? w.name : null, He = new URLSearchParams({ n: String(w.number), a: h, ...Ge ? { b: Ge } : {}, p: String(w.need), s: Uy(Zg, w.number, h) });
      At.push(Rt(`/awards/${z.id}#${He}`)), At.push(L("p", `Your ${z.name} record is ready. You have paid artists for ${(nt = w.need) == null ? void 0 : nt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const Ht = L("div", "", "ppp-award__row");
      Ge ? (At.push(L("p", `Its plaque will carry ${Ge} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), Ht.append(We("Claim my record", () => {
        ie = !0, c.claimAward("auto");
      }, "primary"), We("Use my address only", () => {
        ie = !0, c.claimAward("none");
      }, "quiet"))) : w.name === null ? (At.push(L("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), Ht.append(We("Claim my record", () => {
        ie = !0, c.claimAward("none");
      }, "primary"), We("Check for a name again", () => void c.awardRefresh(), "quiet"))) : (At.push(L("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), Ht.append(We("Check for a name again", () => void c.awardRefresh(), "primary"), We("Claim with my address only", () => void c.claimAward("none"), "quiet"))), Ht.querySelectorAll("button").forEach((tn) => {
        tn.disabled = !!l.busy;
      }), At.push(Ht, L("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (w.state === "earning" && w.have !== void 0 && w.need) {
      At.push(Se(`${w.have.toLocaleString()} of ${w.need.toLocaleString()} paid plays`));
      const Ge = L("div", "", "ppp-award__bar"), He = document.createElement("i");
      He.style.width = `${Math.min(100, Math.round(w.have / w.need * 100))}%`, Ge.append(He);
      const Ht = w.need - w.have;
      At.push(Ge, L("p", `${Ht.toLocaleString()} more ${Ht === 1 ? "play" : "plays"} and your ${z.name} record is yours to claim.`, "ppp-mute"));
    } else
      At.push(Se(`${z.name} record · ${it}`)), At.push(L("p", w.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : w.state === "class-full" || w.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    p.replaceChildren(...At);
  }
  function zi(l, p) {
    var Se;
    const w = document.querySelector(".ppp-skin");
    if (!w) return;
    if (!p && (ee != null && ee.showing()) && ((Se = l.award) != null && Se.cls) && gl(l.award.cls) && (l.busy || l.armed)) {
      const it = ui(l.award.cls), Rt = L("span", "", "ppp-skin__t");
      Rt.append(L("b", `${it.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), L("span", "Xtrata Music Hero")), w.hidden = !1, w.replaceChildren(L("span", it.mark, "ppp-skin__art ppp-skin__art--none"), Rt);
      return;
    }
    const h = !!p && (!!l.busy || l.armed);
    if (w.hidden = !h, !h || !p) {
      w.replaceChildren();
      return;
    }
    const z = Ll(p.player.cover), ue = z ? L("img", "", "ppp-skin__art") : L("span", "♪", "ppp-skin__art ppp-skin__art--none");
    z && (ue.src = z, ue.alt = "");
    const Le = L("span", "", "ppp-skin__t");
    Le.append(L("b", p.player.title), L("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), w.replaceChildren(ue, Le);
  }
  function Hu(l, p, w) {
    var it, Rt, At, nt, Ge;
    const h = !!l.busy || l.armed, z = [...w];
    l.depositPending && l.arrival && z.push(U(l.arrival)), l.error ? z.push(L("p", l.error, l.error === nu ? "ppp-warn" : "ppp-bad")) : l.message && !h ? z.push(L("p", l.message, "ppp-cyan")) : l.notice && z.push(L("p", l.notice, "ppp-warn")), p.mode === "open" && qe && ((it = l.likeFunds) != null && it.album) && l.likeFunds.low && !l.likeFunds.pending && z.push(L("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ue = "Kept on this device with Face ID or your passkey. No app or account needed.", Le = null, Se = null;
    if (p.mode === "locked")
      Le = { label: "Continue listening", run: () => {
        En = An(), c.unlock();
      } }, Se = { label: "Use a different passkey", run: () => {
        En = null, c.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && bl(Dt) && Dt.album === p.player.id) {
        const He = window.XtrataRadio, Ht = es(p.player)[0], tn = Dt.phase === "playing";
        Le = { label: tn && !!((At = (Rt = He == null ? void 0 : He.getState) == null ? void 0 : Rt.call(He)) != null && At.playing) ? "Pause" : tn ? "Carry on" : "Play the first song", run: () => {
          var oo, Hs;
          tn ? (oo = He == null ? void 0 : He.playPause) == null || oo.call(He) : Ht && ((Hs = He == null ? void 0 : He.playToken) == null || Hs.call(He, Ht.id));
        } }, Se = { label: "Make my player and hear it all", run: () => void c.create() }, ue = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const He = Dt.phase === "done" && Dt.album === p.player.id;
        He && !z.length && z.push(L("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Le = { label: He ? "Keep listening" : "Open album", run: () => void c.create() }, Se = { label: "I've used Xtrata Music here before", run: () => void c.unlock(!0) };
      } else l.step === "locked" ? (Le = { label: "Open album", run: () => void c.unlock() }, Se = { label: "Use a different passkey", run: () => void c.unlock(!0) }) : l.step === "unsupported" ? z.push(L("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : z.length || z.push(L("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: p.mode,
      player: p.player,
      from: p.from,
      offered: p.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: p.mode === "arrive" && l.step === "intro" ? 1 : void 0,
      plays: p.mode === "open" ? l.balance === void 0 ? null : l.giftPlays : void 0,
      playsComing: l.depositPending,
      status: z,
      primary: Le,
      secondary: Se,
      hint: Le ? ue : void 0,
      asking: h,
      busy: !!l.busy,
      myPlays: yt(l),
      topUps: Il,
      canMake: !!((Ge = (nt = l.gate) == null ? void 0 : nt.gifts) != null && Ge.admin)
    };
  }
  const so = document.getElementById("findBox"), ap = document.getElementById("findBody"), Oa = so && ap ? AT(ap, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => bT(l == null ? void 0 : l.tracks, (p, w) => ({ title: ly(p, ji(w.title) ? "" : w.title), artist: ay(p, w.artist || "") }))),
    play: (l) => {
      var p, w;
      (w = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || w.call(p, l);
    },
    current: () => {
      var p, w, h, z;
      const l = Number((z = (h = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : h.nowPlaying) == null ? void 0 : z.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = c.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, w;
      return !!((w = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && w.call(p, l));
    },
    liked: (l) => lp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => m(0)
  }) : null;
  so == null || so.addEventListener("toggle", () => {
    so.open && (Oa == null || Oa.load());
  });
  let cp = "";
  const lp = () => {
    var p, w, h;
    const l = (h = (w = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : w.call(p)) == null ? void 0 : h.likes;
    return new Set(Array.isArray(l) ? l.map((z) => Number(z == null ? void 0 : z.tokenId)).filter(Number.isSafeInteger) : []);
  }, up = () => {
    var p, w, h, z, ue;
    if (!Oa || !(so != null && so.open)) return;
    const l = `${!!((p = c.snapshot().albumLock) != null && p.locked)}|${((ue = (z = (h = (w = window.XtrataRadio) == null ? void 0 : w.getState) == null ? void 0 : h.call(w)) == null ? void 0 : z.nowPlaying) == null ? void 0 : ue.tokenId) ?? ""}|${[...lp()].sort((Le, Se) => Le - Se).join(",")}`;
    l !== cp && (cp = l, Oa.refresh());
  }, Pu = /* @__PURE__ */ new Map();
  let dp = !1;
  const fp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const w = p == null ? void 0 : p.nowPlaying;
      if (w && Number.isSafeInteger(Number(w.tokenId)) && Pu.set(Number(w.tokenId), { title: w.title || void 0, artist: w.artist || void 0 }), up(), O) {
        const h = `${(w == null ? void 0 : w.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        h !== Ae && (Ae = h, tt(c.snapshot()));
      }
      if (bl(Dt)) {
        const h = !!(p != null && p.playing);
        F({ kind: "now", track: w && w.tokenId != null ? String(w.tokenId) : null, playing: h, at: Date.now() }), h !== dp && (dp = h, tt(c.snapshot()));
      }
    }), !0) : !1;
  };
  if (!fp()) {
    const l = setInterval(() => {
      fp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (bl(Dt) && F({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      is();
      const w = Zs(p.song, Pu.get(p.song));
      c.onListened({ song: p.song, id: p.id, title: w.title || void 0, artist: w.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void c.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || c.refresh();
  }), setInterval(() => {
    !document.hidden && (t || c.snapshot().step !== "off") && c.refresh();
  }, 15e3), c.refresh();
}
const HT = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", PT = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, UT = () => PT() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, OT = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, DT = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', W1 = class {
  constructor(e) {
    k8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && V3(e), this.callback(mu(e));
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
    var r, s, o, i, a, c, d, f, u, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (c = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && c !== void 0 ? c : e.webUrl : n === "Android" ? (f = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && f !== void 0 ? f : e.webUrl : (g = (u = this.getBrowserUrl(e)) !== null && u !== void 0 ? u : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = UT(), t = OT(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return at("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, at("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), at("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, at("div", { class: "flex flex-col space-y-[10px]" }, at("div", { class: "flex items-center" }, at("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), at("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, at("span", { class: "sr-only" }, "Close popup"), at("img", { src: HT }))), r ? at("p", null, "Select the wallet you want to connect to.") : at("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && at("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && at("div", { class: "mt-6" }, at("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), at("ul", { class: "space-y-3" }, this.installedProviders.map((o) => at("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, at("div", { class: "aspect-square basis-9 overflow-hidden" }, at("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), at("div", { class: "flex-1" }, at("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && at("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), at("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && at("div", { class: "mt-6" }, r ? at("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : at("div", { class: "mb-5 flex justify-between" }, at("p", { class: "text-sm font-medium" }, "Recommended wallets"), at("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, at("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, at("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), at("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), at("p", null, "What is a wallet? ", at("span", { class: "align-text-bottom text-[9px]" }, "↗")))), at("ul", { class: "space-y-3" }, n.map((o) => at("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, at("div", { class: "aspect-square basis-9 overflow-hidden" }, at("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), at("div", { class: "flex-1" }, at("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && at("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && at("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return o8(this);
  }
};
W1.style = DT;
const FT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: W1
}, Symbol.toStringTag, { value: "Module" }));

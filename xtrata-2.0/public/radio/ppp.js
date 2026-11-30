var s2 = Object.defineProperty;
var o2 = (e, t, n) => t in e ? s2(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Xa = (e, t, n) => o2(e, typeof t != "symbol" ? t + "" : t, n);
var dr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Fy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function jy(e) {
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
      typeof dr < "u" && dr || {}, r = {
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
        var E = {
          next: function() {
            var D = b.shift();
            return { done: D === void 0, value: D };
          }
        };
        return r.iterable && (E[Symbol.iterator] = function() {
          return E;
        }), E;
      }
      function h(b) {
        this.map = {}, b instanceof h ? b.forEach(function(E, D) {
          this.append(D, E);
        }, this) : Array.isArray(b) ? b.forEach(function(E) {
          if (E.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + E.length);
          this.append(E[0], E[1]);
        }, this) : b && Object.getOwnPropertyNames(b).forEach(function(E) {
          this.append(E, b[E]);
        }, this);
      }
      h.prototype.append = function(b, E) {
        b = a(b), E = c(E);
        var D = this.map[b];
        this.map[b] = D ? D + ", " + E : E;
      }, h.prototype.delete = function(b) {
        delete this.map[a(b)];
      }, h.prototype.get = function(b) {
        return b = a(b), this.has(b) ? this.map[b] : null;
      }, h.prototype.has = function(b) {
        return this.map.hasOwnProperty(a(b));
      }, h.prototype.set = function(b, E) {
        this.map[a(b)] = c(E);
      }, h.prototype.forEach = function(b, E) {
        for (var D in this.map)
          this.map.hasOwnProperty(D) && b.call(E, this.map[D], D, this);
      }, h.prototype.keys = function() {
        var b = [];
        return this.forEach(function(E, D) {
          b.push(D);
        }), d(b);
      }, h.prototype.values = function() {
        var b = [];
        return this.forEach(function(E) {
          b.push(E);
        }), d(b);
      }, h.prototype.entries = function() {
        var b = [];
        return this.forEach(function(E, D) {
          b.push([D, E]);
        }), d(b);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function u(b) {
        if (!b._noBody) {
          if (b.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          b.bodyUsed = !0;
        }
      }
      function m(b) {
        return new Promise(function(E, D) {
          b.onload = function() {
            E(b.result);
          }, b.onerror = function() {
            D(b.error);
          };
        });
      }
      function w(b) {
        var E = new FileReader(), D = m(E);
        return E.readAsArrayBuffer(b), D;
      }
      function S(b) {
        var E = new FileReader(), D = m(E), H = /charset=([A-Za-z0-9_-]+)/.exec(b.type), Z = H ? H[1] : "utf-8";
        return E.readAsText(b, Z), D;
      }
      function g(b) {
        for (var E = new Uint8Array(b), D = new Array(E.length), H = 0; H < E.length; H++)
          D[H] = String.fromCharCode(E[H]);
        return D.join("");
      }
      function k(b) {
        if (b.slice)
          return b.slice(0);
        var E = new Uint8Array(b.byteLength);
        return E.set(new Uint8Array(b)), E.buffer;
      }
      function B() {
        return this.bodyUsed = !1, this._initBody = function(b) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = b, b ? typeof b == "string" ? this._bodyText = b : r.blob && Blob.prototype.isPrototypeOf(b) ? this._bodyBlob = b : r.formData && FormData.prototype.isPrototypeOf(b) ? this._bodyFormData = b : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) ? this._bodyText = b.toString() : r.arrayBuffer && r.blob && s(b) ? (this._bodyArrayBuffer = k(b.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(b) || i(b)) ? this._bodyArrayBuffer = k(b) : this._bodyText = b = Object.prototype.toString.call(b) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof b == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(b) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
            return S(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(g(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(C);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var M = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function A(b) {
        var E = b.toUpperCase();
        return M.indexOf(E) > -1 ? E : b;
      }
      function $(b, E) {
        if (!(this instanceof $))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        E = E || {};
        var D = E.body;
        if (b instanceof $) {
          if (b.bodyUsed)
            throw new TypeError("Already read");
          this.url = b.url, this.credentials = b.credentials, E.headers || (this.headers = new h(b.headers)), this.method = b.method, this.mode = b.mode, this.signal = b.signal, !D && b._bodyInit != null && (D = b._bodyInit, b.bodyUsed = !0);
        } else
          this.url = String(b);
        if (this.credentials = E.credentials || this.credentials || "same-origin", (E.headers || !this.headers) && (this.headers = new h(E.headers)), this.method = A(E.method || this.method || "GET"), this.mode = E.mode || this.mode || null, this.signal = E.signal || this.signal || function() {
          if ("AbortController" in n) {
            var K = new AbortController();
            return K.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && D)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(D), (this.method === "GET" || this.method === "HEAD") && (E.cache === "no-store" || E.cache === "no-cache")) {
          var H = /([?&])_=[^&]*/;
          if (H.test(this.url))
            this.url = this.url.replace(H, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var Z = /\?/;
            this.url += (Z.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      $.prototype.clone = function() {
        return new $(this, { body: this._bodyInit });
      };
      function C(b) {
        var E = new FormData();
        return b.trim().split("&").forEach(function(D) {
          if (D) {
            var H = D.split("="), Z = H.shift().replace(/\+/g, " "), K = H.join("=").replace(/\+/g, " ");
            E.append(decodeURIComponent(Z), decodeURIComponent(K));
          }
        }), E;
      }
      function G(b) {
        var E = new h(), D = b.replace(/\r?\n[\t ]+/g, " ");
        return D.split("\r").map(function(H) {
          return H.indexOf(`
`) === 0 ? H.substr(1, H.length) : H;
        }).forEach(function(H) {
          var Z = H.split(":"), K = Z.shift().trim();
          if (K) {
            var Be = Z.join(":").trim();
            try {
              E.append(K, Be);
            } catch (ke) {
              console.warn("Response " + ke.message);
            }
          }
        }), E;
      }
      B.call($.prototype);
      function Y(b, E) {
        if (!(this instanceof Y))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (E || (E = {}), this.type = "default", this.status = E.status === void 0 ? 200 : E.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = E.statusText === void 0 ? "" : "" + E.statusText, this.headers = new h(E.headers), this.url = E.url || "", this._initBody(b);
      }
      B.call(Y.prototype), Y.prototype.clone = function() {
        return new Y(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, Y.error = function() {
        var b = new Y(null, { status: 200, statusText: "" });
        return b.ok = !1, b.status = 0, b.type = "error", b;
      };
      var J = [301, 302, 303, 307, 308];
      Y.redirect = function(b, E) {
        if (J.indexOf(E) === -1)
          throw new RangeError("Invalid status code");
        return new Y(null, { status: E, headers: { location: b } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(E, D) {
          this.message = E, this.name = D;
          var H = Error(E);
          this.stack = H.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function X(b, E) {
        return new Promise(function(D, H) {
          var Z = new $(b, E);
          if (Z.signal && Z.signal.aborted)
            return H(new t.DOMException("Aborted", "AbortError"));
          var K = new XMLHttpRequest();
          function Be() {
            K.abort();
          }
          K.onload = function() {
            var _ = {
              statusText: K.statusText,
              headers: G(K.getAllResponseHeaders() || "")
            };
            Z.url.indexOf("file://") === 0 && (K.status < 200 || K.status > 599) ? _.status = 200 : _.status = K.status, _.url = "responseURL" in K ? K.responseURL : _.headers.get("X-Request-URL");
            var N = "response" in K ? K.response : K.responseText;
            setTimeout(function() {
              D(new Y(N, _));
            }, 0);
          }, K.onerror = function() {
            setTimeout(function() {
              H(new TypeError("Network request failed"));
            }, 0);
          }, K.ontimeout = function() {
            setTimeout(function() {
              H(new TypeError("Network request timed out"));
            }, 0);
          }, K.onabort = function() {
            setTimeout(function() {
              H(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function ke(_) {
            try {
              return _ === "" && n.location.href ? n.location.href : _;
            } catch {
              return _;
            }
          }
          if (K.open(Z.method, ke(Z.url), !0), Z.credentials === "include" ? K.withCredentials = !0 : Z.credentials === "omit" && (K.withCredentials = !1), "responseType" in K && (r.blob ? K.responseType = "blob" : r.arrayBuffer && (K.responseType = "arraybuffer")), E && typeof E.headers == "object" && !(E.headers instanceof h || n.Headers && E.headers instanceof n.Headers)) {
            var Oe = [];
            Object.getOwnPropertyNames(E.headers).forEach(function(_) {
              Oe.push(a(_)), K.setRequestHeader(_, c(E.headers[_]));
            }), Z.headers.forEach(function(_, N) {
              Oe.indexOf(N) === -1 && K.setRequestHeader(N, _);
            });
          } else
            Z.headers.forEach(function(_, N) {
              K.setRequestHeader(N, _);
            });
          Z.signal && (Z.signal.addEventListener("abort", Be), K.onreadystatechange = function() {
            K.readyState === 4 && Z.signal.removeEventListener("abort", Be);
          }), K.send(typeof Z._bodyInit > "u" ? null : Z._bodyInit);
        });
      }
      return X.polyfill = !0, n.fetch || (n.fetch = X, n.Headers = h, n.Request = $, n.Response = Y), t.Headers = h, t.Request = $, t.Response = Y, t.fetch = X, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : dr);
})();
const i2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function a2(e, t) {
  const n = {};
  return Object.assign(n, i2, t), await fetch(e, n);
}
function c2(e) {
  let t = a2, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function l2(...e) {
  const { fetchLib: t, middlewares: n } = c2(e);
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
var ga;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(ga || (ga = {}));
var yi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(yi || (yi = {}));
var Fp;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Fp || (Fp = {}));
const u2 = "https://api.mainnet.hiro.so", d2 = "https://api.testnet.hiro.so", f2 = "http://localhost:3999", h2 = ["mainnet", "testnet", "devnet", "mocknet"];
let ya = class {
  constructor(t) {
    this.version = yi.Mainnet, this.chainId = ga.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === yi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? l2();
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
ya.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Fd();
    case "testnet":
      return new p2();
    case "devnet":
      return new g2();
    case "mocknet":
      return new Ry();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${h2.join(", ")}`);
  }
};
ya.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ya.fromName(e);
let Fd = class extends ya {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? u2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = yi.Mainnet, this.chainId = ga.Mainnet;
  }
}, p2 = class extends ya {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? d2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = yi.Testnet, this.chainId = ga.Testnet;
  }
}, Ry = class extends ya {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? f2,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = yi.Testnet, this.chainId = ga.Testnet;
  }
};
const g2 = Ry, zy = "xtrata.wallet.bridge.v1", y2 = (e) => typeof e == "object" && e !== null && e.protocol === zy, w2 = (e) => y2(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", m2 = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class Ya extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const jp = 12e4;
class b2 {
  constructor(t) {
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
    Xa(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !w2(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new Ya("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new Ya("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new Ya("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = m2(), o = { protocol: zy, kind: "request", id: s, method: t, params: n };
    return new Promise((i, a) => {
      const c = setTimeout(() => {
        this.pending.delete(s), a(
          new Ya(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? jp}ms.`
          )
        );
      }, this.options.timeoutMs ?? jp);
      this.pending.set(s, { resolve: i, reject: a, timer: c }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Ya("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const x2 = ["SP", "SM"], S2 = ["ST", "SN"], v2 = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return x2.includes(n) ? "mainnet" : S2.includes(n) ? "testnet" : null;
}, A2 = () => {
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
}, k2 = () => typeof window > "u" || !window.localStorage ? A2() : window.localStorage, qu = "xtrata.v15.1.wallet.session", Rp = "mainnet", Nl = { isConnected: !1 }, E2 = (e) => e.address ? v2(e.address) ?? e.network : e.network, Vy = (e) => !e.isConnected || !e.address ? { ...Nl } : E2(e) !== Rp ? { ...Nl } : {
  isConnected: !0,
  address: e.address,
  network: Rp,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, $2 = (e) => {
  if (!e)
    return { ...Nl };
  try {
    const t = JSON.parse(e);
    return Vy(t);
  } catch {
    return { ...Nl };
  }
}, I2 = (e) => {
  const t = Vy(e);
  return JSON.stringify(t);
}, L2 = (e) => {
  const t = k2();
  return {
    load: () => $2(t.getItem(qu)),
    save: (n) => {
      t.setItem(qu, I2(n));
    },
    clear: () => {
      t.removeItem(qu);
    }
  };
}, C2 = "https://browser.blockstack.org/auth", T2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Gy = ["store_write"], B2 = "blockstack-session", _2 = {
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
class M2 extends Ma {
  constructor(t, n = "") {
    super({ code: _i.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class zp extends Ma {
  constructor(t = "") {
    super({ code: _i.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class Rc extends Ma {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: _i.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class Vp extends Ma {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: _i.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class jd extends Ma {
  constructor(t) {
    super({ code: _i.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Ky extends Ma {
  constructor(t) {
    super({ code: _i.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const Gp = ["debug", "info", "warn", "error", "none"], Rd = {};
for (let e = 0; e < Gp.length; e++) {
  const t = Gp[e];
  Rd[t] = e;
}
class ia {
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
    return Rd[_2.logLevel] <= Rd[t];
  }
}
function N2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function P2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Wu(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function H2() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function U2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function O2(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function qf(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = U2(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    ia.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = O2(s, e.toString(), n);
    throw ia.error(o), new Error(o);
  }
  if (r)
    return {};
}
function Xo(e, t) {
  return Wf(sr(e), t);
}
function sr(e) {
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
  if (xr(e, Uint8Array))
    return BigInt(`0x${qe(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function D2(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function Kp(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Cc(e, t = 8) {
  return (typeof e == "bigint" ? e : sr(e)).toString(16).padStart(t * 2, "0");
}
function du(e) {
  return parseInt(e, 16);
}
function Wf(e, t = 16) {
  const n = Cc(e, t);
  return Mt(n);
}
function F2(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function j2(e, t) {
  return e & BigInt(1) << t;
}
function zd(e) {
  return R2(BigInt(`0x${qe(e)}`), BigInt(e.byteLength * 8));
}
function R2(e, t) {
  return j2(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const z2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function qe(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += z2[n];
  return t;
}
function Mt(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = D2(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Mi(e) {
  return new TextEncoder().encode(e);
}
function Tc(e) {
  return new TextDecoder().decode(e);
}
function V2(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function G2(e) {
  return String.fromCharCode.apply(null, e);
}
function K2(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Xp(e) {
  if (e.some(K2))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function $s(...e) {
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
function In(e) {
  return $s(...e.map((t) => typeof t == "number" ? Xp([t]) : t instanceof Array ? Xp(t) : t));
}
function xr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Xy = "https://api.mainnet.hiro.so", Yy = "https://api.testnet.hiro.so", qy = "http://localhost:3999", X2 = "https://hub.blockstack.org", Y2 = 33, Zu = 32;
function q2(e) {
  if (e.length < Zu * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Zu * 2), r = e.slice(2 + Zu * 2);
  return {
    recoveryId: du(t),
    r: n,
    s: r
  };
}
function Zf(e) {
  const t = typeof e == "string" ? Mt(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function W2(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function Z2(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function J2(e, t) {
  return e[t];
}
function Q2(e, t, n = 0) {
  return e[n] = t, e;
}
function ex(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function wi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const tx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function nx(e, t) {
  const n = {};
  return Object.assign(n, tx, t), await fetch(e, n);
}
function rx(e) {
  let t = nx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function sx(...e) {
  const { fetchLib: t, middlewares: n } = rx(e);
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
class Wy {
  constructor(t = Gy.slice(), n = ((a) => (a = qf("location", { returnEmptyObject: !0 })) == null ? void 0 : a.origin)(), r = "", s = "/manifest.json", o = void 0, i = C2) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Vd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function ox(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Zy(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function ix(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Vd(e.outputLen), Vd(e.blockLen);
}
function ax(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function cx(e, t) {
  Zy(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const oi = {
  number: Vd,
  bool: ox,
  bytes: Zy,
  hash: ix,
  exists: ax,
  output: cx
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Ju = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), hs = (e, t) => e << 32 - t | e >>> t, lx = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!lx)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ux(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Jf(e) {
  if (typeof e == "string" && (e = ux(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Jy = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ni(e) {
  const t = (r) => e().update(Jf(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Qy = class extends Jy {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, oi.hash(t);
    const r = Jf(n);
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
const fu = (e, t, n) => new Qy(e, t).update(n).digest();
fu.create = (e, t) => new Qy(e, t);
function dx(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let Qf = class extends Jy {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Ju(this.buffer);
  }
  update(t) {
    oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Jf(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = Ju(t);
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
    dx(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = Ju(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const fx = (e, t, n) => e & t ^ ~e & n, hx = (e, t, n) => e & t ^ e & n ^ t & n, px = new Uint32Array([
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
let ew = class extends Qf {
  constructor() {
    super(64, 32, 8, !1), this.A = po[0] | 0, this.B = po[1] | 0, this.C = po[2] | 0, this.D = po[3] | 0, this.E = po[4] | 0, this.F = po[5] | 0, this.G = po[6] | 0, this.H = po[7] | 0;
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
      const m = go[u - 15], w = go[u - 2], S = hs(m, 7) ^ hs(m, 18) ^ m >>> 3, g = hs(w, 17) ^ hs(w, 19) ^ w >>> 10;
      go[u] = g + go[u - 7] + S + go[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = hs(a, 6) ^ hs(a, 11) ^ hs(a, 25), w = h + m + fx(a, c, d) + px[u] + go[u] | 0, g = (hs(r, 2) ^ hs(r, 13) ^ hs(r, 22)) + hx(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    go.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, gx = class extends ew {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const wa = Ni(() => new ew());
Ni(() => new gx());
const yx = {}, tw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yx
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Bt = BigInt(0), ln = BigInt(1), Ro = BigInt(2), cc = BigInt(3), Yp = BigInt(8), Xt = Object.freeze({
  a: Bt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: ln,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), qp = (e, t) => (e + t / Ro) / t, zc = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = Xt, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -ln * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), a = qp(o * e, t), c = qp(-r * e, t);
    let d = Se(e - a * n - c * s, t), h = Se(-a * r - c * o, t);
    const u = d > i, m = h > i;
    if (u && (d = t - d), m && (h = t - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: u, k1: d, k2neg: m, k2: h };
  }
}, rs = 32, mi = 32, nw = 32, Pl = rs + 1, Hl = 2 * rs + 1;
function Wp(e) {
  const { a: t, b: n } = Xt, r = Se(e * e), s = Se(r * e);
  return Se(s + t * e + n);
}
const Vc = Xt.a === Bt;
class eh extends Error {
  constructor(t) {
    super(t);
  }
}
function Zp(e) {
  if (!(e instanceof Ft))
    throw new TypeError("JacobianPoint expected");
}
class Ft {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof wt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(wt.ZERO) ? Ft.ZERO : new Ft(t.x, t.y, ln);
  }
  static toAffineBatch(t) {
    const n = Sx(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return Ft.toAffineBatch(t).map(Ft.fromAffine);
  }
  equals(t) {
    Zp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t, c = Se(s * s), d = Se(a * a), h = Se(n * d), u = Se(o * c), m = Se(Se(r * a) * d), w = Se(Se(i * s) * c);
    return h === u && m === w;
  }
  negate() {
    return new Ft(this.x, Se(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Se(t * t), o = Se(n * n), i = Se(o * o), a = t + o, c = Se(Ro * (Se(a * a) - s - i)), d = Se(cc * s), h = Se(d * d), u = Se(h - Ro * c), m = Se(d * (c - u) - Yp * i), w = Se(Ro * n * r);
    return new Ft(u, m, w);
  }
  add(t) {
    Zp(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: a } = t;
    if (o === Bt || i === Bt)
      return this;
    if (n === Bt || r === Bt)
      return t;
    const c = Se(s * s), d = Se(a * a), h = Se(n * d), u = Se(o * c), m = Se(Se(r * a) * d), w = Se(Se(i * s) * c), S = Se(u - h), g = Se(w - m);
    if (S === Bt)
      return g === Bt ? this.double() : Ft.ZERO;
    const k = Se(S * S), B = Se(S * k), M = Se(h * k), A = Se(g * g - B - Ro * M), $ = Se(g * (M - A) - m * B), C = Se(s * a * S);
    return new Ft(A, $, C);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = Ft.ZERO;
    if (typeof t == "bigint" && t === Bt)
      return n;
    let r = e0(t);
    if (r === ln)
      return this;
    if (!Vc) {
      let u = n, m = this;
      for (; r > Bt; )
        r & ln && (u = u.add(m)), m = m.double(), r >>= ln;
      return u;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: a } = zc.splitScalar(r), c = n, d = n, h = this;
    for (; o > Bt || a > Bt; )
      o & ln && (c = c.add(h)), a & ln && (d = d.add(h)), h = h.double(), o >>= ln, a >>= ln;
    return s && (c = c.negate()), i && (d = d.negate()), d = new Ft(Se(d.x * zc.beta), d.y, d.z), c.add(d);
  }
  precomputeWindow(t) {
    const n = Vc ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(Ft.BASE) && (n = wt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Gd.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = Ft.normalizeZ(s), Gd.set(n, s)));
    let o = Ft.ZERO, i = Ft.BASE;
    const a = 1 + (Vc ? 128 / r : 256 / r), c = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, u = BigInt(r);
    for (let m = 0; m < a; m++) {
      const w = m * c;
      let S = Number(t & d);
      t >>= u, S > c && (S -= h, t += ln);
      const g = w, k = w + Math.abs(S) - 1, B = m % 2 !== 0, M = S < 0;
      S === 0 ? i = i.add(Gc(B, s[g])) : o = o.add(Gc(M, s[k]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = e0(t), s, o;
    if (Vc) {
      const { k1neg: i, k1: a, k2neg: c, k2: d } = zc.splitScalar(r);
      let { p: h, f: u } = this.wNAF(a, n), { p: m, f: w } = this.wNAF(d, n);
      h = Gc(i, h), m = Gc(c, m), m = new Ft(Se(m.x * zc.beta), m.y, m.z), s = h.add(m), o = u.add(w);
    } else {
      const { p: i, f: a } = this.wNAF(r, n);
      s = i, o = a;
    }
    return Ft.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(Ft.ZERO);
    t == null && (t = o ? Yp : Na(s));
    const i = t, a = Se(i * i), c = Se(a * i), d = Se(n * a), h = Se(r * c), u = Se(s * i);
    if (o)
      return wt.ZERO;
    if (u !== ln)
      throw new Error("invZ was invalid");
    return new wt(d, h);
  }
}
Ft.BASE = new Ft(Xt.Gx, Xt.Gy, ln);
Ft.ZERO = new Ft(Bt, ln, Bt);
function Gc(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Gd = /* @__PURE__ */ new WeakMap();
class wt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Gd.delete(this);
  }
  hasEvenY() {
    return this.y % Ro === Bt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Nr(n ? t : t.subarray(1));
    if (!kl(r))
      throw new Error("Point is not on curve");
    const s = Wp(r);
    let o = xx(s);
    const i = (o & ln) === ln;
    n ? i && (o = Se(-o)) : (t[0] & 1) === 1 !== i && (o = Se(-o));
    const a = new wt(r, o);
    return a.assertValidity(), a;
  }
  static fromUncompressedHex(t) {
    const n = Nr(t.subarray(1, rs + 1)), r = Nr(t.subarray(rs + 1, rs * 2 + 1)), s = new wt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Is(t), r = n.length, s = n[0];
    if (r === rs)
      return this.fromCompressedHex(n);
    if (r === Pl && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === Hl && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${Pl} compressed bytes or ${Hl} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return wt.BASE.multiply(bi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = ow(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = th(Is(t)), { n: a } = Xt, c = r === 2 || r === 3 ? s + a : s, d = Na(c, a), h = Se(-i * d, a), u = Se(o * d, a), m = r & 1 ? "03" : "02", w = wt.fromHex(m + zo(c)), S = wt.BASE.multiplyAndAddUnsafe(w, h, u);
    if (!S)
      throw new Error("Cannot recover signature: point at infinify");
    return S.assertValidity(), S;
  }
  toRawBytes(t = !1) {
    return Vo(this.toHex(t));
  }
  toHex(t = !1) {
    const n = zo(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${zo(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!kl(n) || !kl(r))
      throw new Error(t);
    const s = Se(r * r), o = Wp(n);
    if (Se(s - o) !== Bt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new wt(this.x, Se(-this.y));
  }
  double() {
    return Ft.fromAffine(this).double().toAffine();
  }
  add(t) {
    return Ft.fromAffine(this).add(Ft.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return Ft.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = Ft.fromAffine(this), o = n === Bt || n === ln || this !== wt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = Ft.fromAffine(t).multiplyUnsafe(r), a = o.add(i);
    return a.equals(Ft.ZERO) ? void 0 : a.toAffine();
  }
}
wt.BASE = new wt(Xt.Gx, Xt.Gy);
wt.ZERO = new wt(Bt, Bt);
function Jp(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function Qp(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${ma(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Nr(n), left: e.subarray(t + 2) };
}
function wx(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${ma(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = Qp(e.subarray(2)), { data: r, left: s } = Qp(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${ma(s)}`);
  return { r: t, s: r };
}
class Mr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? ma(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Mr(Ul(s.slice(0, 64)), Ul(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = wx(n ? t : Vo(t));
    return new Mr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!xa(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!xa(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = Xt.n >> ln;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Mr(this.r, Se(-this.s, Xt.n)) : this;
  }
  toDERRawBytes() {
    return Vo(this.toDERHex());
  }
  toDERHex() {
    const t = Jp(qa(this.s)), n = Jp(qa(this.r)), r = t.length / 2, s = n.length / 2, o = qa(r), i = qa(s);
    return `30${qa(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Vo(this.toCompactHex());
  }
  toCompactHex() {
    return zo(this.r) + zo(this.s);
  }
}
function Fo(...e) {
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
const mx = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ma(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += mx[e[n]];
  return t;
}
const bx = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function zo(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Bt <= e && e < bx))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function ba(e) {
  const t = Vo(zo(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function qa(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function Ul(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function Vo(e) {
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
function Nr(e) {
  return Ul(ma(e));
}
function Is(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : Vo(e);
}
function e0(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && xa(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Se(e, t = Xt.P) {
  const n = e % t;
  return n >= Bt ? n : t + n;
}
function Dr(e, t) {
  const { P: n } = Xt;
  let r = e;
  for (; t-- > Bt; )
    r *= r, r %= n;
  return r;
}
function xx(e) {
  const { P: t } = Xt, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), a = BigInt(88), c = e * e * e % t, d = c * c * e % t, h = Dr(d, cc) * d % t, u = Dr(h, cc) * d % t, m = Dr(u, Ro) * c % t, w = Dr(m, r) * m % t, S = Dr(w, s) * w % t, g = Dr(S, i) * S % t, k = Dr(g, a) * g % t, B = Dr(k, i) * S % t, M = Dr(B, cc) * d % t, A = Dr(M, o) * w % t, $ = Dr(A, n) * c % t, C = Dr($, Ro);
  if (C * C % t !== e)
    throw new Error("Cannot find square root");
  return C;
}
function Na(e, t = Xt.P) {
  if (e === Bt || t <= Bt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Se(e, t), r = t, s = Bt, o = ln;
  for (; n !== Bt; ) {
    const a = r / n, c = r % n, d = s - o * a;
    r = n, n = c, s = o, o = d;
  }
  if (r !== ln)
    throw new Error("invert: does not exist");
  return Se(s, t);
}
function Sx(e, t = Xt.P) {
  const n = new Array(e.length), r = e.reduce((o, i, a) => i === Bt ? o : (n[a] = o, Se(o * i, t)), ln), s = Na(r, t);
  return e.reduceRight((o, i, a) => i === Bt ? o : (n[a] = Se(o * n[a], t), Se(o * i, t)), s), n;
}
function vx(e) {
  const t = e.length * 8 - mi * 8, n = Nr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function th(e, t = !1) {
  const n = vx(e);
  if (t)
    return n;
  const { n: r } = Xt;
  return n >= r ? n - r : n;
}
let ha, lc;
class rw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return Sn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return lc(this.k, ...t);
  }
  checkSync() {
    if (typeof lc != "function")
      throw new eh("hmacSha256Sync needs to be set");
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
    return Fo(...n);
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
    return Fo(...n);
  }
}
function xa(e) {
  return Bt < e && e < Xt.n;
}
function kl(e) {
  return Bt < e && e < Xt.P;
}
function sw(e, t, n, r = !0) {
  const { n: s } = Xt, o = th(e, !0);
  if (!xa(o))
    return;
  const i = Na(o, s), a = wt.BASE.multiply(o), c = Se(a.x, s);
  if (c === Bt)
    return;
  const d = Se(i * Se(t + n * c, s), s);
  if (d === Bt)
    return;
  let h = new Mr(c, d), u = (a.x === h.r ? 0 : 2) | Number(a.y & ln);
  return r && h.hasHighS() && (h = h.normalizeS(), u ^= 1), { sig: h, recovery: u };
}
function bi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * mi)
      throw new Error("Expected 32 bytes of private key");
    t = Ul(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== mi)
      throw new Error("Expected 32 bytes of private key");
    t = Nr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!xa(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function nh(e) {
  return e instanceof wt ? (e.assertValidity(), e) : wt.fromHex(e);
}
function ow(e) {
  if (e instanceof Mr)
    return e.assertValidity(), e;
  try {
    return Mr.fromDER(e);
  } catch {
    return Mr.fromCompact(e);
  }
}
function Bc(e, t = !1) {
  return wt.fromPrivateKey(e).toRawBytes(t);
}
function Ax(e, t, n, r = !1) {
  return wt.fromSignature(e, t, n).toRawBytes(r);
}
function t0(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === Pl || r === Hl : n ? r === Pl * 2 || r === Hl * 2 : e instanceof wt;
}
function rh(e, t, n = !1) {
  if (t0(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!t0(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = nh(t);
  return r.assertValidity(), r.multiply(bi(e)).toRawBytes(n);
}
function iw(e) {
  const t = e.length > rs ? e.slice(0, rs) : e;
  return Nr(t);
}
function kx(e) {
  const t = iw(e), n = Se(t, Xt.n);
  return aw(n < Bt ? t : n);
}
function aw(e) {
  return ba(e);
}
function cw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Is(e), s = bi(t), o = [aw(s), kx(r)];
  if (n != null) {
    n === !0 && (n = Sn.randomBytes(rs));
    const c = Is(n);
    if (c.length !== rs)
      throw new Error(`sign: Expected ${rs} bytes of extra data`);
    o.push(c);
  }
  const i = Fo(...o), a = iw(r);
  return { seed: i, m: a, d: s };
}
function lw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function Ex(e, t, n = {}) {
  const { seed: r, m: s, d: o } = cw(e, t, n.extraEntropy), i = new rw(nw, mi);
  await i.reseed(r);
  let a;
  for (; !(a = sw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return lw(a, n);
}
function hu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = cw(e, t, n.extraEntropy), i = new rw(nw, mi);
  i.reseedSync(r);
  let a;
  for (; !(a = sw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return lw(a, n);
}
const $x = { strict: !0 };
function Ix(e, t, n, r = $x) {
  let s;
  try {
    s = ow(e), t = Is(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const a = th(t);
  let c;
  try {
    c = nh(n);
  } catch {
    return !1;
  }
  const { n: d } = Xt, h = Na(i, d), u = Se(a * h, d), m = Se(o * h, d), w = wt.BASE.multiplyAndAddUnsafe(c, u, m);
  return w ? Se(w.x, d) === o : !1;
}
function Ol(e) {
  return Se(Nr(e), Xt.n);
}
class Sa {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Is(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Nr(n.subarray(0, 32)), s = Nr(n.subarray(32, 64));
    return new Sa(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!kl(t) || !xa(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return zo(this.r) + zo(this.s);
  }
  toRawBytes() {
    return Vo(this.toHex());
  }
}
function Lx(e) {
  return wt.fromPrivateKey(e).toRawX();
}
class uw {
  constructor(t, n, r = Sn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Is(t);
    const { x: s, scalar: o } = this.getScalar(bi(n));
    if (this.px = s, this.d = o, this.rand = Is(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = wt.fromPrivateKey(t), r = n.hasEvenY() ? t : Xt.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return ba(t ^ Nr(n));
  }
  finalizeNonce(t) {
    const n = Se(Nr(t), Xt.n);
    if (n === Bt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new Sa(t.x, Se(n + r * s, Xt.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Sn.taggedHash, i = this.initNonce(n, await o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(await o(Do.nonce, i, r, t)), h = Ol(await o(Do.challenge, c, r, t)), u = this.finalizeSig(a, d, h, n);
    return await hw(u, t, r) || this.error(), u;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Sn.taggedHashSync, i = this.initNonce(n, o(Do.aux, s)), { R: a, rx: c, k: d } = this.finalizeNonce(o(Do.nonce, i, r, t)), h = Ol(o(Do.challenge, c, r, t)), u = this.finalizeSig(a, d, h, n);
    return pw(u, t, r) || this.error(), u;
  }
}
async function Cx(e, t, n) {
  return new uw(e, t, n).calc();
}
function Tx(e, t, n) {
  return new uw(e, t, n).calcSync();
}
function dw(e, t, n) {
  const r = e instanceof Sa, s = r ? e : Sa.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Is(t),
    P: nh(n)
  };
}
function fw(e, t, n, r) {
  const s = wt.BASE.multiplyAndAddUnsafe(t, bi(n), Se(-r, Xt.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function hw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = dw(e, t, n), a = Ol(await Sn.taggedHash(Do.challenge, ba(r), i.toRawX(), o));
    return fw(r, i, s, a);
  } catch {
    return !1;
  }
}
function pw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = dw(e, t, n), a = Ol(Sn.taggedHashSync(Do.challenge, ba(r), i.toRawX(), o));
    return fw(r, i, s, a);
  } catch (r) {
    if (r instanceof eh)
      throw r;
    return !1;
  }
}
const Bx = {
  Signature: Sa,
  getPublicKey: Lx,
  sign: Cx,
  verify: hw,
  signSync: Tx,
  verifySync: pw
};
wt.BASE._setWindowSize(8);
const kr = {
  node: tw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Do = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, Kc = {}, Sn = {
  bytesToHex: ma,
  hexToBytes: Vo,
  concatBytes: Fo,
  mod: Se,
  invert: Na,
  isValidPrivateKey(e) {
    try {
      return bi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: ba,
  _normalizePrivateKey: bi,
  hashToPrivateKey: (e) => {
    e = Is(e);
    const t = mi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Se(Nr(e), Xt.n - ln) + ln;
    return ba(n);
  },
  randomBytes: (e = 32) => {
    if (kr.web)
      return kr.web.getRandomValues(new Uint8Array(e));
    if (kr.node) {
      const { randomBytes: t } = kr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Sn.hashToPrivateKey(Sn.randomBytes(mi + 8)),
  precompute(e = 8, t = wt.BASE) {
    const n = t === wt.BASE ? t : new wt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(cc), n;
  },
  sha256: async (...e) => {
    if (kr.web) {
      const t = await kr.web.subtle.digest("SHA-256", Fo(...e));
      return new Uint8Array(t);
    } else if (kr.node) {
      const { createHash: t } = kr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (kr.web) {
      const n = await kr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Fo(...t), s = await kr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (kr.node) {
      const { createHmac: n } = kr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = Kc[e];
    if (n === void 0) {
      const r = await Sn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Kc[e] = n;
    }
    return Sn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof ha != "function")
      throw new eh("sha256Sync is undefined, you need to set it");
    let n = Kc[e];
    if (n === void 0) {
      const r = ha(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Fo(r, r), Kc[e] = n;
    }
    return ha(n, ...t);
  },
  _JacobianPoint: Ft
};
Object.defineProperties(Sn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return ha;
    },
    set(e) {
      ha || (ha = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return lc;
    },
    set(e) {
      lc || (lc = e);
    }
  }
});
const _x = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: Xt,
  Point: wt,
  Signature: Mr,
  getPublicKey: Bc,
  getSharedSecret: rh,
  recoverPublicKey: Ax,
  schnorr: Bx,
  sign: Ex,
  signSync: hu,
  utils: Sn,
  verify: Ix
}, Symbol.toStringTag, { value: "Module" }));
var _c = {};
_c.byteLength = Ux;
var Mx = _c.toByteArray = Dx, Nx = _c.fromByteArray = Rx, xs = [], jr = [], Px = typeof Uint8Array < "u" ? Uint8Array : Array, Qu = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Qi = 0, Hx = Qu.length; Qi < Hx; ++Qi)
  xs[Qi] = Qu[Qi], jr[Qu.charCodeAt(Qi)] = Qi;
jr[45] = 62;
jr[95] = 63;
function gw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Ux(e) {
  var t = gw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Ox(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function Dx(e) {
  var t, n = gw(e), r = n[0], s = n[1], o = new Px(Ox(e, r, s)), i = 0, a = s > 0 ? r - 4 : r, c;
  for (c = 0; c < a; c += 4)
    t = jr[e.charCodeAt(c)] << 18 | jr[e.charCodeAt(c + 1)] << 12 | jr[e.charCodeAt(c + 2)] << 6 | jr[e.charCodeAt(c + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = jr[e.charCodeAt(c)] << 2 | jr[e.charCodeAt(c + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = jr[e.charCodeAt(c)] << 10 | jr[e.charCodeAt(c + 1)] << 4 | jr[e.charCodeAt(c + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function Fx(e) {
  return xs[e >> 18 & 63] + xs[e >> 12 & 63] + xs[e >> 6 & 63] + xs[e & 63];
}
function jx(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(Fx(r));
  return s.join("");
}
function Rx(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, a = n - r; i < a; i += o)
    s.push(jx(e, i, i + o > a ? a : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    xs[t >> 2] + xs[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    xs[t >> 10] + xs[t >> 4 & 63] + xs[t << 2 & 63] + "="
  )), s.join("");
}
function zx() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Vx = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Gx() {
  if (zx())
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
    throw new Error(Vx);
  }
}
class Kx {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array($s(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array($s(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class Xx {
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
async function yw() {
  const e = await Gx();
  return e.name === "subtleCrypto" ? new Xx(e.lib) : new Kx(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Yx(e) {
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
  function h(w) {
    if (w instanceof Uint8Array || (ArrayBuffer.isView(w) ? w = new Uint8Array(w.buffer, w.byteOffset, w.byteLength) : Array.isArray(w) && (w = Uint8Array.from(w))), !(w instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (w.length === 0)
      return "";
    for (var S = 0, g = 0, k = 0, B = w.length; k !== B && w[k] === 0; )
      k++, S++;
    for (var M = (B - k) * d + 1 >>> 0, A = new Uint8Array(M); k !== B; ) {
      for (var $ = w[k], C = 0, G = M - 1; ($ !== 0 || C < g) && G !== -1; G--, C++)
        $ += 256 * A[G] >>> 0, A[G] = $ % i >>> 0, $ = $ / i >>> 0;
      if ($ !== 0)
        throw new Error("Non-zero carry");
      g = C, k++;
    }
    for (var Y = M - g; Y !== M && A[Y] === 0; )
      Y++;
    for (var J = a.repeat(S); Y < M; ++Y)
      J += e.charAt(A[Y]);
    return J;
  }
  function u(w) {
    if (typeof w != "string")
      throw new TypeError("Expected String");
    if (w.length === 0)
      return new Uint8Array();
    for (var S = 0, g = 0, k = 0; w[S] === a; )
      g++, S++;
    for (var B = (w.length - S) * c + 1 >>> 0, M = new Uint8Array(B); w[S]; ) {
      var A = w.charCodeAt(S);
      if (A > 255)
        return;
      var $ = t[A];
      if ($ === 255)
        return;
      for (var C = 0, G = B - 1; ($ !== 0 || C < k) && G !== -1; G--, C++)
        $ += i * M[G] >>> 0, M[G] = $ % 256 >>> 0, $ = $ / 256 >>> 0;
      if ($ !== 0)
        throw new Error("Non-zero carry");
      k = C, S++;
    }
    for (var Y = B - k; Y !== B && M[Y] === 0; )
      Y++;
    for (var J = new Uint8Array(g + (B - Y)), X = g; Y !== B; )
      J[X++] = M[Y++];
    return J;
  }
  function m(w) {
    var S = u(w);
    if (S)
      return S;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: u,
    decode: m
  };
}
var ww = Yx;
const qx = ww, Wx = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Zx = qx(Wx);
const Jx = /* @__PURE__ */ Fy(Zx), Qx = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), mw = Uint8Array.from({ length: 16 }, (e, t) => t), eS = mw.map((e) => (9 * e + 5) % 16);
let sh = [mw], oh = [eS];
for (let e = 0; e < 4; e++)
  for (let t of [sh, oh])
    t.push(t[e].map((n) => Qx[n]));
const bw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), tS = sh.map((e, t) => e.map((n) => bw[t][n])), nS = oh.map((e, t) => e.map((n) => bw[t][n])), rS = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), sS = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Xc = (e, t) => e << t | e >>> 32 - t;
function n0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Yc = new Uint32Array(16);
let oS = class extends Qf {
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
    for (let w = 0; w < 16; w++, n += 4)
      Yc[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, m = u;
    for (let w = 0; w < 5; w++) {
      const S = 4 - w, g = rS[w], k = sS[w], B = sh[w], M = oh[w], A = tS[w], $ = nS[w];
      for (let C = 0; C < 16; C++) {
        const G = Xc(r + n0(w, o, a, d) + Yc[B[C]] + g, A[C]) + u | 0;
        r = u, u = d, d = Xc(a, 10) | 0, a = o, o = G;
      }
      for (let C = 0; C < 16; C++) {
        const G = Xc(s + n0(S, i, c, h) + Yc[M[C]] + k, $[C]) + m | 0;
        s = m, m = h, h = Xc(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + m | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    Yc.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const iS = Ni(() => new oS());
function aS(e) {
  return iS(e);
}
const qc = BigInt(2 ** 32 - 1), Kd = BigInt(32);
function xw(e, t = !1) {
  return t ? { h: Number(e & qc), l: Number(e >> Kd & qc) } : { h: Number(e >> Kd & qc) | 0, l: Number(e & qc) | 0 };
}
function cS(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = xw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const lS = (e, t) => BigInt(e >>> 0) << Kd | BigInt(t >>> 0), uS = (e, t, n) => e >>> n, dS = (e, t, n) => e << 32 - n | t >>> n, fS = (e, t, n) => e >>> n | t << 32 - n, hS = (e, t, n) => e << 32 - n | t >>> n, pS = (e, t, n) => e << 64 - n | t >>> n - 32, gS = (e, t, n) => e >>> n - 32 | t << 64 - n, yS = (e, t) => t, wS = (e, t) => e, mS = (e, t, n) => e << n | t >>> 32 - n, bS = (e, t, n) => t << n | e >>> 32 - n, xS = (e, t, n) => t << n - 32 | e >>> 64 - n, SS = (e, t, n) => e << n - 32 | t >>> 64 - n;
function vS(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const AS = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), kS = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, ES = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), $S = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, IS = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), LS = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, lt = {
  fromBig: xw,
  split: cS,
  toBig: lS,
  shrSH: uS,
  shrSL: dS,
  rotrSH: fS,
  rotrSL: hS,
  rotrBH: pS,
  rotrBL: gS,
  rotr32H: yS,
  rotr32L: wS,
  rotlSH: mS,
  rotlSL: bS,
  rotlBH: xS,
  rotlBL: SS,
  add: vS,
  add3L: AS,
  add3H: kS,
  add4L: ES,
  add4H: $S,
  add5H: LS,
  add5L: IS
}, [CS, TS] = lt.split([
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
].map((e) => BigInt(e))), yo = new Uint32Array(80), wo = new Uint32Array(80);
let pu = class extends Qf {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      yo[A] = t.getUint32(n), wo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = yo[A - 15] | 0, C = wo[A - 15] | 0, G = lt.rotrSH($, C, 1) ^ lt.rotrSH($, C, 8) ^ lt.shrSH($, C, 7), Y = lt.rotrSL($, C, 1) ^ lt.rotrSL($, C, 8) ^ lt.shrSL($, C, 7), J = yo[A - 2] | 0, X = wo[A - 2] | 0, b = lt.rotrSH(J, X, 19) ^ lt.rotrBH(J, X, 61) ^ lt.shrSH(J, X, 6), E = lt.rotrSL(J, X, 19) ^ lt.rotrBL(J, X, 61) ^ lt.shrSL(J, X, 6), D = lt.add4L(Y, E, wo[A - 7], wo[A - 16]), H = lt.add4H(D, G, b, yo[A - 7], yo[A - 16]);
      yo[A] = H | 0, wo[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = lt.rotrSH(u, m, 14) ^ lt.rotrSH(u, m, 18) ^ lt.rotrBH(u, m, 41), C = lt.rotrSL(u, m, 14) ^ lt.rotrSL(u, m, 18) ^ lt.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = lt.add5L(M, C, Y, TS[A], wo[A]), X = lt.add5H(J, B, $, G, CS[A], yo[A]), b = J | 0, E = lt.rotrSH(r, s, 28) ^ lt.rotrBH(r, s, 34) ^ lt.rotrBH(r, s, 39), D = lt.rotrSL(r, s, 28) ^ lt.rotrBL(r, s, 34) ^ lt.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = lt.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = lt.add3L(b, D, Z);
      r = lt.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = lt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = lt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = lt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = lt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = lt.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = lt.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = lt.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = lt.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    yo.fill(0), wo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, BS = class extends pu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, _S = class extends pu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, MS = class extends pu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const NS = Ni(() => new pu());
Ni(() => new BS());
Ni(() => new _S());
Ni(() => new MS());
function Sw(e) {
  return wa(e);
}
function PS(e) {
  return NS(e);
}
const HS = 0;
Sn.hmacSha256Sync = (e, ...t) => {
  const n = fu.create(wa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function US() {
  return qe(Sn.randomPrivateKey());
}
function OS(e) {
  const t = wa(wa(e));
  return Jx.encode($s(e, t).slice(0, e.length + 4));
}
function DS(e, t) {
  return OS($s(new Uint8Array([e]), t.slice(0, 20)));
}
function vw(e, t = HS) {
  const n = typeof e == "string" ? Mt(e) : e, r = aS(Sw(n));
  return DS(t, r);
}
function Aw(e) {
  const t = Zf(e);
  return qe(Bc(t.slice(0, 32), !0));
}
Sn.hmacSha256Sync = (e, ...t) => {
  const n = fu.create(wa, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var Dl;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(Dl || (Dl = {}));
async function FS(e, t, n) {
  return await (await yw()).encrypt("aes-256-cbc", t, e, n);
}
async function jS(e, t, n) {
  return await (await yw()).decrypt("aes-256-cbc", t, e, n);
}
function kw(e, t) {
  return fu(wa, e, t);
}
function RS(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function Ew(e) {
  const t = PS(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function zS(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function VS(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Dl.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Dl.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !zS(e))
    return t;
  try {
    return wt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function GS(e, t, n, r) {
  const s = VS(e);
  if (!s.result)
    throw s;
  const o = Sn.randomPrivateKey(), i = Bc(o, !0);
  let a = rh(o, e, !0);
  a = a.slice(1);
  const c = Ew(a), d = Sn.randomBytes(16), h = await FS(d, c.encryptionKey, t), u = $s(d, i, h), m = kw(c.hmacKey, u);
  let w;
  if (!r || r === "hex")
    w = qe(h);
  else if (r === "base64")
    w = Nx(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const S = {
    iv: qe(d),
    ephemeralPK: qe(i),
    cipherText: w,
    mac: qe(m),
    wasString: n
  };
  return r && r !== "hex" && (S.cipherTextEncoding = r), S;
}
async function $w(e, t) {
  if (!t.ephemeralPK)
    throw new Vp("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = rh(e, n, !0);
  r = r.slice(1);
  const s = Ew(r), o = Mt(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = Mt(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Mx(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const a = $s(o, Mt(n), i), c = kw(s.hmacKey, a), d = Mt(t.mac);
  if (!RS(d, c))
    throw new Vp("Decryption failed: failure in MAC check");
  const h = await jS(o, s.encryptionKey, i);
  return t.wasString ? Tc(h) : h;
}
function KS(e, t) {
  const n = typeof t == "string" ? Mi(t) : t, r = Aw(e), s = Sw(n), o = hu(s, e);
  return {
    signature: qe(o),
    publicKey: r
  };
}
async function XS(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = Aw(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? Mi(e) : e, i = await GS(n.publicKey, o, s, n.cipherTextEncoding);
  let a = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const c = KS(r, a), d = {
      signature: c.signature,
      publicKey: c.publicKey,
      cipherText: a
    };
    a = JSON.stringify(d);
  }
  return a;
}
function YS(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return $w(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var Yn = {}, va = {}, cr = {};
Object.defineProperty(cr, "__esModule", { value: !0 });
cr.decode = cr.encode = cr.unescape = cr.escape = cr.pad = void 0;
const Iw = _c;
function ih(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
cr.pad = ih;
function Lw(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
cr.escape = Lw;
function Cw(e) {
  return ih(e).replace(/-/g, "+").replace(/_/g, "/");
}
cr.unescape = Cw;
function qS(e) {
  return Lw((0, Iw.fromByteArray)(new TextEncoder().encode(e)));
}
cr.encode = qS;
function WS(e) {
  return new TextDecoder().decode((0, Iw.toByteArray)(ih(Cw(e))));
}
cr.decode = WS;
var gu = {}, yu = {}, Tw = {}, qs = {}, wu = {};
Object.defineProperty(wu, "__esModule", { value: !0 });
wu.crypto = void 0;
wu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = a, e.u8 = c, e.u32 = d, e.clean = h, e.createView = u, e.rotr = m, e.rotl = w, e.byteSwap = S, e.byteSwap32 = g, e.bytesToHex = M, e.hexToBytes = C, e.asyncLoop = Y, e.utf8ToBytes = J, e.bytesToUtf8 = X, e.toBytes = b, e.kdfInputToBytes = E, e.concatBytes = D, e.checkOpts = H, e.createHasher = K, e.createOptHasher = Be, e.createXOFer = ke, e.randomBytes = Oe;
  const t = wu;
  function n(_) {
    return _ instanceof Uint8Array || ArrayBuffer.isView(_) && _.constructor.name === "Uint8Array";
  }
  function r(_) {
    if (!Number.isSafeInteger(_) || _ < 0)
      throw new Error("positive integer expected, got " + _);
  }
  function s(_, ...N) {
    if (!n(_))
      throw new Error("Uint8Array expected");
    if (N.length > 0 && !N.includes(_.length))
      throw new Error("Uint8Array expected of length " + N + ", got length=" + _.length);
  }
  function o(_) {
    if (typeof _ != "function" || typeof _.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(_.outputLen), r(_.blockLen);
  }
  function i(_, N = !0) {
    if (_.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (N && _.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function a(_, N) {
    s(_);
    const ae = N.outputLen;
    if (_.length < ae)
      throw new Error("digestInto() expects output buffer of length at least " + ae);
  }
  function c(_) {
    return new Uint8Array(_.buffer, _.byteOffset, _.byteLength);
  }
  function d(_) {
    return new Uint32Array(_.buffer, _.byteOffset, Math.floor(_.byteLength / 4));
  }
  function h(..._) {
    for (let N = 0; N < _.length; N++)
      _[N].fill(0);
  }
  function u(_) {
    return new DataView(_.buffer, _.byteOffset, _.byteLength);
  }
  function m(_, N) {
    return _ << 32 - N | _ >>> N;
  }
  function w(_, N) {
    return _ << N | _ >>> 32 - N >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function S(_) {
    return _ << 24 & 4278190080 | _ << 8 & 16711680 | _ >>> 8 & 65280 | _ >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (_) => _ : (_) => S(_), e.byteSwapIfBE = e.swap8IfBE;
  function g(_) {
    for (let N = 0; N < _.length; N++)
      _[N] = S(_[N]);
    return _;
  }
  e.swap32IfBE = e.isLE ? (_) => _ : g;
  const k = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", B = /* @__PURE__ */ Array.from({ length: 256 }, (_, N) => N.toString(16).padStart(2, "0"));
  function M(_) {
    if (s(_), k)
      return _.toHex();
    let N = "";
    for (let ae = 0; ae < _.length; ae++)
      N += B[_[ae]];
    return N;
  }
  const A = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function $(_) {
    if (_ >= A._0 && _ <= A._9)
      return _ - A._0;
    if (_ >= A.A && _ <= A.F)
      return _ - (A.A - 10);
    if (_ >= A.a && _ <= A.f)
      return _ - (A.a - 10);
  }
  function C(_) {
    if (typeof _ != "string")
      throw new Error("hex string expected, got " + typeof _);
    if (k)
      return Uint8Array.fromHex(_);
    const N = _.length, ae = N / 2;
    if (N % 2)
      throw new Error("hex string expected, got unpadded hex of length " + N);
    const Me = new Uint8Array(ae);
    for (let Ne = 0, De = 0; Ne < ae; Ne++, De += 2) {
      const We = $(_.charCodeAt(De)), ye = $(_.charCodeAt(De + 1));
      if (We === void 0 || ye === void 0) {
        const F = _[De] + _[De + 1];
        throw new Error('hex string expected, got non-hex character "' + F + '" at index ' + De);
      }
      Me[Ne] = We * 16 + ye;
    }
    return Me;
  }
  const G = async () => {
  };
  e.nextTick = G;
  async function Y(_, N, ae) {
    let Me = Date.now();
    for (let Ne = 0; Ne < _; Ne++) {
      ae(Ne);
      const De = Date.now() - Me;
      De >= 0 && De < N || (await (0, e.nextTick)(), Me += De);
    }
  }
  function J(_) {
    if (typeof _ != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(_));
  }
  function X(_) {
    return new TextDecoder().decode(_);
  }
  function b(_) {
    return typeof _ == "string" && (_ = J(_)), s(_), _;
  }
  function E(_) {
    return typeof _ == "string" && (_ = J(_)), s(_), _;
  }
  function D(..._) {
    let N = 0;
    for (let Me = 0; Me < _.length; Me++) {
      const Ne = _[Me];
      s(Ne), N += Ne.length;
    }
    const ae = new Uint8Array(N);
    for (let Me = 0, Ne = 0; Me < _.length; Me++) {
      const De = _[Me];
      ae.set(De, Ne), Ne += De.length;
    }
    return ae;
  }
  function H(_, N) {
    if (N !== void 0 && {}.toString.call(N) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(_, N);
  }
  class Z {
  }
  e.Hash = Z;
  function K(_) {
    const N = (Me) => _().update(b(Me)).digest(), ae = _();
    return N.outputLen = ae.outputLen, N.blockLen = ae.blockLen, N.create = () => _(), N;
  }
  function Be(_) {
    const N = (Me, Ne) => _(Ne).update(b(Me)).digest(), ae = _({});
    return N.outputLen = ae.outputLen, N.blockLen = ae.blockLen, N.create = (Me) => _(Me), N;
  }
  function ke(_) {
    const N = (Me, Ne) => _(Ne).update(b(Me)).digest(), ae = _({});
    return N.outputLen = ae.outputLen, N.blockLen = ae.blockLen, N.create = (Me) => _(Me), N;
  }
  e.wrapConstructor = K, e.wrapConstructorWithOpts = Be, e.wrapXOFConstructorWithOpts = ke;
  function Oe(_ = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(_));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(_));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(qs);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = qs;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const a = (0, t.toBytes)(i);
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
  e.HMAC = n;
  const r = (s, o, i) => new n(s, o).update(i).digest();
  e.hmac = r, e.hmac.create = (s, o) => new n(s, o);
})(Tw);
var Br = {}, en = {}, lr = {};
Object.defineProperty(lr, "__esModule", { value: !0 });
lr.SHA512_IV = lr.SHA384_IV = lr.SHA224_IV = lr.SHA256_IV = lr.HashMD = void 0;
lr.setBigUint64 = Bw;
lr.Chi = ZS;
lr.Maj = JS;
const ps = qs;
function Bw(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function ZS(e, t, n) {
  return e & t ^ ~e & n;
}
function JS(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
let QS = class extends ps.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, ps.createView)(this.buffer);
  }
  update(t) {
    (0, ps.aexists)(this), t = (0, ps.toBytes)(t), (0, ps.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = (0, ps.createView)(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, ps.aexists)(this), (0, ps.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, ps.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Bw(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = (0, ps.createView)(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
lr.HashMD = QS;
lr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
lr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
lr.SHA384_IV = Uint32Array.from([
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
lr.SHA512_IV = Uint32Array.from([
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
var rt = {};
Object.defineProperty(rt, "__esModule", { value: !0 });
rt.toBig = rt.shrSL = rt.shrSH = rt.rotrSL = rt.rotrSH = rt.rotrBL = rt.rotrBH = rt.rotr32L = rt.rotr32H = rt.rotlSL = rt.rotlSH = rt.rotlBL = rt.rotlBH = rt.add5L = rt.add5H = rt.add4L = rt.add4H = rt.add3L = rt.add3H = void 0;
rt.add = Kw;
rt.fromBig = ah;
rt.split = _w;
const Wc = /* @__PURE__ */ BigInt(2 ** 32 - 1), Xd = /* @__PURE__ */ BigInt(32);
function ah(e, t = !1) {
  return t ? { h: Number(e & Wc), l: Number(e >> Xd & Wc) } : { h: Number(e >> Xd & Wc) | 0, l: Number(e & Wc) | 0 };
}
function _w(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: a } = ah(e[o], t);
    [r[o], s[o]] = [i, a];
  }
  return [r, s];
}
const Mw = (e, t) => BigInt(e >>> 0) << Xd | BigInt(t >>> 0);
rt.toBig = Mw;
const Nw = (e, t, n) => e >>> n;
rt.shrSH = Nw;
const Pw = (e, t, n) => e << 32 - n | t >>> n;
rt.shrSL = Pw;
const Hw = (e, t, n) => e >>> n | t << 32 - n;
rt.rotrSH = Hw;
const Uw = (e, t, n) => e << 32 - n | t >>> n;
rt.rotrSL = Uw;
const Ow = (e, t, n) => e << 64 - n | t >>> n - 32;
rt.rotrBH = Ow;
const Dw = (e, t, n) => e >>> n - 32 | t << 64 - n;
rt.rotrBL = Dw;
const Fw = (e, t) => t;
rt.rotr32H = Fw;
const jw = (e, t) => e;
rt.rotr32L = jw;
const Rw = (e, t, n) => e << n | t >>> 32 - n;
rt.rotlSH = Rw;
const zw = (e, t, n) => t << n | e >>> 32 - n;
rt.rotlSL = zw;
const Vw = (e, t, n) => t << n - 32 | e >>> 64 - n;
rt.rotlBH = Vw;
const Gw = (e, t, n) => e << n - 32 | t >>> 64 - n;
rt.rotlBL = Gw;
function Kw(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Xw = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
rt.add3L = Xw;
const Yw = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
rt.add3H = Yw;
const qw = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
rt.add4L = qw;
const Ww = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
rt.add4H = Ww;
const Zw = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
rt.add5L = Zw;
const Jw = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
rt.add5H = Jw;
const ev = {
  fromBig: ah,
  split: _w,
  toBig: Mw,
  shrSH: Nw,
  shrSL: Pw,
  rotrSH: Hw,
  rotrSL: Uw,
  rotrBH: Ow,
  rotrBL: Dw,
  rotr32H: Fw,
  rotr32L: jw,
  rotlSH: Rw,
  rotlSL: zw,
  rotlBH: Vw,
  rotlBL: Gw,
  add: Kw,
  add3L: Xw,
  add3H: Yw,
  add4L: qw,
  add4H: Ww,
  add5H: Jw,
  add5L: Zw
};
rt.default = ev;
Object.defineProperty(en, "__esModule", { value: !0 });
en.sha512_224 = en.sha512_256 = en.sha384 = en.sha512 = en.sha224 = en.sha256 = en.SHA512_256 = en.SHA512_224 = en.SHA384 = en.SHA512 = en.SHA224 = en.SHA256 = void 0;
const Ke = lr, ut = rt, Cn = qs, tv = /* @__PURE__ */ Uint32Array.from([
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
let ch = class extends Ke.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Ke.SHA256_IV[0] | 0, this.B = Ke.SHA256_IV[1] | 0, this.C = Ke.SHA256_IV[2] | 0, this.D = Ke.SHA256_IV[3] | 0, this.E = Ke.SHA256_IV[4] | 0, this.F = Ke.SHA256_IV[5] | 0, this.G = Ke.SHA256_IV[6] | 0, this.H = Ke.SHA256_IV[7] | 0;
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
      mo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = mo[u - 15], w = mo[u - 2], S = (0, Cn.rotr)(m, 7) ^ (0, Cn.rotr)(m, 18) ^ m >>> 3, g = (0, Cn.rotr)(w, 17) ^ (0, Cn.rotr)(w, 19) ^ w >>> 10;
      mo[u] = g + mo[u - 7] + S + mo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = (0, Cn.rotr)(a, 6) ^ (0, Cn.rotr)(a, 11) ^ (0, Cn.rotr)(a, 25), w = h + m + (0, Ke.Chi)(a, c, d) + tv[u] + mo[u] | 0, g = ((0, Cn.rotr)(r, 2) ^ (0, Cn.rotr)(r, 13) ^ (0, Cn.rotr)(r, 22)) + (0, Ke.Maj)(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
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
en.SHA256 = ch;
let Qw = class extends ch {
  constructor() {
    super(28), this.A = Ke.SHA224_IV[0] | 0, this.B = Ke.SHA224_IV[1] | 0, this.C = Ke.SHA224_IV[2] | 0, this.D = Ke.SHA224_IV[3] | 0, this.E = Ke.SHA224_IV[4] | 0, this.F = Ke.SHA224_IV[5] | 0, this.G = Ke.SHA224_IV[6] | 0, this.H = Ke.SHA224_IV[7] | 0;
  }
};
en.SHA224 = Qw;
const em = ut.split([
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
].map((e) => BigInt(e))), nv = em[0], rv = em[1], bo = /* @__PURE__ */ new Uint32Array(80), xo = /* @__PURE__ */ new Uint32Array(80);
let Mc = class extends Ke.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = Ke.SHA512_IV[0] | 0, this.Al = Ke.SHA512_IV[1] | 0, this.Bh = Ke.SHA512_IV[2] | 0, this.Bl = Ke.SHA512_IV[3] | 0, this.Ch = Ke.SHA512_IV[4] | 0, this.Cl = Ke.SHA512_IV[5] | 0, this.Dh = Ke.SHA512_IV[6] | 0, this.Dl = Ke.SHA512_IV[7] | 0, this.Eh = Ke.SHA512_IV[8] | 0, this.El = Ke.SHA512_IV[9] | 0, this.Fh = Ke.SHA512_IV[10] | 0, this.Fl = Ke.SHA512_IV[11] | 0, this.Gh = Ke.SHA512_IV[12] | 0, this.Gl = Ke.SHA512_IV[13] | 0, this.Hh = Ke.SHA512_IV[14] | 0, this.Hl = Ke.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      bo[A] = t.getUint32(n), xo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = bo[A - 15] | 0, C = xo[A - 15] | 0, G = ut.rotrSH($, C, 1) ^ ut.rotrSH($, C, 8) ^ ut.shrSH($, C, 7), Y = ut.rotrSL($, C, 1) ^ ut.rotrSL($, C, 8) ^ ut.shrSL($, C, 7), J = bo[A - 2] | 0, X = xo[A - 2] | 0, b = ut.rotrSH(J, X, 19) ^ ut.rotrBH(J, X, 61) ^ ut.shrSH(J, X, 6), E = ut.rotrSL(J, X, 19) ^ ut.rotrBL(J, X, 61) ^ ut.shrSL(J, X, 6), D = ut.add4L(Y, E, xo[A - 7], xo[A - 16]), H = ut.add4H(D, G, b, bo[A - 7], bo[A - 16]);
      bo[A] = H | 0, xo[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = ut.rotrSH(u, m, 14) ^ ut.rotrSH(u, m, 18) ^ ut.rotrBH(u, m, 41), C = ut.rotrSL(u, m, 14) ^ ut.rotrSL(u, m, 18) ^ ut.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = ut.add5L(M, C, Y, rv[A], xo[A]), X = ut.add5H(J, B, $, G, nv[A], bo[A]), b = J | 0, E = ut.rotrSH(r, s, 28) ^ ut.rotrBH(r, s, 34) ^ ut.rotrBH(r, s, 39), D = ut.rotrSL(r, s, 28) ^ ut.rotrBL(r, s, 34) ^ ut.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = ut.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = ut.add3L(b, D, Z);
      r = ut.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ut.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = ut.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = ut.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = ut.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = ut.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = ut.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    (0, Cn.clean)(bo, xo);
  }
  destroy() {
    (0, Cn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
en.SHA512 = Mc;
let tm = class extends Mc {
  constructor() {
    super(48), this.Ah = Ke.SHA384_IV[0] | 0, this.Al = Ke.SHA384_IV[1] | 0, this.Bh = Ke.SHA384_IV[2] | 0, this.Bl = Ke.SHA384_IV[3] | 0, this.Ch = Ke.SHA384_IV[4] | 0, this.Cl = Ke.SHA384_IV[5] | 0, this.Dh = Ke.SHA384_IV[6] | 0, this.Dl = Ke.SHA384_IV[7] | 0, this.Eh = Ke.SHA384_IV[8] | 0, this.El = Ke.SHA384_IV[9] | 0, this.Fh = Ke.SHA384_IV[10] | 0, this.Fl = Ke.SHA384_IV[11] | 0, this.Gh = Ke.SHA384_IV[12] | 0, this.Gl = Ke.SHA384_IV[13] | 0, this.Hh = Ke.SHA384_IV[14] | 0, this.Hl = Ke.SHA384_IV[15] | 0;
  }
};
en.SHA384 = tm;
const Jn = /* @__PURE__ */ Uint32Array.from([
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
]), Qn = /* @__PURE__ */ Uint32Array.from([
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
let nm = class extends Mc {
  constructor() {
    super(28), this.Ah = Jn[0] | 0, this.Al = Jn[1] | 0, this.Bh = Jn[2] | 0, this.Bl = Jn[3] | 0, this.Ch = Jn[4] | 0, this.Cl = Jn[5] | 0, this.Dh = Jn[6] | 0, this.Dl = Jn[7] | 0, this.Eh = Jn[8] | 0, this.El = Jn[9] | 0, this.Fh = Jn[10] | 0, this.Fl = Jn[11] | 0, this.Gh = Jn[12] | 0, this.Gl = Jn[13] | 0, this.Hh = Jn[14] | 0, this.Hl = Jn[15] | 0;
  }
};
en.SHA512_224 = nm;
let rm = class extends Mc {
  constructor() {
    super(32), this.Ah = Qn[0] | 0, this.Al = Qn[1] | 0, this.Bh = Qn[2] | 0, this.Bl = Qn[3] | 0, this.Ch = Qn[4] | 0, this.Cl = Qn[5] | 0, this.Dh = Qn[6] | 0, this.Dl = Qn[7] | 0, this.Eh = Qn[8] | 0, this.El = Qn[9] | 0, this.Fh = Qn[10] | 0, this.Fl = Qn[11] | 0, this.Gh = Qn[12] | 0, this.Gl = Qn[13] | 0, this.Hh = Qn[14] | 0, this.Hl = Qn[15] | 0;
  }
};
en.SHA512_256 = rm;
en.sha256 = (0, Cn.createHasher)(() => new ch());
en.sha224 = (0, Cn.createHasher)(() => new Qw());
en.sha512 = (0, Cn.createHasher)(() => new Mc());
en.sha384 = (0, Cn.createHasher)(() => new tm());
en.sha512_256 = (0, Cn.createHasher)(() => new rm());
en.sha512_224 = (0, Cn.createHasher)(() => new nm());
Object.defineProperty(Br, "__esModule", { value: !0 });
Br.sha224 = Br.SHA224 = Br.sha256 = Br.SHA256 = void 0;
const mu = en;
Br.SHA256 = mu.SHA256;
Br.sha256 = mu.sha256;
Br.SHA224 = mu.SHA224;
Br.sha224 = mu.sha224;
const sv = /* @__PURE__ */ jy(_x);
var Aa = {};
Object.defineProperty(Aa, "__esModule", { value: !0 });
Aa.joseToDer = Aa.derToJose = void 0;
const sm = _c, om = cr;
function ed(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const ov = {
  ES256: ed(256),
  ES384: ed(384),
  ES512: ed(521)
};
function im(e) {
  const t = ov[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const Fl = 128, am = 0, iv = 32, av = 16, cv = 2, cm = av | iv | am << 6, jl = cv | am << 6;
function lm(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, sm.toByteArray)((0, om.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function lv(e, t) {
  const n = lm(e), r = im(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== cm)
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
  const m = r - c, w = r - h, S = new Uint8Array(m + c + w + h);
  for (i = 0; i < m; ++i)
    S[i] = 0;
  S.set(n.subarray(d + Math.max(-m, 0), d + c), i), i = r;
  for (const g = i; i < g + w; ++i)
    S[i] = 0;
  return S.set(n.subarray(u + Math.max(-w, 0), u + h), i), (0, om.escape)((0, sm.fromByteArray)(S));
}
Aa.derToJose = lv;
function r0(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= Fl && --r, r;
}
function uv(e, t) {
  e = lm(e);
  const n = im(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = r0(e, 0, n), o = r0(e, n, e.length), i = n - s, a = n - o, c = 2 + i + 1 + 1 + a, d = c < Fl, h = new Uint8Array((d ? 2 : 3) + c);
  let u = 0;
  return h[u++] = cm, d ? h[u++] = c : (h[u++] = Fl | 1, h[u++] = c & 255), h[u++] = jl, h[u++] = i, s < 0 ? (h[u++] = 0, h.set(e.subarray(0, n), u), u += n) : (h.set(e.subarray(s, n), u), u += n - s), h[u++] = jl, h[u++] = a, o < 0 ? (h[u++] = 0, h.set(e.subarray(n), u)) : h.set(e.subarray(n + o), u), h;
}
Aa.joseToDer = uv;
var Xs = {};
Object.defineProperty(Xs, "__esModule", { value: !0 });
Xs.InvalidTokenError = Xs.MissingParametersError = void 0;
class dv extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
Xs.MissingParametersError = dv;
class fv extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
Xs.InvalidTokenError = fv;
Object.defineProperty(yu, "__esModule", { value: !0 });
yu.SECP256K1Client = void 0;
const hv = Tw, pv = Br, El = sv, s0 = Aa, o0 = Xs, i0 = qs;
El.utils.hmacSha256Sync = (e, ...t) => {
  const n = hv.hmac.create(pv.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class um {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, i0.bytesToHex)(El.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new o0.MissingParametersError("a signing input hash and private key are all required");
    const s = El.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, i0.bytesToHex)(s);
    if (r === "jose")
      return (0, s0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, s0.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new o0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return El.verify(n, t, r, { strict: !1 });
  }
}
yu.SECP256K1Client = um;
um.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = yu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(gu);
var xi = {};
const gv = /* @__PURE__ */ jy(tw);
var yv = dr && dr.__awaiter || function(e, t, n, r) {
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
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(xi, "__esModule", { value: !0 });
xi.hashSha256Async = xi.hashSha256 = void 0;
const wv = Br;
function dm(e) {
  return (0, wv.sha256)(e);
}
xi.hashSha256 = dm;
function mv(e) {
  return yv(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = gv;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(dm(e));
    }
  });
}
xi.hashSha256Async = mv;
var bv = dr && dr.__awaiter || function(e, t, n, r) {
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
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(va, "__esModule", { value: !0 });
va.TokenSigner = va.createUnsecuredToken = void 0;
const Yd = cr, a0 = gu, xv = Xs, c0 = xi;
function qd(e, t) {
  const n = [], r = Yd.encode(JSON.stringify(t));
  n.push(r);
  const s = Yd.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function Sv(e) {
  return qd(e, { typ: "JWT", alg: "none" }) + ".";
}
va.createUnsecuredToken = Sv;
class vv {
  constructor(t, n) {
    if (!(t && n))
      throw new xv.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !a0.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = a0.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = qd(t, s), i = (0, c0.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return bv(this, void 0, void 0, function* () {
      const s = this.header(r), o = qd(t, s), i = yield (0, c0.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Yd.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
va.TokenSigner = vv;
var bu = {};
Object.defineProperty(bu, "__esModule", { value: !0 });
bu.TokenVerifier = void 0;
const Av = cr, l0 = gu, kv = Xs, Zc = xi;
class Ev {
  constructor(t, n) {
    if (!(t && n))
      throw new kv.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !l0.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = l0.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, Zc.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, Zc.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), Av.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((a) => {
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
bu.TokenVerifier = Ev;
var xu = {};
Object.defineProperty(xu, "__esModule", { value: !0 });
xu.decodeToken = void 0;
const Jc = cr;
function $v(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(Jc.decode(t[0])), r = JSON.parse(Jc.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = Jc.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(Jc.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
xu.decodeToken = $v;
(function(e) {
  var t = dr && dr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var a = Object.getOwnPropertyDescriptor(s, o);
    (!a || ("get" in a ? !s.__esModule : a.writable || a.configurable)) && (a = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, a);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = dr && dr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(va, e), n(bu, e), n(xu, e), n(Xs, e), n(gu, e);
})(Yn);
function Iv(e) {
  return `did:btc-addr:${e}`;
}
function Lv(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new zp("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new zp('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function fm(e) {
  if (e)
    return Lv(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const Cv = "1.4.0";
function Tv() {
  return US();
}
function Bv(e, t, n, r = Gy.slice(), s, o = N2().getTime(), i = {}) {
  const a = (w) => {
    const S = qf("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${w}=undefined])`
    });
    return S == null ? void 0 : S.origin;
  };
  t || (t = `${a("redirectURI")}/`), n || (n = `${a("manifestURI")}/manifest.json`), s || (s = a("appDomain"));
  const c = Object.assign({}, i, {
    jti: H2(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: Cv,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = Yn.SECP256K1Client.derivePublicKey(e);
  c.public_keys = [d];
  const h = vw(d);
  return c.iss = Iv(h), new Yn.TokenSigner("ES256k", e).sign(c);
}
async function u0(e, t) {
  const n = Tc(Mt(t)), r = JSON.parse(n), s = await $w(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function _v(e) {
  const t = Yn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new Yn.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function Mv(e) {
  const t = Yn.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = fm(t.iss);
  if (n.length === 1) {
    if (vw(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function Nv(e) {
  const t = Yn.decodeToken(e).payload;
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
function Pv(e) {
  const t = Yn.decodeToken(e).payload;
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
function Hv(e) {
  const t = [
    Pv(e),
    Nv(e),
    _v(e),
    Mv(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const d0 = "1.0.0";
class Go {
  constructor(t) {
    this.version = d0, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== d0)
      throw new jd(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new Go(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class hm {
  constructor(t) {
    if (t) {
      const n = new Go(t);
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
class f0 extends hm {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new Go({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Ky("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new Go({})), !0;
  }
}
class h0 extends hm {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = B2, !localStorage.getItem(this.key)) {
      const r = new Go({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Ky("No session data was found in localStorage");
    const n = JSON.parse(t);
    return Go.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new Go({})), !0;
  }
}
var yc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(yc || (yc = {}));
var Rl;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Rl || (Rl = {}));
yc.Mainnet;
var Gs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Gs || (Gs = {}));
var As;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(As || (As = {}));
Gs.Mainnet;
const pm = {
  chainId: yc.Mainnet,
  transactionVersion: Gs.Mainnet,
  peerNetworkId: Rl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: As.MainnetSingleSig,
    multiSig: As.MainnetMultiSig
  },
  client: { baseUrl: Xy }
}, Wd = {
  chainId: yc.Testnet,
  transactionVersion: Gs.Testnet,
  peerNetworkId: Rl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: As.TestnetSingleSig,
    multiSig: As.TestnetMultiSig
  },
  client: { baseUrl: Yy }
}, $l = {
  ...Wd,
  addressVersion: { ...Wd.addressVersion },
  magicBytes: "id",
  client: { baseUrl: qy }
}, Uv = {
  ...$l,
  addressVersion: { ...$l.addressVersion },
  client: { ...$l.client }
};
function Ov(e) {
  switch (e) {
    case "mainnet":
      return pm;
    case "testnet":
      return Wd;
    case "devnet":
      return $l;
    case "mocknet":
      return Uv;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function gm(e) {
  return typeof e == "string" ? Ov(e) : e;
}
var p0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(p0 || (p0 = {}));
var g0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(g0 || (g0 = {}));
var Wr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Wr || (Wr = {}));
const td = ["onChainOnly", "offChainOnly", "any"];
td[0] + "", Wr.OnChainOnly, td[1] + "", Wr.OffChainOnly, td[2] + "", Wr.Any, Wr.OnChainOnly + "", Wr.OnChainOnly, Wr.OffChainOnly + "", Wr.OffChainOnly, Wr.Any + "", Wr.Any;
var y0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(y0 || (y0 = {}));
var w0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(w0 || (w0 = {}));
var m0;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(m0 || (m0 = {}));
var zs;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(zs || (zs = {}));
var b0;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(b0 || (b0 = {}));
var x0;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(x0 || (x0 = {}));
var S0;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(S0 || (S0 = {}));
var v0;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(v0 || (v0 = {}));
var A0;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(A0 || (A0 = {}));
var k0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(k0 || (k0 = {}));
var E0;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(E0 || (E0 = {}));
var $0;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})($0 || ($0 = {}));
var I0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(I0 || (I0 = {}));
function Zd(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Dv(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function ym(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Fv(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Zd(e.outputLen), Zd(e.blockLen);
}
function jv(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Rv(e, t) {
  ym(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ii = {
  number: Zd,
  bool: Dv,
  bytes: ym,
  hash: Fv,
  exists: jv,
  output: Rv
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const nd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), gs = (e, t) => e << 32 - t | e >>> t, zv = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!zv)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Vv(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function lh(e) {
  if (typeof e == "string" && (e = Vv(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let wm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Pi(e) {
  const t = (r) => e().update(lh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let mm = class extends wm {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ii.hash(t);
    const r = lh(n);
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
    return ii.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    ii.exists(this), ii.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const bm = (e, t, n) => new mm(e, t).update(n).digest();
bm.create = (e, t) => new mm(e, t);
function Gv(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let uh = class extends wm {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = nd(this.buffer);
  }
  update(t) {
    ii.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = lh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = nd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    ii.exists(this), ii.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    Gv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = nd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const Kv = (e, t, n) => e & t ^ ~e & n, Xv = (e, t, n) => e & t ^ e & n ^ t & n, Yv = new Uint32Array([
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
let xm = class extends uh {
  constructor() {
    super(64, 32, 8, !1), this.A = So[0] | 0, this.B = So[1] | 0, this.C = So[2] | 0, this.D = So[3] | 0, this.E = So[4] | 0, this.F = So[5] | 0, this.G = So[6] | 0, this.H = So[7] | 0;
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
      vo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = vo[u - 15], w = vo[u - 2], S = gs(m, 7) ^ gs(m, 18) ^ m >>> 3, g = gs(w, 17) ^ gs(w, 19) ^ w >>> 10;
      vo[u] = g + vo[u - 7] + S + vo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = gs(a, 6) ^ gs(a, 11) ^ gs(a, 25), w = h + m + Kv(a, c, d) + Yv[u] + vo[u] | 0, g = (gs(r, 2) ^ gs(r, 13) ^ gs(r, 22)) + Xv(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    vo.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, qv = class extends xm {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Sm = Pi(() => new xm());
Pi(() => new qv());
var Hi = {}, dh = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = qs;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, a) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let c = [], d = 0;
    for (let w = i.length - 1; w >= 0; w--)
      if (d < 4) {
        const S = n.indexOf(i[w]) >> d;
        let g = 0;
        w !== 0 && (g = n.indexOf(i[w - 1]));
        const k = 1 + d, B = g % (1 << k) << 5 - k, M = e.c32[S + B];
        d = k, c.unshift(M);
      } else
        d = 0;
    let h = 0;
    for (let w = 0; w < c.length && c[w] === "0"; w++)
      h++;
    c = c.slice(h);
    const u = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), m = u ? u[0].length : 0;
    for (let w = 0; w < m; w++)
      c.unshift(e.c32[0]);
    if (a) {
      const w = a - c.length;
      for (let S = 0; S < w; S++)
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
    let h = [], u = 0, m = 0;
    for (let g = i.length - 1; g >= 0; g--) {
      m === 4 && (h.unshift(n[u]), m = 0, u = 0);
      const B = (e.c32.indexOf(i[g]) << m) + u, M = n[B % 16];
      if (m += 1, u = B >> 4, u > 1 << m)
        throw new Error("Panic error in decoding.");
      h.unshift(M);
    }
    h.unshift(n[u]), h.length % 2 === 1 && h.unshift("0");
    let w = 0;
    for (let g = 0; g < h.length && h[g] === "0"; g++)
      w++;
    h = h.slice(w - w % 2);
    let S = h.join("");
    for (let g = 0; g < d; g++)
      S = `00${S}`;
    if (a) {
      const g = a * 2 - S.length;
      for (let k = 0; k < g; k += 2)
        S = `00${S}`;
    }
    return S;
  }
  e.c32decode = o;
})(dh);
var Si = {};
Object.defineProperty(Si, "__esModule", { value: !0 });
Si.c32checkDecode = Si.c32checkEncode = void 0;
const L0 = Br, C0 = qs, uc = dh;
function vm(e) {
  const t = (0, L0.sha256)((0, L0.sha256)((0, C0.hexToBytes)(e)));
  return (0, C0.bytesToHex)(t.slice(0, 4));
}
function Wv(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = vm(`${n}${t}`), s = (0, uc.c32encode)(`${t}${r}`);
  return `${uc.c32[e]}${s}`;
}
Si.c32checkEncode = Wv;
function Zv(e) {
  e = (0, uc.c32normalize)(e);
  const t = (0, uc.c32decode)(e.slice(1)), n = e[0], r = uc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), vm(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Si.c32checkDecode = Zv;
var Am = {}, ka = {};
Object.defineProperty(ka, "__esModule", { value: !0 });
ka.decode = ka.encode = void 0;
const zl = Br, T0 = qs, km = ww, Em = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function Jv(e, t = "00") {
  const n = typeof e == "string" ? (0, T0.hexToBytes)(e) : e, r = typeof t == "string" ? (0, T0.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, zl.sha256)((0, zl.sha256)(new Uint8Array([...r, ...n])));
  return km(Em).encode([...r, ...n, ...s.slice(0, 4)]);
}
ka.encode = Jv;
function Qv(e) {
  const t = km(Em).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, zl.sha256)((0, zl.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
ka.decode = Qv;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Si, n = ka, r = qs;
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
  function i(h, u) {
    if (!u.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(h, u)}`;
  }
  e.c32address = i;
  function a(h) {
    if (h.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (h[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, t.c32checkDecode)(h.slice(1));
  }
  e.c32addressDecode = a;
  function c(h, u = -1) {
    const m = n.decode(h), w = (0, r.bytesToHex)(m.data), S = parseInt((0, r.bytesToHex)(m.prefix), 16);
    let g;
    return u < 0 ? (g = S, s[S] !== void 0 && (g = s[S])) : g = u, i(g, w);
  }
  e.b58ToC32 = c;
  function d(h, u = -1) {
    const m = a(h), w = m[0], S = m[1];
    let g;
    u < 0 ? (g = w, o[w] !== void 0 && (g = o[w])) : g = u;
    let k = g.toString(16);
    return k.length === 1 && (k = `0${k}`), n.encode(S, k);
  }
  e.c32ToB58 = d;
})(Am);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = dh;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Si;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Am;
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
})(Hi);
function eA(e, t) {
  switch (t = gm(t ?? pm), e) {
    case zs.P2PKH:
      switch (t.transactionVersion) {
        case Gs.Mainnet:
          return As.MainnetSingleSig;
        case Gs.Testnet:
          return As.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case zs.P2SH:
    case zs.P2SHNonSequential:
    case zs.P2WPKH:
    case zs.P2WSH:
    case zs.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case Gs.Mainnet:
          return As.MainnetMultiSig;
        case Gs.Testnet:
          return As.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const tA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), $m = Uint8Array.from({ length: 16 }, (e, t) => t), nA = $m.map((e) => (9 * e + 5) % 16);
let fh = [$m], hh = [nA];
for (let e = 0; e < 4; e++)
  for (let t of [fh, hh])
    t.push(t[e].map((n) => tA[n]));
const Im = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), rA = fh.map((e, t) => e.map((n) => Im[t][n])), sA = hh.map((e, t) => e.map((n) => Im[t][n])), oA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), iA = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Qc = (e, t) => e << t | e >>> 32 - t;
function B0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const el = new Uint32Array(16);
let aA = class extends uh {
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
    for (let w = 0; w < 16; w++, n += 4)
      el[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, m = u;
    for (let w = 0; w < 5; w++) {
      const S = 4 - w, g = oA[w], k = iA[w], B = fh[w], M = hh[w], A = rA[w], $ = sA[w];
      for (let C = 0; C < 16; C++) {
        const G = Qc(r + B0(w, o, a, d) + el[B[C]] + g, A[C]) + u | 0;
        r = u, u = d, d = Qc(a, 10) | 0, a = o, o = G;
      }
      for (let C = 0; C < 16; C++) {
        const G = Qc(s + B0(S, i, c, h) + el[M[C]] + k, $[C]) + m | 0;
        s = m, m = h, h = Qc(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + m | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    el.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const cA = Pi(() => new aA()), tl = BigInt(2 ** 32 - 1), Jd = BigInt(32);
function Lm(e, t = !1) {
  return t ? { h: Number(e & tl), l: Number(e >> Jd & tl) } : { h: Number(e >> Jd & tl) | 0, l: Number(e & tl) | 0 };
}
function lA(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Lm(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const uA = (e, t) => BigInt(e >>> 0) << Jd | BigInt(t >>> 0), dA = (e, t, n) => e >>> n, fA = (e, t, n) => e << 32 - n | t >>> n, hA = (e, t, n) => e >>> n | t << 32 - n, pA = (e, t, n) => e << 32 - n | t >>> n, gA = (e, t, n) => e << 64 - n | t >>> n - 32, yA = (e, t, n) => e >>> n - 32 | t << 64 - n, wA = (e, t) => t, mA = (e, t) => e, bA = (e, t, n) => e << n | t >>> 32 - n, xA = (e, t, n) => t << n | e >>> 32 - n, SA = (e, t, n) => t << n - 32 | e >>> 64 - n, vA = (e, t, n) => e << n - 32 | t >>> 64 - n;
function AA(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const kA = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), EA = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, $A = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), IA = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, LA = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), CA = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, dt = {
  fromBig: Lm,
  split: lA,
  toBig: uA,
  shrSH: dA,
  shrSL: fA,
  rotrSH: hA,
  rotrSL: pA,
  rotrBH: gA,
  rotrBL: yA,
  rotr32H: wA,
  rotr32L: mA,
  rotlSH: bA,
  rotlSL: xA,
  rotlBH: SA,
  rotlBL: vA,
  add: AA,
  add3L: kA,
  add3H: EA,
  add4L: $A,
  add4H: IA,
  add5H: CA,
  add5L: LA
}, [TA, BA] = dt.split([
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
].map((e) => BigInt(e))), Ao = new Uint32Array(80), ko = new Uint32Array(80);
let Su = class extends uh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Ao[A] = t.getUint32(n), ko[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = Ao[A - 15] | 0, C = ko[A - 15] | 0, G = dt.rotrSH($, C, 1) ^ dt.rotrSH($, C, 8) ^ dt.shrSH($, C, 7), Y = dt.rotrSL($, C, 1) ^ dt.rotrSL($, C, 8) ^ dt.shrSL($, C, 7), J = Ao[A - 2] | 0, X = ko[A - 2] | 0, b = dt.rotrSH(J, X, 19) ^ dt.rotrBH(J, X, 61) ^ dt.shrSH(J, X, 6), E = dt.rotrSL(J, X, 19) ^ dt.rotrBL(J, X, 61) ^ dt.shrSL(J, X, 6), D = dt.add4L(Y, E, ko[A - 7], ko[A - 16]), H = dt.add4H(D, G, b, Ao[A - 7], Ao[A - 16]);
      Ao[A] = H | 0, ko[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = dt.rotrSH(u, m, 14) ^ dt.rotrSH(u, m, 18) ^ dt.rotrBH(u, m, 41), C = dt.rotrSL(u, m, 14) ^ dt.rotrSL(u, m, 18) ^ dt.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = dt.add5L(M, C, Y, BA[A], ko[A]), X = dt.add5H(J, B, $, G, TA[A], Ao[A]), b = J | 0, E = dt.rotrSH(r, s, 28) ^ dt.rotrBH(r, s, 34) ^ dt.rotrBH(r, s, 39), D = dt.rotrSL(r, s, 28) ^ dt.rotrBL(r, s, 34) ^ dt.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = dt.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = dt.add3L(b, D, Z);
      r = dt.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = dt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = dt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = dt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = dt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = dt.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = dt.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = dt.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = dt.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    Ao.fill(0), ko.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, _A = class extends Su {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, MA = class extends Su {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, NA = class extends Su {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Pi(() => new Su());
Pi(() => new _A());
Pi(() => new MA());
Pi(() => new NA());
var Vl = { exports: {} };
Vl.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", a = "[object Boolean]", c = "[object Date]", d = "[object Error]", h = "[object Function]", u = "[object GeneratorFunction]", m = "[object Map]", w = "[object Number]", S = "[object Object]", g = "[object Promise]", k = "[object RegExp]", B = "[object Set]", M = "[object String]", A = "[object Symbol]", $ = "[object WeakMap]", C = "[object ArrayBuffer]", G = "[object DataView]", Y = "[object Float32Array]", J = "[object Float64Array]", X = "[object Int8Array]", b = "[object Int16Array]", E = "[object Int32Array]", D = "[object Uint8Array]", H = "[object Uint8ClampedArray]", Z = "[object Uint16Array]", K = "[object Uint32Array]", Be = /[\\^$.*+?()[\]{}|]/g, ke = /\w*$/, Oe = /^\[object .+?Constructor\]$/, _ = /^(?:0|[1-9]\d*)$/, N = {};
  N[o] = N[i] = N[C] = N[G] = N[a] = N[c] = N[Y] = N[J] = N[X] = N[b] = N[E] = N[m] = N[w] = N[S] = N[k] = N[B] = N[M] = N[A] = N[D] = N[H] = N[Z] = N[K] = !0, N[d] = N[h] = N[$] = !1;
  var ae = typeof dr == "object" && dr && dr.Object === Object && dr, Me = typeof self == "object" && self && self.Object === Object && self, Ne = ae || Me || Function("return this")(), De = t && !t.nodeType && t, We = De && !0 && e && !e.nodeType && e, ye = We && We.exports === De;
  function F(v, O) {
    return v.set(O[0], O[1]), v;
  }
  function te(v, O) {
    return v.add(O), v;
  }
  function Ce(v, O) {
    for (var W = -1, $e = v ? v.length : 0; ++W < $e && O(v[W], W, v) !== !1; )
      ;
    return v;
  }
  function pe(v, O) {
    for (var W = -1, $e = O.length, yn = v.length; ++W < $e; )
      v[yn + W] = O[W];
    return v;
  }
  function de(v, O, W, $e) {
    for (var yn = -1, Nn = v ? v.length : 0; ++yn < Nn; )
      W = O(W, v[yn], yn, v);
    return W;
  }
  function we(v, O) {
    for (var W = -1, $e = Array(v); ++W < v; )
      $e[W] = O(W);
    return $e;
  }
  function Fe(v, O) {
    return v == null ? void 0 : v[O];
  }
  function _t(v) {
    var O = !1;
    if (v != null && typeof v.toString != "function")
      try {
        O = !!(v + "");
      } catch {
      }
    return O;
  }
  function kt(v) {
    var O = -1, W = Array(v.size);
    return v.forEach(function($e, yn) {
      W[++O] = [yn, $e];
    }), W;
  }
  function le(v, O) {
    return function(W) {
      return v(O(W));
    };
  }
  function Je(v) {
    var O = -1, W = Array(v.size);
    return v.forEach(function($e) {
      W[++O] = $e;
    }), W;
  }
  var Nt = Array.prototype, Yt = Function.prototype, sn = Object.prototype, Ct = Ne["__core-js_shared__"], P = function() {
    var v = /[^.]+$/.exec(Ct && Ct.keys && Ct.keys.IE_PROTO || "");
    return v ? "Symbol(src)_1." + v : "";
  }(), U = Yt.toString, se = sn.hasOwnProperty, Q = sn.toString, re = RegExp(
    "^" + U.call(se).replace(Be, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), at = ye ? Ne.Buffer : void 0, Re = Ne.Symbol, ot = Ne.Uint8Array, Ut = le(Object.getPrototypeOf, Object), et = Object.create, Te = sn.propertyIsEnumerable, nn = Nt.splice, on = Object.getOwnPropertySymbols, vt = at ? at.isBuffer : void 0, Rn = le(Object.keys, Object), qn = Ar(Ne, "DataView"), jt = Ar(Ne, "Map"), qt = Ar(Ne, "Promise"), Tn = Ar(Ne, "Set"), Tt = Ar(Ne, "WeakMap"), rn = Ar(Object, "create"), Bs = ir(qn), Kr = ir(jt), I = ir(qt), R = ir(Tn), V = ir(Tt), z = Re ? Re.prototype : void 0, oe = z ? z.valueOf : void 0;
  function ue(v) {
    var O = -1, W = v ? v.length : 0;
    for (this.clear(); ++O < W; ) {
      var $e = v[O];
      this.set($e[0], $e[1]);
    }
  }
  function ze() {
    this.__data__ = rn ? rn(null) : {};
  }
  function _e(v) {
    return this.has(v) && delete this.__data__[v];
  }
  function Ze(v) {
    var O = this.__data__;
    if (rn) {
      var W = O[v];
      return W === r ? void 0 : W;
    }
    return se.call(O, v) ? O[v] : void 0;
  }
  function Rt(v) {
    var O = this.__data__;
    return rn ? O[v] !== void 0 : se.call(O, v);
  }
  function ct(v, O) {
    var W = this.__data__;
    return W[v] = rn && O === void 0 ? r : O, this;
  }
  ue.prototype.clear = ze, ue.prototype.delete = _e, ue.prototype.get = Ze, ue.prototype.has = Rt, ue.prototype.set = ct;
  function Et(v) {
    var O = -1, W = v ? v.length : 0;
    for (this.clear(); ++O < W; ) {
      var $e = v[O];
      this.set($e[0], $e[1]);
    }
  }
  function $t() {
    this.__data__ = [];
  }
  function St(v) {
    var O = this.__data__, W = Xr(O, v);
    if (W < 0)
      return !1;
    var $e = O.length - 1;
    return W == $e ? O.pop() : nn.call(O, W, 1), !0;
  }
  function vn(v) {
    var O = this.__data__, W = Xr(O, v);
    return W < 0 ? void 0 : O[W][1];
  }
  function An(v) {
    return Xr(this.__data__, v) > -1;
  }
  function dn(v, O) {
    var W = this.__data__, $e = Xr(W, v);
    return $e < 0 ? W.push([v, O]) : W[$e][1] = O, this;
  }
  Et.prototype.clear = $t, Et.prototype.delete = St, Et.prototype.get = vn, Et.prototype.has = An, Et.prototype.set = dn;
  function Pt(v) {
    var O = -1, W = v ? v.length : 0;
    for (this.clear(); ++O < W; ) {
      var $e = v[O];
      this.set($e[0], $e[1]);
    }
  }
  function as() {
    this.__data__ = {
      hash: new ue(),
      map: new (jt || Et)(),
      string: new ue()
    };
  }
  function cs(v) {
    return Yr(this, v).delete(v);
  }
  function st(v) {
    return Yr(this, v).get(v);
  }
  function T(v) {
    return Yr(this, v).has(v);
  }
  function Qe(v, O) {
    return Yr(this, v).set(v, O), this;
  }
  Pt.prototype.clear = as, Pt.prototype.delete = cs, Pt.prototype.get = st, Pt.prototype.has = T, Pt.prototype.set = Qe;
  function Jt(v) {
    this.__data__ = new Et(v);
  }
  function Zs() {
    this.__data__ = new Et();
  }
  function Ur(v) {
    return this.__data__.delete(v);
  }
  function Mn(v) {
    return this.__data__.get(v);
  }
  function Wn(v) {
    return this.__data__.has(v);
  }
  function Wo(v, O) {
    var W = this.__data__;
    if (W instanceof Et) {
      var $e = W.__data__;
      if (!jt || $e.length < n - 1)
        return $e.push([v, O]), this;
      W = this.__data__ = new Pt($e);
    }
    return W.set(v, O), this;
  }
  Jt.prototype.clear = Zs, Jt.prototype.delete = Ur, Jt.prototype.get = Mn, Jt.prototype.has = Wn, Jt.prototype.set = Wo;
  function Js(v, O) {
    var W = so(v) || Hs(v) ? we(v.length, String) : [], $e = W.length, yn = !!$e;
    for (var Nn in v)
      se.call(v, Nn) && !(yn && (Nn == "length" || no(Nn, $e))) && W.push(Nn);
    return W;
  }
  function Qs(v, O, W) {
    var $e = v[O];
    (!(se.call(v, O) && zi($e, W)) || W === void 0 && !(O in v)) && (v[O] = W);
  }
  function Xr(v, O) {
    for (var W = v.length; W--; )
      if (zi(v[W][0], O))
        return W;
    return -1;
  }
  function Fa(v, O) {
    return v && zn(O, Le(O), v);
  }
  function ls(v, O, W, $e, yn, Nn, Or) {
    var Gn;
    if ($e && (Gn = Nn ? $e(v, yn, Nn, Or) : $e(v)), Gn !== void 0)
      return Gn;
    if (!ee(v))
      return v;
    var Vi = so(v);
    if (Vi) {
      if (Gn = ei(v), !O)
        return hr(v, Gn);
    } else {
      var oo = or(v), bt = oo == h || oo == u;
      if (q(v))
        return Ms(v, O);
      if (oo == S || oo == o || bt && !Nn) {
        if (_t(v))
          return Nn ? v : {};
        if (Gn = kn(bt ? {} : v), !O)
          return Qo(v, Fa(Gn, v));
      } else {
        if (!N[oo])
          return Nn ? v : {};
        Gn = to(v, oo, ls, O);
      }
    }
    Or || (Or = new Jt());
    var Gi = Or.get(v);
    if (Gi)
      return Gi;
    if (Or.set(v, Gn), !Vi)
      var Uc = W ? fs(v) : Le(v);
    return Ce(Uc || v, function(Ra, Ki) {
      Uc && (Ki = Ra, Ra = v[Ki]), Qs(Gn, Ki, ls(Ra, O, W, $e, Ki, v, Or));
    }), Gn;
  }
  function _s(v) {
    return ee(v) ? et(v) : {};
  }
  function Sr(v, O, W) {
    var $e = O(v);
    return so(v) ? $e : pe($e, W(v));
  }
  function At(v) {
    return Q.call(v);
  }
  function Zo(v) {
    if (!ee(v) || Ps(v))
      return !1;
    var O = ce(v) || _t(v) ? re : Oe;
    return O.test(ir(v));
  }
  function ji(v) {
    if (!Vn(v))
      return Rn(v);
    var O = [];
    for (var W in Object(v))
      se.call(v, W) && W != "constructor" && O.push(W);
    return O;
  }
  function Ms(v, O) {
    if (O)
      return v.slice();
    var W = new v.constructor(v.length);
    return v.copy(W), W;
  }
  function us(v) {
    var O = new v.constructor(v.byteLength);
    return new ot(O).set(new ot(v)), O;
  }
  function vr(v, O) {
    var W = O ? us(v.buffer) : v.buffer;
    return new v.constructor(W, v.byteOffset, v.byteLength);
  }
  function ds(v, O, W) {
    var $e = O ? W(kt(v), !0) : kt(v);
    return de($e, F, new v.constructor());
  }
  function Ns(v) {
    var O = new v.constructor(v.source, ke.exec(v));
    return O.lastIndex = v.lastIndex, O;
  }
  function eo(v, O, W) {
    var $e = O ? W(Je(v), !0) : Je(v);
    return de($e, te, new v.constructor());
  }
  function Ri(v) {
    return oe ? Object(oe.call(v)) : {};
  }
  function Jo(v, O) {
    var W = O ? us(v.buffer) : v.buffer;
    return new v.constructor(W, v.byteOffset, v.length);
  }
  function hr(v, O) {
    var W = -1, $e = v.length;
    for (O || (O = Array($e)); ++W < $e; )
      O[W] = v[W];
    return O;
  }
  function zn(v, O, W, $e) {
    W || (W = {});
    for (var yn = -1, Nn = O.length; ++yn < Nn; ) {
      var Or = O[yn], Gn = void 0;
      Qs(W, Or, Gn === void 0 ? v[Or] : Gn);
    }
    return W;
  }
  function Qo(v, O) {
    return zn(v, fn(v), O);
  }
  function fs(v) {
    return Sr(v, Le, fn);
  }
  function Yr(v, O) {
    var W = v.__data__;
    return ro(O) ? W[typeof O == "string" ? "string" : "hash"] : W.map;
  }
  function Ar(v, O) {
    var W = Fe(v, O);
    return Zo(W) ? W : void 0;
  }
  var fn = on ? le(on, Object) : Ge, or = At;
  (qn && or(new qn(new ArrayBuffer(1))) != G || jt && or(new jt()) != m || qt && or(qt.resolve()) != g || Tn && or(new Tn()) != B || Tt && or(new Tt()) != $) && (or = function(v) {
    var O = Q.call(v), W = O == S ? v.constructor : void 0, $e = W ? ir(W) : void 0;
    if ($e)
      switch ($e) {
        case Bs:
          return G;
        case Kr:
          return m;
        case I:
          return g;
        case R:
          return B;
        case V:
          return $;
      }
    return O;
  });
  function ei(v) {
    var O = v.length, W = v.constructor(O);
    return O && typeof v[0] == "string" && se.call(v, "index") && (W.index = v.index, W.input = v.input), W;
  }
  function kn(v) {
    return typeof v.constructor == "function" && !Vn(v) ? _s(Ut(v)) : {};
  }
  function to(v, O, W, $e) {
    var yn = v.constructor;
    switch (O) {
      case C:
        return us(v);
      case a:
      case c:
        return new yn(+v);
      case G:
        return vr(v, $e);
      case Y:
      case J:
      case X:
      case b:
      case E:
      case D:
      case H:
      case Z:
      case K:
        return Jo(v, $e);
      case m:
        return ds(v, $e, W);
      case w:
      case M:
        return new yn(v);
      case k:
        return Ns(v);
      case B:
        return eo(v, $e, W);
      case A:
        return Ri(v);
    }
  }
  function no(v, O) {
    return O = O ?? s, !!O && (typeof v == "number" || _.test(v)) && v > -1 && v % 1 == 0 && v < O;
  }
  function ro(v) {
    var O = typeof v;
    return O == "string" || O == "number" || O == "symbol" || O == "boolean" ? v !== "__proto__" : v === null;
  }
  function Ps(v) {
    return !!P && P in v;
  }
  function Vn(v) {
    var O = v && v.constructor, W = typeof O == "function" && O.prototype || sn;
    return v === W;
  }
  function ir(v) {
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
  function zi(v, O) {
    return v === O || v !== v && O !== O;
  }
  function Hs(v) {
    return L(v) && se.call(v, "callee") && (!Te.call(v, "callee") || Q.call(v) == o);
  }
  var so = Array.isArray;
  function x(v) {
    return v != null && Ve(v.length) && !ce(v);
  }
  function L(v) {
    return Pe(v) && x(v);
  }
  var q = vt || mt;
  function ce(v) {
    var O = ee(v) ? Q.call(v) : "";
    return O == h || O == u;
  }
  function Ve(v) {
    return typeof v == "number" && v > -1 && v % 1 == 0 && v <= s;
  }
  function ee(v) {
    var O = typeof v;
    return !!v && (O == "object" || O == "function");
  }
  function Pe(v) {
    return !!v && typeof v == "object";
  }
  function Le(v) {
    return x(v) ? Js(v) : ji(v);
  }
  function Ge() {
    return [];
  }
  function mt() {
    return !1;
  }
  e.exports = ja;
})(Vl, Vl.exports);
var PA = Vl.exports;
const Cm = /* @__PURE__ */ Fy(PA);
var Qd;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Qd || (Qd = {}));
function HA(e, t) {
  return { type: Qd.Address, version: e, hash160: t };
}
function UA(e) {
  return Hi.c32address(e.version, e.hash160);
}
const OA = (e) => cA(Sm(e)), DA = (e) => qe(OA(e));
Sn.hmacSha256Sync = (e, ...t) => {
  const n = bm.create(Sm, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function FA(e, t = "mainnet") {
  t = gm(t), e = typeof e == "string" ? Mt(e) : e;
  const n = eA(zs.P2PKH, t), r = HA(n, DA(e));
  return UA(r);
}
function jA(e, t) {
  const n = Yn.decodeToken(e), r = n.payload;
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
  const s = r.issuer.publicKey, o = FA(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new Yn.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function RA(e, t = null) {
  let n;
  t ? n = jA(e, t) : n = Yn.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const _0 = "_blockstackDidCheckEchoReply", zA = "echoReply", VA = "authContinuation";
function GA(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function KA() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[_0];
  if (typeof t == "boolean")
    return t;
  const n = GA(e.location.search), r = n[zA];
  if (r) {
    e[_0] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[VA];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class ef {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Wy();
    else
      throw new M2("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new h0(t.sessionOptions) : this.store = new h0() : t ? this.store = new f0(t.sessionOptions) : this.store = new f0();
  }
  makeAuthRequestToken(t, n, r, s, o, i = P2().getTime(), a = {}) {
    const c = this.appConfig;
    if (!c)
      throw new jd("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || c.redirectURI(), r = r || c.manifestURI(), s = s || c.scopes, o = o || c.appDomain, Bv(t, n, r, s, o, i, a);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = Tv();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = qf("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (KA())
        return ia.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      ia.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = sx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new Rc("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = Yn.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await Hv(t))
      throw new Rc("Invalid authentication response.");
    let a = o.private_key, c = o.core_token;
    if (Wu(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            a = await u0(s, o.private_key);
          } catch {
            if (ia.warn("Failed decryption of appPrivateKey, will try to use as given"), !Sn.isValidPrivateKey(o.private_key))
              throw new Rc("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (c != null)
          try {
            c = await u0(s, c);
          } catch {
            ia.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new Rc("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = X2, h;
    Wu(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Wu(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const u = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: fm(o.iss),
      appPrivateKey: a,
      coreSessionToken: c,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, m = o.profile_url;
    if (!u.profile && m) {
      const w = await n(m);
      if (!w.ok)
        u.profile = Object.assign({}, T2);
      else {
        const S = await w.text(), g = JSON.parse(S);
        u.profile = RA(g[0].token);
      }
    } else
      u.profile = o.profile;
    return r.userData = u, this.store.setSessionData(r), u;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new jd("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), XS(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), YS(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
ef.prototype.makeAuthRequest = ef.prototype.makeAuthRequestToken;
const XA = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], YA = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = XA(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!vu(r.id));
  return t.concat(n);
}, vu = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), Tm = "STX_PROVIDER", vi = () => typeof window > "u" ? null : window.localStorage.getItem(Tm), qA = (e) => {
  typeof window < "u" && window.localStorage.setItem(Tm, e);
}, WA = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function ZA(e, t) {
  const n = {};
  return Object.assign(n, WA, t), await fetch(e, n);
}
function JA(e) {
  let t = ZA, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function QA(...e) {
  const { fetchLib: t, middlewares: n } = JA(e);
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
var Ea;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Ea || (Ea = {}));
var Ai;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ai || (Ai = {}));
var M0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(M0 || (M0 = {}));
const ek = "https://api.mainnet.hiro.so", tk = "https://api.testnet.hiro.so", nk = "http://localhost:3999", rk = ["mainnet", "testnet", "devnet", "mocknet"];
class ki {
  constructor(t) {
    this.version = Ai.Mainnet, this.chainId = Ea.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ai.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? QA();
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
ki.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new tf();
    case "testnet":
      return new nf();
    case "devnet":
      return new sk();
    case "mocknet":
      return new Bm();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${rk.join(", ")}`);
  }
};
ki.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ki.fromName(e);
class tf extends ki {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? ek,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ai.Mainnet, this.chainId = Ea.Mainnet;
  }
}
class nf extends ki {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? tk,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ai.Testnet, this.chainId = Ea.Testnet;
  }
}
class Bm extends ki {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? nk,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ai.Testnet, this.chainId = Ea.Testnet;
  }
}
const sk = Bm;
var Ei;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Ei || (Ei = {}));
var Gl;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Gl || (Gl = {}));
Ei.Mainnet;
var $i;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})($i || ($i = {}));
var Ii;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ii || (Ii = {}));
$i.Mainnet;
const ok = {
  chainId: Ei.Mainnet,
  transactionVersion: $i.Mainnet,
  peerNetworkId: Gl.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Ii.MainnetSingleSig,
    multiSig: Ii.MainnetMultiSig
  },
  client: { baseUrl: Xy }
}, rf = {
  chainId: Ei.Testnet,
  transactionVersion: $i.Testnet,
  peerNetworkId: Gl.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Ii.TestnetSingleSig,
    multiSig: Ii.TestnetMultiSig
  },
  client: { baseUrl: Yy }
}, Il = {
  ...rf,
  addressVersion: { ...rf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: qy }
}, ik = {
  ...Il,
  addressVersion: { ...Il.addressVersion },
  client: { ...Il.client }
};
function ak(e) {
  switch (e) {
    case "mainnet":
      return ok;
    case "testnet":
      return rf;
    case "devnet":
      return Il;
    case "mocknet":
      return ik;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function ck(e) {
  return typeof e == "string" ? ak(e) : e;
}
function lk(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const N0 = /* @__PURE__ */ new Map();
function _m(e, t) {
  const n = N0.get(e);
  if (n !== void 0)
    return n(t);
  const r = lk(e);
  return N0.set(e, r), _m(e, t);
}
let tn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? Mt(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return ex(this.readBytes(4), 0);
  }
  readUInt8() {
    return J2(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return W2(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = qe(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = qe(n);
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
    if (_m(t, r))
      return r;
    throw n(r);
  }
};
const uk = 128, dk = 128, Mm = 16, hi = 32, sf = 80, Au = 65, fk = 32, hk = 64, Kl = 34, pk = 1 + 16 * 1024 * 1024, gk = 165, yk = 16, wk = 16, mk = 20, bk = wk + 2 + mk, xk = bk + 4, Sk = pk + (gk + yk * xk);
var Vt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Vt || (Vt = {}));
var of;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(of || (of = {}));
var Ir;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Ir || (Ir = {}));
const rd = ["onChainOnly", "offChainOnly", "any"];
rd[0] + "", Ir.OnChainOnly, rd[1] + "", Ir.OffChainOnly, rd[2] + "", Ir.Any, Ir.OnChainOnly + "", Ir.OnChainOnly, Ir.OffChainOnly + "", Ir.OffChainOnly, Ir.Any + "", Ir.Any;
var Xl;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Xl || (Xl = {}));
var cn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(cn || (cn = {}));
var bn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(bn || (bn = {}));
var Wt;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(Wt || (Wt = {}));
var pn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(pn || (pn = {}));
var dc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(dc || (dc = {}));
var af;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(af || (af = {}));
var cf;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(cf || (cf = {}));
var ur;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(ur || (ur = {}));
var P0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(P0 || (P0 = {}));
var lf;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(lf || (lf = {}));
var es;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(es || (es = {}));
var H0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(H0 || (H0 = {}));
let ku = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, aa = class extends ku {
  constructor(t) {
    super(t);
  }
}, ar = class extends ku {
  constructor(t) {
    super(t);
  }
}, Yl = class extends ku {
  constructor(t) {
    super(t);
  }
}, ai = class extends ku {
  constructor(t) {
    super(t);
  }
};
function uf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function vk(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Nm(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Ak(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  uf(e.outputLen), uf(e.blockLen);
}
function kk(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function Ek(e, t) {
  Nm(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ci = {
  number: uf,
  bool: vk,
  bytes: Nm,
  hash: Ak,
  exists: kk,
  output: Ek
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const sd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ys = (e, t) => e << 32 - t | e >>> t, $k = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!$k)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ik(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function ph(e) {
  if (typeof e == "string" && (e = Ik(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Pm = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Ui(e) {
  const t = (r) => e().update(ph(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Hm = class extends Pm {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, ci.hash(t);
    const r = ph(n);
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
};
const Um = (e, t, n) => new Hm(e, t).update(n).digest();
Um.create = (e, t) => new Hm(e, t);
function Lk(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let gh = class extends Pm {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = sd(this.buffer);
  }
  update(t) {
    ci.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = ph(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = sd(t);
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
    Lk(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = sd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const Ck = (e, t, n) => e & t ^ ~e & n, Tk = (e, t, n) => e & t ^ e & n ^ t & n, Bk = new Uint32Array([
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
let Om = class extends gh {
  constructor() {
    super(64, 32, 8, !1), this.A = Eo[0] | 0, this.B = Eo[1] | 0, this.C = Eo[2] | 0, this.D = Eo[3] | 0, this.E = Eo[4] | 0, this.F = Eo[5] | 0, this.G = Eo[6] | 0, this.H = Eo[7] | 0;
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
      $o[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = $o[u - 15], w = $o[u - 2], S = ys(m, 7) ^ ys(m, 18) ^ m >>> 3, g = ys(w, 17) ^ ys(w, 19) ^ w >>> 10;
      $o[u] = g + $o[u - 7] + S + $o[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = ys(a, 6) ^ ys(a, 11) ^ ys(a, 25), w = h + m + Ck(a, c, d) + Bk[u] + $o[u] | 0, g = (ys(r, 2) ^ ys(r, 13) ^ ys(r, 22)) + Tk(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    $o.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, _k = class extends Om {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const yh = Ui(() => new Om());
Ui(() => new _k());
const Mk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Dm = Uint8Array.from({ length: 16 }, (e, t) => t), Nk = Dm.map((e) => (9 * e + 5) % 16);
let wh = [Dm], mh = [Nk];
for (let e = 0; e < 4; e++)
  for (let t of [wh, mh])
    t.push(t[e].map((n) => Mk[n]));
const Fm = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Pk = wh.map((e, t) => e.map((n) => Fm[t][n])), Hk = mh.map((e, t) => e.map((n) => Fm[t][n])), Uk = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Ok = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), nl = (e, t) => e << t | e >>> 32 - t;
function U0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const rl = new Uint32Array(16);
let Dk = class extends gh {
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
    for (let w = 0; w < 16; w++, n += 4)
      rl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, m = u;
    for (let w = 0; w < 5; w++) {
      const S = 4 - w, g = Uk[w], k = Ok[w], B = wh[w], M = mh[w], A = Pk[w], $ = Hk[w];
      for (let C = 0; C < 16; C++) {
        const G = nl(r + U0(w, o, a, d) + rl[B[C]] + g, A[C]) + u | 0;
        r = u, u = d, d = nl(a, 10) | 0, a = o, o = G;
      }
      for (let C = 0; C < 16; C++) {
        const G = nl(s + U0(S, i, c, h) + rl[M[C]] + k, $[C]) + m | 0;
        s = m, m = h, h = nl(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + m | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    rl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Fk = Ui(() => new Dk()), sl = BigInt(2 ** 32 - 1), df = BigInt(32);
function jm(e, t = !1) {
  return t ? { h: Number(e & sl), l: Number(e >> df & sl) } : { h: Number(e >> df & sl) | 0, l: Number(e & sl) | 0 };
}
function jk(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = jm(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Rk = (e, t) => BigInt(e >>> 0) << df | BigInt(t >>> 0), zk = (e, t, n) => e >>> n, Vk = (e, t, n) => e << 32 - n | t >>> n, Gk = (e, t, n) => e >>> n | t << 32 - n, Kk = (e, t, n) => e << 32 - n | t >>> n, Xk = (e, t, n) => e << 64 - n | t >>> n - 32, Yk = (e, t, n) => e >>> n - 32 | t << 64 - n, qk = (e, t) => t, Wk = (e, t) => e, Zk = (e, t, n) => e << n | t >>> 32 - n, Jk = (e, t, n) => t << n | e >>> 32 - n, Qk = (e, t, n) => t << n - 32 | e >>> 64 - n, e3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function t3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const n3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), r3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, s3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), o3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, i3 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), a3 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ft = {
  fromBig: jm,
  split: jk,
  toBig: Rk,
  shrSH: zk,
  shrSL: Vk,
  rotrSH: Gk,
  rotrSL: Kk,
  rotrBH: Xk,
  rotrBL: Yk,
  rotr32H: qk,
  rotr32L: Wk,
  rotlSH: Zk,
  rotlSL: Jk,
  rotlBH: Qk,
  rotlBL: e3,
  add: t3,
  add3L: n3,
  add3H: r3,
  add4L: s3,
  add4H: o3,
  add5H: a3,
  add5L: i3
}, [c3, l3] = ft.split([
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
].map((e) => BigInt(e))), Io = new Uint32Array(80), Lo = new Uint32Array(80);
let Eu = class extends gh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Io[A] = t.getUint32(n), Lo[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = Io[A - 15] | 0, C = Lo[A - 15] | 0, G = ft.rotrSH($, C, 1) ^ ft.rotrSH($, C, 8) ^ ft.shrSH($, C, 7), Y = ft.rotrSL($, C, 1) ^ ft.rotrSL($, C, 8) ^ ft.shrSL($, C, 7), J = Io[A - 2] | 0, X = Lo[A - 2] | 0, b = ft.rotrSH(J, X, 19) ^ ft.rotrBH(J, X, 61) ^ ft.shrSH(J, X, 6), E = ft.rotrSL(J, X, 19) ^ ft.rotrBL(J, X, 61) ^ ft.shrSL(J, X, 6), D = ft.add4L(Y, E, Lo[A - 7], Lo[A - 16]), H = ft.add4H(D, G, b, Io[A - 7], Io[A - 16]);
      Io[A] = H | 0, Lo[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = ft.rotrSH(u, m, 14) ^ ft.rotrSH(u, m, 18) ^ ft.rotrBH(u, m, 41), C = ft.rotrSL(u, m, 14) ^ ft.rotrSL(u, m, 18) ^ ft.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = ft.add5L(M, C, Y, l3[A], Lo[A]), X = ft.add5H(J, B, $, G, c3[A], Io[A]), b = J | 0, E = ft.rotrSH(r, s, 28) ^ ft.rotrBH(r, s, 34) ^ ft.rotrBH(r, s, 39), D = ft.rotrSL(r, s, 28) ^ ft.rotrBL(r, s, 34) ^ ft.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = ft.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = ft.add3L(b, D, Z);
      r = ft.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = ft.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ft.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ft.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = ft.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = ft.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = ft.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = ft.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = ft.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    Io.fill(0), Lo.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, u3 = class extends Eu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, d3 = class extends Eu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, f3 = class extends Eu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Ui(() => new Eu());
Ui(() => new u3());
const h3 = Ui(() => new d3());
Ui(() => new f3());
var Lt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Lt || (Lt = {}));
var _n;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(_n || (_n = {}));
function bh(e) {
  return _n[e];
}
const p3 = () => ({ type: Lt.BoolTrue }), g3 = () => ({ type: Lt.BoolFalse }), y3 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Lt.Buffer, value: qe(e) };
}, O0 = BigInt("0xffffffffffffffffffffffffffffffff"), w3 = BigInt(0), D0 = BigInt("0x7fffffffffffffffffffffffffffffff"), F0 = BigInt("-170141183460469231731687303715884105728"), m3 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = zd(Mt(e))), xr(e, Uint8Array) && (e = zd(e));
  const t = sr(e);
  if (t > D0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${D0}`);
  if (t < F0)
    throw new RangeError(`Cannot construct clarity integer form value less than ${F0}`);
  return { type: Lt.Int, value: t };
}, b3 = (e) => {
  const t = sr(e);
  if (t < w3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > O0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${O0}`);
  return { type: Lt.UInt, value: t };
};
function x3(e) {
  return { type: Lt.List, value: e };
}
function Rm() {
  return { type: Lt.OptionalNone };
}
function zm(e) {
  return { type: Lt.OptionalSome, value: e };
}
var Ee;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ee || (Ee = {}));
function S3() {
  return {
    type: Ee.Address,
    version: Ii.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function j0(e) {
  if (e && Jm(e, Kl))
    throw new Error(`Memo exceeds maximum length of ${Kl} bytes`);
  return { type: Ee.MemoString, content: e };
}
function xh(e, t) {
  return {
    type: Ee.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function ff(e) {
  if (Mt(e).byteLength != Au)
    throw Error("Invalid signature");
  return {
    type: Ee.MessageSignature,
    data: e
  };
}
function v3(e, t, n) {
  return typeof e == "string" && (e = O3(e)), typeof n == "string" && (n = j0(n)), {
    type: Ee.Payload,
    payloadType: Vt.TokenTransfer,
    recipient: e,
    amount: sr(t),
    memo: n ?? j0("")
  };
}
function A3(e, t, n, r) {
  return typeof t == "string" && (t = ss(t)), typeof n == "string" && (n = ss(n)), {
    type: Ee.Payload,
    payloadType: Vt.ContractCall,
    contractAddress: typeof e == "string" ? qo(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function k3(e) {
  return ss(e, 4, 1e5);
}
function R0(e, t, n) {
  return typeof e == "string" && (e = ss(e)), typeof t == "string" && (t = k3(t)), typeof n == "number" ? {
    type: Ee.Payload,
    payloadType: Vt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ee.Payload,
    payloadType: Vt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function E3() {
  return { type: Ee.Payload, payloadType: Vt.PoisonMicroblock };
}
function z0(e, t) {
  if (e.byteLength != hi)
    throw Error(`Coinbase buffer size must be ${hi} bytes`);
  return t != null ? {
    type: Ee.Payload,
    payloadType: Vt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ee.Payload,
    payloadType: Vt.Coinbase,
    coinbaseBytes: e
  };
}
function $3(e, t, n) {
  if (e.byteLength != hi)
    throw Error(`Coinbase buffer size must be ${hi} bytes`);
  if (n.byteLength != sf)
    throw Error(`VRF proof buffer size must be ${sf} bytes`);
  return {
    type: Ee.Payload,
    payloadType: Vt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Lt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function I3(e, t, n, r, s, o, i) {
  return {
    type: Ee.Payload,
    payloadType: Vt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function ss(e, t, n) {
  const r = t || 1, s = n || uk;
  if (Jm(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ee.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function L3(e, t, n) {
  return {
    type: Ee.Asset,
    address: qo(e),
    contractName: ss(t),
    assetName: ss(n)
  };
}
function qo(e) {
  const t = Hi.c32addressDecode(e);
  return {
    type: Ee.Address,
    version: t[0],
    hash160: t[1]
  };
}
function C3(e, t) {
  const n = qo(e), r = ss(t);
  return {
    type: Ee.Principal,
    prefix: ur.Contract,
    address: n,
    contractName: r
  };
}
function T3(e) {
  const t = qo(e);
  return {
    type: Ee.Principal,
    prefix: ur.Standard,
    address: t
  };
}
function ca(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ee.TransactionAuthField,
    contents: t
  };
}
function js(e) {
  switch (e.type) {
    case Ee.Address:
      return Nc(e);
    case Ee.Principal:
      return Vm(e);
    case Ee.LengthPrefixedString:
      return Ia(e);
    case Ee.MemoString:
      return _3(e);
    case Ee.Asset:
      return Km(e);
    case Ee.PostCondition:
      return Ym(e);
    case Ee.PublicKey:
      return gf(e);
    case Ee.LengthPrefixedList:
      return Sh(e);
    case Ee.Payload:
      return qm(e);
    case Ee.TransactionAuthField:
      return U3(e);
    case Ee.MessageSignature:
      return vh(e);
  }
}
function Nc(e) {
  const t = [];
  return t.push(Mt(Cc(e.version, 1))), t.push(Mt(e.hash160)), In(t);
}
function $a(e) {
  const t = xr(e, tn) ? e : new tn(e), n = du(qe(t.readBytes(1))), r = qe(t.readBytes(20));
  return { type: Ee.Address, version: n, hash160: r };
}
function Vm(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === ur.Standard || e.prefix === ur.Contract) && t.push(Nc(e.address)), e.prefix === ur.Contract && t.push(Ia(e.contractName)), In(t);
}
function B3(e) {
  const t = xr(e, tn) ? e : new tn(e), n = t.readUInt8Enum(ur, (o) => {
    throw new ar(`Unexpected Principal payload type: ${o}`);
  });
  if (n === ur.Origin)
    return { type: Ee.Principal, prefix: n };
  const r = $a(t);
  if (n === ur.Standard)
    return { type: Ee.Principal, prefix: n, address: r };
  const s = Rr(t);
  return {
    type: Ee.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Ia(e) {
  const t = [], n = Mi(e.content), r = n.byteLength;
  return t.push(Mt(Cc(r, e.lengthPrefixBytes))), t.push(n), In(t);
}
function Rr(e, t, n) {
  t = t || 1;
  const r = xr(e, tn) ? e : new tn(e), s = du(qe(r.readBytes(t))), o = Tc(r.readBytes(s));
  return ss(o, t, n ?? 128);
}
function _3(e) {
  const t = [], n = Mi(e.content), r = i4(qe(n), Kl * 2);
  return t.push(Mt(r)), In(t);
}
function Gm(e) {
  const t = xr(e, tn) ? e : new tn(e);
  let n = Tc(t.readBytes(Kl));
  return n = n.replace(/\u0000*$/, ""), { type: Ee.MemoString, content: n };
}
function Km(e) {
  const t = [];
  return t.push(Nc(e.address)), t.push(Ia(e.contractName)), t.push(Ia(e.assetName)), In(t);
}
function hf(e) {
  const t = xr(e, tn) ? e : new tn(e);
  return {
    type: Ee.Asset,
    address: $a(t),
    contractName: Rr(t),
    assetName: Rr(t)
  };
}
function Sh(e) {
  const t = e.values, n = [];
  n.push(Mt(Cc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(js(r));
  return In(n);
}
function Xm(e, t, n) {
  const r = xr(e, tn) ? e : new tn(e), s = du(qe(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ee.Address:
        o.push($a(r));
        break;
      case Ee.LengthPrefixedString:
        o.push(Rr(r));
        break;
      case Ee.MemoString:
        o.push(Gm(r));
        break;
      case Ee.Asset:
        o.push(hf(r));
        break;
      case Ee.PostCondition:
        o.push(N3(r));
        break;
      case Ee.PublicKey:
        o.push(yf(r));
        break;
      case Ee.TransactionAuthField:
        o.push(H3(r));
        break;
    }
  return xh(o, n);
}
function M3(e) {
  return qe(Ym(e));
}
function Ym(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(Vm(e.principal)), (e.conditionType === cn.Fungible || e.conditionType === cn.NonFungible) && t.push(Km(e.asset)), e.conditionType === cn.NonFungible && t.push(ks(e.assetName)), t.push(e.conditionCode), e.conditionType === cn.STX || e.conditionType === cn.Fungible || e.conditionType === cn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new aa("The post-condition amount may not be larger than 8 bytes");
    t.push(Xo(e.amount, 8));
  }
  return In(t);
}
function N3(e) {
  const t = xr(e, tn) ? e : new tn(e), n = t.readUInt8Enum(cn, (a) => {
    throw new ar(`Could not read ${a} as PostConditionType`);
  }), r = B3(t);
  let s, o, i;
  switch (n) {
    case cn.STX:
      return s = t.readUInt8Enum(dc, (c) => {
        throw new ar(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${qe(t.readBytes(8))}`), {
        type: Ee.PostCondition,
        conditionType: cn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case cn.Fungible:
      return o = hf(t), s = t.readUInt8Enum(dc, (c) => {
        throw new ar(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${qe(t.readBytes(8))}`), {
        type: Ee.PostCondition,
        conditionType: cn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case cn.NonFungible:
      o = hf(t);
      const a = Ss(t);
      return s = t.readUInt8Enum(af, (c) => {
        throw new ar(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: Ee.PostCondition,
        conditionType: cn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: a
      };
    case cn.Staking:
      return s = t.readUInt8Enum(dc, (c) => {
        throw new ar(`Could not read ${c} as FungibleConditionCode`);
      }), i = BigInt(`0x${qe(t.readBytes(8))}`), {
        type: Ee.PostCondition,
        conditionType: cn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case cn.PoX: {
      const c = t.readUInt8Enum(cf, (d) => {
        throw new ar(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ee.PostCondition,
        conditionType: cn.PoX,
        principal: r,
        conditionCode: c
      };
    }
  }
}
function qm(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Vt.TokenTransfer:
      t.push(ks(e.recipient)), t.push(Xo(e.amount, 8)), t.push(js(e.memo));
      break;
    case Vt.ContractCall:
      t.push(js(e.contractAddress)), t.push(js(e.contractName)), t.push(js(e.functionName));
      const n = new Uint8Array(4);
      wi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(ks(r));
      });
      break;
    case Vt.SmartContract:
      t.push(js(e.contractName)), t.push(js(e.codeBody));
      break;
    case Vt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(js(e.contractName)), t.push(js(e.codeBody));
      break;
    case Vt.PoisonMicroblock:
      break;
    case Vt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Vt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(ks(e.recipient));
      break;
    case Vt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(ks(e.recipient ? zm(e.recipient) : Rm())), t.push(e.vrfProof);
      break;
    case Vt.TenureChange:
      t.push(Mt(e.tenureHash)), t.push(Mt(e.previousTenureHash)), t.push(Mt(e.burnViewHash)), t.push(Mt(e.previousTenureEnd)), t.push(wi(new Uint8Array(4), e.previousTenureBlocks)), t.push(Q2(new Uint8Array(1), e.cause)), t.push(Mt(e.publicKeyHash));
      break;
  }
  return In(t);
}
function P3(e) {
  const t = xr(e, tn) ? e : new tn(e);
  switch (t.readUInt8Enum(Vt, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case Vt.TokenTransfer:
      const r = Ss(t), s = sr(t.readBytes(8)), o = Gm(t);
      return v3(r, s, o);
    case Vt.ContractCall:
      const i = $a(t), a = Rr(t), c = Rr(t), d = [], h = t.readUInt32BE();
      for (let $ = 0; $ < h; $++) {
        const C = Ss(t);
        d.push(C);
      }
      return A3(i, a, c, d);
    case Vt.SmartContract:
      const u = Rr(t), m = Rr(t, 4, 1e5);
      return R0(u, m);
    case Vt.VersionedSmartContract: {
      const $ = t.readUInt8Enum(of, (Y) => {
        throw new Error(`Cannot recognize ClarityVersion: ${Y}`);
      }), C = Rr(t), G = Rr(t, 4, Sk);
      return R0(C, G, $);
    }
    case Vt.PoisonMicroblock:
      return E3();
    case Vt.Coinbase: {
      const $ = t.readBytes(hi);
      return z0($);
    }
    case Vt.CoinbaseToAltRecipient: {
      const $ = t.readBytes(hi), C = Ss(t);
      return z0($, C);
    }
    case Vt.NakamotoCoinbase: {
      const $ = t.readBytes(hi), C = Ss(t), G = t.readBytes(sf);
      return $3($, C, G);
    }
    case Vt.TenureChange:
      const w = qe(t.readBytes(20)), S = qe(t.readBytes(20)), g = qe(t.readBytes(20)), k = qe(t.readBytes(32)), B = t.readUInt32BE(), M = t.readUInt8Enum(lf, ($) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${$}`);
      }), A = qe(t.readBytes(20));
      return I3(w, S, g, k, B, M, A);
  }
}
function pf(e) {
  const t = xr(e, tn) ? e : new tn(e);
  return ff(qe(t.readBytes(Au)));
}
function H3(e) {
  const t = xr(e, tn) ? e : new tn(e), n = t.readUInt8Enum(es, (r) => {
    throw new ar(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case es.PublicKeyCompressed:
      return ca(pn.Compressed, yf(t));
    case es.PublicKeyUncompressed:
      return ca(pn.Uncompressed, Pa(w4(yf(t).data)));
    case es.SignatureCompressed:
      return ca(pn.Compressed, pf(t));
    case es.SignatureUncompressed:
      return ca(pn.Uncompressed, pf(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function vh(e) {
  return Mt(e.data);
}
function U3(e) {
  const t = [];
  switch (e.contents.type) {
    case Ee.PublicKey:
      t.push(e.pubKeyEncoding === pn.Compressed ? es.PublicKeyCompressed : es.PublicKeyUncompressed), t.push(Mt(y4(e.contents.data)));
      break;
    case Ee.MessageSignature:
      t.push(e.pubKeyEncoding === pn.Compressed ? es.SignatureCompressed : es.SignatureUncompressed), t.push(vh(e.contents));
      break;
  }
  return In(t);
}
function gf(e) {
  return e.data.slice();
}
function yf(e) {
  const t = xr(e, tn) ? e : new tn(e), n = t.readUInt8(), r = n === 4 ? hk : fk;
  return Pa(In([n, t.readBytes(r)]));
}
function Ah(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Wt.P2PKH || t === Wt.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Wt.P2WPKH || t === Wt.P2WSH || t === Wt.P2WSHNonSequential) && !r.map((s) => s.data).every(Ha))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Wt.P2PKH:
      return ol(e, a4(r[0].data));
    case Wt.P2WPKH:
      return ol(e, c4(r[0].data));
    case Wt.P2SH:
    case Wt.P2SHNonSequential:
      return ol(e, l4(n, r.map(gf)));
    case Wt.P2WSH:
    case Wt.P2WSHNonSequential:
      return ol(e, u4(n, r.map(gf)));
  }
}
function ol(e, t) {
  return { type: Ee.Address, version: e, hash160: t };
}
function kh(e) {
  return Hi.c32address(e.version, e.hash160);
}
function V0(e) {
  const [t, n, r] = e.split(/\.|::/);
  return L3(t, n, r);
}
function Wa(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return C3(t, n);
  } else
    return T3(e);
}
function O3(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return j3(t, n);
  } else
    return D3(e);
}
function D3(e) {
  const t = qo(e);
  return { type: Lt.PrincipalStandard, value: kh(t) };
}
function F3(e) {
  return { type: Lt.PrincipalStandard, value: kh(e) };
}
function j3(e, t) {
  const n = qo(e), r = ss(t);
  return Wm(n, r);
}
function Wm(e, t) {
  if (Mi(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Lt.PrincipalContract,
    value: `${kh(e)}.${t.content}`
  };
}
function R3(e) {
  return { type: Lt.ResponseErr, value: e };
}
function z3(e) {
  return { type: Lt.ResponseOk, value: e };
}
const V3 = (e) => ({ type: Lt.StringASCII, value: e }), G3 = (e) => ({ type: Lt.StringUTF8, value: e });
function K3(e) {
  for (const t in e)
    if (!d4(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Lt.Tuple, value: e };
}
function Ss(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new tn(Mt(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new tn(e) : t = e;
  switch (t.readUInt8Enum(_n, (r) => {
    throw new ar(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case _n.int:
      return m3(zd(t.readBytes(16)));
    case _n.uint:
      return b3(t.readBytes(16));
    case _n.buffer:
      const r = t.readUInt32BE();
      return y3(t.readBytes(r));
    case _n.true:
      return p3();
    case _n.false:
      return g3();
    case _n.address:
      const s = $a(t);
      return F3(s);
    case _n.contract:
      const o = $a(t), i = Rr(t);
      return Wm(o, i);
    case _n.ok:
      return z3(Ss(t));
    case _n.err:
      return R3(Ss(t));
    case _n.none:
      return Rm();
    case _n.some:
      return zm(Ss(t));
    case _n.list:
      const a = t.readUInt32BE(), c = [];
      for (let g = 0; g < a; g++)
        c.push(Ss(t));
      return x3(c);
    case _n.tuple:
      const d = t.readUInt32BE(), h = {};
      for (let g = 0; g < d; g++) {
        const k = Rr(t).content;
        if (k === void 0)
          throw new ar('"content" is undefined');
        h[k] = Ss(t);
      }
      return K3(h);
    case _n.ascii:
      const u = t.readUInt32BE(), m = G2(t.readBytes(u));
      return V3(m);
    case _n.utf8:
      const w = t.readUInt32BE(), S = Tc(t.readBytes(w));
      return G3(S);
    default:
      throw new ar("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Ls(e, t) {
  return In([bh(e), t]);
}
function X3(e) {
  return new Uint8Array([bh(e.type)]);
}
function Y3(e) {
  return e.type === Lt.OptionalNone ? new Uint8Array([bh(e.type)]) : Ls(e.type, ks(e.value));
}
function q3(e) {
  const t = new Uint8Array(4);
  return wi(t, Math.ceil(e.value.length / 2), 0), Ls(e.type, $s(t, Mt(e.value)));
}
function W3(e) {
  const t = Wf(F2(BigInt(e.value), BigInt(dk)), Mm);
  return Ls(e.type, t);
}
function Z3(e) {
  const t = Wf(BigInt(e.value), Mm);
  return Ls(e.type, t);
}
function J3(e) {
  return Ls(e.type, Nc(qo(e.value)));
}
function Q3(e) {
  const [t, n] = f4(e.value);
  return Ls(e.type, $s(Nc(qo(t)), Ia(ss(n))));
}
function e4(e) {
  return Ls(e.type, ks(e.value));
}
function t4(e) {
  const t = [], n = new Uint8Array(4);
  wi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = ks(r);
    t.push(s);
  }
  return Ls(e.type, In(t));
}
function n4(e) {
  const t = [], n = new Uint8Array(4);
  wi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ss(s);
    t.push(Ia(o));
    const i = ks(e.value[s]);
    t.push(i);
  }
  return Ls(e.type, In(t));
}
function Zm(e, t) {
  const n = [], r = t == "ascii" ? V2(e.value) : Mi(e.value), s = new Uint8Array(4);
  return wi(s, r.length, 0), n.push(s), n.push(r), Ls(e.type, In(n));
}
function r4(e) {
  return Zm(e, "ascii");
}
function s4(e) {
  return Zm(e, "utf8");
}
function G0(e) {
  return qe(ks(e));
}
function ks(e) {
  switch (e.type) {
    case Lt.BoolTrue:
    case Lt.BoolFalse:
      return X3(e);
    case Lt.OptionalNone:
    case Lt.OptionalSome:
      return Y3(e);
    case Lt.Buffer:
      return q3(e);
    case Lt.UInt:
      return Z3(e);
    case Lt.Int:
      return W3(e);
    case Lt.PrincipalStandard:
      return J3(e);
    case Lt.PrincipalContract:
      return Q3(e);
    case Lt.ResponseOk:
    case Lt.ResponseErr:
      return e4(e);
    case Lt.List:
      return t4(e);
    case Lt.Tuple:
      return n4(e);
    case Lt.StringASCII:
      return r4(e);
    case Lt.StringUTF8:
      return s4(e);
    default:
      throw new aa("Unable to serialize. Invalid Clarity Value.");
  }
}
const o4 = (e) => e.length % 2 ? `0${e}` : e, i4 = (e, t) => e.padEnd(t, "0"), Jm = (e, t) => e ? Mi(e).length > t : !1;
function wf(e) {
  return Cm(e);
}
const wc = (e) => Fk(yh(e)), Eh = (e) => qe(h3(e)), a4 = (e) => qe(wc(e)), c4 = (e) => {
  const t = wc(e), n = $s(new Uint8Array([0]), new Uint8Array([t.length]), t), r = wc(n);
  return qe(r);
}, l4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = In(n), s = wc(r);
  return qe(s);
}, u4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = In(n), s = yh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = In(o), a = wc(i);
  return qe(a);
};
function d4(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function f4(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Sn.hmacSha256Sync = (e, ...t) => {
  const n = Um.create(yh, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Pa(e) {
  return e = typeof e == "string" ? Mt(e) : e, {
    type: Ee.PublicKey,
    data: e
  };
}
function h4(e, t, n = pn.Compressed) {
  const r = q2(t), s = new Mr(Kp(r.r), Kp(r.s)), o = wt.fromSignature(e, s, r.recoveryId), i = n === pn.Compressed;
  return o.toHex(i);
}
function p4(e) {
  return typeof e == "string" ? e : qe(e);
}
const $h = p4;
function Qm(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Y2;
}
function Ha(e) {
  return !$h(e).startsWith("04");
}
function g4(e) {
  e = Zf(e);
  const t = Qm(e);
  return qe(Bc(e.slice(0, 32), t));
}
function y4(e) {
  return wt.fromHex($h(e)).toHex(!0);
}
function w4(e) {
  return wt.fromHex($h(e)).toHex(!1);
}
function m4(e, t) {
  e = Zf(e);
  const [n, r] = hu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Cc(r, 1) + Mr.fromHex(n).toCompactHex();
}
function Ih() {
  return {
    type: Ee.MessageSignature,
    data: qe(new Uint8Array(Au))
  };
}
function eb(e, t, n, r) {
  const s = Ah(0, e, 1, [Pa(t)]).hash160, o = Ha(t) ? pn.Compressed : pn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: sr(n),
    fee: sr(r),
    keyEncoding: o,
    signature: Ih()
  };
}
function mc(e) {
  return "signature" in e;
}
function K0(e) {
  return e === Wt.P2SH || e === Wt.P2WSH;
}
function b4(e) {
  return e === Wt.P2SHNonSequential || e === Wt.P2WSHNonSequential;
}
function X0(e) {
  const t = wf(e);
  return t.nonce = 0, t.fee = 0, mc(t) ? t.signature = Ih() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function x4(e) {
  const t = [
    e.hashMode,
    Mt(e.signer),
    Xo(e.nonce, 8),
    Xo(e.fee, 8),
    e.keyEncoding,
    vh(e.signature)
  ];
  return In(t);
}
function S4(e) {
  const t = [
    e.hashMode,
    Mt(e.signer),
    Xo(e.nonce, 8),
    Xo(e.fee, 8)
  ], n = xh(e.fields);
  t.push(Sh(n));
  const r = new Uint8Array(2);
  return Z2(r, e.signaturesRequired, 0), t.push(r), In(t);
}
function v4(e, t) {
  const n = qe(t.readBytes(20)), r = BigInt(`0x${qe(t.readBytes(8))}`), s = BigInt(`0x${qe(t.readBytes(8))}`), o = t.readUInt8Enum(pn, (a) => {
    throw new ar(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Wt.P2WPKH && o != pn.Compressed)
    throw new ar("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = pf(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function A4(e, t) {
  const n = qe(t.readBytes(20)), r = BigInt("0x" + qe(t.readBytes(8))), s = BigInt("0x" + qe(t.readBytes(8))), o = Xm(t, Ee.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ee.PublicKey:
        Ha(d.contents.data) || (i = !0);
        break;
      case Ee.MessageSignature:
        if (d.pubKeyEncoding === pn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ai("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === Wt.P2WSH || e === Wt.P2WSHNonSequential))
    throw new ai("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function od(e) {
  return mc(e) ? x4(e) : S4(e);
}
function id(e) {
  const t = e.readUInt8Enum(Wt, (n) => {
    throw new ar(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Wt.P2PKH || t === Wt.P2WPKH ? v4(t, e) : A4(t, e);
}
function tb(e, t, n, r) {
  const o = e + qe(new Uint8Array([t])) + qe(Xo(n, 8)) + qe(Xo(r, 8));
  if (Mt(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Eh(Mt(o));
}
function nb(e, t, n) {
  const r = 33 + Au, s = Ha(t.data) ? pn.Compressed : pn.Uncompressed, o = e + o4(s.toString(16)) + n, i = Mt(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Eh(i);
}
function k4(e, t, n, r, s) {
  const o = tb(e, t, n, r), i = m4(s, o), a = Pa(g4(s)), c = nb(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function rb(e, t, n, r, s, o) {
  const i = tb(e, t, n, r), a = Pa(h4(i, o, s)), c = nb(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function E4() {
  const e = eb(Wt.P2PKH, "", 0, 0);
  return e.signer = S3().hash160, e.keyEncoding = pn.Compressed, e.signature = Ih(), e;
}
function Y0(e, t, n) {
  return mc(e) ? $4(e, t, n) : I4(e, t, n);
}
function $4(e, t, n) {
  const { pubKey: r, nextSigHash: s } = rb(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = Ah(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new ai(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function I4(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case Ee.PublicKey:
        Ha(c.contents.data) || (o = !0), r.push(c.contents);
        break;
      case Ee.MessageSignature:
        c.pubKeyEncoding === pn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = rb(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents.data);
        if (K0(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new ai("Too many signatures");
        break;
    }
  if (K0(e.hashMode) && i !== e.signaturesRequired || b4(e.hashMode) && i < e.signaturesRequired)
    throw new ai("Incorrect number of signatures");
  if (o && (e.hashMode === Wt.P2WSH || e.hashMode === Wt.P2WSHNonSequential))
    throw new ai("Uncompressed keys are not allowed in this hash mode");
  const a = Ah(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new ai(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function sb(e) {
  return {
    authType: bn.Standard,
    spendingCondition: e
  };
}
function ob(e, t) {
  return {
    authType: bn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || eb(Wt.P2PKH, "0".repeat(66), 0, 0)
  };
}
function q0(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case bn.Standard:
        return sb(X0(e.spendingCondition));
      case bn.Sponsored:
        return ob(X0(e.spendingCondition), E4());
      default:
        throw new Yl("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function L4(e, t) {
  switch (e.authType) {
    case bn.Standard:
      return Y0(e.spendingCondition, t, bn.Standard);
    case bn.Sponsored:
      return Y0(e.spendingCondition, t, bn.Standard);
    default:
      throw new Yl("Invalid origin auth type");
  }
}
function C4(e, t) {
  switch (e.authType) {
    case bn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: sr(t)
      };
      return { ...e, spendingCondition: n };
    case bn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: sr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function T4(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: sr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function B4(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: sr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function _4(e, t) {
  const n = {
    ...t,
    nonce: sr(t.nonce),
    fee: sr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function M4(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case bn.Standard:
      t.push(od(e.spendingCondition));
      break;
    case bn.Sponsored:
      t.push(od(e.spendingCondition)), t.push(od(e.sponsorSpendingCondition));
      break;
  }
  return In(t);
}
function N4(e) {
  const t = e.readUInt8Enum(bn, (r) => {
    throw new ar(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case bn.Standard:
      return n = id(e), sb(n);
    case bn.Sponsored:
      n = id(e);
      const r = id(e);
      return ob(n, r);
  }
}
class P4 {
  constructor({ auth: t, payload: n, postConditions: r = xh([]), postConditionMode: s = Xl.Deny, transactionVersion: o, chainId: i, network: a = "mainnet" }) {
    a = ck(a), this.transactionVersion = o ?? a.transactionVersion, this.chainId = i ?? a.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: sr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Ir.Any;
  }
  signBegin() {
    const t = wf(this);
    return t.auth = q0(t.auth), t.txid();
  }
  verifyBegin() {
    const t = wf(this);
    return t.auth = q0(t.auth), t.txid();
  }
  verifyOrigin() {
    return L4(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, bn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === bn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, bn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : Pa(t), r = this.auth.spendingCondition;
    if (r && !mc(r)) {
      const s = Ha(n.data);
      r.fields.push(ca(s ? pn.Compressed : pn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = k4(n, r, t.fee, t.nonce, s);
    if (mc(t))
      t.signature = ff(o);
    else {
      const a = Qm(s);
      t.fields.push(ca(a ? pn.Compressed : pn.Uncompressed, ff(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return Eh(t);
  }
  setSponsor(t) {
    if (this.auth.authType != bn.Sponsored)
      throw new Yl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = _4(this.auth, t);
  }
  setFee(t) {
    this.auth = C4(this.auth, t);
  }
  setNonce(t) {
    this.auth = T4(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != bn.Sponsored)
      throw new Yl("Cannot sponsor sign a non-sponsored transaction");
    this.auth = B4(this.auth, t);
  }
  serialize() {
    return qe(this.serializeBytes());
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
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return wi(n, this.chainId, 0), t.push(n), t.push(M4(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Sh(this.postConditions)), t.push(qm(this.payload)), In(t);
  }
}
function H4(e) {
  const t = xr(e, tn) ? e : new tn(e), n = t.readUInt8Enum($i, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = N4(t), o = t.readUInt8Enum(Ir, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = t.readUInt8Enum(Xl, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), a = Xm(t, Ee.PostCondition), c = P3(t), d = new P4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: c,
    postConditions: a,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const W0 = BigInt("18446744073709551615");
function ad(e) {
  const t = sr(e);
  if (t < 0n || t > W0)
    throw new RangeError(`Post-condition amount must be between 0 and ${W0} (u64 max), received: ${t}`);
  return t;
}
var mf;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(mf || (mf = {}));
var bf;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(bf || (bf = {}));
function U4(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ee.PostCondition,
        conditionType: cn.STX,
        principal: e.address === "origin" ? { type: Ee.Principal, prefix: ur.Origin } : Wa(e.address),
        conditionCode: il(e.condition),
        amount: ad(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ee.PostCondition,
        conditionType: cn.Fungible,
        principal: e.address === "origin" ? { type: Ee.Principal, prefix: ur.Origin } : Wa(e.address),
        conditionCode: il(e.condition),
        amount: ad(e.amount),
        asset: V0(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ee.PostCondition,
        conditionType: cn.NonFungible,
        principal: e.address === "origin" ? { type: Ee.Principal, prefix: ur.Origin } : Wa(e.address),
        conditionCode: il(e.condition),
        asset: V0(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ee.PostCondition,
        conditionType: cn.Staking,
        principal: e.address === "origin" ? { type: Ee.Principal, prefix: ur.Origin } : Wa(e.address),
        conditionCode: il(e.condition),
        amount: ad(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ee.PostCondition,
        conditionType: cn.PoX,
        principal: e.address === "origin" ? { type: Ee.Principal, prefix: ur.Origin } : Wa(e.address),
        conditionCode: O4(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function il(e) {
  return mf[e];
}
function O4(e) {
  return bf[e];
}
function ib(e) {
  const t = U4(e);
  return M3(t);
}
function D4(e, t, n) {
  return Ch(ab(e), n);
}
function ab(e, t) {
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
    return BigInt(`0x${R4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Lh(e, t = 8) {
  return (typeof e == "bigint" ? e : ab(e)).toString(16).padStart(t * 2, "0");
}
function Ch(e, t = 16) {
  const n = Lh(e, t);
  return bc(n);
}
function F4(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const j4 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function R4(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += j4[n];
  return t;
}
function bc(e) {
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
function Th(e) {
  return new TextEncoder().encode(e);
}
function z4(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function V4(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function Z0(e) {
  if (e.some(V4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Bh(...e) {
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
function Ws(e) {
  return Bh(...e.map((t) => typeof t == "number" ? Z0([t]) : t instanceof Array ? Z0(t) : t));
}
function $u(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var xf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(xf || (xf = {}));
xf.Mainnet;
const G4 = 128, K4 = 128, cb = 16;
var Sf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Sf || (Sf = {}));
var J0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(J0 || (J0 = {}));
var Q0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Q0 || (Q0 = {}));
var Zr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Zr || (Zr = {}));
const cd = ["onChainOnly", "offChainOnly", "any"];
cd[0] + "", Zr.OnChainOnly, cd[1] + "", Zr.OffChainOnly, cd[2] + "", Zr.Any, Zr.OnChainOnly + "", Zr.OnChainOnly, Zr.OffChainOnly + "", Zr.OffChainOnly, Zr.Any + "", Zr.Any;
var vf;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(vf || (vf = {}));
vf.Mainnet;
var eg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(eg || (eg = {}));
var ri;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ri || (ri = {}));
var tg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(tg || (tg = {}));
var ng;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(ng || (ng = {}));
var rg;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(rg || (rg = {}));
var sg;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(sg || (sg = {}));
var og;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(og || (og = {}));
var ig;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(ig || (ig = {}));
var Af;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Af || (Af = {}));
var ag;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ag || (ag = {}));
var cg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(cg || (cg = {}));
function kf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function X4(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function lb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function Y4(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  kf(e.outputLen), kf(e.blockLen);
}
function q4(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function W4(e, t) {
  lb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const ld = {
  number: kf,
  bool: X4,
  bytes: lb,
  hash: Y4,
  exists: q4,
  output: W4
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const ud = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ws = (e, t) => e << 32 - t | e >>> t, Z4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Z4)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function J4(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function ub(e) {
  if (typeof e == "string" && (e = J4(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Q4 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Oi(e) {
  const t = (r) => e().update(ub(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function eE(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
let _h = class extends Q4 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = ud(this.buffer);
  }
  update(t) {
    ld.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = ub(t);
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
    ld.exists(this), ld.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    eE(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = ud(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const tE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), db = Uint8Array.from({ length: 16 }, (e, t) => t), nE = db.map((e) => (9 * e + 5) % 16);
let Mh = [db], Nh = [nE];
for (let e = 0; e < 4; e++)
  for (let t of [Mh, Nh])
    t.push(t[e].map((n) => tE[n]));
const fb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), rE = Mh.map((e, t) => e.map((n) => fb[t][n])), sE = Nh.map((e, t) => e.map((n) => fb[t][n])), oE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), iE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), al = (e, t) => e << t | e >>> 32 - t;
function lg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const cl = new Uint32Array(16);
let aE = class extends _h {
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
    for (let w = 0; w < 16; w++, n += 4)
      cl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, m = u;
    for (let w = 0; w < 5; w++) {
      const S = 4 - w, g = oE[w], k = iE[w], B = Mh[w], M = Nh[w], A = rE[w], $ = sE[w];
      for (let C = 0; C < 16; C++) {
        const G = al(r + lg(w, o, a, d) + cl[B[C]] + g, A[C]) + u | 0;
        r = u, u = d, d = al(a, 10) | 0, a = o, o = G;
      }
      for (let C = 0; C < 16; C++) {
        const G = al(s + lg(S, i, c, h) + cl[M[C]] + k, $[C]) + m | 0;
        s = m, m = h, h = al(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + m | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    cl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
Oi(() => new aE());
const cE = (e, t, n) => e & t ^ ~e & n, lE = (e, t, n) => e & t ^ e & n ^ t & n, uE = new Uint32Array([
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
let hb = class extends _h {
  constructor() {
    super(64, 32, 8, !1), this.A = Co[0] | 0, this.B = Co[1] | 0, this.C = Co[2] | 0, this.D = Co[3] | 0, this.E = Co[4] | 0, this.F = Co[5] | 0, this.G = Co[6] | 0, this.H = Co[7] | 0;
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
      To[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = To[u - 15], w = To[u - 2], S = ws(m, 7) ^ ws(m, 18) ^ m >>> 3, g = ws(w, 17) ^ ws(w, 19) ^ w >>> 10;
      To[u] = g + To[u - 7] + S + To[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = ws(a, 6) ^ ws(a, 11) ^ ws(a, 25), w = h + m + cE(a, c, d) + uE[u] + To[u] | 0, g = (ws(r, 2) ^ ws(r, 13) ^ ws(r, 22)) + lE(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    To.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, dE = class extends hb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
Oi(() => new hb());
Oi(() => new dE());
const ll = BigInt(2 ** 32 - 1), Ef = BigInt(32);
function pb(e, t = !1) {
  return t ? { h: Number(e & ll), l: Number(e >> Ef & ll) } : { h: Number(e >> Ef & ll) | 0, l: Number(e & ll) | 0 };
}
function fE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = pb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const hE = (e, t) => BigInt(e >>> 0) << Ef | BigInt(t >>> 0), pE = (e, t, n) => e >>> n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e >>> n | t << 32 - n, wE = (e, t, n) => e << 32 - n | t >>> n, mE = (e, t, n) => e << 64 - n | t >>> n - 32, bE = (e, t, n) => e >>> n - 32 | t << 64 - n, xE = (e, t) => t, SE = (e, t) => e, vE = (e, t, n) => e << n | t >>> 32 - n, AE = (e, t, n) => t << n | e >>> 32 - n, kE = (e, t, n) => t << n - 32 | e >>> 64 - n, EE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function $E(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const IE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), LE = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, CE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), TE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, BE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), _E = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, ht = {
  fromBig: pb,
  split: fE,
  toBig: hE,
  shrSH: pE,
  shrSL: gE,
  rotrSH: yE,
  rotrSL: wE,
  rotrBH: mE,
  rotrBL: bE,
  rotr32H: xE,
  rotr32L: SE,
  rotlSH: vE,
  rotlSL: AE,
  rotlBH: kE,
  rotlBL: EE,
  add: $E,
  add3L: IE,
  add3H: LE,
  add4L: CE,
  add4H: TE,
  add5H: _E,
  add5L: BE
}, [ME, NE] = ht.split([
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
].map((e) => BigInt(e))), Bo = new Uint32Array(80), _o = new Uint32Array(80);
let Iu = class extends _h {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Bo[A] = t.getUint32(n), _o[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = Bo[A - 15] | 0, C = _o[A - 15] | 0, G = ht.rotrSH($, C, 1) ^ ht.rotrSH($, C, 8) ^ ht.shrSH($, C, 7), Y = ht.rotrSL($, C, 1) ^ ht.rotrSL($, C, 8) ^ ht.shrSL($, C, 7), J = Bo[A - 2] | 0, X = _o[A - 2] | 0, b = ht.rotrSH(J, X, 19) ^ ht.rotrBH(J, X, 61) ^ ht.shrSH(J, X, 6), E = ht.rotrSL(J, X, 19) ^ ht.rotrBL(J, X, 61) ^ ht.shrSL(J, X, 6), D = ht.add4L(Y, E, _o[A - 7], _o[A - 16]), H = ht.add4H(D, G, b, Bo[A - 7], Bo[A - 16]);
      Bo[A] = H | 0, _o[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = ht.rotrSH(u, m, 14) ^ ht.rotrSH(u, m, 18) ^ ht.rotrBH(u, m, 41), C = ht.rotrSL(u, m, 14) ^ ht.rotrSL(u, m, 18) ^ ht.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = ht.add5L(M, C, Y, NE[A], _o[A]), X = ht.add5H(J, B, $, G, ME[A], Bo[A]), b = J | 0, E = ht.rotrSH(r, s, 28) ^ ht.rotrBH(r, s, 34) ^ ht.rotrBH(r, s, 39), D = ht.rotrSL(r, s, 28) ^ ht.rotrBL(r, s, 34) ^ ht.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = ht.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = ht.add3L(b, D, Z);
      r = ht.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = ht.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = ht.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = ht.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = ht.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = ht.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = ht.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    Bo.fill(0), _o.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, PE = class extends Iu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, HE = class extends Iu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, UE = class extends Iu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Oi(() => new Iu());
Oi(() => new PE());
Oi(() => new HE());
Oi(() => new UE());
function OE(e, t, n) {
  const s = G4;
  if (e8(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Sf.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var Dn;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Dn || (Dn = {}));
let DE = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, gb = class extends DE {
  constructor(t) {
    super(t);
  }
};
function Lu(e) {
  const t = [];
  return t.push(bc(Lh(e.version, 1))), t.push(bc(e.hash160)), Ws(t);
}
function FE(e) {
  const t = [];
  return t.push(e.prefix), t.push(Lu(e.address)), e.prefix === Af.Contract && t.push(xc(e.contractName)), Ws(t);
}
function xc(e) {
  const t = [], n = Th(e.content), r = n.byteLength;
  return t.push(bc(Lh(r, e.lengthPrefixBytes))), t.push(n), Ws(t);
}
function jE(e) {
  const t = [];
  return t.push(Lu(e.address)), t.push(xc(e.contractName)), t.push(xc(e.assetName)), Ws(t);
}
function yb(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(FE(e.principal)), (e.conditionType === ri.Fungible || e.conditionType === ri.NonFungible) && t.push(jE(e.assetInfo)), e.conditionType === ri.NonFungible && t.push(Li(e.assetName)), t.push(e.conditionCode), e.conditionType === ri.STX || e.conditionType === ri.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new gb("The post-condition amount may not be larger than 8 bytes");
    t.push(D4(e.amount, !1, 8));
  }
  return Ws(t);
}
function Cs(e, t) {
  return Ws([e, t]);
}
function RE(e) {
  return new Uint8Array([e.type]);
}
function zE(e) {
  return e.type === Dn.OptionalNone ? new Uint8Array([e.type]) : Cs(e.type, Li(e.value));
}
function VE(e) {
  const t = new Uint8Array(4);
  return $u(t, e.buffer.length, 0), Cs(e.type, Bh(t, e.buffer));
}
function GE(e) {
  const t = Ch(F4(e.value, BigInt(K4)), cb);
  return Cs(e.type, t);
}
function KE(e) {
  const t = Ch(e.value, cb);
  return Cs(e.type, t);
}
function XE(e) {
  return Cs(e.type, Lu(e.address));
}
function YE(e) {
  return Cs(e.type, Bh(Lu(e.address), xc(e.contractName)));
}
function qE(e) {
  return Cs(e.type, Li(e.value));
}
function WE(e) {
  const t = [], n = new Uint8Array(4);
  $u(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Li(r);
    t.push(s);
  }
  return Cs(e.type, Ws(t));
}
function ZE(e) {
  const t = [], n = new Uint8Array(4);
  $u(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = OE(s);
    t.push(xc(o));
    const i = Li(e.data[s]);
    t.push(i);
  }
  return Cs(e.type, Ws(t));
}
function wb(e, t) {
  const n = [], r = t == "ascii" ? z4(e.data) : Th(e.data), s = new Uint8Array(4);
  return $u(s, r.length, 0), n.push(s), n.push(r), Cs(e.type, Ws(n));
}
function JE(e) {
  return wb(e, "ascii");
}
function QE(e) {
  return wb(e, "utf8");
}
function Li(e) {
  switch (e.type) {
    case Dn.BoolTrue:
    case Dn.BoolFalse:
      return RE(e);
    case Dn.OptionalNone:
    case Dn.OptionalSome:
      return zE(e);
    case Dn.Buffer:
      return VE(e);
    case Dn.UInt:
      return KE(e);
    case Dn.Int:
      return GE(e);
    case Dn.PrincipalStandard:
      return XE(e);
    case Dn.PrincipalContract:
      return YE(e);
    case Dn.ResponseOk:
    case Dn.ResponseErr:
      return qE(e);
    case Dn.List:
      return WE(e);
    case Dn.Tuple:
      return ZE(e);
    case Dn.StringASCII:
      return JE(e);
    case Dn.StringUTF8:
      return QE(e);
    default:
      throw new gb("Unable to serialize. Invalid Clarity Value.");
  }
}
const e8 = (e, t) => e ? Th(e).length > t : !1, t8 = "connect-ui";
let Ll, mb, Lr = !1, $f = !1;
const Ys = (e, t = "") => () => {
}, n8 = (e, t) => () => {
}, r8 = "{visibility:hidden}.hydrated{visibility:inherit}", ug = {}, s8 = "http://www.w3.org/2000/svg", o8 = "http://www.w3.org/1999/xhtml", i8 = (e) => e != null, Ph = (e) => (e = typeof e, e === "object" || e === "function");
function bb(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const it = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], a = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? a(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Ph(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? If(null, r) : r), o = s);
  };
  if (a(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const c = If(e, null);
  return c.$attrs$ = t, i.length > 0 && (c.$children$ = i), c;
}, If = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, a8 = {}, c8 = (e) => e && e.$tag$ === a8, l8 = (e, t) => e != null && !Ph(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, u8 = (e) => Ua(e).$hostElement$, d8 = (e, t, n) => {
  const r = nr.ce(t, n);
  return e.dispatchEvent(r), r;
}, dg = /* @__PURE__ */ new WeakMap(), f8 = (e, t, n) => {
  let r = ql.get(e);
  _8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, ql.set(e, r);
}, h8 = (e, t, n, r) => {
  var s;
  let o = xb(t);
  const i = ql.get(o);
  if (e = e.nodeType === 11 ? e : Es, i)
    if (typeof i == "string") {
      e = e.head || e;
      let a = dg.get(e), c;
      if (a || dg.set(e, a = /* @__PURE__ */ new Set()), !a.has(o)) {
        {
          c = Es.createElement("style"), c.innerHTML = i;
          const d = (s = nr.$nonce$) !== null && s !== void 0 ? s : bb(Es);
          d != null && c.setAttribute("nonce", d), e.insertBefore(c, e.querySelector("link"));
        }
        a && a.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, p8 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = Ys("attachStyles", t.$tagName$), o = h8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, xb = (e, t) => "sc-" + e.$tagName$, fg = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = pg(e, t), a = t.toLowerCase();
    if (t === "class") {
      const c = e.classList, d = hg(n), h = hg(r);
      c.remove(...d.filter((u) => u && !h.includes(u))), c.add(...h.filter((u) => u && !d.includes(u)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : pg(Cu, a) ? t = a.slice(2) : t = a[2] + t.slice(3), n && nr.rel(e, t, n, !1), r && nr.ael(e, t, r, !1);
    else {
      const c = Ph(r);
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
}, g8 = /\s/, hg = (e) => e ? e.split(g8) : [], Sb = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || ug, i = t.$attrs$ || ug;
  for (r in o)
    r in i || fg(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    fg(s, r, o[r], i[r], n, t.$flags$);
}, Hh = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, a;
  if (s.$text$ !== null)
    i = s.$elm$ = Es.createTextNode(s.$text$);
  else {
    if (Lr || (Lr = s.$tag$ === "svg"), i = s.$elm$ = Es.createElementNS(Lr ? s8 : o8, s.$tag$), Lr && s.$tag$ === "foreignObject" && (Lr = !1), Sb(null, s, Lr), i8(Ll) && i["s-si"] !== Ll && i.classList.add(i["s-si"] = Ll), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        a = Hh(e, s, o), a && i.appendChild(a);
    s.$tag$ === "svg" ? Lr = !1 : i.tagName === "foreignObject" && (Lr = !0);
  }
  return i;
}, vb = (e, t, n, r, s, o) => {
  let i = e, a;
  for (i.shadowRoot && i.tagName === mb && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (a = Hh(null, n, s), a && (r[s].$elm$ = a, i.insertBefore(a, t)));
}, Ab = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, y8 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, a = t[0], c = t[i], d = r.length - 1, h = r[0], u = r[d], m;
  for (; s <= i && o <= d; )
    a == null ? a = t[++s] : c == null ? c = t[--i] : h == null ? h = r[++o] : u == null ? u = r[--d] : ul(a, h) ? (rc(a, h), a = t[++s], h = r[++o]) : ul(c, u) ? (rc(c, u), c = t[--i], u = r[--d]) : ul(a, u) ? (rc(a, u), e.insertBefore(a.$elm$, c.$elm$.nextSibling), a = t[++s], u = r[--d]) : ul(c, h) ? (rc(c, h), e.insertBefore(c.$elm$, a.$elm$), c = t[--i], h = r[++o]) : (m = Hh(t && t[o], n, o), h = r[++o], m && a.$elm$.parentNode.insertBefore(m, a.$elm$));
  s > i ? vb(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && Ab(t, s, i);
}, ul = (e, t) => e.$tag$ === t.$tag$, rc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Lr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Lr, Sb(e, t, Lr), r !== null && s !== null ? y8(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), vb(n, null, t, s, 0, s.length - 1)) : r !== null && Ab(r, 0, r.length - 1), Lr && o === "svg" && (Lr = !1)) : e.$text$ !== i && (n.data = i);
}, w8 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || If(null, null), s = c8(t) ? t : it(null, null, t);
  mb = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, Ll = n["s-sc"], rc(r, s);
}, kb = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Uh = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return kb(e, e.$ancestorComponent$), N8(() => m8(e, t));
}, m8 = (e, t) => {
  const n = Ys("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), v8(s, () => b8(e, r, t));
}, b8 = async (e, t, n) => {
  const r = e.$hostElement$, s = Ys("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && p8(e);
  const i = Ys("render", e.$cmpMeta$.$tagName$);
  x8(e, t), o && (o.map((a) => a()), r["s-rc"] = void 0), i(), s();
  {
    const a = r["s-p"], c = () => S8(e);
    a.length === 0 ? c() : (Promise.all(a).then(c), e.$flags$ |= 4, a.length = 0);
  }
}, x8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, w8(e, t);
  } catch (r) {
    Sc(r, e.$hostElement$);
  }
  return null;
}, S8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = Ys("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, $b(n), r(), e.$onReadyResolve$(n), s || Eb()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Dh(() => Uh(e, !1)), e.$flags$ &= -517;
}, Eb = (e) => {
  $b(Es.documentElement), Dh(() => d8(Cu, "appload", { detail: { namespace: t8 } }));
}, v8 = (e, t) => e && e.then ? e.then(t) : t(), $b = (e) => e.classList.add("hydrated"), A8 = (e, t) => Ua(e).$instanceValues$.get(t), k8 = (e, t, n, r) => {
  const s = Ua(e), o = s.$instanceValues$.get(t), i = s.$flags$, a = s.$lazyInstance$;
  n = l8(n, r.$members$[t][0]);
  const c = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !c;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), a && (i & 18) === 2 && Uh(s, !1));
}, Ib = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return A8(this, o);
        },
        set(a) {
          k8(this, o, a, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, a, c) {
        nr.jmp(() => {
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
}, E8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = B8(n), s.then) {
        const c = n8();
        s = await s, c();
      }
      s.isProxied || (Ib(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const a = Ys("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (c) {
        Sc(c);
      }
      t.$flags$ &= -9, a();
    }
    if (s.style) {
      let a = s.style;
      const c = xb(n);
      if (!ql.has(c)) {
        const d = Ys("registerStyles", n.$tagName$);
        f8(c, a, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Uh(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, $8 = (e) => {
  if (!(nr.$flags$ & 1)) {
    const t = Ua(e), n = t.$cmpMeta$, r = Ys("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            kb(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), E8(e, t, n);
    }
    r();
  }
}, I8 = (e) => {
  nr.$flags$ & 1 || Ua(e);
}, L8 = (e, t = {}) => {
  var n;
  const r = Ys(), s = [], o = t.exclude || [], i = Cu.customElements, a = Es.head, c = /* @__PURE__ */ a.querySelector("meta[charset]"), d = /* @__PURE__ */ Es.createElement("style"), h = [];
  let u, m = !0;
  Object.assign(nr, t), nr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Es.baseURI).href, e.map((w) => {
    w[1].map((S) => {
      const g = {
        $flags$: S[0],
        $tagName$: S[1],
        $members$: S[2],
        $listeners$: S[3]
      };
      g.$members$ = S[2];
      const k = g.$tagName$, B = class extends HTMLElement {
        // StencilLazyHost
        constructor(M) {
          super(M), M = this, T8(M, g), g.$flags$ & 1 && M.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          u && (clearTimeout(u), u = null), m ? h.push(this) : nr.jmp(() => $8(this));
        }
        disconnectedCallback() {
          nr.jmp(() => I8(this));
        }
        componentOnReady() {
          return Ua(this).$onReadyPromise$;
        }
      };
      g.$lazyBundleId$ = w[0], !o.includes(k) && !i.get(k) && (s.push(k), i.define(k, Ib(
        B,
        g,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + r8, d.setAttribute("data-styles", "");
    const w = (n = nr.$nonce$) !== null && n !== void 0 ? n : bb(Es);
    w != null && d.setAttribute("nonce", w), a.insertBefore(d, c ? c.nextSibling : a.firstChild);
  }
  m = !1, h.length ? h.map((w) => w.connectedCallback()) : nr.jmp(() => u = setTimeout(Eb, 30)), r();
}, Oh = /* @__PURE__ */ new WeakMap(), Ua = (e) => Oh.get(e), C8 = (e, t) => Oh.set(t.$lazyInstance$ = e, t), T8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Oh.set(e, n);
}, pg = (e, t) => t in e, Sc = (e, t) => (0, console.error)(e, t), dd = /* @__PURE__ */ new Map(), B8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = dd.get(s);
  if (o)
    return o[r];
  {
    const i = (a) => (dd.set(s, a), a[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => YT).then(i, Sc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (dd.set(s, i), i[r]), Sc);
}, ql = /* @__PURE__ */ new Map(), Cu = typeof window < "u" ? window : {}, Es = Cu.document || { head: {} }, nr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, Lb = (e) => Promise.resolve(e), _8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), gg = [], Cb = [], M8 = (e, t) => (n) => {
  e.push(n), $f || ($f = !0, nr.$flags$ & 4 ? Dh(Lf) : nr.raf(Lf));
}, yg = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Sc(n);
    }
  e.length = 0;
}, Lf = () => {
  yg(gg), yg(Cb), ($f = gg.length > 0) && nr.raf(Lf);
}, Dh = (e) => Lb().then(e), N8 = /* @__PURE__ */ M8(Cb), P8 = () => Lb(), H8 = (e, t) => typeof window > "u" ? Promise.resolve() : P8().then(() => L8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var U8 = Object.defineProperty, O8 = Object.defineProperties, D8 = Object.getOwnPropertyDescriptors, Wl = Object.getOwnPropertySymbols, Tb = Object.prototype.hasOwnProperty, Bb = Object.prototype.propertyIsEnumerable, wg = (e, t, n) => t in e ? U8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Pr = (e, t) => {
  for (var n in t || (t = {})) Tb.call(t, n) && wg(e, n, t[n]);
  if (Wl) for (var n of Wl(t)) Bb.call(t, n) && wg(e, n, t[n]);
  return e;
}, os = (e, t) => O8(e, D8(t)), _b = (e, t) => {
  var n = {};
  for (var r in e) Tb.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Wl) for (var r of Wl(e)) t.indexOf(r) < 0 && Bb.call(e, r) && (n[r] = e[r]);
  return n;
};
function Mb() {
  return vu(vi()) || window.StacksProvider || window.BlockstackProvider;
}
function Tu(e) {
  return e ? typeof e == "string" ? ki.fromName(e) : "version" in e ? e : "url" in e ? new tf({ url: e.url }) : e.transactionVersion === $i.Mainnet ? new tf({ url: e.client.baseUrl }) : new nf({ url: e.client.baseUrl }) : new nf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var F8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(F8 || {}), j8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(j8 || {}), Fh = (e) => {
  let t = e;
  if (!t) {
    let n = new Wy(["store_write"], document.location.href);
    t = new ef({ appConfig: n });
  }
  return t;
};
function Nb(e) {
  try {
    return Fh(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Pb = (e) => {
  let t = Fh(e).loadUserData().appPrivateKey, n = Yn.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function R8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Ei.Mainnet]: "mainnet", [Ei.Testnet]: "testnet" }, a = Tu(s);
  return o == null ? void 0 : o[i[a.chainId]];
}
function z8(e) {
  let t = Tu(e.network), n = Fh(e.userSession), r = os(Pr({}, e), { network: t, userSession: n });
  return Pr({ stxAddress: R8(r) }, r);
}
async function V8(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(ib) : n = n.map((r) => qe(yb(r)))), new Yn.TokenSigner("ES256k", t).signAsync(os(Pr({}, e), { postConditions: n }));
}
function G8(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(ib) : t = t.map((n) => qe(yb(n)))), Yn.createUnsecuredToken(os(Pr({}, e), { postConditions: t }));
}
var K8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: a } = i, c = Mt(a.replace(/^0x/, "")), d = H4(c);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, os(Pr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, os(Pr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, X8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = _b(t, ["amount", "appDetails", "userSession"]);
  if (Nb(s)) {
    let { privateKey: a, publicKey: c } = Pb(s), d = os(Pr({}, o), { amount: n.toString(10), publicKey: c, txType: "token_transfer" });
    return r && (d.appDetails = r), V8(d, a);
  }
  let i = os(Pr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), G8(i);
};
async function Y8(e, t, n) {
  let r = await t(os(Pr(Pr({}, z8(e)), e), { network: Tu(e.network) }));
  return K8({ token: r, options: e }, n);
}
function q8(e, t = Mb()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return Y8(e, X8, t);
}
function Hb(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? os(Pr({}, e), { message: G0(t), domain: G0(n) }) : os(Pr({}, e), { message: qe(Li(t)), domain: qe(Li(n)) });
}
async function W8(e, t) {
  return new Yn.TokenSigner("ES256k", t).signAsync(Hb(e));
}
async function Z8(e) {
  let t = e, { userSession: n } = t, r = _b(t, ["userSession"]);
  if (Nb(n)) {
    let { privateKey: s, publicKey: o } = Pb(n), i = os(Pr({}, r), { publicKey: o });
    return W8(i, s);
  }
  return Yn.createUnsecuredToken(Hb(e));
}
var J8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(J8 || {}), Ub = "asigna-stx", mg = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === Ub && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(e5(e, t), "*");
}), Q8 = { authenticationRequest: async (e) => mg(e, "authenticationRequest"), transactionRequest: async (e) => mg(e, "transactionRequest") }, e5 = (e, t) => ({ source: Ub, [t]: e }), t5 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Q8);
};
t5();
var n5 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function r5(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = vi(), i = Mb();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    H8();
    let a = (s = n == null ? void 0 : n.defaultProviders) != null ? s : n5, c = YA(a), d = document.createElement("connect-modal");
    d.defaultProviders = a, d.installedProviders = c, d.persistSelection = t;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let u = () => {
      d.remove(), document.body.style.overflow = h;
    };
    d.callback = (w) => {
      u(), e(n, w);
    }, d.cancelCallback = () => {
      var w;
      u(), (w = n.onCancel) == null || w.call(n);
    }, document.body.appendChild(d);
    let m = (w) => {
      w.key === "Escape" && (document.removeEventListener("keydown", m), d.remove());
    };
    document.addEventListener("keydown", m);
  };
}
var dl = r5(q8);
function Yo(e, t, n) {
  return jh(fr(e, t), n);
}
function fr(e, t) {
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
    if (t) {
      const r = i5(BigInt(`0x${xt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${xt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function bg(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Pc(e, t = 8) {
  return (typeof e == "bigint" ? e : fr(e, !1)).toString(16).padStart(t * 2, "0");
}
function Bu(e) {
  return parseInt(e, 16);
}
function jh(e, t = 16) {
  const n = Pc(e, t);
  return un(n);
}
function s5(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function o5(e, t) {
  return e & BigInt(1) << t;
}
function i5(e, t) {
  return o5(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const a5 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function xt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += a5[n];
  return t;
}
function un(e) {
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
function Oa(e) {
  return new TextEncoder().encode(e);
}
function Rh(e) {
  return new TextDecoder().decode(e);
}
function Ob(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function c5(e) {
  return String.fromCharCode.apply(null, e);
}
function l5(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function xg(e) {
  if (e.some(l5))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function _u(...e) {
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
function Ln(e) {
  return _u(...e.map((t) => typeof t == "number" ? xg([t]) : t instanceof Array ? xg(t) : t));
}
var Sg;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Sg || (Sg = {}));
var vg;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(vg || (vg = {}));
var Ag;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Ag || (Ag = {}));
const Db = 33, fd = 32;
function u5(e) {
  if (e.length < fd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + fd * 2), r = e.slice(2 + fd * 2);
  return {
    recoveryId: Bu(t),
    r: n,
    s: r
  };
}
function d5(e) {
  const t = typeof e == "string" ? un(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function f5(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function h5(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function p5(e, t) {
  return e[t];
}
function g5(e, t, n = 0) {
  return e[n] = t, e;
}
function y5(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Ci(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var Cf;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Cf || (Cf = {}));
const w5 = Cf.Mainnet, m5 = 128, b5 = 128, Fb = 16, pi = 32, Tf = 80, Mu = 65, x5 = 32, S5 = 64, Zl = 34;
var je;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(je || (je = {}));
var yt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(yt || (yt = {}));
var Bf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Bf || (Bf = {}));
var mr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(mr || (mr = {}));
const Cl = ["onChainOnly", "offChainOnly", "any"], kg = {
  [Cl[0]]: mr.OnChainOnly,
  [Cl[1]]: mr.OffChainOnly,
  [Cl[2]]: mr.Any,
  [mr.OnChainOnly]: mr.OnChainOnly,
  [mr.OffChainOnly]: mr.OffChainOnly,
  [mr.Any]: mr.Any
};
function v5(e) {
  if (e in kg)
    return kg[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${Cl.join(", ")}`);
}
var Jl;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Jl || (Jl = {}));
Jl.Mainnet;
var La;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(La || (La = {}));
var br;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(br || (br = {}));
var xn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(xn || (xn = {}));
var Zt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Zt || (Zt = {}));
var Ql;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ql || (Ql = {}));
var gn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(gn || (gn = {}));
var vc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(vc || (vc = {}));
var _f;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(_f || (_f = {}));
var Ac;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Ac || (Ac = {}));
var Eg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Eg || (Eg = {}));
var $g;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})($g || ($g = {}));
function Mf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function A5(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function jb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function k5(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Mf(e.outputLen), Mf(e.blockLen);
}
function E5(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $5(e, t) {
  jb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const li = {
  number: Mf,
  bool: A5,
  bytes: jb,
  hash: k5,
  exists: E5,
  output: $5
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const hd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), ms = (e, t) => e << 32 - t | e >>> t, I5 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I5)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function L5(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function zh(e) {
  if (typeof e == "string" && (e = L5(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Rb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Di(e) {
  const t = (r) => e().update(zh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function C5(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
class Vh extends Rb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = hd(this.buffer);
  }
  update(t) {
    li.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = zh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = hd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    li.exists(this), li.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    C5(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = hd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const T5 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), zb = Uint8Array.from({ length: 16 }, (e, t) => t), B5 = zb.map((e) => (9 * e + 5) % 16);
let Gh = [zb], Kh = [B5];
for (let e = 0; e < 4; e++)
  for (let t of [Gh, Kh])
    t.push(t[e].map((n) => T5[n]));
const Vb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), _5 = Gh.map((e, t) => e.map((n) => Vb[t][n])), M5 = Kh.map((e, t) => e.map((n) => Vb[t][n])), N5 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), P5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), fl = (e, t) => e << t | e >>> 32 - t;
function Ig(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const hl = new Uint32Array(16);
class H5 extends Vh {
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
    for (let w = 0; w < 16; w++, n += 4)
      hl[w] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, a = this.h2 | 0, c = a, d = this.h3 | 0, h = d, u = this.h4 | 0, m = u;
    for (let w = 0; w < 5; w++) {
      const S = 4 - w, g = N5[w], k = P5[w], B = Gh[w], M = Kh[w], A = _5[w], $ = M5[w];
      for (let C = 0; C < 16; C++) {
        const G = fl(r + Ig(w, o, a, d) + hl[B[C]] + g, A[C]) + u | 0;
        r = u, u = d, d = fl(a, 10) | 0, a = o, o = G;
      }
      for (let C = 0; C < 16; C++) {
        const G = fl(s + Ig(S, i, c, h) + hl[M[C]] + k, $[C]) + m | 0;
        s = m, m = h, h = fl(c, 10) | 0, c = i, i = G;
      }
    }
    this.set(this.h1 + a + h | 0, this.h2 + d + m | 0, this.h3 + u + s | 0, this.h4 + r + i | 0, this.h0 + o + c | 0);
  }
  roundClean() {
    hl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const U5 = Di(() => new H5()), O5 = (e, t, n) => e & t ^ ~e & n, D5 = (e, t, n) => e & t ^ e & n ^ t & n, F5 = new Uint32Array([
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
let Gb = class extends Vh {
  constructor() {
    super(64, 32, 8, !1), this.A = Mo[0] | 0, this.B = Mo[1] | 0, this.C = Mo[2] | 0, this.D = Mo[3] | 0, this.E = Mo[4] | 0, this.F = Mo[5] | 0, this.G = Mo[6] | 0, this.H = Mo[7] | 0;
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
      No[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = No[u - 15], w = No[u - 2], S = ms(m, 7) ^ ms(m, 18) ^ m >>> 3, g = ms(w, 17) ^ ms(w, 19) ^ w >>> 10;
      No[u] = g + No[u - 7] + S + No[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = ms(a, 6) ^ ms(a, 11) ^ ms(a, 25), w = h + m + O5(a, c, d) + F5[u] + No[u] | 0, g = (ms(r, 2) ^ ms(r, 13) ^ ms(r, 22)) + D5(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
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
class j5 extends Gb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const Xh = Di(() => new Gb());
Di(() => new j5());
const pl = BigInt(2 ** 32 - 1), Nf = BigInt(32);
function Kb(e, t = !1) {
  return t ? { h: Number(e & pl), l: Number(e >> Nf & pl) } : { h: Number(e >> Nf & pl) | 0, l: Number(e & pl) | 0 };
}
function R5(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Kb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z5 = (e, t) => BigInt(e >>> 0) << Nf | BigInt(t >>> 0), V5 = (e, t, n) => e >>> n, G5 = (e, t, n) => e << 32 - n | t >>> n, K5 = (e, t, n) => e >>> n | t << 32 - n, X5 = (e, t, n) => e << 32 - n | t >>> n, Y5 = (e, t, n) => e << 64 - n | t >>> n - 32, q5 = (e, t, n) => e >>> n - 32 | t << 64 - n, W5 = (e, t) => t, Z5 = (e, t) => e, J5 = (e, t, n) => e << n | t >>> 32 - n, Q5 = (e, t, n) => t << n | e >>> 32 - n, e$ = (e, t, n) => t << n - 32 | e >>> 64 - n, t$ = (e, t, n) => e << n - 32 | t >>> 64 - n;
function n$(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const r$ = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), s$ = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, o$ = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), i$ = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, a$ = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), c$ = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, pt = {
  fromBig: Kb,
  split: R5,
  toBig: z5,
  shrSH: V5,
  shrSL: G5,
  rotrSH: K5,
  rotrSL: X5,
  rotrBH: Y5,
  rotrBL: q5,
  rotr32H: W5,
  rotr32L: Z5,
  rotlSH: J5,
  rotlSL: Q5,
  rotlBH: e$,
  rotlBL: t$,
  add: n$,
  add3L: r$,
  add3H: s$,
  add4L: o$,
  add4H: i$,
  add5H: c$,
  add5L: a$
}, [l$, u$] = pt.split([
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
].map((e) => BigInt(e))), Po = new Uint32Array(80), Ho = new Uint32Array(80);
class Nu extends Vh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: a, Dl: c, Eh: d, El: h, Fh: u, Fl: m, Gh: w, Gl: S, Hh: g, Hl: k } = this;
    return [t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, a, c, d, h, u, m, w, S, g, k) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = a | 0, this.Dl = c | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = u | 0, this.Fl = m | 0, this.Gh = w | 0, this.Gl = S | 0, this.Hh = g | 0, this.Hl = k | 0;
  }
  process(t, n) {
    for (let A = 0; A < 16; A++, n += 4)
      Po[A] = t.getUint32(n), Ho[A] = t.getUint32(n += 4);
    for (let A = 16; A < 80; A++) {
      const $ = Po[A - 15] | 0, C = Ho[A - 15] | 0, G = pt.rotrSH($, C, 1) ^ pt.rotrSH($, C, 8) ^ pt.shrSH($, C, 7), Y = pt.rotrSL($, C, 1) ^ pt.rotrSL($, C, 8) ^ pt.shrSL($, C, 7), J = Po[A - 2] | 0, X = Ho[A - 2] | 0, b = pt.rotrSH(J, X, 19) ^ pt.rotrBH(J, X, 61) ^ pt.shrSH(J, X, 6), E = pt.rotrSL(J, X, 19) ^ pt.rotrBL(J, X, 61) ^ pt.shrSL(J, X, 6), D = pt.add4L(Y, E, Ho[A - 7], Ho[A - 16]), H = pt.add4H(D, G, b, Po[A - 7], Po[A - 16]);
      Po[A] = H | 0, Ho[A] = D | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: a, Cl: c, Dh: d, Dl: h, Eh: u, El: m, Fh: w, Fl: S, Gh: g, Gl: k, Hh: B, Hl: M } = this;
    for (let A = 0; A < 80; A++) {
      const $ = pt.rotrSH(u, m, 14) ^ pt.rotrSH(u, m, 18) ^ pt.rotrBH(u, m, 41), C = pt.rotrSL(u, m, 14) ^ pt.rotrSL(u, m, 18) ^ pt.rotrBL(u, m, 41), G = u & w ^ ~u & g, Y = m & S ^ ~m & k, J = pt.add5L(M, C, Y, u$[A], Ho[A]), X = pt.add5H(J, B, $, G, l$[A], Po[A]), b = J | 0, E = pt.rotrSH(r, s, 28) ^ pt.rotrBH(r, s, 34) ^ pt.rotrBH(r, s, 39), D = pt.rotrSL(r, s, 28) ^ pt.rotrBL(r, s, 34) ^ pt.rotrBL(r, s, 39), H = r & o ^ r & a ^ o & a, Z = s & i ^ s & c ^ i & c;
      B = g | 0, M = k | 0, g = w | 0, k = S | 0, w = u | 0, S = m | 0, { h: u, l: m } = pt.add(d | 0, h | 0, X | 0, b | 0), d = a | 0, h = c | 0, a = o | 0, c = i | 0, o = r | 0, i = s | 0;
      const K = pt.add3L(b, D, Z);
      r = pt.add3H(K, X, E, H), s = K | 0;
    }
    ({ h: r, l: s } = pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: a, l: c } = pt.add(this.Ch | 0, this.Cl | 0, a | 0, c | 0), { h: d, l: h } = pt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: u, l: m } = pt.add(this.Eh | 0, this.El | 0, u | 0, m | 0), { h: w, l: S } = pt.add(this.Fh | 0, this.Fl | 0, w | 0, S | 0), { h: g, l: k } = pt.add(this.Gh | 0, this.Gl | 0, g | 0, k | 0), { h: B, l: M } = pt.add(this.Hh | 0, this.Hl | 0, B | 0, M | 0), this.set(r, s, o, i, a, c, d, h, u, m, w, S, g, k, B, M);
  }
  roundClean() {
    Po.fill(0), Ho.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class d$ extends Nu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class f$ extends Nu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class h$ extends Nu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
Di(() => new Nu());
Di(() => new d$());
const p$ = Di(() => new f$());
Di(() => new h$());
function Xb(e) {
  if (un(e).byteLength != Mu)
    throw Error("Invalid signature");
  return {
    type: je.MessageSignature,
    data: e
  };
}
function sc(e, t) {
  return { type: je.Address, version: e, hash160: t };
}
function la(e) {
  return Hi.c32address(e.version, e.hash160);
}
function Ti(e, t, n) {
  const r = t || 1, s = n || m5;
  if (u1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: je.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Yh(e) {
  const t = Hi.c32addressDecode(e);
  return {
    type: je.Address,
    version: t[0],
    hash160: t[1]
  };
}
var he;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(he || (he = {}));
function g$(e) {
  if (e.type === he.PrincipalStandard)
    return la(e.address);
  if (e.type === he.PrincipalContract)
    return `${la(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function Yb(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return m$(t, n);
  } else
    return y$(e);
}
function y$(e) {
  const t = Yh(e);
  return { type: he.PrincipalStandard, address: t };
}
function w$(e) {
  return { type: he.PrincipalStandard, address: e };
}
function m$(e, t) {
  const n = Yh(e), r = Ti(t);
  return qb(n, r);
}
function qb(e, t) {
  if (Oa(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: he.PrincipalContract, address: e, contractName: t };
}
function pd(e, t = !1) {
  switch (e.type) {
    case he.BoolTrue:
      return !0;
    case he.BoolFalse:
      return !1;
    case he.Int:
    case he.UInt:
      return t ? e.value.toString() : e.value;
    case he.Buffer:
      return `0x${xt(e.buffer)}`;
    case he.OptionalNone:
      return null;
    case he.OptionalSome:
      return ts(e.value);
    case he.ResponseErr:
      return ts(e.value);
    case he.ResponseOk:
      return ts(e.value);
    case he.PrincipalStandard:
    case he.PrincipalContract:
      return g$(e);
    case he.List:
      return e.list.map((r) => ts(r));
    case he.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = ts(e.data[r]);
      }), n;
    case he.StringASCII:
      return e.data;
    case he.StringUTF8:
      return e.data;
  }
}
function ts(e) {
  switch (e.type) {
    case he.ResponseErr:
      return { type: jo(e), value: pd(e, !0), success: !1 };
    case he.ResponseOk:
      return { type: jo(e), value: pd(e, !0), success: !0 };
    default:
      return { type: jo(e), value: pd(e, !0) };
  }
}
function jo(e) {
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
      return `(optional ${jo(e.value)})`;
    case he.ResponseErr:
      return `(response UnknownType ${jo(e.value)})`;
    case he.ResponseOk:
      return `(response ${jo(e.value)} UnknownType)`;
    case he.PrincipalStandard:
    case he.PrincipalContract:
      return "principal";
    case he.List:
      return `(list ${e.list.length} ${e.list.length ? jo(e.list[0]) : "UnknownType"})`;
    case he.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${jo(e.data[t])})`).join(" ")})`;
    case he.StringASCII:
      return `(string-ascii ${Ob(e.data).length})`;
    case he.StringUTF8:
      return `(string-utf8 ${Oa(e.data).length})`;
  }
}
const Wb = () => ({ type: he.BoolTrue }), Zb = () => ({ type: he.BoolFalse }), b$ = (e) => e ? Wb() : Zb(), Lg = BigInt("0xffffffffffffffffffffffffffffffff"), x$ = BigInt(0), Cg = BigInt("0x7fffffffffffffffffffffffffffffff"), Tg = BigInt("-170141183460469231731687303715884105728"), S$ = (e) => {
  const t = fr(e, !0);
  if (t > Cg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Cg}`);
  if (t < Tg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Tg}`);
  return { type: he.Int, value: t };
}, jn = (e) => {
  const t = fr(e, !1);
  if (t < x$)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Lg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Lg}`);
  return { type: he.UInt, value: t };
}, Jb = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: he.Buffer, buffer: e };
};
function Qb() {
  return { type: he.OptionalNone };
}
function e1(e) {
  return { type: he.OptionalSome, value: e };
}
function v$(e) {
  return { type: he.ResponseErr, value: e };
}
function A$(e) {
  return { type: he.ResponseOk, value: e };
}
function k$(e) {
  return { type: he.List, list: e };
}
function Hr(e) {
  for (const t in e)
    if (!h6(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: he.Tuple, data: e };
}
const Ht = (e) => ({ type: he.StringASCII, data: e }), E$ = (e) => ({ type: he.StringUTF8, data: e });
class t1 extends Rb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, li.hash(t);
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
    return li.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    li.exists(this), li.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const n1 = (e, t, n) => new t1(e, t).update(n).digest();
n1.create = (e, t) => new t1(e, t);
Sn.hmacSha256Sync = (e, ...t) => {
  const n = n1.create(Xh, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Ca(e) {
  return {
    type: je.PublicKey,
    data: un(e)
  };
}
function $$(e, t, n = gn.Compressed) {
  const r = u5(t.data), s = new Mr(bg(r.r), bg(r.s)), o = wt.fromSignature(e, s, r.recoveryId), i = n === gn.Compressed;
  return o.toHex(i);
}
function I$(e) {
  return { type: je.PublicKey, data: e };
}
function Da(e) {
  return !xt(e.data).startsWith("04");
}
function eu(e) {
  return e.data.slice();
}
function L$(e) {
  const t = B$(e), n = Bc(t.data.slice(0, 32), t.compressed);
  return Ca(xt(n));
}
function C$(e) {
  const t = typeof e == "string" ? e : xt(e), n = wt.fromHex(t).toHex(!0);
  return Ca(n);
}
function T$(e) {
  const t = typeof e == "string" ? e : xt(e), n = wt.fromHex(t).toHex(!1);
  return Ca(n);
}
function Pf(e) {
  const t = e.readUInt8(), n = t === 4 ? S5 : x5;
  return I$(Ln([t, e.readBytes(n)]));
}
function B$(e) {
  const t = d5(e), n = t.length == Db;
  return { data: t, compressed: n };
}
function _$(e, t) {
  const [n, r] = hu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Pc(r, 1) + Mr.fromHex(n).toCompactHex();
  return Xb(o);
}
function M$(e) {
  return L$(e.data);
}
function N$(e, t, n) {
  return typeof e == "string" && (e = Yb(e)), typeof n == "string" && (n = Mg(n)), {
    type: je.Payload,
    payloadType: yt.TokenTransfer,
    recipient: e,
    amount: fr(t, !1),
    memo: n ?? Mg("")
  };
}
function P$(e, t, n, r) {
  return typeof e == "string" && (e = Yh(e)), typeof t == "string" && (t = Ti(t)), typeof n == "string" && (n = Ti(n)), {
    type: je.Payload,
    payloadType: yt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function Bg(e, t, n) {
  return typeof e == "string" && (e = Ti(e)), typeof t == "string" && (t = V$(t)), typeof n == "number" ? {
    type: je.Payload,
    payloadType: yt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: je.Payload,
    payloadType: yt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function H$() {
  return { type: je.Payload, payloadType: yt.PoisonMicroblock };
}
function _g(e, t) {
  if (e.byteLength != pi)
    throw Error(`Coinbase buffer size must be ${pi} bytes`);
  return t != null ? {
    type: je.Payload,
    payloadType: yt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: je.Payload,
    payloadType: yt.Coinbase,
    coinbaseBytes: e
  };
}
function U$(e, t, n) {
  if (e.byteLength != pi)
    throw Error(`Coinbase buffer size must be ${pi} bytes`);
  if (n.byteLength != Tf)
    throw Error(`VRF proof buffer size must be ${Tf} bytes`);
  return {
    type: je.Payload,
    payloadType: yt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === he.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Hf;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Hf || (Hf = {}));
function O$(e, t, n, r, s, o, i) {
  return {
    type: je.Payload,
    payloadType: yt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function r1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case yt.TokenTransfer:
      t.push(En(e.recipient)), t.push(Yo(e.amount, !1, 8)), t.push(Rs(e.memo));
      break;
    case yt.ContractCall:
      t.push(Rs(e.contractAddress)), t.push(Rs(e.contractName)), t.push(Rs(e.functionName));
      const n = new Uint8Array(4);
      Ci(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(En(r));
      });
      break;
    case yt.SmartContract:
      t.push(Rs(e.contractName)), t.push(Rs(e.codeBody));
      break;
    case yt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(Rs(e.contractName)), t.push(Rs(e.codeBody));
      break;
    case yt.PoisonMicroblock:
      break;
    case yt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case yt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(En(e.recipient));
      break;
    case yt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(En(e.recipient ? e1(e.recipient) : Qb())), t.push(e.vrfProof);
      break;
    case yt.TenureChange:
      t.push(un(e.tenureHash)), t.push(un(e.previousTenureHash)), t.push(un(e.burnViewHash)), t.push(un(e.previousTenureEnd)), t.push(Ci(new Uint8Array(4), e.previousTenureBlocks)), t.push(g5(new Uint8Array(1), e.cause)), t.push(un(e.publicKeyHash));
      break;
  }
  return Ln(t);
}
function D$(e) {
  switch (e.readUInt8Enum(yt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case yt.TokenTransfer:
      const n = Vr(e), r = fr(e.readBytes(8), !1), s = o1(e);
      return N$(n, r, s);
    case yt.ContractCall:
      const o = Ta(e), i = zr(e), a = zr(e), c = [], d = e.readUInt32BE();
      for (let A = 0; A < d; A++) {
        const $ = Vr(e);
        c.push($);
      }
      return P$(o, i, a, c);
    case yt.SmartContract:
      const h = zr(e), u = zr(e, 4, 1e5);
      return Bg(h, u);
    case yt.VersionedSmartContract: {
      const A = e.readUInt8Enum(Bf, (G) => {
        throw new Error(`Cannot recognize ClarityVersion: ${G}`);
      }), $ = zr(e), C = zr(e, 4, 1e5);
      return Bg($, C, A);
    }
    case yt.PoisonMicroblock:
      return H$();
    case yt.Coinbase: {
      const A = e.readBytes(pi);
      return _g(A);
    }
    case yt.CoinbaseToAltRecipient: {
      const A = e.readBytes(pi), $ = Vr(e);
      return _g(A, $);
    }
    case yt.NakamotoCoinbase: {
      const A = e.readBytes(pi), $ = Vr(e), C = e.readBytes(Tf);
      return U$(A, $, C);
    }
    case yt.TenureChange:
      const m = xt(e.readBytes(20)), w = xt(e.readBytes(20)), S = xt(e.readBytes(20)), g = xt(e.readBytes(32)), k = e.readUInt32BE(), B = e.readUInt8Enum(Hf, (A) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${A}`);
      }), M = xt(e.readBytes(20));
      return O$(m, w, S, g, k, B, M);
  }
}
class Pu extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class si extends Pu {
  constructor(t) {
    super(t);
  }
}
class _r extends Pu {
  constructor(t) {
    super(t);
  }
}
class tu extends Pu {
  constructor(t) {
    super(t);
  }
}
class ui extends Pu {
  constructor(t) {
    super(t);
  }
}
var ns;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(ns || (ns = {}));
function Uf(e) {
  return Xb(xt(e.readBytes(Mu)));
}
function ua(e, t) {
  return {
    pubKeyEncoding: e,
    type: je.TransactionAuthField,
    contents: t
  };
}
function F$(e) {
  const t = e.readUInt8Enum(ns, (n) => {
    throw new _r(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case ns.PublicKeyCompressed:
      return ua(gn.Compressed, Pf(e));
    case ns.PublicKeyUncompressed:
      return ua(gn.Uncompressed, T$(Pf(e).data));
    case ns.SignatureCompressed:
      return ua(gn.Compressed, Uf(e));
    case ns.SignatureUncompressed:
      return ua(gn.Uncompressed, Uf(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function qh(e) {
  return un(e.data);
}
function j$(e) {
  const t = [];
  switch (e.contents.type) {
    case je.PublicKey:
      t.push(e.pubKeyEncoding === gn.Compressed ? ns.PublicKeyCompressed : ns.PublicKeyUncompressed), t.push(eu(C$(e.contents.data)));
      break;
    case je.MessageSignature:
      t.push(e.pubKeyEncoding === gn.Compressed ? ns.SignatureCompressed : ns.SignatureUncompressed), t.push(qh(e.contents));
      break;
  }
  return Ln(t);
}
function Rs(e) {
  switch (e.type) {
    case je.Address:
      return Hc(e);
    case je.Principal:
      return s1(e);
    case je.LengthPrefixedString:
      return Ba(e);
    case je.MemoString:
      return G$(e);
    case je.AssetInfo:
      return i1(e);
    case je.PostCondition:
      return K$(e);
    case je.PublicKey:
      return eu(e);
    case je.LengthPrefixedList:
      return Jh(e);
    case je.Payload:
      return r1(e);
    case je.TransactionAuthField:
      return j$(e);
    case je.MessageSignature:
      return qh(e);
  }
}
function R$() {
  return {
    type: je.Address,
    version: Ql.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Wh(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Zt.SerializeP2WPKH || t === Zt.SerializeP2WSH || t === Zt.SerializeP2WSHNonSequential) && !r.every(Da))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Zt.SerializeP2PKH:
      return sc(e, l6(r[0].data));
    case Zt.SerializeP2WPKH:
      return sc(e, u6(r[0].data));
    case Zt.SerializeP2SH:
    case Zt.SerializeP2SHNonSequential:
      return sc(e, d6(n, r.map(eu)));
    case Zt.SerializeP2WSH:
    case Zt.SerializeP2WSHNonSequential:
      return sc(e, f6(n, r.map(eu)));
  }
}
function Hc(e) {
  const t = [];
  return t.push(un(Pc(e.version, 1))), t.push(un(e.hash160)), Ln(t);
}
function Ta(e) {
  const t = Bu(xt(e.readBytes(1))), n = xt(e.readBytes(20));
  return { type: je.Address, version: t, hash160: n };
}
function s1(e) {
  const t = [];
  return t.push(e.prefix), t.push(Hc(e.address)), e.prefix === Ac.Contract && t.push(Ba(e.contractName)), Ln(t);
}
function z$(e) {
  const t = e.readUInt8Enum(Ac, (s) => {
    throw new _r(`Unexpected Principal payload type: ${s}`);
  }), n = Ta(e);
  if (t === Ac.Standard)
    return { type: je.Principal, prefix: t, address: n };
  const r = zr(e);
  return {
    type: je.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function Ba(e) {
  const t = [], n = Oa(e.content), r = n.byteLength;
  return t.push(un(Pc(r, e.lengthPrefixBytes))), t.push(n), Ln(t);
}
function zr(e, t, n) {
  t = t || 1;
  const r = Bu(xt(e.readBytes(t))), s = Rh(e.readBytes(r));
  return Ti(s, t, n ?? 128);
}
function V$(e) {
  return Ti(e, 4, 1e5);
}
function Mg(e) {
  if (e && u1(e, Zl))
    throw new Error(`Memo exceeds maximum length of ${Zl} bytes`);
  return { type: je.MemoString, content: e };
}
function G$(e) {
  const t = [], n = Oa(e.content), r = c6(xt(n), Zl * 2);
  return t.push(un(r)), Ln(t);
}
function o1(e) {
  let t = Rh(e.readBytes(Zl));
  return t = t.replace(/\u0000*$/, ""), { type: je.MemoString, content: t };
}
function i1(e) {
  const t = [];
  return t.push(Hc(e.address)), t.push(Ba(e.contractName)), t.push(Ba(e.assetName)), Ln(t);
}
function Of(e) {
  return {
    type: je.AssetInfo,
    address: Ta(e),
    contractName: zr(e),
    assetName: zr(e)
  };
}
function Zh(e, t) {
  return {
    type: je.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function Jh(e) {
  const t = e.values, n = [];
  n.push(un(Pc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(Rs(r));
  return Ln(n);
}
function a1(e, t, n) {
  const r = Bu(xt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case je.Address:
        s.push(Ta(e));
        break;
      case je.LengthPrefixedString:
        s.push(zr(e));
        break;
      case je.MemoString:
        s.push(o1(e));
        break;
      case je.AssetInfo:
        s.push(Of(e));
        break;
      case je.PostCondition:
        s.push(X$(e));
        break;
      case je.PublicKey:
        s.push(Pf(e));
        break;
      case je.TransactionAuthField:
        s.push(F$(e));
        break;
    }
  return Zh(s, n);
}
function K$(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(s1(e.principal)), (e.conditionType === br.Fungible || e.conditionType === br.NonFungible) && t.push(i1(e.assetInfo)), e.conditionType === br.NonFungible && t.push(En(e.assetName)), t.push(e.conditionCode), e.conditionType === br.STX || e.conditionType === br.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new si("The post-condition amount may not be larger than 8 bytes");
    t.push(Yo(e.amount, !1, 8));
  }
  return Ln(t);
}
function X$(e) {
  const t = e.readUInt8Enum(br, (i) => {
    throw new _r(`Could not read ${i} as PostConditionType`);
  }), n = z$(e);
  let r, s, o;
  switch (t) {
    case br.STX:
      return r = e.readUInt8Enum(vc, (a) => {
        throw new _r(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${xt(e.readBytes(8))}`), {
        type: je.PostCondition,
        conditionType: br.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case br.Fungible:
      return s = Of(e), r = e.readUInt8Enum(vc, (a) => {
        throw new _r(`Could not read ${a} as FungibleConditionCode`);
      }), o = BigInt(`0x${xt(e.readBytes(8))}`), {
        type: je.PostCondition,
        conditionType: br.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case br.NonFungible:
      s = Of(e);
      const i = Vr(e);
      return r = e.readUInt8Enum(_f, (a) => {
        throw new _r(`Could not read ${a} as FungibleConditionCode`);
      }), {
        type: je.PostCondition,
        conditionType: br.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Ts(e, t) {
  return Ln([e, t]);
}
function Y$(e) {
  return new Uint8Array([e.type]);
}
function q$(e) {
  return e.type === he.OptionalNone ? new Uint8Array([e.type]) : Ts(e.type, En(e.value));
}
function W$(e) {
  const t = new Uint8Array(4);
  return Ci(t, e.buffer.length, 0), Ts(e.type, _u(t, e.buffer));
}
function Z$(e) {
  const t = jh(s5(e.value, BigInt(b5)), Fb);
  return Ts(e.type, t);
}
function J$(e) {
  const t = jh(e.value, Fb);
  return Ts(e.type, t);
}
function Q$(e) {
  return Ts(e.type, Hc(e.address));
}
function e6(e) {
  return Ts(e.type, _u(Hc(e.address), Ba(e.contractName)));
}
function t6(e) {
  return Ts(e.type, En(e.value));
}
function n6(e) {
  const t = [], n = new Uint8Array(4);
  Ci(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = En(r);
    t.push(s);
  }
  return Ts(e.type, Ln(t));
}
function r6(e) {
  const t = [], n = new Uint8Array(4);
  Ci(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = Ti(s);
    t.push(Ba(o));
    const i = En(e.data[s]);
    t.push(i);
  }
  return Ts(e.type, Ln(t));
}
function c1(e, t) {
  const n = [], r = t == "ascii" ? Ob(e.data) : Oa(e.data), s = new Uint8Array(4);
  return Ci(s, r.length, 0), n.push(s), n.push(r), Ts(e.type, Ln(n));
}
function s6(e) {
  return c1(e, "ascii");
}
function o6(e) {
  return c1(e, "utf8");
}
function En(e) {
  switch (e.type) {
    case he.BoolTrue:
    case he.BoolFalse:
      return Y$(e);
    case he.OptionalNone:
    case he.OptionalSome:
      return q$(e);
    case he.Buffer:
      return W$(e);
    case he.UInt:
      return J$(e);
    case he.Int:
      return Z$(e);
    case he.PrincipalStandard:
      return Q$(e);
    case he.PrincipalContract:
      return e6(e);
    case he.ResponseOk:
    case he.ResponseErr:
      return t6(e);
    case he.List:
      return n6(e);
    case he.Tuple:
      return r6(e);
    case he.StringASCII:
      return s6(e);
    case he.StringUTF8:
      return o6(e);
    default:
      throw new si("Unable to serialize. Invalid Clarity Value.");
  }
}
function i6(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Ng = /* @__PURE__ */ new Map();
function l1(e, t) {
  const n = Ng.get(e);
  if (n !== void 0)
    return n(t);
  const r = i6(e);
  return Ng.set(e, r), l1(e, t);
}
class fc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return y5(this.readBytes(4), 0);
  }
  readUInt8() {
    return p5(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return f5(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = xt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = xt(n);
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
    if (l1(t, r))
      return r;
    throw n(r);
  }
}
function Vr(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new fc(un(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new fc(e) : t = e;
  switch (t.readUInt8Enum(he, (r) => {
    throw new _r(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case he.Int:
      return S$(t.readBytes(16));
    case he.UInt:
      return jn(t.readBytes(16));
    case he.Buffer:
      const r = t.readUInt32BE();
      return Jb(t.readBytes(r));
    case he.BoolTrue:
      return Wb();
    case he.BoolFalse:
      return Zb();
    case he.PrincipalStandard:
      const s = Ta(t);
      return w$(s);
    case he.PrincipalContract:
      const o = Ta(t), i = zr(t);
      return qb(o, i);
    case he.ResponseOk:
      return A$(Vr(t));
    case he.ResponseErr:
      return v$(Vr(t));
    case he.OptionalNone:
      return Qb();
    case he.OptionalSome:
      return e1(Vr(t));
    case he.List:
      const a = t.readUInt32BE(), c = [];
      for (let g = 0; g < a; g++)
        c.push(Vr(t));
      return k$(c);
    case he.Tuple:
      const d = t.readUInt32BE(), h = {};
      for (let g = 0; g < d; g++) {
        const k = zr(t).content;
        if (k === void 0)
          throw new _r('"content" is undefined');
        h[k] = Vr(t);
      }
      return Hr(h);
    case he.StringASCII:
      const u = t.readUInt32BE(), m = c5(t.readBytes(u));
      return Ht(m);
    case he.StringUTF8:
      const w = t.readUInt32BE(), S = Rh(t.readBytes(w));
      return E$(S);
    default:
      throw new _r("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const a6 = (e) => e.length % 2 == 0 ? e : `0${e}`, c6 = (e, t) => e.padEnd(t, "0"), u1 = (e, t) => e ? Oa(e).length > t : !1;
function Df(e) {
  return Cm(e);
}
const kc = (e) => U5(Xh(e)), Qh = (e) => xt(p$(e)), l6 = (e) => xt(kc(e)), u6 = (e) => {
  const t = kc(e), n = _u(new Uint8Array([0]), new Uint8Array([t.length]), t), r = kc(n);
  return xt(r);
}, d6 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Ln(n), s = kc(r);
  return xt(s);
}, f6 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((c) => {
    n.push(c.length), n.push(c);
  }), n.push(80 + t.length), n.push(174);
  const r = Ln(n), s = Xh(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Ln(o), a = kc(i);
  return xt(a);
};
function h6(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function d1(e) {
  const t = En(e);
  return `0x${xt(t)}`;
}
function p6(e) {
  return Vr(e);
}
const pa = (e) => {
  try {
    return Hi.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function ep() {
  return {
    type: je.MessageSignature,
    data: xt(new Uint8Array(Mu))
  };
}
function f1(e, t, n, r) {
  const s = Wh(0, e, 1, [Ca(t)]).hash160, o = Da(Ca(t)) ? gn.Compressed : gn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: fr(n, !1),
    fee: fr(r, !1),
    keyEncoding: o,
    signature: ep()
  };
}
function Ec(e) {
  return "signature" in e;
}
function Pg(e) {
  return e === Zt.SerializeP2SH || e === Zt.SerializeP2WSH;
}
function g6(e) {
  return e === Zt.SerializeP2SHNonSequential || e === Zt.SerializeP2WSHNonSequential;
}
function Hg(e) {
  const t = Df(e);
  return t.nonce = 0, t.fee = 0, Ec(t) ? t.signature = ep() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function y6(e) {
  const t = [
    e.hashMode,
    un(e.signer),
    Yo(e.nonce, !1, 8),
    Yo(e.fee, !1, 8),
    e.keyEncoding,
    qh(e.signature)
  ];
  return Ln(t);
}
function w6(e) {
  const t = [
    e.hashMode,
    un(e.signer),
    Yo(e.nonce, !1, 8),
    Yo(e.fee, !1, 8)
  ], n = Zh(e.fields);
  t.push(Jh(n));
  const r = new Uint8Array(2);
  return h5(r, e.signaturesRequired, 0), t.push(r), Ln(t);
}
function m6(e, t) {
  const n = xt(t.readBytes(20)), r = BigInt(`0x${xt(t.readBytes(8))}`), s = BigInt(`0x${xt(t.readBytes(8))}`), o = t.readUInt8Enum(gn, (a) => {
    throw new _r(`Could not parse ${a} as PubKeyEncoding`);
  });
  if (e === Zt.SerializeP2WPKH && o != gn.Compressed)
    throw new _r("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Uf(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function b6(e, t) {
  const n = xt(t.readBytes(20)), r = BigInt("0x" + xt(t.readBytes(8))), s = BigInt("0x" + xt(t.readBytes(8))), o = a1(t, je.TransactionAuthField).values;
  let i = !1, a = 0;
  for (const d of o)
    switch (d.contents.type) {
      case je.PublicKey:
        Da(d.contents) || (i = !0);
        break;
      case je.MessageSignature:
        if (d.pubKeyEncoding === gn.Uncompressed && (i = !0), a += 1, a === 65536)
          throw new ui("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const c = t.readUInt16BE();
  if (i && (e === Zt.SerializeP2WSH || e === Zt.SerializeP2WSHNonSequential))
    throw new ui("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: c
  };
}
function gd(e) {
  return Ec(e) ? y6(e) : w6(e);
}
function yd(e) {
  const t = e.readUInt8Enum(Zt, (n) => {
    throw new _r(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Zt.SerializeP2PKH || t === Zt.SerializeP2WPKH ? m6(t, e) : b6(t, e);
}
function h1(e, t, n, r) {
  const o = e + xt(new Uint8Array([t])) + xt(Yo(n, !1, 8)) + xt(Yo(r, !1, 8));
  if (un(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return Qh(un(o));
}
function p1(e, t, n) {
  const r = 33 + Mu, s = Da(t) ? gn.Compressed : gn.Uncompressed, o = e + a6(s.toString(16)) + n.data, i = un(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return Qh(i);
}
function x6(e, t, n, r, s) {
  const o = h1(e, t, n, r), i = _$(s, o), a = M$(s), c = p1(o, a, i);
  return {
    nextSig: i,
    nextSigHash: c
  };
}
function g1(e, t, n, r, s, o) {
  const i = h1(e, t, n, r), a = Ca($$(i, o, s)), c = p1(i, a, o);
  return {
    pubKey: a,
    nextSigHash: c
  };
}
function S6() {
  const e = f1(Zt.SerializeP2PKH, "", 0, 0);
  return e.signer = R$().hash160, e.keyEncoding = gn.Compressed, e.signature = ep(), e;
}
function Ug(e, t, n) {
  return Ec(e) ? v6(e, t, n) : A6(e, t, n);
}
function v6(e, t, n) {
  const { pubKey: r, nextSigHash: s } = g1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Wh(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new ui(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function A6(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const c of e.fields)
    switch (c.contents.type) {
      case je.PublicKey:
        Da(c.contents) || (o = !0), r.push(c.contents);
        break;
      case je.MessageSignature:
        c.pubKeyEncoding === gn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = g1(s, n, e.fee, e.nonce, c.pubKeyEncoding, c.contents);
        if (Pg(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new ui("Too many signatures");
        break;
    }
  if (Pg(e.hashMode) && i !== e.signaturesRequired || g6(e.hashMode) && i < e.signaturesRequired)
    throw new ui("Incorrect number of signatures");
  if (o && (e.hashMode === Zt.SerializeP2WSH || e.hashMode === Zt.SerializeP2WSHNonSequential))
    throw new ui("Uncompressed keys are not allowed in this hash mode");
  const a = Wh(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (a !== e.signer)
    throw new ui(`Signer hash does not equal hash of public key(s): ${a} != ${e.signer}`);
  return s;
}
function y1(e) {
  return {
    authType: xn.Standard,
    spendingCondition: e
  };
}
function w1(e, t) {
  return {
    authType: xn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || f1(Zt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Og(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case xn.Standard:
        return y1(Hg(e.spendingCondition));
      case xn.Sponsored:
        return w1(Hg(e.spendingCondition), S6());
      default:
        throw new tu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function k6(e, t) {
  switch (e.authType) {
    case xn.Standard:
      return Ug(e.spendingCondition, t, xn.Standard);
    case xn.Sponsored:
      return Ug(e.spendingCondition, t, xn.Standard);
    default:
      throw new tu("Invalid origin auth type");
  }
}
function E6(e, t) {
  switch (e.authType) {
    case xn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: fr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case xn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: fr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function $6(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: fr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function I6(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: fr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function L6(e, t) {
  const n = {
    ...t,
    nonce: fr(t.nonce, !1),
    fee: fr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function C6(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case xn.Standard:
      t.push(gd(e.spendingCondition));
      break;
    case xn.Sponsored:
      t.push(gd(e.spendingCondition)), t.push(gd(e.sponsorSpendingCondition));
      break;
  }
  return Ln(t);
}
function T6(e) {
  const t = e.readUInt8Enum(xn, (r) => {
    throw new _r(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case xn.Standard:
      return n = yd(e), y1(n);
    case xn.Sponsored:
      n = yd(e);
      const r = yd(e);
      return w1(n, r);
  }
}
class B6 {
  constructor(t, n, r, s, o, i, a) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: fr(r.amount, !1)
    } : this.payload = r, this.chainId = a ?? w5, this.postConditionMode = o ?? La.Deny, this.postConditions = s ?? Zh([]), i)
      this.anchorMode = v5(i);
    else
      switch (r.payloadType) {
        case yt.Coinbase:
        case yt.CoinbaseToAltRecipient:
        case yt.NakamotoCoinbase:
        case yt.PoisonMicroblock:
        case yt.TenureChange:
          this.anchorMode = mr.OnChainOnly;
          break;
        case yt.ContractCall:
        case yt.SmartContract:
        case yt.VersionedSmartContract:
        case yt.TokenTransfer:
          this.anchorMode = mr.Any;
          break;
      }
  }
  signBegin() {
    const t = Df(this);
    return t.auth = Og(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Df(this);
    return t.auth = Og(t.auth), t.txid();
  }
  verifyOrigin() {
    return k6(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, xn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === xn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, xn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !Ec(n)) {
      const r = Da(t);
      n.fields.push(ua(r ? gn.Compressed : gn.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = x6(n, r, t.fee, t.nonce, s);
    return Ec(t) ? t.signature = o : t.fields.push(ua(s.data.byteLength === Db ? gn.Compressed : gn.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return Qh(t);
  }
  setSponsor(t) {
    if (this.auth.authType != xn.Sponsored)
      throw new tu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = L6(this.auth, t);
  }
  setFee(t) {
    this.auth = E6(this.auth, t);
  }
  setNonce(t) {
    this.auth = $6(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != xn.Sponsored)
      throw new tu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = I6(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new si('"version" is undefined');
    if (this.chainId === void 0)
      throw new si('"chainId" is undefined');
    if (this.auth === void 0)
      throw new si('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new si('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new si('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return Ci(n, this.chainId, 0), t.push(n), t.push(C6(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Jh(this.postConditions)), t.push(r1(this.payload)), Ln(t);
  }
}
function da(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new fc(un(e.slice(2))) : t = new fc(un(e)) : e instanceof Uint8Array ? t = new fc(e) : t = e;
  const n = t.readUInt8Enum(Jl, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = T6(t), o = t.readUInt8Enum(mr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(La, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), a = a1(t, je.PostCondition), c = D$(t);
  return new B6(n, s, c, a, i, o, r);
}
const _6 = b$, hc = jn, M6 = Jb;
const N6 = /* @__PURE__ */ new Set([4001, -31001]), P6 = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], H6 = ["result", "data", "payload", "response", "params"], Dg = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], Hu = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), Fi = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, Ks = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, U6 = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), m1 = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => U6(o, r)) === s
  );
}, b1 = (e) => e ? m1(Fi()).some(
  (t) => {
    var n;
    return t.id === e && (Hu(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, x1 = () => {
  if (typeof window > "u")
    return;
  const e = Fi(), t = m1(e).filter(
    (n) => {
      var r;
      return Hu(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = Ks(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of P6) {
    const r = Ks(e, n) ?? (e === window ? void 0 : Ks(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, O6 = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = Fi(), n = Ks(t, e) ?? (t === window ? void 0 : Ks(window, e)) ?? vu(e);
  if (n)
    return n;
  if (Hu(e) || b1(e))
    return x1();
}, gl = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, D6 = ["blockstack-session", "blockstack"], F6 = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of D6) {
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
F6();
const S1 = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Cr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, j6 = (e) => {
  const t = Cr(e);
  if (!t)
    return null;
  const n = S1(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, R6 = (e) => {
  const t = Cr(e);
  if (!t)
    return null;
  const n = S1(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Ff = (e, t = "mainnet") => {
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
      return Ff(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Ff(r, t);
  }
  return t;
}, gi = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, $c = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return pa(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = $c(s, t + 1);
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
    const o = $c(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && pa(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && pa(n.testnet) ? n.testnet.trim() : null;
}, Fg = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, v1 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && N6.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Bi = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Cr(n == null ? void 0 : n.message) ?? Cr(t.message) ?? Cr(t.error) ?? Cr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, _a = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw Bi(t);
    if (t.status === "error")
      throw Bi(t.result ?? t);
  }
  return e;
}, jg = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return _a(r);
  } catch (r) {
    throw Bi(r);
  }
}, A1 = () => x1(), tp = () => {
  if (typeof window > "u")
    return;
  const e = Fi();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = Ks(e, t) ?? (e === window ? void 0 : Ks(window, t));
    if (n)
      return n;
  }
}, Rg = () => {
  if (typeof window > "u")
    return;
  const e = tp();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = Fi();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = Ks(t, n) ?? (t === window ? void 0 : Ks(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Tl = (e) => {
  var r, s;
  const t = vi();
  if (Hu(t) || b1(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = Fi() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === A1();
}, wd = (e) => {
  const t = R6(e);
  if (!t)
    return null;
  try {
    const n = da(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, nu = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = wd(e), r = j6(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Cr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const a of e) {
      const c = nu(a, t + 1);
      if (c)
        return c;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const a of Dg)
    if (wd(s[a])) {
      o = Cr(s[a]);
      break;
    }
  const i = Cr(s.txId) || Cr(s.txid) || Cr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Cr(s.txRaw) ?? void 0
    };
  for (const a of Dg) {
    const c = wd(s[a]);
    if (c)
      return {
        ...s,
        txId: c,
        txid: c,
        txRaw: Cr(s[a]) ?? void 0
      };
  }
  for (const a of H6) {
    const c = s[a], d = nu(c, t + 1);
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
}, md = (e) => {
  const t = nu(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, z6 = (e) => {
  const t = nu(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, V6 = (e) => ({
  ...e,
  fee: gi(e.fee),
  nonce: gi(e.nonce),
  sponsored: e.sponsored === !0
}), zg = (e) => ({
  recipient: e.recipient,
  amount: gi(e.amount) ?? "0",
  memo: e.memo,
  network: Ff(e.network),
  address: e.stxAddress,
  fee: gi(e.fee),
  nonce: gi(e.nonce),
  sponsored: e.sponsored ?? !1
}), k1 = "WALLET_ADDRESS_MISMATCH", G6 = 45e3;
let pc = null;
const jf = (e) => {
  e && (pc = { address: e, at: Date.now() });
}, K6 = () => {
  pc = null;
}, X6 = () => pc && Date.now() - pc.at <= G6 ? pc.address : null, Y6 = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, q6 = async (e) => {
  K6();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = _a(await e.request("wallet_connect")), n = $c(t);
  return jf(n), n;
}, W6 = async (e, t, n, r) => {
  try {
    return _a(await e.request(t, n));
  } catch (s) {
    const o = Bi(s);
    if (!Y6(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await q6(e);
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
        { code: i ? k1 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return _a(await e.request(t, n));
    } catch (a) {
      throw Bi(a);
    }
  }
};
let Vg = 3e4;
const Z6 = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${Vg / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, Vg);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, J6 = async (e, t, n) => {
  const r = (c, d) => {
    if (t && c !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${c} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: k1 }
      );
    return c;
  }, s = X6();
  if (s)
    return gl(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  gl(n, "account-read");
  try {
    const c = _a(
      await Z6(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = $c(c), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (c) {
    if (v1(c))
      throw Bi(c);
    gl(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: c instanceof Error ? c.message : String(c)
    });
  }
  if (o)
    return jf(o), r(o, "wallet_getAccount");
  let i;
  gl(n, "account-reconnect");
  try {
    i = _a(await e.request("wallet_connect"));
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
  return jf(a), r(a, "wallet_connect");
}, Q6 = async (e, t) => {
  if (!Tl(e)) {
    const o = await jg(
      e,
      "stx_transferStx",
      zg(t)
    );
    return md(o);
  }
  const n = tp();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await jg(
      n,
      "stx_transferStx",
      zg(t)
    );
    return md(o);
  }
  const r = A1();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await J6(r, t.stxAddress);
  const s = await W6(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: gi(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: gi(t.fee) } : {}
    },
    t.stxAddress
  );
  return md(s);
}, eI = () => vi(), E1 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = vi(), t = e ? O6(e) : void 0;
  if (t)
    return t;
  const n = Fi() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, Gg = (e, t) => {
  const n = E1(), r = V6({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, z6(s));
    }
  });
  if (!n || typeof n.request != "function")
    return dl(r, t);
  if (Tl(n) && !tp()) {
    const s = Rg();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: vi(),
        route: "legacy-transaction-request"
      }), dl(r, s);
  }
  return void Q6(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Fg(s) && Tl(n)) {
      const a = Rg();
      if (a) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: vi(),
          route: "legacy-transaction-request"
        }), dl(r, a);
        return;
      }
    }
    if (Fg(s) && !Tl(n)) {
      dl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), v1(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, tI = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), Kg = (e) => d1(e).replace(/^0x/, ""), Xg = "This wallet cannot sign messages. Try Xverse or Leather.", Yg = (e) => typeof (e == null ? void 0 : e.request) == "function", qg = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", nI = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, rI = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function sI(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: Kg(t.message),
    domain: Kg(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function oI(e, t) {
  const n = await Z8({
    domain: t.domain,
    message: t.message,
    network: Tu(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? tI()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function bd(e) {
  var s, o;
  const t = eI() || "", n = /xverse/i.test(t);
  let r = E1();
  if (n && !qg(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (qg(r))
    try {
      return await oI(r, e);
    } catch (i) {
      if (n || !Yg(r) || !rI(i)) throw i;
    }
  if (!n && Yg(r))
    try {
      return await sI(r, e);
    } catch (i) {
      throw nI(i) ? new Error(Xg) : i;
    }
  throw new Error(Xg);
}
const Wg = 1000000n, Vs = 1000000n, ru = 50n, $n = 3000n, is = 300n, Za = 3000n, iI = 50000n, aI = 300n, cI = 200n, Uu = 15000n, rr = (e) => e + ru;
function Jr(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / Wg}.${(n % Wg).toString().padStart(6, "0")}`;
}
function Zg(e, t = is) {
  return e <= $n ? 0 : Number((e - $n) / rr(t));
}
function xd(e, t = 0n) {
  const n = Vs - e - t;
  return n > 0n ? n : 0n;
}
function lI(e, t = is) {
  return e > Vs ? "over" : e < $n + rr(t) ? "empty" : e < iI ? "low" : "ok";
}
const uI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", dI = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", fI = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function hI(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || fI.some((i, a) => {
    var c;
    return ((c = t["core-" + (a + 1)]) == null ? void 0 : c.value) !== uI + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const $1 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", Sd = 3, pI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", gI = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", Jg = 1, [Rf, I1] = $1.split("."), Fr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function zf(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function yI(e) {
  return Fr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function Ko(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function L1(e, t = []) {
  const n = await Ko(`/v2/contracts/call-read/${Rf}/${I1}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Rf, arguments: t.map((r) => "0x" + Fr(En(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return ts(Vr(n.result));
}
async function wI() {
  const e = await Ko(`/v2/contracts/source/${Rf}/${I1}?proof=0`);
  if (typeof e.source != "string" || await yI(e.source) !== dI) throw Error("Deployed source does not match the tested helper.");
  if (hI(await L1("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function C1(e) {
  return e.startsWith("SP") && pa(e) && !e.includes(".");
}
async function mI(e) {
  var r;
  if (!C1(e)) throw Error("Invalid mainnet wallet address.");
  const t = await Ko(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await Ko(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function bI(e) {
  const t = await Ko(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function xI(e, t) {
  var s, o;
  const n = await L1("get-owner", [hc(e), hc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !C1(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function SI(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: zf(e), signal: AbortSignal.timeout(15e3) });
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
async function vI(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function AI(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = da(zf(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || la(sc(Ql.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || la(r.contractAddress) + "." + r.contractName.content !== $1 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Fr(En(r.functionArgs[0])) !== Fr(En(hc(e.core))) || Fr(En(r.functionArgs[1])) !== Fr(En(hc(e.song))) || Fr(En(r.functionArgs[2])) !== Fr(En(M6(zf(e.id)))) || e.amount !== "50" || t.postConditionMode !== La.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== vc.Equal || o.principal.prefix !== 2 || la(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || la(r.contractAddress) + "." + r.contractName.content !== pI || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Fr(En(r.functionArgs[0])) !== Fr(En(hc(e.song))) || typeof e.liked != "boolean" || Fr(En(r.functionArgs[1])) !== Fr(En(_6(e.liked))) || e.amount !== "0" || t.postConditionMode !== La.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || ts(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function kI(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Ou(e, ...t) {
  if (!kI(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Qg(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function EI(e, t) {
  Ou(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Vf(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function vd(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function bs(e, t) {
  return e << 32 - t | e >>> t;
}
const $I = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", II = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function T1(e) {
  if (Ou(e), $I)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += II[e[n]];
  return t;
}
function LI(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function B1(e) {
  return typeof e == "string" && (e = LI(e)), Ou(e), e;
}
class CI {
}
function TI(e) {
  const t = (r) => e().update(B1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function BI(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), a = Number(n & o), c = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + c, i, r), e.setUint32(t + d, a, r);
}
function _I(e, t, n) {
  return e & t ^ ~e & n;
}
function MI(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class NI extends CI {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = vd(this.buffer);
  }
  update(t) {
    Qg(this), t = B1(t), Ou(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const a = Math.min(s - this.pos, o - i);
      if (a === s) {
        const c = vd(t);
        for (; s <= o - i; i += s)
          this.process(c, i);
        continue;
      }
      r.set(t.subarray(i, i + a), this.pos), this.pos += a, i += a, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Qg(this), EI(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, Vf(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let u = i; u < s; u++)
      n[u] = 0;
    BI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const a = vd(t), c = this.outputLen;
    if (c % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = c / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let u = 0; u < d; u++)
      a.setUint32(4 * u, h[u], o);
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
const Uo = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), PI = /* @__PURE__ */ Uint32Array.from([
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
class HI extends NI {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Uo[0] | 0, this.B = Uo[1] | 0, this.C = Uo[2] | 0, this.D = Uo[3] | 0, this.E = Uo[4] | 0, this.F = Uo[5] | 0, this.G = Uo[6] | 0, this.H = Uo[7] | 0;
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
      Oo[u] = t.getUint32(n, !1);
    for (let u = 16; u < 64; u++) {
      const m = Oo[u - 15], w = Oo[u - 2], S = bs(m, 7) ^ bs(m, 18) ^ m >>> 3, g = bs(w, 17) ^ bs(w, 19) ^ w >>> 10;
      Oo[u] = g + Oo[u - 7] + S + Oo[u - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: a, F: c, G: d, H: h } = this;
    for (let u = 0; u < 64; u++) {
      const m = bs(a, 6) ^ bs(a, 11) ^ bs(a, 25), w = h + m + _I(a, c, d) + PI[u] + Oo[u] | 0, g = (bs(r, 2) ^ bs(r, 13) ^ bs(r, 22)) + MI(r, s, o) | 0;
      h = d, d = c, c = a, a = i + w | 0, i = o, o = s, s = r, r = w + g | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, a = a + this.E | 0, c = c + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, a, c, d, h);
  }
  roundClean() {
    Vf(Oo);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), Vf(this.buffer);
  }
}
const UI = /* @__PURE__ */ TI(() => new HI()), _1 = UI, OI = "xtrata.xyz/radio/listening-wallet", DI = "Link a temporary listening wallet for pay-per-play; no spending permission", vs = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && pa(e), FI = (e) => ({
  domain: Hr({ name: Ht(OI), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({
    purpose: Ht(DI),
    main: Ht(e.main),
    listening: Ht(e.listening),
    issued: jn(e.issued)
  })
}), M1 = 100000n, jI = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function RI(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !vs(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= M1).sort(jI);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const yl = 50;
function su(e) {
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
async function zI(e, t, n = 4) {
  if (!vs(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${yl}&offset=${i}`, s = su(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - yl);
    for (let i = 0; i < n; i++) {
      const a = o === 0 && s.total <= yl ? s : su(await t(r(o)));
      if (!a || !a.transfers.length) return { ok: !1 };
      const c = RI(a.transfers, e);
      if (c.ok && c.funder) return o > 0 ? { ...c, distinct: Math.max(c.distinct, 2) } : c;
      if (o === 0) return c;
      o = Math.max(0, o - yl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Ds = 50, VI = 6, GI = 20, ey = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function ty(e, t) {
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
async function KI(e, t, n) {
  if (!vs(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = su(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Ds}&offset=0`));
    if (!s || s.total > VI * Ds) return { ok: !1 };
    for (const i of s.transfers) r.set(i.txId + ":" + i.txIndex, i);
    for (let i = Ds; i < s.total; i += Ds) {
      const a = su(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Ds}&offset=${i}`));
      if (!a || !a.transfers.length) return { ok: !1 };
      for (const c of a.transfers) r.set(c.txId + ":" + c.txIndex, c);
    }
    if (r.size !== s.total) return { ok: !1 };
    const o = /* @__PURE__ */ new Map();
    if (n) {
      const i = (d) => `/extended/v1/address/${e}/transactions?limit=${Ds}&offset=${d}`, a = ty(await t(i(0)), e);
      if (!a || a.total > GI * Ds) return { ok: !1 };
      const c = new Set(a.rows);
      for (const d of a.sent) o.set(d.txId, d);
      for (let d = Ds; d < a.total; d += Ds) {
        const h = ty(await t(i(d)), e);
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
function XI(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((u) => u && typeof u.sender == "string" && u.sender !== t && /^\d+$/.test(u.amount) && BigInt(u.amount) > 0n).sort(ey).map((u, m) => {
    const w = BigInt(u.amount);
    return r && u.sender === r.sender ? { sender: u.sender, left: w, kind: "gift", to: r.payer, at: m } : vs(u.sender) && w >= M1 ? { sender: u.sender, left: w, kind: "deposit", to: u.sender, at: m } : { sender: u.sender, left: w, kind: "dust", to: null, at: m };
  }), o = s.reduce((u, m) => u + m.left, 0n), i = [...e.outgoing].filter((u) => u && u.recipient !== t && vs(u.recipient) && u.amount > 0n).sort(ey), a = i.reduce((u, m) => u + m.amount, 0n), c = o - n - a;
  if (c < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (u, m) => {
    let w = m;
    for (const S of u) {
      if (w <= 0n) break;
      const g = S.left < w ? S.left : w;
      S.left -= g, w -= g;
    }
    return w;
  };
  for (const u of i) {
    const m = d(s.filter((w) => w.to === u.recipient), u.amount);
    m > 0n && d(s, m);
  }
  if (d(s, c) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((u, m) => u + m.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const u of s) {
    if (u.left <= 0n) continue;
    const m = `${u.kind}:${u.to ?? ""}`, w = h.get(m);
    w ? (w.amount += u.left, w.newest = Math.max(w.newest, u.at)) : h.set(m, { to: u.to, kind: u.kind, amount: u.left, newest: u.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((u, m) => u.newest - m.newest),
    hasTopUp: s.some((u) => u.kind === "deposit")
  };
}
function YI(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, h) => d.newest - h.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, h) => d + h.amount, 0n), i = [], a = [], c = o > t;
  return n.forEach((d, h) => {
    if (d.amount <= t) {
      a.push(d);
      return;
    }
    const u = h === n.length - 1 && !c;
    i.push({ to: d.to, kind: "deposit", mode: u ? "all" : "amount", send: d.amount - t });
  }), c ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && a.push(r), a.push(...s)), { steps: i, tooSmall: a };
}
function ny(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const wl = 1500n, Bl = [100, 250, 500], qI = (e, t) => BigInt(e) * rr(t), Ja = ["prepared", "signed", "unknown", "pending"], WI = 30 * 6e4, ou = 6e4, ea = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, ZI = 3e3, iu = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", Ad = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function JI(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, a = -1 / 0, c = null, d = null, h = !1, u = !1, m = !1, w = null, S = !1, g = "", k = "", B = 0, M, A = null, $, C = [], G, Y = -1 / 0;
  const J = /* @__PURE__ */ new Set();
  let X = null, b = !1, E = 0, D = null, H = null, Z = !1, K = null, Be = !1, ke = null, Oe = !1, _ = !1, N = !1, ae = !1, Me = !1, Ne = 0, De = null, We = Promise.resolve();
  const ye = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? is.toString()), F = (x) => !!o && !(o.features ?? []).includes(x), te = (x, L) => `xtrata.ppp.v1.${x}:${L}`, Ce = "xtrata.ppp.v1.as-main", pe = () => {
    if (e.main()) return;
    const x = e.store.get(Ce);
    return x && vs(x) ? x : void 0;
  }, de = () => e.main() ?? pe(), we = (x = o == null ? void 0 : o.address) => {
    if (!x) return [];
    try {
      const L = JSON.parse(e.store.get(te("entries", x)) || "[]");
      return Array.isArray(L) ? L : [];
    } catch {
      return [];
    }
  }, Fe = (x) => {
    const L = [x, ...we(x.address).filter((q) => !(q.txid === x.txid && q.kind === x.kind))].slice(0, 200);
    e.store.set(te("entries", x.address), JSON.stringify(L));
  }, _t = (x = o == null ? void 0 : o.address) => !!x && e.store.get(te("on", x)) !== "0", kt = (x) => {
    o != null && o.address && e.store.set(te("on", o.address), x ? "1" : "0");
  }, le = () => we().filter((x) => Ja.includes(x.status)), Je = () => re() ? [...le(), ...we(Q()).filter((x) => Ja.includes(x.status))] : le(), Nt = () => Yt(o == null ? void 0 : o.address), Yt = (x) => {
    if (!x) return null;
    try {
      return JSON.parse(e.store.get(te("deposit", x)) || "null");
    } catch {
      return null;
    }
  }, sn = (x, L = o == null ? void 0 : o.address) => {
    L && e.store.set(te("deposit", L), JSON.stringify(x));
  };
  let Ct = null;
  const P = (x = ou) => {
    const L = e.now();
    Ct = { since: Ct && L < Ct.until ? Ct.since : L, until: Math.max((Ct == null ? void 0 : Ct.until) ?? 0, L + x) };
  }, U = () => !!Ct && e.now() < Ct.until && (i === void 0 || i < $n + rr(ye())), se = () => !!Nt() || U(), Q = () => F("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), re = () => !!(o != null && o.address) && Q() !== o.address, at = () => re() ? c && c.for === Q() ? c.value : void 0 : i, Re = () => F("likeFee") ? cI : aI, ot = (x) => x !== void 0 && x < $n + Re(), Ut = () => le().filter((x) => e.now() - x.created > WI && J.has(x.txid)), et = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!de() || r === de() && !t.allowed), Te = () => et() && !(o != null && o.linked), nn = () => {
    const x = de();
    return !Te() && !!x && !!(o != null && o.linked) && o.linked !== x;
  }, on = (x) => te("return-to", x), vt = (x = o == null ? void 0 : o.address) => {
    if (!x) return;
    const L = e.store.get(on(x));
    return L && vs(L) && L !== x ? L : void 0;
  }, Rn = (x = o == null ? void 0 : o.address) => X && X.for === x ? X.res : null;
  function qn() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const x = vt();
    if (x) return { to: x, kind: "chosen" };
    const L = Rn();
    if (L != null && L.ok && L.funder) return { to: L.funder, kind: "funder" };
  }
  const jt = (x) => te("gift", x);
  function qt() {
    const x = o == null ? void 0 : o.address;
    if (!x) return null;
    if ((K == null ? void 0 : K.for) === x) return K.info;
    try {
      const L = JSON.parse(e.store.get(jt(x)) || "null");
      return L && typeof L.returnTo == "string" && typeof L.treasury == "string" ? L : null;
    } catch {
      return null;
    }
  }
  const Tn = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let Tt = null, rn = null, Bs = !1;
  const Kr = (x) => te("award-claim", x), I = (x) => te("award-send", x), R = (x) => {
    try {
      const L = JSON.parse(e.store.get(I(x)) || "null");
      return L && typeof L.txid == "string" && e.now() - L.at < 2 * 36e5 ? L : null;
    } catch {
      return null;
    }
  }, V = (x) => {
    try {
      const L = JSON.parse(e.store.get(Kr(x)) || "null");
      return L && typeof L.txid == "string" && e.now() - L.at < 2 * 36e5 ? L : null;
    } catch {
      return null;
    }
  };
  async function z(x = !1) {
    var Pe;
    const L = Tn();
    if (!L || !e.awardStatus || Bs) return;
    const q = (Tt == null ? void 0 : Tt.for) === L ? Tt : null, ce = q == null ? void 0 : q.view.state, Ve = ce === "not-a-player" && ((Pe = qt()) == null ? void 0 : Pe.drop) === "players", ee = q ? Ve ? 2e4 : ce === "off" || ce === "not-a-player" ? 30 * 6e4 : V(L) || R(L) ? 2e4 : ce === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(q && !x && e.now() - q.at < ee)) {
      Bs = !0;
      try {
        const Le = await e.awardStatus(L);
        if (Tt = { for: L, view: Le, at: e.now() }, Le.state === "claimed" && e.store.set(Kr(L), ""), Le.state === "claimed" && Le.holds === !1 && e.store.set(I(L), ""), Le.state === "ready" && e.awardName && (rn == null ? void 0 : rn.for) !== L)
          try {
            rn = { for: L, name: await e.awardName(L), at: e.now() };
          } catch {
            rn = { for: L, name: void 0, at: e.now() };
          }
      } catch {
        Tt = { for: L, view: q && q.view.state !== "off" && q.view.state !== "not-a-player" ? { ...q.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        Bs = !1;
      }
    }
  }
  function oe() {
    const x = Tn();
    if (!x || (Tt == null ? void 0 : Tt.for) !== x) return null;
    const L = Tt.view;
    if (L.state === "off" || L.state === "not-a-player") return null;
    const q = L.state === "claimed" ? null : V(x), ce = L.state === "claimed" && L.holds !== !1 ? R(x) : null;
    return { ...L, ...(rn == null ? void 0 : rn.for) === x ? { name: rn.name } : {}, ...q ? { claimTx: q.txid } : {}, ...ce ? { sendTx: ce.txid } : {} };
  }
  async function ue() {
    var Ve;
    const x = o == null ? void 0 : o.address;
    if (!x || !e.giftInfo || !((Ve = t == null ? void 0 : t.gifts) != null && Ve.enabled) || Be) return;
    const L = (K == null ? void 0 : K.for) === x ? K : null, q = L ? L.ok ? L.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (L && e.now() - L.at < q) return;
    Be = !0;
    const ce = qt();
    try {
      const ee = await e.giftInfo(x);
      K = { for: x, info: ee, ok: !0, at: e.now() }, e.store.set(jt(x), JSON.stringify(ee));
    } catch {
      K = { for: x, info: ce, ok: !1, at: e.now() };
    } finally {
      Be = !1;
    }
  }
  const ze = () => we().reduce((x, L) => Ja.includes(L.status) ? x + BigInt(L.amount || "0") + BigInt(L.fee || "0") : x, 0n);
  function _e() {
    if (i === void 0) return 0;
    const x = i - ze() - BigInt(fn.length) * rr(ye());
    return x > 0n ? Zg(x, ye()) : 0;
  }
  const Ze = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Rt = "EMPTY — ADD STX TO PLAY";
  function ct() {
    if (!(t != null && t.here)) return null;
    const x = (L, q) => ({ reason: L, text: q });
    switch (Pt()) {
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
        return se() ? x("arriving", "YOUR PLAYS ARE ARRIVING") : x("out", re() ? Ze : Rt);
      case "ready":
        return !_t() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? x("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : N ? _e() < 1 ? x("out", re() ? Ze : Rt) : null : x("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const Et = () => {
    var x;
    return !!(o != null && o.address) && re() && !!((x = qt()) != null && x.player);
  };
  function $t() {
    return Et() ? { locked: !0, known: !0 } : null;
  }
  const St = 3 * 6e4, vn = () => !!qt() && !!e.history && !(o != null && o.linked);
  async function An() {
    const x = o.address, L = qt(), { balance: q, nonce: ce } = await e.chain.account(x), Ve = await e.history(x, !0);
    if (!Ve.ok) return null;
    const ee = XI({ self: x, balance: q, inbound: Ve.inbound, outgoing: Ve.outgoing, gift: { sender: L.treasury, payer: L.returnTo } });
    if (!ee.ok) return null;
    const Pe = YI(ee.parts, Za);
    return { balance: q, nonce: ce, parts: ee.parts, steps: Pe.steps, tooSmall: Pe.tooSmall.length };
  }
  const dn = () => Oe ? { state: "unavailable" } : !ke || e.now() - ke.at > St || i !== void 0 && i !== ke.balance ? { state: "none" } : ke.plan;
  function Pt() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const x = de();
    if (!Te()) {
      if (!x) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : nn() ? "wrong-wallet" : o.state === "known" ? "locked" : !Te() && o.linked !== x ? "link" : i === void 0 ? "loading" : i > Vs && !o.backedUp ? "over" : i < $n + rr(ye()) ? "fund" : "ready" : "loading";
  }
  const as = () => {
    var x, L, q, ce, Ve;
    return {
      step: Pt(),
      busy: d,
      message: g,
      error: k,
      notice: cs(),
      gate: t,
      main: de(),
      mainConnected: !!e.main(),
      standIn: pe(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: oe(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((ee) => ee === "over" && (o != null && o.backedUp) ? "ok" : ee)(lI(i, ye())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > Vs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : Zg(i, ye()),
      allowance: i === void 0 ? Vs : xd(i, BigInt(((x = Nt()) == null ? void 0 : x.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: _t(),
      entries: we(),
      depositTxid: ((L = Nt()) == null ? void 0 : L.txid) ?? M,
      depositPending: se(),
      arrival: se() ? { since: ((q = Nt()) == null ? void 0 : q.at) ?? (Ct == null ? void 0 : Ct.since) ?? e.now(), graceMs: ou } : null,
      walletOutdated: F("like"),
      canAnother: !!o && !F("another"),
      canForget: !!o && !F("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (K == null ? void 0 : K.for) === o.address && K.ok ? !!K.info : null,
      linkedListening: G && G === de() ? C.map((ee) => ee.listening) : [],
      serverLinked: !!A && $ === `${de()}:${o == null ? void 0 : o.address}`,
      stuck: Ut().length,
      armed: ae,
      queued: fn.length,
      solo: Te(),
      returnTo: (ce = qn()) == null ? void 0 : ce.to,
      returnToKind: (Ve = qn()) == null ? void 0 : Ve.kind,
      funderState: (() => {
        const ee = Rn();
        return ee ? ee.ok ? ee.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const ee = Rn();
        return !!ee && ee.ok && ee.distinct > 1;
      })(),
      walletCannotSolo: Te() && F("standalone"),
      walletCannotMulti: F("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((ee) => ee !== de() && ee !== (o == null ? void 0 : o.linked)),
      creditedTo: Te() && (o != null && o.address) && (D == null ? void 0 : D.for) === o.address && D.main ? D.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(te("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (H == null ? void 0 : H.for) === o.address && H.unused,
      gift: (() => {
        const ee = qt();
        return ee ? { player: ee.player, from: ee.from, source: ee.source, amount: ee.amount, ...ee.drop !== void 0 ? { drop: ee.drop } : {} } : null;
      })(),
      giftPlays: qt() ? _e() : 0,
      playCost: rr(ye()),
      giftStop: ct(),
      albumLock: $t(),
      returnPlan: dn(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: F("slots"),
      likeFunds: (() => {
        var Le;
        const ee = Q();
        if (!ee || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Pe = at();
        return { address: ee, balance: Pe, low: ot(Pe), album: re(), pending: !!Yt(ee), txid: (Le = Yt(ee)) == null ? void 0 : Le.txid, main: de() };
      })()
    };
  }, cs = () => B ? B < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", st = (x, L = "") => {
    g = x, k = L, e.changed();
  };
  async function T(x, L) {
    if (!d) {
      d = x, k = "", e.changed();
      try {
        await L();
      } catch (q) {
        const ce = q instanceof Error ? q.message : String(q);
        k = /Cancelled in the listening wallet/.test(ce) ? "" : ce, k || (g = "Not now. Nothing was signed.", Me = !0);
      } finally {
        d = null, await Sr(!0);
      }
    }
  }
  const Qe = () => !!(t != null && t.enabled) && t.here && (Te() || !!de() && t.allowed), Jt = () => Qe() && !nn(), Zs = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", Ur = () => {
    if (nn()) throw new Error(Zs());
  };
  async function Mn() {
    if (!Qe()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Wn = (x) => {
    const L = de();
    return x.request("listening.status", L ? { main: L } : void 0);
  };
  async function Wo(x = !1) {
    o != null && o.address && (!x && e.now() - a < 3e4 || (i = await e.chain.balance(o.address), a = e.now(), await Js(x)));
  }
  async function Js(x = !1) {
    const L = Q();
    if (!(!re() || !L || (o == null ? void 0 : o.state) !== "unlocked") && !(!x && (c == null ? void 0 : c.for) === L && e.now() - c.at < 3e4))
      try {
        c = { for: L, value: await e.chain.balance(L), at: e.now() };
      } catch {
      }
  }
  async function Qs(x) {
    if ((G !== x || e.now() - Y >= 6e4) && (C = await e.links(x), G = x, Y = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === x) return;
    const L = `${x}:${o.address}`;
    $ === L && A || (A = C.find((q) => q.listening === o.address) ?? null, $ = L);
  }
  async function Xr() {
    const x = o == null ? void 0 : o.address;
    if (!Te() || !x || o != null && o.linked || !e.funder || b || !i || i <= 0n) return;
    const L = Rn(x);
    if (L != null && L.ok && L.funder) return;
    const q = L != null && L.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, E - 1), 30 * 6e4);
    if (!(X && X.for === x && e.now() - X.at < q)) {
      b = !0;
      try {
        X = { for: x, res: await e.funder(x), at: e.now() };
      } catch {
        X = { for: x, res: { ok: !1 }, at: e.now() };
      } finally {
        b = !1;
      }
      E = X.res.ok ? 0 : E + 1;
    }
  }
  async function Fa() {
    const x = o == null ? void 0 : o.address;
    if (!(!Te() || !x || o != null && o.linked || !e.mainOf || Z) && !(D && D.for === x && (D.ok || e.now() - D.at < 6e4))) {
      Z = !0;
      try {
        D = { for: x, main: await e.mainOf(x), ok: !0, at: e.now() };
      } catch {
        D = { for: x, main: null, ok: !1, at: e.now() };
      } finally {
        Z = !1;
      }
    }
  }
  async function ls() {
    const x = o == null ? void 0 : o.address;
    if (!(!x || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (H == null ? void 0 : H.for) === x) && e.store.get(te("created", x)) !== "1")
      try {
        H = { for: x, unused: await e.chain.confirmedNonce(x) === 0n };
      } catch {
      }
  }
  async function _s() {
    var Ve;
    const x = o == null ? void 0 : o.address;
    if (!x) return !1;
    let L, q = !1;
    const ce = /* @__PURE__ */ new Map();
    for (const ee of Je())
      try {
        const Pe = await e.chain.transaction(ee.txid);
        if (!Pe) {
          if (J.add(ee.txid), e.now() - ee.created > 15 * 6e4 && !ce.has(ee.address) && ce.set(ee.address, await e.chain.confirmedNonce(ee.address)), L = ce.get(ee.address), L !== void 0 && L > BigInt(ee.nonce)) {
            Fe({ ...ee, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((ee.status === "unknown" || ee.status === "signed") && ee.raw)
            try {
              await e.chain.broadcast(ee.raw, ee.txid), Fe({ ...ee, status: "pending" });
            } catch (Ge) {
              ea(Ge) && Fe({ ...ee, status: "failed", note: Ge.message, raw: void 0 });
            }
          continue;
        }
        J.delete(ee.txid);
        const Le = String(Pe.tx_status);
        if (Le === "success" && Pe.canonical !== !1 && Pe.is_unanchored === !1) {
          if (Fe({ ...ee, status: "confirmed", confirmedAt: e.now(), actualFee: String(Pe.fee_rate ?? ee.fee), raw: void 0 }), q = !0, ee.kind === "like" && (S = !0, ee.status !== "confirmed" && typeof ee.liked == "boolean"))
            try {
              (Ve = e.likeConfirmed) == null || Ve.call(e, ee.song, ee.liked);
            } catch {
            }
        } else Le.startsWith("abort_") || Le.startsWith("dropped_") ? Fe({ ...ee, status: "failed", note: Le, raw: void 0 }) : ee.status !== "pending" && Fe({ ...ee, status: "pending" });
      } catch {
      }
    for (const ee of re() ? [x, Q()] : [x]) {
      const Pe = Yt(ee);
      if (Pe)
        try {
          const Le = await e.chain.transaction(Pe.txid), Ge = String((Le == null ? void 0 : Le.tx_status) ?? "");
          (Ge === "success" && Le.is_unanchored === !1 || Ge.startsWith("abort_") || Ge.startsWith("dropped_") || !Le && e.now() - Pe.at > 2 * 36e5) && (sn(null, ee), Ge === "success" && P(2e4), a = -1 / 0, c = null, /on its way/i.test(g) && (g = ""));
        } catch {
        }
    }
    return q;
  }
  async function Sr(x = !1) {
    var L;
    try {
      const q = de();
      if ((x || !t || r !== q || e.now() - n > 3e5) && (t = await e.config(q), n = e.now(), r = q), !t.enabled || !t.here || !Te() && (!q || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ae && Ms(), e.changed();
        return;
      }
      await Mn(), o = await Wn(s), nn() && o.state === "unlocked" && (Ps(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Wn(s)), q && t.allowed && await Qs(q), await Wo(x), await Xr(), await Fa(), await ls(), await ue(), await z(), await _s() && await Wo(!0), await Js(), await Qo(), B = 0;
    } catch {
      B++;
    }
    if (Pt() === "locked" ? ji() : ae && Ms(), S) {
      S = !1;
      try {
        (L = e.likesChanged) == null || L.call(e);
      } catch {
      }
    }
    e.changed(), fn.length && !kn && ir();
  }
  async function At(x) {
    const L = o == null ? void 0 : o.root;
    if (!L || o != null && o.slot || !(o != null && o.address) || F("slots")) return;
    const q = Number(e.store.get(te("slot", L)));
    if (!(!Number.isSafeInteger(q) || q < 1))
      try {
        const { balance: ce } = await e.chain.account(o.address);
        if (ce >= $n + rr(ye())) return;
        await x.request("listening.openSlot", { slot: q }), o = await Wn(x), i = void 0, a = -1 / 0;
      } catch {
      }
  }
  async function Zo(x, L) {
    var ee;
    Ur();
    const q = !(o != null && o.address) || _t(o.address), ce = o != null && o.linked ? (ee = e.nameOf) == null ? void 0 : ee.call(e, o.linked) : void 0;
    await x.request("listening.unlock", { mode: "unlock", terms: q ? us() : void 0, anyPasskey: L, ...de() ? { main: de() } : {}, ...ce ? { label: ce } : {} }), o = await Wn(x), q && (_t(o.address) ? await vr() : await x.request("listening.stop")), await At(x), st(q ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const Ve = w;
    w = null, Ve && e.now() - Ve.at < 12e4 && setTimeout(() => void Sr(!0).then(() => Hs(Ve)), 0);
  }
  function ji() {
    ae || d || Me || Ne >= 3 || !s || !(o != null && o.address) || (ae = !0, We = (async () => {
      try {
        await Zo(s, !1), Ne = 0;
      } catch (x) {
        const L = x instanceof Error ? x.message : String(x);
        /Cancelled in the listening wallet/.test(L) ? De || (Me = !0, st("Not now. Nothing was signed.")) : /did not answer/.test(L) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Ne++, k = L);
      } finally {
        ae = !1;
        const x = De;
        De = null, x ? await x() : await Sr(!0);
      }
    })());
  }
  async function Ms(x) {
    ae && (De = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await We), x && await x(), e.changed();
  }
  const us = () => ({
    fee: ye().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: Vs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function vr() {
    if (!(o != null && o.address)) return !1;
    if (N || (N = await e.tabLock(o.address)), !N)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function ds(x, L) {
    const q = o.address, { balance: ce, nonce: Ve } = L ?? await e.chain.account(q);
    i = ce;
    const ee = await s.request("listening.prepareReturn", {
      mode: x.mode,
      balance: ce.toString(),
      nonce: Ve.toString(),
      fee: Za.toString(),
      ...x.amount !== void 0 ? { amount: x.amount.toString() } : {},
      ...x.linked ? {} : { destination: x.to }
    });
    if (ee.recipient !== x.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Pe = x.mode === "amount" ? x.amount : x.mode === "all" ? ce - Za : ce - Vs - Za, Le = da(ee.raw);
    if (ts(Le.payload.recipient).value !== x.to || String(Le.payload.amount) !== ee.amount || Pe !== void 0 && ee.amount !== Pe.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const Ge = {
      id: Ad(),
      address: q,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: ee.recipient,
      amount: ee.amount,
      fee: ee.fee,
      nonce: Ve.toString(),
      created: e.now(),
      status: "signed",
      raw: ee.raw,
      txid: ee.txid
    };
    e.validate(Ge), Fe(Ge);
    try {
      await e.chain.broadcast(ee.raw, ee.txid), Fe({ ...Ge, status: "pending" });
    } catch (mt) {
      throw Fe({ ...Ge, status: "unknown", note: mt.message }), mt;
    }
    return ee;
  }
  const Ns = Uu, eo = Za;
  async function Ri(x, L, q) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (F("slots") || F("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const ce = o.slot ?? 0;
    if (x === L || ![x, L].includes(ce) || ![x, L].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const Ve = o.root ?? o.address, ee = x === 0 ? Ve : o.address, Pe = L === 0 ? Ve : o.address, { balance: Le, nonce: Ge } = await e.chain.account(ee);
    if (Le < q + eo + $n) throw new Error(x === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const mt = await s.request("listening.signMove", { from: x, to: L, amount: q.toString(), fee: eo.toString(), nonce: Ge.toString(), balance: Le.toString() }), v = da(mt.raw);
    if (mt.from !== ee || mt.to !== Pe || mt.amount !== q.toString() || ts(v.payload.recipient).value !== Pe || String(v.payload.amount) !== q.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const O = {
      id: Ad(),
      address: ee,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Pe,
      amount: mt.amount,
      fee: mt.fee,
      nonce: Ge.toString(),
      created: e.now(),
      status: "signed",
      raw: mt.raw,
      txid: mt.txid
    };
    e.validate(O), Fe(O);
    try {
      await e.chain.broadcast(mt.raw, mt.txid), Fe({ ...O, status: "pending" });
    } catch (W) {
      throw Fe({ ...O, status: "unknown", note: W.message }), W;
    }
    return sn({ txid: mt.txid, amount: mt.amount, at: e.now() }, Pe), Pe === Ve && Ve !== o.address ? c = null : a = -1 / 0, mt;
  }
  let Jo = !1;
  const hr = /* @__PURE__ */ new Map(), zn = (x) => te("float", x);
  async function Qo() {
    if (Jo || (o == null ? void 0 : o.state) !== "unlocked" || !re() || F("move") || F("rootLike") || !o.address) return;
    const x = o.address;
    if (e.store.get(zn(x)) === "1") return;
    const L = qt();
    if (!(L != null && L.player) || L.state !== "arrived") return;
    const q = at();
    if (q === void 0 || i === void 0) return;
    if (!ot(q)) {
      e.store.set(zn(x), "1");
      return;
    }
    if (Yt(Q()) || ro() || Je().length || i < Ns * 4n + $n + eo) return;
    const ce = hr.get(x);
    if (!(ce && (ce.n >= 3 || e.now() - ce.at < 5 * 6e4))) {
      Jo = !0, hr.set(x, { n: ((ce == null ? void 0 : ce.n) ?? 0) + 1, at: e.now() });
      try {
        await Ri(o.slot ?? 0, 0, Ns), e.store.set(zn(x), "1");
      } catch (Ve) {
        console.warn("[radio] likes float not sent yet", Ve);
      } finally {
        Jo = !1;
      }
    }
  }
  async function fs(x) {
    if (le().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (F("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const L = await An().catch(() => null);
    if (!L)
      throw ke = null, Oe = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Oe = !1, i = L.balance;
    const q = { balance: L.balance, nonce: L.nonce };
    if (x === "excess") {
      const Le = ny(L.parts) ?? vt();
      if (!Le) throw new Error("Choose where to send the excess first.");
      await ds({ mode: "excess", to: Le, linked: !1 }, q), ke = null, st("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const ce = L.steps;
    if (!ce.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!ke && ke.balance === L.balance && e.now() - ke.at <= St && ke.steps.length === ce.length && ke.steps.every((Le, Ge) => Le.to === ce[Ge].to && Le.mode === ce[Ge].mode && Le.send === ce[Ge].send))) {
      ke = {
        at: e.now(),
        balance: L.balance,
        steps: ce,
        parts: L.parts,
        plan: { state: "ready", steps: ce.map((Le) => ({ to: Le.to, kind: Le.kind, send: Le.send.toString() })), kept: L.tooSmall, excess: ny(L.parts) }
      }, st(ce.length > 1 ? `This goes back in ${ce.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const ee = ce[0], Pe = ee.to ?? vt();
    if (!Pe) throw new Error("Choose where to send the rest first.");
    if (ee.mode === "amount" && F("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await ds({ mode: ee.mode, to: Pe, linked: !1, ...ee.mode === "amount" ? { amount: ee.send } : {} }, q), ke = null, ce.length === 1 ? (kt(!1), st("Returned ✓ Paying is off.")) : st(`Returned ✓ ${ce.length - 1} more ${ce.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function Yr() {
    if (!(o != null && o.unproven)) return;
    const x = await Mn();
    await x.request("listening.prove"), o = await Wn(x);
  }
  const Ar = {
    forceRefresh: () => Sr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (x) => {
      if (!e.main() && !(x !== null && !vs(x))) {
        if (x === pe()) return Sr(!0);
        e.store.set(Ce, x ?? ""), k = "", g = "", i = void 0, a = -1 / 0, c = null, await Sr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => T("Check the listening wallet…", async () => {
      const x = await Mn();
      if (F("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (le().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Ps(), await x.request("listening.forget"), i = void 0, o = await Wn(x), kt(!1), st("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (x) => T("Waiting for your passkey…", async () => {
      const L = await Mn(), q = !!(x != null && x.another) && !e.main() && !F("another");
      q && (o == null ? void 0 : o.state) === "unlocked" && await L.request("listening.lock"), await L.request("listening.unlock", { mode: "create", terms: us(), ...e.main() ? { main: e.main() } : {}, ...x != null && x.quick && !e.main() ? { quick: !0 } : {}, ...q ? { another: !0 } : {} }), o = await Wn(L), o.address && e.store.set(te("created", o.address), "1"), kt(!0), st(Te() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await vr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      to = e.now() + ei;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (x) => {
      x ? P() : Ct = null, e.changed();
    },
    giftSent: (x, L) => {
      !(o != null && o.address) || Nt() || (sn({ txid: x, amount: L.toString(), at: e.now() }), a = -1 / 0, K = null, Tt && (Tt = { ...Tt, at: -1 / 0 }), st("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (x) => {
      if (Ur(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (F("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await Mn()).request("listening.bindSlot", { slot: x, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (x, L, q, ce) => {
      sn({ txid: q, amount: ce.toString(), at: e.now() }, L), K = null, await Ar.openAlbum(x), st("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (x) => T("Opening…", async () => {
      if (Ur(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (F("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || u || m) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === x) return;
      Ps(), await s.request("listening.openSlot", { slot: x }), o = await Wn(s), i = void 0, a = -1 / 0, ke = null, Oe = !1;
      const L = o.root;
      L && x > 0 && e.store.set(te("slot", L), String(x)), st(x === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (x = !1) => {
      const L = () => T("Waiting for your passkey…", async () => Zo(await Mn(), x));
      return ae ? x ? F("cancel") ? (st("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : Ms(async () => {
        (Pt() === "locked" || Pt() === "intro") && await L();
      }) : We : L();
    },
    link: () => T("Sign in your wallet…", async () => {
      Ur();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const L = (await e.links(x)).find((q) => q.listening === o.address);
      if (L)
        await s.request("listening.link", { main: x, issued: L.issued, mainSignature: L.mainSignature });
      else {
        const q = { main: x, listening: o.address, issued: e.now() }, ce = await e.signWithMain(x, FI(q)), Ve = await s.request("listening.link", { main: x, issued: q.issued, mainSignature: ce });
        await e.saveLink({ ...q, mainSignature: ce, listeningSignature: Ve.listeningSignature }), Y = -1 / 0;
      }
      st("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await T("One more passkey check…", Yr), !(o != null && o.unproven)) : !0,
    deposit: () => T("Approve the deposit in your wallet…", async () => {
      Ur(), await Yr();
      const x = e.main();
      if (!x || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (Nt()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (U()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Wo(!0);
      const L = xd(i ?? 0n);
      if (L <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      M = await e.deposit(x, o.address, L), M && sn({ txid: M, amount: L.toString(), at: e.now() }), st("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => T("Approve the top-up in your wallet…", async () => {
      Ur(), await Yr();
      const x = e.main(), L = Q();
      if (!x || !L) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if (Yt(L)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const q = await e.chain.balance(L);
      re() ? c = { for: L, value: q, at: e.now() } : (i = q, a = e.now());
      const ce = xd(q);
      if (ce <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const Ve = await e.deposit(x, L, ce);
      Ve && sn({ txid: Ve, amount: ce.toString(), at: e.now() }, L), st("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (x) => T("Adding plays…", async () => {
      if (Ur(), !re()) throw new Error("Open the album you want to add plays to first.");
      if (!Bl.includes(x)) throw new Error("Choose one of the amounts offered.");
      const L = qI(x, ye());
      if (h || u || m) throw new Error("Still sending a payment. Try again in a moment.");
      if (Je().length || Nt()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await Ri(0, o.slot ?? 0, L), st("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => T("Confirm in the listening wallet…", async () => {
      if (!Jt()) throw new Error("Connect your wallet first.");
      await vr(), await s.request("listening.approveSession", us()), kt(!0), st("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => T("Clearing…", async () => {
      for (const x of Ut())
        await e.chain.transaction(x.txid) || Fe({ ...x, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      st("Cleared ✓");
    }),
    switchOff: () => T("Switching off…", async () => {
      Ps(), await (s == null ? void 0 : s.request("listening.stop")), kt(!1), st("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => T("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const x = await Mn();
      await x.request("listening.backup"), o = await Wn(x), st("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (x, L) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (F("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await Mn()).request("listening.signShelf", { action: x, ...L ? { release: L } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (x, L, q) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (F("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", k = "", e.changed();
      try {
        return await (await Mn()).request("listening.signEdition", { mode: x, content: L, terms: q });
      } finally {
        d = null, e.changed();
      }
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      rn = null, await z(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (x) => T("Confirm in the listening wallet…", async () => {
      var Ge, mt, v, O;
      const L = Tn();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (F("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (V(L)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || u || m || Je().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await vr();
      const q = await e.awardNote(L, x), { balance: ce, nonce: Ve } = await e.chain.account(L);
      if (ce < wl) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Pe = await (await Mn()).request("listening.signAward", {
        cls: q.cls,
        number: q.number,
        plays: q.plays,
        record: q.record,
        signature: q.signature,
        fee: wl.toString(),
        nonce: Ve.toString(),
        balance: ce.toString()
      }), Le = da(Pe.raw);
      if (Pe.hero !== L || Pe.number !== q.number || ((mt = (Ge = Le.payload) == null ? void 0 : Ge.functionName) == null ? void 0 : mt.content) !== "claim" || ((O = (v = Le.payload) == null ? void 0 : v.contractName) == null ? void 0 : O.content) !== gI.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Pe.raw, Pe.txid), e.store.set(Kr(L), JSON.stringify({ txid: Pe.txid, at: e.now() })), a = -1 / 0, Tt && (Tt = { ...Tt, at: -1 / 0 }), st("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (x) => T("Confirm in the listening wallet…", async () => {
      var mt, v, O;
      const L = Tn(), q = oe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if ((q == null ? void 0 : q.state) !== "claimed" || q.inscription === void 0) throw new Error("There is no record to send yet.");
      if (q.holds === !1) throw new Error("This record has already been sent.");
      if (q.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (R(L)) throw new Error("Your record is already on its way.");
      const ce = x.trim();
      if (!vs(ce)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (ce === L) throw new Error("That is your player itself. Enter the address to send it to.");
      if (F("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || u || m || Je().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await vr();
      const { balance: Ve, nonce: ee } = await e.chain.account(L);
      if (Ve < wl) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const Le = await (await Mn()).request("listening.signSendRecord", { inscription: q.inscription, recipient: ce, fee: wl.toString(), nonce: ee.toString(), balance: Ve.toString() }), Ge = da(Le.raw);
      if (Le.from !== L || Le.recipient !== ce || Le.inscription !== q.inscription || ((v = (mt = Ge.payload) == null ? void 0 : mt.functionName) == null ? void 0 : v.content) !== "transfer" || ts((O = Ge.payload.functionArgs) == null ? void 0 : O[2]).value !== ce)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Le.raw, Le.txid), e.store.set(I(L), JSON.stringify({ txid: Le.txid, at: e.now() })), a = -1 / 0, Tt && (Tt = { ...Tt, at: -1 / 0 }), st("Record sent ✓ It arrives in a minute or two.");
    }),
    lock: () => T("Locking…", async () => {
      Ps(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, st("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (x) => {
      const L = String(x ?? "").trim();
      if (!(o != null && o.address)) return st("", "Unlock the listening wallet first.");
      if (!vs(L)) return st("", "Enter a standard mainnet address (it starts with SP).");
      if (L === o.address) return st("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(on(o.address), L), st("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(on(o.address), ""), e.changed();
    },
    returnFunds: (x) => T("Check the return in the listening wallet…", async () => {
      if (!Jt()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (vn()) return fs(x);
      const L = qn();
      if (!L) throw new Error(Te() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (L.kind !== "linked" && F("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (le().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await ds({ mode: x, to: L.to, linked: L.kind === "linked" }), x === "all" && kt(!1), st(x === "all" ? L.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, fn = [], or = 10, ei = 30 * 6e4;
  let kn = !1, to = 0;
  const no = (x) => e.now() < to && (x === "intro" || x === "locked" || x === "link" || x === "fund" && se()), ro = () => h || !!d || u || m, Ps = () => {
    fn.length && (fn.length = 0, e.changed());
  };
  async function Vn(x) {
    if (!fn.some((L) => L.id === x.id) && !we().some((L) => L.id === x.id) && (fn.push({ ...x, at: e.now() }), fn.length > or && fn.shift()), ro() || le().length) {
      const L = fn.length;
      g = `Queued ${L === 1 ? "this song" : L + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await ir();
  }
  async function ir() {
    if (!kn) {
      kn = !0;
      try {
        for (; fn.length; ) {
          for (; fn.length && e.now() - fn[0].at > ei; ) fn.shift();
          if (!fn.length || ro() || await ja(fn[0]) === "wait") return;
          fn.shift();
        }
      } finally {
        kn = !1, e.changed();
      }
    }
  }
  async function ja(x) {
    var L;
    h = !0;
    try {
      await Sr();
      const q = Pt();
      if (q === "loading" || no(q)) return "wait";
      if (q !== "ready" || !_t() || !(o != null && o.session) || o.session.playsLeft < 1 || !N) return "done";
      if (le().length) return "wait";
      _ || (await e.chain.verify(), _ = !0);
      const ce = o.address, { balance: Ve, nonce: ee } = await e.chain.account(ce);
      i = Ve, a = e.now();
      const Pe = await e.chain.owner(Sd, x.song);
      if (Pe === ce || Pe === de()) return "done";
      const Le = await s.request("listening.signPlay", {
        core: Sd,
        song: x.song,
        receipt: x.id,
        fee: ye().toString(),
        nonce: ee.toString(),
        balance: Ve.toString()
      }), Ge = {
        id: x.id,
        address: ce,
        kind: "play",
        core: Sd,
        song: x.song,
        recipient: Pe,
        amount: "50",
        fee: ye().toString(),
        nonce: ee.toString(),
        created: e.now(),
        status: "signed",
        raw: Le.raw,
        txid: Le.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(Ge), Fe(Ge);
      const mt = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`;
      try {
        await e.chain.broadcast(Le.raw, Le.txid), Fe({ ...Ge, status: "pending" }), g = `♪ Paid ${mt}`, k = "";
      } catch (v) {
        Fe({ ...Ge, status: ea(v) ? "failed" : "unknown", note: v.message, ...ea(v) ? { raw: void 0 } : {} }), k = v.message;
      }
      return o = await Wn(s), "done";
    } catch (q) {
      const ce = q instanceof Error ? q.message : "payment unavailable";
      return (L = qt()) != null && L.player ? (g = "Payment is taking a moment: " + ce, "wait") : (g = "This song played free: " + ce, "done");
    } finally {
      h = !1, e.changed();
    }
  }
  function zi(x) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Pt()) || F("like") ? !1 : (Hs(x), !0);
  }
  async function Hs(x) {
    const L = x.title ? `“${x.title}”` : `song #${x.song}`, q = ($e) => {
      var yn;
      k = $e, g = "";
      try {
        (yn = e.likeFailed) == null || yn.call(e, x.song);
      } catch {
      }
      e.changed();
    }, ce = re(), Ve = Pt(), ee = de(), Pe = ce && (Ve === "fund" || Ve === "over") ? "ready" : Ve, Le = Te() ? Q() : ee;
    if (Pe === "locked") {
      w = { ...x, at: e.now() }, st(`Unlock to like ${L}. It sends straight after.`);
      return;
    }
    if (Pe === "wrong-wallet") return q(Zs());
    if (Pe === "link") return q("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (Te() && F("standalone")) return q("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Pe === "fund") return q("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Pe === "over") return q("Return the excess first: the listening wallet holds more than 1 STX.");
    if (ce) {
      await Js(!0);
      const $e = at();
      if (ot($e))
        return e.changed(), q(iu);
    }
    if (Pe !== "ready" || !Le) return q("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return q("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!N) return q("Pay-per-play is running in another tab. Like from that tab.");
    const Ge = we(Q()).find(($e) => $e.kind === "like" && $e.song === x.song);
    if (Ge && Ja.includes(Ge.status))
      return q(`Your last like for ${L} is still on its way. It can change again once it confirms.`);
    if (u) return q("One like at a time: your last one is still being sent.");
    if ((Ge == null ? void 0 : Ge.status) === "confirmed" && e.now() - (Ge.confirmedAt ?? 0) < ZI)
      return q(`Your like for ${L} has only just confirmed. Try again in a moment.`);
    let mt;
    m = !0;
    try {
      mt = e.likeState ? (await e.likeState(Le, x.song)).by : x.likedBy ?? [];
    } catch {
      mt = x.likedBy;
    } finally {
      m = !1;
    }
    if (!mt) return q(`Could not check ${L} right now. Try the heart again.`);
    const v = Q(), W = ((Ge == null ? void 0 : Ge.status) === "confirmed" && typeof Ge.liked == "boolean" && e.now() - (Ge.confirmedAt ?? Ge.created) < 5 * 6e4 ? Ge.liked : void 0) ?? mt.includes(v);
    if (!W && mt.some(($e) => $e !== v)) return q(Te() ? `${L} was liked from another wallet of yours. Unlike it there.` : `${L} was liked from your main wallet${mt.includes(ee) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await so({ song: x.song, liked: !W, title: x.title, artist: x.artist });
  }
  async function so(x) {
    var ce, Ve, ee;
    if (u) {
      st("Still sending your last like. Try again in a moment.");
      return;
    }
    u = !0;
    const L = x.title ? `“${x.title}”${x.artist ? ` by ${x.artist}` : ""}` : `song #${x.song}`, q = e.wait ?? ((Pe) => new Promise((Le) => setTimeout(Le, Pe)));
    try {
      st(`${x.liked ? "Liking" : "Unliking"} ${L}…`);
      const Pe = e.now() + 12e4;
      for (; h || (re() ? we(Q()).some((W) => Ja.includes(W.status)) : le().length); ) {
        if (e.now() > Pe) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await q(5e3), await Sr(!0);
      }
      if (!re() && Pt() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const Le = Q(), { balance: Ge, nonce: mt } = await e.chain.account(Le);
      if (re() ? c = { for: Le, value: Ge, at: e.now() } : (i = Ge, a = e.now()), ot(Ge)) throw new Error(iu);
      const v = await s.request("listening.signLike", {
        song: x.song,
        liked: x.liked,
        fee: Re().toString(),
        nonce: mt.toString(),
        balance: Ge.toString()
      }), O = {
        id: Ad(),
        address: Le,
        kind: "like",
        core: 0,
        song: x.song,
        liked: x.liked,
        recipient: "",
        amount: "0",
        fee: Re().toString(),
        nonce: mt.toString(),
        created: e.now(),
        status: "signed",
        raw: v.raw,
        txid: v.txid,
        ...x.title ? { title: String(x.title).slice(0, 120) } : {},
        ...x.artist ? { artist: String(x.artist).slice(0, 120) } : {}
      };
      e.validate(O), Fe(O);
      try {
        await e.chain.broadcast(v.raw, v.txid), Fe({ ...O, status: "pending" }), g = `${x.liked ? "♥ Liked" : "Unliked"} ${L}`, k = "";
        try {
          (ce = e.likeSent) == null || ce.call(e, x.song, x.liked);
        } catch {
        }
      } catch (W) {
        if (Fe({ ...O, status: ea(W) ? "failed" : "unknown", note: W.message, ...ea(W) ? { raw: void 0 } : {} }), k = W.message, ea(W)) try {
          (Ve = e.likeFailed) == null || Ve.call(e, x.song);
        } catch {
        }
      }
      o = await Wn(s);
    } catch (Pe) {
      k = "Like not sent: " + (Pe instanceof Error ? Pe.message : "the listening wallet is unavailable");
      try {
        (ee = e.likeFailed) == null || ee.call(e, x.song);
      } catch {
      }
    } finally {
      u = !1, e.changed(), ir();
    }
  }
  return { snapshot: as, refresh: Sr, onListened: Vn, heart: zi, toggleLike: Hs, ...Ar };
}
const N1 = ["Connect", "Passkey", "Link & fund", "Listen"], P1 = ["Passkey", "Add 1 STX", "Listen"], Gf = (e) => e ? P1 : N1;
function QI(e) {
  if (e.solo) return eL(e);
  const t = N1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function eL(e) {
  const t = P1.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function tL(e, t) {
  return !t || t.at >= Gf(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const nL = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function rL(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !nL(r.id)));
}
const sL = {}, oL = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, iL = (e) => {
  const t = sL;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, aL = (e) => `/hiro/${e}`, cL = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, lL = (e) => {
  const t = iL(e);
  if (t)
    return [cL(t)];
  const n = oL[e];
  return typeof window < "u" ? [`${window.location.origin}${aL(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, uL = {}, ry = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, dL = "xtrata.log.enabled", fL = "xtrata.log.level", hL = "xtrata.log.tags", pL = "xtrata.log.dedupe", ml = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, gL = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, yL = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, wL = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, mL = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, bL = () => {
  const e = uL ?? {}, t = ml(dL) ?? e.VITE_LOG_ENABLED, n = ml(fL) ?? e.VITE_LOG_LEVEL, r = ml(hL) ?? e.VITE_LOG_TAGS, s = ml(pL) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: gL(t),
    level: yL(n) ?? "warn",
    tags: mL(r),
    dedupe: wL(s)
  };
}, xL = (e, t, n) => !e.enabled || ry[n] < ry[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), SL = (e, t, n, r) => {
  const s = bL();
  if (!xL(s, t, e) || AL(s.dedupe))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, vL = /* @__PURE__ */ new Set();
let sy = null;
const AL = (e, t, n, r, s) => (sy !== e && (vL.clear(), sy = e), !1), kL = (e, t, n) => SL("debug", e, t, n), EL = {}, $L = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, IL = (e) => {
  const t = EL, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : $L[e];
}, LL = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, CL = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return LL.test(n) ? n : null;
}, TL = (e) => e.replace(/\/+$/, ""), BL = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), oy = (e) => {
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
}, ta = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, _L = (e) => {
  var c, d;
  let t;
  try {
    t = ts(p6(e));
  } catch {
    return null;
  }
  const n = ta(t);
  if (!n || n.success === !1)
    return null;
  const r = ta(n.value), s = ta(r == null ? void 0 : r.value), o = ta(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = oy((c = ta(o.name)) == null ? void 0 : c.value), a = oy((d = ta(o.namespace)) == null ? void 0 : d.value);
  return !i || !a ? null : CL(`${i}.${a}`);
}, ML = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${TL(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [d1(Yb(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : _L(o.result);
}, NL = async (e) => {
  const t = e.address.trim();
  if (!pa(t))
    return null;
  const n = IL(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of lL(e.network))
    try {
      return await ML({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return kL("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: BL(r)
  }), null;
};
function PL(e, t, n = {}) {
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
const iy = Object.freeze({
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
}), ay = Object.freeze({ 139: "melophonic" });
function cy(e, t = "") {
  const n = String(e);
  return Object.hasOwn(iy, n) ? iy[n] : Object.hasOwn(ay, n) ? ay[n] : t;
}
const ly = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function uy(e, t = "") {
  return Object.hasOwn(ly, String(e)) ? ly[String(e)] : t;
}
const H1 = 10000n, np = 1000000n, au = 3000n, HL = (e, t) => `${e}#gift=${t}`, UL = 100, Qa = (e, t = is) => e <= $n ? 0 : Number((e - $n) / rr(t)), dy = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), rp = "xtrata.xyz/radio/gifts", oc = UL, OL = "Create a prefunded Xtrata radio gift batch", DL = (e) => ({
  domain: Hr({ name: Ht(rp), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({
    purpose: Ht(OL),
    creator: Ht(e.creator),
    count: jn(e.count),
    amount: jn(BigInt(e.amount)),
    label: Ht(e.label),
    issued: jn(e.issued),
    ...e.player ? { player: Ht(e.player) } : {}
  })
}), U1 = (e, t, n = is) => $n + BigInt(e) * rr(n) + (t ? Uu : 0n), FL = (e, t = is) => Number((np - $n - (e ? Uu : 0n)) / rr(t)), O1 = (e, t) => BigInt(e) * (t + au);
function jL(e, t, n, r = is) {
  const s = n ? Uu : 0n, o = t > $n + s ? t - $n - s : 0n, i = Number(o / rr(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * ru,
    fees: BigInt(i) * r,
    reserve: $n,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: au,
    perCopy: t + au,
    total: O1(e, t)
  };
}
const RL = (e) => e >= H1 && e <= np, zL = 90, fy = [30, 90], VL = "Extend my prefunded Xtrata radio gift batches; no spending permission", GL = (e) => ({
  domain: Hr({ name: Ht(rp), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({ purpose: Ht(VL), creator: Ht(e.creator), batch: Ht(e.batch), days: jn(e.days), issued: jn(e.issued) })
}), hy = 40, KL = "Create an Xtrata radio gift player", _l = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), XL = /^[^\u0000-\u001f\u007f<>]+$/u;
function py(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && XL.test(e) : !n;
}
function D1(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!py(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!py(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > hy) throw new Error(`A player holds 1 to ${hy} songs.`);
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
const F1 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return T1(_1(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, YL = (e) => ({
  domain: Hr({ name: Ht(rp), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({
    purpose: Ht(KL),
    admin: Ht(e.admin),
    player: Ht(e.hash),
    issued: jn(e.issued)
  })
}), Gr = (e) => e.tracks.filter((t) => !t.hidden), qL = (e) => e.tracks.find((t) => t.hidden) ?? null, kd = [300, 500, 1e3], gc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], bl = (e) => typeof e == "string" && gc.some((t) => t.id === e), di = (e) => gc.find((t) => t.id === e), WL = (e) => gc.find((t) => e >= t.min) ?? gc[gc.length - 1];
function ZL(e, t = is) {
  return WL(e <= $n ? 0 : Number((e - $n) / rr(t)));
}
const j1 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], JL = "1000 Players";
function sp(e = oc) {
  const t = [];
  for (const n of j1) {
    const r = U1(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${JL} ${String(i).padStart(2, "0")}`, amount: r, deposit: O1(o, r) });
    }
  }
  return t;
}
const op = (e = sp()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: j1.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), QL = 23 * 36e5, gy = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function eC(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < QL ? "unpaid" : "todo";
}
function tC(e, t, n) {
  var a;
  const r = t.filter((c) => c.label === e.label && c.player === null && c.count === e.count && c.amount === e.amount.toString() && c.codes.length === e.count).map((c) => ({ b: c, state: eC(c, n) })).filter((c) => c.state !== "todo").sort((c, d) => gy(d.state) - gy(c.state) || d.b.at - c.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (a = s.b.view) == null ? void 0 : a.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function yy(e, t, n = sp()) {
  var d;
  const r = n.map((h) => tC(h, e, t)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], a = op(n).players;
  o && new Set(i).size !== a && s.push(`The links do not add up: ${new Set(i).size} different links for ${a} players.`);
  const c = o && new Set(i).size === a;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: c, codes: c ? i : [], problems: s };
}
function nC(e, t = sp()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = op(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var u;
    const h = (u = n.tiers) == null ? void 0 : u.find((m) => m.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${di(d.id).name}`).join(", "), a = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), c = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && a.length === 0;
  return c ? { ok: c, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: c, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${a.length ? `, and ${a.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const wy = 1800, Ed = /* @__PURE__ */ new Map();
async function R1(e) {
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
function rC(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const a = Ed.get(e), c = !!a && a.until > Date.now();
    o.textContent = c ? a.label : t, o.classList.toggle("is-done", c && a.ok), o.classList.toggle("is-failed", c && !a.ok);
  })(), o.onclick = async () => {
    const a = await n();
    if (a) {
      Ed.set(e, { ...a, until: Date.now() + wy });
      for (const c of document.querySelectorAll("button[data-feedback]"))
        c.dataset.feedback === e && (c.textContent = a.label, c.classList.remove("is-done", "is-failed", "is-pop"), c.offsetWidth, c.classList.add(a.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        Ed.delete(e), s();
      }, wy + 50);
    }
  }, o;
}
const Tr = (e, t, n, r, s) => rC(e, t, async () => await R1(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function ip() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const ti = "xtrata.radio.gift.incoming.v1", my = (e) => "xtrata.radio.gift.mine.v1:" + e, by = (e) => "xtrata.radio.gift.batches.v1:" + e, be = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, wn = (e, t, n = "") => {
  const r = be("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, ec = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, wr = (e) => Jr(e).replace(/\.?0+$/, "");
function sC(e) {
  let t = null;
  const n = (I) => [5e3, 1e4, 2e4, 3e4][I] ?? 6e4, r = (() => {
    try {
      const I = new URL(location.href), R = new URLSearchParams(I.hash.slice(1)).get("gift") ?? I.searchParams.get("gift");
      return R !== null && (I.searchParams.delete("gift"), history.replaceState(null, "", I.pathname + (I.search || ""))), dy(R) ? R : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const I = JSON.parse(e.store.get(ti) || "null");
      return dy(I == null ? void 0 : I.code) ? I.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(ti, JSON.stringify({ code: o, at: e.now() }));
    let I = 0;
    const R = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (V) => {
      const z = await V.json().catch(() => ({}));
      if (V.status === 404) {
        e.store.set(ti, null), t = { ...t, error: (z == null ? void 0 : z.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!V.ok) throw new Error("busy");
      const oe = z;
      t = { ...t, view: oe, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(oe.status) && e.store.set(ti, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void R(), n(I++)));
    });
    R();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, a = () => {
    const I = t == null ? void 0 : t.view;
    return !(I != null && I.player) || !i() ? null : { player: I.player, from: u(I), plays: Qa(BigInt(I.amount)) };
  }, c = () => {
    const I = t == null ? void 0 : t.view;
    return !I || I.player || !i() ? null : { plays: Qa(BigInt(I.amount)), from: I.from ? e.who(I.from) : null };
  }, d = () => {
    const I = t == null ? void 0 : t.code;
    if (!I) return [];
    const R = `${location.origin}${location.pathname}#gift=${I}`;
    return [Tr("gift-pass-on", "Copy the link to pass on", () => R, "primary", e.changed)];
  }, h = () => {
    t = null, e.store.set(ti, null), e.changed();
  }, u = (I) => I.from ? e.who(I.from) : I.label ? `Xtrata Radio · ${I.label}` : "Xtrata Radio";
  let m = {};
  const w = (I) => {
    if (m.box) return m.box;
    const R = be("div", "", "ppp-gift-check");
    m.box = R;
    const V = () => {
      const z = window.turnstile;
      !z || m.rendered || (m.rendered = !0, z.render(R, { sitekey: I, callback: (oe) => {
        m.token = oe, e.changed();
      }, "expired-callback": () => {
        m.token = void 0;
      } }));
    };
    if (window.turnstile) V();
    else {
      const z = document.createElement("script");
      z.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", z.async = !0, z.onload = V, document.head.append(z);
    }
    return R;
  }, S = (I) => {
    queueMicrotask(() => void I());
  };
  let g;
  async function k(I) {
    var z, oe, ue, ze, _e, Ze, Rt, ct, Et;
    if (!t || t.claiming || !I.listening) return;
    const R = !!((z = t.view) != null && z.player);
    if (R && !I.root) return;
    t.claiming = !0, t.error = void 0, (oe = e.claiming) == null || oe.call(e, !0), e.changed();
    const V = async ($t) => {
      const St = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: m.token, ...$t })
      });
      return { res: St, r: await St.json().catch(() => ({})) };
    };
    try {
      let $t = 0, St = I.listening, vn;
      if (R) {
        const Pt = Number((ue = await e.json("/radio/gift/slots?root=" + encodeURIComponent(I.root))) == null ? void 0 : ue.next);
        if (!Number.isSafeInteger(Pt) || Pt < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        $t = Pt;
        for (let as = 0; ; as++) {
          const cs = await e.album.bind($t);
          if (St = cs.address, vn = await V({ wallet: St, binding: cs }), vn.res.status === 409 && /just taken/.test(((ze = vn.r) == null ? void 0 : ze.error) || "") && as < 5) {
            $t += 1;
            continue;
          }
          break;
        }
      } else vn = await V({ wallet: St });
      const { res: An, r: dn } = vn;
      if (An.status === 503 && /sending another gift/.test((dn == null ? void 0 : dn.error) || "")) {
        t.waiting = !0, (_e = e.claiming) == null || _e.call(e, !0), clearTimeout(g), g = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!An.ok) {
        const Pt = String((dn == null ? void 0 : dn.error) || "");
        if (An.status === 404 || An.status === 410 || An.status === 409 && /already had a gift|brand-new|already have this album/.test(Pt))
          throw e.store.set(ti, null), new Error(Pt || "This gift cannot be opened.");
        if (An.status === 429 || An.status === 403 || An.status === 400 && !/wallet number/i.test(Pt)) throw new Error(Pt || `Could not open the gift (${An.status}).`);
        const cs = /topping up/.test(Pt) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(Pt) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(Pt) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(cs), { retry: !0, slow: /topping up|not paid for yet/.test(Pt) });
      }
      t.done = !0, e.store.set(ti, null), R ? await e.album.arrived($t, St, dn.txid, BigInt(dn.amount)) : e.giftSent(dn.txid, BigInt(dn.amount));
    } catch ($t) {
      const St = $t, vn = St.name === "TypeError" || St.name === "AbortError" || St.name === "TimeoutError" || /wallet number/i.test(St.message);
      if (St.retry || vn) {
        const An = t.tries ?? 0;
        t.tries = An + 1, t.retry = { text: St.retry ? St.message : "Still sending your gift… the network is slow, trying again." }, (Ze = e.claiming) == null || Ze.call(e, !0), clearTimeout(g), g = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, St.slow ? 6e4 : n(An));
      } else
        t.error = St.message, (Rt = e.claiming) == null || Rt.call(e, !1);
      m.token = void 0;
      try {
        (Et = (ct = window.turnstile) == null ? void 0 : ct.reset) == null || Et.call(ct, m.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let B = null;
  function M(I) {
    if (!I.listening || !I.depositPending || I.step !== "fund")
      return B = null, [];
    if (!B || B.wallet !== I.listening || e.now() - B.at > 3e4) {
      const V = I.listening;
      B = { ...(B == null ? void 0 : B.wallet) === V ? B : {}, wallet: V, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(V)).then((z) => {
        var oe, ue;
        (B == null ? void 0 : B.wallet) === V && (B.state = (oe = z == null ? void 0 : z.gift) == null ? void 0 : oe.state, B.problem = ((ue = z == null ? void 0 : z.gift) == null ? void 0 : ue.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(B.state === "sending" && B.problem)) return [];
    const R = be("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return R.title = `Network reply: ${B.problem}`, [R];
  }
  function A(I, R, V = !1) {
    var Ze, Rt;
    const z = R.player, oe = BigInt(R.amount), ue = V ? [] : [be("p", `🎁 ${u(R)} sent you “${z.title}”${z.subtitle ? ` by ${z.subtitle}` : ""}: ${Gr(z).length} ${Gr(z).length === 1 ? "song" : "songs"} and ${Qa(oe).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!I.root && ["fund", "ready", "over", "link"].includes(I.step))) {
      if (V) return ue;
      if (ue.push(be("p", I.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : I.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), I.step === "intro") {
        const ct = document.createElement("details");
        ct.className = "ppp-how";
        const Et = document.createElement("summary");
        Et.textContent = "How does this work?", ct.append(Et, be("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), ue.push(ct);
      }
      return ue;
    }
    if (I.walletCannotAlbums)
      return ue.push(be("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), ue;
    const _e = (Rt = (Ze = I.gate) == null ? void 0 : Ze.gifts) == null ? void 0 : Rt.turnstileSiteKey;
    return _e && !m.token ? ue.push(be("p", "One quick check and it is yours:", "ppp-mute"), w(_e)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => k(I)), ue.push(...$(I, "Sending your album…")), ue;
  }
  function $(I, R) {
    const V = [];
    return t.claiming || t.waiting ? V.push(be("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : R, "ppp-cyan")) : t.retry && V.push(be("p", t.retry.text, "ppp-warn"), wn("Try now", () => {
      clearTimeout(g), t.retry = void 0, k(I);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? V.push(be("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")) : t.error && V.push(be("p", t.error, "ppp-bad"), wn("Try again", () => {
      t.error = void 0, k(I);
    })), V;
  }
  const C = (I) => {
    var R;
    return !!t && !t.done && !t.error && i() && !!I.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !I.linked && !I.creditedTo && (I.createdHere || I.brandNew || !!((R = t.view) != null && R.player)) && (I.balance ?? 0n) === 0n && !I.entries.length);
  };
  function G(I, R = {}) {
    var St, vn, An, dn;
    const V = M(I);
    if (!t || ["off", "elsewhere"].includes(I.step)) return V;
    const z = t.view;
    if (t.error && !z) return [be("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!z) return [be("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return V;
    if (z.status === "claimed" || z.status === "claiming") return [be("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(z.status)) return [be("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (z.status === "pending-deposit") return [be("p", `🎁 ${u(z)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (z.player) return [...A(I, z, !!R.bare), ...V];
    const oe = !!I.listening && (!(I.createdHere || I.brandNew) || !!I.linked || !!I.creditedTo || (I.balance ?? 0n) > 0n || I.entries.length > 0), ue = oe ? ((St = e.claimNew) == null ? void 0 : St.call(e, I)) ?? null : null, ze = ue ? ((vn = e.replaceOld) == null ? void 0 : vn.call(e, I)) ?? null : null;
    if (ue && ze)
      return [
        be("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        wn("Replace my old player", ze, "primary"),
        wn("Keep both players", ue, "quiet"),
        wn("Not now", h, "quiet")
      ];
    if (ue)
      return [
        be("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        wn("Claim it as a new player", ue, "primary"),
        wn("Not now", h, "quiet")
      ];
    if (oe)
      return [be("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")];
    const _e = BigInt(z.amount), Ze = Qa(_e).toLocaleString(), Rt = be(
      "p",
      `🎁 ${u(z)} sent you ${wr(_e)} STX of on-chain music: about ${Ze} paid plays.`,
      "ppp-gift"
    ), ct = R.bare ? [] : [Rt], Et = !!I.listening && (I.createdHere || I.brandNew) && !I.linked && !I.creditedTo && I.step === "fund" && (I.balance ?? 1n) === 0n && !I.depositPending && !I.entries.length, $t = (dn = (An = I.gate) == null ? void 0 : An.gifts) == null ? void 0 : dn.turnstileSiteKey;
    return Et ? ($t && !m.token ? ct.push(be("p", "One quick check and it is yours:", "ppp-mute"), w($t)) : !t.claiming && !t.error && !t.waiting && !t.retry && S(() => k(I)), ct.push(...$(I, "Sending your gift…"))) : I.step === "intro" ? R.bare || ct.push(be("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : I.listening && I.linked ? ct.push(be("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")) : I.listening && (I.balance ?? 0n) > 0n && ct.push(be("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), wn("Forget this gift link here", h, "quiet")), ct;
  }
  async function Y(I, R, V) {
    var z;
    try {
      const oe = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(I));
      if ((z = oe == null ? void 0 : oe.gift) != null && z.returnTo) return { ok: !0, funder: oe.gift.returnTo, txId: oe.gift.txid ?? void 0, amount: oe.gift.amount, distinct: 1 };
    } catch {
      if (V) return { ok: !1 };
    }
    return R();
  }
  const J = be("div", "", "ppp-gift-fold");
  let X = 250000n, b = "", E = "";
  const D = (I) => {
    try {
      const R = JSON.parse(e.store.get(my(I)) || "[]");
      return Array.isArray(R) ? R : [];
    } catch {
      return [];
    }
  }, H = (I, R) => e.store.set(my(I), JSON.stringify(R.slice(0, 50)));
  async function Z(I) {
    const R = D(I);
    for (const V of R)
      if (!(V.view && ["claimed", "refunded", "expired"].includes(V.view.status)))
        try {
          V.view = !V.view || V.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: V.id, ...V.txid ? { txid: V.txid } : {} }) }) : await e.json("/radio/gift?id=" + V.id), V.error = void 0;
        } catch (z) {
          V.error = z.message;
        }
    H(I, R), e.changed();
  }
  async function K(I) {
    if (b) return;
    b = "Starting your gift…", E = "", e.changed();
    let R = null;
    try {
      R = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: I, amount: X.toString() }) });
      const V = D(I);
      V.unshift({ id: R.id, code: R.code, amount: X.toString(), at: e.now() }), H(I, V), b = "Approve the gift in your wallet…", e.changed();
      const z = await e.pay(I, R.depositTo, BigInt(R.deposit), R.memo), oe = D(I), ue = oe.find((ze) => ze.id === R.id);
      ue && (ue.txid = z, ue.view = { status: "pending-deposit", amount: X.toString(), source: "friend", from: I, label: "", expires: 0 }), H(I, oe), E = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", Z(I);
    } catch (V) {
      E = V.message || "Not sent.";
    } finally {
      b = "", e.changed();
    }
  }
  const Be = (I) => "xtrata.radio.gift.players.v1:" + I, ke = (I) => {
    try {
      const R = JSON.parse(e.store.get(Be(I)) || "[]");
      return Array.isArray(R) ? R.filter((V) => V && /^[0-9a-f]{16}$/.test(V.id)) : [];
    } catch {
      return [];
    }
  };
  async function Oe(I, R) {
    var V;
    if (!b) {
      b = "Checking the player…", E = "", e.changed();
      try {
        const z = R.tracks.split(/[\s,]+/).filter(Boolean).map((ct) => Number(ct.replace(/^#/, ""))), oe = (R.explicit ?? "").split(/[\s,]+/).map((ct) => ct.replace(/^#/, "")).filter(Boolean).map(Number), ue = D1({ title: R.title.trim(), subtitle: R.subtitle.trim(), tracks: z, cover: (V = R.cover) != null && V.trim() ? Number(R.cover.trim().replace(/^#/, "")) : null, ...oe.length ? { explicit: oe } : {} });
        b = "Sign in your wallet…", e.changed();
        const ze = { admin: I, hash: F1(ue), issued: e.now() }, _e = await e.sign(I, YL(ze));
        b = "Making the player…", e.changed();
        const Ze = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: ue, request: ze, signature: _e }) }), Rt = ke(I).filter((ct) => ct.id !== Ze.id);
        Rt.unshift({ id: Ze.id, title: Ze.title, tracks: Ze.tracks }), e.store.set(Be(I), JSON.stringify(Rt.slice(0, 30))), E = `${Ze.existing ? "That player already exists" : "Player made"} ✓ “${Ze.title}” · ${Ze.tracks} songs. Pick it below for a batch.`;
      } catch (z) {
        E = z.message || "Not made.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const _ = (I, R) => HL(I || location.origin + "/radio.html", R), N = (I) => {
    try {
      const R = JSON.parse(e.store.get(by(I)) || "[]");
      return Array.isArray(R) ? R.filter((V) => V && /^[0-9a-f]{16}$/.test(V.id) && Array.isArray(V.codes)) : [];
    } catch {
      return [];
    }
  }, ae = (I, R) => e.store.set(by(I), JSON.stringify([...R.filter((V) => V.codes.length), ...R.filter((V) => !V.codes.length)].slice(0, 80))), Me = (I) => !!I.view && I.view.status === "live" && I.view.copies.waiting + I.view.copies.claiming + I.view.copies.refunding === 0, Ne = (I, R) => e.json(I, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(R) });
  let De = 0;
  async function We(I) {
    const R = N(I);
    for (const z of R)
      if (!Me(z))
        try {
          z.view = !z.view || z.view.status === "pending-deposit" ? await Ne("/radio/gift/batch/confirm", { id: z.id, ...z.txid ? { txid: z.txid } : {} }) : await e.json("/radio/gift/batch?id=" + z.id), z.error = void 0;
        } catch (oe) {
          z.error = oe.message;
        }
    try {
      const z = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(I));
      for (const oe of (z == null ? void 0 : z.batches) ?? []) {
        const ue = R.find((ze) => ze.id === oe.id);
        if (ue) {
          ue.error || (ue.view = oe);
          continue;
        }
        R.push({ id: oe.id, codes: [], count: oe.count, amount: oe.amount, label: oe.label, player: oe.player, depositTo: "", deposit: oe.deposit, memo: oe.memo, at: 0, view: oe });
      }
    } catch {
    }
    const V = /* @__PURE__ */ new Map();
    for (const z of N(I)) (!V.has(z.id) || z.codes.length > V.get(z.id).codes.length) && V.set(z.id, z);
    for (const z of R) {
      const oe = V.get(z.id);
      oe ? V.set(z.id, { ...oe, view: z.view ?? oe.view, error: z.error, txid: oe.txid ?? z.txid, codes: oe.codes.length >= z.codes.length ? oe.codes : z.codes, depositTo: oe.depositTo || z.depositTo }) : V.set(z.id, z);
    }
    ae(I, [...V.values()]), e.changed();
  }
  async function ye(I, R) {
    const V = N(I).find((z) => z.id === R);
    if (!(!V || !V.depositTo || b)) {
      b = "Approve the payment in your wallet…", E = "", e.changed();
      try {
        const z = await e.pay(I, V.depositTo, BigInt(V.deposit), V.memo), oe = N(I), ue = oe.find((ze) => ze.id === R);
        ue && (ue.txid = z), ae(I, oe), E = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", b = "", We(I);
      } catch (z) {
        E = `${/cancel/i.test(z.message) ? "Payment cancelled." : z.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        b = "", e.changed();
      }
    }
  }
  async function F(I, R, V, z) {
    if (b) return;
    if (!R.ok) {
      E = R.reason, e.changed();
      return;
    }
    b = "Sign in your wallet…", E = "", e.changed();
    let oe = null;
    try {
      const ue = { creator: I, count: R.count, amount: R.amount.toString(), label: V, issued: e.now(), ...z ? { player: z } : {} }, ze = await e.sign(I, DL(ue));
      b = "Making your links…", e.changed(), oe = await Ne("/radio/gift/batch", { request: ue, signature: ze });
      const _e = N(I);
      _e.unshift({ id: oe.id, codes: oe.codes, count: R.count, amount: oe.amount, label: V, player: z ?? null, depositTo: oe.depositTo, deposit: oe.deposit, memo: oe.memo, at: e.now() }), ae(I, _e);
    } catch (ue) {
      E = ue.message || "Not made.", b = "", e.changed();
      return;
    }
    b = "", e.changed(), await ye(I, oe.id);
  }
  async function te(I, R, V) {
    if (!b) {
      b = "Sign in your wallet (nothing is spent)…", E = "", e.changed();
      try {
        const z = { creator: I, batch: R, days: V, issued: e.now() }, oe = await e.sign(I, GL(z));
        b = "Extending…", e.changed();
        const ue = await Ne("/radio/gift/batch/extend", { request: z, signature: oe }), ze = N(I);
        for (const _e of (ue == null ? void 0 : ue.batches) ?? []) {
          const Ze = ze.find((Rt) => Rt.id === _e.id);
          Ze && (Ze.view = _e, Ze.error = void 0);
        }
        ae(I, ze), E = ue != null && ue.extended ? `Extended ✓ ${ue.extended === 1 ? "That batch has" : `${ue.extended} batches have`} ${V} more days.` : "There was nothing live to extend.";
      } catch (z) {
        E = /cancel/i.test(z.message || "") ? "Cancelled. Nothing changed." : z.message || "Not extended.";
      } finally {
        b = "", e.changed();
      }
    }
  }
  const Ce = (I) => Math.max(0, Math.ceil((I - e.now()) / 864e5));
  function pe(I, R) {
    const V = R.filter((ue) => {
      var ze;
      return ((ze = ue.view) == null ? void 0 : ze.status) === "live" && ue.view.copies.waiting > 0;
    });
    if (!V.length) return null;
    const z = Math.min(...V.map((ue) => ue.view.expires)), oe = be("p", "", "ppp-batch-extend");
    oe.append(be("span", `${V.length} live ${V.length === 1 ? "batch" : "batches"} · the first runs out in ${Ce(z)} days. Extend ${V.length === 1 ? "it" : "them all"}: `));
    for (const ue of fy) {
      const ze = wn(`+${ue} days`, () => void te(I, "all", ue), "tiny");
      ze.disabled = !!b, oe.append(ze);
    }
    return oe;
  }
  const de = () => we(!!re.value, at.value, Re.value);
  function we(I, R, V) {
    const z = R === "max" ? FL(I) : Number(R), oe = U1(z, I), ue = Number(V);
    return !Number.isInteger(ue) || ue < 1 || ue > oc ? { ok: !1, reason: `Make 1 to ${oc} copies at a time.`, album: I, plays: z, amount: oe, count: ue } : RL(oe) ? { ok: !0, reason: "", album: I, plays: z, amount: oe, count: ue, bill: jL(ue, oe, I) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: I, plays: z, amount: oe, count: ue };
  }
  const Fe = () => {
    var I;
    return ((I = e.batchDays) == null ? void 0 : I.call(e)) ?? zL;
  }, _t = (I = de()) => {
    if (!I.ok) return I.reason;
    const R = I.bill;
    return `Each copy: ${I.plays.toLocaleString()} paid plays (${wr(R.holders)} to song holders, ${wr(R.fees)} network fees)${I.album ? `, ${wr(R.float)} for the album’s likes` : ""}, ${wr(R.reserve)} kept so a listener can return what is left, + ${wr(R.sendFee)} to send it = ${wr(R.perCopy)} STX. ${I.count} copies = ${wr(R.total)} STX, paid now in one payment. Copies nobody claims within ${Fe()} days come back to you, and you can extend that at any time.`;
  }, kt = (I, R) => R.codes.map((V) => _(I, V)), le = be("input");
  le.type = "range", le.min = String(H1), le.max = String(np), le.step = "10000", le.value = String(X), le.setAttribute("aria-label", "Gift amount");
  const Je = be("p", "", "ppp-gift-amount"), Nt = wn("", () => {
    const I = e.main();
    I && K(I);
  }, "primary"), Yt = () => {
    Je.textContent = sn(), Nt.textContent = `Gift ${wr(X)} STX`;
  };
  le.oninput = () => {
    X = BigInt(le.value), Yt();
  };
  const sn = () => `${wr(X)} STX · about ${Qa(X).toLocaleString()} paid plays · you pay ${wr(X + au)} STX with the network fee`;
  Yt();
  const Ct = be("input");
  Ct.maxLength = 60, Ct.placeholder = "Title, e.g. Proof of Sound", Ct.setAttribute("aria-label", "Player title");
  const P = be("input");
  P.maxLength = 80, P.placeholder = "Artist (optional)", P.setAttribute("aria-label", "Player subtitle");
  const U = be("textarea");
  U.rows = 3, U.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", U.setAttribute("aria-label", "Songs");
  const se = be("input");
  se.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", se.setAttribute("aria-label", "Explicit songs");
  const Q = be("input");
  Q.inputMode = "numeric", Q.placeholder = "Cover inscription number (optional), shown when the album loads", Q.setAttribute("aria-label", "Cover inscription");
  const re = be("select");
  re.setAttribute("aria-label", "Batch album");
  const at = be("select");
  at.setAttribute("aria-label", "Plays per copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...kd])].sort((R, V) => R - V)) at.append(ec(`${I.toLocaleString()} plays`, String(I)));
  at.append(ec("Max (1 STX)", "max")), at.value = String(kd[0]);
  const Re = be("input");
  Re.type = "number", Re.min = "1", Re.max = String(oc), Re.value = "10", Re.setAttribute("aria-label", "Copies");
  const ot = be("input");
  ot.maxLength = 40, ot.placeholder = "Label, e.g. Opera launch", ot.setAttribute("aria-label", "Batch label");
  const Ut = be("p", "", "ppp-mute"), et = () => {
    Ut.textContent = _t();
  };
  for (const I of [re, at, Re])
    I.oninput = et, I.onchange = et;
  et();
  let Te = null, nn = 0;
  async function on() {
    nn = e.now();
    try {
      Te = nC(await e.json("/radio/giveaway/players"));
    } catch {
      Te = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const vt = (I, R) => {
    var z;
    if (((z = yy(N(I), e.now()).next) == null ? void 0 : z.n) !== R.n) {
      E = "That batch is already made. Check again.", e.changed();
      return;
    }
    F(I, we(!1, String(R.plays), String(R.count)), R.label);
  };
  function Rn(I) {
    var ze;
    const R = yy(N(I), e.now()), V = op(), z = be("div", "", "ppp-drop");
    z.append(
      be("p", `The ${V.players.toLocaleString("en-GB")} players (admin) · ${R.done} of ${V.batches} batches live`, "ppp-cyan"),
      be("p", `${V.tiers.map((_e) => `${_e.count} ${di(_e.id).name}`).join(", ")}. ${V.batches} batches, ${wr(V.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const oe = be("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const _e of R.steps) {
      const Ze = be("li"), Rt = _e.state === "live" ? "✓" : _e.state === "touched" ? "!" : _e.state === "todo" ? "○" : "…";
      if (Ze.append(be("span", `${Rt} ${_e.step.n}. ${di(_e.step.tier).name} · ${_e.step.count} × ${_e.step.plays.toLocaleString("en-GB")} plays · ${wr(_e.step.deposit)} STX`, "t"), be("span", _e.detail, _e.state === "live" ? "ppp-ok" : _e.state === "touched" ? "ppp-warn" : "ppp-mute")), _e.state === "todo" && ((ze = R.next) == null ? void 0 : ze.n) === _e.step.n) {
        const ct = wn("Sign and pay", () => vt(I, _e.step), "tiny");
        ct.disabled = !!b, Ze.append(ct);
      }
      if (_e.state === "unpaid" && _e.batch) {
        const ct = wn("Pay now", () => void ye(I, _e.batch.id), "tiny");
        ct.disabled = !!b, Ze.append(ct);
      }
      oe.append(Ze);
    }
    z.append(oe);
    for (const _e of R.problems) z.append(be("p", _e, "ppp-warn"));
    R.ready ? z.append(
      be("p", `All ${V.batches} batches are live: ${R.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Tr("drop-copy", `Copy the ${R.codes.length.toLocaleString("en-GB")} links`, () => R.codes.join(`
`), "tiny", e.changed)
    ) : z.append(be("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - nn > 6e4 && on(), Te && z.append(be("p", Te.text, Te.ok ? "ppp-ok" : "ppp-mute"));
    const ue = wn("Check again", () => {
      De = e.now(), We(I), on();
    }, "tiny");
    return ue.disabled = !!b, z.append(ue), z;
  }
  function qn(I, R, V) {
    const z = R.view, oe = z == null ? void 0 : z.copies, ue = R.error ? R.error : !z || z.status === "pending-deposit" ? R.txid ? "payment confirming…" : "waiting for your payment" : `${oe.claimed} of ${z.count} claimed${oe.refunding + oe.refunded ? ` · ${oe.refunded} refunded${oe.refunding ? `, ${oe.refunding} on their way` : ""}` : ""}`, ze = be("li");
    if (ze.append(be("span", `${R.label || "Batch"} · ${R.count} × ${wr(BigInt(R.amount))} STX`, "t"), be("span", ue, "ppp-mute")), !R.txid && R.depositTo && (!z || z.status === "pending-deposit") && ze.append(wn("Pay now", () => void ye(I, R.id), "tiny")), (z == null ? void 0 : z.status) === "live" && oe.waiting > 0) {
      ze.append(be("span", `${Ce(z.expires)} days left`, "ppp-mute"));
      for (const _e of fy) {
        const Ze = wn(`+${_e}`, () => void te(I, R.id, _e), "tiny");
        Ze.title = `Extend this batch by ${_e} days (a signature, no payment)`, Ze.setAttribute("aria-label", `Extend ${R.label || "this batch"} by ${_e} days`), Ze.disabled = !!b, ze.append(Ze);
      }
    }
    if (R.codes.length && (z == null ? void 0 : z.status) === "live") {
      const _e = kt(V, R);
      ze.append(
        Tr("batch-copy:" + R.id, "Copy all links", () => _e.join(`
`), "tiny", e.changed),
        Tr("batch-csv:" + R.id, "Copy as CSV", () => ["copy,link", ..._e.map((Ze, Rt) => `${Rt + 1},${Ze}`)].join(`
`), "tiny", e.changed)
      );
    } else R.codes.length || ze.append(be("span", "links were made on another device", "ppp-mute"));
    return ze;
  }
  const jt = be("select");
  jt.setAttribute("aria-label", "Plays in each copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...kd])].sort((R, V) => R - V)) jt.append(ec(`${I.toLocaleString()} plays`, String(I)));
  jt.value = "50";
  const qt = be("input");
  qt.type = "number", qt.min = "1", qt.max = String(oc), qt.value = "10", qt.setAttribute("aria-label", "How many copies");
  const Tn = be("input");
  Tn.maxLength = 40, Tn.placeholder = "A note recipients see, e.g. Launch week (optional)", Tn.setAttribute("aria-label", "Note for recipients");
  const Tt = be("p", "", "ppp-mute");
  function rn(I, R, V) {
    const z = () => we(!0, jt.value, qt.value), oe = () => {
      Tt.textContent = _t(z());
    };
    for (const Et of [jt, qt])
      Et.oninput = oe, Et.onchange = oe;
    oe();
    const ue = () => (Tn.value.trim() || R.title).replace(/[^ -~]/g, "").slice(0, 40), ze = wn("Sign, pay and make links", () => {
      F(I, z(), ue(), R.id);
    }, "primary");
    ze.disabled = !!b;
    const _e = (Et, $t) => {
      const St = be("label", Et);
      return St.append($t), St;
    }, Ze = [
      be("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      _e("Plays in each ", jt),
      _e("Copies ", qt),
      Tn,
      Tt,
      ze
    ];
    e.now() - De > 3e4 && (De = e.now(), We(I));
    const Rt = N(I).filter((Et) => Et.player === R.id);
    if (Rt.length) {
      const Et = be("ul", "", "ppp-gift-list");
      for (const $t of Rt.slice(0, 10)) Et.append(qn(I, $t, V));
      Ze.push(Et);
    }
    const ct = pe(I, N(I));
    return ct && Ze.push(ct), b && Ze.push(be("p", b, "ppp-cyan")), E && Ze.push(be("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), Ze;
  }
  function Bs(I) {
    var oe, ue;
    const R = (oe = I.gate) == null ? void 0 : oe.gifts;
    if (!(R != null && R.enabled) || !R.admin || ["off", "elsewhere", "unsupported"].includes(I.step)) return null;
    const V = e.main(), z = [be("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!V)
      z.push(be("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), wn("Connect Stacks wallet", ip, "primary"));
    else if (R.admin) {
      const ze = be("div", "", "ppp-gift-admin"), _e = ($t, St) => {
        const vn = be("label", $t);
        return vn.append(St), vn;
      }, Ze = ke(V);
      ze.append(
        be("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Ct,
        P,
        U,
        Q,
        se,
        wn("Sign and make player", () => void Oe(V, { title: Ct.value, subtitle: P.value, tracks: U.value, cover: Q.value, explicit: se.value }))
      );
      const Rt = wn("Sign, pay and make links", () => {
        F(V, de(), ot.value.trim(), re.value || void 0);
      });
      Rt.disabled = !!b;
      const ct = re.value;
      re.replaceChildren(ec("No album (starter copies)", ""), ...Ze.map(($t) => ec(`${$t.title} · ${$t.tracks} songs`, $t.id))), Ze.some(($t) => $t.id === ct) && (re.value = ct), et(), ze.append(
        be("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${Fe()} days unless you extend`, "ppp-cyan"),
        _e("Album ", re),
        _e("Plays each ", at),
        _e("Copies ", Re),
        ot,
        Ut,
        Rt
      ), e.now() - De > 3e4 && (De = e.now(), We(V));
      const Et = N(V);
      if (Et.length) {
        const $t = be("ul", "", "ppp-gift-list");
        for (const vn of Et.slice(0, 20)) $t.append(qn(V, vn, ((ue = I.gate) == null ? void 0 : ue.radioUrl) ?? null));
        ze.append($t);
        const St = pe(V, Et);
        St && ze.append(St);
      }
      ze.append(Rn(V)), z.push(ze);
    }
    return b && z.push(be("p", b, "ppp-cyan")), E && z.push(be("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), J.replaceChildren(...z), J;
  }
  return { banner: G, funder: Y, renderFold: Bs, copies: rn, liveGift: i, incomingAlbum: a, incomingStarter: c, setAside: h, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: C };
}
const oC = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function iC(e) {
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
const aC = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function cC(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = aC(o);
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
function lC(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Kf = /* @__PURE__ */ new Set(), Ic = (e) => (Kf.add(e), () => {
  Kf.delete(e);
}), cu = () => {
  for (const e of [...Kf])
    try {
      e();
    } catch {
    }
}, xy = "xtrata:al-thumb:v1:", ap = "-", tc = 96, uC = 24 * 1024 * 1024, Fn = /* @__PURE__ */ new Map(), Sy = /* @__PURE__ */ new Set(), Xf = [];
let $d = !1, Id;
const Lc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(xy + e);
    window.localStorage.setItem(xy + e, t);
  } catch {
  }
  return null;
};
function cp(e) {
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
          r.width = r.height = tc, s.fillStyle = "#143a40", s.fillRect(0, 0, tc, tc), s.drawImage(o, (o.naturalWidth - a) / 2, (o.naturalHeight - a) / 2, a, a, 0, 0, tc, tc), t(r.toDataURL("image/jpeg", 0.82));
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
async function dC(e) {
  var c, d, h, u, m;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((c = t.body) == null ? void 0 : c.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((h = t.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (w) => {
    let S = 0;
    for (; ; ) {
      const g = r.slice(S).search(/<img\b/i);
      if (g < 0)
        return r = w ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const k = S + g, B = r.indexOf(">", k);
      if (B < 0)
        return r = r.slice(k), null;
      const M = r.slice(k, B + 1), A = M.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (A) return A[1].replace(/&amp;/g, "&");
      const $ = M.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if ($) return "/inscription/" + $[1];
      S = B + 1;
    }
  }, i = (m = (u = t.body) == null ? void 0 : u.getReader) == null ? void 0 : m.call(u);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const a = new TextDecoder();
  for (; ; ) {
    const { done: w, value: S } = await i.read();
    if (w) break;
    s += S.byteLength, r += a.decode(S, { stream: !0 });
    const g = o(!1);
    if (g)
      return await i.cancel(), g;
    if (s > uC)
      return await i.cancel(), null;
  }
  return r += a.decode(), o(!0) ?? "";
}
async function fC() {
  if (!$d) {
    $d = !0;
    try {
      for (; Xf.length; ) {
        const e = Xf.shift();
        if (!Fn.has(e))
          try {
            const t = await dC(e);
            if (t === null) continue;
            if (!t) {
              Fn.set(e, ""), Lc(e, ap), cu();
              continue;
            }
            const n = await cp(t);
            Fn.set(e, n), n.startsWith("data:image/jpeg") && Lc(e, n), cu();
          } catch {
          }
      }
    } finally {
      $d = !1;
    }
  }
}
function fi(e, t) {
  if (t && !Fn.get(e) ? (Fn.set(e, t), cp(t).then((r) => {
    r !== t && (Fn.set(e, r), r.startsWith("data:image/jpeg") && Lc(e, r), cu());
  })) : t === "" && !Fn.has(e) && Fn.set(e, ""), Fn.has(e)) return Fn.get(e);
  const n = Lc(e);
  if (n != null) {
    const r = n === ap ? "" : n;
    return Fn.set(e, r), r;
  }
  return Sy.has(e) || (Sy.add(e), Xf.push(e), Id || (Id = setTimeout(() => {
    Id = void 0, fC();
  }, 1200))), "";
}
function vy(e) {
  if (Fn.has(e)) return Fn.get(e);
  const t = Lc(e);
  if (t == null) return null;
  const n = t === ap ? "" : t;
  return Fn.set(e, n), n;
}
const Ld = /* @__PURE__ */ new Map(), Cd = /* @__PURE__ */ new Set();
function ic(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : Ld.has(e) ? Ld.get(e) : (Cd.has(e) || (Cd.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    Ld.set(e, t), cu();
  }).catch(() => {
    Cd.delete(e);
  })), "");
}
const na = 12, hC = 5e3, tr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, ra = (e, t, n = "") => {
  const r = tr("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function pC(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, a = "", c = "recent", d = !1, h = na;
  const u = tr("div", "", "ppp-shelf-box");
  Ic(() => e.changed());
  const m = (H) => "xtrata.radio.shelf.pins.v1:" + H, w = (H) => "xtrata.radio.shelf.recent.v1:" + H, S = (H, Z) => {
    try {
      return JSON.parse(e.store.get(H) || "null") ?? Z;
    } catch {
      return Z;
    }
  }, g = (H) => new Set(S(m(H), []).filter((Z) => Number.isSafeInteger(Z))), k = (H) => {
    const Z = S(w(H), {}), K = {};
    for (const [Be, ke] of Object.entries(Z)) Number.isSafeInteger(Number(Be)) && typeof ke == "number" && (K[Number(Be)] = ke);
    return K;
  };
  async function B(H) {
    if (!s) {
      s = !0, o = !1;
      try {
        const Z = [];
        let K = 0, Be = 0;
        for (let ke = 0; ke < hC / 100 + 1; ke++) {
          const Oe = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(H)}&after=${K}&limit=100`);
          if (Z.push(...iC(Oe == null ? void 0 : Oe.shelf)), Be = Number(Oe == null ? void 0 : Oe.total) || Z.length, !(Oe != null && Oe.next) || !Number.isSafeInteger(Oe.next)) break;
          K = Oe.next;
        }
        H === t && (n = Z, r = Be, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const M = () => {
    i = -1 / 0;
  }, A = tr("input");
  A.type = "search", A.placeholder = "Search title, artist or #", A.setAttribute("aria-label", "Search your albums"), A.oninput = () => {
    a = A.value, h = na, e.changed();
  };
  const $ = tr("select");
  $.setAttribute("aria-label", "Sort albums");
  for (const H of oC) {
    const Z = document.createElement("option");
    Z.value = H.value, Z.textContent = H.label, $.append(Z);
  }
  $.onchange = () => {
    c = $.value, h = na, e.changed();
  };
  const C = ra("", () => {
    d = !d, h = na, e.changed();
  }, "tiny"), G = tr("div", "", "ppp-shelf-tools");
  G.append(A, $, C);
  const Y = tr("div"), J = tr("div");
  function X(H) {
    const Z = H.step === "off" || H.step === "elsewhere" ? void 0 : H.root;
    if (Z !== t && (t = Z, n = [], r = 0, i = -1 / 0, h = na), !Z || H.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && B(Z), !n.length)
      return o ? (J.replaceChildren(tr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), ra("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), u.replaceChildren(J), u) : null;
    const K = g(Z), Be = k(Z), ke = cC(n.filter((_) => {
      var N;
      return !((N = e.archived) != null && N.call(e, _.player.id));
    }), { query: a, sort: c, pinnedOnly: d, pins: K, recents: Be });
    A.value !== a && (A.value = a), $.value = c, C.textContent = d ? "★ Pinned only" : "☆ Pinned only", C.setAttribute("aria-pressed", String(d));
    const Oe = [];
    if (H.slot > 0 && Oe.push(ra("← My player", () => e.open(0), "quiet")), !ke.length) Oe.push(tr("p", "No album matches that.", "ppp-mute"));
    else {
      const _ = tr("ul", "", "ppp-shelf-list");
      for (const N of ke.slice(0, h)) {
        const ae = tr("li", "", N.slot === H.slot ? "now" : ""), Me = K.has(N.slot), Ne = ra(Me ? "★" : "☆", () => {
          const we = new Set(K);
          Me ? we.delete(N.slot) : we.add(N.slot), e.store.set(m(Z), JSON.stringify([...we])), e.changed();
        }, "tiny");
        Ne.setAttribute("aria-label", Me ? `Unpin ${N.player.title}` : `Pin ${N.player.title}`);
        const De = [N.player.subtitle, `${Gr(N.player).length} ${Gr(N.player).length === 1 ? "song" : "songs"}`, N.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), We = N.slot === H.slot, ye = ra(We ? "Playing" : "Select", () => {
          e.store.set(w(Z), JSON.stringify(lC({ ...Be, [N.slot]: e.now() }))), e.open(N.slot);
        }, We ? "tiny ppp-pick" : "tiny primary ppp-pick");
        ye.disabled = We, ye.setAttribute("aria-label", We ? `${N.player.title}, playing now` : `Open ${N.player.title}`);
        const F = Gr(N.player)[0], te = N.player.cover ?? (F == null ? void 0 : F.id), Ce = te ? fi(String(te)) : "", pe = tr("span", "", "ppp-shelf-art");
        if (Ce) {
          const we = document.createElement("img");
          we.src = Ce, we.alt = "", we.decoding = "async", pe.append(we);
        } else pe.textContent = "💿";
        const de = tr("span", "", "ppp-shelf-txt");
        de.append(tr("span", N.player.title, "t"), tr("span", De, "ppp-mute")), ae.append(Ne, pe, de, ye), _.append(ae);
      }
      Oe.push(_), ke.length > h && Oe.push(ra(`Show more (${ke.length - h} left)`, () => {
        h += na, e.changed();
      }, "quiet"));
    }
    return o && Oe.push(tr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), Y.replaceChildren(...Oe), u.firstChild !== G && u.replaceChildren(G, Y), u;
  }
  return { render: X, invalidate: M, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const H = k(t), Z = [...n].filter((K) => K.player).sort((K, Be) => (H[Be.slot] ?? 0) - (H[K.slot] ?? 0) || Be.slot - K.slot)[0];
    return Z ? { slot: Z.slot, title: Z.player.title } : null;
  }, all: () => n };
}
const Ay = "http://www.w3.org/2000/svg", gC = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function lu(e = "", t = !1) {
  const n = document.createElementNS(Ay, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of gC) {
    const o = document.createElementNS(Ay, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const gt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Bn = (e, t, n, r = !1) => {
  const s = gt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, z1 = (e) => e.toLocaleString(), ky = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, yC = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function uu(e, t) {
  const n = gt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = gt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(gt("i", "", s < t ? "✓" : String(s + 1)), gt("span", "", r)), n.append(o);
  }), n;
}
function wC() {
  const e = gt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(gt("span", "tier-disc__mark", "?")), e;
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
}, mC = (e) => e ? `Disc ${e} is yours` : On.gift.title, bC = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${z1(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", xC = (e) => e ? `${z1(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Ey(e, t = !1) {
  const n = gt("div", "al-now" + (t ? " al-now--big" : "")), r = gt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = gt("div", "al-now__t");
  s.append(gt("b", "", e.title || "Playing now"), gt("span", "", e.artist));
  const o = gt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(gt("s"), gt("s"), gt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const SC = (e) => e ? `You got a ${e.name} player` : On.landed.title;
function vC(e, t = !0) {
  const n = gt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(gt("span", "tier-disc__mark", e.mark)), n;
}
function AC(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var h, u;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = gt("header", "al-top"), i = gt("a", "al-brand");
      i.href = "/radio", i.append(lu("al-logo"), gt("span", "", "Xtrata "), gt("b", "", "Music")), o.append(i);
      const a = gt("div", "al-body al-body--welcome"), c = gt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        c.append(gt("p", "al-welcome-wait", On.checking));
      else {
        const m = yC(d);
        m >= 0 && c.append(uu(d === "new" ? ky.fresh : ky.gift, m)), r.tier && (d === "landed" || d === "back" || d === "empty") ? c.append(vC(r.tier)) : d === "gift" || d === "arriving" ? c.append(wC()) : d === "new" && c.append(lu("al-hero-mark"));
        const w = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, S = d === "new" && !!r.installed;
        if (c.append(gt("h1", "", d === "landed" ? SC(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? mC(r.spot) : S ? On.installedNew.title : On[d].title)), w && d === "arriving" ? c.append(Ey(w, !0)) : c.append(gt("p", "", d === "gift" ? bC(r.plays, r.from, r.mystery) : d === "landed" ? xC(r.plays) : S ? On.installedNew.body : On[d].body)), w && d !== "arriving" && c.append(Ey(w)), r.status.length) {
          const g = gt("div", "al-status");
          g.setAttribute("role", "status"), g.append(...r.status), c.append(g);
        }
        if (r.asking) c.append(gt("p", "al-hint al-hint--ask", On.asking));
        else if (d === "back" && r.claimNew) {
          const g = On.backClaim;
          c.append(gt("p", "al-hint", g.body)), r.canStart && r.replaceOld ? c.append(Bn("al-primary", g.replace, r.replaceOld, r.busy), gt("p", "al-hint", g.replaceHint), Bn("al-link", g.both, r.claimNew, r.busy), Bn("al-link", g.unlock, r.unlock, r.busy)) : r.canStart && c.append(Bn("al-primary", g.primary, r.claimNew, r.busy), gt("p", "al-hint", g.hint), Bn("al-link", g.unlock, r.unlock, r.busy)), c.append(Bn("al-link", On.back.full, r.full));
        } else if (d === "gift") {
          const g = On.gift;
          if (r.canStart) {
            const k = Bn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? g.play : g.primary, r.start, r.busy);
            c.append(k, gt("p", "al-hint", g.hint));
          }
          r.canStart ? c.append(Bn("al-link", g.returning, r.returning, r.busy)) : c.append(Bn("al-link", g.full, r.full));
        } else if (d === "new" && r.installed) {
          const g = On.installedNew;
          r.canStart && c.append(Bn("al-primary", g.primary, r.returning, r.busy), gt("p", "al-hint", g.hint), Bn("al-link", g.fresh, r.start, r.busy)), c.append(Bn("al-link", On.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const g = On[d];
          r.canStart && c.append(Bn("al-primary", g.primary, d === "back" ? r.unlock : r.start, r.busy), gt("p", "al-hint", g.hint)), r.canStart && c.append(Bn("al-link", g.returning, r.returning, r.busy)), c.append(Bn("al-link", g.full, r.full));
        } else if (d === "landed") {
          if (c.append(Bn("al-primary", (h = r.now) != null && h.playing ? On.landed.playing : On.landed.primary, r.full)), (u = r.albums) != null && u.length && !r.now) {
            c.append(gt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const g of r.albums) {
              const k = Bn("al-album", "", g.run);
              if (g.cover) {
                const M = gt("img", "al-album__art");
                M.src = g.cover, M.alt = "", k.classList.add("al-album--art"), k.append(M);
              }
              const B = gt("span", "al-album__t");
              B.append(gt("b", "", g.title), gt("span", "", g.by)), k.append(B), c.append(k);
            }
          }
        } else d === "empty" && c.append(Bn("al-primary", On.empty.primary, r.restock), Bn("al-link", On.empty.full, r.full));
      }
      a.append(c), e.hidden = !1, e.replaceChildren(o, a);
    }
  };
}
const kC = 20, EC = ["Album", "Passkey", "Listen"], Kn = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, mn = {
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
function fe(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const er = (e, ...t) => fe("button", { type: "button", ...e }, ...t), xl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, nc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, $C = { music: "My music", device: "This device", gifts: "Albums (admin)" }, IC = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function $y(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const a = document.documentElement;
  function c(b) {
    var D, H, Z;
    if (!b || !Number.isSafeInteger(b)) return "";
    const E = (Z = (H = (D = t.radio()) == null ? void 0 : D.getState) == null ? void 0 : H.call(D)) == null ? void 0 : Z.albumCover;
    return E != null && E.url && Number(E.tokenId) === b ? E.url : ic(b);
  }
  Ic(() => X());
  function d(b) {
    var D;
    o = b, b ? a.dataset.sheet = b : delete a.dataset.sheet;
    const E = document.querySelector(".side");
    if (b && b !== "more") {
      for (const K of IC[b]) {
        const Be = E == null ? void 0 : E.querySelector(K);
        Be && (Be.open = !0);
      }
      const H = document.getElementById("sheetTitle");
      H && (H.textContent = $C[b]);
      const Z = document.getElementById("sheetExtra");
      Z && Z.replaceChildren(...b === "music" ? [u()] : []), (D = E == null ? void 0 : E.scrollTo) == null || D.call(E, { top: 0 });
    }
    X();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (b) => {
    b.key === "Escape" && o && a.dataset.view === "album" && d("");
  });
  const u = () => er(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    fe("span", { class: "al-row-i", html: mn.radio }),
    fe("span", { class: "al-row-t" }, fe("b", {}, "Xtrata Radio"), fe("small", {}, "Every song on-chain · FM, liked, all")),
    fe("span", { class: "al-row-go", html: mn.right })
  );
  let m = null, w = !1;
  const S = () => {
    var E;
    const b = t.radio();
    w || !(b != null && b.subscribe) || (w = !0, b.subscribe((D) => {
      m = D, (s == null ? void 0 : s.mode) === "open" && X();
    }), m = ((E = b.getState) == null ? void 0 : E.call(b)) ?? null);
  };
  r || setInterval(() => {
    var H, Z;
    if ((s == null ? void 0 : s.mode) !== "open" || !(m != null && m.playing)) return;
    const b = (Z = (H = t.radio()) == null ? void 0 : H.getPosition) == null ? void 0 : Z.call(H), E = e.querySelector(".al-bar > i"), D = e.querySelectorAll(".al-times span");
    !b || !E || (E.style.width = b.duration ? `${Math.min(100, b.current / b.duration * 100)}%` : "0%", D.length === 2 && (D[0].textContent = xl(b.current || 0), D[1].textContent = b.duration ? xl(b.duration) : "–:––"));
  }, 500);
  let g = "", k = null;
  function B(b, E, D = {}) {
    const H = D.song || c(b.cover), K = [H ? fe("img", { src: H, alt: D.song ? "Song artwork" : `${b.title} cover` }) : fe("div", { class: "al-cover-fallback" }, fe("b", {}, b.title), b.subtitle ? fe("span", {}, b.subtitle) : null), D.paused ? fe("span", { class: "al-paused" }, fe("i", { html: mn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], Be = "al-cover" + (E ? "" : " al-cover--small") + (D.paused ? " is-paused" : "");
    return D.flip ? (K.push(fe("span", { class: "al-flip", "aria-hidden": "true", html: mn.flip })), er({ class: Be + " is-flippable", "aria-label": D.flipped ? "Show this song’s artwork" : `Show the ${b.title} cover`, onClick: D.flip }, ...K)) : fe("div", { class: Be }, ...K);
  }
  function M(b) {
    return b.plays === null || b.plays === void 0 ? fe("span", { class: "al-chip al-chip--quiet" }, b.playsComing ? "Plays on their way…" : "…") : b.plays === 0 ? fe("span", { class: "al-chip al-chip--out" }, b.playsComing ? "Plays on their way…" : "No plays left") : fe("span", { class: "al-chip" + (b.plays <= kC ? " al-chip--low" : "") }, `${nc(b.plays, "play", "plays")} left`);
  }
  function A(b) {
    const E = b.player, D = E.tracks.filter((Z) => !Z.hidden), H = [];
    return b.step !== void 0 && H.push(uu(EC, b.step)), b.mode === "arrive" && b.from && H.push(fe("p", { class: "al-from" }, fe("span", { html: mn.gift }), fe("span", {}, fe("b", {}, b.from), " sent you an album"))), H.push(B(E, !0)), H.push(fe(
      "div",
      { class: "al-intro" },
      fe("h1", {}, E.title),
      E.subtitle ? fe("p", { class: "al-artist" }, E.subtitle) : null,
      D.length ? fe("p", { class: "al-songline" }, D.map((Z) => Z.title || `#${Z.id}`).join(" · ")) : null,
      fe("span", { class: "al-chip" }, [nc(D.length, "song", "songs"), b.offered ? nc(b.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), b.status.length && H.push(fe("div", { class: "al-status", role: "status" }, ...b.status)), H.push(fe("div", { class: "al-grow" })), b.asking ? H.push(fe("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : b.primary && H.push(er({ class: "al-primary", onClick: b.primary.run, disabled: b.busy }, fe("span", { html: mn.playSmall }), b.primary.label)), b.hint && !b.asking && H.push(fe("p", { class: "al-hint" }, b.hint)), b.secondary && !b.asking && H.push(er({ class: "al-link", onClick: b.secondary.run, disabled: b.busy }, b.secondary.label)), H;
  }
  function $(b, E) {
    const { songs: D, current: H, started: Z, own: K, out: Be, waiting: ke } = E, Oe = b.player, _ = t.radio(), N = [];
    N.push(fe("div", { class: "al-listhead" }, fe("span", {}, fe("b", {}, Oe.title), ` · ${nc(D.length, "song", "songs")}`), M(b)));
    const ae = c(Oe.cover), Me = "album:" + Oe.cover;
    ae && !Fn.has(Me) && (Fn.set(Me, ae), cp(ae).then((De) => {
      De !== ae && (Fn.set(Me, De), X());
    }));
    const Ne = ae ? Fn.get(Me) || ae : "";
    return N.push(fe("ol", { class: "al-tracks" }, ...D.map((De, We) => {
      const ye = String(De.id) === H, F = fi(String(De.id), ye && Z ? K : void 0);
      return fe("li", {}, er(
        { class: "al-track" + (ye ? " is-on" : ""), "aria-label": `Play ${De.title || "#" + De.id}`, "aria-current": ye ? "true" : void 0, disabled: Be || ke, onClick: () => {
          var te;
          return (te = _ == null ? void 0 : _.playToken) == null ? void 0 : te.call(_, De.id);
        } },
        fe(
          "span",
          { class: "al-th" + (F ? "" : " is-blank") },
          F ? fe("img", { src: F, alt: "", decoding: "async" }) : Ne ? fe("img", { src: Ne, alt: "", decoding: "async" }) : null,
          F ? null : fe("span", { class: "al-n" }, String(We + 1)),
          ye ? fe("span", { class: "al-eq", html: mn.eq }) : null
        ),
        fe("span", { class: "al-tt" }, De.title || `#${De.id}`, De.explicit ? fe("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), N;
  }
  function C(b) {
    var F;
    const E = b.player, D = E.tracks.filter((te) => !te.hidden), H = t.radio(), Z = m == null ? void 0 : m.nowPlaying, K = Z && E.tracks.some((te) => String(te.id) === String(Z.tokenId)) ? String(Z.tokenId) : null, Be = K ? E.tracks.find((te) => String(te.id) === K) : null, ke = b.plays === 0 && !b.playsComing, Oe = !!b.playsComing && !b.plays, _ = !!(m != null && m.playing) && !!K, N = m == null ? void 0 : m.heart, ae = K ? (F = H == null ? void 0 : H.getPosition) == null ? void 0 : F.call(H) : null;
    K && (_ || ((ae == null ? void 0 : ae.current) ?? 0) > 0.5) && (g = E.id);
    const Me = !!K && g === E.id;
    k && k !== K && (k = null);
    const Ne = Me ? String((Z == null ? void 0 : Z.cover) || "") : "", De = !!Ne && k === K, ye = [B(E, !ke, { song: De ? "" : Ne, paused: Me && !_, flip: Ne ? () => {
      k = k === K ? null : K, X();
    } : void 0, flipped: De })];
    if (ye.push(fe(
      "div",
      { class: "al-now" },
      fe(
        "div",
        { class: "al-now-t" },
        fe("div", { class: "al-song" }, Be ? Be.title || (Z == null ? void 0 : Z.title) || `#${Be.id}` : E.title),
        fe("div", { class: "al-artist" }, Be ? Be.artist || (Z == null ? void 0 : Z.artist) || E.subtitle : E.subtitle || "Press play")
      ),
      K ? er({ class: "al-icon" + (N != null && N.liked ? " is-on" : ""), "aria-label": N != null && N.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(N != null && N.liked)), disabled: !!(N != null && N.pending) || !!(N != null && N.locked) || Oe, onClick: () => {
        var te;
        return (te = H == null ? void 0 : H.toggleLike) == null ? void 0 : te.call(H);
      }, html: N != null && N.liked ? mn.heartOn : mn.heart }) : null
    )), ke)
      ye.push(fe(
        "div",
        { class: "al-out" },
        fe("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        fe("p", { class: "al-out-t" }, "You've played this album out"),
        fe("p", { class: "al-out-s" }, "Add plays to keep listening."),
        G(b, !0)
      ));
    else {
      const te = ae != null && ae.duration ? Math.min(100, ae.current / ae.duration * 100) : 0;
      ye.push(fe(
        "div",
        { class: "al-prog" },
        fe("div", { class: "al-bar" }, fe("i", { style: `width: ${te}%` })),
        fe("div", { class: "al-times" }, fe("span", {}, xl((ae == null ? void 0 : ae.current) || 0)), fe("span", {}, ae != null && ae.duration ? xl(ae.duration) : "–:––"))
      ));
    }
    return ye.push(fe(
      "div",
      { class: "al-ctl" + (ke || Oe ? " is-off" : "") },
      er({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: ke || Oe, onClick: () => {
        var te;
        return (te = H == null ? void 0 : H.prev) == null ? void 0 : te.call(H);
      }, html: mn.prev }),
      er({ class: "al-play", "aria-label": _ ? "Pause" : "Play", disabled: ke || Oe, onClick: () => {
        var te;
        return (te = H == null ? void 0 : H.playPause) == null ? void 0 : te.call(H);
      }, html: _ ? mn.pause : mn.play }),
      er({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: ke || Oe, onClick: () => {
        var te;
        return (te = H == null ? void 0 : H.next) == null ? void 0 : te.call(H);
      }, html: mn.next })
    )), b.status.length && ye.push(fe("div", { class: "al-status", role: "status" }, ...b.status)), ye.push(...$(b, { songs: D, current: K, started: Me, own: Ne, out: ke, waiting: Oe })), ye.push(fe("div", { class: "al-grow" })), ye.push(er(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      fe("span", {}, "More ", fe("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      fe("span", { html: mn.down })
    )), ye;
  }
  function G(b, E) {
    const D = fe("div", { class: "al-topups" + (E ? " al-topups--primary" : "") }), H = E ? [b.topUps[1] ?? b.topUps[0]] : [...b.topUps];
    for (const Z of H) {
      const K = b.myPlays !== void 0 && b.myPlays >= Z && !b.playsComing && !b.busy;
      D.append(er({ class: "al-topup", disabled: !K, onClick: () => t.topUp(Z) }, E ? `Add ${Z.toLocaleString()} plays` : `+${Z.toLocaleString()}`));
    }
    return E && D.append(er({ class: "al-link", onClick: () => d("more") }, "Other amounts")), D;
  }
  function Y(b) {
    const E = b.myPlays !== void 0 && b.myPlays >= (b.topUps[0] ?? 0), D = fe(
      "div",
      { class: "al-card" },
      fe("div", { class: "al-card-h" }, fe("b", {}, `Add plays to ${b.player.title}`), fe("span", { class: "al-mono" }, b.plays === null || b.plays === void 0 ? "" : `${b.plays.toLocaleString()} left`)),
      G(b, !1),
      fe("p", { class: "al-mute al-small" }, b.playsComing ? "Plays are on their way. Add more once they arrive." : b.myPlays === void 0 ? "Checking My player…" : E ? `Moved from My player · ${nc(b.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !E && !b.playsComing && b.myPlays !== void 0 ? er({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), H = (K, Be, ke, Oe) => er(
      { class: "al-row", onClick: Oe },
      fe("span", { class: "al-row-i", html: K }),
      fe("span", { class: "al-row-t" }, fe("b", {}, Be), fe("small", {}, ke)),
      fe("span", { class: "al-row-go", html: mn.right })
    ), Z = fe(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      H(mn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, X();
      }),
      i ? fe("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return fe(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      fe("div", { class: "al-sheet-h" }, fe("b", {}, "More"), er({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: mn.close })),
      b.mode === "open" ? D : null,
      fe(
        "div",
        { class: "al-rows" },
        H(mn.grid, "My music", "Your albums and the radio", () => d("music")),
        H(mn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        b.canMake ? H(mn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        H(mn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        Z
      )
    );
  }
  function J(b) {
    var ke, Oe;
    const E = b.player, D = m == null ? void 0 : m.nowPlaying, H = D && E.tracks.some((_) => String(_.id) === String(D.tokenId)) ? String(D.tokenId) : null, Z = !!(m != null && m.playing) && !!H, K = H ? (Oe = (ke = t.radio()) == null ? void 0 : ke.getPosition) == null ? void 0 : Oe.call(ke) : null;
    H && (Z || ((K == null ? void 0 : K.current) ?? 0) > 0.5) && (g = E.id);
    const Be = !!H && g === E.id;
    return $(b, {
      songs: E.tracks.filter((_) => !_.hidden),
      current: H,
      started: Be,
      own: Be ? String((D == null ? void 0 : D.cover) || "") : "",
      out: b.plays === 0 && !b.playsComing,
      waiting: !!b.playsComing && !b.plays
    });
  }
  function X() {
    const b = s;
    if (r) {
      if (!b || b.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete a.dataset.albumlist;
        return;
      }
      S(), e.hidden = !1, a.dataset.albumlist = "1", e.replaceChildren(...J(b));
      return;
    }
    if (!b) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    S(), e.hidden = !1;
    const E = fe(
      "header",
      { class: "al-top" },
      fe("a", { class: "al-brand", href: "/radio" }, lu("al-logo"), "Xtrata ", fe("b", {}, "Music")),
      b.mode === "open" ? er({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: mn.grid }) : null
    ), D = fe("div", { class: "al-body al-body--" + b.mode }, ...b.mode === "open" ? C(b) : A(b));
    e.replaceChildren(E, D, ...o === "more" ? [fe("div", { class: "al-scrim", onClick: () => d("") }), Y(b)] : []);
  }
  return {
    render(b) {
      if (r) {
        s = b, X();
        return;
      }
      const E = !!s;
      s = b, !b && (E || o) && (o = "", delete a.dataset.sheet), b ? a.dataset.view = "album" : delete a.dataset.view, b != null && b.asking ? a.dataset.asking = "1" : delete a.dataset.asking, X();
    },
    sheet: () => o,
    setSheet: d
  };
}
const LC = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", CC = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${LC}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, TC = (e) => CC("source|audio", e), BC = 48 * 1024 * 1024;
function _C(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function MC(e) {
  const t = e.fetch ?? ((...h) => fetch(...h));
  let n = null, r = null, s = "", o = null;
  const i = (h) => {
    n = h, e.changed();
  }, a = () => {
    var h;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (h = r.load) == null || h.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function c(h, u, m = 0) {
    var A, $, C;
    const w = "/inscription/" + h, S = await t(w, { signal: u }), g = (S.headers.get("content-type") || "").toLowerCase();
    if (!S.ok)
      throw await ((A = S.body) == null ? void 0 : A.cancel()), new Error("not found");
    if (g.startsWith("audio/"))
      return await (($ = S.body) == null ? void 0 : $.cancel()), w;
    if (!g.includes("text/html"))
      throw await ((C = S.body) == null ? void 0 : C.cancel()), new Error("not a song");
    const k = await S.text();
    if (k.length > BC) throw new Error("too large");
    const B = k.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (B) return _C(B[1].replace(/&amp;/g, "&"));
    const M = m === 0 ? TC(k) : null;
    if (M) return c(Number(M), u, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var m;
    a();
    const u = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const w = await c(h, u.signal);
      if (u.signal.aborted) {
        w.startsWith("blob:") && URL.revokeObjectURL(w);
        return;
      }
      if (s = w, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (a(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const S = n.id;
          a(), i({ id: S, state: "error" });
        }
      })), (m = e.quiet) == null || m.call(e), r.src = w, await r.play(), u.signal.aborted) return;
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
const NC = ["Earned", "Claim", "Yours"], PC = ["Connect", "Link", "Name"], Kt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Un = (e, t, n, r = !1) => {
  const s = Kt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Iy = (e, t, n, r = !1) => {
  const s = Un("al-album", "", n, r), o = Kt("span", "al-album__t");
  return o.append(Kt("b", "", e), Kt("span", "", t)), s.append(o), s;
}, HC = (e) => `No. ${String(e).padStart(4, "0")}`, UC = (e) => e.main ? e.linked ? 2 : 1 : 0;
function OC(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = Kt("div", "aw-art");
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
      const c = Kt("header", "al-top"), d = Kt("a", "al-brand");
      d.href = "/radio", d.append(lu("al-logo"), Kt("span", "", "Xtrata "), Kt("b", "", "Music")), c.append(d);
      const h = Kt("div", "al-welcome"), u = i.screen, m = i.tier.name, w = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(u === "have" ? uu(PC, UC(i)) : uu(NC, u === "making" ? 2 : u === "yours" ? 3 : 1)), u === "making") {
        const M = Kt("div", "tier-disc tier-disc--mid");
        M.dataset.tier = i.tier.id, M.append(Kt("span", "tier-disc__mark", i.tier.mark)), h.append(M);
      } else if (u !== "have" && u !== "get") {
        const M = o(i);
        M.classList.toggle("aw-art--small", u === "name"), h.append(M);
      }
      const S = u === "ready" ? `Your ${m} record is ready` : u === "name" ? "Put your name on it?" : u === "have" ? "Use the name in your wallet" : u === "get" ? "Get a .btc name" : u === "making" ? "Making your record" : "It’s yours";
      h.append(Kt("h1", "", S));
      const g = (M, A = "") => h.append(Kt("p", A, M)), k = [];
      if (u === "ready")
        g(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), k.push(Un("al-primary", `Claim my ${m} record`, () => i.go("name"), i.busy), Kt("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Un("al-link", "Later", i.later));
      else if (u === "name")
        w ? (g(`Your record will carry ${w} beside your player’s address.`), k.push(Un("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy), Un("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (g("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), k.push(
          Iy("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Iy("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Un("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (g("Could not check for a .btc name just now.", "ppp-warn"), k.push(Un("al-primary", "Check again", i.refresh, i.busy), Un("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), k.push(Kt("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), k.push(Un("al-link", "Later", i.later));
      else if (u === "have")
        i.main ? !i.linked && i.canLink ? (g(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), k.push(Un("al-primary", "Link my player", i.link, i.busy))) : i.linked ? w ? (g(`Found it: ${w}. It goes on your plaque beside your player’s address.`), k.push(Un("al-primary", `Claim with ${w}`, () => i.claim("auto"), i.busy))) : (g(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), k.push(Un("al-primary", "Check again", i.refresh, i.busy))) : (g(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), k.push(Un("al-primary", "Show me how", () => i.go("get"), i.busy))) : (g("Connect the Leather or Xverse wallet that holds your .btc name."), k.push(Un("al-primary", "Connect my wallet", i.connect, i.busy))), k.push(Un("al-link", "Back", () => i.go("name")));
      else if (u === "get") {
        const M = Kt("ol", "aw-steps"), A = Kt("li");
        A.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const $ = Kt("a", "", "Open BNS One ↗");
        $.href = "https://bns.one", $.target = "_blank", $.rel = "noopener", A.append($);
        const C = Kt("li");
        C.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", Kt("span", "ppp-addr-full", i.player), i.copyAddress());
        const G = Kt("li", "", "Check again, and your name shows on the preview before you claim.");
        M.append(A, C, G), h.append(M), k.push(Un("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Un("al-link", "Back", () => i.go("name")));
      } else if (u === "making") {
        if (g("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const M = Kt("p", "al-hint"), A = Kt("a", "", "See the claim on-chain ↗");
          A.href = i.claimLink, A.target = "_blank", A.rel = "noopener", M.append(A), h.append(M);
        }
      } else if (g(`${m} record ${HC(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), k.push(Un("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const M = Kt("a", "al-link", "Open it full screen ↗");
        M.href = `/i/${i.inscription}`, M.target = "_blank", M.rel = "noopener", k.push(M);
      }
      if (i.status.length) {
        const M = Kt("div", "al-status");
        M.setAttribute("role", "status"), M.append(...i.status), h.append(M);
      }
      i.asking ? h.append(Kt("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...k);
      const B = Kt("div", "al-body al-body--welcome");
      B.append(h), e.hidden = !1, e.replaceChildren(c, B);
    }
  };
}
const V1 = "xtrata.xyz/music/release", DC = "Release music on Xtrata Music; no spending permission", FC = (e) => ({
  domain: Hr({ name: Ht(V1), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({ purpose: Ht(DC), artist: Ht(e.artist), release: Ht(e.hash), issued: jn(e.issued) })
}), jC = "Set the price of my release on Xtrata Music; no spending permission", G1 = 100000n, K1 = 1000000000n, RC = (e) => e === 0n || e >= G1 && e <= K1, zC = (e) => ({
  domain: Hr({ name: Ht(V1), version: Ht("1"), "chain-id": jn(1) }),
  message: Hr({ purpose: Ht(jC), artist: Ht(e.artist), release: Ht(e.release), price: jn(BigInt(e.price)), issued: jn(e.issued) })
}), sa = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, VC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, Ie = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = Ie("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Sl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Ly = (e) => {
  const t = Gr(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function vl(e, t, n = "", r = "") {
  const s = Ie("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(Ie("span", t)), s;
}
const Td = (e) => !!e && _l(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function GC(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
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
  const m = (P, U, se) => {
    const Q = Array.isArray(U) ? U.filter(_l) : [];
    u = { for: P, ids: new Set(Q) }, se && e.store.set(h(P), Q.length ? JSON.stringify(Q) : null);
  }, w = () => {
    const P = e.player().address;
    if (!P) return /* @__PURE__ */ new Set();
    if ((u == null ? void 0 : u.for) !== P)
      try {
        m(P, JSON.parse(e.store.get(h(P)) || "[]"), !1);
      } catch {
        m(P, [], !1);
      }
    return u.ids;
  };
  let S = !1, g = -1 / 0;
  const k = (P, U, se) => {
    const Q = Array.isArray(U) ? U.filter(Td).map((re) => ({ ...re, hidden: !!re.hidden })) : [];
    d = { for: P, albums: Q, fresh: se }, se && e.store.set(c(P), JSON.stringify(Q));
  }, B = (P) => {
    try {
      k(P, JSON.parse(e.store.get(c(P)) || "[]"), !1);
    } catch {
      k(P, [], !1);
    }
  }, M = () => {
    const P = e.player().address;
    return P && (d == null ? void 0 : d.for) === P ? d.albums : [];
  };
  async function A(P, U = "") {
    const se = e.player();
    if (!se.address || !se.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (S) return !1;
    S = !0, o = "", e.changed();
    try {
      const Q = await e.signShelf(P, U), re = await e.json("/radio/release/shelf", Sl(Q));
      return k(se.address, re == null ? void 0 : re.albums, !0), Array.isArray(re == null ? void 0 : re.archived) && m(se.address, re.archived, !0), C(re == null ? void 0 : re.pay) ? Y(se.address, re.pay) : P === "add" && Y(se.address, null, U), !0;
    } catch (Q) {
      return P !== "list" && (o = Q.message || "That did not work. Try again."), !1;
    } finally {
      S = !1, e.changed();
    }
  }
  const $ = (P) => "xtrata.radio.releases.orders.v1:" + P, C = (P) => !!P && /^[0-9a-f]{16}$/.test(P.order) && _l(P.release) && typeof P.to == "string" && /^\d{1,12}$/.test(P.amount) && typeof P.memo == "string", G = (P) => {
    if (!P) return {};
    try {
      const U = JSON.parse(e.store.get($(P)) || "{}");
      return U && typeof U == "object" ? Object.fromEntries(Object.entries(U).filter(([, se]) => C(se))) : {};
    } catch {
      return {};
    }
  };
  function Y(P, U, se = (U == null ? void 0 : U.release) ?? "") {
    var re;
    const Q = G(P);
    U ? Q[U.release] = { ...((re = Q[U.release]) == null ? void 0 : re.order) === U.order ? Q[U.release] : {}, ...U } : delete Q[se], e.store.set($(P), Object.keys(Q).length ? JSON.stringify(Q) : null);
  }
  const J = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Map();
  async function b(P, U, se = !1) {
    var Q;
    if (!J.has(U.order)) {
      J.add(U.order), X.set(U.order, e.now()), se && (o = "", e.changed());
      try {
        const re = await e.json("/radio/release/paid", Sl({ order: U.order, ...U.txid ? { txid: U.txid } : {} }));
        (re == null ? void 0 : re.status) === "paid" ? (Y(P, null, U.release), ((Q = a == null ? void 0 : a.view) == null ? void 0 : Q.id) === U.release && (a.view = { ...a.view, added: a.view.added + 1 }), o = "", J.delete(U.order), (d == null ? void 0 : d.for) === P && (d.fresh = !1), e.player().unlocked && await A("list")) : (C(re) && Y(P, { ...U, ...re }), se && (re == null ? void 0 : re.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (re) {
        /did not go through|does not pay this order/.test(re.message || "") && Y(P, { ...U, txid: void 0, status: "pending" }), (se || U.txid) && (o = re.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        J.delete(U.order), e.changed();
      }
    }
  }
  async function E(P, U, se) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        const Q = await e.pay(P, se.to, BigInt(se.amount), se.memo), re = { ...se, txid: Q || void 0, status: "confirming" };
        Y(U, re), s = "", b(U, re);
      } catch (Q) {
        o = /cancel/i.test(Q.message || "") ? "Payment cancelled. Nothing was sent." : Q.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function D(P) {
    const U = e.player();
    if (!await A("add", P.id) || !U.address) return;
    const se = G(U.address)[P.id], Q = e.main();
    se && Q && await E(Q, U.address, se);
  }
  function H() {
    if (r || (r = !0, e.json("/radio/release/config").then((U) => {
      t = (U == null ? void 0 : U.enabled) === !0, n = { copies: t && (U == null ? void 0 : U.copies) === !0, sales: t && (U == null ? void 0 : U.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (a && !a.view && !a.error) {
      const U = a;
      U.error = "", e.json("/radio/release/view?id=" + U.id).then(
        (se) => {
          Td(se) ? (U.view = se, delete U.error) : U.error = "This release could not be read.";
        },
        (se) => {
          U.error = se.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const P = e.player();
    if (P.address) {
      (d == null ? void 0 : d.for) !== P.address && B(P.address), P.unlocked && !(d != null && d.fresh) && !S && e.now() - g > 6e4 && (g = e.now(), A("list"));
      for (const U of Object.values(G(P.address)))
        if ((U.txid || U.status === "confirming") && !J.has(U.order) && e.now() - (X.get(U.order) ?? -1 / 0) > 2e4) {
          const se = P.address;
          b(se, U).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const Z = () => t ? M().filter((P) => !P.hidden) : [];
  function K(P, U) {
    const se = Ie("ol", "", "ppp-rel-songs");
    return P.forEach((Q, re) => {
      const at = Ie("li");
      at.append(vl(e.art.song(Q.id, !0) || "", String(re + 1), U), Ie("span", Q.title)), se.append(at);
    }), se;
  }
  function Be() {
    if (!t || !a || a.dismissed) return [];
    if (!a.view) return a.error ? [Ie("p", `♫ ${a.error}`, "ppp-warn")] : [Ie("p", "♫ Opening this release…", "ppp-mute")];
    const P = a.view, U = Ie("div", "", "ppp-release-in"), se = Ie("p", "", "ppp-release-in__h"), Q = BigInt(/^\d{1,12}$/.test(P.price ?? "") ? P.price : "0");
    se.append(Ie("b", P.title), Ie("span", `${P.subtitle || e.who(P.artist)} · ${Ly(P)}${Q > 0n ? ` · ${sa(Q)} STX` : ""}`));
    const re = Gr(P), at = e.art.cover(P.cover) || (P.cover ? "" : re[0] && e.art.song(re[0].id, !0) || ""), Re = Ie("div", "", "ppp-rel-top");
    Re.append(vl(at, "💿", "", "is-cover"), se), U.append(Re, K(re.map((Te) => ({ id: Te.id, title: Te.title || `#${Te.id}` })), e.art.cover(P.cover))), U.append(Ie("p", `Released by ${e.who(P.artist)}. ${P.added === 1 ? "1 player has" : `${P.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const ot = e.player(), Ut = M().find((Te) => Te.id === P.id), et = Ie("div", "", "ppp-award__row");
    if (Ut)
      U.append(Ie("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), et.append(Pn("Play it", () => e.open(P), "primary"));
    else if (!ot.address) U.append(Ie("p", "Make your player first (above), then add this album to it. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
    else if (!ot.unlocked) U.append(Ie("p", "Unlock your player to add this album to it.", "ppp-mute"));
    else if (Q > 0n) {
      const Te = G(ot.address)[P.id], nn = e.main(), on = `${sa((Te == null ? void 0 : Te.amount) ?? Q)} STX`;
      if (Te != null && Te.txid || (Te == null ? void 0 : Te.status) === "confirming") {
        U.append(Ie("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const vt = Pn("Check now", () => void b(ot.address, Te, !0));
        vt.disabled = J.has(Te.order), et.append(vt);
      } else if (U.append(Ie("p", `This album costs ${on}. You pay ${e.who(P.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute")), !n.sales && !Te) U.append(Ie("p", "Buying is paused right now.", "ppp-warn"));
      else if (Te) {
        if (nn) {
          const jt = Pn(`Pay ${on} from my wallet`, () => void E(nn, ot.address, Te), "primary");
          jt.disabled = !!s, et.append(jt);
        } else
          U.append(Ie("p", "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), et.append(Pn("Connect Stacks wallet", ip, "primary"));
        const vt = Ie("div", "", "ppp-rel-pay"), Rn = (jt, qt, Tn) => {
          const Tt = Ie("p");
          return Tt.append(Ie("span", jt), Ie("code", qt), Tr(`order-${Tn}:${Te.order}`, "Copy", () => qt, "tiny", e.changed)), Tt;
        };
        vt.append(Rn("Send", sa(Te.amount) + " STX", "amount"), Rn("To", Te.to, "to"), Rn("Memo", Te.memo, "memo")), U.append(vt, Ie("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
        const qn = Pn("I have paid: check", () => void b(ot.address, Te, !0));
        qn.disabled = J.has(Te.order), et.append(qn);
      } else {
        const vt = Pn(`Buy · ${on}`, () => void D(P), "primary");
        vt.disabled = S || !!s, et.append(vt);
      }
    } else {
      U.append(Ie("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const Te = Pn("Add to my player", () => {
        A("add", P.id).then((nn) => {
          nn && (a != null && a.view) && (a.view = { ...a.view, added: a.view.added + 1 });
        });
      }, "primary");
      Te.disabled = S, et.append(Te);
    }
    return et.append(Pn("Not now", () => {
      a && (a.dismissed = !0), e.changed();
    }, "quiet")), U.append(et), s && U.append(Ie("p", s, "ppp-cyan")), o && U.append(Ie("p", o, "ppp-warn")), [U];
  }
  let ke = !1;
  function Oe() {
    const P = t ? M() : [];
    if (!P.length) return null;
    const U = Ie("details", "", "ppp-release-manage");
    U.open = ke, U.ontoggle = () => {
      ke = U.open;
    };
    const se = P.filter((re) => re.hidden).length;
    U.append(Ie("summary", `Albums I added (${P.length}${se ? `, ${se} hidden` : ""})`));
    const Q = e.player().unlocked;
    Q || U.append(Ie("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const re of P) {
      const at = Ie("div", "", "ppp-release-row" + (re.hidden ? " is-hidden" : "")), Re = Ie("span", "", "ppp-release-row__t");
      Re.append(Ie("b", re.title), Ie("span", `${re.subtitle || e.who(re.artist)}${re.hidden ? " · hidden" : ""}`));
      const ot = Pn(re.hidden ? "Show" : "Hide", () => void A(re.hidden ? "show" : "hide", re.id), "tiny"), Ut = Pn("Remove", () => void A("remove", re.id), "tiny");
      ot.disabled = Ut.disabled = !Q || S, at.append(Re, ot, Ut), U.append(at);
    }
    return U.append(Ie("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !a && U.append(Ie("p", o, "ppp-warn")), U;
  }
  let _ = null, N = [], ae = null;
  const Me = Ie("input");
  Me.maxLength = 60, Me.placeholder = "Title of the single, EP or album", Me.setAttribute("aria-label", "Release title");
  const Ne = Ie("input");
  Ne.maxLength = 80, Ne.placeholder = "Artist name shown under the title", Ne.setAttribute("aria-label", "Artist name");
  const De = Ie("input");
  De.inputMode = "numeric", De.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", De.setAttribute("aria-label", "Cover inscription number");
  const We = Ie("input");
  We.inputMode = "decimal", We.placeholder = "Price in STX, e.g. 2 (0 makes it free)", We.setAttribute("aria-label", "Price in STX");
  let ye = null;
  const F = (P, U, se = "") => {
    ye = (ye == null ? void 0 : ye.id) === P && ye.what === U ? null : { id: P, what: U }, (ye == null ? void 0 : ye.what) === "price" && (We.value = se), o = "", e.changed();
  };
  async function te(P, U) {
    if (s) return;
    const se = VC(We.value);
    if (se === null || !RC(se)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const Q = { artist: P, release: U.id, price: se.toString(), issued: e.now() }, re = await e.sign(P, zC(Q));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Sl({ request: Q, signature: re })), o = se > 0n ? `Price set ✓ “${U.title}” now costs ${sa(se)} STX, paid straight to this wallet.` : `“${U.title}” is free again ✓`, ye = null, de(P, !0);
    } catch (Q) {
      o = Q.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const Ce = (P) => `${location.origin}${location.pathname}?release=${P}`;
  function pe(P) {
    _ = { for: P, loading: !0 }, N = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(P)).then(
      (U) => {
        const se = Array.isArray(U == null ? void 0 : U.songs) ? U.songs.filter((Q) => Number.isSafeInteger(Q == null ? void 0 : Q.id) && typeof Q.title == "string") : null;
        _ = se ? { for: P, songs: se, more: !!U.more } : { for: P, error: "Your songs could not be read right now." };
      },
      (U) => {
        _ = { for: P, error: U.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function de(P, U = !1) {
    !U && (ae == null ? void 0 : ae.for) === P && e.now() - ae.at < 6e4 || (ae = { for: P, list: (ae == null ? void 0 : ae.for) === P ? ae.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(P)).then((se) => {
      Array.isArray(se == null ? void 0 : se.releases) && (ae = { for: P, list: se.releases.filter(Td), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function we(P) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const U = De.value.trim().replace(/^#/, ""), se = D1({ title: Me.value.trim(), subtitle: Ne.value.trim(), tracks: [...N], cover: U ? Number(U) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const Q = { artist: P, hash: F1(se), issued: e.now() }, re = await e.sign(P, FC(Q));
        s = "Releasing…", e.changed();
        const at = await e.json("/radio/release/create", Sl({ definition: se, request: Q, signature: re }));
        o = `${at.existing ? "Already released" : "Released"} ✓ “${at.title}”. Its link is below.`, N = [], Me.value = "", De.value = "", e.audition.stop(), de(P, !0);
      } catch (U) {
        o = U.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const Fe = () => {
    queueMicrotask(() => e.audition.stop());
  }, _t = /* @__PURE__ */ new Set();
  function kt(P) {
    const U = N.map((vt) => P.find((Rn) => Rn.id === vt)).filter((vt) => !!vt), se = De.value.trim().replace(/^#/, ""), Q = /^\d{1,9}$/.test(se) ? Number(se) : null, re = e.art.cover(Q), at = U[0] ? e.art.song(U[0].id, !0) : null, Re = Ie("div", "", "ppp-release-preview");
    Re.append(Ie("p", "How it will look", "ppp-featured__h"));
    const ot = Ie("p", "", "ppp-release-in__h"), Ut = Ie("b", Me.value.trim() || "Untitled"), et = Ie("span", `${Ne.value.trim() || e.who(e.main())} · ${U.length} ${U.length === 1 ? "song" : "songs"}`);
    ot.append(Ut, et);
    const Te = Ie("div", "", "ppp-rel-top");
    Te.append(vl(Q ? re : at || "", "💿", "", "is-cover"), ot), Re.append(Te, K(U.map((vt) => ({ id: vt.id, title: vt.title })), re));
    const nn = U.filter((vt) => e.art.song(vt.id, !0) === null).length, on = [];
    Q && !re && on.push(`Looking for an image in #${Q}… If none appears, that inscription is not a picture.`), nn && on.push(`Finding artwork for ${nn} ${nn === 1 ? "song" : "songs"}…`), !nn && U.some((vt) => e.art.song(vt.id, !1) === "") && on.push(`A numbered square is a song with no artwork of its own${re ? ": it shows the cover, dimmed" : ""}.`);
    for (const vt of on) Re.append(Ie("p", vt, "ppp-mute"));
    return Me.oninput = () => {
      Ut.textContent = Me.value.trim() || "Untitled";
    }, Ne.oninput = () => {
      et.textContent = `${Ne.value.trim() || e.who(e.main())} · ${U.length} ${U.length === 1 ? "song" : "songs"}`;
    }, De.onchange = () => e.changed(), Re;
  }
  function le() {
    var se;
    const P = e.main();
    if (!t || !P)
      return _ && (_ = null, N = [], Fe()), null;
    const U = [Ie("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (_ && _.for !== P && (_ = null, N = [], _t.clear(), Fe()), !_) U.push(Pn("Show the songs in my wallet", () => pe(P), "primary"));
    else if (_.loading) U.push(Ie("p", "Reading your wallet…", "ppp-cyan"));
    else if (_.error) U.push(Ie("p", _.error, "ppp-warn"), Pn("Try again", () => pe(P)));
    else if (!_.songs.length) U.push(Ie("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      U.push(Ie("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const Q = Ie("div", "", "ppp-release-songs");
      for (const Re of _.songs) {
        const ot = N.indexOf(Re.id), Ut = Ie("div", "", "ppp-release-song" + (ot >= 0 ? " is-on" : "")), et = e.audition.state(Re.id);
        et !== "idle" && _t.add(Re.id);
        const Te = Pn(et === "playing" ? "❚❚" : et === "loading" ? "…" : "▶", () => e.audition.toggle(Re.id), "ppp-release-hear" + (et === "playing" ? " is-on" : ""));
        Te.setAttribute("aria-label", et === "playing" ? `Stop ${Re.title}` : `Listen to ${Re.title}`), Te.title = et === "error" ? "This song could not be played just now" : et === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const nn = e.art.song(Re.id, ot >= 0 || _t.has(Re.id)), on = Pn("", () => {
          N = ot >= 0 ? N.filter((vt) => vt !== Re.id) : [...N, Re.id], e.changed();
        }, "ppp-release-pick");
        on.setAttribute("aria-pressed", String(ot >= 0)), on.append(Ie("i", ot >= 0 ? String(ot + 1) : "+"), Ie("b", Re.title), Ie("span", et === "error" ? "could not play" : `${Re.artist ? Re.artist + " · " : ""}#${Re.id}`, et === "error" ? "ppp-warn" : "")), Ut.append(Te, vl(nn || "", nn === "" ? "♪" : "", ""), on), Q.append(Ut);
      }
      U.push(Q), _.more && U.push(Ie("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !Ne.value && N.length && (Ne.value = ((se = _.songs.find((Re) => Re.id === N[0])) == null ? void 0 : se.artist) || "");
      const re = N.length === 0 ? "release" : N.length === 1 ? "single" : N.length <= 6 ? "EP" : "album", at = Pn(N.length ? `Sign and release this ${re} · ${N.length} ${N.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void we(P), "primary");
      at.disabled = !N.length || !!s, U.push(Me, Ne, De), N.length && U.push(kt(_.songs)), U.push(at);
    }
    if (s && U.push(Ie("p", s, "ppp-cyan")), o && !a && U.push(Ie("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), de(P), (ae == null ? void 0 : ae.for) === P && ae.list.length) {
      U.push(Ie("p", "Your releases", "ppp-featured__h"));
      for (const Q of ae.list) {
        const re = Ie("div", "", "ppp-release-row"), at = Ie("span", "", "ppp-release-row__t"), Re = BigInt(/^\d{1,12}$/.test(Q.price ?? "") ? Q.price : "0"), ot = Re > 0n ? ` · ${sa(Re)} STX · ${(Q.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (at.append(Ie("b", Q.title), Ie("span", `${Ly(Q)} · added by ${Q.added.toLocaleString()} ${Q.added === 1 ? "player" : "players"}${ot}`)), re.append(at, Tr("release-link:" + Q.id, "Copy link", () => Ce(Q.id), "tiny", e.changed)), n.sales) {
          const et = Pn("Price", () => F(Q.id, "price", Re > 0n ? sa(Re) : ""), "tiny");
          et.setAttribute("aria-expanded", String((ye == null ? void 0 : ye.id) === Q.id && ye.what === "price")), re.append(et);
        }
        if (n.copies && e.copies) {
          const et = Pn("Send copies", () => F(Q.id, "copies"), "tiny");
          et.setAttribute("aria-expanded", String((ye == null ? void 0 : ye.id) === Q.id && ye.what === "copies")), re.append(et);
        }
        if (U.push(re), (ye == null ? void 0 : ye.id) !== Q.id) continue;
        const Ut = Ie("div", "", "ppp-release-way");
        if (ye.what === "price" && n.sales) {
          const et = Pn("Sign this price", () => void te(P, Q), "primary");
          et.disabled = !!s, Ut.append(
            Ie("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            We,
            et
          );
        } else ye.what === "copies" && n.copies && e.copies && Ut.append(...e.copies(P, { id: Q.id, title: Q.title }));
        Ut.childNodes.length && U.push(Ut);
      }
    }
    return U;
  }
  const Je = () => t === !0 && (!!(a != null && a.view) && !a.dismissed || !!(_ != null && _.songs) && !!e.main()), Nt = () => t ? M() : [];
  return { sync: H, albums: Z, banner: Be, manage: Oe, fold: le, wantsArt: Je, enabled: () => t === !0, all: Nt, isArchived: (P) => w().has(P) || Nt().some((U) => U.id === P && U.hidden), putAway: (P, U) => A(U ? "hide" : "show", P), removeAlbum: (P) => A("remove", P), note: () => o, busy: () => S };
}
const Bd = "xtrata.radio.replace.v1", Xn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Fs = (e, t, n = "") => {
  const r = Xn("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Cy = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function KC(e) {
  let n = (() => {
    try {
      const S = JSON.parse(e.store.get(Bd) || "null");
      return S && typeof S.old == "string" ? S : null;
    } catch {
      return null;
    }
  })();
  const r = (S) => {
    n = S, e.store.set(Bd, S ? JSON.stringify(S) : null), e.changed();
  };
  let s = null, o = !1, i = "", a = !1;
  function c(S) {
    o || (s == null ? void 0 : s.for) === S && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(S) + "&limit=1").then(
      (g) => {
        s = { for: S, n: Number.isSafeInteger(g == null ? void 0 : g.total) ? g.total : null, at: Date.now() };
      },
      () => {
        s = { for: S, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, h = () => !!(n != null && n.removed);
  function u(S) {
    S.listening && (i = "", r({ old: S.listening }));
  }
  const m = () => {
    i = "", r(null);
  };
  function w(S) {
    var C;
    if (!n) return null;
    n.removed && S.listening === n.old && (n = { old: n.old }, e.store.set(Bd, JSON.stringify(n)));
    const g = [], k = (G, Y) => g.push(Xn("p", `Replacing your old player · step ${G} of 3 · ${Y}`, "ppp-cyan")), B = () => Fs("Stop · keep my old player", m, "quiet");
    if (S.listening && S.listening !== n.old) {
      if (!n.removed)
        return m(), null;
      g.push(Xn("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), S.phrase && !S.backedUp ? g.push(Xn("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Fs("Back up my player · 24 words", e.backup, "primary")) : S.backedUp && g.push(Xn("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const G = S.passkeyName ? `the one called “${S.passkeyName}”` : "the newest one";
      return g.push(Xn("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${G}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), g.push(Fs("Done", m, "quiet")), g;
    }
    if (!S.listening || n.removed)
      return n.removed ? (k(3, "claim your new player"), g.push(Xn("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), g.push(Fs("Hide this", m, "quiet")), g) : null;
    if (c(n.old), S.step === "locked" || S.step === "intro")
      return k(1, "empty it"), g.push(Xn("p", "Unlock your old player so it can be emptied."), Fs("Unlock my old player", e.unlock, "primary"), B()), g;
    const M = e.keepBoth(S), A = (G) => (k(1, "empty it"), g.push(Xn("p", G, "ppp-warn")), M && g.push(Fs("Keep both players instead", () => {
      m(), M();
    }, "primary")), g.push(B()), g);
    if (S.slot !== 0) return A("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return k(1, "empty it"), g.push(Xn("p", "Checking what this player has…", "ppp-mute"), B()), g;
    if (s.n === null) return A("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return A(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((C = S.award) == null ? void 0 : C.state) === "claimed" && S.award.holds !== !1) return A("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (S.depositPending || S.entries.some((G) => ["prepared", "signed", "unknown", "pending"].includes(String(G.status))))
      return k(1, "empty it"), g.push(Xn("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), B()), g;
    if (S.balance === void 0)
      return k(1, "empty it"), g.push(Xn("p", "Checking what it holds…", "ppp-mute"), B()), g;
    if (S.balance > e.dust(S))
      return k(1, "empty it"), g.push(Xn("p", `It holds ${Cy(S.balance)} STX. Send it back${S.returnTo ? ` to ${e.who(S.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), S.returnTo || S.gift ? g.push(Fs("Send everything back", e.returnAll, "primary")) : g.push(Xn("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Fs("Connect Stacks wallet", ip, "primary")), g.push(B()), g;
    k(2, "remove it from this device"), g.push(Xn("p", S.balance > 0n ? `Empty ✓ (the ${Cy(S.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), g.push(Xn("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const $ = Fs(a ? "Check the box below…" : "Remove my old player", () => {
      a || (a = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (G) => {
        i = /cancel/i.test((G == null ? void 0 : G.message) || "") ? "" : (G == null ? void 0 : G.message) || "It was not removed.";
      }).finally(() => {
        a = !1, e.changed();
      }));
    }, "primary");
    return $.disabled = a || !!S.busy, g.push($, B()), i && g.push(Xn("p", i, "ppp-warn")), g;
  }
  return { active: d, claiming: h, start: u, stop: m, lines: w };
}
const Ty = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, XC = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, YC = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, By = { cd: "CD", vinyl: "Vinyl" }, _d = 1e4, Md = { description: 1e3, credits: 1e3, genre: 40 }, ge = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Hn = (e, t, n, r) => {
  const s = ge("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, qC = 5 * 6e4, Nd = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), WC = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", _y = { single: "Single", ep: "EP", album: "Album" }, ac = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Pd = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= G1 && r <= K1 ? r.toString() : null;
}, ZC = (e) => e === "0" ? "" : ac(e).replace(/ STX$/, ""), ni = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, JC = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Hd = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale" });
function QC(e, t) {
  let n, r = null, s = null, o = null, i = !1, a = !1, c = !1, d = !1, h = null, u = -1 / 0, m = !1, w, S = "closed", g = Hd(), k = null, B = "", M = "", A = "", $ = null, C = 0, G = "";
  Ic(() => {
    r != null && r.length && (C++, We());
  });
  const Y = () => {
    C++, We();
  }, J = (F) => {
    F !== w && (w = F, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: F } })));
  };
  async function X(F) {
    var we, Fe, _t, kt;
    if (m) return;
    m = !0;
    const [te, Ce, pe, de] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(F)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(F)}`),
      h ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      S !== "closed" ? t.json(`/radio/release/images?wallet=${encodeURIComponent(F)}`) : Promise.resolve(null)
    ]);
    if (m = !1, F === n) {
      if (u = t.now(), te.status === "fulfilled" && Array.isArray((we = te.value) == null ? void 0 : we.songs) ? (r = te.value.songs.filter((le) => Number.isSafeInteger(le == null ? void 0 : le.id) && typeof (le == null ? void 0 : le.title) == "string").map((le) => ({ id: le.id, title: le.title, artist: typeof le.artist == "string" ? le.artist : "" })), i = !1) : i = !0, Ce.status === "fulfilled" && Array.isArray((Fe = Ce.value) == null ? void 0 : Fe.releases) ? (s = Ce.value.releases, a = !1) : a = !0, pe.status === "fulfilled" && pe.value) {
        const le = /* @__PURE__ */ new Map();
        for (const Je of Array.isArray((_t = pe.value) == null ? void 0 : _t.tracks) ? pe.value.tracks : []) {
          const Nt = Number(Je == null ? void 0 : Je.id);
          Number.isSafeInteger(Nt) && le.set(Nt, { plays: Number.isFinite(Je == null ? void 0 : Je.paid_plays) ? Je.paid_plays : null, likes: Number.isFinite(Je == null ? void 0 : Je.onchain_likes) ? Je.onchain_likes : null });
        }
        h = le, c = !1;
      } else pe.status === "rejected" && (c = !0);
      de.status === "fulfilled" && de.value ? Array.isArray((kt = de.value) == null ? void 0 : kt.images) ? (o = de.value.images.filter((le) => Number.isSafeInteger(le)), d = !1) : d = !0 : de.status === "rejected" && (d = !0), C++, t.changed();
    }
  }
  const b = () => {
    u = -1 / 0, t.changed();
  }, E = (F) => /Cancelled in the listening wallet|cancel/i.test((F == null ? void 0 : F.message) ?? "");
  async function D(F, te) {
    var Ce;
    if (!B) {
      if (!t.signEdition) {
        A = "Signing is not available here.", Y();
        return;
      }
      B = F, A = "", M = "", Y();
      try {
        return await te();
      } catch (pe) {
        A = E(pe) ? "Not signed. Nothing changed." : (pe == null ? void 0 : pe.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        B = "", (Ce = t.show) == null || Ce.call(t, "masters"), Y();
      }
    }
  }
  function H() {
    const F = g, te = Number(F.size), Ce = F.free ? "0" : Pd(F.price), pe = (we) => (A = we, Y(), null);
    if (!F.tracks.length) return pe("Choose at least one song.");
    if (!F.title.trim()) return pe("Give it a title.");
    if (F.cover === null) return pe("Choose a cover.");
    if (!Number.isSafeInteger(te) || te < 1 || te > _d) return pe(`Copies: 1 to ${_d.toLocaleString()}.`);
    if (Ce === null) return pe("A price is free, or 0.1 to 1,000 STX.");
    const de = Object.fromEntries(["genre", "description", "credits"].map((we) => [we, F[we].trim()]).filter(([, we]) => we));
    return {
      draft: { artist: n, title: F.title.trim(), format: F.format, tracks: F.tracks, cover: F.cover, explicit: [], size: te, notes: de },
      terms: { price: Ce, status: F.start, inShop: F.inShop }
    };
  }
  async function Z() {
    const F = H();
    if (!(!F || B)) {
      B = "Checking your edition…", A = "", Y();
      try {
        k = await t.json("/radio/release/edition/prepare", Nd({ draft: F.draft })), S = "review";
      } catch (te) {
        A = (te == null ? void 0 : te.message) || "Your edition could not be checked just now.";
      } finally {
        B = "", Y();
      }
    }
  }
  async function K() {
    var pe;
    const F = H();
    if (!F || !k) return;
    const te = k.content, Ce = await D("Waiting for your player…", async () => {
      var we;
      (we = t.show) == null || we.call(t, "you");
      const de = await t.signEdition("create", te, F.terms);
      return B = "Saving your edition…", Y(), t.json("/radio/release/edition/create", Nd({ content: de.content, signature: de.signature, terms: de.terms, termsSignature: de.termsSignature }));
    });
    if (!Ce) {
      A && /changed since|would now be/.test(A) && (S = "form");
      return;
    }
    M = `Made ✓ ${((pe = Ce == null ? void 0 : Ce.edition) == null ? void 0 : pe.label) ?? k.name}. ${F.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, S = "closed", g = Hd(), k = null, b();
  }
  async function Be(F, te) {
    var Fe, _t;
    const Ce = F.edition, pe = { price: Ce.terms.price, status: Ce.terms.status, inShop: Ce.terms.inShop, ...te }, de = await D("Waiting for your player…", async () => {
      var le;
      (le = t.show) == null || le.call(t, "you");
      const kt = await t.signEdition("terms", Ce.content, pe);
      return B = "Saving…", Y(), t.json("/radio/release/edition/terms", Nd({ request: kt.terms, signature: kt.termsSignature }));
    });
    if (!de) return;
    $ = null;
    const we = ((_t = (Fe = de == null ? void 0 : de.edition) == null ? void 0 : Fe.terms) == null ? void 0 : _t.status) ?? pe.status;
    M = we === "ended" ? `${Ce.label} has ended. No more copies will be sold.` : `Saved ✓ ${Ce.label}: ${ac(pe.price)}, ${we === "on-sale" ? "on sale" : "paused"}${pe.inShop ? ", in the shop" : ""}.`, b();
  }
  function ke(F) {
    const te = ge("span", "mst-art"), Ce = F ? fi(String(F)) : "";
    if (Ce) {
      const pe = document.createElement("img");
      pe.src = Ce, pe.alt = "", pe.decoding = "async", te.append(pe);
    }
    return te;
  }
  function Oe(F) {
    const te = ge("li", "mst-song"), Ce = Hn("mst-play", "", () => t.play(F.id));
    Ce.setAttribute("aria-label", `Play ${F.title}`);
    const pe = ge("span", "mst-txt");
    pe.append(ge("b", "", F.title), ge("small", "", [F.artist, `#${F.id}`].filter(Boolean).join(" · ")));
    const de = h == null ? void 0 : h.get(F.id), we = ge("span", "mst-stats");
    return h && de ? (we.append(ge("span", "", de.plays === null ? "▶ –" : `▶ ${de.plays.toLocaleString()}`), ge("span", "", de.likes === null ? "♥ –" : `♥ ${de.likes.toLocaleString()}`)), we.title = `${de.plays === null ? "Paid plays unavailable" : ni(de.plays, "paid play")} · ${de.likes === null ? "likes unavailable" : ni(de.likes, "like")}`) : (c || h) && we.append(ge("span", "mst-mute", "Plays unavailable")), Ce.append(ke(F.id), pe, we), te.append(Ce), te;
  }
  function _(F) {
    var we;
    const te = ge("li", "mst-rel"), Ce = ge("span", "mst-txt"), pe = F.tracks.length;
    Ce.append(ge("b", "", F.title), ge("small", "", `${WC(pe)} · ${ni(pe, "song")}`));
    const de = ge("span", "mst-facts");
    return de.append(ge("span", "mst-price", ac(F.price))), F.price !== "0" && de.append(ge("span", "", `${ni(F.sold, "sold", "sold")}`)), de.append(ge("span", "", `In ${ni(F.added, "player")}`)), te.append(ke(F.cover ?? ((we = F.tracks[0]) == null ? void 0 : we.id)), Ce, de), te;
  }
  function N(F) {
    const te = F.edition, Ce = te.content, pe = te.terms, de = ge("li", "mst-ed");
    de.dataset.ed = F.id;
    const we = ge("div", "mst-rel"), Fe = ge("span", "mst-txt");
    Fe.append(ge("b", "", Ce.title), ge("small", "", `${te.name} · ${By[Ce.format]} · ${_y[Ce.kind]} · ${ni(Ce.tracks.length, "song")}`));
    const _t = ge("span", "mst-facts");
    _t.append(ge("span", "mst-price", ac(pe.price)), ge("span", "", `${te.sold.toLocaleString()} of ${Ce.size.toLocaleString()} sold`));
    const kt = pe.status === "ended" ? JC[pe.endedReason ?? "artist"] : pe.status === "on-sale" ? pe.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (_t.append(ge("span", `mst-state mst-${pe.status}`, kt)), we.append(ke(Ce.cover), Fe, _t), de.append(we), pe.status === "ended") return de;
    const le = ge("div", "mst-acts"), Je = !!B;
    if (($ == null ? void 0 : $.id) === F.id && $.step === "price") {
      const Nt = ge("label", "mst-inline"), Yt = ge("input", "mst-in");
      Yt.inputMode = "decimal", Yt.value = $.price, Yt.dataset.k = `price-${F.id}`, Yt.placeholder = "0 = free", Yt.setAttribute("aria-label", "New price in STX (0 for free)"), Yt.oninput = () => {
        $ && ($.price = Yt.value);
      }, Nt.append(Yt, ge("span", "mst-unit", "STX")), le.append(Nt, Hn("mst-go", "Sign new price", () => {
        const sn = ($ == null ? void 0 : $.price.trim()) ?? "", Ct = sn === "" || sn === "0" ? "0" : Pd(sn);
        if (Ct === null) {
          A = "A price is free (0), or 0.1 to 1,000 STX.", Y();
          return;
        }
        Be(F, { price: Ct });
      }, `save-${F.id}`), Hn("mst-ghost", "Keep it", () => {
        $ = null, Y();
      }));
    } else ($ == null ? void 0 : $.id) === F.id && $.step === "end" ? le.append(
      ge("span", "mst-warn", `End it for good? The ${te.remaining.toLocaleString()} unsold ${te.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      Hn("mst-danger", "End for good", () => void Be(F, { status: "ended" })),
      Hn("mst-ghost", "Keep it", () => {
        $ = null, Y();
      })
    ) : le.append(
      Hn("mst-ghost", "Change price", () => {
        $ = { id: F.id, step: "price", price: ZC(pe.price) || "0" }, A = "", Y();
      }, `price-open-${F.id}`),
      Hn("mst-ghost", pe.status === "on-sale" ? "Pause" : "Put on sale", () => void Be(F, { status: pe.status === "on-sale" ? "paused" : "on-sale" })),
      Hn("mst-ghost", pe.inShop ? "Take out of shop" : "Put in shop", () => void Be(F, { inShop: !pe.inShop })),
      Hn("mst-ghost mst-end", "End…", () => {
        $ = { id: F.id, step: "end", price: "" }, A = "", Y();
      })
    );
    for (const Nt of le.querySelectorAll("button")) Nt.disabled = Je;
    return de.append(le), de;
  }
  function ae(F, te, Ce) {
    const pe = ge("div", "mst-f"), de = ge("span", "mst-fl", F);
    return pe.append(de, Ce), te && pe.append(ge("small", "mst-hint", te)), pe;
  }
  function Me(F, te, Ce = "", pe = !1) {
    const de = ge(pe ? "textarea" : "input", "mst-in");
    return de.maxLength = te, de.value = String(g[F]), de.placeholder = Ce, de.dataset.k = `d-${F}`, de.oninput = () => {
      g[F] = de.value;
    }, de;
  }
  function Ne(F, te) {
    const Ce = ge("div", "mst-seg");
    Ce.setAttribute("role", "radiogroup");
    for (const [pe, de] of te) {
      const we = Hn("mst-segb", de, () => {
        g[F] = pe, Y();
      }, `d-${F}-${pe}`);
      we.setAttribute("role", "radio"), we.setAttribute("aria-checked", String(g[F] === pe)), Ce.append(we);
    }
    return Ce;
  }
  function De() {
    var Ct;
    const F = ge("section", "mst-make");
    if (F.setAttribute("aria-label", "Make an edition"), S === "review" && k) {
      const P = k.content, U = g, se = U.free ? "Free" : ac(Pd(U.price) ?? "x");
      F.append(ge("h4", "mst-mh", "Check your edition"));
      const Q = ge("div", "mst-rel"), re = ge("span", "mst-txt");
      re.append(ge("b", "", P.title), ge("small", "", `${k.name} · ${By[P.format]} · ${_y[P.kind]}`)), Q.append(ke(P.cover), re);
      const at = ge("ol", "mst-tl");
      for (const Ut of P.tracks) at.append(ge("li", "", ((Ct = r == null ? void 0 : r.find((et) => et.id === Ut)) == null ? void 0 : Ct.title) ?? `#${Ut}`));
      const Re = ge("ul", "mst-sum");
      for (const Ut of [
        `${P.size.toLocaleString()} ${P.size === 1 ? "copy" : "copies"}, numbered 1 to ${P.size.toLocaleString()}. One per player.`,
        `${se}${se === "Free" ? "" : " each, paid straight to this player"}. ${U.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${U.inShop ? ", in the Xtrata record shop" : ""}.`,
        P.art.length ? `Includes ${ni(P.art.length, "piece")} of artwork this player holds.` : "",
        "Once signed, the songs, cover, format, size and notes are fixed for good, like a pressing. Only the price, pausing and ending can change."
      ].filter(Boolean)) Re.append(ge("li", "", Ut));
      F.append(Q, at, Re, ge("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const ot = ge("div", "mst-acts");
      return ot.append(Hn("mst-go", "Sign in my player", () => void K(), "sign"), Hn("mst-ghost", "Back", () => {
        S = "form", k = null, A = "", Y();
      })), F.append(ot), F;
    }
    F.append(ge("h4", "mst-mh", "New edition"));
    const te = ge("ol", "mst-pick");
    for (const P of r ?? []) {
      const U = g.tracks.indexOf(P.id), se = Hn(`mst-pk${U >= 0 ? " on" : ""}`, "", () => {
        g.tracks = U >= 0 ? g.tracks.filter((re) => re !== P.id) : [...g.tracks, P.id], g.cover !== null && !g.tracks.includes(g.cover) && !(o ?? []).includes(g.cover) && (g.cover = null), g.cover === null && g.tracks.length && !(o ?? []).length && (g.cover = g.tracks[0]), A = "", Y();
      }, `pick-${P.id}`);
      se.setAttribute("aria-pressed", String(U >= 0)), se.append(ge("span", "mst-no", U >= 0 ? String(U + 1) : "+"), ke(P.id), ge("span", "mst-pkt", P.title));
      const Q = ge("li");
      Q.append(se), te.append(Q);
    }
    F.append(ae("Songs", "Tap them in the order they play. Tap again to take one out.", te)), F.append(ae("Title", "", Me("title", 60, "Name of the release"))), F.append(ae("Format", "CD and vinyl are separate editions, each numbered on its own.", Ne("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const Ce = ge("div", "mst-covers"), pe = [.../* @__PURE__ */ new Set([...g.tracks, ...o ?? []])];
    for (const P of pe) {
      const U = Hn(`mst-cv${g.cover === P ? " on" : ""}`, "", () => {
        g.cover = P, A = "", Y();
      }, `cover-${P}`);
      U.setAttribute("aria-pressed", String(g.cover === P)), U.setAttribute("aria-label", g.tracks.includes(P) ? `Cover: the artwork of song #${P}` : `Cover: image #${P}`), U.append(ke(P), ge("small", "", `#${P}`)), Ce.append(U);
    }
    const de = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : pe.length ? "Covers must be held by this player." : "Choose a song first. Covers must be held by this player.";
    F.append(ae("Cover", de, Ce));
    const we = Me("size", 5);
    we.inputMode = "numeric", F.append(ae("Copies", `1 to ${_d.toLocaleString()}. Each copy is numbered. Fixed for good.`, we));
    const Fe = ge("div", "mst-inline"), _t = ge("label", "mst-check"), kt = ge("input");
    if (kt.type = "checkbox", kt.checked = g.free, kt.dataset.k = "d-free", kt.onchange = () => {
      g.free = kt.checked, Y();
    }, _t.append(kt, document.createTextNode(" Free")), !g.free) {
      const P = Me("price", 12, "1");
      P.inputMode = "decimal", Fe.append(P, ge("span", "mst-unit", "STX"));
    }
    Fe.append(_t), F.append(ae("Price each", "Free, or 0.1 to 1,000 STX, paid straight to this player. You can change it later.", Fe));
    const le = ge("details", "mst-more");
    le.dataset.k = "d-more", le.append(
      ge("summary", "", "Notes (optional)"),
      ae("Genre", "", Me("genre", Md.genre, "e.g. Chiptune")),
      ae("About it", "", Me("description", Md.description, "A few words for the shop", !0)),
      ae("Credits", "", Me("credits", Md.credits, "Who made it", !0))
    ), (g.genre || g.description || g.credits) && (le.open = !0), F.append(le);
    const Je = ge("label", "mst-check"), Nt = ge("input");
    Nt.type = "checkbox", Nt.checked = g.inShop, Nt.dataset.k = "d-shop", Nt.onchange = () => {
      g.inShop = Nt.checked;
    }, Je.append(Nt, document.createTextNode(" List it in the Xtrata record shop")), F.append(ae("Start", "", Ne("start", [["on-sale", "On sale"], ["paused", "Paused"]])), Je);
    const Yt = ge("div", "mst-acts"), sn = Hn("mst-go", "Check edition", () => void Z(), "check");
    return sn.disabled = !!B, Yt.append(sn, Hn("mst-ghost", "Cancel", () => {
      S = "closed", A = "", Y();
    })), F.append(Yt), F;
  }
  function We() {
    var kt;
    const F = JSON.stringify([C, n, !!r, i, a]);
    if (F === G && e.childElementCount) return;
    G = F;
    const te = document.activeElement, Ce = te && e.contains(te) ? te.dataset.k : void 0, pe = te instanceof HTMLInputElement || te instanceof HTMLTextAreaElement ? [te.selectionStart, te.selectionEnd] : null, de = (kt = e.querySelector('[data-k="d-more"]')) == null ? void 0 : kt.open, we = [];
    if (we.push(ge("p", "mst-lead", "You hold the master of these songs. Every play of them, by anyone on Xtrata, pays this player.")), i && !r) {
      const le = ge("p", "mst-warn", "Your masters could not be read just now. ");
      le.append(Hn("mst-again", "Try again", b)), we.push(le);
    } else if (r) {
      const le = ge("ol", "mst-songs");
      for (const Je of r) le.append(Oe(Je));
      we.push(ge("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`), le);
    }
    if (we.push(ge("h3", "mst-h", "Your editions")), B && we.push(ge("p", "mst-work", B)), A && we.push(ge("p", "mst-warn", A)), M && !B && we.push(ge("p", "mst-ok", M)), S !== "closed" && (r != null && r.length)) we.push(De());
    else if (r != null && r.length) {
      const le = Hn("mst-go mst-new", "Make an edition", () => {
        S = "form", M = "", A = "", (o === null || d) && t.json(`/radio/release/images?wallet=${encodeURIComponent(n)}`).then((Je) => {
          o = Array.isArray(Je == null ? void 0 : Je.images) ? Je.images : [], d = !Array.isArray(Je == null ? void 0 : Je.images);
        }, () => {
          d = !0;
        }).finally(Y), Y();
      }, "new");
      t.signEdition || (le.disabled = !0), we.push(le);
    }
    const Fe = (s ?? []).filter((le) => le.edition), _t = (s ?? []).filter((le) => !le.edition);
    if (a && !s) we.push(ge("p", "mst-warn", "Your editions could not be read just now."));
    else if (Fe.length) {
      const le = ge("ol", "mst-eds");
      for (const Je of Fe) le.append(N(Je));
      we.push(le);
    } else s && S === "closed" && we.push(ge("p", "mst-mute", "None yet. Turn your masters into a single, EP or album: a numbered edition on CD or vinyl, with a price, for the Xtrata record shop."));
    if (_t.length) {
      const le = ge("ol", "mst-rels");
      for (const Je of _t) le.append(_(Je));
      we.push(ge("h3", "mst-h", "Earlier releases"), le);
    }
    if (e.replaceChildren(...we), de) {
      const le = e.querySelector('[data-k="d-more"]');
      le && (le.open = !0);
    }
    if (Ce) {
      const le = e.querySelector(`[data-k="${CSS.escape(Ce)}"]`);
      if (le == null || le.focus(), pe && (le instanceof HTMLInputElement || le instanceof HTMLTextAreaElement))
        try {
          le.setSelectionRange(pe[0], pe[1]);
        } catch {
        }
    }
  }
  function ye(F) {
    if (F !== n && (n = F, r = null, s = null, o = null, i = a = d = !1, u = -1 / 0, S = "closed", g = Hd(), k = null, $ = null, M = A = "", C++, e.replaceChildren()), !F) {
      J(!1);
      return;
    }
    !m && !B && t.now() - u > qC && X(F), J(!!(r != null && r.length)), r != null && r.length && We();
  }
  return { render: ye };
}
const It = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, qr = (e, t, n, r) => {
  const s = It("button", e, t);
  return s.type = "button", s.onclick = n, r && s.setAttribute("aria-label", r), s;
}, eT = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, tT = (e) => String(e).padStart(2, "0");
function nT(e) {
  const t = It("section", "rk");
  t.setAttribute("aria-label", "Your albums");
  let n = null, r = !1, s = !1, o = "";
  const i = (g, k) => {
    const B = It("span", k), M = e.art(g);
    return M ? B.style.backgroundImage = `url("${M.replace(/"/g, "%22")}")` : B.style.background = `hsl(${eT(g.id)} 45% 32%)`, B;
  };
  function a(g) {
    const k = qr(`rk-sp${g.playing ? " is-on" : ""}${n === g.key ? " is-out" : ""}`, "", () => d(g.key), `${g.title}${g.by ? ", " + g.by : ""}${g.playing ? ", playing now" : ""}`);
    return k.append(i(g, "rk-sp-art"), It("span", "rk-sp-t", g.title), ...g.by ? [It("span", "rk-sp-b", g.by)] : []), k.setAttribute("aria-expanded", String(n === g.key)), k;
  }
  function c(g) {
    const k = qr(`rk-lp${g.playing ? " is-on" : ""}${n === g.key ? " is-out" : ""}`, "", () => d(g.key), `${g.title}${g.by ? ", " + g.by : ""}, vinyl${g.playing ? ", playing now" : ""}`);
    return k.append(i(g, "rk-lp-art")), k.setAttribute("aria-expanded", String(n === g.key)), k;
  }
  function d(g) {
    if (n === g) {
      n = null, w(!0);
      return;
    }
    n = g, r = !1, s = !1, w(!0), requestAnimationFrame(() => {
      var k;
      return (k = t.querySelector(".rk-out")) == null ? void 0 : k.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function h(g) {
    const k = It("div", `rk-out rk-${g.format}`), B = It("div", "rk-stage"), M = It("div", `rk-card${r ? " is-back" : ""}`), A = It("div", "rk-face rk-front");
    g.format === "vinyl" && A.append(It("span", "rk-disc")), A.append(i(g, "rk-front-art")), g.format === "cd" && A.append(It("span", "rk-hinge")), g.copy && A.append(It("span", "rk-sticker", `${g.copy} · ${g.format === "vinyl" ? "Vinyl" : "CD"}`));
    const $ = It("div", "rk-face rk-back");
    $.append(It("b", "rk-back-t", g.title), It("span", "rk-back-b", [g.by, g.copy].filter(Boolean).join(" · ")));
    const C = It("ol", "rk-songs");
    g.songs.forEach((J, X) => {
      const b = It("li");
      b.append(qr("rk-song", "", () => e.play(g, J.id), `Play ${J.title}`)), b.firstChild.append(It("span", "rk-n", tT(X + 1)), It("span", "rk-st", J.title), It("span", "rk-go", "▶")), C.append(b);
    }), $.append(C, It("span", "rk-mark", "XTRATA MUSIC")), M.append(A, $);
    let G = null;
    M.addEventListener("touchstart", (J) => {
      var X;
      G = ((X = J.touches[0]) == null ? void 0 : X.clientX) ?? null;
    }, { passive: !0 }), M.addEventListener("touchend", (J) => {
      var b;
      const X = (b = J.changedTouches[0]) == null ? void 0 : b.clientX;
      G !== null && X !== void 0 && Math.abs(X - G) > 50 && u(), G = null;
    }), A.addEventListener("click", () => u()), B.append(M);
    const Y = It("div", "rk-acts");
    Y.append(
      qr("rk-play", g.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(g)),
      ...g.playing ? [qr("rk-btn", "Back to the radio", () => e.stop(g))] : [],
      qr("rk-btn rk-turn", r ? "Front" : "Turn over", () => u()),
      qr("rk-btn", "Put away", () => {
        n = null, e.archive(g, !0), w(!0);
      })
    );
    for (const J of Y.querySelectorAll("button")) J.textContent === "Put away" && (J.disabled = e.busy());
    return k.append(B, Y, qr("rk-close", "✕", () => {
      n = null, w(!0);
    }, "Put it back on the rack")), k;
  }
  function u() {
    var k;
    r = !r, (k = t.querySelector(".rk-card")) == null || k.classList.toggle("is-back", r);
    const g = t.querySelector(".rk-turn");
    g && (g.textContent = r ? "Front" : "Turn over");
  }
  function m(g) {
    const k = It("div", "rk-arc");
    if (!g.length)
      return k.append(It("p", "rk-mute", "Nothing put away.")), k;
    for (const B of g) {
      const M = It("div", "rk-arc-row"), A = It("span", "rk-arc-t");
      A.append(It("b", "", B.title), It("small", "", [B.by, B.format === "vinyl" ? "Vinyl" : "", B.copy].filter(Boolean).join(" · "))), M.append(i(B, "rk-arc-art"), A, qr("rk-btn", "Back on the rack", () => e.archive(B, !1))), B.removable && M.append(qr("rk-btn rk-rm", "Remove", () => e.remove(B), `Remove ${B.title} from your player`));
      for (const $ of M.querySelectorAll("button")) $.disabled = e.busy();
      k.append(M);
    }
    return k.append(It("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), k;
  }
  function w(g = !1) {
    const k = e.albums(), B = JSON.stringify([k.map((E) => [E.key, E.archived, E.playing, E.copy, !!e.art(E)]), n, s, e.note(), e.busy()]);
    if (!g && B === o) return;
    o = B;
    const M = k.filter((E) => !E.archived), A = k.filter((E) => E.archived);
    n && !M.some((E) => E.key === n) && (n = null);
    const $ = [], C = It("div", "rk-head");
    if (C.append(It("h3", "rk-h", "Your albums")), A.length || s) {
      const E = qr("rk-arc-btn", `Archived (${A.length})`, () => {
        s = !s, n = null, w(!0);
      });
      E.setAttribute("aria-expanded", String(s)), C.append(E);
    }
    $.push(C);
    const G = e.note();
    G && $.push(It("p", "rk-warn", G)), s && $.push(m(A));
    const Y = M.filter((E) => E.format === "cd"), J = M.filter((E) => E.format === "vinyl");
    M.length || $.push(It("p", "rk-mute", A.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet."));
    const X = (E, D, H, Z) => {
      if (!D.length) return;
      const K = It("div", `rk-shelf ${Z}`);
      K.setAttribute("role", "list"), K.setAttribute("aria-label", E);
      for (const ke of D) {
        const Oe = H(ke);
        Oe.setAttribute("role", "listitem"), K.append(Oe);
      }
      $.push(It("p", "rk-lab", `${E} · ${D.length.toLocaleString()}`), K);
      const Be = D.find((ke) => ke.key === n);
      Be && $.push(h(Be));
    };
    X("CDs", Y, a, "rk-cds"), X("Vinyl", J, c, "rk-crate");
    const b = [...t.querySelectorAll(".rk-shelf")].map((E) => E.scrollLeft);
    t.replaceChildren(...$), [...t.querySelectorAll(".rk-shelf")].forEach((E, D) => {
      b[D] && (E.scrollLeft = b[D]);
    });
  }
  function S() {
    return e.albums().length ? (w(), t) : null;
  }
  return { render: S };
}
const rT = [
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
function sT(e) {
  for (const [t, n] of rT) if (n.test(e)) return t;
  return null;
}
const X1 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), Y1 = (e) => /Android/.test(e);
function oT(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : X1(t) ? "x-safari-" + n.href : Y1(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const iT = (e) => X1(e) ? "Safari" : Y1(e) ? "Chrome" : "your browser", oa = "Xtrata Music player", aT = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function My(e, t = (n) => n) {
  var o, i, a;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: oa, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((c) => !!c))];
  for (const c of s) {
    const d = e.standIn === c && aT.has(e.step);
    r.push({
      action: "linked",
      main: c,
      label: `${oa} · ${t(c)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(c)}.`
    });
  }
  if ((a = e.gate) != null && a.passkeyOnly && e.solo)
    switch (e.step) {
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
const Ud = "xtrata.radio.novice", q1 = "xtrata.radio.novice.previewed.v1", Ny = 6 * 6e4;
function cT(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Ud, r), n = r;
    else {
      if (r === "0")
        return t.set(Ud, null), { on: !1, preview: !1 };
      n = t.get(Ud);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const lT = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, Py = (e) => lT.test(e ?? ""), uT = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, dT = {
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
}, fT = (e, t) => dT[e] ?? t;
function hT(e, t) {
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
const pT = "Make your player once, with Face ID or your fingerprint, and the music starts.", gT = "Checking your player…", Yf = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function W1(e) {
  try {
    const t = JSON.parse(e.get(q1) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function yT(e, t) {
  const n = W1(e).filter((r) => r !== t);
  n.push(t), e.set(q1, JSON.stringify(n.slice(-50)));
}
function Od(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Yf(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Yf();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > Ny ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > Ny ? { ...e, phase: "done" } : e;
  }
}
const Al = (e) => e.phase === "open" || e.phase === "playing";
function wT(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const mT = [100, 250, 500, 1e3], bT = (e, t = is) => BigInt(e) * rr(t);
function xT(e, t = is, n = 0n) {
  const r = Vs - e - n;
  return r > 0n ? Number(r / rr(t)) : 0;
}
function ST(e, t = is, n = 0n) {
  const r = e === void 0 ? 0 : xT(e, t, n);
  return mT.map((s) => ({ plays: s, stx: bT(s, t), fits: e !== void 0 && s <= r }));
}
const vT = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, AT = (e) => vT[e.unit](e.amount), hn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Ml = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function kT(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${Ml(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${Ml(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${Ml(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function ET(e) {
  let t = null, n = 0, r = "stx";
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
    var w;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const a = ST(i.balance, i.fee, i.incoming);
    s(a);
    const c = wT(i.switches);
    (w = c.find((S) => S.id === r)) != null && w.on || (r = "stx");
    const d = [], h = hn("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(hn("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${Ml(i.playsLeft, "play", "plays")} left.`));
    const u = kT(i.done);
    if (u && d.push(hn("p", "ppp-restock__done", u)), i.arriving)
      d.push(hn("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(hn("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!a.some((S) => S.fits))
      d.push(hn("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const S = hn("div", "ppp-restock__packs");
      S.setAttribute("role", "group"), S.setAttribute("aria-label", "How many plays");
      for (const B of a) {
        const M = hn("button", "ppp-restock__pack" + (B.plays === n ? " is-on" : ""));
        M.type = "button", M.disabled = !B.fits, M.setAttribute("aria-pressed", String(B.plays === n)), M.append(hn("b", "", B.plays.toLocaleString()), hn("span", "", "plays")), M.onclick = () => {
          n = B.plays, o();
        }, S.append(M);
      }
      d.push(S);
      const g = hn("div", "ppp-restock__ways");
      g.setAttribute("role", "group"), g.setAttribute("aria-label", "How to pay");
      for (const B of c) {
        const M = hn("button", "ppp-restock__way" + (B.id === r ? " is-on" : ""));
        M.type = "button", M.disabled = !B.on, M.setAttribute("aria-pressed", String(B.id === r)), M.append(hn("b", "", B.label), hn("span", "", B.on ? B.blurb : "Soon")), M.onclick = () => {
          r = B.id, o();
        }, g.append(M);
      }
      d.push(g);
      const k = a.find((B) => B.plays === n);
      if (k && r === "stx") {
        const B = hn("div", "ppp-restock__pay"), M = AT({ unit: "microSTX", amount: k.stx }), A = hn("p", "ppp-restock__amount");
        A.append("Send ", hn("b", "", M), " to your player:"), B.append(A, hn("p", "ppp-addr-full ppp-restock__addr", i.address));
        const $ = hn("div", "ppp-restock__row");
        $.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => Jr(k.stx), "")), B.append($), B.append(hn("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(B);
      }
    }
    d.push(hn("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const m = hn("button", "quiet ppp-connect__cancel", "Close");
    m.type = "button", m.onclick = () => t == null ? void 0 : t.close(), d.push(m), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = hn("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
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
const Qr = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), $T = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function IT(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: $T(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function LT(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = Qr(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function CT(e, t, n = "", r = 60) {
  const s = Qr(t).split(/\s+/).filter(Boolean), o = Qr(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const a of e) {
    const c = Qr(a.artist), d = Qr(a.title), h = String(a.id);
    if (o && c !== o) continue;
    let u = 0, m = !0;
    for (const w of s) {
      const S = w.replace(/^#/, "");
      if (d.includes(w)) u += d.startsWith(w) ? 0 : 1;
      else if (/^\d+$/.test(S) && h === S) u += 0;
      else if (c.includes(w)) u += 2;
      else if (/^\d+$/.test(S) && h.startsWith(S)) u += 3;
      else {
        m = !1;
        break;
      }
    }
    m && i.push({ s: a, rank: u });
  }
  return i.sort((a, c) => a.rank - c.rank || a.s.id - c.s.id), { songs: i.slice(0, r).map((a) => a.s), total: i.length };
}
const Er = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Hy = 12, TT = 14, Uy = (e) => [...e.trim()].length <= TT;
function BT(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const a = Er("input", "find-q");
  a.type = "search", a.placeholder = "Search songs, artists or #", a.setAttribute("aria-label", "Search all music"), a.autocomplete = "off";
  const c = Er("div", "hint"), d = Er("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), h = Er("ol", "likesList find-list");
  c.setAttribute("role", "status");
  const u = Er("div", "likesTools");
  u.append(a), t.artistsMount ? (e.replaceChildren(u, c, h), t.artistsMount.replaceChildren(d)) : e.replaceChildren(u, c, d, h), a.oninput = () => {
    s = a.value, w();
  };
  function m() {
    r === "loading" || r === "ready" || (r = "loading", w(), t.load().then((S) => {
      n = S, r = "ready", w();
    }, () => {
      r = "failed", w();
    }));
  }
  function w() {
    const S = t.locked();
    if (a.disabled = S, S) {
      if (c.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const $ = Er("button", "find-back", "Back to My player");
        $.type = "button", $.onclick = () => t.leaveAlbum(), c.append(" ", $);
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
      const $ = Er("button", "", "Try again");
      $.type = "button", $.onclick = () => {
        r = "idle", m();
      }, c.append($), d.replaceChildren(), h.replaceChildren();
      return;
    }
    const g = LT(n), k = ($, C, G, Y = "", J = "") => {
      const X = Er("button", "find-chip" + (J ? " " + J : "") + (C ? " is-on" : ""), $);
      return X.type = "button", X.setAttribute("aria-pressed", String(C)), Y && (X.title = Y), X.onclick = G, X;
    }, B = ($, C, G = "") => k(C, Qr($.name) === Qr(o), () => {
      var Y;
      o = Qr($.name) === Qr(o) ? "" : $.name, w(), o && t.artistsMount && ((Y = e.scrollIntoView) == null || Y.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${$.name}’s ${$.songs === 1 ? "song" : `${$.songs} songs`}`, G);
    if (t.grid) {
      const $ = g.filter((Y) => Uy(Y.name)), C = g.filter((Y) => !Uy(Y.name)), G = i ? C : C.filter((Y) => Qr(Y.name) === Qr(o));
      d.replaceChildren(
        ...$.map((Y) => B(Y, Y.name)),
        ...C.length ? [k(i ? "Fewer artists" : `${C.length} more ${C.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, w();
        }, "", "find-more")] : [],
        ...G.map((Y) => B(Y, `${Y.name} · ${Y.songs}`, "find-chip--long"))
      );
    } else {
      const $ = i ? g : g.slice(0, Hy);
      d.replaceChildren(
        ...$.map((C) => B(C, `${C.name} · ${C.songs}`)),
        ...g.length > Hy ? [k(i ? "Fewer artists" : `All ${g.length} artists`, !1, () => {
          i = !i, w();
        })] : []
      );
    }
    const M = CT(n, s, o), A = t.current();
    h.replaceChildren(...M.songs.map(($) => {
      var Y, J;
      const C = Er("li", "lrow" + ($.id === A ? " now" : "")), G = Er("button", "lt", $.title);
      if (G.type = "button", G.title = `Play “${$.title}”${$.artist ? ` by ${$.artist}` : ""}`, G.onclick = () => t.play($.id), (Y = t.explicit) != null && Y.call(t, $.id)) {
        const X = Er("span", "exp", "E");
        X.title = "Explicit lyrics: only plays when you choose it", G.append(" ", X);
      }
      if ((J = t.liked) != null && J.call(t, $.id)) {
        const X = Er("span", "find-liked", "♥");
        X.title = "You like this song", X.setAttribute("role", "img"), X.setAttribute("aria-label", "Liked"), C.append(G, X);
      } else C.append(G);
      return C.append(Er("span", "find-by", `${$.artist ? $.artist + " · " : ""}#${$.id}`)), C;
    })), c.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${g.length.toLocaleString()} artists. Search, or pick an artist.` : M.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : M.total > M.songs.length ? `Showing ${M.songs.length} of ${M.total.toLocaleString()}. Type more to narrow it down.` : `${M.total} ${M.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: m, refresh: w };
}
function _T(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const Oy = (e, t, n) => T1(_1(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), MT = 317, NT = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, PT = 15 * 6e4, HT = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Dd(e, t) {
  return e.standalone ? null : t ? "prompt" : HT(e) ? "ios" : null;
}
const fa = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function UT(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function OT(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const $r = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, DT = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function FT(e, t, n = "safari") {
  const r = OT(n), s = $r("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", fa.title);
  const o = $r("div", "a2hs-card"), i = $r("div", "a2hs-head"), a = $r("img", "a2hs-icon");
  a.src = e, a.alt = "";
  const c = $r("div");
  c.append($r("h2", "", fa.title), $r("p", "", fa.body)), i.append(a, c);
  const d = $r("ol", "a2hs-steps");
  r.steps.forEach((m, w) => {
    const S = $r("li");
    S.append($r("i", "", String(w + 1)), $r("span", "", m)), d.append(S);
  });
  const h = $r("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(DT(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const u = $r("button", "a2hs-close", fa.close);
  return u.type = "button", u.onclick = t, o.append(i, d, u), s.append(o, h), s.onclick = (m) => {
    m.target === s && t();
  }, s;
}
function jT(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Dd(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", fa.label), e.button.title = fa.label, e.button.onclick = () => {
    var a;
    const i = Dd(e.env(), !!t);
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
    i === "ios" && !n && (n = FT(e.icon, s, UT(e.env().userAgent)), e.mount.append(n), (a = n.querySelector(".a2hs-close")) == null || a.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Dd(e.env(), !!t) };
}
const Dy = document.getElementById("ppp");
Dy && RT(Dy);
function RT(e) {
  var gp;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = L2(), s = (l) => e.querySelector(l), o = s(".ppp-frame");
  let i = null;
  const a = async (l, p) => {
    const y = await fetch(l, { cache: "no-store", ...p, signal: AbortSignal.timeout(15e3) }), f = await y.json().catch(() => ({}));
    if (!y.ok) throw new Error((f == null ? void 0 : f.error) || `Request failed (${y.status}).`);
    return f;
  }, c = JI({
    now: Date.now,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    config: (l) => a("/radio/listening-wallet/config?main=" + encodeURIComponent(l || "")),
    links: async (l) => (await a("/radio/listening-wallet/link?main=" + encodeURIComponent(l))).links ?? [],
    mainOf: async (l) => {
      var y;
      const p = (await a("/radio/listening-wallet/link?listening=" + encodeURIComponent(l))).links;
      return ((y = p == null ? void 0 : p.find((f) => f.listening === l)) == null ? void 0 : y.main) ?? null;
    },
    saveLink: async (l) => {
      await a("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(l) });
    },
    bridge: async (l) => {
      i = document.createElement("iframe"), i.title = "Xtrata listening wallet", i.setAttribute("allow", `publickey-credentials-get ${l}; publickey-credentials-create ${l}`), i.referrerPolicy = "no-referrer";
      const p = new Promise((ie, xe) => {
        i.addEventListener("load", () => ie(), { once: !0 }), setTimeout(() => xe(new Error("The listening wallet did not load.")), 15e3);
      });
      i.src = l + "/", o.replaceChildren(i), await p;
      const y = new b2({ walletOrigin: l, frame: i, timeoutMs: 30 * 6e4 }), f = /* @__PURE__ */ new Set(["listening.unlock", "listening.link", "listening.prove", "listening.backup", "listening.signAward", "listening.approveSession", "listening.prepareReturn", "listening.signEdition"]), j = (ie, xe) => f.has(ie) ? y.request(ie, xe) : Promise.race([
        y.request(ie, xe),
        new Promise((me, tt) => setTimeout(() => tt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await j("listening.status"), { request: j };
    },
    chain: {
      verify: wI,
      balance: bI,
      account: mI,
      owner: xI,
      broadcast: SI,
      transaction: vI,
      confirmedNonce: async (l) => {
        const p = await Ko(`/v2/accounts/${l}?proof=0`);
        if (!Number.isSafeInteger(p == null ? void 0 : p.nonce) || p.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(p.nonce);
      }
    },
    signWithMain: (l, p) => bd({ ...p, network: "mainnet", stxAddress: l }),
    deposit: (l, p, y) => new Promise((f, j) => Gg({
      recipient: p,
      amount: y.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: l,
      network: new Fd(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (ie) => f(ie.txId || ""),
      onCancel: () => j(new Error("Deposit cancelled. Nothing was sent.")),
      onError: j
    })),
    validate: AI,
    tabLock: (l) => new Promise((p) => {
      const y = navigator.locks;
      if (!(y != null && y.request)) {
        p(!0);
        return;
      }
      y.request("xtrata-ppp:" + l, { ifAvailable: !0 }, async (f) => {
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
    changed: () => bt(c.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (l) => {
      var p, y;
      return S.funder(l, () => zI(l, Ko), !!((y = (p = c.snapshot().gate) == null ? void 0 : p.gifts) != null && y.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    giftInfo: async (l) => {
      const p = await a("/radio/gift/for?wallet=" + encodeURIComponent(l)), y = p == null ? void 0 : p.gift;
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
      const y = await a("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: l, name: p }) });
      if (typeof (y == null ? void 0 : y.record) != "string" || typeof (y == null ? void 0 : y.signature) != "string" || !Number.isSafeInteger(y == null ? void 0 : y.cls) || !Number.isSafeInteger(y == null ? void 0 : y.number) || !Number.isSafeInteger(y == null ? void 0 : y.plays)) throw new Error("Unreadable award note.");
      return { cls: y.cls, number: y.number, plays: y.plays, record: y.record, signature: y.signature, name: typeof y.name == "string" ? y.name : null };
    },
    history: (l, p) => KI(l, (y) => Ko(y), p),
    likesChanged: () => {
      var l, p;
      (p = (l = window.XtrataRadio) == null ? void 0 : l.refreshLikes) == null || p.call(l);
    },
    likeState: async (l, p) => {
      const y = await a("/radio/chain-likes?" + new URLSearchParams({ wallet: l, ids: String(p) })), f = Array.isArray(y == null ? void 0 : y.rows) ? y.rows.find((j) => (j == null ? void 0 : j.id) === p) : null;
      if (!f || typeof f.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: f.liked, by: Array.isArray(f.by) ? f.by.filter((j) => typeof j == "string") : f.liked ? [l] : [] };
    },
    likeSent: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: l, liked: p } })),
    nameOf: (l) => ls(l) ?? void 0,
    likeConfirmed: (l, p) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: l, liked: p } })),
    likeFailed: (l) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: l } }))
  }), d = (l, p, y, f, j, ie) => new Promise((xe, me) => Gg({
    recipient: f,
    amount: j.toString(),
    memo: ie,
    stxAddress: y,
    network: new Fd(),
    appDetails: { name: l, icon: "/favicon.svg" },
    onFinish: (tt) => xe(tt.txId || ""),
    onCancel: () => me(new Error(p)),
    onError: me
  })), h = (l) => S.incomingStarter() && l.canAnother && l.hadGift === !1 && !l.main && l.listening && !l.createdHere && !l.brandNew && ["locked", "ready", "fund", "over", "link"].includes(l.step) && !l.busy ? () => void c.create({ quick: !0, another: !0 }) : null, u = (l) => h(l) && l.canForget ? () => {
    m.start(l), bt(c.snapshot());
  } : null, m = KC({
    json: a,
    unlock: () => void c.unlock(),
    returnAll: () => void c.returnFunds("all"),
    forget: () => c.forget(),
    backup: () => void c.backup(),
    keepBoth: (l) => h(l),
    who: (l) => At(l),
    changed: () => bt(c.snapshot()),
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
  }), w = () => ({ quick: !!S.incomingStarter(), ...m.claiming() ? { another: !0 } : {} }), S = sC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    pay: (l, p, y, f) => d("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", l, p, y, f),
    sign: (l, p) => bd({ ...p, network: "mainnet", stxAddress: l }),
    giftSent: (l, p) => c.giftSent(l, p),
    claiming: (l) => c.giftClaiming(l),
    batchDays: () => {
      var l, p;
      return (p = (l = c.snapshot().gate) == null ? void 0 : l.gifts) == null ? void 0 : p.batchDays;
    },
    claimNew: (l) => h(l),
    replaceOld: (l) => u(l),
    album: { bind: (l) => c.bindAlbum(l), arrived: async (l, p, y, f) => {
      $.invalidate(), await c.albumArriving(l, p, y, f);
    } },
    who: (l) => At(l),
    changed: () => bt(c.snapshot()),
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
  }), g = (l) => {
    Promise.resolve(c.openAlbum(l)).then(() => {
      if (!Gi()) return;
      const p = c.snapshot();
      window.dispatchEvent(new CustomEvent(p.slot === l && !p.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let k;
  const B = (l) => {
    l !== k && (k = l, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: l } })));
  }, M = document.getElementById("mastersBox"), A = M ? QC(M, {
    json: a,
    now: Date.now,
    changed: () => bt(c.snapshot()),
    signEdition: (l, p, y) => c.signEdition(l, p, y),
    show: (l) => window.dispatchEvent(new CustomEvent(l === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    play: (l) => {
      var p, y;
      (y = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || y.call(p, l), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null, $ = pC({
    json: a,
    open: g,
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
    changed: () => bt(c.snapshot()),
    archived: (l) => D.isArchived(l)
  }), C = {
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
  }, G = cT(location.search, C);
  G.on && (document.documentElement.dataset.novice = G.preview ? "preview" : "1");
  const Y = (l) => G.on && l.solo, J = G.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), X = J ? document.getElementById("album") : null, b = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (l) => void c.topUpAlbum(l),
    openPlayer: () => void c.openAlbum(0)
  }, E = X ? $y(X, b) : null, D = GC({
    json: a,
    main: () => {
      const l = r.load();
      return l.isConnected && l.network === "mainnet" ? l.address : void 0;
    },
    sign: (l, p) => bd({ ...p, network: "mainnet", stxAddress: l }),
    signShelf: (l, p) => c.signShelf(l, p),
    pay: (l, p, y, f) => d("Xtrata Music · album", "Payment cancelled. Nothing was sent.", l, p, y, f),
    copies: (l, p) => {
      var y;
      return S.copies(l, p, ((y = c.snapshot().gate) == null ? void 0 : y.radioUrl) ?? null);
    },
    player: () => {
      const l = c.snapshot(), p = l.slot === 0 ? l.listening : l.root;
      return { address: p, unlocked: !!p && ["ready", "fund", "over", "link"].includes(l.step) };
    },
    open: (l) => Tt(l, !0),
    who: (l) => At(l),
    art: { song: (l, p) => p && fi(String(l)) || vy(String(l)), cover: (l) => ic(l) },
    audition: MC({
      changed: () => bt(c.snapshot()),
      quiet: () => {
        var p;
        const l = window.XtrataRadio;
        try {
          (p = l == null ? void 0 : l.getState) != null && p.call(l).playing && l.playPause();
        } catch {
        }
      }
    }),
    changed: () => bt(c.snapshot()),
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
  }), H = X ? OC(X) : null, Z = "xtrata.radio.award.later.v1";
  let K = "ready", Be = !1, ke = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(Z) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), Oe = !1;
  const _ = "xtrata.radio.tier.v1";
  let N = (() => {
    const l = C.get(_);
    return bl(l) ? di(l) : null;
  })();
  const ae = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function Me(l) {
    var j;
    if (l.listening && l.slot === 0 && ["fund", "ready", "over"].includes(l.step) && !(l.gift && l.gift.drop === void 0)) {
      let ie = null;
      try {
        ie = l.gift && !l.gift.player && l.gift.drop === "players" ? ZL(BigInt(l.gift.amount)) : null;
      } catch {
        ie = null;
      }
      ((j = l.award) == null ? void 0 : j.state) === "claimed" && l.award.holds === !1 && (ie = null), ((ie == null ? void 0 : ie.id) ?? null) !== ((N == null ? void 0 : N.id) ?? null) && (N = ie, C.set(_, ie ? ie.id : null));
    }
    const p = document.documentElement;
    N ? p.dataset.tier = N.id : delete p.dataset.tier;
    const y = document.querySelector("#ppp .ppp-head h3");
    if (!y) return;
    let f = y.querySelector(".ppp-tier");
    if (!N) {
      f == null || f.remove();
      return;
    }
    f || (f = T("span", "", "ppp-tier"), y.append(f)), f.dataset.tier = N.id, f.textContent = `${N.mark} ${N.name.toUpperCase()} PLAYER`, f.title = `A ${N.name} player from the Xtrata Music giveaway`;
  }
  const Ne = (() => {
    var l;
    try {
      return !!((l = window.matchMedia) != null && l.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), De = document.getElementById("a2hs");
  De && jT({
    button: De,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: Ne })
  });
  let We = G.on ? MT : null, ye = !1, F = 0, te = "";
  G.on && a("/radio/giveaway/players/intro").then((l) => {
    const p = l && l.song === null ? null : NT(l == null ? void 0 : l.song) ? l.song : We;
    p !== We && !ye && (We = p, bt(c.snapshot()));
  }).catch(() => {
  });
  const Ce = (() => {
    try {
      const l = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(l) && l >= 1 && l <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(l));
      const p = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(p) && p >= 1 ? p : null;
    } catch {
      return null;
    }
  })(), pe = (l) => {
    var f, j, ie;
    if (!ye || We === null) return !1;
    if (Date.now() - F > PT || l.step === "ready")
      return l.step !== "ready" && (ye = !1), !1;
    const p = (j = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : j.call(f), y = Number((ie = p == null ? void 0 : p.nowPlaying) == null ? void 0 : ie.tokenId);
    return Date.now() - F < 2e4 && !Number.isSafeInteger(y) ? !0 : y !== We ? (ye = !1, !1) : !0;
  };
  function de() {
    const l = window.XtrataRadio;
    if (!(We === null || !(l != null && l.playToken))) {
      ye = !0, F = Date.now(), c.holdFirstPlay(), bt(c.snapshot());
      try {
        l.playToken(We);
      } catch {
        ye = !1;
      }
    }
  }
  const we = () => {
    var f, j;
    if (!ye || We === null) return null;
    const l = (j = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : j.call(f), p = l != null && l.nowPlaying && Number(l.nowPlaying.tokenId) === We ? l.nowPlaying : null, y = Fu.get(We);
    return { title: (p == null ? void 0 : p.title) || (y == null ? void 0 : y.title) || "", artist: (p == null ? void 0 : p.artist) || (y == null ? void 0 : y.artist) || "", art: `/radio/artwork?id=${We}`, playing: !!(l != null && l.playing) };
  }, Fe = G.on && X ? AC(X) : null, _t = Date.now();
  let kt = !1, le = null, Je = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const Nt = () => {
    Je = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    bt(c.snapshot());
  }, Yt = (l, p) => {
    var ie;
    if (!Fe || p || Je) return null;
    if (!l.gate || l.step === "loading" || (kt = !0), !kt) return Date.now() - _t < 1e4 ? "checking" : null;
    if (!Y(l) || m.active() && l.step !== "intro") return null;
    if (l.step === "intro" || l.step === "unsupported") return S.incomingStarter() ? "gift" : "new";
    if (l.step === "locked") return "back";
    const f = l.slot === 0 && !((ie = l.gift) != null && ie.player), j = f && !l.entries.some((xe) => xe.kind === "play");
    return l.step === "fund" && j ? l.depositPending ? "arriving" : "empty" : l.step === "ready" && f && (le === "landed" || le === "arriving" && (j || ye)) ? "landed" : l.step === "loading" && le !== "checking" ? le : null;
  };
  let sn = !1;
  const Ct = (() => {
    try {
      return _T(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function P(l, p, y = [], f) {
    if (!Fe) return;
    const j = f !== void 0 ? f : Yt(l, p);
    if (le = j, delete document.documentElement.dataset.noviceBoot, !j) {
      Fe.render(null, p);
      return;
    }
    const ie = [...y];
    j === "arriving" && l.arrival && ie.push(Nn(l.arrival)), l.step === "unsupported" ? ie.push(T("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : l.error && ie.push(T("p", l.error, "ppp-warn"));
    const xe = j === "gift" ? S.incomingStarter() : null;
    xe && (We === null || Ct) && !sn && l.step === "intro" && !l.busy && !l.armed && !l.error && !_s && (sn = !0, c.create({ quick: !0, ...m.claiming() ? { another: !0 } : {} })), Fe.render({
      mode: j,
      status: ie,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      canStart: (l.step === "intro" || l.step === "locked") && !_s,
      plays: xe ? xe.plays : j === "landed" ? l.playsLeft : null,
      from: (xe == null ? void 0 : xe.from) ?? null,
      tier: N,
      mystery: ae,
      spot: Ce,
      installed: Ne,
      intro: xe && We !== null && !Ct && l.step === "intro" ? { ready: !0 } : null,
      now: we(),
      albums: j === "landed" ? vt.map((me) => ({ title: me.title, by: me.subtitle, cover: ic(me.cover), run: () => {
        Nt(), Tt(me, !0);
      } })) : [],
      claimNew: j === "back" ? h(l) : null,
      replaceOld: j === "back" ? u(l) : null,
      start: () => {
        xe && We !== null && !Ct && de(), c.create(w());
      },
      unlock: () => void c.unlock(),
      returning: () => void c.unlock(!0),
      restock: () => Q(),
      full: () => {
        var Ot, ve, Ue;
        const me = window.XtrataRadio, tt = j === "landed" && !((ve = (Ot = me == null ? void 0 : me.getState) == null ? void 0 : Ot.call(me)) != null && ve.playing);
        ye = !1, Nt(), tt && ((Ue = me == null ? void 0 : me.playPause) == null || Ue.call(me));
      }
    });
  }
  Fe && setTimeout(() => {
    kt || bt(c.snapshot());
  }, 10100), Ic(() => {
    (Fe != null && Fe.showing() || document.documentElement.dataset.asking || D.wantsArt()) && bt(c.snapshot());
  });
  const se = ET({
    input: () => {
      var j, ie, xe, me;
      const l = c.snapshot();
      if (!["fund", "ready", "over"].includes(l.step)) return null;
      const p = l.slot === 0 ? { address: l.listening, balance: l.balance } : { address: l.root, balance: (j = l.likeFunds) == null ? void 0 : j.balance };
      if (!p.address) return null;
      const y = l.slot === 0 ? l.entries : [], f = y.filter((tt) => tt.kind === "play" && tt.status === "confirmed");
      return {
        playsLeft: p.balance === void 0 ? null : Pt(p.balance),
        balance: p.balance,
        incoming: 0n,
        fee: BigInt(((ie = l.gate) == null ? void 0 : ie.limits.playFee) ?? "300"),
        address: p.address,
        switches: ((xe = l.gate) == null ? void 0 : xe.restock) ?? {},
        backedUp: l.backedUp,
        done: f.length ? { plays: f.length, artists: new Set(f.map((tt) => tt.recipient)).size, likes: y.filter((tt) => tt.kind === "like" && tt.status === "confirmed" && tt.liked).length } : null,
        arriving: l.slot === 0 ? l.depositPending : !!((me = l.likeFunds) != null && me.pending)
      };
    },
    copyButton: (l, p, y, f) => Tr(l, p, y, f, () => {
      bt(c.snapshot());
    })
  }), Q = () => {
    if (!c.snapshot().unproven) {
      se.open();
      return;
    }
    c.prove().then((l) => {
      l && se.open();
    });
  }, re = document.getElementById("albumList"), at = re ? $y(re, b, { list: !0 }) : null, Re = "xtrata.radio.album.last.v1", ot = () => {
    try {
      const l = JSON.parse(localStorage.getItem(Re) || "null");
      return l && typeof l.root == "string" && Number.isSafeInteger(l.slot) && l.slot > 0 && l.player && Array.isArray(l.player.tracks) ? l : null;
    } catch {
      return null;
    }
  };
  let Ut = "";
  const et = (l) => {
    const p = JSON.stringify(l);
    if (p !== Ut) {
      Ut = p;
      try {
        localStorage.setItem(Re, p);
      } catch {
      }
    }
  };
  let Te = null;
  window.XtrataRadioLikeHandler = (l) => {
    var y;
    if (!l || !Number.isSafeInteger(l.song) || l.song < 0) return !1;
    (y = c.snapshot().likeFunds) != null && y.album && ($t = !0), vr();
    const p = ds(l.song, { title: l.title, artist: l.artist });
    return c.heart({ song: l.song, title: p.title || void 0, artist: p.artist || void 0, likedBy: Array.isArray(l.likedBy) ? l.likedBy : void 0 });
  };
  let nn;
  window.XtrataRadioListeningIdentity = () => {
    const l = c.snapshot();
    return l.solo && l.step !== "off" && l.step !== "elsewhere" ? l.listening : void 0;
  };
  const on = (l) => {
    var y, f;
    const p = window.XtrataRadioListeningIdentity();
    p !== nn && (nn = p, (f = (y = window.XtrataRadio) == null ? void 0 : y.refreshLikes) == null || f.call(y));
  };
  let vt = [], Rn = 0, qn = !1, jt = null;
  const qt = (l) => {
    var p, y;
    qn || !((y = (p = l.gate) == null ? void 0 : p.gifts) != null && y.enabled) || Date.now() - Rn < 6e4 || (Rn = Date.now(), a("/radio/gift/featured").then((f) => {
      vt = (Array.isArray(f == null ? void 0 : f.players) ? f.players : []).filter((j) => j && typeof j.id == "string" && typeof j.title == "string" && Array.isArray(j.tracks) && j.tracks.length > 0).slice(0, 6), qn = !0, vt.length && bt(c.snapshot());
    }).catch(() => {
    }));
  }, Tn = (l) => {
    var p;
    return jt && l.slot === 0 && !((p = l.gift) != null && p.player) && ["ready", "fund", "loading"].includes(l.step) ? jt : null;
  }, Tt = (l, p = !1) => {
    var f, j;
    jt = l, bt(c.snapshot());
    const y = l && p ? Gr(l)[0] : null;
    y && ((j = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || j.call(f, y.id));
  }, rn = /* @__PURE__ */ new Map(), Bs = () => {
    var ie, xe, me, tt, Ot;
    const l = c.snapshot(), p = [], y = /* @__PURE__ */ new Set(), f = (ve) => Gr(ve).map((Ue) => ({ id: Ue.id, title: Ue.title }));
    rn.clear();
    const j = l.slot === 0 && !((ie = l.gift) != null && ie.player);
    for (const ve of vt)
      y.add(ve.id), rn.set(ve.id, ve), p.push({ key: "f:" + ve.id, id: ve.id, title: ve.title, by: ve.subtitle, format: "cd", songs: f(ve), removable: !1, archived: D.isArchived(ve.id), playing: j && (jt == null ? void 0 : jt.id) === ve.id });
    for (const ve of D.all()) {
      if (y.has(ve.id)) continue;
      y.add(ve.id), rn.set(ve.id, ve);
      const Ue = (me = (xe = ve.edition) == null ? void 0 : xe.content) == null ? void 0 : me.size;
      p.push({
        key: "r:" + ve.id,
        id: ve.id,
        title: ve.title,
        by: ve.subtitle || At(ve.artist),
        format: ((Ot = (tt = ve.edition) == null ? void 0 : tt.content) == null ? void 0 : Ot.format) === "vinyl" ? "vinyl" : "cd",
        songs: f(ve),
        ...ve.copy ? { copy: Ue ? `No. ${ve.copy} of ${Ue.toLocaleString()}` : `No. ${ve.copy}` } : {},
        removable: !0,
        archived: D.isArchived(ve.id),
        playing: j && (jt == null ? void 0 : jt.id) === ve.id
      });
    }
    for (const ve of $.all()) {
      const Ue = ve.player;
      Ue && (rn.set("s:" + ve.slot, Ue), p.push({ key: "s:" + ve.slot, id: Ue.id, title: Ue.title, by: Ue.subtitle, format: "cd", songs: f(Ue), removable: !1, archived: D.isArchived(Ue.id), playing: l.slot === ve.slot }));
    }
    return p;
  }, Kr = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), I = (l) => {
    var p, y;
    l && ((y = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || y.call(p, l));
  }, R = nT({
    albums: Bs,
    art: (l) => {
      var f;
      const p = rn.get(l.key.startsWith("s:") ? l.key : l.id), y = p ? (f = Gr(p)[0]) == null ? void 0 : f.id : void 0;
      return (p == null ? void 0 : p.cover) != null && ic(p.cover) || ((p == null ? void 0 : p.cover) != null ? fi(String(p.cover)) : "") || (y ? fi(String(y)) : "");
    },
    play: (l, p) => {
      const y = c.snapshot();
      if (l.key.startsWith("s:")) {
        const ie = Number(l.key.slice(2));
        if (y.slot === ie) {
          I(p), Kr();
          return;
        }
        Promise.resolve(c.openAlbum(ie)).then(() => {
          const xe = c.snapshot();
          if (xe.slot !== ie || xe.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => I(p), 300), Kr();
        });
        return;
      }
      const f = rn.get(l.id);
      if (!f) return;
      const j = () => {
        if (l.playing && !p) {
          Kr();
          return;
        }
        Tt(f, !p), I(p), Kr();
      };
      y.slot > 0 ? Promise.resolve(c.openAlbum(0)).then(() => {
        c.snapshot().slot === 0 && j();
      }) : j();
    },
    stop: (l) => {
      l.key.startsWith("s:") ? c.openAlbum(0) : Tt(null);
    },
    archive: (l, p) => void D.putAway(l.id, p),
    remove: (l) => void D.removeAlbum(l.id),
    note: () => D.note(),
    busy: () => D.busy()
  });
  let V = Yf(), z = null;
  const oe = (l) => {
    const p = G.preview && !_s && l.step === "intro" ? S.incomingAlbum() : null;
    return p ? (V = Od(V, { kind: "offer", album: p.player.id, already: W1(C).includes(p.player.id) }), Al(V) ? p.player : null) : (V = Od(V, { kind: "withdraw" }), null);
  }, ue = (l) => {
    const p = V.phase;
    V = Od(V, l), V.phase !== p && (V.album && (V.phase === "playing" || V.phase === "done") && yT(C, V.album), bt(c.snapshot()));
  };
  setInterval(() => {
    V.phase === "playing" && ue({ kind: "tick", at: Date.now() });
  }, 5e3);
  let ze = "", _e, Ze = !1, Rt = !1, ct;
  const Et = (l, p) => {
    var ao, Us, Xi, gr, Va, co, Ye, Dt, Gt, Zn;
    const y = window.XtrataRadio;
    if (!(y != null && y.setGiftPlayer) || !(y != null && y.setGiftStop)) return;
    const f = p.depositPending && l.step === "fund" && ((ao = l.giftStop) == null ? void 0 : ao.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : l.giftStop, j = z, ie = pe(l), xe = f ? Y(l) ? fT(f.reason, f.text) : f.text : null, me = j || ie ? null : xe ?? (t && (!((Us = l.gate) != null && Us.here) || l.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), tt = l.slot === 0 && !((Xi = l.gift) != null && Xi.player) && !l.entries.some((lo) => lo.kind === "play"), Ot = !!Fe && !Je && Y(l) && (l.step === "intro" || l.step === "unsupported" || l.step === "locked" || l.step === "fund" && tt), ve = (f == null ? void 0 : f.reason) === "arriving" || (f == null ? void 0 : f.reason) === "tab" || Ot, Ue = !!me && !ve, Xe = Ue ? null : me;
    Ue !== ct && ((gr = y.setSample) == null || gr.call(y, Ue), ct = Ue), Xe && Xe !== _e && (y.setGiftStop(Xe), _e = Xe);
    const He = l.step === "off" || l.step === "elsewhere" ? null : ((Va = l.gift) == null ? void 0 : Va.player) ?? j ?? Tn(l) ?? null, zt = He ? He.id + ":" + He.cover + ":" + He.tracks.map((lo) => lo.id).join(",") : "";
    zt !== ze && (y.setGiftPlayer(He ? { id: He.id, title: He.title, subtitle: He.subtitle, tracks: Gr(He).map((lo) => lo.id), hidden: ((co = qL(He)) == null ? void 0 : co.id) ?? null, cover: He.cover } : null), ze = zt), Xe !== _e && (y.setGiftStop(Xe), _e = Xe);
    const an = !ie && (f == null ? void 0 : f.reason) === "arriving";
    an !== Rt && ((Ye = y.setGiftWait) == null || Ye.call(y, an), Rt = an);
    const pr = !!He && (!!j || !!((Dt = l.albumLock) != null && Dt.locked));
    pr !== Ze && ((Gt = y.setGiftLock) == null || Gt.call(y, pr), Ze = pr), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(l.step) && ((Zn = y.forgetWallets) == null || Zn.call(y));
  };
  let $t = !1;
  const St = /* @__PURE__ */ new Map(), vn = (l) => {
    if (!(l.step === "fund" && !l.depositPending && !!l.gift && !!l.listening && l.balance === 0n && !l.entries.some((f) => f.kind === "play") && (l.brandNew || l.createdHere))) return null;
    let y = St.get(l.listening);
    return y === void 0 && (y = Date.now(), St.set(l.listening, y)), Date.now() - y < ou ? y : null;
  }, An = (l) => l.step === "fund" && !l.depositPending && !!l.gift && l.balance === 0n && !l.entries.some((p) => p.kind === "play") && !!l.listening && St.has(l.listening), dn = (l) => l ? l.slice(0, 6) + "…" + l.slice(-4) : "", Pt = (l) => {
    const p = c.snapshot().playCost || 350n;
    return l > $n ? Number((l - $n) / p) : 0;
  }, as = (l) => (Number(l) / 1e6).toFixed(l < 1000n ? 6 : 4), cs = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "now" : p < 60 ? `${p}m` : p < 1440 ? `${Math.round(p / 60)}h` : `${Math.round(p / 1440)}d`;
  }, st = (l) => `https://explorer.hiro.so/txid/${l}?chain=mainnet`, T = (l, p = "", y = "") => {
    const f = document.createElement(l);
    return p && (f.textContent = p), y && (f.className = y), f;
  }, Qe = (l, p, y = "") => {
    const f = T("button", l, y);
    return f.type = "button", f.onclick = p, f;
  }, Jt = (l, p) => {
    const y = T("a", l);
    return y.href = p, y.target = "_blank", y.rel = "noopener", y;
  }, Zs = 6, Ur = 20;
  let Mn = !1, Wn = !1;
  const Wo = (l) => {
    const p = Math.round((Date.now() - l) / 6e4);
    return p < 1 ? "just now" : p < 60 ? `${p} min ago` : p < 1440 ? `${Math.round(p / 60)} h ago` : `${Math.round(p / 1440)} ${Math.round(p / 1440) === 1 ? "day" : "days"} ago`;
  };
  Ic(() => {
    Wn && bt(c.snapshot());
  });
  let Js = null, Qs = location.hash === "#give";
  Qs && history.replaceState(null, "", location.pathname + location.search);
  let Xr = !1;
  const Fa = PL((l) => NL({ address: l, network: "mainnet" }), () => bt(c.snapshot())), ls = (l) => Fa.get(l), _s = sT(navigator.userAgent), Sr = (l, p) => {
    const y = navigator.userAgent, f = iT(y), j = `${location.origin}${location.pathname}${p ? `#gift=${p}` : ""}`, ie = [T("p", `You are in ${l}'s built-in browser, where passkeys often do not work. Open this page in ${f} to make your ${G.on ? "player" : "listening wallet"}${p ? G.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], xe = T("div", "", "ppp-open-row"), me = oT(j, y);
    if (me) {
      const tt = T("a", `Open in ${f}`, "primary ppp-open-in");
      tt.href = me, tt.dataset.homeAction = "radio:open-in-browser", xe.append(tt);
    }
    return xe.append(Tr("copy-page-link", "Copy link", () => j, me ? "" : "primary", () => bt(c.snapshot()))), ie.push(xe, T("p", `If that does not open ${f}, use ${l}'s menu (••• or ⋮) and choose "Open in ${f === "your browser" ? "browser" : f}", or paste the copied link there.`, "ppp-mute")), ie;
  }, At = (l) => ls(l) ?? dn(l), Zo = (l) => l.slice(0, 2).map(At).join(" and ") + (l.length > 2 ? ` and ${l.length - 2} more` : ""), ji = /* @__PURE__ */ new Map();
  let Ms = !1;
  const us = (l) => !l || /^(?:Inscription )?#\d+$/.test(l.trim()), vr = () => {
    Ms || (Ms = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : null).then((l) => {
      for (const p of Array.isArray(l == null ? void 0 : l.tracks) ? l.tracks : []) {
        const y = Number(p == null ? void 0 : p.id);
        Number.isSafeInteger(y) && ji.set(y, { title: typeof p.title == "string" ? p.title : void 0, artist: typeof p.artist == "string" ? p.artist : void 0 });
      }
      bt(c.snapshot());
    }).catch(() => {
      Ms = !1;
    }));
  }, ds = (l, p) => {
    const y = ji.get(l), f = uy(l, [y == null ? void 0 : y.title, p == null ? void 0 : p.title].find((ie) => !us(ie)) || ""), j = cy(l, (y == null ? void 0 : y.artist) || (p == null ? void 0 : p.artist) || "");
    return { title: f, artist: j };
  }, Ns = (l) => {
    const { title: p, artist: y } = ds(l.song, l);
    return p ? `“${p}”${y ? ` — ${y}` : ""}` : `Song #${l.song}${y ? ` — ${y}` : ""}`;
  }, eo = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, Ri = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function Jo(l) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(l.step) ? ["", ""] : l.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : l.step === "over" ? ["TOO MUCH", "bad"] : l.step === "locked" ? ["LOCKED", "mute"] : l.step === "intro" || l.step === "link" ? ["", ""] : l.step === "fund" ? l.depositPending ? ["ON ITS WAY", "warn"] : l.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : l.payingOn && l.session && l.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function hr(l, p, y = "", f) {
    const j = T("dt", l), ie = T("dd", p, y);
    return f && ie.append(" ", f), [j, ie];
  }
  const zn = document.getElementById("ppp-top"), Qo = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, fs = () => {
    var p;
    const l = window.XtrataRadioConnectStacks;
    l ? l() : (p = document.getElementById("radio-wallet-connect")) == null || p.click();
  }, Yr = () => {
    var p, y;
    const l = c.snapshot();
    if (l.step === "connect" || l.step === "wrong-wallet") {
      fs();
      return;
    }
    if (l.step === "elsewhere" && ((p = l.gate) != null && p.radioUrl)) {
      location.href = l.gate.radioUrl;
      return;
    }
    if (l.step === "locked" && !l.armed && !l.busy && c.unlock(), l.step === "ready" && ((y = l.giftStop) == null ? void 0 : y.reason) === "off" && !l.busy && c.switchOn(), l.step === "fund" && l.solo && !l.depositPending && !l.busy) {
      Q();
      return;
    }
    Qo();
  };
  zn && (zn.onclick = Yr);
  const Ar = (l, p, y, f = "") => l.standIn && !l.mainConnected ? Qe(`Connect ${At(l.standIn)} to add STX`, fs, f) : Qe(p, y, f), fn = (l) => {
    c.useLinked(l).then(() => Qo());
  };
  let or = null;
  const ei = () => {
    const l = My(c.snapshot(), At);
    return l.length ? or || (or = new Promise((p) => {
      var ve;
      const y = T("dialog", "", "ppp-connect");
      y.setAttribute("aria-labelledby", "ppp-connect-title");
      let f = null;
      const j = (Ue) => {
        f = Ue, y.close();
      };
      y.addEventListener("close", () => {
        y.remove(), or = null, p(f);
      }), y.addEventListener("click", (Ue) => {
        Ue.target === y && j(null);
      });
      const ie = (Ue, Xe, He, zt, an = !1) => {
        const pr = T("button", "", "ppp-connect__opt " + He);
        return pr.type = "button", pr.disabled = an, pr.onclick = zt, pr.append(T("b", Ue), T("span", Xe)), pr;
      }, xe = T("h2", "Connect to Xtrata Music", "ppp-connect__title");
      xe.id = "ppp-connect-title";
      const me = l.map((Ue) => ie(Ue.label, Ue.detail, "is-music", () => {
        if (j("music"), Ue.action === "linked" && Ue.main) {
          fn(Ue.main);
          return;
        }
        const Xe = My(c.snapshot(), At).find((He) => He.action !== "linked");
        (Xe == null ? void 0 : Xe.action) === "create" ? c.create() : (Xe == null ? void 0 : Xe.action) === "unlock" && c.unlock(), Qo();
      }, !!Ue.disabled)), tt = ie("Xverse or Leather", "If you already use one.", "is-stacks", () => j("stacks")), Ot = Qe("Cancel", () => j(null), "quiet ppp-connect__cancel");
      y.append(xe, ...me, tt, Ot), document.body.appendChild(y), y.showModal(), (ve = me.find((Ue) => !Ue.disabled)) == null || ve.focus();
    }), or) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = ei;
  const kn = document.getElementById("playerId");
  let to = 0, no = "";
  kn && (kn.onclick = async () => {
    const l = kn.dataset.address;
    if (!l) return;
    const p = await R1(l);
    to = Date.now(), kn.classList.toggle("is-copied", p), kn.querySelector(".who-t").textContent = p ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - to >= 1400 && (kn.classList.remove("is-copied"), no = "", ro(c.snapshot()));
    }, 1500);
  });
  function ro(l) {
    if (!kn) return;
    const p = Ty(l);
    if (kn.hidden = !p, !p) {
      delete kn.dataset.address, no = "";
      return;
    }
    if (Date.now() - to < 1400) return;
    const y = ls(p), f = y ? YC(y) : XC(p);
    if (f + p === no) return;
    no = f + p, kn.dataset.address = p, kn.classList.toggle("is-name", !!y), kn.querySelector(".who-t").textContent = f;
    const j = `Your player${y ? ` · ${y}` : ""} · ${p}. Tap to copy the address.`;
    kn.title = j, kn.setAttribute("aria-label", j);
  }
  function Ps(l) {
    if (ro(l), !zn) return;
    const p = (j, ie, xe) => {
      zn.hidden = !1, zn.className = "ppp-top" + (ie ? " is-" + ie : ""), zn.replaceChildren(T("span", "", "dot"), document.createTextNode(j)), zn.title = xe;
    }, y = (j) => {
      p("", "on", "Every play counts for the song’s owner");
      const ie = T("span");
      ie.append(`${j.toLocaleString()} plays`, T("span", " left", "ppp-top-left")), zn.append(ie);
    }, f = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0;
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
        return p(`Connect ${At(l.linked)}`, "warn", `This device's listening wallet belongs to ${At(l.linked)}. Connect that wallet to pay artists or like songs.`);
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
        return l.payingOn && f > 0 && !l.giftStop ? y(f) : p("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Vn = document.getElementById("pppNudge"), ir = document.getElementById("onair");
  (gp = Vn == null ? void 0 : Vn.querySelector("button")) == null || gp.addEventListener("click", () => Yr());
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
  let so = !1, x = 0, L = 0;
  function q(l) {
    if (!Hs) return;
    const p = (l.step === "intro" || l.step === "connect" || l.step === "elsewhere") && !l.gift;
    p && !so && (so = !0, a("/radio/giveaway/players").then((f) => {
      (f == null ? void 0 : f.state) !== "open" || typeof f.free != "number" || typeof f.total != "number" || f.free <= 0 || (x = f.free, L = f.total, q(c.snapshot()));
    }).catch(() => {
    })), Hs.hidden = !(p && x > 0);
    const y = Hs.querySelector(".claim-n");
    y && x > 0 && (y.textContent = `${x.toLocaleString()} of ${L.toLocaleString()} left`);
  }
  const ce = document.getElementById("youStatus");
  function Ve(l) {
    if (!ce || l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, y = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "intro" || l.step === "connect" || l.step === "elsewhere";
    ce.dataset.on = y ? "1" : "0";
    const j = ce.querySelector("b"), ie = ce.querySelector(".you-status__t > span");
    !j || !ie || (j.textContent = y ? "Connected to Xtrata Music" : f ? "No player connected" : "Your player is not connected", ie.textContent = y ? "Every play goes to the artist, and your likes are saved." : f ? "Connect a player to play songs and pay the artists you listen to." : l.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function ee(l) {
    if (l.step === "loading") return;
    const p = l.session ? Math.min(l.session.playsLeft, l.playsLeft) : 0, y = l.step === "ready" && l.payingOn && p > 0 && !l.giftStop, f = l.step === "fund" && l.depositPending, j = l.step === "elsewhere" && !t, ie = y || f || j ? "" : ja[l.step] ?? "", xe = y ? "on" : j ? "free" : ie ? "off" : "";
    xe ? document.documentElement.dataset.ppp = xe : delete document.documentElement.dataset.ppp, ir && (ir.hidden = !xe || xe === "free", ir.querySelector(".onair-sub").textContent = y ? `${p.toLocaleString()} plays left` : "Plays off"), Vn && (Vn.hidden = xe !== "off" && xe !== "free", Vn.classList.toggle("is-free", xe === "free"), xe === "free" ? (Vn.querySelector(".nudge-t").textContent = "You’re on the free player", Vn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Vn.querySelector("button").textContent = "Get a player") : xe === "off" && (Vn.querySelector(".nudge-t").textContent = ie, Vn.querySelector(".nudge-s").textContent = Y(l) && l.step === "intro" ? pT : "Until then you hear the first 30 seconds of each song.", Vn.querySelector("button").textContent = zi[l.step] ?? "Start"));
  }
  let Pe = "";
  function Le(l) {
    const p = T("div", "", "ppp-pick");
    l.funderMultiple && l.returnToKind === "funder" && p.append(T("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), l.returnToKind === "funder" && p.append(T("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const y = T("input");
    y.type = "text", y.placeholder = "SP… address to send returns to", y.autocomplete = "off", y.spellcheck = !1, y.setAttribute("aria-label", "Address to return funds to"), y.value = Pe, y.oninput = () => {
      Pe = y.value;
    };
    const f = Qe(l.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      c.setReturnAddress(y.value), Pe = "";
    }, "tiny");
    return p.append(y, " ", f), l.returnToKind === "chosen" && p.append(" ", Qe("Back to the funder", () => c.clearReturnAddress(), "tiny")), p;
  }
  const Ge = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function mt() {
    const l = T("p", Ge + " ", "ppp-mute");
    return l.append(Jt("Xverse", "https://www.xverse.app/download"), " · ", Jt("Leather", "https://leather.io/install-extension")), l;
  }
  let v = "";
  const O = (l) => {
    const p = document.documentElement, y = l.solo && !l.main ? l.listening ? dn(l.listening) : "new" : "", f = rL() ? "1" : "", j = l.standIn && !l.mainConnected ? At(l.standIn) : "";
    `${y}|${f}|${j}` !== v && (v = `${y}|${f}|${j}`, y ? p.dataset.pppSolo = y : delete p.dataset.pppSolo, j ? p.dataset.pppAs = j : delete p.dataset.pppAs, f ? p.dataset.pppWalletInstalled = f : delete p.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const l of [1500, 4e3, 9e3]) setTimeout(() => bt(c.snapshot()), l);
  function W(l, p = "") {
    const y = T("div", "", "ppp-topup"), f = $e(l);
    y.append(T("span", "Add plays from My player: ", "ppp-mute"));
    for (const j of Bl) {
      const ie = Qe(`+${j.toLocaleString()}`, () => void c.topUpAlbum(j), p);
      ie.disabled = f === void 0 || f < j || l.depositPending || !!l.busy, y.append(ie);
    }
    return f !== void 0 && f < Bl[0] && y.append(T("p", "My player needs plays first (switch to My player above).", "ppp-mute")), y;
  }
  const $e = (l) => {
    var f;
    const p = (f = l.likeFunds) == null ? void 0 : f.balance;
    if (p === void 0 || !l.playCost) return;
    const y = p - $n - 6000n;
    return y > 0n ? Number(y / l.playCost) : 0;
  };
  function yn(l) {
    const p = l.likeFunds;
    if (!p || !p.album || !p.low && !p.pending) return [];
    if (p.low || ($t = !1), p.low && !$t) return [];
    const y = T("div", "", "ppp-pick ppp-lowbox");
    if (!p.low) {
      if (!p.txid) return [];
      const j = T("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return p.txid && j.append(Jt("View", st(p.txid))), y.append(j), [y];
    }
    y.append(T("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), y.append(T("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), y.append(T("p", p.address, "ppp-addr-full"));
    const f = T("div", "", "ppp-open-row");
    if (f.append(Tr("copy-likes-address", "Copy address", () => p.address, "primary", () => bt(c.snapshot()))), p.main && !l.solo) {
      const j = Vs - (p.balance ?? 0n);
      j > 0n && f.append(Ar(l, `Pay ${Jr(j)} STX from my wallet`, () => void c.topUpLikes(), "primary"));
    }
    return y.append(f), y.append(T("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [y];
  }
  const Nn = (l) => {
    const p = T("div", "", "ppp-wait");
    p.dataset.since = String(l.since), p.dataset.grace = String(l.graceMs), p.setAttribute("role", "progressbar"), p.setAttribute("aria-label", "Your plays are arriving");
    const y = T("p", "", "ppp-wait-t"), f = T("div", "", "ppp-wait-track");
    return f.append(T("div", "", "ppp-wait-fill")), p.append(y, f), Or(p), p;
  };
  function Or(l) {
    const p = Number(l.dataset.since), y = Number(l.dataset.grace) || 6e4, f = Math.max(0, Date.now() - p), j = l.querySelector(".ppp-wait-fill"), ie = l.querySelector(".ppp-wait-t");
    if (f < y) {
      const xe = Math.ceil((y - f) / 1e3);
      j.style.width = Math.max(4, Math.min(95, f / y * 100)).toFixed(0) + "%", ie.textContent = `Loading your plays · ${xe}s`, l.classList.remove("is-long"), l.setAttribute("aria-valuenow", String(Math.round(f / y * 100)));
    } else
      j.style.width = "", ie.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", l.classList.add("is-long"), l.removeAttribute("aria-valuenow");
  }
  let Gn = 0;
  setInterval(() => {
    const l = document.querySelectorAll(".ppp-wait");
    if (!l.length) {
      Gn = 0;
      return;
    }
    l.forEach(Or), ++Gn % 10 === 0 && bt(c.snapshot());
  }, 1e3);
  let Vi = null;
  function oo(l) {
    if (l.step === "loading" && Vi !== null) return;
    const y = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(l.step) || !!l.busy || l.armed || !!S.pendingCode() && !["ready", "fund", "over"].includes(l.step);
    y !== Vi && (Vi = y, y ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function bt(l) {
    var vp, Ap, kp, Ep, $p, Ip, Lp, Cp, Tp, Bp, _p, Mp, Np, Pp, Hp, Up, Op;
    if (D.sync(), Te && ["ready", "fund", "over"].includes(l.step) && !l.busy) {
      const ne = Te;
      Te = null, l.root === ne.root && l.slot !== ne.slot && c.openAlbum(ne.slot);
    }
    const p = S.inProgress(l), y = vn(l), f = p && l.step === "fund" ? { ...l, depositPending: !0 } : y !== null ? { ...l, depositPending: !0, arrival: { since: y, graceMs: ou } } : l, j = f.error === iu;
    if (on(), qt(l), Me(l), z = oe(l), Et(l, f), oo(f), O(f), !p && S.inProgress(l)) return;
    if (Ps(f), A == null || A.render(Ty(f)), ee(f), q(f), Ve(f), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(f.step), n.textContent = f.step === "loading" || !f.gate ? G.on ? gT : "Checking your listening wallet…" : G.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = f.step === "off", e.hidden) {
      P(f, !1);
      return;
    }
    const [ie, xe] = Jo(f), me = s(".ppp-state");
    me.textContent = ie, me.className = "ppp-state" + (xe ? " ppp-state--" + xe : ""), me.hidden = !ie;
    const tt = !!f.busy || f.armed, Ot = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(f.step) && (tt || !["intro", "loading"].includes(f.step));
    o.hidden = !Ot, o.classList.toggle("ppp-frame--rest", !tt && !Xr);
    const ve = s(".ppp-frame-label");
    ve.hidden = !0;
    const Ue = QI(f) ?? Js;
    Js = Ue;
    const Xe = "xtrata.radio.ppp.heard.v1", He = (() => {
      try {
        return localStorage.getItem(Xe) === "1";
      } catch {
        return !1;
      }
    })();
    if (!He && f.entries.some((ne) => ne.kind === "play"))
      try {
        localStorage.setItem(Xe, "1");
      } catch {
      }
    const zt = He || f.slot > 0 && ((((vp = f.likeFunds) == null ? void 0 : vp.balance) ?? 0n) > 0n || $.count() > 1), an = Y(f), pr = !an && tL({ ...f, heard: zt }, Ue);
    s(".ppp-badge").hidden = !pr;
    const ao = s(".ppp-steps"), Us = s(".ppp-stage");
    ao.hidden = Us.hidden = !pr, Ue && pr && (ao.replaceChildren(...Gf(f.solo).map((ne, Ae) => {
      const nt = T("li", "", Ae < Ue.at ? "done" : Ae === Ue.at ? Ue.blocked ? "now blocked" : "now" : "");
      return nt.append(T("span", Ae < Ue.at ? "✓" : String(Ae + 1), "n"), ne), Ae === Ue.at && nt.setAttribute("aria-current", "step"), nt;
    })), Us.textContent = Ue.caption, Us.className = "ppp-stage " + (Ue.at >= Gf(f.solo).length ? "ppp-ok" : Ue.blocked ? "ppp-bad" : "ppp-cyan"));
    const Xi = s(".ppp-facts"), gr = [];
    f.main && ((Ap = f.gate) != null && Ap.here) && !f.solo && gr.push(...hr("Your wallet", At(f.main), "ppp-addr-short"));
    const Va = () => {
      if (!f.listening) return;
      const ne = Tr("copy-listening", "Copy", () => f.listening || "", "tiny", () => bt(c.snapshot()));
      gr.push(...hr(f.slot > 0 ? "Album wallet" : f.linked ? "My player (technical)" : "My player wallet", dn(f.listening), "ppp-addr-short", ne));
    };
    if (f.linked || Va(), f.listening && f.step !== "intro")
      if (f.linked)
        gr.push(...hr("Credited to", `${At(f.linked)} · plays, likes and returns`, f.linked === f.main || f.solo ? "ppp-ok" : "ppp-warn")), Va();
      else if (f.solo) {
        f.creditedTo && gr.push(...hr("Credited to", `${At(f.creditedTo)} · plays and likes`, "ppp-ok"));
        const ne = f.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : f.returnTo ? `${At(f.returnTo)} · ${f.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : f.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        gr.push(...hr("Returns go to", f.gift ? ne : f.returnTo && !ls(f.returnTo) ? ne.replace(dn(f.returnTo), f.returnTo) : ne, f.returnTo && !f.gift ? "ppp-addr-full" : "ppp-mute"));
      } else gr.push(...hr("Linked to", "not linked yet", "ppp-warn"));
    if (f.linkedListening.length && ((kp = f.gate) != null && kp.here)) {
      const ne = f.linkedListening.map((Ae) => dn(Ae) + (Ae === f.listening ? " (this one)" : "")).join(", ");
      gr.push(...hr(f.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", ne, "ppp-addr-short"));
    }
    if (f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step)) {
      const ne = f.step === "fund" && f.depositPending ? "ppp-mute" : f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      gr.push(...hr("Balance", `${Jr(f.balance)} STX · about ${f.playsLeft.toLocaleString()} plays`, ne));
    }
    const co = f.entries.find((ne) => ne.kind === "play");
    co && vr(), co && gr.push(...hr("Last paid song", `${Ns(co)} → ${At(co.recipient)}`, eo[co.status] || "")), Xi.replaceChildren(...gr), Xi.hidden = !gr.length;
    const Ye = [], Dt = [], Gt = [], Zn = [], lo = rr(BigInt(((Ep = f.gate) == null ? void 0 : Ep.limits.playFee) ?? "300")), yp = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${Jr(ru)} STX to the song holder, plus a ${Jr(lo - ru)} STX network fee.`, wp = !!f.busy;
    switch (f.step) {
      case "elsewhere": {
        if (Ye.push(T("p", "Pay artists as you listen.")), ($p = f.gate) != null && $p.radioUrl) {
          const Ae = T("p");
          Ae.append(Jt("Open the pay-per-play radio →", f.gate.radioUrl)), Ye.push(Ae);
        }
        Dt.push(T("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (f.linked) {
          const Ae = [f.linked, ...f.others];
          Ye.push(T("p", Ae.length > 1 ? `This device has listening wallets for ${Zo(Ae)}.` : `This device has a listening wallet for ${At(f.linked)}.`)), Dt.push(T("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Ae.slice(0, 3).forEach((nt, Qt) => Gt.push(Qe(`Open ${At(nt)}`, () => fn(nt), Qt === 0 ? "primary" : "")));
        } else
          Ye.push(T("p", "Connect your wallet to pay artists as you listen.")), Dt.push(T("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        Ye.push(T("p", `This device's listening wallet belongs to ${At(f.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), Dt.push(T("p", `You are connected as ${At(f.main)}. Switch to the linked wallet to continue listening.`)), Dt.push(T("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), Gt.push(Qe("Switch wallet", fs, "primary"));
        break;
      case "not-invited":
        Ye.push(T("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        Ye.push(T("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        Ye.push(T("p", "Every play counts for the song’s owner, on-chain.")), Dt.push(T("p", yp)), Dt.push(T("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), Dt.push(T("p", f.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !f.solo && f.main && f.others.length ? (Ye.push(T("p", `This device already has a listening wallet for ${Zo(f.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), Dt.push(T("p", `Otherwise, set up a new listening wallet for ${At(f.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !f.solo && f.main && Dt.push(T("p", `This is the listening wallet for ${At(f.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), f.solo && Dt.push(T("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const ne = S.liveGift();
        Gt.push(Qe(ne ? "Claim my gift · no wallet needed" : f.solo ? "Start listening · no wallet needed" : f.others.length && f.main ? `Set up for ${At(f.main)}` : "Start listening", () => void c.create(m.claiming() ? { another: !0 } : void 0), "primary")), !ne && !f.solo && f.main && f.others.length && Gt.push(Qe("Switch wallet", fs)), !ne && f.solo && Gt.push(Qe("I have a Stacks wallet", fs)), Gt.push(Qe("I already have a listening wallet", () => void c.unlock(!0))), ne && Gt.push(Qe("Not now", () => S.setAside(), "quiet"));
        break;
      case "locked":
        f.armed || (Ye.push(T("p", "Locked.", "ppp-mute")), Gt.push(Qe("Unlock", () => void c.unlock(), "primary"))), f.standIn ? Zn.push(Qe("Use a different listening wallet", () => void ei().then((Ae) => {
          Ae === "stacks" && fs();
        }), "quiet")) : Zn.push(Qe("Use a different listening wallet", () => void c.unlock(!0), "quiet"));
        break;
      case "link":
        Ye.push(T("p", `Link to ${At(f.main)} · free`)), Dt.push(T("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), Dt.push(T("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), Gt.push(Qe(f.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void c.link(), "primary"));
        break;
      case "loading":
        Ye.push(T("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (f.depositPending ? f.arrival && Ye.push(Nn(f.arrival)) : An(f) ? Ye.push(T("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Ip = f.gift) != null && Ip.player ? Ye.push(T("p", "Out of plays · add more to keep listening", "ppp-bad")) : f.entries.length ? Ye.push(T("p", "No plays left · add plays to keep counting", "ppp-bad")) : Ye.push(T("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / lo)).toLocaleString()} plays`)), f.entries.length && Dt.push(T("p", "Playback is paused until your top-up confirms.")), f.payingOn && !f.entries.length && Dt.push(T("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), p ? Dt.push(T("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : f.depositPending ? Dt.push(T("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : f.solo ? (Dt.push(T("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), Dt.push(T("p", f.listening || "", "ppp-addr-full")), f.listening && !f.depositPending && Gt.push(Tr("copy-address", "Copy my address", () => f.listening || "", "primary", () => bt(c.snapshot())))) : Dt.push(T("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), f.depositPending && f.depositTxid) {
          const Ae = T("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Ae.append(Jt("View", st(f.depositTxid))), Ye.push(Ae);
        } else f.allowance > 0n && !f.solo && !f.depositPending && Gt.push(Ar(f, `Deposit ${Jr(f.allowance)} STX from my wallet`, () => void c.deposit(), "primary"));
        break;
      }
      case "over":
        Ye.push(T("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), f.phrase && (Ye.push(T("p", "Or back up your player. With its 24 words written down it can hold more, because a lost passkey is no longer lost money.", "ppp-mute")), Gt.push(Qe("Back up my player · 24 words", () => void c.backup(), ""))), f.solo && !f.returnTo && (Ye.push(T("p", f.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), Ye.push(Le(f))), (!f.solo || f.returnTo) && Gt.push(Qe("Return excess", () => void c.returnFunds("excess"), "primary"), Qe("Return all", () => void c.returnFunds("all")));
        break;
      case "ready":
        if (f.payingOn && f.session && f.session.playsLeft > 0 && ((Lp = f.giftStop) == null ? void 0 : Lp.reason) !== "off") {
          const Ae = Math.min(f.session.playsLeft, f.playsLeft);
          Ye.push(T("p", `${Ae.toLocaleString()} plays left`, "ppp-ok")), Dt.push(T("p", yp + " The heart likes or unlikes from this wallet for 0.0003 STX.")), Gt.push(Qe("Switch off", () => void c.switchOff()));
        } else
          Ye.push(T("p", "Switch on music support to listen.", "ppp-mute")), Gt.push(Qe("Switch plays on", () => void c.switchOn(), "primary"));
        f.queued && Ye.push(T("p", f.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${f.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), f.balanceState === "low" && Ye.push(T("p", "Running low on plays", "ppp-warn")), f.aboveTarget && Ye.push(T("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), f.depositPending ? Ye.push(T("p", "Plays on their way…", "ppp-warn")) : f.allowance > 0n && f.balanceState !== "ok" && !f.solo && Gt.push(Ar(f, `Top up ${Jr(f.allowance)} STX`, () => void c.deposit()));
        break;
    }
    if (f.solo && f.listening && !f.depositPending) {
      const ne = f.step === "fund", Ae = f.step === "ready" && (f.balanceState === "low" || !!f.gift && f.giftPlays <= 20);
      ne ? Gt.unshift(Qe("Add plays", () => Q(), "primary")) : Ae ? Gt.push(Qe("Add plays", () => Q(), "primary")) : f.step === "ready" && Zn.push(Qe("Add plays", () => Q(), "quiet"));
    }
    if (f.solo && f.walletCannotSolo && Dt.push(T("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), f.solo && ["fund", "ready"].includes(f.step) && ((f.balance ?? 0n) > 0n && f.slot === 0 && Dt.push(Le(f)), Dt.push(mt()), f.slot === 0 && f.step === "ready" && f.entries.some((ne) => ne.kind === "play" && ne.status === "confirmed"))) {
      const ne = T("p", "New to Stacks? ", "ppp-mute");
      ne.append(Jt("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), Ye.push(ne);
    }
    if (f.walletOutdated && Dt.push(T("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), f.stuck && (Ye.push(T("p", f.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${f.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), Gt.push(Qe("Clear stuck payments", () => void c.clearStuck()))), ["ready", "fund"].includes(f.step) && (f.returnTo || f.gift) && (f.balance ?? 0n) > 0n && Zn.push(Qe(f.linked ? "Return all to my wallet" : f.gift ? "Return what is left…" : `Return all to ${At(f.returnTo)}`, () => void c.returnFunds("all"), "quiet")), f.slot > 0 && ((Cp = f.gift) != null && Cp.player) && ["ready", "fund"].includes(f.step) && f.giftPlays > 20 && Zn.push(W(f, "quiet")), f.phrase && ["ready", "fund", "over"].includes(f.step) && Zn.push(Qe(f.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void c.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(f.step) && Zn.push(Qe("Lock", () => void c.lock(), "quiet")), Ot && !tt && Zn.push(Qe(Xr ? "Hide listening wallet box" : "Show listening wallet box", () => {
      Xr = !Xr, bt(c.snapshot());
    }, "quiet")), [...Gt, ...Zn].forEach((ne) => ne.disabled = wp), wp && (Gt.length = 0), !an && f.balance !== void 0 && ["fund", "ready", "over"].includes(f.step) && !(f.step === "fund" && f.depositPending && f.balance === 0n) && !((Tp = f.gift) != null && Tp.player)) {
      const ne = f.balanceState === "ok" ? "ppp-ok" : f.balanceState === "low" ? "ppp-warn" : "ppp-bad", Ae = Ye.at(0);
      f.step === "ready" && Ae ? Ae.append(T("span", ` · ${as(f.balance)} STX`, ne)) : Ye.push(T("p", `Balance ${as(f.balance)} STX`, ne));
    }
    if (an) {
      for (const nt of [...Gt, ...Zn]) {
        const Qt = uT[nt.textContent ?? ""];
        Qt && (nt.textContent = Qt);
      }
      for (let nt = Ye.length - 1; nt >= 0; nt--) Py(Ye[nt].textContent) && Dt.unshift(...Ye.splice(nt, 1));
      for (let nt = Gt.length - 1; nt >= 0; nt--) Py(Gt[nt].textContent) && Zn.unshift(...Gt.splice(nt, 1));
      const ne = f.entries.some((nt) => nt.kind === "play"), Ae = hT(f.step, { played: ne, arriving: f.depositPending });
      Ae.length && Ye.length && Ae.shift(), Ye.push(...Ae.map((nt) => T("p", nt, "ppp-mute")));
    }
    if ((Bp = f.gift) != null && Bp.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(f.step)) {
      const ne = T("p", "", "ppp-gift");
      ne.append(`💿 Album · ${f.gift.player.title}`), f.gift.player.subtitle && ne.append(" · ", f.gift.player.subtitle);
      const Ae = ["ready", "fund", "over"].includes(f.step) && f.balance !== void 0 ? f.giftPlays === 0 && f.depositPending ? T("span", " · plays on their way", "ppp-warn") : T("span", f.giftPlays === 0 ? " · no plays left" : ` · ${f.giftPlays.toLocaleString()} ${f.giftPlays === 1 ? "play" : "plays"} left`, f.giftPlays === 0 ? "ppp-bad" : f.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Ae && ne.append(Ae);
      const nt = (_p = Ye.at(0)) == null ? void 0 : _p.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (f.step === "ready" && nt && /STX/.test(nt.textContent ?? "") && nt.remove(), Ye.unshift(ne), f.giftPlays <= 20 && ["ready", "fund"].includes(f.step) && !f.depositPending)
        if (f.slot > 0)
          Ye.splice(1, 0, T("p", f.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), W(f, "primary"));
        else {
          const Qt = T("p", f.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          Qt.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), Qt.append(Jt("Xverse", "https://www.xverse.app/download"), " and ", Jt("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), Ye.splice(1, 0, Qt);
        }
    }
    if (f.gift && !f.linked && ["fund", "ready", "over"].includes(f.step) && f.returnPlan.state === "ready") {
      const ne = f.returnPlan, Ae = T("div", "", "ppp-pick");
      Ae.append(T("p", ne.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const nt = T("ul", "", "ppp-gift-list");
      ne.steps.forEach((Qt, Ka) => {
        const ho = Qt.kind === "gift" ? "the unused gift" : Qt.kind === "deposit" ? "what was added to it" : "the rest", yr = T("li");
        yr.append(T("span", `${Ka + 1}. ${Jr(BigInt(Qt.send))} STX · ${ho}`, "t"), T("span", Qt.to ? ` → ${At(Qt.to)}` : " → choose an address below", Qt.to ? "ppp-mute" : "ppp-warn")), nt.append(yr);
      }), Ae.append(nt), ne.kept && Ae.append(T("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), ne.steps.some((Qt) => !Qt.to) && Ae.append(Le(f)), Ae.append(Qe(ne.steps.length > 1 ? `Confirm part 1 of ${ne.steps.length}` : "Confirm and return", () => void c.returnFunds("all"), "primary")), Ye.push(Ae);
    }
    const uo = Uc(f), Os = J ? uo : null, Yi = Yt(f, !!Os), n2 = Yi === "gift" || Yi === "arriving" || Yi === "new", ju = Os ? null : m.lines(l), Ru = ju && !m.claiming() ? ju : [...ju ?? [], ...S.banner(l, { bare: !!Os || Yi === "gift" || Yi === "arriving" })], Oc = _s && (S.pendingCode() || ["intro", "locked", "unsupported"].includes(f.step)) ? Sr(_s, S.pendingCode()) : [];
    Os || (Ye.unshift(...Ru), Ye.push(...yn(f)), Ye.unshift(...Oc)), f.solo && f.creditedTo && f.listening && !["intro", "off", "elsewhere", "loading"].includes(f.step) && Ye.unshift(T("p", `This is ${At(f.creditedTo)}'s listening wallet. Plays and likes count for ${At(f.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...Ye);
    const zu = document.querySelector(".ppp-switch");
    if (zu) {
      const ne = $.latest(), Ae = f.slot > 0, nt = ["fund", "ready", "over"].includes(f.step) && (Ae || !!ne);
      if (zu.hidden = !nt, nt) {
        const Qt = (yr, Fc, jc, Yu) => {
          const Ji = Qe("", Yu, "ppp-tab");
          return Ji.setAttribute("aria-pressed", String(jc)), Ji.append(T("span", yr, "tt"), T("span", Fc === void 0 ? "…" : `${Pt(Fc).toLocaleString()} plays`, "ts")), Ji.disabled = !!f.busy, Ji;
        }, Ka = Ae ? ((Np = (Mp = f.gift) == null ? void 0 : Mp.player) == null ? void 0 : Np.title) ?? "Album" : ne.title, ho = Qe("View all albums" + ($.count() > 1 ? ` (${$.count()})` : ""), () => {
          if (Gi()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const yr = document.querySelector(".ppp-shelf");
          yr && (yr.hidden = !1, yr.open = !yr.open, ho.setAttribute("aria-expanded", String(yr.open)), yr.open && requestAnimationFrame(() => yr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        ho.setAttribute("aria-expanded", String(!!((Pp = document.querySelector(".ppp-shelf")) != null && Pp.open))), zu.replaceChildren(
          Qt("🎧 My player", Ae ? (Hp = f.likeFunds) == null ? void 0 : Hp.balance : f.balance, !Ae, () => {
            Ae && c.openAlbum(0);
          }),
          Qt("💿 " + Ka, Ae ? f.balance : void 0, Ae, () => {
            !Ae && ne && c.openAlbum(ne.slot);
          }),
          ho
        );
      }
    }
    const fo = $.render(f), qi = document.querySelector(".ppp-shelf"), Wi = Gi() ? document.getElementById("shelfBox") : null;
    if (Wi)
      $.count() > 6 ? Wi.dataset.many = "1" : delete Wi.dataset.many, fo ? Wi.firstChild !== fo && Wi.replaceChildren(fo) : Wi.replaceChildren(), qi && (qi.hidden = !0), B(!!fo);
    else if (qi) {
      qi.hidden = !fo;
      const ne = qi.querySelector("summary");
      ne && (ne.textContent = $.count() > 0 ? `♪ My albums (${$.count()})` : "♪ My albums");
      const Ae = qi.querySelector(".ppp-shelf-body");
      fo && Ae && !Ae.contains(fo) && Ae.replaceChildren(fo);
    }
    const Ga = S.renderFold(l);
    if (s(".ppp-gifts").hidden = !Ga, Ga && !s(".ppp-gift-body").contains(Ga) && s(".ppp-gift-body").replaceChildren(Ga), Ga && Qs) {
      Qs = !1;
      const ne = s(".ppp-gifts");
      ne.open = !0, requestAnimationFrame(() => ne.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Dc = document.querySelector("#ppp .ppp-featured");
    if (Dc) {
      const ne = f.step === "ready" ? R.render() : null;
      Dc.hidden = !ne, ne && Dc.firstChild !== ne && Dc.replaceChildren(ne);
    }
    const Vu = document.querySelector("#ppp .ppp-release-in-slot");
    if (Vu) {
      const ne = ["off", "elsewhere", "unsupported"].includes(f.step) ? [] : D.banner();
      Vu.hidden = !ne.length, Vu.replaceChildren(...ne);
    }
    const Zi = document.querySelector("#ppp .ppp-release");
    if (Zi) {
      const ne = ["off", "elsewhere", "unsupported"].includes(f.step) ? null : D.fold();
      if (Zi.hidden = !ne, ne) {
        const Ae = document.activeElement instanceof HTMLElement && Zi.contains(document.activeElement) ? document.activeElement : null, nt = ((Up = Zi.querySelector(".ppp-release-songs")) == null ? void 0 : Up.scrollTop) ?? 0;
        (Op = Zi.querySelector(".ppp-release-body")) == null || Op.replaceChildren(...ne);
        const Qt = Zi.querySelector(".ppp-release-songs");
        Qt && nt && (Qt.scrollTop = nt), Ae && Ae.isConnected && document.activeElement !== Ae && Ae.focus({ preventScroll: !0 });
      }
    }
    e2(f);
    const Gu = document.querySelector("#ppp .ppp-yours");
    if (Gu) {
      const ne = f.solo && !!f.listening && f.slot === 0 && ["fund", "ready"].includes(f.step);
      Gu.hidden = !ne;
      const Ae = Gu.querySelector(".ppp-yours-body");
      if (ne && Ae && Ae.getAttribute("data-for") !== f.listening) {
        Ae.setAttribute("data-for", f.listening);
        const nt = (Yu, ...Ji) => {
          const Dp = T("details", "", "ppp-yours-item");
          return Dp.append(T("summary", Yu), ...Ji), Dp;
        }, Qt = T("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        Qt.append(T("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const Ka = T("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), ho = T("p");
        ho.append(Jt("Find a name at BNS One →", "https://bns.one"));
        const yr = T("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), Fc = T("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), jc = T("p");
        jc.append(Jt("See the giveaway →", "https://xtrata.xyz/giveaway")), Ae.replaceChildren(
          nt("Give your player a name", Qt, Ka, T("p", f.listening, "ppp-addr-full"), Tr("copy-yours-address", "Copy my player’s code", () => c.snapshot().listening || "", "tiny", () => bt(c.snapshot())), ho),
          nt("Link it to a wallet you already have", yr),
          nt("Bring a friend in", Fc, jc)
        );
      }
    }
    s(".ppp-body").replaceChildren(...Dt), s(".ppp-actions").replaceChildren(...Gt), s(".ppp-actions2").replaceChildren(...Zn);
    const Ku = f.busy || f.message || "", mp = s(".ppp-msg"), Xu = Ku && Ye.some((ne) => (ne.textContent ?? "").startsWith(Ku.replace(/[.✓\s]+$/, ""))) ? "" : Ku, bp = !Xu && !f.error ? f.notice : j && !Xu ? f.error : "";
    mp.textContent = Xu || bp, mp.classList.toggle("is-warn", !!bp), s(".ppp-err").textContent = j ? "" : f.error;
    const r2 = f.entries.filter((ne) => ne.kind === "play");
    s(".ppp-recent").hidden = !f.entries.length, s(".ppp-recent-list").replaceChildren(...r2.slice(0, 5).map((ne) => {
      const Ae = T("li"), nt = ne.status === "confirmed" ? "ok" : ne.status === "failed" ? "bad" : "warn";
      return Ae.append(T("span", "", "d " + nt), T("span", Ns(ne), "t"), T("span", cs(ne.created), "ppp-mute")), ne.txid && Ae.append(Jt("tx", st(ne.txid))), Ae;
    })), Q1(f), s(".ppp-wallets").hidden = !(Xi.childElementCount || Zn.length), s(".ppp-more").hidden = !Dt.length;
    const xp = s(".ppp-history");
    xp.hidden = !f.entries.length, f.entries.length && vr(), xp.replaceChildren(T("summary", `All activity (${f.entries.length})`), ...f.entries.slice(0, 20).map((ne) => {
      const Ae = T("div", "", "ppp-row"), nt = ne.kind === "play" ? [T("span", Ns(ne), "ppp-song"), T("span", ` · ${Jr(BigInt(ne.amount))} STX to ${At(ne.recipient)}`, "ppp-mute")] : ne.kind === "like" ? [T("span", `${ne.liked ? "♥ Liked" : "Unliked"} ${Ns(ne)}`, "ppp-song"), T("span", ` · for ${f.linked ? At(f.linked) : "this listening wallet"}`, "ppp-mute")] : [T("span", `Returned ${Jr(BigInt(ne.amount))} STX`, "ppp-song"), T("span", ` to ${At(ne.recipient)}`, "ppp-mute")];
      return Ae.append(
        T("span", Ri[ne.status] || ne.status, "ppp-status " + (eo[ne.status] || "")),
        ...nt,
        T("span", ` · ${new Date(ne.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), ne.txid && Ae.append(Jt("tx ↗", st(ne.txid))), Ae;
    })), E == null || E.render(Os ? Du(f, Os, [...Oc, ...Ru]) : null), P(f, !!Os, n2 ? [...Oc, ...Ru] : Oc, Yi), J1(f, !!Os || !!(Fe != null && Fe.showing())), t2(f, Os), se.isOpen() && se.refresh(), fp();
    const Sp = (uo == null ? void 0 : uo.mode) === "open" ? null : Tn(f);
    at == null || at.render((uo == null ? void 0 : uo.mode) === "open" ? Du(f, uo, []) : Sp ? { ...Du(f, { mode: "open", player: Sp }, []), plays: f.balance === void 0 ? null : f.playsLeft } : null);
  }
  function Gi() {
    const l = document.documentElement;
    return l.hasAttribute("data-skin") && !l.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Uc(l) {
    var f;
    if (["off", "elsewhere", "not-invited"].includes(l.step)) return null;
    if (l.slot > 0 && ((f = l.gift) != null && f.player) && ["fund", "ready", "over", "link", "loading"].includes(l.step))
      return l.root && et({ root: l.root, slot: l.slot, player: l.gift.player }), { mode: "open", player: l.gift.player };
    const p = S.incomingAlbum();
    if (p) return { mode: "arrive", player: p.player, from: p.from, offered: p.plays };
    const y = ot();
    return y && (l.step === "locked" || Te && l.step === "loading") ? { mode: "locked", player: y.player } : null;
  }
  const Ra = (l, p, y, f, j) => `/awards/${l.id}#${new URLSearchParams({ n: String(p), a: y, ...j ? { b: j } : {}, p: String(f), s: Oy(Jg, p, y) })}`;
  function Ki(l) {
    const p = l.award;
    return !p || !["ready", "fund", "over", "link"].includes(l.step) ? null : p.claimTx ? Be ? "making" : null : p.state === "claimed" ? Be && p.inscription !== void 0 ? "yours" : null : p.state !== "ready" || ke || l.step === "link" && K !== "have" ? null : K === "making" || K === "yours" ? "ready" : K;
  }
  function J1(l, p) {
    if (!H) return;
    const y = l.award, f = y != null && y.cls && bl(y.cls) ? di(y.cls) : null, j = l.slot === 0 ? l.listening : l.root, ie = p || !y || !f || !j || y.number === void 0 ? null : Ki(l);
    if (!ie || !y || !f || !j) {
      H.render(null, p);
      return;
    }
    ie === "have" && l.linked && !Oe && (Oe = !0, c.awardRefresh());
    const xe = typeof y.name == "string" && y.name ? y.name : null, me = [];
    l.error && me.push(T("p", l.error, "ppp-warn"));
    const tt = (Ot) => {
      K = Ot, Ot === "name" && (Be = !0), bt(c.snapshot());
    };
    H.render({
      screen: ie,
      tier: f,
      number: y.number,
      need: y.need ?? 0,
      player: j,
      name: y.name,
      inscription: y.inscription,
      art: ie === "yours" && y.inscription !== void 0 ? `/i/${y.inscription}` : Ra(f, y.number, j, y.need ?? 0, xe),
      claimLink: y.claimTx ? st(y.claimTx) : void 0,
      status: me,
      asking: !!l.busy || l.armed,
      busy: !!l.busy,
      main: l.main ? At(l.main) : null,
      canLink: l.step === "link",
      linked: !!l.linked,
      copyAddress: () => Tr("award-player-address", "Copy my player’s address", () => j, "tiny", () => bt(c.snapshot())),
      go: tt,
      claim: (Ot) => {
        Be = !0, c.claimAward(Ot);
      },
      refresh: () => void c.awardRefresh(),
      connect: () => {
        var Ot;
        return (Ot = document.getElementById("radio-wallet-connect")) == null ? void 0 : Ot.click();
      },
      link: () => void c.link(),
      later: () => {
        ke = !0;
        try {
          localStorage.setItem(Z, String(Date.now()));
        } catch {
        }
        bt(c.snapshot());
      },
      done: () => {
        Be = !1, K = "ready", bt(c.snapshot());
      }
    }, p);
  }
  function Q1(l) {
    const p = document.querySelector("#ppp .ppp-paid");
    if (!p) return;
    const y = document.documentElement, f = l.entries.filter((me) => me.kind === "play" && !["failed", "cancelled"].includes(me.status)), j = y.hasAttribute("data-skin") && !y.hasAttribute("data-view") && f.length > 0;
    if (Wn = j, p.hidden = !j, !j) {
      p.replaceChildren();
      return;
    }
    vr();
    const ie = T("ol");
    for (const me of f.slice(0, Mn ? Ur : Zs)) {
      const { title: tt, artist: Ot } = ds(me.song, me), ve = tt || `Song #${me.song}`, Ue = T("li", "", "ppp-paid__row"), Xe = T("span", "", "ppp-paid__art"), He = fi(String(me.song));
      if (He) {
        const an = document.createElement("img");
        an.src = He, an.alt = "", an.decoding = "async", Xe.append(an);
      } else
        Xe.textContent = "♪", Xe.setAttribute("aria-hidden", "true");
      const zt = T("span", "", "ppp-paid__t");
      if (zt.append(T("b", ve), T("span", [Ot, Wo(me.created)].filter(Boolean).join(" · "))), Ue.append(Xe, zt), me.status === "confirmed" && me.txid) {
        const an = Jt("Receipt", st(me.txid));
        an.className = "ppp-paid__r", an.setAttribute("aria-label", `Receipt for ${ve}`), Ue.append(an);
      } else Ue.append(T("span", me.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      ie.append(Ue);
    }
    const xe = [T("h4", "Who you have paid"), ie];
    if (f.length > Zs) {
      const me = Qe(Mn ? "Show fewer" : `Show more (${Math.min(f.length, Ur) - Zs})`, () => {
        Mn = !Mn, bt(c.snapshot());
      }, "ppp-paid__more");
      xe.push(me);
    }
    xe.push(T("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), p.replaceChildren(...xe);
  }
  function e2(l) {
    var Ue;
    const p = document.querySelector("#ppp .ppp-award");
    if (!p) return;
    const y = l.award, f = l.slot === 0 ? l.listening : l.root, j = y != null && y.cls && bl(y.cls) ? di(y.cls) : null, ie = !!y && !!j && !!f && ["ready", "fund", "over"].includes(l.step) && !(y.state === "unavailable" && y.number === void 0);
    if (p.hidden = !ie, !ie || !y || !j || !f) {
      p.replaceChildren();
      return;
    }
    const xe = JSON.stringify([y, f, !!l.busy]);
    if (p.getAttribute("data-sig") === xe) return;
    p.setAttribute("data-sig", xe);
    const me = (Xe) => {
      const He = T("p", "", "ppp-award__h");
      return He.append(T("b", `${j.mark} Music Hero award`), T("span", Xe)), He;
    }, tt = `No. ${String(y.number ?? 0).padStart(4, "0")}`, Ot = (Xe) => {
      const He = T("div", "", "ppp-award__art"), zt = document.createElement("iframe");
      return zt.src = Xe, zt.title = `${j.name} record`, zt.setAttribute("sandbox", "allow-scripts"), zt.setAttribute("loading", "lazy"), He.append(zt), He;
    }, ve = [];
    if (y.state === "claimed") {
      if (ve.push(me(`${j.name} record · ${tt}`)), y.inscription !== void 0 && ve.push(Ot(`/i/${y.inscription}`)), ve.push(T("p", y.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : y.holds === null || y.holds === void 0 ? `Yours: Xtrata inscription #${y.inscription}.` : `Yours for good: Xtrata inscription #${y.inscription}. It gives your player its ${j.name} colours.`, y.holds === !1 ? "ppp-mute" : "ppp-ok")), y.inscription !== void 0) {
        const Xe = T("p");
        Xe.append(Jt("Open it full screen ↗", `/i/${y.inscription}`)), ve.push(Xe);
      }
      if (y.sendTx) {
        const Xe = T("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Xe.append(Jt("View", st(y.sendTx))), ve.push(Xe);
      } else if (y.holds === !0 && y.inscription !== void 0) {
        const Xe = T("details", "", "ppp-award__send"), He = document.createElement("input");
        He.type = "text", He.placeholder = "SP… address to send it to", He.autocomplete = "off", He.spellcheck = !1, He.setAttribute("aria-label", "Address to send your record to");
        const zt = Qe("Send my record…", () => void c.sendAward(He.value), "");
        zt.disabled = !!l.busy, Xe.append(
          T("summary", "Send this record to someone"),
          T("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          He,
          zt
        ), ve.push(Xe);
      }
    } else if (y.claimTx) {
      ve.push(me(`${j.name} record · ${tt}`));
      const Xe = T("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      Xe.append(Jt("View", st(y.claimTx))), ve.push(Xe);
    } else if (y.state === "ready") {
      ve.push(me(`${j.name} record · ${tt}`));
      const Xe = typeof y.name == "string" && y.name ? y.name : null, He = new URLSearchParams({ n: String(y.number), a: f, ...Xe ? { b: Xe } : {}, p: String(y.need), s: Oy(Jg, y.number, f) });
      ve.push(Ot(`/awards/${j.id}#${He}`)), ve.push(T("p", `Your ${j.name} record is ready. You have paid artists for ${(Ue = y.need) == null ? void 0 : Ue.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const zt = T("div", "", "ppp-award__row");
      Xe ? (ve.push(T("p", `Its plaque will carry ${Xe} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), zt.append(Qe("Claim my record", () => {
        Be = !0, c.claimAward("auto");
      }, "primary"), Qe("Use my address only", () => {
        Be = !0, c.claimAward("none");
      }, "quiet"))) : y.name === null ? (ve.push(T("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), zt.append(Qe("Claim my record", () => {
        Be = !0, c.claimAward("none");
      }, "primary"), Qe("Check for a name again", () => void c.awardRefresh(), "quiet"))) : (ve.push(T("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), zt.append(Qe("Check for a name again", () => void c.awardRefresh(), "primary"), Qe("Claim with my address only", () => void c.claimAward("none"), "quiet"))), zt.querySelectorAll("button").forEach((an) => {
        an.disabled = !!l.busy;
      }), ve.push(zt, T("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (y.state === "earning" && y.have !== void 0 && y.need) {
      ve.push(me(`${y.have.toLocaleString()} of ${y.need.toLocaleString()} paid plays`));
      const Xe = T("div", "", "ppp-award__bar"), He = document.createElement("i");
      He.style.width = `${Math.min(100, Math.round(y.have / y.need * 100))}%`, Xe.append(He);
      const zt = y.need - y.have;
      ve.push(Xe, T("p", `${zt.toLocaleString()} more ${zt === 1 ? "play" : "plays"} and your ${j.name} record is yours to claim.`, "ppp-mute"));
    } else
      ve.push(me(`${j.name} record · ${tt}`)), ve.push(T("p", y.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : y.state === "class-full" || y.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    p.replaceChildren(...ve);
  }
  function t2(l, p) {
    var me;
    const y = document.querySelector(".ppp-skin");
    if (!y) return;
    if (!p && (H != null && H.showing()) && ((me = l.award) != null && me.cls) && bl(l.award.cls) && (l.busy || l.armed)) {
      const tt = di(l.award.cls), Ot = T("span", "", "ppp-skin__t");
      Ot.append(T("b", `${tt.name} record · No. ${String(l.award.number ?? 0).padStart(4, "0")}`), T("span", "Xtrata Music Hero")), y.hidden = !1, y.replaceChildren(T("span", tt.mark, "ppp-skin__art ppp-skin__art--none"), Ot);
      return;
    }
    const f = !!p && (!!l.busy || l.armed);
    if (y.hidden = !f, !f || !p) {
      y.replaceChildren();
      return;
    }
    const j = ic(p.player.cover), ie = j ? T("img", "", "ppp-skin__art") : T("span", "♪", "ppp-skin__art ppp-skin__art--none");
    j && (ie.src = j, ie.alt = "");
    const xe = T("span", "", "ppp-skin__t");
    xe.append(T("b", p.player.title), T("span", p.mode === "arrive" && p.from ? `A gift from ${p.from}` : p.player.subtitle || "Your album")), y.replaceChildren(ie, xe);
  }
  function Du(l, p, y) {
    var tt, Ot, ve, Ue, Xe;
    const f = !!l.busy || l.armed, j = [...y];
    l.depositPending && l.arrival && j.push(Nn(l.arrival)), l.error ? j.push(T("p", l.error, l.error === iu ? "ppp-warn" : "ppp-bad")) : l.message && !f ? j.push(T("p", l.message, "ppp-cyan")) : l.notice && j.push(T("p", l.notice, "ppp-warn")), p.mode === "open" && $t && ((tt = l.likeFunds) != null && tt.album) && l.likeFunds.low && !l.likeFunds.pending && j.push(T("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let ie = "Kept on this device with Face ID or your passkey. No app or account needed.", xe = null, me = null;
    if (p.mode === "locked")
      xe = { label: "Continue listening", run: () => {
        Te = ot(), c.unlock();
      } }, me = { label: "Use a different passkey", run: () => {
        Te = null, c.unlock(!0);
      } };
    else if (p.mode === "arrive")
      if (l.step === "intro" && Al(V) && V.album === p.player.id) {
        const He = window.XtrataRadio, zt = Gr(p.player)[0], an = V.phase === "playing";
        xe = { label: an && !!((ve = (Ot = He == null ? void 0 : He.getState) == null ? void 0 : Ot.call(He)) != null && ve.playing) ? "Pause" : an ? "Carry on" : "Play the first song", run: () => {
          var ao, Us;
          an ? (ao = He == null ? void 0 : He.playPause) == null || ao.call(He) : zt && ((Us = He == null ? void 0 : He.playToken) == null || Us.call(He, zt.id));
        } }, me = { label: "Make my player and hear it all", run: () => void c.create() }, ie = "The first song is free. Nothing to set up yet.";
      } else if (l.step === "intro") {
        const He = V.phase === "done" && V.album === p.player.id;
        He && !j.length && j.push(T("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), xe = { label: He ? "Keep listening" : "Open album", run: () => void c.create() }, me = { label: "I've used Xtrata Music here before", run: () => void c.unlock(!0) };
      } else l.step === "locked" ? (xe = { label: "Open album", run: () => void c.unlock() }, me = { label: "Use a different passkey", run: () => void c.unlock(!0) }) : l.step === "unsupported" ? j.push(T("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : j.length || j.push(T("p", "Opening your album…", "ppp-cyan"));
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
      primary: xe,
      secondary: me,
      hint: xe ? ie : void 0,
      asking: f,
      busy: !!l.busy,
      myPlays: $e(l),
      topUps: Bl,
      canMake: !!((Xe = (Ue = l.gate) == null ? void 0 : Ue.gifts) != null && Xe.admin)
    };
  }
  const io = document.getElementById("findBox"), lp = document.getElementById("findBody"), za = io && lp ? BT(lp, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((l) => l.ok ? l.json() : Promise.reject(new Error("catalogue unavailable"))).then((l) => IT(l == null ? void 0 : l.tracks, (p, y) => ({ title: uy(p, us(y.title) ? "" : y.title), artist: cy(p, y.artist || "") }))),
    play: (l) => {
      var p, y;
      (y = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || y.call(p, l);
    },
    current: () => {
      var p, y, f, j;
      const l = Number((j = (f = (y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : y.call(p)) == null ? void 0 : f.nowPlaying) == null ? void 0 : j.tokenId);
      return Number.isSafeInteger(l) ? l : null;
    },
    locked: () => {
      var l;
      return !!((l = c.snapshot().albumLock) != null && l.locked);
    },
    explicit: (l) => {
      var p, y;
      return !!((y = (p = window.XtrataRadio) == null ? void 0 : p.isExplicit) != null && y.call(p, l));
    },
    liked: (l) => dp().has(l),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => g(0)
  }) : null;
  io == null || io.addEventListener("toggle", () => {
    io.open && (za == null || za.load());
  });
  let up = "";
  const dp = () => {
    var p, y, f;
    const l = (f = (y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : y.call(p)) == null ? void 0 : f.likes;
    return new Set(Array.isArray(l) ? l.map((j) => Number(j == null ? void 0 : j.tokenId)).filter(Number.isSafeInteger) : []);
  }, fp = () => {
    var p, y, f, j, ie;
    if (!za || !(io != null && io.open)) return;
    const l = `${!!((p = c.snapshot().albumLock) != null && p.locked)}|${((ie = (j = (f = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : f.call(y)) == null ? void 0 : j.nowPlaying) == null ? void 0 : ie.tokenId) ?? ""}|${[...dp()].sort((xe, me) => xe - me).join(",")}`;
    l !== up && (up = l, za.refresh());
  }, Fu = /* @__PURE__ */ new Map();
  let hp = !1;
  const pp = () => {
    const l = window.XtrataRadio;
    return l != null && l.subscribe ? (l.subscribe((p) => {
      const y = p == null ? void 0 : p.nowPlaying;
      if (y && Number.isSafeInteger(Number(y.tokenId)) && Fu.set(Number(y.tokenId), { title: y.title || void 0, artist: y.artist || void 0 }), fp(), ye) {
        const f = `${(y == null ? void 0 : y.tokenId) ?? ""}|${!!(p != null && p.playing)}`;
        f !== te && (te = f, bt(c.snapshot()));
      }
      if (Al(V)) {
        const f = !!(p != null && p.playing);
        ue({ kind: "now", track: y && y.tokenId != null ? String(y.tokenId) : null, playing: f, at: Date.now() }), f !== hp && (hp = f, bt(c.snapshot()));
      }
    }), !0) : !1;
  };
  if (!pp()) {
    const l = setInterval(() => {
      pp() && clearInterval(l);
    }, 500);
    setTimeout(() => clearInterval(l), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (l) => {
    const p = l.detail;
    if (Al(V) && ue({ kind: "listened", at: Date.now() }), p && Number.isSafeInteger(p.song) && typeof p.id == "string" && /^[0-9a-f]{32}$/.test(p.id)) {
      vr();
      const y = ds(p.song, Fu.get(p.song));
      c.onListened({ song: p.song, id: p.id, title: y.title || void 0, artist: y.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void c.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || c.refresh();
  }), setInterval(() => {
    !document.hidden && (t || c.snapshot().step !== "off") && c.refresh();
  }, 15e3), c.refresh();
}
const zT = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", VT = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, GT = () => VT() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, KT = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, XT = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', Z1 = class {
  constructor(e) {
    C8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && qA(e), this.callback(vu(e));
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
    var r, s, o, i, a, c, d, h, u, m;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (c = (a = e.mozillaAddOnsUrl) !== null && a !== void 0 ? a : this.getMobileUrl(e)) !== null && c !== void 0 ? c : e.webUrl : n === "Android" ? (h = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && h !== void 0 ? h : e.webUrl : (m = (u = this.getBrowserUrl(e)) !== null && u !== void 0 ? u : e.webUrl) !== null && m !== void 0 ? m : this.getMobileUrl(e);
  }
  render() {
    const e = GT(), t = KT(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return it("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, it("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), it("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, it("div", { class: "flex flex-col space-y-[10px]" }, it("div", { class: "flex items-center" }, it("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), it("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, it("span", { class: "sr-only" }, "Close popup"), it("img", { src: zT }))), r ? it("p", null, "Select the wallet you want to connect to.") : it("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && it("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && it("div", { class: "mt-6" }, it("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), it("ul", { class: "space-y-3" }, this.installedProviders.map((o) => it("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, it("div", { class: "aspect-square basis-9 overflow-hidden" }, it("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), it("div", { class: "flex-1" }, it("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && it("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), it("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && it("div", { class: "mt-6" }, r ? it("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : it("div", { class: "mb-5 flex justify-between" }, it("p", { class: "text-sm font-medium" }, "Recommended wallets"), it("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, it("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, it("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), it("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), it("p", null, "What is a wallet? ", it("span", { class: "align-text-bottom text-[9px]" }, "↗")))), it("ul", { class: "space-y-3" }, n.map((o) => it("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, it("div", { class: "aspect-square basis-9 overflow-hidden" }, it("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), it("div", { class: "flex-1" }, it("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && it("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && it("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return u8(this);
  }
};
Z1.style = XT;
const YT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: Z1
}, Symbol.toStringTag, { value: "Module" }));

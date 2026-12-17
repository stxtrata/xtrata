var Ux = Object.defineProperty;
var Hx = (e, t, n) => t in e ? Ux(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var wi = (e, t, n) => Hx(e, typeof t != "symbol" ? t + "" : t, n);
var kr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Sw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function ju(e) {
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
      typeof kr < "u" && kr || {}, r = {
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
      function s(w) {
        return w && DataView.prototype.isPrototypeOf(w);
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
        ], i = ArrayBuffer.isView || function(w) {
          return w && o.indexOf(Object.prototype.toString.call(w)) > -1;
        };
      function c(w) {
        if (typeof w != "string" && (w = String(w)), /[^a-z0-9\-#$%&'*+.^_`|~!]/i.test(w) || w === "")
          throw new TypeError('Invalid character in header field name: "' + w + '"');
        return w.toLowerCase();
      }
      function u(w) {
        return typeof w != "string" && (w = String(w)), w;
      }
      function d(w) {
        var E = {
          next: function() {
            var R = w.shift();
            return { done: R === void 0, value: R };
          }
        };
        return r.iterable && (E[Symbol.iterator] = function() {
          return E;
        }), E;
      }
      function h(w) {
        this.map = {}, w instanceof h ? w.forEach(function(E, R) {
          this.append(R, E);
        }, this) : Array.isArray(w) ? w.forEach(function(E) {
          if (E.length != 2)
            throw new TypeError("Headers constructor: expected name/value pair to be length 2, found" + E.length);
          this.append(E[0], E[1]);
        }, this) : w && Object.getOwnPropertyNames(w).forEach(function(E) {
          this.append(E, w[E]);
        }, this);
      }
      h.prototype.append = function(w, E) {
        w = c(w), E = u(E);
        var R = this.map[w];
        this.map[w] = R ? R + ", " + E : E;
      }, h.prototype.delete = function(w) {
        delete this.map[c(w)];
      }, h.prototype.get = function(w) {
        return w = c(w), this.has(w) ? this.map[w] : null;
      }, h.prototype.has = function(w) {
        return this.map.hasOwnProperty(c(w));
      }, h.prototype.set = function(w, E) {
        this.map[c(w)] = u(E);
      }, h.prototype.forEach = function(w, E) {
        for (var R in this.map)
          this.map.hasOwnProperty(R) && w.call(E, this.map[R], R, this);
      }, h.prototype.keys = function() {
        var w = [];
        return this.forEach(function(E, R) {
          w.push(R);
        }), d(w);
      }, h.prototype.values = function() {
        var w = [];
        return this.forEach(function(E) {
          w.push(E);
        }), d(w);
      }, h.prototype.entries = function() {
        var w = [];
        return this.forEach(function(E, R) {
          w.push([R, E]);
        }), d(w);
      }, r.iterable && (h.prototype[Symbol.iterator] = h.prototype.entries);
      function l(w) {
        if (!w._noBody) {
          if (w.bodyUsed)
            return Promise.reject(new TypeError("Already read"));
          w.bodyUsed = !0;
        }
      }
      function m(w) {
        return new Promise(function(E, R) {
          w.onload = function() {
            E(w.result);
          }, w.onerror = function() {
            R(w.error);
          };
        });
      }
      function S(w) {
        var E = new FileReader(), R = m(E);
        return E.readAsArrayBuffer(w), R;
      }
      function k(w) {
        var E = new FileReader(), R = m(E), H = /charset=([A-Za-z0-9_-]+)/.exec(w.type), W = H ? H[1] : "utf-8";
        return E.readAsText(w, W), R;
      }
      function x(w) {
        for (var E = new Uint8Array(w), R = new Array(E.length), H = 0; H < E.length; H++)
          R[H] = String.fromCharCode(E[H]);
        return R.join("");
      }
      function C(w) {
        if (w.slice)
          return w.slice(0);
        var E = new Uint8Array(w.byteLength);
        return E.set(new Uint8Array(w)), E.buffer;
      }
      function j() {
        return this.bodyUsed = !1, this._initBody = function(w) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = w, w ? typeof w == "string" ? this._bodyText = w : r.blob && Blob.prototype.isPrototypeOf(w) ? this._bodyBlob = w : r.formData && FormData.prototype.isPrototypeOf(w) ? this._bodyFormData = w : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) ? this._bodyText = w.toString() : r.arrayBuffer && r.blob && s(w) ? (this._bodyArrayBuffer = C(w.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(w) || i(w)) ? this._bodyArrayBuffer = C(w) : this._bodyText = w = Object.prototype.toString.call(w) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof w == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
        }, r.blob && (this.blob = function() {
          var w = l(this);
          if (w)
            return w;
          if (this._bodyBlob)
            return Promise.resolve(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(new Blob([this._bodyArrayBuffer]));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as blob");
          return Promise.resolve(new Blob([this._bodyText]));
        }), this.arrayBuffer = function() {
          if (this._bodyArrayBuffer) {
            var w = l(this);
            return w || (ArrayBuffer.isView(this._bodyArrayBuffer) ? Promise.resolve(
              this._bodyArrayBuffer.buffer.slice(
                this._bodyArrayBuffer.byteOffset,
                this._bodyArrayBuffer.byteOffset + this._bodyArrayBuffer.byteLength
              )
            ) : Promise.resolve(this._bodyArrayBuffer));
          } else {
            if (r.blob)
              return this.blob().then(S);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var w = l(this);
          if (w)
            return w;
          if (this._bodyBlob)
            return k(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(x(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(F);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var O = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function T(w) {
        var E = w.toUpperCase();
        return O.indexOf(E) > -1 ? E : w;
      }
      function K(w, E) {
        if (!(this instanceof K))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        E = E || {};
        var R = E.body;
        if (w instanceof K) {
          if (w.bodyUsed)
            throw new TypeError("Already read");
          this.url = w.url, this.credentials = w.credentials, E.headers || (this.headers = new h(w.headers)), this.method = w.method, this.mode = w.mode, this.signal = w.signal, !R && w._bodyInit != null && (R = w._bodyInit, w.bodyUsed = !0);
        } else
          this.url = String(w);
        if (this.credentials = E.credentials || this.credentials || "same-origin", (E.headers || !this.headers) && (this.headers = new h(E.headers)), this.method = T(E.method || this.method || "GET"), this.mode = E.mode || this.mode || null, this.signal = E.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Q = new AbortController();
            return Q.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && R)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(R), (this.method === "GET" || this.method === "HEAD") && (E.cache === "no-store" || E.cache === "no-cache")) {
          var H = /([?&])_=[^&]*/;
          if (H.test(this.url))
            this.url = this.url.replace(H, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var W = /\?/;
            this.url += (W.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      K.prototype.clone = function() {
        return new K(this, { body: this._bodyInit });
      };
      function F(w) {
        var E = new FormData();
        return w.trim().split("&").forEach(function(R) {
          if (R) {
            var H = R.split("="), W = H.shift().replace(/\+/g, " "), Q = H.join("=").replace(/\+/g, " ");
            E.append(decodeURIComponent(W), decodeURIComponent(Q));
          }
        }), E;
      }
      function D(w) {
        var E = new h(), R = w.replace(/\r?\n[\t ]+/g, " ");
        return R.split("\r").map(function(H) {
          return H.indexOf(`
`) === 0 ? H.substr(1, H.length) : H;
        }).forEach(function(H) {
          var W = H.split(":"), Q = W.shift().trim();
          if (Q) {
            var ge = W.join(":").trim();
            try {
              E.append(Q, ge);
            } catch (Ce) {
              console.warn("Response " + Ce.message);
            }
          }
        }), E;
      }
      j.call(K.prototype);
      function fe(w, E) {
        if (!(this instanceof fe))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (E || (E = {}), this.type = "default", this.status = E.status === void 0 ? 200 : E.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = E.statusText === void 0 ? "" : "" + E.statusText, this.headers = new h(E.headers), this.url = E.url || "", this._initBody(w);
      }
      j.call(fe.prototype), fe.prototype.clone = function() {
        return new fe(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, fe.error = function() {
        var w = new fe(null, { status: 200, statusText: "" });
        return w.ok = !1, w.status = 0, w.type = "error", w;
      };
      var re = [301, 302, 303, 307, 308];
      fe.redirect = function(w, E) {
        if (re.indexOf(E) === -1)
          throw new RangeError("Invalid status code");
        return new fe(null, { status: E, headers: { location: w } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(E, R) {
          this.message = E, this.name = R;
          var H = Error(E);
          this.stack = H.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function te(w, E) {
        return new Promise(function(R, H) {
          var W = new K(w, E);
          if (W.signal && W.signal.aborted)
            return H(new t.DOMException("Aborted", "AbortError"));
          var Q = new XMLHttpRequest();
          function ge() {
            Q.abort();
          }
          Q.onload = function() {
            var N = {
              statusText: Q.statusText,
              headers: D(Q.getAllResponseHeaders() || "")
            };
            W.url.indexOf("file://") === 0 && (Q.status < 200 || Q.status > 599) ? N.status = 200 : N.status = Q.status, N.url = "responseURL" in Q ? Q.responseURL : N.headers.get("X-Request-URL");
            var P = "response" in Q ? Q.response : Q.responseText;
            setTimeout(function() {
              R(new fe(P, N));
            }, 0);
          }, Q.onerror = function() {
            setTimeout(function() {
              H(new TypeError("Network request failed"));
            }, 0);
          }, Q.ontimeout = function() {
            setTimeout(function() {
              H(new TypeError("Network request timed out"));
            }, 0);
          }, Q.onabort = function() {
            setTimeout(function() {
              H(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Ce(N) {
            try {
              return N === "" && n.location.href ? n.location.href : N;
            } catch {
              return N;
            }
          }
          if (Q.open(W.method, Ce(W.url), !0), W.credentials === "include" ? Q.withCredentials = !0 : W.credentials === "omit" && (Q.withCredentials = !1), "responseType" in Q && (r.blob ? Q.responseType = "blob" : r.arrayBuffer && (Q.responseType = "arraybuffer")), E && typeof E.headers == "object" && !(E.headers instanceof h || n.Headers && E.headers instanceof n.Headers)) {
            var Je = [];
            Object.getOwnPropertyNames(E.headers).forEach(function(N) {
              Je.push(c(N)), Q.setRequestHeader(N, u(E.headers[N]));
            }), W.headers.forEach(function(N, P) {
              Je.indexOf(P) === -1 && Q.setRequestHeader(P, N);
            });
          } else
            W.headers.forEach(function(N, P) {
              Q.setRequestHeader(P, N);
            });
          W.signal && (W.signal.addEventListener("abort", ge), Q.onreadystatechange = function() {
            Q.readyState === 4 && W.signal.removeEventListener("abort", ge);
          }), Q.send(typeof W._bodyInit > "u" ? null : W._bodyInit);
        });
      }
      return te.polyfill = !0, n.fetch || (n.fetch = te, n.Headers = h, n.Request = K, n.Response = fe), t.Headers = h, t.Request = K, t.Response = fe, t.fetch = te, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : kr);
})();
const Dx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Fx(e, t) {
  const n = {};
  return Object.assign(n, Dx, t), await fetch(e, n);
}
function jx(e) {
  let t = Fx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function Rx(...e) {
  const { fetchLib: t, middlewares: n } = jx(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (c = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var _a;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(_a || (_a = {}));
var Pi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Pi || (Pi = {}));
var Qg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Qg || (Qg = {}));
const zx = "https://api.mainnet.hiro.so", Xx = "https://api.testnet.hiro.so", qx = "http://localhost:3999", Gx = ["mainnet", "testnet", "devnet", "mocknet"];
let Oa = class {
  constructor(t) {
    this.version = Pi.Mainnet, this.chainId = _a.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Pi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? Rx();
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
Oa.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Wl();
    case "testnet":
      return new Vx();
    case "devnet":
      return new Yx();
    case "mocknet":
      return new xw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${Gx.join(", ")}`);
  }
};
Oa.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Oa.fromName(e);
let Wl = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? zx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Pi.Mainnet, this.chainId = _a.Mainnet;
  }
}, Vx = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? Xx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Pi.Testnet, this.chainId = _a.Testnet;
  }
}, xw = class extends Oa {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? qx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Pi.Testnet, this.chainId = _a.Testnet;
  }
};
const Yx = xw, kw = "xtrata.wallet.bridge.v1", Kx = (e) => typeof e == "object" && e !== null && e.protocol === kw, Wx = (e) => Kx(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", Jx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class fc extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const e0 = 12e4;
class Zx {
  constructor(t) {
    wi(this, "pending", /* @__PURE__ */ new Map());
    wi(this, "listenTarget");
    wi(this, "closed", !1);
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
    wi(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !Wx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new fc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new fc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new fc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = Jx(), o = { protocol: kw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, c) => {
      const u = setTimeout(() => {
        this.pending.delete(s), c(
          new fc(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? e0}ms.`
          )
        );
      }, this.options.timeoutMs ?? e0);
      this.pending.set(s, { resolve: i, reject: c, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new fc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const Qx = ["SP", "SM"], e2 = ["ST", "SN"], t2 = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return Qx.includes(n) ? "mainnet" : e2.includes(n) ? "testnet" : null;
}, n2 = () => {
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
}, r2 = () => typeof window > "u" || !window.localStorage ? n2() : window.localStorage, Md = "xtrata.v15.1.wallet.session", t0 = "mainnet", lu = { isConnected: !1 }, o2 = (e) => e.address ? t2(e.address) ?? e.network : e.network, vw = (e) => !e.isConnected || !e.address ? { ...lu } : o2(e) !== t0 ? { ...lu } : {
  isConnected: !0,
  address: e.address,
  network: t0,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, s2 = (e) => {
  if (!e)
    return { ...lu };
  try {
    const t = JSON.parse(e);
    return vw(t);
  } catch {
    return { ...lu };
  }
}, i2 = (e) => {
  const t = vw(e);
  return JSON.stringify(t);
}, a2 = (e) => {
  const t = r2();
  return {
    load: () => s2(t.getItem(Md)),
    save: (n) => {
      t.setItem(Md, i2(n));
    },
    clear: () => {
      t.removeItem(Md);
    }
  };
}, c2 = "https://browser.blockstack.org/auth", l2 = {
  "@type": "Person",
  "@context": "http://schema.org"
}, Aw = ["store_write"], u2 = "blockstack-session", d2 = {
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
class ec extends Error {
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
class f2 extends ec {
  constructor(t, n = "") {
    super({ code: Yi.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class n0 extends ec {
  constructor(t = "") {
    super({ code: Yi.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class il extends ec {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: Yi.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class r0 extends ec {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: Yi.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Mf extends ec {
  constructor(t) {
    super({ code: Yi.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Ew extends ec {
  constructor(t) {
    super({ code: Yi.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const o0 = ["debug", "info", "warn", "error", "none"], Bf = {};
for (let e = 0; e < o0.length; e++) {
  const t = o0[e];
  Bf[t] = e;
}
class Ia {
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
    return Bf[d2.logLevel] <= Bf[t];
  }
}
function h2() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function p2() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Bd(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function g2() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function y2() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function m2(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Xh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = y2(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Ia.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = m2(s, e.toString(), n);
    throw Ia.error(o), new Error(o);
  }
  if (r)
    return {};
}
function oi(e, t) {
  return qh(pr(e), t);
}
function pr(e) {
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
  if (Nr(e, Uint8Array))
    return BigInt(`0x${lt(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function w2(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function s0(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Xc(e, t = 8) {
  return (typeof e == "bigint" ? e : pr(e)).toString(16).padStart(t * 2, "0");
}
function Ru(e) {
  return parseInt(e, 16);
}
function qh(e, t = 16) {
  const n = Xc(e, t);
  return Qt(n);
}
function b2(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function S2(e, t) {
  return e & BigInt(1) << t;
}
function Pf(e) {
  return x2(BigInt(`0x${lt(e)}`), BigInt(e.byteLength * 8));
}
function x2(e, t) {
  return S2(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const k2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function lt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += k2[n];
  return t;
}
function Qt(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = w2(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function Ki(e) {
  return new TextEncoder().encode(e);
}
function qc(e) {
  return new TextDecoder().decode(e);
}
function v2(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function A2(e) {
  return String.fromCharCode.apply(null, e);
}
function E2(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function i0(e) {
  if (e.some(E2))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Do(...e) {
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
function Hn(e) {
  return Do(...e.map((t) => typeof t == "number" ? i0([t]) : t instanceof Array ? i0(t) : t));
}
function Nr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const $w = "https://api.mainnet.hiro.so", Iw = "https://api.testnet.hiro.so", Cw = "http://localhost:3999", $2 = "https://hub.blockstack.org", I2 = 33, Pd = 32;
function C2(e) {
  if (e.length < Pd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Pd * 2), r = e.slice(2 + Pd * 2);
  return {
    recoveryId: Ru(t),
    r: n,
    s: r
  };
}
function Gh(e) {
  const t = typeof e == "string" ? Qt(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function L2(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function T2(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function N2(e, t) {
  return e[t];
}
function M2(e, t, n = 0) {
  return e[n] = t, e;
}
function B2(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function _i(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const P2 = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function _2(e, t) {
  const n = {};
  return Object.assign(n, P2, t), await fetch(e, n);
}
function O2(e) {
  let t = _2, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function U2(...e) {
  const { fetchLib: t, middlewares: n } = O2(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (c = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
class Lw {
  constructor(t = Aw.slice(), n = ((c) => (c = Xh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = c2) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function _f(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function H2(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Tw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function D2(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  _f(e.outputLen), _f(e.blockLen);
}
function F2(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function j2(e, t) {
  Tw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ai = {
  number: _f,
  bool: H2,
  bytes: Tw,
  hash: D2,
  exists: F2,
  output: j2
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const _d = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Co = (e, t) => e << 32 - t | e >>> t, R2 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!R2)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function z2(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function Vh(e) {
  if (typeof e == "string" && (e = z2(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Nw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Wi(e) {
  const t = (r) => e().update(Vh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Mw = class extends Nw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ai.hash(t);
    const r = Vh(n);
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
    return Ai.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ai.exists(this), Ai.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const zu = (e, t, n) => new Mw(e, t).update(n).digest();
zu.create = (e, t) => new Mw(e, t);
function X2(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let Yh = class extends Nw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = _d(this.buffer);
  }
  update(t) {
    Ai.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Vh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = _d(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ai.exists(this), Ai.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    X2(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = _d(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const q2 = (e, t, n) => e & t ^ ~e & n, G2 = (e, t, n) => e & t ^ e & n ^ t & n, V2 = new Uint32Array([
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
]), ks = new Uint32Array(64);
let Bw = class extends Yh {
  constructor() {
    super(64, 32, 8, !1), this.A = xs[0] | 0, this.B = xs[1] | 0, this.C = xs[2] | 0, this.D = xs[3] | 0, this.E = xs[4] | 0, this.F = xs[5] | 0, this.G = xs[6] | 0, this.H = xs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      ks[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = ks[l - 15], S = ks[l - 2], k = Co(m, 7) ^ Co(m, 18) ^ m >>> 3, x = Co(S, 17) ^ Co(S, 19) ^ S >>> 10;
      ks[l] = x + ks[l - 7] + k + ks[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = Co(c, 6) ^ Co(c, 11) ^ Co(c, 25), S = h + m + q2(c, u, d) + V2[l] + ks[l] | 0, x = (Co(r, 2) ^ Co(r, 13) ^ Co(r, 22)) + G2(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    ks.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, Y2 = class extends Bw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Ua = Wi(() => new Bw());
Wi(() => new Y2());
const K2 = {}, Pw = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: K2
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const Jt = BigInt(0), Sn = BigInt(1), Ys = BigInt(2), vc = BigInt(3), a0 = BigInt(8), ln = Object.freeze({
  a: Jt,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: Sn,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), c0 = (e, t) => (e + t / Ys) / t, al = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = ln, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -Sn * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = c0(o * e, t), u = c0(-r * e, t);
    let d = Ge(e - c * n - u * s, t), h = Ge(-c * r - u * o, t);
    const l = d > i, m = h > i;
    if (l && (d = t - d), m && (h = t - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: m, k2: h };
  }
}, bo = 32, Oi = 32, _w = 32, uu = bo + 1, du = 2 * bo + 1;
function l0(e) {
  const { a: t, b: n } = ln, r = Ge(e * e), s = Ge(r * e);
  return Ge(s + t * e + n);
}
const cl = ln.a === Jt;
class Kh extends Error {
  constructor(t) {
    super(t);
  }
}
function u0(e) {
  if (!(e instanceof nn))
    throw new TypeError("JacobianPoint expected");
}
class nn {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof jt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(jt.ZERO) ? nn.ZERO : new nn(t.x, t.y, Sn);
  }
  static toAffineBatch(t) {
    const n = ek(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return nn.toAffineBatch(t).map(nn.fromAffine);
  }
  equals(t) {
    u0(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t, u = Ge(s * s), d = Ge(c * c), h = Ge(n * d), l = Ge(o * u), m = Ge(Ge(r * c) * d), S = Ge(Ge(i * s) * u);
    return h === l && m === S;
  }
  negate() {
    return new nn(this.x, Ge(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Ge(t * t), o = Ge(n * n), i = Ge(o * o), c = t + o, u = Ge(Ys * (Ge(c * c) - s - i)), d = Ge(vc * s), h = Ge(d * d), l = Ge(h - Ys * u), m = Ge(d * (u - l) - a0 * i), S = Ge(Ys * n * r);
    return new nn(l, m, S);
  }
  add(t) {
    u0(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t;
    if (o === Jt || i === Jt)
      return this;
    if (n === Jt || r === Jt)
      return t;
    const u = Ge(s * s), d = Ge(c * c), h = Ge(n * d), l = Ge(o * u), m = Ge(Ge(r * c) * d), S = Ge(Ge(i * s) * u), k = Ge(l - h), x = Ge(S - m);
    if (k === Jt)
      return x === Jt ? this.double() : nn.ZERO;
    const C = Ge(k * k), j = Ge(k * C), O = Ge(h * C), T = Ge(x * x - j - Ys * O), K = Ge(x * (O - T) - m * j), F = Ge(s * c * k);
    return new nn(T, K, F);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = nn.ZERO;
    if (typeof t == "bigint" && t === Jt)
      return n;
    let r = h0(t);
    if (r === Sn)
      return this;
    if (!cl) {
      let l = n, m = this;
      for (; r > Jt; )
        r & Sn && (l = l.add(m)), m = m.double(), r >>= Sn;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = al.splitScalar(r), u = n, d = n, h = this;
    for (; o > Jt || c > Jt; )
      o & Sn && (u = u.add(h)), c & Sn && (d = d.add(h)), h = h.double(), o >>= Sn, c >>= Sn;
    return s && (u = u.negate()), i && (d = d.negate()), d = new nn(Ge(d.x * al.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = cl ? 128 / t + 1 : 256 / t + 1, r = [];
    let s = this, o = s;
    for (let i = 0; i < n; i++) {
      o = s, r.push(o);
      for (let c = 1; c < 2 ** (t - 1); c++)
        o = o.add(s), r.push(o);
      s = o.double();
    }
    return r;
  }
  wNAF(t, n) {
    !n && this.equals(nn.BASE) && (n = jt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Of.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = nn.normalizeZ(s), Of.set(n, s)));
    let o = nn.ZERO, i = nn.BASE;
    const c = 1 + (cl ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, l = BigInt(r);
    for (let m = 0; m < c; m++) {
      const S = m * u;
      let k = Number(t & d);
      t >>= l, k > u && (k -= h, t += Sn);
      const x = S, C = S + Math.abs(k) - 1, j = m % 2 !== 0, O = k < 0;
      k === 0 ? i = i.add(ll(j, s[x])) : o = o.add(ll(O, s[C]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = h0(t), s, o;
    if (cl) {
      const { k1neg: i, k1: c, k2neg: u, k2: d } = al.splitScalar(r);
      let { p: h, f: l } = this.wNAF(c, n), { p: m, f: S } = this.wNAF(d, n);
      h = ll(i, h), m = ll(u, m), m = new nn(Ge(m.x * al.beta), m.y, m.z), s = h.add(m), o = l.add(S);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return nn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(nn.ZERO);
    t == null && (t = o ? a0 : tc(s));
    const i = t, c = Ge(i * i), u = Ge(c * i), d = Ge(n * c), h = Ge(r * u), l = Ge(s * i);
    if (o)
      return jt.ZERO;
    if (l !== Sn)
      throw new Error("invZ was invalid");
    return new jt(d, h);
  }
}
nn.BASE = new nn(ln.Gx, ln.Gy, Sn);
nn.ZERO = new nn(Jt, Sn, Jt);
function ll(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Of = /* @__PURE__ */ new WeakMap();
class jt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Of.delete(this);
  }
  hasEvenY() {
    return this.y % Ys === Jt;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = zr(n ? t : t.subarray(1));
    if (!Jl(r))
      throw new Error("Point is not on curve");
    const s = l0(r);
    let o = Q2(s);
    const i = (o & Sn) === Sn;
    n ? i && (o = Ge(-o)) : (t[0] & 1) === 1 !== i && (o = Ge(-o));
    const c = new jt(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(t) {
    const n = zr(t.subarray(1, bo + 1)), r = zr(t.subarray(bo + 1, bo * 2 + 1)), s = new jt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Fo(t), r = n.length, s = n[0];
    if (r === bo)
      return this.fromCompressedHex(n);
    if (r === uu && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === du && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${uu} compressed bytes or ${du} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return jt.BASE.multiply(Ui(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = Hw(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Wh(Fo(t)), { n: c } = ln, u = r === 2 || r === 3 ? s + c : s, d = tc(u, c), h = Ge(-i * d, c), l = Ge(o * d, c), m = r & 1 ? "03" : "02", S = jt.fromHex(m + Zs(u)), k = jt.BASE.multiplyAndAddUnsafe(S, h, l);
    if (!k)
      throw new Error("Cannot recover signature: point at infinify");
    return k.assertValidity(), k;
  }
  toRawBytes(t = !1) {
    return Qs(this.toHex(t));
  }
  toHex(t = !1) {
    const n = Zs(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${Zs(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!Jl(n) || !Jl(r))
      throw new Error(t);
    const s = Ge(r * r), o = l0(n);
    if (Ge(s - o) !== Jt)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new jt(this.x, Ge(-this.y));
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
    const s = nn.fromAffine(this), o = n === Jt || n === Sn || this !== jt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = nn.fromAffine(t).multiplyUnsafe(r), c = o.add(i);
    return c.equals(nn.ZERO) ? void 0 : c.toAffine();
  }
}
jt.BASE = new jt(ln.Gx, ln.Gy);
jt.ZERO = new jt(Jt, Jt);
function d0(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function f0(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Ha(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: zr(n), left: e.subarray(t + 2) };
}
function W2(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Ha(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = f0(e.subarray(2)), { data: r, left: s } = f0(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Ha(s)}`);
  return { r: t, s: r };
}
class Rr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Ha(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Rr(fu(s.slice(0, 64)), fu(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = W2(n ? t : Qs(t));
    return new Rr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Fa(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Fa(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = ln.n >> Sn;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Rr(this.r, Ge(-this.s, ln.n)) : this;
  }
  toDERRawBytes() {
    return Qs(this.toDERHex());
  }
  toDERHex() {
    const t = d0(hc(this.s)), n = d0(hc(this.r)), r = t.length / 2, s = n.length / 2, o = hc(r), i = hc(s);
    return `30${hc(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return Qs(this.toCompactHex());
  }
  toCompactHex() {
    return Zs(this.r) + Zs(this.s);
  }
}
function Gs(...e) {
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
const J2 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ha(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += J2[e[n]];
  return t;
}
const Z2 = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function Zs(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(Jt <= e && e < Z2))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function Da(e) {
  const t = Qs(Zs(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function hc(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function fu(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function Qs(e) {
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
function zr(e) {
  return fu(Ha(e));
}
function Fo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : Qs(e);
}
function h0(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Fa(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Ge(e, t = ln.P) {
  const n = e % t;
  return n >= Jt ? n : t + n;
}
function Yr(e, t) {
  const { P: n } = ln;
  let r = e;
  for (; t-- > Jt; )
    r *= r, r %= n;
  return r;
}
function Q2(e) {
  const { P: t } = ln, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), u = e * e * e % t, d = u * u * e % t, h = Yr(d, vc) * d % t, l = Yr(h, vc) * d % t, m = Yr(l, Ys) * u % t, S = Yr(m, r) * m % t, k = Yr(S, s) * S % t, x = Yr(k, i) * k % t, C = Yr(x, c) * x % t, j = Yr(C, i) * k % t, O = Yr(j, vc) * d % t, T = Yr(O, o) * S % t, K = Yr(T, n) * u % t, F = Yr(K, Ys);
  if (F * F % t !== e)
    throw new Error("Cannot find square root");
  return F;
}
function tc(e, t = ln.P) {
  if (e === Jt || t <= Jt)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Ge(e, t), r = t, s = Jt, o = Sn;
  for (; n !== Jt; ) {
    const c = r / n, u = r % n, d = s - o * c;
    r = n, n = u, s = o, o = d;
  }
  if (r !== Sn)
    throw new Error("invert: does not exist");
  return Ge(s, t);
}
function ek(e, t = ln.P) {
  const n = new Array(e.length), r = e.reduce((o, i, c) => i === Jt ? o : (n[c] = o, Ge(o * i, t)), Sn), s = tc(r, t);
  return e.reduceRight((o, i, c) => i === Jt ? o : (n[c] = Ge(o * n[c], t), Ge(o * i, t)), s), n;
}
function tk(e) {
  const t = e.length * 8 - Oi * 8, n = zr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Wh(e, t = !1) {
  const n = tk(e);
  if (t)
    return n;
  const { n: r } = ln;
  return n >= r ? n - r : n;
}
let Ba, Ac;
class Ow {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return _n.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return Ac(this.k, ...t);
  }
  checkSync() {
    if (typeof Ac != "function")
      throw new Kh("hmacSha256Sync needs to be set");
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
    return Gs(...n);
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
    return Gs(...n);
  }
}
function Fa(e) {
  return Jt < e && e < ln.n;
}
function Jl(e) {
  return Jt < e && e < ln.P;
}
function Uw(e, t, n, r = !0) {
  const { n: s } = ln, o = Wh(e, !0);
  if (!Fa(o))
    return;
  const i = tc(o, s), c = jt.BASE.multiply(o), u = Ge(c.x, s);
  if (u === Jt)
    return;
  const d = Ge(i * Ge(t + n * u, s), s);
  if (d === Jt)
    return;
  let h = new Rr(u, d), l = (c.x === h.r ? 0 : 2) | Number(c.y & Sn);
  return r && h.hasHighS() && (h = h.normalizeS(), l ^= 1), { sig: h, recovery: l };
}
function Ui(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Oi)
      throw new Error("Expected 32 bytes of private key");
    t = fu(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Oi)
      throw new Error("Expected 32 bytes of private key");
    t = zr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Fa(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function Jh(e) {
  return e instanceof jt ? (e.assertValidity(), e) : jt.fromHex(e);
}
function Hw(e) {
  if (e instanceof Rr)
    return e.assertValidity(), e;
  try {
    return Rr.fromDER(e);
  } catch {
    return Rr.fromCompact(e);
  }
}
function Gc(e, t = !1) {
  return jt.fromPrivateKey(e).toRawBytes(t);
}
function nk(e, t, n, r = !1) {
  return jt.fromSignature(e, t, n).toRawBytes(r);
}
function p0(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === uu || r === du : n ? r === uu * 2 || r === du * 2 : e instanceof jt;
}
function Zh(e, t, n = !1) {
  if (p0(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!p0(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Jh(t);
  return r.assertValidity(), r.multiply(Ui(e)).toRawBytes(n);
}
function Dw(e) {
  const t = e.length > bo ? e.slice(0, bo) : e;
  return zr(t);
}
function rk(e) {
  const t = Dw(e), n = Ge(t, ln.n);
  return Fw(n < Jt ? t : n);
}
function Fw(e) {
  return Da(e);
}
function jw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Fo(e), s = Ui(t), o = [Fw(s), rk(r)];
  if (n != null) {
    n === !0 && (n = _n.randomBytes(bo));
    const u = Fo(n);
    if (u.length !== bo)
      throw new Error(`sign: Expected ${bo} bytes of extra data`);
    o.push(u);
  }
  const i = Gs(...o), c = Dw(r);
  return { seed: i, m: c, d: s };
}
function Rw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function ok(e, t, n = {}) {
  const { seed: r, m: s, d: o } = jw(e, t, n.extraEntropy), i = new Ow(_w, Oi);
  await i.reseed(r);
  let c;
  for (; !(c = Uw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return Rw(c, n);
}
function Xu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = jw(e, t, n.extraEntropy), i = new Ow(_w, Oi);
  i.reseedSync(r);
  let c;
  for (; !(c = Uw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return Rw(c, n);
}
const sk = { strict: !0 };
function ik(e, t, n, r = sk) {
  let s;
  try {
    s = Hw(e), t = Fo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = Wh(t);
  let u;
  try {
    u = Jh(n);
  } catch {
    return !1;
  }
  const { n: d } = ln, h = tc(i, d), l = Ge(c * h, d), m = Ge(o * h, d), S = jt.BASE.multiplyAndAddUnsafe(u, l, m);
  return S ? Ge(S.x, d) === o : !1;
}
function hu(e) {
  return Ge(zr(e), ln.n);
}
class ja {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Fo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = zr(n.subarray(0, 32)), s = zr(n.subarray(32, 64));
    return new ja(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Jl(t) || !Fa(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return Zs(this.r) + Zs(this.s);
  }
  toRawBytes() {
    return Qs(this.toHex());
  }
}
function ak(e) {
  return jt.fromPrivateKey(e).toRawX();
}
class zw {
  constructor(t, n, r = _n.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Fo(t);
    const { x: s, scalar: o } = this.getScalar(Ui(n));
    if (this.px = s, this.d = o, this.rand = Fo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = jt.fromPrivateKey(t), r = n.hasEvenY() ? t : ln.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return Da(t ^ zr(n));
  }
  finalizeNonce(t) {
    const n = Ge(zr(t), ln.n);
    if (n === Jt)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new ja(t.x, Ge(n + r * s, ln.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = _n.taggedHash, i = this.initNonce(n, await o(Xs.aux, s)), { R: c, rx: u, k: d } = this.finalizeNonce(await o(Xs.nonce, i, r, t)), h = hu(await o(Xs.challenge, u, r, t)), l = this.finalizeSig(c, d, h, n);
    return await Gw(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = _n.taggedHashSync, i = this.initNonce(n, o(Xs.aux, s)), { R: c, rx: u, k: d } = this.finalizeNonce(o(Xs.nonce, i, r, t)), h = hu(o(Xs.challenge, u, r, t)), l = this.finalizeSig(c, d, h, n);
    return Vw(l, t, r) || this.error(), l;
  }
}
async function ck(e, t, n) {
  return new zw(e, t, n).calc();
}
function lk(e, t, n) {
  return new zw(e, t, n).calcSync();
}
function Xw(e, t, n) {
  const r = e instanceof ja, s = r ? e : ja.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Fo(t),
    P: Jh(n)
  };
}
function qw(e, t, n, r) {
  const s = jt.BASE.multiplyAndAddUnsafe(t, Ui(n), Ge(-r, ln.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function Gw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Xw(e, t, n), c = hu(await _n.taggedHash(Xs.challenge, Da(r), i.toRawX(), o));
    return qw(r, i, s, c);
  } catch {
    return !1;
  }
}
function Vw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = Xw(e, t, n), c = hu(_n.taggedHashSync(Xs.challenge, Da(r), i.toRawX(), o));
    return qw(r, i, s, c);
  } catch (r) {
    if (r instanceof Kh)
      throw r;
    return !1;
  }
}
const uk = {
  Signature: ja,
  getPublicKey: ak,
  sign: ck,
  verify: Gw,
  signSync: lk,
  verifySync: Vw
};
jt.BASE._setWindowSize(8);
const Pr = {
  node: Pw,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Xs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, ul = {}, _n = {
  bytesToHex: Ha,
  hexToBytes: Qs,
  concatBytes: Gs,
  mod: Ge,
  invert: tc,
  isValidPrivateKey(e) {
    try {
      return Ui(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Da,
  _normalizePrivateKey: Ui,
  hashToPrivateKey: (e) => {
    e = Fo(e);
    const t = Oi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Ge(zr(e), ln.n - Sn) + Sn;
    return Da(n);
  },
  randomBytes: (e = 32) => {
    if (Pr.web)
      return Pr.web.getRandomValues(new Uint8Array(e));
    if (Pr.node) {
      const { randomBytes: t } = Pr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => _n.hashToPrivateKey(_n.randomBytes(Oi + 8)),
  precompute(e = 8, t = jt.BASE) {
    const n = t === jt.BASE ? t : new jt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(vc), n;
  },
  sha256: async (...e) => {
    if (Pr.web) {
      const t = await Pr.web.subtle.digest("SHA-256", Gs(...e));
      return new Uint8Array(t);
    } else if (Pr.node) {
      const { createHash: t } = Pr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Pr.web) {
      const n = await Pr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = Gs(...t), s = await Pr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Pr.node) {
      const { createHmac: n } = Pr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = ul[e];
    if (n === void 0) {
      const r = await _n.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Gs(r, r), ul[e] = n;
    }
    return _n.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof Ba != "function")
      throw new Kh("sha256Sync is undefined, you need to set it");
    let n = ul[e];
    if (n === void 0) {
      const r = Ba(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = Gs(r, r), ul[e] = n;
    }
    return Ba(n, ...t);
  },
  _JacobianPoint: nn
};
Object.defineProperties(_n, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Ba;
    },
    set(e) {
      Ba || (Ba = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Ac;
    },
    set(e) {
      Ac || (Ac = e);
    }
  }
});
const dk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: ln,
  Point: jt,
  Signature: Rr,
  getPublicKey: Gc,
  getSharedSecret: Zh,
  recoverPublicKey: nk,
  schnorr: uk,
  sign: ok,
  signSync: Xu,
  utils: _n,
  verify: ik
}, Symbol.toStringTag, { value: "Module" }));
var Vc = {};
Vc.byteLength = yk;
var fk = Vc.toByteArray = wk, hk = Vc.fromByteArray = xk, Bo = [], Wr = [], pk = typeof Uint8Array < "u" ? Uint8Array : Array, Od = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var ya = 0, gk = Od.length; ya < gk; ++ya)
  Bo[ya] = Od[ya], Wr[Od.charCodeAt(ya)] = ya;
Wr[45] = 62;
Wr[95] = 63;
function Yw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function yk(e) {
  var t = Yw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function mk(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function wk(e) {
  var t, n = Yw(e), r = n[0], s = n[1], o = new pk(mk(e, r, s)), i = 0, c = s > 0 ? r - 4 : r, u;
  for (u = 0; u < c; u += 4)
    t = Wr[e.charCodeAt(u)] << 18 | Wr[e.charCodeAt(u + 1)] << 12 | Wr[e.charCodeAt(u + 2)] << 6 | Wr[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = Wr[e.charCodeAt(u)] << 2 | Wr[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = Wr[e.charCodeAt(u)] << 10 | Wr[e.charCodeAt(u + 1)] << 4 | Wr[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function bk(e) {
  return Bo[e >> 18 & 63] + Bo[e >> 12 & 63] + Bo[e >> 6 & 63] + Bo[e & 63];
}
function Sk(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(bk(r));
  return s.join("");
}
function xk(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(Sk(e, i, i + o > c ? c : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    Bo[t >> 2] + Bo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    Bo[t >> 10] + Bo[t >> 4 & 63] + Bo[t << 2 & 63] + "="
  )), s.join("");
}
function kk() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const vk = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Ak() {
  if (kk())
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
    throw new Error(vk);
  }
}
class Ek {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Do(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Do(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class $k {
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
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["encrypt"]), u = await this.subtleCrypto.encrypt({ name: o, iv: r }, c, s);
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
    const c = await this.subtleCrypto.importKey("raw", n, { name: o, length: i }, !1, ["decrypt"]), u = await this.subtleCrypto.decrypt({ name: o, iv: r }, c, s);
    return new Uint8Array(u);
  }
}
async function Kw() {
  const e = await Ak();
  return e.name === "subtleCrypto" ? new $k(e.lib) : new Ek(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Ik(e) {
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
  var i = e.length, c = e.charAt(0), u = Math.log(i) / Math.log(256), d = Math.log(256) / Math.log(i);
  function h(S) {
    if (S instanceof Uint8Array || (ArrayBuffer.isView(S) ? S = new Uint8Array(S.buffer, S.byteOffset, S.byteLength) : Array.isArray(S) && (S = Uint8Array.from(S))), !(S instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (S.length === 0)
      return "";
    for (var k = 0, x = 0, C = 0, j = S.length; C !== j && S[C] === 0; )
      C++, k++;
    for (var O = (j - C) * d + 1 >>> 0, T = new Uint8Array(O); C !== j; ) {
      for (var K = S[C], F = 0, D = O - 1; (K !== 0 || F < x) && D !== -1; D--, F++)
        K += 256 * T[D] >>> 0, T[D] = K % i >>> 0, K = K / i >>> 0;
      if (K !== 0)
        throw new Error("Non-zero carry");
      x = F, C++;
    }
    for (var fe = O - x; fe !== O && T[fe] === 0; )
      fe++;
    for (var re = c.repeat(k); fe < O; ++fe)
      re += e.charAt(T[fe]);
    return re;
  }
  function l(S) {
    if (typeof S != "string")
      throw new TypeError("Expected String");
    if (S.length === 0)
      return new Uint8Array();
    for (var k = 0, x = 0, C = 0; S[k] === c; )
      x++, k++;
    for (var j = (S.length - k) * u + 1 >>> 0, O = new Uint8Array(j); S[k]; ) {
      var T = S.charCodeAt(k);
      if (T > 255)
        return;
      var K = t[T];
      if (K === 255)
        return;
      for (var F = 0, D = j - 1; (K !== 0 || F < C) && D !== -1; D--, F++)
        K += i * O[D] >>> 0, O[D] = K % 256 >>> 0, K = K / 256 >>> 0;
      if (K !== 0)
        throw new Error("Non-zero carry");
      C = F, k++;
    }
    for (var fe = j - C; fe !== j && O[fe] === 0; )
      fe++;
    for (var re = new Uint8Array(x + (j - fe)), te = x; fe !== j; )
      re[te++] = O[fe++];
    return re;
  }
  function m(S) {
    var k = l(S);
    if (k)
      return k;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: l,
    decode: m
  };
}
var Ww = Ik;
const Ck = Ww, Lk = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Tk = Ck(Lk);
const Nk = /* @__PURE__ */ Sw(Tk), Mk = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Jw = Uint8Array.from({ length: 16 }, (e, t) => t), Bk = Jw.map((e) => (9 * e + 5) % 16);
let Qh = [Jw], ep = [Bk];
for (let e = 0; e < 4; e++)
  for (let t of [Qh, ep])
    t.push(t[e].map((n) => Mk[n]));
const Zw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Pk = Qh.map((e, t) => e.map((n) => Zw[t][n])), _k = ep.map((e, t) => e.map((n) => Zw[t][n])), Ok = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Uk = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), dl = (e, t) => e << t | e >>> 32 - t;
function g0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const fl = new Uint32Array(16);
let Hk = class extends Yh {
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
    for (let S = 0; S < 16; S++, n += 4)
      fl[S] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, m = l;
    for (let S = 0; S < 5; S++) {
      const k = 4 - S, x = Ok[S], C = Uk[S], j = Qh[S], O = ep[S], T = Pk[S], K = _k[S];
      for (let F = 0; F < 16; F++) {
        const D = dl(r + g0(S, o, c, d) + fl[j[F]] + x, T[F]) + l | 0;
        r = l, l = d, d = dl(c, 10) | 0, c = o, o = D;
      }
      for (let F = 0; F < 16; F++) {
        const D = dl(s + g0(k, i, u, h) + fl[O[F]] + C, K[F]) + m | 0;
        s = m, m = h, h = dl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + m | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    fl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const Dk = Wi(() => new Hk());
function Fk(e) {
  return Dk(e);
}
const hl = BigInt(2 ** 32 - 1), Uf = BigInt(32);
function Qw(e, t = !1) {
  return t ? { h: Number(e & hl), l: Number(e >> Uf & hl) } : { h: Number(e >> Uf & hl) | 0, l: Number(e & hl) | 0 };
}
function jk(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Qw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const Rk = (e, t) => BigInt(e >>> 0) << Uf | BigInt(t >>> 0), zk = (e, t, n) => e >>> n, Xk = (e, t, n) => e << 32 - n | t >>> n, qk = (e, t, n) => e >>> n | t << 32 - n, Gk = (e, t, n) => e << 32 - n | t >>> n, Vk = (e, t, n) => e << 64 - n | t >>> n - 32, Yk = (e, t, n) => e >>> n - 32 | t << 64 - n, Kk = (e, t) => t, Wk = (e, t) => e, Jk = (e, t, n) => e << n | t >>> 32 - n, Zk = (e, t, n) => t << n | e >>> 32 - n, Qk = (e, t, n) => t << n - 32 | e >>> 64 - n, ev = (e, t, n) => e << n - 32 | t >>> 64 - n;
function tv(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const nv = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), rv = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, ov = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), sv = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, iv = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), av = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Bt = {
  fromBig: Qw,
  split: jk,
  toBig: Rk,
  shrSH: zk,
  shrSL: Xk,
  rotrSH: qk,
  rotrSL: Gk,
  rotrBH: Vk,
  rotrBL: Yk,
  rotr32H: Kk,
  rotr32L: Wk,
  rotlSH: Jk,
  rotlSL: Zk,
  rotlBH: Qk,
  rotlBL: ev,
  add: tv,
  add3L: nv,
  add3H: rv,
  add4L: ov,
  add4H: sv,
  add5H: av,
  add5L: iv
}, [cv, lv] = Bt.split([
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
].map((e) => BigInt(e))), vs = new Uint32Array(80), As = new Uint32Array(80);
let qu = class extends Yh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: m, Gh: S, Gl: k, Hh: x, Hl: C } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = m | 0, this.Gh = S | 0, this.Gl = k | 0, this.Hh = x | 0, this.Hl = C | 0;
  }
  process(t, n) {
    for (let T = 0; T < 16; T++, n += 4)
      vs[T] = t.getUint32(n), As[T] = t.getUint32(n += 4);
    for (let T = 16; T < 80; T++) {
      const K = vs[T - 15] | 0, F = As[T - 15] | 0, D = Bt.rotrSH(K, F, 1) ^ Bt.rotrSH(K, F, 8) ^ Bt.shrSH(K, F, 7), fe = Bt.rotrSL(K, F, 1) ^ Bt.rotrSL(K, F, 8) ^ Bt.shrSL(K, F, 7), re = vs[T - 2] | 0, te = As[T - 2] | 0, w = Bt.rotrSH(re, te, 19) ^ Bt.rotrBH(re, te, 61) ^ Bt.shrSH(re, te, 6), E = Bt.rotrSL(re, te, 19) ^ Bt.rotrBL(re, te, 61) ^ Bt.shrSL(re, te, 6), R = Bt.add4L(fe, E, As[T - 7], As[T - 16]), H = Bt.add4H(R, D, w, vs[T - 7], vs[T - 16]);
      vs[T] = H | 0, As[T] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: m, Fh: S, Fl: k, Gh: x, Gl: C, Hh: j, Hl: O } = this;
    for (let T = 0; T < 80; T++) {
      const K = Bt.rotrSH(l, m, 14) ^ Bt.rotrSH(l, m, 18) ^ Bt.rotrBH(l, m, 41), F = Bt.rotrSL(l, m, 14) ^ Bt.rotrSL(l, m, 18) ^ Bt.rotrBL(l, m, 41), D = l & S ^ ~l & x, fe = m & k ^ ~m & C, re = Bt.add5L(O, F, fe, lv[T], As[T]), te = Bt.add5H(re, j, K, D, cv[T], vs[T]), w = re | 0, E = Bt.rotrSH(r, s, 28) ^ Bt.rotrBH(r, s, 34) ^ Bt.rotrBH(r, s, 39), R = Bt.rotrSL(r, s, 28) ^ Bt.rotrBL(r, s, 34) ^ Bt.rotrBL(r, s, 39), H = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, O = C | 0, x = S | 0, C = k | 0, S = l | 0, k = m | 0, { h: l, l: m } = Bt.add(d | 0, h | 0, te | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Bt.add3L(w, R, W);
      r = Bt.add3H(Q, te, E, H), s = Q | 0;
    }
    ({ h: r, l: s } = Bt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Bt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Bt.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Bt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: m } = Bt.add(this.Eh | 0, this.El | 0, l | 0, m | 0), { h: S, l: k } = Bt.add(this.Fh | 0, this.Fl | 0, S | 0, k | 0), { h: x, l: C } = Bt.add(this.Gh | 0, this.Gl | 0, x | 0, C | 0), { h: j, l: O } = Bt.add(this.Hh | 0, this.Hl | 0, j | 0, O | 0), this.set(r, s, o, i, c, u, d, h, l, m, S, k, x, C, j, O);
  }
  roundClean() {
    vs.fill(0), As.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, uv = class extends qu {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, dv = class extends qu {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, fv = class extends qu {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const hv = Wi(() => new qu());
Wi(() => new uv());
Wi(() => new dv());
Wi(() => new fv());
function eb(e) {
  return Ua(e);
}
function pv(e) {
  return hv(e);
}
const gv = 0;
_n.hmacSha256Sync = (e, ...t) => {
  const n = zu.create(Ua, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function yv() {
  return lt(_n.randomPrivateKey());
}
function mv(e) {
  const t = Ua(Ua(e));
  return Nk.encode(Do(e, t).slice(0, e.length + 4));
}
function wv(e, t) {
  return mv(Do(new Uint8Array([e]), t.slice(0, 20)));
}
function tb(e, t = gv) {
  const n = typeof e == "string" ? Qt(e) : e, r = Fk(eb(n));
  return wv(t, r);
}
function nb(e) {
  const t = Gh(e);
  return lt(Gc(t.slice(0, 32), !0));
}
_n.hmacSha256Sync = (e, ...t) => {
  const n = zu.create(Ua, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var pu;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(pu || (pu = {}));
async function bv(e, t, n) {
  return await (await Kw()).encrypt("aes-256-cbc", t, e, n);
}
async function Sv(e, t, n) {
  return await (await Kw()).decrypt("aes-256-cbc", t, e, n);
}
function rb(e, t) {
  return zu(Ua, e, t);
}
function xv(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function ob(e) {
  const t = pv(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function kv(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function vv(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: pu.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: pu.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !kv(e))
    return t;
  try {
    return jt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Av(e, t, n, r) {
  const s = vv(e);
  if (!s.result)
    throw s;
  const o = _n.randomPrivateKey(), i = Gc(o, !0);
  let c = Zh(o, e, !0);
  c = c.slice(1);
  const u = ob(c), d = _n.randomBytes(16), h = await bv(d, u.encryptionKey, t), l = Do(d, i, h), m = rb(u.hmacKey, l);
  let S;
  if (!r || r === "hex")
    S = lt(h);
  else if (r === "base64")
    S = hk(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const k = {
    iv: lt(d),
    ephemeralPK: lt(i),
    cipherText: S,
    mac: lt(m),
    wasString: n
  };
  return r && r !== "hex" && (k.cipherTextEncoding = r), k;
}
async function sb(e, t) {
  if (!t.ephemeralPK)
    throw new r0("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = Zh(e, n, !0);
  r = r.slice(1);
  const s = ob(r), o = Qt(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = Qt(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = fk(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const c = Do(o, Qt(n), i), u = rb(s.hmacKey, c), d = Qt(t.mac);
  if (!xv(d, u))
    throw new r0("Decryption failed: failure in MAC check");
  const h = await Sv(o, s.encryptionKey, i);
  return t.wasString ? qc(h) : h;
}
function Ev(e, t) {
  const n = typeof t == "string" ? Ki(t) : t, r = nb(e), s = eb(n), o = Xu(s, e);
  return {
    signature: lt(o),
    publicKey: r
  };
}
async function $v(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = nb(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? Ki(e) : e, i = await Av(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = Ev(r, c), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Iv(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return sb(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var ar = {}, Ra = {}, Sr = {};
Object.defineProperty(Sr, "__esModule", { value: !0 });
Sr.decode = Sr.encode = Sr.unescape = Sr.escape = Sr.pad = void 0;
const ib = Vc;
function tp(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
Sr.pad = tp;
function ab(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
Sr.escape = ab;
function cb(e) {
  return tp(e).replace(/-/g, "+").replace(/_/g, "/");
}
Sr.unescape = cb;
function Cv(e) {
  return ab((0, ib.fromByteArray)(new TextEncoder().encode(e)));
}
Sr.encode = Cv;
function Lv(e) {
  return new TextDecoder().decode((0, ib.toByteArray)(tp(cb(e))));
}
Sr.decode = Lv;
var Gu = {}, Vu = {}, lb = {}, ub = {}, Yu = {};
Object.defineProperty(Yu, "__esModule", { value: !0 });
Yu.crypto = void 0;
Yu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = c, e.u8 = u, e.u32 = d, e.clean = h, e.createView = l, e.rotr = m, e.rotl = S, e.byteSwap = k, e.byteSwap32 = x, e.bytesToHex = O, e.hexToBytes = F, e.asyncLoop = fe, e.utf8ToBytes = re, e.bytesToUtf8 = te, e.toBytes = w, e.kdfInputToBytes = E, e.concatBytes = R, e.checkOpts = H, e.createHasher = Q, e.createOptHasher = ge, e.createXOFer = Ce, e.randomBytes = Je;
  const t = Yu;
  function n(N) {
    return N instanceof Uint8Array || ArrayBuffer.isView(N) && N.constructor.name === "Uint8Array";
  }
  function r(N) {
    if (!Number.isSafeInteger(N) || N < 0)
      throw new Error("positive integer expected, got " + N);
  }
  function s(N, ...P) {
    if (!n(N))
      throw new Error("Uint8Array expected");
    if (P.length > 0 && !P.includes(N.length))
      throw new Error("Uint8Array expected of length " + P + ", got length=" + N.length);
  }
  function o(N) {
    if (typeof N != "function" || typeof N.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(N.outputLen), r(N.blockLen);
  }
  function i(N, P = !0) {
    if (N.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (P && N.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(N, P) {
    s(N);
    const ce = P.outputLen;
    if (N.length < ce)
      throw new Error("digestInto() expects output buffer of length at least " + ce);
  }
  function u(N) {
    return new Uint8Array(N.buffer, N.byteOffset, N.byteLength);
  }
  function d(N) {
    return new Uint32Array(N.buffer, N.byteOffset, Math.floor(N.byteLength / 4));
  }
  function h(...N) {
    for (let P = 0; P < N.length; P++)
      N[P].fill(0);
  }
  function l(N) {
    return new DataView(N.buffer, N.byteOffset, N.byteLength);
  }
  function m(N, P) {
    return N << 32 - P | N >>> P;
  }
  function S(N, P) {
    return N << P | N >>> 32 - P >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function k(N) {
    return N << 24 & 4278190080 | N << 8 & 16711680 | N >>> 8 & 65280 | N >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (N) => N : (N) => k(N), e.byteSwapIfBE = e.swap8IfBE;
  function x(N) {
    for (let P = 0; P < N.length; P++)
      N[P] = k(N[P]);
    return N;
  }
  e.swap32IfBE = e.isLE ? (N) => N : x;
  const C = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", j = /* @__PURE__ */ Array.from({ length: 256 }, (N, P) => P.toString(16).padStart(2, "0"));
  function O(N) {
    if (s(N), C)
      return N.toHex();
    let P = "";
    for (let ce = 0; ce < N.length; ce++)
      P += j[N[ce]];
    return P;
  }
  const T = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function K(N) {
    if (N >= T._0 && N <= T._9)
      return N - T._0;
    if (N >= T.A && N <= T.F)
      return N - (T.A - 10);
    if (N >= T.a && N <= T.f)
      return N - (T.a - 10);
  }
  function F(N) {
    if (typeof N != "string")
      throw new Error("hex string expected, got " + typeof N);
    if (C)
      return Uint8Array.fromHex(N);
    const P = N.length, ce = P / 2;
    if (P % 2)
      throw new Error("hex string expected, got unpadded hex of length " + P);
    const Be = new Uint8Array(ce);
    for (let Me = 0, Ze = 0; Me < ce; Me++, Ze += 2) {
      const Xt = K(N.charCodeAt(Ze)), et = K(N.charCodeAt(Ze + 1));
      if (Xt === void 0 || et === void 0) {
        const ke = N[Ze] + N[Ze + 1];
        throw new Error('hex string expected, got non-hex character "' + ke + '" at index ' + Ze);
      }
      Be[Me] = Xt * 16 + et;
    }
    return Be;
  }
  const D = async () => {
  };
  e.nextTick = D;
  async function fe(N, P, ce) {
    let Be = Date.now();
    for (let Me = 0; Me < N; Me++) {
      ce(Me);
      const Ze = Date.now() - Be;
      Ze >= 0 && Ze < P || (await (0, e.nextTick)(), Be += Ze);
    }
  }
  function re(N) {
    if (typeof N != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(N));
  }
  function te(N) {
    return new TextDecoder().decode(N);
  }
  function w(N) {
    return typeof N == "string" && (N = re(N)), s(N), N;
  }
  function E(N) {
    return typeof N == "string" && (N = re(N)), s(N), N;
  }
  function R(...N) {
    let P = 0;
    for (let Be = 0; Be < N.length; Be++) {
      const Me = N[Be];
      s(Me), P += Me.length;
    }
    const ce = new Uint8Array(P);
    for (let Be = 0, Me = 0; Be < N.length; Be++) {
      const Ze = N[Be];
      ce.set(Ze, Me), Me += Ze.length;
    }
    return ce;
  }
  function H(N, P) {
    if (P !== void 0 && {}.toString.call(P) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(N, P);
  }
  class W {
  }
  e.Hash = W;
  function Q(N) {
    const P = (Be) => N().update(w(Be)).digest(), ce = N();
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = () => N(), P;
  }
  function ge(N) {
    const P = (Be, Me) => N(Me).update(w(Be)).digest(), ce = N({});
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = (Be) => N(Be), P;
  }
  function Ce(N) {
    const P = (Be, Me) => N(Me).update(w(Be)).digest(), ce = N({});
    return P.outputLen = ce.outputLen, P.blockLen = ce.blockLen, P.create = (Be) => N(Be), P;
  }
  e.wrapConstructor = Q, e.wrapConstructorWithOpts = ge, e.wrapXOFConstructorWithOpts = Ce;
  function Je(N = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(N));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(N));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(ub);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = ub;
  class n extends t.Hash {
    constructor(o, i) {
      super(), this.finished = !1, this.destroyed = !1, (0, t.ahash)(o);
      const c = (0, t.toBytes)(i);
      if (this.iHash = o.create(), typeof this.iHash.update != "function")
        throw new Error("Expected instance of class which extends utils.Hash");
      this.blockLen = this.iHash.blockLen, this.outputLen = this.iHash.outputLen;
      const u = this.blockLen, d = new Uint8Array(u);
      d.set(c.length > u ? o.create().update(c).digest() : c);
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
      const { oHash: i, iHash: c, finished: u, destroyed: d, blockLen: h, outputLen: l } = this;
      return o = o, o.finished = u, o.destroyed = d, o.blockLen = h, o.outputLen = l, o.oHash = i._cloneInto(o.oHash), o.iHash = c._cloneInto(o.iHash), o;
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
})(lb);
const ma = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function db(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Hf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error("positive integer expected, got " + e);
}
function Ji(e, ...t) {
  if (!db(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Tv(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  Hf(e.outputLen), Hf(e.blockLen);
}
function Df(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function fb(e, t) {
  Ji(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function Nv(e) {
  return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
function Mv(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function gu(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function Zl(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function fo(e, t) {
  return e << 32 - t | e >>> t;
}
function Bv(e, t) {
  return e << t | e >>> 32 - t >>> 0;
}
const np = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function rp(e) {
  return e << 24 & 4278190080 | e << 8 & 16711680 | e >>> 8 & 65280 | e >>> 24 & 255;
}
const hb = np ? (e) => e : (e) => rp(e), Pv = hb;
function pb(e) {
  for (let t = 0; t < e.length; t++)
    e[t] = rp(e[t]);
  return e;
}
const _v = np ? (e) => e : pb, gb = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", Ov = /* @__PURE__ */ Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Ku(e) {
  if (Ji(e), gb)
    return e.toHex();
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += Ov[e[n]];
  return t;
}
const Jo = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
function y0(e) {
  if (e >= Jo._0 && e <= Jo._9)
    return e - Jo._0;
  if (e >= Jo.A && e <= Jo.F)
    return e - (Jo.A - 10);
  if (e >= Jo.a && e <= Jo.f)
    return e - (Jo.a - 10);
}
function Uv(e) {
  if (typeof e != "string")
    throw new Error("hex string expected, got " + typeof e);
  if (gb)
    return Uint8Array.fromHex(e);
  const t = e.length, n = t / 2;
  if (t % 2)
    throw new Error("hex string expected, got unpadded hex of length " + t);
  const r = new Uint8Array(n);
  for (let s = 0, o = 0; s < n; s++, o += 2) {
    const i = y0(e.charCodeAt(o)), c = y0(e.charCodeAt(o + 1));
    if (i === void 0 || c === void 0) {
      const u = e[o] + e[o + 1];
      throw new Error('hex string expected, got non-hex character "' + u + '" at index ' + o);
    }
    r[s] = i * 16 + c;
  }
  return r;
}
const yb = async () => {
};
async function Hv(e, t, n) {
  let r = Date.now();
  for (let s = 0; s < e; s++) {
    n(s);
    const o = Date.now() - r;
    o >= 0 && o < t || (await yb(), r += o);
  }
}
function op(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function Dv(e) {
  return new TextDecoder().decode(e);
}
function Yc(e) {
  return typeof e == "string" && (e = op(e)), Ji(e), e;
}
function Fv(e) {
  return typeof e == "string" && (e = op(e)), Ji(e), e;
}
function jv(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    Ji(s), t += s.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, s = 0; r < e.length; r++) {
    const o = e[r];
    n.set(o, s), s += o.length;
  }
  return n;
}
function Rv(e, t) {
  if (t !== void 0 && {}.toString.call(t) !== "[object Object]")
    throw new Error("options should be object or undefined");
  return Object.assign(e, t);
}
let mb = class {
};
function Wu(e) {
  const t = (r) => e().update(Yc(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function wb(e) {
  const t = (r, s) => e(s).update(Yc(r)).digest(), n = e({});
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (r) => e(r), t;
}
function bb(e) {
  const t = (r, s) => e(s).update(Yc(r)).digest(), n = e({});
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = (r) => e(r), t;
}
const zv = Wu, Xv = wb, qv = bb;
function Gv(e = 32) {
  if (ma && typeof ma.getRandomValues == "function")
    return ma.getRandomValues(new Uint8Array(e));
  if (ma && typeof ma.randomBytes == "function")
    return Uint8Array.from(ma.randomBytes(e));
  throw new Error("crypto.getRandomValues must be defined");
}
const Vv = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Hash: mb,
  abytes: Ji,
  aexists: Df,
  ahash: Tv,
  anumber: Hf,
  aoutput: fb,
  asyncLoop: Hv,
  byteSwap: rp,
  byteSwap32: pb,
  byteSwapIfBE: Pv,
  bytesToHex: Ku,
  bytesToUtf8: Dv,
  checkOpts: Rv,
  clean: gu,
  concatBytes: jv,
  createHasher: Wu,
  createOptHasher: wb,
  createView: Zl,
  createXOFer: bb,
  hexToBytes: Uv,
  isBytes: db,
  isLE: np,
  kdfInputToBytes: Fv,
  nextTick: yb,
  randomBytes: Gv,
  rotl: Bv,
  rotr: fo,
  swap32IfBE: _v,
  swap8IfBE: hb,
  toBytes: Yc,
  u32: Mv,
  u8: Nv,
  utf8ToBytes: op,
  wrapConstructor: zv,
  wrapConstructorWithOpts: Xv,
  wrapXOFConstructorWithOpts: qv
}, Symbol.toStringTag, { value: "Module" }));
function Yv(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
function Kv(e, t, n) {
  return e & t ^ ~e & n;
}
function Wv(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class Jv extends mb {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = Zl(this.buffer);
  }
  update(t) {
    Df(this), t = Yc(t), Ji(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Zl(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Df(this), fb(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, gu(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    Yv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Zl(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.destroyed = i, t.finished = o, t.length = s, t.pos = c, s % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const Es = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), $s = /* @__PURE__ */ Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]), Zv = /* @__PURE__ */ Uint32Array.from([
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
let sp = class extends Jv {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Es[0] | 0, this.B = Es[1] | 0, this.C = Es[2] | 0, this.D = Es[3] | 0, this.E = Es[4] | 0, this.F = Es[5] | 0, this.G = Es[6] | 0, this.H = Es[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Is[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = Is[l - 15], S = Is[l - 2], k = fo(m, 7) ^ fo(m, 18) ^ m >>> 3, x = fo(S, 17) ^ fo(S, 19) ^ S >>> 10;
      Is[l] = x + Is[l - 7] + k + Is[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = fo(c, 6) ^ fo(c, 11) ^ fo(c, 25), S = h + m + Kv(c, u, d) + Zv[l] + Is[l] | 0, x = (fo(r, 2) ^ fo(r, 13) ^ fo(r, 22)) + Wv(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    gu(Is);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), gu(this.buffer);
  }
}, Sb = class extends sp {
  constructor() {
    super(28), this.A = $s[0] | 0, this.B = $s[1] | 0, this.C = $s[2] | 0, this.D = $s[3] | 0, this.E = $s[4] | 0, this.F = $s[5] | 0, this.G = $s[6] | 0, this.H = $s[7] | 0;
  }
};
const Qv = /* @__PURE__ */ Wu(() => new sp()), eA = /* @__PURE__ */ Wu(() => new Sb()), tA = sp, Ju = Qv, nA = Sb, rA = eA, oA = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  SHA224: nA,
  SHA256: tA,
  sha224: rA,
  sha256: Ju
}, Symbol.toStringTag, { value: "Module" })), Zu = /* @__PURE__ */ ju(oA), sA = /* @__PURE__ */ ju(dk);
var za = {};
Object.defineProperty(za, "__esModule", { value: !0 });
za.joseToDer = za.derToJose = void 0;
const xb = Vc, kb = Sr;
function Ud(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const iA = {
  ES256: Ud(256),
  ES384: Ud(384),
  ES512: Ud(521)
};
function vb(e) {
  const t = iA[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const yu = 128, Ab = 0, aA = 32, cA = 16, lA = 2, Eb = cA | aA | Ab << 6, mu = lA | Ab << 6;
function $b(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, xb.toByteArray)((0, kb.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function uA(e, t) {
  const n = $b(e), r = vb(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Eb)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (yu | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== mu)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== mu)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (o - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${o - i}"`);
  if (s < h)
    throw new Error(`"s" specified length of "${h}", max of "${s}" is acceptable`);
  const l = i;
  if (i += h, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const m = r - u, S = r - h, k = new Uint8Array(m + u + S + h);
  for (i = 0; i < m; ++i)
    k[i] = 0;
  k.set(n.subarray(d + Math.max(-m, 0), d + u), i), i = r;
  for (const x = i; i < x + S; ++i)
    k[i] = 0;
  return k.set(n.subarray(l + Math.max(-S, 0), l + h), i), (0, kb.escape)((0, xb.fromByteArray)(k));
}
za.derToJose = uA;
function m0(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= yu && --r, r;
}
function dA(e, t) {
  e = $b(e);
  const n = vb(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = m0(e, 0, n), o = m0(e, n, e.length), i = n - s, c = n - o, u = 2 + i + 1 + 1 + c, d = u < yu, h = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return h[l++] = Eb, d ? h[l++] = u : (h[l++] = yu | 1, h[l++] = u & 255), h[l++] = mu, h[l++] = i, s < 0 ? (h[l++] = 0, h.set(e.subarray(0, n), l), l += n) : (h.set(e.subarray(s, n), l), l += n - s), h[l++] = mu, h[l++] = c, o < 0 ? (h[l++] = 0, h.set(e.subarray(n), l)) : h.set(e.subarray(n + o), l), h;
}
za.joseToDer = dA;
var is = {};
Object.defineProperty(is, "__esModule", { value: !0 });
is.InvalidTokenError = is.MissingParametersError = void 0;
class fA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
is.MissingParametersError = fA;
class hA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
is.InvalidTokenError = hA;
const Kc = /* @__PURE__ */ ju(Vv);
Object.defineProperty(Vu, "__esModule", { value: !0 });
Vu.SECP256K1Client = void 0;
const pA = lb, gA = Zu, Ql = sA, w0 = za, b0 = is, S0 = Kc;
Ql.utils.hmacSha256Sync = (e, ...t) => {
  const n = pA.hmac.create(gA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Ib {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, S0.bytesToHex)(Ql.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new b0.MissingParametersError("a signing input hash and private key are all required");
    const s = Ql.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, S0.bytesToHex)(s);
    if (r === "jose")
      return (0, w0.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, w0.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new b0.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return Ql.verify(n, t, r, { strict: !1 });
  }
}
Vu.SECP256K1Client = Ib;
Ib.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = Vu;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(Gu);
var Hi = {};
const yA = /* @__PURE__ */ ju(Pw);
var mA = kr && kr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        d(r.next(h));
      } catch (l) {
        i(l);
      }
    }
    function u(h) {
      try {
        d(r.throw(h));
      } catch (l) {
        i(l);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(c, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Hi, "__esModule", { value: !0 });
Hi.hashSha256Async = Hi.hashSha256 = void 0;
const wA = Zu;
function Cb(e) {
  return (0, wA.sha256)(e);
}
Hi.hashSha256 = Cb;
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
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(Cb(e));
    }
  });
}
Hi.hashSha256Async = bA;
var SA = kr && kr.__awaiter || function(e, t, n, r) {
  function s(o) {
    return o instanceof n ? o : new n(function(i) {
      i(o);
    });
  }
  return new (n || (n = Promise))(function(o, i) {
    function c(h) {
      try {
        d(r.next(h));
      } catch (l) {
        i(l);
      }
    }
    function u(h) {
      try {
        d(r.throw(h));
      } catch (l) {
        i(l);
      }
    }
    function d(h) {
      h.done ? o(h.value) : s(h.value).then(c, u);
    }
    d((r = r.apply(e, t || [])).next());
  });
};
Object.defineProperty(Ra, "__esModule", { value: !0 });
Ra.TokenSigner = Ra.createUnsecuredToken = void 0;
const Ff = Sr, x0 = Gu, xA = is, k0 = Hi;
function jf(e, t) {
  const n = [], r = Ff.encode(JSON.stringify(t));
  n.push(r);
  const s = Ff.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function kA(e) {
  return jf(e, { typ: "JWT", alg: "none" }) + ".";
}
Ra.createUnsecuredToken = kA;
class vA {
  constructor(t, n) {
    if (!(t && n))
      throw new xA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !x0.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = x0.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = jf(t, s), i = (0, k0.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return SA(this, void 0, void 0, function* () {
      const s = this.header(r), o = jf(t, s), i = yield (0, k0.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [Ff.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Ra.TokenSigner = vA;
var Qu = {};
Object.defineProperty(Qu, "__esModule", { value: !0 });
Qu.TokenVerifier = void 0;
const AA = Sr, v0 = Gu, EA = is, pl = Hi;
class $A {
  constructor(t, n) {
    if (!(t && n))
      throw new EA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !v0.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = v0.cryptoClients[t], this.rawPublicKey = n;
  }
  verify(t) {
    return typeof t == "string" ? this.verifyCompact(t, !1) : typeof t == "object" ? this.verifyExpanded(t, !1) : !1;
  }
  verifyAsync(t) {
    return typeof t == "string" ? this.verifyCompact(t, !0) : typeof t == "object" ? this.verifyExpanded(t, !0) : Promise.resolve(!1);
  }
  verifyCompact(t, n) {
    const r = t.split("."), s = r[0] + "." + r[1], o = (i) => {
      const c = this.cryptoClient.loadSignature(r[2]);
      return this.cryptoClient.verifyHash(i, c, this.rawPublicKey);
    };
    if (n)
      return (0, pl.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, pl.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), AA.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((c) => {
      const u = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, pl.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, pl.hashSha256)(r);
      return o(i);
    }
  }
}
Qu.TokenVerifier = $A;
var ed = {};
Object.defineProperty(ed, "__esModule", { value: !0 });
ed.decodeToken = void 0;
const gl = Sr;
function IA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(gl.decode(t[0])), r = JSON.parse(gl.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = gl.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(gl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
ed.decodeToken = IA;
(function(e) {
  var t = kr && kr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var c = Object.getOwnPropertyDescriptor(s, o);
    (!c || ("get" in c ? !s.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, c);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = kr && kr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Ra, e), n(Qu, e), n(ed, e), n(is, e), n(Gu, e);
})(ar);
function CA(e) {
  return `did:btc-addr:${e}`;
}
function LA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new n0("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new n0('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function Lb(e) {
  if (e)
    return LA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const TA = "1.4.0";
function NA() {
  return yv();
}
function MA(e, t, n, r = Aw.slice(), s, o = h2().getTime(), i = {}) {
  const c = (S) => {
    const k = Xh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${S}=undefined])`
    });
    return k == null ? void 0 : k.origin;
  };
  t || (t = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const u = Object.assign({}, i, {
    jti: g2(),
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
  }), d = ar.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const h = tb(d);
  return u.iss = CA(h), new ar.TokenSigner("ES256k", e).sign(u);
}
async function A0(e, t) {
  const n = qc(Qt(t)), r = JSON.parse(n), s = await sb(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function BA(e) {
  const t = ar.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new ar.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function PA(e) {
  const t = ar.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = Lb(t.iss);
  if (n.length === 1) {
    if (tb(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function _A(e) {
  const t = ar.decodeToken(e).payload;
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
function OA(e) {
  const t = ar.decodeToken(e).payload;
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
function UA(e) {
  const t = [
    OA(e),
    _A(e),
    BA(e),
    PA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const E0 = "1.0.0";
class ei {
  constructor(t) {
    this.version = E0, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== E0)
      throw new Mf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new ei(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Tb {
  constructor(t) {
    if (t) {
      const n = new ei(t);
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
class $0 extends Tb {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new ei({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Ew("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new ei({})), !0;
  }
}
class I0 extends Tb {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = u2, !localStorage.getItem(this.key)) {
      const r = new ei({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Ew("No session data was found in localStorage");
    const n = JSON.parse(t);
    return ei.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new ei({})), !0;
  }
}
var Bc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Bc || (Bc = {}));
var wu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(wu || (wu = {}));
Bc.Mainnet;
var os;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(os || (os = {}));
var _o;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(_o || (_o = {}));
os.Mainnet;
const Nb = {
  chainId: Bc.Mainnet,
  transactionVersion: os.Mainnet,
  peerNetworkId: wu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: _o.MainnetSingleSig,
    multiSig: _o.MainnetMultiSig
  },
  client: { baseUrl: $w }
}, Rf = {
  chainId: Bc.Testnet,
  transactionVersion: os.Testnet,
  peerNetworkId: wu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: _o.TestnetSingleSig,
    multiSig: _o.TestnetMultiSig
  },
  client: { baseUrl: Iw }
}, eu = {
  ...Rf,
  addressVersion: { ...Rf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Cw }
}, HA = {
  ...eu,
  addressVersion: { ...eu.addressVersion },
  client: { ...eu.client }
};
function DA(e) {
  switch (e) {
    case "mainnet":
      return Nb;
    case "testnet":
      return Rf;
    case "devnet":
      return eu;
    case "mocknet":
      return HA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function Mb(e) {
  return typeof e == "string" ? DA(e) : e;
}
var C0;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(C0 || (C0 = {}));
var L0;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(L0 || (L0 = {}));
var ho;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(ho || (ho = {}));
const Hd = ["onChainOnly", "offChainOnly", "any"];
Hd[0] + "", ho.OnChainOnly, Hd[1] + "", ho.OffChainOnly, Hd[2] + "", ho.Any, ho.OnChainOnly + "", ho.OnChainOnly, ho.OffChainOnly + "", ho.OffChainOnly, ho.Any + "", ho.Any;
var T0;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(T0 || (T0 = {}));
var N0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(N0 || (N0 = {}));
var M0;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(M0 || (M0 = {}));
var ns;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ns || (ns = {}));
var B0;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(B0 || (B0 = {}));
var P0;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(P0 || (P0 = {}));
var _0;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(_0 || (_0 = {}));
var O0;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(O0 || (O0 = {}));
var U0;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(U0 || (U0 = {}));
var H0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(H0 || (H0 = {}));
var D0;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(D0 || (D0 = {}));
var F0;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(F0 || (F0 = {}));
var j0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(j0 || (j0 = {}));
function zf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function FA(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Bb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function jA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  zf(e.outputLen), zf(e.blockLen);
}
function RA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function zA(e, t) {
  Bb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ei = {
  number: zf,
  bool: FA,
  bytes: Bb,
  hash: jA,
  exists: RA,
  output: zA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Dd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Lo = (e, t) => e << 32 - t | e >>> t, XA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!XA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function qA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function ip(e) {
  if (typeof e == "string" && (e = qA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Pb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function Zi(e) {
  const t = (r) => e().update(ip(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let _b = class extends Pb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ei.hash(t);
    const r = ip(n);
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
    return Ei.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ei.exists(this), Ei.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const Ob = (e, t, n) => new _b(e, t).update(n).digest();
Ob.create = (e, t) => new _b(e, t);
function GA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let ap = class extends Pb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Dd(this.buffer);
  }
  update(t) {
    Ei.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = ip(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Dd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ei.exists(this), Ei.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    GA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Dd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const VA = (e, t, n) => e & t ^ ~e & n, YA = (e, t, n) => e & t ^ e & n ^ t & n, KA = new Uint32Array([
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
let Ub = class extends ap {
  constructor() {
    super(64, 32, 8, !1), this.A = Cs[0] | 0, this.B = Cs[1] | 0, this.C = Cs[2] | 0, this.D = Cs[3] | 0, this.E = Cs[4] | 0, this.F = Cs[5] | 0, this.G = Cs[6] | 0, this.H = Cs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Ls[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = Ls[l - 15], S = Ls[l - 2], k = Lo(m, 7) ^ Lo(m, 18) ^ m >>> 3, x = Lo(S, 17) ^ Lo(S, 19) ^ S >>> 10;
      Ls[l] = x + Ls[l - 7] + k + Ls[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = Lo(c, 6) ^ Lo(c, 11) ^ Lo(c, 25), S = h + m + VA(c, u, d) + KA[l] + Ls[l] | 0, x = (Lo(r, 2) ^ Lo(r, 13) ^ Lo(r, 22)) + YA(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Ls.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, WA = class extends Ub {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Hb = Zi(() => new Ub());
Zi(() => new WA());
var Qi = {}, cp = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = Kc;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let S = i.length - 1; S >= 0; S--)
      if (d < 4) {
        const k = n.indexOf(i[S]) >> d;
        let x = 0;
        S !== 0 && (x = n.indexOf(i[S - 1]));
        const C = 1 + d, j = x % (1 << C) << 5 - C, O = e.c32[k + j];
        d = C, u.unshift(O);
      } else
        d = 0;
    let h = 0;
    for (let S = 0; S < u.length && u[S] === "0"; S++)
      h++;
    u = u.slice(h);
    const l = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), m = l ? l[0].length : 0;
    for (let S = 0; S < m; S++)
      u.unshift(e.c32[0]);
    if (c) {
      const S = c - u.length;
      for (let k = 0; k < S; k++)
        u.unshift(e.c32[0]);
    }
    return u.join("");
  }
  e.c32encode = r;
  function s(i) {
    return i.toUpperCase().replace(/O/g, "0").replace(/L|I/g, "1");
  }
  e.c32normalize = s;
  function o(i, c) {
    if (i = s(i), !i.match(`^[${e.c32}]*$`))
      throw new Error("Not a c32-encoded string");
    const u = i.match(`^${e.c32[0]}*`), d = u ? u[0].length : 0;
    let h = [], l = 0, m = 0;
    for (let x = i.length - 1; x >= 0; x--) {
      m === 4 && (h.unshift(n[l]), m = 0, l = 0);
      const j = (e.c32.indexOf(i[x]) << m) + l, O = n[j % 16];
      if (m += 1, l = j >> 4, l > 1 << m)
        throw new Error("Panic error in decoding.");
      h.unshift(O);
    }
    h.unshift(n[l]), h.length % 2 === 1 && h.unshift("0");
    let S = 0;
    for (let x = 0; x < h.length && h[x] === "0"; x++)
      S++;
    h = h.slice(S - S % 2);
    let k = h.join("");
    for (let x = 0; x < d; x++)
      k = `00${k}`;
    if (c) {
      const x = c * 2 - k.length;
      for (let C = 0; C < x; C += 2)
        k = `00${k}`;
    }
    return k;
  }
  e.c32decode = o;
})(cp);
var Di = {};
Object.defineProperty(Di, "__esModule", { value: !0 });
Di.c32checkDecode = Di.c32checkEncode = void 0;
const R0 = Zu, z0 = Kc, Ec = cp;
function Db(e) {
  const t = (0, R0.sha256)((0, R0.sha256)((0, z0.hexToBytes)(e)));
  return (0, z0.bytesToHex)(t.slice(0, 4));
}
function JA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = Db(`${n}${t}`), s = (0, Ec.c32encode)(`${t}${r}`);
  return `${Ec.c32[e]}${s}`;
}
Di.c32checkEncode = JA;
function ZA(e) {
  e = (0, Ec.c32normalize)(e);
  const t = (0, Ec.c32decode)(e.slice(1)), n = e[0], r = Ec.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), Db(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
Di.c32checkDecode = ZA;
var Fb = {}, Xa = {};
Object.defineProperty(Xa, "__esModule", { value: !0 });
Xa.decode = Xa.encode = void 0;
const bu = Zu, X0 = Kc, jb = Ww, Rb = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function QA(e, t = "00") {
  const n = typeof e == "string" ? (0, X0.hexToBytes)(e) : e, r = typeof t == "string" ? (0, X0.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, bu.sha256)((0, bu.sha256)(new Uint8Array([...r, ...n])));
  return jb(Rb).encode([...r, ...n, ...s.slice(0, 4)]);
}
Xa.encode = QA;
function eE(e) {
  const t = jb(Rb).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, bu.sha256)((0, bu.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Xa.decode = eE;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = Di, n = Xa, r = Kc;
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
  function i(h, l) {
    if (!l.match(/^[0-9a-fA-F]{40}$/))
      throw new Error("Invalid argument: not a hash160 hex string");
    return `S${(0, t.c32checkEncode)(h, l)}`;
  }
  e.c32address = i;
  function c(h) {
    if (h.length <= 5)
      throw new Error("Invalid c32 address: invalid length");
    if (h[0] != "S")
      throw new Error('Invalid c32 address: must start with "S"');
    return (0, t.c32checkDecode)(h.slice(1));
  }
  e.c32addressDecode = c;
  function u(h, l = -1) {
    const m = n.decode(h), S = (0, r.bytesToHex)(m.data), k = parseInt((0, r.bytesToHex)(m.prefix), 16);
    let x;
    return l < 0 ? (x = k, s[k] !== void 0 && (x = s[k])) : x = l, i(x, S);
  }
  e.b58ToC32 = u;
  function d(h, l = -1) {
    const m = c(h), S = m[0], k = m[1];
    let x;
    l < 0 ? (x = S, o[S] !== void 0 && (x = o[S])) : x = l;
    let C = x.toString(16);
    return C.length === 1 && (C = `0${C}`), n.encode(k, C);
  }
  e.c32ToB58 = d;
})(Fb);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = cp;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = Di;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = Fb;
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
})(Qi);
function tE(e, t) {
  switch (t = Mb(t ?? Nb), e) {
    case ns.P2PKH:
      switch (t.transactionVersion) {
        case os.Mainnet:
          return _o.MainnetSingleSig;
        case os.Testnet:
          return _o.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case ns.P2SH:
    case ns.P2SHNonSequential:
    case ns.P2WPKH:
    case ns.P2WSH:
    case ns.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case os.Mainnet:
          return _o.MainnetMultiSig;
        case os.Testnet:
          return _o.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const nE = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), zb = Uint8Array.from({ length: 16 }, (e, t) => t), rE = zb.map((e) => (9 * e + 5) % 16);
let lp = [zb], up = [rE];
for (let e = 0; e < 4; e++)
  for (let t of [lp, up])
    t.push(t[e].map((n) => nE[n]));
const Xb = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), oE = lp.map((e, t) => e.map((n) => Xb[t][n])), sE = up.map((e, t) => e.map((n) => Xb[t][n])), iE = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), aE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), yl = (e, t) => e << t | e >>> 32 - t;
function q0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const ml = new Uint32Array(16);
let cE = class extends ap {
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
    for (let S = 0; S < 16; S++, n += 4)
      ml[S] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, m = l;
    for (let S = 0; S < 5; S++) {
      const k = 4 - S, x = iE[S], C = aE[S], j = lp[S], O = up[S], T = oE[S], K = sE[S];
      for (let F = 0; F < 16; F++) {
        const D = yl(r + q0(S, o, c, d) + ml[j[F]] + x, T[F]) + l | 0;
        r = l, l = d, d = yl(c, 10) | 0, c = o, o = D;
      }
      for (let F = 0; F < 16; F++) {
        const D = yl(s + q0(k, i, u, h) + ml[O[F]] + C, K[F]) + m | 0;
        s = m, m = h, h = yl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + m | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    ml.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const lE = Zi(() => new cE()), wl = BigInt(2 ** 32 - 1), Xf = BigInt(32);
function qb(e, t = !1) {
  return t ? { h: Number(e & wl), l: Number(e >> Xf & wl) } : { h: Number(e >> Xf & wl) | 0, l: Number(e & wl) | 0 };
}
function uE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = qb(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const dE = (e, t) => BigInt(e >>> 0) << Xf | BigInt(t >>> 0), fE = (e, t, n) => e >>> n, hE = (e, t, n) => e << 32 - n | t >>> n, pE = (e, t, n) => e >>> n | t << 32 - n, gE = (e, t, n) => e << 32 - n | t >>> n, yE = (e, t, n) => e << 64 - n | t >>> n - 32, mE = (e, t, n) => e >>> n - 32 | t << 64 - n, wE = (e, t) => t, bE = (e, t) => e, SE = (e, t, n) => e << n | t >>> 32 - n, xE = (e, t, n) => t << n | e >>> 32 - n, kE = (e, t, n) => t << n - 32 | e >>> 64 - n, vE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function AE(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const EE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), $E = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, IE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), CE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, LE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), TE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Pt = {
  fromBig: qb,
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
}, [NE, ME] = Pt.split([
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
let td = class extends ap {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: m, Gh: S, Gl: k, Hh: x, Hl: C } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = m | 0, this.Gh = S | 0, this.Gl = k | 0, this.Hh = x | 0, this.Hl = C | 0;
  }
  process(t, n) {
    for (let T = 0; T < 16; T++, n += 4)
      Ts[T] = t.getUint32(n), Ns[T] = t.getUint32(n += 4);
    for (let T = 16; T < 80; T++) {
      const K = Ts[T - 15] | 0, F = Ns[T - 15] | 0, D = Pt.rotrSH(K, F, 1) ^ Pt.rotrSH(K, F, 8) ^ Pt.shrSH(K, F, 7), fe = Pt.rotrSL(K, F, 1) ^ Pt.rotrSL(K, F, 8) ^ Pt.shrSL(K, F, 7), re = Ts[T - 2] | 0, te = Ns[T - 2] | 0, w = Pt.rotrSH(re, te, 19) ^ Pt.rotrBH(re, te, 61) ^ Pt.shrSH(re, te, 6), E = Pt.rotrSL(re, te, 19) ^ Pt.rotrBL(re, te, 61) ^ Pt.shrSL(re, te, 6), R = Pt.add4L(fe, E, Ns[T - 7], Ns[T - 16]), H = Pt.add4H(R, D, w, Ts[T - 7], Ts[T - 16]);
      Ts[T] = H | 0, Ns[T] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: m, Fh: S, Fl: k, Gh: x, Gl: C, Hh: j, Hl: O } = this;
    for (let T = 0; T < 80; T++) {
      const K = Pt.rotrSH(l, m, 14) ^ Pt.rotrSH(l, m, 18) ^ Pt.rotrBH(l, m, 41), F = Pt.rotrSL(l, m, 14) ^ Pt.rotrSL(l, m, 18) ^ Pt.rotrBL(l, m, 41), D = l & S ^ ~l & x, fe = m & k ^ ~m & C, re = Pt.add5L(O, F, fe, ME[T], Ns[T]), te = Pt.add5H(re, j, K, D, NE[T], Ts[T]), w = re | 0, E = Pt.rotrSH(r, s, 28) ^ Pt.rotrBH(r, s, 34) ^ Pt.rotrBH(r, s, 39), R = Pt.rotrSL(r, s, 28) ^ Pt.rotrBL(r, s, 34) ^ Pt.rotrBL(r, s, 39), H = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, O = C | 0, x = S | 0, C = k | 0, S = l | 0, k = m | 0, { h: l, l: m } = Pt.add(d | 0, h | 0, te | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Pt.add3L(w, R, W);
      r = Pt.add3H(Q, te, E, H), s = Q | 0;
    }
    ({ h: r, l: s } = Pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Pt.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Pt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: m } = Pt.add(this.Eh | 0, this.El | 0, l | 0, m | 0), { h: S, l: k } = Pt.add(this.Fh | 0, this.Fl | 0, S | 0, k | 0), { h: x, l: C } = Pt.add(this.Gh | 0, this.Gl | 0, x | 0, C | 0), { h: j, l: O } = Pt.add(this.Hh | 0, this.Hl | 0, j | 0, O | 0), this.set(r, s, o, i, c, u, d, h, l, m, S, k, x, C, j, O);
  }
  roundClean() {
    Ts.fill(0), Ns.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, BE = class extends td {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, PE = class extends td {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, _E = class extends td {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
Zi(() => new td());
Zi(() => new BE());
Zi(() => new PE());
Zi(() => new _E());
var Su = { exports: {} };
Su.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", u = "[object Date]", d = "[object Error]", h = "[object Function]", l = "[object GeneratorFunction]", m = "[object Map]", S = "[object Number]", k = "[object Object]", x = "[object Promise]", C = "[object RegExp]", j = "[object Set]", O = "[object String]", T = "[object Symbol]", K = "[object WeakMap]", F = "[object ArrayBuffer]", D = "[object DataView]", fe = "[object Float32Array]", re = "[object Float64Array]", te = "[object Int8Array]", w = "[object Int16Array]", E = "[object Int32Array]", R = "[object Uint8Array]", H = "[object Uint8ClampedArray]", W = "[object Uint16Array]", Q = "[object Uint32Array]", ge = /[\\^$.*+?()[\]{}|]/g, Ce = /\w*$/, Je = /^\[object .+?Constructor\]$/, N = /^(?:0|[1-9]\d*)$/, P = {};
  P[o] = P[i] = P[F] = P[D] = P[c] = P[u] = P[fe] = P[re] = P[te] = P[w] = P[E] = P[m] = P[S] = P[k] = P[C] = P[j] = P[O] = P[T] = P[R] = P[H] = P[W] = P[Q] = !0, P[d] = P[h] = P[K] = !1;
  var ce = typeof kr == "object" && kr && kr.Object === Object && kr, Be = typeof self == "object" && self && self.Object === Object && self, Me = ce || Be || Function("return this")(), Ze = t && !t.nodeType && t, Xt = Ze && !0 && e && !e.nodeType && e, et = Xt && Xt.exports === Ze;
  function ke(g, L) {
    return g.set(L[0], L[1]), g;
  }
  function Ne(g, L) {
    return g.add(L), g;
  }
  function he(g, L) {
    for (var z = -1, q = g ? g.length : 0; ++z < q && L(g[z], z, g) !== !1; )
      ;
    return g;
  }
  function ue(g, L) {
    for (var z = -1, q = L.length, Oe = g.length; ++z < q; )
      g[Oe + z] = L[z];
    return g;
  }
  function A(g, L, z, q) {
    for (var Oe = -1, me = g ? g.length : 0; ++Oe < me; )
      z = L(z, g[Oe], Oe, g);
    return z;
  }
  function _(g, L) {
    for (var z = -1, q = Array(g); ++z < g; )
      q[z] = L(z);
    return q;
  }
  function X(g, L) {
    return g == null ? void 0 : g[L];
  }
  function ye(g) {
    var L = !1;
    if (g != null && typeof g.toString != "function")
      try {
        L = !!(g + "");
      } catch {
      }
    return L;
  }
  function be(g) {
    var L = -1, z = Array(g.size);
    return g.forEach(function(q, Oe) {
      z[++L] = [Oe, q];
    }), z;
  }
  function qe(g, L) {
    return function(z) {
      return g(L(z));
    };
  }
  function at(g) {
    var L = -1, z = Array(g.size);
    return g.forEach(function(q) {
      z[++L] = q;
    }), z;
  }
  var Ve = Array.prototype, $e = Function.prototype, Ye = Object.prototype, Fe = Me["__core-js_shared__"], Et = function() {
    var g = /[^.]+$/.exec(Fe && Fe.keys && Fe.keys.IE_PROTO || "");
    return g ? "Symbol(src)_1." + g : "";
  }(), Mt = $e.toString, St = Ye.hasOwnProperty, pt = Ye.toString, dt = RegExp(
    "^" + Mt.call(St).replace(ge, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), en = et ? Me.Buffer : void 0, rt = Me.Symbol, B = Me.Uint8Array, oe = qe(Object.getPrototypeOf, Object), Z = Object.create, v = Ye.propertyIsEnumerable, I = Ve.splice, V = Object.getOwnPropertySymbols, ne = en ? en.isBuffer : void 0, de = qe(Object.keys, Object), Ae = Br(Me, "DataView"), le = Br(Me, "Map"), ve = Br(Me, "Promise"), _e = Br(Me, "Set"), pe = Br(Me, "WeakMap"), Le = Br(Object, "create"), ot = ur(Ae), gt = ur(le), $ = ur(ve), G = ur(_e), se = ur(pe), J = rt ? rt.prototype : void 0, ee = J ? J.valueOf : void 0;
  function Ee(g) {
    var L = -1, z = g ? g.length : 0;
    for (this.clear(); ++L < z; ) {
      var q = g[L];
      this.set(q[0], q[1]);
    }
  }
  function ae() {
    this.__data__ = Le ? Le(null) : {};
  }
  function Se(g) {
    return this.has(g) && delete this.__data__[g];
  }
  function Ie(g) {
    var L = this.__data__;
    if (Le) {
      var z = L[g];
      return z === r ? void 0 : z;
    }
    return St.call(L, g) ? L[g] : void 0;
  }
  function ft(g) {
    var L = this.__data__;
    return Le ? L[g] !== void 0 : St.call(L, g);
  }
  function tt(g, L) {
    var z = this.__data__;
    return z[g] = Le && L === void 0 ? r : L, this;
  }
  Ee.prototype.clear = ae, Ee.prototype.delete = Se, Ee.prototype.get = Ie, Ee.prototype.has = ft, Ee.prototype.set = tt;
  function yt(g) {
    var L = -1, z = g ? g.length : 0;
    for (this.clear(); ++L < z; ) {
      var q = g[L];
      this.set(q[0], q[1]);
    }
  }
  function Tt() {
    this.__data__ = [];
  }
  function It(g) {
    var L = this.__data__, z = Rn(L, g);
    if (z < 0)
      return !1;
    var q = L.length - 1;
    return z == q ? L.pop() : I.call(L, z, 1), !0;
  }
  function ut(g) {
    var L = this.__data__, z = Rn(L, g);
    return z < 0 ? void 0 : L[z][1];
  }
  function qt(g) {
    return Rn(this.__data__, g) > -1;
  }
  function yn(g, L) {
    var z = this.__data__, q = Rn(z, g);
    return q < 0 ? z.push([g, L]) : z[q][1] = L, this;
  }
  yt.prototype.clear = Tt, yt.prototype.delete = It, yt.prototype.get = ut, yt.prototype.has = qt, yt.prototype.set = yn;
  function un(g) {
    var L = -1, z = g ? g.length : 0;
    for (this.clear(); ++L < z; ) {
      var q = g[L];
      this.set(q[0], q[1]);
    }
  }
  function ko() {
    this.__data__ = {
      hash: new Ee(),
      map: new (le || yt)(),
      string: new Ee()
    };
  }
  function Mr(g) {
    return no(this, g).delete(g);
  }
  function oa(g) {
    return no(this, g).get(g);
  }
  function Ar(g) {
    return no(this, g).has(g);
  }
  function sa(g, L) {
    return no(this, g).set(g, L), this;
  }
  un.prototype.clear = ko, un.prototype.delete = Mr, un.prototype.get = oa, un.prototype.has = Ar, un.prototype.set = sa;
  function vo(g) {
    this.__data__ = new yt(g);
  }
  function Dt() {
    this.__data__ = new yt();
  }
  function mn(g) {
    return this.__data__.delete(g);
  }
  function ia(g) {
    return this.__data__.get(g);
  }
  function aa(g) {
    return this.__data__.has(g);
  }
  function Ao(g, L) {
    var z = this.__data__;
    if (z instanceof yt) {
      var q = z.__data__;
      if (!le || q.length < n - 1)
        return q.push([g, L]), this;
      z = this.__data__ = new un(q);
    }
    return z.set(g, L), this;
  }
  vo.prototype.clear = Dt, vo.prototype.delete = mn, vo.prototype.get = ia, vo.prototype.has = aa, vo.prototype.set = Ao;
  function qr(g, L) {
    var z = so(g) || pi(g) ? _(g.length, String) : [], q = z.length, Oe = !!q;
    for (var me in g)
      St.call(g, me) && !(Oe && (me == "length" || lc(me, q))) && z.push(me);
    return z;
  }
  function wn(g, L, z) {
    var q = g[L];
    (!(St.call(g, L) && oo(q, z)) || z === void 0 && !(L in g)) && (g[L] = z);
  }
  function Rn(g, L) {
    for (var z = g.length; z--; )
      if (oo(g[z][0], L))
        return z;
    return -1;
  }
  function Er(g, L) {
    return g && kt(L, Yo(L), g);
  }
  function U(g, L, z, q, Oe, me, We) {
    var Qe;
    if (q && (Qe = me ? q(g, Oe, me, We) : q(g)), Qe !== void 0)
      return Qe;
    if (!ps(g))
      return g;
    var mt = so(g);
    if (mt) {
      if (Qe = Go(g), !L)
        return fi(g, Qe);
    } else {
      var wt = lr(g), kn = wt == h || wt == l;
      if (gi(g))
        return $r(g, L);
      if (wt == k || wt == o || kn && !me) {
        if (ye(g))
          return me ? g : {};
        if (Qe = hs(kn ? {} : g), !L)
          return Gr(g, Er(Qe, g));
      } else {
        if (!P[wt])
          return me ? g : {};
        Qe = cc(g, wt, U, L);
      }
    }
    We || (We = new vo());
    var zn = We.get(g);
    if (zn)
      return zn;
    if (We.set(g, Qe), !mt)
      var ao = z ? fs(g) : Yo(g);
    return he(ao || g, function(yi, rr) {
      ao && (rr = yi, yi = g[rr]), wn(Qe, rr, U(yi, L, z, q, rr, g, We));
    }), Qe;
  }
  function xt(g) {
    return ps(g) ? Z(g) : {};
  }
  function Fn(g, L, z) {
    var q = L(g);
    return so(g) ? q : ue(q, z(g));
  }
  function ui(g) {
    return pt.call(g);
  }
  function ca(g) {
    if (!ps(g) || yr(g))
      return !1;
    var L = io(g) || ye(g) ? dt : Je;
    return L.test(ur(g));
  }
  function us(g) {
    if (!pn(g))
      return de(g);
    var L = [];
    for (var z in Object(g))
      St.call(g, z) && z != "constructor" && L.push(z);
    return L;
  }
  function $r(g, L) {
    if (L)
      return g.slice();
    var z = new g.constructor(g.length);
    return g.copy(z), z;
  }
  function Eo(g) {
    var L = new g.constructor(g.byteLength);
    return new B(L).set(new B(g)), L;
  }
  function Xo(g, L) {
    var z = L ? Eo(g.buffer) : g.buffer;
    return new g.constructor(z, g.byteOffset, g.byteLength);
  }
  function di(g, L, z) {
    var q = L ? z(be(g), !0) : be(g);
    return A(q, ke, new g.constructor());
  }
  function ds(g) {
    var L = new g.constructor(g.source, Ce.exec(g));
    return L.lastIndex = g.lastIndex, L;
  }
  function ac(g, L, z) {
    var q = L ? z(at(g), !0) : at(g);
    return A(q, Ne, new g.constructor());
  }
  function $o(g) {
    return ee ? Object(ee.call(g)) : {};
  }
  function qo(g, L) {
    var z = L ? Eo(g.buffer) : g.buffer;
    return new g.constructor(z, g.byteOffset, g.length);
  }
  function fi(g, L) {
    var z = -1, q = g.length;
    for (L || (L = Array(q)); ++z < q; )
      L[z] = g[z];
    return L;
  }
  function kt(g, L, z, q) {
    z || (z = {});
    for (var Oe = -1, me = L.length; ++Oe < me; ) {
      var We = L[Oe], Qe = void 0;
      wn(z, We, Qe === void 0 ? g[We] : Qe);
    }
    return z;
  }
  function Gr(g, L) {
    return kt(g, ro(g), L);
  }
  function fs(g) {
    return Fn(g, Yo, ro);
  }
  function no(g, L) {
    var z = g.__data__;
    return nr(L) ? z[typeof L == "string" ? "string" : "hash"] : z.map;
  }
  function Br(g, L) {
    var z = X(g, L);
    return ca(z) ? z : void 0;
  }
  var ro = V ? qe(V, Object) : b, lr = ui;
  (Ae && lr(new Ae(new ArrayBuffer(1))) != D || le && lr(new le()) != m || ve && lr(ve.resolve()) != x || _e && lr(new _e()) != j || pe && lr(new pe()) != K) && (lr = function(g) {
    var L = pt.call(g), z = L == k ? g.constructor : void 0, q = z ? ur(z) : void 0;
    if (q)
      switch (q) {
        case ot:
          return D;
        case gt:
          return m;
        case $:
          return x;
        case G:
          return j;
        case se:
          return K;
      }
    return L;
  });
  function Go(g) {
    var L = g.length, z = g.constructor(L);
    return L && typeof g[0] == "string" && St.call(g, "index") && (z.index = g.index, z.input = g.input), z;
  }
  function hs(g) {
    return typeof g.constructor == "function" && !pn(g) ? xt(oe(g)) : {};
  }
  function cc(g, L, z, q) {
    var Oe = g.constructor;
    switch (L) {
      case F:
        return Eo(g);
      case c:
      case u:
        return new Oe(+g);
      case D:
        return Xo(g, q);
      case fe:
      case re:
      case te:
      case w:
      case E:
      case R:
      case H:
      case W:
      case Q:
        return qo(g, q);
      case m:
        return di(g, q, z);
      case S:
      case O:
        return new Oe(g);
      case C:
        return ds(g);
      case j:
        return ac(g, q, z);
      case T:
        return $o(g);
    }
  }
  function lc(g, L) {
    return L = L ?? s, !!L && (typeof g == "number" || N.test(g)) && g > -1 && g % 1 == 0 && g < L;
  }
  function nr(g) {
    var L = typeof g;
    return L == "string" || L == "number" || L == "symbol" || L == "boolean" ? g !== "__proto__" : g === null;
  }
  function yr(g) {
    return !!Et && Et in g;
  }
  function pn(g) {
    var L = g && g.constructor, z = typeof L == "function" && L.prototype || Ye;
    return g === z;
  }
  function ur(g) {
    if (g != null) {
      try {
        return Mt.call(g);
      } catch {
      }
      try {
        return g + "";
      } catch {
      }
    }
    return "";
  }
  function hi(g) {
    return U(g, !0, !0);
  }
  function oo(g, L) {
    return g === L || g !== g && L !== L;
  }
  function pi(g) {
    return Cn(g) && St.call(g, "callee") && (!v.call(g, "callee") || pt.call(g) == o);
  }
  var so = Array.isArray;
  function Vo(g) {
    return g != null && la(g.length) && !io(g);
  }
  function Cn(g) {
    return Kn(g) && Vo(g);
  }
  var gi = ne || M;
  function io(g) {
    var L = ps(g) ? pt.call(g) : "";
    return L == h || L == l;
  }
  function la(g) {
    return typeof g == "number" && g > -1 && g % 1 == 0 && g <= s;
  }
  function ps(g) {
    var L = typeof g;
    return !!g && (L == "object" || L == "function");
  }
  function Kn(g) {
    return !!g && typeof g == "object";
  }
  function Yo(g) {
    return Vo(g) ? qr(g) : us(g);
  }
  function b() {
    return [];
  }
  function M() {
    return !1;
  }
  e.exports = hi;
})(Su, Su.exports);
var OE = Su.exports;
const Gb = /* @__PURE__ */ Sw(OE);
var qf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(qf || (qf = {}));
function UE(e, t) {
  return { type: qf.Address, version: e, hash160: t };
}
function HE(e) {
  return Qi.c32address(e.version, e.hash160);
}
const DE = (e) => lE(Hb(e)), FE = (e) => lt(DE(e));
_n.hmacSha256Sync = (e, ...t) => {
  const n = Ob.create(Hb, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function jE(e, t = "mainnet") {
  t = Mb(t), e = typeof e == "string" ? Qt(e) : e;
  const n = tE(ns.P2PKH, t), r = UE(n, FE(e));
  return HE(r);
}
function RE(e, t) {
  const n = ar.decodeToken(e), r = n.payload;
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
  const i = new ar.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function zE(e, t = null) {
  let n;
  t ? n = RE(e, t) : n = ar.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const G0 = "_blockstackDidCheckEchoReply", XE = "echoReply", qE = "authContinuation";
function GE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function VE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[G0];
  if (typeof t == "boolean")
    return t;
  const n = GE(e.location.search), r = n[XE];
  if (r) {
    e[G0] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[qE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Gf {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Lw();
    else
      throw new f2("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new I0(t.sessionOptions) : this.store = new I0() : t ? this.store = new $0(t.sessionOptions) : this.store = new $0();
  }
  makeAuthRequestToken(t, n, r, s, o, i = p2().getTime(), c = {}) {
    const u = this.appConfig;
    if (!u)
      throw new Mf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, MA(t, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = NA();
    return t.transitKey = n, this.store.setSessionData(t), n;
  }
  getAuthResponseToken() {
    var r;
    const t = (r = Xh("location", {
      throwIfUnavailable: !0,
      usageDesc: "getAuthResponseToken"
    })) == null ? void 0 : r.search;
    return new URLSearchParams(t).get("authResponse") ?? "";
  }
  isSignInPending() {
    try {
      if (VE())
        return Ia.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Ia.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = U2()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new il("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = ar.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await UA(t))
      throw new il("Invalid authentication response.");
    let c = o.private_key, u = o.core_token;
    if (Bd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await A0(s, o.private_key);
          } catch {
            if (Ia.warn("Failed decryption of appPrivateKey, will try to use as given"), !_n.isValidPrivateKey(o.private_key))
              throw new il("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await A0(s, u);
          } catch {
            Ia.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new il("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = $2, h;
    Bd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Bd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Lb(o.iss),
      appPrivateKey: c,
      coreSessionToken: u,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, m = o.profile_url;
    if (!l.profile && m) {
      const S = await n(m);
      if (!S.ok)
        l.profile = Object.assign({}, l2);
      else {
        const k = await S.text(), x = JSON.parse(k);
        l.profile = zE(x[0].token);
      }
    } else
      l.profile = o.profile;
    return r.userData = l, this.store.setSessionData(r), l;
  }
  loadUserData() {
    const t = this.store.getSessionData().userData;
    if (!t)
      throw new Mf("No user data found. Did the user sign in?");
    return t;
  }
  encryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), $v(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Iv(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Gf.prototype.makeAuthRequest = Gf.prototype.makeAuthRequestToken;
const YE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], KE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = YE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!nd(r.id));
  return t.concat(n);
}, nd = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), Vb = "STX_PROVIDER", as = () => typeof window > "u" ? null : window.localStorage.getItem(Vb), WE = (e) => {
  typeof window < "u" && window.localStorage.setItem(Vb, e);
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
function e$(...e) {
  const { fetchLib: t, middlewares: n } = QE(e);
  return async (s, o) => {
    let i = { url: s, init: o ?? {} };
    for (const u of n)
      typeof u.pre == "function" && (i = await Promise.resolve(u.pre({
        fetch: t,
        ...i
      })) ?? i);
    let c = await t(i.url, i.init);
    for (const u of n)
      typeof u.post == "function" && (c = await Promise.resolve(u.post({
        fetch: t,
        url: i.url,
        init: i.init,
        response: (c == null ? void 0 : c.clone()) ?? c
      })) ?? c);
    return c;
  };
}
var qa;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(qa || (qa = {}));
var Fi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Fi || (Fi = {}));
var V0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(V0 || (V0 = {}));
const t$ = "https://api.mainnet.hiro.so", n$ = "https://api.testnet.hiro.so", r$ = "http://localhost:3999", o$ = ["mainnet", "testnet", "devnet", "mocknet"];
class ji {
  constructor(t) {
    this.version = Fi.Mainnet, this.chainId = qa.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Fi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? e$();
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
ji.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new Vf();
    case "testnet":
      return new Yf();
    case "devnet":
      return new s$();
    case "mocknet":
      return new Yb();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${o$.join(", ")}`);
  }
};
ji.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : ji.fromName(e);
class Vf extends ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? t$,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Mainnet, this.chainId = qa.Mainnet;
  }
}
class Yf extends ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? n$,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Testnet, this.chainId = qa.Testnet;
  }
}
class Yb extends ji {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? r$,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Fi.Testnet, this.chainId = qa.Testnet;
  }
}
const s$ = Yb;
var Ri;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Ri || (Ri = {}));
var xu;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(xu || (xu = {}));
Ri.Mainnet;
var zi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(zi || (zi = {}));
var Xi;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Xi || (Xi = {}));
zi.Mainnet;
const i$ = {
  chainId: Ri.Mainnet,
  transactionVersion: zi.Mainnet,
  peerNetworkId: xu.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Xi.MainnetSingleSig,
    multiSig: Xi.MainnetMultiSig
  },
  client: { baseUrl: $w }
}, Kf = {
  chainId: Ri.Testnet,
  transactionVersion: zi.Testnet,
  peerNetworkId: xu.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Xi.TestnetSingleSig,
    multiSig: Xi.TestnetMultiSig
  },
  client: { baseUrl: Iw }
}, tu = {
  ...Kf,
  addressVersion: { ...Kf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Cw }
}, a$ = {
  ...tu,
  addressVersion: { ...tu.addressVersion },
  client: { ...tu.client }
};
function c$(e) {
  switch (e) {
    case "mainnet":
      return i$;
    case "testnet":
      return Kf;
    case "devnet":
      return tu;
    case "mocknet":
      return a$;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function l$(e) {
  return typeof e == "string" ? c$(e) : e;
}
function u$(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Y0 = /* @__PURE__ */ new Map();
function Kb(e, t) {
  const n = Y0.get(e);
  if (n !== void 0)
    return n(t);
  const r = u$(e);
  return Y0.set(e, r), Kb(e, t);
}
let hn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? Qt(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return B2(this.readBytes(4), 0);
  }
  readUInt8() {
    return N2(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return L2(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = lt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = lt(n);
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
    if (Kb(t, r))
      return r;
    throw n(r);
  }
};
const d$ = 128, f$ = 128, Wb = 16, Mi = 32, Wf = 80, rd = 65, h$ = 32, p$ = 64, ku = 34, g$ = 1 + 16 * 1024 * 1024, y$ = 165, m$ = 16, w$ = 16, b$ = 20, S$ = w$ + 2 + b$, x$ = S$ + 4, k$ = g$ + (y$ + m$ * x$);
var on;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(on || (on = {}));
var Jf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Jf || (Jf = {}));
var Ur;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Ur || (Ur = {}));
const Fd = ["onChainOnly", "offChainOnly", "any"];
Fd[0] + "", Ur.OnChainOnly, Fd[1] + "", Ur.OffChainOnly, Fd[2] + "", Ur.Any, Ur.OnChainOnly + "", Ur.OnChainOnly, Ur.OffChainOnly + "", Ur.OffChainOnly, Ur.Any + "", Ur.Any;
var vu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(vu || (vu = {}));
var bn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(bn || (bn = {}));
var Bn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Bn || (Bn = {}));
var dn;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(dn || (dn = {}));
var In;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(In || (In = {}));
var $c;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})($c || ($c = {}));
var Zf;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Zf || (Zf = {}));
var Qf;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Qf || (Qf = {}));
var xr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(xr || (xr = {}));
var K0;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(K0 || (K0 = {}));
var eh;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(eh || (eh = {}));
var mo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(mo || (mo = {}));
var W0;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(W0 || (W0 = {}));
let od = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Ca = class extends od {
  constructor(t) {
    super(t);
  }
}, br = class extends od {
  constructor(t) {
    super(t);
  }
}, Au = class extends od {
  constructor(t) {
    super(t);
  }
}, $i = class extends od {
  constructor(t) {
    super(t);
  }
};
function th(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function v$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Jb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  th(e.outputLen), th(e.blockLen);
}
function E$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $$(e, t) {
  Jb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ii = {
  number: th,
  bool: v$,
  bytes: Jb,
  hash: A$,
  exists: E$,
  output: $$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const jd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), To = (e, t) => e << 32 - t | e >>> t, I$ = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!I$)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function C$(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function dp(e) {
  if (typeof e == "string" && (e = C$(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Zb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ea(e) {
  const t = (r) => e().update(dp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Qb = class extends Zb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ii.hash(t);
    const r = dp(n);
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
    return Ii.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ii.exists(this), Ii.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
};
const e1 = (e, t, n) => new Qb(e, t).update(n).digest();
e1.create = (e, t) => new Qb(e, t);
function L$(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let fp = class extends Zb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = jd(this.buffer);
  }
  update(t) {
    Ii.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = dp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = jd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ii.exists(this), Ii.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    L$(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = jd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const T$ = (e, t, n) => e & t ^ ~e & n, N$ = (e, t, n) => e & t ^ e & n ^ t & n, M$ = new Uint32Array([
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
]), Ms = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Bs = new Uint32Array(64);
let t1 = class extends fp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ms[0] | 0, this.B = Ms[1] | 0, this.C = Ms[2] | 0, this.D = Ms[3] | 0, this.E = Ms[4] | 0, this.F = Ms[5] | 0, this.G = Ms[6] | 0, this.H = Ms[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Bs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = Bs[l - 15], S = Bs[l - 2], k = To(m, 7) ^ To(m, 18) ^ m >>> 3, x = To(S, 17) ^ To(S, 19) ^ S >>> 10;
      Bs[l] = x + Bs[l - 7] + k + Bs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = To(c, 6) ^ To(c, 11) ^ To(c, 25), S = h + m + T$(c, u, d) + M$[l] + Bs[l] | 0, x = (To(r, 2) ^ To(r, 13) ^ To(r, 22)) + N$(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Bs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, B$ = class extends t1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const hp = ea(() => new t1());
ea(() => new B$());
const P$ = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), n1 = Uint8Array.from({ length: 16 }, (e, t) => t), _$ = n1.map((e) => (9 * e + 5) % 16);
let pp = [n1], gp = [_$];
for (let e = 0; e < 4; e++)
  for (let t of [pp, gp])
    t.push(t[e].map((n) => P$[n]));
const r1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), O$ = pp.map((e, t) => e.map((n) => r1[t][n])), U$ = gp.map((e, t) => e.map((n) => r1[t][n])), H$ = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), D$ = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), bl = (e, t) => e << t | e >>> 32 - t;
function J0(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Sl = new Uint32Array(16);
let F$ = class extends fp {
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
    for (let S = 0; S < 16; S++, n += 4)
      Sl[S] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, m = l;
    for (let S = 0; S < 5; S++) {
      const k = 4 - S, x = H$[S], C = D$[S], j = pp[S], O = gp[S], T = O$[S], K = U$[S];
      for (let F = 0; F < 16; F++) {
        const D = bl(r + J0(S, o, c, d) + Sl[j[F]] + x, T[F]) + l | 0;
        r = l, l = d, d = bl(c, 10) | 0, c = o, o = D;
      }
      for (let F = 0; F < 16; F++) {
        const D = bl(s + J0(k, i, u, h) + Sl[O[F]] + C, K[F]) + m | 0;
        s = m, m = h, h = bl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + m | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Sl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const j$ = ea(() => new F$()), xl = BigInt(2 ** 32 - 1), nh = BigInt(32);
function o1(e, t = !1) {
  return t ? { h: Number(e & xl), l: Number(e >> nh & xl) } : { h: Number(e >> nh & xl) | 0, l: Number(e & xl) | 0 };
}
function R$(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = o1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z$ = (e, t) => BigInt(e >>> 0) << nh | BigInt(t >>> 0), X$ = (e, t, n) => e >>> n, q$ = (e, t, n) => e << 32 - n | t >>> n, G$ = (e, t, n) => e >>> n | t << 32 - n, V$ = (e, t, n) => e << 32 - n | t >>> n, Y$ = (e, t, n) => e << 64 - n | t >>> n - 32, K$ = (e, t, n) => e >>> n - 32 | t << 64 - n, W$ = (e, t) => t, J$ = (e, t) => e, Z$ = (e, t, n) => e << n | t >>> 32 - n, Q$ = (e, t, n) => t << n | e >>> 32 - n, e3 = (e, t, n) => t << n - 32 | e >>> 64 - n, t3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function n3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const r3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), o3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, s3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), i3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, a3 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), c3 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, _t = {
  fromBig: o1,
  split: R$,
  toBig: z$,
  shrSH: X$,
  shrSL: q$,
  rotrSH: G$,
  rotrSL: V$,
  rotrBH: Y$,
  rotrBL: K$,
  rotr32H: W$,
  rotr32L: J$,
  rotlSH: Z$,
  rotlSL: Q$,
  rotlBH: e3,
  rotlBL: t3,
  add: n3,
  add3L: r3,
  add3H: o3,
  add4L: s3,
  add4H: i3,
  add5H: c3,
  add5L: a3
}, [l3, u3] = _t.split([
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
].map((e) => BigInt(e))), Ps = new Uint32Array(80), _s = new Uint32Array(80);
let sd = class extends fp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: m, Gh: S, Gl: k, Hh: x, Hl: C } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = m | 0, this.Gh = S | 0, this.Gl = k | 0, this.Hh = x | 0, this.Hl = C | 0;
  }
  process(t, n) {
    for (let T = 0; T < 16; T++, n += 4)
      Ps[T] = t.getUint32(n), _s[T] = t.getUint32(n += 4);
    for (let T = 16; T < 80; T++) {
      const K = Ps[T - 15] | 0, F = _s[T - 15] | 0, D = _t.rotrSH(K, F, 1) ^ _t.rotrSH(K, F, 8) ^ _t.shrSH(K, F, 7), fe = _t.rotrSL(K, F, 1) ^ _t.rotrSL(K, F, 8) ^ _t.shrSL(K, F, 7), re = Ps[T - 2] | 0, te = _s[T - 2] | 0, w = _t.rotrSH(re, te, 19) ^ _t.rotrBH(re, te, 61) ^ _t.shrSH(re, te, 6), E = _t.rotrSL(re, te, 19) ^ _t.rotrBL(re, te, 61) ^ _t.shrSL(re, te, 6), R = _t.add4L(fe, E, _s[T - 7], _s[T - 16]), H = _t.add4H(R, D, w, Ps[T - 7], Ps[T - 16]);
      Ps[T] = H | 0, _s[T] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: m, Fh: S, Fl: k, Gh: x, Gl: C, Hh: j, Hl: O } = this;
    for (let T = 0; T < 80; T++) {
      const K = _t.rotrSH(l, m, 14) ^ _t.rotrSH(l, m, 18) ^ _t.rotrBH(l, m, 41), F = _t.rotrSL(l, m, 14) ^ _t.rotrSL(l, m, 18) ^ _t.rotrBL(l, m, 41), D = l & S ^ ~l & x, fe = m & k ^ ~m & C, re = _t.add5L(O, F, fe, u3[T], _s[T]), te = _t.add5H(re, j, K, D, l3[T], Ps[T]), w = re | 0, E = _t.rotrSH(r, s, 28) ^ _t.rotrBH(r, s, 34) ^ _t.rotrBH(r, s, 39), R = _t.rotrSL(r, s, 28) ^ _t.rotrBL(r, s, 34) ^ _t.rotrBL(r, s, 39), H = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, O = C | 0, x = S | 0, C = k | 0, S = l | 0, k = m | 0, { h: l, l: m } = _t.add(d | 0, h | 0, te | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = _t.add3L(w, R, W);
      r = _t.add3H(Q, te, E, H), s = Q | 0;
    }
    ({ h: r, l: s } = _t.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = _t.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = _t.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = _t.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: m } = _t.add(this.Eh | 0, this.El | 0, l | 0, m | 0), { h: S, l: k } = _t.add(this.Fh | 0, this.Fl | 0, S | 0, k | 0), { h: x, l: C } = _t.add(this.Gh | 0, this.Gl | 0, x | 0, C | 0), { h: j, l: O } = _t.add(this.Hh | 0, this.Hl | 0, j | 0, O | 0), this.set(r, s, o, i, c, u, d, h, l, m, S, k, x, C, j, O);
  }
  roundClean() {
    Ps.fill(0), _s.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, d3 = class extends sd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, f3 = class extends sd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, h3 = class extends sd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ea(() => new sd());
ea(() => new d3());
const p3 = ea(() => new f3());
ea(() => new h3());
var Kt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Kt || (Kt = {}));
var Yn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Yn || (Yn = {}));
function yp(e) {
  return Yn[e];
}
const g3 = () => ({ type: Kt.BoolTrue }), y3 = () => ({ type: Kt.BoolFalse }), m3 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Kt.Buffer, value: lt(e) };
}, Z0 = BigInt("0xffffffffffffffffffffffffffffffff"), w3 = BigInt(0), Q0 = BigInt("0x7fffffffffffffffffffffffffffffff"), ey = BigInt("-170141183460469231731687303715884105728"), b3 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = Pf(Qt(e))), Nr(e, Uint8Array) && (e = Pf(e));
  const t = pr(e);
  if (t > Q0)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Q0}`);
  if (t < ey)
    throw new RangeError(`Cannot construct clarity integer form value less than ${ey}`);
  return { type: Kt.Int, value: t };
}, S3 = (e) => {
  const t = pr(e);
  if (t < w3)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Z0)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Z0}`);
  return { type: Kt.UInt, value: t };
};
function x3(e) {
  return { type: Kt.List, value: e };
}
function s1() {
  return { type: Kt.OptionalNone };
}
function i1(e) {
  return { type: Kt.OptionalSome, value: e };
}
var Ke;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ke || (Ke = {}));
function k3() {
  return {
    type: Ke.Address,
    version: Xi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function ty(e) {
  if (e && g1(e, ku))
    throw new Error(`Memo exceeds maximum length of ${ku} bytes`);
  return { type: Ke.MemoString, content: e };
}
function mp(e, t) {
  return {
    type: Ke.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function rh(e) {
  if (Qt(e).byteLength != rd)
    throw Error("Invalid signature");
  return {
    type: Ke.MessageSignature,
    data: e
  };
}
function v3(e, t, n) {
  return typeof e == "string" && (e = D3(e)), typeof n == "string" && (n = ty(n)), {
    type: Ke.Payload,
    payloadType: on.TokenTransfer,
    recipient: e,
    amount: pr(t),
    memo: n ?? ty("")
  };
}
function A3(e, t, n, r) {
  return typeof t == "string" && (t = xo(t)), typeof n == "string" && (n = xo(n)), {
    type: Ke.Payload,
    payloadType: on.ContractCall,
    contractAddress: typeof e == "string" ? li(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function E3(e) {
  return xo(e, 4, 1e5);
}
function ny(e, t, n) {
  return typeof e == "string" && (e = xo(e)), typeof t == "string" && (t = E3(t)), typeof n == "number" ? {
    type: Ke.Payload,
    payloadType: on.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ke.Payload,
    payloadType: on.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function $3() {
  return { type: Ke.Payload, payloadType: on.PoisonMicroblock };
}
function ry(e, t) {
  if (e.byteLength != Mi)
    throw Error(`Coinbase buffer size must be ${Mi} bytes`);
  return t != null ? {
    type: Ke.Payload,
    payloadType: on.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ke.Payload,
    payloadType: on.Coinbase,
    coinbaseBytes: e
  };
}
function I3(e, t, n) {
  if (e.byteLength != Mi)
    throw Error(`Coinbase buffer size must be ${Mi} bytes`);
  if (n.byteLength != Wf)
    throw Error(`VRF proof buffer size must be ${Wf} bytes`);
  return {
    type: Ke.Payload,
    payloadType: on.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Kt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function C3(e, t, n, r, s, o, i) {
  return {
    type: Ke.Payload,
    payloadType: on.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function xo(e, t, n) {
  const r = t || 1, s = n || d$;
  if (g1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ke.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function L3(e, t, n) {
  return {
    type: Ke.Asset,
    address: li(e),
    contractName: xo(t),
    assetName: xo(n)
  };
}
function li(e) {
  const t = Qi.c32addressDecode(e);
  return {
    type: Ke.Address,
    version: t[0],
    hash160: t[1]
  };
}
function T3(e, t) {
  const n = li(e), r = xo(t);
  return {
    type: Ke.Principal,
    prefix: xr.Contract,
    address: n,
    contractName: r
  };
}
function N3(e) {
  const t = li(e);
  return {
    type: Ke.Principal,
    prefix: xr.Standard,
    address: t
  };
}
function La(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ke.TransactionAuthField,
    contents: t
  };
}
function es(e) {
  switch (e.type) {
    case Ke.Address:
      return Wc(e);
    case Ke.Principal:
      return a1(e);
    case Ke.LengthPrefixedString:
      return Va(e);
    case Ke.MemoString:
      return B3(e);
    case Ke.Asset:
      return l1(e);
    case Ke.PostCondition:
      return d1(e);
    case Ke.PublicKey:
      return ih(e);
    case Ke.LengthPrefixedList:
      return wp(e);
    case Ke.Payload:
      return f1(e);
    case Ke.TransactionAuthField:
      return H3(e);
    case Ke.MessageSignature:
      return bp(e);
  }
}
function Wc(e) {
  const t = [];
  return t.push(Qt(Xc(e.version, 1))), t.push(Qt(e.hash160)), Hn(t);
}
function Ga(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = Ru(lt(t.readBytes(1))), r = lt(t.readBytes(20));
  return { type: Ke.Address, version: n, hash160: r };
}
function a1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === xr.Standard || e.prefix === xr.Contract) && t.push(Wc(e.address)), e.prefix === xr.Contract && t.push(Va(e.contractName)), Hn(t);
}
function M3(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(xr, (o) => {
    throw new br(`Unexpected Principal payload type: ${o}`);
  });
  if (n === xr.Origin)
    return { type: Ke.Principal, prefix: n };
  const r = Ga(t);
  if (n === xr.Standard)
    return { type: Ke.Principal, prefix: n, address: r };
  const s = Zr(t);
  return {
    type: Ke.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function Va(e) {
  const t = [], n = Ki(e.content), r = n.byteLength;
  return t.push(Qt(Xc(r, e.lengthPrefixBytes))), t.push(n), Hn(t);
}
function Zr(e, t, n) {
  t = t || 1;
  const r = Nr(e, hn) ? e : new hn(e), s = Ru(lt(r.readBytes(t))), o = qc(r.readBytes(s));
  return xo(o, t, n ?? 128);
}
function B3(e) {
  const t = [], n = Ki(e.content), r = a4(lt(n), ku * 2);
  return t.push(Qt(r)), Hn(t);
}
function c1(e) {
  const t = Nr(e, hn) ? e : new hn(e);
  let n = qc(t.readBytes(ku));
  return n = n.replace(/\u0000*$/, ""), { type: Ke.MemoString, content: n };
}
function l1(e) {
  const t = [];
  return t.push(Wc(e.address)), t.push(Va(e.contractName)), t.push(Va(e.assetName)), Hn(t);
}
function oh(e) {
  const t = Nr(e, hn) ? e : new hn(e);
  return {
    type: Ke.Asset,
    address: Ga(t),
    contractName: Zr(t),
    assetName: Zr(t)
  };
}
function wp(e) {
  const t = e.values, n = [];
  n.push(Qt(Xc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(es(r));
  return Hn(n);
}
function u1(e, t, n) {
  const r = Nr(e, hn) ? e : new hn(e), s = Ru(lt(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ke.Address:
        o.push(Ga(r));
        break;
      case Ke.LengthPrefixedString:
        o.push(Zr(r));
        break;
      case Ke.MemoString:
        o.push(c1(r));
        break;
      case Ke.Asset:
        o.push(oh(r));
        break;
      case Ke.PostCondition:
        o.push(_3(r));
        break;
      case Ke.PublicKey:
        o.push(ah(r));
        break;
      case Ke.TransactionAuthField:
        o.push(U3(r));
        break;
    }
  return mp(o, n);
}
function P3(e) {
  return lt(d1(e));
}
function d1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(a1(e.principal)), (e.conditionType === bn.Fungible || e.conditionType === bn.NonFungible) && t.push(l1(e.asset)), e.conditionType === bn.NonFungible && t.push(Oo(e.assetName)), t.push(e.conditionCode), e.conditionType === bn.STX || e.conditionType === bn.Fungible || e.conditionType === bn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Ca("The post-condition amount may not be larger than 8 bytes");
    t.push(oi(e.amount, 8));
  }
  return Hn(t);
}
function _3(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(bn, (c) => {
    throw new br(`Could not read ${c} as PostConditionType`);
  }), r = M3(t);
  let s, o, i;
  switch (n) {
    case bn.STX:
      return s = t.readUInt8Enum($c, (u) => {
        throw new br(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${lt(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: bn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case bn.Fungible:
      return o = oh(t), s = t.readUInt8Enum($c, (u) => {
        throw new br(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${lt(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: bn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case bn.NonFungible:
      o = oh(t);
      const c = Po(t);
      return s = t.readUInt8Enum(Zf, (u) => {
        throw new br(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Ke.PostCondition,
        conditionType: bn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case bn.Staking:
      return s = t.readUInt8Enum($c, (u) => {
        throw new br(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${lt(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: bn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case bn.PoX: {
      const u = t.readUInt8Enum(Qf, (d) => {
        throw new br(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ke.PostCondition,
        conditionType: bn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function f1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case on.TokenTransfer:
      t.push(Oo(e.recipient)), t.push(oi(e.amount, 8)), t.push(es(e.memo));
      break;
    case on.ContractCall:
      t.push(es(e.contractAddress)), t.push(es(e.contractName)), t.push(es(e.functionName));
      const n = new Uint8Array(4);
      _i(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Oo(r));
      });
      break;
    case on.SmartContract:
      t.push(es(e.contractName)), t.push(es(e.codeBody));
      break;
    case on.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(es(e.contractName)), t.push(es(e.codeBody));
      break;
    case on.PoisonMicroblock:
      break;
    case on.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case on.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Oo(e.recipient));
      break;
    case on.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Oo(e.recipient ? i1(e.recipient) : s1())), t.push(e.vrfProof);
      break;
    case on.TenureChange:
      t.push(Qt(e.tenureHash)), t.push(Qt(e.previousTenureHash)), t.push(Qt(e.burnViewHash)), t.push(Qt(e.previousTenureEnd)), t.push(_i(new Uint8Array(4), e.previousTenureBlocks)), t.push(M2(new Uint8Array(1), e.cause)), t.push(Qt(e.publicKeyHash));
      break;
  }
  return Hn(t);
}
function O3(e) {
  const t = Nr(e, hn) ? e : new hn(e);
  switch (t.readUInt8Enum(on, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case on.TokenTransfer:
      const r = Po(t), s = pr(t.readBytes(8)), o = c1(t);
      return v3(r, s, o);
    case on.ContractCall:
      const i = Ga(t), c = Zr(t), u = Zr(t), d = [], h = t.readUInt32BE();
      for (let K = 0; K < h; K++) {
        const F = Po(t);
        d.push(F);
      }
      return A3(i, c, u, d);
    case on.SmartContract:
      const l = Zr(t), m = Zr(t, 4, 1e5);
      return ny(l, m);
    case on.VersionedSmartContract: {
      const K = t.readUInt8Enum(Jf, (fe) => {
        throw new Error(`Cannot recognize ClarityVersion: ${fe}`);
      }), F = Zr(t), D = Zr(t, 4, k$);
      return ny(F, D, K);
    }
    case on.PoisonMicroblock:
      return $3();
    case on.Coinbase: {
      const K = t.readBytes(Mi);
      return ry(K);
    }
    case on.CoinbaseToAltRecipient: {
      const K = t.readBytes(Mi), F = Po(t);
      return ry(K, F);
    }
    case on.NakamotoCoinbase: {
      const K = t.readBytes(Mi), F = Po(t), D = t.readBytes(Wf);
      return I3(K, F, D);
    }
    case on.TenureChange:
      const S = lt(t.readBytes(20)), k = lt(t.readBytes(20)), x = lt(t.readBytes(20)), C = lt(t.readBytes(32)), j = t.readUInt32BE(), O = t.readUInt8Enum(eh, (K) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${K}`);
      }), T = lt(t.readBytes(20));
      return C3(S, k, x, C, j, O, T);
  }
}
function sh(e) {
  const t = Nr(e, hn) ? e : new hn(e);
  return rh(lt(t.readBytes(rd)));
}
function U3(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(mo, (r) => {
    throw new br(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case mo.PublicKeyCompressed:
      return La(In.Compressed, ah(t));
    case mo.PublicKeyUncompressed:
      return La(In.Uncompressed, nc(w4(ah(t).data)));
    case mo.SignatureCompressed:
      return La(In.Compressed, sh(t));
    case mo.SignatureUncompressed:
      return La(In.Uncompressed, sh(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function bp(e) {
  return Qt(e.data);
}
function H3(e) {
  const t = [];
  switch (e.contents.type) {
    case Ke.PublicKey:
      t.push(e.pubKeyEncoding === In.Compressed ? mo.PublicKeyCompressed : mo.PublicKeyUncompressed), t.push(Qt(m4(e.contents.data)));
      break;
    case Ke.MessageSignature:
      t.push(e.pubKeyEncoding === In.Compressed ? mo.SignatureCompressed : mo.SignatureUncompressed), t.push(bp(e.contents));
      break;
  }
  return Hn(t);
}
function ih(e) {
  return e.data.slice();
}
function ah(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = t.readUInt8(), r = n === 4 ? p$ : h$;
  return nc(Hn([n, t.readBytes(r)]));
}
function Sp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === dn.P2PKH || t === dn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === dn.P2WPKH || t === dn.P2WSH || t === dn.P2WSHNonSequential) && !r.map((s) => s.data).every(rc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case dn.P2PKH:
      return kl(e, c4(r[0].data));
    case dn.P2WPKH:
      return kl(e, l4(r[0].data));
    case dn.P2SH:
    case dn.P2SHNonSequential:
      return kl(e, u4(n, r.map(ih)));
    case dn.P2WSH:
    case dn.P2WSHNonSequential:
      return kl(e, d4(n, r.map(ih)));
  }
}
function kl(e, t) {
  return { type: Ke.Address, version: e, hash160: t };
}
function xp(e) {
  return Qi.c32address(e.version, e.hash160);
}
function oy(e) {
  const [t, n, r] = e.split(/\.|::/);
  return L3(t, n, r);
}
function pc(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return T3(t, n);
  } else
    return N3(e);
}
function D3(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return R3(t, n);
  } else
    return F3(e);
}
function F3(e) {
  const t = li(e);
  return { type: Kt.PrincipalStandard, value: xp(t) };
}
function j3(e) {
  return { type: Kt.PrincipalStandard, value: xp(e) };
}
function R3(e, t) {
  const n = li(e), r = xo(t);
  return h1(n, r);
}
function h1(e, t) {
  if (Ki(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Kt.PrincipalContract,
    value: `${xp(e)}.${t.content}`
  };
}
function z3(e) {
  return { type: Kt.ResponseErr, value: e };
}
function X3(e) {
  return { type: Kt.ResponseOk, value: e };
}
const q3 = (e) => ({ type: Kt.StringASCII, value: e }), G3 = (e) => ({ type: Kt.StringUTF8, value: e });
function V3(e) {
  for (const t in e)
    if (!f4(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Kt.Tuple, value: e };
}
function Po(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new hn(Qt(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new hn(e) : t = e;
  switch (t.readUInt8Enum(Yn, (r) => {
    throw new br(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Yn.int:
      return b3(Pf(t.readBytes(16)));
    case Yn.uint:
      return S3(t.readBytes(16));
    case Yn.buffer:
      const r = t.readUInt32BE();
      return m3(t.readBytes(r));
    case Yn.true:
      return g3();
    case Yn.false:
      return y3();
    case Yn.address:
      const s = Ga(t);
      return j3(s);
    case Yn.contract:
      const o = Ga(t), i = Zr(t);
      return h1(o, i);
    case Yn.ok:
      return X3(Po(t));
    case Yn.err:
      return z3(Po(t));
    case Yn.none:
      return s1();
    case Yn.some:
      return i1(Po(t));
    case Yn.list:
      const c = t.readUInt32BE(), u = [];
      for (let x = 0; x < c; x++)
        u.push(Po(t));
      return x3(u);
    case Yn.tuple:
      const d = t.readUInt32BE(), h = {};
      for (let x = 0; x < d; x++) {
        const C = Zr(t).content;
        if (C === void 0)
          throw new br('"content" is undefined');
        h[C] = Po(t);
      }
      return V3(h);
    case Yn.ascii:
      const l = t.readUInt32BE(), m = A2(t.readBytes(l));
      return q3(m);
    case Yn.utf8:
      const S = t.readUInt32BE(), k = qc(t.readBytes(S));
      return G3(k);
    default:
      throw new br("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function jo(e, t) {
  return Hn([yp(e), t]);
}
function Y3(e) {
  return new Uint8Array([yp(e.type)]);
}
function K3(e) {
  return e.type === Kt.OptionalNone ? new Uint8Array([yp(e.type)]) : jo(e.type, Oo(e.value));
}
function W3(e) {
  const t = new Uint8Array(4);
  return _i(t, Math.ceil(e.value.length / 2), 0), jo(e.type, Do(t, Qt(e.value)));
}
function J3(e) {
  const t = qh(b2(BigInt(e.value), BigInt(f$)), Wb);
  return jo(e.type, t);
}
function Z3(e) {
  const t = qh(BigInt(e.value), Wb);
  return jo(e.type, t);
}
function Q3(e) {
  return jo(e.type, Wc(li(e.value)));
}
function e4(e) {
  const [t, n] = h4(e.value);
  return jo(e.type, Do(Wc(li(t)), Va(xo(n))));
}
function t4(e) {
  return jo(e.type, Oo(e.value));
}
function n4(e) {
  const t = [], n = new Uint8Array(4);
  _i(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Oo(r);
    t.push(s);
  }
  return jo(e.type, Hn(t));
}
function r4(e) {
  const t = [], n = new Uint8Array(4);
  _i(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = xo(s);
    t.push(Va(o));
    const i = Oo(e.value[s]);
    t.push(i);
  }
  return jo(e.type, Hn(t));
}
function p1(e, t) {
  const n = [], r = t == "ascii" ? v2(e.value) : Ki(e.value), s = new Uint8Array(4);
  return _i(s, r.length, 0), n.push(s), n.push(r), jo(e.type, Hn(n));
}
function o4(e) {
  return p1(e, "ascii");
}
function s4(e) {
  return p1(e, "utf8");
}
function ch(e) {
  return lt(Oo(e));
}
function Oo(e) {
  switch (e.type) {
    case Kt.BoolTrue:
    case Kt.BoolFalse:
      return Y3(e);
    case Kt.OptionalNone:
    case Kt.OptionalSome:
      return K3(e);
    case Kt.Buffer:
      return W3(e);
    case Kt.UInt:
      return Z3(e);
    case Kt.Int:
      return J3(e);
    case Kt.PrincipalStandard:
      return Q3(e);
    case Kt.PrincipalContract:
      return e4(e);
    case Kt.ResponseOk:
    case Kt.ResponseErr:
      return t4(e);
    case Kt.List:
      return n4(e);
    case Kt.Tuple:
      return r4(e);
    case Kt.StringASCII:
      return o4(e);
    case Kt.StringUTF8:
      return s4(e);
    default:
      throw new Ca("Unable to serialize. Invalid Clarity Value.");
  }
}
const i4 = (e) => e.length % 2 ? `0${e}` : e, a4 = (e, t) => e.padEnd(t, "0"), g1 = (e, t) => e ? Ki(e).length > t : !1;
function lh(e) {
  return Gb(e);
}
const Pc = (e) => j$(hp(e)), kp = (e) => lt(p3(e)), c4 = (e) => lt(Pc(e)), l4 = (e) => {
  const t = Pc(e), n = Do(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Pc(n);
  return lt(r);
}, u4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Hn(n), s = Pc(r);
  return lt(s);
}, d4 = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Hn(n), s = hp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Hn(o), c = Pc(i);
  return lt(c);
};
function f4(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function h4(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
_n.hmacSha256Sync = (e, ...t) => {
  const n = e1.create(hp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function nc(e) {
  return e = typeof e == "string" ? Qt(e) : e, {
    type: Ke.PublicKey,
    data: e
  };
}
function p4(e, t, n = In.Compressed) {
  const r = C2(t), s = new Rr(s0(r.r), s0(r.s)), o = jt.fromSignature(e, s, r.recoveryId), i = n === In.Compressed;
  return o.toHex(i);
}
function g4(e) {
  return typeof e == "string" ? e : lt(e);
}
const vp = g4;
function y1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === I2;
}
function rc(e) {
  return !vp(e).startsWith("04");
}
function y4(e) {
  e = Gh(e);
  const t = y1(e);
  return lt(Gc(e.slice(0, 32), t));
}
function m4(e) {
  return jt.fromHex(vp(e)).toHex(!0);
}
function w4(e) {
  return jt.fromHex(vp(e)).toHex(!1);
}
function b4(e, t) {
  e = Gh(e);
  const [n, r] = Xu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Xc(r, 1) + Rr.fromHex(n).toCompactHex();
}
function Ap() {
  return {
    type: Ke.MessageSignature,
    data: lt(new Uint8Array(rd))
  };
}
function m1(e, t, n, r) {
  const s = Sp(0, e, 1, [nc(t)]).hash160, o = rc(t) ? In.Compressed : In.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: pr(n),
    fee: pr(r),
    keyEncoding: o,
    signature: Ap()
  };
}
function _c(e) {
  return "signature" in e;
}
function sy(e) {
  return e === dn.P2SH || e === dn.P2WSH;
}
function S4(e) {
  return e === dn.P2SHNonSequential || e === dn.P2WSHNonSequential;
}
function iy(e) {
  const t = lh(e);
  return t.nonce = 0, t.fee = 0, _c(t) ? t.signature = Ap() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function x4(e) {
  const t = [
    e.hashMode,
    Qt(e.signer),
    oi(e.nonce, 8),
    oi(e.fee, 8),
    e.keyEncoding,
    bp(e.signature)
  ];
  return Hn(t);
}
function k4(e) {
  const t = [
    e.hashMode,
    Qt(e.signer),
    oi(e.nonce, 8),
    oi(e.fee, 8)
  ], n = mp(e.fields);
  t.push(wp(n));
  const r = new Uint8Array(2);
  return T2(r, e.signaturesRequired, 0), t.push(r), Hn(t);
}
function v4(e, t) {
  const n = lt(t.readBytes(20)), r = BigInt(`0x${lt(t.readBytes(8))}`), s = BigInt(`0x${lt(t.readBytes(8))}`), o = t.readUInt8Enum(In, (c) => {
    throw new br(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === dn.P2WPKH && o != In.Compressed)
    throw new br("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = sh(t);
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
  const n = lt(t.readBytes(20)), r = BigInt("0x" + lt(t.readBytes(8))), s = BigInt("0x" + lt(t.readBytes(8))), o = u1(t, Ke.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ke.PublicKey:
        rc(d.contents.data) || (i = !0);
        break;
      case Ke.MessageSignature:
        if (d.pubKeyEncoding === In.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new $i("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === dn.P2WSH || e === dn.P2WSHNonSequential))
    throw new $i("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Rd(e) {
  return _c(e) ? x4(e) : k4(e);
}
function zd(e) {
  const t = e.readUInt8Enum(dn, (n) => {
    throw new br(`Could not parse ${n} as AddressHashMode`);
  });
  return t === dn.P2PKH || t === dn.P2WPKH ? v4(t, e) : A4(t, e);
}
function w1(e, t, n, r) {
  const o = e + lt(new Uint8Array([t])) + lt(oi(n, 8)) + lt(oi(r, 8));
  if (Qt(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return kp(Qt(o));
}
function b1(e, t, n) {
  const r = 33 + rd, s = rc(t.data) ? In.Compressed : In.Uncompressed, o = e + i4(s.toString(16)) + n, i = Qt(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return kp(i);
}
function E4(e, t, n, r, s) {
  const o = w1(e, t, n, r), i = b4(s, o), c = nc(y4(s)), u = b1(o, c, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function S1(e, t, n, r, s, o) {
  const i = w1(e, t, n, r), c = nc(p4(i, o, s)), u = b1(i, c, o);
  return {
    pubKey: c,
    nextSigHash: u
  };
}
function $4() {
  const e = m1(dn.P2PKH, "", 0, 0);
  return e.signer = k3().hash160, e.keyEncoding = In.Compressed, e.signature = Ap(), e;
}
function ay(e, t, n) {
  return _c(e) ? I4(e, t, n) : C4(e, t, n);
}
function I4(e, t, n) {
  const { pubKey: r, nextSigHash: s } = S1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = Sp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function C4(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Ke.PublicKey:
        rc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Ke.MessageSignature:
        u.pubKeyEncoding === In.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = S1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (sy(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new $i("Too many signatures");
        break;
    }
  if (sy(e.hashMode) && i !== e.signaturesRequired || S4(e.hashMode) && i < e.signaturesRequired)
    throw new $i("Incorrect number of signatures");
  if (o && (e.hashMode === dn.P2WSH || e.hashMode === dn.P2WSHNonSequential))
    throw new $i("Uncompressed keys are not allowed in this hash mode");
  const c = Sp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new $i(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function x1(e) {
  return {
    authType: Bn.Standard,
    spendingCondition: e
  };
}
function k1(e, t) {
  return {
    authType: Bn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || m1(dn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function cy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Bn.Standard:
        return x1(iy(e.spendingCondition));
      case Bn.Sponsored:
        return k1(iy(e.spendingCondition), $4());
      default:
        throw new Au("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function L4(e, t) {
  switch (e.authType) {
    case Bn.Standard:
      return ay(e.spendingCondition, t, Bn.Standard);
    case Bn.Sponsored:
      return ay(e.spendingCondition, t, Bn.Standard);
    default:
      throw new Au("Invalid origin auth type");
  }
}
function T4(e, t) {
  switch (e.authType) {
    case Bn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: pr(t)
      };
      return { ...e, spendingCondition: n };
    case Bn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: pr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function N4(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: pr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function M4(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: pr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function B4(e, t) {
  const n = {
    ...t,
    nonce: pr(t.nonce),
    fee: pr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function P4(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Bn.Standard:
      t.push(Rd(e.spendingCondition));
      break;
    case Bn.Sponsored:
      t.push(Rd(e.spendingCondition)), t.push(Rd(e.sponsorSpendingCondition));
      break;
  }
  return Hn(t);
}
function _4(e) {
  const t = e.readUInt8Enum(Bn, (r) => {
    throw new br(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Bn.Standard:
      return n = zd(e), x1(n);
    case Bn.Sponsored:
      n = zd(e);
      const r = zd(e);
      return k1(n, r);
  }
}
class O4 {
  constructor({ auth: t, payload: n, postConditions: r = mp([]), postConditionMode: s = vu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = l$(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: pr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Ur.Any;
  }
  signBegin() {
    const t = lh(this);
    return t.auth = cy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = lh(this);
    return t.auth = cy(t.auth), t.txid();
  }
  verifyOrigin() {
    return L4(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Bn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Bn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Bn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : nc(t), r = this.auth.spendingCondition;
    if (r && !_c(r)) {
      const s = rc(n.data);
      r.fields.push(La(s ? In.Compressed : In.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = E4(n, r, t.fee, t.nonce, s);
    if (_c(t))
      t.signature = rh(o);
    else {
      const c = y1(s);
      t.fields.push(La(c ? In.Compressed : In.Uncompressed, rh(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return kp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Bn.Sponsored)
      throw new Au("Cannot sponsor sign a non-sponsored transaction");
    this.auth = B4(this.auth, t);
  }
  setFee(t) {
    this.auth = T4(this.auth, t);
  }
  setNonce(t) {
    this.auth = N4(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Bn.Sponsored)
      throw new Au("Cannot sponsor sign a non-sponsored transaction");
    this.auth = M4(this.auth, t);
  }
  serialize() {
    return lt(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Ca('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Ca('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Ca('"auth" is undefined');
    if (this.payload === void 0)
      throw new Ca('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return _i(n, this.chainId, 0), t.push(n), t.push(P4(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(wp(this.postConditions)), t.push(f1(this.payload)), Hn(t);
  }
}
function U4(e) {
  const t = Nr(e, hn) ? e : new hn(e), n = t.readUInt8Enum(zi, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = _4(t), o = t.readUInt8Enum(Ur, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = t.readUInt8Enum(vu, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = u1(t, Ke.PostCondition), u = O3(t), d = new O4({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const ly = BigInt("18446744073709551615");
function Xd(e) {
  const t = pr(e);
  if (t < 0n || t > ly)
    throw new RangeError(`Post-condition amount must be between 0 and ${ly} (u64 max), received: ${t}`);
  return t;
}
var uh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(uh || (uh = {}));
var dh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(dh || (dh = {}));
function H4(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: bn.STX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: xr.Origin } : pc(e.address),
        conditionCode: vl(e.condition),
        amount: Xd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: bn.Fungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: xr.Origin } : pc(e.address),
        conditionCode: vl(e.condition),
        amount: Xd(e.amount),
        asset: oy(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: bn.NonFungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: xr.Origin } : pc(e.address),
        conditionCode: vl(e.condition),
        asset: oy(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: bn.Staking,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: xr.Origin } : pc(e.address),
        conditionCode: vl(e.condition),
        amount: Xd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: bn.PoX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: xr.Origin } : pc(e.address),
        conditionCode: D4(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function vl(e) {
  return uh[e];
}
function D4(e) {
  return dh[e];
}
function v1(e) {
  const t = H4(e);
  return P3(t);
}
function F4(e, t, n) {
  return $p(A1(e), n);
}
function A1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = Oc(r);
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
    return BigInt(`0x${z4(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Ep(e, t = 8) {
  return (typeof e == "bigint" ? e : A1(e)).toString(16).padStart(t * 2, "0");
}
function $p(e, t = 16) {
  const n = Ep(e, t);
  return Oc(n);
}
function j4(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const R4 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function z4(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += R4[n];
  return t;
}
function Oc(e) {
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
function Ip(e) {
  return new TextEncoder().encode(e);
}
function X4(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function q4(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function uy(e) {
  if (e.some(q4))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Cp(...e) {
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
function ls(e) {
  return Cp(...e.map((t) => typeof t == "number" ? uy([t]) : t instanceof Array ? uy(t) : t));
}
function id(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var fh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(fh || (fh = {}));
fh.Mainnet;
const G4 = 128, V4 = 128, E1 = 16;
var hh;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(hh || (hh = {}));
var dy;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(dy || (dy = {}));
var fy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(fy || (fy = {}));
var po;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(po || (po = {}));
const qd = ["onChainOnly", "offChainOnly", "any"];
qd[0] + "", po.OnChainOnly, qd[1] + "", po.OffChainOnly, qd[2] + "", po.Any, po.OnChainOnly + "", po.OnChainOnly, po.OffChainOnly + "", po.OffChainOnly, po.Any + "", po.Any;
var ph;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(ph || (ph = {}));
ph.Mainnet;
var hy;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(hy || (hy = {}));
var ki;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(ki || (ki = {}));
var py;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(py || (py = {}));
var gy;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(gy || (gy = {}));
var yy;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(yy || (yy = {}));
var my;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(my || (my = {}));
var wy;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(wy || (wy = {}));
var by;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(by || (by = {}));
var gh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(gh || (gh = {}));
var Sy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Sy || (Sy = {}));
var xy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(xy || (xy = {}));
function yh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Y4(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function $1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function K4(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  yh(e.outputLen), yh(e.blockLen);
}
function W4(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function J4(e, t) {
  $1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Gd = {
  number: yh,
  bool: Y4,
  bytes: $1,
  hash: K4,
  exists: W4,
  output: J4
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Vd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), No = (e, t) => e << 32 - t | e >>> t, Z4 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!Z4)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Q4(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function I1(e) {
  if (typeof e == "string" && (e = Q4(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let eI = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ta(e) {
  const t = (r) => e().update(I1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function tI(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let Lp = class extends eI {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Vd(this.buffer);
  }
  update(t) {
    Gd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = I1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Vd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Gd.exists(this), Gd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    tI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Vd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
};
const nI = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), C1 = Uint8Array.from({ length: 16 }, (e, t) => t), rI = C1.map((e) => (9 * e + 5) % 16);
let Tp = [C1], Np = [rI];
for (let e = 0; e < 4; e++)
  for (let t of [Tp, Np])
    t.push(t[e].map((n) => nI[n]));
const L1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), oI = Tp.map((e, t) => e.map((n) => L1[t][n])), sI = Np.map((e, t) => e.map((n) => L1[t][n])), iI = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), aI = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Al = (e, t) => e << t | e >>> 32 - t;
function ky(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const El = new Uint32Array(16);
let cI = class extends Lp {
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
    for (let S = 0; S < 16; S++, n += 4)
      El[S] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, m = l;
    for (let S = 0; S < 5; S++) {
      const k = 4 - S, x = iI[S], C = aI[S], j = Tp[S], O = Np[S], T = oI[S], K = sI[S];
      for (let F = 0; F < 16; F++) {
        const D = Al(r + ky(S, o, c, d) + El[j[F]] + x, T[F]) + l | 0;
        r = l, l = d, d = Al(c, 10) | 0, c = o, o = D;
      }
      for (let F = 0; F < 16; F++) {
        const D = Al(s + ky(k, i, u, h) + El[O[F]] + C, K[F]) + m | 0;
        s = m, m = h, h = Al(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + m | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    El.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
ta(() => new cI());
const lI = (e, t, n) => e & t ^ ~e & n, uI = (e, t, n) => e & t ^ e & n ^ t & n, dI = new Uint32Array([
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
]), Us = new Uint32Array(64);
let T1 = class extends Lp {
  constructor() {
    super(64, 32, 8, !1), this.A = Os[0] | 0, this.B = Os[1] | 0, this.C = Os[2] | 0, this.D = Os[3] | 0, this.E = Os[4] | 0, this.F = Os[5] | 0, this.G = Os[6] | 0, this.H = Os[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      Us[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = Us[l - 15], S = Us[l - 2], k = No(m, 7) ^ No(m, 18) ^ m >>> 3, x = No(S, 17) ^ No(S, 19) ^ S >>> 10;
      Us[l] = x + Us[l - 7] + k + Us[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = No(c, 6) ^ No(c, 11) ^ No(c, 25), S = h + m + lI(c, u, d) + dI[l] + Us[l] | 0, x = (No(r, 2) ^ No(r, 13) ^ No(r, 22)) + uI(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Us.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, fI = class extends T1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
ta(() => new T1());
ta(() => new fI());
const $l = BigInt(2 ** 32 - 1), mh = BigInt(32);
function N1(e, t = !1) {
  return t ? { h: Number(e & $l), l: Number(e >> mh & $l) } : { h: Number(e >> mh & $l) | 0, l: Number(e & $l) | 0 };
}
function hI(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = N1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const pI = (e, t) => BigInt(e >>> 0) << mh | BigInt(t >>> 0), gI = (e, t, n) => e >>> n, yI = (e, t, n) => e << 32 - n | t >>> n, mI = (e, t, n) => e >>> n | t << 32 - n, wI = (e, t, n) => e << 32 - n | t >>> n, bI = (e, t, n) => e << 64 - n | t >>> n - 32, SI = (e, t, n) => e >>> n - 32 | t << 64 - n, xI = (e, t) => t, kI = (e, t) => e, vI = (e, t, n) => e << n | t >>> 32 - n, AI = (e, t, n) => t << n | e >>> 32 - n, EI = (e, t, n) => t << n - 32 | e >>> 64 - n, $I = (e, t, n) => e << n - 32 | t >>> 64 - n;
function II(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const CI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), LI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, TI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), NI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, MI = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), BI = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ot = {
  fromBig: N1,
  split: hI,
  toBig: pI,
  shrSH: gI,
  shrSL: yI,
  rotrSH: mI,
  rotrSL: wI,
  rotrBH: bI,
  rotrBL: SI,
  rotr32H: xI,
  rotr32L: kI,
  rotlSH: vI,
  rotlSL: AI,
  rotlBH: EI,
  rotlBL: $I,
  add: II,
  add3L: CI,
  add3H: LI,
  add4L: TI,
  add4H: NI,
  add5H: BI,
  add5L: MI
}, [PI, _I] = Ot.split([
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
].map((e) => BigInt(e))), Hs = new Uint32Array(80), Ds = new Uint32Array(80);
let ad = class extends Lp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: m, Gh: S, Gl: k, Hh: x, Hl: C } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = m | 0, this.Gh = S | 0, this.Gl = k | 0, this.Hh = x | 0, this.Hl = C | 0;
  }
  process(t, n) {
    for (let T = 0; T < 16; T++, n += 4)
      Hs[T] = t.getUint32(n), Ds[T] = t.getUint32(n += 4);
    for (let T = 16; T < 80; T++) {
      const K = Hs[T - 15] | 0, F = Ds[T - 15] | 0, D = Ot.rotrSH(K, F, 1) ^ Ot.rotrSH(K, F, 8) ^ Ot.shrSH(K, F, 7), fe = Ot.rotrSL(K, F, 1) ^ Ot.rotrSL(K, F, 8) ^ Ot.shrSL(K, F, 7), re = Hs[T - 2] | 0, te = Ds[T - 2] | 0, w = Ot.rotrSH(re, te, 19) ^ Ot.rotrBH(re, te, 61) ^ Ot.shrSH(re, te, 6), E = Ot.rotrSL(re, te, 19) ^ Ot.rotrBL(re, te, 61) ^ Ot.shrSL(re, te, 6), R = Ot.add4L(fe, E, Ds[T - 7], Ds[T - 16]), H = Ot.add4H(R, D, w, Hs[T - 7], Hs[T - 16]);
      Hs[T] = H | 0, Ds[T] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: m, Fh: S, Fl: k, Gh: x, Gl: C, Hh: j, Hl: O } = this;
    for (let T = 0; T < 80; T++) {
      const K = Ot.rotrSH(l, m, 14) ^ Ot.rotrSH(l, m, 18) ^ Ot.rotrBH(l, m, 41), F = Ot.rotrSL(l, m, 14) ^ Ot.rotrSL(l, m, 18) ^ Ot.rotrBL(l, m, 41), D = l & S ^ ~l & x, fe = m & k ^ ~m & C, re = Ot.add5L(O, F, fe, _I[T], Ds[T]), te = Ot.add5H(re, j, K, D, PI[T], Hs[T]), w = re | 0, E = Ot.rotrSH(r, s, 28) ^ Ot.rotrBH(r, s, 34) ^ Ot.rotrBH(r, s, 39), R = Ot.rotrSL(r, s, 28) ^ Ot.rotrBL(r, s, 34) ^ Ot.rotrBL(r, s, 39), H = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, O = C | 0, x = S | 0, C = k | 0, S = l | 0, k = m | 0, { h: l, l: m } = Ot.add(d | 0, h | 0, te | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ot.add3L(w, R, W);
      r = Ot.add3H(Q, te, E, H), s = Q | 0;
    }
    ({ h: r, l: s } = Ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ot.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ot.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: m } = Ot.add(this.Eh | 0, this.El | 0, l | 0, m | 0), { h: S, l: k } = Ot.add(this.Fh | 0, this.Fl | 0, S | 0, k | 0), { h: x, l: C } = Ot.add(this.Gh | 0, this.Gl | 0, x | 0, C | 0), { h: j, l: O } = Ot.add(this.Hh | 0, this.Hl | 0, j | 0, O | 0), this.set(r, s, o, i, c, u, d, h, l, m, S, k, x, C, j, O);
  }
  roundClean() {
    Hs.fill(0), Ds.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, OI = class extends ad {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, UI = class extends ad {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, HI = class extends ad {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ta(() => new ad());
ta(() => new OI());
ta(() => new UI());
ta(() => new HI());
function DI(e, t, n) {
  const s = G4;
  if (t8(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: hh.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var er;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(er || (er = {}));
let FI = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, M1 = class extends FI {
  constructor(t) {
    super(t);
  }
};
function cd(e) {
  const t = [];
  return t.push(Oc(Ep(e.version, 1))), t.push(Oc(e.hash160)), ls(t);
}
function jI(e) {
  const t = [];
  return t.push(e.prefix), t.push(cd(e.address)), e.prefix === gh.Contract && t.push(Uc(e.contractName)), ls(t);
}
function Uc(e) {
  const t = [], n = Ip(e.content), r = n.byteLength;
  return t.push(Oc(Ep(r, e.lengthPrefixBytes))), t.push(n), ls(t);
}
function RI(e) {
  const t = [];
  return t.push(cd(e.address)), t.push(Uc(e.contractName)), t.push(Uc(e.assetName)), ls(t);
}
function B1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(jI(e.principal)), (e.conditionType === ki.Fungible || e.conditionType === ki.NonFungible) && t.push(RI(e.assetInfo)), e.conditionType === ki.NonFungible && t.push(si(e.assetName)), t.push(e.conditionCode), e.conditionType === ki.STX || e.conditionType === ki.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new M1("The post-condition amount may not be larger than 8 bytes");
    t.push(F4(e.amount, !1, 8));
  }
  return ls(t);
}
function Ro(e, t) {
  return ls([e, t]);
}
function zI(e) {
  return new Uint8Array([e.type]);
}
function XI(e) {
  return e.type === er.OptionalNone ? new Uint8Array([e.type]) : Ro(e.type, si(e.value));
}
function qI(e) {
  const t = new Uint8Array(4);
  return id(t, e.buffer.length, 0), Ro(e.type, Cp(t, e.buffer));
}
function GI(e) {
  const t = $p(j4(e.value, BigInt(V4)), E1);
  return Ro(e.type, t);
}
function VI(e) {
  const t = $p(e.value, E1);
  return Ro(e.type, t);
}
function YI(e) {
  return Ro(e.type, cd(e.address));
}
function KI(e) {
  return Ro(e.type, Cp(cd(e.address), Uc(e.contractName)));
}
function WI(e) {
  return Ro(e.type, si(e.value));
}
function JI(e) {
  const t = [], n = new Uint8Array(4);
  id(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = si(r);
    t.push(s);
  }
  return Ro(e.type, ls(t));
}
function ZI(e) {
  const t = [], n = new Uint8Array(4);
  id(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = DI(s);
    t.push(Uc(o));
    const i = si(e.data[s]);
    t.push(i);
  }
  return Ro(e.type, ls(t));
}
function P1(e, t) {
  const n = [], r = t == "ascii" ? X4(e.data) : Ip(e.data), s = new Uint8Array(4);
  return id(s, r.length, 0), n.push(s), n.push(r), Ro(e.type, ls(n));
}
function QI(e) {
  return P1(e, "ascii");
}
function e8(e) {
  return P1(e, "utf8");
}
function si(e) {
  switch (e.type) {
    case er.BoolTrue:
    case er.BoolFalse:
      return zI(e);
    case er.OptionalNone:
    case er.OptionalSome:
      return XI(e);
    case er.Buffer:
      return qI(e);
    case er.UInt:
      return VI(e);
    case er.Int:
      return GI(e);
    case er.PrincipalStandard:
      return YI(e);
    case er.PrincipalContract:
      return KI(e);
    case er.ResponseOk:
    case er.ResponseErr:
      return WI(e);
    case er.List:
      return JI(e);
    case er.Tuple:
      return ZI(e);
    case er.StringASCII:
      return QI(e);
    case er.StringUTF8:
      return e8(e);
    default:
      throw new M1("Unable to serialize. Invalid Clarity Value.");
  }
}
const t8 = (e, t) => e ? Ip(e).length > t : !1, n8 = "connect-ui";
let nu, _1, Hr = !1, wh = !1;
const cs = (e, t = "") => () => {
}, r8 = (e, t) => () => {
}, o8 = "{visibility:hidden}.hydrated{visibility:inherit}", vy = {}, s8 = "http://www.w3.org/2000/svg", i8 = "http://www.w3.org/1999/xhtml", a8 = (e) => e != null, Mp = (e) => (e = typeof e, e === "object" || e === "function");
function O1(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const Nt = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Mp(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? bh(null, r) : r), o = s);
  };
  if (c(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const u = bh(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, bh = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, c8 = {}, l8 = (e) => e && e.$tag$ === c8, u8 = (e, t) => e != null && !Mp(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, d8 = (e) => oc(e).$hostElement$, f8 = (e, t, n) => {
  const r = hr.ce(t, n);
  return e.dispatchEvent(r), r;
}, Ay = /* @__PURE__ */ new WeakMap(), h8 = (e, t, n) => {
  let r = Eu.get(e);
  B8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Eu.set(e, r);
}, p8 = (e, t, n, r) => {
  var s;
  let o = U1(t);
  const i = Eu.get(o);
  if (e = e.nodeType === 11 ? e : Uo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let c = Ay.get(e), u;
      if (c || Ay.set(e, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          u = Uo.createElement("style"), u.innerHTML = i;
          const d = (s = hr.$nonce$) !== null && s !== void 0 ? s : O1(Uo);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        c && c.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, g8 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = cs("attachStyles", t.$tagName$), o = p8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, U1 = (e, t) => "sc-" + e.$tagName$, Ey = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Iy(e, t), c = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = $y(n), h = $y(r);
      u.remove(...d.filter((l) => l && !h.includes(l))), u.add(...h.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Iy(ld, c) ? t = c.slice(2) : t = c[2] + t.slice(3), n && hr.rel(e, t, n, !1), r && hr.ael(e, t, r, !1);
    else {
      const u = Mp(r);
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
}, y8 = /\s/, $y = (e) => e ? e.split(y8) : [], H1 = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || vy, i = t.$attrs$ || vy;
  for (r in o)
    r in i || Ey(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    Ey(s, r, o[r], i[r], n, t.$flags$);
}, Bp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = Uo.createTextNode(s.$text$);
  else {
    if (Hr || (Hr = s.$tag$ === "svg"), i = s.$elm$ = Uo.createElementNS(Hr ? s8 : i8, s.$tag$), Hr && s.$tag$ === "foreignObject" && (Hr = !1), H1(null, s, Hr), a8(nu) && i["s-si"] !== nu && i.classList.add(i["s-si"] = nu), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = Bp(e, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? Hr = !1 : i.tagName === "foreignObject" && (Hr = !0);
  }
  return i;
}, D1 = (e, t, n, r, s, o) => {
  let i = e, c;
  for (i.shadowRoot && i.tagName === _1 && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = Bp(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, t)));
}, F1 = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, m8 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, c = t[0], u = t[i], d = r.length - 1, h = r[0], l = r[d], m;
  for (; s <= i && o <= d; )
    c == null ? c = t[++s] : u == null ? u = t[--i] : h == null ? h = r[++o] : l == null ? l = r[--d] : Il(c, h) ? (xc(c, h), c = t[++s], h = r[++o]) : Il(u, l) ? (xc(u, l), u = t[--i], l = r[--d]) : Il(c, l) ? (xc(c, l), e.insertBefore(c.$elm$, u.$elm$.nextSibling), c = t[++s], l = r[--d]) : Il(u, h) ? (xc(u, h), e.insertBefore(u.$elm$, c.$elm$), u = t[--i], h = r[++o]) : (m = Bp(t && t[o], n, o), h = r[++o], m && c.$elm$.parentNode.insertBefore(m, c.$elm$));
  s > i ? D1(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && F1(t, s, i);
}, Il = (e, t) => e.$tag$ === t.$tag$, xc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Hr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Hr, H1(e, t, Hr), r !== null && s !== null ? m8(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), D1(n, null, t, s, 0, s.length - 1)) : r !== null && F1(r, 0, r.length - 1), Hr && o === "svg" && (Hr = !1)) : e.$text$ !== i && (n.data = i);
}, w8 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || bh(null, null), s = l8(t) ? t : Nt(null, null, t);
  _1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, nu = n["s-sc"], xc(r, s);
}, j1 = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, Pp = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return j1(e, e.$ancestorComponent$), _8(() => b8(e, t));
}, b8 = (e, t) => {
  const n = cs("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), v8(s, () => S8(e, r, t));
}, S8 = async (e, t, n) => {
  const r = e.$hostElement$, s = cs("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && g8(e);
  const i = cs("render", e.$cmpMeta$.$tagName$);
  x8(e, t), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], u = () => k8(e);
    c.length === 0 ? u() : (Promise.all(c).then(u), e.$flags$ |= 4, c.length = 0);
  }
}, x8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, w8(e, t);
  } catch (r) {
    Hc(r, e.$hostElement$);
  }
  return null;
}, k8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = cs("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, z1(n), r(), e.$onReadyResolve$(n), s || R1()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Op(() => Pp(e, !1)), e.$flags$ &= -517;
}, R1 = (e) => {
  z1(Uo.documentElement), Op(() => f8(ld, "appload", { detail: { namespace: n8 } }));
}, v8 = (e, t) => e && e.then ? e.then(t) : t(), z1 = (e) => e.classList.add("hydrated"), A8 = (e, t) => oc(e).$instanceValues$.get(t), E8 = (e, t, n, r) => {
  const s = oc(e), o = s.$instanceValues$.get(t), i = s.$flags$, c = s.$lazyInstance$;
  n = u8(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), c && (i & 18) === 2 && Pp(s, !1));
}, X1 = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return A8(this, o);
        },
        set(c) {
          E8(this, o, c, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, u) {
        hr.jmp(() => {
          const d = o.get(i);
          if (this.hasOwnProperty(d))
            u = this[d], delete this[d];
          else if (s.hasOwnProperty(d) && typeof this[d] == "number" && this[d] == u)
            return;
          this[d] = u === null && typeof this[d] == "boolean" ? !1 : u;
        });
      }, e.observedAttributes = r.filter(
        ([i, c]) => c[0] & 15
        /* MEMBER_FLAGS.HasAttribute */
      ).map(([i, c]) => {
        const u = c[1] || i;
        return o.set(u, i), u;
      });
    }
  }
  return e;
}, $8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = M8(n), s.then) {
        const u = r8();
        s = await s, u();
      }
      s.isProxied || (X1(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = cs("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Hc(u);
      }
      t.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const u = U1(n);
      if (!Eu.has(u)) {
        const d = cs("registerStyles", n.$tagName$);
        h8(u, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => Pp(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, I8 = (e) => {
  if (!(hr.$flags$ & 1)) {
    const t = oc(e), n = t.$cmpMeta$, r = cs("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            j1(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), $8(e, t, n);
    }
    r();
  }
}, C8 = (e) => {
  hr.$flags$ & 1 || oc(e);
}, L8 = (e, t = {}) => {
  var n;
  const r = cs(), s = [], o = t.exclude || [], i = ld.customElements, c = Uo.head, u = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ Uo.createElement("style"), h = [];
  let l, m = !0;
  Object.assign(hr, t), hr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Uo.baseURI).href, e.map((S) => {
    S[1].map((k) => {
      const x = {
        $flags$: k[0],
        $tagName$: k[1],
        $members$: k[2],
        $listeners$: k[3]
      };
      x.$members$ = k[2];
      const C = x.$tagName$, j = class extends HTMLElement {
        // StencilLazyHost
        constructor(O) {
          super(O), O = this, N8(O, x), x.$flags$ & 1 && O.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), m ? h.push(this) : hr.jmp(() => I8(this));
        }
        disconnectedCallback() {
          hr.jmp(() => C8(this));
        }
        componentOnReady() {
          return oc(this).$onReadyPromise$;
        }
      };
      x.$lazyBundleId$ = S[0], !o.includes(C) && !i.get(C) && (s.push(C), i.define(C, X1(
        j,
        x,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + o8, d.setAttribute("data-styles", "");
    const S = (n = hr.$nonce$) !== null && n !== void 0 ? n : O1(Uo);
    S != null && d.setAttribute("nonce", S), c.insertBefore(d, u ? u.nextSibling : c.firstChild);
  }
  m = !1, h.length ? h.map((S) => S.connectedCallback()) : hr.jmp(() => l = setTimeout(R1, 30)), r();
}, _p = /* @__PURE__ */ new WeakMap(), oc = (e) => _p.get(e), T8 = (e, t) => _p.set(t.$lazyInstance$ = e, t), N8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], _p.set(e, n);
}, Iy = (e, t) => t in e, Hc = (e, t) => (0, console.error)(e, t), Yd = /* @__PURE__ */ new Map(), M8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = Yd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Yd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => GB).then(i, Hc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Yd.set(s, i), i[r]), Hc);
}, Eu = /* @__PURE__ */ new Map(), ld = typeof window < "u" ? window : {}, Uo = ld.document || { head: {} }, hr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, q1 = (e) => Promise.resolve(e), B8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), Cy = [], G1 = [], P8 = (e, t) => (n) => {
  e.push(n), wh || (wh = !0, hr.$flags$ & 4 ? Op(Sh) : hr.raf(Sh));
}, Ly = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Hc(n);
    }
  e.length = 0;
}, Sh = () => {
  Ly(Cy), Ly(G1), (wh = Cy.length > 0) && hr.raf(Sh);
}, Op = (e) => q1().then(e), _8 = /* @__PURE__ */ P8(G1), O8 = () => q1(), U8 = (e, t) => typeof window > "u" ? Promise.resolve() : O8().then(() => L8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var H8 = Object.defineProperty, D8 = Object.defineProperties, F8 = Object.getOwnPropertyDescriptors, $u = Object.getOwnPropertySymbols, V1 = Object.prototype.hasOwnProperty, Y1 = Object.prototype.propertyIsEnumerable, Ty = (e, t, n) => t in e ? H8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, vr = (e, t) => {
  for (var n in t || (t = {})) V1.call(t, n) && Ty(e, n, t[n]);
  if ($u) for (var n of $u(t)) Y1.call(t, n) && Ty(e, n, t[n]);
  return e;
}, Xr = (e, t) => D8(e, F8(t)), Up = (e, t) => {
  var n = {};
  for (var r in e) V1.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && $u) for (var r of $u(e)) t.indexOf(r) < 0 && Y1.call(e, r) && (n[r] = e[r]);
  return n;
};
function Hp() {
  return nd(as()) || window.StacksProvider || window.BlockstackProvider;
}
function ud(e) {
  return e ? typeof e == "string" ? ji.fromName(e) : "version" in e ? e : "url" in e ? new Vf({ url: e.url }) : e.transactionVersion === zi.Mainnet ? new Vf({ url: e.client.baseUrl }) : new Yf({ url: e.client.baseUrl }) : new Yf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var j8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(j8 || {}), R8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(R8 || {}), Dp = (e) => {
  let t = e;
  if (!t) {
    let n = new Lw(["store_write"], document.location.href);
    t = new Gf({ appConfig: n });
  }
  return t;
};
function Fp(e) {
  try {
    return Dp(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var jp = (e) => {
  let t = Dp(e).loadUserData().appPrivateKey, n = ar.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function z8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Ri.Mainnet]: "mainnet", [Ri.Testnet]: "testnet" }, c = ud(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function X8(e) {
  let t = ud(e.network), n = Dp(e.userSession), r = Xr(vr({}, e), { network: t, userSession: n });
  return vr({ stxAddress: z8(r) }, r);
}
async function K1(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(v1) : n = n.map((r) => lt(B1(r)))), new ar.TokenSigner("ES256k", t).signAsync(Xr(vr({}, e), { postConditions: n }));
}
function W1(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(v1) : t = t.map((n) => lt(B1(n)))), ar.createUnsecuredToken(Xr(vr({}, e), { postConditions: t }));
}
var q8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: c } = i, u = Qt(c.replace(/^0x/, "")), d = U4(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, Xr(vr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, Xr(vr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, G8 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Up(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? ch(u) : lt(si(u)));
  if (Fp(s)) {
    let { privateKey: u, publicKey: d } = jp(s), h = Xr(vr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (h.appDetails = r), K1(h, u);
  }
  let c = Xr(vr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), W1(c);
}, V8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Up(t, ["amount", "appDetails", "userSession"]);
  if (Fp(s)) {
    let { privateKey: c, publicKey: u } = jp(s), d = Xr(vr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), K1(d, c);
  }
  let i = Xr(vr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), W1(i);
};
async function J1(e, t, n) {
  let r = await t(Xr(vr(vr({}, X8(e)), e), { network: ud(e.network) }));
  return q8({ token: r, options: e }, n);
}
function Y8(e, t = Hp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return J1(e, G8, t);
}
function K8(e, t = Hp()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return J1(e, V8, t);
}
function Z1(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? Xr(vr({}, e), { message: ch(t), domain: ch(n) }) : Xr(vr({}, e), { message: lt(si(t)), domain: lt(si(n)) });
}
async function W8(e, t) {
  return new ar.TokenSigner("ES256k", t).signAsync(Z1(e));
}
async function J8(e) {
  let t = e, { userSession: n } = t, r = Up(t, ["userSession"]);
  if (Fp(n)) {
    let { privateKey: s, publicKey: o } = jp(n), i = Xr(vr({}, r), { publicKey: o });
    return W8(i, s);
  }
  return ar.createUnsecuredToken(Z1(e));
}
var Z8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(Z8 || {}), Q1 = "asigna-stx", Ny = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === Q1 && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(e6(e, t), "*");
}), Q8 = { authenticationRequest: async (e) => Ny(e, "authenticationRequest"), transactionRequest: async (e) => Ny(e, "transactionRequest") }, e6 = (e, t) => ({ source: Q1, [t]: e }), t6 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = Q8);
};
t6();
var n6 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function eS(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = as(), i = Hp();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    U8();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : n6, u = KE(c), d = document.createElement("connect-modal");
    d.defaultProviders = c, d.installedProviders = u, d.persistSelection = t;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      d.remove(), document.body.style.overflow = h;
    };
    d.callback = (S) => {
      l(), e(n, S);
    }, d.cancelCallback = () => {
      var S;
      l(), (S = n.onCancel) == null || S.call(n);
    }, document.body.appendChild(d);
    let m = (S) => {
      S.key === "Escape" && (document.removeEventListener("keydown", m), d.remove());
    };
    document.addEventListener("keydown", m);
  };
}
var Cl = eS(K8), My = eS(Y8);
function ii(e, t, n) {
  return Rp(gr(e, t), n);
}
function gr(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = gn(r);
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
      const r = s6(BigInt(`0x${Rt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Rt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function By(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Jc(e, t = 8) {
  return (typeof e == "bigint" ? e : gr(e, !1)).toString(16).padStart(t * 2, "0");
}
function dd(e) {
  return parseInt(e, 16);
}
function Rp(e, t = 16) {
  const n = Jc(e, t);
  return gn(n);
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
function Rt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += i6[n];
  return t;
}
function gn(e) {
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
function sc(e) {
  return new TextEncoder().encode(e);
}
function zp(e) {
  return new TextDecoder().decode(e);
}
function tS(e) {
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
function Py(e) {
  if (e.some(c6))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Zc(...e) {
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
function Dn(e) {
  return Zc(...e.map((t) => typeof t == "number" ? Py([t]) : t instanceof Array ? Py(t) : t));
}
var _y;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(_y || (_y = {}));
var Oy;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Oy || (Oy = {}));
var Uy;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Uy || (Uy = {}));
const nS = 33, Kd = 32;
function l6(e) {
  if (e.length < Kd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Kd * 2), r = e.slice(2 + Kd * 2);
  return {
    recoveryId: dd(t),
    r: n,
    s: r
  };
}
function u6(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function d6(e) {
  const t = typeof e == "string" ? gn(e) : e;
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
function qi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var xh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(xh || (xh = {}));
const m6 = xh.Mainnet, w6 = 128, b6 = 128, rS = 16, Bi = 32, kh = 80, fd = 65, S6 = 32, x6 = 64, Iu = 34;
var st;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(st || (st = {}));
var Ft;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(Ft || (Ft = {}));
var vh;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(vh || (vh = {}));
var Lr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Lr || (Lr = {}));
const ru = ["onChainOnly", "offChainOnly", "any"], Hy = {
  [ru[0]]: Lr.OnChainOnly,
  [ru[1]]: Lr.OffChainOnly,
  [ru[2]]: Lr.Any,
  [Lr.OnChainOnly]: Lr.OnChainOnly,
  [Lr.OffChainOnly]: Lr.OffChainOnly,
  [Lr.Any]: Lr.Any
};
function k6(e) {
  if (e in Hy)
    return Hy[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${ru.join(", ")}`);
}
var Ho;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ho || (Ho = {}));
Ho.Mainnet;
var ai;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(ai || (ai = {}));
var mr;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(mr || (mr = {}));
var Pn;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Pn || (Pn = {}));
var Wt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Wt || (Wt = {}));
var Ks;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Ks || (Ks = {}));
var xn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(xn || (xn = {}));
var Ya;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Ya || (Ya = {}));
var Ah;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Ah || (Ah = {}));
var Gi;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Gi || (Gi = {}));
var Dy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Dy || (Dy = {}));
var Fy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Fy || (Fy = {}));
function Eh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function v6(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function oS(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function A6(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Eh(e.outputLen), Eh(e.blockLen);
}
function E6(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function $6(e, t) {
  oS(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Ci = {
  number: Eh,
  bool: v6,
  bytes: oS,
  hash: A6,
  exists: E6,
  output: $6
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Wd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Mo = (e, t) => e << 32 - t | e >>> t, I6 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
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
class sS {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
}
function na(e) {
  const t = (r) => e().update(Xp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function L6(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
class qp extends sS {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Wd(this.buffer);
  }
  update(t) {
    Ci.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = Xp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Wd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ci.exists(this), Ci.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    L6(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Wd(t), u = this.outputLen;
    if (u % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const d = u / 4, h = this.get();
    if (d > h.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let l = 0; l < d; l++)
      c.setUint32(4 * l, h[l], o);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: s, finished: o, destroyed: i, pos: c } = this;
    return t.length = s, t.pos = c, t.finished = o, t.destroyed = i, s % n && t.buffer.set(r), t;
  }
}
const T6 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), iS = Uint8Array.from({ length: 16 }, (e, t) => t), N6 = iS.map((e) => (9 * e + 5) % 16);
let Gp = [iS], Vp = [N6];
for (let e = 0; e < 4; e++)
  for (let t of [Gp, Vp])
    t.push(t[e].map((n) => T6[n]));
const aS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), M6 = Gp.map((e, t) => e.map((n) => aS[t][n])), B6 = Vp.map((e, t) => e.map((n) => aS[t][n])), P6 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), _6 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Ll = (e, t) => e << t | e >>> 32 - t;
function jy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Tl = new Uint32Array(16);
class O6 extends qp {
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
    for (let S = 0; S < 16; S++, n += 4)
      Tl[S] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, m = l;
    for (let S = 0; S < 5; S++) {
      const k = 4 - S, x = P6[S], C = _6[S], j = Gp[S], O = Vp[S], T = M6[S], K = B6[S];
      for (let F = 0; F < 16; F++) {
        const D = Ll(r + jy(S, o, c, d) + Tl[j[F]] + x, T[F]) + l | 0;
        r = l, l = d, d = Ll(c, 10) | 0, c = o, o = D;
      }
      for (let F = 0; F < 16; F++) {
        const D = Ll(s + jy(k, i, u, h) + Tl[O[F]] + C, K[F]) + m | 0;
        s = m, m = h, h = Ll(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + m | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Tl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const U6 = na(() => new O6()), H6 = (e, t, n) => e & t ^ ~e & n, D6 = (e, t, n) => e & t ^ e & n ^ t & n, F6 = new Uint32Array([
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
]), Fs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), js = new Uint32Array(64);
class cS extends qp {
  constructor() {
    super(64, 32, 8, !1), this.A = Fs[0] | 0, this.B = Fs[1] | 0, this.C = Fs[2] | 0, this.D = Fs[3] | 0, this.E = Fs[4] | 0, this.F = Fs[5] | 0, this.G = Fs[6] | 0, this.H = Fs[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: s, E: o, F: i, G: c, H: u } = this;
    return [t, n, r, s, o, i, c, u];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = s | 0, this.E = o | 0, this.F = i | 0, this.G = c | 0, this.H = u | 0;
  }
  process(t, n) {
    for (let l = 0; l < 16; l++, n += 4)
      js[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const m = js[l - 15], S = js[l - 2], k = Mo(m, 7) ^ Mo(m, 18) ^ m >>> 3, x = Mo(S, 17) ^ Mo(S, 19) ^ S >>> 10;
      js[l] = x + js[l - 7] + k + js[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const m = Mo(c, 6) ^ Mo(c, 11) ^ Mo(c, 25), S = h + m + H6(c, u, d) + F6[l] + js[l] | 0, x = (Mo(r, 2) ^ Mo(r, 13) ^ Mo(r, 22)) + D6(r, s, o) | 0;
      h = d, d = u, u = c, c = i + S | 0, i = o, o = s, s = r, r = S + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    js.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}
class j6 extends cS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const hd = na(() => new cS());
na(() => new j6());
const Nl = BigInt(2 ** 32 - 1), $h = BigInt(32);
function lS(e, t = !1) {
  return t ? { h: Number(e & Nl), l: Number(e >> $h & Nl) } : { h: Number(e >> $h & Nl) | 0, l: Number(e & Nl) | 0 };
}
function R6(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = lS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const z6 = (e, t) => BigInt(e >>> 0) << $h | BigInt(t >>> 0), X6 = (e, t, n) => e >>> n, q6 = (e, t, n) => e << 32 - n | t >>> n, G6 = (e, t, n) => e >>> n | t << 32 - n, V6 = (e, t, n) => e << 32 - n | t >>> n, Y6 = (e, t, n) => e << 64 - n | t >>> n - 32, K6 = (e, t, n) => e >>> n - 32 | t << 64 - n, W6 = (e, t) => t, J6 = (e, t) => e, Z6 = (e, t, n) => e << n | t >>> 32 - n, Q6 = (e, t, n) => t << n | e >>> 32 - n, e5 = (e, t, n) => t << n - 32 | e >>> 64 - n, t5 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function n5(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const r5 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), o5 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, s5 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), i5 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, a5 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), c5 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ut = {
  fromBig: lS,
  split: R6,
  toBig: z6,
  shrSH: X6,
  shrSL: q6,
  rotrSH: G6,
  rotrSL: V6,
  rotrBH: Y6,
  rotrBL: K6,
  rotr32H: W6,
  rotr32L: J6,
  rotlSH: Z6,
  rotlSL: Q6,
  rotlBH: e5,
  rotlBL: t5,
  add: n5,
  add3L: r5,
  add3H: o5,
  add4L: s5,
  add4H: i5,
  add5H: c5,
  add5L: a5
}, [l5, u5] = Ut.split([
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
].map((e) => BigInt(e))), Rs = new Uint32Array(80), zs = new Uint32Array(80);
class pd extends qp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: m, Gh: S, Gl: k, Hh: x, Hl: C } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, m, S, k, x, C) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = m | 0, this.Gh = S | 0, this.Gl = k | 0, this.Hh = x | 0, this.Hl = C | 0;
  }
  process(t, n) {
    for (let T = 0; T < 16; T++, n += 4)
      Rs[T] = t.getUint32(n), zs[T] = t.getUint32(n += 4);
    for (let T = 16; T < 80; T++) {
      const K = Rs[T - 15] | 0, F = zs[T - 15] | 0, D = Ut.rotrSH(K, F, 1) ^ Ut.rotrSH(K, F, 8) ^ Ut.shrSH(K, F, 7), fe = Ut.rotrSL(K, F, 1) ^ Ut.rotrSL(K, F, 8) ^ Ut.shrSL(K, F, 7), re = Rs[T - 2] | 0, te = zs[T - 2] | 0, w = Ut.rotrSH(re, te, 19) ^ Ut.rotrBH(re, te, 61) ^ Ut.shrSH(re, te, 6), E = Ut.rotrSL(re, te, 19) ^ Ut.rotrBL(re, te, 61) ^ Ut.shrSL(re, te, 6), R = Ut.add4L(fe, E, zs[T - 7], zs[T - 16]), H = Ut.add4H(R, D, w, Rs[T - 7], Rs[T - 16]);
      Rs[T] = H | 0, zs[T] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: m, Fh: S, Fl: k, Gh: x, Gl: C, Hh: j, Hl: O } = this;
    for (let T = 0; T < 80; T++) {
      const K = Ut.rotrSH(l, m, 14) ^ Ut.rotrSH(l, m, 18) ^ Ut.rotrBH(l, m, 41), F = Ut.rotrSL(l, m, 14) ^ Ut.rotrSL(l, m, 18) ^ Ut.rotrBL(l, m, 41), D = l & S ^ ~l & x, fe = m & k ^ ~m & C, re = Ut.add5L(O, F, fe, u5[T], zs[T]), te = Ut.add5H(re, j, K, D, l5[T], Rs[T]), w = re | 0, E = Ut.rotrSH(r, s, 28) ^ Ut.rotrBH(r, s, 34) ^ Ut.rotrBH(r, s, 39), R = Ut.rotrSL(r, s, 28) ^ Ut.rotrBL(r, s, 34) ^ Ut.rotrBL(r, s, 39), H = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, O = C | 0, x = S | 0, C = k | 0, S = l | 0, k = m | 0, { h: l, l: m } = Ut.add(d | 0, h | 0, te | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ut.add3L(w, R, W);
      r = Ut.add3H(Q, te, E, H), s = Q | 0;
    }
    ({ h: r, l: s } = Ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ut.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ut.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: m } = Ut.add(this.Eh | 0, this.El | 0, l | 0, m | 0), { h: S, l: k } = Ut.add(this.Fh | 0, this.Fl | 0, S | 0, k | 0), { h: x, l: C } = Ut.add(this.Gh | 0, this.Gl | 0, x | 0, C | 0), { h: j, l: O } = Ut.add(this.Hh | 0, this.Hl | 0, j | 0, O | 0), this.set(r, s, o, i, c, u, d, h, l, m, S, k, x, C, j, O);
  }
  roundClean() {
    Rs.fill(0), zs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class d5 extends pd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class f5 extends pd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class h5 extends pd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
na(() => new pd());
na(() => new d5());
const p5 = na(() => new f5());
na(() => new h5());
function Yp(e) {
  if (gn(e).byteLength != fd)
    throw Error("Invalid signature");
  return {
    type: st.MessageSignature,
    data: e
  };
}
function g5(e, t) {
  switch (e) {
    case Wt.SerializeP2PKH:
      switch (t) {
        case Ho.Mainnet:
          return Ks.MainnetSingleSig;
        case Ho.Testnet:
          return Ks.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Wt.SerializeP2SH:
    case Wt.SerializeP2SHNonSequential:
    case Wt.SerializeP2WPKH:
    case Wt.SerializeP2WSH:
    case Wt.SerializeP2WSHNonSequential:
      switch (t) {
        case Ho.Mainnet:
          return Ks.MainnetMultiSig;
        case Ho.Testnet:
          return Ks.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function Ta(e, t) {
  return { type: st.Address, version: e, hash160: t };
}
function Ws(e) {
  return Qi.c32address(e.version, e.hash160);
}
function ci(e, t, n) {
  const r = t || 1, s = n || w6;
  if (CS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: st.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function Qc(e) {
  const t = Qi.c32addressDecode(e);
  return {
    type: st.Address,
    version: t[0],
    hash160: t[1]
  };
}
function y5(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return m5(t, n);
  } else
    return uS(e);
}
function m5(e, t) {
  const n = Qc(e), r = ci(t);
  return {
    type: st.Principal,
    prefix: Gi.Contract,
    address: n,
    contractName: r
  };
}
function uS(e) {
  const t = Qc(e);
  return {
    type: st.Principal,
    prefix: Gi.Standard,
    address: t
  };
}
var Te;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Te || (Te = {}));
function w5(e) {
  if (e.type === Te.PrincipalStandard)
    return Ws(e.address);
  if (e.type === Te.PrincipalContract)
    return `${Ws(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function dS(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return S5(t, n);
  } else
    return Kp(e);
}
function Kp(e) {
  const t = Qc(e);
  return { type: Te.PrincipalStandard, address: t };
}
function b5(e) {
  return { type: Te.PrincipalStandard, address: e };
}
function S5(e, t) {
  const n = Qc(e), r = ci(t);
  return fS(n, r);
}
function fS(e, t) {
  if (sc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: Te.PrincipalContract, address: e, contractName: t };
}
function Jd(e, t = !1) {
  switch (e.type) {
    case Te.BoolTrue:
      return !0;
    case Te.BoolFalse:
      return !1;
    case Te.Int:
    case Te.UInt:
      return t ? e.value.toString() : e.value;
    case Te.Buffer:
      return `0x${Rt(e.buffer)}`;
    case Te.OptionalNone:
      return null;
    case Te.OptionalSome:
      return wr(e.value);
    case Te.ResponseErr:
      return wr(e.value);
    case Te.ResponseOk:
      return wr(e.value);
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return w5(e);
    case Te.List:
      return e.list.map((r) => wr(r));
    case Te.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = wr(e.data[r]);
      }), n;
    case Te.StringASCII:
      return e.data;
    case Te.StringUTF8:
      return e.data;
  }
}
function wr(e) {
  switch (e.type) {
    case Te.ResponseErr:
      return { type: Vs(e), value: Jd(e, !0), success: !1 };
    case Te.ResponseOk:
      return { type: Vs(e), value: Jd(e, !0), success: !0 };
    default:
      return { type: Vs(e), value: Jd(e, !0) };
  }
}
function Vs(e) {
  switch (e.type) {
    case Te.BoolTrue:
    case Te.BoolFalse:
      return "bool";
    case Te.Int:
      return "int";
    case Te.UInt:
      return "uint";
    case Te.Buffer:
      return `(buff ${e.buffer.length})`;
    case Te.OptionalNone:
      return "(optional none)";
    case Te.OptionalSome:
      return `(optional ${Vs(e.value)})`;
    case Te.ResponseErr:
      return `(response UnknownType ${Vs(e.value)})`;
    case Te.ResponseOk:
      return `(response ${Vs(e.value)} UnknownType)`;
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return "principal";
    case Te.List:
      return `(list ${e.list.length} ${e.list.length ? Vs(e.list[0]) : "UnknownType"})`;
    case Te.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${Vs(e.data[t])})`).join(" ")})`;
    case Te.StringASCII:
      return `(string-ascii ${tS(e.data).length})`;
    case Te.StringUTF8:
      return `(string-utf8 ${sc(e.data).length})`;
  }
}
const hS = () => ({ type: Te.BoolTrue }), pS = () => ({ type: Te.BoolFalse }), x5 = (e) => e ? hS() : pS(), Ry = BigInt("0xffffffffffffffffffffffffffffffff"), k5 = BigInt(0), zy = BigInt("0x7fffffffffffffffffffffffffffffff"), Xy = BigInt("-170141183460469231731687303715884105728"), v5 = (e) => {
  const t = gr(e, !0);
  if (t > zy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${zy}`);
  if (t < Xy)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Xy}`);
  return { type: Te.Int, value: t };
}, On = (e) => {
  const t = gr(e, !1);
  if (t < k5)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Ry)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Ry}`);
  return { type: Te.UInt, value: t };
}, gd = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Te.Buffer, buffer: e };
};
function gS() {
  return { type: Te.OptionalNone };
}
function yS(e) {
  return { type: Te.OptionalSome, value: e };
}
function A5(e) {
  return { type: Te.ResponseErr, value: e };
}
function E5(e) {
  return { type: Te.ResponseOk, value: e };
}
function Wp(e) {
  return { type: Te.List, list: e };
}
function cr(e) {
  for (const t in e)
    if (!hC(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Te.Tuple, data: e };
}
const zt = (e) => ({ type: Te.StringASCII, data: e }), $5 = (e) => ({ type: Te.StringUTF8, data: e });
class mS extends sS {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Ci.hash(t);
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
    return Ci.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Ci.exists(this), Ci.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
  }
  digest() {
    const t = new Uint8Array(this.oHash.outputLen);
    return this.digestInto(t), t;
  }
  _cloneInto(t) {
    t || (t = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash: n, iHash: r, finished: s, destroyed: o, blockLen: i, outputLen: c } = this;
    return t = t, t.finished = s, t.destroyed = o, t.blockLen = i, t.outputLen = c, t.oHash = n._cloneInto(t.oHash), t.iHash = r._cloneInto(t.iHash), t;
  }
  destroy() {
    this.destroyed = !0, this.oHash.destroy(), this.iHash.destroy();
  }
}
const wS = (e, t, n) => new mS(e, t).update(n).digest();
wS.create = (e, t) => new mS(e, t);
_n.hmacSha256Sync = (e, ...t) => {
  const n = wS.create(hd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function I5(e, t = Ho.Mainnet) {
  e = typeof e == "string" ? e : Rt(e);
  const n = g5(Wt.SerializeP2PKH, t), r = Ta(n, LS(gn(e)));
  return Ws(r);
}
function Ka(e) {
  return {
    type: st.PublicKey,
    data: gn(e)
  };
}
function bS(e, t, n = xn.Compressed) {
  const r = l6(t.data), s = new Rr(By(r.r), By(r.s)), o = jt.fromSignature(e, s, r.recoveryId), i = n === xn.Compressed;
  return o.toHex(i);
}
function C5(e, t, n = xn.Compressed) {
  return bS(e, { ...t, data: u6(t.data) }, n);
}
function L5(e) {
  return { type: st.PublicKey, data: e };
}
function ic(e) {
  return !Rt(e.data).startsWith("04");
}
function Cu(e) {
  return e.data.slice();
}
function T5(e) {
  const t = B5(e), n = Gc(t.data.slice(0, 32), t.compressed);
  return Ka(Rt(n));
}
function N5(e) {
  const t = typeof e == "string" ? e : Rt(e), n = jt.fromHex(t).toHex(!0);
  return Ka(n);
}
function M5(e) {
  const t = typeof e == "string" ? e : Rt(e), n = jt.fromHex(t).toHex(!1);
  return Ka(n);
}
function Ih(e) {
  const t = e.readUInt8(), n = t === 4 ? x6 : S6;
  return L5(Dn([t, e.readBytes(n)]));
}
function B5(e) {
  const t = d6(e), n = t.length == nS;
  return { data: t, compressed: n };
}
function P5(e, t) {
  const [n, r] = Xu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = Jc(r, 1) + Rr.fromHex(n).toCompactHex();
  return Yp(o);
}
function _5(e) {
  return T5(e.data);
}
function O5(e, t, n) {
  return typeof e == "string" && (e = dS(e)), typeof n == "string" && (n = Vy(n)), {
    type: st.Payload,
    payloadType: Ft.TokenTransfer,
    recipient: e,
    amount: gr(t, !1),
    memo: n ?? Vy("")
  };
}
function U5(e, t, n, r) {
  return typeof e == "string" && (e = Qc(e)), typeof t == "string" && (t = ci(t)), typeof n == "string" && (n = ci(n)), {
    type: st.Payload,
    payloadType: Ft.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function qy(e, t, n) {
  return typeof e == "string" && (e = ci(e)), typeof t == "string" && (t = G5(t)), typeof n == "number" ? {
    type: st.Payload,
    payloadType: Ft.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: st.Payload,
    payloadType: Ft.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function H5() {
  return { type: st.Payload, payloadType: Ft.PoisonMicroblock };
}
function Gy(e, t) {
  if (e.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
  return t != null ? {
    type: st.Payload,
    payloadType: Ft.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: st.Payload,
    payloadType: Ft.Coinbase,
    coinbaseBytes: e
  };
}
function D5(e, t, n) {
  if (e.byteLength != Bi)
    throw Error(`Coinbase buffer size must be ${Bi} bytes`);
  if (n.byteLength != kh)
    throw Error(`VRF proof buffer size must be ${kh} bytes`);
  return {
    type: st.Payload,
    payloadType: Ft.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Te.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Ch;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Ch || (Ch = {}));
function F5(e, t, n, r, s, o, i) {
  return {
    type: st.Payload,
    payloadType: Ft.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function SS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case Ft.TokenTransfer:
      t.push(En(e.recipient)), t.push(ii(e.amount, !1, 8)), t.push(ts(e.memo));
      break;
    case Ft.ContractCall:
      t.push(ts(e.contractAddress)), t.push(ts(e.contractName)), t.push(ts(e.functionName));
      const n = new Uint8Array(4);
      qi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(En(r));
      });
      break;
    case Ft.SmartContract:
      t.push(ts(e.contractName)), t.push(ts(e.codeBody));
      break;
    case Ft.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ts(e.contractName)), t.push(ts(e.codeBody));
      break;
    case Ft.PoisonMicroblock:
      break;
    case Ft.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case Ft.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(En(e.recipient));
      break;
    case Ft.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(En(e.recipient ? yS(e.recipient) : gS())), t.push(e.vrfProof);
      break;
    case Ft.TenureChange:
      t.push(gn(e.tenureHash)), t.push(gn(e.previousTenureHash)), t.push(gn(e.burnViewHash)), t.push(gn(e.previousTenureEnd)), t.push(qi(new Uint8Array(4), e.previousTenureBlocks)), t.push(g6(new Uint8Array(1), e.cause)), t.push(gn(e.publicKeyHash));
      break;
  }
  return Dn(t);
}
function j5(e) {
  switch (e.readUInt8Enum(Ft, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case Ft.TokenTransfer:
      const n = eo(e), r = gr(e.readBytes(8), !1), s = kS(e);
      return O5(n, r, s);
    case Ft.ContractCall:
      const o = Wa(e), i = Qr(e), c = Qr(e), u = [], d = e.readUInt32BE();
      for (let T = 0; T < d; T++) {
        const K = eo(e);
        u.push(K);
      }
      return U5(o, i, c, u);
    case Ft.SmartContract:
      const h = Qr(e), l = Qr(e, 4, 1e5);
      return qy(h, l);
    case Ft.VersionedSmartContract: {
      const T = e.readUInt8Enum(vh, (D) => {
        throw new Error(`Cannot recognize ClarityVersion: ${D}`);
      }), K = Qr(e), F = Qr(e, 4, 1e5);
      return qy(K, F, T);
    }
    case Ft.PoisonMicroblock:
      return H5();
    case Ft.Coinbase: {
      const T = e.readBytes(Bi);
      return Gy(T);
    }
    case Ft.CoinbaseToAltRecipient: {
      const T = e.readBytes(Bi), K = eo(e);
      return Gy(T, K);
    }
    case Ft.NakamotoCoinbase: {
      const T = e.readBytes(Bi), K = eo(e), F = e.readBytes(kh);
      return D5(T, K, F);
    }
    case Ft.TenureChange:
      const m = Rt(e.readBytes(20)), S = Rt(e.readBytes(20)), k = Rt(e.readBytes(20)), x = Rt(e.readBytes(32)), C = e.readUInt32BE(), j = e.readUInt8Enum(Ch, (T) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${T}`);
      }), O = Rt(e.readBytes(20));
      return F5(m, S, k, x, C, j, O);
  }
}
class yd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class vi extends yd {
  constructor(t) {
    super(t);
  }
}
class jr extends yd {
  constructor(t) {
    super(t);
  }
}
class Lu extends yd {
  constructor(t) {
    super(t);
  }
}
class Li extends yd {
  constructor(t) {
    super(t);
  }
}
var wo;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(wo || (wo = {}));
function Lh(e) {
  return Yp(Rt(e.readBytes(fd)));
}
function Na(e, t) {
  return {
    pubKeyEncoding: e,
    type: st.TransactionAuthField,
    contents: t
  };
}
function R5(e) {
  const t = e.readUInt8Enum(wo, (n) => {
    throw new jr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case wo.PublicKeyCompressed:
      return Na(xn.Compressed, Ih(e));
    case wo.PublicKeyUncompressed:
      return Na(xn.Uncompressed, M5(Ih(e).data));
    case wo.SignatureCompressed:
      return Na(xn.Compressed, Lh(e));
    case wo.SignatureUncompressed:
      return Na(xn.Uncompressed, Lh(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Jp(e) {
  return gn(e.data);
}
function z5(e) {
  const t = [];
  switch (e.contents.type) {
    case st.PublicKey:
      t.push(e.pubKeyEncoding === xn.Compressed ? wo.PublicKeyCompressed : wo.PublicKeyUncompressed), t.push(Cu(N5(e.contents.data)));
      break;
    case st.MessageSignature:
      t.push(e.pubKeyEncoding === xn.Compressed ? wo.SignatureCompressed : wo.SignatureUncompressed), t.push(Jp(e.contents));
      break;
  }
  return Dn(t);
}
function ts(e) {
  switch (e.type) {
    case st.Address:
      return el(e);
    case st.Principal:
      return xS(e);
    case st.LengthPrefixedString:
      return Ja(e);
    case st.MemoString:
      return V5(e);
    case st.AssetInfo:
      return vS(e);
    case st.PostCondition:
      return ES(e);
    case st.PublicKey:
      return Cu(e);
    case st.LengthPrefixedList:
      return eg(e);
    case st.Payload:
      return SS(e);
    case st.TransactionAuthField:
      return z5(e);
    case st.MessageSignature:
      return Jp(e);
  }
}
function X5() {
  return {
    type: st.Address,
    version: Ks.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Zp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Wt.SerializeP2PKH || t === Wt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Wt.SerializeP2WPKH || t === Wt.SerializeP2WSH || t === Wt.SerializeP2WSHNonSequential) && !r.every(ic))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Wt.SerializeP2PKH:
      return Ta(e, LS(r[0].data));
    case Wt.SerializeP2WPKH:
      return Ta(e, uC(r[0].data));
    case Wt.SerializeP2SH:
    case Wt.SerializeP2SHNonSequential:
      return Ta(e, dC(n, r.map(Cu)));
    case Wt.SerializeP2WSH:
    case Wt.SerializeP2WSHNonSequential:
      return Ta(e, fC(n, r.map(Cu)));
  }
}
function el(e) {
  const t = [];
  return t.push(gn(Jc(e.version, 1))), t.push(gn(e.hash160)), Dn(t);
}
function Wa(e) {
  const t = dd(Rt(e.readBytes(1))), n = Rt(e.readBytes(20));
  return { type: st.Address, version: t, hash160: n };
}
function xS(e) {
  const t = [];
  return t.push(e.prefix), t.push(el(e.address)), e.prefix === Gi.Contract && t.push(Ja(e.contractName)), Dn(t);
}
function q5(e) {
  const t = e.readUInt8Enum(Gi, (s) => {
    throw new jr(`Unexpected Principal payload type: ${s}`);
  }), n = Wa(e);
  if (t === Gi.Standard)
    return { type: st.Principal, prefix: t, address: n };
  const r = Qr(e);
  return {
    type: st.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function Ja(e) {
  const t = [], n = sc(e.content), r = n.byteLength;
  return t.push(gn(Jc(r, e.lengthPrefixBytes))), t.push(n), Dn(t);
}
function Qr(e, t, n) {
  t = t || 1;
  const r = dd(Rt(e.readBytes(t))), s = zp(e.readBytes(r));
  return ci(s, t, n ?? 128);
}
function G5(e) {
  return ci(e, 4, 1e5);
}
function Vy(e) {
  if (e && CS(e, Iu))
    throw new Error(`Memo exceeds maximum length of ${Iu} bytes`);
  return { type: st.MemoString, content: e };
}
function V5(e) {
  const t = [], n = sc(e.content), r = lC(Rt(n), Iu * 2);
  return t.push(gn(r)), Dn(t);
}
function kS(e) {
  let t = zp(e.readBytes(Iu));
  return t = t.replace(/\u0000*$/, ""), { type: st.MemoString, content: t };
}
function vS(e) {
  const t = [];
  return t.push(el(e.address)), t.push(Ja(e.contractName)), t.push(Ja(e.assetName)), Dn(t);
}
function Th(e) {
  return {
    type: st.AssetInfo,
    address: Wa(e),
    contractName: Qr(e),
    assetName: Qr(e)
  };
}
function Qp(e, t) {
  return {
    type: st.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function eg(e) {
  const t = e.values, n = [];
  n.push(gn(Jc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ts(r));
  return Dn(n);
}
function AS(e, t, n) {
  const r = dd(Rt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case st.Address:
        s.push(Wa(e));
        break;
      case st.LengthPrefixedString:
        s.push(Qr(e));
        break;
      case st.MemoString:
        s.push(kS(e));
        break;
      case st.AssetInfo:
        s.push(Th(e));
        break;
      case st.PostCondition:
        s.push(Y5(e));
        break;
      case st.PublicKey:
        s.push(Ih(e));
        break;
      case st.TransactionAuthField:
        s.push(R5(e));
        break;
    }
  return Qp(s, n);
}
function ES(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(xS(e.principal)), (e.conditionType === mr.Fungible || e.conditionType === mr.NonFungible) && t.push(vS(e.assetInfo)), e.conditionType === mr.NonFungible && t.push(En(e.assetName)), t.push(e.conditionCode), e.conditionType === mr.STX || e.conditionType === mr.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new vi("The post-condition amount may not be larger than 8 bytes");
    t.push(ii(e.amount, !1, 8));
  }
  return Dn(t);
}
function Y5(e) {
  const t = e.readUInt8Enum(mr, (i) => {
    throw new jr(`Could not read ${i} as PostConditionType`);
  }), n = q5(e);
  let r, s, o;
  switch (t) {
    case mr.STX:
      return r = e.readUInt8Enum(Ya, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Rt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: mr.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case mr.Fungible:
      return s = Th(e), r = e.readUInt8Enum(Ya, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Rt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: mr.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case mr.NonFungible:
      s = Th(e);
      const i = eo(e);
      return r = e.readUInt8Enum(Ah, (c) => {
        throw new jr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: st.PostCondition,
        conditionType: mr.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function zo(e, t) {
  return Dn([e, t]);
}
function K5(e) {
  return new Uint8Array([e.type]);
}
function W5(e) {
  return e.type === Te.OptionalNone ? new Uint8Array([e.type]) : zo(e.type, En(e.value));
}
function J5(e) {
  const t = new Uint8Array(4);
  return qi(t, e.buffer.length, 0), zo(e.type, Zc(t, e.buffer));
}
function Z5(e) {
  const t = Rp(r6(e.value, BigInt(b6)), rS);
  return zo(e.type, t);
}
function Q5(e) {
  const t = Rp(e.value, rS);
  return zo(e.type, t);
}
function eC(e) {
  return zo(e.type, el(e.address));
}
function tC(e) {
  return zo(e.type, Zc(el(e.address), Ja(e.contractName)));
}
function nC(e) {
  return zo(e.type, En(e.value));
}
function rC(e) {
  const t = [], n = new Uint8Array(4);
  qi(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = En(r);
    t.push(s);
  }
  return zo(e.type, Dn(t));
}
function oC(e) {
  const t = [], n = new Uint8Array(4);
  qi(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = ci(s);
    t.push(Ja(o));
    const i = En(e.data[s]);
    t.push(i);
  }
  return zo(e.type, Dn(t));
}
function $S(e, t) {
  const n = [], r = t == "ascii" ? tS(e.data) : sc(e.data), s = new Uint8Array(4);
  return qi(s, r.length, 0), n.push(s), n.push(r), zo(e.type, Dn(n));
}
function sC(e) {
  return $S(e, "ascii");
}
function iC(e) {
  return $S(e, "utf8");
}
function En(e) {
  switch (e.type) {
    case Te.BoolTrue:
    case Te.BoolFalse:
      return K5(e);
    case Te.OptionalNone:
    case Te.OptionalSome:
      return W5(e);
    case Te.Buffer:
      return J5(e);
    case Te.UInt:
      return Q5(e);
    case Te.Int:
      return Z5(e);
    case Te.PrincipalStandard:
      return eC(e);
    case Te.PrincipalContract:
      return tC(e);
    case Te.ResponseOk:
    case Te.ResponseErr:
      return nC(e);
    case Te.List:
      return rC(e);
    case Te.Tuple:
      return oC(e);
    case Te.StringASCII:
      return sC(e);
    case Te.StringUTF8:
      return iC(e);
    default:
      throw new vi("Unable to serialize. Invalid Clarity Value.");
  }
}
function aC(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Yy = /* @__PURE__ */ new Map();
function IS(e, t) {
  const n = Yy.get(e);
  if (n !== void 0)
    return n(t);
  const r = aC(e);
  return Yy.set(e, r), IS(e, t);
}
class Ic {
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
    const n = this.readBytes(t).slice().reverse(), r = Rt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Rt(n);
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
    if (IS(t, r))
      return r;
    throw n(r);
  }
}
function eo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Ic(gn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Ic(e) : t = e;
  switch (t.readUInt8Enum(Te, (r) => {
    throw new jr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Te.Int:
      return v5(t.readBytes(16));
    case Te.UInt:
      return On(t.readBytes(16));
    case Te.Buffer:
      const r = t.readUInt32BE();
      return gd(t.readBytes(r));
    case Te.BoolTrue:
      return hS();
    case Te.BoolFalse:
      return pS();
    case Te.PrincipalStandard:
      const s = Wa(t);
      return b5(s);
    case Te.PrincipalContract:
      const o = Wa(t), i = Qr(t);
      return fS(o, i);
    case Te.ResponseOk:
      return E5(eo(t));
    case Te.ResponseErr:
      return A5(eo(t));
    case Te.OptionalNone:
      return gS();
    case Te.OptionalSome:
      return yS(eo(t));
    case Te.List:
      const c = t.readUInt32BE(), u = [];
      for (let x = 0; x < c; x++)
        u.push(eo(t));
      return Wp(u);
    case Te.Tuple:
      const d = t.readUInt32BE(), h = {};
      for (let x = 0; x < d; x++) {
        const C = Qr(t).content;
        if (C === void 0)
          throw new jr('"content" is undefined');
        h[C] = eo(t);
      }
      return cr(h);
    case Te.StringASCII:
      const l = t.readUInt32BE(), m = a6(t.readBytes(l));
      return zt(m);
    case Te.StringUTF8:
      const S = t.readUInt32BE(), k = zp(t.readBytes(S));
      return $5(k);
    default:
      throw new jr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const cC = (e) => e.length % 2 == 0 ? e : `0${e}`, lC = (e, t) => e.padEnd(t, "0"), CS = (e, t) => e ? sc(e).length > t : !1;
function Nh(e) {
  return Gb(e);
}
const Dc = (e) => U6(hd(e)), tg = (e) => Rt(p5(e)), LS = (e) => Rt(Dc(e)), uC = (e) => {
  const t = Dc(e), n = Zc(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Dc(n);
  return Rt(r);
}, dC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Dn(n), s = Dc(r);
  return Rt(s);
}, fC = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Dn(n), s = hd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Dn(o), c = Dc(i);
  return Rt(c);
};
function hC(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function TS(e) {
  const t = En(e);
  return `0x${Rt(t)}`;
}
function pC(e) {
  return eo(e);
}
const ti = (e) => {
  try {
    return Qi.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function ng() {
  return {
    type: st.MessageSignature,
    data: Rt(new Uint8Array(fd))
  };
}
function NS(e, t, n, r) {
  const s = Zp(0, e, 1, [Ka(t)]).hash160, o = ic(Ka(t)) ? xn.Compressed : xn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: gr(n, !1),
    fee: gr(r, !1),
    keyEncoding: o,
    signature: ng()
  };
}
function Fc(e) {
  return "signature" in e;
}
function Ky(e) {
  return e === Wt.SerializeP2SH || e === Wt.SerializeP2WSH;
}
function gC(e) {
  return e === Wt.SerializeP2SHNonSequential || e === Wt.SerializeP2WSHNonSequential;
}
function Wy(e) {
  const t = Nh(e);
  return t.nonce = 0, t.fee = 0, Fc(t) ? t.signature = ng() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function yC(e) {
  const t = [
    e.hashMode,
    gn(e.signer),
    ii(e.nonce, !1, 8),
    ii(e.fee, !1, 8),
    e.keyEncoding,
    Jp(e.signature)
  ];
  return Dn(t);
}
function mC(e) {
  const t = [
    e.hashMode,
    gn(e.signer),
    ii(e.nonce, !1, 8),
    ii(e.fee, !1, 8)
  ], n = Qp(e.fields);
  t.push(eg(n));
  const r = new Uint8Array(2);
  return h6(r, e.signaturesRequired, 0), t.push(r), Dn(t);
}
function wC(e, t) {
  const n = Rt(t.readBytes(20)), r = BigInt(`0x${Rt(t.readBytes(8))}`), s = BigInt(`0x${Rt(t.readBytes(8))}`), o = t.readUInt8Enum(xn, (c) => {
    throw new jr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === Wt.SerializeP2WPKH && o != xn.Compressed)
    throw new jr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Lh(t);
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
  const n = Rt(t.readBytes(20)), r = BigInt("0x" + Rt(t.readBytes(8))), s = BigInt("0x" + Rt(t.readBytes(8))), o = AS(t, st.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case st.PublicKey:
        ic(d.contents) || (i = !0);
        break;
      case st.MessageSignature:
        if (d.pubKeyEncoding === xn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Li("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Wt.SerializeP2WSH || e === Wt.SerializeP2WSHNonSequential))
    throw new Li("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Zd(e) {
  return Fc(e) ? yC(e) : mC(e);
}
function Qd(e) {
  const t = e.readUInt8Enum(Wt, (n) => {
    throw new jr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Wt.SerializeP2PKH || t === Wt.SerializeP2WPKH ? wC(t, e) : bC(t, e);
}
function MS(e, t, n, r) {
  const o = e + Rt(new Uint8Array([t])) + Rt(ii(n, !1, 8)) + Rt(ii(r, !1, 8));
  if (gn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return tg(gn(o));
}
function BS(e, t, n) {
  const r = 33 + fd, s = ic(t) ? xn.Compressed : xn.Uncompressed, o = e + cC(s.toString(16)) + n.data, i = gn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return tg(i);
}
function SC(e, t, n, r, s) {
  const o = MS(e, t, n, r), i = P5(s, o), c = _5(s), u = BS(o, c, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function PS(e, t, n, r, s, o) {
  const i = MS(e, t, n, r), c = Ka(bS(i, o, s)), u = BS(i, c, o);
  return {
    pubKey: c,
    nextSigHash: u
  };
}
function xC() {
  const e = NS(Wt.SerializeP2PKH, "", 0, 0);
  return e.signer = X5().hash160, e.keyEncoding = xn.Compressed, e.signature = ng(), e;
}
function Jy(e, t, n) {
  return Fc(e) ? kC(e, t, n) : vC(e, t, n);
}
function kC(e, t, n) {
  const { pubKey: r, nextSigHash: s } = PS(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Zp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Li(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function vC(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case st.PublicKey:
        ic(u.contents) || (o = !0), r.push(u.contents);
        break;
      case st.MessageSignature:
        u.pubKeyEncoding === xn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = PS(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (Ky(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new Li("Too many signatures");
        break;
    }
  if (Ky(e.hashMode) && i !== e.signaturesRequired || gC(e.hashMode) && i < e.signaturesRequired)
    throw new Li("Incorrect number of signatures");
  if (o && (e.hashMode === Wt.SerializeP2WSH || e.hashMode === Wt.SerializeP2WSHNonSequential))
    throw new Li("Uncompressed keys are not allowed in this hash mode");
  const c = Zp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new Li(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function _S(e) {
  return {
    authType: Pn.Standard,
    spendingCondition: e
  };
}
function OS(e, t) {
  return {
    authType: Pn.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || NS(Wt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Zy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Pn.Standard:
        return _S(Wy(e.spendingCondition));
      case Pn.Sponsored:
        return OS(Wy(e.spendingCondition), xC());
      default:
        throw new Lu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function AC(e, t) {
  switch (e.authType) {
    case Pn.Standard:
      return Jy(e.spendingCondition, t, Pn.Standard);
    case Pn.Sponsored:
      return Jy(e.spendingCondition, t, Pn.Standard);
    default:
      throw new Lu("Invalid origin auth type");
  }
}
function EC(e, t) {
  switch (e.authType) {
    case Pn.Standard:
      const n = {
        ...e.spendingCondition,
        fee: gr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Pn.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: gr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function $C(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: gr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function IC(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: gr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function CC(e, t) {
  const n = {
    ...t,
    nonce: gr(t.nonce, !1),
    fee: gr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function LC(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Pn.Standard:
      t.push(Zd(e.spendingCondition));
      break;
    case Pn.Sponsored:
      t.push(Zd(e.spendingCondition)), t.push(Zd(e.sponsorSpendingCondition));
      break;
  }
  return Dn(t);
}
function TC(e) {
  const t = e.readUInt8Enum(Pn, (r) => {
    throw new jr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Pn.Standard:
      return n = Qd(e), _S(n);
    case Pn.Sponsored:
      n = Qd(e);
      const r = Qd(e);
      return OS(n, r);
  }
}
function NC(e, t, n) {
  return typeof e == "string" && (e = y5(e)), {
    type: st.PostCondition,
    conditionType: mr.STX,
    principal: e,
    conditionCode: t,
    amount: gr(n, !1)
  };
}
class MC {
  constructor(t, n, r, s, o, i, c) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: gr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? m6, this.postConditionMode = o ?? ai.Deny, this.postConditions = s ?? Qp([]), i)
      this.anchorMode = k6(i);
    else
      switch (r.payloadType) {
        case Ft.Coinbase:
        case Ft.CoinbaseToAltRecipient:
        case Ft.NakamotoCoinbase:
        case Ft.PoisonMicroblock:
        case Ft.TenureChange:
          this.anchorMode = Lr.OnChainOnly;
          break;
        case Ft.ContractCall:
        case Ft.SmartContract:
        case Ft.VersionedSmartContract:
        case Ft.TokenTransfer:
          this.anchorMode = Lr.Any;
          break;
      }
  }
  signBegin() {
    const t = Nh(this);
    return t.auth = Zy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Nh(this);
    return t.auth = Zy(t.auth), t.txid();
  }
  verifyOrigin() {
    return AC(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Pn.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Pn.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Pn.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !Fc(n)) {
      const r = ic(t);
      n.fields.push(Na(r ? xn.Compressed : xn.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = SC(n, r, t.fee, t.nonce, s);
    return Fc(t) ? t.signature = o : t.fields.push(Na(s.data.byteLength === nS ? xn.Compressed : xn.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return tg(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Pn.Sponsored)
      throw new Lu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = CC(this.auth, t);
  }
  setFee(t) {
    this.auth = EC(this.auth, t);
  }
  setNonce(t) {
    this.auth = $C(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Pn.Sponsored)
      throw new Lu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = IC(this.auth, t);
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
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return qi(n, this.chainId, 0), t.push(n), t.push(LC(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(eg(this.postConditions)), t.push(SS(this.payload)), Dn(t);
  }
}
function qs(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Ic(gn(e.slice(2))) : t = new Ic(gn(e)) : e instanceof Uint8Array ? t = new Ic(e) : t = e;
  const n = t.readUInt8Enum(Ho, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = TC(t), o = t.readUInt8Enum(Lr, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(ai, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = AS(t, st.PostCondition), u = j5(t);
  return new MC(n, s, u, c, i, o, r);
}
function BC(e, t, n) {
  return NC(uS(e), t, n);
}
const PC = x5, Cc = On, _C = gd, OC = new Uint8Array([83, 73, 80, 48, 49, 56]);
function Qy(e) {
  return hd(En(e));
}
function UC(e) {
  return !(e.type !== Te.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === Te.StringASCII) || e.data["chain-id"].type !== Te.UInt);
}
function HC({ message: e, domain: t }) {
  const n = Qy(e);
  if (!UC(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = Qy(t);
  return Zc(OC, r, n);
}
const US = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, DC = /* @__PURE__ */ new Set([4001, -31001]), FC = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], jC = ["result", "data", "payload", "response", "params"], em = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], md = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), ra = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, ss = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, RC = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), HS = (e) => {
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
}, DS = (e) => e ? HS(ra()).some(
  (t) => {
    var n;
    return t.id === e && (md(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, FS = () => {
  if (typeof window > "u")
    return;
  const e = ra(), t = HS(e).filter(
    (n) => {
      var r;
      return md(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = ss(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of FC) {
    const r = ss(e, n) ?? (e === window ? void 0 : ss(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, zC = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = ra(), n = ss(t, e) ?? (t === window ? void 0 : ss(window, e)) ?? nd(e);
  if (n)
    return n;
  if (md(e) || DS(e))
    return FS();
}, Js = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, XC = ["blockstack-session", "blockstack"], qC = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of XC) {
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
qC();
const wd = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Dr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, GC = (e) => {
  const t = Dr(e);
  if (!t)
    return null;
  const n = wd(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, VC = (e) => {
  const t = Dr(e);
  if (!t)
    return null;
  const n = wd(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Tu = (e, t = "mainnet") => {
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
      return Tu(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Tu(r, t);
  }
  return t;
}, So = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, YC = (e) => typeof e == "string" ? wd(e) : US(En(e)), KC = (e) => typeof e == "string" ? wd(e) : US(ES(e)), WC = (e) => e === ai.Allow ? "allow" : "deny", jc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return ti(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = jc(s, t + 1);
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
    const o = jc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && ti(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && ti(n.testnet) ? n.testnet.trim() : null;
}, Mh = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, rg = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && DC.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, Vi = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Dr(n == null ? void 0 : n.message) ?? Dr(t.message) ?? Dr(t.error) ?? Dr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, Za = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw Vi(t);
    if (t.status === "error")
      throw Vi(t.result ?? t);
  }
  return e;
}, Bh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return Za(r);
  } catch (r) {
    throw Vi(r);
  }
}, og = () => FS(), sg = () => {
  if (typeof window > "u")
    return;
  const e = ra();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = ss(e, t) ?? (e === window ? void 0 : ss(window, t));
    if (n)
      return n;
  }
}, tm = () => {
  if (typeof window > "u")
    return;
  const e = sg();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = ra();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ss(t, n) ?? (t === window ? void 0 : ss(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, Pa = (e) => {
  var r, s;
  const t = as();
  if (md(t) || DS(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = ra() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === og();
}, ef = (e) => {
  const t = VC(e);
  if (!t)
    return null;
  try {
    const n = qs(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Nu = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = ef(e), r = GC(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Dr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const c of e) {
      const u = Nu(c, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const c of em)
    if (ef(s[c])) {
      o = Dr(s[c]);
      break;
    }
  const i = Dr(s.txId) || Dr(s.txid) || Dr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Dr(s.txRaw) ?? void 0
    };
  for (const c of em) {
    const u = ef(s[c]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: Dr(s[c]) ?? void 0
      };
  }
  for (const c of jC) {
    const u = s[c], d = Nu(u, t + 1);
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
}, Lc = (e) => {
  const t = Nu(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, JC = (e) => {
  const t = Nu(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, ZC = (e) => ({
  ...e,
  fee: So(e.fee),
  nonce: So(e.nonce),
  sponsored: e.sponsored === !0
}), QC = (e) => ({
  ...e,
  fee: So(e.fee),
  nonce: So(e.nonce),
  sponsored: e.sponsored === !0
}), jS = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => KC(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => YC(n)),
    network: Tu(e.network),
    address: e.stxAddress,
    fee: So(e.fee),
    nonce: So(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: WC(e.postConditionMode),
    postConditions: t
  };
}, eL = (e) => {
  const t = jS(e);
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
}, nm = (e) => ({
  recipient: e.recipient,
  amount: So(e.amount) ?? "0",
  memo: e.memo,
  network: Tu(e.network),
  address: e.stxAddress,
  fee: So(e.fee),
  nonce: So(e.nonce),
  sponsored: e.sponsored ?? !1
}), RS = "WALLET_ADDRESS_MISMATCH";
let rm = 9e4;
const tL = 45e3;
let Tc = null;
const Ph = (e) => {
  e && (Tc = { address: e, at: Date.now() });
}, nL = () => {
  Tc = null;
}, rL = () => Tc && Date.now() - Tc.at <= tL ? Tc.address : null, oL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, sL = async (e) => {
  nL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = Za(await e.request("wallet_connect")), n = jc(t);
  return Ph(n), n;
}, zS = async (e, t, n, r) => {
  try {
    return Za(await e.request(t, n));
  } catch (s) {
    const o = Vi(s);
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
        { code: i ? RS : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return Za(await e.request(t, n));
    } catch (c) {
      throw Vi(c);
    }
  }
};
let om = 3e4;
const iL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${om / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, om);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, XS = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: RS }
      );
    return u;
  }, s = rL();
  if (s)
    return Js(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  Js(n, "account-read");
  try {
    const u = Za(
      await iL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = jc(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (rg(u))
      throw Vi(u);
    Js(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Ph(o), r(o, "wallet_getAccount");
  let i;
  Js(n, "account-reconnect");
  try {
    i = Za(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), Vi(u);
  }
  const c = jc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Ph(c), r(c, "wallet_connect");
}, aL = async (e, t) => {
  if (!Pa(e)) {
    Js(t.onProgress, "signing-request");
    const u = await Bh(
      e,
      "stx_callContract",
      jS(t)
    );
    return Lc(u);
  }
  const n = og();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var h;
    s = await XS(n, t.stxAddress, t.onProgress), r = "stx_callContract", Js(t.onProgress, "signing-request");
    const u = eL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: as(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((h = u.postConditions) == null ? void 0 : h.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await zS(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return Lc(d);
  };
  let i;
  const c = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              rm / 1e3
            )}s (provider=${as() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, rm);
  });
  try {
    return await Promise.race([o(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, cL = async (e, t) => {
  if (!Pa(e)) {
    const o = await Bh(
      e,
      "stx_transferStx",
      nm(t)
    );
    return Lc(o);
  }
  const n = sg();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Bh(
      n,
      "stx_transferStx",
      nm(t)
    );
    return Lc(o);
  }
  const r = og();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await XS(r, t.stxAddress);
  const s = await zS(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: So(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: So(t.fee) } : {}
    },
    t.stxAddress
  );
  return Lc(s);
}, lL = () => as(), ig = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = as(), t = e ? zC(e) : void 0;
  if (t)
    return t;
  const n = ra() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, uL = (e, t) => {
  const n = ig(), r = ZC(e);
  return Js(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (Js(e.onProgress, "legacy-request"), My(r, t)) : void aL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Mh(s) && !Pa(n)) {
      My(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), rg(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, sm = (e, t) => {
  const n = ig(), r = QC({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, JC(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Cl(r, t);
  if (Pa(n) && !sg()) {
    const s = tm();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: as(),
        route: "legacy-transaction-request"
      }), Cl(r, s);
  }
  return void cL(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (Mh(s) && Pa(n)) {
      const c = tm();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: as(),
          route: "legacy-transaction-request"
        }), Cl(r, c);
        return;
      }
    }
    if (Mh(s) && !Pa(n)) {
      Cl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), rg(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, dL = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), im = (e) => TS(e).replace(/^0x/, ""), am = "This wallet cannot sign messages. Try Xverse or Leather.", cm = (e) => typeof (e == null ? void 0 : e.request) == "function", lm = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", fL = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, hL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function pL(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: im(t.message),
    domain: im(t.domain)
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
  const n = await J8({
    domain: t.domain,
    message: t.message,
    network: ud(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? dL()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Ml(e) {
  var s, o;
  const t = lL() || "", n = /xverse/i.test(t);
  let r = ig();
  if (n && !lm(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (lm(r))
    try {
      return await gL(r, e);
    } catch (i) {
      if (n || !cm(r) || !hL(i)) throw i;
    }
  if (!n && cm(r))
    try {
      return await pL(r, e);
    } catch (i) {
      throw fL(i) ? new Error(am) : i;
    }
  throw new Error(am);
}
const yL = "xtrata.xyz/radio/listening-wallet", mL = "Link a temporary listening wallet for pay-per-play; no spending permission", Un = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && ti(e), wL = (e) => ({
  domain: cr({ name: zt(yL), version: zt("1"), "chain-id": On(1) }),
  message: cr({
    purpose: zt(mL),
    main: zt(e.main),
    listening: zt(e.listening),
    issued: On(e.issued)
  })
}), um = 1000000n, rs = 1000000n, Mu = 50n, $n = 3000n, to = 300n, gc = 3000n, bL = 50000n, SL = 300n, xL = 200n, bd = 15000n, jn = (e) => e + Mu;
function Jr(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / um}.${(n % um).toString().padStart(6, "0")}`;
}
function tf(e, t = to) {
  return e <= $n ? 0 : Number((e - $n) / jn(t));
}
function nf(e, t = 0n) {
  const n = rs - e - t;
  return n > 0n ? n : 0n;
}
function kL(e, t = to) {
  return e > rs ? "over" : e < $n + jn(t) ? "empty" : e < bL ? "low" : "ok";
}
const qS = 10000n, ag = 1000000n, Bu = 3000n, vL = (e, t) => `${e}#gift=${t}`, AL = 100, yc = (e, t = to) => e <= $n ? 0 : Number((e - $n) / jn(t)), dm = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), cg = "xtrata.xyz/radio/gifts", fm = 40, EL = "Create an Xtrata radio gift player", ou = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), $L = /^[^\u0000-\u001f\u007f<>]+$/u;
function hm(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && $L.test(e) : !n;
}
function GS(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!hm(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!hm(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > fm) throw new Error(`A player holds 1 to ${fm} songs.`);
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
const VS = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return Ku(Ju(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, IL = (e) => ({
  domain: cr({ name: zt(cg), version: zt("1"), "chain-id": On(1) }),
  message: cr({
    purpose: zt(EL),
    admin: zt(e.admin),
    player: zt(e.hash),
    issued: On(e.issued)
  })
}), Tr = (e) => e.tracks.filter((t) => !t.hidden), CL = (e) => e.tracks.find((t) => t.hidden) ?? null, rf = [300, 500, 1e3], YS = "xtrata.xyz/music/release", LL = "Release music on Xtrata Music; no spending permission", TL = (e) => ({
  domain: cr({ name: zt(YS), version: zt("1"), "chain-id": On(1) }),
  message: cr({ purpose: zt(LL), artist: zt(e.artist), release: zt(e.hash), issued: On(e.issued) })
}), NL = "Set the price of my release on Xtrata Music; no spending permission", KS = 100000n, WS = 1000000000n, ML = (e) => e === 0n || e >= KS && e <= WS, BL = (e) => ({
  domain: cr({ name: zt(YS), version: zt("1"), "chain-id": On(1) }),
  message: cr({ purpose: zt(NL), artist: zt(e.artist), release: zt(e.release), price: On(BigInt(e.price)), issued: On(e.issued) })
}), su = (e, t) => [
  ...e.legs.map((n) => ({ to: n.to, ustx: BigInt(n.amount), memo: t })),
  ...e.playsTo && e.plays && e.plays !== "0" && e.playsMemo ? [{ to: e.playsTo, ustx: BigInt(e.plays), memo: e.playsMemo }] : []
];
function PL(e, t) {
  return [Wp(su(e, t).map((n) => cr({ to: Kp(n.to), ustx: On(n.ustx), memo: gd(new TextEncoder().encode(n.memo)) })))];
}
function _L(e) {
  const t = (n, r, s) => cr({ to: Kp(n), ustx: On(BigInt(r)), memo: gd(new TextEncoder().encode(s)) });
  return [Wp([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const Or = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, OL = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, UL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", HL = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", DL = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function FL(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || DL.some((i, c) => {
    var u;
    return ((u = t["core-" + (c + 1)]) == null ? void 0 : u.value) !== UL + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const JS = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", of = 3, jL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", RL = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", pm = 1, gm = (e) => 3000n + 1000n * BigInt(e), [_h, ZS] = JS.split("."), Kr = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Oh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function zL(e) {
  return Kr(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function ni(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function QS(e, t = []) {
  const n = await ni(`/v2/contracts/call-read/${_h}/${ZS}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: _h, arguments: t.map((r) => "0x" + Kr(En(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return wr(eo(n.result));
}
async function XL() {
  const e = await ni(`/v2/contracts/source/${_h}/${ZS}?proof=0`);
  if (typeof e.source != "string" || await zL(e.source) !== HL) throw Error("Deployed source does not match the tested helper.");
  if (FL(await QS("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function ex(e) {
  return e.startsWith("SP") && ti(e) && !e.includes(".");
}
async function qL(e) {
  var r;
  if (!ex(e)) throw Error("Invalid mainnet wallet address.");
  const t = await ni(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await ni(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function GL(e) {
  const t = await ni(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function VL(e, t) {
  var s, o;
  const n = await QS("get-owner", [Cc(e), Cc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !ex(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function YL(e, t) {
  let n;
  try {
    n = await fetch("/hiro/mainnet/v2/transactions", { method: "POST", headers: { "content-type": "application/octet-stream" }, body: Oh(e), signal: AbortSignal.timeout(15e3) });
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
async function KL(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function WL(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = qs(Oh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || Ws(Ta(Ks.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || Ws(r.contractAddress) + "." + r.contractName.content !== JS || r.functionName.content !== "play" || r.functionArgs.length !== 3 || Kr(En(r.functionArgs[0])) !== Kr(En(Cc(e.core))) || Kr(En(r.functionArgs[1])) !== Kr(En(Cc(e.song))) || Kr(En(r.functionArgs[2])) !== Kr(En(_C(Oh(e.id)))) || e.amount !== "50" || t.postConditionMode !== ai.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== Ya.Equal || o.principal.prefix !== 2 || Ws(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || Ws(r.contractAddress) + "." + r.contractName.content !== jL || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || Kr(En(r.functionArgs[0])) !== Kr(En(Cc(e.song))) || typeof e.liked != "boolean" || Kr(En(r.functionArgs[1])) !== Kr(En(PC(e.liked))) || e.amount !== "0" || t.postConditionMode !== ai.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || wr(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const tx = 100000n, JL = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function ZL(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !Un(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= tx).sort(JL);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Bl = 50;
function Pu(e) {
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
async function QL(e, t, n = 4) {
  if (!Un(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${Bl}&offset=${i}`, s = Pu(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Bl);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Bl ? s : Pu(await t(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const u = ZL(c.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - Bl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const Zo = 50, eT = 6, tT = 20, ym = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function mm(e, t) {
  const n = e;
  if (!n || typeof n.total != "number" || !Number.isSafeInteger(n.total) || n.total < 0 || !Array.isArray(n.results)) return null;
  const r = [], s = [];
  for (const o of n.results) {
    const i = o && typeof o == "object" && o.tx && typeof o.tx == "object" ? o.tx : o;
    if (!i || typeof i.tx_id != "string" || typeof i.tx_type != "string") return null;
    if (s.push(i.tx_id), i.tx_type !== "token_transfer" || i.sender_address !== t || i.tx_status !== "success") continue;
    const c = i.token_transfer;
    if (!c || typeof c.recipient_address != "string" || typeof c.amount != "string" || !/^\d+$/.test(c.amount)) return null;
    const u = Number(i.block_height), d = Number(i.tx_index ?? 0);
    if (!Number.isSafeInteger(u) || !Number.isSafeInteger(d)) return null;
    r.push({ recipient: c.recipient_address, amount: BigInt(c.amount), txId: i.tx_id, blockHeight: u, txIndex: d });
  }
  return { total: n.total, sent: r, rows: s };
}
async function nT(e, t, n) {
  if (!Un(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = Pu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Zo}&offset=0`));
    if (!i || i.total > eT * Zo) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = Zo; u < i.total; u += Zo) {
      const d = Pu(await t(`/extended/v1/address/${e}/stx_inbound?limit=${Zo}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${Zo}&offset=${l}`, d = mm(await t(u(0)), e);
      if (!d || d.total > tT * Zo) return { ok: !1 };
      const h = new Set(d.rows);
      for (const l of d.sent) c.set(l.txId, l);
      for (let l = Zo; l < d.total; l += Zo) {
        const m = mm(await t(u(l)), e);
        if (!m || !m.rows.length) return { ok: !1 };
        for (const S of m.rows) h.add(S);
        for (const S of m.sent) c.set(S.txId, S);
      }
      if (h.size !== d.total) return { ok: !1 };
    }
    return { ok: !0, inbound: [...r.values()], outgoing: [...c.values()] };
  } catch {
    return { ok: !1 };
  }
}
function rT(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(ym).map((l, m) => {
    const S = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: S, kind: "gift", to: r.payer, at: m } : Un(l.sender) && S >= tx ? { sender: l.sender, left: S, kind: "deposit", to: l.sender, at: m } : { sender: l.sender, left: S, kind: "dust", to: null, at: m };
  }), o = s.reduce((l, m) => l + m.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && Un(l.recipient) && l.amount > 0n).sort(ym), c = i.reduce((l, m) => l + m.amount, 0n), u = o - n - c;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, m) => {
    let S = m;
    for (const k of l) {
      if (S <= 0n) break;
      const x = k.left < S ? k.left : S;
      k.left -= x, S -= x;
    }
    return S;
  };
  for (const l of i) {
    const m = d(s.filter((S) => S.to === l.recipient || !!e.chosen && l.recipient === e.chosen && S.kind === "deposit"), l.amount);
    m > 0n && d(s, m);
  }
  if (d(s, u) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((l, m) => l + m.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const l of s) {
    if (l.left <= 0n) continue;
    const m = `${l.kind}:${l.to ?? ""}`, S = h.get(m);
    S ? (S.amount += l.left, S.newest = Math.max(S.newest, l.at)) : h.set(m, { to: l.to, kind: l.kind, amount: l.left, newest: l.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((l, m) => l.newest - m.newest),
    hasTopUp: s.some((l) => l.kind === "deposit")
  };
}
function oT(e, t) {
  const n = e.filter((d) => d.kind === "deposit").sort((d, h) => d.newest - h.newest), r = e.find((d) => d.kind === "gift"), s = e.filter((d) => d.kind === "dust"), o = ((r == null ? void 0 : r.amount) ?? 0n) + s.reduce((d, h) => d + h.amount, 0n), i = [], c = [], u = o > t;
  return n.forEach((d, h) => {
    if (d.amount <= t) {
      c.push(d);
      return;
    }
    const l = h === n.length - 1 && !u;
    i.push({ to: d.to, kind: "deposit", mode: l ? "all" : "amount", send: d.amount - t });
  }), u ? i.push({ to: (r == null ? void 0 : r.to) ?? null, kind: r ? "gift" : "rest", mode: "all", send: o - t }) : (r && c.push(r), c.push(...s)), { steps: i, tooSmall: c };
}
function wm(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const wa = 1500n, sf = 3000n, af = 6000n, iu = [100, 250, 500], sT = (e, t) => BigInt(e) * jn(t), ba = ["prepared", "signed", "unknown", "pending"], iT = 30 * 6e4, _u = 6e4, Sa = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, aT = 3e3, Ou = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", cf = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function cT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, u = null, d = null, h = !1, l = !1, m = !1, S = null, k = !1, x = "", C = "", j = 0, O, T = null, K, F = [], D, fe = -1 / 0;
  const re = /* @__PURE__ */ new Set();
  let te = null, w = !1, E = 0, R = null, H = null, W = !1, Q = null, ge = !1, Ce = null, Je = !1, N = !1, P = !1, ce = !1, Be = !1, Me = 0, Ze = null, Xt = Promise.resolve();
  const et = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? to.toString()), ke = (b) => !!o && !(o.features ?? []).includes(b), Ne = (b, M) => `xtrata.ppp.v1.${b}:${M}`, he = "xtrata.ppp.v1.as-main", ue = () => {
    if (e.main()) return;
    const b = e.store.get(he);
    return b && Un(b) ? b : void 0;
  }, A = () => e.main() ?? ue(), _ = (b = o == null ? void 0 : o.address) => {
    if (!b) return [];
    try {
      const M = JSON.parse(e.store.get(Ne("entries", b)) || "[]");
      return Array.isArray(M) ? M : [];
    } catch {
      return [];
    }
  }, X = (b) => {
    const M = [b, ..._(b.address).filter((g) => !(g.txid === b.txid && g.kind === b.kind))].slice(0, 200);
    e.store.set(Ne("entries", b.address), JSON.stringify(M));
  }, ye = (b = o == null ? void 0 : o.address) => !!b && e.store.get(Ne("on", b)) !== "0", be = (b) => {
    o != null && o.address && e.store.set(Ne("on", o.address), b ? "1" : "0");
  }, qe = () => _().filter((b) => ba.includes(b.status)), at = () => dt() ? [...qe(), ..._(pt()).filter((b) => ba.includes(b.status))] : qe(), Ve = () => $e(o == null ? void 0 : o.address), $e = (b) => {
    if (!b) return null;
    try {
      return JSON.parse(e.store.get(Ne("deposit", b)) || "null");
    } catch {
      return null;
    }
  }, Ye = (b, M = o == null ? void 0 : o.address) => {
    M && e.store.set(Ne("deposit", M), JSON.stringify(b));
  };
  let Fe = null;
  const Et = (b = _u) => {
    const M = e.now();
    Fe = { since: Fe && M < Fe.until ? Fe.since : M, until: Math.max((Fe == null ? void 0 : Fe.until) ?? 0, M + b) };
  }, Mt = () => !!Fe && e.now() < Fe.until && (i === void 0 || i < $n + jn(et())), St = () => !!Ve() || Mt(), pt = () => ke("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), dt = () => !!(o != null && o.address) && pt() !== o.address, en = () => dt() ? u && u.for === pt() ? u.value : void 0 : i, rt = () => ke("likeFee") ? xL : SL, B = (b) => b !== void 0 && b < $n + rt(), oe = () => qe().filter((b) => e.now() - b.created > iT && re.has(b.txid)), Z = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!A() || r === A() && !t.allowed), v = () => Z() && !(o != null && o.linked), I = () => {
    const b = A();
    return !v() && !!b && !!(o != null && o.linked) && o.linked !== b;
  }, V = (b) => Ne("return-to", b), ne = (b = o == null ? void 0 : o.address) => {
    if (!b) return;
    const M = e.store.get(V(b));
    return M && Un(M) && M !== b ? M : void 0;
  }, de = (b = o == null ? void 0 : o.address) => te && te.for === b ? te.res : null;
  function Ae() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const b = ne();
    if (b) return { to: b, kind: "chosen" };
    const M = de();
    if (M != null && M.ok && M.funder) return { to: M.funder, kind: "funder" };
  }
  const le = (b) => Ne("gift", b);
  function ve() {
    const b = o == null ? void 0 : o.address;
    if (!b) return null;
    if ((Q == null ? void 0 : Q.for) === b) return Q.info;
    try {
      const M = JSON.parse(e.store.get(le(b)) || "null");
      return M && typeof M.returnTo == "string" && typeof M.treasury == "string" ? M : null;
    } catch {
      return null;
    }
  }
  const _e = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let pe = null, Le = null, ot = !1;
  const gt = (b) => Ne("award-claim", b), $ = (b) => Ne("award-send", b), G = (b) => {
    try {
      const M = JSON.parse(e.store.get($(b)) || "null");
      return M && typeof M.txid == "string" && e.now() - M.at < 2 * 36e5 ? M : null;
    } catch {
      return null;
    }
  }, se = (b) => Ne("sent", b), J = (b) => {
    try {
      const M = JSON.parse(e.store.get(se(b)) || "{}");
      return Object.fromEntries(Object.entries(M && typeof M == "object" ? M : {}).filter(([g, L]) => /^\d+$/.test(g) && L && typeof L.txid == "string" && typeof L.to == "string" && e.now() - Number(L.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, ee = (b) => {
    try {
      const M = JSON.parse(e.store.get(gt(b)) || "null");
      return M && typeof M.txid == "string" && e.now() - M.at < 2 * 36e5 ? M : null;
    } catch {
      return null;
    }
  };
  async function Ee(b = !1) {
    var Oe;
    const M = _e();
    if (!M || !e.awardStatus || ot) return;
    const g = (pe == null ? void 0 : pe.for) === M ? pe : null, L = g == null ? void 0 : g.view.state, z = L === "not-a-player" && ((Oe = ve()) == null ? void 0 : Oe.drop) === "players", q = g ? z ? 2e4 : L === "off" || L === "not-a-player" ? 30 * 6e4 : ee(M) || G(M) ? 2e4 : L === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(g && !b && e.now() - g.at < q)) {
      ot = !0;
      try {
        const me = await e.awardStatus(M);
        if (pe = { for: M, view: me, at: e.now() }, me.state === "claimed" && e.store.set(gt(M), ""), me.state === "claimed" && me.holds === !1 && e.store.set($(M), ""), me.state === "ready" && e.awardName && (Le == null ? void 0 : Le.for) !== M)
          try {
            Le = { for: M, name: await e.awardName(M), at: e.now() };
          } catch {
            Le = { for: M, name: void 0, at: e.now() };
          }
      } catch {
        pe = { for: M, view: g && g.view.state !== "off" && g.view.state !== "not-a-player" ? { ...g.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        ot = !1;
      }
    }
  }
  function ae() {
    const b = _e();
    if (!b || (pe == null ? void 0 : pe.for) !== b) return null;
    const M = pe.view;
    if (M.state === "off" || M.state === "not-a-player") return null;
    const g = M.state === "claimed" ? null : ee(b), L = M.state === "claimed" && M.holds !== !1 ? G(b) : null;
    return { ...M, ...(Le == null ? void 0 : Le.for) === b ? { name: Le.name } : {}, ...g ? { claimTx: g.txid } : {}, ...L ? { sendTx: L.txid } : {} };
  }
  async function Se() {
    var z;
    const b = o == null ? void 0 : o.address;
    if (!b || !e.giftInfo || !((z = t == null ? void 0 : t.gifts) != null && z.enabled) || ge) return;
    const M = (Q == null ? void 0 : Q.for) === b ? Q : null, g = M ? M.ok ? M.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (M && e.now() - M.at < g) return;
    ge = !0;
    const L = ve();
    try {
      const q = await e.giftInfo(b);
      Q = { for: b, info: q, ok: !0, at: e.now() }, e.store.set(le(b), JSON.stringify(q));
    } catch {
      Q = { for: b, info: L, ok: !1, at: e.now() };
    } finally {
      ge = !1;
    }
  }
  const Ie = (b) => b.reduce((M, g) => ba.includes(g.status) ? M + BigInt(g.amount || "0") + BigInt(g.fee || "0") : M, 0n), ft = () => Ie(_());
  function tt() {
    if (i === void 0) return 0;
    if (yt()) {
      const M = en() - Ie(_(pt())) - BigInt(pn.length) * jn(et());
      return M > 0n ? tf(M, et()) : 0;
    }
    const b = i - ft() - BigInt(pn.length) * jn(et());
    return b > 0n ? tf(b, et()) : 0;
  }
  function yt() {
    if (!dt() || ke("rootPlay") || i === void 0 || i >= $n + jn(et())) return !1;
    const b = en();
    return b !== void 0 && b - Ie(_(pt())) >= $n + jn(et());
  }
  const Tt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", It = "EMPTY — ADD STX TO PLAY";
  function ut() {
    if (!(t != null && t.here)) return null;
    const b = (M, g) => ({ reason: M, text: g });
    switch (Ar()) {
      case "connect":
      case "wrong-wallet":
        return b("connect", "CONNECT YOUR WALLET TO LISTEN");
      case "intro":
        return b("setup", "SET UP YOUR PLAYER TO LISTEN");
      case "loading":
        return b("checking", "CHECKING YOUR LISTENING WALLET");
      case "unsupported":
        return b("unavailable", "OPEN IN A BROWSER THAT SUPPORTS PASSKEYS");
      case "not-invited":
      case "off":
        return b("unavailable", "PAID RADIO IS UNAVAILABLE");
      case "locked":
        return b("locked", "UNLOCK TO LISTEN");
      case "link":
        return b("link", "FINISH SETUP TO LISTEN");
      case "over":
        return b("over", "OVER 1 STX — RETURN THE EXCESS");
      case "fund":
        return St() ? b("arriving", "YOUR PLAYS ARE ARRIVING") : b("out", dt() ? Tt : It);
      case "ready":
        return !ye() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? b("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : P ? tt() < 1 ? b("out", dt() ? Tt : It) : null : b("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const qt = () => {
    var b;
    return !!(o != null && o.address) && dt() && !!((b = ve()) != null && b.player);
  };
  function yn() {
    return qt() ? { locked: !0, known: !0 } : null;
  }
  const un = 3 * 6e4, ko = () => !!ve() && !!e.history && !(o != null && o.linked);
  async function Mr() {
    const b = o.address, M = ve(), { balance: g, nonce: L } = await e.chain.account(b), z = await e.history(b, !0);
    if (!z.ok) return null;
    const q = ne(), Oe = rT({ self: b, balance: g, inbound: z.inbound, outgoing: z.outgoing, gift: { sender: M.treasury, payer: M.returnTo }, ...q ? { chosen: q } : {} });
    if (!Oe.ok) return null;
    const me = Oe.parts.filter((mt) => mt.kind === "deposit"), We = q && me.length ? [...Oe.parts.filter((mt) => mt.kind !== "deposit"), { to: q, kind: "deposit", amount: me.reduce((mt, wt) => mt + wt.amount, 0n), newest: Math.max(...me.map((mt) => mt.newest)) }].sort((mt, wt) => mt.newest - wt.newest) : Oe.parts, Qe = oT(We, gc);
    return { balance: g, nonce: L, parts: We, steps: Qe.steps, tooSmall: Qe.tooSmall.length };
  }
  const oa = () => Je ? { state: "unavailable" } : !Ce || e.now() - Ce.at > un || i !== void 0 && i !== Ce.balance ? { state: "none" } : Ce.plan;
  function Ar() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const b = A();
    if (!v()) {
      if (!b) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : I() ? "wrong-wallet" : o.state === "known" ? "locked" : !v() && o.linked !== b ? "link" : i === void 0 ? "loading" : i > rs && !o.backedUp ? "over" : i < $n + jn(et()) ? yt() ? "ready" : "fund" : "ready" : "loading";
  }
  const sa = () => {
    var b, M, g, L, z;
    return {
      step: Ar(),
      busy: d,
      message: x,
      error: C,
      notice: vo(),
      gate: t,
      main: A(),
      mainConnected: !!e.main(),
      standIn: ue(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: ae(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((q) => q === "over" && (o != null && o.backedUp) ? "ok" : q)(kL(i, et())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > rs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : tf(i, et()),
      allowance: i === void 0 ? rs : nf(i, BigInt(((b = Ve()) == null ? void 0 : b.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: ye(),
      entries: _(),
      depositTxid: ((M = Ve()) == null ? void 0 : M.txid) ?? O,
      depositPending: St(),
      arrival: St() ? { since: ((g = Ve()) == null ? void 0 : g.at) ?? (Fe == null ? void 0 : Fe.since) ?? e.now(), graceMs: _u } : null,
      walletOutdated: ke("like"),
      canAnother: !!o && !ke("another"),
      canForget: !!o && !ke("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Q == null ? void 0 : Q.for) === o.address && Q.ok ? !!Q.info : null,
      linkedListening: D && D === A() ? F.map((q) => q.listening) : [],
      serverLinked: !!T && K === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: oe().length,
      armed: ce,
      queued: pn.length,
      solo: v(),
      returnTo: (L = Ae()) == null ? void 0 : L.to,
      returnToKind: (z = Ae()) == null ? void 0 : z.kind,
      funderState: (() => {
        const q = de();
        return q ? q.ok ? q.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const q = de();
        return !!q && q.ok && q.distinct > 1;
      })(),
      walletCannotSolo: v() && ke("standalone"),
      walletCannotMulti: ke("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((q) => q !== A() && q !== (o == null ? void 0 : o.linked)),
      creditedTo: v() && (o != null && o.address) && (R == null ? void 0 : R.for) === o.address && R.main ? R.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(Ne("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (H == null ? void 0 : H.for) === o.address && H.unused,
      gift: (() => {
        const q = ve();
        return q ? { player: q.player, from: q.from, source: q.source, amount: q.amount, ...q.drop !== void 0 ? { drop: q.drop } : {} } : null;
      })(),
      giftPlays: ve() ? tt() : 0,
      albumFromMain: yt(),
      playCost: jn(et()),
      giftStop: ut(),
      albumLock: yn(),
      returnPlan: oa(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: ke("slots"),
      likeFunds: (() => {
        var me;
        const q = pt();
        if (!q || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const Oe = en();
        return { address: q, balance: Oe, low: B(Oe), album: dt(), pending: !!$e(q), txid: (me = $e(q)) == null ? void 0 : me.txid, main: A() };
      })()
    };
  }, vo = () => j ? j < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Dt = (b, M = "") => {
    x = b, C = M, e.changed();
  };
  async function mn(b, M) {
    if (!d) {
      d = b, C = "", e.changed();
      try {
        await M();
      } catch (g) {
        const L = g instanceof Error ? g.message : String(g);
        C = /Cancelled in the listening wallet/.test(L) ? "" : L, C || (x = "Not now. Nothing was signed.", Be = !0);
      } finally {
        d = null, await $r(!0);
      }
    }
  }
  const ia = () => !!(t != null && t.enabled) && t.here && (v() || !!A() && t.allowed), aa = () => ia() && !I(), Ao = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", qr = () => {
    if (I()) throw new Error(Ao());
  };
  async function wn() {
    if (!ia()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Rn = (b) => {
    const M = A();
    return b.request("listening.status", M ? { main: M } : void 0);
  };
  async function Er(b = !1) {
    o != null && o.address && (!b && e.now() - c < 3e4 || (i = await e.chain.balance(o.address), c = e.now(), await U(b)));
  }
  async function U(b = !1) {
    const M = pt();
    if (!(!dt() || !M || (o == null ? void 0 : o.state) !== "unlocked") && !(!b && (u == null ? void 0 : u.for) === M && e.now() - u.at < 3e4))
      try {
        u = { for: M, value: await e.chain.balance(M), at: e.now() };
      } catch {
      }
  }
  async function xt(b) {
    if ((D !== b || e.now() - fe >= 6e4) && (F = await e.links(b), D = b, fe = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === b) return;
    const M = `${b}:${o.address}`;
    K === M && T || (T = F.find((g) => g.listening === o.address) ?? null, K = M);
  }
  async function Fn() {
    const b = o == null ? void 0 : o.address;
    if (!v() || !b || o != null && o.linked || !e.funder || w || !i || i <= 0n) return;
    const M = de(b);
    if (M != null && M.ok && M.funder) return;
    const g = M != null && M.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, E - 1), 30 * 6e4);
    if (!(te && te.for === b && e.now() - te.at < g)) {
      w = !0;
      try {
        te = { for: b, res: await e.funder(b), at: e.now() };
      } catch {
        te = { for: b, res: { ok: !1 }, at: e.now() };
      } finally {
        w = !1;
      }
      E = te.res.ok ? 0 : E + 1;
    }
  }
  async function ui() {
    const b = o == null ? void 0 : o.address;
    if (!(!v() || !b || o != null && o.linked || !e.mainOf || W) && !(R && R.for === b && (R.ok || e.now() - R.at < 6e4))) {
      W = !0;
      try {
        R = { for: b, main: await e.mainOf(b), ok: !0, at: e.now() };
      } catch {
        R = { for: b, main: null, ok: !1, at: e.now() };
      } finally {
        W = !1;
      }
    }
  }
  async function ca() {
    const b = o == null ? void 0 : o.address;
    if (!(!b || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (H == null ? void 0 : H.for) === b) && e.store.get(Ne("created", b)) !== "1")
      try {
        H = { for: b, unused: await e.chain.confirmedNonce(b) === 0n };
      } catch {
      }
  }
  async function us() {
    var z;
    const b = o == null ? void 0 : o.address;
    if (!b) return !1;
    let M, g = !1;
    const L = /* @__PURE__ */ new Map();
    for (const q of at())
      try {
        const Oe = await e.chain.transaction(q.txid);
        if (!Oe) {
          if (re.add(q.txid), e.now() - q.created > 15 * 6e4 && !L.has(q.address) && L.set(q.address, await e.chain.confirmedNonce(q.address)), M = L.get(q.address), M !== void 0 && M > BigInt(q.nonce)) {
            X({ ...q, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((q.status === "unknown" || q.status === "signed") && q.raw)
            try {
              await e.chain.broadcast(q.raw, q.txid), X({ ...q, status: "pending" });
            } catch (We) {
              Sa(We) && X({ ...q, status: "failed", note: We.message, raw: void 0 });
            }
          continue;
        }
        re.delete(q.txid);
        const me = String(Oe.tx_status);
        if (me === "success" && Oe.canonical !== !1 && Oe.is_unanchored === !1) {
          if (X({ ...q, status: "confirmed", confirmedAt: e.now(), actualFee: String(Oe.fee_rate ?? q.fee), raw: void 0 }), g = !0, q.kind === "like" && (k = !0, q.status !== "confirmed" && typeof q.liked == "boolean"))
            try {
              (z = e.likeConfirmed) == null || z.call(e, q.song, q.liked);
            } catch {
            }
        } else me.startsWith("abort_") || me.startsWith("dropped_") ? X({ ...q, status: "failed", note: me, raw: void 0 }) : q.status !== "pending" && X({ ...q, status: "pending" });
      } catch {
      }
    for (const q of dt() ? [b, pt()] : [b]) {
      const Oe = $e(q);
      if (Oe)
        try {
          const me = await e.chain.transaction(Oe.txid), We = String((me == null ? void 0 : me.tx_status) ?? "");
          (We === "success" && me.is_unanchored === !1 || We.startsWith("abort_") || We.startsWith("dropped_") || !me && e.now() - Oe.at > 2 * 36e5) && (Ye(null, q), We === "success" && Et(2e4), c = -1 / 0, u = null, /on its way/i.test(x) && (x = ""));
        } catch {
        }
    }
    return g;
  }
  async function $r(b = !1) {
    var M;
    try {
      const g = A();
      if ((b || !t || r !== g || e.now() - n > 3e5) && (t = await e.config(g), n = e.now(), r = g), !t.enabled || !t.here || !v() && (!g || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ce && fi(), e.changed();
        return;
      }
      await wn(), o = await Rn(s), I() && o.state === "unlocked" && (Cn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Rn(s)), g && t.allowed && await xt(g), (o == null ? void 0 : o.state) !== "unlocked" && Xo.clear(), await ds().catch(() => {
      }), await Er(b), await Fn(), await ui(), await ca(), await Se(), await Ee(), await us() && await Er(!0), await U(), await cc(), j = 0;
    } catch {
      j++;
    }
    if (Ar() === "locked" ? qo() : ce && fi(), k) {
      k = !1;
      try {
        (M = e.likesChanged) == null || M.call(e);
      } catch {
      }
    }
    e.changed(), pn.length && !oo && io();
  }
  const Eo = (b) => Ne("backup-sent", b), Xo = /* @__PURE__ */ new Map(), di = 10 * 6e4;
  async function ds() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || ke("backupProof") || !s) return;
    const b = o.root ?? o.address;
    if (b) {
      if (o.backedUp) {
        if (e.store.get(Eo(b)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(Eo(b), "1");
        return;
      }
      if (!(e.now() - (Xo.get(b) ?? -1 / 0) < di)) {
        Xo.set(b, e.now());
        try {
          const M = await e.backups.get(b);
          if (!M) return;
          await s.request("listening.restoreBackup", M), o = await Rn(s), o.backedUp && (e.store.set(Eo(b), "1"), x = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (M) {
          throw Xo.delete(b), M;
        }
      }
    }
  }
  async function ac(b) {
    const M = o == null ? void 0 : o.root;
    if (!M || o != null && o.slot || !(o != null && o.address) || ke("slots")) return;
    const g = Number(e.store.get(Ne("slot", M)));
    if (!(!Number.isSafeInteger(g) || g < 1))
      try {
        const { balance: L } = await e.chain.account(o.address);
        if (L >= $n + jn(et())) return;
        await b.request("listening.openSlot", { slot: g }), o = await Rn(b), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function $o(b, M) {
    var q;
    qr();
    const g = !(o != null && o.address) || ye(o.address), L = o != null && o.linked ? (q = e.nameOf) == null ? void 0 : q.call(e, o.linked) : void 0;
    await b.request("listening.unlock", { mode: "unlock", terms: g ? kt() : void 0, anyPasskey: M, ...A() ? { main: A() } : {}, ...L ? { label: L } : {} }), o = await Rn(b), g && (ye(o.address) ? await Gr() : await b.request("listening.stop")), await ac(b), Dt(g ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const z = S;
    S = null, z && e.now() - z.at < 12e4 && setTimeout(() => void $r(!0).then(() => Kn(z)), 0);
  }
  function qo() {
    ce || d || Be || Me >= 3 || !s || !(o != null && o.address) || (ce = !0, Xt = (async () => {
      try {
        await $o(s, !1), Me = 0;
      } catch (b) {
        const M = b instanceof Error ? b.message : String(b);
        /Cancelled in the listening wallet/.test(M) ? Ze || (Be = !0, Dt("Not now. Nothing was signed.")) : /did not answer/.test(M) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Me++, C = M);
      } finally {
        ce = !1;
        const b = Ze;
        Ze = null, b ? await b() : await $r(!0);
      }
    })());
  }
  async function fi(b) {
    ce && (Ze = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Xt), b && await b(), e.changed();
  }
  const kt = () => ({
    fee: et().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: rs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function Gr() {
    if (!(o != null && o.address)) return !1;
    if (P || (P = await e.tabLock(o.address)), !P)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function fs(b, M) {
    const g = o.address, { balance: L, nonce: z } = M ?? await e.chain.account(g);
    i = L;
    const q = await s.request("listening.prepareReturn", {
      mode: b.mode,
      balance: L.toString(),
      nonce: z.toString(),
      fee: gc.toString(),
      ...b.amount !== void 0 ? { amount: b.amount.toString() } : {},
      ...b.linked ? {} : { destination: b.to }
    });
    if (q.recipient !== b.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const Oe = b.mode === "amount" ? b.amount : b.mode === "all" ? L - gc : L - rs - gc, me = qs(q.raw);
    if (wr(me.payload.recipient).value !== b.to || String(me.payload.amount) !== q.amount || Oe !== void 0 && q.amount !== Oe.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const We = {
      id: cf(),
      address: g,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: q.recipient,
      amount: q.amount,
      fee: q.fee,
      nonce: z.toString(),
      created: e.now(),
      status: "signed",
      raw: q.raw,
      txid: q.txid
    };
    e.validate(We), X(We);
    try {
      await e.chain.broadcast(q.raw, q.txid), X({ ...We, status: "pending" });
    } catch (Qe) {
      throw X({ ...We, status: "unknown", note: Qe.message }), Qe;
    }
    return q;
  }
  const no = bd, Br = gc;
  async function ro(b, M, g) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (ke("slots") || ke("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const L = o.slot ?? 0;
    if (b === M || ![b, M].includes(L) || ![b, M].includes(0)) throw new Error("Funds move between My player and the open album only.");
    const z = o.root ?? o.address, q = b === 0 ? z : o.address, Oe = M === 0 ? z : o.address, { balance: me, nonce: We } = await e.chain.account(q);
    if (me < g + Br + $n) throw new Error(b === 0 ? "My player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Qe = await s.request("listening.signMove", { from: b, to: M, amount: g.toString(), fee: Br.toString(), nonce: We.toString(), balance: me.toString() }), mt = qs(Qe.raw);
    if (Qe.from !== q || Qe.to !== Oe || Qe.amount !== g.toString() || wr(mt.payload.recipient).value !== Oe || String(mt.payload.amount) !== g.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const wt = {
      id: cf(),
      address: q,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: Oe,
      amount: Qe.amount,
      fee: Qe.fee,
      nonce: We.toString(),
      created: e.now(),
      status: "signed",
      raw: Qe.raw,
      txid: Qe.txid
    };
    e.validate(wt), X(wt);
    try {
      await e.chain.broadcast(Qe.raw, Qe.txid), X({ ...wt, status: "pending" });
    } catch (kn) {
      throw X({ ...wt, status: "unknown", note: kn.message }), kn;
    }
    return Ye({ txid: Qe.txid, amount: Qe.amount, at: e.now() }, Oe), Oe === z && z !== o.address ? u = null : c = -1 / 0, Qe;
  }
  let lr = !1;
  const Go = /* @__PURE__ */ new Map(), hs = (b) => Ne("float", b);
  async function cc() {
    if (lr || (o == null ? void 0 : o.state) !== "unlocked" || !dt() || ke("move") || ke("rootLike") || !o.address) return;
    const b = o.address;
    if (e.store.get(hs(b)) === "1") return;
    const M = ve();
    if (!(M != null && M.player) || M.state !== "arrived") return;
    const g = en();
    if (g === void 0 || i === void 0) return;
    if (!B(g)) {
      e.store.set(hs(b), "1");
      return;
    }
    if ($e(pt()) || Vo() || at().length || i < no * 4n + $n + Br) return;
    const L = Go.get(b);
    if (!(L && (L.n >= 3 || e.now() - L.at < 5 * 6e4))) {
      lr = !0, Go.set(b, { n: ((L == null ? void 0 : L.n) ?? 0) + 1, at: e.now() });
      try {
        await ro(o.slot ?? 0, 0, no), e.store.set(hs(b), "1");
      } catch (z) {
        console.warn("[radio] likes float not sent yet", z);
      } finally {
        lr = !1;
      }
    }
  }
  async function lc(b) {
    if (qe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (ke("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const M = await Mr().catch(() => null);
    if (!M)
      throw Ce = null, Je = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Je = !1, i = M.balance;
    const g = { balance: M.balance, nonce: M.nonce };
    if (b === "excess") {
      const me = wm(M.parts) ?? ne();
      if (!me) throw new Error("Choose where to send the excess first.");
      await fs({ mode: "excess", to: me, linked: !1 }, g), Ce = null, Dt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const L = M.steps;
    if (!L.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Ce && Ce.balance === M.balance && e.now() - Ce.at <= un && Ce.steps.length === L.length && Ce.steps.every((me, We) => me.to === L[We].to && me.mode === L[We].mode && me.send === L[We].send))) {
      Ce = {
        at: e.now(),
        balance: M.balance,
        steps: L,
        parts: M.parts,
        plan: { state: "ready", steps: L.map((me) => ({ to: me.to, kind: me.kind, send: me.send.toString() })), kept: M.tooSmall, excess: wm(M.parts) }
      }, Dt(L.length > 1 ? `This goes back in ${L.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const q = L[0], Oe = q.to ?? ne();
    if (!Oe) throw new Error("Choose where to send the rest first.");
    if (q.mode === "amount" && ke("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await fs({ mode: q.mode, to: Oe, linked: !1, ...q.mode === "amount" ? { amount: q.send } : {} }, g), Ce = null, L.length === 1 ? (be(!1), Dt("Returned ✓ Paying is off.")) : Dt(`Returned ✓ ${L.length - 1} more ${L.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function nr() {
    if (!(o != null && o.unproven)) return;
    const b = await wn();
    await b.request("listening.prove"), o = await Rn(b);
  }
  const yr = {
    forceRefresh: () => $r(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (b) => {
      if (!e.main() && !(b !== null && !Un(b))) {
        if (b === ue()) return $r(!0);
        e.store.set(he, b ?? ""), C = "", x = "", i = void 0, c = -1 / 0, u = null, await $r(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => mn("Check the listening wallet…", async () => {
      const b = await wn();
      if (ke("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (qe().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Cn(), await b.request("listening.forget"), i = void 0, o = await Rn(b), be(!1), Dt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (b) => mn("Waiting for your passkey…", async () => {
      const M = await wn(), g = !!(b != null && b.another) && !e.main() && !ke("another");
      g && (o == null ? void 0 : o.state) === "unlocked" && await M.request("listening.lock"), await M.request("listening.unlock", { mode: "create", terms: kt(), ...e.main() ? { main: e.main() } : {}, ...b != null && b.quick && !e.main() ? { quick: !0 } : {}, ...g ? { another: !0 } : {} }), o = await Rn(M), o.address && e.store.set(Ne("created", o.address), "1"), be(!0), Dt(v() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await Gr();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      pi = e.now() + hi;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (b) => {
      b ? Et() : Fe = null, e.changed();
    },
    giftSent: (b, M) => {
      !(o != null && o.address) || Ve() || (Ye({ txid: b, amount: M.toString(), at: e.now() }), c = -1 / 0, Q = null, pe && (pe = { ...pe, at: -1 / 0 }), Dt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (b) => {
      if (qr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ke("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await wn()).request("listening.bindSlot", { slot: b, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (b, M, g, L) => {
      Ye({ txid: g, amount: L.toString(), at: e.now() }, M), Q = null, await yr.openAlbum(b), Dt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (b) => mn("Opening…", async () => {
      if (qr(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ke("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || l || m) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === b) return;
      Cn(), await s.request("listening.openSlot", { slot: b }), o = await Rn(s), i = void 0, c = -1 / 0, Ce = null, Je = !1;
      const M = o.root;
      M && b > 0 && e.store.set(Ne("slot", M), String(b)), Dt(b === 0 ? "My player ✓" : "Album opened ✓");
    }),
    unlock: (b = !1) => {
      const M = () => mn("Waiting for your passkey…", async () => $o(await wn(), b));
      return ce ? b ? ke("cancel") ? (Dt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : fi(async () => {
        (Ar() === "locked" || Ar() === "intro") && await M();
      }) : Xt : M();
    },
    link: () => mn("Sign in your wallet…", async () => {
      qr();
      const b = e.main();
      if (!b || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const M = (await e.links(b)).find((g) => g.listening === o.address);
      if (M)
        await s.request("listening.link", { main: b, issued: M.issued, mainSignature: M.mainSignature });
      else {
        const g = { main: b, listening: o.address, issued: e.now() }, L = await e.signWithMain(b, wL(g)), z = await s.request("listening.link", { main: b, issued: g.issued, mainSignature: L });
        await e.saveLink({ ...g, mainSignature: L, listeningSignature: z.listeningSignature }), fe = -1 / 0;
      }
      Dt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await mn("One more passkey check…", nr), !(o != null && o.unproven)) : !0,
    deposit: () => mn("Approve the deposit in your wallet…", async () => {
      qr(), await nr();
      const b = e.main();
      if (!b || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (Ve()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Mt()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await Er(!0);
      const M = nf(i ?? 0n);
      if (M <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      O = await e.deposit(b, o.address, M), O && Ye({ txid: O, amount: M.toString(), at: e.now() }), Dt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => mn("Approve the top-up in your wallet…", async () => {
      qr(), await nr();
      const b = e.main(), M = pt();
      if (!b || !M) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if ($e(M)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const g = await e.chain.balance(M);
      dt() ? u = { for: M, value: g, at: e.now() } : (i = g, c = e.now());
      const L = nf(g);
      if (L <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const z = await e.deposit(b, M, L);
      z && Ye({ txid: z, amount: L.toString(), at: e.now() }, M), Dt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from My player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (b) => mn("Adding plays…", async () => {
      if (qr(), !dt()) throw new Error("Open the album you want to add plays to first.");
      if (!iu.includes(b)) throw new Error("Choose one of the amounts offered.");
      const M = sT(b, et());
      if (h || l || m) throw new Error("Still sending a payment. Try again in a moment.");
      if (at().length || Ve()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await ro(0, o.slot ?? 0, M), Dt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => mn("Confirm in the listening wallet…", async () => {
      if (!aa()) throw new Error("Connect your wallet first.");
      await Gr(), await s.request("listening.approveSession", kt()), be(!0), Dt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => mn("Clearing…", async () => {
      for (const b of oe())
        await e.chain.transaction(b.txid) || X({ ...b, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Dt("Cleared ✓");
    }),
    switchOff: () => mn("Switching off…", async () => {
      Cn(), await (s == null ? void 0 : s.request("listening.stop")), be(!1), Dt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => mn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const b = await wn(), M = await b.request("listening.backup");
      o = await Rn(b);
      const g = o.root ?? o.address;
      M != null && M.proof && g && e.backups && await e.backups.save(M.proof).then(() => e.store.set(Eo(g), "1"), () => {
      }), Dt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (b, M) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ke("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await wn()).request("listening.signShelf", { action: b, ...M ? { release: M } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (b, M, g) => {
      var z, q;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (g.plays && g.plays !== "0" && ke("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const L = M ?? {};
      if (((z = L.notes) != null && z.liner || (q = L.songNotes) != null && q.length || L.humanMade) && ke("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        return await (await wn()).request("listening.signEdition", { mode: b, content: M, terms: g });
      } finally {
        d = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (b, M, g) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        return await (await wn()).request("listening.signEditionStatement", { kind: b, content: M, ...g !== void 0 ? { note: g } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !ke("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (b, M, g, L) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        return await (await wn()).request("listening.signListener", { action: b, wallet: M, ...g ? { name: g } : {}, ...L !== void 0 ? { issued: L } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: () => (o == null ? void 0 : o.state) === "unlocked" && !ke("compilation"),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (b, M) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ke("compilation")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        return await (await wn()).request("listening.signCompilation", { definition: b, ...M ? { wallets: M } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ke("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await wn()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      Le = null, await Ee(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (b) => mn("Confirm in the listening wallet…", async () => {
      var We, Qe, mt, wt;
      const M = _e();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !M) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (ke("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (ee(M)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || l || m || at().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await Gr();
      const g = await e.awardNote(M, b), { balance: L, nonce: z } = await e.chain.account(M);
      if (L < wa) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const Oe = await (await wn()).request("listening.signAward", {
        cls: g.cls,
        number: g.number,
        plays: g.plays,
        record: g.record,
        signature: g.signature,
        fee: wa.toString(),
        nonce: z.toString(),
        balance: L.toString()
      }), me = qs(Oe.raw);
      if (Oe.hero !== M || Oe.number !== g.number || ((Qe = (We = me.payload) == null ? void 0 : We.functionName) == null ? void 0 : Qe.content) !== "claim" || ((wt = (mt = me.payload) == null ? void 0 : mt.contractName) == null ? void 0 : wt.content) !== RL.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(Oe.raw, Oe.txid), e.store.set(gt(M), JSON.stringify({ txid: Oe.txid, at: e.now() })), c = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Dt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (b) => mn("Confirm in the listening wallet…", async () => {
      var Qe, mt, wt;
      const M = _e(), g = ae();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !M) throw new Error("Unlock your player first.");
      if ((g == null ? void 0 : g.state) !== "claimed" || g.inscription === void 0) throw new Error("There is no record to send yet.");
      if (g.holds === !1) throw new Error("This record has already been sent.");
      if (g.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (G(M)) throw new Error("Your record is already on its way.");
      const L = b.trim();
      if (!Un(L)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (L === M) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ke("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || l || m || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Gr();
      const { balance: z, nonce: q } = await e.chain.account(M);
      if (z < wa) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const me = await (await wn()).request("listening.signSendRecord", { inscription: g.inscription, recipient: L, fee: wa.toString(), nonce: q.toString(), balance: z.toString() }), We = qs(me.raw);
      if (me.from !== M || me.recipient !== L || me.inscription !== g.inscription || ((mt = (Qe = We.payload) == null ? void 0 : Qe.functionName) == null ? void 0 : mt.content) !== "transfer" || wr((wt = We.payload.functionArgs) == null ? void 0 : wt[2]).value !== L)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set($(M), JSON.stringify({ txid: me.txid, at: e.now() })), c = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Dt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (b, M) => mn("Confirm in the listening wallet…", async () => {
      var mt, wt, kn, zn;
      const g = _e();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !g) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(b) || b < 0) throw new Error("That cannot be sent.");
      if (J(g)[String(b)]) throw new Error("That is already on its way.");
      const L = String(M ?? "").trim();
      if (!Un(L)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (L === g) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ke("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || l || m || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await Gr();
      const { balance: z, nonce: q } = await e.chain.account(g);
      if (z < wa) throw new Error("Your player needs a little STX for the network fee.");
      const me = await (await wn()).request("listening.signSendRecord", { inscription: b, recipient: L, fee: wa.toString(), nonce: q.toString(), balance: z.toString() }), We = qs(me.raw);
      if (me.from !== g || me.recipient !== L || me.inscription !== b || ((wt = (mt = We.payload) == null ? void 0 : mt.functionName) == null ? void 0 : wt.content) !== "transfer" || wr((kn = We.payload.functionArgs) == null ? void 0 : kn[0]).value !== String(b) || wr((zn = We.payload.functionArgs) == null ? void 0 : zn[2]).value !== L)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set(se(g), JSON.stringify({ ...J(g), [String(b)]: { txid: me.txid, at: e.now(), to: L } }));
      const Qe = ae();
      (Qe == null ? void 0 : Qe.state) === "claimed" && Qe.inscription === b && (e.store.set($(g), JSON.stringify({ txid: me.txid, at: e.now() })), pe && (pe = { ...pe, at: -1 / 0 })), c = -1 / 0, Dt(`#${b} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("My player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (b, M) => {
      var q, Oe;
      const g = _e();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !g) throw new Error("Unlock your player first (under You).");
      if (ke("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (h || l || m || at().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      if (b.shares && ke("perSong")) throw new Error("The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.");
      const L = BigInt(b.amount), z = b.shares ? gm(su(b.shares, b.memo).length) : b.split ? af : sf;
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        await Gr();
        const { balance: me, nonce: We } = await e.chain.account(g);
        if (me < L + z) {
          const rr = (Io) => Jr(Io).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${rr(me)} STX: this costs ${rr(L)} STX plus a ${rr(z)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const mt = await (await wn()).request("listening.signPurchase", {
          order: b.order,
          ...M ? { title: M } : {},
          to: b.to,
          amount: b.amount,
          memo: b.memo,
          ...b.shares ? { shares: b.shares } : b.split ? { split: b.split } : {},
          fee: z.toString(),
          nonce: We.toString(),
          balance: me.toString()
        }), wt = qs(mt.raw), kn = mt.from === g && mt.to === b.to && mt.amount === b.amount, zn = (rr) => {
          var Io, ua, co;
          return ((ua = (Io = wt.payload) == null ? void 0 : Io.functionName) == null ? void 0 : ua.content) === "send-many" && `${Ws(wt.payload.contractAddress)}.${(co = wt.payload.contractName) == null ? void 0 : co.content}` === rr;
        }, ao = () => {
          try {
            const rr = wr(wt.payload.functionArgs[0]).value, Io = su(b.shares, b.memo), ua = (co) => new TextDecoder().decode(Uint8Array.from((co.replace(/^0x/, "").match(/../g) ?? []).map((gs) => parseInt(gs, 16))));
            return rr.length === Io.length && Io.every((co, gs) => rr[gs].value.to.value === co.to && String(rr[gs].value.ustx.value) === co.ustx.toString() && ua(String(rr[gs].value.memo.value)) === co.memo);
          } catch {
            return !1;
          }
        }, yi = b.shares ? zn(b.shares.contract) && ao() : b.split ? zn(b.split.contract) : wr((q = wt.payload) == null ? void 0 : q.recipient).value === b.to && String((Oe = wt.payload) == null ? void 0 : Oe.amount) === b.amount;
        if (!kn || !yi) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(mt.raw, mt.txid), c = -1 / 0, mt.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => en(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!_e() && !ke("payFromPlayer"),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (b) => typeof b == "boolean" ? b ? af : sf : b.shares ? gm(su(b.shares, b.memo ?? "").length) : b.split ? af : sf,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const b = _e();
      return b ? J(b) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (b, M, g = {}) => {
      var q;
      const L = _e();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !L) throw new Error("Unlock your player first.");
      if (ke("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const z = String(M ?? "").trim();
      if (!Un(z)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (z === L) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", C = "", e.changed();
      try {
        const me = await (await wn()).request("listening.signGive", { release: b, to: z, ...g });
        if (((q = me == null ? void 0 : me.request) == null ? void 0 : q.release) !== b || me.request.to !== z || me.request.from !== L) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return me;
      } finally {
        d = null, e.changed();
      }
    },
    lock: () => mn("Locking…", async () => {
      Cn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, Dt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (b) => {
      const M = String(b ?? "").trim();
      if (!(o != null && o.address)) return Dt("", "Unlock the listening wallet first.");
      if (!Un(M)) return Dt("", "Enter a standard mainnet address (it starts with SP).");
      if (M === o.address) return Dt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(V(o.address), M), Dt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(V(o.address), ""), e.changed();
    },
    returnFunds: (b) => mn("Check the return in the listening wallet…", async () => {
      if (!aa()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (ko()) return lc(b);
      const M = Ae();
      if (!M) throw new Error(v() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (M.kind !== "linked" && ke("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (qe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await fs({ mode: b, to: M.to, linked: M.kind === "linked" }), b === "all" && be(!1), Dt(b === "all" ? M.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, pn = [], ur = 10, hi = 30 * 6e4;
  let oo = !1, pi = 0;
  const so = (b) => e.now() < pi && (b === "intro" || b === "locked" || b === "link" || b === "fund" && St()), Vo = () => h || !!d || l || m, Cn = () => {
    pn.length && (pn.length = 0, e.changed());
  };
  async function gi(b) {
    if (!pn.some((M) => M.id === b.id) && !_().some((M) => M.id === b.id) && (pn.push({ ...b, at: e.now() }), pn.length > ur && pn.shift()), Vo() || qe().length) {
      const M = pn.length;
      x = `Queued ${M === 1 ? "this song" : M + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await io();
  }
  async function io() {
    if (!oo) {
      oo = !0;
      try {
        for (; pn.length; ) {
          for (; pn.length && e.now() - pn[0].at > hi; ) pn.shift();
          if (!pn.length || Vo() || await la(pn[0]) === "wait") return;
          pn.shift();
        }
      } finally {
        oo = !1, e.changed();
      }
    }
  }
  async function la(b) {
    var M;
    h = !0;
    try {
      await $r();
      const g = Ar();
      if (g === "loading" || so(g)) return "wait";
      if (g !== "ready" || !ye() || !(o != null && o.session) || o.session.playsLeft < 1 || !P) return "done";
      const L = yt();
      if (L ? _(pt()).some((wt) => ba.includes(wt.status)) : qe().length) return "wait";
      N || (await e.chain.verify(), N = !0);
      const z = L ? pt() : o.address, { balance: q, nonce: Oe } = await e.chain.account(z);
      L ? u = { for: z, value: q, at: e.now() } : (i = q, c = e.now());
      const me = await e.chain.owner(of, b.song);
      if (me === z || me === o.address || me === A()) return "done";
      const We = await s.request("listening.signPlay", {
        core: of,
        song: b.song,
        receipt: b.id,
        fee: et().toString(),
        nonce: Oe.toString(),
        balance: q.toString(),
        ...L ? { from: "root" } : {}
      }), Qe = {
        id: b.id,
        address: z,
        kind: "play",
        core: of,
        song: b.song,
        recipient: me,
        amount: "50",
        fee: et().toString(),
        nonce: Oe.toString(),
        created: e.now(),
        status: "signed",
        raw: We.raw,
        txid: We.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...b.title ? { title: String(b.title).slice(0, 120) } : {},
        ...b.artist ? { artist: String(b.artist).slice(0, 120) } : {}
      };
      e.validate(Qe), X(Qe);
      const mt = b.title ? `“${b.title}”${b.artist ? ` by ${b.artist}` : ""}` : `song #${b.song}`;
      try {
        await e.chain.broadcast(We.raw, We.txid), X({ ...Qe, status: "pending" }), x = `♪ Paid ${mt}${L ? " from your main credits" : ""}`, C = "";
      } catch (wt) {
        X({ ...Qe, status: Sa(wt) ? "failed" : "unknown", note: wt.message, ...Sa(wt) ? { raw: void 0 } : {} }), C = wt.message;
      }
      return o = await Rn(s), "done";
    } catch (g) {
      const L = g instanceof Error ? g.message : "payment unavailable";
      return (M = ve()) != null && M.player ? (x = "Payment is taking a moment: " + L, "wait") : (x = "This song played free: " + L, "done");
    } finally {
      h = !1, e.changed();
    }
  }
  function ps(b) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Ar()) || ke("like") ? !1 : (Kn(b), !0);
  }
  async function Kn(b) {
    const M = b.title ? `“${b.title}”` : `song #${b.song}`, g = (zn) => {
      var ao;
      C = zn, x = "";
      try {
        (ao = e.likeFailed) == null || ao.call(e, b.song);
      } catch {
      }
      e.changed();
    }, L = dt(), z = Ar(), q = A(), Oe = L && (z === "fund" || z === "over") ? "ready" : z, me = v() ? pt() : q;
    if (Oe === "locked") {
      S = { ...b, at: e.now() }, Dt(`Unlock to like ${M}. It sends straight after.`);
      return;
    }
    if (Oe === "wrong-wallet") return g(Ao());
    if (Oe === "link") return g("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (v() && ke("standalone")) return g("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (Oe === "fund") return g("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (Oe === "over") return g("Return the excess first: the listening wallet holds more than 1 STX.");
    if (L) {
      await U(!0);
      const zn = en();
      if (B(zn))
        return e.changed(), g(Ou);
    }
    if (Oe !== "ready" || !me) return g("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return g("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!P) return g("Pay-per-play is running in another tab. Like from that tab.");
    const We = _(pt()).find((zn) => zn.kind === "like" && zn.song === b.song);
    if (We && ba.includes(We.status))
      return g(`Your last like for ${M} is still on its way. It can change again once it confirms.`);
    if (l) return g("One like at a time: your last one is still being sent.");
    if ((We == null ? void 0 : We.status) === "confirmed" && e.now() - (We.confirmedAt ?? 0) < aT)
      return g(`Your like for ${M} has only just confirmed. Try again in a moment.`);
    let Qe;
    m = !0;
    try {
      Qe = e.likeState ? (await e.likeState(me, b.song)).by : b.likedBy ?? [];
    } catch {
      Qe = b.likedBy;
    } finally {
      m = !1;
    }
    if (!Qe) return g(`Could not check ${M} right now. Try the heart again.`);
    const mt = pt(), kn = ((We == null ? void 0 : We.status) === "confirmed" && typeof We.liked == "boolean" && e.now() - (We.confirmedAt ?? We.created) < 5 * 6e4 ? We.liked : void 0) ?? Qe.includes(mt);
    if (!kn && Qe.some((zn) => zn !== mt)) return g(v() ? `${M} was liked from another wallet of yours. Unlike it there.` : `${M} was liked from your main wallet${Qe.includes(q) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await Yo({ song: b.song, liked: !kn, title: b.title, artist: b.artist });
  }
  async function Yo(b) {
    var L, z, q;
    if (l) {
      Dt("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const M = b.title ? `“${b.title}”${b.artist ? ` by ${b.artist}` : ""}` : `song #${b.song}`, g = e.wait ?? ((Oe) => new Promise((me) => setTimeout(me, Oe)));
    try {
      Dt(`${b.liked ? "Liking" : "Unliking"} ${M}…`);
      const Oe = e.now() + 12e4;
      for (; h || (dt() ? _(pt()).some((kn) => ba.includes(kn.status)) : qe().length); ) {
        if (e.now() > Oe) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await g(5e3), await $r(!0);
      }
      if (!dt() && Ar() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const me = pt(), { balance: We, nonce: Qe } = await e.chain.account(me);
      if (dt() ? u = { for: me, value: We, at: e.now() } : (i = We, c = e.now()), B(We)) throw new Error(Ou);
      const mt = await s.request("listening.signLike", {
        song: b.song,
        liked: b.liked,
        fee: rt().toString(),
        nonce: Qe.toString(),
        balance: We.toString()
      }), wt = {
        id: cf(),
        address: me,
        kind: "like",
        core: 0,
        song: b.song,
        liked: b.liked,
        recipient: "",
        amount: "0",
        fee: rt().toString(),
        nonce: Qe.toString(),
        created: e.now(),
        status: "signed",
        raw: mt.raw,
        txid: mt.txid,
        ...b.title ? { title: String(b.title).slice(0, 120) } : {},
        ...b.artist ? { artist: String(b.artist).slice(0, 120) } : {}
      };
      e.validate(wt), X(wt);
      try {
        await e.chain.broadcast(mt.raw, mt.txid), X({ ...wt, status: "pending" }), x = `${b.liked ? "♥ Liked" : "Unliked"} ${M}`, C = "";
        try {
          (L = e.likeSent) == null || L.call(e, b.song, b.liked);
        } catch {
        }
      } catch (kn) {
        if (X({ ...wt, status: Sa(kn) ? "failed" : "unknown", note: kn.message, ...Sa(kn) ? { raw: void 0 } : {} }), C = kn.message, Sa(kn)) try {
          (z = e.likeFailed) == null || z.call(e, b.song);
        } catch {
        }
      }
      o = await Rn(s);
    } catch (Oe) {
      C = "Like not sent: " + (Oe instanceof Error ? Oe.message : "the listening wallet is unavailable");
      try {
        (q = e.likeFailed) == null || q.call(e, b.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), io();
    }
  }
  return { snapshot: sa, refresh: $r, onListened: gi, heart: ps, toggleLike: Kn, ...yr };
}
const nx = ["Connect", "Passkey", "Link & fund", "Listen"], rx = ["Passkey", "Add 1 STX", "Listen"], Uh = (e) => e ? rx : nx;
function lT(e) {
  if (e.solo) return uT(e);
  const t = nx.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function uT(e) {
  const t = rx.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function dT(e, t) {
  return !t || t.at >= Uh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const fT = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, hT = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function bm(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !hT(r.id)));
}
const pT = {}, gT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, yT = (e) => {
  const t = pT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, mT = (e) => `/hiro/${e}`, wT = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, ox = (e) => {
  const t = yT(e);
  if (t)
    return [wT(t)];
  const n = gT[e];
  return typeof window < "u" ? [`${window.location.origin}${mT(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, bT = {}, Sm = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, ST = "xtrata.log.enabled", xT = "xtrata.log.level", kT = "xtrata.log.tags", vT = "xtrata.log.dedupe", Pl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, AT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, ET = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, $T = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, IT = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, CT = () => {
  const e = bT ?? {}, t = Pl(ST) ?? e.VITE_LOG_ENABLED, n = Pl(xT) ?? e.VITE_LOG_LEVEL, r = Pl(kT) ?? e.VITE_LOG_TAGS, s = Pl(vT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: AT(t),
    level: ET(n) ?? "warn",
    tags: IT(r),
    dedupe: $T(s)
  };
}, LT = (e, t, n) => !e.enabled || Sm[n] < Sm[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), sx = (e, t, n, r) => {
  const s = CT();
  if (!LT(s, t, e) || BT(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, mc = /* @__PURE__ */ new Set();
let xm = null;
const TT = 800, NT = (e) => e.replace(/\s+/g, " ").trim(), MT = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${NT(n)}`
].join("|"), BT = (e, t, n, r, s) => {
  if (xm !== e && (mc.clear(), xm = e), !e || t === "debug")
    return !1;
  const o = MT(t, n, r);
  return mc.has(o) ? !0 : (mc.add(o), mc.size > TT && mc.clear(), !1);
}, Hh = (e, t, n) => sx("debug", e, t, n), km = (e, t, n) => sx("warn", e, t, n), lg = {}, PT = "https://explorer.hiro.so", _T = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, OT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, UT = (e) => {
  const t = lg;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, HT = (e) => {
  const t = lg;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, DT = () => "/explorer", FT = (e) => `/bnsv2/${e}`, ix = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, jT = (e) => {
  const t = UT(e);
  return t ? [ix(t)] : typeof window < "u" ? [`${window.location.origin}${DT()}`] : [PT];
}, RT = (e) => {
  const t = lg, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : OT[e];
}, zT = (e) => {
  const t = HT(e);
  if (t)
    return [ix(t)];
  const n = _T[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${FT(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, XT = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, qT = "v5", GT = (e) => e.trim().toLowerCase(), ax = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return XT.test(n) ? n : null;
}, VT = (e) => `xtrata.bns.${qT}.${e.network}.${e.kind}.${GT(
  e.value
)}`, YT = (e) => e.replace(/\/+$/, ""), KT = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), vm = (e) => {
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
}, xa = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, WT = (e) => {
  var u, d;
  let t;
  try {
    t = wr(pC(e));
  } catch {
    return null;
  }
  const n = xa(t);
  if (!n || n.success === !1)
    return null;
  const r = xa(n.value), s = xa(r == null ? void 0 : r.value), o = xa(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = vm((u = xa(o.name)) == null ? void 0 : u.value), c = vm((d = xa(o.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : ax(`${i}.${c}`);
}, JT = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${YT(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [TS(dS(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : WT(o.result);
}, ZT = async (e) => {
  const t = e.address.trim();
  if (!ti(t))
    return null;
  const n = RT(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of ox(e.network))
    try {
      return await JT({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return Hh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: KT(r)
  }), null;
}, QT = 2, lf = 2, eN = 400, tN = 1200, nN = 120, rN = 1e4, oN = 3, cx = 1e4, sN = 6e4, Am = 6 * 60 * 60 * 1e3, iN = (e) => new Promise((t) => {
  setTimeout(t, e);
}), ri = (e) => {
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
class Qa extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    wi(this, "retryAfterMs");
    wi(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const lx = (e) => {
  const t = ri(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, aN = (e) => {
  const n = ri(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, cN = (e) => {
  const t = ri(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, ux = (e) => {
  if (e instanceof Qa || lx(e) || cN(e))
    return !0;
  const t = aN(e);
  return t !== null && t >= 500 && t < 600;
}, Em = /* @__PURE__ */ new Map(), lN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, ug = (e) => {
  const t = Em.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: cx
  };
  return Em.set(e, n), n;
}, Dh = (e) => Math.max(0, ug(e).backoffUntil - Date.now()), $m = (e) => Dh(e) > 0, uN = (e) => {
  const t = ug(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = cx;
}, dN = (e, t) => {
  if (!ux(t))
    return;
  const n = ug(e), r = Date.now();
  r - n.failureWindowStart > rN && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < oN) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    sN,
    Math.floor(n.backoffMs * 1.6)
  )));
}, fN = (e, t, n) => {
  const r = t ? Math.max(n, tN) : n, s = Math.floor(Math.random() * nN);
  return r * Math.pow(2, e) + s;
};
let _l = 0;
const Im = [], hN = async (e) => new Promise((t, n) => {
  const r = () => {
    _l += 1, e().then(t).catch(n).finally(() => {
      _l = Math.max(0, _l - 1);
      const s = Im.shift();
      s && s();
    });
  };
  if (_l < QT) {
    r();
    return;
  }
  Im.push(r);
}), dg = async (e) => {
  var r;
  const t = lN(e.context);
  if ($m(t))
    throw new Qa(Dh(t), t);
  let n = null;
  for (let s = 0; s <= lf; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await hN(e.task);
      return uN(t), o;
    } catch (o) {
      n = o;
      const i = lx(o);
      if (dN(t, o), (i || s >= lf) && Hh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: ri(o)
      }), s >= lf)
        break;
      const c = fN(s, i, eN);
      await iN(c);
    }
  }
  throw Hh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: ri(n)
  }), n && ux(n) && $m(t) ? new Qa(Dh(t), t) : n instanceof Error ? n : new Error(ri(n));
}, Ol = "bnsv2-api", Cm = "hiro-names-api", uf = "explorer-html", Lm = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Tm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Nm = /\b(S[PTMN][A-Z0-9]{38})\b/g, dx = (e) => e.replace(/\/+$/, ""), Ti = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return ti(n) ? n : null;
}, pN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Lm.lastIndex = 0;
  let n = null;
  for (; (n = Lm.exec(e)) !== null; ) {
    const o = Ti(n[1] ?? "");
    o && t.add(o);
  }
  Tm.lastIndex = 0;
  let r = null;
  for (; (r = Tm.exec(e)) !== null; ) {
    const o = Ti(r[1] ?? "");
    o && t.add(o);
  }
  Nm.lastIndex = 0;
  let s = null;
  for (; (s = Nm.exec(e)) !== null; ) {
    const o = Ti(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, Nc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, fx = (e) => {
  const t = Nc(e);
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
    const i = Ti(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = Ti(o);
      if (d)
        return d;
      const h = o.trim();
      if (h.startsWith("{") && h.endsWith("}") || h.startsWith("[") && h.endsWith("]"))
        try {
          return r(JSON.parse(h));
        } catch {
          return null;
        }
      return null;
    }
    if (Array.isArray(o)) {
      for (const d of o) {
        const h = r(d);
        if (h)
          return h;
      }
      return null;
    }
    const i = Nc(o);
    if (!i)
      return null;
    const c = [
      i.owner,
      i.address,
      i.owner_address,
      i.principal,
      i.stx,
      i.stacks,
      i.stacks_address,
      i.stacksAddress
    ];
    for (const d of c) {
      if (typeof d != "string")
        continue;
      const h = Ti(d);
      if (h)
        return h;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const h = Nc(d);
        if (!h || typeof h.address != "string")
          continue;
        const l = typeof h.network == "string" ? h.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const m = Ti(
          h.address
        );
        if (m)
          return m;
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
}, hx = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${dx(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, gN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${dx(e)}${s}${o}chain=${encodeURIComponent(
    n
  )}`, c = await fetch(i, {
    method: "GET",
    headers: { accept: "text/html,application/xhtml+xml" },
    signal: r
  });
  if (c.status === 404)
    return { status: "not-found", html: "" };
  if (!c.ok)
    throw new Error(`Explorer page lookup failed (${c.status})`);
  return { status: "ok", html: await c.text() };
}, au = /* @__PURE__ */ new Map(), df = /* @__PURE__ */ new Map(), yN = (e) => {
  const t = Date.now(), n = au.get(e);
  if (n) {
    if (t - n.updatedAt < Am)
      return n;
    au.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= Am ? (window.localStorage.removeItem(e), null) : (au.set(e, s), s);
  } catch {
    return null;
  }
}, mN = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (au.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, wN = async (e, t) => {
  const n = df.get(e);
  if (n)
    return n;
  const r = t().finally(() => df.delete(e));
  return df.set(e, r), r;
}, bN = async (e) => {
  let t = null;
  const n = ox(e.network);
  for (const r of n)
    try {
      const s = await dg({
        task: () => hx(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Cm}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = fx(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: Cm
      };
    } catch (s) {
      if (t = s, s instanceof Qa)
        break;
    }
  if (t)
    throw t;
  return null;
}, SN = async (e) => {
  let t = null;
  const n = zT(e.network);
  for (const r of n)
    try {
      const s = await dg({
        task: () => hx(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${Ol}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = Nc(s.json), i = Nc(o == null ? void 0 : o.data), c = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!c || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: Ol
        };
      const h = fx(s.json);
      return h ? {
        name: e.name,
        address: h,
        source: Ol
      } : {
        name: e.name,
        address: null,
        source: Ol
      };
    } catch (s) {
      if (t = s, s instanceof Qa)
        break;
    }
  if (t)
    throw t;
  return null;
}, xN = async (e) => {
  let t = null, n = !1;
  const r = jT(e.network);
  for (const s of r)
    try {
      const o = await dg({
        task: () => gN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${uf}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = pN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!ti(i)) {
        km("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: uf
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: uf
      };
    } catch (o) {
      if (t = o, o instanceof Qa)
        break;
      continue;
    }
  if (t)
    throw km("bns", "Explorer name lookup failed", {
      name: e.name,
      error: ri(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, kN = async (e) => {
  const t = ax(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = VT({
    network: e.network,
    kind: "name",
    value: t
  }), r = yN(n);
  return r ? r.value : wN(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await SN({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (c) {
      o = c;
    }
    if (!s)
      try {
        s = await bN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (c) {
        i = c;
      }
    if (!s)
      try {
        s = await xN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (c) {
        throw o || i || c;
      }
    if (!s) {
      const c = o ?? i;
      throw c instanceof Error ? c : new Error(ri(c));
    }
    return mN(n, s), s;
  });
};
function vN(e, t, n = {}) {
  const r = n.retryAfterMs ?? 3e4, s = n.now ?? Date.now, o = /* @__PURE__ */ new Map(), i = (c, u) => {
    u.pending = !0, u.failedAt = void 0, Promise.resolve().then(() => e(c)).then((d) => {
      u.pending = !1, d && (u.name = d, t());
    }).catch(() => {
      u.pending = !1, u.failedAt = s();
    });
  };
  return {
    get(c) {
      if (!c) return null;
      let u = o.get(c);
      return u ? !u.pending && u.name === null && u.failedAt !== void 0 && s() - u.failedAt >= r && i(c, u) : (u = { name: null, pending: !1 }, o.set(c, u), i(c, u)), u.name;
    }
  };
}
const Mm = Object.freeze({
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
}), Bm = Object.freeze({ 139: "melophonic" });
function Pm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(Mm, n) ? Mm[n] : Object.hasOwn(Bm, n) ? Bm[n] : t;
}
const _m = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Om(e, t = "") {
  return Object.hasOwn(_m, String(e)) ? _m[String(e)] : t;
}
const kc = AL, AN = "Create a prefunded Xtrata radio gift batch", EN = (e) => ({
  domain: cr({ name: zt(cg), version: zt("1"), "chain-id": On(1) }),
  message: cr({
    purpose: zt(AN),
    creator: zt(e.creator),
    count: On(e.count),
    amount: On(BigInt(e.amount)),
    label: zt(e.label),
    issued: On(e.issued),
    ...e.player ? { player: zt(e.player) } : {}
  })
}), px = (e, t, n = to) => $n + BigInt(e) * jn(n) + (t ? bd : 0n), $N = (e, t = to) => Number((ag - $n - (e ? bd : 0n)) / jn(t)), gx = (e, t) => BigInt(e) * (t + Bu);
function IN(e, t, n, r = to) {
  const s = n ? bd : 0n, o = t > $n + s ? t - $n - s : 0n, i = Number(o / jn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Mu,
    fees: BigInt(i) * r,
    reserve: $n,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Bu,
    perCopy: t + Bu,
    total: gx(e, t)
  };
}
const CN = (e) => e >= qS && e <= ag, LN = 90, Um = [30, 90], TN = "Extend my prefunded Xtrata radio gift batches; no spending permission", NN = (e) => ({
  domain: cr({ name: zt(cg), version: zt("1"), "chain-id": On(1) }),
  message: cr({ purpose: zt(TN), creator: zt(e.creator), batch: zt(e.batch), days: On(e.days), issued: On(e.issued) })
}), Mc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Ul = (e) => typeof e == "string" && Mc.some((t) => t.id === e), Ni = (e) => Mc.find((t) => t.id === e), MN = (e) => Mc.find((t) => e >= t.min) ?? Mc[Mc.length - 1];
function BN(e, t = to) {
  return MN(e <= $n ? 0 : Number((e - $n) / jn(t)));
}
const yx = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], PN = "1000 Players";
function fg(e = kc) {
  const t = [];
  for (const n of yx) {
    const r = px(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${PN} ${String(i).padStart(2, "0")}`, amount: r, deposit: gx(o, r) });
    }
  }
  return t;
}
const hg = (e = fg()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: yx.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), _N = 23 * 36e5, Hm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function ON(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < _N ? "unpaid" : "todo";
}
function UN(e, t, n) {
  var c;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: ON(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => Hm(d.state) - Hm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Dm(e, t, n = fg()) {
  var d;
  const r = n.map((h) => UN(h, e, t)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], c = hg(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const u = o && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function HN(e, t = fg()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = hg(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const h = (l = n.tiers) == null ? void 0 : l.find((m) => m.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Ni(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && c.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Fm = 1800, ff = /* @__PURE__ */ new Map();
async function mx(e) {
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
function DN(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const c = ff.get(e), u = !!c && c.until > Date.now();
    o.textContent = u ? c.label : t, o.classList.toggle("is-done", u && c.ok), o.classList.toggle("is-failed", u && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      ff.set(e, { ...c, until: Date.now() + Fm });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = c.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        ff.delete(e), s();
      }, Fm + 50);
    }
  }, o;
}
const Fr = (e, t, n, r, s) => DN(e, t, async () => await mx(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Uu() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const bi = "xtrata.radio.gift.incoming.v1", jm = (e) => "xtrata.radio.gift.mine.v1:" + e, Rm = (e) => "xtrata.radio.gift.batches.v1:" + e, ze = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Nn = (e, t, n = "") => {
  const r = ze("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, wc = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Cr = (e) => Jr(e).replace(/\.?0+$/, "");
function FN(e) {
  let t = null;
  const n = ($) => [5e3, 1e4, 2e4, 3e4][$] ?? 6e4, r = (() => {
    try {
      const $ = new URL(location.href), G = new URLSearchParams($.hash.slice(1)).get("gift") ?? $.searchParams.get("gift");
      return G !== null && ($.searchParams.delete("gift"), history.replaceState(null, "", $.pathname + ($.search || ""))), dm(G) ? G : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const $ = JSON.parse(e.store.get(bi) || "null");
      return dm($ == null ? void 0 : $.code) ? $.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(bi, JSON.stringify({ code: o, at: e.now() }));
    let $ = 0;
    const G = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (se) => {
      const J = await se.json().catch(() => ({}));
      if (se.status === 404) {
        e.store.set(bi, null), t = { ...t, error: (J == null ? void 0 : J.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!se.ok) throw new Error("busy");
      const ee = J;
      t = { ...t, view: ee, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(ee.status) && e.store.set(bi, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void G(), n($++)));
    });
    G();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, c = () => {
    const $ = t == null ? void 0 : t.view;
    return !($ != null && $.player) || !i() ? null : { player: $.player, from: l($), plays: yc(BigInt($.amount)) };
  }, u = () => {
    const $ = t == null ? void 0 : t.view;
    return !$ || $.player || !i() ? null : { plays: yc(BigInt($.amount)), from: $.from ? e.who($.from) : null };
  }, d = () => {
    const $ = t == null ? void 0 : t.code;
    if (!$) return [];
    const G = `${location.origin}${location.pathname}#gift=${$}`;
    return [Fr("gift-pass-on", "Copy the link to pass on", () => G, "primary", e.changed)];
  }, h = () => {
    t = null, e.store.set(bi, null), e.changed();
  }, l = ($) => $.from ? e.who($.from) : $.label ? `Xtrata Radio · ${$.label}` : "Xtrata Radio";
  let m = {};
  const S = ($) => {
    if (m.box) return m.box;
    const G = ze("div", "", "ppp-gift-check");
    m.box = G;
    const se = () => {
      const J = window.turnstile;
      !J || m.rendered || (m.rendered = !0, J.render(G, { sitekey: $, callback: (ee) => {
        m.token = ee, e.changed();
      }, "expired-callback": () => {
        m.token = void 0;
      } }));
    };
    if (window.turnstile) se();
    else {
      const J = document.createElement("script");
      J.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", J.async = !0, J.onload = se, document.head.append(J);
    }
    return G;
  }, k = ($) => {
    queueMicrotask(() => void $());
  };
  let x;
  async function C($) {
    var J, ee, Ee, ae, Se, Ie, ft, tt, yt;
    if (!t || t.claiming || !$.listening) return;
    const G = !!((J = t.view) != null && J.player);
    if (G && !$.root) return;
    t.claiming = !0, t.error = void 0, (ee = e.claiming) == null || ee.call(e, !0), e.changed();
    const se = async (Tt) => {
      const It = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: m.token, ...Tt })
      });
      return { res: It, r: await It.json().catch(() => ({})) };
    };
    try {
      let Tt = 0, It = $.listening, ut;
      if (G) {
        const un = Number((Ee = await e.json("/radio/gift/slots?root=" + encodeURIComponent($.root))) == null ? void 0 : Ee.next);
        if (!Number.isSafeInteger(un) || un < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Tt = un;
        for (let ko = 0; ; ko++) {
          const Mr = await e.album.bind(Tt);
          if (It = Mr.address, ut = await se({ wallet: It, binding: Mr }), ut.res.status === 409 && /just taken/.test(((ae = ut.r) == null ? void 0 : ae.error) || "") && ko < 5) {
            Tt += 1;
            continue;
          }
          break;
        }
      } else ut = await se({ wallet: It });
      const { res: qt, r: yn } = ut;
      if (qt.status === 503 && /sending another gift/.test((yn == null ? void 0 : yn.error) || "")) {
        t.waiting = !0, (Se = e.claiming) == null || Se.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!qt.ok) {
        const un = String((yn == null ? void 0 : yn.error) || "");
        if (qt.status === 404 || qt.status === 410 || qt.status === 409 && /already had a gift|brand-new|already have this album/.test(un))
          throw e.store.set(bi, null), new Error(un || "This gift cannot be opened.");
        if (qt.status === 429 || qt.status === 403 || qt.status === 400 && !/wallet number/i.test(un)) throw new Error(un || `Could not open the gift (${qt.status}).`);
        const Mr = /topping up/.test(un) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(un) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(un) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Mr), { retry: !0, slow: /topping up|not paid for yet/.test(un) });
      }
      t.done = !0, e.store.set(bi, null), G ? await e.album.arrived(Tt, It, yn.txid, BigInt(yn.amount)) : e.giftSent(yn.txid, BigInt(yn.amount));
    } catch (Tt) {
      const It = Tt, ut = It.name === "TypeError" || It.name === "AbortError" || It.name === "TimeoutError" || /wallet number/i.test(It.message);
      if (It.retry || ut) {
        const qt = t.tries ?? 0;
        t.tries = qt + 1, t.retry = { text: It.retry ? It.message : "Still sending your gift… the network is slow, trying again." }, (Ie = e.claiming) == null || Ie.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, It.slow ? 6e4 : n(qt));
      } else
        t.error = It.message, (ft = e.claiming) == null || ft.call(e, !1);
      m.token = void 0;
      try {
        (yt = (tt = window.turnstile) == null ? void 0 : tt.reset) == null || yt.call(tt, m.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let j = null;
  function O($) {
    if (!$.listening || !$.depositPending || $.step !== "fund")
      return j = null, [];
    if (!j || j.wallet !== $.listening || e.now() - j.at > 3e4) {
      const se = $.listening;
      j = { ...(j == null ? void 0 : j.wallet) === se ? j : {}, wallet: se, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(se)).then((J) => {
        var ee, Ee;
        (j == null ? void 0 : j.wallet) === se && (j.state = (ee = J == null ? void 0 : J.gift) == null ? void 0 : ee.state, j.problem = ((Ee = J == null ? void 0 : J.gift) == null ? void 0 : Ee.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(j.state === "sending" && j.problem)) return [];
    const G = ze("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return G.title = `Network reply: ${j.problem}`, [G];
  }
  function T($, G, se = !1) {
    var Ie, ft;
    const J = G.player, ee = BigInt(G.amount), Ee = se ? [] : [ze("p", `🎁 ${l(G)} sent you “${J.title}”${J.subtitle ? ` by ${J.subtitle}` : ""}: ${Tr(J).length} ${Tr(J).length === 1 ? "song" : "songs"} and ${yc(ee).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!$.root && ["fund", "ready", "over", "link"].includes($.step))) {
      if (se) return Ee;
      if (Ee.push(ze("p", $.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : $.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), $.step === "intro") {
        const tt = document.createElement("details");
        tt.className = "ppp-how";
        const yt = document.createElement("summary");
        yt.textContent = "How does this work?", tt.append(yt, ze("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), Ee.push(tt);
      }
      return Ee;
    }
    if ($.walletCannotAlbums)
      return Ee.push(ze("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), Ee;
    const Se = (ft = (Ie = $.gate) == null ? void 0 : Ie.gifts) == null ? void 0 : ft.turnstileSiteKey;
    return Se && !m.token ? Ee.push(ze("p", "One quick check and it is yours:", "ppp-mute"), S(Se)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => C($)), Ee.push(...K($, "Sending your album…")), Ee;
  }
  function K($, G) {
    const se = [];
    return t.claiming || t.waiting ? se.push(ze("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : G, "ppp-cyan")) : t.retry && se.push(ze("p", t.retry.text, "ppp-warn"), Nn("Try now", () => {
      clearTimeout(x), t.retry = void 0, C($);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? se.push(ze("p", "You already have this album: it is in My albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Nn("Forget this gift link here", h, "quiet")) : t.error && se.push(ze("p", t.error, "ppp-bad"), Nn("Try again", () => {
      t.error = void 0, C($);
    })), se;
  }
  const F = ($) => {
    var G;
    return !!t && !t.done && !t.error && i() && !!$.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !$.linked && !$.creditedTo && ($.createdHere || $.brandNew || !!((G = t.view) != null && G.player)) && ($.balance ?? 0n) === 0n && !$.entries.length);
  };
  function D($, G = {}) {
    var It, ut, qt, yn;
    const se = O($);
    if (!t || ["off", "elsewhere"].includes($.step)) return se;
    const J = t.view;
    if (t.error && !J) return [ze("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!J) return [ze("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return se;
    if (J.status === "claimed" || J.status === "claiming") return [ze("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(J.status)) return [ze("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (J.status === "pending-deposit") return [ze("p", `🎁 ${l(J)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (J.player) return [...T($, J, !!G.bare), ...se];
    const ee = !!$.listening && (!($.createdHere || $.brandNew) || !!$.linked || !!$.creditedTo || ($.balance ?? 0n) > 0n || $.entries.length > 0), Ee = ee ? ((It = e.claimNew) == null ? void 0 : It.call(e, $)) ?? null : null, ae = Ee ? ((ut = e.replaceOld) == null ? void 0 : ut.call(e, $)) ?? null : null;
    if (Ee && ae)
      return [
        ze("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Nn("Replace my old player", ae, "primary"),
        Nn("Keep both players", Ee, "quiet"),
        Nn("Not now", h, "quiet")
      ];
    if (Ee)
      return [
        ze("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Nn("Claim it as a new player", Ee, "primary"),
        Nn("Not now", h, "quiet")
      ];
    if (ee)
      return [ze("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Nn("Forget this gift link here", h, "quiet")];
    const Se = BigInt(J.amount), Ie = yc(Se).toLocaleString(), ft = ze(
      "p",
      `🎁 ${l(J)} sent you ${Cr(Se)} STX of on-chain music: about ${Ie} paid plays.`,
      "ppp-gift"
    ), tt = G.bare ? [] : [ft], yt = !!$.listening && ($.createdHere || $.brandNew) && !$.linked && !$.creditedTo && $.step === "fund" && ($.balance ?? 1n) === 0n && !$.depositPending && !$.entries.length, Tt = (yn = (qt = $.gate) == null ? void 0 : qt.gifts) == null ? void 0 : yn.turnstileSiteKey;
    return yt ? (Tt && !m.token ? tt.push(ze("p", "One quick check and it is yours:", "ppp-mute"), S(Tt)) : !t.claiming && !t.error && !t.waiting && !t.retry && k(() => C($)), tt.push(...K($, "Sending your gift…"))) : $.step === "intro" ? G.bare || tt.push(ze("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : $.listening && $.linked ? tt.push(ze("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Nn("Forget this gift link here", h, "quiet")) : $.listening && ($.balance ?? 0n) > 0n && tt.push(ze("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Nn("Forget this gift link here", h, "quiet")), tt;
  }
  async function fe($, G, se) {
    var J;
    try {
      const ee = await e.json("/radio/gift/for?wallet=" + encodeURIComponent($));
      if ((J = ee == null ? void 0 : ee.gift) != null && J.returnTo) return { ok: !0, funder: ee.gift.returnTo, txId: ee.gift.txid ?? void 0, amount: ee.gift.amount, distinct: 1 };
    } catch {
      if (se) return { ok: !1 };
    }
    return G();
  }
  const re = ze("div", "", "ppp-gift-fold");
  let te = 250000n, w = "", E = "";
  const R = ($) => {
    try {
      const G = JSON.parse(e.store.get(jm($)) || "[]");
      return Array.isArray(G) ? G : [];
    } catch {
      return [];
    }
  }, H = ($, G) => e.store.set(jm($), JSON.stringify(G.slice(0, 50)));
  async function W($) {
    const G = R($);
    for (const se of G)
      if (!(se.view && ["claimed", "refunded", "expired"].includes(se.view.status)))
        try {
          se.view = !se.view || se.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: se.id, ...se.txid ? { txid: se.txid } : {} }) }) : await e.json("/radio/gift?id=" + se.id), se.error = void 0;
        } catch (J) {
          se.error = J.message;
        }
    H($, G), e.changed();
  }
  async function Q($) {
    if (w) return;
    w = "Starting your gift…", E = "", e.changed();
    let G = null;
    try {
      G = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: $, amount: te.toString() }) });
      const se = R($);
      se.unshift({ id: G.id, code: G.code, amount: te.toString(), at: e.now() }), H($, se), w = "Approve the gift in your wallet…", e.changed();
      const J = await e.pay($, G.depositTo, BigInt(G.deposit), G.memo), ee = R($), Ee = ee.find((ae) => ae.id === G.id);
      Ee && (Ee.txid = J, Ee.view = { status: "pending-deposit", amount: te.toString(), source: "friend", from: $, label: "", expires: 0 }), H($, ee), E = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", W($);
    } catch (se) {
      E = se.message || "Not sent.";
    } finally {
      w = "", e.changed();
    }
  }
  const ge = ($) => "xtrata.radio.gift.players.v1:" + $, Ce = ($) => {
    try {
      const G = JSON.parse(e.store.get(ge($)) || "[]");
      return Array.isArray(G) ? G.filter((se) => se && /^[0-9a-f]{16}$/.test(se.id)) : [];
    } catch {
      return [];
    }
  };
  async function Je($, G) {
    var se;
    if (!w) {
      w = "Checking the player…", E = "", e.changed();
      try {
        const J = G.tracks.split(/[\s,]+/).filter(Boolean).map((tt) => Number(tt.replace(/^#/, ""))), ee = (G.explicit ?? "").split(/[\s,]+/).map((tt) => tt.replace(/^#/, "")).filter(Boolean).map(Number), Ee = GS({ title: G.title.trim(), subtitle: G.subtitle.trim(), tracks: J, cover: (se = G.cover) != null && se.trim() ? Number(G.cover.trim().replace(/^#/, "")) : null, ...ee.length ? { explicit: ee } : {} });
        w = "Sign in your wallet…", e.changed();
        const ae = { admin: $, hash: VS(Ee), issued: e.now() }, Se = await e.sign($, IL(ae));
        w = "Making the player…", e.changed();
        const Ie = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: Ee, request: ae, signature: Se }) }), ft = Ce($).filter((tt) => tt.id !== Ie.id);
        ft.unshift({ id: Ie.id, title: Ie.title, tracks: Ie.tracks }), e.store.set(ge($), JSON.stringify(ft.slice(0, 30))), E = `${Ie.existing ? "That player already exists" : "Player made"} ✓ “${Ie.title}” · ${Ie.tracks} songs. Pick it below for a batch.`;
      } catch (J) {
        E = J.message || "Not made.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const N = ($, G) => vL($ || location.origin + "/radio.html", G), P = ($) => {
    try {
      const G = JSON.parse(e.store.get(Rm($)) || "[]");
      return Array.isArray(G) ? G.filter((se) => se && /^[0-9a-f]{16}$/.test(se.id) && Array.isArray(se.codes)) : [];
    } catch {
      return [];
    }
  }, ce = ($, G) => e.store.set(Rm($), JSON.stringify([...G.filter((se) => se.codes.length), ...G.filter((se) => !se.codes.length)].slice(0, 80))), Be = ($) => !!$.view && $.view.status === "live" && $.view.copies.waiting + $.view.copies.claiming + $.view.copies.refunding === 0, Me = ($, G) => e.json($, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(G) });
  let Ze = 0;
  async function Xt($) {
    const G = P($);
    for (const J of G)
      if (!Be(J))
        try {
          J.view = !J.view || J.view.status === "pending-deposit" ? await Me("/radio/gift/batch/confirm", { id: J.id, ...J.txid ? { txid: J.txid } : {} }) : await e.json("/radio/gift/batch?id=" + J.id), J.error = void 0;
        } catch (ee) {
          J.error = ee.message;
        }
    try {
      const J = await e.json("/radio/gift/batches?creator=" + encodeURIComponent($));
      for (const ee of (J == null ? void 0 : J.batches) ?? []) {
        const Ee = G.find((ae) => ae.id === ee.id);
        if (Ee) {
          Ee.error || (Ee.view = ee);
          continue;
        }
        G.push({ id: ee.id, codes: [], count: ee.count, amount: ee.amount, label: ee.label, player: ee.player, depositTo: "", deposit: ee.deposit, memo: ee.memo, at: 0, view: ee });
      }
    } catch {
    }
    const se = /* @__PURE__ */ new Map();
    for (const J of P($)) (!se.has(J.id) || J.codes.length > se.get(J.id).codes.length) && se.set(J.id, J);
    for (const J of G) {
      const ee = se.get(J.id);
      ee ? se.set(J.id, { ...ee, view: J.view ?? ee.view, error: J.error, txid: ee.txid ?? J.txid, codes: ee.codes.length >= J.codes.length ? ee.codes : J.codes, depositTo: ee.depositTo || J.depositTo }) : se.set(J.id, J);
    }
    ce($, [...se.values()]), e.changed();
  }
  async function et($, G) {
    const se = P($).find((J) => J.id === G);
    if (!(!se || !se.depositTo || w)) {
      w = "Approve the payment in your wallet…", E = "", e.changed();
      try {
        const J = await e.pay($, se.depositTo, BigInt(se.deposit), se.memo), ee = P($), Ee = ee.find((ae) => ae.id === G);
        Ee && (Ee.txid = J), ce($, ee), E = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", w = "", Xt($);
      } catch (J) {
        E = `${/cancel/i.test(J.message) ? "Payment cancelled." : J.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        w = "", e.changed();
      }
    }
  }
  async function ke($, G, se, J) {
    if (w) return;
    if (!G.ok) {
      E = G.reason, e.changed();
      return;
    }
    w = "Sign in your wallet…", E = "", e.changed();
    let ee = null;
    try {
      const Ee = { creator: $, count: G.count, amount: G.amount.toString(), label: se, issued: e.now(), ...J ? { player: J } : {} }, ae = await e.sign($, EN(Ee));
      w = "Making your links…", e.changed(), ee = await Me("/radio/gift/batch", { request: Ee, signature: ae });
      const Se = P($);
      Se.unshift({ id: ee.id, codes: ee.codes, count: G.count, amount: ee.amount, label: se, player: J ?? null, depositTo: ee.depositTo, deposit: ee.deposit, memo: ee.memo, at: e.now() }), ce($, Se);
    } catch (Ee) {
      E = Ee.message || "Not made.", w = "", e.changed();
      return;
    }
    w = "", e.changed(), await et($, ee.id);
  }
  async function Ne($, G, se) {
    if (!w) {
      w = "Sign in your wallet (nothing is spent)…", E = "", e.changed();
      try {
        const J = { creator: $, batch: G, days: se, issued: e.now() }, ee = await e.sign($, NN(J));
        w = "Extending…", e.changed();
        const Ee = await Me("/radio/gift/batch/extend", { request: J, signature: ee }), ae = P($);
        for (const Se of (Ee == null ? void 0 : Ee.batches) ?? []) {
          const Ie = ae.find((ft) => ft.id === Se.id);
          Ie && (Ie.view = Se, Ie.error = void 0);
        }
        ce($, ae), E = Ee != null && Ee.extended ? `Extended ✓ ${Ee.extended === 1 ? "That batch has" : `${Ee.extended} batches have`} ${se} more days.` : "There was nothing live to extend.";
      } catch (J) {
        E = /cancel/i.test(J.message || "") ? "Cancelled. Nothing changed." : J.message || "Not extended.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const he = ($) => Math.max(0, Math.ceil(($ - e.now()) / 864e5));
  function ue($, G) {
    const se = G.filter((Ee) => {
      var ae;
      return ((ae = Ee.view) == null ? void 0 : ae.status) === "live" && Ee.view.copies.waiting > 0;
    });
    if (!se.length) return null;
    const J = Math.min(...se.map((Ee) => Ee.view.expires)), ee = ze("p", "", "ppp-batch-extend");
    ee.append(ze("span", `${se.length} live ${se.length === 1 ? "batch" : "batches"} · the first runs out in ${he(J)} days. Extend ${se.length === 1 ? "it" : "them all"}: `));
    for (const Ee of Um) {
      const ae = Nn(`+${Ee} days`, () => void Ne($, "all", Ee), "tiny");
      ae.disabled = !!w, ee.append(ae);
    }
    return ee;
  }
  const A = () => _(!!dt.value, en.value, rt.value);
  function _($, G, se) {
    const J = G === "max" ? $N($) : Number(G), ee = px(J, $), Ee = Number(se);
    return !Number.isInteger(Ee) || Ee < 1 || Ee > kc ? { ok: !1, reason: `Make 1 to ${kc} copies at a time.`, album: $, plays: J, amount: ee, count: Ee } : CN(ee) ? { ok: !0, reason: "", album: $, plays: J, amount: ee, count: Ee, bill: IN(Ee, ee, $) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: $, plays: J, amount: ee, count: Ee };
  }
  const X = () => {
    var $;
    return (($ = e.batchDays) == null ? void 0 : $.call(e)) ?? LN;
  }, ye = ($ = A()) => {
    if (!$.ok) return $.reason;
    const G = $.bill;
    return `Each copy: ${$.plays.toLocaleString()} paid plays (${Cr(G.holders)} to song holders, ${Cr(G.fees)} network fees)${$.album ? `, ${Cr(G.float)} for the album’s likes` : ""}, ${Cr(G.reserve)} kept so a listener can return what is left, + ${Cr(G.sendFee)} to send it = ${Cr(G.perCopy)} STX. ${$.count} copies = ${Cr(G.total)} STX, paid now in one payment. Copies nobody claims within ${X()} days come back to you, and you can extend that at any time.`;
  }, be = ($, G) => G.codes.map((se) => N($, se)), qe = ze("input");
  qe.type = "range", qe.min = String(qS), qe.max = String(ag), qe.step = "10000", qe.value = String(te), qe.setAttribute("aria-label", "Gift amount");
  const at = ze("p", "", "ppp-gift-amount"), Ve = Nn("", () => {
    const $ = e.main();
    $ && Q($);
  }, "primary"), $e = () => {
    at.textContent = Ye(), Ve.textContent = `Gift ${Cr(te)} STX`;
  };
  qe.oninput = () => {
    te = BigInt(qe.value), $e();
  };
  const Ye = () => `${Cr(te)} STX · about ${yc(te).toLocaleString()} paid plays · you pay ${Cr(te + Bu)} STX with the network fee`;
  $e();
  const Fe = ze("input");
  Fe.maxLength = 60, Fe.placeholder = "Title, e.g. Proof of Sound", Fe.setAttribute("aria-label", "Player title");
  const Et = ze("input");
  Et.maxLength = 80, Et.placeholder = "Artist (optional)", Et.setAttribute("aria-label", "Player subtitle");
  const Mt = ze("textarea");
  Mt.rows = 3, Mt.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Mt.setAttribute("aria-label", "Songs");
  const St = ze("input");
  St.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", St.setAttribute("aria-label", "Explicit songs");
  const pt = ze("input");
  pt.inputMode = "numeric", pt.placeholder = "Cover inscription number (optional), shown when the album loads", pt.setAttribute("aria-label", "Cover inscription");
  const dt = ze("select");
  dt.setAttribute("aria-label", "Batch album");
  const en = ze("select");
  en.setAttribute("aria-label", "Plays per copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...rf])].sort((G, se) => G - se)) en.append(wc(`${$.toLocaleString()} plays`, String($)));
  en.append(wc("Max (1 STX)", "max")), en.value = String(rf[0]);
  const rt = ze("input");
  rt.type = "number", rt.min = "1", rt.max = String(kc), rt.value = "10", rt.setAttribute("aria-label", "Copies");
  const B = ze("input");
  B.maxLength = 40, B.placeholder = "Label, e.g. Opera launch", B.setAttribute("aria-label", "Batch label");
  const oe = ze("p", "", "ppp-mute"), Z = () => {
    oe.textContent = ye();
  };
  for (const $ of [dt, en, rt])
    $.oninput = Z, $.onchange = Z;
  Z();
  let v = null, I = 0;
  async function V() {
    I = e.now();
    try {
      v = HN(await e.json("/radio/giveaway/players"));
    } catch {
      v = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const ne = ($, G) => {
    var J;
    if (((J = Dm(P($), e.now()).next) == null ? void 0 : J.n) !== G.n) {
      E = "That batch is already made. Check again.", e.changed();
      return;
    }
    ke($, _(!1, String(G.plays), String(G.count)), G.label);
  };
  function de($) {
    var ae;
    const G = Dm(P($), e.now()), se = hg(), J = ze("div", "", "ppp-drop");
    J.append(
      ze("p", `The ${se.players.toLocaleString("en-GB")} players (admin) · ${G.done} of ${se.batches} batches live`, "ppp-cyan"),
      ze("p", `${se.tiers.map((Se) => `${Se.count} ${Ni(Se.id).name}`).join(", ")}. ${se.batches} batches, ${Cr(se.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const ee = ze("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Se of G.steps) {
      const Ie = ze("li"), ft = Se.state === "live" ? "✓" : Se.state === "touched" ? "!" : Se.state === "todo" ? "○" : "…";
      if (Ie.append(ze("span", `${ft} ${Se.step.n}. ${Ni(Se.step.tier).name} · ${Se.step.count} × ${Se.step.plays.toLocaleString("en-GB")} plays · ${Cr(Se.step.deposit)} STX`, "t"), ze("span", Se.detail, Se.state === "live" ? "ppp-ok" : Se.state === "touched" ? "ppp-warn" : "ppp-mute")), Se.state === "todo" && ((ae = G.next) == null ? void 0 : ae.n) === Se.step.n) {
        const tt = Nn("Sign and pay", () => ne($, Se.step), "tiny");
        tt.disabled = !!w, Ie.append(tt);
      }
      if (Se.state === "unpaid" && Se.batch) {
        const tt = Nn("Pay now", () => void et($, Se.batch.id), "tiny");
        tt.disabled = !!w, Ie.append(tt);
      }
      ee.append(Ie);
    }
    J.append(ee);
    for (const Se of G.problems) J.append(ze("p", Se, "ppp-warn"));
    G.ready ? J.append(
      ze("p", `All ${se.batches} batches are live: ${G.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      Fr("drop-copy", `Copy the ${G.codes.length.toLocaleString("en-GB")} links`, () => G.codes.join(`
`), "tiny", e.changed)
    ) : J.append(ze("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - I > 6e4 && V(), v && J.append(ze("p", v.text, v.ok ? "ppp-ok" : "ppp-mute"));
    const Ee = Nn("Check again", () => {
      Ze = e.now(), Xt($), V();
    }, "tiny");
    return Ee.disabled = !!w, J.append(Ee), J;
  }
  function Ae($, G, se) {
    const J = G.view, ee = J == null ? void 0 : J.copies, Ee = G.error ? G.error : !J || J.status === "pending-deposit" ? G.txid ? "payment confirming…" : "waiting for your payment" : `${ee.claimed} of ${J.count} claimed${ee.refunding + ee.refunded ? ` · ${ee.refunded} refunded${ee.refunding ? `, ${ee.refunding} on their way` : ""}` : ""}`, ae = ze("li");
    if (ae.append(ze("span", `${G.label || "Batch"} · ${G.count} × ${Cr(BigInt(G.amount))} STX`, "t"), ze("span", Ee, "ppp-mute")), !G.txid && G.depositTo && (!J || J.status === "pending-deposit") && ae.append(Nn("Pay now", () => void et($, G.id), "tiny")), (J == null ? void 0 : J.status) === "live" && ee.waiting > 0) {
      ae.append(ze("span", `${he(J.expires)} days left`, "ppp-mute"));
      for (const Se of Um) {
        const Ie = Nn(`+${Se}`, () => void Ne($, G.id, Se), "tiny");
        Ie.title = `Extend this batch by ${Se} days (a signature, no payment)`, Ie.setAttribute("aria-label", `Extend ${G.label || "this batch"} by ${Se} days`), Ie.disabled = !!w, ae.append(Ie);
      }
    }
    if (G.codes.length && (J == null ? void 0 : J.status) === "live") {
      const Se = be(se, G);
      ae.append(
        Fr("batch-copy:" + G.id, "Copy all links", () => Se.join(`
`), "tiny", e.changed),
        Fr("batch-csv:" + G.id, "Copy as CSV", () => ["copy,link", ...Se.map((Ie, ft) => `${ft + 1},${Ie}`)].join(`
`), "tiny", e.changed)
      );
    } else G.codes.length || ae.append(ze("span", "links were made on another device", "ppp-mute"));
    return ae;
  }
  const le = ze("select");
  le.setAttribute("aria-label", "Plays in each copy");
  for (const $ of [.../* @__PURE__ */ new Set([50, 100, 250, ...rf])].sort((G, se) => G - se)) le.append(wc(`${$.toLocaleString()} plays`, String($)));
  le.value = "50";
  const ve = ze("input");
  ve.type = "number", ve.min = "1", ve.max = String(kc), ve.value = "10", ve.setAttribute("aria-label", "How many copies");
  const _e = ze("input");
  _e.maxLength = 40, _e.placeholder = "A note recipients see, e.g. Launch week (optional)", _e.setAttribute("aria-label", "Note for recipients");
  const pe = ze("p", "", "ppp-mute");
  function Le($, G, se) {
    const J = () => _(!0, le.value, ve.value), ee = () => {
      pe.textContent = ye(J());
    };
    for (const yt of [le, ve])
      yt.oninput = ee, yt.onchange = ee;
    ee();
    const Ee = () => (_e.value.trim() || G.title).replace(/[^ -~]/g, "").slice(0, 40), ae = Nn("Sign, pay and make links", () => {
      ke($, J(), Ee(), G.id);
    }, "primary");
    ae.disabled = !!w;
    const Se = (yt, Tt) => {
      const It = ze("label", yt);
      return It.append(Tt), It;
    }, Ie = [
      ze("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Se("Plays in each ", le),
      Se("Copies ", ve),
      _e,
      pe,
      ae
    ];
    e.now() - Ze > 3e4 && (Ze = e.now(), Xt($));
    const ft = P($).filter((yt) => yt.player === G.id);
    if (ft.length) {
      const yt = ze("ul", "", "ppp-gift-list");
      for (const Tt of ft.slice(0, 10)) yt.append(Ae($, Tt, se));
      Ie.push(yt);
    }
    const tt = ue($, P($));
    return tt && Ie.push(tt), w && Ie.push(ze("p", w, "ppp-cyan")), E && Ie.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), Ie;
  }
  function ot($) {
    var ee, Ee;
    const G = (ee = $.gate) == null ? void 0 : ee.gifts;
    if (!(G != null && G.enabled) || !G.admin || ["off", "elsewhere", "unsupported"].includes($.step)) return null;
    const se = e.main(), J = [ze("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!se)
      J.push(ze("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Nn("Connect Stacks wallet", Uu, "primary"));
    else if (G.admin) {
      const ae = ze("div", "", "ppp-gift-admin"), Se = (Tt, It) => {
        const ut = ze("label", Tt);
        return ut.append(It), ut;
      }, Ie = Ce(se);
      ae.append(
        ze("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Fe,
        Et,
        Mt,
        pt,
        St,
        Nn("Sign and make player", () => void Je(se, { title: Fe.value, subtitle: Et.value, tracks: Mt.value, cover: pt.value, explicit: St.value }))
      );
      const ft = Nn("Sign, pay and make links", () => {
        ke(se, A(), B.value.trim(), dt.value || void 0);
      });
      ft.disabled = !!w;
      const tt = dt.value;
      dt.replaceChildren(wc("No album (starter copies)", ""), ...Ie.map((Tt) => wc(`${Tt.title} · ${Tt.tracks} songs`, Tt.id))), Ie.some((Tt) => Tt.id === tt) && (dt.value = tt), Z(), ae.append(
        ze("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${X()} days unless you extend`, "ppp-cyan"),
        Se("Album ", dt),
        Se("Plays each ", en),
        Se("Copies ", rt),
        B,
        oe,
        ft
      ), e.now() - Ze > 3e4 && (Ze = e.now(), Xt(se));
      const yt = P(se);
      if (yt.length) {
        const Tt = ze("ul", "", "ppp-gift-list");
        for (const ut of yt.slice(0, 20)) Tt.append(Ae(se, ut, ((Ee = $.gate) == null ? void 0 : Ee.radioUrl) ?? null));
        ae.append(Tt);
        const It = ue(se, yt);
        It && ae.append(It);
      }
      ae.append(de(se)), J.push(ae);
    }
    return w && J.push(ze("p", w, "ppp-cyan")), E && J.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), re.replaceChildren(...J), re;
  }
  return { banner: D, funder: fe, renderFold: ot, copies: Le, liveGift: i, incomingAlbum: c, incomingStarter: u, setAside: h, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: F };
}
const jN = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function RN(e) {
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
const zN = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function XN(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = zN(o);
    return n.every((c) => i.includes(c));
  })()), s = {
    recent: (o, i) => (t.recents[i.slot] ?? 0) - (t.recents[o.slot] ?? 0) || i.slot - o.slot,
    newest: (o, i) => i.slot - o.slot,
    oldest: (o, i) => o.slot - i.slot,
    title: (o, i) => {
      var c, u;
      return (((c = o.player) == null ? void 0 : c.title) ?? "").localeCompare(((u = i.player) == null ? void 0 : u.title) ?? "") || o.slot - i.slot;
    }
  };
  return r.sort((o, i) => Number(t.pins.has(i.slot)) - Number(t.pins.has(o.slot)) || s[t.sort](o, i));
}
function qN(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const Fh = /* @__PURE__ */ new Set(), Rc = (e) => (Fh.add(e), () => {
  Fh.delete(e);
}), Hu = () => {
  for (const e of [...Fh])
    try {
      e();
    } catch {
    }
}, zm = "xtrata:al-thumb:v1:", pg = "-", bc = 96, GN = 24 * 1024 * 1024, tr = /* @__PURE__ */ new Map(), Xm = /* @__PURE__ */ new Set(), jh = [];
let hf = !1, pf;
const zc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(zm + e);
    window.localStorage.setItem(zm + e, t);
  } catch {
  }
  return null;
};
function gg(e) {
  return new Promise((t) => {
    var n;
    try {
      const r = document.createElement("canvas"), s = (n = r.getContext) == null ? void 0 : n.call(r, "2d");
      if (!s) return t(e);
      const o = new Image(), i = setTimeout(() => t(e), 8e3);
      o.onload = () => {
        clearTimeout(i);
        try {
          const c = Math.min(o.naturalWidth, o.naturalHeight);
          if (!c) return t(e);
          r.width = r.height = bc, s.fillStyle = "#143a40", s.fillRect(0, 0, bc, bc), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, bc, bc), t(r.toDataURL("image/jpeg", 0.82));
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
async function VN(e) {
  var u, d, h, l, m;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((u = t.body) == null ? void 0 : u.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((h = t.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (S) => {
    let k = 0;
    for (; ; ) {
      const x = r.slice(k).search(/<img\b/i);
      if (x < 0)
        return r = S ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const C = k + x, j = r.indexOf(">", C);
      if (j < 0)
        return r = r.slice(C), null;
      const O = r.slice(C, j + 1), T = O.match(/\bsrc="(data:image\/[^"]+)"/i);
      if (T) return T[1].replace(/&amp;/g, "&");
      const K = O.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (K) return "/inscription/" + K[1];
      k = j + 1;
    }
  }, i = (m = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : m.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: S, value: k } = await i.read();
    if (S) break;
    s += k.byteLength, r += c.decode(k, { stream: !0 });
    const x = o(!1);
    if (x)
      return await i.cancel(), x;
    if (s > GN)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function YN() {
  if (!hf) {
    hf = !0;
    try {
      for (; jh.length; ) {
        const e = jh.shift();
        if (!tr.has(e))
          try {
            const t = await VN(e);
            if (t === null) continue;
            if (!t) {
              tr.set(e, ""), zc(e, pg), Hu();
              continue;
            }
            const n = await gg(t);
            tr.set(e, n), n.startsWith("data:image/jpeg") && zc(e, n), Hu();
          } catch {
          }
      }
    } finally {
      hf = !1;
    }
  }
}
function go(e, t) {
  if (t && !tr.get(e) ? (tr.set(e, t), gg(t).then((r) => {
    r !== t && (tr.set(e, r), r.startsWith("data:image/jpeg") && zc(e, r), Hu());
  })) : t === "" && !tr.has(e) && tr.set(e, ""), tr.has(e)) return tr.get(e);
  const n = zc(e);
  if (n != null) {
    const r = n === pg ? "" : n;
    return tr.set(e, r), r;
  }
  return Xm.has(e) || (Xm.add(e), jh.push(e), pf || (pf = setTimeout(() => {
    pf = void 0, YN();
  }, 1200))), "";
}
function Hl(e) {
  if (tr.has(e)) return tr.get(e);
  const t = zc(e);
  if (t == null) return null;
  const n = t === pg ? "" : t;
  return tr.set(e, n), n;
}
const gf = /* @__PURE__ */ new Map(), yf = /* @__PURE__ */ new Set();
function $a(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : gf.has(e) ? gf.get(e) : (yf.has(e) || (yf.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    gf.set(e, t), Hu();
  }).catch(() => {
    yf.delete(e);
  })), "");
}
const ka = 12, KN = 5e3, fr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, va = (e, t, n = "") => {
  const r = fr("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function WN(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", u = "recent", d = !1, h = ka;
  const l = fr("div", "", "ppp-shelf-box");
  Rc(() => e.changed());
  const m = (H) => "xtrata.radio.shelf.pins.v1:" + H, S = (H) => "xtrata.radio.shelf.recent.v1:" + H, k = (H, W) => {
    try {
      return JSON.parse(e.store.get(H) || "null") ?? W;
    } catch {
      return W;
    }
  }, x = (H) => new Set(k(m(H), []).filter((W) => Number.isSafeInteger(W))), C = (H) => {
    const W = k(S(H), {}), Q = {};
    for (const [ge, Ce] of Object.entries(W)) Number.isSafeInteger(Number(ge)) && typeof Ce == "number" && (Q[Number(ge)] = Ce);
    return Q;
  };
  async function j(H) {
    if (!s) {
      s = !0, o = !1;
      try {
        const W = [];
        let Q = 0, ge = 0;
        for (let Ce = 0; Ce < KN / 100 + 1; Ce++) {
          const Je = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(H)}&after=${Q}&limit=100`);
          if (W.push(...RN(Je == null ? void 0 : Je.shelf)), ge = Number(Je == null ? void 0 : Je.total) || W.length, !(Je != null && Je.next) || !Number.isSafeInteger(Je.next)) break;
          Q = Je.next;
        }
        H === t && (n = W, r = ge, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const O = () => {
    i = -1 / 0;
  }, T = fr("input");
  T.type = "search", T.placeholder = "Search title, artist or #", T.setAttribute("aria-label", "Search your albums"), T.oninput = () => {
    c = T.value, h = ka, e.changed();
  };
  const K = fr("select");
  K.setAttribute("aria-label", "Sort albums");
  for (const H of jN) {
    const W = document.createElement("option");
    W.value = H.value, W.textContent = H.label, K.append(W);
  }
  K.onchange = () => {
    u = K.value, h = ka, e.changed();
  };
  const F = va("", () => {
    d = !d, h = ka, e.changed();
  }, "tiny"), D = fr("div", "", "ppp-shelf-tools");
  D.append(T, K, F);
  const fe = fr("div"), re = fr("div");
  function te(H) {
    const W = H.step === "off" || H.step === "elsewhere" ? void 0 : H.root;
    if (W !== t && (t = W, n = [], r = 0, i = -1 / 0, h = ka), !W || H.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && j(W), !n.length)
      return o ? (re.replaceChildren(fr("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), va("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(re), l) : null;
    const Q = x(W), ge = C(W), Ce = XN(n.filter((N) => {
      var P;
      return !((P = e.archived) != null && P.call(e, N.player.id));
    }), { query: c, sort: u, pinnedOnly: d, pins: Q, recents: ge });
    T.value !== c && (T.value = c), K.value = u, F.textContent = d ? "★ Pinned only" : "☆ Pinned only", F.setAttribute("aria-pressed", String(d));
    const Je = [];
    if (H.slot > 0 && Je.push(va("← My player", () => e.open(0), "quiet")), !Ce.length) Je.push(fr("p", "No album matches that.", "ppp-mute"));
    else {
      const N = fr("ul", "", "ppp-shelf-list");
      for (const P of Ce.slice(0, h)) {
        const ce = fr("li", "", P.slot === H.slot ? "now" : ""), Be = Q.has(P.slot), Me = va(Be ? "★" : "☆", () => {
          const _ = new Set(Q);
          Be ? _.delete(P.slot) : _.add(P.slot), e.store.set(m(W), JSON.stringify([..._])), e.changed();
        }, "tiny");
        Me.setAttribute("aria-label", Be ? `Unpin ${P.player.title}` : `Pin ${P.player.title}`);
        const Ze = [P.player.subtitle, `${Tr(P.player).length} ${Tr(P.player).length === 1 ? "song" : "songs"}`, P.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Xt = P.slot === H.slot, et = va(Xt ? "Playing" : "Select", () => {
          e.store.set(S(W), JSON.stringify(qN({ ...ge, [P.slot]: e.now() }))), e.open(P.slot);
        }, Xt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        et.disabled = Xt, et.setAttribute("aria-label", Xt ? `${P.player.title}, playing now` : `Open ${P.player.title}`);
        const ke = Tr(P.player)[0], Ne = P.player.cover ?? (ke == null ? void 0 : ke.id), he = Ne ? go(String(Ne)) : "", ue = fr("span", "", "ppp-shelf-art");
        if (he) {
          const _ = document.createElement("img");
          _.src = he, _.alt = "", _.decoding = "async", ue.append(_);
        } else ue.textContent = "💿";
        const A = fr("span", "", "ppp-shelf-txt");
        A.append(fr("span", P.player.title, "t"), fr("span", Ze, "ppp-mute")), ce.append(Me, ue, A, et), N.append(ce);
      }
      Je.push(N), Ce.length > h && Je.push(va(`Show more (${Ce.length - h} left)`, () => {
        h += ka, e.changed();
      }, "quiet"));
    }
    return o && Je.push(fr("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), fe.replaceChildren(...Je), l.firstChild !== D && l.replaceChildren(D, fe), l;
  }
  return { render: te, invalidate: O, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const H = C(t), W = [...n].filter((Q) => Q.player).sort((Q, ge) => (H[ge.slot] ?? 0) - (H[Q.slot] ?? 0) || ge.slot - Q.slot)[0];
    return W ? { slot: W.slot, title: W.player.title } : null;
  }, all: () => n };
}
const qm = "http://www.w3.org/2000/svg", JN = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Du(e = "", t = !1) {
  const n = document.createElementNS(qm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of JN) {
    const o = document.createElementNS(qm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const Ht = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Gn = (e, t, n, r = !1) => {
  const s = Ht("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, wx = (e) => e.toLocaleString(), Gm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, ZN = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function Fu(e, t) {
  const n = Ht("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = Ht("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(Ht("i", "", s < t ? "✓" : String(s + 1)), Ht("span", "", r)), n.append(o);
  }), n;
}
function QN() {
  const e = Ht("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(Ht("span", "tier-disc__mark", "?")), e;
}
const Qn = {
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
}, eM = (e) => e ? `Disc ${e} is yours` : Qn.gift.title, tM = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${wx(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", nM = (e) => e ? `${wx(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Vm(e, t = !1) {
  const n = Ht("div", "al-now" + (t ? " al-now--big" : "")), r = Ht("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = Ht("div", "al-now__t");
  s.append(Ht("b", "", e.title || "Playing now"), Ht("span", "", e.artist));
  const o = Ht("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(Ht("s"), Ht("s"), Ht("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const rM = (e) => e ? `You got a ${e.name} player` : Qn.landed.title;
function oM(e, t = !0) {
  const n = Ht("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(Ht("span", "tier-disc__mark", e.mark)), n;
}
function sM(e) {
  const t = document.documentElement;
  let n = !1;
  return {
    showing: () => n,
    /** `albumActive`: the album view owns the mount right now, so this view only steps aside and touches nothing. */
    render(r, s = !1) {
      var h, l;
      if (!r) {
        n && !s && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n = !1, delete t.dataset.welcome;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.welcome = r.mode, r.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const o = Ht("header", "al-top"), i = Ht("a", "al-brand");
      i.href = "/radio", i.append(Du("al-logo"), Ht("span", "", "Xtrata "), Ht("b", "", "Music")), o.append(i);
      const c = Ht("div", "al-body al-body--welcome"), u = Ht("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(Ht("p", "al-welcome-wait", Qn.checking));
      else {
        const m = ZN(d);
        m >= 0 && u.append(Fu(d === "new" ? Gm.fresh : Gm.gift, m)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(oM(r.tier)) : d === "gift" || d === "arriving" ? u.append(QN()) : d === "new" && u.append(Du("al-hero-mark"));
        const S = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, k = d === "new" && !!r.installed;
        if (u.append(Ht("h1", "", d === "landed" ? rM(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? eM(r.spot) : k ? Qn.installedNew.title : Qn[d].title)), S && d === "arriving" ? u.append(Vm(S, !0)) : u.append(Ht("p", "", d === "gift" ? tM(r.plays, r.from, r.mystery) : d === "landed" ? nM(r.plays) : k ? Qn.installedNew.body : Qn[d].body)), S && d !== "arriving" && u.append(Vm(S)), r.status.length) {
          const x = Ht("div", "al-status");
          x.setAttribute("role", "status"), x.append(...r.status), u.append(x);
        }
        if (r.asking) u.append(Ht("p", "al-hint al-hint--ask", Qn.asking));
        else if (d === "back" && r.claimNew) {
          const x = Qn.backClaim;
          u.append(Ht("p", "al-hint", x.body)), r.canStart && r.replaceOld ? u.append(Gn("al-primary", x.replace, r.replaceOld, r.busy), Ht("p", "al-hint", x.replaceHint), Gn("al-link", x.both, r.claimNew, r.busy), Gn("al-link", x.unlock, r.unlock, r.busy)) : r.canStart && u.append(Gn("al-primary", x.primary, r.claimNew, r.busy), Ht("p", "al-hint", x.hint), Gn("al-link", x.unlock, r.unlock, r.busy)), u.append(Gn("al-link", Qn.back.full, r.full));
        } else if (d === "gift") {
          const x = Qn.gift;
          if (r.canStart) {
            const C = Gn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? x.play : x.primary, r.start, r.busy);
            u.append(C, Ht("p", "al-hint", x.hint));
          }
          r.canStart ? u.append(Gn("al-link", x.returning, r.returning, r.busy)) : u.append(Gn("al-link", x.full, r.full));
        } else if (d === "new" && r.installed) {
          const x = Qn.installedNew;
          r.canStart && u.append(Gn("al-primary", x.primary, r.returning, r.busy), Ht("p", "al-hint", x.hint), Gn("al-link", x.fresh, r.start, r.busy)), u.append(Gn("al-link", Qn.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const x = Qn[d];
          r.canStart && u.append(Gn("al-primary", x.primary, d === "back" ? r.unlock : r.start, r.busy), Ht("p", "al-hint", x.hint)), r.canStart && u.append(Gn("al-link", x.returning, r.returning, r.busy)), u.append(Gn("al-link", x.full, r.full));
        } else if (d === "landed") {
          if (u.append(Gn("al-primary", (h = r.now) != null && h.playing ? Qn.landed.playing : Qn.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(Ht("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const x of r.albums) {
              const C = Gn("al-album", "", x.run);
              if (x.cover) {
                const O = Ht("img", "al-album__art");
                O.src = x.cover, O.alt = "", C.classList.add("al-album--art"), C.append(O);
              }
              const j = Ht("span", "al-album__t");
              j.append(Ht("b", "", x.title), Ht("span", "", x.by)), C.append(j), u.append(C);
            }
          }
        } else d === "empty" && u.append(Gn("al-primary", Qn.empty.primary, r.restock), Gn("al-link", Qn.empty.full, r.full));
      }
      c.append(u), e.hidden = !1, e.replaceChildren(o, c);
    }
  };
}
const iM = 20, aM = ["Album", "Passkey", "Listen"], or = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Mn = {
  grid: or('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: or('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: or('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: or('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: or('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: or('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: or('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: or('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: or('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: or('<path d="M6 9l6 6 6-6"/>', 18),
  right: or('<path d="M9 6l6 6-6 6"/>', 16),
  close: or('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: or('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: or('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: or('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: or('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: or('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function Pe(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const dr = (e, ...t) => Pe("button", { type: "button", ...e }, ...t), Dl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Sc = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, cM = { music: "My music", device: "This device", gifts: "Albums (admin)" }, lM = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Ym(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function u(w) {
    var R, H, W;
    if (!w || !Number.isSafeInteger(w)) return "";
    const E = (W = (H = (R = t.radio()) == null ? void 0 : R.getState) == null ? void 0 : H.call(R)) == null ? void 0 : W.albumCover;
    return E != null && E.url && Number(E.tokenId) === w ? E.url : $a(w);
  }
  Rc(() => te());
  function d(w) {
    var R;
    o = w, w ? c.dataset.sheet = w : delete c.dataset.sheet;
    const E = document.querySelector(".side");
    if (w && w !== "more") {
      for (const Q of lM[w]) {
        const ge = E == null ? void 0 : E.querySelector(Q);
        ge && (ge.open = !0);
      }
      const H = document.getElementById("sheetTitle");
      H && (H.textContent = cM[w]);
      const W = document.getElementById("sheetExtra");
      W && W.replaceChildren(...w === "music" ? [l()] : []), (R = E == null ? void 0 : E.scrollTo) == null || R.call(E, { top: 0 });
    }
    te();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (w) => {
    w.key === "Escape" && o && c.dataset.view === "album" && d("");
  });
  const l = () => dr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Pe("span", { class: "al-row-i", html: Mn.radio }),
    Pe("span", { class: "al-row-t" }, Pe("b", {}, "Xtrata Radio"), Pe("small", {}, "Every song on-chain · FM, liked, all")),
    Pe("span", { class: "al-row-go", html: Mn.right })
  );
  let m = null, S = !1;
  const k = () => {
    var E;
    const w = t.radio();
    S || !(w != null && w.subscribe) || (S = !0, w.subscribe((R) => {
      m = R, (s == null ? void 0 : s.mode) === "open" && te();
    }), m = ((E = w.getState) == null ? void 0 : E.call(w)) ?? null);
  };
  r || setInterval(() => {
    var H, W;
    if ((s == null ? void 0 : s.mode) !== "open" || !(m != null && m.playing)) return;
    const w = (W = (H = t.radio()) == null ? void 0 : H.getPosition) == null ? void 0 : W.call(H), E = e.querySelector(".al-bar > i"), R = e.querySelectorAll(".al-times span");
    !w || !E || (E.style.width = w.duration ? `${Math.min(100, w.current / w.duration * 100)}%` : "0%", R.length === 2 && (R[0].textContent = Dl(w.current || 0), R[1].textContent = w.duration ? Dl(w.duration) : "–:––"));
  }, 500);
  let x = "", C = null;
  function j(w, E, R = {}) {
    const H = R.song || u(w.cover), Q = [H ? Pe("img", { src: H, alt: R.song ? "Song artwork" : `${w.title} cover` }) : Pe("div", { class: "al-cover-fallback" }, Pe("b", {}, w.title), w.subtitle ? Pe("span", {}, w.subtitle) : null), R.paused ? Pe("span", { class: "al-paused" }, Pe("i", { html: Mn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ge = "al-cover" + (E ? "" : " al-cover--small") + (R.paused ? " is-paused" : "");
    return R.flip ? (Q.push(Pe("span", { class: "al-flip", "aria-hidden": "true", html: Mn.flip })), dr({ class: ge + " is-flippable", "aria-label": R.flipped ? "Show this song’s artwork" : `Show the ${w.title} cover`, onClick: R.flip }, ...Q)) : Pe("div", { class: ge }, ...Q);
  }
  function O(w) {
    return w.plays === null || w.plays === void 0 ? Pe("span", { class: "al-chip al-chip--quiet" }, w.playsComing ? "Plays on their way…" : "…") : w.plays === 0 ? Pe("span", { class: "al-chip al-chip--out" }, w.playsComing ? "Plays on their way…" : "No plays left") : Pe("span", { class: "al-chip" + (w.plays <= iM ? " al-chip--low" : "") }, `${Sc(w.plays, "play", "plays")} left`);
  }
  function T(w) {
    const E = w.player, R = E.tracks.filter((W) => !W.hidden), H = [];
    return w.step !== void 0 && H.push(Fu(aM, w.step)), w.mode === "arrive" && w.from && H.push(Pe("p", { class: "al-from" }, Pe("span", { html: Mn.gift }), Pe("span", {}, Pe("b", {}, w.from), " sent you an album"))), H.push(j(E, !0)), H.push(Pe(
      "div",
      { class: "al-intro" },
      Pe("h1", {}, E.title),
      E.subtitle ? Pe("p", { class: "al-artist" }, E.subtitle) : null,
      R.length ? Pe("p", { class: "al-songline" }, R.map((W) => W.title || `#${W.id}`).join(" · ")) : null,
      Pe("span", { class: "al-chip" }, [Sc(R.length, "song", "songs"), w.offered ? Sc(w.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), w.status.length && H.push(Pe("div", { class: "al-status", role: "status" }, ...w.status)), H.push(Pe("div", { class: "al-grow" })), w.asking ? H.push(Pe("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : w.primary && H.push(dr({ class: "al-primary", onClick: w.primary.run, disabled: w.busy }, Pe("span", { html: Mn.playSmall }), w.primary.label)), w.hint && !w.asking && H.push(Pe("p", { class: "al-hint" }, w.hint)), w.secondary && !w.asking && H.push(dr({ class: "al-link", onClick: w.secondary.run, disabled: w.busy }, w.secondary.label)), H;
  }
  function K(w, E) {
    const { songs: R, current: H, started: W, own: Q, out: ge, waiting: Ce } = E, Je = w.player, N = t.radio(), P = [];
    P.push(Pe("div", { class: "al-listhead" }, Pe("span", {}, Pe("b", {}, Je.title), ` · ${Sc(R.length, "song", "songs")}`), O(w)));
    const ce = u(Je.cover), Be = "album:" + Je.cover;
    ce && !tr.has(Be) && (tr.set(Be, ce), gg(ce).then((Ze) => {
      Ze !== ce && (tr.set(Be, Ze), te());
    }));
    const Me = ce ? tr.get(Be) || ce : "";
    return P.push(Pe("ol", { class: "al-tracks" }, ...R.map((Ze, Xt) => {
      const et = String(Ze.id) === H, ke = go(String(Ze.id), et && W ? Q : void 0);
      return Pe("li", {}, dr(
        { class: "al-track" + (et ? " is-on" : ""), "aria-label": `Play ${Ze.title || "#" + Ze.id}`, "aria-current": et ? "true" : void 0, disabled: ge || Ce, onClick: () => {
          var Ne;
          return (Ne = N == null ? void 0 : N.playToken) == null ? void 0 : Ne.call(N, Ze.id);
        } },
        Pe(
          "span",
          { class: "al-th" + (ke ? "" : " is-blank") },
          ke ? Pe("img", { src: ke, alt: "", decoding: "async" }) : Me ? Pe("img", { src: Me, alt: "", decoding: "async" }) : null,
          ke ? null : Pe("span", { class: "al-n" }, String(Xt + 1)),
          et ? Pe("span", { class: "al-eq", html: Mn.eq }) : null
        ),
        Pe("span", { class: "al-tt" }, Ze.title || `#${Ze.id}`, Ze.explicit ? Pe("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), P;
  }
  function F(w) {
    var ke;
    const E = w.player, R = E.tracks.filter((Ne) => !Ne.hidden), H = t.radio(), W = m == null ? void 0 : m.nowPlaying, Q = W && E.tracks.some((Ne) => String(Ne.id) === String(W.tokenId)) ? String(W.tokenId) : null, ge = Q ? E.tracks.find((Ne) => String(Ne.id) === Q) : null, Ce = w.plays === 0 && !w.playsComing, Je = !!w.playsComing && !w.plays, N = !!(m != null && m.playing) && !!Q, P = m == null ? void 0 : m.heart, ce = Q ? (ke = H == null ? void 0 : H.getPosition) == null ? void 0 : ke.call(H) : null;
    Q && (N || ((ce == null ? void 0 : ce.current) ?? 0) > 0.5) && (x = E.id);
    const Be = !!Q && x === E.id;
    C && C !== Q && (C = null);
    const Me = Be ? String((W == null ? void 0 : W.cover) || "") : "", Ze = !!Me && C === Q, et = [j(E, !Ce, { song: Ze ? "" : Me, paused: Be && !N, flip: Me ? () => {
      C = C === Q ? null : Q, te();
    } : void 0, flipped: Ze })];
    if (et.push(Pe(
      "div",
      { class: "al-now" },
      Pe(
        "div",
        { class: "al-now-t" },
        Pe("div", { class: "al-song" }, ge ? ge.title || (W == null ? void 0 : W.title) || `#${ge.id}` : E.title),
        Pe("div", { class: "al-artist" }, ge ? ge.artist || (W == null ? void 0 : W.artist) || E.subtitle : E.subtitle || "Press play")
      ),
      Q ? dr({ class: "al-icon" + (P != null && P.liked ? " is-on" : ""), "aria-label": P != null && P.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(P != null && P.liked)), disabled: !!(P != null && P.pending) || !!(P != null && P.locked) || Je, onClick: () => {
        var Ne;
        return (Ne = H == null ? void 0 : H.toggleLike) == null ? void 0 : Ne.call(H);
      }, html: P != null && P.liked ? Mn.heartOn : Mn.heart }) : null
    )), Ce)
      et.push(Pe(
        "div",
        { class: "al-out" },
        Pe("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Pe("p", { class: "al-out-t" }, "You've played this album out"),
        Pe("p", { class: "al-out-s" }, "Add plays to keep listening."),
        D(w, !0)
      ));
    else {
      const Ne = ce != null && ce.duration ? Math.min(100, ce.current / ce.duration * 100) : 0;
      et.push(Pe(
        "div",
        { class: "al-prog" },
        Pe("div", { class: "al-bar" }, Pe("i", { style: `width: ${Ne}%` })),
        Pe("div", { class: "al-times" }, Pe("span", {}, Dl((ce == null ? void 0 : ce.current) || 0)), Pe("span", {}, ce != null && ce.duration ? Dl(ce.duration) : "–:––"))
      ));
    }
    return et.push(Pe(
      "div",
      { class: "al-ctl" + (Ce || Je ? " is-off" : "") },
      dr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Ce || Je, onClick: () => {
        var Ne;
        return (Ne = H == null ? void 0 : H.prev) == null ? void 0 : Ne.call(H);
      }, html: Mn.prev }),
      dr({ class: "al-play", "aria-label": N ? "Pause" : "Play", disabled: Ce || Je, onClick: () => {
        var Ne;
        return (Ne = H == null ? void 0 : H.playPause) == null ? void 0 : Ne.call(H);
      }, html: N ? Mn.pause : Mn.play }),
      dr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Ce || Je, onClick: () => {
        var Ne;
        return (Ne = H == null ? void 0 : H.next) == null ? void 0 : Ne.call(H);
      }, html: Mn.next })
    )), w.status.length && et.push(Pe("div", { class: "al-status", role: "status" }, ...w.status)), et.push(...K(w, { songs: R, current: Q, started: Be, own: Me, out: Ce, waiting: Je })), et.push(Pe("div", { class: "al-grow" })), et.push(dr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Pe("span", {}, "More ", Pe("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Pe("span", { html: Mn.down })
    )), et;
  }
  function D(w, E) {
    const R = Pe("div", { class: "al-topups" + (E ? " al-topups--primary" : "") }), H = E ? [w.topUps[1] ?? w.topUps[0]] : [...w.topUps];
    for (const W of H) {
      const Q = w.myPlays !== void 0 && w.myPlays >= W && !w.playsComing && !w.busy;
      R.append(dr({ class: "al-topup", disabled: !Q, onClick: () => t.topUp(W) }, E ? `Add ${W.toLocaleString()} plays` : `+${W.toLocaleString()}`));
    }
    return E && R.append(dr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), R;
  }
  function fe(w) {
    const E = w.myPlays !== void 0 && w.myPlays >= (w.topUps[0] ?? 0), R = Pe(
      "div",
      { class: "al-card" },
      Pe("div", { class: "al-card-h" }, Pe("b", {}, `Add plays to ${w.player.title}`), Pe("span", { class: "al-mono" }, w.plays === null || w.plays === void 0 ? "" : `${w.plays.toLocaleString()} left`)),
      D(w, !1),
      Pe("p", { class: "al-mute al-small" }, w.playsComing ? "Plays are on their way. Add more once they arrive." : w.myPlays === void 0 ? "Checking My player…" : E ? `Moved from My player · ${Sc(w.myPlays, "play", "plays")} there.` : "My player needs plays first."),
      !E && !w.playsComing && w.myPlays !== void 0 ? dr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open My player") : null
    ), H = (Q, ge, Ce, Je) => dr(
      { class: "al-row", onClick: Je },
      Pe("span", { class: "al-row-i", html: Q }),
      Pe("span", { class: "al-row-t" }, Pe("b", {}, ge), Pe("small", {}, Ce)),
      Pe("span", { class: "al-row-go", html: Mn.right })
    ), W = Pe(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      H(Mn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, te();
      }),
      i ? Pe("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Pe(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Pe("div", { class: "al-sheet-h" }, Pe("b", {}, "More"), dr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Mn.close })),
      w.mode === "open" ? R : null,
      Pe(
        "div",
        { class: "al-rows" },
        H(Mn.grid, "My music", "Your albums and the radio", () => d("music")),
        H(Mn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        w.canMake ? H(Mn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        H(Mn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        W
      )
    );
  }
  function re(w) {
    var Ce, Je;
    const E = w.player, R = m == null ? void 0 : m.nowPlaying, H = R && E.tracks.some((N) => String(N.id) === String(R.tokenId)) ? String(R.tokenId) : null, W = !!(m != null && m.playing) && !!H, Q = H ? (Je = (Ce = t.radio()) == null ? void 0 : Ce.getPosition) == null ? void 0 : Je.call(Ce) : null;
    H && (W || ((Q == null ? void 0 : Q.current) ?? 0) > 0.5) && (x = E.id);
    const ge = !!H && x === E.id;
    return K(w, {
      songs: E.tracks.filter((N) => !N.hidden),
      current: H,
      started: ge,
      own: ge ? String((R == null ? void 0 : R.cover) || "") : "",
      out: w.plays === 0 && !w.playsComing,
      waiting: !!w.playsComing && !w.plays
    });
  }
  function te() {
    const w = s;
    if (r) {
      if (!w || w.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      k(), e.hidden = !1, c.dataset.albumlist = "1", e.replaceChildren(...re(w));
      return;
    }
    if (!w) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    k(), e.hidden = !1;
    const E = Pe(
      "header",
      { class: "al-top" },
      Pe("a", { class: "al-brand", href: "/radio" }, Du("al-logo"), "Xtrata ", Pe("b", {}, "Music")),
      w.mode === "open" ? dr({ class: "al-icon", "aria-label": "My music", onClick: () => d("music"), html: Mn.grid }) : null
    ), R = Pe("div", { class: "al-body al-body--" + w.mode }, ...w.mode === "open" ? F(w) : T(w));
    e.replaceChildren(E, R, ...o === "more" ? [Pe("div", { class: "al-scrim", onClick: () => d("") }), fe(w)] : []);
  }
  return {
    render(w) {
      if (r) {
        s = w, te();
        return;
      }
      const E = !!s;
      s = w, !w && (E || o) && (o = "", delete c.dataset.sheet), w ? c.dataset.view = "album" : delete c.dataset.view, w != null && w.asking ? c.dataset.asking = "1" : delete c.dataset.asking, te();
    },
    sheet: () => o,
    setSheet: d
  };
}
const uM = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", dM = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${uM}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, fM = (e) => dM("source|audio", e), hM = 48 * 1024 * 1024;
function pM(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function gM(e) {
  const t = e.fetch ?? ((...h) => fetch(...h));
  let n = null, r = null, s = "", o = null;
  const i = (h) => {
    n = h, e.changed();
  }, c = () => {
    var h;
    if (o == null || o.abort(), o = null, r)
      try {
        r.pause(), r.removeAttribute("src"), (h = r.load) == null || h.call(r);
      } catch {
      }
    s.startsWith("blob:") && URL.revokeObjectURL(s), s = "";
  };
  async function u(h, l, m = 0) {
    var T, K, F;
    const S = "/inscription/" + h, k = await t(S, { signal: l }), x = (k.headers.get("content-type") || "").toLowerCase();
    if (!k.ok)
      throw await ((T = k.body) == null ? void 0 : T.cancel()), new Error("not found");
    if (x.startsWith("audio/"))
      return await ((K = k.body) == null ? void 0 : K.cancel()), S;
    if (!x.includes("text/html"))
      throw await ((F = k.body) == null ? void 0 : F.cancel()), new Error("not a song");
    const C = await k.text();
    if (C.length > hM) throw new Error("too large");
    const j = C.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (j) return pM(j[1].replace(/&amp;/g, "&"));
    const O = m === 0 ? fM(C) : null;
    if (O) return u(Number(O), l, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var m;
    c();
    const l = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const S = await u(h, l.signal);
      if (l.signal.aborted) {
        S.startsWith("blob:") && URL.revokeObjectURL(S);
        return;
      }
      if (s = S, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const k = n.id;
          c(), i({ id: k, state: "error" });
        }
      })), (m = e.quiet) == null || m.call(e), r.src = S, await r.play(), l.signal.aborted) return;
      i({ id: h, state: "playing" });
    } catch {
      if (l.signal.aborted) return;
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
const yM = ["Earned", "Claim", "Yours"], mM = ["Connect", "Link", "Name"], cn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Zn = (e, t, n, r = !1) => {
  const s = cn("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Km = (e, t, n, r = !1) => {
  const s = Zn("al-album", "", n, r), o = cn("span", "al-album__t");
  return o.append(cn("b", "", e), cn("span", "", t)), s.append(o), s;
}, wM = (e) => `No. ${String(e).padStart(4, "0")}`, bM = (e) => e.main ? e.linked ? 2 : 1 : 0;
function SM(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = cn("div", "aw-art");
    const c = document.createElement("iframe");
    return c.src = i.art, c.title = `${i.tier.name} record. Drag to turn it.`, c.setAttribute("sandbox", "allow-scripts"), s.append(c), s;
  };
  return {
    showing: () => n,
    /** `otherActive`: an album or a welcome screen owns the mount right now, so this view only steps aside. */
    render(i, c = !1) {
      if (!i) {
        n && !c && (e.hidden = !0, e.replaceChildren(), delete t.dataset.view, delete t.dataset.asking), n && (delete t.dataset.award, r = "", s = null), n = !1;
        return;
      }
      n = !0, t.dataset.view = "album", t.dataset.award = i.screen, i.asking ? t.dataset.asking = "1" : delete t.dataset.asking;
      const u = cn("header", "al-top"), d = cn("a", "al-brand");
      d.href = "/radio", d.append(Du("al-logo"), cn("span", "", "Xtrata "), cn("b", "", "Music")), u.append(d);
      const h = cn("div", "al-welcome"), l = i.screen, m = i.tier.name, S = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(l === "have" ? Fu(mM, bM(i)) : Fu(yM, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const O = cn("div", "tier-disc tier-disc--mid");
        O.dataset.tier = i.tier.id, O.append(cn("span", "tier-disc__mark", i.tier.mark)), h.append(O);
      } else if (l !== "have" && l !== "get") {
        const O = o(i);
        O.classList.toggle("aw-art--small", l === "name"), h.append(O);
      }
      const k = l === "ready" ? `Your ${m} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      h.append(cn("h1", "", k));
      const x = (O, T = "") => h.append(cn("p", T, O)), C = [];
      if (l === "ready")
        x(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), C.push(Zn("al-primary", `Claim my ${m} record`, () => i.go("name"), i.busy), cn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), Zn("al-link", "Later", i.later));
      else if (l === "name")
        S ? (x(`Your record will carry ${S} beside your player’s address.`), C.push(Zn("al-primary", `Claim with ${S}`, () => i.claim("auto"), i.busy), Zn("al-link", "Use my address only", () => i.claim("none"), i.busy))) : i.name === null ? (x("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), C.push(
          Km("I have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Km("I want to get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          Zn("al-primary", "Claim with my address", () => i.claim("none"), i.busy)
        )) : (x("Could not check for a .btc name just now.", "ppp-warn"), C.push(Zn("al-primary", "Check again", i.refresh, i.busy), Zn("al-link", "Claim with my address only", () => i.claim("none"), i.busy))), C.push(cn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), C.push(Zn("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (x(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), C.push(Zn("al-primary", "Link my player", i.link, i.busy))) : i.linked ? S ? (x(`Found it: ${S}. It goes on your plaque beside your player’s address.`), C.push(Zn("al-primary", `Claim with ${S}`, () => i.claim("auto"), i.busy))) : (x(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), C.push(Zn("al-primary", "Check again", i.refresh, i.busy))) : (x(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), C.push(Zn("al-primary", "Show me how", () => i.go("get"), i.busy))) : (x("Connect the Leather or Xverse wallet that holds your .btc name."), C.push(Zn("al-primary", "Connect my wallet", i.connect, i.busy))), C.push(Zn("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const O = cn("ol", "aw-steps"), T = cn("li");
        T.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const K = cn("a", "", "Open BNS One ↗");
        K.href = "https://bns.one", K.target = "_blank", K.rel = "noopener", T.append(K);
        const F = cn("li");
        F.append("Then come back and choose “I have a name in Leather or Xverse”. Or send the name to your player’s own address:", cn("span", "ppp-addr-full", i.player), i.copyAddress());
        const D = cn("li", "", "Check again, and your name shows on the preview before you claim.");
        O.append(T, F, D), h.append(O), C.push(Zn("al-primary", "I have my name: check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), Zn("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (x("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const O = cn("p", "al-hint"), T = cn("a", "", "See the claim on-chain ↗");
          T.href = i.claimLink, T.target = "_blank", T.rel = "noopener", O.append(T), h.append(O);
        }
      } else if (x(`${m} record ${wM(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), C.push(Zn("al-primary", "See it in my player", i.done)), i.inscription !== void 0) {
        const O = cn("a", "al-link", "Open it full screen ↗");
        O.href = `/i/${i.inscription}`, O.target = "_blank", O.rel = "noopener", C.push(O);
      }
      if (i.status.length) {
        const O = cn("div", "al-status");
        O.setAttribute("role", "status"), O.append(...i.status), h.append(O);
      }
      i.asking ? h.append(cn("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...C);
      const j = cn("div", "al-body al-body--welcome");
      j.append(h), e.hidden = !1, e.replaceChildren(u, j);
    }
  };
}
const mf = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, je = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, vn = (e, t, n = "") => {
  const r = je("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Fl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Wm = (e) => {
  const t = Tr(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function jl(e, t, n = "", r = "") {
  const s = je("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(je("span", t)), s;
}
const wf = (e) => !!e && ou(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function xM(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const v = new URLSearchParams(location.search).get("release");
      return ou(v) ? v : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const u = (v) => "xtrata.radio.releases.shelf.v1:" + v;
  let d = null;
  const h = (v) => "xtrata.radio.rack.archived.v1:" + v;
  let l = null;
  const m = (v, I, V) => {
    const ne = Array.isArray(I) ? I.filter(ou) : [];
    l = { for: v, ids: new Set(ne) }, V && e.store.set(h(v), ne.length ? JSON.stringify(ne) : null);
  }, S = () => {
    const v = e.player().address;
    if (!v) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== v)
      try {
        m(v, JSON.parse(e.store.get(h(v)) || "[]"), !1);
      } catch {
        m(v, [], !1);
      }
    return l.ids;
  };
  let k = !1, x = -1 / 0;
  const C = (v, I, V) => {
    const ne = Array.isArray(I) ? I.filter(wf).map((de) => ({ ...de, hidden: !!de.hidden })) : [];
    d = { for: v, albums: ne, fresh: V }, V && e.store.set(u(v), JSON.stringify(ne));
  }, j = (v) => {
    try {
      C(v, JSON.parse(e.store.get(u(v)) || "[]"), !1);
    } catch {
      C(v, [], !1);
    }
  }, O = () => {
    const v = e.player().address;
    return v && (d == null ? void 0 : d.for) === v ? d.albums : [];
  };
  async function T(v, I = "", V) {
    const ne = e.player();
    if (!ne.address || !ne.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (k) return !1;
    k = !0, o = "", e.changed();
    try {
      const de = await e.signShelf(v, I), Ae = await e.json("/radio/release/shelf", Fl(V ? { ...de, fund: V } : de));
      return C(ne.address, Ae == null ? void 0 : Ae.albums, !0), Array.isArray(Ae == null ? void 0 : Ae.archived) && m(ne.address, Ae.archived, !0), F(Ae == null ? void 0 : Ae.pay) ? fe(ne.address, Ae.pay) : v === "add" && fe(ne.address, null, I), !0;
    } catch (de) {
      return v !== "list" && (o = de.message || "That did not work. Try again."), !1;
    } finally {
      k = !1, e.changed();
    }
  }
  const K = (v) => "xtrata.radio.releases.orders.v1:" + v, F = (v) => !!v && /^[0-9a-f]{16}$/.test(v.order) && ou(v.release) && typeof v.to == "string" && /^\d{1,12}$/.test(v.amount) && typeof v.memo == "string", D = (v) => {
    if (!v) return {};
    try {
      const I = JSON.parse(e.store.get(K(v)) || "{}");
      return I && typeof I == "object" ? Object.fromEntries(Object.entries(I).filter(([, V]) => F(V))) : {};
    } catch {
      return {};
    }
  };
  function fe(v, I, V = (I == null ? void 0 : I.release) ?? "") {
    var de;
    const ne = D(v);
    I ? ne[I.release] = { ...((de = ne[I.release]) == null ? void 0 : de.order) === I.order ? ne[I.release] : {}, ...I } : delete ne[V], e.store.set(K(v), Object.keys(ne).length ? JSON.stringify(ne) : null);
  }
  const re = /* @__PURE__ */ new Set(), te = /* @__PURE__ */ new Map();
  async function w(v, I, V = !1) {
    var ne, de, Ae;
    if (!re.has(I.order)) {
      re.add(I.order), te.set(I.order, e.now()), V && (o = "", e.changed());
      try {
        const le = await e.json("/radio/release/paid", Fl({ order: I.order, ...I.txid ? { txid: I.txid } : {} }));
        (le == null ? void 0 : le.status) === "paid" ? (fe(v, null, I.release), (I.split || (ne = I.shares) != null && ne.plays && I.shares.plays !== "0") && ((de = e.albumArrived) == null || de.call(e)), ((Ae = c == null ? void 0 : c.view) == null ? void 0 : Ae.id) === I.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", re.delete(I.order), (d == null ? void 0 : d.for) === v && (d.fresh = !1), e.player().unlocked && await T("list")) : (F(le) && fe(v, { ...I, ...le }), V && (le == null ? void 0 : le.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (le) {
        /did not go through|does not pay this order/.test(le.message || "") && fe(v, { ...I, txid: void 0, status: "pending" }), (V || I.txid) && (o = le.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        re.delete(I.order), e.changed();
      }
    }
  }
  async function E(v, I, V) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if ((V.split || V.shares) && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const ne = V.split || V.shares ? await e.paySplit(v, V) : await e.pay(v, V.to, BigInt(V.amount), V.memo), de = { ...V, txid: ne || void 0, status: "confirming" };
        fe(I, de), s = "", w(I, de);
      } catch (ne) {
        o = /cancel/i.test(ne.message || "") ? "Payment cancelled. Nothing was sent." : ne.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function R(v, I, V) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const ne = await e.playerPay.pay(I, V), de = { ...I, txid: ne || void 0, status: "confirming" };
        fe(v, de), s = "", w(v, de);
      } catch (ne) {
        o = /cancel/i.test(ne.message || "") ? "Payment cancelled. Nothing was paid." : ne.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function H(v) {
    const I = e.player();
    if (ge(v) > 0n) {
      if (!await Ce(v) || !I.address) return;
    } else if (!await T("add", v.id) || !I.address) return;
    const V = D(I.address)[v.id];
    V && await R(I.address, V, v.title);
  }
  const W = (v, I) => {
    const V = e.playerPay;
    if (!(V != null && V.can())) return null;
    const ne = V.balance(), de = v + V.fee(I);
    return ne === void 0 ? { ok: !0 } : ne >= de ? { ok: !0 } : { ok: !1, has: ne, needs: de };
  };
  async function Q(v) {
    const I = e.player();
    if (ge(v) > 0n) {
      if (!await Ce(v) || !I.address) return;
    } else if (!await T("add", v.id) || !I.address) return;
    const V = D(I.address)[v.id], ne = e.main();
    V && ne && await E(ne, I.address, V);
  }
  const ge = (v) => {
    var V, ne;
    const I = (ne = (V = v.edition) == null ? void 0 : V.terms) == null ? void 0 : ne.plays;
    return I && /^\d{1,12}$/.test(I) ? BigInt(I) : 0n;
  };
  async function Ce(v) {
    const I = e.player();
    if (!I.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let V;
    try {
      V = await e.album.next(I.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(V) || V < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let ne = 0; ne < 5; ne++, V++) {
      let de;
      try {
        de = await e.album.bind(V);
      } catch (Ae) {
        return o = Ae.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await T("add", v.id, de)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Je() {
    if (r || (r = !0, e.json("/radio/release/config").then((I) => {
      t = (I == null ? void 0 : I.enabled) === !0, n = { copies: t && (I == null ? void 0 : I.copies) === !0, sales: t && (I == null ? void 0 : I.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (c && !c.view && !c.error) {
      const I = c;
      I.error = "", e.json("/radio/release/view?id=" + I.id).then(
        (V) => {
          wf(V) ? (I.view = V, delete I.error) : I.error = "This release could not be read.";
        },
        (V) => {
          I.error = V.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const v = e.player();
    if (v.address) {
      (d == null ? void 0 : d.for) !== v.address && j(v.address), v.unlocked && !(d != null && d.fresh) && !k && e.now() - x > 6e4 && (x = e.now(), T("list"));
      for (const I of Object.values(D(v.address)))
        if ((I.txid || I.status === "confirming") && !re.has(I.order) && e.now() - (te.get(I.order) ?? -1 / 0) > 2e4) {
          const V = v.address;
          w(V, I).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const N = () => t ? O().filter((v) => !v.hidden) : [];
  function P(v, I) {
    const V = je("ol", "", "ppp-rel-songs");
    return v.forEach((ne, de) => {
      const Ae = je("li");
      Ae.append(jl(e.art.song(ne.id, !0) || "", String(de + 1), I), je("span", ne.title)), V.append(Ae);
    }), V;
  }
  function ce() {
    if (!t || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [je("p", `♫ ${c.error}`, "ppp-warn")] : [je("p", "♫ Opening this release…", "ppp-mute")];
    const v = c.view, I = je("div", "", "ppp-release-in"), V = je("p", "", "ppp-release-in__h"), ne = BigInt(/^\d{1,12}$/.test(v.price ?? "") ? v.price : "0");
    V.append(je("b", v.title), je("span", `${v.subtitle || e.who(mf(v))} · ${Wm(v)}${ne > 0n ? ` · ${Or(ne)} STX` : ""}`));
    const de = Tr(v), Ae = e.art.cover(v.cover) || (v.cover ? "" : de[0] && e.art.song(de[0].id, !0) || ""), le = je("div", "", "ppp-rel-top");
    le.append(jl(Ae, "💿", "", "is-cover"), V), I.append(le, P(de.map((pe) => ({ id: pe.id, title: pe.title || `#${pe.id}` })), e.art.cover(v.cover))), I.append(je("p", `${v.compilation ? `Made by ${e.who(mf(v))} from their own collection` : `Released by ${e.who(v.artist)}`}. ${v.added === 1 ? "1 player has" : `${v.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: ve, row: _e } = Be(v, "above");
    return I.append(...ve), _e.append(vn("Not now", () => {
      c && (c.dismissed = !0), e.changed();
    }, "quiet")), I.append(_e), s && I.append(je("p", s, "ppp-cyan")), o && I.append(je("p", o, "ppp-warn")), [I];
  }
  function Be(v, I) {
    var ve, _e, pe, Le, ot, gt, $, G, se, J;
    const V = { lines: [], append(...ee) {
      this.lines.push(...ee);
    } }, ne = BigInt(/^\d{1,12}$/.test(v.price ?? "") ? v.price : "0"), de = e.player(), Ae = O().find((ee) => ee.id === v.id), le = je("div", "", "ppp-award__row");
    if (Ae)
      V.append(je("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), le.append(vn("Play it", () => e.open(v), "primary"));
    else if (!de.address)
      V.append(je("p", `Make your player first (${I}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), I !== "above" && le.append(vn("Make my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!de.unlocked)
      V.append(je("p", "Unlock your player to add this album to it.", "ppp-mute")), I !== "above" && le.append(vn("Unlock my player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (ne > 0n) {
      const ee = D(de.address)[v.id], Ee = e.main(), ae = `${Or((ee == null ? void 0 : ee.amount) ?? ne)} STX`;
      if (ee != null && ee.txid || (ee == null ? void 0 : ee.status) === "confirming") {
        V.append(je("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Se = vn("Check now", () => void w(de.address, ee, !0));
        Se.disabled = re.has(ee.order), le.append(Se);
      } else {
        const Se = ge(v);
        if (((_e = (ve = v.edition) == null ? void 0 : ve.content) == null ? void 0 : _e.payout) === "per-song") {
          const ft = BigInt((ee == null ? void 0 : ee.amount) ?? ne);
          V.append(je("p", `This album costs ${ae}, paid in one go${Se > 0n ? `: ${Or(Se)} STX goes into a new album wallet in your player, as about ${(((Le = (pe = v.edition) == null ? void 0 : pe.terms) == null ? void 0 : Le.playsApprox) ?? 0).toLocaleString()} plays of this album, and the rest` : ", and it"} is split equally by song between the wallets that hold its songs (${Or(ft - Se)} STX). Xtrata takes nothing and never holds the money.`, "ppp-mute"));
        } else if (Se > 0n) {
          const ft = BigInt((ee == null ? void 0 : ee.amount) ?? ne);
          V.append(je("p", `This album costs ${ae}, paid in one go: ${Or(ft - Se)} STX goes straight to ${e.who(v.artist)}, and ${Or(Se)} STX goes into a new album wallet in your player, as about ${(((gt = (ot = v.edition) == null ? void 0 : ot.terms) == null ? void 0 : gt.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else V.append(je("p", `This album costs ${ae}. You pay ${e.who(v.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const Ie = W(BigInt((ee == null ? void 0 : ee.amount) ?? ne), ee ?? (Se > 0n || ((G = ($ = v.edition) == null ? void 0 : $.content) == null ? void 0 : G.payout) === "per-song"));
        if (Ie && !Ie.ok && V.append(je("p", `Your player has ${Or(Ie.has)} STX: not enough for ${ae} and the network fee (${Or(Ie.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !ee) V.append(je("p", "Buying is paused right now.", "ppp-warn"));
        else if (ee) {
          if (Ie != null && Ie.ok) {
            const tt = vn(`Pay ${ae} from my player`, () => void R(de.address, ee, v.title), "primary");
            tt.disabled = !!s, le.append(tt);
          }
          if (Ee) {
            const tt = vn(`Pay ${ae} from my wallet`, () => void E(Ee, de.address, ee), Ie != null && Ie.ok ? "" : "primary");
            tt.disabled = !!s, le.append(tt);
          } else if (ee.split || ee.shares) {
            const tt = ee.shares ? "every song holder" : "the artist";
            V.append(je("p", Ie != null && Ie.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${tt}${ee.split || (se = ee.shares) != null && se.plays ? " and your album wallet" : ""} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${tt}${ee.split || (J = ee.shares) != null && J.plays ? " and your album wallet" : ""} together.`, "ppp-mute")), le.append(vn("Connect Stacks wallet", Uu, Ie != null && Ie.ok ? "" : "primary"));
          } else
            V.append(je("p", Ie != null && Ie.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), le.append(vn("Connect Stacks wallet", Uu, Ie != null && Ie.ok ? "" : "primary"));
          if (!ee.split && !ee.shares) {
            const tt = je("div", "", "ppp-rel-pay"), yt = (Tt, It, ut) => {
              const qt = je("p");
              return qt.append(je("span", Tt), je("code", It), Fr(`order-${ut}:${ee.order}`, "Copy", () => It, "tiny", e.changed)), qt;
            };
            tt.append(yt("Send", Or(ee.amount) + " STX", "amount"), yt("To", ee.to, "to"), yt("Memo", ee.memo, "memo")), V.append(tt, je("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const ft = vn("I have paid: check", () => void w(de.address, ee, !0));
          ft.disabled = re.has(ee.order), le.append(ft);
        } else {
          if (Ie != null && Ie.ok) {
            const tt = vn(`Buy · ${ae} from my player`, () => void H(v), "primary");
            tt.disabled = k || !!s, le.append(tt);
          }
          const ft = vn(Ie != null && Ie.ok ? "Pay from a Stacks wallet" : `Buy · ${ae}`, () => void Q(v), Ie != null && Ie.ok ? "" : "primary");
          ft.disabled = k || !!s, le.append(ft);
        }
      }
    } else {
      V.append(je("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const ee = vn("Add to my player", () => {
        T("add", v.id).then((Ee) => {
          var ae;
          Ee && ((ae = c == null ? void 0 : c.view) == null ? void 0 : ae.id) === v.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      ee.disabled = k, le.append(ee);
    }
    return { lines: V.lines, row: le };
  }
  function Me(v) {
    if (!t) return [je("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: I, row: V } = Be(v, "under You");
    return [...I, ...V.childElementCount ? [V] : [], ...s ? [je("p", s, "ppp-cyan")] : [], ...o ? [je("p", o, "ppp-warn")] : []];
  }
  const Ze = () => {
    var v;
    return `${s}|${o}|${k}|${(v = e.playerPay) != null && v.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(D(e.player().address))}|${O().map((I) => I.id + ":" + (I.copy ?? "")).join(",")}`;
  }, Xt = (v) => {
    const I = O().find((V) => V.id === v);
    return I ? I.copy ?? null : void 0;
  };
  let et = !1;
  function ke() {
    const v = t ? O() : [];
    if (!v.length) return null;
    const I = je("details", "", "ppp-release-manage");
    I.open = et, I.ontoggle = () => {
      et = I.open;
    };
    const V = v.filter((de) => de.hidden).length;
    I.append(je("summary", `Albums I added (${v.length}${V ? `, ${V} hidden` : ""})`));
    const ne = e.player().unlocked;
    ne || I.append(je("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const de of v) {
      const Ae = je("div", "", "ppp-release-row" + (de.hidden ? " is-hidden" : "")), le = je("span", "", "ppp-release-row__t");
      le.append(je("b", de.title), je("span", `${de.subtitle || e.who(mf(de))}${de.hidden ? " · hidden" : ""}`));
      const ve = vn(de.hidden ? "Show" : "Hide", () => void T(de.hidden ? "show" : "hide", de.id), "tiny"), _e = vn("Remove", () => void T("remove", de.id), "tiny");
      ve.disabled = _e.disabled = !ne || k, Ae.append(le, ve, _e), I.append(Ae);
    }
    return I.append(je("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && I.append(je("p", o, "ppp-warn")), I;
  }
  let Ne = null, he = [], ue = null;
  const A = je("input");
  A.maxLength = 60, A.placeholder = "Title of the single, EP or album", A.setAttribute("aria-label", "Release title");
  const _ = je("input");
  _.maxLength = 80, _.placeholder = "Artist name shown under the title", _.setAttribute("aria-label", "Artist name");
  const X = je("input");
  X.inputMode = "numeric", X.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", X.setAttribute("aria-label", "Cover inscription number");
  const ye = je("input");
  ye.inputMode = "decimal", ye.placeholder = "Price in STX, e.g. 2 (0 makes it free)", ye.setAttribute("aria-label", "Price in STX");
  let be = null;
  const qe = (v, I, V = "") => {
    be = (be == null ? void 0 : be.id) === v && be.what === I ? null : { id: v, what: I }, (be == null ? void 0 : be.what) === "price" && (ye.value = V), o = "", e.changed();
  };
  async function at(v, I) {
    if (s) return;
    const V = OL(ye.value);
    if (V === null || !ML(V)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const ne = { artist: v, release: I.id, price: V.toString(), issued: e.now() }, de = await e.sign(v, BL(ne));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Fl({ request: ne, signature: de })), o = V > 0n ? `Price set ✓ “${I.title}” now costs ${Or(V)} STX, paid straight to this wallet.` : `“${I.title}” is free again ✓`, be = null, Ye(v, !0);
    } catch (ne) {
      o = ne.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const Ve = (v) => `${location.origin}${location.pathname}?release=${v}`;
  function $e(v) {
    Ne = { for: v, loading: !0 }, he = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(v)).then(
      (I) => {
        const V = Array.isArray(I == null ? void 0 : I.songs) ? I.songs.filter((ne) => Number.isSafeInteger(ne == null ? void 0 : ne.id) && typeof ne.title == "string") : null;
        Ne = V ? { for: v, songs: V, more: !!I.more } : { for: v, error: "Your songs could not be read right now." };
      },
      (I) => {
        Ne = { for: v, error: I.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function Ye(v, I = !1) {
    !I && (ue == null ? void 0 : ue.for) === v && e.now() - ue.at < 6e4 || (ue = { for: v, list: (ue == null ? void 0 : ue.for) === v ? ue.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(v)).then((V) => {
      Array.isArray(V == null ? void 0 : V.releases) && (ue = { for: v, list: V.releases.filter(wf), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function Fe(v) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const I = X.value.trim().replace(/^#/, ""), V = GS({ title: A.value.trim(), subtitle: _.value.trim(), tracks: [...he], cover: I ? Number(I) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const ne = { artist: v, hash: VS(V), issued: e.now() }, de = await e.sign(v, TL(ne));
        s = "Releasing…", e.changed();
        const Ae = await e.json("/radio/release/create", Fl({ definition: V, request: ne, signature: de }));
        o = `${Ae.existing ? "Already released" : "Released"} ✓ “${Ae.title}”. Its link is below.`, he = [], A.value = "", X.value = "", e.audition.stop(), Ye(v, !0);
      } catch (I) {
        o = I.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const Et = () => {
    queueMicrotask(() => e.audition.stop());
  }, Mt = /* @__PURE__ */ new Set();
  function St(v) {
    const I = he.map(($) => v.find((G) => G.id === $)).filter(($) => !!$), V = X.value.trim().replace(/^#/, ""), ne = /^\d{1,9}$/.test(V) ? Number(V) : null, de = e.art.cover(ne), Ae = I[0] ? e.art.song(I[0].id, !0) : null, le = je("div", "", "ppp-release-preview");
    le.append(je("p", "How it will look", "ppp-featured__h"));
    const ve = je("p", "", "ppp-release-in__h"), _e = je("b", A.value.trim() || "Untitled"), pe = je("span", `${_.value.trim() || e.who(e.main())} · ${I.length} ${I.length === 1 ? "song" : "songs"}`);
    ve.append(_e, pe);
    const Le = je("div", "", "ppp-rel-top");
    Le.append(jl(ne ? de : Ae || "", "💿", "", "is-cover"), ve), le.append(Le, P(I.map(($) => ({ id: $.id, title: $.title })), de));
    const ot = I.filter(($) => e.art.song($.id, !0) === null).length, gt = [];
    ne && !de && gt.push(`Looking for an image in #${ne}… If none appears, that inscription is not a picture.`), ot && gt.push(`Finding artwork for ${ot} ${ot === 1 ? "song" : "songs"}…`), !ot && I.some(($) => e.art.song($.id, !1) === "") && gt.push(`A numbered square is a song with no artwork of its own${de ? ": it shows the cover, dimmed" : ""}.`);
    for (const $ of gt) le.append(je("p", $, "ppp-mute"));
    return A.oninput = () => {
      _e.textContent = A.value.trim() || "Untitled";
    }, _.oninput = () => {
      pe.textContent = `${_.value.trim() || e.who(e.main())} · ${I.length} ${I.length === 1 ? "song" : "songs"}`;
    }, X.onchange = () => e.changed(), le;
  }
  function pt() {
    var V;
    const v = e.main();
    if (!t || !v)
      return Ne && (Ne = null, he = [], Et()), null;
    const I = [je("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Ne && Ne.for !== v && (Ne = null, he = [], Mt.clear(), Et()), !Ne) I.push(vn("Show the songs in my wallet", () => $e(v), "primary"));
    else if (Ne.loading) I.push(je("p", "Reading your wallet…", "ppp-cyan"));
    else if (Ne.error) I.push(je("p", Ne.error, "ppp-warn"), vn("Try again", () => $e(v)));
    else if (!Ne.songs.length) I.push(je("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      I.push(je("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const ne = je("div", "", "ppp-release-songs");
      for (const le of Ne.songs) {
        const ve = he.indexOf(le.id), _e = je("div", "", "ppp-release-song" + (ve >= 0 ? " is-on" : "")), pe = e.audition.state(le.id);
        pe !== "idle" && Mt.add(le.id);
        const Le = vn(pe === "playing" ? "❚❚" : pe === "loading" ? "…" : "▶", () => e.audition.toggle(le.id), "ppp-release-hear" + (pe === "playing" ? " is-on" : ""));
        Le.setAttribute("aria-label", pe === "playing" ? `Stop ${le.title}` : `Listen to ${le.title}`), Le.title = pe === "error" ? "This song could not be played just now" : pe === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const ot = e.art.song(le.id, ve >= 0 || Mt.has(le.id)), gt = vn("", () => {
          he = ve >= 0 ? he.filter(($) => $ !== le.id) : [...he, le.id], e.changed();
        }, "ppp-release-pick");
        gt.setAttribute("aria-pressed", String(ve >= 0)), gt.append(je("i", ve >= 0 ? String(ve + 1) : "+"), je("b", le.title), je("span", pe === "error" ? "could not play" : `${le.artist ? le.artist + " · " : ""}#${le.id}`, pe === "error" ? "ppp-warn" : "")), _e.append(Le, jl(ot || "", ot === "" ? "♪" : "", ""), gt), ne.append(_e);
      }
      I.push(ne), Ne.more && I.push(je("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !_.value && he.length && (_.value = ((V = Ne.songs.find((le) => le.id === he[0])) == null ? void 0 : V.artist) || "");
      const de = he.length === 0 ? "release" : he.length === 1 ? "single" : he.length <= 6 ? "EP" : "album", Ae = vn(he.length ? `Sign and release this ${de} · ${he.length} ${he.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Fe(v), "primary");
      Ae.disabled = !he.length || !!s, I.push(A, _, X), he.length && I.push(St(Ne.songs)), I.push(Ae);
    }
    if (s && I.push(je("p", s, "ppp-cyan")), o && !c && I.push(je("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), Ye(v), (ue == null ? void 0 : ue.for) === v && ue.list.length) {
      I.push(je("p", "Your releases", "ppp-featured__h"));
      for (const ne of ue.list) {
        const de = je("div", "", "ppp-release-row"), Ae = je("span", "", "ppp-release-row__t"), le = BigInt(/^\d{1,12}$/.test(ne.price ?? "") ? ne.price : "0"), ve = le > 0n ? ` · ${Or(le)} STX · ${(ne.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ae.append(je("b", ne.title), je("span", `${Wm(ne)} · added by ${ne.added.toLocaleString()} ${ne.added === 1 ? "player" : "players"}${ve}`)), de.append(Ae, Fr("release-link:" + ne.id, "Copy link", () => Ve(ne.id), "tiny", e.changed)), n.sales) {
          const pe = vn("Price", () => qe(ne.id, "price", le > 0n ? Or(le) : ""), "tiny");
          pe.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === ne.id && be.what === "price")), de.append(pe);
        }
        if (n.copies && e.copies) {
          const pe = vn("Send copies", () => qe(ne.id, "copies"), "tiny");
          pe.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === ne.id && be.what === "copies")), de.append(pe);
        }
        if (I.push(de), (be == null ? void 0 : be.id) !== ne.id) continue;
        const _e = je("div", "", "ppp-release-way");
        if (be.what === "price" && n.sales) {
          const pe = vn("Sign this price", () => void at(v, ne), "primary");
          pe.disabled = !!s, _e.append(
            je("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            ye,
            pe
          );
        } else be.what === "copies" && n.copies && e.copies && _e.append(...e.copies(v, { id: ne.id, title: ne.title }));
        _e.childNodes.length && I.push(_e);
      }
    }
    return I;
  }
  const dt = () => t === !0 && (!!(c != null && c.view) && !c.dismissed || !!(Ne != null && Ne.songs) && !!e.main()), en = () => t ? O() : [];
  return { sync: Je, albums: N, banner: ce, manage: ke, fold: pt, wantsArt: dt, enabled: () => t === !0, all: en, isArchived: (v) => S().has(v) || en().some((I) => I.id === v && I.hidden), putAway: (v, I) => T(I ? "hide" : "show", v), removeAlbum: (v) => T("remove", v), gave: (v, I) => {
    const V = e.player().address;
    V && (C(V, v, !0), Array.isArray(I) && m(V, I, !0), e.changed());
  }, buyBox: Me, buyState: Ze, owned: Xt, note: () => o, busy: () => k };
}
const bf = "xtrata.radio.replace.v1", ir = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Qo = (e, t, n = "") => {
  const r = ir("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Jm = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function kM(e) {
  let n = (() => {
    try {
      const k = JSON.parse(e.store.get(bf) || "null");
      return k && typeof k.old == "string" ? k : null;
    } catch {
      return null;
    }
  })();
  const r = (k) => {
    n = k, e.store.set(bf, k ? JSON.stringify(k) : null), e.changed();
  };
  let s = null, o = !1, i = "", c = !1;
  function u(k) {
    o || (s == null ? void 0 : s.for) === k && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(k) + "&limit=1").then(
      (x) => {
        s = { for: k, n: Number.isSafeInteger(x == null ? void 0 : x.total) ? x.total : null, at: Date.now() };
      },
      () => {
        s = { for: k, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, h = () => !!(n != null && n.removed);
  function l(k) {
    k.listening && (i = "", r({ old: k.listening }));
  }
  const m = () => {
    i = "", r(null);
  };
  function S(k) {
    var F;
    if (!n) return null;
    n.removed && k.listening === n.old && (n = { old: n.old }, e.store.set(bf, JSON.stringify(n)));
    const x = [], C = (D, fe) => x.push(ir("p", `Replacing your old player · step ${D} of 3 · ${fe}`, "ppp-cyan")), j = () => Qo("Stop · keep my old player", m, "quiet");
    if (k.listening && k.listening !== n.old) {
      if (!n.removed)
        return m(), null;
      x.push(ir("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), k.phrase && !k.backedUp ? x.push(ir("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), Qo("Back up my player · 24 words", e.backup, "primary")) : k.backedUp && x.push(ir("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const D = k.passkeyName ? `the one called “${k.passkeyName}”` : "the newest one";
      return x.push(ir("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${D}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), x.push(Qo("Done", m, "quiet")), x;
    }
    if (!k.listening || n.removed)
      return n.removed ? (C(3, "claim your new player"), x.push(ir("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), x.push(Qo("Hide this", m, "quiet")), x) : null;
    if (u(n.old), k.step === "locked" || k.step === "intro")
      return C(1, "empty it"), x.push(ir("p", "Unlock your old player so it can be emptied."), Qo("Unlock my old player", e.unlock, "primary"), j()), x;
    const O = e.keepBoth(k), T = (D) => (C(1, "empty it"), x.push(ir("p", D, "ppp-warn")), O && x.push(Qo("Keep both players instead", () => {
      m(), O();
    }, "primary")), x.push(j()), x);
    if (k.slot !== 0) return T("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return C(1, "empty it"), x.push(ir("p", "Checking what this player has…", "ppp-mute"), j()), x;
    if (s.n === null) return T("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return T(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((F = k.award) == null ? void 0 : F.state) === "claimed" && k.award.holds !== !1) return T("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (k.depositPending || k.entries.some((D) => ["prepared", "signed", "unknown", "pending"].includes(String(D.status))))
      return C(1, "empty it"), x.push(ir("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), j()), x;
    if (k.balance === void 0)
      return C(1, "empty it"), x.push(ir("p", "Checking what it holds…", "ppp-mute"), j()), x;
    if (k.balance > e.dust(k))
      return C(1, "empty it"), x.push(ir("p", `It holds ${Jm(k.balance)} STX. Send it back${k.returnTo ? ` to ${e.who(k.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), k.returnTo || k.gift ? x.push(Qo("Send everything back", e.returnAll, "primary")) : x.push(ir("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), Qo("Connect Stacks wallet", Uu, "primary")), x.push(j()), x;
    C(2, "remove it from this device"), x.push(ir("p", k.balance > 0n ? `Empty ✓ (the ${Jm(k.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), x.push(ir("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const K = Qo(c ? "Check the box below…" : "Remove my old player", () => {
      c || (c = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (D) => {
        i = /cancel/i.test((D == null ? void 0 : D.message) || "") ? "" : (D == null ? void 0 : D.message) || "It was not removed.";
      }).finally(() => {
        c = !1, e.changed();
      }));
    }, "primary");
    return K.disabled = c || !!k.busy, x.push(K, j()), i && x.push(ir("p", i, "ppp-warn")), x;
  }
  return { active: d, claiming: h, start: l, stop: m, lines: S };
}
const an = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Aa = (e, t, n = "") => {
  const r = an("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, vM = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function AM(e) {
  const t = (m) => "xtrata.radio.move.to.v1:" + m;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const u = (m) => {
    const S = (e.store.get(t(m)) || "").trim();
    return Un(S) && S !== m ? S : "";
  };
  async function d(m) {
    if (!r) {
      r = !0, e.changed();
      try {
        const S = encodeURIComponent(m), [k, x] = await Promise.all([e.json("/radio/release/songs?wallet=" + S), e.json("/radio/release/images?wallet=" + S)]);
        if (!Array.isArray(k == null ? void 0 : k.songs) || !Array.isArray(x == null ? void 0 : x.images)) throw new Error("unreadable");
        n = { for: m, at: Date.now(), error: "", view: {
          songs: k.songs.filter((C) => Number.isSafeInteger(C == null ? void 0 : C.id)).map((C) => ({ id: C.id, title: String(C.title ?? "") })),
          images: x.images.filter((C) => Number.isSafeInteger(C)),
          more: !!k.more || !!x.more
        } };
      } catch {
        n = { for: m, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function h(m, S) {
    if (!s) {
      s = m.id, o = "", e.changed();
      try {
        const k = await e.signGive(m.id, S, { title: m.title, copy: m.copy }), x = await e.json("/radio/release/give", vM(k));
        e.gave(x == null ? void 0 : x.albums, x == null ? void 0 : x.archived), o = `Given ✓ ${m.title} No. ${m.copy} is now in that player.`;
      } catch (k) {
        const x = (k == null ? void 0 : k.message) || "";
        o = /cancel/i.test(x) ? "" : x || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function l(m) {
    const S = e.player();
    if (!S.address) return null;
    const k = S.address, x = [];
    if (x.push(an("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !S.unlocked)
      return x.push(an("p", "Unlock your player first.", "ppp-warn")), x;
    const C = u(k);
    if (c || (c = an("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !C) {
      c.value = i;
      const re = Aa("Move to this player", () => {
        const w = i.trim();
        if (!Un(w)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (w === k) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(k), w), i = "", o = "", e.changed();
      }, "tiny"), te = an("div", "", "ppp-pick");
      return te.append(c, " ", re), x.push(te), o && x.push(an("p", o, "ppp-warn")), x;
    }
    const j = an("p", "Moving to ", "");
    if (j.append(an("code", C, "ppp-addr-full"), " ", Aa("Change", () => {
      e.store.set(t(k), null), e.changed();
    }, "tiny")), x.push(j), !m) return x;
    const O = e.busy() || !!s, T = e.copies();
    x.push(an("p", "1 · Your copies of editions", "ppp-cyan")), T.length || x.push(an("p", "This player has no copies of editions.", "ppp-mute"));
    for (const re of T) {
      const te = an("p", `${re.title} · No. ${re.copy} `, "");
      if (re.plays) te.append(an("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const w = Aa(s === re.id ? "Confirm in the box below…" : "Give to that player", () => void h(re, C), "tiny");
        w.disabled = O, te.append(w);
      }
      x.push(te);
    }
    x.push(an("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== k || n.error && Date.now() - n.at > 3e4) && (r || d(k));
    const K = e.sent(), F = e.record(), D = (re, te) => {
      const w = an("p", `#${re} · ${te} `, ""), E = K[String(re)];
      if (E) {
        w.append(an("span", E.to === C ? "on its way ✓ " : `sent to ${E.to} `, "ppp-ok"));
        const R = an("a", "tx");
        R.href = e.explorer(E.txid), R.target = "_blank", R.rel = "noopener", w.append(R);
      } else {
        const R = Aa("Send", () => void e.sendInscription(re, C), "tiny");
        R.disabled = O, w.append(R);
      }
      return w;
    };
    if (!n || n.for !== k || r) x.push(an("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) x.push(an("p", n.error, "ppp-warn"), Aa("Try again", () => void d(k), "tiny"));
    else {
      const re = n.view;
      re.songs.length && x.push(an("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const te of re.songs) x.push(D(te.id, `${te.title || "Song"} (song)`));
      for (const te of re.images) te !== F && x.push(D(te, "image"));
      re.more && x.push(an("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    F !== null && x.push(D(F, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && F === null && x.push(an("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), x.push(an("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), x.push(an("p", "3 · Last, the STX", "ppp-cyan"));
    const fe = e.linked();
    if (fe) x.push(an("p", `This player is linked to ${fe}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === C) x.push(an("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      x.push(an("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const re = Aa("Send returns to that player", () => e.setReturnTo(C), "tiny");
      re.disabled = O, x.push(re);
    }
    return x.push(an("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && x.push(an("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), x;
  }
  return { body: l };
}
const EM = "xtrata.xyz/radio/listener", $M = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, Rl = 10, Zm = 7 * 24 * 60 * 60 * 1e3, bx = (e) => ({
  domain: cr({ name: zt(EM), version: zt("1"), "chain-id": On(1) }),
  message: cr({
    purpose: zt($M[e.action]),
    action: zt(e.action),
    listener: zt(e.listener),
    wallet: zt(e.wallet),
    issued: On(e.issued)
  })
}), IM = (e) => Ku(Ju(HC(bx(e))));
function CM(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? I5(C5(IM(e), Yp(n)), Ho.Mainnet) : null;
  } catch {
    return null;
  }
}
function Qm(e) {
  if (!e || !Un(e.listener) || !Array.isArray(e.members)) return null;
  const t = e.members.filter((o) => Un(o == null ? void 0 : o.wallet) && Number.isSafeInteger(o == null ? void 0 : o.joinedAt)).map((o) => ({ wallet: o.wallet, joinedAt: o.joinedAt, ...o.hidden ? { hidden: !0 } : {} })), n = e.primary, r = n && Un(n.wallet) && (n.source === "chosen" || n.source === "linked") ? { wallet: n.wallet, source: n.source, setAt: Number.isSafeInteger(n.setAt) ? n.setAt : null } : null, s = e.previous && Un(e.previous.wallet) && Number.isSafeInteger(e.previous.until) ? { wallet: e.previous.wallet, until: e.previous.until } : null;
  return {
    listener: e.listener,
    linked: Un(e.linked) ? e.linked : null,
    members: t,
    hiddenCount: Number.isSafeInteger(e.hiddenCount) && e.hiddenCount > 0 ? e.hiddenCount : 0,
    primary: r,
    previous: s,
    nextPrimaryAt: Number.isSafeInteger(e.nextPrimaryAt) ? e.nextPrimaryAt : null,
    own: e.own === !0
  };
}
const Xe = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, sr = (e, t, n = "tiny") => {
  const r = Xe("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Sf = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), zl = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), Xl = (e) => /cancel|reject|denied|closed|not now/i.test(e), LM = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function TM(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let c = !1, u = null, d = !1, h = null, l = "", m = "", S = "", k = !1, x = "", C = "", j = null, O = "", T = "", K = !1, F = "", D = null, fe = null, re = !1, te = !1;
  const w = (he, ue = !1) => {
    T = he, K = ue, e.changed();
  }, E = (he) => {
    x = he, e.changed();
  };
  async function R(he, ue = !1) {
    if (!(s || !ue && n === he && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let A;
        if (e.player().canSign) {
          const X = await e.readOwn();
          A = (await e.json("/radio/listener", Sf({ request: X.request, listenerSignature: X.signature }))).view;
        } else A = (await e.json("/radio/listener?listener=" + encodeURIComponent(he))).view;
        const _ = Qm(A);
        if (!_ || _.listener !== he) throw new Error("unreadable");
        t = _, n = he, r = "";
      } catch {
        n = he, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const H = (he) => [he, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((ue) => ue.wallet)) ?? []];
  async function W(he) {
    if (!c) {
      c = !0, e.changed();
      try {
        await Promise.all(H(he).map(async (ue) => {
          const A = i.get(ue);
          if (!(A != null && A.songs && Date.now() - A.at < 12e4))
            try {
              const _ = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(ue));
              if (!Array.isArray(_ == null ? void 0 : _.songs)) throw new Error("unreadable");
              i.set(ue, { at: Date.now(), more: !!_.more, songs: _.songs.filter((X) => Number.isSafeInteger(X == null ? void 0 : X.id)).map((X) => ({ id: X.id, title: String(X.title ?? ""), artist: String(X.artist ?? "") })) });
            } catch {
              i.set(ue, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        c = !1, e.changed();
      }
    }
  }
  async function Q(he) {
    const ue = await e.json("/radio/listener", Sf(he)), A = Qm(ue == null ? void 0 : ue.view);
    A && A.listener === n ? t = A : n && await R(n, !0);
  }
  async function ge(he) {
    const ue = await e.signWallet(he.wallet, bx(he)), A = CM(he, ue);
    if (A === he.wallet) return ue;
    if (!A) throw new Error("The wallet did not sign. Nothing changed.");
    return C = A, null;
  }
  const Ce = (he = !1) => {
    u = he ? "choose" : "about", d = he, l = "", m = "", S = "", x = "", C = "", j = null, D && (D.value = ""), T = "", e.changed();
  }, Je = () => {
    u = null, x = "", C = "", h = null, e.changed();
  };
  async function N(he) {
    const ue = S.trim();
    x = "";
    let A = ue, _ = "";
    if (LM.test(ue)) {
      k = !0, e.changed();
      try {
        A = await e.resolveName(ue.toLowerCase()) ?? "";
      } catch {
        A = "";
      } finally {
        k = !1;
      }
      if (!A) {
        E(`Could not find a wallet for ${ue}. Check the name, or paste its SP address instead.`);
        return;
      }
      _ = ue.toLowerCase();
    }
    if (!Un(A)) {
      E("Enter the wallet’s SP address, or its .btc name.");
      return;
    }
    if (A === he) {
      E("That is this player itself. Enter another wallet.");
      return;
    }
    if (H(he).includes(A)) {
      E(`${e.who(A)} is under this player already.`);
      return;
    }
    l = A, m = _ || e.nameOf(A) || "", u = "sign", x = "", C = "", e.changed();
  }
  async function P(he) {
    if (!O) {
      O = "join", x = "", C = "", e.changed();
      try {
        const ue = { action: "join", listener: he, wallet: l, issued: e.now() }, A = await ge(ue);
        if (!A) return;
        u = "confirm", e.changed();
        const _ = await e.signListener("join", l, m || e.nameOf(l), ue.issued);
        if (_.request.issued !== ue.issued || _.request.wallet !== l || _.request.listener !== he) throw new Error("The box signed something different. Nothing changed: try again.");
        await Q({ request: _.request, walletSignature: A, listenerSignature: _.signature }), j = l, u = "done", i.delete(l), W(he);
      } catch (ue) {
        const A = (ue == null ? void 0 : ue.message) || "";
        u = "sign", x = Xl(A) ? "Stopped. Nothing changed. Sign again when you are ready." : A || "Nothing changed. Try again.";
      } finally {
        O = "", e.changed();
      }
    }
  }
  function ce(he, ue) {
    const A = Xe("div", "", "ppp-walk"), _ = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    A.append(Xe("p", u === "done" ? "Added ✓" : `Add a wallet · step ${_} of 4`, "ppp-walk-step"));
    const X = e.busy() || !!O, ye = () => sr(u === "done" ? "Finished" : "Cancel", Je, "tiny");
    if (u === "about") {
      A.append(
        Xe("p", "What joining means", "ppp-walk-title"),
        Xe("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        Xe("p", "This player can sign compilations of the songs a joined wallet holds."),
        Xe("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        Xe("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const Fe = Xe("div", "", "ppp-walk-actions");
      return Fe.append(sr("I understand, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", ye()), A.append(Fe), A;
    }
    if (u === "choose") {
      A.append(Xe("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const Fe = Xe("ol", "", "ppp-walk-list");
      Fe.append(
        Xe("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        Xe("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), A.append(Fe), e.hasStacksWallet() || A.append(Xe("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), D || (D = Xe("input"), D.type = "text", D.placeholder = "name.btc or SP… address", D.autocomplete = "off", D.spellcheck = !1, D.setAttribute("aria-label", "The .btc name or address of the wallet to add"), D.oninput = () => {
        S = D.value;
      }, D.onkeydown = (pt) => {
        pt.key === "Enter" && N(he);
      }), document.activeElement !== D && (D.value = S);
      const Et = sr(k ? "Looking up…" : "Next", () => void N(he), "primary");
      Et.disabled = k;
      const Mt = Xe("div", "", "ppp-pick");
      Mt.append(D, " ", Et), A.append(Mt), x && A.append(Xe("p", x, "ppp-warn"));
      const St = Xe("div", "", "ppp-walk-actions");
      return St.append(ye()), A.append(St), A;
    }
    const be = `${m ? m + " · " : ""}${l}`;
    if (u === "sign") {
      if (A.append(Xe("p", "Sign in Xverse or Leather", "ppp-walk-title"), Xe("p", "Adding:"), Xe("code", be, "ppp-addr-full")), C) {
        A.append(Xe("p", `Xverse or Leather signed as ${e.who(C)} (${C}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const St = Xe("div", "", "ppp-walk-actions"), pt = sr(`Add ${e.who(C)} instead`, () => {
          if (C === he || H(he).includes(C)) {
            E(`${e.who(C)} is ${C === he ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          l = C, m = e.nameOf(C) || "", C = "", x = "", e.changed();
        }, "tiny");
        return St.append(sr("I switched: sign again", () => void P(he), "primary"), " ", pt, " ", ye()), A.append(St), x && A.append(Xe("p", x, "ppp-warn")), A;
      }
      A.append(Xe("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const Fe = Xe("div", "", "ppp-walk-actions"), Et = sr(O ? "Waiting for Xverse or Leather…" : "Sign", () => void P(he), "primary");
      Et.disabled = X;
      const Mt = sr("Change wallet", () => {
        u = "choose", x = "", e.changed();
      }, "tiny");
      return Mt.disabled = !!O, Fe.append(Et, " ", Mt, " ", ye()), A.append(Fe), O && A.append(Xe("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), x && A.append(Xe("p", x, "ppp-warn")), A;
    }
    if (u === "confirm") {
      A.append(
        Xe("p", "Now confirm in your player", "ppp-walk-title"),
        Xe("p", "Xverse or Leather signed ✓", "ppp-ok"),
        Xe("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const Fe = Xe("div", "", "ppp-walk-actions");
      return Fe.append(sr("Show me the box", () => e.showBox(), "primary")), A.append(Fe), A;
    }
    const qe = j, at = ue.members.find((Fe) => Fe.wallet === qe), Ve = i.get(qe);
    A.append(Xe("p", `${e.who(qe)} is under your player`, "ppp-walk-title")), A.append(Xe("p", Ve ? Ve.songs ? `${Ve.songs.length}${Ve.more ? "+" : ""} song${Ve.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", Ve != null && Ve.songs ? "ppp-ok" : "ppp-mute")), at && A.append(Xe("p", `It can be your main name from ${zl(Math.max(at.joinedAt + Zm, ue.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const $e = Xe("div", "", "ppp-walk-actions"), Ye = h;
    return Ye && $e.append(sr(Ye.label, () => {
      Je(), Ye.go();
    }, "primary"), " "), ue.members.length < Rl && $e.append(sr("Add another wallet", () => {
      const Fe = h;
      Ce(!0), h = Fe;
    }, Ye ? void 0 : "primary"), " "), $e.append(ye()), A.append($e), ue.members.length < Rl && A.append(Xe("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), A;
  }
  async function Be(he, ue) {
    if (!O) {
      O = "primary" + ue, C = "", w(`Step 1 of 2: sign in Xverse or Leather as ${e.who(ue)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "primary", listener: he, wallet: ue, issued: e.now() }, _ = await ge(A);
        if (!_) {
          w(`Xverse or Leather signed as ${e.who(C)}, not ${e.who(ue)}. Switch to ${e.who(ue)} in the extension, then tap Make main name again.`);
          return;
        }
        w("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const X = await e.signListener("primary", ue, e.nameOf(ue), A.issued);
        await Q({ request: X.request, walletSignature: _, listenerSignature: X.signature }), w(`Main name set ✓ Your player now shows as ${e.who(ue)}.`, !0);
      } catch (A) {
        const _ = (A == null ? void 0 : A.message) || "";
        w(Xl(_) ? "Stopped. Nothing changed." : _ || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  async function Me(he, ue, A) {
    if (!O) {
      O = he + ue, w("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const _ = await e.signListener(he, ue, e.nameOf(ue));
        await Q({ request: _.request, listenerSignature: _.signature }), he === "leave" && i.delete(ue), w(A, !0);
      } catch (_) {
        const X = (_ == null ? void 0 : _.message) || "";
        w(Xl(X) ? "Stopped. Nothing changed." : X || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  async function Ze(he) {
    var ue;
    if (!O) {
      O = "out" + he, C = "", w(`Sign in Xverse or Leather as ${e.who(he)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "leave", listener: "", wallet: he, issued: e.now() }, _ = await ge(A);
        if (!_) {
          w(`Xverse or Leather signed as ${e.who(C)}, not ${e.who(he)}. Switch to it in the extension, then try again.`);
          return;
        }
        const X = await e.json("/radio/listener", Sf({ request: A, walletSignature: _ }));
        F = "", fe && (fe.value = ""), (ue = X == null ? void 0 : X.view) != null && ue.listener && X.view.listener === n && await R(n, !0), w(`Taken out ✓ ${e.who(he)} is no longer under that player.`, !0);
      } catch (A) {
        const _ = (A == null ? void 0 : A.message) || "";
        w(Xl(_) ? "Stopped. Nothing changed." : _ || "Nothing changed. Try again.");
      } finally {
        O = "", e.changed();
      }
    }
  }
  function Xt() {
    const he = e.player().root;
    if (!t || t.listener !== he) return "";
    const ue = t.members.length, A = t.primary ? e.who(t.primary.wallet) : "";
    return A ? `${A}${ue ? ` + ${ue} wallet${ue === 1 ? "" : "s"}` : ""}` : ue ? `${ue} wallet${ue === 1 ? "" : "s"}` : "";
  }
  function et(he) {
    var en;
    const ue = e.player();
    if (!ue.root) return null;
    const A = ue.root;
    if (ue.canSign && (n !== A || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && R(A), !he) return [];
    const _ = [];
    if (!ue.unlocked)
      return _.push(Xe("p", "Unlock your player first.", "ppp-warn")), _;
    if (!ue.canSign)
      return _.push(Xe("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), _;
    if (s && !t)
      return _.push(Xe("p", "Checking the wallets under this player…", "ppp-mute")), _;
    if (r || !t || t.listener !== A)
      return _.push(Xe("p", r || "Checking…", "ppp-warn"), sr("Try again", () => void R(A, !0))), _;
    const X = t, ye = e.busy() || !!O, be = e.now();
    if (u)
      return _.push(ce(A, X)), _;
    _.push(Xe("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const qe = Xe("p", "Main name: ");
    X.primary ? qe.append(Xe("strong", e.who(X.primary.wallet)), X.primary.source === "linked" ? " (your linked wallet)" : "") : qe.append(Xe("span", "none yet (the player shows under its own address)", "ppp-mute")), _.push(qe), X.previous && _.push(Xe("p", `Previously ${e.who(X.previous.wallet)}, shown beside it until ${zl(X.previous.until)}.`, "ppp-mute")), X.nextPrimaryAt && _.push(Xe("p", `The main name can change again from ${zl(X.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const at = Xe("div", "", "ppp-umbrella-list"), Ve = (rt) => {
      var B;
      return ((B = X.primary) == null ? void 0 : B.wallet) === rt;
    }, $e = (rt, B) => {
      if (Ve(rt)) return Xe("span", "main name ✓", "ppp-ok");
      const oe = Math.max(B !== null ? B + Zm : 0, X.nextPrimaryAt ?? 0);
      if (oe > be) return Xe("span", `main name from ${zl(oe)}`, "ppp-mute");
      const Z = sr(O === "primary" + rt ? "Signing…" : "Make main name", () => void Be(A, rt));
      return Z.disabled = ye, Z;
    }, Ye = (rt, B, oe) => {
      const Z = Xe("div", "", "ppp-umbrella-row"), v = Xe("div", "", "ppp-umbrella-who");
      v.append(Xe("strong", e.who(rt)), Xe("span", " · " + B, "ppp-mute"), Xe("code", rt, "ppp-addr-full"));
      const I = Xe("div", "", "ppp-umbrella-act");
      return I.append(...oe), Z.append(v, I), Z;
    };
    X.linked && at.append(Ye(X.linked, "linked to this player", [$e(X.linked, null)]));
    for (const rt of X.members) {
      const B = sr(rt.hidden ? "Show" : "Hide", () => void Me(rt.hidden ? "show" : "hide", rt.wallet, rt.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      B.disabled = ye || !rt.hidden && Ve(rt.wallet), !rt.hidden && Ve(rt.wallet) && (B.title = "The wallet with the main name is always shown.");
      const oe = sr(O === "leave" + rt.wallet ? "Confirm…" : "Take out", () => void Me("leave", rt.wallet, `Taken out ✓ ${e.who(rt.wallet)} is no longer under this player. Anything made before stays.`));
      oe.disabled = ye, at.append(Ye(rt.wallet, rt.hidden ? "hidden" : "joined", [$e(rt.wallet, rt.joinedAt), B, oe]));
    }
    if (_.push(at), _.push(Xe("p", `${X.members.length} of ${Rl} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), _.push(Xe("p", ((en = X.primary) == null ? void 0 : en.source) === "chosen" ? `Your plays, likes and awards are credited to ${e.who(X.primary.wallet)}, your main name. Returns still go only to ${X.linked ? e.who(X.linked) : "where the money came from"}.` : "Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.", "ppp-mute")), X.members.length < Rl) {
      const rt = sr("＋ Add a wallet", () => Ce(), "primary ppp-umbrella-add");
      rt.disabled = ye, _.push(rt);
    }
    T && _.push(Xe("p", T, K ? "ppp-ok" : "ppp-warn"));
    const Fe = Xe("details", "", "ppp-umbrella-fold");
    Fe.open = re, Fe.ontoggle = () => {
      re !== Fe.open && (re = Fe.open, e.changed());
    };
    const Et = H(A);
    let Mt = 0, St = 0, pt = 0;
    for (const rt of Et) {
      const B = i.get(rt);
      B && (pt++, B.songs ? Mt += B.songs.length : St++);
    }
    if (Fe.append(Xe("summary", pt === Et.length ? `Songs across your wallets (${Mt}${St ? "+" : ""})` : "Songs across your wallets")), re) {
      Et.some((B) => !i.has(B)) && !c && W(A);
      for (const B of Et) {
        const oe = i.get(B), Z = B === A ? "this player" : e.who(B);
        if (!oe) {
          Fe.append(Xe("p", `${Z}: checking…`, "ppp-mute"));
          continue;
        }
        if (!oe.songs) {
          Fe.append(Xe("p", `${Z}: unavailable right now`, "ppp-warn"));
          continue;
        }
        const v = Xe("p", "");
        if (v.append(Xe("strong", Z), ` · ${oe.songs.length}${oe.more ? "+" : ""} song${oe.songs.length === 1 ? "" : "s"}`), Fe.append(v), oe.songs.length) {
          const I = Xe("ul", "", "ppp-umbrella-songs");
          for (const V of oe.songs.slice(0, 40)) I.append(Xe("li", `#${V.id} · ${V.title || "Song"}${V.artist ? ` · ${V.artist}` : ""}`));
          oe.songs.length > 40 && I.append(Xe("li", `and ${oe.songs.length - 40} more`, "ppp-mute")), Fe.append(I);
        }
      }
      pt === Et.length && Fe.append(Xe("p", St ? `${Mt} songs so far; ${St} wallet${St === 1 ? "" : "s"} could not be read.` : `${Mt} songs in all, under one holder.`, "ppp-mute"));
      const rt = sr("Look again", () => {
        i.clear(), W(A);
      });
      rt.disabled = c, Fe.append(rt);
    }
    _.push(Fe);
    const dt = Xe("details", "", "ppp-umbrella-fold");
    if (dt.open = te, dt.ontoggle = () => {
      te !== dt.open && (te = dt.open, e.changed());
    }, dt.append(Xe("summary", "A wallet of yours under someone else’s player?")), te) {
      dt.append(Xe("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), fe || (fe = Xe("input"), fe.type = "text", fe.placeholder = "SP… address of your wallet", fe.autocomplete = "off", fe.spellcheck = !1, fe.setAttribute("aria-label", "Address of your wallet to take out"), fe.oninput = () => {
        F = fe.value;
      }), document.activeElement !== fe && (fe.value = F);
      const rt = sr(O.startsWith("out") ? "Signing…" : "Take it out", () => {
        const oe = F.trim();
        if (!Un(oe)) {
          w("Enter a Stacks address starting SP.");
          return;
        }
        Ze(oe);
      });
      rt.disabled = ye;
      const B = Xe("div", "", "ppp-pick");
      B.append(fe, " ", rt), dt.append(B);
    }
    return _.push(dt), _;
  }
  function ke() {
    const he = e.player().root;
    return !he || !t || t.listener !== he ? null : H(he).map((ue) => ({ wallet: ue, songs: i.has(ue) ? i.get(ue).songs : void 0 }));
  }
  function Ne() {
    const he = e.player().root;
    he && (i.clear(), (t == null ? void 0 : t.listener) === he ? W(he) : R(he).then(() => {
      (t == null ? void 0 : t.listener) === he && W(he);
    }));
  }
  return {
    body: et,
    summary: Xt,
    songsByWallet: ke,
    readSongs: Ne,
    mainWallet: () => {
      var he;
      return (he = t == null ? void 0 : t.primary) == null ? void 0 : he.wallet;
    },
    /** The main name the player CHOSE (stage 2: plays, likes and awards are credited to it), or undefined. */
    chosenMain: () => {
      var ue;
      const he = e.player().root;
      return he && (t == null ? void 0 : t.listener) === he && ((ue = t.primary) == null ? void 0 : ue.source) === "chosen" ? t.primary.wallet : void 0;
    },
    /** The player's other wallets (linked, then joined, hidden ones included), or null while not read yet. */
    otherWallets: () => {
      const he = e.player().root;
      return he && (t == null ? void 0 : t.listener) === he ? [...t.linked ? [t.linked] : [], ...t.members.map((ue) => ue.wallet)] : null;
    },
    walking: () => u !== null,
    /** Start the walk from elsewhere (Release music); once the wallet is in, `back` is offered to return there. */
    addWallet: (he) => {
      u || Ce(), h = he ?? null;
    },
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const De = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Jn = (e, t, n, r) => {
  const s = De("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, NM = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, ql = (e) => String(e).padStart(2, "0"), ew = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), MM = (e) => e <= 8 ? 1 : 2;
function BM(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const tw = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, PM = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, xf = (e, t, n) => Math.min(n, Math.max(t, e)), _M = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, Gl = (e) => Math.cos(e * Math.PI / 180) > 0;
function Sx(e) {
  const t = e.layout === "shop", n = De("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, u = "", d = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = h(), m = h(), S = 0, k = 0, x = null;
  function C() {
    if (!x) return;
    const A = l, { body: _, zoom: X, faces: ye } = x;
    if (X.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, x.cd) {
      _.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, _.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const be = -178 * A.lid;
      ye.lid && (ye.lid.style.transform = `translateZ(6px) rotateY(${be.toFixed(2)}deg)`);
      const qe = Gl(A.yaw), at = Gl(A.yaw + be);
      j(ye.tray, qe), j(ye.rear, !qe), j(ye.out, at && (A.lid > 0.02 || qe)), j(ye.in, !at && A.lid > 0.02);
    } else {
      _.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const be = Gl(A.yaw);
      j(ye.front, be), j(ye.back, !be), ye.rec && (ye.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), ye.wrap && (ye.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const j = (A, _) => {
    if (!A) return;
    const X = _ ? "" : "hidden";
    A.style.visibility !== X && (A.style.visibility = X);
  };
  function O(A) {
    S = 0;
    const _ = k ? Math.min(0.05, (A - k) / 1e3) : 1 / 60;
    k = A;
    const X = PM() ? 1 : 1 - Math.exp(-_ * 9);
    let ye = !1;
    for (const be of Object.keys(l)) {
      const qe = m[be] - l[be];
      Math.abs(qe) < (be === "zoom" || be === "lid" || be === "rec" || be === "shift" ? 1e-3 : 0.05) ? l[be] = m[be] : (l[be] += qe * X, ye = !0);
    }
    C(), ye ? S = requestAnimationFrame(O) : k = 0;
  }
  const T = () => {
    S || (k = 0, S = requestAnimationFrame(O));
  }, K = () => {
    l = { ...m }, C();
  };
  function F(A) {
    const _ = /* @__PURE__ */ new Map();
    let X = null, ye = !1, be = 0;
    const qe = () => {
      const [$e, Ye] = [..._.values()];
      return $e && Ye ? Math.hypot($e.x - Ye.x, $e.y - Ye.y) : 0;
    }, at = () => {
      const [$e] = [..._.values()];
      X = { x: $e.x, y: $e.y, yaw: m.yaw, pitch: m.pitch, panX: m.panX, panY: m.panY, dist: qe(), zoom: m.zoom };
    };
    A.addEventListener("pointerdown", ($e) => {
      _.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), _.size === 1 && (ye = !1), at();
    }), A.addEventListener("pointermove", ($e) => {
      if (!_.has($e.pointerId) || !X) return;
      if (_.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), _.size >= 2) {
        const Et = qe();
        X.dist > 0 && (m.zoom = xf(X.zoom * (Et / X.dist), 1, 3), m.zoom === 1 && (m.panX = 0, m.panY = 0), ye = !0, K());
        return;
      }
      const Ye = $e.clientX - X.x, Fe = $e.clientY - X.y;
      if (!(!ye && Math.hypot(Ye, Fe) < 6)) {
        if (!ye) {
          ye = !0;
          try {
            A.setPointerCapture($e.pointerId);
          } catch {
          }
        }
        m.zoom > 1.02 ? (m.panX = X.panX + Ye, m.panY = X.panY + Fe) : (m.yaw = X.yaw + Ye * 0.6, $e.pointerType === "mouse" && (m.pitch = xf(X.pitch - Fe * 0.3, -35, 35))), K();
      }
    });
    const Ve = ($e) => {
      if (_.delete($e.pointerId), _.size) {
        at();
        return;
      }
      if (X = null, ye) {
        fe();
        return;
      }
      if ($e.pointerType !== "mouse") {
        const Ye = Date.now();
        Ye - be < 320 ? (D(m.zoom > 1.02 ? 1 : 2.2), be = 0, ye = !0) : be = Ye;
      }
    };
    A.addEventListener("pointerup", Ve), A.addEventListener("pointercancel", Ve), A.addEventListener("click", ($e) => {
      ye && ($e.stopPropagation(), $e.preventDefault(), ye = !1);
    }, !0), A.addEventListener("dblclick", ($e) => {
      $e.preventDefault(), D(m.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", ($e) => {
      $e.ctrlKey && ($e.preventDefault(), m.zoom = xf(m.zoom * Math.exp(-$e.deltaY / 200), 1, 3), m.zoom === 1 && (m.panX = 0, m.panY = 0), K());
    }, { passive: !1 });
  }
  function D(A) {
    m.zoom = A, A === 1 && (m.panX = 0, m.panY = 0), T();
  }
  function fe() {
    const A = w();
    if (!A) return;
    const _ = !Gl(m.yaw);
    _ && o !== "back" ? (o = "back", Me(A)) : !_ && o === "back" && (o = "front", Me(A));
  }
  const re = (A, _, X) => (_ ? A.style.backgroundImage = `url("${_.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${NM(X)} 45% 32%)`, A), te = (A, _) => re(De("span", _), e.art(A), A.id), w = () => s ? e.albums().find((A) => A.key === s) : void 0;
  function E(A) {
    const _ = Jn(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => W(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), X = De("span", "rk-sp-band");
    return X.append(De("span", "rk-sp-t", A.title), ...A.by ? [De("span", "rk-sp-b", A.by)] : []), _.append(te(A, "rk-sp-art"), X), _.setAttribute("aria-expanded", String(s === A.key)), _;
  }
  function R(A) {
    const _ = Jn(`rk-lp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => W(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return _.append(te(A, "rk-lp-art")), _.setAttribute("aria-expanded", String(s === A.key)), _;
  }
  function H(A) {
    const _ = Jn(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`,
      "",
      () => W(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), X = te(A, "rk-fc-art");
    return A.badge && X.append(De("span", "rk-fc-badge", A.badge)), _.append(X, De("b", "rk-fc-t", A.title), ...A.by ? [De("span", "rk-fc-b", A.by)] : [], ...A.tag ? [De("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [De("span", "rk-fc-mark", A.mark)] : []), _.setAttribute("aria-haspopup", "dialog"), _;
  }
  function W(A) {
    if (A === null || s === A) {
      s = null, ke(!0);
      return;
    }
    s = A, o = "front", c = !1, d = !0, l = h(), m = h(), ke(!0), requestAnimationFrame(t ? () => {
      var _;
      return (_ = n.querySelector(".rk-out .rk-close")) == null ? void 0 : _.focus({ preventScroll: !0 });
    } : () => {
      var _;
      return (_ = n.querySelector(".rk-out")) == null ? void 0 : _.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function Q(A, _) {
    const X = De("div", `rk-rear ${_}`);
    X.append(De("b", "rk-rear-t", A.title), De("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const ye = De("ol", "rk-songs"), be = MM(A.songs.length);
    ye.style.setProperty("--cols", String(be)), ye.style.setProperty("--rows", String(Math.ceil(A.songs.length / be))), A.songs.forEach((Ve, $e) => {
      const Ye = De("li"), Fe = Jn("rk-song", "", () => e.play(A, Ve.id), `Play ${Ve.title}`);
      Fe.dataset.song = String(Ve.id), Fe.append(De("span", "rk-n", ql($e + 1)), De("span", "rk-st", Ve.title)), Ye.append(Fe), ye.append(Ye);
    });
    const qe = De("div", "rk-rear-f"), at = De("span", "rk-bars");
    at.setAttribute("aria-hidden", "true");
    for (const Ve of BM(A.id)) {
      const $e = De("i");
      $e.style.width = `${Ve}px`, at.append($e);
    }
    return qe.append(De("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), at), X.append(ye, qe), X;
  }
  function ge(A) {
    const _ = Jn("rk-cdisc", "", () => e.play(A), `Play ${A.title}`), X = re(De("span", "rk-cdisc-face"), e.art(A), A.id);
    return X.append(De("b", "rk-cdisc-t", A.title), De("span", "rk-cdisc-b", A.by), De("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), De("span", "rk-hub")), _.append(X), _;
  }
  function Ce(A) {
    const _ = De("div", "rk-book"), X = De("div", "rk-book-h");
    X.append(De("b", "", A.title), De("span", "", A.by));
    const ye = De("div", "rk-tiles");
    return ye.style.setProperty("--cols", String(ew(A.songs.length))), ye.style.setProperty("--rows", String(Math.ceil(A.songs.length / ew(A.songs.length)))), A.songs.forEach((be, qe) => {
      const at = Jn("rk-tile", "", () => e.play(A, be.id), `Play ${be.title}`);
      at.dataset.song = String(be.id);
      const Ve = De("span", "rk-tile-art"), $e = e.songArt(be.id);
      $e ? re(Ve, $e, A.id) : (re(Ve, e.art(A), A.id), Ve.append(De("span", "rk-tile-no", ql(qe + 1)))), Ve.append(De("span", "rk-tile-now", "▶ PLAYING")), at.append(Ve, De("span", "rk-tile-t", `${ql(qe + 1)} · ${be.title}`)), ye.append(at);
    }), _.append(X, ye), _;
  }
  function Je(A) {
    const _ = De("div", "rk-stage rk-cdstage"), X = De("div", "rk-zoom"), ye = De("div", "rk-case"), be = De("div", "rk-face rk-tray");
    be.append(ge(A));
    const qe = Q(A, "rk-face rk-cd-rear"), at = De("div", "rk-lid"), Ve = De("div", "rk-face rk-lid-out");
    Ve.append(te(A, "rk-front-art"), De("span", "rk-hinge")), A.copy && Ve.append(De("span", "rk-sticker", `${A.copy} · CD`)), Ve.addEventListener("click", () => Be(A, "open"));
    const $e = De("div", "rk-face rk-lid-in");
    return $e.append(Ce(A)), at.append(Ve, $e), ye.append(be, qe, at), X.append(ye), _.append(X), F(_), x = { stage: _, zoom: X, body: ye, faces: { tray: be, rear: qe, lid: at, out: Ve, in: $e }, cd: !0 }, _;
  }
  function N(A) {
    const _ = De("div", "rk-stage rk-lpstage"), X = De("div", "rk-zoom"), ye = De("div", "rk-lpwrap"), be = De("div", "rk-jacket"), qe = Jn("rk-rec", "", () => e.play(A), `Play ${A.title}`), at = De("span", "rk-rec-spin");
    at.append(re(De("span", "rk-rec-label"), e.art(A), A.id), De("span", "rk-rec-hole")), qe.append(at);
    const Ve = De("div", "rk-face rk-jk-front");
    Ve.append(te(A, "rk-front-art")), A.copy && Ve.append(De("span", "rk-sticker", `${A.copy} · Vinyl`)), Ve.addEventListener("click", () => Be(A, o === "out" ? "front" : "out"));
    const $e = Q(A, "rk-face rk-jk-back");
    return be.append(qe, Ve, $e), ye.append(be), X.append(ye), _.append(X), F(_), x = { stage: _, zoom: X, body: be, faces: { front: Ve, back: $e, rec: qe, wrap: ye }, cd: !1 }, _;
  }
  function P(A) {
    const _ = De("div", "rk-acts"), X = A.format === "cd", ye = [Jn("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(A))];
    A.playing && ye.push(Jn("rk-btn", "Back to the radio", () => e.stop(A)));
    const be = Jn("rk-btn", o === "back" ? "Front" : "Turn over", () => Be(A, o === "back" ? "front" : "back"));
    if (X ? ye.push(Jn("rk-btn", o === "open" ? "Close case" : "Open case", () => Be(A, o === "open" ? "front" : "open")), be) : ye.push(Jn("rk-btn", o === "out" ? "Record back in" : "Take record out", () => Be(A, o === "out" ? "front" : "out")), be), !t) {
      const $e = Jn("rk-btn", "Put away", () => {
        s = null, e.archive(A, !0), ke(!0);
      });
      $e.disabled = e.busy(), ye.push($e);
    }
    _.append(...ye);
    const qe = [];
    if (X && o === "open") {
      const $e = De("div", "rk-parts");
      $e.setAttribute("role", "group"), $e.setAttribute("aria-label", "What to look at");
      const Ye = [["book", "Booklet"], ["disc", "Disc"], ...tw() ? [["both", "Both"]] : []];
      for (const [Fe, Et] of Ye) {
        const Mt = Jn("rk-part", Et, () => {
          i = Fe, ce(), Me(A);
        });
        Mt.setAttribute("aria-pressed", String(i === Fe)), $e.append(Mt);
      }
      qe.push($e);
    }
    qe.push(_, De("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const at = X ? o === "open" : o === "out", Ve = A.songs.filter(($e) => {
      var Ye;
      return (Ye = A.songNotes) == null ? void 0 : Ye[$e.id];
    });
    if (at && (A.liner || Ve.length)) {
      const $e = De("div", "rk-words");
      if ($e.append(De("h4", "rk-words-h", X ? "In the booklet" : "On the inner sleeve")), A.liner) for (const Ye of A.liner.split(/\n{2,}/)) $e.append(De("p", "rk-liner", Ye));
      if (Ve.length) {
        const Ye = De("ol", "rk-snotes");
        for (const Fe of Ve) {
          const Et = De("li");
          Et.dataset.song = String(Fe.id), Et.append(De("b", "", `${ql(A.songs.indexOf(Fe) + 1)} · ${Fe.title}`), De("p", "", A.songNotes[Fe.id])), Ye.append(Et);
        }
        $e.append(Ye);
      }
      qe.push($e);
    }
    return qe;
  }
  function ce() {
    const A = w();
    m.pitch = 0, m.zoom = 1, m.panX = 0, m.panY = 0, m.yaw = _M(m.yaw, o === "back"), m.lid = o === "open" ? 1 : 0, m.rec = o === "out" ? 0.78 : 0.3, m.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, T();
  }
  function Be(A, _) {
    _ === "open" && o !== "open" && (i = tw() ? "both" : "book"), o = _, ce(), Me(A);
  }
  function Me(A, _) {
    const X = n.querySelector(".rk-out");
    if (!X) return;
    X.dataset.view = o, X.dataset.part = i, X.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((be) => be.remove());
    const ye = X.querySelector(".rk-detail") ?? X.querySelector(".rk-close");
    for (const be of P(A)) X.insertBefore(be, ye);
    Xt();
  }
  function Ze(A) {
    var ye;
    const _ = De("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, _.dataset.view = o, _.dataset.part = i, t && (_.setAttribute("role", "dialog"), _.setAttribute("aria-modal", "true"), _.setAttribute("aria-label", A.title));
    const X = (ye = e.detail) == null ? void 0 : ye.call(e, A);
    return X && X.classList.add("rk-detail"), _.append(
      A.format === "cd" ? Je(A) : N(A),
      ...P(A),
      ...X ? [X] : [],
      Jn("rk-close", "✕", () => {
        s = null, ke(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && _.addEventListener("keydown", (be) => {
      be.key === "Escape" && (s = null, ke(!0));
    }), _;
  }
  function Xt() {
    const A = e.now(), _ = w(), X = !!(_ != null && _.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((ye) => ye.classList.toggle("is-now", !!(_ != null && _.playing) && Number(ye.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((ye) => ye.classList.toggle("is-spin", X));
  }
  function et(A) {
    const _ = De("div", "rk-arc");
    if (!A.length)
      return _.append(De("p", "rk-mute", "Nothing put away.")), _;
    for (const X of A) {
      const ye = De("div", "rk-arc-row"), be = De("span", "rk-arc-t");
      be.append(De("b", "", X.title), De("small", "", [X.by, X.format === "vinyl" ? "Vinyl" : "", X.copy].filter(Boolean).join(" · "))), ye.append(te(X, "rk-arc-art"), be, Jn("rk-btn", "Back on the rack", () => e.archive(X, !1))), X.removable && ye.append(Jn("rk-btn rk-rm", "Remove", () => e.remove(X), `Remove ${X.title} from your player`));
      for (const qe of ye.querySelectorAll("button")) qe.disabled = e.busy();
      _.append(ye);
    }
    return _.append(De("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), _;
  }
  function ke(A = !1) {
    var dt, en, rt, B, oe;
    const _ = e.albums(), X = s ? _.find((Z) => Z.key === s) : void 0, ye = JSON.stringify([_.map((Z) => [Z.key, Z.archived, Z.playing, Z.copy, Z.format, Z.tag, Z.badge, Z.mark, !!Z.liner, Z.songNotes ? Object.keys(Z.songNotes).length : 0, !!e.art(Z)]), s, X == null ? void 0 : X.songs.map((Z) => !!e.songArt(Z.id)), c, e.note(), e.busy(), _.length ? "" : ((dt = e.empty) == null ? void 0 : dt.call(e)) ?? ""]), be = ((en = e.stamp) == null ? void 0 : en.call(e)) ?? "";
    if (!A && ye === u) {
      if (be !== r && X) {
        r = be;
        const Z = n.querySelector(".rk-out .rk-detail"), v = (rt = e.detail) == null ? void 0 : rt.call(e, X);
        v && v.classList.add("rk-detail"), Z && v ? Z.replaceWith(v) : Z ? Z.remove() : v && ((B = n.querySelector(".rk-out .rk-close")) == null || B.before(v));
      }
      Xt();
      return;
    }
    u = ye, r = be;
    const qe = _.filter((Z) => !Z.archived), at = _.filter((Z) => Z.archived);
    s && !qe.some((Z) => Z.key === s) && (s = null), S && (cancelAnimationFrame(S), S = 0), x = null;
    const Ve = [], $e = De("div", "rk-head"), Ye = e.heading === void 0 ? "Your albums" : e.heading;
    if (Ye && $e.append(De("h3", "rk-h", Ye)), !t && (at.length || c)) {
      const Z = Jn("rk-arc-btn", `Archived (${at.length})`, () => {
        c = !c, s = null, ke(!0);
      });
      Z.setAttribute("aria-expanded", String(c)), $e.append(Z);
    }
    $e.childElementCount && Ve.push($e);
    const Fe = e.note();
    Fe && Ve.push(De("p", "rk-warn", Fe)), c && Ve.push(et(at));
    const Et = qe.filter((Z) => Z.format === "cd"), Mt = qe.filter((Z) => Z.format === "vinyl");
    qe.length || Ve.push(De("p", "rk-mute", ((oe = e.empty) == null ? void 0 : oe.call(e)) ?? (at.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const St = (Z, v, I, V) => {
      if (!v.length) return;
      const ne = De("div", `rk-shelf ${V}`);
      ne.setAttribute("role", "list"), ne.setAttribute("aria-label", Z);
      for (const Ae of v) {
        const le = I(Ae);
        le.setAttribute("role", "listitem"), ne.append(le);
      }
      Ve.push(De("p", "rk-lab", `${Z} · ${v.length.toLocaleString()}`), ne);
      const de = v.find((Ae) => Ae.key === s);
      de && Ve.push(Ze(de));
    };
    t ? (St("CDs", Et, H, "rk-faces"), St("Vinyl", Mt, H, "rk-faces rk-faces--lp")) : (St("CDs", Et, E, "rk-cds"), St("Vinyl", Mt, R, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const pt = [...n.querySelectorAll(".rk-shelf")].map((Z) => Z.scrollLeft);
    n.replaceChildren(...Ve), [...n.querySelectorAll(".rk-shelf")].forEach((Z, v) => {
      pt[v] && (Z.scrollLeft = pt[v]);
    }), x && (C(), JSON.stringify(l) !== JSON.stringify(m) && T()), Xt();
  }
  function Ne() {
    return !t && !e.albums().length ? null : (ke(), n);
  }
  return { render: Ne, takeOut: (A) => W(A), current: () => s };
}
const nw = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], rw = "xtrata.radio.shop.format.v1", ow = "xtrata.radio.shop.human.v1", OM = 6e4, UM = { single: "Single", ep: "EP", album: "Album" }, Gt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, sw = (e) => Number.isSafeInteger(e) && e >= 0;
function HM(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !sw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(sw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const DM = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), FM = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, iw = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${Or(e.edition.terms.price)} STX`, aw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function jM(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function RM(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(rw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(ow) === "1", c = (() => {
    try {
      const N = new URLSearchParams(location.search), P = N.get("release");
      return P && N.get("buy") === "1" ? P : null;
    } catch {
      return null;
    }
  })();
  const u = /* @__PURE__ */ new Map();
  let d = null;
  async function h() {
    if (!n) {
      n = !0;
      try {
        const N = await e.json("/radio/release/shop");
        if (!Array.isArray(N == null ? void 0 : N.editions)) throw new Error("unreadable");
        t = { items: N.editions.map(HM).filter((P) => !!P && DM(P)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const l = (N) => {
    var P;
    return [N.title, N.subtitle, e.who(N.artist), ((P = N.edition.content.notes) == null ? void 0 : P.genre) ?? "", N.edition.name].join(" ").toLowerCase();
  }, m = () => {
    const N = t.items ?? [], P = s.trim().toLowerCase();
    return jM(N.filter((ce) => ce.edition.content.format === r && (!i || !!ce.edition.human) && (!P || P.split(/\s+/).every((Be) => l(ce).includes(Be)))), o);
  }, S = (N) => {
    if (e.owned(N.id) !== void 0) return "In your rack";
    if (N.edition.soldOut) return "Sold out";
    if (N.edition.terms.status === "paused") return "Not on sale";
    if (N.edition.remaining <= 5) return N.edition.remaining === 0 ? "Being bought" : `${N.edition.remaining} left`;
  }, k = (N) => {
    var Be, Me;
    const P = e.owned(N.id), ce = N.edition.content.size;
    return {
      key: "e:" + N.id,
      id: N.id,
      title: N.title,
      by: N.subtitle || e.who(N.artist),
      format: N.edition.content.format,
      songs: Tr(N).map((Ze) => ({ id: Ze.id, title: Ze.title || `#${Ze.id}` })),
      ...typeof P == "number" ? { copy: `No. ${P} of ${ce.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(N),
      tag: iw(N) + (aw(N) > 0n ? " · plays incl." : ""),
      ...S(N) ? { badge: S(N) } : {},
      ...N.edition.human ? { mark: "Human made" } : {},
      ...(Be = N.edition.content.notes) != null && Be.liner ? { liner: N.edition.content.notes.liner } : {},
      ...(Me = N.edition.content.songNotes) != null && Me.length ? { songNotes: Object.fromEntries(N.edition.content.songNotes.map((Ze) => [Ze.id, Ze.note])) } : {}
    };
  }, x = () => (u.clear(), m().map((N) => (u.set("e:" + N.id, N), k(N))));
  function C(N) {
    var Ne, he;
    const P = u.get(N.key);
    if (!P) return null;
    const ce = P.edition, Be = ce.content.size, Me = Gt("div", "", "shp-deal");
    if (Me.append(Gt("p", [ce.name, ce.content.format === "vinyl" ? "Vinyl" : "CD", UM[ce.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Me.append(Gt("h3", P.title, "shp-t")), Me.append(Gt("p", `Released by ${P.subtitle ? `${P.subtitle} · ` : ""}${e.who(P.artist)}`, "shp-by")), ce.human) {
      const ue = Gt("details", "", "shp-human"), A = ce.human.how === "declared" && ce.human.at ? ` · declared later, ${new Date(ce.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      ue.append(Gt("summary", `✋ Human made${A}`), Gt("p", `Declared and signed by the artist. ${ce.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Me.append(ue);
    }
    const Ze = Gt("p", "", "shp-price");
    Ze.append(Gt("b", iw(P))), aw(P) > 0n && Ze.append(Gt("span", ` + about ${(ce.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Me.append(Ze);
    const Xt = ce.soldOut ? `Sold out · all ${Be.toLocaleString()} copies have gone` : `${ce.sold.toLocaleString()} of ${Be.toLocaleString()} sold · ${ce.remaining.toLocaleString()} left${ce.reserved ? ` (${ce.reserved.toLocaleString()} being paid for)` : ""}`;
    Me.append(Gt("p", Xt, ce.soldOut ? "shp-count is-out" : "shp-count"));
    const et = e.owned(P.id);
    if (ce.terms.status === "paused" && et === void 0) Me.append(Gt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (et !== void 0 || FM(P)) {
      const ue = Gt("div", "", "shp-buy");
      ue.append(...e.buyBox(P)), Me.append(ue);
    }
    const ke = ce.content.notes ?? {};
    if ((Ne = ce.shopNote) != null && Ne.text) {
      const ue = Gt("div", "", "shp-words shp-note");
      ue.append(Gt("h4", "From the artist"), ...ce.shopNote.text.split(/\n{2,}/).map((A) => Gt("p", A))), Me.append(ue);
    }
    if (ke.genre && Me.append(Gt("p", ke.genre, "shp-genre")), ke.description) {
      const ue = Gt("div", "", "shp-words");
      ue.append(Gt("h4", "About it"), ...ke.description.split(/\n{2,}/).map((A) => Gt("p", A))), Me.append(ue);
    }
    if (ke.credits) {
      const ue = Gt("div", "", "shp-words");
      ue.append(Gt("h4", "Credits"), ...ke.credits.split(/\n+/).map((A) => Gt("p", A))), Me.append(ue);
    }
    return (ke.liner || (he = ce.content.songNotes) != null && he.length) && Me.append(Gt("p", ce.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Me;
  }
  const j = Sx({
    layout: "shop",
    heading: null,
    albums: x,
    art: (N) => {
      const P = u.get(N.key);
      return P ? e.coverArt(P) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: (N, P) => {
      const ce = u.get(N.key);
      ce && e.play(ce, P);
    },
    stop: (N) => {
      const P = u.get(N.key);
      P && e.stop(P);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: C,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), O = Gt("div", "", "shp"), T = Gt("div", "", "shp-top"), K = Gt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), F = Gt("div", "", "shp-fmt");
  F.setAttribute("role", "tablist"), F.setAttribute("aria-label", "Shelves");
  const D = (N) => {
    const P = Gt("button", "", "shp-fmt-b");
    return P.type = "button", P.setAttribute("role", "tab"), P.dataset.f = N, P.onclick = () => {
      r !== N && (r = N, e.store.set(rw, N), j.takeOut(null), ge(), e.changed());
    }, P;
  }, fe = D("cd"), re = D("vinyl");
  F.append(fe, re);
  const te = Gt("div", "", "shp-find"), w = Gt("input");
  w.type = "search", w.placeholder = "Search the shop", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Search the shop"), w.oninput = () => {
    s = w.value, j.takeOut(null), e.changed();
  };
  const E = Gt("select");
  E.setAttribute("aria-label", "Sort");
  for (const [N, P] of nw) {
    const ce = Gt("option", P);
    ce.value = N, E.append(ce);
  }
  E.onchange = () => {
    var N;
    o = ((N = nw.find(([P]) => P === E.value)) == null ? void 0 : N[0]) ?? "new", e.changed();
  };
  const R = Gt("label", "", "shp-hm"), H = Gt("input");
  H.type = "checkbox", H.checked = i, H.onchange = () => {
    i = H.checked, e.store.set(ow, i ? "1" : null), j.takeOut(null), ge(), e.changed();
  }, R.append(H, document.createTextNode(" Human made only")), R.title = "Only editions whose artist declared and signed that the music is human made", te.append(w, E);
  const W = Gt("a", "Walk into the 3D record shop ↗", "shp-walk");
  W.href = e.walkUrl, W.target = "_blank", W.rel = "noopener", T.append(K, F, te, R);
  const Q = Gt("div", "", "shp-body");
  O.append(T, Q, W);
  function ge() {
    const N = t.items ?? [], P = (ce) => N.filter((Be) => Be.edition.content.format === ce && (!i || !!Be.edition.human)).length;
    fe.textContent = t.items ? `CDs · ${P("cd")}` : "CDs", re.textContent = t.items ? `Vinyl · ${P("vinyl")}` : "Vinyl";
    for (const ce of [fe, re]) ce.setAttribute("aria-selected", String(ce.dataset.f === r));
  }
  function Ce(N) {
    if (!N) {
      const ce = j.current();
      return ce && (d = ce, j.takeOut(null)), O;
    }
    if (d) {
      const ce = d;
      d = null, (u.has(ce) || m().some((Be) => "e:" + Be.id === ce)) && (j.render(), j.takeOut(ce));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : OM) && h(), c && t.items) {
      const ce = t.items.find((Be) => Be.id === c);
      if (c = null, ce) {
        r = ce.edition.content.format, s = "", w.value = "", ge();
        const Be = j.render();
        Be && Q.firstChild !== Be && Q.replaceChildren(Be), j.takeOut("e:" + ce.id);
      }
    }
    ge();
    const P = j.render();
    return P && Q.firstChild !== P && Q.replaceChildren(P), O;
  }
  return { render: Ce, wants: () => !!c };
}
const cw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, zM = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, XM = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, lw = { cd: "CD", vinyl: "Vinyl" }, kf = 1e4, Si = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, vf = 500, qM = 1e3, Af = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, Ef = "v1", GM = {
  "per-song": "Each sale, after the plays share, is split equally by song and paid to whoever holds each song’s master at the time of the sale. A master is for holding, not trading: if any song’s master is listed for sale, sales of this edition pause for everyone until it is back in a wallet, and no share is paid while it is listed."
}, VM = 10000n, YM = (e) => Number(e / jn(to)), KM = 3e4, ie = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, rn = (e, t, n, r) => {
  const s = ie("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, WM = 5 * 6e4, Vl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), JM = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", uw = { single: "Single", ep: "EP", album: "Album" }, xi = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, Yl = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= KS && r <= WS ? r.toString() : null;
}, dw = (e) => e === "0" ? "" : xi(e).replace(/ STX$/, ""), $f = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= VM ? r.toString() : null;
}, uo = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, ZM = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, If = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Cf = (e) => `about ${YM(BigInt(e)).toLocaleString()} plays`;
function QM(e, t) {
  let n, r = null, s = null, o = null, i = !1, c = !1, u = !1, d = !1, h = "";
  const l = /* @__PURE__ */ new Map();
  let m = "", S = [];
  const k = (B) => {
    var oe;
    return (((oe = t.others) == null ? void 0 : oe.call(t)) ?? []).filter((Z, v, I) => Z !== B && I.indexOf(Z) === v);
  }, x = (B) => {
    var oe;
    return ((oe = t.who) == null ? void 0 : oe.call(t, B)) ?? `${B.slice(0, 6)}…${B.slice(-4)}`;
  }, C = (B) => {
    var Z;
    const oe = (Z = r == null ? void 0 : r.find((v) => v.id === B)) == null ? void 0 : Z.holder;
    return oe && oe !== n ? oe : null;
  };
  let j = null, O = -1 / 0, T = !1, K, F = "closed", D = If(), fe = null, re = "", te = "", w = "", E = null, R = !1, H = !1, W = 0, Q = "";
  Rc(() => {
    r != null && r.length && (W++, St());
  });
  const ge = () => {
    W++, St();
  }, Ce = (B, oe) => {
    const Z = `${B}:${oe}`;
    Z !== K && (K = Z, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: oe, release: B } })));
  };
  async function Je(B) {
    var Ae, le, ve;
    if (T) return;
    T = !0, H || (H = !0, t.json("/radio/release/config").then((_e) => {
      R = (_e == null ? void 0 : _e.playsIncluded) === !0, W++, t.changed();
    }, () => {
      H = !1;
    }));
    const oe = k(B);
    m = oe.join(",");
    const [Z, v, I, V, ne] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(B)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(B)}`),
      j ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      F !== "closed" ? N(B) : Promise.resolve(null),
      Promise.allSettled(oe.map((_e) => t.json(`/radio/release/songs?wallet=${encodeURIComponent(_e)}`)))
    ]);
    if (T = !1, B !== n) return;
    O = t.now();
    const de = (_e, pe) => _e.songs.filter((Le) => Number.isSafeInteger(Le == null ? void 0 : Le.id) && typeof (Le == null ? void 0 : Le.title) == "string").map((Le) => ({ id: Le.id, title: Le.title, artist: typeof Le.artist == "string" ? Le.artist : "", holder: pe }));
    if (Z.status === "fulfilled" && Array.isArray((Ae = Z.value) == null ? void 0 : Ae.songs)) {
      const _e = de(Z.value, B);
      S = [], ne.status === "fulfilled" && ne.value.forEach((pe, Le) => {
        var ot;
        if (pe.status === "fulfilled" && Array.isArray((ot = pe.value) == null ? void 0 : ot.songs))
          for (const gt of de(pe.value, oe[Le])) _e.some(($) => $.id === gt.id) || _e.push(gt);
        else S.push(oe[Le]);
      }), r = _e, i = !1;
    } else i = !0;
    if (v.status === "fulfilled" && Array.isArray((le = v.value) == null ? void 0 : le.releases) ? (s = v.value.releases, c = !1) : c = !0, I.status === "fulfilled" && I.value) {
      const _e = /* @__PURE__ */ new Map();
      for (const pe of Array.isArray((ve = I.value) == null ? void 0 : ve.tracks) ? I.value.tracks : []) {
        const Le = Number(pe == null ? void 0 : pe.id);
        Number.isSafeInteger(Le) && _e.set(Le, { plays: Number.isFinite(pe == null ? void 0 : pe.paid_plays) ? pe.paid_plays : null, likes: Number.isFinite(pe == null ? void 0 : pe.onchain_likes) ? pe.onchain_likes : null });
      }
      j = _e, u = !1;
    } else I.status === "rejected" && (u = !0);
    V.status === "fulfilled" && V.value ? (o = V.value, d = !1) : V.status === "rejected" && (d = !0), W++, t.changed();
  }
  async function N(B) {
    const oe = async (I) => {
      const V = await t.json(`/radio/release/images?wallet=${encodeURIComponent(I)}`);
      if (!Array.isArray(V == null ? void 0 : V.images)) throw new Error("unreadable");
      return V.images.filter((ne) => Number.isSafeInteger(ne));
    }, Z = await oe(B), v = await Promise.allSettled(k(B).map(oe));
    return [.../* @__PURE__ */ new Set([...Z, ...v.flatMap((I) => I.status === "fulfilled" ? I.value : [])])];
  }
  const P = () => {
    O = -1 / 0, t.changed();
  }, ce = (B) => /Cancelled in the listening wallet|cancel/i.test((B == null ? void 0 : B.message) ?? "");
  async function Be(B, oe) {
    var Z;
    if (!re) {
      if (!t.signEdition) {
        w = "Signing is not available here.", ge();
        return;
      }
      re = B, w = "", te = "", ge();
      try {
        return await oe();
      } catch (v) {
        w = ce(v) ? "Not signed. Nothing changed." : (v == null ? void 0 : v.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        re = "", (Z = t.show) == null || Z.call(t, "masters"), ge();
      }
    }
  }
  function Me() {
    const B = D, oe = Number(B.size), Z = B.free ? "0" : Yl(B.price), v = (Ae) => (w = Ae, ge(), null);
    if (!B.tracks.length) return v("Choose at least one song.");
    if (!B.title.trim()) return v("Give it a title.");
    if (B.cover === null) return v("Choose a cover.");
    if (!Number.isSafeInteger(oe) || oe < 1 || oe > kf) return v(`Copies: 1 to ${kf.toLocaleString()}.`);
    if (Z === null) return v("A price is free, or 0.1 to 1,000 STX.");
    const I = R && B.withPlays && Z !== "0" ? $f(B.plays) : "0";
    if (I === null || I !== "0" && BigInt(I) >= BigInt(Z)) return v("Plays included: at least 0.01 STX, and less than the price.");
    const V = Object.fromEntries(["genre", "description", "credits"].map((Ae) => [Ae, B[Ae].trim()]).filter(([, Ae]) => Ae));
    if (B.liner.trim() && (V.liner = B.liner.trim()), B.liner.trim().length > Si.liner) return v(`Liner notes: up to ${Si.liner.toLocaleString()} characters.`);
    const ne = B.tracks.filter((Ae) => (B.songNotes[Ae] ?? "").trim()).map((Ae) => ({ id: Ae, note: B.songNotes[Ae].trim() }));
    if (ne.some((Ae) => Ae.note.length > vf)) return v(`A song note: up to ${vf} characters.`);
    const de = B.tracks.some((Ae) => C(Ae));
    return {
      draft: {
        artist: n,
        title: B.title.trim(),
        format: B.format,
        tracks: B.tracks,
        cover: B.cover,
        explicit: [],
        size: oe,
        notes: V,
        ...ne.length ? { songNotes: ne } : {},
        ...B.human ? { humanMade: Ef } : {},
        ...de ? { payout: "per-song" } : {}
      },
      terms: { price: Z, status: B.start, inShop: B.inShop, ...I !== "0" ? { plays: I } : {} }
    };
  }
  async function Ze() {
    const B = Me();
    if (!(!B || re)) {
      re = "Checking your edition…", w = "", ge();
      try {
        fe = await t.json("/radio/release/edition/prepare", Vl({ draft: B.draft })), F = "review";
      } catch (oe) {
        w = (oe == null ? void 0 : oe.message) || "Your edition could not be checked just now.";
      } finally {
        re = "", ge();
      }
    }
  }
  async function Xt() {
    var v;
    const B = Me();
    if (!B || !fe) return;
    const oe = fe.content, Z = await Be("Waiting for your player…", async () => {
      var V;
      (V = t.show) == null || V.call(t, "you");
      const I = await t.signEdition("create", oe, B.terms);
      return re = "Saving your edition…", ge(), t.json("/radio/release/edition/create", Vl({ content: I.content, signature: I.signature, terms: I.terms, termsSignature: I.termsSignature }));
    });
    if (!Z) {
      w && /changed since|would now be/.test(w) && (F = "form");
      return;
    }
    te = `Made ✓ ${((v = Z == null ? void 0 : Z.edition) == null ? void 0 : v.label) ?? fe.name}. ${B.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, F = "closed", D = If(), fe = null, P();
  }
  async function et(B, oe) {
    var ne, de;
    const Z = B.edition, v = { price: Z.terms.price, status: Z.terms.status, inShop: Z.terms.inShop, ...Z.terms.plays && Z.terms.plays !== "0" ? { plays: Z.terms.plays } : {}, ...oe };
    v.plays === "0" && delete v.plays;
    const I = await Be("Waiting for your player…", async () => {
      var le;
      (le = t.show) == null || le.call(t, "you");
      const Ae = await t.signEdition("terms", Z.content, v);
      return re = "Saving…", ge(), t.json("/radio/release/edition/terms", Vl({ request: Ae.terms, signature: Ae.termsSignature }));
    });
    if (!I) return;
    E = null;
    const V = ((de = (ne = I == null ? void 0 : I.edition) == null ? void 0 : ne.terms) == null ? void 0 : de.status) ?? v.status;
    te = V === "ended" ? `${Z.label} has ended. No more copies will be sold.` : `Saved ✓ ${Z.label}: ${xi(v.price)}, ${V === "on-sale" ? "on sale" : "paused"}${v.inShop ? ", in the shop" : ""}.`, P();
  }
  async function ke(B, oe, Z) {
    const v = B.edition;
    if (!t.signStatement) {
      w = "Signing is not available here.", ge();
      return;
    }
    await Be("Waiting for your player…", async () => {
      var ne;
      (ne = t.show) == null || ne.call(t, "you");
      const V = await t.signStatement(oe, v.content, Z);
      return re = "Saving…", ge(), t.json(oe === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", Vl({ request: V.request, signature: V.signature }));
    }) && (E = null, te = oe === "human" ? `Declared ✓ ${v.label} is human made, for good.` : Z ? `Saved ✓ The shop note for ${v.label} is up.` : `Saved ✓ The shop note for ${v.label} is gone.`, P());
  }
  function Ne(B) {
    const oe = ie("span", "mst-art"), Z = B ? go(String(B)) : "";
    if (Z) {
      const v = document.createElement("img");
      v.src = Z, v.alt = "", v.decoding = "async", oe.append(v);
    }
    return oe;
  }
  function he(B) {
    const oe = ie("li", "mst-song"), Z = rn("mst-play", "", () => t.play(B.id));
    Z.setAttribute("aria-label", `Play ${B.title}`);
    const v = ie("span", "mst-txt");
    v.append(ie("b", "", B.title), ie("small", "", [B.artist, `#${B.id}`, B.holder && B.holder !== n ? `in ${x(B.holder)}` : ""].filter(Boolean).join(" · ")));
    const I = j == null ? void 0 : j.get(B.id), V = ie("span", "mst-stats");
    return j && I ? (V.append(ie("span", "", I.plays === null ? "▶ –" : `▶ ${I.plays.toLocaleString()}`), ie("span", "", I.likes === null ? "♥ –" : `♥ ${I.likes.toLocaleString()}`)), V.title = `${I.plays === null ? "Paid plays unavailable" : uo(I.plays, "paid play")} · ${I.likes === null ? "likes unavailable" : uo(I.likes, "like")}`) : (u || j) && V.append(ie("span", "mst-mute", "Plays unavailable")), Z.append(Ne(B.id), v, V), oe.append(Z), oe;
  }
  function ue(B) {
    var V;
    const oe = ie("li", "mst-rel"), Z = ie("span", "mst-txt"), v = B.tracks.length;
    Z.append(ie("b", "", B.title), ie("small", "", `${JM(v)} · ${uo(v, "song")}`));
    const I = ie("span", "mst-facts");
    return I.append(ie("span", "mst-price", xi(B.price))), B.price !== "0" && I.append(ie("span", "", `${uo(B.sold, "sold", "sold")}`)), I.append(ie("span", "", `In ${uo(B.added, "player")}`)), oe.append(Ne(B.cover ?? ((V = B.tracks[0]) == null ? void 0 : V.id)), Z, I), oe;
  }
  function A(B) {
    var _e, pe;
    const oe = B.edition, Z = oe.content, v = oe.terms, I = ie("li", "mst-ed");
    I.dataset.ed = B.id;
    const V = ie("div", "mst-rel"), ne = ie("span", "mst-txt");
    ne.append(ie("b", "", Z.title), ie("small", "", `${oe.name} · ${lw[Z.format]} · ${uw[Z.kind]} · ${uo(Z.tracks.length, "song")}`));
    const de = ie("span", "mst-facts");
    de.append(ie("span", "mst-price", xi(v.price)), ie("span", "", `${oe.sold.toLocaleString()} of ${Z.size.toLocaleString()} sold`));
    const Ae = v.status === "ended" ? ZM[v.endedReason ?? "artist"] : v.status === "on-sale" ? v.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (v.plays && v.plays !== "0" && de.append(ie("span", "", `+ ${Cf(v.plays)}`)), oe.human && de.append(ie("span", "mst-human", oe.human.how === "declared" ? "Human made · declared later" : "Human made")), de.append(ie("span", `mst-state mst-${v.status}`, Ae)), V.append(Ne(Z.cover), ne, de), I.append(V), (_e = oe.shopNote) != null && _e.text && v.status !== "ended" && I.append(ie("p", "mst-note", `Shop note: “${oe.shopNote.text}”`)), v.status === "ended") return I;
    const le = ie("div", "mst-acts"), ve = !!re;
    if ((E == null ? void 0 : E.id) === B.id && E.step === "price") {
      const Le = ie("label", "mst-inline"), ot = ie("input", "mst-in");
      ot.inputMode = "decimal", ot.value = E.price, ot.dataset.k = `price-${B.id}`, ot.placeholder = "0 = free", ot.setAttribute("aria-label", "New price in STX (0 for free)"), ot.oninput = () => {
        E && (E.price = ot.value);
      }, Le.append(ot, ie("span", "mst-unit", "STX"));
      const gt = [];
      if (R || v.plays && v.plays !== "0") {
        const $ = ie("label", "mst-inline"), G = ie("input", "mst-in");
        G.inputMode = "decimal", G.value = E.plays, G.dataset.k = `plays-${B.id}`, G.placeholder = "0 = album only", G.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), G.oninput = () => {
          E && (E.plays = G.value);
        }, $.append(ie("span", "mst-unit", "of it as plays"), G, ie("span", "mst-unit", "STX")), gt.push($);
      }
      le.append(Le, ...gt, rn("mst-go", "Sign new price", () => {
        const $ = (E == null ? void 0 : E.price.trim()) ?? "", G = $ === "" || $ === "0" ? "0" : Yl($);
        if (G === null) {
          w = "A price is free (0), or 0.1 to 1,000 STX.", ge();
          return;
        }
        const se = (E == null ? void 0 : E.plays.trim()) ?? "", J = !gt.length || se === "" || se === "0" || G === "0" ? "0" : $f(se);
        if (J === null || J !== "0" && BigInt(J) >= BigInt(G)) {
          w = "Plays included: at least 0.01 STX, and less than the price.", ge();
          return;
        }
        et(B, { price: G, plays: J });
      }, `save-${B.id}`), rn("mst-ghost", "Keep it", () => {
        E = null, ge();
      }));
    } else if ((E == null ? void 0 : E.id) === B.id && E.step === "human")
      le.append(
        ie("span", "mst-warn", `Declare it human made, for good? ${Af[Ef]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        rn("mst-go", "Declare human made", () => void ke(B, "human"), `human-${B.id}`),
        rn("mst-ghost", "Not now", () => {
          E = null, ge();
        })
      );
    else if ((E == null ? void 0 : E.id) === B.id && E.step === "note") {
      const Le = ie("textarea", "mst-in");
      Le.maxLength = qM, Le.value = E.note ?? "", Le.dataset.k = `note-${B.id}`, Le.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", Le.setAttribute("aria-label", "Shop note"), Le.oninput = () => {
        E && (E.note = Le.value);
      }, le.append(
        Le,
        rn("mst-go", (E.note ?? "").trim() || !oe.shopNote ? "Sign note" : "Take the note away", () => void ke(B, "note", ((E == null ? void 0 : E.note) ?? "").trim()), `note-save-${B.id}`),
        rn("mst-ghost", "Keep it", () => {
          E = null, ge();
        })
      );
    } else (E == null ? void 0 : E.id) === B.id && E.step === "end" ? le.append(
      ie("span", "mst-warn", `End it for good? The ${oe.remaining.toLocaleString()} unsold ${oe.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      rn("mst-danger", "End for good", () => void et(B, { status: "ended" })),
      rn("mst-ghost", "Keep it", () => {
        E = null, ge();
      })
    ) : le.append(
      rn("mst-ghost", "Change price", () => {
        E = { id: B.id, step: "price", price: dw(v.price) || "0", plays: v.plays && v.plays !== "0" ? dw(v.plays) : "0" }, w = "", ge();
      }, `price-open-${B.id}`),
      rn("mst-ghost", v.status === "on-sale" ? "Pause" : "Put on sale", () => void et(B, { status: v.status === "on-sale" ? "paused" : "on-sale" })),
      rn("mst-ghost", v.inShop ? "Take out of shop" : "Put in shop", () => void et(B, { inShop: !v.inShop })),
      rn("mst-ghost", (pe = oe.shopNote) != null && pe.text ? "Change shop note" : "Add shop note", () => {
        var Le;
        E = { id: B.id, step: "note", price: "", plays: "", note: ((Le = oe.shopNote) == null ? void 0 : Le.text) ?? "" }, w = "", ge();
      }, `note-open-${B.id}`),
      ...oe.human ? [] : [rn("mst-ghost", "Declare human made…", () => {
        E = { id: B.id, step: "human", price: "", plays: "" }, w = "", ge();
      }, `human-open-${B.id}`)],
      rn("mst-ghost mst-end", "End…", () => {
        E = { id: B.id, step: "end", price: "", plays: "" }, w = "", ge();
      })
    );
    for (const Le of le.querySelectorAll("button")) Le.disabled = ve;
    return I.append(le), I;
  }
  function _(B, oe, Z) {
    const v = ie("div", "mst-f");
    return B && v.append(ie("span", "mst-fl", B)), v.append(Z), oe && v.append(ie("small", "mst-hint", oe)), v;
  }
  function X(B, oe, Z = "", v = !1) {
    const I = ie(v ? "textarea" : "input", "mst-in");
    return I.maxLength = oe, I.value = String(D[B]), I.placeholder = Z, I.dataset.k = `d-${B}`, I.oninput = () => {
      D[B] = I.value;
    }, I;
  }
  function ye(B, oe) {
    const Z = ie("div", "mst-seg");
    Z.setAttribute("role", "radiogroup");
    for (const [v, I] of oe) {
      const V = rn("mst-segb", I, () => {
        D[B] = v, ge();
      }, `d-${B}-${v}`);
      V.setAttribute("role", "radio"), V.setAttribute("aria-checked", String(D[B] === v)), Z.append(V);
    }
    return Z;
  }
  const be = (B, oe) => ((B == null ? void 0 : B.title) || "").trim() || `Untitled #${oe}`;
  function qe() {
    return [n, ...k(n)].map((Z) => ({ wallet: Z, songs: (r ?? []).filter((v) => (v.holder ?? n) === Z) })).filter((Z) => Z.songs.length);
  }
  const at = (B) => B === n ? "This player" : x(B), Ve = (B) => {
    const oe = D.tracks.indexOf(B);
    D.tracks = oe >= 0 ? D.tracks.filter((Z) => Z !== B) : [...D.tracks, B], D.cover !== null && !D.tracks.includes(D.cover) && !(o ?? []).includes(D.cover) && (D.cover = null), D.cover === null && D.tracks.length && !(o ?? []).length && (D.cover = D.tracks[0]), w = "", ge();
  }, $e = (B, oe) => {
    const Z = B + oe;
    if (Z < 0 || Z >= D.tracks.length) return;
    const v = [...D.tracks];
    [v[B], v[Z]] = [v[Z], v[B]], D.tracks = v, ge();
  };
  let Ye = null;
  function Fe(B) {
    const oe = t.audition, Z = oe.state(B.id), v = rn(`mst-hear${Z === "playing" ? " on" : ""}`, Z === "playing" ? "❚❚" : Z === "loading" ? "…" : "▶", () => {
      const I = oe.state(B.id);
      oe.toggle(B.id), Ye && (clearTimeout(Ye), Ye = null), (I === "idle" || I === "error") && (Ye = setTimeout(() => {
        oe.state(B.id) !== "idle" && oe.stop(), Ye = null;
      }, KM));
    }, `hear-${B.id}`);
    return v.setAttribute("aria-label", `${Z === "playing" ? "Stop" : "Hear"} ${be(B, B.id)}`), Z === "error" && (v.title = "This song could not be played just now"), v;
  }
  function Et() {
    const B = ie("div", "mst-picker");
    if (D.tracks.length) {
      const ne = ie("ol", "mst-order");
      D.tracks.forEach((de, Ae) => {
        const le = r == null ? void 0 : r.find(($) => $.id === de), ve = C(de), _e = ie("li", "mst-ord"), pe = ie("span", "mst-ordt");
        pe.append(ie("b", "", be(le, de)), ie("small", "", [le == null ? void 0 : le.artist, ve ? `in ${x(ve)}` : ""].filter(Boolean).join(" · ")));
        const Le = rn("mst-ordb", "↑", () => $e(Ae, -1), `ord-up-${de}`);
        Le.disabled = Ae === 0, Le.setAttribute("aria-label", `Move ${be(le, de)} up`);
        const ot = rn("mst-ordb", "↓", () => $e(Ae, 1), `ord-down-${de}`);
        ot.disabled = Ae === D.tracks.length - 1, ot.setAttribute("aria-label", `Move ${be(le, de)} down`);
        const gt = rn("mst-ordb", "✕", () => Ve(de), `ord-out-${de}`);
        gt.setAttribute("aria-label", `Take ${be(le, de)} out`), _e.append(ie("span", "mst-no", String(Ae + 1)), Ne(de), pe, Le, ot, gt), ne.append(_e);
      }), B.append(ie("p", "mst-sub", `Running order · ${uo(D.tracks.length, "song")}`), ne);
    }
    const oe = ie("input", "mst-in mst-search");
    oe.type = "search", oe.placeholder = "Search by title, artist, wallet or #number", oe.value = h, oe.dataset.k = "song-search", oe.setAttribute("aria-label", "Search your songs"), oe.oninput = () => {
      h = oe.value, ge();
    }, B.append(oe);
    const Z = h.trim().toLowerCase().replace(/^#/, ""), v = ie("div", "mst-pickbox");
    v.dataset.scroll = "songs";
    let I = 0;
    const V = qe();
    for (const [ne, de] of V.entries()) {
      const Ae = (ot) => !Z || `${be(ot, ot.id)} ${ot.artist} ${at(de.wallet)} ${ot.id}`.toLowerCase().includes(Z), le = de.songs.filter(Ae);
      if (!le.length) continue;
      I += le.length;
      const ve = de.songs.filter((ot) => D.tracks.includes(ot.id)).length, _e = ie("details", "mst-grp");
      _e.dataset.g = de.wallet, _e.open = Z ? !0 : l.get(de.wallet) ?? (ne === 0 || ve > 0 || V.length === 1), _e.ontoggle = () => {
        Z || l.set(de.wallet, _e.open);
      };
      const pe = ie("summary", "mst-grph");
      pe.append(ie("b", "", at(de.wallet)), ie("span", "", ` · ${uo(de.songs.length, "song")}${ve ? ` · ${ve} picked` : ""}`));
      const Le = ie("ol", "mst-pick");
      for (const ot of le) {
        const gt = D.tracks.indexOf(ot.id), $ = rn(`mst-pk${gt >= 0 ? " on" : ""}`, "", () => Ve(ot.id), `pick-${ot.id}`);
        $.setAttribute("aria-pressed", String(gt >= 0));
        const G = ie("span", "mst-pkt");
        G.append(ie("b", "", be(ot, ot.id)), ie("small", "", [ot.artist, `#${ot.id}`].filter(Boolean).join(" · "))), $.append(ie("span", "mst-no", gt >= 0 ? String(gt + 1) : "+"), Ne(ot.id), G);
        const se = ie("li", "mst-pkrow");
        se.append($), t.audition && se.append(Fe(ot)), Le.append(se);
      }
      _e.append(pe, Le), v.append(_e);
    }
    return I || v.append(ie("p", "mst-mute", Z ? `No songs match “${h.trim()}”.` : "No songs to choose from.")), B.append(v), B;
  }
  function Mt() {
    var se, J, ee, Ee;
    const B = ie("section", "mst-make");
    if (B.setAttribute("aria-label", "Make an edition"), F === "review" && fe) {
      const ae = fe.content, Se = D, Ie = Se.free ? "Free" : xi(Yl(Se.price) ?? "x");
      B.append(ie("h4", "mst-mh", "Review your release"));
      const ft = ie("div", "mst-rel"), tt = ie("span", "mst-txt");
      tt.append(ie("b", "", ae.title), ie("small", "", `${fe.name} · ${lw[ae.format]} · ${uw[ae.kind]}`)), ft.append(Ne(ae.cover), tt);
      const yt = ie("ol", "mst-tl");
      for (const ut of ae.tracks) {
        const qt = C(ut);
        yt.append(ie("li", "", `${((se = r == null ? void 0 : r.find((yn) => yn.id === ut)) == null ? void 0 : se.title) ?? `#${ut}`}${qt ? ` · in ${x(qt)}` : ""}`));
      }
      const Tt = ie("ul", "mst-sum");
      for (const ut of [
        `${ae.size.toLocaleString()} ${ae.size === 1 ? "copy" : "copies"}, numbered 1 to ${ae.size.toLocaleString()}. One per player.`,
        (() => {
          const qt = R && Se.withPlays && !Se.free ? $f(Se.plays) : null, yn = ae.payout ? "split equally by song between the wallets that hold them" : "paid straight to this player";
          return `${Ie === "Free" ? "Free" : qt ? `${Ie} each: ${xi((BigInt(Yl(Se.price) ?? "0") - BigInt(qt)).toString())} ${yn}, and ${xi(qt)} into the buyer's player as ${Cf(qt)} of this album` : `${Ie} each, ${yn}`}. ${Se.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${Se.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        ae.art.length ? `Includes ${uo(ae.art.length, "piece")} of artwork this player holds.` : "",
        ae.notes.liner || (J = ae.songNotes) != null && J.length ? `Printed in it: ${[ae.notes.liner ? "liner notes" : "", (ee = ae.songNotes) != null && ee.length ? uo(ae.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        ae.humanMade ? `You declare it human made. ${Af[ae.humanMade]}` : "",
        ae.payout ? `Paid per song: ${ae.tracks.filter((qt) => C(qt)).length} of its songs are in your other wallets (${[...new Set(ae.tracks.map(C).filter((qt) => !!qt))].map(x).join(", ")}). ${GM[ae.payout]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) Tt.append(ie("li", "", ut));
      B.append(ft, yt, Tt, ie("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const It = ie("div", "mst-acts");
      return It.append(rn("mst-go", "Sign in my player", () => void Xt(), "sign"), rn("mst-ghost", "Back", () => {
        F = "form", fe = null, w = "", ge();
      })), B.append(It), B;
    }
    const oe = (ae, Se) => B.append(ie("h5", "mst-step", `${ae} · ${Se}`));
    oe(1, "Songs"), B.append(_("", D.tracks.some((ae) => C(ae)) ? "Tap ▶ to hear the opening, tap a song to add it. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this release." : "Tap ▶ to hear the opening, tap a song to add it. One song is a single, a few an EP, more an album.", Et())), S.length && B.append(ie("p", "mst-warn", `Songs in ${S.map(x).join(", ")} could not be read just now, so they are not offered.`)), oe(2, "Title and artwork"), B.append(_("Title", "", X("title", 60, "Name of the release")));
    const Z = ie("div", "mst-covers");
    Z.dataset.scroll = "covers";
    const v = [.../* @__PURE__ */ new Set([...D.tracks, ...o ?? []])];
    for (const ae of v) {
      const Se = rn(`mst-cv${D.cover === ae ? " on" : ""}`, "", () => {
        D.cover = ae, w = "", ge();
      }, `cover-${ae}`);
      Se.setAttribute("aria-pressed", String(D.cover === ae)), Se.setAttribute("aria-label", D.tracks.includes(ae) ? `Cover: the artwork of song #${ae}` : `Cover: image #${ae}`), Se.append(Ne(ae), ie("small", "", `#${ae}`)), Z.append(Se);
    }
    const I = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : v.length ? "Covers must be held by this player or a wallet under it." : "Choose a song first. Covers must be held by this player or a wallet under it.";
    B.append(_("Cover", I, Z)), oe(3, "Format and copies"), B.append(_("Format", "CD and vinyl are separate editions, each numbered on its own.", ye("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const V = X("size", 5);
    V.inputMode = "numeric", B.append(_("Copies", `1 to ${kf.toLocaleString()}. Each copy is numbered. Fixed for good.`, V));
    const ne = ie("div", "mst-inline"), de = ie("label", "mst-check"), Ae = ie("input");
    if (Ae.type = "checkbox", Ae.checked = D.free, Ae.dataset.k = "d-free", Ae.onchange = () => {
      D.free = Ae.checked, ge();
    }, de.append(Ae, document.createTextNode(" Free")), !D.free) {
      const ae = X("price", 12, "1");
      ae.inputMode = "decimal", ne.append(ae, ie("span", "mst-unit", "STX"));
    }
    if (ne.append(de), oe(4, "Price"), B.append(_("Price each", `Free, or 0.1 to 1,000 STX, ${D.tracks.some((ae) => C(ae)) ? "split by song between the wallets that hold them" : "paid straight to this player"}. You can change it later. A free release still has numbered copies on the shelves.`, ne)), R && !D.free) {
      const ae = ie("div", "mst-f"), Se = ie("label", "mst-check"), Ie = ie("input");
      if (Ie.type = "checkbox", Ie.checked = D.withPlays, Ie.dataset.k = "d-withPlays", Ie.onchange = () => {
        D.withPlays = Ie.checked, ge();
      }, Se.append(Ie, document.createTextNode(" Include plays with each copy")), ae.append(Se), D.withPlays) {
        const ft = ie("div", "mst-inline"), tt = X("plays", 12, "0.1");
        tt.inputMode = "decimal", ft.append(tt, ie("span", "mst-unit", "STX of each price")), ae.append(ft, ie("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Cf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else ae.append(ie("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      B.append(ae);
    }
    oe(5, "About it");
    const le = ie("details", "mst-more");
    le.dataset.k = "d-more", le.append(
      ie("summary", "", "Notes (optional)"),
      _("Genre", "", X("genre", Si.genre, "e.g. Chiptune")),
      _("About it", "", X("description", Si.description, "A few words for the shop", !0)),
      _("Credits", "", X("credits", Si.credits, "Who made it", !0))
    ), (D.genre || D.description || D.credits) && (le.open = !0), B.append(le);
    const ve = ie("details", "mst-more");
    ve.dataset.k = "d-words";
    const _e = X("liner", Si.liner, D.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    _e.rows = 6, ve.append(
      ie("summary", "", "Words on the record (optional)"),
      _("Liner notes", `Up to ${Si.liner.toLocaleString()} characters. Paragraphs are kept.`, _e)
    );
    for (const ae of D.tracks) {
      const Se = ie("textarea", "mst-in");
      Se.maxLength = vf, Se.rows = 2, Se.value = D.songNotes[ae] ?? "", Se.dataset.k = `d-sn-${ae}`, Se.placeholder = "Its story, or a line of its words", Se.oninput = () => {
        D.songNotes[ae] = Se.value;
      }, ve.append(_(`${D.tracks.indexOf(ae) + 1}. ${((Ee = r == null ? void 0 : r.find((Ie) => Ie.id === ae)) == null ? void 0 : Ee.title) ?? `#${ae}`}`, "", Se));
    }
    D.tracks.length || ve.append(ie("small", "mst-hint", "Choose songs above to add a note to each.")), ve.append(ie("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (D.liner || Object.values(D.songNotes).some((ae) => ae.trim())) && (ve.open = !0), B.append(ve);
    const pe = ie("label", "mst-check"), Le = ie("input");
    Le.type = "checkbox", Le.checked = D.human, Le.dataset.k = "d-human", Le.onchange = () => {
      D.human = Le.checked;
    }, pe.append(Le, document.createTextNode(" This music is human made")), B.append(_("Human made", `${Af[Ef]} Signed with the edition, shown in the shop, and fixed for good.`, pe));
    const ot = ie("label", "mst-check"), gt = ie("input");
    gt.type = "checkbox", gt.checked = D.inShop, gt.dataset.k = "d-shop", gt.onchange = () => {
      D.inShop = gt.checked;
    }, ot.append(gt, document.createTextNode(" List it in the Xtrata record shop")), oe(6, "In the shop"), B.append(ot, _("Start", "", ye("start", [["on-sale", "On sale now"], ["paused", "Paused"]])));
    const $ = ie("div", "mst-acts"), G = rn("mst-go", "Review release", () => void Ze(), "check");
    return G.disabled = !!re, $.append(G, rn("mst-ghost", "Cancel", () => {
      var ae;
      (ae = t.audition) == null || ae.stop(), F = "closed", w = "", ge();
    })), B.append($), B;
  }
  function St() {
    const B = t.audition && F === "form" ? (r ?? []).map((ve) => t.audition.state(ve.id)[0]).join("") : "", oe = JSON.stringify([W, n, !!r, i, c, m, B]);
    if (oe === Q && e.childElementCount) return;
    Q = oe;
    const Z = document.activeElement, v = Z && e.contains(Z) ? Z.dataset.k : void 0, I = Z instanceof HTMLInputElement || Z instanceof HTMLTextAreaElement ? [Z.selectionStart, Z.selectionEnd] : null, V = [...e.querySelectorAll("details[data-k]")].filter((ve) => ve.open).map((ve) => ve.dataset.k), ne = [...e.querySelectorAll("details[data-k]")].filter((ve) => !ve.open).map((ve) => ve.dataset.k), de = new Map([...e.querySelectorAll("[data-scroll]")].map((ve) => [ve.dataset.scroll, ve.scrollTop])), Ae = window.scrollY, le = [];
    if (re && le.push(ie("p", "mst-work", re)), w && le.push(ie("p", "mst-warn", w)), te && !re && le.push(ie("p", "mst-ok", te)), F !== "closed")
      le.unshift(ie("h3", "mst-h", "Release music")), le.push(r != null && r.length ? Mt() : pt());
    else {
      le.unshift(ie("h3", "mst-h", "My releases"));
      {
        const pe = rn("mst-go mst-new", "♫ Release music", () => dt(), "new");
        t.signEdition || (pe.disabled = !0), le.push(pe);
      }
      const ve = (s ?? []).filter((pe) => pe.edition), _e = (s ?? []).filter((pe) => !pe.edition);
      if (c && !s) le.push(ie("p", "mst-warn", "Your releases could not be read just now."));
      else if (ve.length) {
        const pe = ie("ol", "mst-eds");
        for (const Le of ve) pe.append(A(Le));
        le.push(pe);
      } else s && le.push(ie("p", "mst-mute", "None yet. Release a single, EP or album: numbered copies on CD or vinyl, free or with a price, in the Xtrata record shop."));
      if (_e.length) {
        const pe = ie("ol", "mst-rels");
        for (const Le of _e) pe.append(ue(Le));
        le.push(ie("h3", "mst-h", "Earlier releases"), pe);
      }
      if (i && !r) {
        const pe = ie("p", "mst-warn", "Your masters could not be read just now. ");
        pe.append(rn("mst-again", "Try again", P)), le.push(pe);
      } else if (r && !r.length)
        S.length && le.push(ie("p", "mst-warn", `Songs in ${S.map(x).join(", ")} could not be read just now.`)), le.push(ie("p", "mst-mute", "No songs under this player right now. Release music shows how to add the wallet that holds them."));
      else if (r) {
        S.length && le.push(ie("p", "mst-warn", `Songs in ${S.map(x).join(", ")} could not be read just now.`)), le.push(
          ie("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`),
          ie("p", "mst-lead", "The songs you hold the master of. Every play of them, by anyone on Xtrata, pays the wallet that holds it.")
        );
        for (const pe of qe()) {
          const Le = ie("details", "mst-grp");
          Le.dataset.k = `mg-${pe.wallet}`;
          const ot = ie("summary", "mst-grph");
          ot.append(ie("b", "", at(pe.wallet)), ie("span", "", ` · ${uo(pe.songs.length, "song")}`));
          const gt = ie("ol", "mst-songs");
          for (const $ of pe.songs) gt.append(he($));
          Le.append(ot, gt), le.push(Le);
        }
      }
    }
    e.replaceChildren(...le);
    for (const ve of V) {
      const _e = e.querySelector(`details[data-k="${ve}"]`);
      _e && (_e.open = !0);
    }
    for (const ve of ne) {
      const _e = e.querySelector(`details[data-k="${ve}"]`);
      _e && (_e.open = !1);
    }
    for (const [ve, _e] of de) {
      const pe = e.querySelector(`[data-scroll="${ve}"]`);
      pe && (pe.scrollTop = _e);
    }
    if (Math.abs(window.scrollY - Ae) > 1 && window.scrollTo({ top: Ae }), v) {
      const ve = e.querySelector(`[data-k="${CSS.escape(v)}"]`);
      if (ve == null || ve.focus({ preventScroll: !0 }), I && (ve instanceof HTMLInputElement || ve instanceof HTMLTextAreaElement))
        try {
          ve.setSelectionRange(I[0], I[1]);
        } catch {
        }
    }
  }
  function pt() {
    const B = ie("div", "mst-none");
    if (i && !r) {
      const oe = ie("p", "mst-warn", "Your songs could not be read just now. ");
      return oe.append(rn("mst-again", "Try again", P)), B.append(oe), B;
    }
    return r ? (S.length && B.append(ie("p", "mst-warn", `Songs in ${S.map(x).join(", ")} could not be read just now.`)), B.append(
      ie("p", "mst-lead", "No songs under this player yet. A song is released from the wallet that holds it, in Xverse or Leather."),
      ie("p", "mst-mute", "Add that wallet under your player first. It stays yours and nothing moves: its songs then show here, ready to release.")
    ), t.addWallet && B.append(rn("mst-go", "＋ Add the wallet with your songs", () => t.addWallet(), "add-wallet")), B) : (B.append(ie("p", "mst-work", "Looking for your songs…")), B);
  }
  function dt() {
    F = "form", te = "", w = "", fe = null, n && (o === null || d) && N(n).then((B) => {
      o = B, d = !1;
    }, () => {
      d = !0;
    }).finally(ge), ge();
  }
  function en(B) {
    var oe;
    B === "new" ? F === "closed" && dt() : F !== "review" && ((oe = t.audition) == null || oe.stop(), F = "closed", ge());
  }
  function rt(B) {
    if (B !== n && (n = B, r = null, s = null, o = null, i = c = d = !1, O = -1 / 0, F = "closed", D = If(), fe = null, E = null, te = w = "", W++, e.replaceChildren()), !B) {
      Ce(!1, !1);
      return;
    }
    !T && !re && (t.now() - O > WM || k(B).join(",") !== m) && Je(B), Ce(!0, !!(r != null && r.length) || !!(s != null && s.length)), (r != null && r.length || s != null && s.length || F !== "closed") && St();
  }
  return { render: rt, open: en, releasing: () => F !== "closed" };
}
const eB = [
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
function tB(e) {
  for (const [t, n] of eB) if (n.test(e)) return t;
  return null;
}
const xx = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), kx = (e) => /Android/.test(e);
function nB(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : xx(t) ? "x-safari-" + n.href : kx(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const rB = (e) => xx(e) ? "Safari" : kx(e) ? "Chrome" : "your browser", Ea = "Xtrata Music player", oB = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function fw(e, t = (n) => n) {
  var o, i, c;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: Ea, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && oB.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${Ea} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((c = e.gate) != null && c.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: Ea, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Ea, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Ea, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Ea, detail: "Open on this device." });
    }
  return r;
}
const Lf = "xtrata.radio.novice", vx = "xtrata.radio.novice.previewed.v1", hw = 6 * 6e4;
function sB(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Lf, r), n = r;
    else {
      if (r === "0")
        return t.set(Lf, null), { on: !1, preview: !1 };
      n = t.get(Lf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const iB = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, pw = (e) => iB.test(e ?? ""), aB = {
  "Start listening · no wallet needed": "Start listening",
  "Claim my gift · no wallet needed": "Open my gift",
  "I already have a listening wallet": "I’ve listened here before",
  "Use a different listening wallet": "Use a different passkey"
}, cB = {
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
}, lB = (e, t) => cB[e] ?? t;
function uB(e, t) {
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
const dB = "Make your player once, with Face ID or your fingerprint, and the music starts.", fB = "Checking your player…", Rh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function Ax(e) {
  try {
    const t = JSON.parse(e.get(vx) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function hB(e, t) {
  const n = Ax(e).filter((r) => r !== t);
  n.push(t), e.set(vx, JSON.stringify(n.slice(-50)));
}
function Tf(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...Rh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : Rh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > hw ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > hw ? { ...e, phase: "done" } : e;
  }
}
const Kl = (e) => e.phase === "open" || e.phase === "playing";
function pB(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const gB = [100, 250, 500, 1e3], yB = (e, t = to) => BigInt(e) * jn(t);
function mB(e, t = to, n = 0n) {
  const r = rs - e - n;
  return r > 0n ? Number(r / jn(t)) : 0;
}
function wB(e, t = to, n = 0n) {
  const r = e === void 0 ? 0 : mB(e, t, n);
  return gB.map((s) => ({ plays: s, stx: yB(s, t), fits: e !== void 0 && s <= r }));
}
const bB = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, SB = (e) => bB[e.unit](e.amount), An = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, cu = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function xB(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${cu(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${cu(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${cu(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function kB(e) {
  let t = null, n = 0, r = "stx";
  const s = (i) => {
    var u;
    if (i.some((d) => d.plays === n && d.fits)) return;
    const c = i.filter((d) => d.fits);
    n = ((u = c.find((d) => {
      var h;
      return d.plays === ((h = i[1]) == null ? void 0 : h.plays);
    }) ?? c.at(-1)) == null ? void 0 : u.plays) ?? 0;
  };
  function o() {
    var S;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const c = wB(i.balance, i.fee, i.incoming);
    s(c);
    const u = pB(i.switches);
    (S = u.find((k) => k.id === r)) != null && S.on || (r = "stx");
    const d = [], h = An("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(An("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${cu(i.playsLeft, "play", "plays")} left.`));
    const l = xB(i.done);
    if (l && d.push(An("p", "ppp-restock__done", l)), i.arriving)
      d.push(An("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(An("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((k) => k.fits))
      d.push(An("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const k = An("div", "ppp-restock__packs");
      k.setAttribute("role", "group"), k.setAttribute("aria-label", "How many plays");
      for (const j of c) {
        const O = An("button", "ppp-restock__pack" + (j.plays === n ? " is-on" : ""));
        O.type = "button", O.disabled = !j.fits, O.setAttribute("aria-pressed", String(j.plays === n)), O.append(An("b", "", j.plays.toLocaleString()), An("span", "", "plays")), O.onclick = () => {
          n = j.plays, o();
        }, k.append(O);
      }
      d.push(k);
      const x = An("div", "ppp-restock__ways");
      x.setAttribute("role", "group"), x.setAttribute("aria-label", "How to pay");
      for (const j of u) {
        const O = An("button", "ppp-restock__way" + (j.id === r ? " is-on" : ""));
        O.type = "button", O.disabled = !j.on, O.setAttribute("aria-pressed", String(j.id === r)), O.append(An("b", "", j.label), An("span", "", j.on ? j.blurb : "Soon")), O.onclick = () => {
          r = j.id, o();
        }, x.append(O);
      }
      d.push(x);
      const C = c.find((j) => j.plays === n);
      if (C && r === "stx") {
        const j = An("div", "ppp-restock__pay"), O = SB({ unit: "microSTX", amount: C.stx }), T = An("p", "ppp-restock__amount");
        T.append("Send ", An("b", "", O), " to your player:"), j.append(T, An("p", "ppp-addr-full ppp-restock__addr", i.address));
        const K = An("div", "ppp-restock__row");
        K.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => Jr(C.stx), "")), j.append(K), j.append(An("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(j);
      }
    }
    d.push(An("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const m = An("button", "quiet ppp-connect__cancel", "Close");
    m.type = "button", m.onclick = () => t == null ? void 0 : t.close(), d.push(m), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = An("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
      const i = t;
      i.addEventListener("close", () => {
        i.remove(), t === i && (t = null);
      }), i.addEventListener("click", (c) => {
        c.target === i && i.close();
      }), document.body.appendChild(i), o(), typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", "");
    },
    /** The page redrew (a balance changed, plays landed): keep the sheet in step. */
    refresh: o,
    close() {
      t == null || t.close();
    }
  };
}
const yo = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), vB = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function AB(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: vB(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function EB(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = yo(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function $B(e, t = zh) {
  return e.slice().sort((n, r) => r.id - n.id).slice(0, Math.max(0, t));
}
const zh = 10, gw = 50;
function IB(e, t, n = "", r = 60) {
  const s = yo(t).split(/\s+/).filter(Boolean), o = yo(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of e) {
    const u = yo(c.artist), d = yo(c.title), h = String(c.id);
    if (o && u !== o) continue;
    let l = 0, m = !0;
    for (const S of s) {
      const k = S.replace(/^#/, "");
      if (d.includes(S)) l += d.startsWith(S) ? 0 : 1;
      else if (/^\d+$/.test(k) && h === k) l += 0;
      else if (u.includes(S)) l += 2;
      else if (/^\d+$/.test(k) && h.startsWith(k)) l += 3;
      else {
        m = !1;
        break;
      }
    }
    m && i.push({ s: c, rank: l });
  }
  return i.sort((c, u) => c.rank - u.rank || c.s.id - u.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const Vn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, yw = 12, CB = 14, mw = (e) => [...e.trim()].length <= CB;
function LB(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Vn("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const u = Vn("div", "hint"), d = Vn("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), h = Vn("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = Vn("div", "likesTools");
  l.append(c);
  const m = Vn("section", "find-latest");
  m.id = "latest", m.setAttribute("aria-label", "Latest releases");
  const S = Vn("div", "find-latest-head"), k = Vn("ol", "likesList find-list find-latest-list"), x = Vn("button", "find-latest-more");
  x.type = "button", m.append(S, k, x);
  let C = zh;
  x.onclick = () => {
    C = Math.min(gw, C + zh), O();
  }, t.artistsMount ? (e.replaceChildren(l, u, m, h), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, m, d, h), m.hidden = !0, c.oninput = () => {
    s = c.value, O();
  };
  function j() {
    r === "loading" || r === "ready" || (r = "loading", O(), t.load().then((T) => {
      n = T, r = "ready", O();
    }, () => {
      r = "failed", O();
    }));
  }
  function O() {
    const T = t.locked();
    if (c.disabled = T, T) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to My player to find other music.", t.leaveAlbum) {
        const E = Vn("button", "find-back", "Back to My player");
        E.type = "button", E.onclick = () => t.leaveAlbum(), u.append(" ", E);
      }
      d.replaceChildren(), h.replaceChildren(), m.hidden = !0, k.replaceChildren();
      return;
    }
    if (r === "idle") {
      u.textContent = "", m.hidden = !0, k.replaceChildren();
      return;
    }
    if (r === "loading") {
      u.textContent = "Loading the catalogue…", m.hidden = !0, k.replaceChildren();
      return;
    }
    if (r === "failed" || !n) {
      u.textContent = "The catalogue is unavailable right now. ";
      const E = Vn("button", "", "Try again");
      E.type = "button", E.onclick = () => {
        r = "idle", j();
      }, u.append(E), d.replaceChildren(), h.replaceChildren(), m.hidden = !0, k.replaceChildren();
      return;
    }
    const K = EB(n), F = (E, R, H, W = "", Q = "") => {
      const ge = Vn("button", "find-chip" + (Q ? " " + Q : "") + (R ? " is-on" : ""), E);
      return ge.type = "button", ge.setAttribute("aria-pressed", String(R)), W && (ge.title = W), ge.onclick = H, ge;
    }, D = (E, R, H = "") => F(R, yo(E.name) === yo(o), () => {
      var W;
      o = yo(E.name) === yo(o) ? "" : E.name, O(), o && t.artistsMount && ((W = e.scrollIntoView) == null || W.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${E.name}’s ${E.songs === 1 ? "song" : `${E.songs} songs`}`, H);
    if (t.grid) {
      const E = K.filter((W) => mw(W.name)), R = K.filter((W) => !mw(W.name)), H = i ? R : R.filter((W) => yo(W.name) === yo(o));
      d.replaceChildren(
        ...E.map((W) => D(W, W.name)),
        ...R.length ? [F(i ? "Fewer artists" : `${R.length} more ${R.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, O();
        }, "", "find-more")] : [],
        ...H.map((W) => D(W, `${W.name} · ${W.songs}`, "find-chip--long"))
      );
    } else {
      const E = i ? K : K.slice(0, yw);
      d.replaceChildren(
        ...E.map((R) => D(R, `${R.name} · ${R.songs}`)),
        ...K.length > yw ? [F(i ? "Fewer artists" : `All ${K.length} artists`, !1, () => {
          i = !i, O();
        })] : []
      );
    }
    const fe = IB(n, s, o), re = t.current(), te = (E, R, H) => {
      var ge, Ce;
      const W = Vn("li", "lrow" + (E.id === re ? " now" : "")), Q = Vn("button", "lt", E.title);
      if (Q.type = "button", Q.title = H, Q.onclick = R, (ge = t.explicit) != null && ge.call(t, E.id)) {
        const Je = Vn("span", "exp", "E");
        Je.title = "Explicit lyrics: only plays when you choose it", Q.append(" ", Je);
      }
      if ((Ce = t.liked) != null && Ce.call(t, E.id)) {
        const Je = Vn("span", "find-liked", "♥");
        Je.title = "You like this song", Je.setAttribute("role", "img"), Je.setAttribute("aria-label", "Liked"), W.append(Q, Je);
      } else W.append(Q);
      return W.append(Vn("span", "find-by", `${E.artist ? E.artist + " · " : ""}#${E.id}`)), W;
    };
    h.replaceChildren(...fe.songs.map((E) => te(E, () => t.play(E.id), `Play “${E.title}”${E.artist ? ` by ${E.artist}` : ""}`)));
    const w = !s.trim() && !o;
    if (m.hidden = !w || !n.length, m.hidden)
      S.replaceChildren(), k.replaceChildren();
    else {
      const E = (Q) => t.playLatest ? t.playLatest(Q) : Q != null ? t.play(Q) : void 0, R = $B(n, C), H = Vn("button", "find-latest-play", "▶ Play newest first");
      H.type = "button", H.title = "Start at the newest release and work back through older ones", H.onclick = () => {
        var Q;
        return E(t.playLatest || (Q = R[0]) == null ? void 0 : Q.id);
      }, S.replaceChildren(Vn("h4", "find-latest-title", "Latest releases"), H), k.replaceChildren(...R.map((Q) => te(
        Q,
        () => E(Q.id),
        `Play “${Q.title}”${Q.artist ? ` by ${Q.artist}` : ""}${t.playLatest ? ", then older releases" : ""}`
      )));
      const W = Math.min(gw, n.length) > C;
      x.hidden = !W, x.textContent = "Show more";
    }
    u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${K.length.toLocaleString()} artists. Search, or pick an artist.` : fe.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : fe.total > fe.songs.length ? `Showing ${fe.songs.length} of ${fe.total.toLocaleString()}. Type more to narrow it down.` : `${fe.total} ${fe.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: j, refresh: O };
}
function TB(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const ww = (e, t, n) => Ku(Ju(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), NB = 317, MB = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, BB = 15 * 6e4, PB = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function Nf(e, t) {
  return e.standalone ? null : t ? "prompt" : PB(e) ? "ios" : null;
}
const Ma = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function _B(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function OB(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const _r = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, UB = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function HB(e, t, n = "safari") {
  const r = OB(n), s = _r("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Ma.title);
  const o = _r("div", "a2hs-card"), i = _r("div", "a2hs-head"), c = _r("img", "a2hs-icon");
  c.src = e, c.alt = "";
  const u = _r("div");
  u.append(_r("h2", "", Ma.title), _r("p", "", Ma.body)), i.append(c, u);
  const d = _r("ol", "a2hs-steps");
  r.steps.forEach((m, S) => {
    const k = _r("li");
    k.append(_r("i", "", String(S + 1)), _r("span", "", m)), d.append(k);
  });
  const h = _r("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(UB(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = _r("button", "a2hs-close", Ma.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, h), s.onclick = (m) => {
    m.target === s && t();
  }, s;
}
function DB(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : Nf(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", Ma.label), e.button.title = Ma.label, e.button.onclick = () => {
    var c;
    const i = Nf(e.env(), !!t);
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
    i === "ios" && !n && (n = HB(e.icon, s, _B(e.env().userAgent)), e.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : Nf(e.env(), !!t) };
}
const bw = document.getElementById("ppp");
bw && FB(bw);
function FB(e) {
  var $g, Ig;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = a2(), s = (a) => e.querySelector(a), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
  let c = "";
  function u(a) {
    o.getClientRects().length || window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), requestAnimationFrame(() => {
      const f = o.getBoundingClientRect(), y = f.height > 0 && f.top >= 0 && f.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      (a || !y) && o.scrollIntoView({ behavior: "smooth", block: "center" }), o.classList.remove("ppp-flash"), o.offsetWidth, o.classList.add("ppp-flash");
    });
  }
  let d = null;
  const h = async (a, f) => {
    const y = await fetch(a, { cache: "no-store", ...f, signal: AbortSignal.timeout(15e3) }), p = await y.json().catch(() => ({}));
    if (!y.ok) throw new Error((p == null ? void 0 : p.error) || `Request failed (${y.status}).`);
    return p;
  }, l = cT({
    now: Date.now,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    config: (a) => h("/radio/listening-wallet/config?main=" + encodeURIComponent(a || "")),
    links: async (a) => (await h("/radio/listening-wallet/link?main=" + encodeURIComponent(a))).links ?? [],
    mainOf: async (a) => {
      var y;
      const f = (await h("/radio/listening-wallet/link?listening=" + encodeURIComponent(a))).links;
      return ((y = f == null ? void 0 : f.find((p) => p.listening === a)) == null ? void 0 : y.main) ?? null;
    },
    saveLink: async (a) => {
      await h("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(a) });
    },
    bridge: async (a) => {
      d = document.createElement("iframe"), d.title = "Xtrata listening wallet", d.setAttribute("allow", `publickey-credentials-get ${a}; publickey-credentials-create ${a}`), d.referrerPolicy = "no-referrer";
      const f = new Promise((we, Ue) => {
        d.addEventListener("load", () => we(), { once: !0 }), setTimeout(() => Ue(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = a + "/", o.replaceChildren(d), await f;
      const y = new Zx({ walletOrigin: a, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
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
      ]), Y = (we, Ue) => p.has(we) ? y.request(we, Ue) : Promise.race([
        y.request(we, Ue),
        new Promise((He, ht) => setTimeout(() => ht(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await Y("listening.status"), { request: Y };
    },
    chain: {
      verify: XL,
      balance: GL,
      account: qL,
      owner: VL,
      broadcast: YL,
      transaction: KL,
      confirmedNonce: async (a) => {
        const f = await ni(`/v2/accounts/${a}?proof=0`);
        if (!Number.isSafeInteger(f == null ? void 0 : f.nonce) || f.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(f.nonce);
      }
    },
    signWithMain: (a, f) => Ml({ ...f, network: "mainnet", stxAddress: a }),
    deposit: (a, f, y) => new Promise((p, Y) => sm({
      recipient: f,
      amount: y.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: a,
      network: new Wl(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (we) => p(we.txId || ""),
      onCancel: () => Y(new Error("Deposit cancelled. Nothing was sent.")),
      onError: Y
    })),
    validate: WL,
    tabLock: (a) => new Promise((f) => {
      const y = navigator.locks;
      if (!(y != null && y.request)) {
        f(!0);
        return;
      }
      y.request("xtrata-ppp:" + a, { ifAvailable: !0 }, async (p) => {
        f(!!p), p && await new Promise(() => {
        });
      });
    }),
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          localStorage.setItem(a, f);
        } catch {
        }
      }
    },
    changed: () => $t(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (a) => {
      var f, y;
      return O.funder(a, () => QL(a, ni), !!((y = (f = l.snapshot().gate) == null ? void 0 : f.gifts) != null && y.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (a) => {
        var f;
        return fT((f = await h("/radio/listening-wallet/backup?player=" + encodeURIComponent(a))) == null ? void 0 : f.backup);
      },
      save: async (a) => {
        await h("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(a) });
      }
    },
    giftInfo: async (a) => {
      const f = await h("/radio/gift/for?wallet=" + encodeURIComponent(a)), y = f == null ? void 0 : f.gift;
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
    awardStatus: async (a) => {
      const f = await h("/radio/awards/status?address=" + encodeURIComponent(a));
      if (typeof (f == null ? void 0 : f.state) != "string") throw new Error("Unreadable award status.");
      return f;
    },
    awardName: async (a) => {
      const f = await h("/radio/awards/name?address=" + encodeURIComponent(a));
      if ((f == null ? void 0 : f.name) !== null && typeof (f == null ? void 0 : f.name) != "string") throw new Error("Unreadable name.");
      return f.name;
    },
    awardNote: async (a, f) => {
      const y = await h("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: a, name: f }) });
      if (typeof (y == null ? void 0 : y.record) != "string" || typeof (y == null ? void 0 : y.signature) != "string" || !Number.isSafeInteger(y == null ? void 0 : y.cls) || !Number.isSafeInteger(y == null ? void 0 : y.number) || !Number.isSafeInteger(y == null ? void 0 : y.plays)) throw new Error("Unreadable award note.");
      return { cls: y.cls, number: y.number, plays: y.plays, record: y.record, signature: y.signature, name: typeof y.name == "string" ? y.name : null };
    },
    history: (a, f) => nT(a, (y) => ni(y), f),
    likesChanged: () => {
      var a, f;
      (f = (a = window.XtrataRadio) == null ? void 0 : a.refreshLikes) == null || f.call(a);
    },
    likeState: async (a, f) => {
      const y = await h("/radio/chain-likes?" + new URLSearchParams({ wallet: a, ids: String(f) })), p = Array.isArray(y == null ? void 0 : y.rows) ? y.rows.find((Y) => (Y == null ? void 0 : Y.id) === f) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((Y) => typeof Y == "string") : p.liked ? [a] : [] };
    },
    likeSent: (a, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: a, liked: f } })),
    nameOf: (a) => $o(a) ?? void 0,
    likeConfirmed: (a, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: a, liked: f } })),
    likeFailed: (a) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: a } }))
  }), m = (a, f, y, p, Y, we) => new Promise((Ue, He) => sm({
    recipient: p,
    amount: Y.toString(),
    memo: we,
    stxAddress: y,
    network: new Wl(),
    appDetails: { name: a, icon: "/favicon.svg" },
    onFinish: (ht) => Ue(ht.txId || ""),
    onCancel: () => He(new Error(f)),
    onError: He
  })), S = (a, f) => new Promise((y, p) => {
    var He, ht;
    const Y = ((He = f.shares) == null ? void 0 : He.contract) ?? ((ht = f.split) == null ? void 0 : ht.contract);
    if (!Y) {
      p(new Error("That order is paid in one go to the artist."));
      return;
    }
    const [we, Ue] = Y.split(".");
    uL({
      contractAddress: we,
      contractName: Ue,
      functionName: "send-many",
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: f.shares ? PL(f.shares, f.memo) : _L({ ...f.split, memo: f.memo }),
      postConditionMode: ai.Deny,
      postConditions: [BC(a, Ya.Equal, BigInt(f.amount))],
      network: new Wl(),
      stxAddress: a,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (Zt) => y(Zt.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), k = (a) => O.incomingStarter() && a.canAnother && a.hadGift === !1 && !a.main && a.listening && !a.createdHere && !a.brandNew && ["locked", "ready", "fund", "over", "link"].includes(a.step) && !a.busy ? () => void l.create({ quick: !0, another: !0 }) : null, x = (a) => k(a) && a.canForget ? () => {
    C.start(a), $t(l.snapshot());
  } : null, C = kM({
    json: h,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (a) => k(a),
    who: (a) => kt(a),
    changed: () => $t(l.snapshot()),
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    },
    dust: (a) => {
      var f;
      return BigInt(((f = a.gate) == null ? void 0 : f.limits.returnFee) ?? "3000");
    }
  }), j = () => ({ quick: !!O.incomingStarter(), ...C.claiming() ? { another: !0 } : {} }), O = FN({
    json: h,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    pay: (a, f, y, p) => m("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", a, f, y, p),
    sign: (a, f) => Ml({ ...f, network: "mainnet", stxAddress: a }),
    giftSent: (a, f) => l.giftSent(a, f),
    claiming: (a) => l.giftClaiming(a),
    batchDays: () => {
      var a, f;
      return (f = (a = l.snapshot().gate) == null ? void 0 : a.gifts) == null ? void 0 : f.batchDays;
    },
    claimNew: (a) => k(a),
    replaceOld: (a) => x(a),
    album: { bind: (a) => l.bindAlbum(a), arrived: async (a, f, y, p) => {
      te.invalidate(), await l.albumArriving(a, f, y, p);
    } },
    who: (a) => kt(a),
    changed: () => $t(l.snapshot()),
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    },
    now: Date.now
  }), T = (a) => {
    Promise.resolve(l.openAlbum(a)).then(() => {
      if (!tl()) return;
      const f = l.snapshot();
      window.dispatchEvent(new CustomEvent(f.slot === a && !f.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let K;
  const F = (a) => {
    a !== K && (K = a, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: a } })));
  }, D = gM({
    changed: () => $t(l.snapshot()),
    quiet: () => {
      var f;
      const a = window.XtrataRadio;
      try {
        (f = a == null ? void 0 : a.getState) != null && f.call(a).playing && a.playPause();
      } catch {
      }
    }
  }), fe = document.getElementById("mastersBox"), re = fe ? QM(fe, {
    json: h,
    now: Date.now,
    changed: () => $t(l.snapshot()),
    signEdition: (a, f, y) => l.signEdition(a, f, y),
    signStatement: (a, f, y) => l.signEditionStatement(a, f, y),
    show: (a) => window.dispatchEvent(new CustomEvent(a === "you" ? "xtrata:radio-panel" : "xtrata:radio-masters-open")),
    // The wallets under this player (umbrella.ts, made further down: before then, not known yet).
    others: () => {
      try {
        return N.otherWallets();
      } catch {
        return null;
      }
    },
    who: (a) => {
      try {
        return kt(a);
      } catch {
        return `${a.slice(0, 6)}…${a.slice(-4)}`;
      }
    },
    audition: D,
    // Release music with no songs under the player: Your wallets' walk, with a way back to Release music once the wallet is in.
    addWallet: () => {
      try {
        N.addWallet({ label: "Back to Release music", go: () => {
          window.dispatchEvent(new CustomEvent("xtrata:radio-release", { detail: { mode: "new" } })), window.dispatchEvent(new CustomEvent("xtrata:radio-masters-open"));
        } });
      } catch {
        return;
      }
      const a = e.querySelector(".ppp-umbrella");
      a && (a.open = !0), window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), $t(l.snapshot()), requestAnimationFrame(() => a == null ? void 0 : a.scrollIntoView({ block: "start", behavior: "smooth" }));
    },
    play: (a) => {
      var f, y;
      (y = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || y.call(f, a), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null;
  window.addEventListener("xtrata:radio-release", (a) => {
    var f;
    return re == null ? void 0 : re.open(((f = a.detail) == null ? void 0 : f.mode) === "list" ? "list" : "new");
  });
  {
    const a = document.getElementById("youRel"), f = e.querySelector(".ppp-paid");
    a && f && f.before(a);
  }
  const te = WN({
    json: h,
    open: T,
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    },
    now: Date.now,
    changed: () => $t(l.snapshot()),
    archived: (a) => Ce.isArchived(a)
  }), w = {
    get: (a) => {
      try {
        return localStorage.getItem(a);
      } catch {
        return null;
      }
    },
    set: (a, f) => {
      try {
        f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
      } catch {
      }
    }
  }, E = sB(location.search, w);
  E.on && (document.documentElement.dataset.novice = E.preview ? "preview" : "1");
  const R = (a) => E.on && a.solo, H = E.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), W = H ? document.getElementById("album") : null, Q = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (a) => void l.topUpAlbum(a),
    openPlayer: () => void l.openAlbum(0)
  }, ge = W ? Ym(W, Q) : null, Ce = xM({
    json: h,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    sign: (a, f) => Ml({ ...f, network: "mainnet", stxAddress: a }),
    signShelf: (a, f) => l.signShelf(a, f),
    pay: (a, f, y, p) => m("Xtrata Music · album", "Payment cancelled. Nothing was sent.", a, f, y, p),
    paySplit: S,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => l.canPayFromPlayer(),
      balance: () => l.ownBalance(),
      fee: (a) => l.purchaseFee(a),
      pay: async (a, f) => {
        const y = document.documentElement.getAttribute("data-tab") === "shop";
        y && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await l.payFromPlayer(a, f);
        } finally {
          y && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (a) => {
      var f;
      return Number((f = await h("/radio/gift/slots?root=" + encodeURIComponent(a))) == null ? void 0 : f.next);
    }, bind: (a) => l.bindAlbum(a) },
    albumArrived: () => {
      te.invalidate(), $t(l.snapshot());
    },
    copies: (a, f) => {
      var y;
      return O.copies(a, f, ((y = l.snapshot().gate) == null ? void 0 : y.radioUrl) ?? null);
    },
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(a.step) };
    },
    open: (a) => J(a, !0),
    who: (a) => kt(a),
    art: { song: (a, f) => f && go(String(a)) || Hl(String(a)), cover: (a) => $a(a) },
    audition: D,
    changed: () => $t(l.snapshot()),
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    },
    now: () => Date.now()
  }), Je = AM({
    json: h,
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(a.step) };
    },
    record: () => {
      const a = l.snapshot().award;
      return (a == null ? void 0 : a.state) === "claimed" && a.holds === !0 && !a.sendTx && Number.isSafeInteger(a.inscription) ? a.inscription : null;
    },
    copies: () => Ce.all().filter((a) => Number.isSafeInteger(a.copy) && !!a.edition).map((a) => {
      var f, y;
      return { id: a.id, title: a.title, copy: a.copy, plays: !!((y = (f = a.edition) == null ? void 0 : f.terms) != null && y.plays) && a.edition.terms.plays !== "0" };
    }),
    sendInscription: (a, f) => l.sendInscription(a, f),
    sent: () => l.sentInscriptions(),
    signGive: (a, f, y) => l.signGive(a, f, y),
    gave: (a, f) => Ce.gave(a, f),
    returnTo: () => {
      const a = l.snapshot();
      return a.returnToKind === "chosen" ? a.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (a) => l.setReturnAddress(a),
    busy: () => !!l.snapshot().busy,
    changed: () => $t(l.snapshot()),
    explorer: (a) => `https://explorer.hiro.so/txid/${a}?chain=mainnet`,
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    }
  }), N = TM({
    json: h,
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root, y = !!f && ["ready", "fund", "over", "link"].includes(a.step);
      return { root: f, unlocked: y, canSign: y && l.canListener() };
    },
    hasStacksWallet: () => bm(),
    signWallet: (a, f) => Ml({ ...f, network: "mainnet", stxAddress: a }),
    signListener: (a, f, y, p) => l.signListener(a, f, y, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (a) => {
      var f;
      return ((f = await kN({ name: a, network: "mainnet" })) == null ? void 0 : f.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (a) => $o(a) ?? void 0,
    who: (a) => kt(a),
    busy: () => !!l.snapshot().busy,
    changed: () => $t(l.snapshot()),
    now: () => Date.now()
  }), P = W ? SM(W) : null, ce = "xtrata.radio.award.later.v1";
  let Be = "ready", Me = !1, Ze = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(ce) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), Xt = !1;
  const et = "xtrata.radio.tier.v1";
  let ke = (() => {
    const a = w.get(et);
    return Ul(a) ? Ni(a) : null;
  })();
  const Ne = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function he(a) {
    var Y;
    if (a.listening && a.slot === 0 && ["fund", "ready", "over"].includes(a.step) && !(a.gift && a.gift.drop === void 0)) {
      let we = null;
      try {
        we = a.gift && !a.gift.player && a.gift.drop === "players" ? BN(BigInt(a.gift.amount)) : null;
      } catch {
        we = null;
      }
      ((Y = a.award) == null ? void 0 : Y.state) === "claimed" && a.award.holds === !1 && (we = null), ((we == null ? void 0 : we.id) ?? null) !== ((ke == null ? void 0 : ke.id) ?? null) && (ke = we, w.set(et, we ? we.id : null));
    }
    const f = document.documentElement;
    ke ? f.dataset.tier = ke.id : delete f.dataset.tier;
    const y = document.querySelector("#ppp .ppp-head h3");
    if (!y) return;
    let p = y.querySelector(".ppp-tier");
    if (!ke) {
      p == null || p.remove();
      return;
    }
    p || (p = U("span", "", "ppp-tier"), y.append(p)), p.dataset.tier = ke.id, p.textContent = `${ke.mark} ${ke.name.toUpperCase()} PLAYER`, p.title = `A ${ke.name} player from the Xtrata Music giveaway`;
  }
  const ue = (() => {
    var a;
    try {
      return !!((a = window.matchMedia) != null && a.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), A = document.getElementById("a2hs");
  A && DB({
    button: A,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: ue })
  });
  let _ = E.on ? NB : null, X = !1, ye = 0, be = "";
  E.on && h("/radio/giveaway/players/intro").then((a) => {
    const f = a && a.song === null ? null : MB(a == null ? void 0 : a.song) ? a.song : _;
    f !== _ && !X && (_ = f, $t(l.snapshot()));
  }).catch(() => {
  });
  const qe = (() => {
    try {
      const a = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(a) && a >= 1 && a <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(a));
      const f = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(f) && f >= 1 ? f : null;
    } catch {
      return null;
    }
  })(), at = (a) => {
    var p, Y, we;
    if (!X || _ === null) return !1;
    if (Date.now() - ye > BB || a.step === "ready")
      return a.step !== "ready" && (X = !1), !1;
    const f = (Y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : Y.call(p), y = Number((we = f == null ? void 0 : f.nowPlaying) == null ? void 0 : we.tokenId);
    return Date.now() - ye < 2e4 && !Number.isSafeInteger(y) ? !0 : y !== _ ? (X = !1, !1) : !0;
  };
  function Ve() {
    const a = window.XtrataRadio;
    if (!(_ === null || !(a != null && a.playToken))) {
      X = !0, ye = Date.now(), l.holdFirstPlay(), $t(l.snapshot());
      try {
        a.playToken(_);
      } catch {
        X = !1;
      }
    }
  }
  const $e = () => {
    var p, Y;
    if (!X || _ === null) return null;
    const a = (Y = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : Y.call(p), f = a != null && a.nowPlaying && Number(a.nowPlaying.tokenId) === _ ? a.nowPlaying : null, y = vd.get(_);
    return { title: (f == null ? void 0 : f.title) || (y == null ? void 0 : y.title) || "", artist: (f == null ? void 0 : f.artist) || (y == null ? void 0 : y.artist) || "", art: `/radio/artwork?id=${_}`, playing: !!(a != null && a.playing) };
  }, Ye = E.on && W ? sM(W) : null, Fe = Date.now();
  let Et = !1, Mt = null, St = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const pt = () => {
    St = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    $t(l.snapshot());
  }, dt = (a, f) => {
    var we;
    if (!Ye || f || St) return null;
    if (!a.gate || a.step === "loading" || (Et = !0), !Et) return Date.now() - Fe < 1e4 ? "checking" : null;
    if (!R(a) || C.active() && a.step !== "intro") return null;
    if (a.step === "intro" || a.step === "unsupported") return O.incomingStarter() ? "gift" : "new";
    if (a.step === "locked") return "back";
    const p = a.slot === 0 && !((we = a.gift) != null && we.player), Y = p && !a.entries.some((Ue) => Ue.kind === "play");
    return a.step === "fund" && Y ? a.depositPending ? "arriving" : "empty" : a.step === "ready" && p && (Mt === "landed" || Mt === "arriving" && (Y || X)) ? "landed" : a.step === "loading" && Mt !== "checking" ? Mt : null;
  };
  let en = !1;
  const rt = (() => {
    try {
      return TB(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function B(a, f, y = [], p) {
    if (!Ye) return;
    const Y = p !== void 0 ? p : dt(a, f);
    if (Mt = Y, delete document.documentElement.dataset.noviceBoot, !Y) {
      Ye.render(null, f);
      return;
    }
    const we = [...y];
    Y === "arriving" && a.arrival && we.push(Sd(a.arrival)), a.step === "unsupported" ? we.push(U("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : a.error && we.push(U("p", a.error, "ppp-warn"));
    const Ue = Y === "gift" ? O.incomingStarter() : null;
    Ue && (_ === null || rt) && !en && a.step === "intro" && !a.busy && !a.armed && !a.error && !qo && (en = !0, l.create({ quick: !0, ...C.claiming() ? { another: !0 } : {} })), Ye.render({
      mode: Y,
      status: we,
      asking: !!a.busy || a.armed,
      busy: !!a.busy,
      canStart: (a.step === "intro" || a.step === "locked") && !qo,
      plays: Ue ? Ue.plays : Y === "landed" ? a.playsLeft : null,
      from: (Ue == null ? void 0 : Ue.from) ?? null,
      tier: ke,
      mystery: Ne,
      spot: qe,
      installed: ue,
      intro: Ue && _ !== null && !rt && a.step === "intro" ? { ready: !0 } : null,
      now: $e(),
      albums: Y === "landed" ? Le.map((He) => ({ title: He.title, by: He.subtitle, cover: $a(He.cover), run: () => {
        pt(), J(He, !0);
      } })) : [],
      claimNew: Y === "back" ? k(a) : null,
      replaceOld: Y === "back" ? x(a) : null,
      start: () => {
        Ue && _ !== null && !rt && Ve(), l.create(j());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => v(),
      full: () => {
        var Zt, Ct, vt;
        const He = window.XtrataRadio, ht = Y === "landed" && !((Ct = (Zt = He == null ? void 0 : He.getState) == null ? void 0 : Zt.call(He)) != null && Ct.playing);
        X = !1, pt(), ht && ((vt = He == null ? void 0 : He.playPause) == null || vt.call(He));
      }
    });
  }
  Ye && setTimeout(() => {
    Et || $t(l.snapshot());
  }, 10100), Rc(() => {
    (Ye != null && Ye.showing() || document.documentElement.dataset.asking || Ce.wantsArt()) && $t(l.snapshot());
  });
  const Z = kB({
    input: () => {
      var Y, we, Ue, He;
      const a = l.snapshot();
      if (!["fund", "ready", "over"].includes(a.step)) return null;
      const f = a.slot === 0 ? { address: a.listening, balance: a.balance } : { address: a.root, balance: (Y = a.likeFunds) == null ? void 0 : Y.balance };
      if (!f.address) return null;
      const y = a.slot === 0 ? a.entries : [], p = y.filter((ht) => ht.kind === "play" && ht.status === "confirmed");
      return {
        playsLeft: f.balance === void 0 ? null : qr(f.balance),
        balance: f.balance,
        incoming: 0n,
        fee: BigInt(((we = a.gate) == null ? void 0 : we.limits.playFee) ?? "300"),
        address: f.address,
        switches: ((Ue = a.gate) == null ? void 0 : Ue.restock) ?? {},
        backedUp: a.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((ht) => ht.recipient)).size, likes: y.filter((ht) => ht.kind === "like" && ht.status === "confirmed" && ht.liked).length } : null,
        arriving: a.slot === 0 ? a.depositPending : !!((He = a.likeFunds) != null && He.pending)
      };
    },
    copyButton: (a, f, y, p) => Fr(a, f, y, p, () => {
      $t(l.snapshot());
    })
  }), v = () => {
    if (!l.snapshot().unproven) {
      Z.open();
      return;
    }
    l.prove().then((a) => {
      a && Z.open();
    });
  }, I = document.getElementById("albumList"), V = I ? Ym(I, Q, { list: !0 }) : null, ne = "xtrata.radio.album.last.v1", de = () => {
    try {
      const a = JSON.parse(localStorage.getItem(ne) || "null");
      return a && typeof a.root == "string" && Number.isSafeInteger(a.slot) && a.slot > 0 && a.player && Array.isArray(a.player.tracks) ? a : null;
    } catch {
      return null;
    }
  };
  let Ae = "";
  const le = (a) => {
    const f = JSON.stringify(a);
    if (f !== Ae) {
      Ae = f;
      try {
        localStorage.setItem(ne, f);
      } catch {
      }
    }
  };
  let ve = null;
  window.XtrataRadioLikeHandler = (a) => {
    var y;
    if (!a || !Number.isSafeInteger(a.song) || a.song < 0) return !1;
    (y = l.snapshot().likeFunds) != null && y.album && (Dt = !0), ro();
    const f = lr(a.song, { title: a.title, artist: a.artist });
    return l.heart({ song: a.song, title: f.title || void 0, artist: f.artist || void 0, likedBy: Array.isArray(a.likedBy) ? a.likedBy : void 0 });
  };
  let _e;
  window.XtrataRadioListeningIdentity = () => {
    const a = l.snapshot();
    return a.solo && a.step !== "off" && a.step !== "elsewhere" ? a.listening : void 0;
  };
  const pe = (a) => {
    var y, p;
    const f = window.XtrataRadioListeningIdentity();
    f !== _e && (_e = f, (p = (y = window.XtrataRadio) == null ? void 0 : y.refreshLikes) == null || p.call(y));
  };
  let Le = [], ot = 0, gt = !1, $ = null;
  const G = (a) => {
    var f, y;
    gt || !((y = (f = a.gate) == null ? void 0 : f.gifts) != null && y.enabled) || Date.now() - ot < 6e4 || (ot = Date.now(), h("/radio/gift/featured").then((p) => {
      Le = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((Y) => Y && typeof Y.id == "string" && typeof Y.title == "string" && Array.isArray(Y.tracks) && Y.tracks.length > 0).slice(0, 6), gt = !0, Le.length && $t(l.snapshot());
    }).catch(() => {
    }));
  }, se = (a) => {
    var f;
    return $ && a.slot === 0 && !((f = a.gift) != null && f.player) && ["ready", "fund", "loading"].includes(a.step) ? $ : null;
  }, J = (a, f = !1) => {
    var p, Y;
    $ = a, $t(l.snapshot());
    const y = a && f ? Tr(a)[0] : null;
    y && ((Y = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || Y.call(p, y.id));
  }, ee = /* @__PURE__ */ new Map(), Ee = () => {
    var ht, Zt, Ct, vt, Lt, nt, Vt, bt, Ln;
    const a = l.snapshot(), f = [], y = /* @__PURE__ */ new Set(), p = (it) => Tr(it).map((Yt) => ({ id: Yt.id, title: Yt.title })), Y = (it) => {
      var Xn, Ko;
      const Yt = (Xn = it == null ? void 0 : it.edition) == null ? void 0 : Xn.content, Tn = typeof ((Ko = Yt == null ? void 0 : Yt.notes) == null ? void 0 : Ko.liner) == "string" && Yt.notes.liner ? Yt.notes.liner : "", Vr = Array.isArray(Yt == null ? void 0 : Yt.songNotes) ? Yt.songNotes.filter((Wn) => Number.isSafeInteger(Wn == null ? void 0 : Wn.id) && typeof (Wn == null ? void 0 : Wn.note) == "string") : [];
      return { ...Tn ? { liner: Tn } : {}, ...Vr.length ? { songNotes: Object.fromEntries(Vr.map((Wn) => [Wn.id, Wn.note])) } : {} };
    };
    ee.clear();
    const we = a.slot === 0 && !((ht = a.gift) != null && ht.player);
    for (const it of Le)
      y.add(it.id), ee.set(it.id, it), f.push({ key: "f:" + it.id, id: it.id, title: it.title, by: it.subtitle, format: "cd", songs: p(it), removable: !1, archived: Ce.isArchived(it.id), playing: we && ($ == null ? void 0 : $.id) === it.id });
    const Ue = new Set(te.all().map((it) => {
      var Yt;
      return (Yt = it.player) == null ? void 0 : Yt.id;
    }).filter(Boolean)), He = new Map(Ce.all().map((it) => [it.id, it]));
    for (const it of Ce.all()) {
      if (y.has(it.id) || Ue.has(it.id)) continue;
      y.add(it.id), ee.set(it.id, it);
      const Yt = (Ct = (Zt = it.edition) == null ? void 0 : Zt.content) == null ? void 0 : Ct.size;
      f.push({
        key: "r:" + it.id,
        id: it.id,
        title: it.title,
        by: it.subtitle || kt(it.artist),
        format: ((Lt = (vt = it.edition) == null ? void 0 : vt.content) == null ? void 0 : Lt.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(it),
        ...Y(it),
        ...it.copy ? { copy: Yt ? `No. ${it.copy} of ${Yt.toLocaleString()}` : `No. ${it.copy}` } : {},
        removable: !0,
        archived: Ce.isArchived(it.id),
        playing: we && ($ == null ? void 0 : $.id) === it.id
      });
    }
    for (const it of te.all()) {
      const Yt = it.player;
      if (!Yt) continue;
      ee.set("s:" + it.slot, Yt);
      const Tn = He.get(Yt.id), Vr = (Vt = (nt = Tn == null ? void 0 : Tn.edition) == null ? void 0 : nt.content) == null ? void 0 : Vt.size;
      f.push({
        key: "s:" + it.slot,
        id: Yt.id,
        title: Yt.title,
        by: Yt.subtitle,
        format: ((Ln = (bt = Tn == null ? void 0 : Tn.edition) == null ? void 0 : bt.content) == null ? void 0 : Ln.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Yt),
        ...Y(Tn),
        ...Tn != null && Tn.copy ? { copy: Vr ? `No. ${Tn.copy} of ${Vr.toLocaleString()}` : `No. ${Tn.copy}` } : {},
        removable: !1,
        archived: Ce.isArchived(Yt.id),
        playing: a.slot === it.slot
      });
    }
    return f;
  }, ae = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), Se = (a) => {
    var f, y;
    a && ((y = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || y.call(f, a));
  }, Ie = Sx({
    albums: Ee,
    songArt: (a) => go(String(a)) || Hl(String(a)) || "",
    now: () => {
      var y, p, Y;
      const a = (p = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : p.call(y), f = Number((Y = a == null ? void 0 : a.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(a != null && a.playing) };
    },
    art: (a) => {
      var p;
      const f = ee.get(a.key.startsWith("s:") ? a.key : a.id), y = f ? (p = Tr(f)[0]) == null ? void 0 : p.id : void 0;
      return (f == null ? void 0 : f.cover) != null && $a(f.cover) || ((f == null ? void 0 : f.cover) != null ? go(String(f.cover)) : "") || (y ? go(String(y)) : "");
    },
    play: (a, f) => {
      const y = l.snapshot();
      if (a.key.startsWith("s:")) {
        const we = Number(a.key.slice(2));
        if (y.slot === we) {
          Se(f), ae();
          return;
        }
        Promise.resolve(l.openAlbum(we)).then(() => {
          const Ue = l.snapshot();
          if (Ue.slot !== we || Ue.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => Se(f), 300), ae();
        });
        return;
      }
      const p = ee.get(a.id);
      if (!p) return;
      const Y = () => {
        if (a.playing && !f) {
          ae();
          return;
        }
        J(p, !f), Se(f), ae();
      };
      y.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && Y();
      }) : Y();
    },
    stop: (a) => {
      a.key.startsWith("s:") ? l.openAlbum(0) : J(null);
    },
    archive: (a, f) => void Ce.putAway(a.id, f),
    remove: (a) => void Ce.removeAlbum(a.id),
    note: () => Ce.note(),
    busy: () => Ce.busy()
  }), ft = document.getElementById("shopBox"), tt = () => document.documentElement.getAttribute("data-tab");
  let yt = !1;
  const Tt = ft ? RM({
    json: h,
    who: (a) => kt(a),
    coverArt: (a) => {
      var y;
      const f = (y = Tr(a)[0]) == null ? void 0 : y.id;
      return a.cover != null && $a(a.cover) || (a.cover != null ? go(String(a.cover)) : "") || (f ? go(String(f)) : "");
    },
    songArt: (a) => go(String(a)) || Hl(String(a)) || "",
    now: () => {
      var y, p, Y;
      const a = (p = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : p.call(y), f = Number((Y = a == null ? void 0 : a.nowPlaying) == null ? void 0 : Y.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(a != null && a.playing) };
    },
    playing: (a) => {
      var y;
      const f = l.snapshot();
      return f.slot === 0 && !((y = f.gift) != null && y.player) && ($ == null ? void 0 : $.id) === a.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (a, f) => {
      const y = () => {
        if (!f && ($ == null ? void 0 : $.id) === a.id) {
          ae();
          return;
        }
        J(a, !f), Se(f);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && y();
      }) : y();
    },
    stop: () => J(null),
    buyBox: (a) => Ce.buyBox(a),
    buyState: () => Ce.buyState(),
    owned: (a) => Ce.owned(a),
    changed: () => $t(l.snapshot()),
    walkUrl: "https://xtrata.xyz/music/shop",
    store: {
      get: (a) => {
        try {
          return localStorage.getItem(a);
        } catch {
          return null;
        }
      },
      set: (a, f) => {
        try {
          f === null ? localStorage.removeItem(a) : localStorage.setItem(a, f);
        } catch {
        }
      }
    }
  }) : null, It = () => {
    if (!Tt || !ft) return;
    const a = Tt.render(tt() === "shop");
    ft.firstChild !== a && ft.replaceChildren(a), Tt.wants() && tt() !== "shop" && !yt && (yt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => $t(l.snapshot())), Tt && (($g = document.querySelector("#browseSeg [data-t=shop]")) == null || $g.removeAttribute("hidden"));
  let ut = Rh(), qt = null;
  const yn = (a) => {
    const f = E.preview && !qo && a.step === "intro" ? O.incomingAlbum() : null;
    return f ? (ut = Tf(ut, { kind: "offer", album: f.player.id, already: Ax(w).includes(f.player.id) }), Kl(ut) ? f.player : null) : (ut = Tf(ut, { kind: "withdraw" }), null);
  }, un = (a) => {
    const f = ut.phase;
    ut = Tf(ut, a), ut.phase !== f && (ut.album && (ut.phase === "playing" || ut.phase === "done") && hB(w, ut.album), $t(l.snapshot()));
  };
  setInterval(() => {
    ut.phase === "playing" && un({ kind: "tick", at: Date.now() });
  }, 5e3);
  let ko = "", Mr, oa = !1, Ar = !1, sa;
  const vo = (a, f) => {
    var it, Yt, Tn, Vr, Xn, Ko, Wn, ct, tn, sn;
    const y = window.XtrataRadio;
    if (!(y != null && y.setGiftPlayer) || !(y != null && y.setGiftStop)) return;
    const p = f.depositPending && a.step === "fund" && ((it = a.giftStop) == null ? void 0 : it.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : a.giftStop, Y = qt, we = at(a), Ue = p ? R(a) ? lB(p.reason, p.text) : p.text : null, He = Y || we ? null : Ue ?? (t && (!((Yt = a.gate) != null && Yt.here) || a.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), ht = a.slot === 0 && !((Tn = a.gift) != null && Tn.player) && !a.entries.some((qn) => qn.kind === "play"), Zt = !!Ye && !St && R(a) && (a.step === "intro" || a.step === "unsupported" || a.step === "locked" || a.step === "fund" && ht), Ct = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || Zt, vt = !!He && !Ct, Lt = vt ? null : He;
    vt !== sa && ((Vr = y.setSample) == null || Vr.call(y, vt), sa = vt), Lt && Lt !== Mr && (y.setGiftStop(Lt), Mr = Lt);
    const nt = a.step === "off" || a.step === "elsewhere" ? null : ((Xn = a.gift) == null ? void 0 : Xn.player) ?? Y ?? se(a) ?? null, Vt = nt ? nt.id + ":" + nt.cover + ":" + nt.tracks.map((qn) => qn.id).join(",") : "";
    Vt !== ko && (y.setGiftPlayer(nt ? { id: nt.id, title: nt.title, subtitle: nt.subtitle, tracks: Tr(nt).map((qn) => qn.id), hidden: ((Ko = CL(nt)) == null ? void 0 : Ko.id) ?? null, cover: nt.cover } : null), ko = Vt), Lt !== Mr && (y.setGiftStop(Lt), Mr = Lt);
    const bt = !we && (p == null ? void 0 : p.reason) === "arriving";
    bt !== Ar && ((Wn = y.setGiftWait) == null || Wn.call(y, bt), Ar = bt);
    const Ln = !!nt && (!!Y || !!((ct = a.albumLock) != null && ct.locked));
    Ln !== oa && ((tn = y.setGiftLock) == null || tn.call(y, Ln), oa = Ln), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(a.step) && ((sn = y.forgetWallets) == null || sn.call(y));
  };
  let Dt = !1;
  const mn = /* @__PURE__ */ new Map(), ia = (a) => {
    if (!(a.step === "fund" && !a.depositPending && !!a.gift && !!a.listening && a.balance === 0n && !a.entries.some((p) => p.kind === "play") && (a.brandNew || a.createdHere))) return null;
    let y = mn.get(a.listening);
    return y === void 0 && (y = Date.now(), mn.set(a.listening, y)), Date.now() - y < _u ? y : null;
  }, aa = (a) => a.step === "fund" && !a.depositPending && !!a.gift && a.balance === 0n && !a.entries.some((f) => f.kind === "play") && !!a.listening && mn.has(a.listening), Ao = (a) => a ? a.slice(0, 6) + "…" + a.slice(-4) : "", qr = (a) => {
    const f = l.snapshot().playCost || 350n;
    return a > $n ? Number((a - $n) / f) : 0;
  }, wn = (a) => (Number(a) / 1e6).toFixed(a < 1000n ? 6 : 4), Rn = (a) => {
    const f = Math.round((Date.now() - a) / 6e4);
    return f < 1 ? "now" : f < 60 ? `${f}m` : f < 1440 ? `${Math.round(f / 60)}h` : `${Math.round(f / 1440)}d`;
  }, Er = (a) => `https://explorer.hiro.so/txid/${a}?chain=mainnet`, U = (a, f = "", y = "") => {
    const p = document.createElement(a);
    return f && (p.textContent = f), y && (p.className = y), p;
  }, xt = (a, f, y = "") => {
    const p = U("button", a, y);
    return p.type = "button", p.onclick = f, p;
  }, Fn = (a, f) => {
    const y = U("a", a);
    return y.href = f, y.target = "_blank", y.rel = "noopener", y;
  }, ui = 6, ca = 20;
  let us = !1, $r = !1;
  const Eo = (a) => {
    const f = Math.round((Date.now() - a) / 6e4);
    return f < 1 ? "just now" : f < 60 ? `${f} min ago` : f < 1440 ? `${Math.round(f / 60)} h ago` : `${Math.round(f / 1440)} ${Math.round(f / 1440) === 1 ? "day" : "days"} ago`;
  };
  Rc(() => {
    $r && $t(l.snapshot());
  });
  let Xo = null, di = location.hash === "#give";
  di && history.replaceState(null, "", location.pathname + location.search);
  let ds = !1;
  const ac = vN((a) => ZT({ address: a, network: "mainnet" }), () => $t(l.snapshot())), $o = (a) => ac.get(a), qo = tB(navigator.userAgent), fi = (a, f) => {
    const y = navigator.userAgent, p = rB(y), Y = `${location.origin}${location.pathname}${f ? `#gift=${f}` : ""}`, we = [U("p", `You are in ${a}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${E.on ? "player" : "listening wallet"}${f ? E.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Ue = U("div", "", "ppp-open-row"), He = nB(Y, y);
    if (He) {
      const ht = U("a", `Open in ${p}`, "primary ppp-open-in");
      ht.href = He, ht.dataset.homeAction = "radio:open-in-browser", Ue.append(ht);
    }
    return Ue.append(Fr("copy-page-link", "Copy link", () => Y, He ? "" : "primary", () => $t(l.snapshot()))), we.push(Ue, U("p", `If that does not open ${p}, use ${a}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), we;
  }, kt = (a) => $o(a) ?? Ao(a), Gr = (a) => a.slice(0, 2).map(kt).join(" and ") + (a.length > 2 ? ` and ${a.length - 2} more` : ""), fs = /* @__PURE__ */ new Map();
  let no = !1;
  const Br = (a) => !a || /^(?:Inscription )?#\d+$/.test(a.trim()), ro = () => {
    no || (no = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((a) => a.ok ? a.json() : null).then((a) => {
      for (const f of Array.isArray(a == null ? void 0 : a.tracks) ? a.tracks : []) {
        const y = Number(f == null ? void 0 : f.id);
        Number.isSafeInteger(y) && fs.set(y, { title: typeof f.title == "string" ? f.title : void 0, artist: typeof f.artist == "string" ? f.artist : void 0 });
      }
      $t(l.snapshot());
    }).catch(() => {
      no = !1;
    }));
  }, lr = (a, f) => {
    const y = fs.get(a), p = Om(a, [y == null ? void 0 : y.title, f == null ? void 0 : f.title].find((we) => !Br(we)) || ""), Y = Pm(a, (y == null ? void 0 : y.artist) || (f == null ? void 0 : f.artist) || "");
    return { title: p, artist: Y };
  }, Go = (a) => {
    const { title: f, artist: y } = lr(a.song, a);
    return f ? `“${f}”${y ? ` — ${y}` : ""}` : `Song #${a.song}${y ? ` — ${y}` : ""}`;
  }, hs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, cc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function lc(a) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(a.step) ? ["", ""] : a.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : a.step === "over" ? ["TOO MUCH", "bad"] : a.step === "locked" ? ["LOCKED", "mute"] : a.step === "intro" || a.step === "link" ? ["", ""] : a.step === "fund" ? a.depositPending ? ["ON ITS WAY", "warn"] : a.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : a.payingOn && a.session && a.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function nr(a, f, y = "", p) {
    const Y = U("dt", a), we = U("dd", f, y);
    return p && we.append(" ", p), [Y, we];
  }
  const yr = document.getElementById("ppp-top"), pn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, ur = () => {
    var f;
    const a = window.XtrataRadioConnectStacks;
    a ? a() : (f = document.getElementById("radio-wallet-connect")) == null || f.click();
  }, hi = () => {
    var f, y;
    const a = l.snapshot();
    if (a.step === "connect" || a.step === "wrong-wallet") {
      ur();
      return;
    }
    if (a.step === "elsewhere" && ((f = a.gate) != null && f.radioUrl)) {
      location.href = a.gate.radioUrl;
      return;
    }
    if (a.step === "locked" && !a.armed && !a.busy && l.unlock(), a.step === "ready" && ((y = a.giftStop) == null ? void 0 : y.reason) === "off" && !a.busy && l.switchOn(), a.step === "fund" && a.solo && !a.depositPending && !a.busy) {
      v();
      return;
    }
    pn();
  };
  yr && (yr.onclick = hi);
  const oo = (a, f, y, p = "") => a.standIn && !a.mainConnected ? xt(`Connect ${kt(a.standIn)} to add STX`, ur, p) : xt(f, y, p), pi = (a) => {
    l.useLinked(a).then(() => pn());
  };
  let so = null;
  const Vo = () => {
    const a = fw(l.snapshot(), kt);
    return a.length ? so || (so = new Promise((f) => {
      var Ct;
      const y = U("dialog", "", "ppp-connect");
      y.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const Y = (vt) => {
        p = vt, y.close();
      };
      y.addEventListener("close", () => {
        y.remove(), so = null, f(p);
      }), y.addEventListener("click", (vt) => {
        vt.target === y && Y(null);
      });
      const we = (vt, Lt, nt, Vt, bt = !1) => {
        const Ln = U("button", "", "ppp-connect__opt " + nt);
        return Ln.type = "button", Ln.disabled = bt, Ln.onclick = Vt, Ln.append(U("b", vt), U("span", Lt)), Ln;
      }, Ue = U("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Ue.id = "ppp-connect-title";
      const He = a.map((vt) => we(vt.label, vt.detail, "is-music", () => {
        if (Y("music"), vt.action === "linked" && vt.main) {
          pi(vt.main);
          return;
        }
        const Lt = fw(l.snapshot(), kt).find((nt) => nt.action !== "linked");
        (Lt == null ? void 0 : Lt.action) === "create" ? l.create() : (Lt == null ? void 0 : Lt.action) === "unlock" && l.unlock(), pn();
      }, !!vt.disabled)), ht = we("Xverse or Leather", "If you already use one.", "is-stacks", () => Y("stacks")), Zt = xt("Cancel", () => Y(null), "quiet ppp-connect__cancel");
      y.append(Ue, ...He, ht, Zt), document.body.appendChild(y), y.showModal(), (Ct = He.find((vt) => !vt.disabled)) == null || Ct.focus();
    }), so) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = Vo;
  const Cn = document.getElementById("playerId");
  let gi = 0, io = "";
  Cn && (Cn.onclick = async () => {
    const a = Cn.dataset.address;
    if (!a) return;
    const f = await mx(a);
    gi = Date.now(), Cn.classList.toggle("is-copied", f), Cn.querySelector(".who-t").textContent = f ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - gi >= 1400 && (Cn.classList.remove("is-copied"), io = "", la(l.snapshot()));
    }, 1500);
  });
  function la(a) {
    if (!Cn) return;
    const f = cw(a);
    if (Cn.hidden = !f, !f) {
      delete Cn.dataset.address, io = "";
      return;
    }
    if (Date.now() - gi < 1400) return;
    const y = $o(f), p = y ? XM(y) : zM(f);
    if (p + f === io) return;
    io = p + f, Cn.dataset.address = f, Cn.classList.toggle("is-name", !!y), Cn.querySelector(".who-t").textContent = p;
    const Y = `Your player${y ? ` · ${y}` : ""} · ${f}. Tap to copy the address.`;
    Cn.title = Y, Cn.setAttribute("aria-label", Y);
  }
  function ps(a) {
    if (la(a), !yr) return;
    const f = (Y, we, Ue) => {
      yr.hidden = !1, yr.className = "ppp-top" + (we ? " is-" + we : ""), yr.replaceChildren(U("span", "", "dot"), document.createTextNode(Y)), yr.title = Ue;
    }, y = (Y) => {
      f("", "on", "Every play counts for the song’s owner");
      const we = U("span");
      we.append(`${Y.toLocaleString()} plays`, U("span", " left", "ppp-top-left")), yr.append(we);
    }, p = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0;
    switch (a.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        yr.hidden = !0;
        return;
      case "elsewhere":
        return f("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        yr.hidden = !0;
        return;
      case "intro":
        return f("Set up your player", "", "Create a passkey listening wallet");
      case "wrong-wallet":
        return f(`Connect ${kt(a.linked)}`, "warn", `This device's listening wallet belongs to ${kt(a.linked)}. Connect that wallet to pay artists or like songs.`);
      case "locked":
        return f("Unlock", "", "One tap with your face or fingerprint");
      case "link":
        return f("Finish setup", "warn", "Link the listening wallet to your main wallet");
      case "fund":
        return a.depositPending ? f("Plays on their way", "quiet", "Plays start by themselves when they land") : f(a.entries.some((Y) => Y.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return a.phrase ? f("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : f("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return f("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return a.payingOn && p > 0 && !a.giftStop ? y(p) : f("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const Kn = document.getElementById("pppNudge"), Yo = document.getElementById("onair");
  (Ig = Kn == null ? void 0 : Kn.querySelector("button")) == null || Ig.addEventListener("click", () => hi());
  const b = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, M = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, g = document.getElementById("claimCard");
  let L = !1, z = 0, q = 0;
  function Oe(a) {
    if (!g) return;
    const f = (a.step === "intro" || a.step === "connect" || a.step === "elsewhere") && !a.gift;
    f && !L && (L = !0, h("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (z = p.free, q = p.total, Oe(l.snapshot()));
    }).catch(() => {
    })), g.hidden = !(f && z > 0);
    const y = g.querySelector(".claim-n");
    y && z > 0 && (y.textContent = `${z.toLocaleString()} of ${q.toLocaleString()} left`);
  }
  const me = document.getElementById("youStatus");
  function We(a) {
    if (!me || a.step === "loading") return;
    const f = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0, y = a.step === "ready" && a.payingOn && f > 0 && !a.giftStop, p = a.step === "intro" || a.step === "connect" || a.step === "elsewhere";
    me.dataset.on = y ? "1" : "0";
    const Y = me.querySelector("b"), we = me.querySelector(".you-status__t > span");
    !Y || !we || (Y.textContent = y ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", we.textContent = y ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : a.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function Qe(a) {
    if (a.step === "loading") return;
    const f = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0, y = a.step === "ready" && a.payingOn && f > 0 && !a.giftStop, p = a.step === "fund" && a.depositPending, Y = a.step === "elsewhere" && !t, we = y || p || Y ? "" : b[a.step] ?? "", Ue = y ? "on" : Y ? "free" : we ? "off" : "";
    Ue ? document.documentElement.dataset.ppp = Ue : delete document.documentElement.dataset.ppp, Yo && (Yo.hidden = !Ue || Ue === "free", Yo.querySelector(".onair-sub").textContent = y ? `${f.toLocaleString()} plays left` : "Plays off"), Kn && (Kn.hidden = Ue !== "off" && Ue !== "free", Kn.classList.toggle("is-free", Ue === "free"), Ue === "free" ? (Kn.querySelector(".nudge-t").textContent = "You’re on the free player", Kn.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", Kn.querySelector("button").textContent = "Get a player") : Ue === "off" && (Kn.querySelector(".nudge-t").textContent = we, Kn.querySelector(".nudge-s").textContent = R(a) && a.step === "intro" ? dB : "Until then you hear the first 30 seconds of each song.", Kn.querySelector("button").textContent = M[a.step] ?? "Start"));
  }
  let mt = "";
  function wt(a) {
    var we;
    let f = e.querySelector(".ppp-move");
    if (!f) {
      const Ue = e.querySelector(".ppp-wallets");
      if (!Ue) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-move", f.append(U("summary", "⇄ Move to another player"), U("div", "", "ppp-move-body")), Ue.after(f);
    }
    f.ontoggle ?? (f.ontoggle = () => $t(l.snapshot()));
    const y = a.slot === 0 && !!a.listening && ["ready", "fund", "over", "link"].includes(a.step);
    if (f.hidden = !y, !y) return;
    const p = f.querySelector(".ppp-move-body"), Y = Je.body(f.open);
    p.contains(document.activeElement) && ((we = document.activeElement) == null ? void 0 : we.tagName) === "INPUT" || p.replaceChildren(...Y ?? []);
  }
  function kn(a) {
    let f = e.querySelector(".ppp-umbrella");
    if (!f) {
      const He = e.querySelector(".ppp-folds");
      if (!He) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-umbrella", f.append(U("summary", "👥 Your wallets"), U("div", "", "ppp-umbrella-body")), He.prepend(f);
    }
    N.walking() && (f.open = !0), f.ontoggle ?? (f.ontoggle = () => $t(l.snapshot()));
    const y = a.slot === 0 && !!a.listening && ["ready", "fund", "over", "link"].includes(a.step);
    if (f.hidden = !y, !y) return;
    const p = f.querySelector(".ppp-umbrella-body"), Y = N.body(f.open), we = N.summary();
    f.querySelector("summary").textContent = "👥 Your wallets" + (we ? " · " + we : "");
    const Ue = document.activeElement;
    Ue && p.contains(Ue) && Ue.tagName === "INPUT" && Ue.type === "text" || p.replaceChildren(...Y ?? []);
  }
  function zn(a) {
    let f = e.querySelector(".ppp-collab");
    if (!f) {
      const y = e.querySelector(".ppp-umbrella");
      if (!y) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-collab";
      const p = U("div", "", "ppp-umbrella-body");
      p.append(
        U("p", "Coming soon: invite other artists to a release with you. You set it all up (songs, format, copies, price), each artist signs to let their songs in, and it goes on sale once everyone has. Each sale is split equally by song.", "ppp-mute"),
        U("p", "Proposals other artists send you will wait here for you to accept or decline.", "ppp-mute")
      ), f.append(U("summary", "🤝 Collaborations · coming soon"), p), y.after(f);
    }
    f.hidden = !(a.slot === 0 && a.listening && ["ready", "fund", "over", "link"].includes(a.step));
  }
  function ao(a) {
    const f = U("div", "", "ppp-pick");
    a.funderMultiple && a.returnToKind === "funder" && f.append(U("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), a.returnToKind === "funder" && f.append(U("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const y = U("input");
    y.type = "text", y.placeholder = "SP… address to send returns to", y.autocomplete = "off", y.spellcheck = !1, y.setAttribute("aria-label", "Address to return funds to"), y.value = mt, y.oninput = () => {
      mt = y.value;
    };
    const p = xt(a.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(y.value), mt = "";
    }, "tiny");
    return f.append(y, " ", p), a.returnToKind === "chosen" && f.append(" ", xt("Back to the funder", () => l.clearReturnAddress(), "tiny")), f;
  }
  const yi = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function rr() {
    const a = U("p", yi + " ", "ppp-mute");
    return a.append(Fn("Xverse", "https://www.xverse.app/download"), " · ", Fn("Leather", "https://leather.io/install-extension")), a;
  }
  let Io = "";
  const ua = (a) => {
    const f = document.documentElement, y = a.solo && !a.main ? a.listening ? Ao(a.listening) : "new" : "", p = bm() ? "1" : "", Y = a.standIn && !a.mainConnected ? kt(a.standIn) : "";
    `${y}|${p}|${Y}` !== Io && (Io = `${y}|${p}|${Y}`, y ? f.dataset.pppSolo = y : delete f.dataset.pppSolo, Y ? f.dataset.pppAs = Y : delete f.dataset.pppAs, p ? f.dataset.pppWalletInstalled = p : delete f.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const a of [1500, 4e3, 9e3]) setTimeout(() => $t(l.snapshot()), a);
  function co(a, f = "") {
    const y = U("div", "", "ppp-topup"), p = gs(a);
    y.append(U("span", "Add plays from My player: ", "ppp-mute"));
    for (const Y of iu) {
      const we = xt(`+${Y.toLocaleString()}`, () => void l.topUpAlbum(Y), f);
      we.disabled = p === void 0 || p < Y || a.depositPending || !!a.busy, y.append(we);
    }
    return p !== void 0 && p < iu[0] && y.append(U("p", "My player needs plays first (switch to My player above).", "ppp-mute")), y;
  }
  const gs = (a) => {
    var p;
    const f = (p = a.likeFunds) == null ? void 0 : p.balance;
    if (f === void 0 || !a.playCost) return;
    const y = f - $n - 6000n;
    return y > 0n ? Number(y / a.playCost) : 0;
  };
  function $x(a) {
    const f = a.likeFunds;
    if (!f || !f.album || !f.low && !f.pending) return [];
    if (f.low || (Dt = !1), f.low && !Dt) return [];
    const y = U("div", "", "ppp-pick ppp-lowbox");
    if (!f.low) {
      if (!f.txid) return [];
      const Y = U("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return f.txid && Y.append(Fn("View", Er(f.txid))), y.append(Y), [y];
    }
    y.append(U("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), y.append(U("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), y.append(U("p", f.address, "ppp-addr-full"));
    const p = U("div", "", "ppp-open-row");
    if (p.append(Fr("copy-likes-address", "Copy address", () => f.address, "primary", () => $t(l.snapshot()))), f.main && !a.solo) {
      const Y = rs - (f.balance ?? 0n);
      Y > 0n && p.append(oo(a, `Pay ${Jr(Y)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return y.append(p), y.append(U("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [y];
  }
  const Sd = (a) => {
    const f = U("div", "", "ppp-wait");
    f.dataset.since = String(a.since), f.dataset.grace = String(a.graceMs), f.setAttribute("role", "progressbar"), f.setAttribute("aria-label", "Your plays are arriving");
    const y = U("p", "", "ppp-wait-t"), p = U("div", "", "ppp-wait-track");
    return p.append(U("div", "", "ppp-wait-fill")), f.append(y, p), yg(f), f;
  };
  function yg(a) {
    const f = Number(a.dataset.since), y = Number(a.dataset.grace) || 6e4, p = Math.max(0, Date.now() - f), Y = a.querySelector(".ppp-wait-fill"), we = a.querySelector(".ppp-wait-t");
    if (p < y) {
      const Ue = Math.ceil((y - p) / 1e3);
      Y.style.width = Math.max(4, Math.min(95, p / y * 100)).toFixed(0) + "%", we.textContent = `Loading your plays · ${Ue}s`, a.classList.remove("is-long"), a.setAttribute("aria-valuenow", String(Math.round(p / y * 100)));
    } else
      Y.style.width = "", we.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", a.classList.add("is-long"), a.removeAttribute("aria-valuenow");
  }
  let mg = 0;
  setInterval(() => {
    const a = document.querySelectorAll(".ppp-wait");
    if (!a.length) {
      mg = 0;
      return;
    }
    a.forEach(yg), ++mg % 10 === 0 && $t(l.snapshot());
  }, 1e3);
  let xd = null;
  function Ix(a) {
    if (a.step === "loading" && xd !== null) return;
    const y = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(a.step) || !!a.busy || a.armed || !!O.pendingCode() && !["ready", "fund", "over"].includes(a.step);
    y !== xd && (xd = y, y ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function $t(a) {
    var _g, Og, Ug, Hg, Dg, Fg, jg, Rg, zg, Xg, qg, Gg, Vg, Yg, Kg, Wg, Jg;
    if (Ce.sync(), ve && ["ready", "fund", "over"].includes(a.step) && !a.busy) {
      const xe = ve;
      ve = null, a.root === xe.root && a.slot !== xe.slot && l.openAlbum(xe.slot);
    }
    const f = O.inProgress(a), y = ia(a), p = f && a.step === "fund" ? { ...a, depositPending: !0 } : y !== null ? { ...a, depositPending: !0, arrival: { since: y, graceMs: _u } } : a, Y = p.error === Ou;
    if (pe(), G(a), he(a), qt = yn(a), vo(a, p), Ix(p), ua(p), !f && O.inProgress(a)) return;
    if (ps(p), re == null || re.render(cw(p)), It(), Qe(p), Oe(p), We(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? E.on ? fB : "Checking your listening wallet…" : E.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      B(p, !1);
      return;
    }
    const [we, Ue] = lc(p), He = s(".ppp-state");
    He.textContent = we, He.className = "ppp-state" + (Ue ? " ppp-state--" + Ue : ""), He.hidden = !we;
    const ht = !!p.busy || p.armed, Zt = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (ht || !["intro", "loading"].includes(p.step));
    o.hidden = !Zt, o.classList.toggle("ppp-frame--rest", !ht && !ds);
    const Ct = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!Ct), Ct && Ct !== c && requestAnimationFrame(() => u(!1)), c = Ct;
    const vt = s(".ppp-frame-label");
    vt.hidden = !0;
    const Lt = lT(p) ?? Xo;
    Xo = Lt;
    const nt = "xtrata.radio.ppp.heard.v1", Vt = (() => {
      try {
        return localStorage.getItem(nt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Vt && p.entries.some((xe) => xe.kind === "play"))
      try {
        localStorage.setItem(nt, "1");
      } catch {
      }
    const bt = Vt || p.slot > 0 && ((((_g = p.likeFunds) == null ? void 0 : _g.balance) ?? 0n) > 0n || te.count() > 1), Ln = R(p), it = !Ln && dT({ ...p, heard: bt }, Lt);
    s(".ppp-badge").hidden = !it;
    const Yt = s(".ppp-steps"), Tn = s(".ppp-stage");
    Yt.hidden = Tn.hidden = !it, Lt && it && (Yt.replaceChildren(...Uh(p.solo).map((xe, Re) => {
      const At = U("li", "", Re < Lt.at ? "done" : Re === Lt.at ? Lt.blocked ? "now blocked" : "now" : "");
      return At.append(U("span", Re < Lt.at ? "✓" : String(Re + 1), "n"), xe), Re === Lt.at && At.setAttribute("aria-current", "step"), At;
    })), Tn.textContent = Lt.caption, Tn.className = "ppp-stage " + (Lt.at >= Uh(p.solo).length ? "ppp-ok" : Lt.blocked ? "ppp-bad" : "ppp-cyan"));
    const Vr = s(".ppp-facts"), Xn = [];
    p.main && ((Og = p.gate) != null && Og.here) && !p.solo && Xn.push(...nr("Your wallet", kt(p.main), "ppp-addr-short"));
    const Ko = () => {
      if (!p.listening) return;
      const xe = Fr("copy-listening", "Copy", () => p.listening || "", "tiny", () => $t(l.snapshot()));
      Xn.push(...nr(p.slot > 0 ? "Album wallet" : p.linked ? "My player (technical)" : "My player wallet", Ao(p.listening), "ppp-addr-short", xe));
    };
    if (p.linked || Ko(), p.listening && p.step !== "intro") {
      const xe = (() => {
        try {
          return N.chosenMain();
        } catch {
          return;
        }
      })();
      if (p.linked && xe && xe !== p.linked)
        Xn.push(...nr("Credited to", `${kt(xe)} · plays, likes and awards (your main name)`, "ppp-ok")), Xn.push(...nr("Returns go to", `${kt(p.linked)} · your linked wallet`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), Ko();
      else if (p.linked)
        Xn.push(...nr("Credited to", `${kt(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), Ko();
      else if (p.solo) {
        p.creditedTo && Xn.push(...nr("Credited to", `${kt(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const Re = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${kt(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Xn.push(...nr("Returns go to", p.gift ? Re : p.returnTo && !$o(p.returnTo) ? Re.replace(Ao(p.returnTo), p.returnTo) : Re, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Xn.push(...nr("Linked to", "not linked yet", "ppp-warn"));
    }
    if (p.linkedListening.length && ((Ug = p.gate) != null && Ug.here)) {
      const xe = p.linkedListening.map((Re) => Ao(Re) + (Re === p.listening ? " (this one)" : "")).join(", ");
      Xn.push(...nr(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", xe, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const xe = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Xn.push(...nr("Balance", `${Jr(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, xe));
    }
    const Wn = p.entries.find((xe) => xe.kind === "play");
    Wn && ro(), Wn && Xn.push(...nr("Last paid song", `${Go(Wn)} → ${kt(Wn.recipient)}`, hs[Wn.status] || "")), Vr.replaceChildren(...Xn), Vr.hidden = !Xn.length;
    const ct = [], tn = [], sn = [], qn = [], Cg = jn(BigInt(((Hg = p.gate) == null ? void 0 : Hg.limits.playFee) ?? "300")), Lg = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${Jr(Mu)} STX to the song holder, plus a ${Jr(Cg - Mu)} STX network fee.`, Tg = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (ct.push(U("p", "Pay artists as you listen.")), (Dg = p.gate) != null && Dg.radioUrl) {
          const Re = U("p");
          Re.append(Fn("Open the pay-per-play radio →", p.gate.radioUrl)), ct.push(Re);
        }
        tn.push(U("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const Re = [p.linked, ...p.others];
          ct.push(U("p", Re.length > 1 ? `This device has listening wallets for ${Gr(Re)}.` : `This device has a listening wallet for ${kt(p.linked)}.`)), tn.push(U("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Re.slice(0, 3).forEach((At, fn) => sn.push(xt(`Open ${kt(At)}`, () => pi(At), fn === 0 ? "primary" : "")));
        } else
          ct.push(U("p", "Connect your wallet to pay artists as you listen.")), tn.push(U("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ct.push(U("p", `This device's listening wallet belongs to ${kt(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), tn.push(U("p", `You are connected as ${kt(p.main)}. Switch to the linked wallet to continue listening.`)), tn.push(U("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), sn.push(xt("Switch wallet", ur, "primary"));
        break;
      case "not-invited":
        ct.push(U("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ct.push(U("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ct.push(U("p", "Every play counts for the song’s owner, on-chain.")), tn.push(U("p", Lg)), tn.push(U("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), tn.push(U("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (ct.push(U("p", `This device already has a listening wallet for ${Gr(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), tn.push(U("p", `Otherwise, set up a new listening wallet for ${kt(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && tn.push(U("p", `This is the listening wallet for ${kt(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && tn.push(U("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const xe = O.liveGift();
        sn.push(xt(xe ? "Claim my gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${kt(p.main)}` : "Start listening", () => void l.create(C.claiming() ? { another: !0 } : void 0), "primary")), !xe && !p.solo && p.main && p.others.length && sn.push(xt("Switch wallet", ur)), !xe && p.solo && sn.push(xt("I have a Stacks wallet", ur)), sn.push(xt("I already have a listening wallet", () => void l.unlock(!0))), xe && sn.push(xt("Not now", () => O.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (ct.push(U("p", "Locked.", "ppp-mute")), sn.push(xt("Unlock", () => void l.unlock(), "primary"))), p.standIn ? qn.push(xt("Use a different listening wallet", () => void Vo().then((Re) => {
          Re === "stacks" && ur();
        }), "quiet")) : qn.push(xt("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        ct.push(U("p", `Link to ${kt(p.main)} · free`)), tn.push(U("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), tn.push(U("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), sn.push(xt(p.serverLinked ? "Confirm my wallet" : "Link to my wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        ct.push(U("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && ct.push(Sd(p.arrival)) : aa(p) ? ct.push(U("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (Fg = p.gift) != null && Fg.player ? ct.push(U("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? ct.push(U("p", "No plays left · add plays to keep counting", "ppp-bad")) : ct.push(U("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / Cg)).toLocaleString()} plays`)), p.entries.length && tn.push(U("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && tn.push(U("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), f ? tn.push(U("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? tn.push(U("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (tn.push(U("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), tn.push(U("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && sn.push(Fr("copy-address", "Copy my address", () => p.listening || "", "primary", () => $t(l.snapshot())))) : tn.push(U("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const Re = U("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Re.append(Fn("View", Er(p.depositTxid))), ct.push(Re);
        } else p.allowance > 0n && !p.solo && !p.depositPending && sn.push(oo(p, `Deposit ${Jr(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (ct.push(U("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ct.push(U("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), sn.push(xt("Back up my player · 24 words", () => void l.backup(), "primary"))) : (ct.push(U("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ct.push(U("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (ct.push(U("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ct.push(ao(p))), (!p.solo || p.returnTo) && sn.push(xt("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), xt("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((jg = p.giftStop) == null ? void 0 : jg.reason) !== "off") {
          const Re = Math.min(p.session.playsLeft, p.playsLeft);
          ct.push(U("p", `${Re.toLocaleString()} plays left`, "ppp-ok")), tn.push(U("p", Lg + " The heart likes or unlikes from this wallet for 0.0003 STX.")), sn.push(xt("Switch off", () => void l.switchOff()));
        } else
          ct.push(U("p", "Switch on music support to listen.", "ppp-mute")), sn.push(xt("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && ct.push(U("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && ct.push(U("p", "Running low on plays", "ppp-warn")), p.aboveTarget && ct.push(U("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? ct.push(U("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && sn.push(oo(p, `Top up ${Jr(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const xe = p.step === "fund", Re = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      xe ? sn.unshift(xt("Add plays", () => v(), "primary")) : Re ? sn.push(xt("Add plays", () => v(), "primary")) : p.step === "ready" && qn.push(xt("Add plays", () => v(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && tn.push(U("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && tn.push(ao(p)), tn.push(rr()), p.slot === 0 && p.step === "ready" && p.entries.some((xe) => xe.kind === "play" && xe.status === "confirmed"))) {
      const xe = U("p", "New to Stacks? ", "ppp-mute");
      xe.append(Fn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ct.push(xe);
    }
    if (p.walletOutdated && tn.push(U("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (ct.push(U("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), sn.push(xt("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && qn.push(xt(p.linked ? "Return all to my wallet" : p.gift ? "Return what is left…" : `Return all to ${kt(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((Rg = p.gift) != null && Rg.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && qn.push(co(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && qn.push(xt(p.backedUp ? "Show my 24 backup words again" : "Back up my player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && qn.push(xt("Lock", () => void l.lock(), "quiet")), Zt && !ht && qn.push(xt(ds ? "Hide listening wallet box" : "Show listening wallet box", () => {
      ds = !ds, $t(l.snapshot());
    }, "quiet")), [...sn, ...qn].forEach((xe) => xe.disabled = Tg), Tg && (sn.length = 0), !Ln && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((zg = p.gift) != null && zg.player)) {
      const xe = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", Re = ct.at(0);
      p.step === "ready" && Re ? Re.append(U("span", ` · ${wn(p.balance)} STX`, xe)) : ct.push(U("p", `Balance ${wn(p.balance)} STX`, xe));
    }
    if (Ln) {
      for (const At of [...sn, ...qn]) {
        const fn = aB[At.textContent ?? ""];
        fn && (At.textContent = fn);
      }
      for (let At = ct.length - 1; At >= 0; At--) pw(ct[At].textContent) && tn.unshift(...ct.splice(At, 1));
      for (let At = sn.length - 1; At >= 0; At--) pw(sn[At].textContent) && qn.unshift(...sn.splice(At, 1));
      const xe = p.entries.some((At) => At.kind === "play"), Re = uB(p.step, { played: xe, arriving: p.depositPending });
      Re.length && ct.length && Re.shift(), ct.push(...Re.map((At) => U("p", At, "ppp-mute")));
    }
    if ((Xg = p.gift) != null && Xg.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const xe = U("p", "", "ppp-gift");
      xe.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && xe.append(" · ", p.gift.player.subtitle);
      const Re = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? U("span", " · plays on their way", "ppp-warn") : U("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Re && xe.append(Re);
      const At = (qg = ct.at(0)) == null ? void 0 : qg.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && At && /STX/.test(At.textContent ?? "") && At.remove(), ct.unshift(xe), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          ct.splice(1, 0, U("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), co(p, "primary"));
        else {
          const fn = U("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          fn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), fn.append(Fn("Xverse", "https://www.xverse.app/download"), " and ", Fn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ct.splice(1, 0, fn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const xe = p.returnPlan, Re = U("div", "", "ppp-pick");
      Re.append(U("p", xe.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const At = U("ul", "", "ppp-gift-list");
      xe.steps.forEach((fn, dc) => {
        const Ss = fn.kind === "gift" ? "the unused gift" : fn.kind === "deposit" ? "what was added to it" : "the rest", Ir = U("li");
        Ir.append(U("span", `${dc + 1}. ${Jr(BigInt(fn.send))} STX · ${Ss}`, "t"), U("span", fn.to ? ` → ${kt(fn.to)}` : " → choose an address below", fn.to ? "ppp-mute" : "ppp-warn")), At.append(Ir);
      }), Re.append(At), xe.kept && Re.append(U("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), xe.steps.some((fn) => !fn.to) && Re.append(ao(p)), Re.append(xt(xe.steps.length > 1 ? `Confirm part 1 of ${xe.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), ct.push(Re);
    }
    const ms = Cx(p), Wo = H ? ms : null, da = dt(p, !!Wo), _x = da === "gift" || da === "arriving" || da === "new", Ad = Wo ? null : C.lines(a), Ed = Ad && !C.claiming() ? Ad : [...Ad ?? [], ...O.banner(a, { bare: !!Wo || da === "gift" || da === "arriving" })], nl = qo && (O.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? fi(qo, O.pendingCode()) : [];
    Wo || (ct.unshift(...Ed), ct.push(...$x(p)), ct.unshift(...nl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && ct.unshift(U("p", `This is ${kt(p.creditedTo)}'s listening wallet. Plays and likes count for ${kt(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...ct);
    const $d = document.querySelector(".ppp-switch");
    if ($d) {
      const xe = te.latest(), Re = p.slot > 0, At = ["fund", "ready", "over"].includes(p.step) && (Re || !!xe);
      if ($d.hidden = !At, At) {
        const fn = (Ir, ol, sl, Nd) => {
          const ga = xt("", Nd, "ppp-tab");
          return ga.setAttribute("aria-pressed", String(sl)), ga.append(U("span", Ir, "tt"), U("span", ol === void 0 ? "…" : `${qr(ol).toLocaleString()} plays`, "ts")), ga.disabled = !!p.busy, ga;
        }, dc = Re ? ((Vg = (Gg = p.gift) == null ? void 0 : Gg.player) == null ? void 0 : Vg.title) ?? "Album" : xe.title, Ss = xt("View all albums" + (te.count() > 1 ? ` (${te.count()})` : ""), () => {
          if (tl()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Ir = document.querySelector(".ppp-shelf");
          Ir && (Ir.hidden = !1, Ir.open = !Ir.open, Ss.setAttribute("aria-expanded", String(Ir.open)), Ir.open && requestAnimationFrame(() => Ir.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Ss.setAttribute("aria-expanded", String(!!((Yg = document.querySelector(".ppp-shelf")) != null && Yg.open))), $d.replaceChildren(
          fn("🎧 My player", Re ? (Kg = p.likeFunds) == null ? void 0 : Kg.balance : p.balance, !Re, () => {
            Re && l.openAlbum(0);
          }),
          fn("💿 " + dc, Re ? p.balance : void 0, Re, () => {
            !Re && xe && l.openAlbum(xe.slot);
          }),
          Ss
        );
      }
    }
    const ws = te.render(p), fa = document.querySelector(".ppp-shelf"), ha = tl() ? document.getElementById("shelfBox") : null;
    if (ha)
      te.count() > 6 ? ha.dataset.many = "1" : delete ha.dataset.many, ws ? ha.firstChild !== ws && ha.replaceChildren(ws) : ha.replaceChildren(), fa && (fa.hidden = !0), F(!!ws);
    else if (fa) {
      fa.hidden = !ws;
      const xe = fa.querySelector("summary");
      xe && (xe.textContent = te.count() > 0 ? `♪ My albums (${te.count()})` : "♪ My albums");
      const Re = fa.querySelector(".ppp-shelf-body");
      ws && Re && !Re.contains(ws) && Re.replaceChildren(ws);
    }
    const uc = O.renderFold(a);
    if (s(".ppp-gifts").hidden = !uc, uc && !s(".ppp-gift-body").contains(uc) && s(".ppp-gift-body").replaceChildren(uc), uc && di) {
      di = !1;
      const xe = s(".ppp-gifts");
      xe.open = !0, requestAnimationFrame(() => xe.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const bs = document.querySelector("#ppp .ppp-featured"), rl = tl() ? document.getElementById("rackBox") : null, mi = p.step === "ready" ? Ie.render() : null;
    rl ? (mi ? rl.firstChild !== mi && rl.replaceChildren(mi) : rl.replaceChildren(), bs && (bs.hidden = !0, bs.firstChild && bs.replaceChildren())) : bs && (bs.hidden = !mi, mi && bs.firstChild !== mi && bs.replaceChildren(mi));
    const Id = document.querySelector("#ppp .ppp-release-in-slot");
    if (Id) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : Ce.banner();
      Id.hidden = !xe.length, Id.replaceChildren(...xe);
    }
    const pa = document.querySelector("#ppp .ppp-release");
    if (pa) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) || re ? null : Ce.fold();
      if (pa.hidden = !xe, xe) {
        const Re = document.activeElement instanceof HTMLElement && pa.contains(document.activeElement) ? document.activeElement : null, At = ((Wg = pa.querySelector(".ppp-release-songs")) == null ? void 0 : Wg.scrollTop) ?? 0;
        (Jg = pa.querySelector(".ppp-release-body")) == null || Jg.replaceChildren(...xe);
        const fn = pa.querySelector(".ppp-release-songs");
        fn && At && (fn.scrollTop = At), Re && Re.isConnected && document.activeElement !== Re && Re.focus({ preventScroll: !0 });
      }
    }
    Bx(p);
    const Cd = document.querySelector("#ppp .ppp-yours");
    if (Cd) {
      const xe = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      Cd.hidden = !xe;
      const Re = Cd.querySelector(".ppp-yours-body");
      if (xe && Re && Re.getAttribute("data-for") !== p.listening) {
        Re.setAttribute("data-for", p.listening);
        const At = (Nd, ...ga) => {
          const Zg = U("details", "", "ppp-yours-item");
          return Zg.append(U("summary", Nd), ...ga), Zg;
        }, fn = U("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        fn.append(U("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const dc = U("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Ss = U("p");
        Ss.append(Fn("Find a name at BNS One →", "https://bns.one"));
        const Ir = U("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), ol = U("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), sl = U("p");
        sl.append(Fn("See the giveaway →", "https://xtrata.xyz/giveaway")), Re.replaceChildren(
          At("Give your player a name", fn, dc, U("p", p.listening, "ppp-addr-full"), Fr("copy-yours-address", "Copy my player’s code", () => l.snapshot().listening || "", "tiny", () => $t(l.snapshot())), Ss),
          At("Link it to a wallet you already have", Ir),
          At("Bring a friend in", ol, sl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...tn), s(".ppp-actions").replaceChildren(...sn), s(".ppp-actions2").replaceChildren(...qn);
    const Ld = p.busy || p.message || "", Ng = s(".ppp-msg"), Td = Ld && ct.some((xe) => (xe.textContent ?? "").startsWith(Ld.replace(/[.✓\s]+$/, ""))) ? "" : Ld, Mg = !Td && !p.error ? p.notice : Y && !Td ? p.error : "";
    Ng.textContent = Td || Mg, Ng.classList.toggle("is-warn", !!Mg), s(".ppp-err").textContent = Y ? "" : p.error;
    const Ox = p.entries.filter((xe) => xe.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...Ox.slice(0, 5).map((xe) => {
      const Re = U("li"), At = xe.status === "confirmed" ? "ok" : xe.status === "failed" ? "bad" : "warn";
      return Re.append(U("span", "", "d " + At), U("span", Go(xe), "t"), U("span", Rn(xe.created), "ppp-mute")), xe.txid && Re.append(Fn("tx", Er(xe.txid))), Re;
    })), Mx(p), s(".ppp-wallets").hidden = !(Vr.childElementCount || qn.length), kn(p), zn(p), wt(p), s(".ppp-more").hidden = !tn.length;
    const Bg = s(".ppp-history");
    Bg.hidden = !p.entries.length, p.entries.length && ro(), Bg.replaceChildren(U("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((xe) => {
      const Re = U("div", "", "ppp-row"), At = xe.kind === "play" ? [U("span", Go(xe), "ppp-song"), U("span", ` · ${Jr(BigInt(xe.amount))} STX to ${kt(xe.recipient)}`, "ppp-mute")] : xe.kind === "like" ? [U("span", `${xe.liked ? "♥ Liked" : "Unliked"} ${Go(xe)}`, "ppp-song"), U("span", ` · for ${p.linked ? kt(p.linked) : "this listening wallet"}`, "ppp-mute")] : [U("span", `Returned ${Jr(BigInt(xe.amount))} STX`, "ppp-song"), U("span", ` to ${kt(xe.recipient)}`, "ppp-mute")];
      return Re.append(
        U("span", cc[xe.status] || xe.status, "ppp-status " + (hs[xe.status] || "")),
        ...At,
        U("span", ` · ${new Date(xe.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), xe.txid && Re.append(Fn("tx ↗", Er(xe.txid))), Re;
    })), ge == null || ge.render(Wo ? kd(p, Wo, [...nl, ...Ed]) : null), B(p, !!Wo, _x ? [...nl, ...Ed] : nl, da), Nx(p, !!Wo || !!(Ye != null && Ye.showing())), Px(p, Wo), Z.isOpen() && Z.refresh(), kg();
    const Pg = (ms == null ? void 0 : ms.mode) === "open" ? null : se(p);
    V == null || V.render((ms == null ? void 0 : ms.mode) === "open" ? kd(p, ms, []) : Pg ? { ...kd(p, { mode: "open", player: Pg }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function tl() {
    const a = document.documentElement;
    return a.hasAttribute("data-skin") && !a.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function Cx(a) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(a.step)) return null;
    if (a.slot > 0 && ((p = a.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(a.step))
      return a.root && le({ root: a.root, slot: a.slot, player: a.gift.player }), { mode: "open", player: a.gift.player };
    const f = O.incomingAlbum();
    if (f) return { mode: "arrive", player: f.player, from: f.from, offered: f.plays };
    const y = de();
    return y && (a.step === "locked" || ve && a.step === "loading") ? { mode: "locked", player: y.player } : null;
  }
  const Lx = (a, f, y, p, Y) => `/awards/${a.id}#${new URLSearchParams({ n: String(f), a: y, ...Y ? { b: Y } : {}, p: String(p), s: ww(pm, f, y) })}`;
  function Tx(a) {
    const f = a.award;
    return !f || !["ready", "fund", "over", "link"].includes(a.step) ? null : f.claimTx ? Me ? "making" : null : f.state === "claimed" ? Me && f.inscription !== void 0 ? "yours" : null : f.state !== "ready" || Ze || a.step === "link" && Be !== "have" ? null : Be === "making" || Be === "yours" ? "ready" : Be;
  }
  function Nx(a, f) {
    if (!P) return;
    const y = a.award, p = y != null && y.cls && Ul(y.cls) ? Ni(y.cls) : null, Y = a.slot === 0 ? a.listening : a.root, we = f || !y || !p || !Y || y.number === void 0 ? null : Tx(a);
    if (!we || !y || !p || !Y) {
      P.render(null, f);
      return;
    }
    we === "have" && a.linked && !Xt && (Xt = !0, l.awardRefresh());
    const Ue = typeof y.name == "string" && y.name ? y.name : null, He = [];
    a.error && He.push(U("p", a.error, "ppp-warn"));
    const ht = (Zt) => {
      Be = Zt, Zt === "name" && (Me = !0), $t(l.snapshot());
    };
    P.render({
      screen: we,
      tier: p,
      number: y.number,
      need: y.need ?? 0,
      player: Y,
      name: y.name,
      inscription: y.inscription,
      art: we === "yours" && y.inscription !== void 0 ? `/i/${y.inscription}` : Lx(p, y.number, Y, y.need ?? 0, Ue),
      claimLink: y.claimTx ? Er(y.claimTx) : void 0,
      status: He,
      asking: !!a.busy || a.armed,
      busy: !!a.busy,
      main: a.main ? kt(a.main) : null,
      canLink: a.step === "link",
      linked: !!a.linked,
      copyAddress: () => Fr("award-player-address", "Copy my player’s address", () => Y, "tiny", () => $t(l.snapshot())),
      go: ht,
      claim: (Zt) => {
        Me = !0, l.claimAward(Zt);
      },
      refresh: () => void l.awardRefresh(),
      connect: () => {
        var Zt;
        return (Zt = document.getElementById("radio-wallet-connect")) == null ? void 0 : Zt.click();
      },
      link: () => void l.link(),
      later: () => {
        Ze = !0;
        try {
          localStorage.setItem(ce, String(Date.now()));
        } catch {
        }
        $t(l.snapshot());
      },
      done: () => {
        Me = !1, Be = "ready", $t(l.snapshot());
      }
    }, f);
  }
  function Mx(a) {
    const f = document.querySelector("#ppp .ppp-paid");
    if (!f) return;
    const y = document.documentElement, p = a.entries.filter((He) => He.kind === "play" && !["failed", "cancelled"].includes(He.status)), Y = y.hasAttribute("data-skin") && !y.hasAttribute("data-view") && p.length > 0;
    if ($r = Y, f.hidden = !Y, !Y) {
      f.replaceChildren();
      return;
    }
    ro();
    const we = U("ol");
    for (const He of p.slice(0, us ? ca : ui)) {
      const { title: ht, artist: Zt } = lr(He.song, He), Ct = ht || `Song #${He.song}`, vt = U("li", "", "ppp-paid__row"), Lt = U("span", "", "ppp-paid__art"), nt = go(String(He.song));
      if (nt) {
        const bt = document.createElement("img");
        bt.src = nt, bt.alt = "", bt.decoding = "async", Lt.append(bt);
      } else
        Lt.textContent = "♪", Lt.setAttribute("aria-hidden", "true");
      const Vt = U("span", "", "ppp-paid__t");
      if (Vt.append(U("b", Ct), U("span", [Zt, Eo(He.created)].filter(Boolean).join(" · "))), vt.append(Lt, Vt), He.status === "confirmed" && He.txid) {
        const bt = Fn("Receipt", Er(He.txid));
        bt.className = "ppp-paid__r", bt.setAttribute("aria-label", `Receipt for ${Ct}`), vt.append(bt);
      } else vt.append(U("span", He.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      we.append(vt);
    }
    const Ue = [U("h4", "Who you have paid"), we];
    if (p.length > ui) {
      const He = xt(us ? "Show fewer" : `Show more (${Math.min(p.length, ca) - ui})`, () => {
        us = !us, $t(l.snapshot());
      }, "ppp-paid__more");
      Ue.push(He);
    }
    Ue.push(U("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), f.replaceChildren(...Ue);
  }
  let wg = !1;
  function Bx(a) {
    var Lt;
    const f = document.querySelector("#ppp .ppp-award");
    if (!f) return;
    const y = a.award, p = a.slot === 0 ? a.listening : a.root, Y = y != null && y.cls && Ul(y.cls) ? Ni(y.cls) : null, we = !!y && !!Y && !!p && ["ready", "fund", "over"].includes(a.step) && !(y.state === "unavailable" && y.number === void 0);
    if (f.hidden = !we, !we || !y || !Y || !p) {
      f.replaceChildren();
      return;
    }
    const Ue = JSON.stringify([y, p, !!a.busy]);
    if (f.getAttribute("data-sig") === Ue) return;
    f.setAttribute("data-sig", Ue);
    const He = (nt) => {
      const Vt = U("p", "", "ppp-award__h");
      return Vt.append(U("b", `${Y.mark} Music Hero award`), U("span", nt)), Vt;
    }, ht = `No. ${String(y.number ?? 0).padStart(4, "0")}`, Zt = (nt) => {
      const Vt = U("div", "", "ppp-award__art"), bt = document.createElement("iframe");
      return bt.src = nt, bt.title = `${Y.name} record`, bt.setAttribute("sandbox", "allow-scripts"), bt.setAttribute("loading", "lazy"), Vt.append(bt), Vt;
    }, Ct = [];
    let vt = null;
    if (y.state === "claimed") {
      vt = U("details", "", "ppp-award__fold"), vt.open = wg, vt.ontoggle = () => {
        wg = vt.open;
      };
      const nt = U("summary");
      if (nt.append(He(`${Y.name} record · ${ht}`)), vt.append(nt), y.inscription !== void 0 && Ct.push(Zt(`/i/${y.inscription}`)), Ct.push(U("p", y.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : y.holds === null || y.holds === void 0 ? `Yours: Xtrata inscription #${y.inscription}.` : `Yours for good: Xtrata inscription #${y.inscription}. It gives your player its ${Y.name} colours.`, y.holds === !1 ? "ppp-mute" : "ppp-ok")), y.inscription !== void 0) {
        const Vt = U("p");
        Vt.append(Fn("Open it full screen ↗", `/i/${y.inscription}`)), Ct.push(Vt);
      }
      if (y.sendTx) {
        const Vt = U("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Vt.append(Fn("View", Er(y.sendTx))), Ct.push(Vt);
      } else if (y.holds === !0 && y.inscription !== void 0) {
        const Vt = U("details", "", "ppp-award__send"), bt = document.createElement("input");
        bt.type = "text", bt.placeholder = "SP… address to send it to", bt.autocomplete = "off", bt.spellcheck = !1, bt.setAttribute("aria-label", "Address to send your record to");
        const Ln = xt("Send my record…", () => void l.sendAward(bt.value), "");
        Ln.disabled = !!a.busy, Vt.append(
          U("summary", "Send this record to someone"),
          U("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          bt,
          Ln
        ), Ct.push(Vt);
      }
    } else if (y.claimTx) {
      Ct.push(He(`${Y.name} record · ${ht}`));
      const nt = U("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      nt.append(Fn("View", Er(y.claimTx))), Ct.push(nt);
    } else if (y.state === "ready") {
      Ct.push(He(`${Y.name} record · ${ht}`));
      const nt = typeof y.name == "string" && y.name ? y.name : null, Vt = new URLSearchParams({ n: String(y.number), a: p, ...nt ? { b: nt } : {}, p: String(y.need), s: ww(pm, y.number, p) });
      Ct.push(Zt(`/awards/${Y.id}#${Vt}`)), Ct.push(U("p", `Your ${Y.name} record is ready. You have paid artists for ${(Lt = y.need) == null ? void 0 : Lt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const bt = U("div", "", "ppp-award__row");
      nt ? (Ct.push(U("p", `Its plaque will carry ${nt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), bt.append(xt("Claim my record", () => {
        Me = !0, l.claimAward("auto");
      }, "primary"), xt("Use my address only", () => {
        Me = !0, l.claimAward("none");
      }, "quiet"))) : y.name === null ? (Ct.push(U("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), bt.append(xt("Claim my record", () => {
        Me = !0, l.claimAward("none");
      }, "primary"), xt("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (Ct.push(U("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), bt.append(xt("Check for a name again", () => void l.awardRefresh(), "primary"), xt("Claim with my address only", () => void l.claimAward("none"), "quiet"))), bt.querySelectorAll("button").forEach((Ln) => {
        Ln.disabled = !!a.busy;
      }), Ct.push(bt, U("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (y.state === "earning" && y.have !== void 0 && y.need) {
      Ct.push(He(`${y.have.toLocaleString()} of ${y.need.toLocaleString()} paid plays`));
      const nt = U("div", "", "ppp-award__bar"), Vt = document.createElement("i");
      Vt.style.width = `${Math.min(100, Math.round(y.have / y.need * 100))}%`, nt.append(Vt);
      const bt = y.need - y.have;
      Ct.push(nt, U("p", `${bt.toLocaleString()} more ${bt === 1 ? "play" : "plays"} and your ${Y.name} record is yours to claim.`, "ppp-mute"));
    } else
      Ct.push(He(`${Y.name} record · ${ht}`)), Ct.push(U("p", y.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : y.state === "class-full" || y.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    vt ? (vt.append(...Ct), f.replaceChildren(vt)) : f.replaceChildren(...Ct);
  }
  function Px(a, f) {
    var He;
    const y = document.querySelector(".ppp-skin");
    if (!y) return;
    if (!f && (P != null && P.showing()) && ((He = a.award) != null && He.cls) && Ul(a.award.cls) && (a.busy || a.armed)) {
      const ht = Ni(a.award.cls), Zt = U("span", "", "ppp-skin__t");
      Zt.append(U("b", `${ht.name} record · No. ${String(a.award.number ?? 0).padStart(4, "0")}`), U("span", "Xtrata Music Hero")), y.hidden = !1, y.replaceChildren(U("span", ht.mark, "ppp-skin__art ppp-skin__art--none"), Zt);
      return;
    }
    const p = !!f && (!!a.busy || a.armed);
    if (y.hidden = !p, !p || !f) {
      y.replaceChildren();
      return;
    }
    const Y = $a(f.player.cover), we = Y ? U("img", "", "ppp-skin__art") : U("span", "♪", "ppp-skin__art ppp-skin__art--none");
    Y && (we.src = Y, we.alt = "");
    const Ue = U("span", "", "ppp-skin__t");
    Ue.append(U("b", f.player.title), U("span", f.mode === "arrive" && f.from ? `A gift from ${f.from}` : f.player.subtitle || "Your album")), y.replaceChildren(we, Ue);
  }
  function kd(a, f, y) {
    var ht, Zt, Ct, vt, Lt;
    const p = !!a.busy || a.armed, Y = [...y];
    a.depositPending && a.arrival && Y.push(Sd(a.arrival)), a.error ? Y.push(U("p", a.error, a.error === Ou ? "ppp-warn" : "ppp-bad")) : a.message && !p ? Y.push(U("p", a.message, "ppp-cyan")) : a.notice && Y.push(U("p", a.notice, "ppp-warn")), f.mode === "open" && Dt && ((ht = a.likeFunds) != null && ht.album) && a.likeFunds.low && !a.likeFunds.pending && Y.push(U("p", "Likes are paused: My player needs a few plays to sign them.", "ppp-warn"));
    let we = "Kept on this device with Face ID or your passkey. No app or account needed.", Ue = null, He = null;
    if (f.mode === "locked")
      Ue = { label: "Continue listening", run: () => {
        ve = de(), l.unlock();
      } }, He = { label: "Use a different passkey", run: () => {
        ve = null, l.unlock(!0);
      } };
    else if (f.mode === "arrive")
      if (a.step === "intro" && Kl(ut) && ut.album === f.player.id) {
        const nt = window.XtrataRadio, Vt = Tr(f.player)[0], bt = ut.phase === "playing";
        Ue = { label: bt && !!((Ct = (Zt = nt == null ? void 0 : nt.getState) == null ? void 0 : Zt.call(nt)) != null && Ct.playing) ? "Pause" : bt ? "Carry on" : "Play the first song", run: () => {
          var it, Yt;
          bt ? (it = nt == null ? void 0 : nt.playPause) == null || it.call(nt) : Vt && ((Yt = nt == null ? void 0 : nt.playToken) == null || Yt.call(nt, Vt.id));
        } }, He = { label: "Make my player and hear it all", run: () => void l.create() }, we = "The first song is free. Nothing to set up yet.";
      } else if (a.step === "intro") {
        const nt = ut.phase === "done" && ut.album === f.player.id;
        nt && !Y.length && Y.push(U("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Ue = { label: nt ? "Keep listening" : "Open album", run: () => void l.create() }, He = { label: "I've used Xtrata Music here before", run: () => void l.unlock(!0) };
      } else a.step === "locked" ? (Ue = { label: "Open album", run: () => void l.unlock() }, He = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : a.step === "unsupported" ? Y.push(U("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : Y.length || Y.push(U("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: f.mode,
      player: f.player,
      from: f.from,
      offered: f.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: f.mode === "arrive" && a.step === "intro" ? 1 : void 0,
      plays: f.mode === "open" ? a.balance === void 0 ? null : a.giftPlays : void 0,
      playsComing: a.depositPending,
      status: Y,
      primary: Ue,
      secondary: He,
      hint: Ue ? we : void 0,
      asking: p,
      busy: !!a.busy,
      myPlays: gs(a),
      topUps: iu,
      canMake: !!((Lt = (vt = a.gate) == null ? void 0 : vt.gifts) != null && Lt.admin)
    };
  }
  const lo = document.getElementById("findBox"), bg = document.getElementById("findBody"), ys = lo && bg ? LB(bg, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((a) => a.ok ? a.json() : Promise.reject(new Error("catalogue unavailable"))).then((a) => AB(a == null ? void 0 : a.tracks, (f, y) => ({ title: Om(f, Br(y.title) ? "" : y.title), artist: Pm(f, y.artist || "") }))),
    play: (a) => {
      var f, y;
      (y = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || y.call(f, a);
    },
    // Latest releases: the radio's "Newest first" (src/home/radio.js playLatest), or just the song on an older radio.
    playLatest: (a) => {
      var y;
      const f = window.XtrataRadio;
      f != null && f.playLatest ? f.playLatest(a) : a != null && ((y = f == null ? void 0 : f.playToken) == null || y.call(f, a));
    },
    current: () => {
      var f, y, p, Y;
      const a = Number((Y = (p = (y = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : y.call(f)) == null ? void 0 : p.nowPlaying) == null ? void 0 : Y.tokenId);
      return Number.isSafeInteger(a) ? a : null;
    },
    locked: () => {
      var a;
      return !!((a = l.snapshot().albumLock) != null && a.locked);
    },
    explicit: (a) => {
      var f, y;
      return !!((y = (f = window.XtrataRadio) == null ? void 0 : f.isExplicit) != null && y.call(f, a));
    },
    liked: (a) => xg().has(a),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => T(0)
  }) : null;
  lo == null || lo.addEventListener("toggle", () => {
    lo.open && (ys == null || ys.load());
  }), lo != null && lo.open && (ys == null || ys.load());
  let Sg = "";
  const xg = () => {
    var f, y, p;
    const a = (p = (y = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : y.call(f)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(a) ? a.map((Y) => Number(Y == null ? void 0 : Y.tokenId)).filter(Number.isSafeInteger) : []);
  }, kg = () => {
    var f, y, p, Y, we;
    if (!ys || !(lo != null && lo.open)) return;
    const a = `${!!((f = l.snapshot().albumLock) != null && f.locked)}|${((we = (Y = (p = (y = window.XtrataRadio) == null ? void 0 : y.getState) == null ? void 0 : p.call(y)) == null ? void 0 : Y.nowPlaying) == null ? void 0 : we.tokenId) ?? ""}|${[...xg()].sort((Ue, He) => Ue - He).join(",")}`;
    a !== Sg && (Sg = a, ys.refresh());
  }, vd = /* @__PURE__ */ new Map();
  let vg = !1, Ag = "";
  const Eg = () => {
    const a = window.XtrataRadio;
    return a != null && a.subscribe ? (a.subscribe((f) => {
      const y = f == null ? void 0 : f.nowPlaying;
      y && Number.isSafeInteger(Number(y.tokenId)) && vd.set(Number(y.tokenId), { title: y.title || void 0, artist: y.artist || void 0 });
      const p = `${(y == null ? void 0 : y.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
      if (p !== Ag && (Ag = p, Ie.render(), It()), kg(), X) {
        const Y = `${(y == null ? void 0 : y.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
        Y !== be && (be = Y, $t(l.snapshot()));
      }
      if (Kl(ut)) {
        const Y = !!(f != null && f.playing);
        un({ kind: "now", track: y && y.tokenId != null ? String(y.tokenId) : null, playing: Y, at: Date.now() }), Y !== vg && (vg = Y, $t(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!Eg()) {
    const a = setInterval(() => {
      Eg() && clearInterval(a);
    }, 500);
    setTimeout(() => clearInterval(a), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (a) => {
    const f = a.detail;
    if (Kl(ut) && un({ kind: "listened", at: Date.now() }), f && Number.isSafeInteger(f.song) && typeof f.id == "string" && /^[0-9a-f]{32}$/.test(f.id)) {
      ro();
      const y = lr(f.song, vd.get(f.song));
      l.onListened({ song: f.song, id: f.id, title: y.title || void 0, artist: y.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const jB = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", RB = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, zB = () => RB() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, XB = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, qB = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', Ex = class {
  constructor(e) {
    T8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && WE(e), this.callback(nd(e));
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
    var r, s, o, i, c, u, d, h, l, m;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (u = (c = e.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(e)) !== null && u !== void 0 ? u : e.webUrl : n === "Android" ? (h = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && h !== void 0 ? h : e.webUrl : (m = (l = this.getBrowserUrl(e)) !== null && l !== void 0 ? l : e.webUrl) !== null && m !== void 0 ? m : this.getMobileUrl(e);
  }
  render() {
    const e = zB(), t = XB(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return Nt("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, Nt("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), Nt("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, Nt("div", { class: "flex flex-col space-y-[10px]" }, Nt("div", { class: "flex items-center" }, Nt("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), Nt("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, Nt("span", { class: "sr-only" }, "Close popup"), Nt("img", { src: jB }))), r ? Nt("p", null, "Select the wallet you want to connect to.") : Nt("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && Nt("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && Nt("div", { class: "mt-6" }, Nt("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), Nt("ul", { class: "space-y-3" }, this.installedProviders.map((o) => Nt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Nt("div", { class: "aspect-square basis-9 overflow-hidden" }, Nt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Nt("div", { class: "flex-1" }, Nt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Nt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), Nt("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && Nt("div", { class: "mt-6" }, r ? Nt("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : Nt("div", { class: "mb-5 flex justify-between" }, Nt("p", { class: "text-sm font-medium" }, "Recommended wallets"), Nt("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, Nt("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, Nt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), Nt("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), Nt("p", null, "What is a wallet? ", Nt("span", { class: "align-text-bottom text-[9px]" }, "↗")))), Nt("ul", { class: "space-y-3" }, n.map((o) => Nt("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, Nt("div", { class: "aspect-square basis-9 overflow-hidden" }, Nt("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), Nt("div", { class: "flex-1" }, Nt("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && Nt("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && Nt("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return d8(this);
  }
};
Ex.style = qB;
const GB = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: Ex
}, Symbol.toStringTag, { value: "Module" }));

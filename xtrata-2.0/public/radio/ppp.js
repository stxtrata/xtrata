var Z2 = Object.defineProperty;
var Q2 = (e, t, n) => t in e ? Z2(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ii = (e, t, n) => Q2(e, typeof t != "symbol" ? t + "" : t, n);
var Tr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ww(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function bw(e) {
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
      typeof Tr < "u" && Tr || {}, r = {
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
      function g(w) {
        return new Promise(function(E, R) {
          w.onload = function() {
            E(w.result);
          }, w.onerror = function() {
            R(w.error);
          };
        });
      }
      function b(w) {
        var E = new FileReader(), R = g(E);
        return E.readAsArrayBuffer(w), R;
      }
      function v(w) {
        var E = new FileReader(), R = g(E), U = /charset=([A-Za-z0-9_-]+)/.exec(w.type), W = U ? U[1] : "utf-8";
        return E.readAsText(w, W), R;
      }
      function x(w) {
        for (var E = new Uint8Array(w), R = new Array(E.length), U = 0; U < E.length; U++)
          R[U] = String.fromCharCode(E[U]);
        return R.join("");
      }
      function L(w) {
        if (w.slice)
          return w.slice(0);
        var E = new Uint8Array(w.byteLength);
        return E.set(new Uint8Array(w)), E.buffer;
      }
      function j() {
        return this.bodyUsed = !1, this._initBody = function(w) {
          this.bodyUsed = this.bodyUsed, this._bodyInit = w, w ? typeof w == "string" ? this._bodyText = w : r.blob && Blob.prototype.isPrototypeOf(w) ? this._bodyBlob = w : r.formData && FormData.prototype.isPrototypeOf(w) ? this._bodyFormData = w : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) ? this._bodyText = w.toString() : r.arrayBuffer && r.blob && s(w) ? (this._bodyArrayBuffer = L(w.buffer), this._bodyInit = new Blob([this._bodyArrayBuffer])) : r.arrayBuffer && (ArrayBuffer.prototype.isPrototypeOf(w) || i(w)) ? this._bodyArrayBuffer = L(w) : this._bodyText = w = Object.prototype.toString.call(w) : (this._noBody = !0, this._bodyText = ""), this.headers.get("content-type") || (typeof w == "string" ? this.headers.set("content-type", "text/plain;charset=UTF-8") : this._bodyBlob && this._bodyBlob.type ? this.headers.set("content-type", this._bodyBlob.type) : r.searchParams && URLSearchParams.prototype.isPrototypeOf(w) && this.headers.set("content-type", "application/x-www-form-urlencoded;charset=UTF-8"));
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
              return this.blob().then(b);
            throw new Error("could not read as ArrayBuffer");
          }
        }, this.text = function() {
          var w = l(this);
          if (w)
            return w;
          if (this._bodyBlob)
            return v(this._bodyBlob);
          if (this._bodyArrayBuffer)
            return Promise.resolve(x(this._bodyArrayBuffer));
          if (this._bodyFormData)
            throw new Error("could not read FormData body as text");
          return Promise.resolve(this._bodyText);
        }, r.formData && (this.formData = function() {
          return this.text().then(O);
        }), this.json = function() {
          return this.text().then(JSON.parse);
        }, this;
      }
      var H = ["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"];
      function $(w) {
        var E = w.toUpperCase();
        return H.indexOf(E) > -1 ? E : w;
      }
      function V(w, E) {
        if (!(this instanceof V))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        E = E || {};
        var R = E.body;
        if (w instanceof V) {
          if (w.bodyUsed)
            throw new TypeError("Already read");
          this.url = w.url, this.credentials = w.credentials, E.headers || (this.headers = new h(w.headers)), this.method = w.method, this.mode = w.mode, this.signal = w.signal, !R && w._bodyInit != null && (R = w._bodyInit, w.bodyUsed = !0);
        } else
          this.url = String(w);
        if (this.credentials = E.credentials || this.credentials || "same-origin", (E.headers || !this.headers) && (this.headers = new h(E.headers)), this.method = $(E.method || this.method || "GET"), this.mode = E.mode || this.mode || null, this.signal = E.signal || this.signal || function() {
          if ("AbortController" in n) {
            var Q = new AbortController();
            return Q.signal;
          }
        }(), this.referrer = null, (this.method === "GET" || this.method === "HEAD") && R)
          throw new TypeError("Body not allowed for GET or HEAD requests");
        if (this._initBody(R), (this.method === "GET" || this.method === "HEAD") && (E.cache === "no-store" || E.cache === "no-cache")) {
          var U = /([?&])_=[^&]*/;
          if (U.test(this.url))
            this.url = this.url.replace(U, "$1_=" + (/* @__PURE__ */ new Date()).getTime());
          else {
            var W = /\?/;
            this.url += (W.test(this.url) ? "&" : "?") + "_=" + (/* @__PURE__ */ new Date()).getTime();
          }
        }
      }
      V.prototype.clone = function() {
        return new V(this, { body: this._bodyInit });
      };
      function O(w) {
        var E = new FormData();
        return w.trim().split("&").forEach(function(R) {
          if (R) {
            var U = R.split("="), W = U.shift().replace(/\+/g, " "), Q = U.join("=").replace(/\+/g, " ");
            E.append(decodeURIComponent(W), decodeURIComponent(Q));
          }
        }), E;
      }
      function D(w) {
        var E = new h(), R = w.replace(/\r?\n[\t ]+/g, " ");
        return R.split("\r").map(function(U) {
          return U.indexOf(`
`) === 0 ? U.substr(1, U.length) : U;
        }).forEach(function(U) {
          var W = U.split(":"), Q = W.shift().trim();
          if (Q) {
            var ge = W.join(":").trim();
            try {
              E.append(Q, ge);
            } catch (Le) {
              console.warn("Response " + Le.message);
            }
          }
        }), E;
      }
      j.call(V.prototype);
      function ue(w, E) {
        if (!(this instanceof ue))
          throw new TypeError('Please use the "new" operator, this DOM object constructor cannot be called as a function.');
        if (E || (E = {}), this.type = "default", this.status = E.status === void 0 ? 200 : E.status, this.status < 200 || this.status > 599)
          throw new RangeError("Failed to construct 'Response': The status provided (0) is outside the range [200, 599].");
        this.ok = this.status >= 200 && this.status < 300, this.statusText = E.statusText === void 0 ? "" : "" + E.statusText, this.headers = new h(E.headers), this.url = E.url || "", this._initBody(w);
      }
      j.call(ue.prototype), ue.prototype.clone = function() {
        return new ue(this._bodyInit, {
          status: this.status,
          statusText: this.statusText,
          headers: new h(this.headers),
          url: this.url
        });
      }, ue.error = function() {
        var w = new ue(null, { status: 200, statusText: "" });
        return w.ok = !1, w.status = 0, w.type = "error", w;
      };
      var ne = [301, 302, 303, 307, 308];
      ue.redirect = function(w, E) {
        if (ne.indexOf(E) === -1)
          throw new RangeError("Invalid status code");
        return new ue(null, { status: E, headers: { location: w } });
      }, t.DOMException = n.DOMException;
      try {
        new t.DOMException();
      } catch {
        t.DOMException = function(E, R) {
          this.message = E, this.name = R;
          var U = Error(E);
          this.stack = U.stack;
        }, t.DOMException.prototype = Object.create(Error.prototype), t.DOMException.prototype.constructor = t.DOMException;
      }
      function ee(w, E) {
        return new Promise(function(R, U) {
          var W = new V(w, E);
          if (W.signal && W.signal.aborted)
            return U(new t.DOMException("Aborted", "AbortError"));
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
            var M = "response" in Q ? Q.response : Q.responseText;
            setTimeout(function() {
              R(new ue(M, N));
            }, 0);
          }, Q.onerror = function() {
            setTimeout(function() {
              U(new TypeError("Network request failed"));
            }, 0);
          }, Q.ontimeout = function() {
            setTimeout(function() {
              U(new TypeError("Network request timed out"));
            }, 0);
          }, Q.onabort = function() {
            setTimeout(function() {
              U(new t.DOMException("Aborted", "AbortError"));
            }, 0);
          };
          function Le(N) {
            try {
              return N === "" && n.location.href ? n.location.href : N;
            } catch {
              return N;
            }
          }
          if (Q.open(W.method, Le(W.url), !0), W.credentials === "include" ? Q.withCredentials = !0 : W.credentials === "omit" && (Q.withCredentials = !1), "responseType" in Q && (r.blob ? Q.responseType = "blob" : r.arrayBuffer && (Q.responseType = "arraybuffer")), E && typeof E.headers == "object" && !(E.headers instanceof h || n.Headers && E.headers instanceof n.Headers)) {
            var Je = [];
            Object.getOwnPropertyNames(E.headers).forEach(function(N) {
              Je.push(c(N)), Q.setRequestHeader(N, u(E.headers[N]));
            }), W.headers.forEach(function(N, M) {
              Je.indexOf(M) === -1 && Q.setRequestHeader(M, N);
            });
          } else
            W.headers.forEach(function(N, M) {
              Q.setRequestHeader(M, N);
            });
          W.signal && (W.signal.addEventListener("abort", ge), Q.onreadystatechange = function() {
            Q.readyState === 4 && W.signal.removeEventListener("abort", ge);
          }), Q.send(typeof W._bodyInit > "u" ? null : W._bodyInit);
        });
      }
      return ee.polyfill = !0, n.fetch || (n.fetch = ee, n.Headers = h, n.Request = V, n.Response = ue), t.Headers = h, t.Request = V, t.Response = ue, t.fetch = ee, Object.defineProperty(t, "__esModule", { value: !0 }), t;
    })({});
  })(typeof self < "u" ? self : Tr);
})();
const ex = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function tx(e, t) {
  const n = {};
  return Object.assign(n, ex, t), await fetch(e, n);
}
function nx(e) {
  let t = tx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function rx(...e) {
  const { fetchLib: t, middlewares: n } = nx(e);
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
var Ra;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Ra || (Ra = {}));
var zi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(zi || (zi = {}));
var Z0;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Z0 || (Z0 = {}));
const ox = "https://api.mainnet.hiro.so", sx = "https://api.testnet.hiro.so", ix = "http://localhost:3999", ax = ["mainnet", "testnet", "devnet", "mocknet"];
let za = class {
  constructor(t) {
    this.version = zi.Mainnet, this.chainId = Ra.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === zi.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? rx();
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
za.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new ru();
    case "testnet":
      return new cx();
    case "devnet":
      return new lx();
    case "mocknet":
      return new Sw();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${ax.join(", ")}`);
  }
};
za.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : za.fromName(e);
let ru = class extends za {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? ox,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = zi.Mainnet, this.chainId = Ra.Mainnet;
  }
}, cx = class extends za {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? sx,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = zi.Testnet, this.chainId = Ra.Testnet;
  }
}, Sw = class extends za {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? ix,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = zi.Testnet, this.chainId = Ra.Testnet;
  }
};
const lx = Sw, xw = "xtrata.wallet.bridge.v1", ux = (e) => typeof e == "object" && e !== null && e.protocol === xw, dx = (e) => ux(e) && e.kind === "response" && typeof e.id == "string" && e.id.length > 0 && typeof e.ok == "boolean", fx = () => {
  const e = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
};
class bc extends Error {
  constructor(t, n) {
    super(n), this.code = t, this.name = "BridgeClientError";
  }
}
const Q0 = 12e4;
class hx {
  constructor(t) {
    Ii(this, "pending", /* @__PURE__ */ new Map());
    Ii(this, "listenTarget");
    Ii(this, "closed", !1);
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
    Ii(this, "onMessage", (t) => {
      if (t.origin !== this.options.walletOrigin || t.source !== this.options.frame.contentWindow || !dx(t.data)) return;
      const n = this.pending.get(t.data.id);
      if (n)
        if (this.pending.delete(t.data.id), clearTimeout(n.timer), t.data.ok)
          n.resolve(t.data.result);
        else {
          const r = t.data.error;
          n.reject(
            new bc("WALLET_ERROR", (r == null ? void 0 : r.message) ?? "The wallet rejected the request.")
          );
        }
    });
    this.options = t, this.listenTarget = t.listenTarget ?? window, this.listenTarget.addEventListener("message", this.onMessage);
  }
  /** Send a request and await its reply. */
  request(t, n) {
    if (this.closed)
      return Promise.reject(new bc("CLOSED", "Bridge client is closed."));
    const r = this.options.frame.contentWindow;
    if (!r)
      return Promise.reject(
        new bc("NO_FRAME", "Wallet iframe has no content window (not loaded?).")
      );
    const s = fx(), o = { protocol: xw, kind: "request", id: s, method: t, params: n };
    return new Promise((i, c) => {
      const u = setTimeout(() => {
        this.pending.delete(s), c(
          new bc(
            "TIMEOUT",
            `Wallet did not answer "${t}" within ${this.options.timeoutMs ?? Q0}ms.`
          )
        );
      }, this.options.timeoutMs ?? Q0);
      this.pending.set(s, { resolve: i, reject: c, timer: u }), r.postMessage(o, this.options.walletOrigin);
    });
  }
  /** Drop the listener and fail everything outstanding. */
  close() {
    this.closed = !0, this.listenTarget.removeEventListener("message", this.onMessage);
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new bc("CLOSED", "Bridge client closed before the reply arrived."));
    this.pending.clear();
  }
  /** Outstanding request count. Test/diagnostic aid. */
  get pendingCount() {
    return this.pending.size;
  }
}
const px = ["SP", "SM"], gx = ["ST", "SN"], yx = (e) => {
  const [t] = e.split(".");
  if (!t || t.length < 2)
    return null;
  const n = t.slice(0, 2).toUpperCase();
  return px.includes(n) ? "mainnet" : gx.includes(n) ? "testnet" : null;
}, mx = () => {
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
}, wx = () => typeof window > "u" || !window.localStorage ? mx() : window.localStorage, Md = "xtrata.v15.1.wallet.session", eg = "mainnet", gu = { isConnected: !1 }, bx = (e) => e.address ? yx(e.address) ?? e.network : e.network, vw = (e) => !e.isConnected || !e.address ? { ...gu } : bx(e) !== eg ? { ...gu } : {
  isConnected: !0,
  address: e.address,
  network: eg,
  ...typeof e.publicKey == "string" && /^[0-9a-f]{66}$/i.test(e.publicKey) ? { publicKey: e.publicKey } : {}
}, Sx = (e) => {
  if (!e)
    return { ...gu };
  try {
    const t = JSON.parse(e);
    return vw(t);
  } catch {
    return { ...gu };
  }
}, xx = (e) => {
  const t = vw(e);
  return JSON.stringify(t);
}, vx = (e) => {
  const t = wx();
  return {
    load: () => Sx(t.getItem(Md)),
    save: (n) => {
      t.setItem(Md, xx(n));
    },
    clear: () => {
      t.removeItem(Md);
    }
  };
}, kx = "https://browser.blockstack.org/auth", Ax = {
  "@type": "Person",
  "@context": "http://schema.org"
}, kw = ["store_write"], Ex = "blockstack-session", $x = {
  logLevel: "debug"
}, ra = {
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
Object.freeze(ra);
class ac extends Error {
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
class Ix extends ac {
  constructor(t, n = "") {
    super({ code: ra.MISSING_PARAMETER, message: n, parameter: t }), this.name = "MissingParametersError";
  }
}
class tg extends ac {
  constructor(t = "") {
    super({ code: ra.INVALID_DID_ERROR, message: t }), this.name = "InvalidDIDError";
  }
}
class fl extends ac {
  constructor(t) {
    const n = `Failed to login: ${t}`;
    super({ code: ra.LOGIN_FAILED_ERROR, message: n }), this.message = n, this.name = "LoginFailedError";
  }
}
class ng extends ac {
  constructor(t = "Unable to decrypt cipher object.") {
    super({ code: ra.FAILED_DECRYPTION_ERROR, message: t }), this.message = t, this.name = "FailedDecryptionError";
  }
}
class Mf extends ac {
  constructor(t) {
    super({ code: ra.INVALID_STATE, message: t }), this.message = t, this.name = "InvalidStateError";
  }
}
class Aw extends ac {
  constructor(t) {
    super({ code: ra.INVALID_STATE, message: t }), this.message = t, this.name = "NoSessionDataError";
  }
}
const rg = ["debug", "info", "warn", "error", "none"], Pf = {};
for (let e = 0; e < rg.length; e++) {
  const t = rg[e];
  Pf[t] = e;
}
class Ma {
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
    return Pf[$x.logLevel] <= Pf[t];
  }
}
function Lx() {
  return new Date((/* @__PURE__ */ new Date()).setMonth((/* @__PURE__ */ new Date()).getMonth() + 1));
}
function Cx() {
  return new Date((/* @__PURE__ */ new Date()).setHours((/* @__PURE__ */ new Date()).getHours() + 1));
}
function Pd(e, t) {
  (e === void 0 || e === "") && (e = "0.0.0"), (t === void 0 || e === "") && (t = "0.0.0");
  const n = e.split(".").map((s) => parseInt(s, 10)), r = t.split(".").map((s) => parseInt(s, 10));
  for (let s = 0; s < t.length; s++)
    if (s >= e.length && r.push(0), n[s] < r[s])
      return !1;
  return !0;
}
function Tx() {
  let e = (/* @__PURE__ */ new Date()).getTime();
  return typeof performance < "u" && typeof performance.now == "function" && (e += performance.now()), "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const n = (e + Math.random() * 16) % 16 | 0;
    return e = Math.floor(e / 16), (t === "x" ? n : n & 3 | 8).toString(16);
  });
}
function Nx() {
  if (typeof self < "u")
    return self;
  if (typeof window < "u")
    return window;
  if (typeof global < "u")
    return global;
  throw new Error("Unexpected runtime environment - no supported global scope (`window`, `self`, `global`) available");
}
function Bx(e, t, n) {
  return n ? `Use of '${n}' requires \`${t}\` which is unavailable on the '${e}' object within the currently executing environment.` : `\`${t}\` is unavailable on the '${e}' object within the currently executing environment.`;
}
function Xh(e, { throwIfUnavailable: t, usageDesc: n, returnEmptyObject: r } = {}) {
  let s;
  try {
    if (s = Nx(), s) {
      const o = s[e];
      if (o)
        return o;
    }
  } catch (o) {
    Ma.error(`Error getting object '${e}' from global scope '${s}': ${o}`);
  }
  if (t) {
    const o = Bx(s, e.toString(), n);
    throw Ma.error(o), new Error(o);
  }
  if (r)
    return {};
}
function hi(e, t) {
  return Gh(xr(e), t);
}
function xr(e) {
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
  if (Dr(e, Uint8Array))
    return BigInt(`0x${ut(e)}`);
  throw new TypeError("intToBigInt: Invalid value type. Must be a number, bigint, BigInt-compatible string, or Uint8Array.");
}
function _x(e) {
  return /^0x/i.test(e) ? e.slice(2) : e;
}
function og(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function Jc(e, t = 8) {
  return (typeof e == "bigint" ? e : xr(e)).toString(16).padStart(t * 2, "0");
}
function Gu(e) {
  return parseInt(e, 16);
}
function Gh(e, t = 16) {
  const n = Jc(e, t);
  return nn(n);
}
function Mx(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function Px(e, t) {
  return e & BigInt(1) << t;
}
function Hf(e) {
  return Hx(BigInt(`0x${ut(e)}`), BigInt(e.byteLength * 8));
}
function Hx(e, t) {
  return Px(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Ox = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ut(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Ox[n];
  return t;
}
function nn(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBytes: expected string, got ${typeof e}`);
  e = _x(e), e = e.length % 2 ? `0${e}` : e;
  const t = new Uint8Array(e.length / 2);
  for (let n = 0; n < t.length; n++) {
    const r = n * 2, s = e.slice(r, r + 2), o = Number.parseInt(s, 16);
    if (Number.isNaN(o) || o < 0)
      throw new Error("Invalid byte sequence");
    t[n] = o;
  }
  return t;
}
function oa(e) {
  return new TextEncoder().encode(e);
}
function Zc(e) {
  return new TextDecoder().decode(e);
}
function Ux(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function Dx(e) {
  return String.fromCharCode.apply(null, e);
}
function Fx(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function sg(e) {
  if (e.some(Fx))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Ko(...e) {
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
function Rn(e) {
  return Ko(...e.map((t) => typeof t == "number" ? sg([t]) : t instanceof Array ? sg(t) : t));
}
function Dr(e, t) {
  var n, r;
  return e instanceof t || ((r = (n = e == null ? void 0 : e.constructor) == null ? void 0 : n.name) == null ? void 0 : r.toLowerCase()) === t.name;
}
const Ew = "https://api.mainnet.hiro.so", $w = "https://api.testnet.hiro.so", Iw = "http://localhost:3999", jx = "https://hub.blockstack.org", Rx = 33, Hd = 32;
function zx(e) {
  if (e.length < Hd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Hd * 2), r = e.slice(2 + Hd * 2);
  return {
    recoveryId: Gu(t),
    r: n,
    s: r
  };
}
function Yh(e) {
  const t = typeof e == "string" ? nn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function Vx(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function Xx(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function Gx(e, t) {
  return e[t];
}
function Yx(e, t, n = 0) {
  return e[n] = t, e;
}
function qx(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function Vi(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
const Kx = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function Wx(e, t) {
  const n = {};
  return Object.assign(n, Kx, t), await fetch(e, n);
}
function Jx(e) {
  let t = Wx, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function Zx(...e) {
  const { fetchLib: t, middlewares: n } = Jx(e);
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
  constructor(t = kw.slice(), n = ((c) => (c = Xh("location", { returnEmptyObject: !0 })) == null ? void 0 : c.origin)(), r = "", s = "/manifest.json", o = void 0, i = kx) {
    this.appDomain = n, this.scopes = t, this.redirectPath = r, this.manifestPath = s, this.coreNode = o, this.authenticatorURL = i;
  }
  redirectURI() {
    return `${this.appDomain}${this.redirectPath}`;
  }
  manifestURI() {
    return `${this.appDomain}${this.manifestPath}`;
  }
}
function Of(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function Qx(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function Cw(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function ev(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Of(e.outputLen), Of(e.blockLen);
}
function tv(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function nv(e, t) {
  Cw(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const _i = {
  number: Of,
  bool: Qx,
  bytes: Cw,
  hash: ev,
  exists: tv,
  output: nv
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Od = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Oo = (e, t) => e << 32 - t | e >>> t, rv = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!rv)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function ov(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function qh(e) {
  if (typeof e == "string" && (e = ov(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Tw = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function sa(e) {
  const t = (r) => e().update(qh(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Nw = class extends Tw {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, _i.hash(t);
    const r = qh(n);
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
    return _i.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    _i.exists(this), _i.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const Yu = (e, t, n) => new Nw(e, t).update(n).digest();
Yu.create = (e, t) => new Nw(e, t);
function sv(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let Kh = class extends Tw {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Od(this.buffer);
  }
  update(t) {
    _i.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = qh(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Od(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    _i.exists(this), _i.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    sv(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Od(t), u = this.outputLen;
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
const iv = (e, t, n) => e & t ^ ~e & n, av = (e, t, n) => e & t ^ e & n ^ t & n, cv = new Uint32Array([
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
let Bw = class extends Kh {
  constructor() {
    super(64, 32, 8, !1), this.A = Ts[0] | 0, this.B = Ts[1] | 0, this.C = Ts[2] | 0, this.D = Ts[3] | 0, this.E = Ts[4] | 0, this.F = Ts[5] | 0, this.G = Ts[6] | 0, this.H = Ts[7] | 0;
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
      Ns[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ns[l - 15], b = Ns[l - 2], v = Oo(g, 7) ^ Oo(g, 18) ^ g >>> 3, x = Oo(b, 17) ^ Oo(b, 19) ^ b >>> 10;
      Ns[l] = x + Ns[l - 7] + v + Ns[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = Oo(c, 6) ^ Oo(c, 11) ^ Oo(c, 25), b = h + g + iv(c, u, d) + cv[l] + Ns[l] | 0, x = (Oo(r, 2) ^ Oo(r, 13) ^ Oo(r, 22)) + av(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Ns.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, lv = class extends Bw {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Va = sa(() => new Bw());
sa(() => new lv());
const uv = {}, _w = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: uv
}, Symbol.toStringTag, { value: "Module" }));
/*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) */
const en = BigInt(0), An = BigInt(1), ri = BigInt(2), Tc = BigInt(3), ig = BigInt(8), fn = Object.freeze({
  a: en,
  b: BigInt(7),
  P: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: An,
  Gx: BigInt("55066263022277343669578718895168534326250603453777594175500187360389116729240"),
  Gy: BigInt("32670510020758816978083085130507043184471273380659243275938904335757337482424"),
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee")
}), ag = (e, t) => (e + t / ri) / t, hl = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  splitScalar(e) {
    const { n: t } = fn, n = BigInt("0x3086d221a7d46bcde86c90e49284eb15"), r = -An * BigInt("0xe4437ed6010e88286f547fa90abfe4c3"), s = BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), o = n, i = BigInt("0x100000000000000000000000000000000"), c = ag(o * e, t), u = ag(-r * e, t);
    let d = Ge(e - c * n - u * s, t), h = Ge(-c * r - u * o, t);
    const l = d > i, g = h > i;
    if (l && (d = t - d), g && (h = t - h), d > i || h > i)
      throw new Error("splitScalarEndo: Endomorphism failed, k=" + e);
    return { k1neg: l, k1: d, k2neg: g, k2: h };
  }
}, Lo = 32, Xi = 32, Mw = 32, yu = Lo + 1, mu = 2 * Lo + 1;
function cg(e) {
  const { a: t, b: n } = fn, r = Ge(e * e), s = Ge(r * e);
  return Ge(s + t * e + n);
}
const pl = fn.a === en;
class Wh extends Error {
  constructor(t) {
    super(t);
  }
}
function lg(e) {
  if (!(e instanceof sn))
    throw new TypeError("JacobianPoint expected");
}
class sn {
  constructor(t, n, r) {
    this.x = t, this.y = n, this.z = r;
  }
  static fromAffine(t) {
    if (!(t instanceof Vt))
      throw new TypeError("JacobianPoint#fromAffine: expected Point");
    return t.equals(Vt.ZERO) ? sn.ZERO : new sn(t.x, t.y, An);
  }
  static toAffineBatch(t) {
    const n = gv(t.map((r) => r.z));
    return t.map((r, s) => r.toAffine(n[s]));
  }
  static normalizeZ(t) {
    return sn.toAffineBatch(t).map(sn.fromAffine);
  }
  equals(t) {
    lg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t, u = Ge(s * s), d = Ge(c * c), h = Ge(n * d), l = Ge(o * u), g = Ge(Ge(r * c) * d), b = Ge(Ge(i * s) * u);
    return h === l && g === b;
  }
  negate() {
    return new sn(this.x, Ge(-this.y), this.z);
  }
  double() {
    const { x: t, y: n, z: r } = this, s = Ge(t * t), o = Ge(n * n), i = Ge(o * o), c = t + o, u = Ge(ri * (Ge(c * c) - s - i)), d = Ge(Tc * s), h = Ge(d * d), l = Ge(h - ri * u), g = Ge(d * (u - l) - ig * i), b = Ge(ri * n * r);
    return new sn(l, g, b);
  }
  add(t) {
    lg(t);
    const { x: n, y: r, z: s } = this, { x: o, y: i, z: c } = t;
    if (o === en || i === en)
      return this;
    if (n === en || r === en)
      return t;
    const u = Ge(s * s), d = Ge(c * c), h = Ge(n * d), l = Ge(o * u), g = Ge(Ge(r * c) * d), b = Ge(Ge(i * s) * u), v = Ge(l - h), x = Ge(b - g);
    if (v === en)
      return x === en ? this.double() : sn.ZERO;
    const L = Ge(v * v), j = Ge(v * L), H = Ge(h * L), $ = Ge(x * x - j - ri * H), V = Ge(x * (H - $) - g * j), O = Ge(s * c * v);
    return new sn($, V, O);
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiplyUnsafe(t) {
    const n = sn.ZERO;
    if (typeof t == "bigint" && t === en)
      return n;
    let r = fg(t);
    if (r === An)
      return this;
    if (!pl) {
      let l = n, g = this;
      for (; r > en; )
        r & An && (l = l.add(g)), g = g.double(), r >>= An;
      return l;
    }
    let { k1neg: s, k1: o, k2neg: i, k2: c } = hl.splitScalar(r), u = n, d = n, h = this;
    for (; o > en || c > en; )
      o & An && (u = u.add(h)), c & An && (d = d.add(h)), h = h.double(), o >>= An, c >>= An;
    return s && (u = u.negate()), i && (d = d.negate()), d = new sn(Ge(d.x * hl.beta), d.y, d.z), u.add(d);
  }
  precomputeWindow(t) {
    const n = pl ? 128 / t + 1 : 256 / t + 1, r = [];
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
    !n && this.equals(sn.BASE) && (n = Vt.BASE);
    const r = n && n._WINDOW_SIZE || 1;
    if (256 % r)
      throw new Error("Point#wNAF: Invalid precomputation window, must be power of 2");
    let s = n && Uf.get(n);
    s || (s = this.precomputeWindow(r), n && r !== 1 && (s = sn.normalizeZ(s), Uf.set(n, s)));
    let o = sn.ZERO, i = sn.BASE;
    const c = 1 + (pl ? 128 / r : 256 / r), u = 2 ** (r - 1), d = BigInt(2 ** r - 1), h = 2 ** r, l = BigInt(r);
    for (let g = 0; g < c; g++) {
      const b = g * u;
      let v = Number(t & d);
      t >>= l, v > u && (v -= h, t += An);
      const x = b, L = b + Math.abs(v) - 1, j = g % 2 !== 0, H = v < 0;
      v === 0 ? i = i.add(gl(j, s[x])) : o = o.add(gl(H, s[L]));
    }
    return { p: o, f: i };
  }
  multiply(t, n) {
    let r = fg(t), s, o;
    if (pl) {
      const { k1neg: i, k1: c, k2neg: u, k2: d } = hl.splitScalar(r);
      let { p: h, f: l } = this.wNAF(c, n), { p: g, f: b } = this.wNAF(d, n);
      h = gl(i, h), g = gl(u, g), g = new sn(Ge(g.x * hl.beta), g.y, g.z), s = h.add(g), o = l.add(b);
    } else {
      const { p: i, f: c } = this.wNAF(r, n);
      s = i, o = c;
    }
    return sn.normalizeZ([s, o])[0];
  }
  toAffine(t) {
    const { x: n, y: r, z: s } = this, o = this.equals(sn.ZERO);
    t == null && (t = o ? ig : cc(s));
    const i = t, c = Ge(i * i), u = Ge(c * i), d = Ge(n * c), h = Ge(r * u), l = Ge(s * i);
    if (o)
      return Vt.ZERO;
    if (l !== An)
      throw new Error("invZ was invalid");
    return new Vt(d, h);
  }
}
sn.BASE = new sn(fn.Gx, fn.Gy, An);
sn.ZERO = new sn(en, An, en);
function gl(e, t) {
  const n = t.negate();
  return e ? n : t;
}
const Uf = /* @__PURE__ */ new WeakMap();
class Vt {
  constructor(t, n) {
    this.x = t, this.y = n;
  }
  _setWindowSize(t) {
    this._WINDOW_SIZE = t, Uf.delete(this);
  }
  hasEvenY() {
    return this.y % ri === en;
  }
  static fromCompressedHex(t) {
    const n = t.length === 32, r = Zr(n ? t : t.subarray(1));
    if (!ou(r))
      throw new Error("Point is not on curve");
    const s = cg(r);
    let o = pv(s);
    const i = (o & An) === An;
    n ? i && (o = Ge(-o)) : (t[0] & 1) === 1 !== i && (o = Ge(-o));
    const c = new Vt(r, o);
    return c.assertValidity(), c;
  }
  static fromUncompressedHex(t) {
    const n = Zr(t.subarray(1, Lo + 1)), r = Zr(t.subarray(Lo + 1, Lo * 2 + 1)), s = new Vt(n, r);
    return s.assertValidity(), s;
  }
  static fromHex(t) {
    const n = Wo(t), r = n.length, s = n[0];
    if (r === Lo)
      return this.fromCompressedHex(n);
    if (r === yu && (s === 2 || s === 3))
      return this.fromCompressedHex(n);
    if (r === mu && s === 4)
      return this.fromUncompressedHex(n);
    throw new Error(`Point.fromHex: received invalid point. Expected 32-${yu} compressed bytes or ${mu} uncompressed bytes, not ${r}`);
  }
  static fromPrivateKey(t) {
    return Vt.BASE.multiply(Gi(t));
  }
  static fromSignature(t, n, r) {
    const { r: s, s: o } = Ow(n);
    if (![0, 1, 2, 3].includes(r))
      throw new Error("Cannot recover: invalid recovery bit");
    const i = Jh(Wo(t)), { n: c } = fn, u = r === 2 || r === 3 ? s + c : s, d = cc(u, c), h = Ge(-i * d, c), l = Ge(o * d, c), g = r & 1 ? "03" : "02", b = Vt.fromHex(g + ai(u)), v = Vt.BASE.multiplyAndAddUnsafe(b, h, l);
    if (!v)
      throw new Error("Cannot recover signature: point at infinify");
    return v.assertValidity(), v;
  }
  toRawBytes(t = !1) {
    return ci(this.toHex(t));
  }
  toHex(t = !1) {
    const n = ai(this.x);
    return t ? `${this.hasEvenY() ? "02" : "03"}${n}` : `04${n}${ai(this.y)}`;
  }
  toHexX() {
    return this.toHex(!0).slice(2);
  }
  toRawX() {
    return this.toRawBytes(!0).slice(1);
  }
  assertValidity() {
    const t = "Point is not on elliptic curve", { x: n, y: r } = this;
    if (!ou(n) || !ou(r))
      throw new Error(t);
    const s = Ge(r * r), o = cg(n);
    if (Ge(s - o) !== en)
      throw new Error(t);
  }
  equals(t) {
    return this.x === t.x && this.y === t.y;
  }
  negate() {
    return new Vt(this.x, Ge(-this.y));
  }
  double() {
    return sn.fromAffine(this).double().toAffine();
  }
  add(t) {
    return sn.fromAffine(this).add(sn.fromAffine(t)).toAffine();
  }
  subtract(t) {
    return this.add(t.negate());
  }
  multiply(t) {
    return sn.fromAffine(this).multiply(t, this).toAffine();
  }
  multiplyAndAddUnsafe(t, n, r) {
    const s = sn.fromAffine(this), o = n === en || n === An || this !== Vt.BASE ? s.multiplyUnsafe(n) : s.multiply(n), i = sn.fromAffine(t).multiplyUnsafe(r), c = o.add(i);
    return c.equals(sn.ZERO) ? void 0 : c.toAffine();
  }
}
Vt.BASE = new Vt(fn.Gx, fn.Gy);
Vt.ZERO = new Vt(en, en);
function ug(e) {
  return Number.parseInt(e[0], 16) >= 8 ? "00" + e : e;
}
function dg(e) {
  if (e.length < 2 || e[0] !== 2)
    throw new Error(`Invalid signature integer tag: ${Xa(e)}`);
  const t = e[1], n = e.subarray(2, t + 2);
  if (!t || n.length !== t)
    throw new Error("Invalid signature integer: wrong length");
  if (n[0] === 0 && n[1] <= 127)
    throw new Error("Invalid signature integer: trailing length");
  return { data: Zr(n), left: e.subarray(t + 2) };
}
function dv(e) {
  if (e.length < 2 || e[0] != 48)
    throw new Error(`Invalid signature tag: ${Xa(e)}`);
  if (e[1] !== e.length - 2)
    throw new Error("Invalid signature: incorrect length");
  const { data: t, left: n } = dg(e.subarray(2)), { data: r, left: s } = dg(n);
  if (s.length)
    throw new Error(`Invalid signature: left bytes after parsing: ${Xa(s)}`);
  return { r: t, s: r };
}
class Jr {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromCompact(t) {
    const n = t instanceof Uint8Array, r = "Signature.fromCompact";
    if (typeof t != "string" && !n)
      throw new TypeError(`${r}: Expected string or Uint8Array`);
    const s = n ? Xa(t) : t;
    if (s.length !== 128)
      throw new Error(`${r}: Expected 64-byte hex`);
    return new Jr(wu(s.slice(0, 64)), wu(s.slice(64, 128)));
  }
  static fromDER(t) {
    const n = t instanceof Uint8Array;
    if (typeof t != "string" && !n)
      throw new TypeError("Signature.fromDER: Expected string or Uint8Array");
    const { r, s } = dv(n ? t : ci(t));
    return new Jr(r, s);
  }
  static fromHex(t) {
    return this.fromDER(t);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!Ya(t))
      throw new Error("Invalid Signature: r must be 0 < r < n");
    if (!Ya(n))
      throw new Error("Invalid Signature: s must be 0 < s < n");
  }
  hasHighS() {
    const t = fn.n >> An;
    return this.s > t;
  }
  normalizeS() {
    return this.hasHighS() ? new Jr(this.r, Ge(-this.s, fn.n)) : this;
  }
  toDERRawBytes() {
    return ci(this.toDERHex());
  }
  toDERHex() {
    const t = ug(Sc(this.s)), n = ug(Sc(this.r)), r = t.length / 2, s = n.length / 2, o = Sc(r), i = Sc(s);
    return `30${Sc(s + r + 4)}02${i}${n}02${o}${t}`;
  }
  toRawBytes() {
    return this.toDERRawBytes();
  }
  toHex() {
    return this.toDERHex();
  }
  toCompactRawBytes() {
    return ci(this.toCompactHex());
  }
  toCompactHex() {
    return ai(this.r) + ai(this.s);
  }
}
function ti(...e) {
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
const fv = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Xa(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Expected Uint8Array");
  let t = "";
  for (let n = 0; n < e.length; n++)
    t += fv[e[n]];
  return t;
}
const hv = BigInt("0x10000000000000000000000000000000000000000000000000000000000000000");
function ai(e) {
  if (typeof e != "bigint")
    throw new Error("Expected bigint");
  if (!(en <= e && e < hv))
    throw new Error("Expected number 0 <= n < 2^256");
  return e.toString(16).padStart(64, "0");
}
function Ga(e) {
  const t = ci(ai(e));
  if (t.length !== 32)
    throw new Error("Error: expected 32 bytes");
  return t;
}
function Sc(e) {
  const t = e.toString(16);
  return t.length & 1 ? `0${t}` : t;
}
function wu(e) {
  if (typeof e != "string")
    throw new TypeError("hexToNumber: expected string, got " + typeof e);
  return BigInt(`0x${e}`);
}
function ci(e) {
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
function Zr(e) {
  return wu(Xa(e));
}
function Wo(e) {
  return e instanceof Uint8Array ? Uint8Array.from(e) : ci(e);
}
function fg(e) {
  if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    return BigInt(e);
  if (typeof e == "bigint" && Ya(e))
    return e;
  throw new TypeError("Expected valid private scalar: 0 < scalar < curve.n");
}
function Ge(e, t = fn.P) {
  const n = e % t;
  return n >= en ? n : t + n;
}
function ro(e, t) {
  const { P: n } = fn;
  let r = e;
  for (; t-- > en; )
    r *= r, r %= n;
  return r;
}
function pv(e) {
  const { P: t } = fn, n = BigInt(6), r = BigInt(11), s = BigInt(22), o = BigInt(23), i = BigInt(44), c = BigInt(88), u = e * e * e % t, d = u * u * e % t, h = ro(d, Tc) * d % t, l = ro(h, Tc) * d % t, g = ro(l, ri) * u % t, b = ro(g, r) * g % t, v = ro(b, s) * b % t, x = ro(v, i) * v % t, L = ro(x, c) * x % t, j = ro(L, i) * v % t, H = ro(j, Tc) * d % t, $ = ro(H, o) * b % t, V = ro($, n) * u % t, O = ro(V, ri);
  if (O * O % t !== e)
    throw new Error("Cannot find square root");
  return O;
}
function cc(e, t = fn.P) {
  if (e === en || t <= en)
    throw new Error(`invert: expected positive integers, got n=${e} mod=${t}`);
  let n = Ge(e, t), r = t, s = en, o = An;
  for (; n !== en; ) {
    const c = r / n, u = r % n, d = s - o * c;
    r = n, n = u, s = o, o = d;
  }
  if (r !== An)
    throw new Error("invert: does not exist");
  return Ge(s, t);
}
function gv(e, t = fn.P) {
  const n = new Array(e.length), r = e.reduce((o, i, c) => i === en ? o : (n[c] = o, Ge(o * i, t)), An), s = cc(r, t);
  return e.reduceRight((o, i, c) => i === en ? o : (n[c] = Ge(o * n[c], t), Ge(o * i, t)), s), n;
}
function yv(e) {
  const t = e.length * 8 - Xi * 8, n = Zr(e);
  return t > 0 ? n >> BigInt(t) : n;
}
function Jh(e, t = !1) {
  const n = yv(e);
  if (t)
    return n;
  const { n: r } = fn;
  return n >= r ? n - r : n;
}
let Fa, Nc;
class Pw {
  constructor(t, n) {
    if (this.hashLen = t, this.qByteLen = n, typeof t != "number" || t < 2)
      throw new Error("hashLen must be a number");
    if (typeof n != "number" || n < 2)
      throw new Error("qByteLen must be a number");
    this.v = new Uint8Array(t).fill(1), this.k = new Uint8Array(t).fill(0), this.counter = 0;
  }
  hmac(...t) {
    return Dn.hmacSha256(this.k, ...t);
  }
  hmacSync(...t) {
    return Nc(this.k, ...t);
  }
  checkSync() {
    if (typeof Nc != "function")
      throw new Wh("hmacSha256Sync needs to be set");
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
    return ti(...n);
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
    return ti(...n);
  }
}
function Ya(e) {
  return en < e && e < fn.n;
}
function ou(e) {
  return en < e && e < fn.P;
}
function Hw(e, t, n, r = !0) {
  const { n: s } = fn, o = Jh(e, !0);
  if (!Ya(o))
    return;
  const i = cc(o, s), c = Vt.BASE.multiply(o), u = Ge(c.x, s);
  if (u === en)
    return;
  const d = Ge(i * Ge(t + n * u, s), s);
  if (d === en)
    return;
  let h = new Jr(u, d), l = (c.x === h.r ? 0 : 2) | Number(c.y & An);
  return r && h.hasHighS() && (h = h.normalizeS(), l ^= 1), { sig: h, recovery: l };
}
function Gi(e) {
  let t;
  if (typeof e == "bigint")
    t = e;
  else if (typeof e == "number" && Number.isSafeInteger(e) && e > 0)
    t = BigInt(e);
  else if (typeof e == "string") {
    if (e.length !== 2 * Xi)
      throw new Error("Expected 32 bytes of private key");
    t = wu(e);
  } else if (e instanceof Uint8Array) {
    if (e.length !== Xi)
      throw new Error("Expected 32 bytes of private key");
    t = Zr(e);
  } else
    throw new TypeError("Expected valid private key");
  if (!Ya(t))
    throw new Error("Expected private key: 0 < key < n");
  return t;
}
function Zh(e) {
  return e instanceof Vt ? (e.assertValidity(), e) : Vt.fromHex(e);
}
function Ow(e) {
  if (e instanceof Jr)
    return e.assertValidity(), e;
  try {
    return Jr.fromDER(e);
  } catch {
    return Jr.fromCompact(e);
  }
}
function Qc(e, t = !1) {
  return Vt.fromPrivateKey(e).toRawBytes(t);
}
function mv(e, t, n, r = !1) {
  return Vt.fromSignature(e, t, n).toRawBytes(r);
}
function hg(e) {
  const t = e instanceof Uint8Array, n = typeof e == "string", r = (t || n) && e.length;
  return t ? r === yu || r === mu : n ? r === yu * 2 || r === mu * 2 : e instanceof Vt;
}
function Qh(e, t, n = !1) {
  if (hg(e))
    throw new TypeError("getSharedSecret: first arg must be private key");
  if (!hg(t))
    throw new TypeError("getSharedSecret: second arg must be public key");
  const r = Zh(t);
  return r.assertValidity(), r.multiply(Gi(e)).toRawBytes(n);
}
function Uw(e) {
  const t = e.length > Lo ? e.slice(0, Lo) : e;
  return Zr(t);
}
function wv(e) {
  const t = Uw(e), n = Ge(t, fn.n);
  return Dw(n < en ? t : n);
}
function Dw(e) {
  return Ga(e);
}
function Fw(e, t, n) {
  if (e == null)
    throw new Error(`sign: expected valid message hash, not "${e}"`);
  const r = Wo(e), s = Gi(t), o = [Dw(s), wv(r)];
  if (n != null) {
    n === !0 && (n = Dn.randomBytes(Lo));
    const u = Wo(n);
    if (u.length !== Lo)
      throw new Error(`sign: Expected ${Lo} bytes of extra data`);
    o.push(u);
  }
  const i = ti(...o), c = Uw(r);
  return { seed: i, m: c, d: s };
}
function jw(e, t) {
  const { sig: n, recovery: r } = e, { der: s, recovered: o } = Object.assign({ canonical: !0, der: !0 }, t), i = s ? n.toDERRawBytes() : n.toCompactRawBytes();
  return o ? [i, r] : i;
}
async function bv(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Fw(e, t, n.extraEntropy), i = new Pw(Mw, Xi);
  await i.reseed(r);
  let c;
  for (; !(c = Hw(await i.generate(), s, o, n.canonical)); )
    await i.reseed();
  return jw(c, n);
}
function qu(e, t, n = {}) {
  const { seed: r, m: s, d: o } = Fw(e, t, n.extraEntropy), i = new Pw(Mw, Xi);
  i.reseedSync(r);
  let c;
  for (; !(c = Hw(i.generateSync(), s, o, n.canonical)); )
    i.reseedSync();
  return jw(c, n);
}
const Sv = { strict: !0 };
function xv(e, t, n, r = Sv) {
  let s;
  try {
    s = Ow(e), t = Wo(t);
  } catch {
    return !1;
  }
  const { r: o, s: i } = s;
  if (r.strict && s.hasHighS())
    return !1;
  const c = Jh(t);
  let u;
  try {
    u = Zh(n);
  } catch {
    return !1;
  }
  const { n: d } = fn, h = cc(i, d), l = Ge(c * h, d), g = Ge(o * h, d), b = Vt.BASE.multiplyAndAddUnsafe(u, l, g);
  return b ? Ge(b.x, d) === o : !1;
}
function bu(e) {
  return Ge(Zr(e), fn.n);
}
class qa {
  constructor(t, n) {
    this.r = t, this.s = n, this.assertValidity();
  }
  static fromHex(t) {
    const n = Wo(t);
    if (n.length !== 64)
      throw new TypeError(`SchnorrSignature.fromHex: expected 64 bytes, not ${n.length}`);
    const r = Zr(n.subarray(0, 32)), s = Zr(n.subarray(32, 64));
    return new qa(r, s);
  }
  assertValidity() {
    const { r: t, s: n } = this;
    if (!ou(t) || !Ya(n))
      throw new Error("Invalid signature");
  }
  toHex() {
    return ai(this.r) + ai(this.s);
  }
  toRawBytes() {
    return ci(this.toHex());
  }
}
function vv(e) {
  return Vt.fromPrivateKey(e).toRawX();
}
class Rw {
  constructor(t, n, r = Dn.randomBytes()) {
    if (t == null)
      throw new TypeError(`sign: Expected valid message, not "${t}"`);
    this.m = Wo(t);
    const { x: s, scalar: o } = this.getScalar(Gi(n));
    if (this.px = s, this.d = o, this.rand = Wo(r), this.rand.length !== 32)
      throw new TypeError("sign: Expected 32 bytes of aux randomness");
  }
  getScalar(t) {
    const n = Vt.fromPrivateKey(t), r = n.hasEvenY() ? t : fn.n - t;
    return { point: n, scalar: r, x: n.toRawX() };
  }
  initNonce(t, n) {
    return Ga(t ^ Zr(n));
  }
  finalizeNonce(t) {
    const n = Ge(Zr(t), fn.n);
    if (n === en)
      throw new Error("sign: Creation of signature failed. k is zero");
    const { point: r, x: s, scalar: o } = this.getScalar(n);
    return { R: r, rx: s, k: o };
  }
  finalizeSig(t, n, r, s) {
    return new qa(t.x, Ge(n + r * s, fn.n)).toRawBytes();
  }
  error() {
    throw new Error("sign: Invalid signature produced");
  }
  async calc() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHash, i = this.initNonce(n, await o(Qs.aux, s)), { R: c, rx: u, k: d } = this.finalizeNonce(await o(Qs.nonce, i, r, t)), h = bu(await o(Qs.challenge, u, r, t)), l = this.finalizeSig(c, d, h, n);
    return await Xw(l, t, r) || this.error(), l;
  }
  calcSync() {
    const { m: t, d: n, px: r, rand: s } = this, o = Dn.taggedHashSync, i = this.initNonce(n, o(Qs.aux, s)), { R: c, rx: u, k: d } = this.finalizeNonce(o(Qs.nonce, i, r, t)), h = bu(o(Qs.challenge, u, r, t)), l = this.finalizeSig(c, d, h, n);
    return Gw(l, t, r) || this.error(), l;
  }
}
async function kv(e, t, n) {
  return new Rw(e, t, n).calc();
}
function Av(e, t, n) {
  return new Rw(e, t, n).calcSync();
}
function zw(e, t, n) {
  const r = e instanceof qa, s = r ? e : qa.fromHex(e);
  return r && s.assertValidity(), {
    ...s,
    m: Wo(t),
    P: Zh(n)
  };
}
function Vw(e, t, n, r) {
  const s = Vt.BASE.multiplyAndAddUnsafe(t, Gi(n), Ge(-r, fn.n));
  return !(!s || !s.hasEvenY() || s.x !== e);
}
async function Xw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = zw(e, t, n), c = bu(await Dn.taggedHash(Qs.challenge, Ga(r), i.toRawX(), o));
    return Vw(r, i, s, c);
  } catch {
    return !1;
  }
}
function Gw(e, t, n) {
  try {
    const { r, s, m: o, P: i } = zw(e, t, n), c = bu(Dn.taggedHashSync(Qs.challenge, Ga(r), i.toRawX(), o));
    return Vw(r, i, s, c);
  } catch (r) {
    if (r instanceof Wh)
      throw r;
    return !1;
  }
}
const Ev = {
  Signature: qa,
  getPublicKey: vv,
  sign: kv,
  verify: Xw,
  signSync: Av,
  verifySync: Gw
};
Vt.BASE._setWindowSize(8);
const Rr = {
  node: _w,
  web: typeof self == "object" && "crypto" in self ? self.crypto : void 0
}, Qs = {
  challenge: "BIP0340/challenge",
  aux: "BIP0340/aux",
  nonce: "BIP0340/nonce"
}, yl = {}, Dn = {
  bytesToHex: Xa,
  hexToBytes: ci,
  concatBytes: ti,
  mod: Ge,
  invert: cc,
  isValidPrivateKey(e) {
    try {
      return Gi(e), !0;
    } catch {
      return !1;
    }
  },
  _bigintTo32Bytes: Ga,
  _normalizePrivateKey: Gi,
  hashToPrivateKey: (e) => {
    e = Wo(e);
    const t = Xi + 8;
    if (e.length < t || e.length > 1024)
      throw new Error("Expected valid bytes of private key as per FIPS 186");
    const n = Ge(Zr(e), fn.n - An) + An;
    return Ga(n);
  },
  randomBytes: (e = 32) => {
    if (Rr.web)
      return Rr.web.getRandomValues(new Uint8Array(e));
    if (Rr.node) {
      const { randomBytes: t } = Rr.node;
      return Uint8Array.from(t(e));
    } else
      throw new Error("The environment doesn't have randomBytes function");
  },
  randomPrivateKey: () => Dn.hashToPrivateKey(Dn.randomBytes(Xi + 8)),
  precompute(e = 8, t = Vt.BASE) {
    const n = t === Vt.BASE ? t : new Vt(t.x, t.y);
    return n._setWindowSize(e), n.multiply(Tc), n;
  },
  sha256: async (...e) => {
    if (Rr.web) {
      const t = await Rr.web.subtle.digest("SHA-256", ti(...e));
      return new Uint8Array(t);
    } else if (Rr.node) {
      const { createHash: t } = Rr.node, n = t("sha256");
      return e.forEach((r) => n.update(r)), Uint8Array.from(n.digest());
    } else
      throw new Error("The environment doesn't have sha256 function");
  },
  hmacSha256: async (e, ...t) => {
    if (Rr.web) {
      const n = await Rr.web.subtle.importKey("raw", e, { name: "HMAC", hash: { name: "SHA-256" } }, !1, ["sign"]), r = ti(...t), s = await Rr.web.subtle.sign("HMAC", n, r);
      return new Uint8Array(s);
    } else if (Rr.node) {
      const { createHmac: n } = Rr.node, r = n("sha256", e);
      return t.forEach((s) => r.update(s)), Uint8Array.from(r.digest());
    } else
      throw new Error("The environment doesn't have hmac-sha256 function");
  },
  sha256Sync: void 0,
  hmacSha256Sync: void 0,
  taggedHash: async (e, ...t) => {
    let n = yl[e];
    if (n === void 0) {
      const r = await Dn.sha256(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ti(r, r), yl[e] = n;
    }
    return Dn.sha256(n, ...t);
  },
  taggedHashSync: (e, ...t) => {
    if (typeof Fa != "function")
      throw new Wh("sha256Sync is undefined, you need to set it");
    let n = yl[e];
    if (n === void 0) {
      const r = Fa(Uint8Array.from(e, (s) => s.charCodeAt(0)));
      n = ti(r, r), yl[e] = n;
    }
    return Fa(n, ...t);
  },
  _JacobianPoint: sn
};
Object.defineProperties(Dn, {
  sha256Sync: {
    configurable: !1,
    get() {
      return Fa;
    },
    set(e) {
      Fa || (Fa = e);
    }
  },
  hmacSha256Sync: {
    configurable: !1,
    get() {
      return Nc;
    },
    set(e) {
      Nc || (Nc = e);
    }
  }
});
const $v = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CURVE: fn,
  Point: Vt,
  Signature: Jr,
  getPublicKey: Qc,
  getSharedSecret: Qh,
  recoverPublicKey: mv,
  schnorr: Ev,
  sign: bv,
  signSync: qu,
  utils: Dn,
  verify: xv
}, Symbol.toStringTag, { value: "Module" }));
var el = {};
el.byteLength = Nv;
var Iv = el.toByteArray = _v, Lv = el.fromByteArray = Hv, zo = [], so = [], Cv = typeof Uint8Array < "u" ? Uint8Array : Array, Ud = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var Aa = 0, Tv = Ud.length; Aa < Tv; ++Aa)
  zo[Aa] = Ud[Aa], so[Ud.charCodeAt(Aa)] = Aa;
so[45] = 62;
so[95] = 63;
function Yw(e) {
  var t = e.length;
  if (t % 4 > 0)
    throw new Error("Invalid string. Length must be a multiple of 4");
  var n = e.indexOf("=");
  n === -1 && (n = t);
  var r = n === t ? 0 : 4 - n % 4;
  return [n, r];
}
function Nv(e) {
  var t = Yw(e), n = t[0], r = t[1];
  return (n + r) * 3 / 4 - r;
}
function Bv(e, t, n) {
  return (t + n) * 3 / 4 - n;
}
function _v(e) {
  var t, n = Yw(e), r = n[0], s = n[1], o = new Cv(Bv(e, r, s)), i = 0, c = s > 0 ? r - 4 : r, u;
  for (u = 0; u < c; u += 4)
    t = so[e.charCodeAt(u)] << 18 | so[e.charCodeAt(u + 1)] << 12 | so[e.charCodeAt(u + 2)] << 6 | so[e.charCodeAt(u + 3)], o[i++] = t >> 16 & 255, o[i++] = t >> 8 & 255, o[i++] = t & 255;
  return s === 2 && (t = so[e.charCodeAt(u)] << 2 | so[e.charCodeAt(u + 1)] >> 4, o[i++] = t & 255), s === 1 && (t = so[e.charCodeAt(u)] << 10 | so[e.charCodeAt(u + 1)] << 4 | so[e.charCodeAt(u + 2)] >> 2, o[i++] = t >> 8 & 255, o[i++] = t & 255), o;
}
function Mv(e) {
  return zo[e >> 18 & 63] + zo[e >> 12 & 63] + zo[e >> 6 & 63] + zo[e & 63];
}
function Pv(e, t, n) {
  for (var r, s = [], o = t; o < n; o += 3)
    r = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (e[o + 2] & 255), s.push(Mv(r));
  return s.join("");
}
function Hv(e) {
  for (var t, n = e.length, r = n % 3, s = [], o = 16383, i = 0, c = n - r; i < c; i += o)
    s.push(Pv(e, i, i + o > c ? c : i + o));
  return r === 1 ? (t = e[n - 1], s.push(
    zo[t >> 2] + zo[t << 4 & 63] + "=="
  )) : r === 2 && (t = (e[n - 2] << 8) + e[n - 1], s.push(
    zo[t >> 10] + zo[t >> 4 & 63] + zo[t << 2 & 63] + "="
  )), s.join("");
}
function Ov() {
  return typeof crypto < "u" && typeof crypto.subtle < "u";
}
const Uv = 'Crypto lib not found. Either the WebCrypto "crypto.subtle" or Node.js "crypto" module must be available.';
async function Dv() {
  if (Ov())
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
    throw new Error(Uv);
  }
}
class Fv {
  constructor(t, n) {
    this.createCipher = t, this.createDecipher = n;
  }
  async encrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createCipher(t, n, r), i = new Uint8Array(Ko(o.update(s), o.final()));
    return Promise.resolve(i);
  }
  async decrypt(t, n, r, s) {
    if (t !== "aes-128-cbc" && t !== "aes-256-cbc")
      throw new Error(`Unsupported cipher algorithm "${t}"`);
    const o = this.createDecipher(t, n, r), i = new Uint8Array(Ko(o.update(s), o.final()));
    return Promise.resolve(i);
  }
}
class jv {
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
async function qw() {
  const e = await Dv();
  return e.name === "subtleCrypto" ? new jv(e.lib) : new Fv(e.lib.createCipheriv, e.lib.createDecipheriv);
}
function Rv(e) {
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
  function h(b) {
    if (b instanceof Uint8Array || (ArrayBuffer.isView(b) ? b = new Uint8Array(b.buffer, b.byteOffset, b.byteLength) : Array.isArray(b) && (b = Uint8Array.from(b))), !(b instanceof Uint8Array))
      throw new TypeError("Expected Uint8Array");
    if (b.length === 0)
      return "";
    for (var v = 0, x = 0, L = 0, j = b.length; L !== j && b[L] === 0; )
      L++, v++;
    for (var H = (j - L) * d + 1 >>> 0, $ = new Uint8Array(H); L !== j; ) {
      for (var V = b[L], O = 0, D = H - 1; (V !== 0 || O < x) && D !== -1; D--, O++)
        V += 256 * $[D] >>> 0, $[D] = V % i >>> 0, V = V / i >>> 0;
      if (V !== 0)
        throw new Error("Non-zero carry");
      x = O, L++;
    }
    for (var ue = H - x; ue !== H && $[ue] === 0; )
      ue++;
    for (var ne = c.repeat(v); ue < H; ++ue)
      ne += e.charAt($[ue]);
    return ne;
  }
  function l(b) {
    if (typeof b != "string")
      throw new TypeError("Expected String");
    if (b.length === 0)
      return new Uint8Array();
    for (var v = 0, x = 0, L = 0; b[v] === c; )
      x++, v++;
    for (var j = (b.length - v) * u + 1 >>> 0, H = new Uint8Array(j); b[v]; ) {
      var $ = b.charCodeAt(v);
      if ($ > 255)
        return;
      var V = t[$];
      if (V === 255)
        return;
      for (var O = 0, D = j - 1; (V !== 0 || O < L) && D !== -1; D--, O++)
        V += i * H[D] >>> 0, H[D] = V % 256 >>> 0, V = V / 256 >>> 0;
      if (V !== 0)
        throw new Error("Non-zero carry");
      L = O, v++;
    }
    for (var ue = j - L; ue !== j && H[ue] === 0; )
      ue++;
    for (var ne = new Uint8Array(x + (j - ue)), ee = x; ue !== j; )
      ne[ee++] = H[ue++];
    return ne;
  }
  function g(b) {
    var v = l(b);
    if (v)
      return v;
    throw new Error("Non-base" + i + " character");
  }
  return {
    encode: h,
    decodeUnsafe: l,
    decode: g
  };
}
var Kw = Rv;
const zv = Kw, Vv = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
var Xv = zv(Vv);
const Gv = /* @__PURE__ */ ww(Xv), Yv = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), Ww = Uint8Array.from({ length: 16 }, (e, t) => t), qv = Ww.map((e) => (9 * e + 5) % 16);
let ep = [Ww], tp = [qv];
for (let e = 0; e < 4; e++)
  for (let t of [ep, tp])
    t.push(t[e].map((n) => Yv[n]));
const Jw = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), Kv = ep.map((e, t) => e.map((n) => Jw[t][n])), Wv = tp.map((e, t) => e.map((n) => Jw[t][n])), Jv = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), Zv = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), ml = (e, t) => e << t | e >>> 32 - t;
function pg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const wl = new Uint32Array(16);
let Qv = class extends Kh {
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
    for (let b = 0; b < 16; b++, n += 4)
      wl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, x = Jv[b], L = Zv[b], j = ep[b], H = tp[b], $ = Kv[b], V = Wv[b];
      for (let O = 0; O < 16; O++) {
        const D = ml(r + pg(b, o, c, d) + wl[j[O]] + x, $[O]) + l | 0;
        r = l, l = d, d = ml(c, 10) | 0, c = o, o = D;
      }
      for (let O = 0; O < 16; O++) {
        const D = ml(s + pg(v, i, u, h) + wl[H[O]] + L, V[O]) + g | 0;
        s = g, g = h, h = ml(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    wl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const ek = sa(() => new Qv());
function tk(e) {
  return ek(e);
}
const bl = BigInt(2 ** 32 - 1), Df = BigInt(32);
function Zw(e, t = !1) {
  return t ? { h: Number(e & bl), l: Number(e >> Df & bl) } : { h: Number(e >> Df & bl) | 0, l: Number(e & bl) | 0 };
}
function nk(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = Zw(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const rk = (e, t) => BigInt(e >>> 0) << Df | BigInt(t >>> 0), ok = (e, t, n) => e >>> n, sk = (e, t, n) => e << 32 - n | t >>> n, ik = (e, t, n) => e >>> n | t << 32 - n, ak = (e, t, n) => e << 32 - n | t >>> n, ck = (e, t, n) => e << 64 - n | t >>> n - 32, lk = (e, t, n) => e >>> n - 32 | t << 64 - n, uk = (e, t) => t, dk = (e, t) => e, fk = (e, t, n) => e << n | t >>> 32 - n, hk = (e, t, n) => t << n | e >>> 32 - n, pk = (e, t, n) => t << n - 32 | e >>> 64 - n, gk = (e, t, n) => e << n - 32 | t >>> 64 - n;
function yk(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const mk = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), wk = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, bk = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Sk = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, xk = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), vk = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Pt = {
  fromBig: Zw,
  split: nk,
  toBig: rk,
  shrSH: ok,
  shrSL: sk,
  rotrSH: ik,
  rotrSL: ak,
  rotrBH: ck,
  rotrBL: lk,
  rotr32H: uk,
  rotr32L: dk,
  rotlSH: fk,
  rotlSL: hk,
  rotlBH: pk,
  rotlBL: gk,
  add: yk,
  add3L: mk,
  add3H: wk,
  add4L: bk,
  add4H: Sk,
  add5H: vk,
  add5L: xk
}, [kk, Ak] = Pt.split([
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
].map((e) => BigInt(e))), Bs = new Uint32Array(80), _s = new Uint32Array(80);
let Ku = class extends Kh {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      Bs[$] = t.getUint32(n), _s[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = Bs[$ - 15] | 0, O = _s[$ - 15] | 0, D = Pt.rotrSH(V, O, 1) ^ Pt.rotrSH(V, O, 8) ^ Pt.shrSH(V, O, 7), ue = Pt.rotrSL(V, O, 1) ^ Pt.rotrSL(V, O, 8) ^ Pt.shrSL(V, O, 7), ne = Bs[$ - 2] | 0, ee = _s[$ - 2] | 0, w = Pt.rotrSH(ne, ee, 19) ^ Pt.rotrBH(ne, ee, 61) ^ Pt.shrSH(ne, ee, 6), E = Pt.rotrSL(ne, ee, 19) ^ Pt.rotrBL(ne, ee, 61) ^ Pt.shrSL(ne, ee, 6), R = Pt.add4L(ue, E, _s[$ - 7], _s[$ - 16]), U = Pt.add4H(R, D, w, Bs[$ - 7], Bs[$ - 16]);
      Bs[$] = U | 0, _s[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Pt.rotrSH(l, g, 14) ^ Pt.rotrSH(l, g, 18) ^ Pt.rotrBH(l, g, 41), O = Pt.rotrSL(l, g, 14) ^ Pt.rotrSL(l, g, 18) ^ Pt.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Pt.add5L(H, O, ue, Ak[$], _s[$]), ee = Pt.add5H(ne, j, V, D, kk[$], Bs[$]), w = ne | 0, E = Pt.rotrSH(r, s, 28) ^ Pt.rotrBH(r, s, 34) ^ Pt.rotrBH(r, s, 39), R = Pt.rotrSL(r, s, 28) ^ Pt.rotrBL(r, s, 34) ^ Pt.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Pt.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Pt.add3L(w, R, W);
      r = Pt.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Pt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Pt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Pt.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Pt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Pt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Pt.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Pt.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Pt.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    Bs.fill(0), _s.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, Ek = class extends Ku {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, $k = class extends Ku {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, Ik = class extends Ku {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
const Lk = sa(() => new Ku());
sa(() => new Ek());
sa(() => new $k());
sa(() => new Ik());
function Qw(e) {
  return Va(e);
}
function Ck(e) {
  return Lk(e);
}
const Tk = 0;
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Yu.create(Va, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function Nk() {
  return ut(Dn.randomPrivateKey());
}
function Bk(e) {
  const t = Va(Va(e));
  return Gv.encode(Ko(e, t).slice(0, e.length + 4));
}
function _k(e, t) {
  return Bk(Ko(new Uint8Array([e]), t.slice(0, 20)));
}
function eb(e, t = Tk) {
  const n = typeof e == "string" ? nn(e) : e, r = tk(Qw(n));
  return _k(t, r);
}
function tb(e) {
  const t = Yh(e);
  return ut(Qc(t.slice(0, 32), !0));
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Yu.create(Va, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
var Su;
(function(e) {
  e.InvalidFormat = "InvalidFormat", e.IsNotPoint = "IsNotPoint";
})(Su || (Su = {}));
async function Mk(e, t, n) {
  return await (await qw()).encrypt("aes-256-cbc", t, e, n);
}
async function Pk(e, t, n) {
  return await (await qw()).decrypt("aes-256-cbc", t, e, n);
}
function nb(e, t) {
  return Yu(Va, e, t);
}
function Hk(e, t) {
  if (e.length !== t.length)
    return !1;
  let n = 0;
  for (let r = 0; r < e.length; r++)
    n |= e[r] ^ t[r];
  return n === 0;
}
function rb(e) {
  const t = Ck(e);
  return {
    encryptionKey: t.slice(0, 32),
    hmacKey: t.slice(32)
  };
}
function Ok(e) {
  return e.match(/^[0-9a-f]+$/i) !== null;
}
function Uk(e) {
  const t = {
    result: !1,
    reason_data: "Invalid public key format",
    reason: Su.InvalidFormat
  }, n = {
    result: !1,
    reason_data: "Public key is not a point",
    reason: Su.IsNotPoint
  };
  if (e.length !== 66 && e.length !== 130)
    return t;
  const r = e.slice(0, 2);
  if (e.length === 130 && r !== "04" || e.length === 66 && r !== "02" && r !== "03" || !Ok(e))
    return t;
  try {
    return Vt.fromHex(e).assertValidity(), {
      result: !0,
      reason_data: null,
      reason: null
    };
  } catch {
    return n;
  }
}
async function Dk(e, t, n, r) {
  const s = Uk(e);
  if (!s.result)
    throw s;
  const o = Dn.randomPrivateKey(), i = Qc(o, !0);
  let c = Qh(o, e, !0);
  c = c.slice(1);
  const u = rb(c), d = Dn.randomBytes(16), h = await Mk(d, u.encryptionKey, t), l = Ko(d, i, h), g = nb(u.hmacKey, l);
  let b;
  if (!r || r === "hex")
    b = ut(h);
  else if (r === "base64")
    b = Lv(h);
  else
    throw new Error(`Unexpected cipherTextEncoding "${r}"`);
  const v = {
    iv: ut(d),
    ephemeralPK: ut(i),
    cipherText: b,
    mac: ut(g),
    wasString: n
  };
  return r && r !== "hex" && (v.cipherTextEncoding = r), v;
}
async function ob(e, t) {
  if (!t.ephemeralPK)
    throw new ng("Unable to get public key from cipher object. You might be trying to decrypt an unencrypted object.");
  const n = t.ephemeralPK;
  let r = Qh(e, n, !0);
  r = r.slice(1);
  const s = rb(r), o = nn(t.iv);
  let i;
  if (!t.cipherTextEncoding || t.cipherTextEncoding === "hex")
    i = nn(t.cipherText);
  else if (t.cipherTextEncoding === "base64")
    i = Iv(t.cipherText);
  else
    throw new Error(`Unexpected cipherTextEncoding "${t.cipherText}"`);
  const c = Ko(o, nn(n), i), u = nb(s.hmacKey, c), d = nn(t.mac);
  if (!Hk(d, u))
    throw new ng("Decryption failed: failure in MAC check");
  const h = await Pk(o, s.encryptionKey, i);
  return t.wasString ? Zc(h) : h;
}
function Fk(e, t) {
  const n = typeof t == "string" ? oa(t) : t, r = tb(e), s = Qw(n), o = qu(s, e);
  return {
    signature: ut(o),
    publicKey: r
  };
}
async function jk(e, t) {
  const n = Object.assign({}, t);
  let r;
  if (!n.publicKey) {
    if (!n.privateKey)
      throw new Error("Either public key or private key must be supplied for encryption.");
    n.publicKey = tb(n.privateKey);
  }
  const s = typeof n.wasString == "boolean" ? n.wasString : typeof e == "string", o = typeof e == "string" ? oa(e) : e, i = await Dk(n.publicKey, o, s, n.cipherTextEncoding);
  let c = JSON.stringify(i);
  if (n.sign) {
    typeof n.sign == "string" ? r = n.sign : r || (r = n.privateKey);
    const u = Fk(r, c), d = {
      signature: u.signature,
      publicKey: u.publicKey,
      cipherText: c
    };
    c = JSON.stringify(d);
  }
  return c;
}
function Rk(e, t) {
  const n = Object.assign({}, t);
  if (!n.privateKey)
    throw new Error("Private key is required for decryption.");
  try {
    const r = JSON.parse(e);
    return ob(n.privateKey, r);
  } catch (r) {
    throw r instanceof SyntaxError ? new Error("Failed to parse encrypted content JSON. The content may not be encrypted. If using getFile, try passing { decrypt: false }.") : r;
  }
}
var fr = {}, Ka = {}, Ir = {};
Object.defineProperty(Ir, "__esModule", { value: !0 });
Ir.decode = Ir.encode = Ir.unescape = Ir.escape = Ir.pad = void 0;
const sb = el;
function np(e) {
  return `${e}${"=".repeat(4 - (e.length % 4 || 4))}`;
}
Ir.pad = np;
function ib(e) {
  return e.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
Ir.escape = ib;
function ab(e) {
  return np(e).replace(/-/g, "+").replace(/_/g, "/");
}
Ir.unescape = ab;
function zk(e) {
  return ib((0, sb.fromByteArray)(new TextEncoder().encode(e)));
}
Ir.encode = zk;
function Vk(e) {
  return new TextDecoder().decode((0, sb.toByteArray)(np(ab(e))));
}
Ir.decode = Vk;
var Wu = {}, Ju = {}, cb = {}, uo = {}, Zu = {};
Object.defineProperty(Zu, "__esModule", { value: !0 });
Zu.crypto = void 0;
Zu.crypto = typeof globalThis == "object" && "crypto" in globalThis ? globalThis.crypto : void 0;
(function(e) {
  /*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
  Object.defineProperty(e, "__esModule", { value: !0 }), e.wrapXOFConstructorWithOpts = e.wrapConstructorWithOpts = e.wrapConstructor = e.Hash = e.nextTick = e.swap32IfBE = e.byteSwapIfBE = e.swap8IfBE = e.isLE = void 0, e.isBytes = n, e.anumber = r, e.abytes = s, e.ahash = o, e.aexists = i, e.aoutput = c, e.u8 = u, e.u32 = d, e.clean = h, e.createView = l, e.rotr = g, e.rotl = b, e.byteSwap = v, e.byteSwap32 = x, e.bytesToHex = H, e.hexToBytes = O, e.asyncLoop = ue, e.utf8ToBytes = ne, e.bytesToUtf8 = ee, e.toBytes = w, e.kdfInputToBytes = E, e.concatBytes = R, e.checkOpts = U, e.createHasher = Q, e.createOptHasher = ge, e.createXOFer = Le, e.randomBytes = Je;
  const t = Zu;
  function n(N) {
    return N instanceof Uint8Array || ArrayBuffer.isView(N) && N.constructor.name === "Uint8Array";
  }
  function r(N) {
    if (!Number.isSafeInteger(N) || N < 0)
      throw new Error("positive integer expected, got " + N);
  }
  function s(N, ...M) {
    if (!n(N))
      throw new Error("Uint8Array expected");
    if (M.length > 0 && !M.includes(N.length))
      throw new Error("Uint8Array expected of length " + M + ", got length=" + N.length);
  }
  function o(N) {
    if (typeof N != "function" || typeof N.create != "function")
      throw new Error("Hash should be wrapped by utils.createHasher");
    r(N.outputLen), r(N.blockLen);
  }
  function i(N, M = !0) {
    if (N.destroyed)
      throw new Error("Hash instance has been destroyed");
    if (M && N.finished)
      throw new Error("Hash#digest() has already been called");
  }
  function c(N, M) {
    s(N);
    const ce = M.outputLen;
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
    for (let M = 0; M < N.length; M++)
      N[M].fill(0);
  }
  function l(N) {
    return new DataView(N.buffer, N.byteOffset, N.byteLength);
  }
  function g(N, M) {
    return N << 32 - M | N >>> M;
  }
  function b(N, M) {
    return N << M | N >>> 32 - M >>> 0;
  }
  e.isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function v(N) {
    return N << 24 & 4278190080 | N << 8 & 16711680 | N >>> 8 & 65280 | N >>> 24 & 255;
  }
  e.swap8IfBE = e.isLE ? (N) => N : (N) => v(N), e.byteSwapIfBE = e.swap8IfBE;
  function x(N) {
    for (let M = 0; M < N.length; M++)
      N[M] = v(N[M]);
    return N;
  }
  e.swap32IfBE = e.isLE ? (N) => N : x;
  const L = /* @ts-ignore */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", j = /* @__PURE__ */ Array.from({ length: 256 }, (N, M) => M.toString(16).padStart(2, "0"));
  function H(N) {
    if (s(N), L)
      return N.toHex();
    let M = "";
    for (let ce = 0; ce < N.length; ce++)
      M += j[N[ce]];
    return M;
  }
  const $ = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
  function V(N) {
    if (N >= $._0 && N <= $._9)
      return N - $._0;
    if (N >= $.A && N <= $.F)
      return N - ($.A - 10);
    if (N >= $.a && N <= $.f)
      return N - ($.a - 10);
  }
  function O(N) {
    if (typeof N != "string")
      throw new Error("hex string expected, got " + typeof N);
    if (L)
      return Uint8Array.fromHex(N);
    const M = N.length, ce = M / 2;
    if (M % 2)
      throw new Error("hex string expected, got unpadded hex of length " + M);
    const _e = new Uint8Array(ce);
    for (let Be = 0, Ze = 0; Be < ce; Be++, Ze += 2) {
      const Yt = V(N.charCodeAt(Ze)), et = V(N.charCodeAt(Ze + 1));
      if (Yt === void 0 || et === void 0) {
        const ve = N[Ze] + N[Ze + 1];
        throw new Error('hex string expected, got non-hex character "' + ve + '" at index ' + Ze);
      }
      _e[Be] = Yt * 16 + et;
    }
    return _e;
  }
  const D = async () => {
  };
  e.nextTick = D;
  async function ue(N, M, ce) {
    let _e = Date.now();
    for (let Be = 0; Be < N; Be++) {
      ce(Be);
      const Ze = Date.now() - _e;
      Ze >= 0 && Ze < M || (await (0, e.nextTick)(), _e += Ze);
    }
  }
  function ne(N) {
    if (typeof N != "string")
      throw new Error("string expected");
    return new Uint8Array(new TextEncoder().encode(N));
  }
  function ee(N) {
    return new TextDecoder().decode(N);
  }
  function w(N) {
    return typeof N == "string" && (N = ne(N)), s(N), N;
  }
  function E(N) {
    return typeof N == "string" && (N = ne(N)), s(N), N;
  }
  function R(...N) {
    let M = 0;
    for (let _e = 0; _e < N.length; _e++) {
      const Be = N[_e];
      s(Be), M += Be.length;
    }
    const ce = new Uint8Array(M);
    for (let _e = 0, Be = 0; _e < N.length; _e++) {
      const Ze = N[_e];
      ce.set(Ze, Be), Be += Ze.length;
    }
    return ce;
  }
  function U(N, M) {
    if (M !== void 0 && {}.toString.call(M) !== "[object Object]")
      throw new Error("options should be object or undefined");
    return Object.assign(N, M);
  }
  class W {
  }
  e.Hash = W;
  function Q(N) {
    const M = (_e) => N().update(w(_e)).digest(), ce = N();
    return M.outputLen = ce.outputLen, M.blockLen = ce.blockLen, M.create = () => N(), M;
  }
  function ge(N) {
    const M = (_e, Be) => N(Be).update(w(_e)).digest(), ce = N({});
    return M.outputLen = ce.outputLen, M.blockLen = ce.blockLen, M.create = (_e) => N(_e), M;
  }
  function Le(N) {
    const M = (_e, Be) => N(Be).update(w(_e)).digest(), ce = N({});
    return M.outputLen = ce.outputLen, M.blockLen = ce.blockLen, M.create = (_e) => N(_e), M;
  }
  e.wrapConstructor = Q, e.wrapConstructorWithOpts = ge, e.wrapXOFConstructorWithOpts = Le;
  function Je(N = 32) {
    if (t.crypto && typeof t.crypto.getRandomValues == "function")
      return t.crypto.getRandomValues(new Uint8Array(N));
    if (t.crypto && typeof t.crypto.randomBytes == "function")
      return Uint8Array.from(t.crypto.randomBytes(N));
    throw new Error("crypto.getRandomValues must be defined");
  }
})(uo);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.hmac = e.HMAC = void 0;
  const t = uo;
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
})(cb);
var Kr = {}, yn = {}, Lr = {};
Object.defineProperty(Lr, "__esModule", { value: !0 });
Lr.SHA512_IV = Lr.SHA384_IV = Lr.SHA224_IV = Lr.SHA256_IV = Lr.HashMD = void 0;
Lr.setBigUint64 = lb;
Lr.Chi = Xk;
Lr.Maj = Gk;
const Uo = uo;
function lb(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
function Xk(e, t, n) {
  return e & t ^ ~e & n;
}
function Gk(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class Yk extends Uo.Hash {
  constructor(t, n, r, s) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.buffer = new Uint8Array(t), this.view = (0, Uo.createView)(this.buffer);
  }
  update(t) {
    (0, Uo.aexists)(this), t = (0, Uo.toBytes)(t), (0, Uo.abytes)(t);
    const { view: n, buffer: r, blockLen: s } = this, o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = (0, Uo.createView)(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    (0, Uo.aexists)(this), (0, Uo.aoutput)(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, (0, Uo.clean)(this.buffer.subarray(i)), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    lb(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = (0, Uo.createView)(t), u = this.outputLen;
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
Lr.HashMD = Yk;
Lr.SHA256_IV = Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);
Lr.SHA224_IV = Uint32Array.from([
  3238371032,
  914150663,
  812702999,
  4144912697,
  4290775857,
  1750603025,
  1694076839,
  3204075428
]);
Lr.SHA384_IV = Uint32Array.from([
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
Lr.SHA512_IV = Uint32Array.from([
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
var $t = {};
Object.defineProperty($t, "__esModule", { value: !0 });
$t.toBig = $t.shrSL = $t.shrSH = $t.rotrSL = $t.rotrSH = $t.rotrBL = $t.rotrBH = $t.rotr32L = $t.rotr32H = $t.rotlSL = $t.rotlSH = $t.rotlBL = $t.rotlBH = $t.add5L = $t.add5H = $t.add4L = $t.add4H = $t.add3L = $t.add3H = void 0;
$t.add = Ab;
$t.fromBig = rp;
$t.split = ub;
const Sl = /* @__PURE__ */ BigInt(2 ** 32 - 1), Ff = /* @__PURE__ */ BigInt(32);
function rp(e, t = !1) {
  return t ? { h: Number(e & Sl), l: Number(e >> Ff & Sl) } : { h: Number(e >> Ff & Sl) | 0, l: Number(e & Sl) | 0 };
}
function ub(e, t = !1) {
  const n = e.length;
  let r = new Uint32Array(n), s = new Uint32Array(n);
  for (let o = 0; o < n; o++) {
    const { h: i, l: c } = rp(e[o], t);
    [r[o], s[o]] = [i, c];
  }
  return [r, s];
}
const db = (e, t) => BigInt(e >>> 0) << Ff | BigInt(t >>> 0);
$t.toBig = db;
const fb = (e, t, n) => e >>> n;
$t.shrSH = fb;
const hb = (e, t, n) => e << 32 - n | t >>> n;
$t.shrSL = hb;
const pb = (e, t, n) => e >>> n | t << 32 - n;
$t.rotrSH = pb;
const gb = (e, t, n) => e << 32 - n | t >>> n;
$t.rotrSL = gb;
const yb = (e, t, n) => e << 64 - n | t >>> n - 32;
$t.rotrBH = yb;
const mb = (e, t, n) => e >>> n - 32 | t << 64 - n;
$t.rotrBL = mb;
const wb = (e, t) => t;
$t.rotr32H = wb;
const bb = (e, t) => e;
$t.rotr32L = bb;
const Sb = (e, t, n) => e << n | t >>> 32 - n;
$t.rotlSH = Sb;
const xb = (e, t, n) => t << n | e >>> 32 - n;
$t.rotlSL = xb;
const vb = (e, t, n) => t << n - 32 | e >>> 64 - n;
$t.rotlBH = vb;
const kb = (e, t, n) => e << n - 32 | t >>> 64 - n;
$t.rotlBL = kb;
function Ab(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const Eb = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0);
$t.add3L = Eb;
const $b = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0;
$t.add3H = $b;
const Ib = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0);
$t.add4L = Ib;
const Lb = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0;
$t.add4H = Lb;
const Cb = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0);
$t.add5L = Cb;
const Tb = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0;
$t.add5H = Tb;
const qk = {
  fromBig: rp,
  split: ub,
  toBig: db,
  shrSH: fb,
  shrSL: hb,
  rotrSH: pb,
  rotrSL: gb,
  rotrBH: yb,
  rotrBL: mb,
  rotr32H: wb,
  rotr32L: bb,
  rotlSH: Sb,
  rotlSL: xb,
  rotlBH: vb,
  rotlBL: kb,
  add: Ab,
  add3L: Eb,
  add3H: $b,
  add4L: Ib,
  add4H: Lb,
  add5H: Tb,
  add5L: Cb
};
$t.default = qk;
Object.defineProperty(yn, "__esModule", { value: !0 });
yn.sha512_224 = yn.sha512_256 = yn.sha384 = yn.sha512 = yn.sha224 = yn.sha256 = yn.SHA512_256 = yn.SHA512_224 = yn.SHA384 = yn.SHA512 = yn.SHA224 = yn.SHA256 = void 0;
const lt = Lr, Ht = $t, Xn = uo, Kk = /* @__PURE__ */ Uint32Array.from([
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
]), Ms = /* @__PURE__ */ new Uint32Array(64);
let op = class extends lt.HashMD {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = lt.SHA256_IV[0] | 0, this.B = lt.SHA256_IV[1] | 0, this.C = lt.SHA256_IV[2] | 0, this.D = lt.SHA256_IV[3] | 0, this.E = lt.SHA256_IV[4] | 0, this.F = lt.SHA256_IV[5] | 0, this.G = lt.SHA256_IV[6] | 0, this.H = lt.SHA256_IV[7] | 0;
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
      Ms[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ms[l - 15], b = Ms[l - 2], v = (0, Xn.rotr)(g, 7) ^ (0, Xn.rotr)(g, 18) ^ g >>> 3, x = (0, Xn.rotr)(b, 17) ^ (0, Xn.rotr)(b, 19) ^ b >>> 10;
      Ms[l] = x + Ms[l - 7] + v + Ms[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = (0, Xn.rotr)(c, 6) ^ (0, Xn.rotr)(c, 11) ^ (0, Xn.rotr)(c, 25), b = h + g + (0, lt.Chi)(c, u, d) + Kk[l] + Ms[l] | 0, x = ((0, Xn.rotr)(r, 2) ^ (0, Xn.rotr)(r, 13) ^ (0, Xn.rotr)(r, 22)) + (0, lt.Maj)(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    (0, Xn.clean)(Ms);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), (0, Xn.clean)(this.buffer);
  }
};
yn.SHA256 = op;
let Nb = class extends op {
  constructor() {
    super(28), this.A = lt.SHA224_IV[0] | 0, this.B = lt.SHA224_IV[1] | 0, this.C = lt.SHA224_IV[2] | 0, this.D = lt.SHA224_IV[3] | 0, this.E = lt.SHA224_IV[4] | 0, this.F = lt.SHA224_IV[5] | 0, this.G = lt.SHA224_IV[6] | 0, this.H = lt.SHA224_IV[7] | 0;
  }
};
yn.SHA224 = Nb;
const Bb = Ht.split([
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
].map((e) => BigInt(e))), Wk = Bb[0], Jk = Bb[1], Ps = /* @__PURE__ */ new Uint32Array(80), Hs = /* @__PURE__ */ new Uint32Array(80);
let tl = class extends lt.HashMD {
  constructor(t = 64) {
    super(128, t, 16, !1), this.Ah = lt.SHA512_IV[0] | 0, this.Al = lt.SHA512_IV[1] | 0, this.Bh = lt.SHA512_IV[2] | 0, this.Bl = lt.SHA512_IV[3] | 0, this.Ch = lt.SHA512_IV[4] | 0, this.Cl = lt.SHA512_IV[5] | 0, this.Dh = lt.SHA512_IV[6] | 0, this.Dl = lt.SHA512_IV[7] | 0, this.Eh = lt.SHA512_IV[8] | 0, this.El = lt.SHA512_IV[9] | 0, this.Fh = lt.SHA512_IV[10] | 0, this.Fl = lt.SHA512_IV[11] | 0, this.Gh = lt.SHA512_IV[12] | 0, this.Gl = lt.SHA512_IV[13] | 0, this.Hh = lt.SHA512_IV[14] | 0, this.Hl = lt.SHA512_IV[15] | 0;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      Ps[$] = t.getUint32(n), Hs[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = Ps[$ - 15] | 0, O = Hs[$ - 15] | 0, D = Ht.rotrSH(V, O, 1) ^ Ht.rotrSH(V, O, 8) ^ Ht.shrSH(V, O, 7), ue = Ht.rotrSL(V, O, 1) ^ Ht.rotrSL(V, O, 8) ^ Ht.shrSL(V, O, 7), ne = Ps[$ - 2] | 0, ee = Hs[$ - 2] | 0, w = Ht.rotrSH(ne, ee, 19) ^ Ht.rotrBH(ne, ee, 61) ^ Ht.shrSH(ne, ee, 6), E = Ht.rotrSL(ne, ee, 19) ^ Ht.rotrBL(ne, ee, 61) ^ Ht.shrSL(ne, ee, 6), R = Ht.add4L(ue, E, Hs[$ - 7], Hs[$ - 16]), U = Ht.add4H(R, D, w, Ps[$ - 7], Ps[$ - 16]);
      Ps[$] = U | 0, Hs[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Ht.rotrSH(l, g, 14) ^ Ht.rotrSH(l, g, 18) ^ Ht.rotrBH(l, g, 41), O = Ht.rotrSL(l, g, 14) ^ Ht.rotrSL(l, g, 18) ^ Ht.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Ht.add5L(H, O, ue, Jk[$], Hs[$]), ee = Ht.add5H(ne, j, V, D, Wk[$], Ps[$]), w = ne | 0, E = Ht.rotrSH(r, s, 28) ^ Ht.rotrBH(r, s, 34) ^ Ht.rotrBH(r, s, 39), R = Ht.rotrSL(r, s, 28) ^ Ht.rotrBL(r, s, 34) ^ Ht.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Ht.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ht.add3L(w, R, W);
      r = Ht.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Ht.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ht.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ht.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ht.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Ht.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Ht.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Ht.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Ht.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    (0, Xn.clean)(Ps, Hs);
  }
  destroy() {
    (0, Xn.clean)(this.buffer), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
};
yn.SHA512 = tl;
let _b = class extends tl {
  constructor() {
    super(48), this.Ah = lt.SHA384_IV[0] | 0, this.Al = lt.SHA384_IV[1] | 0, this.Bh = lt.SHA384_IV[2] | 0, this.Bl = lt.SHA384_IV[3] | 0, this.Ch = lt.SHA384_IV[4] | 0, this.Cl = lt.SHA384_IV[5] | 0, this.Dh = lt.SHA384_IV[6] | 0, this.Dl = lt.SHA384_IV[7] | 0, this.Eh = lt.SHA384_IV[8] | 0, this.El = lt.SHA384_IV[9] | 0, this.Fh = lt.SHA384_IV[10] | 0, this.Fl = lt.SHA384_IV[11] | 0, this.Gh = lt.SHA384_IV[12] | 0, this.Gl = lt.SHA384_IV[13] | 0, this.Hh = lt.SHA384_IV[14] | 0, this.Hl = lt.SHA384_IV[15] | 0;
  }
};
yn.SHA384 = _b;
const yr = /* @__PURE__ */ Uint32Array.from([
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
]), mr = /* @__PURE__ */ Uint32Array.from([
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
let Mb = class extends tl {
  constructor() {
    super(28), this.Ah = yr[0] | 0, this.Al = yr[1] | 0, this.Bh = yr[2] | 0, this.Bl = yr[3] | 0, this.Ch = yr[4] | 0, this.Cl = yr[5] | 0, this.Dh = yr[6] | 0, this.Dl = yr[7] | 0, this.Eh = yr[8] | 0, this.El = yr[9] | 0, this.Fh = yr[10] | 0, this.Fl = yr[11] | 0, this.Gh = yr[12] | 0, this.Gl = yr[13] | 0, this.Hh = yr[14] | 0, this.Hl = yr[15] | 0;
  }
};
yn.SHA512_224 = Mb;
let Pb = class extends tl {
  constructor() {
    super(32), this.Ah = mr[0] | 0, this.Al = mr[1] | 0, this.Bh = mr[2] | 0, this.Bl = mr[3] | 0, this.Ch = mr[4] | 0, this.Cl = mr[5] | 0, this.Dh = mr[6] | 0, this.Dl = mr[7] | 0, this.Eh = mr[8] | 0, this.El = mr[9] | 0, this.Fh = mr[10] | 0, this.Fl = mr[11] | 0, this.Gh = mr[12] | 0, this.Gl = mr[13] | 0, this.Hh = mr[14] | 0, this.Hl = mr[15] | 0;
  }
};
yn.SHA512_256 = Pb;
yn.sha256 = (0, Xn.createHasher)(() => new op());
yn.sha224 = (0, Xn.createHasher)(() => new Nb());
yn.sha512 = (0, Xn.createHasher)(() => new tl());
yn.sha384 = (0, Xn.createHasher)(() => new _b());
yn.sha512_256 = (0, Xn.createHasher)(() => new Pb());
yn.sha512_224 = (0, Xn.createHasher)(() => new Mb());
Object.defineProperty(Kr, "__esModule", { value: !0 });
Kr.sha224 = Kr.SHA224 = ed = Kr.sha256 = Kr.SHA256 = void 0;
const Qu = yn;
Kr.SHA256 = Qu.SHA256;
var ed = Kr.sha256 = Qu.sha256;
Kr.SHA224 = Qu.SHA224;
Kr.sha224 = Qu.sha224;
const Zk = /* @__PURE__ */ bw($v);
var Wa = {};
Object.defineProperty(Wa, "__esModule", { value: !0 });
Wa.joseToDer = Wa.derToJose = void 0;
const Hb = el, Ob = Ir;
function Dd(e) {
  return (e / 8 | 0) + (e % 8 === 0 ? 0 : 1);
}
const Qk = {
  ES256: Dd(256),
  ES384: Dd(384),
  ES512: Dd(521)
};
function Ub(e) {
  const t = Qk[e];
  if (t)
    return t;
  throw new Error(`Unknown algorithm "${e}"`);
}
const xu = 128, Db = 0, eA = 32, tA = 16, nA = 2, Fb = tA | eA | Db << 6, vu = nA | Db << 6;
function jb(e) {
  if (e instanceof Uint8Array)
    return e;
  if (typeof e == "string")
    return (0, Hb.toByteArray)((0, Ob.pad)(e));
  throw new TypeError("ECDSA signature must be a Base64 string or a Uint8Array");
}
function rA(e, t) {
  const n = jb(e), r = Ub(t), s = r + 1, o = n.length;
  let i = 0;
  if (n[i++] !== Fb)
    throw new Error('Could not find expected "seq"');
  let c = n[i++];
  if (c === (xu | 1) && (c = n[i++]), o - i < c)
    throw new Error(`"seq" specified length of "${c}", only "${o - i}" remaining`);
  if (n[i++] !== vu)
    throw new Error('Could not find expected "int" for "r"');
  const u = n[i++];
  if (o - i - 2 < u)
    throw new Error(`"r" specified length of "${u}", only "${o - i - 2}" available`);
  if (s < u)
    throw new Error(`"r" specified length of "${u}", max of "${s}" is acceptable`);
  const d = i;
  if (i += u, n[i++] !== vu)
    throw new Error('Could not find expected "int" for "s"');
  const h = n[i++];
  if (o - i !== h)
    throw new Error(`"s" specified length of "${h}", expected "${o - i}"`);
  if (s < h)
    throw new Error(`"s" specified length of "${h}", max of "${s}" is acceptable`);
  const l = i;
  if (i += h, i !== o)
    throw new Error(`Expected to consume entire array, but "${o - i}" bytes remain`);
  const g = r - u, b = r - h, v = new Uint8Array(g + u + b + h);
  for (i = 0; i < g; ++i)
    v[i] = 0;
  v.set(n.subarray(d + Math.max(-g, 0), d + u), i), i = r;
  for (const x = i; i < x + b; ++i)
    v[i] = 0;
  return v.set(n.subarray(l + Math.max(-b, 0), l + h), i), (0, Ob.escape)((0, Hb.fromByteArray)(v));
}
Wa.derToJose = rA;
function gg(e, t, n) {
  let r = 0;
  for (; t + r < n && e[t + r] === 0; )
    ++r;
  return e[t + r] >= xu && --r, r;
}
function oA(e, t) {
  e = jb(e);
  const n = Ub(t), r = e.length;
  if (r !== n * 2)
    throw new TypeError(`"${t}" signatures must be "${n * 2}" bytes, saw "${r}"`);
  const s = gg(e, 0, n), o = gg(e, n, e.length), i = n - s, c = n - o, u = 2 + i + 1 + 1 + c, d = u < xu, h = new Uint8Array((d ? 2 : 3) + u);
  let l = 0;
  return h[l++] = Fb, d ? h[l++] = u : (h[l++] = xu | 1, h[l++] = u & 255), h[l++] = vu, h[l++] = i, s < 0 ? (h[l++] = 0, h.set(e.subarray(0, n), l), l += n) : (h.set(e.subarray(s, n), l), l += n - s), h[l++] = vu, h[l++] = c, o < 0 ? (h[l++] = 0, h.set(e.subarray(n), l)) : h.set(e.subarray(n + o), l), h;
}
Wa.joseToDer = oA;
var gs = {};
Object.defineProperty(gs, "__esModule", { value: !0 });
gs.InvalidTokenError = gs.MissingParametersError = void 0;
class sA extends Error {
  constructor(t) {
    super(), this.name = "MissingParametersError", this.message = t || "";
  }
}
gs.MissingParametersError = sA;
class iA extends Error {
  constructor(t) {
    super(), this.name = "InvalidTokenError", this.message = t || "";
  }
}
gs.InvalidTokenError = iA;
Object.defineProperty(Ju, "__esModule", { value: !0 });
Ju.SECP256K1Client = void 0;
const aA = cb, cA = Kr, su = Zk, yg = Wa, mg = gs, wg = uo;
su.utils.hmacSha256Sync = (e, ...t) => {
  const n = aA.hmac.create(cA.sha256, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
class Rb {
  static derivePublicKey(t, n = !0) {
    return t.length === 66 && (t = t.slice(0, 64)), t.length < 64 && (t = t.padStart(64, "0")), (0, wg.bytesToHex)(su.getPublicKey(t, n));
  }
  static signHash(t, n, r = "jose") {
    if (!t || !n)
      throw new mg.MissingParametersError("a signing input hash and private key are all required");
    const s = su.signSync(t, n.slice(0, 64), {
      der: !0,
      canonical: !1
    });
    if (r === "der")
      return (0, wg.bytesToHex)(s);
    if (r === "jose")
      return (0, yg.derToJose)(s, "ES256");
    throw Error("Invalid signature format");
  }
  static loadSignature(t) {
    return (0, yg.joseToDer)(t, "ES256");
  }
  static verifyHash(t, n, r) {
    if (!t || !n || !r)
      throw new mg.MissingParametersError("a signing input hash, der signature, and public key are all required");
    return su.verify(n, t, r, { strict: !1 });
  }
}
Ju.SECP256K1Client = Rb;
Rb.algorithmName = "ES256K";
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.cryptoClients = e.SECP256K1Client = void 0;
  const t = Ju;
  Object.defineProperty(e, "SECP256K1Client", { enumerable: !0, get: function() {
    return t.SECP256K1Client;
  } });
  const n = {
    ES256K: t.SECP256K1Client
  };
  e.cryptoClients = n;
})(Wu);
var Yi = {};
const lA = /* @__PURE__ */ bw(_w);
var uA = Tr && Tr.__awaiter || function(e, t, n, r) {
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
Object.defineProperty(Yi, "__esModule", { value: !0 });
Yi.hashSha256Async = Yi.hashSha256 = void 0;
const dA = Kr;
function zb(e) {
  return (0, dA.sha256)(e);
}
Yi.hashSha256 = zb;
function fA(e) {
  return uA(this, void 0, void 0, function* () {
    try {
      if (typeof crypto < "u" && typeof crypto.subtle < "u") {
        const n = typeof e == "string" ? new TextEncoder().encode(e) : e, r = yield crypto.subtle.digest("SHA-256", n);
        return new Uint8Array(r);
      } else {
        const n = lA;
        if (!n.createHash)
          throw new Error("`crypto` module does not contain `createHash`");
        return Promise.resolve(n.createHash("sha256").update(e).digest());
      }
    } catch (t) {
      return console.log(t), console.log('Crypto lib not found. Neither the global `crypto.subtle` Web Crypto API, nor the or the Node.js `require("crypto").createHash` module is available. Falling back to JS implementation.'), Promise.resolve(zb(e));
    }
  });
}
Yi.hashSha256Async = fA;
var hA = Tr && Tr.__awaiter || function(e, t, n, r) {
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
Object.defineProperty(Ka, "__esModule", { value: !0 });
Ka.TokenSigner = Ka.createUnsecuredToken = void 0;
const jf = Ir, bg = Wu, pA = gs, Sg = Yi;
function Rf(e, t) {
  const n = [], r = jf.encode(JSON.stringify(t));
  n.push(r);
  const s = jf.encode(JSON.stringify(e));
  return n.push(s), n.join(".");
}
function gA(e) {
  return Rf(e, { typ: "JWT", alg: "none" }) + ".";
}
Ka.createUnsecuredToken = gA;
class yA {
  constructor(t, n) {
    if (!(t && n))
      throw new pA.MissingParametersError("a signing algorithm and private key are required");
    if (typeof t != "string")
      throw new Error("signing algorithm parameter must be a string");
    if (t = t.toUpperCase(), !bg.cryptoClients.hasOwnProperty(t))
      throw new Error("invalid signing algorithm");
    this.tokenType = "JWT", this.cryptoClient = bg.cryptoClients[t], this.rawPrivateKey = n;
  }
  header(t = {}) {
    const n = { typ: this.tokenType, alg: this.cryptoClient.algorithmName };
    return Object.assign({}, n, t);
  }
  sign(t, n = !1, r = {}) {
    const s = this.header(r), o = Rf(t, s), i = (0, Sg.hashSha256)(o);
    return this.createWithSignedHash(t, n, s, o, i);
  }
  signAsync(t, n = !1, r = {}) {
    return hA(this, void 0, void 0, function* () {
      const s = this.header(r), o = Rf(t, s), i = yield (0, Sg.hashSha256Async)(o);
      return this.createWithSignedHash(t, n, s, o, i);
    });
  }
  createWithSignedHash(t, n, r, s, o) {
    const i = this.cryptoClient.signHash(o, this.rawPrivateKey);
    return n ? {
      header: [jf.encode(JSON.stringify(r))],
      payload: JSON.stringify(t),
      signature: [i]
    } : [s, i].join(".");
  }
}
Ka.TokenSigner = yA;
var td = {};
Object.defineProperty(td, "__esModule", { value: !0 });
td.TokenVerifier = void 0;
const mA = Ir, xg = Wu, wA = gs, xl = Yi;
class bA {
  constructor(t, n) {
    if (!(t && n))
      throw new wA.MissingParametersError("a signing algorithm and public key are required");
    if (typeof t != "string")
      throw "signing algorithm parameter must be a string";
    if (t = t.toUpperCase(), !xg.cryptoClients.hasOwnProperty(t))
      throw "invalid signing algorithm";
    this.tokenType = "JWT", this.cryptoClient = xg.cryptoClients[t], this.rawPublicKey = n;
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
      return (0, xl.hashSha256Async)(s).then((i) => o(i));
    {
      const i = (0, xl.hashSha256)(s);
      return o(i);
    }
  }
  verifyExpanded(t, n) {
    const r = [t.header.join("."), mA.encode(t.payload)].join(".");
    let s = !0;
    const o = (i) => (t.signature.map((c) => {
      const u = this.cryptoClient.loadSignature(c);
      this.cryptoClient.verifyHash(i, u, this.rawPublicKey) || (s = !1);
    }), s);
    if (n)
      return (0, xl.hashSha256Async)(r).then((i) => o(i));
    {
      const i = (0, xl.hashSha256)(r);
      return o(i);
    }
  }
}
td.TokenVerifier = bA;
var nd = {};
Object.defineProperty(nd, "__esModule", { value: !0 });
nd.decodeToken = void 0;
const vl = Ir;
function SA(e) {
  if (typeof e == "string") {
    const t = e.split("."), n = JSON.parse(vl.decode(t[0])), r = JSON.parse(vl.decode(t[1])), s = t[2];
    return {
      header: n,
      payload: r,
      signature: s
    };
  } else if (typeof e == "object") {
    if (typeof e.payload != "string")
      throw new Error("Expected token payload to be a base64 or json string");
    let t = e.payload;
    e.payload[0] !== "{" && (t = vl.decode(t));
    const n = [];
    return e.header.map((r) => {
      const s = JSON.parse(vl.decode(r));
      n.push(s);
    }), {
      header: n,
      payload: JSON.parse(t),
      signature: e.signature
    };
  }
}
nd.decodeToken = SA;
(function(e) {
  var t = Tr && Tr.__createBinding || (Object.create ? function(r, s, o, i) {
    i === void 0 && (i = o);
    var c = Object.getOwnPropertyDescriptor(s, o);
    (!c || ("get" in c ? !s.__esModule : c.writable || c.configurable)) && (c = { enumerable: !0, get: function() {
      return s[o];
    } }), Object.defineProperty(r, i, c);
  } : function(r, s, o, i) {
    i === void 0 && (i = o), r[i] = s[o];
  }), n = Tr && Tr.__exportStar || function(r, s) {
    for (var o in r) o !== "default" && !Object.prototype.hasOwnProperty.call(s, o) && t(s, r, o);
  };
  Object.defineProperty(e, "__esModule", { value: !0 }), n(Ka, e), n(td, e), n(nd, e), n(gs, e), n(Wu, e);
})(fr);
function xA(e) {
  return `did:btc-addr:${e}`;
}
function vA(e) {
  const t = e.split(":");
  if (t.length !== 3)
    throw new tg("Decentralized IDs must have 3 parts");
  if (t[0].toLowerCase() !== "did")
    throw new tg('Decentralized IDs must start with "did"');
  return t[1].toLowerCase();
}
function Vb(e) {
  if (e)
    return vA(e) === "btc-addr" ? e.split(":")[2] : void 0;
}
const kA = "1.4.0";
function AA() {
  return Nk();
}
function EA(e, t, n, r = kw.slice(), s, o = Lx().getTime(), i = {}) {
  const c = (b) => {
    const v = Xh("location", {
      throwIfUnavailable: !0,
      usageDesc: `makeAuthRequest([${b}=undefined])`
    });
    return v == null ? void 0 : v.origin;
  };
  t || (t = `${c("redirectURI")}/`), n || (n = `${c("manifestURI")}/manifest.json`), s || (s = c("appDomain"));
  const u = Object.assign({}, i, {
    jti: Tx(),
    iat: Math.floor((/* @__PURE__ */ new Date()).getTime() / 1e3),
    exp: Math.floor(o / 1e3),
    iss: null,
    public_keys: [],
    domain_name: s,
    manifest_uri: n,
    redirect_uri: t,
    version: kA,
    do_not_include_profile: !0,
    supports_hub_url: !0,
    scopes: r
  }), d = fr.SECP256K1Client.derivePublicKey(e);
  u.public_keys = [d];
  const h = eb(d);
  return u.iss = xA(h), new fr.TokenSigner("ES256k", e).sign(u);
}
async function vg(e, t) {
  const n = Zc(nn(t)), r = JSON.parse(n), s = await ob(e, r);
  if (typeof s != "string")
    throw new Error("Unable to correctly decrypt private key");
  return s;
}
function $A(e) {
  const t = fr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys;
  if (n.length === 1) {
    const r = n[0];
    try {
      return new fr.TokenVerifier("ES256k", r).verify(e);
    } catch {
      return !1;
    }
  } else
    throw new Error("Multiple public keys are not supported");
}
function IA(e) {
  const t = fr.decodeToken(e).payload;
  if (typeof t == "string")
    throw new Error("Unexpected token payload type of string");
  const n = t.public_keys, r = Vb(t.iss);
  if (n.length === 1) {
    if (eb(n[0]) === r)
      return !0;
  } else
    throw new Error("Multiple public keys are not supported");
  return !1;
}
function LA(e) {
  const t = fr.decodeToken(e).payload;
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
function CA(e) {
  const t = fr.decodeToken(e).payload;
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
function TA(e) {
  const t = [
    CA(e),
    LA(e),
    $A(e),
    IA(e)
  ];
  return Promise.resolve(t.every((n) => n));
}
const kg = "1.0.0";
class li {
  constructor(t) {
    this.version = kg, this.userData = t.userData, this.transitKey = t.transitKey, this.etags = t.etags ? t.etags : {};
  }
  static fromJSON(t) {
    if (t.version !== kg)
      throw new Mf(`JSON data version ${t.version} not supported by SessionData`);
    const n = {
      coreNode: t.coreNode,
      userData: t.userData,
      transitKey: t.transitKey,
      etags: t.etags
    };
    return new li(n);
  }
  toString() {
    return JSON.stringify(this);
  }
}
class Xb {
  constructor(t) {
    if (t) {
      const n = new li(t);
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
class Ag extends Xb {
  constructor(t) {
    super(t), this.sessionData || this.setSessionData(new li({}));
  }
  getSessionData() {
    if (!this.sessionData)
      throw new Aw("No session data was found.");
    return this.sessionData;
  }
  setSessionData(t) {
    return this.sessionData = t, !0;
  }
  deleteSessionData() {
    return this.setSessionData(new li({})), !0;
  }
}
class Eg extends Xb {
  constructor(t) {
    if (super(t), t && t.storeOptions && t.storeOptions.localStorageKey && typeof t.storeOptions.localStorageKey == "string" ? this.key = t.storeOptions.localStorageKey : this.key = Ex, !localStorage.getItem(this.key)) {
      const r = new li({});
      this.setSessionData(r);
    }
  }
  getSessionData() {
    const t = localStorage.getItem(this.key);
    if (!t)
      throw new Aw("No session data was found in localStorage");
    const n = JSON.parse(t);
    return li.fromJSON(n);
  }
  setSessionData(t) {
    return localStorage.setItem(this.key, t.toString()), !0;
  }
  deleteSessionData() {
    return localStorage.removeItem(this.key), this.setSessionData(new li({})), !0;
  }
}
var Fc;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Fc || (Fc = {}));
var ku;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(ku || (ku = {}));
Fc.Mainnet;
var hs;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(hs || (hs = {}));
var Xo;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Xo || (Xo = {}));
hs.Mainnet;
const Gb = {
  chainId: Fc.Mainnet,
  transactionVersion: hs.Mainnet,
  peerNetworkId: ku.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Xo.MainnetSingleSig,
    multiSig: Xo.MainnetMultiSig
  },
  client: { baseUrl: Ew }
}, zf = {
  chainId: Fc.Testnet,
  transactionVersion: hs.Testnet,
  peerNetworkId: ku.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Xo.TestnetSingleSig,
    multiSig: Xo.TestnetMultiSig
  },
  client: { baseUrl: $w }
}, iu = {
  ...zf,
  addressVersion: { ...zf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Iw }
}, NA = {
  ...iu,
  addressVersion: { ...iu.addressVersion },
  client: { ...iu.client }
};
function BA(e) {
  switch (e) {
    case "mainnet":
      return Gb;
    case "testnet":
      return zf;
    case "devnet":
      return iu;
    case "mocknet":
      return NA;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function Yb(e) {
  return typeof e == "string" ? BA(e) : e;
}
var $g;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})($g || ($g = {}));
var Ig;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Ig || (Ig = {}));
var vo;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(vo || (vo = {}));
const Fd = ["onChainOnly", "offChainOnly", "any"];
Fd[0] + "", vo.OnChainOnly, Fd[1] + "", vo.OffChainOnly, Fd[2] + "", vo.Any, vo.OnChainOnly + "", vo.OnChainOnly, vo.OffChainOnly + "", vo.OffChainOnly, vo.Any + "", vo.Any;
var Lg;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Lg || (Lg = {}));
var Cg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(Cg || (Cg = {}));
var Tg;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Tg || (Tg = {}));
var ds;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(ds || (ds = {}));
var Ng;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Ng || (Ng = {}));
var Bg;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(Bg || (Bg = {}));
var _g;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(_g || (_g = {}));
var Mg;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(Mg || (Mg = {}));
var Pg;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Pg || (Pg = {}));
var Hg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Hg || (Hg = {}));
var Og;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(Og || (Og = {}));
var Ug;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Ug || (Ug = {}));
var Dg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(Dg || (Dg = {}));
function Vf(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function _A(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function qb(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function MA(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  Vf(e.outputLen), Vf(e.blockLen);
}
function PA(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function HA(e, t) {
  qb(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Mi = {
  number: Vf,
  bool: _A,
  bytes: qb,
  hash: MA,
  exists: PA,
  output: HA
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const jd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Do = (e, t) => e << 32 - t | e >>> t, OA = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!OA)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function UA(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function sp(e) {
  if (typeof e == "string" && (e = UA(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Kb = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ia(e) {
  const t = (r) => e().update(sp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let Wb = class extends Kb {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Mi.hash(t);
    const r = sp(n);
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
    return Mi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Mi.exists(this), Mi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const Jb = (e, t, n) => new Wb(e, t).update(n).digest();
Jb.create = (e, t) => new Wb(e, t);
function DA(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let ip = class extends Kb {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = jd(this.buffer);
  }
  update(t) {
    Mi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = sp(t);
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
    Mi.exists(this), Mi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    DA(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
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
const FA = (e, t, n) => e & t ^ ~e & n, jA = (e, t, n) => e & t ^ e & n ^ t & n, RA = new Uint32Array([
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
let Zb = class extends ip {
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
      const g = Us[l - 15], b = Us[l - 2], v = Do(g, 7) ^ Do(g, 18) ^ g >>> 3, x = Do(b, 17) ^ Do(b, 19) ^ b >>> 10;
      Us[l] = x + Us[l - 7] + v + Us[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = Do(c, 6) ^ Do(c, 11) ^ Do(c, 25), b = h + g + FA(c, u, d) + RA[l] + Us[l] | 0, x = (Do(r, 2) ^ Do(r, 13) ^ Do(r, 22)) + jA(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Us.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, zA = class extends Zb {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const Qb = ia(() => new Zb());
ia(() => new zA());
var aa = {}, ap = {};
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32decode = e.c32normalize = e.c32encode = e.c32 = void 0;
  const t = uo;
  e.c32 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  const n = "0123456789abcdef";
  function r(i, c) {
    if (!i.match(/^[0-9a-fA-F]*$/))
      throw new Error("Not a hex-encoded string");
    i.length % 2 !== 0 && (i = `0${i}`), i = i.toLowerCase();
    let u = [], d = 0;
    for (let b = i.length - 1; b >= 0; b--)
      if (d < 4) {
        const v = n.indexOf(i[b]) >> d;
        let x = 0;
        b !== 0 && (x = n.indexOf(i[b - 1]));
        const L = 1 + d, j = x % (1 << L) << 5 - L, H = e.c32[v + j];
        d = L, u.unshift(H);
      } else
        d = 0;
    let h = 0;
    for (let b = 0; b < u.length && u[b] === "0"; b++)
      h++;
    u = u.slice(h);
    const l = new TextDecoder().decode((0, t.hexToBytes)(i)).match(/^\u0000*/), g = l ? l[0].length : 0;
    for (let b = 0; b < g; b++)
      u.unshift(e.c32[0]);
    if (c) {
      const b = c - u.length;
      for (let v = 0; v < b; v++)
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
    let h = [], l = 0, g = 0;
    for (let x = i.length - 1; x >= 0; x--) {
      g === 4 && (h.unshift(n[l]), g = 0, l = 0);
      const j = (e.c32.indexOf(i[x]) << g) + l, H = n[j % 16];
      if (g += 1, l = j >> 4, l > 1 << g)
        throw new Error("Panic error in decoding.");
      h.unshift(H);
    }
    h.unshift(n[l]), h.length % 2 === 1 && h.unshift("0");
    let b = 0;
    for (let x = 0; x < h.length && h[x] === "0"; x++)
      b++;
    h = h.slice(b - b % 2);
    let v = h.join("");
    for (let x = 0; x < d; x++)
      v = `00${v}`;
    if (c) {
      const x = c * 2 - v.length;
      for (let L = 0; L < x; L += 2)
        v = `00${v}`;
    }
    return v;
  }
  e.c32decode = o;
})(ap);
var qi = {};
Object.defineProperty(qi, "__esModule", { value: !0 });
qi.c32checkDecode = qi.c32checkEncode = void 0;
const Fg = Kr, jg = uo, Bc = ap;
function e1(e) {
  const t = (0, Fg.sha256)((0, Fg.sha256)((0, jg.hexToBytes)(e)));
  return (0, jg.bytesToHex)(t.slice(0, 4));
}
function VA(e, t) {
  if (e < 0 || e >= 32)
    throw new Error("Invalid version (must be between 0 and 31)");
  if (!t.match(/^[0-9a-fA-F]*$/))
    throw new Error("Invalid data (not a hex string)");
  t = t.toLowerCase(), t.length % 2 !== 0 && (t = `0${t}`);
  let n = e.toString(16);
  n.length === 1 && (n = `0${n}`);
  const r = e1(`${n}${t}`), s = (0, Bc.c32encode)(`${t}${r}`);
  return `${Bc.c32[e]}${s}`;
}
qi.c32checkEncode = VA;
function XA(e) {
  e = (0, Bc.c32normalize)(e);
  const t = (0, Bc.c32decode)(e.slice(1)), n = e[0], r = Bc.c32.indexOf(n), s = t.slice(-8);
  let o = r.toString(16);
  if (o.length === 1 && (o = `0${o}`), e1(`${o}${t.substring(0, t.length - 8)}`) !== s)
    throw new Error("Invalid c32check string: checksum mismatch");
  return [r, t.substring(0, t.length - 8)];
}
qi.c32checkDecode = XA;
var t1 = {}, Ja = {};
Object.defineProperty(Ja, "__esModule", { value: !0 });
Ja.decode = Ja.encode = void 0;
const Au = Kr, Rg = uo, n1 = Kw, r1 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function GA(e, t = "00") {
  const n = typeof e == "string" ? (0, Rg.hexToBytes)(e) : e, r = typeof t == "string" ? (0, Rg.hexToBytes)(t) : e;
  if (!(n instanceof Uint8Array) || !(r instanceof Uint8Array))
    throw new TypeError("Argument must be of type Uint8Array or string");
  const s = (0, Au.sha256)((0, Au.sha256)(new Uint8Array([...r, ...n])));
  return n1(r1).encode([...r, ...n, ...s.slice(0, 4)]);
}
Ja.encode = GA;
function YA(e) {
  const t = n1(r1).decode(e), n = t.slice(0, 1), r = t.slice(1, -4), s = (0, Au.sha256)((0, Au.sha256)(new Uint8Array([...n, ...r])));
  return t.slice(-4).forEach((o, i) => {
    if (o !== s[i])
      throw new Error("Invalid checksum");
  }), { prefix: n, data: r };
}
Ja.decode = YA;
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.c32ToB58 = e.b58ToC32 = e.c32addressDecode = e.c32address = e.versions = void 0;
  const t = qi, n = Ja, r = uo;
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
    const g = n.decode(h), b = (0, r.bytesToHex)(g.data), v = parseInt((0, r.bytesToHex)(g.prefix), 16);
    let x;
    return l < 0 ? (x = v, s[v] !== void 0 && (x = s[v])) : x = l, i(x, b);
  }
  e.b58ToC32 = u;
  function d(h, l = -1) {
    const g = c(h), b = g[0], v = g[1];
    let x;
    l < 0 ? (x = b, o[b] !== void 0 && (x = o[b])) : x = l;
    let L = x.toString(16);
    return L.length === 1 && (L = `0${L}`), n.encode(v, L);
  }
  e.c32ToB58 = d;
})(t1);
(function(e) {
  Object.defineProperty(e, "__esModule", { value: !0 }), e.b58ToC32 = e.c32ToB58 = e.versions = e.c32normalize = e.c32addressDecode = e.c32address = e.c32checkDecode = e.c32checkEncode = e.c32decode = e.c32encode = void 0;
  const t = ap;
  Object.defineProperty(e, "c32encode", { enumerable: !0, get: function() {
    return t.c32encode;
  } }), Object.defineProperty(e, "c32decode", { enumerable: !0, get: function() {
    return t.c32decode;
  } }), Object.defineProperty(e, "c32normalize", { enumerable: !0, get: function() {
    return t.c32normalize;
  } });
  const n = qi;
  Object.defineProperty(e, "c32checkEncode", { enumerable: !0, get: function() {
    return n.c32checkEncode;
  } }), Object.defineProperty(e, "c32checkDecode", { enumerable: !0, get: function() {
    return n.c32checkDecode;
  } });
  const r = t1;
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
})(aa);
function qA(e, t) {
  switch (t = Yb(t ?? Gb), e) {
    case ds.P2PKH:
      switch (t.transactionVersion) {
        case hs.Mainnet:
          return Xo.MainnetSingleSig;
        case hs.Testnet:
          return Xo.TestnetSingleSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    case ds.P2SH:
    case ds.P2SHNonSequential:
    case ds.P2WPKH:
    case ds.P2WSH:
    case ds.P2WSHNonSequential:
      switch (t.transactionVersion) {
        case hs.Mainnet:
          return Xo.MainnetMultiSig;
        case hs.Testnet:
          return Xo.TestnetMultiSig;
        default:
          throw new Error(`Unexpected transactionVersion ${t.transactionVersion} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${e}`);
  }
}
const KA = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), o1 = Uint8Array.from({ length: 16 }, (e, t) => t), WA = o1.map((e) => (9 * e + 5) % 16);
let cp = [o1], lp = [WA];
for (let e = 0; e < 4; e++)
  for (let t of [cp, lp])
    t.push(t[e].map((n) => KA[n]));
const s1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), JA = cp.map((e, t) => e.map((n) => s1[t][n])), ZA = lp.map((e, t) => e.map((n) => s1[t][n])), QA = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), eE = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), kl = (e, t) => e << t | e >>> 32 - t;
function zg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Al = new Uint32Array(16);
let tE = class extends ip {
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
    for (let b = 0; b < 16; b++, n += 4)
      Al[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, x = QA[b], L = eE[b], j = cp[b], H = lp[b], $ = JA[b], V = ZA[b];
      for (let O = 0; O < 16; O++) {
        const D = kl(r + zg(b, o, c, d) + Al[j[O]] + x, $[O]) + l | 0;
        r = l, l = d, d = kl(c, 10) | 0, c = o, o = D;
      }
      for (let O = 0; O < 16; O++) {
        const D = kl(s + zg(v, i, u, h) + Al[H[O]] + L, V[O]) + g | 0;
        s = g, g = h, h = kl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Al.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const nE = ia(() => new tE()), El = BigInt(2 ** 32 - 1), Xf = BigInt(32);
function i1(e, t = !1) {
  return t ? { h: Number(e & El), l: Number(e >> Xf & El) } : { h: Number(e >> Xf & El) | 0, l: Number(e & El) | 0 };
}
function rE(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = i1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const oE = (e, t) => BigInt(e >>> 0) << Xf | BigInt(t >>> 0), sE = (e, t, n) => e >>> n, iE = (e, t, n) => e << 32 - n | t >>> n, aE = (e, t, n) => e >>> n | t << 32 - n, cE = (e, t, n) => e << 32 - n | t >>> n, lE = (e, t, n) => e << 64 - n | t >>> n - 32, uE = (e, t, n) => e >>> n - 32 | t << 64 - n, dE = (e, t) => t, fE = (e, t) => e, hE = (e, t, n) => e << n | t >>> 32 - n, pE = (e, t, n) => t << n | e >>> 32 - n, gE = (e, t, n) => t << n - 32 | e >>> 64 - n, yE = (e, t, n) => e << n - 32 | t >>> 64 - n;
function mE(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const wE = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), bE = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, SE = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), xE = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, vE = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), kE = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ot = {
  fromBig: i1,
  split: rE,
  toBig: oE,
  shrSH: sE,
  shrSL: iE,
  rotrSH: aE,
  rotrSL: cE,
  rotrBH: lE,
  rotrBL: uE,
  rotr32H: dE,
  rotr32L: fE,
  rotlSH: hE,
  rotlSL: pE,
  rotlBH: gE,
  rotlBL: yE,
  add: mE,
  add3L: wE,
  add3H: bE,
  add4L: SE,
  add4H: xE,
  add5H: kE,
  add5L: vE
}, [AE, EE] = Ot.split([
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
].map((e) => BigInt(e))), Ds = new Uint32Array(80), Fs = new Uint32Array(80);
let rd = class extends ip {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      Ds[$] = t.getUint32(n), Fs[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = Ds[$ - 15] | 0, O = Fs[$ - 15] | 0, D = Ot.rotrSH(V, O, 1) ^ Ot.rotrSH(V, O, 8) ^ Ot.shrSH(V, O, 7), ue = Ot.rotrSL(V, O, 1) ^ Ot.rotrSL(V, O, 8) ^ Ot.shrSL(V, O, 7), ne = Ds[$ - 2] | 0, ee = Fs[$ - 2] | 0, w = Ot.rotrSH(ne, ee, 19) ^ Ot.rotrBH(ne, ee, 61) ^ Ot.shrSH(ne, ee, 6), E = Ot.rotrSL(ne, ee, 19) ^ Ot.rotrBL(ne, ee, 61) ^ Ot.shrSL(ne, ee, 6), R = Ot.add4L(ue, E, Fs[$ - 7], Fs[$ - 16]), U = Ot.add4H(R, D, w, Ds[$ - 7], Ds[$ - 16]);
      Ds[$] = U | 0, Fs[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Ot.rotrSH(l, g, 14) ^ Ot.rotrSH(l, g, 18) ^ Ot.rotrBH(l, g, 41), O = Ot.rotrSL(l, g, 14) ^ Ot.rotrSL(l, g, 18) ^ Ot.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Ot.add5L(H, O, ue, EE[$], Fs[$]), ee = Ot.add5H(ne, j, V, D, AE[$], Ds[$]), w = ne | 0, E = Ot.rotrSH(r, s, 28) ^ Ot.rotrBH(r, s, 34) ^ Ot.rotrBH(r, s, 39), R = Ot.rotrSL(r, s, 28) ^ Ot.rotrBL(r, s, 34) ^ Ot.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Ot.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ot.add3L(w, R, W);
      r = Ot.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Ot.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ot.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ot.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ot.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Ot.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Ot.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Ot.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Ot.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    Ds.fill(0), Fs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, $E = class extends rd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, IE = class extends rd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, LE = class extends rd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ia(() => new rd());
ia(() => new $E());
ia(() => new IE());
ia(() => new LE());
var Eu = { exports: {} };
Eu.exports;
(function(e, t) {
  var n = 200, r = "__lodash_hash_undefined__", s = 9007199254740991, o = "[object Arguments]", i = "[object Array]", c = "[object Boolean]", u = "[object Date]", d = "[object Error]", h = "[object Function]", l = "[object GeneratorFunction]", g = "[object Map]", b = "[object Number]", v = "[object Object]", x = "[object Promise]", L = "[object RegExp]", j = "[object Set]", H = "[object String]", $ = "[object Symbol]", V = "[object WeakMap]", O = "[object ArrayBuffer]", D = "[object DataView]", ue = "[object Float32Array]", ne = "[object Float64Array]", ee = "[object Int8Array]", w = "[object Int16Array]", E = "[object Int32Array]", R = "[object Uint8Array]", U = "[object Uint8ClampedArray]", W = "[object Uint16Array]", Q = "[object Uint32Array]", ge = /[\\^$.*+?()[\]{}|]/g, Le = /\w*$/, Je = /^\[object .+?Constructor\]$/, N = /^(?:0|[1-9]\d*)$/, M = {};
  M[o] = M[i] = M[O] = M[D] = M[c] = M[u] = M[ue] = M[ne] = M[ee] = M[w] = M[E] = M[g] = M[b] = M[v] = M[L] = M[j] = M[H] = M[$] = M[R] = M[U] = M[W] = M[Q] = !0, M[d] = M[h] = M[V] = !1;
  var ce = typeof Tr == "object" && Tr && Tr.Object === Object && Tr, _e = typeof self == "object" && self && self.Object === Object && self, Be = ce || _e || Function("return this")(), Ze = t && !t.nodeType && t, Yt = Ze && !0 && e && !e.nodeType && e, et = Yt && Yt.exports === Ze;
  function ve(y, T) {
    return y.set(T[0], T[1]), y;
  }
  function Ne(y, T) {
    return y.add(T), y;
  }
  function he(y, T) {
    for (var z = -1, G = y ? y.length : 0; ++z < G && T(y[z], z, y) !== !1; )
      ;
    return y;
  }
  function de(y, T) {
    for (var z = -1, G = T.length, He = y.length; ++z < G; )
      y[He + z] = T[z];
    return y;
  }
  function A(y, T, z, G) {
    for (var He = -1, me = y ? y.length : 0; ++He < me; )
      z = T(z, y[He], He, y);
    return z;
  }
  function P(y, T) {
    for (var z = -1, G = Array(y); ++z < y; )
      G[z] = T(z);
    return G;
  }
  function X(y, T) {
    return y == null ? void 0 : y[T];
  }
  function ye(y) {
    var T = !1;
    if (y != null && typeof y.toString != "function")
      try {
        T = !!(y + "");
      } catch {
      }
    return T;
  }
  function be(y) {
    var T = -1, z = Array(y.size);
    return y.forEach(function(G, He) {
      z[++T] = [He, G];
    }), z;
  }
  function Xe(y, T) {
    return function(z) {
      return y(T(z));
    };
  }
  function at(y) {
    var T = -1, z = Array(y.size);
    return y.forEach(function(G) {
      z[++T] = G;
    }), z;
  }
  var Ye = Array.prototype, $e = Function.prototype, qe = Object.prototype, Fe = Be["__core-js_shared__"], It = function() {
    var y = /[^.]+$/.exec(Fe && Fe.keys && Fe.keys.IE_PROTO || "");
    return y ? "Symbol(src)_1." + y : "";
  }(), Mt = $e.toString, xt = qe.hasOwnProperty, gt = qe.toString, ft = RegExp(
    "^" + Mt.call(xt).replace(ge, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  ), rn = et ? Be.Buffer : void 0, rt = Be.Symbol, _ = Be.Uint8Array, oe = Xe(Object.getPrototypeOf, Object), Z = Object.create, k = qe.propertyIsEnumerable, C = Ye.splice, q = Object.getOwnPropertySymbols, re = rn ? rn.isBuffer : void 0, fe = Xe(Object.keys, Object), Ae = jr(Be, "DataView"), le = jr(Be, "Map"), ke = jr(Be, "Promise"), Pe = jr(Be, "Set"), pe = jr(Be, "WeakMap"), Ce = jr(Object, "create"), ot = gr(Ae), yt = gr(le), I = gr(ke), Y = gr(Pe), se = gr(pe), J = rt ? rt.prototype : void 0, te = J ? J.valueOf : void 0;
  function Ee(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var G = y[T];
      this.set(G[0], G[1]);
    }
  }
  function ae() {
    this.__data__ = Ce ? Ce(null) : {};
  }
  function Se(y) {
    return this.has(y) && delete this.__data__[y];
  }
  function Ie(y) {
    var T = this.__data__;
    if (Ce) {
      var z = T[y];
      return z === r ? void 0 : z;
    }
    return xt.call(T, y) ? T[y] : void 0;
  }
  function ht(y) {
    var T = this.__data__;
    return Ce ? T[y] !== void 0 : xt.call(T, y);
  }
  function tt(y, T) {
    var z = this.__data__;
    return z[y] = Ce && T === void 0 ? r : T, this;
  }
  Ee.prototype.clear = ae, Ee.prototype.delete = Se, Ee.prototype.get = Ie, Ee.prototype.has = ht, Ee.prototype.set = tt;
  function mt(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var G = y[T];
      this.set(G[0], G[1]);
    }
  }
  function Bt() {
    this.__data__ = [];
  }
  function Ct(y) {
    var T = this.__data__, z = Yn(T, y);
    if (z < 0)
      return !1;
    var G = T.length - 1;
    return z == G ? T.pop() : C.call(T, z, 1), !0;
  }
  function dt(y) {
    var T = this.__data__, z = Yn(T, y);
    return z < 0 ? void 0 : T[z][1];
  }
  function qt(y) {
    return Yn(this.__data__, y) > -1;
  }
  function Sn(y, T) {
    var z = this.__data__, G = Yn(z, y);
    return G < 0 ? z.push([y, T]) : z[G][1] = T, this;
  }
  mt.prototype.clear = Bt, mt.prototype.delete = Ct, mt.prototype.get = dt, mt.prototype.has = qt, mt.prototype.set = Sn;
  function hn(y) {
    var T = -1, z = y ? y.length : 0;
    for (this.clear(); ++T < z; ) {
      var G = y[T];
      this.set(G[0], G[1]);
    }
  }
  function No() {
    this.__data__ = {
      hash: new Ee(),
      map: new (le || mt)(),
      string: new Ee()
    };
  }
  function Fr(y) {
    return ho(this, y).delete(y);
  }
  function fa(y) {
    return ho(this, y).get(y);
  }
  function Br(y) {
    return ho(this, y).has(y);
  }
  function ha(y, T) {
    return ho(this, y).set(y, T), this;
  }
  hn.prototype.clear = No, hn.prototype.delete = Fr, hn.prototype.get = fa, hn.prototype.has = Br, hn.prototype.set = ha;
  function Bo(y) {
    this.__data__ = new mt(y);
  }
  function Rt() {
    this.__data__ = new mt();
  }
  function xn(y) {
    return this.__data__.delete(y);
  }
  function pa(y) {
    return this.__data__.get(y);
  }
  function ga(y) {
    return this.__data__.has(y);
  }
  function _o(y, T) {
    var z = this.__data__;
    if (z instanceof mt) {
      var G = z.__data__;
      if (!le || G.length < n - 1)
        return G.push([y, T]), this;
      z = this.__data__ = new hn(G);
    }
    return z.set(y, T), this;
  }
  Bo.prototype.clear = Rt, Bo.prototype.delete = xn, Bo.prototype.get = pa, Bo.prototype.has = ga, Bo.prototype.set = _o;
  function eo(y, T) {
    var z = yo(y) || ki(y) ? P(y.length, String) : [], G = z.length, He = !!G;
    for (var me in y)
      xt.call(y, me) && !(He && (me == "length" || yc(me, G))) && z.push(me);
    return z;
  }
  function vn(y, T, z) {
    var G = y[T];
    (!(xt.call(y, T) && go(G, z)) || z === void 0 && !(T in y)) && (y[T] = z);
  }
  function Yn(y, T) {
    for (var z = y.length; z--; )
      if (go(y[z][0], T))
        return z;
    return -1;
  }
  function _r(y, T) {
    return y && kt(T, os(T), y);
  }
  function F(y, T, z, G, He, me, We) {
    var Qe;
    if (G && (Qe = me ? G(y, He, me, We) : G(y)), Qe !== void 0)
      return Qe;
    if (!ks(y))
      return y;
    var wt = yo(y);
    if (wt) {
      if (Qe = ns(y), !T)
        return xi(y, Qe);
    } else {
      var bt = pr(y), $n = bt == h || bt == l;
      if (Ai(y))
        return Mr(y, T);
      if (bt == v || bt == o || $n && !me) {
        if (ye(y))
          return me ? y : {};
        if (Qe = vs($n ? {} : y), !T)
          return to(y, _r(Qe, y));
      } else {
        if (!M[bt])
          return me ? y : {};
        Qe = gc(y, bt, F, T);
      }
    }
    We || (We = new Bo());
    var qn = We.get(y);
    if (qn)
      return qn;
    if (We.set(y, Qe), !wt)
      var wo = z ? xs(y) : os(y);
    return he(wo || y, function(Ei, cr) {
      wo && (cr = Ei, Ei = y[cr]), vn(Qe, cr, F(Ei, T, z, G, cr, y, We));
    }), Qe;
  }
  function vt(y) {
    return ks(y) ? Z(y) : {};
  }
  function Vn(y, T, z) {
    var G = T(y);
    return yo(y) ? G : de(G, z(y));
  }
  function bi(y) {
    return gt.call(y);
  }
  function ya(y) {
    if (!ks(y) || kr(y))
      return !1;
    var T = mo(y) || ye(y) ? ft : Je;
    return T.test(gr(y));
  }
  function bs(y) {
    if (!wn(y))
      return fe(y);
    var T = [];
    for (var z in Object(y))
      xt.call(y, z) && z != "constructor" && T.push(z);
    return T;
  }
  function Mr(y, T) {
    if (T)
      return y.slice();
    var z = new y.constructor(y.length);
    return y.copy(z), z;
  }
  function Mo(y) {
    var T = new y.constructor(y.byteLength);
    return new _(T).set(new _(y)), T;
  }
  function es(y, T) {
    var z = T ? Mo(y.buffer) : y.buffer;
    return new y.constructor(z, y.byteOffset, y.byteLength);
  }
  function Si(y, T, z) {
    var G = T ? z(be(y), !0) : be(y);
    return A(G, ve, new y.constructor());
  }
  function Ss(y) {
    var T = new y.constructor(y.source, Le.exec(y));
    return T.lastIndex = y.lastIndex, T;
  }
  function pc(y, T, z) {
    var G = T ? z(at(y), !0) : at(y);
    return A(G, Ne, new y.constructor());
  }
  function Po(y) {
    return te ? Object(te.call(y)) : {};
  }
  function ts(y, T) {
    var z = T ? Mo(y.buffer) : y.buffer;
    return new y.constructor(z, y.byteOffset, y.length);
  }
  function xi(y, T) {
    var z = -1, G = y.length;
    for (T || (T = Array(G)); ++z < G; )
      T[z] = y[z];
    return T;
  }
  function kt(y, T, z, G) {
    z || (z = {});
    for (var He = -1, me = T.length; ++He < me; ) {
      var We = T[He], Qe = void 0;
      vn(z, We, Qe === void 0 ? y[We] : Qe);
    }
    return z;
  }
  function to(y, T) {
    return kt(y, po(y), T);
  }
  function xs(y) {
    return Vn(y, os, po);
  }
  function ho(y, T) {
    var z = y.__data__;
    return ar(T) ? z[typeof T == "string" ? "string" : "hash"] : z.map;
  }
  function jr(y, T) {
    var z = X(y, T);
    return ya(z) ? z : void 0;
  }
  var po = q ? Xe(q, Object) : S, pr = bi;
  (Ae && pr(new Ae(new ArrayBuffer(1))) != D || le && pr(new le()) != g || ke && pr(ke.resolve()) != x || Pe && pr(new Pe()) != j || pe && pr(new pe()) != V) && (pr = function(y) {
    var T = gt.call(y), z = T == v ? y.constructor : void 0, G = z ? gr(z) : void 0;
    if (G)
      switch (G) {
        case ot:
          return D;
        case yt:
          return g;
        case I:
          return x;
        case Y:
          return j;
        case se:
          return V;
      }
    return T;
  });
  function ns(y) {
    var T = y.length, z = y.constructor(T);
    return T && typeof y[0] == "string" && xt.call(y, "index") && (z.index = y.index, z.input = y.input), z;
  }
  function vs(y) {
    return typeof y.constructor == "function" && !wn(y) ? vt(oe(y)) : {};
  }
  function gc(y, T, z, G) {
    var He = y.constructor;
    switch (T) {
      case O:
        return Mo(y);
      case c:
      case u:
        return new He(+y);
      case D:
        return es(y, G);
      case ue:
      case ne:
      case ee:
      case w:
      case E:
      case R:
      case U:
      case W:
      case Q:
        return ts(y, G);
      case g:
        return Si(y, G, z);
      case b:
      case H:
        return new He(y);
      case L:
        return Ss(y);
      case j:
        return pc(y, G, z);
      case $:
        return Po(y);
    }
  }
  function yc(y, T) {
    return T = T ?? s, !!T && (typeof y == "number" || N.test(y)) && y > -1 && y % 1 == 0 && y < T;
  }
  function ar(y) {
    var T = typeof y;
    return T == "string" || T == "number" || T == "symbol" || T == "boolean" ? y !== "__proto__" : y === null;
  }
  function kr(y) {
    return !!It && It in y;
  }
  function wn(y) {
    var T = y && y.constructor, z = typeof T == "function" && T.prototype || qe;
    return y === z;
  }
  function gr(y) {
    if (y != null) {
      try {
        return Mt.call(y);
      } catch {
      }
      try {
        return y + "";
      } catch {
      }
    }
    return "";
  }
  function vi(y) {
    return F(y, !0, !0);
  }
  function go(y, T) {
    return y === T || y !== y && T !== T;
  }
  function ki(y) {
    return Bn(y) && xt.call(y, "callee") && (!k.call(y, "callee") || gt.call(y) == o);
  }
  var yo = Array.isArray;
  function rs(y) {
    return y != null && ma(y.length) && !mo(y);
  }
  function Bn(y) {
    return er(y) && rs(y);
  }
  var Ai = re || B;
  function mo(y) {
    var T = ks(y) ? gt.call(y) : "";
    return T == h || T == l;
  }
  function ma(y) {
    return typeof y == "number" && y > -1 && y % 1 == 0 && y <= s;
  }
  function ks(y) {
    var T = typeof y;
    return !!y && (T == "object" || T == "function");
  }
  function er(y) {
    return !!y && typeof y == "object";
  }
  function os(y) {
    return rs(y) ? eo(y) : bs(y);
  }
  function S() {
    return [];
  }
  function B() {
    return !1;
  }
  e.exports = vi;
})(Eu, Eu.exports);
var CE = Eu.exports;
const a1 = /* @__PURE__ */ ww(CE);
var Gf;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Gf || (Gf = {}));
function TE(e, t) {
  return { type: Gf.Address, version: e, hash160: t };
}
function NE(e) {
  return aa.c32address(e.version, e.hash160);
}
const BE = (e) => nE(Qb(e)), _E = (e) => ut(BE(e));
Dn.hmacSha256Sync = (e, ...t) => {
  const n = Jb.create(Qb, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function ME(e, t = "mainnet") {
  t = Yb(t), e = typeof e == "string" ? nn(e) : e;
  const n = qA(ds.P2PKH, t), r = TE(n, _E(e));
  return NE(r);
}
function PE(e, t) {
  const n = fr.decodeToken(e), r = n.payload;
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
  const s = r.issuer.publicKey, o = ME(s);
  if (t !== s) {
    if (t !== o) throw new Error("Token issuer public key does not match the verifying value");
  }
  const i = new fr.TokenVerifier(n.header.alg, s);
  if (!i)
    throw new Error("Invalid token verifier");
  if (!i.verify(e))
    throw new Error("Token verification failed");
  return n;
}
function HE(e, t = null) {
  let n;
  t ? n = PE(e, t) : n = fr.decodeToken(e);
  let r = {};
  if (n.hasOwnProperty("payload")) {
    const s = n.payload;
    if (typeof s == "string")
      throw new Error("Unexpected token payload type of string");
    s.hasOwnProperty("claim") && (r = s.claim);
  }
  return r;
}
const Vg = "_blockstackDidCheckEchoReply", OE = "echoReply", UE = "authContinuation";
function DE(e) {
  return e ? (/^[?#]/.test(e) ? e.slice(1) : e).split("&").reduce((n, r) => {
    const [s, o] = r.split("=");
    return n[s] = o ? decodeURIComponent(o.replace(/\+/g, " ")) : "", n;
  }, {}) : {};
}
function FE() {
  let e;
  if (typeof self < "u")
    e = self;
  else if (typeof window < "u")
    e = window;
  else
    return !1;
  if (!e.location || !e.localStorage)
    return !1;
  const t = e[Vg];
  if (typeof t == "boolean")
    return t;
  const n = DE(e.location.search), r = n[OE];
  if (r) {
    e[Vg] = !0;
    const s = `echo-reply-${r}`;
    return e.localStorage.setItem(s, "success"), e.setTimeout(() => {
      const o = n[UE];
      e.location.href = o;
    }, 10), !0;
  }
  return !1;
}
class Yf {
  constructor(t) {
    let n = !0;
    if (typeof window > "u" && typeof self > "u" && (n = !1), t && t.appConfig)
      this.appConfig = t.appConfig;
    else if (n)
      this.appConfig = new Lw();
    else
      throw new Ix("You need to specify options.appConfig");
    t && t.sessionStore ? this.store = t.sessionStore : n ? t ? this.store = new Eg(t.sessionOptions) : this.store = new Eg() : t ? this.store = new Ag(t.sessionOptions) : this.store = new Ag();
  }
  makeAuthRequestToken(t, n, r, s, o, i = Cx().getTime(), c = {}) {
    const u = this.appConfig;
    if (!u)
      throw new Mf("Missing AppConfig");
    return t = t || this.generateAndStoreTransitKey(), n = n || u.redirectURI(), r = r || u.manifestURI(), s = s || u.scopes, o = o || u.appDomain, EA(t, n, r, s, o, i, c);
  }
  generateAndStoreTransitKey() {
    const t = this.store.getSessionData(), n = AA();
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
      if (FE())
        return Ma.info("protocolEchoReply detected from isSignInPending call, the page is about to redirect."), !0;
    } catch (t) {
      Ma.error(`Error checking for protocol echo reply isSignInPending: ${t}`);
    }
    return !!this.getAuthResponseToken();
  }
  isUserSignedIn() {
    return !!this.store.getSessionData().userData;
  }
  async handlePendingSignIn(t = this.getAuthResponseToken(), n = Zx()) {
    const r = this.store.getSessionData();
    if (r.userData)
      throw new fl("Existing user session found.");
    const s = this.store.getSessionData().transitKey;
    this.appConfig && this.appConfig.coreNode;
    const o = fr.decodeToken(t).payload;
    if (typeof o == "string")
      throw new Error("Unexpected token payload type of string");
    if (!await TA(t))
      throw new fl("Invalid authentication response.");
    let c = o.private_key, u = o.core_token;
    if (Pd(o.version, "1.1.0"))
      if (s !== void 0 && s != null) {
        if (o.private_key !== void 0 && o.private_key !== null)
          try {
            c = await vg(s, o.private_key);
          } catch {
            if (Ma.warn("Failed decryption of appPrivateKey, will try to use as given"), !Dn.isValidPrivateKey(o.private_key))
              throw new fl("Failed decrypting appPrivateKey. Usually means that the transit key has changed during login.");
          }
        if (u != null)
          try {
            u = await vg(s, u);
          } catch {
            Ma.info("Failed decryption of coreSessionToken, will try to use as given");
          }
      } else
        throw new fl("Authenticating with protocol > 1.1.0 requires transit key, and none found.");
    let d = jx, h;
    Pd(o.version, "1.2.0") && o.hubUrl !== null && o.hubUrl !== void 0 && (d = o.hubUrl), Pd(o.version, "1.3.0") && o.associationToken !== null && o.associationToken !== void 0 && (h = o.associationToken);
    const l = {
      profile: o.profile,
      email: o.email,
      decentralizedID: o.iss,
      identityAddress: Vb(o.iss),
      appPrivateKey: c,
      coreSessionToken: u,
      authResponseToken: t,
      hubUrl: d,
      appPrivateKeyFromWalletSalt: o.appPrivateKeyFromWalletSalt,
      coreNode: o.blockstackAPIUrl,
      gaiaAssociationToken: h
    }, g = o.profile_url;
    if (!l.profile && g) {
      const b = await n(g);
      if (!b.ok)
        l.profile = Object.assign({}, Ax);
      else {
        const v = await b.text(), x = JSON.parse(v);
        l.profile = HE(x[0].token);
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
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), jk(t, r);
  }
  decryptContent(t, n) {
    const r = Object.assign({}, n);
    return r.privateKey || (r.privateKey = this.loadUserData().appPrivateKey), Rk(t, r);
  }
  signUserOut(t) {
    this.store.deleteSessionData(), t && typeof location < "u" && location.href && (location.href = t);
  }
}
Yf.prototype.makeAuthRequest = Yf.prototype.makeAuthRequestToken;
const jE = () => typeof window > "u" ? [] : window.webbtc_stx_providers ? window.webbtc_stx_providers : [], RE = (e = []) => {
  if (typeof window > "u")
    return [];
  const t = jE(), n = e.filter((r) => t.find((o) => o.id === r.id) ? !1 : !!od(r.id));
  return t.concat(n);
}, od = (e) => e == null ? void 0 : e.split(".").reduce((t, n) => t == null ? void 0 : t[n], window), c1 = "STX_PROVIDER", ys = () => typeof window > "u" ? null : window.localStorage.getItem(c1), zE = (e) => {
  typeof window < "u" && window.localStorage.setItem(c1, e);
}, VE = {
  referrerPolicy: "origin",
  headers: {
    "x-hiro-product": "stacksjs"
  }
};
async function XE(e, t) {
  const n = {};
  return Object.assign(n, VE, t), await fetch(e, n);
}
function GE(e) {
  let t = XE, n = [];
  return e.length > 0 && typeof e[0] == "function" && (t = e.shift()), e.length > 0 && (n = e), { fetchLib: t, middlewares: n };
}
function YE(...e) {
  const { fetchLib: t, middlewares: n } = GE(e);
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
var Za;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(Za || (Za = {}));
var Ki;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Ki || (Ki = {}));
var Xg;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Xg || (Xg = {}));
const qE = "https://api.mainnet.hiro.so", KE = "https://api.testnet.hiro.so", WE = "http://localhost:3999", JE = ["mainnet", "testnet", "devnet", "mocknet"];
class Wi {
  constructor(t) {
    this.version = Ki.Mainnet, this.chainId = Za.Mainnet, this.bnsLookupUrl = "https://api.mainnet.hiro.so", this.broadcastEndpoint = "/v2/transactions", this.transferFeeEstimateEndpoint = "/v2/fees/transfer", this.transactionFeeEstimateEndpoint = "/v2/fees/transaction", this.accountEndpoint = "/v2/accounts", this.contractAbiEndpoint = "/v2/contracts/interface", this.readOnlyFunctionCallEndpoint = "/v2/contracts/call-read", this.isMainnet = () => this.version === Ki.Mainnet, this.getBroadcastApiUrl = () => `${this.coreApiUrl}${this.broadcastEndpoint}`, this.getTransferFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transferFeeEstimateEndpoint}`, this.getTransactionFeeEstimateApiUrl = () => `${this.coreApiUrl}${this.transactionFeeEstimateEndpoint}`, this.getAccountApiUrl = (n) => `${this.coreApiUrl}${this.accountEndpoint}/${n}?proof=0`, this.getAccountExtendedBalancesApiUrl = (n) => `${this.coreApiUrl}/extended/v1/address/${n}/balances`, this.getAbiApiUrl = (n, r) => `${this.coreApiUrl}${this.contractAbiEndpoint}/${n}/${r}`, this.getReadOnlyFunctionCallApiUrl = (n, r, s) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}/${n}/${r}/${encodeURIComponent(s)}`, this.getInfoUrl = () => `${this.coreApiUrl}/v2/info`, this.getBlockTimeInfoUrl = () => `${this.coreApiUrl}/extended/v1/info/network_block_times`, this.getPoxInfoUrl = () => `${this.coreApiUrl}/v2/pox`, this.getRewardsUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getRewardsTotalUrl = (n) => `${this.coreApiUrl}/extended/v1/burnchain/rewards/${n}/total`, this.getRewardHoldersUrl = (n, r) => {
      let s = `${this.coreApiUrl}/extended/v1/burnchain/reward_slot_holders/${n}`;
      return r && (s = `${s}?limit=${r.limit}&offset=${r.offset}`), s;
    }, this.getStackerInfoUrl = (n, r) => `${this.coreApiUrl}${this.readOnlyFunctionCallEndpoint}
    ${n}/${r}/get-stacker-info`, this.getDataVarUrl = (n, r, s) => `${this.coreApiUrl}/v2/data_var/${n}/${r}/${s}?proof=0`, this.getMapEntryUrl = (n, r, s) => `${this.coreApiUrl}/v2/map_entry/${n}/${r}/${s}?proof=0`, this.coreApiUrl = t.url, this.fetchFn = t.fetchFn ?? YE();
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
Wi.fromName = (e) => {
  switch (e) {
    case "mainnet":
      return new qf();
    case "testnet":
      return new Kf();
    case "devnet":
      return new ZE();
    case "mocknet":
      return new l1();
    default:
      throw new Error(`Invalid network name provided. Must be one of the following: ${JE.join(", ")}`);
  }
};
Wi.fromNameOrNetwork = (e) => typeof e != "string" && "version" in e ? e : Wi.fromName(e);
class qf extends Wi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? qE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ki.Mainnet, this.chainId = Za.Mainnet;
  }
}
class Kf extends Wi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? KE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ki.Testnet, this.chainId = Za.Testnet;
  }
}
class l1 extends Wi {
  constructor(t) {
    super({
      url: (t == null ? void 0 : t.url) ?? WE,
      fetchFn: t == null ? void 0 : t.fetchFn
    }), this.version = Ki.Testnet, this.chainId = Za.Testnet;
  }
}
const ZE = l1;
var Ji;
(function(e) {
  e[e.Mainnet = 1] = "Mainnet", e[e.Testnet = 2147483648] = "Testnet";
})(Ji || (Ji = {}));
var $u;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})($u || ($u = {}));
Ji.Mainnet;
var Zi;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(Zi || (Zi = {}));
var Qi;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(Qi || (Qi = {}));
Zi.Mainnet;
const QE = {
  chainId: Ji.Mainnet,
  transactionVersion: Zi.Mainnet,
  peerNetworkId: $u.Mainnet,
  magicBytes: "X2",
  bootAddress: "SP000000000000000000002Q6VF78",
  addressVersion: {
    singleSig: Qi.MainnetSingleSig,
    multiSig: Qi.MainnetMultiSig
  },
  client: { baseUrl: Ew }
}, Wf = {
  chainId: Ji.Testnet,
  transactionVersion: Zi.Testnet,
  peerNetworkId: $u.Testnet,
  magicBytes: "T2",
  bootAddress: "ST000000000000000000002AMW42H",
  addressVersion: {
    singleSig: Qi.TestnetSingleSig,
    multiSig: Qi.TestnetMultiSig
  },
  client: { baseUrl: $w }
}, au = {
  ...Wf,
  addressVersion: { ...Wf.addressVersion },
  magicBytes: "id",
  client: { baseUrl: Iw }
}, e3 = {
  ...au,
  addressVersion: { ...au.addressVersion },
  client: { ...au.client }
};
function t3(e) {
  switch (e) {
    case "mainnet":
      return QE;
    case "testnet":
      return Wf;
    case "devnet":
      return au;
    case "mocknet":
      return e3;
    default:
      throw new Error(`Unknown network name: ${e}`);
  }
}
function n3(e) {
  return typeof e == "string" ? t3(e) : e;
}
function r3(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Gg = /* @__PURE__ */ new Map();
function u1(e, t) {
  const n = Gg.get(e);
  if (n !== void 0)
    return n(t);
  const r = r3(e);
  return Gg.set(e, r), u1(e, t);
}
let mn = class {
  constructor(t) {
    this.consumed = 0, this.source = typeof t == "string" ? nn(t) : t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return qx(this.readBytes(4), 0);
  }
  readUInt8() {
    return Gx(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return Vx(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = ut(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = ut(n);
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
    if (u1(t, r))
      return r;
    throw n(r);
  }
};
const o3 = 128, s3 = 128, d1 = 16, ji = 32, Jf = 80, sd = 65, i3 = 32, a3 = 64, Iu = 34, c3 = 1 + 16 * 1024 * 1024, l3 = 165, u3 = 16, d3 = 16, f3 = 20, h3 = d3 + 2 + f3, p3 = h3 + 4, g3 = c3 + (l3 + u3 * p3);
var cn;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(cn || (cn = {}));
var Zf;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3", e[e.Clarity4 = 4] = "Clarity4", e[e.Clarity5 = 5] = "Clarity5", e[e.Clarity6 = 6] = "Clarity6";
})(Zf || (Zf = {}));
var Xr;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Xr || (Xr = {}));
const Rd = ["onChainOnly", "offChainOnly", "any"];
Rd[0] + "", Xr.OnChainOnly, Rd[1] + "", Xr.OffChainOnly, Rd[2] + "", Xr.Any, Xr.OnChainOnly + "", Xr.OnChainOnly, Xr.OffChainOnly + "", Xr.OffChainOnly, Xr.Any + "", Xr.Any;
var Lu;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny", e[e.Originator = 3] = "Originator";
})(Lu || (Lu = {}));
var kn;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible", e[e.Staking = 3] = "Staking", e[e.PoX = 4] = "PoX";
})(kn || (kn = {}));
var On;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(On || (On = {}));
var pn;
(function(e) {
  e[e.P2PKH = 0] = "P2PKH", e[e.P2SH = 1] = "P2SH", e[e.P2WPKH = 2] = "P2WPKH", e[e.P2WSH = 3] = "P2WSH", e[e.P2SHNonSequential = 5] = "P2SHNonSequential", e[e.P2WSHNonSequential = 7] = "P2WSHNonSequential";
})(pn || (pn = {}));
var Nn;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(Nn || (Nn = {}));
var _c;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(_c || (_c = {}));
var Qf;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend", e[e.MaybeSent = 18] = "MaybeSent";
})(Qf || (Qf = {}));
var eh;
(function(e) {
  e[e.WillNotPerform = 48] = "WillNotPerform", e[e.MayPerform = 49] = "MayPerform", e[e.WillPerform = 50] = "WillPerform";
})(eh || (eh = {}));
var Cr;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(Cr || (Cr = {}));
var Yg;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Yg || (Yg = {}));
var th;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended", e[e.ExtendedRuntime = 2] = "ExtendedRuntime", e[e.ExtendedReadCount = 3] = "ExtendedReadCount", e[e.ExtendedReadLength = 4] = "ExtendedReadLength", e[e.ExtendedWriteCount = 5] = "ExtendedWriteCount", e[e.ExtendedWriteLength = 6] = "ExtendedWriteLength";
})(th || (th = {}));
var $o;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})($o || ($o = {}));
var qg;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.ServerFailureDatabase = "ServerFailureDatabase", e.ServerFailureOther = "ServerFailureOther";
})(qg || (qg = {}));
let id = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Pa = class extends id {
  constructor(t) {
    super(t);
  }
}, $r = class extends id {
  constructor(t) {
    super(t);
  }
}, Cu = class extends id {
  constructor(t) {
    super(t);
  }
}, Pi = class extends id {
  constructor(t) {
    super(t);
  }
};
function nh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function y3(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function f1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function m3(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  nh(e.outputLen), nh(e.blockLen);
}
function w3(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function b3(e, t) {
  f1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Hi = {
  number: nh,
  bool: y3,
  bytes: f1,
  hash: m3,
  exists: w3,
  output: b3
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Fo = (e, t) => e << 32 - t | e >>> t, S3 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!S3)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function x3(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function up(e) {
  if (typeof e == "string" && (e = x3(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let h1 = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function ca(e) {
  const t = (r) => e().update(up(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
let p1 = class extends h1 {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Hi.hash(t);
    const r = up(n);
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
    return Hi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Hi.exists(this), Hi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const g1 = (e, t, n) => new p1(e, t).update(n).digest();
g1.create = (e, t) => new p1(e, t);
function v3(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let dp = class extends h1 {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = zd(this.buffer);
  }
  update(t) {
    Hi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = up(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Hi.exists(this), Hi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    v3(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = zd(t), u = this.outputLen;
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
const k3 = (e, t, n) => e & t ^ ~e & n, A3 = (e, t, n) => e & t ^ e & n ^ t & n, E3 = new Uint32Array([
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
]), js = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Rs = new Uint32Array(64);
let y1 = class extends dp {
  constructor() {
    super(64, 32, 8, !1), this.A = js[0] | 0, this.B = js[1] | 0, this.C = js[2] | 0, this.D = js[3] | 0, this.E = js[4] | 0, this.F = js[5] | 0, this.G = js[6] | 0, this.H = js[7] | 0;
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
      Rs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Rs[l - 15], b = Rs[l - 2], v = Fo(g, 7) ^ Fo(g, 18) ^ g >>> 3, x = Fo(b, 17) ^ Fo(b, 19) ^ b >>> 10;
      Rs[l] = x + Rs[l - 7] + v + Rs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = Fo(c, 6) ^ Fo(c, 11) ^ Fo(c, 25), b = h + g + k3(c, u, d) + E3[l] + Rs[l] | 0, x = (Fo(r, 2) ^ Fo(r, 13) ^ Fo(r, 22)) + A3(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Rs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, $3 = class extends y1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
const fp = ca(() => new y1());
ca(() => new $3());
const I3 = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), m1 = Uint8Array.from({ length: 16 }, (e, t) => t), L3 = m1.map((e) => (9 * e + 5) % 16);
let hp = [m1], pp = [L3];
for (let e = 0; e < 4; e++)
  for (let t of [hp, pp])
    t.push(t[e].map((n) => I3[n]));
const w1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), C3 = hp.map((e, t) => e.map((n) => w1[t][n])), T3 = pp.map((e, t) => e.map((n) => w1[t][n])), N3 = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), B3 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), $l = (e, t) => e << t | e >>> 32 - t;
function Kg(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Il = new Uint32Array(16);
let _3 = class extends dp {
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
    for (let b = 0; b < 16; b++, n += 4)
      Il[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, x = N3[b], L = B3[b], j = hp[b], H = pp[b], $ = C3[b], V = T3[b];
      for (let O = 0; O < 16; O++) {
        const D = $l(r + Kg(b, o, c, d) + Il[j[O]] + x, $[O]) + l | 0;
        r = l, l = d, d = $l(c, 10) | 0, c = o, o = D;
      }
      for (let O = 0; O < 16; O++) {
        const D = $l(s + Kg(v, i, u, h) + Il[H[O]] + L, V[O]) + g | 0;
        s = g, g = h, h = $l(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Il.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
const M3 = ca(() => new _3()), Ll = BigInt(2 ** 32 - 1), rh = BigInt(32);
function b1(e, t = !1) {
  return t ? { h: Number(e & Ll), l: Number(e >> rh & Ll) } : { h: Number(e >> rh & Ll) | 0, l: Number(e & Ll) | 0 };
}
function P3(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = b1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const H3 = (e, t) => BigInt(e >>> 0) << rh | BigInt(t >>> 0), O3 = (e, t, n) => e >>> n, U3 = (e, t, n) => e << 32 - n | t >>> n, D3 = (e, t, n) => e >>> n | t << 32 - n, F3 = (e, t, n) => e << 32 - n | t >>> n, j3 = (e, t, n) => e << 64 - n | t >>> n - 32, R3 = (e, t, n) => e >>> n - 32 | t << 64 - n, z3 = (e, t) => t, V3 = (e, t) => e, X3 = (e, t, n) => e << n | t >>> 32 - n, G3 = (e, t, n) => t << n | e >>> 32 - n, Y3 = (e, t, n) => t << n - 32 | e >>> 64 - n, q3 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function K3(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const W3 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), J3 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, Z3 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), Q3 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, e4 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), t4 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ut = {
  fromBig: b1,
  split: P3,
  toBig: H3,
  shrSH: O3,
  shrSL: U3,
  rotrSH: D3,
  rotrSL: F3,
  rotrBH: j3,
  rotrBL: R3,
  rotr32H: z3,
  rotr32L: V3,
  rotlSH: X3,
  rotlSL: G3,
  rotlBH: Y3,
  rotlBL: q3,
  add: K3,
  add3L: W3,
  add3H: J3,
  add4L: Z3,
  add4H: Q3,
  add5H: t4,
  add5L: e4
}, [n4, r4] = Ut.split([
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
].map((e) => BigInt(e))), zs = new Uint32Array(80), Vs = new Uint32Array(80);
let ad = class extends dp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      zs[$] = t.getUint32(n), Vs[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = zs[$ - 15] | 0, O = Vs[$ - 15] | 0, D = Ut.rotrSH(V, O, 1) ^ Ut.rotrSH(V, O, 8) ^ Ut.shrSH(V, O, 7), ue = Ut.rotrSL(V, O, 1) ^ Ut.rotrSL(V, O, 8) ^ Ut.shrSL(V, O, 7), ne = zs[$ - 2] | 0, ee = Vs[$ - 2] | 0, w = Ut.rotrSH(ne, ee, 19) ^ Ut.rotrBH(ne, ee, 61) ^ Ut.shrSH(ne, ee, 6), E = Ut.rotrSL(ne, ee, 19) ^ Ut.rotrBL(ne, ee, 61) ^ Ut.shrSL(ne, ee, 6), R = Ut.add4L(ue, E, Vs[$ - 7], Vs[$ - 16]), U = Ut.add4H(R, D, w, zs[$ - 7], zs[$ - 16]);
      zs[$] = U | 0, Vs[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Ut.rotrSH(l, g, 14) ^ Ut.rotrSH(l, g, 18) ^ Ut.rotrBH(l, g, 41), O = Ut.rotrSL(l, g, 14) ^ Ut.rotrSL(l, g, 18) ^ Ut.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Ut.add5L(H, O, ue, r4[$], Vs[$]), ee = Ut.add5H(ne, j, V, D, n4[$], zs[$]), w = ne | 0, E = Ut.rotrSH(r, s, 28) ^ Ut.rotrBH(r, s, 34) ^ Ut.rotrBH(r, s, 39), R = Ut.rotrSL(r, s, 28) ^ Ut.rotrBL(r, s, 34) ^ Ut.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Ut.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ut.add3L(w, R, W);
      r = Ut.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Ut.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ut.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ut.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ut.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Ut.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Ut.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Ut.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Ut.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    zs.fill(0), Vs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, o4 = class extends ad {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, s4 = class extends ad {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, i4 = class extends ad {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
ca(() => new ad());
ca(() => new o4());
const a4 = ca(() => new s4());
ca(() => new i4());
var Zt;
(function(e) {
  e.Int = "int", e.UInt = "uint", e.Buffer = "buffer", e.BoolTrue = "true", e.BoolFalse = "false", e.PrincipalStandard = "address", e.PrincipalContract = "contract", e.ResponseOk = "ok", e.ResponseErr = "err", e.OptionalNone = "none", e.OptionalSome = "some", e.List = "list", e.Tuple = "tuple", e.StringASCII = "ascii", e.StringUTF8 = "utf8";
})(Zt || (Zt = {}));
var Qn;
(function(e) {
  e[e.int = 0] = "int", e[e.uint = 1] = "uint", e[e.buffer = 2] = "buffer", e[e.true = 3] = "true", e[e.false = 4] = "false", e[e.address = 5] = "address", e[e.contract = 6] = "contract", e[e.ok = 7] = "ok", e[e.err = 8] = "err", e[e.none = 9] = "none", e[e.some = 10] = "some", e[e.list = 11] = "list", e[e.tuple = 12] = "tuple", e[e.ascii = 13] = "ascii", e[e.utf8 = 14] = "utf8";
})(Qn || (Qn = {}));
function gp(e) {
  return Qn[e];
}
const c4 = () => ({ type: Zt.BoolTrue }), l4 = () => ({ type: Zt.BoolFalse }), u4 = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Zt.Buffer, value: ut(e) };
}, Wg = BigInt("0xffffffffffffffffffffffffffffffff"), d4 = BigInt(0), Jg = BigInt("0x7fffffffffffffffffffffffffffffff"), Zg = BigInt("-170141183460469231731687303715884105728"), f4 = (e) => {
  typeof e == "string" && e.toLowerCase().startsWith("0x") && (e = Hf(nn(e))), Dr(e, Uint8Array) && (e = Hf(e));
  const t = xr(e);
  if (t > Jg)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${Jg}`);
  if (t < Zg)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Zg}`);
  return { type: Zt.Int, value: t };
}, h4 = (e) => {
  const t = xr(e);
  if (t < d4)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Wg)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Wg}`);
  return { type: Zt.UInt, value: t };
};
function p4(e) {
  return { type: Zt.List, value: e };
}
function S1() {
  return { type: Zt.OptionalNone };
}
function x1(e) {
  return { type: Zt.OptionalSome, value: e };
}
var Ke;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.Asset = 4] = "Asset", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(Ke || (Ke = {}));
function g4() {
  return {
    type: Ke.Address,
    version: Qi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Qg(e) {
  if (e && T1(e, Iu))
    throw new Error(`Memo exceeds maximum length of ${Iu} bytes`);
  return { type: Ke.MemoString, content: e };
}
function yp(e, t) {
  return {
    type: Ke.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function oh(e) {
  if (nn(e).byteLength != sd)
    throw Error("Invalid signature");
  return {
    type: Ke.MessageSignature,
    data: e
  };
}
function y4(e, t, n) {
  return typeof e == "string" && (e = B4(e)), typeof n == "string" && (n = Qg(n)), {
    type: Ke.Payload,
    payloadType: cn.TokenTransfer,
    recipient: e,
    amount: xr(t),
    memo: n ?? Qg("")
  };
}
function m4(e, t, n, r) {
  return typeof t == "string" && (t = To(t)), typeof n == "string" && (n = To(n)), {
    type: Ke.Payload,
    payloadType: cn.ContractCall,
    contractAddress: typeof e == "string" ? wi(e) : e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function w4(e) {
  return To(e, 4, 1e5);
}
function ey(e, t, n) {
  return typeof e == "string" && (e = To(e)), typeof t == "string" && (t = w4(t)), typeof n == "number" ? {
    type: Ke.Payload,
    payloadType: cn.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: Ke.Payload,
    payloadType: cn.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function b4() {
  return { type: Ke.Payload, payloadType: cn.PoisonMicroblock };
}
function ty(e, t) {
  if (e.byteLength != ji)
    throw Error(`Coinbase buffer size must be ${ji} bytes`);
  return t != null ? {
    type: Ke.Payload,
    payloadType: cn.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: Ke.Payload,
    payloadType: cn.Coinbase,
    coinbaseBytes: e
  };
}
function S4(e, t, n) {
  if (e.byteLength != ji)
    throw Error(`Coinbase buffer size must be ${ji} bytes`);
  if (n.byteLength != Jf)
    throw Error(`VRF proof buffer size must be ${Jf} bytes`);
  return {
    type: Ke.Payload,
    payloadType: cn.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Zt.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
function x4(e, t, n, r, s, o, i) {
  return {
    type: Ke.Payload,
    payloadType: cn.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function To(e, t, n) {
  const r = t || 1, s = n || o3;
  if (T1(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: Ke.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function v4(e, t, n) {
  return {
    type: Ke.Asset,
    address: wi(e),
    contractName: To(t),
    assetName: To(n)
  };
}
function wi(e) {
  const t = aa.c32addressDecode(e);
  return {
    type: Ke.Address,
    version: t[0],
    hash160: t[1]
  };
}
function k4(e, t) {
  const n = wi(e), r = To(t);
  return {
    type: Ke.Principal,
    prefix: Cr.Contract,
    address: n,
    contractName: r
  };
}
function A4(e) {
  const t = wi(e);
  return {
    type: Ke.Principal,
    prefix: Cr.Standard,
    address: t
  };
}
function Ha(e, t) {
  return {
    pubKeyEncoding: e,
    type: Ke.TransactionAuthField,
    contents: t
  };
}
function ls(e) {
  switch (e.type) {
    case Ke.Address:
      return nl(e);
    case Ke.Principal:
      return v1(e);
    case Ke.LengthPrefixedString:
      return ec(e);
    case Ke.MemoString:
      return $4(e);
    case Ke.Asset:
      return A1(e);
    case Ke.PostCondition:
      return $1(e);
    case Ke.PublicKey:
      return ah(e);
    case Ke.LengthPrefixedList:
      return mp(e);
    case Ke.Payload:
      return I1(e);
    case Ke.TransactionAuthField:
      return N4(e);
    case Ke.MessageSignature:
      return wp(e);
  }
}
function nl(e) {
  const t = [];
  return t.push(nn(Jc(e.version, 1))), t.push(nn(e.hash160)), Rn(t);
}
function Qa(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = Gu(ut(t.readBytes(1))), r = ut(t.readBytes(20));
  return { type: Ke.Address, version: n, hash160: r };
}
function v1(e) {
  const t = [];
  return t.push(e.prefix), (e.prefix === Cr.Standard || e.prefix === Cr.Contract) && t.push(nl(e.address)), e.prefix === Cr.Contract && t.push(ec(e.contractName)), Rn(t);
}
function E4(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = t.readUInt8Enum(Cr, (o) => {
    throw new $r(`Unexpected Principal payload type: ${o}`);
  });
  if (n === Cr.Origin)
    return { type: Ke.Principal, prefix: n };
  const r = Qa(t);
  if (n === Cr.Standard)
    return { type: Ke.Principal, prefix: n, address: r };
  const s = ao(t);
  return {
    type: Ke.Principal,
    prefix: n,
    address: r,
    contractName: s
  };
}
function ec(e) {
  const t = [], n = oa(e.content), r = n.byteLength;
  return t.push(nn(Jc(r, e.lengthPrefixBytes))), t.push(n), Rn(t);
}
function ao(e, t, n) {
  t = t || 1;
  const r = Dr(e, mn) ? e : new mn(e), s = Gu(ut(r.readBytes(t))), o = Zc(r.readBytes(s));
  return To(o, t, n ?? 128);
}
function $4(e) {
  const t = [], n = oa(e.content), r = e$(ut(n), Iu * 2);
  return t.push(nn(r)), Rn(t);
}
function k1(e) {
  const t = Dr(e, mn) ? e : new mn(e);
  let n = Zc(t.readBytes(Iu));
  return n = n.replace(/\u0000*$/, ""), { type: Ke.MemoString, content: n };
}
function A1(e) {
  const t = [];
  return t.push(nl(e.address)), t.push(ec(e.contractName)), t.push(ec(e.assetName)), Rn(t);
}
function sh(e) {
  const t = Dr(e, mn) ? e : new mn(e);
  return {
    type: Ke.Asset,
    address: Qa(t),
    contractName: ao(t),
    assetName: ao(t)
  };
}
function mp(e) {
  const t = e.values, n = [];
  n.push(nn(Jc(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(ls(r));
  return Rn(n);
}
function E1(e, t, n) {
  const r = Dr(e, mn) ? e : new mn(e), s = Gu(ut(r.readBytes(4))), o = [];
  for (let i = 0; i < s; i++)
    switch (t) {
      case Ke.Address:
        o.push(Qa(r));
        break;
      case Ke.LengthPrefixedString:
        o.push(ao(r));
        break;
      case Ke.MemoString:
        o.push(k1(r));
        break;
      case Ke.Asset:
        o.push(sh(r));
        break;
      case Ke.PostCondition:
        o.push(L4(r));
        break;
      case Ke.PublicKey:
        o.push(ch(r));
        break;
      case Ke.TransactionAuthField:
        o.push(T4(r));
        break;
    }
  return yp(o, n);
}
function I4(e) {
  return ut($1(e));
}
function $1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(v1(e.principal)), (e.conditionType === kn.Fungible || e.conditionType === kn.NonFungible) && t.push(A1(e.asset)), e.conditionType === kn.NonFungible && t.push(Go(e.assetName)), t.push(e.conditionCode), e.conditionType === kn.STX || e.conditionType === kn.Fungible || e.conditionType === kn.Staking) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Pa("The post-condition amount may not be larger than 8 bytes");
    t.push(hi(e.amount, 8));
  }
  return Rn(t);
}
function L4(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = t.readUInt8Enum(kn, (c) => {
    throw new $r(`Could not read ${c} as PostConditionType`);
  }), r = E4(t);
  let s, o, i;
  switch (n) {
    case kn.STX:
      return s = t.readUInt8Enum(_c, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: kn.STX,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.Fungible:
      return o = sh(t), s = t.readUInt8Enum(_c, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: kn.Fungible,
        principal: r,
        conditionCode: s,
        amount: i,
        asset: o
      };
    case kn.NonFungible:
      o = sh(t);
      const c = Vo(t);
      return s = t.readUInt8Enum(Qf, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), {
        type: Ke.PostCondition,
        conditionType: kn.NonFungible,
        principal: r,
        conditionCode: s,
        asset: o,
        assetName: c
      };
    case kn.Staking:
      return s = t.readUInt8Enum(_c, (u) => {
        throw new $r(`Could not read ${u} as FungibleConditionCode`);
      }), i = BigInt(`0x${ut(t.readBytes(8))}`), {
        type: Ke.PostCondition,
        conditionType: kn.Staking,
        principal: r,
        conditionCode: s,
        amount: i
      };
    case kn.PoX: {
      const u = t.readUInt8Enum(eh, (d) => {
        throw new $r(`Could not read ${d} as PoxConditionCode`);
      });
      return {
        type: Ke.PostCondition,
        conditionType: kn.PoX,
        principal: r,
        conditionCode: u
      };
    }
  }
}
function I1(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case cn.TokenTransfer:
      t.push(Go(e.recipient)), t.push(hi(e.amount, 8)), t.push(ls(e.memo));
      break;
    case cn.ContractCall:
      t.push(ls(e.contractAddress)), t.push(ls(e.contractName)), t.push(ls(e.functionName));
      const n = new Uint8Array(4);
      Vi(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Go(r));
      });
      break;
    case cn.SmartContract:
      t.push(ls(e.contractName)), t.push(ls(e.codeBody));
      break;
    case cn.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(ls(e.contractName)), t.push(ls(e.codeBody));
      break;
    case cn.PoisonMicroblock:
      break;
    case cn.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case cn.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Go(e.recipient));
      break;
    case cn.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Go(e.recipient ? x1(e.recipient) : S1())), t.push(e.vrfProof);
      break;
    case cn.TenureChange:
      t.push(nn(e.tenureHash)), t.push(nn(e.previousTenureHash)), t.push(nn(e.burnViewHash)), t.push(nn(e.previousTenureEnd)), t.push(Vi(new Uint8Array(4), e.previousTenureBlocks)), t.push(Yx(new Uint8Array(1), e.cause)), t.push(nn(e.publicKeyHash));
      break;
  }
  return Rn(t);
}
function C4(e) {
  const t = Dr(e, mn) ? e : new mn(e);
  switch (t.readUInt8Enum(cn, (r) => {
    throw new Error(`Cannot recognize PayloadType: ${r}`);
  })) {
    case cn.TokenTransfer:
      const r = Vo(t), s = xr(t.readBytes(8)), o = k1(t);
      return y4(r, s, o);
    case cn.ContractCall:
      const i = Qa(t), c = ao(t), u = ao(t), d = [], h = t.readUInt32BE();
      for (let V = 0; V < h; V++) {
        const O = Vo(t);
        d.push(O);
      }
      return m4(i, c, u, d);
    case cn.SmartContract:
      const l = ao(t), g = ao(t, 4, 1e5);
      return ey(l, g);
    case cn.VersionedSmartContract: {
      const V = t.readUInt8Enum(Zf, (ue) => {
        throw new Error(`Cannot recognize ClarityVersion: ${ue}`);
      }), O = ao(t), D = ao(t, 4, g3);
      return ey(O, D, V);
    }
    case cn.PoisonMicroblock:
      return b4();
    case cn.Coinbase: {
      const V = t.readBytes(ji);
      return ty(V);
    }
    case cn.CoinbaseToAltRecipient: {
      const V = t.readBytes(ji), O = Vo(t);
      return ty(V, O);
    }
    case cn.NakamotoCoinbase: {
      const V = t.readBytes(ji), O = Vo(t), D = t.readBytes(Jf);
      return S4(V, O, D);
    }
    case cn.TenureChange:
      const b = ut(t.readBytes(20)), v = ut(t.readBytes(20)), x = ut(t.readBytes(20)), L = ut(t.readBytes(32)), j = t.readUInt32BE(), H = t.readUInt8Enum(th, (V) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${V}`);
      }), $ = ut(t.readBytes(20));
      return x4(b, v, x, L, j, H, $);
  }
}
function ih(e) {
  const t = Dr(e, mn) ? e : new mn(e);
  return oh(ut(t.readBytes(sd)));
}
function T4(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = t.readUInt8Enum($o, (r) => {
    throw new $r(`Could not read ${r} as AuthFieldType`);
  });
  switch (n) {
    case $o.PublicKeyCompressed:
      return Ha(Nn.Compressed, ch(t));
    case $o.PublicKeyUncompressed:
      return Ha(Nn.Uncompressed, lc(d$(ch(t).data)));
    case $o.SignatureCompressed:
      return Ha(Nn.Compressed, ih(t));
    case $o.SignatureUncompressed:
      return Ha(Nn.Uncompressed, ih(t));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(n)}`);
  }
}
function wp(e) {
  return nn(e.data);
}
function N4(e) {
  const t = [];
  switch (e.contents.type) {
    case Ke.PublicKey:
      t.push(e.pubKeyEncoding === Nn.Compressed ? $o.PublicKeyCompressed : $o.PublicKeyUncompressed), t.push(nn(u$(e.contents.data)));
      break;
    case Ke.MessageSignature:
      t.push(e.pubKeyEncoding === Nn.Compressed ? $o.SignatureCompressed : $o.SignatureUncompressed), t.push(wp(e.contents));
      break;
  }
  return Rn(t);
}
function ah(e) {
  return e.data.slice();
}
function ch(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = t.readUInt8(), r = n === 4 ? a3 : i3;
  return lc(Rn([n, t.readBytes(r)]));
}
function bp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === pn.P2PKH || t === pn.P2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === pn.P2WPKH || t === pn.P2WSH || t === pn.P2WSHNonSequential) && !r.map((s) => s.data).every(uc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case pn.P2PKH:
      return Cl(e, t$(r[0].data));
    case pn.P2WPKH:
      return Cl(e, n$(r[0].data));
    case pn.P2SH:
    case pn.P2SHNonSequential:
      return Cl(e, r$(n, r.map(ah)));
    case pn.P2WSH:
    case pn.P2WSHNonSequential:
      return Cl(e, o$(n, r.map(ah)));
  }
}
function Cl(e, t) {
  return { type: Ke.Address, version: e, hash160: t };
}
function Sp(e) {
  return aa.c32address(e.version, e.hash160);
}
function ny(e) {
  const [t, n, r] = e.split(/\.|::/);
  return v4(t, n, r);
}
function xc(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return k4(t, n);
  } else
    return A4(e);
}
function B4(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return P4(t, n);
  } else
    return _4(e);
}
function _4(e) {
  const t = wi(e);
  return { type: Zt.PrincipalStandard, value: Sp(t) };
}
function M4(e) {
  return { type: Zt.PrincipalStandard, value: Sp(e) };
}
function P4(e, t) {
  const n = wi(e), r = To(t);
  return L1(n, r);
}
function L1(e, t) {
  if (oa(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return {
    type: Zt.PrincipalContract,
    value: `${Sp(e)}.${t.content}`
  };
}
function H4(e) {
  return { type: Zt.ResponseErr, value: e };
}
function O4(e) {
  return { type: Zt.ResponseOk, value: e };
}
const U4 = (e) => ({ type: Zt.StringASCII, value: e }), D4 = (e) => ({ type: Zt.StringUTF8, value: e });
function F4(e) {
  for (const t in e)
    if (!s$(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Zt.Tuple, value: e };
}
function Vo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new mn(nn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new mn(e) : t = e;
  switch (t.readUInt8Enum(Qn, (r) => {
    throw new $r(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Qn.int:
      return f4(Hf(t.readBytes(16)));
    case Qn.uint:
      return h4(t.readBytes(16));
    case Qn.buffer:
      const r = t.readUInt32BE();
      return u4(t.readBytes(r));
    case Qn.true:
      return c4();
    case Qn.false:
      return l4();
    case Qn.address:
      const s = Qa(t);
      return M4(s);
    case Qn.contract:
      const o = Qa(t), i = ao(t);
      return L1(o, i);
    case Qn.ok:
      return O4(Vo(t));
    case Qn.err:
      return H4(Vo(t));
    case Qn.none:
      return S1();
    case Qn.some:
      return x1(Vo(t));
    case Qn.list:
      const c = t.readUInt32BE(), u = [];
      for (let x = 0; x < c; x++)
        u.push(Vo(t));
      return p4(u);
    case Qn.tuple:
      const d = t.readUInt32BE(), h = {};
      for (let x = 0; x < d; x++) {
        const L = ao(t).content;
        if (L === void 0)
          throw new $r('"content" is undefined');
        h[L] = Vo(t);
      }
      return F4(h);
    case Qn.ascii:
      const l = t.readUInt32BE(), g = Dx(t.readBytes(l));
      return U4(g);
    case Qn.utf8:
      const b = t.readUInt32BE(), v = Zc(t.readBytes(b));
      return D4(v);
    default:
      throw new $r("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
function Jo(e, t) {
  return Rn([gp(e), t]);
}
function j4(e) {
  return new Uint8Array([gp(e.type)]);
}
function R4(e) {
  return e.type === Zt.OptionalNone ? new Uint8Array([gp(e.type)]) : Jo(e.type, Go(e.value));
}
function z4(e) {
  const t = new Uint8Array(4);
  return Vi(t, Math.ceil(e.value.length / 2), 0), Jo(e.type, Ko(t, nn(e.value)));
}
function V4(e) {
  const t = Gh(Mx(BigInt(e.value), BigInt(s3)), d1);
  return Jo(e.type, t);
}
function X4(e) {
  const t = Gh(BigInt(e.value), d1);
  return Jo(e.type, t);
}
function G4(e) {
  return Jo(e.type, nl(wi(e.value)));
}
function Y4(e) {
  const [t, n] = i$(e.value);
  return Jo(e.type, Ko(nl(wi(t)), ec(To(n))));
}
function q4(e) {
  return Jo(e.type, Go(e.value));
}
function K4(e) {
  const t = [], n = new Uint8Array(4);
  Vi(n, e.value.length, 0), t.push(n);
  for (const r of e.value) {
    const s = Go(r);
    t.push(s);
  }
  return Jo(e.type, Rn(t));
}
function W4(e) {
  const t = [], n = new Uint8Array(4);
  Vi(n, Object.keys(e.value).length, 0), t.push(n);
  const r = Object.keys(e.value).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = To(s);
    t.push(ec(o));
    const i = Go(e.value[s]);
    t.push(i);
  }
  return Jo(e.type, Rn(t));
}
function C1(e, t) {
  const n = [], r = t == "ascii" ? Ux(e.value) : oa(e.value), s = new Uint8Array(4);
  return Vi(s, r.length, 0), n.push(s), n.push(r), Jo(e.type, Rn(n));
}
function J4(e) {
  return C1(e, "ascii");
}
function Z4(e) {
  return C1(e, "utf8");
}
function lh(e) {
  return ut(Go(e));
}
function Go(e) {
  switch (e.type) {
    case Zt.BoolTrue:
    case Zt.BoolFalse:
      return j4(e);
    case Zt.OptionalNone:
    case Zt.OptionalSome:
      return R4(e);
    case Zt.Buffer:
      return z4(e);
    case Zt.UInt:
      return X4(e);
    case Zt.Int:
      return V4(e);
    case Zt.PrincipalStandard:
      return G4(e);
    case Zt.PrincipalContract:
      return Y4(e);
    case Zt.ResponseOk:
    case Zt.ResponseErr:
      return q4(e);
    case Zt.List:
      return K4(e);
    case Zt.Tuple:
      return W4(e);
    case Zt.StringASCII:
      return J4(e);
    case Zt.StringUTF8:
      return Z4(e);
    default:
      throw new Pa("Unable to serialize. Invalid Clarity Value.");
  }
}
const Q4 = (e) => e.length % 2 ? `0${e}` : e, e$ = (e, t) => e.padEnd(t, "0"), T1 = (e, t) => e ? oa(e).length > t : !1;
function uh(e) {
  return a1(e);
}
const jc = (e) => M3(fp(e)), xp = (e) => ut(a4(e)), t$ = (e) => ut(jc(e)), n$ = (e) => {
  const t = jc(e), n = Ko(new Uint8Array([0]), new Uint8Array([t.length]), t), r = jc(n);
  return ut(r);
}, r$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = jc(r);
  return ut(s);
}, o$ = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = Rn(n), s = fp(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = Rn(o), c = jc(i);
  return ut(c);
};
function s$(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function i$(e) {
  const [t, n] = e.split(".");
  if (!t || !n)
    throw new Error(`Invalid contract identifier: ${e}`);
  return [t, n];
}
Dn.hmacSha256Sync = (e, ...t) => {
  const n = g1.create(fp, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function lc(e) {
  return e = typeof e == "string" ? nn(e) : e, {
    type: Ke.PublicKey,
    data: e
  };
}
function a$(e, t, n = Nn.Compressed) {
  const r = zx(t), s = new Jr(og(r.r), og(r.s)), o = Vt.fromSignature(e, s, r.recoveryId), i = n === Nn.Compressed;
  return o.toHex(i);
}
function c$(e) {
  return typeof e == "string" ? e : ut(e);
}
const vp = c$;
function N1(e) {
  return (typeof e == "string" ? e.length / 2 : e.byteLength) === Rx;
}
function uc(e) {
  return !vp(e).startsWith("04");
}
function l$(e) {
  e = Yh(e);
  const t = N1(e);
  return ut(Qc(e.slice(0, 32), t));
}
function u$(e) {
  return Vt.fromHex(vp(e)).toHex(!0);
}
function d$(e) {
  return Vt.fromHex(vp(e)).toHex(!1);
}
function f$(e, t) {
  e = Yh(e);
  const [n, r] = qu(t, e.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  return Jc(r, 1) + Jr.fromHex(n).toCompactHex();
}
function kp() {
  return {
    type: Ke.MessageSignature,
    data: ut(new Uint8Array(sd))
  };
}
function B1(e, t, n, r) {
  const s = bp(0, e, 1, [lc(t)]).hash160, o = uc(t) ? Nn.Compressed : Nn.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: xr(n),
    fee: xr(r),
    keyEncoding: o,
    signature: kp()
  };
}
function Rc(e) {
  return "signature" in e;
}
function ry(e) {
  return e === pn.P2SH || e === pn.P2WSH;
}
function h$(e) {
  return e === pn.P2SHNonSequential || e === pn.P2WSHNonSequential;
}
function oy(e) {
  const t = uh(e);
  return t.nonce = 0, t.fee = 0, Rc(t) ? t.signature = kp() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function p$(e) {
  const t = [
    e.hashMode,
    nn(e.signer),
    hi(e.nonce, 8),
    hi(e.fee, 8),
    e.keyEncoding,
    wp(e.signature)
  ];
  return Rn(t);
}
function g$(e) {
  const t = [
    e.hashMode,
    nn(e.signer),
    hi(e.nonce, 8),
    hi(e.fee, 8)
  ], n = yp(e.fields);
  t.push(mp(n));
  const r = new Uint8Array(2);
  return Xx(r, e.signaturesRequired, 0), t.push(r), Rn(t);
}
function y$(e, t) {
  const n = ut(t.readBytes(20)), r = BigInt(`0x${ut(t.readBytes(8))}`), s = BigInt(`0x${ut(t.readBytes(8))}`), o = t.readUInt8Enum(Nn, (c) => {
    throw new $r(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === pn.P2WPKH && o != Nn.Compressed)
    throw new $r("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = ih(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function m$(e, t) {
  const n = ut(t.readBytes(20)), r = BigInt("0x" + ut(t.readBytes(8))), s = BigInt("0x" + ut(t.readBytes(8))), o = E1(t, Ke.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case Ke.PublicKey:
        uc(d.contents.data) || (i = !0);
        break;
      case Ke.MessageSignature:
        if (d.pubKeyEncoding === Nn.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Pi("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === pn.P2WSH || e === pn.P2WSHNonSequential))
    throw new Pi("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function Vd(e) {
  return Rc(e) ? p$(e) : g$(e);
}
function Xd(e) {
  const t = e.readUInt8Enum(pn, (n) => {
    throw new $r(`Could not parse ${n} as AddressHashMode`);
  });
  return t === pn.P2PKH || t === pn.P2WPKH ? y$(t, e) : m$(t, e);
}
function _1(e, t, n, r) {
  const o = e + ut(new Uint8Array([t])) + ut(hi(n, 8)) + ut(hi(r, 8));
  if (nn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return xp(nn(o));
}
function M1(e, t, n) {
  const r = 33 + sd, s = uc(t.data) ? Nn.Compressed : Nn.Uncompressed, o = e + Q4(s.toString(16)) + n, i = nn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return xp(i);
}
function w$(e, t, n, r, s) {
  const o = _1(e, t, n, r), i = f$(s, o), c = lc(l$(s)), u = M1(o, c, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function P1(e, t, n, r, s, o) {
  const i = _1(e, t, n, r), c = lc(a$(i, o, s)), u = M1(i, c, o);
  return {
    pubKey: c,
    nextSigHash: u
  };
}
function b$() {
  const e = B1(pn.P2PKH, "", 0, 0);
  return e.signer = g4().hash160, e.keyEncoding = Nn.Compressed, e.signature = kp(), e;
}
function sy(e, t, n) {
  return Rc(e) ? S$(e, t, n) : x$(e, t, n);
}
function S$(e, t, n) {
  const { pubKey: r, nextSigHash: s } = P1(t, n, e.fee, e.nonce, e.keyEncoding, e.signature.data), o = bp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Pi(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function x$(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case Ke.PublicKey:
        uc(u.contents.data) || (o = !0), r.push(u.contents);
        break;
      case Ke.MessageSignature:
        u.pubKeyEncoding === Nn.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = P1(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents.data);
        if (ry(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new Pi("Too many signatures");
        break;
    }
  if (ry(e.hashMode) && i !== e.signaturesRequired || h$(e.hashMode) && i < e.signaturesRequired)
    throw new Pi("Incorrect number of signatures");
  if (o && (e.hashMode === pn.P2WSH || e.hashMode === pn.P2WSHNonSequential))
    throw new Pi("Uncompressed keys are not allowed in this hash mode");
  const c = bp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new Pi(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function H1(e) {
  return {
    authType: On.Standard,
    spendingCondition: e
  };
}
function O1(e, t) {
  return {
    authType: On.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || B1(pn.P2PKH, "0".repeat(66), 0, 0)
  };
}
function iy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case On.Standard:
        return H1(oy(e.spendingCondition));
      case On.Sponsored:
        return O1(oy(e.spendingCondition), b$());
      default:
        throw new Cu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function v$(e, t) {
  switch (e.authType) {
    case On.Standard:
      return sy(e.spendingCondition, t, On.Standard);
    case On.Sponsored:
      return sy(e.spendingCondition, t, On.Standard);
    default:
      throw new Cu("Invalid origin auth type");
  }
}
function k$(e, t) {
  switch (e.authType) {
    case On.Standard:
      const n = {
        ...e.spendingCondition,
        fee: xr(t)
      };
      return { ...e, spendingCondition: n };
    case On.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: xr(t)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function A$(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function E$(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: xr(t)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function $$(e, t) {
  const n = {
    ...t,
    nonce: xr(t.nonce),
    fee: xr(t.fee)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function I$(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case On.Standard:
      t.push(Vd(e.spendingCondition));
      break;
    case On.Sponsored:
      t.push(Vd(e.spendingCondition)), t.push(Vd(e.sponsorSpendingCondition));
      break;
  }
  return Rn(t);
}
function L$(e) {
  const t = e.readUInt8Enum(On, (r) => {
    throw new $r(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case On.Standard:
      return n = Xd(e), H1(n);
    case On.Sponsored:
      n = Xd(e);
      const r = Xd(e);
      return O1(n, r);
  }
}
class C$ {
  constructor({ auth: t, payload: n, postConditions: r = yp([]), postConditionMode: s = Lu.Deny, transactionVersion: o, chainId: i, network: c = "mainnet" }) {
    c = n3(c), this.transactionVersion = o ?? c.transactionVersion, this.chainId = i ?? c.chainId, this.auth = t, "amount" in n ? this.payload = {
      ...n,
      amount: xr(n.amount)
    } : this.payload = n, this.postConditionMode = s, this.postConditions = r, this.anchorMode = Xr.Any;
  }
  signBegin() {
    const t = uh(this);
    return t.auth = iy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = uh(this);
    return t.auth = iy(t.auth), t.txid();
  }
  verifyOrigin() {
    return v$(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, On.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === On.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, On.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = typeof t == "object" && "type" in t ? t : lc(t), r = this.auth.spendingCondition;
    if (r && !Rc(r)) {
      const s = uc(n.data);
      r.fields.push(Ha(s ? Nn.Compressed : Nn.Uncompressed, n));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = w$(n, r, t.fee, t.nonce, s);
    if (Rc(t))
      t.signature = oh(o);
    else {
      const c = N1(s);
      t.fields.push(Ha(c ? Nn.Compressed : Nn.Uncompressed, oh(o)));
    }
    return i;
  }
  txid() {
    const t = this.serializeBytes();
    return xp(t);
  }
  setSponsor(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Cu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = $$(this.auth, t);
  }
  setFee(t) {
    this.auth = k$(this.auth, t);
  }
  setNonce(t) {
    this.auth = A$(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != On.Sponsored)
      throw new Cu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = E$(this.auth, t);
  }
  serialize() {
    return ut(this.serializeBytes());
  }
  serializeBytes() {
    if (this.transactionVersion === void 0)
      throw new Pa('"transactionVersion" is undefined');
    if (this.chainId === void 0)
      throw new Pa('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Pa('"auth" is undefined');
    if (this.payload === void 0)
      throw new Pa('"payload" is undefined');
    const t = [];
    t.push(this.transactionVersion);
    const n = new Uint8Array(4);
    return Vi(n, this.chainId, 0), t.push(n), t.push(I$(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(mp(this.postConditions)), t.push(I1(this.payload)), Rn(t);
  }
}
function T$(e) {
  const t = Dr(e, mn) ? e : new mn(e), n = t.readUInt8Enum(Zi, (h) => {
    throw new Error(`Could not parse ${h} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = L$(t), o = t.readUInt8Enum(Xr, (h) => {
    throw new Error(`Could not parse ${h} as AnchorMode`);
  }), i = t.readUInt8Enum(Lu, (h) => {
    throw new Error(`Could not parse ${h} as PostConditionMode`);
  }), c = E1(t, Ke.PostCondition), u = C4(t), d = new C$({
    transactionVersion: n,
    chainId: r,
    auth: s,
    payload: u,
    postConditions: c,
    postConditionMode: i
  });
  return d.anchorMode = o, d;
}
const ay = BigInt("18446744073709551615");
function Gd(e) {
  const t = xr(e);
  if (t < 0n || t > ay)
    throw new RangeError(`Post-condition amount must be between 0 and ${ay} (u64 max), received: ${t}`);
  return t;
}
var dh;
(function(e) {
  e[e.eq = 1] = "eq", e[e.gt = 2] = "gt", e[e.lt = 4] = "lt", e[e.gte = 3] = "gte", e[e.lte = 5] = "lte", e[e.sent = 16] = "sent", e[e["not-sent"] = 17] = "not-sent", e[e["maybe-sent"] = 18] = "maybe-sent";
})(dh || (dh = {}));
var fh;
(function(e) {
  e[e["will-not-perform"] = 48] = "will-not-perform", e[e["may-perform"] = 49] = "may-perform", e[e["will-perform"] = 50] = "will-perform";
})(fh || (fh = {}));
function N$(e) {
  switch (e.type) {
    case "stx-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: kn.STX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Cr.Origin } : xc(e.address),
        conditionCode: Tl(e.condition),
        amount: Gd(e.amount)
      };
    case "ft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: kn.Fungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Cr.Origin } : xc(e.address),
        conditionCode: Tl(e.condition),
        amount: Gd(e.amount),
        asset: ny(e.asset)
      };
    case "nft-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: kn.NonFungible,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Cr.Origin } : xc(e.address),
        conditionCode: Tl(e.condition),
        asset: ny(e.asset),
        assetName: e.assetId
      };
    case "staking-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: kn.Staking,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Cr.Origin } : xc(e.address),
        conditionCode: Tl(e.condition),
        amount: Gd(e.amount)
      };
    case "pox-postcondition":
      return {
        type: Ke.PostCondition,
        conditionType: kn.PoX,
        principal: e.address === "origin" ? { type: Ke.Principal, prefix: Cr.Origin } : xc(e.address),
        conditionCode: B$(e.condition)
      };
    default:
      throw new Error("Invalid post condition type");
  }
}
function Tl(e) {
  return dh[e];
}
function B$(e) {
  return fh[e];
}
function U1(e) {
  const t = N$(e);
  return I4(t);
}
function _$(e, t, n) {
  return Ep(D1(e), n);
}
function D1(e, t) {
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
      r = r.padStart(r.length + r.length % 2, "0"), n = zc(r);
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
    return BigInt(`0x${H$(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Ap(e, t = 8) {
  return (typeof e == "bigint" ? e : D1(e)).toString(16).padStart(t * 2, "0");
}
function Ep(e, t = 16) {
  const n = Ap(e, t);
  return zc(n);
}
function M$(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
const P$ = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function H$(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += P$[n];
  return t;
}
function zc(e) {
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
function $p(e) {
  return new TextEncoder().encode(e);
}
function O$(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function U$(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function cy(e) {
  if (e.some(U$))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function Ip(...e) {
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
function ws(e) {
  return Ip(...e.map((t) => typeof t == "number" ? cy([t]) : t instanceof Array ? cy(t) : t));
}
function cd(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var hh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(hh || (hh = {}));
hh.Mainnet;
const D$ = 128, F$ = 128, F1 = 16;
var ph;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(ph || (ph = {}));
var ly;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(ly || (ly = {}));
var uy;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(uy || (uy = {}));
var ko;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(ko || (ko = {}));
const Yd = ["onChainOnly", "offChainOnly", "any"];
Yd[0] + "", ko.OnChainOnly, Yd[1] + "", ko.OffChainOnly, Yd[2] + "", ko.Any, ko.OnChainOnly + "", ko.OnChainOnly, ko.OffChainOnly + "", ko.OffChainOnly, ko.Any + "", ko.Any;
var gh;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(gh || (gh = {}));
gh.Mainnet;
var dy;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(dy || (dy = {}));
var Ni;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ni || (Ni = {}));
var fy;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(fy || (fy = {}));
var hy;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(hy || (hy = {}));
var py;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(py || (py = {}));
var gy;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(gy || (gy = {}));
var yy;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(yy || (yy = {}));
var my;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(my || (my = {}));
var yh;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(yh || (yh = {}));
var wy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(wy || (wy = {}));
var by;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(by || (by = {}));
function mh(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function j$(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function j1(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function R$(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  mh(e.outputLen), mh(e.blockLen);
}
function z$(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function V$(e, t) {
  j1(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const qd = {
  number: mh,
  bool: j$,
  bytes: j1,
  hash: R$,
  exists: z$,
  output: V$
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Kd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), jo = (e, t) => e << 32 - t | e >>> t, X$ = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!X$)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function G$(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function R1(e) {
  if (typeof e == "string" && (e = G$(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
let Y$ = class {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
};
function la(e) {
  const t = (r) => e().update(R1(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function q$(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
let Lp = class extends Y$ {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Kd(this.buffer);
  }
  update(t) {
    qd.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = R1(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Kd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    qd.exists(this), qd.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    q$(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Kd(t), u = this.outputLen;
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
const K$ = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), z1 = Uint8Array.from({ length: 16 }, (e, t) => t), W$ = z1.map((e) => (9 * e + 5) % 16);
let Cp = [z1], Tp = [W$];
for (let e = 0; e < 4; e++)
  for (let t of [Cp, Tp])
    t.push(t[e].map((n) => K$[n]));
const V1 = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), J$ = Cp.map((e, t) => e.map((n) => V1[t][n])), Z$ = Tp.map((e, t) => e.map((n) => V1[t][n])), Q$ = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), e5 = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Nl = (e, t) => e << t | e >>> 32 - t;
function Sy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Bl = new Uint32Array(16);
let t5 = class extends Lp {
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
    for (let b = 0; b < 16; b++, n += 4)
      Bl[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, x = Q$[b], L = e5[b], j = Cp[b], H = Tp[b], $ = J$[b], V = Z$[b];
      for (let O = 0; O < 16; O++) {
        const D = Nl(r + Sy(b, o, c, d) + Bl[j[O]] + x, $[O]) + l | 0;
        r = l, l = d, d = Nl(c, 10) | 0, c = o, o = D;
      }
      for (let O = 0; O < 16; O++) {
        const D = Nl(s + Sy(v, i, u, h) + Bl[H[O]] + L, V[O]) + g | 0;
        s = g, g = h, h = Nl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Bl.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
};
la(() => new t5());
const n5 = (e, t, n) => e & t ^ ~e & n, r5 = (e, t, n) => e & t ^ e & n ^ t & n, o5 = new Uint32Array([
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
]), Xs = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Gs = new Uint32Array(64);
let X1 = class extends Lp {
  constructor() {
    super(64, 32, 8, !1), this.A = Xs[0] | 0, this.B = Xs[1] | 0, this.C = Xs[2] | 0, this.D = Xs[3] | 0, this.E = Xs[4] | 0, this.F = Xs[5] | 0, this.G = Xs[6] | 0, this.H = Xs[7] | 0;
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
      Gs[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Gs[l - 15], b = Gs[l - 2], v = jo(g, 7) ^ jo(g, 18) ^ g >>> 3, x = jo(b, 17) ^ jo(b, 19) ^ b >>> 10;
      Gs[l] = x + Gs[l - 7] + v + Gs[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = jo(c, 6) ^ jo(c, 11) ^ jo(c, 25), b = h + g + n5(c, u, d) + o5[l] + Gs[l] | 0, x = (jo(r, 2) ^ jo(r, 13) ^ jo(r, 22)) + r5(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Gs.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}, s5 = class extends X1 {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
};
la(() => new X1());
la(() => new s5());
const _l = BigInt(2 ** 32 - 1), wh = BigInt(32);
function G1(e, t = !1) {
  return t ? { h: Number(e & _l), l: Number(e >> wh & _l) } : { h: Number(e >> wh & _l) | 0, l: Number(e & _l) | 0 };
}
function i5(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = G1(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const a5 = (e, t) => BigInt(e >>> 0) << wh | BigInt(t >>> 0), c5 = (e, t, n) => e >>> n, l5 = (e, t, n) => e << 32 - n | t >>> n, u5 = (e, t, n) => e >>> n | t << 32 - n, d5 = (e, t, n) => e << 32 - n | t >>> n, f5 = (e, t, n) => e << 64 - n | t >>> n - 32, h5 = (e, t, n) => e >>> n - 32 | t << 64 - n, p5 = (e, t) => t, g5 = (e, t) => e, y5 = (e, t, n) => e << n | t >>> 32 - n, m5 = (e, t, n) => t << n | e >>> 32 - n, w5 = (e, t, n) => t << n - 32 | e >>> 64 - n, b5 = (e, t, n) => e << n - 32 | t >>> 64 - n;
function S5(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const x5 = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), v5 = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, k5 = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), A5 = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, E5 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), $5 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Dt = {
  fromBig: G1,
  split: i5,
  toBig: a5,
  shrSH: c5,
  shrSL: l5,
  rotrSH: u5,
  rotrSL: d5,
  rotrBH: f5,
  rotrBL: h5,
  rotr32H: p5,
  rotr32L: g5,
  rotlSH: y5,
  rotlSL: m5,
  rotlBH: w5,
  rotlBL: b5,
  add: S5,
  add3L: x5,
  add3H: v5,
  add4L: k5,
  add4H: A5,
  add5H: $5,
  add5L: E5
}, [I5, L5] = Dt.split([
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
].map((e) => BigInt(e))), Ys = new Uint32Array(80), qs = new Uint32Array(80);
let ld = class extends Lp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      Ys[$] = t.getUint32(n), qs[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = Ys[$ - 15] | 0, O = qs[$ - 15] | 0, D = Dt.rotrSH(V, O, 1) ^ Dt.rotrSH(V, O, 8) ^ Dt.shrSH(V, O, 7), ue = Dt.rotrSL(V, O, 1) ^ Dt.rotrSL(V, O, 8) ^ Dt.shrSL(V, O, 7), ne = Ys[$ - 2] | 0, ee = qs[$ - 2] | 0, w = Dt.rotrSH(ne, ee, 19) ^ Dt.rotrBH(ne, ee, 61) ^ Dt.shrSH(ne, ee, 6), E = Dt.rotrSL(ne, ee, 19) ^ Dt.rotrBL(ne, ee, 61) ^ Dt.shrSL(ne, ee, 6), R = Dt.add4L(ue, E, qs[$ - 7], qs[$ - 16]), U = Dt.add4H(R, D, w, Ys[$ - 7], Ys[$ - 16]);
      Ys[$] = U | 0, qs[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Dt.rotrSH(l, g, 14) ^ Dt.rotrSH(l, g, 18) ^ Dt.rotrBH(l, g, 41), O = Dt.rotrSL(l, g, 14) ^ Dt.rotrSL(l, g, 18) ^ Dt.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Dt.add5L(H, O, ue, L5[$], qs[$]), ee = Dt.add5H(ne, j, V, D, I5[$], Ys[$]), w = ne | 0, E = Dt.rotrSH(r, s, 28) ^ Dt.rotrBH(r, s, 34) ^ Dt.rotrBH(r, s, 39), R = Dt.rotrSL(r, s, 28) ^ Dt.rotrBL(r, s, 34) ^ Dt.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Dt.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Dt.add3L(w, R, W);
      r = Dt.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Dt.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Dt.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Dt.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Dt.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Dt.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Dt.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Dt.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Dt.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    Ys.fill(0), qs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}, C5 = class extends ld {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}, T5 = class extends ld {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}, N5 = class extends ld {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
};
la(() => new ld());
la(() => new C5());
la(() => new T5());
la(() => new N5());
function B5(e, t, n) {
  const s = D$;
  if (q5(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: ph.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: 1,
    maxLengthBytes: s
  };
}
var sr;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(sr || (sr = {}));
let _5 = class extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}, Y1 = class extends _5 {
  constructor(t) {
    super(t);
  }
};
function ud(e) {
  const t = [];
  return t.push(zc(Ap(e.version, 1))), t.push(zc(e.hash160)), ws(t);
}
function M5(e) {
  const t = [];
  return t.push(e.prefix), t.push(ud(e.address)), e.prefix === yh.Contract && t.push(Vc(e.contractName)), ws(t);
}
function Vc(e) {
  const t = [], n = $p(e.content), r = n.byteLength;
  return t.push(zc(Ap(r, e.lengthPrefixBytes))), t.push(n), ws(t);
}
function P5(e) {
  const t = [];
  return t.push(ud(e.address)), t.push(Vc(e.contractName)), t.push(Vc(e.assetName)), ws(t);
}
function q1(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(M5(e.principal)), (e.conditionType === Ni.Fungible || e.conditionType === Ni.NonFungible) && t.push(P5(e.assetInfo)), e.conditionType === Ni.NonFungible && t.push(pi(e.assetName)), t.push(e.conditionCode), e.conditionType === Ni.STX || e.conditionType === Ni.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Y1("The post-condition amount may not be larger than 8 bytes");
    t.push(_$(e.amount, !1, 8));
  }
  return ws(t);
}
function Zo(e, t) {
  return ws([e, t]);
}
function H5(e) {
  return new Uint8Array([e.type]);
}
function O5(e) {
  return e.type === sr.OptionalNone ? new Uint8Array([e.type]) : Zo(e.type, pi(e.value));
}
function U5(e) {
  const t = new Uint8Array(4);
  return cd(t, e.buffer.length, 0), Zo(e.type, Ip(t, e.buffer));
}
function D5(e) {
  const t = Ep(M$(e.value, BigInt(F$)), F1);
  return Zo(e.type, t);
}
function F5(e) {
  const t = Ep(e.value, F1);
  return Zo(e.type, t);
}
function j5(e) {
  return Zo(e.type, ud(e.address));
}
function R5(e) {
  return Zo(e.type, Ip(ud(e.address), Vc(e.contractName)));
}
function z5(e) {
  return Zo(e.type, pi(e.value));
}
function V5(e) {
  const t = [], n = new Uint8Array(4);
  cd(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = pi(r);
    t.push(s);
  }
  return Zo(e.type, ws(t));
}
function X5(e) {
  const t = [], n = new Uint8Array(4);
  cd(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = B5(s);
    t.push(Vc(o));
    const i = pi(e.data[s]);
    t.push(i);
  }
  return Zo(e.type, ws(t));
}
function K1(e, t) {
  const n = [], r = t == "ascii" ? O$(e.data) : $p(e.data), s = new Uint8Array(4);
  return cd(s, r.length, 0), n.push(s), n.push(r), Zo(e.type, ws(n));
}
function G5(e) {
  return K1(e, "ascii");
}
function Y5(e) {
  return K1(e, "utf8");
}
function pi(e) {
  switch (e.type) {
    case sr.BoolTrue:
    case sr.BoolFalse:
      return H5(e);
    case sr.OptionalNone:
    case sr.OptionalSome:
      return O5(e);
    case sr.Buffer:
      return U5(e);
    case sr.UInt:
      return F5(e);
    case sr.Int:
      return D5(e);
    case sr.PrincipalStandard:
      return j5(e);
    case sr.PrincipalContract:
      return R5(e);
    case sr.ResponseOk:
    case sr.ResponseErr:
      return z5(e);
    case sr.List:
      return V5(e);
    case sr.Tuple:
      return X5(e);
    case sr.StringASCII:
      return G5(e);
    case sr.StringUTF8:
      return Y5(e);
    default:
      throw new Y1("Unable to serialize. Invalid Clarity Value.");
  }
}
const q5 = (e, t) => e ? $p(e).length > t : !1, K5 = "connect-ui";
let cu, W1, Gr = !1, bh = !1;
const ms = (e, t = "") => () => {
}, W5 = (e, t) => () => {
}, J5 = "{visibility:hidden}.hydrated{visibility:inherit}", xy = {}, Z5 = "http://www.w3.org/2000/svg", Q5 = "http://www.w3.org/1999/xhtml", e8 = (e) => e != null, Np = (e) => (e = typeof e, e === "object" || e === "function");
function J1(e) {
  var t, n, r;
  return (r = (n = (t = e.head) === null || t === void 0 ? void 0 : t.querySelector('meta[name="csp-nonce"]')) === null || n === void 0 ? void 0 : n.getAttribute("content")) !== null && r !== void 0 ? r : void 0;
}
const _t = (e, t, ...n) => {
  let r = null, s = !1, o = !1;
  const i = [], c = (d) => {
    for (let h = 0; h < d.length; h++)
      r = d[h], Array.isArray(r) ? c(r) : r != null && typeof r != "boolean" && ((s = typeof e != "function" && !Np(r)) && (r = String(r)), s && o ? i[i.length - 1].$text$ += r : i.push(s ? Sh(null, r) : r), o = s);
  };
  if (c(n), t) {
    const d = t.className || t.class;
    d && (t.class = typeof d != "object" ? d : Object.keys(d).filter((h) => d[h]).join(" "));
  }
  const u = Sh(e, null);
  return u.$attrs$ = t, i.length > 0 && (u.$children$ = i), u;
}, Sh = (e, t) => {
  const n = {
    $flags$: 0,
    $tag$: e,
    $text$: t,
    $elm$: null,
    $children$: null
  };
  return n.$attrs$ = null, n;
}, t8 = {}, n8 = (e) => e && e.$tag$ === t8, r8 = (e, t) => e != null && !Np(e) && t & 4 ? e === "false" ? !1 : e === "" || !!e : e, o8 = (e) => dc(e).$hostElement$, s8 = (e, t, n) => {
  const r = Sr.ce(t, n);
  return e.dispatchEvent(r), r;
}, vy = /* @__PURE__ */ new WeakMap(), i8 = (e, t, n) => {
  let r = Tu.get(e);
  $8 && n ? (r = r || new CSSStyleSheet(), typeof r == "string" ? r = t : r.replaceSync(t)) : r = t, Tu.set(e, r);
}, a8 = (e, t, n, r) => {
  var s;
  let o = Z1(t);
  const i = Tu.get(o);
  if (e = e.nodeType === 11 ? e : Yo, i)
    if (typeof i == "string") {
      e = e.head || e;
      let c = vy.get(e), u;
      if (c || vy.set(e, c = /* @__PURE__ */ new Set()), !c.has(o)) {
        {
          u = Yo.createElement("style"), u.innerHTML = i;
          const d = (s = Sr.$nonce$) !== null && s !== void 0 ? s : J1(Yo);
          d != null && u.setAttribute("nonce", d), e.insertBefore(u, e.querySelector("link"));
        }
        c && c.add(o);
      }
    } else e.adoptedStyleSheets.includes(i) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, i]);
  return o;
}, c8 = (e) => {
  const t = e.$cmpMeta$, n = e.$hostElement$, r = t.$flags$, s = ms("attachStyles", t.$tagName$), o = a8(n.shadowRoot ? n.shadowRoot : n.getRootNode(), t);
  r & 10 && (n["s-sc"] = o, n.classList.add(o + "-h")), s();
}, Z1 = (e, t) => "sc-" + e.$tagName$, ky = (e, t, n, r, s, o) => {
  if (n !== r) {
    let i = Ey(e, t), c = t.toLowerCase();
    if (t === "class") {
      const u = e.classList, d = Ay(n), h = Ay(r);
      u.remove(...d.filter((l) => l && !h.includes(l))), u.add(...h.filter((l) => l && !d.includes(l)));
    } else if (!i && t[0] === "o" && t[1] === "n")
      t[2] === "-" ? t = t.slice(3) : Ey(dd, c) ? t = c.slice(2) : t = c[2] + t.slice(3), n && Sr.rel(e, t, n, !1), r && Sr.ael(e, t, r, !1);
    else {
      const u = Np(r);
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
}, l8 = /\s/, Ay = (e) => e ? e.split(l8) : [], Q1 = (e, t, n, r) => {
  const s = t.$elm$.nodeType === 11 && t.$elm$.host ? t.$elm$.host : t.$elm$, o = e && e.$attrs$ || xy, i = t.$attrs$ || xy;
  for (r in o)
    r in i || ky(s, r, o[r], void 0, n, t.$flags$);
  for (r in i)
    ky(s, r, o[r], i[r], n, t.$flags$);
}, Bp = (e, t, n, r) => {
  const s = t.$children$[n];
  let o = 0, i, c;
  if (s.$text$ !== null)
    i = s.$elm$ = Yo.createTextNode(s.$text$);
  else {
    if (Gr || (Gr = s.$tag$ === "svg"), i = s.$elm$ = Yo.createElementNS(Gr ? Z5 : Q5, s.$tag$), Gr && s.$tag$ === "foreignObject" && (Gr = !1), Q1(null, s, Gr), e8(cu) && i["s-si"] !== cu && i.classList.add(i["s-si"] = cu), s.$children$)
      for (o = 0; o < s.$children$.length; ++o)
        c = Bp(e, s, o), c && i.appendChild(c);
    s.$tag$ === "svg" ? Gr = !1 : i.tagName === "foreignObject" && (Gr = !0);
  }
  return i;
}, eS = (e, t, n, r, s, o) => {
  let i = e, c;
  for (i.shadowRoot && i.tagName === W1 && (i = i.shadowRoot); s <= o; ++s)
    r[s] && (c = Bp(null, n, s), c && (r[s].$elm$ = c, i.insertBefore(c, t)));
}, tS = (e, t, n, r, s) => {
  for (; t <= n; ++t)
    (r = e[t]) && (s = r.$elm$, s.remove());
}, u8 = (e, t, n, r) => {
  let s = 0, o = 0, i = t.length - 1, c = t[0], u = t[i], d = r.length - 1, h = r[0], l = r[d], g;
  for (; s <= i && o <= d; )
    c == null ? c = t[++s] : u == null ? u = t[--i] : h == null ? h = r[++o] : l == null ? l = r[--d] : Ml(c, h) ? (Lc(c, h), c = t[++s], h = r[++o]) : Ml(u, l) ? (Lc(u, l), u = t[--i], l = r[--d]) : Ml(c, l) ? (Lc(c, l), e.insertBefore(c.$elm$, u.$elm$.nextSibling), c = t[++s], l = r[--d]) : Ml(u, h) ? (Lc(u, h), e.insertBefore(u.$elm$, c.$elm$), u = t[--i], h = r[++o]) : (g = Bp(t && t[o], n, o), h = r[++o], g && c.$elm$.parentNode.insertBefore(g, c.$elm$));
  s > i ? eS(e, r[d + 1] == null ? null : r[d + 1].$elm$, n, r, o, d) : o > d && tS(t, s, i);
}, Ml = (e, t) => e.$tag$ === t.$tag$, Lc = (e, t) => {
  const n = t.$elm$ = e.$elm$, r = e.$children$, s = t.$children$, o = t.$tag$, i = t.$text$;
  i === null ? (Gr = o === "svg" ? !0 : o === "foreignObject" ? !1 : Gr, Q1(e, t, Gr), r !== null && s !== null ? u8(n, r, t, s) : s !== null ? (e.$text$ !== null && (n.textContent = ""), eS(n, null, t, s, 0, s.length - 1)) : r !== null && tS(r, 0, r.length - 1), Gr && o === "svg" && (Gr = !1)) : e.$text$ !== i && (n.data = i);
}, d8 = (e, t) => {
  const n = e.$hostElement$, r = e.$vnode$ || Sh(null, null), s = n8(t) ? t : _t(null, null, t);
  W1 = n.tagName, s.$tag$ = null, s.$flags$ |= 4, e.$vnode$ = s, s.$elm$ = r.$elm$ = n.shadowRoot || n, cu = n["s-sc"], Lc(r, s);
}, nS = (e, t) => {
  t && !e.$onRenderResolve$ && t["s-p"] && t["s-p"].push(new Promise((n) => e.$onRenderResolve$ = n));
}, _p = (e, t) => {
  if (e.$flags$ |= 16, e.$flags$ & 4) {
    e.$flags$ |= 512;
    return;
  }
  return nS(e, e.$ancestorComponent$), L8(() => f8(e, t));
}, f8 = (e, t) => {
  const n = ms("scheduleUpdate", e.$cmpMeta$.$tagName$), r = e.$lazyInstance$;
  let s;
  return n(), y8(s, () => h8(e, r, t));
}, h8 = async (e, t, n) => {
  const r = e.$hostElement$, s = ms("update", e.$cmpMeta$.$tagName$), o = r["s-rc"];
  n && c8(e);
  const i = ms("render", e.$cmpMeta$.$tagName$);
  p8(e, t), o && (o.map((c) => c()), r["s-rc"] = void 0), i(), s();
  {
    const c = r["s-p"], u = () => g8(e);
    c.length === 0 ? u() : (Promise.all(c).then(u), e.$flags$ |= 4, c.length = 0);
  }
}, p8 = (e, t, n) => {
  try {
    t = t.render(), e.$flags$ &= -17, e.$flags$ |= 2, d8(e, t);
  } catch (r) {
    Xc(r, e.$hostElement$);
  }
  return null;
}, g8 = (e) => {
  const t = e.$cmpMeta$.$tagName$, n = e.$hostElement$, r = ms("postUpdate", t), s = e.$ancestorComponent$;
  e.$flags$ & 64 ? r() : (e.$flags$ |= 64, oS(n), r(), e.$onReadyResolve$(n), s || rS()), e.$onRenderResolve$ && (e.$onRenderResolve$(), e.$onRenderResolve$ = void 0), e.$flags$ & 512 && Pp(() => _p(e, !1)), e.$flags$ &= -517;
}, rS = (e) => {
  oS(Yo.documentElement), Pp(() => s8(dd, "appload", { detail: { namespace: K5 } }));
}, y8 = (e, t) => e && e.then ? e.then(t) : t(), oS = (e) => e.classList.add("hydrated"), m8 = (e, t) => dc(e).$instanceValues$.get(t), w8 = (e, t, n, r) => {
  const s = dc(e), o = s.$instanceValues$.get(t), i = s.$flags$, c = s.$lazyInstance$;
  n = r8(n, r.$members$[t][0]);
  const u = Number.isNaN(o) && Number.isNaN(n), d = n !== o && !u;
  (!(i & 8) || o === void 0) && d && (s.$instanceValues$.set(t, n), c && (i & 18) === 2 && _p(s, !1));
}, sS = (e, t, n) => {
  if (t.$members$) {
    const r = Object.entries(t.$members$), s = e.prototype;
    if (r.map(([o, [i]]) => {
      (i & 31 || n & 2 && i & 32) && Object.defineProperty(s, o, {
        get() {
          return m8(this, o);
        },
        set(c) {
          w8(this, o, c, t);
        },
        configurable: !0,
        enumerable: !0
      });
    }), n & 1) {
      const o = /* @__PURE__ */ new Map();
      s.attributeChangedCallback = function(i, c, u) {
        Sr.jmp(() => {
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
}, b8 = async (e, t, n, r, s) => {
  if (!(t.$flags$ & 32)) {
    {
      if (t.$flags$ |= 32, s = E8(n), s.then) {
        const u = W5();
        s = await s, u();
      }
      s.isProxied || (sS(
        s,
        n,
        2
        /* PROXY_FLAGS.proxyState */
      ), s.isProxied = !0);
      const c = ms("createInstance", n.$tagName$);
      t.$flags$ |= 8;
      try {
        new s(t);
      } catch (u) {
        Xc(u);
      }
      t.$flags$ &= -9, c();
    }
    if (s.style) {
      let c = s.style;
      const u = Z1(n);
      if (!Tu.has(u)) {
        const d = ms("registerStyles", n.$tagName$);
        i8(u, c, !!(n.$flags$ & 1)), d();
      }
    }
  }
  const o = t.$ancestorComponent$, i = () => _p(t, !0);
  o && o["s-rc"] ? o["s-rc"].push(i) : i();
}, S8 = (e) => {
  if (!(Sr.$flags$ & 1)) {
    const t = dc(e), n = t.$cmpMeta$, r = ms("connectedCallback", n.$tagName$);
    if (!(t.$flags$ & 1)) {
      t.$flags$ |= 1;
      {
        let s = e;
        for (; s = s.parentNode || s.host; )
          if (s["s-p"]) {
            nS(t, t.$ancestorComponent$ = s);
            break;
          }
      }
      n.$members$ && Object.entries(n.$members$).map(([s, [o]]) => {
        if (o & 31 && e.hasOwnProperty(s)) {
          const i = e[s];
          delete e[s], e[s] = i;
        }
      }), b8(e, t, n);
    }
    r();
  }
}, x8 = (e) => {
  Sr.$flags$ & 1 || dc(e);
}, v8 = (e, t = {}) => {
  var n;
  const r = ms(), s = [], o = t.exclude || [], i = dd.customElements, c = Yo.head, u = /* @__PURE__ */ c.querySelector("meta[charset]"), d = /* @__PURE__ */ Yo.createElement("style"), h = [];
  let l, g = !0;
  Object.assign(Sr, t), Sr.$resourcesUrl$ = new URL(t.resourcesUrl || "./", Yo.baseURI).href, e.map((b) => {
    b[1].map((v) => {
      const x = {
        $flags$: v[0],
        $tagName$: v[1],
        $members$: v[2],
        $listeners$: v[3]
      };
      x.$members$ = v[2];
      const L = x.$tagName$, j = class extends HTMLElement {
        // StencilLazyHost
        constructor(H) {
          super(H), H = this, A8(H, x), x.$flags$ & 1 && H.attachShadow({ mode: "open" });
        }
        connectedCallback() {
          l && (clearTimeout(l), l = null), g ? h.push(this) : Sr.jmp(() => S8(this));
        }
        disconnectedCallback() {
          Sr.jmp(() => x8(this));
        }
        componentOnReady() {
          return dc(this).$onReadyPromise$;
        }
      };
      x.$lazyBundleId$ = b[0], !o.includes(L) && !i.get(L) && (s.push(L), i.define(L, sS(
        j,
        x,
        1
        /* PROXY_FLAGS.isElementConstructor */
      )));
    });
  });
  {
    d.innerHTML = s + J5, d.setAttribute("data-styles", "");
    const b = (n = Sr.$nonce$) !== null && n !== void 0 ? n : J1(Yo);
    b != null && d.setAttribute("nonce", b), c.insertBefore(d, u ? u.nextSibling : c.firstChild);
  }
  g = !1, h.length ? h.map((b) => b.connectedCallback()) : Sr.jmp(() => l = setTimeout(rS, 30)), r();
}, Mp = /* @__PURE__ */ new WeakMap(), dc = (e) => Mp.get(e), k8 = (e, t) => Mp.set(t.$lazyInstance$ = e, t), A8 = (e, t) => {
  const n = {
    $flags$: 0,
    $hostElement$: e,
    $cmpMeta$: t,
    $instanceValues$: /* @__PURE__ */ new Map()
  };
  return n.$onReadyPromise$ = new Promise((r) => n.$onReadyResolve$ = r), e["s-p"] = [], e["s-rc"] = [], Mp.set(e, n);
}, Ey = (e, t) => t in e, Xc = (e, t) => (0, console.error)(e, t), Wd = /* @__PURE__ */ new Map(), E8 = (e, t, n) => {
  const r = e.$tagName$.replace(/-/g, "_"), s = e.$lazyBundleId$, o = Wd.get(s);
  if (o)
    return o[r];
  {
    const i = (c) => (Wd.set(s, c), c[r]);
    switch (s) {
      case "connect-modal":
        return Promise.resolve().then(() => D_).then(i, Xc);
    }
  }
  return import(
    /* @vite-ignore */
    /* webpackInclude: /\.entry\.js$/ */
    /* webpackExclude: /\.system\.entry\.js$/ */
    /* webpackMode: "lazy" */
    `./${s}.entry.js`
  ).then((i) => (Wd.set(s, i), i[r]), Xc);
}, Tu = /* @__PURE__ */ new Map(), dd = typeof window < "u" ? window : {}, Yo = dd.document || { head: {} }, Sr = {
  $flags$: 0,
  $resourcesUrl$: "",
  jmp: (e) => e(),
  raf: (e) => requestAnimationFrame(e),
  ael: (e, t, n, r) => e.addEventListener(t, n, r),
  rel: (e, t, n, r) => e.removeEventListener(t, n, r),
  ce: (e, t) => new CustomEvent(e, t)
}, iS = (e) => Promise.resolve(e), $8 = /* @__PURE__ */ (() => {
  try {
    return new CSSStyleSheet(), typeof new CSSStyleSheet().replaceSync == "function";
  } catch {
  }
  return !1;
})(), $y = [], aS = [], I8 = (e, t) => (n) => {
  e.push(n), bh || (bh = !0, Sr.$flags$ & 4 ? Pp(xh) : Sr.raf(xh));
}, Iy = (e) => {
  for (let t = 0; t < e.length; t++)
    try {
      e[t](performance.now());
    } catch (n) {
      Xc(n);
    }
  e.length = 0;
}, xh = () => {
  Iy($y), Iy(aS), (bh = $y.length > 0) && Sr.raf(xh);
}, Pp = (e) => iS().then(e), L8 = /* @__PURE__ */ I8(aS), C8 = () => iS(), T8 = (e, t) => typeof window > "u" ? Promise.resolve() : C8().then(() => v8([["connect-modal", [[1, "connect-modal", { defaultProviders: [16], installedProviders: [16], persistSelection: [4, "persist-selection"], callback: [16], cancelCallback: [16] }]]]], t));
(function() {
  if (typeof window < "u" && window.Reflect !== void 0 && window.customElements !== void 0) {
    var e = HTMLElement;
    window.HTMLElement = function() {
      return Reflect.construct(e, [], this.constructor);
    }, HTMLElement.prototype = e.prototype, HTMLElement.prototype.constructor = HTMLElement, Object.setPrototypeOf(HTMLElement, e);
  }
})();
var N8 = Object.defineProperty, B8 = Object.defineProperties, _8 = Object.getOwnPropertyDescriptors, Nu = Object.getOwnPropertySymbols, cS = Object.prototype.hasOwnProperty, lS = Object.prototype.propertyIsEnumerable, Ly = (e, t, n) => t in e ? N8(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Nr = (e, t) => {
  for (var n in t || (t = {})) cS.call(t, n) && Ly(e, n, t[n]);
  if (Nu) for (var n of Nu(t)) lS.call(t, n) && Ly(e, n, t[n]);
  return e;
}, Qr = (e, t) => B8(e, _8(t)), Hp = (e, t) => {
  var n = {};
  for (var r in e) cS.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && Nu) for (var r of Nu(e)) t.indexOf(r) < 0 && lS.call(e, r) && (n[r] = e[r]);
  return n;
};
function Op() {
  return od(ys()) || window.StacksProvider || window.BlockstackProvider;
}
function fd(e) {
  return e ? typeof e == "string" ? Wi.fromName(e) : "version" in e ? e : "url" in e ? new qf({ url: e.url }) : e.transactionVersion === Zi.Mainnet ? new qf({ url: e.client.baseUrl }) : new Kf({ url: e.client.baseUrl }) : new Kf();
}
typeof window < "u" && (window.__CONNECT_VERSION__ = "__VERSION__");
var M8 = ((e) => (e.ContractCall = "contract_call", e.ContractDeploy = "smart_contract", e.STXTransfer = "token_transfer", e))(M8 || {}), P8 = ((e) => (e.BUFFER = "buffer", e.UINT = "uint", e.INT = "int", e.PRINCIPAL = "principal", e.BOOL = "bool", e))(P8 || {}), Up = (e) => {
  let t = e;
  if (!t) {
    let n = new Lw(["store_write"], document.location.href);
    t = new Yf({ appConfig: n });
  }
  return t;
};
function Dp(e) {
  try {
    return Up(e).loadUserData().appPrivateKey;
  } catch {
    return !1;
  }
}
var Fp = (e) => {
  let t = Up(e).loadUserData().appPrivateKey, n = fr.SECP256K1Client.derivePublicKey(t);
  return { privateKey: t, publicKey: n };
};
function H8(e) {
  var t;
  let { stxAddress: n, userSession: r, network: s } = e;
  if (n) return n;
  if (!r || !s) return;
  let o = (t = r == null ? void 0 : r.loadUserData().profile) == null ? void 0 : t.stxAddress, i = { [Ji.Mainnet]: "mainnet", [Ji.Testnet]: "testnet" }, c = fd(s);
  return o == null ? void 0 : o[i[c.chainId]];
}
function O8(e) {
  let t = fd(e.network), n = Up(e.userSession), r = Qr(Nr({}, e), { network: t, userSession: n });
  return Nr({ stxAddress: H8(r) }, r);
}
async function uS(e, t) {
  let { postConditions: n } = e;
  return n && n.length > 0 && typeof n[0] != "string" && (typeof n[0].type == "string" ? n = n.map(U1) : n = n.map((r) => ut(q1(r)))), new fr.TokenSigner("ES256k", t).signAsync(Qr(Nr({}, e), { postConditions: n }));
}
function dS(e) {
  let { postConditions: t } = e;
  return t && t.length > 0 && typeof t[0] != "string" && (typeof t[0].type == "string" ? t = t.map(U1) : t = t.map((n) => ut(q1(n)))), fr.createUnsecuredToken(Qr(Nr({}, e), { postConditions: t }));
}
var U8 = async ({ token: e, options: t }, n) => {
  var r, s, o;
  try {
    let i = await n.transactionRequest(e), { txRaw: c } = i, u = nn(c.replace(/^0x/, "")), d = T$(u);
    if ("sponsored" in t && t.sponsored) {
      (r = t.onFinish) == null || r.call(t, Qr(Nr({}, i), { stacksTransaction: d }));
      return;
    }
    (s = t.onFinish) == null || s.call(t, Qr(Nr({}, i), { stacksTransaction: d }));
  } catch (i) {
    console.error("[Connect] Error during transaction request", i), (o = t.onCancel) == null || o.call(t);
  }
}, D8 = async (e) => {
  let t = e, { functionArgs: n, appDetails: r, userSession: s } = t, o = Hp(t, ["functionArgs", "appDetails", "userSession"]), i = n.map((u) => typeof u == "string" ? u : typeof u.type == "string" ? lh(u) : ut(pi(u)));
  if (Dp(s)) {
    let { privateKey: u, publicKey: d } = Fp(s), h = Qr(Nr({}, o), { functionArgs: i, txType: "contract_call", publicKey: d });
    return r && (h.appDetails = r), uS(h, u);
  }
  let c = Qr(Nr({}, o), { functionArgs: i, txType: "contract_call" });
  return r && (c.appDetails = r), dS(c);
}, F8 = async (e) => {
  let t = e, { amount: n, appDetails: r, userSession: s } = t, o = Hp(t, ["amount", "appDetails", "userSession"]);
  if (Dp(s)) {
    let { privateKey: c, publicKey: u } = Fp(s), d = Qr(Nr({}, o), { amount: n.toString(10), publicKey: u, txType: "token_transfer" });
    return r && (d.appDetails = r), uS(d, c);
  }
  let i = Qr(Nr({}, o), { amount: n.toString(10), txType: "token_transfer" });
  return r && (i.appDetails = r), dS(i);
};
async function fS(e, t, n) {
  let r = await t(Qr(Nr(Nr({}, O8(e)), e), { network: fd(e.network) }));
  return U8({ token: r, options: e }, n);
}
function j8(e, t = Op()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return fS(e, D8, t);
}
function R8(e, t = Op()) {
  if (!t) throw new Error("[Connect] No installed Stacks wallet found");
  return fS(e, F8, t);
}
function hS(e) {
  let { message: t, domain: n } = e;
  return typeof t.type == "string" && typeof n.type == "string" ? Qr(Nr({}, e), { message: lh(t), domain: lh(n) }) : Qr(Nr({}, e), { message: ut(pi(t)), domain: ut(pi(n)) });
}
async function z8(e, t) {
  return new fr.TokenSigner("ES256k", t).signAsync(hS(e));
}
async function V8(e) {
  let t = e, { userSession: n } = t, r = Hp(t, ["userSession"]);
  if (Dp(n)) {
    let { privateKey: s, publicKey: o } = Fp(n), i = Qr(Nr({}, r), { publicKey: o });
    return z8(i, s);
  }
  return fr.createUnsecuredToken(hS(e));
}
var X8 = ((e) => (e[e.DEFAULT = 0] = "DEFAULT", e[e.ALL = 1] = "ALL", e[e.NONE = 2] = "NONE", e[e.SINGLE = 3] = "SINGLE", e[e.ANYONECANPAY = 128] = "ANYONECANPAY", e))(X8 || {}), pS = "asigna-stx", Cy = (e, t) => new Promise((n) => {
  function r(s) {
    s.data.source === pS && s.data[t] && (n(s.data[t]), window.removeEventListener("message", r));
  }
  window.addEventListener("message", r), window.top.postMessage(Y8(e, t), "*");
}), G8 = { authenticationRequest: async (e) => Cy(e, "authenticationRequest"), transactionRequest: async (e) => Cy(e, "transactionRequest") }, Y8 = (e, t) => ({ source: pS, [t]: e }), q8 = () => {
  typeof window > "u" || window.top !== window.self && (window.AsignaProvider = G8);
};
q8();
var K8 = [{ id: "LeatherProvider", name: "Leather", icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgdmlld0JveD0iMCAwIDEyOCAxMjgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiByeD0iMjYuODM4NyIgZmlsbD0iIzEyMTAwRiIvPgo8cGF0aCBkPSJNNzQuOTE3MSA1Mi43MTE0QzgyLjQ3NjYgNTEuNTQwOCA5My40MDg3IDQzLjU4MDQgOTMuNDA4NyAzNy4zNzYxQzkzLjQwODcgMzUuNTAzMSA5MS44OTY4IDM0LjIxNTQgODkuNjg3MSAzNC4yMTU0Qzg1LjUwMDQgMzQuMjE1NCA3OC40MDYxIDQwLjUzNjggNzQuOTE3MSA1Mi43MTE0Wk0zOS45MTEgODMuNDk5MUMzMC4wMjU2IDgzLjQ5OTEgMjkuMjExNSA5My4zMzI0IDM5LjA5NjkgOTMuMzMyNEM0My41MTYzIDkzLjMzMjQgNDguODY2MSA5MS41NzY0IDUxLjY1NzMgODguNDE1N0M0Ny41ODY4IDg0LjkwMzggNDQuMjE0MSA4My40OTkxIDM5LjkxMSA4My40OTkxWk0xMDIuODI5IDc5LjI4NDhDMTAzLjQxIDk1Ljc5MDcgOTUuMDM2OSAxMDUuMDM5IDgwLjg0ODQgMTA1LjAzOUM3Mi40NzQ4IDEwNS4wMzkgNjguMjg4MSAxMDEuODc4IDU5LjMzMyA5Ni4wMjQ5QzU0LjY4MSAxMDEuMTc2IDQ1Ljg0MjMgMTA1LjAzOSAzOC41MTU0IDEwNS4wMzlDMTMuMjc4NSAxMDUuMDM5IDE0LjMyNTIgNzIuODQ2MyA0MC4wMjczIDcyLjg0NjNDNDUuMzc3MSA3Mi44NDYzIDQ5LjkxMjggNzQuMjUxMSA1NS43Mjc3IDc3Ljg4TDU5LjU2NTYgNjQuNDE3N0M0My43NDg5IDYwLjA4NjQgMzUuODQwNSA0Ny45MTE4IDQzLjYzMjYgMzAuNDY5M0g1Ni4xOTI5QzQ5LjIxNSA0Mi4wNTg2IDUzLjk4MzIgNTEuNjU3OCA2Mi44MjIgNTIuNzExNEM2Ny41OTAzIDM1LjczNzIgNzcuODI0NiAyMi41MDkgOTEuNDMxNiAyMi41MDlDOTkuMTA3NCAyMi41MDkgMTA1LjE1NSAyNy41NDI4IDEwNS4xNTUgMzYuNjczN0MxMDUuMTU1IDUxLjMwNjYgODYuMDgxOSA2My4yNDcxIDcxLjY2MDcgNjQuNDE3N0w2NS43Mjk1IDg1LjM3MjFDNzIuNDc0OCA5My4yMTUzIDkxLjE5OSAxMDAuODI0IDkxLjE5OSA3OS4yODQ4SDEwMi44MjlaIiBmaWxsPSIjRjVGMUVEIi8+Cjwvc3ZnPgo=", webUrl: "https://leather.io", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/hiro-wallet/ldinpeekobnhjjdofggfgjlcehhmanlj", mozillaAddOnsUrl: "https://leather.io/install-extension" }, { id: "XverseProviders.StacksProvider", name: "Xverse Wallet", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iNjAwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMxNzE3MTciIGQ9Ik0wIDBoNjAwdjYwMEgweiIvPjxwYXRoIGZpbGw9IiNGRkYiIGZpbGwtcnVsZT0ibm9uemVybyIgZD0iTTQ0MCA0MzUuNHYtNTFjMC0yLS44LTMuOS0yLjItNS4zTDIyMCAxNjIuMmE3LjYgNy42IDAgMCAwLTUuNC0yLjJoLTUxLjFjLTIuNSAwLTQuNiAyLTQuNiA0LjZ2NDcuM2MwIDIgLjggNCAyLjIgNS40bDc4LjIgNzcuOGE0LjYgNC42IDAgMCAxIDAgNi41bC03OSA3OC43Yy0xIC45LTEuNCAyLTEuNCAzLjJ2NTJjMCAyLjQgMiA0LjUgNC42IDQuNUgyNDljMi42IDAgNC42LTIgNC42LTQuNlY0MDVjMC0xLjIuNS0yLjQgMS40LTMuM2w0Mi40LTQyLjJhNC42IDQuNiAwIDAgMSA2LjQgMGw3OC43IDc4LjRhNy42IDcuNiAwIDAgMCA1LjQgMi4yaDQ3LjVjMi41IDAgNC42LTIgNC42LTQuNloiLz48cGF0aCBmaWxsPSIjRUU3QTMwIiBmaWxsLXJ1bGU9Im5vbnplcm8iIGQ9Ik0zMjUuNiAyMjcuMmg0Mi44YzIuNiAwIDQuNiAyLjEgNC42IDQuNnY0Mi42YzAgNCA1IDYuMSA4IDMuMmw1OC43LTU4LjVjLjgtLjggMS4zLTIgMS4zLTMuMnYtNTEuMmMwLTIuNi0yLTQuNi00LjYtNC42TDM4NCAxNjBjLTEuMiAwLTIuNC41LTMuMyAxLjNsLTU4LjQgNTguMWE0LjYgNC42IDAgMCAwIDMuMiA3LjhaIi8+PC9nPjwvc3ZnPg==", webUrl: "https://xverse.app", chromeWebStoreUrl: "https://chrome.google.com/webstore/detail/xverse-wallet/idnnbdplmphpflfnlkomgpfbpcgelopg", googlePlayStoreUrl: "https://play.google.com/store/apps/details?id=com.secretkeylabs.xverse", iOSAppStoreUrl: "https://apps.apple.com/app/xverse-bitcoin-web3-wallet/id1552272513", mozillaAddOnsUrl: "https://www.xverse.app/download" }, { id: "AsignaProvider", name: "Asigna Multisig", icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiIgZmlsbD0ibm9uZSI+PHBhdGggZmlsbD0iIzAwMDEwMCIgZD0iTTAgMGgzMnYzMkgweiIvPjxwYXRoIGZpbGw9InVybCgjYSkiIGQ9Ik0xNS4xMSA1LjU1YTMgMyAwIDAgMC0xLjgyIDEuM2wtLjA1LjA4LS40My43Mi0uMDcuMTEtLjUuODUtLjA1LjA5LTEuMjkgMi4xOC0uMDQuMDctLjQ3LjgtLjA2LjEtLjQ2Ljc4LS4wNy4xMS0xLjYzIDIuNzYtLjA3LjExLS4zOC42Ni0uMDUuMDgtLjczIDEuMjQtLjM1LjYtLjQuNjctLjA1LjA5TDUuMSAyMC43bC0uMTEuMTgtLjE0LjIzLS4wNy4xMy0uMzMuNTUtLjA0LjA3di4wMWExLjI2IDEuMjYgMCAwIDAtLjE0LjQ3IDEuMzEgMS4zMSAwIDAgMCAxLjI0IDEuNGgxLjVsLjA1LS4wNi4wNC0uMDYuODctMS4yMS4wNS0uMDguNzctMS4wNy4wNS0uMDcuNC0uNTcuMDUtLjA2LjI0LS4zNGExLjUyIDEuNTIgMCAwIDEgMS4zOS0uNjIgMS41IDEuNSAwIDAgMSAuNjQuMiAxLjQ3IDEuNDcgMCAwIDEgLjczIDEuMjcgMS40NCAxLjQ0IDAgMCAxLS4yNy44NGwtLjYzLjg4LS4wNS4wNy0uMzIuNDUtLjA2LjA4LS4wOC4xMi0uMTIuMTYtLjA1LjA4aDIuMTNhMi4zMiAyLjMyIDAgMCAwIDEuNzctLjk2bDEuMTgtMS42My43Ny0xLjA4IDEuMy0xLjhhMS4yNCAxLjI0IDAgMCAxIC41NS0uNDNsLjA4LS4wM2ExLjMgMS4zIDAgMCAxIC4zLS4wNiAxLjI4IDEuMjggMCAwIDEgMS4xNS41NGwuMTEuMmExLjEzIDEuMTMgMCAwIDEgLjEuNDEgMS4xOSAxLjE5IDAgMCAxLS4yMy43N2wtLjAzLjA1LS41Ny44LS43Ljk4LS4yNy4zN2ExLjIyIDEuMjIgMCAwIDAtLjIuNSAxLjA1IDEuMDUgMCAwIDAtLjAyLjIzdi4wNmExLjE3IDEuMTcgMCAwIDAgLjE0LjQzbC4wMi4wNS4wNy4xYTEuNDQgMS40NCAwIDAgMCAuMS4xMWwuMDUuMDYuMDEuMDFhMS44IDEuOCAwIDAgMCAuMTQuMWMwIC4wMi4wMi4wMy4wNC4wM2ExIDEgMCAwIDAgLjA4LjA1bC4wNy4wNGExLjI1IDEuMjUgMCAwIDAgLjUuMWg2LjljLjEgMCAuMi0uMDEuMjktLjAzbC4wNi0uMDJhMS4yNyAxLjI3IDAgMCAwIC4yNy0uMS41Ny41NyAwIDAgMCAuMDctLjAzIDEuMjEgMS4yMSAwIDAgMCAuMjYtLjE5bC4wOC0uMDdhLjkyLjkyIDAgMCAwIC4xNS0uMTkgMS41NSAxLjU1IDAgMCAwIC4wOS0uMTdsLjAyLS4wNWExLjIyIDEuMjIgMCAwIDAgLjA4LS4yNnYtLjA0bC4wMi0uMDh2LS4wOGExLjMyIDEuMzIgMCAwIDAtLjItLjc0bC0xLjYtMi42NC0uMDYtLjEtLjItLjMyLS4zMy0uNTR2LS4wMWwtLjA1LS4wOC0xLjMtMi4xNS0uMDctLjEtLjA0LS4wNi0uOC0xLjMyLS4wNC0uMDctLjItLjM0LS4xLS4xNC0uMS0uMTYtLjUzLS45LS4xMy0uMi0uMDktLjE0LTIuMTctMy41Ny0uMDQtLjA3LS43Mi0xLjE5LS4wNS0uMDctLjQtLjY1YTIuNjUgMi42NSAwIDAgMC0uMy0uNCAyLjk2IDIuOTYgMCAwIDAtLjk3LS43NCAzLjA0IDMuMDQgMCAwIDAtMS4zLS4zYy0uMjUgMC0uNS4wNC0uNzQuMVoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTkgMTYuM2E1LjQ1IDUuNDUgMCAwIDAtLjgzIDEuNTZsLS4wNC4xNWExLjM2IDEuMzYgMCAwIDEgLjI4LS4xNiAxLjI0IDEuMjQgMCAwIDEgLjM4LS4wOGguMWExLjI4IDEuMjggMCAwIDEgMS4wNS41NGMuMDQuMDYuMDguMTMuMS4yYTEuMjQgMS4yNCAwIDAgMSAuMDkuMjcgMS4xOSAxLjE5IDAgMCAxLS4yLjkxbC0uMDQuMDUtLjU3Ljc5LS43Ljk5LS4yNy4zN2ExLjIzIDEuMjMgMCAwIDAtLjIuNDIgMS4wNiAxLjA2IDAgMCAwLS4wMi4zMXYuMDZhMS4xNyAxLjE3IDAgMCAwIC4xNi40Ny45My45MyAwIDAgMCAuMDcuMSAxLjUgMS41IDAgMCAwIC4xLjEybC4wNS4wNmguMDFhMS45NCAxLjk0IDAgMCAwIC4wOS4wOCAxIDEgMCAwIDAgLjE3LjFsLjA3LjA0YTEuMjUgMS4yNSAwIDAgMCAuNS4xaDYuOWMuMSAwIC4yIDAgLjI4LS4wMmwuMDctLjAyYTEuMzIgMS4zMiAwIDAgMCAuMzQtLjEzbC4xNi0uMS4wMy0uMDNhMS4yOSAxLjI5IDAgMCAwIC4yLS4yIDIuNDMgMi40MyAwIDAgMCAuMTItLjE3Yy4wMy0uMDMuMDUtLjA4LjA3LS4xMmwuMDItLjA1YTEuMjEgMS4yMSAwIDAgMCAuMDktLjN2LS4wOGwuMDEtLjA5YTEuMzIgMS4zMiAwIDAgMC0uMi0uNzNsLTEuNi0yLjY0LS4wNi0uMS0uMi0uMzItLjMzLS41NHYtLjAybC0uMDUtLjA3LTEuMy0yLjE1LS4xMi0uMDctLjA3LS4wNGE0Ljk0IDQuOTQgMCAwIDAtMi40Ni0uNjdjLTEuMDMgMC0xLjc2LjU3LTIuMjYgMS4yWiIvPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xMi4yOSAyMS4wOGMwIC4yOS0uMDkuNTgtLjI3Ljg0bC0xLjMxIDEuODRIN2wyLjUyLTMuNTNhMS41NCAxLjU0IDAgMCAxIDIuMS0uMzZjLjQzLjI4LjY2Ljc0LjY2IDEuMloiLz48cGF0aCBmaWxsPSIjMDAwIiBkPSJNMTEuMTYgMjEuMjVhLjU2LjU2IDAgMCAxLS41Ny41NS41Ni41NiAwIDAgMS0uNTctLjU2LjU2LjU2IDAgMCAxIC41Ny0uNTUuNTYuNTYgMCAwIDEgLjU3LjU2WiIvPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYSIgeDE9IjE1LjIzIiB4Mj0iMTkuMyIgeTE9IjI1Ljc4IiB5Mj0iNi4xMSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM2NTIyRjQiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzlCNkJGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0E1ODVGRiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJiIiB4MT0iMjIuNTkiIHgyPSIyNC44IiB5MT0iMjQuNzEiIHkyPSIxNS41MyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIHN0b3AtY29sb3I9IiM0MjFGOEIiLz48c3RvcCBvZmZzZXQ9Ii41NSIgc3RvcC1jb2xvcj0iIzcyMzBGRiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzk3NzNGRiIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjwvc3ZnPg==", webUrl: "https://asigna.io", chromeWebStoreUrl: "https://stx.asigna.io/" }];
function gS(e, t = !0) {
  return function(n, r) {
    var s;
    if (r) return e(n, r);
    let o = ys(), i = Op();
    if (o && i) return e(n, i);
    if (typeof window > "u") return;
    T8();
    let c = (s = n == null ? void 0 : n.defaultProviders) != null ? s : K8, u = RE(c), d = document.createElement("connect-modal");
    d.defaultProviders = c, d.installedProviders = u, d.persistSelection = t;
    let h = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let l = () => {
      d.remove(), document.body.style.overflow = h;
    };
    d.callback = (b) => {
      l(), e(n, b);
    }, d.cancelCallback = () => {
      var b;
      l(), (b = n.onCancel) == null || b.call(n);
    }, document.body.appendChild(d);
    let g = (b) => {
      b.key === "Escape" && (document.removeEventListener("keydown", g), d.remove());
    };
    document.addEventListener("keydown", g);
  };
}
var Pl = gS(R8), Ty = gS(j8);
function gi(e, t, n) {
  return jp(vr(e, t), n);
}
function vr(e, t) {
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
    if (t) {
      const r = Z8(BigInt(`0x${Xt(n)}`), BigInt(n.byteLength * 8));
      return BigInt(r.toString());
    } else
      return BigInt(`0x${Xt(n)}`);
  if (n != null && typeof n == "object" && n.constructor.name === "BN")
    return BigInt(n.toString());
  throw new TypeError("Invalid value type. Must be a number, bigint, integer-string, hex-string, or Uint8Array.");
}
function Ny(e) {
  if (typeof e != "string")
    throw new TypeError(`hexToBigInt: expected string, got ${typeof e}`);
  return BigInt(`0x${e}`);
}
function rl(e, t = 8) {
  return (typeof e == "bigint" ? e : vr(e, !1)).toString(16).padStart(t * 2, "0");
}
function hd(e) {
  return parseInt(e, 16);
}
function jp(e, t = 16) {
  const n = rl(e, t);
  return bn(n);
}
function W8(e, t) {
  if (e < -(BigInt(1) << t - BigInt(1)) || (BigInt(1) << t - BigInt(1)) - BigInt(1) < e)
    throw `Unable to represent integer in width: ${t}`;
  return e >= BigInt(0) ? BigInt(e) : e + (BigInt(1) << t);
}
function J8(e, t) {
  return e & BigInt(1) << t;
}
function Z8(e, t) {
  return J8(e, t - BigInt(1)) ? e - (BigInt(1) << t) : e;
}
const Q8 = Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function Xt(e) {
  if (!(e instanceof Uint8Array))
    throw new Error("Uint8Array expected");
  let t = "";
  for (const n of e)
    t += Q8[n];
  return t;
}
function bn(e) {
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
function fc(e) {
  return new TextEncoder().encode(e);
}
function Rp(e) {
  return new TextDecoder().decode(e);
}
function yS(e) {
  const t = [];
  for (let n = 0; n < e.length; n++)
    t.push(e.charCodeAt(n) & 255);
  return new Uint8Array(t);
}
function eI(e) {
  return String.fromCharCode.apply(null, e);
}
function tI(e) {
  return !Number.isInteger(e) || e < 0 || e > 255;
}
function By(e) {
  if (e.some(tI))
    throw new Error("Some values are invalid bytes.");
  return new Uint8Array(e);
}
function ol(...e) {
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
function zn(e) {
  return ol(...e.map((t) => typeof t == "number" ? By([t]) : t instanceof Array ? By(t) : t));
}
var _y;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(_y || (_y = {}));
var My;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(My || (My = {}));
var Py;
(function(e) {
  e[e.Mainnet = 385875968] = "Mainnet", e[e.Testnet = 4278190080] = "Testnet";
})(Py || (Py = {}));
const mS = 33, Jd = 32;
function nI(e) {
  if (e.length < Jd * 2 * 2 + 1)
    throw new Error("Invalid signature");
  const t = e.slice(0, 2), n = e.slice(2, 2 + Jd * 2), r = e.slice(2 + Jd * 2);
  return {
    recoveryId: hd(t),
    r: n,
    s: r
  };
}
function rI(e) {
  return e.slice(-2) + e.slice(0, -2);
}
function oI(e) {
  const t = typeof e == "string" ? bn(e) : e;
  if (t.length != 32 && t.length != 33)
    throw new Error(`Improperly formatted private-key. Private-key byte length should be 32 or 33. Length provided: ${t.length}`);
  if (t.length == 33 && t[32] !== 1)
    throw new Error("Improperly formatted private-key. 33 bytes indicate compressed key, but the last byte must be == 01");
  return t;
}
function sI(e, t) {
  return (e[t + 0] << 8 | e[t + 1]) >>> 0;
}
function iI(e, t, n = 0) {
  return e[n + 0] = t >>> 8, e[n + 1] = t >>> 0, e;
}
function aI(e, t) {
  return e[t];
}
function cI(e, t, n = 0) {
  return e[n] = t, e;
}
function lI(e, t) {
  return e[t] * 2 ** 24 + e[t + 1] * 2 ** 16 + e[t + 2] * 2 ** 8 + e[t + 3];
}
function ea(e, t, n = 0) {
  return e[n + 3] = t, t >>>= 8, e[n + 2] = t, t >>>= 8, e[n + 1] = t, t >>>= 8, e[n] = t, e;
}
var vh;
(function(e) {
  e[e.Testnet = 2147483648] = "Testnet", e[e.Mainnet = 1] = "Mainnet";
})(vh || (vh = {}));
const uI = vh.Mainnet, dI = 128, fI = 128, wS = 16, Ri = 32, kh = 80, pd = 65, hI = 32, pI = 64, Bu = 34;
var st;
(function(e) {
  e[e.Address = 0] = "Address", e[e.Principal = 1] = "Principal", e[e.LengthPrefixedString = 2] = "LengthPrefixedString", e[e.MemoString = 3] = "MemoString", e[e.AssetInfo = 4] = "AssetInfo", e[e.PostCondition = 5] = "PostCondition", e[e.PublicKey = 6] = "PublicKey", e[e.LengthPrefixedList = 7] = "LengthPrefixedList", e[e.Payload = 8] = "Payload", e[e.MessageSignature = 9] = "MessageSignature", e[e.StructuredDataSignature = 10] = "StructuredDataSignature", e[e.TransactionAuthField = 11] = "TransactionAuthField";
})(st || (st = {}));
var zt;
(function(e) {
  e[e.TokenTransfer = 0] = "TokenTransfer", e[e.SmartContract = 1] = "SmartContract", e[e.VersionedSmartContract = 6] = "VersionedSmartContract", e[e.ContractCall = 2] = "ContractCall", e[e.PoisonMicroblock = 3] = "PoisonMicroblock", e[e.Coinbase = 4] = "Coinbase", e[e.CoinbaseToAltRecipient = 5] = "CoinbaseToAltRecipient", e[e.TenureChange = 7] = "TenureChange", e[e.NakamotoCoinbase = 8] = "NakamotoCoinbase";
})(zt || (zt = {}));
var Ah;
(function(e) {
  e[e.Clarity1 = 1] = "Clarity1", e[e.Clarity2 = 2] = "Clarity2", e[e.Clarity3 = 3] = "Clarity3";
})(Ah || (Ah = {}));
var Or;
(function(e) {
  e[e.OnChainOnly = 1] = "OnChainOnly", e[e.OffChainOnly = 2] = "OffChainOnly", e[e.Any = 3] = "Any";
})(Or || (Or = {}));
const lu = ["onChainOnly", "offChainOnly", "any"], Hy = {
  [lu[0]]: Or.OnChainOnly,
  [lu[1]]: Or.OffChainOnly,
  [lu[2]]: Or.Any,
  [Or.OnChainOnly]: Or.OnChainOnly,
  [Or.OffChainOnly]: Or.OffChainOnly,
  [Or.Any]: Or.Any
};
function gI(e) {
  if (e in Hy)
    return Hy[e];
  throw new Error(`Invalid anchor mode "${e}", must be one of: ${lu.join(", ")}`);
}
var qo;
(function(e) {
  e[e.Mainnet = 0] = "Mainnet", e[e.Testnet = 128] = "Testnet";
})(qo || (qo = {}));
qo.Mainnet;
var yi;
(function(e) {
  e[e.Allow = 1] = "Allow", e[e.Deny = 2] = "Deny";
})(yi || (yi = {}));
var Ar;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Ar || (Ar = {}));
var Un;
(function(e) {
  e[e.Standard = 4] = "Standard", e[e.Sponsored = 5] = "Sponsored";
})(Un || (Un = {}));
var Qt;
(function(e) {
  e[e.SerializeP2PKH = 0] = "SerializeP2PKH", e[e.SerializeP2SH = 1] = "SerializeP2SH", e[e.SerializeP2WPKH = 2] = "SerializeP2WPKH", e[e.SerializeP2WSH = 3] = "SerializeP2WSH", e[e.SerializeP2SHNonSequential = 5] = "SerializeP2SHNonSequential", e[e.SerializeP2WSHNonSequential = 7] = "SerializeP2WSHNonSequential";
})(Qt || (Qt = {}));
var oi;
(function(e) {
  e[e.MainnetSingleSig = 22] = "MainnetSingleSig", e[e.MainnetMultiSig = 20] = "MainnetMultiSig", e[e.TestnetSingleSig = 26] = "TestnetSingleSig", e[e.TestnetMultiSig = 21] = "TestnetMultiSig";
})(oi || (oi = {}));
var En;
(function(e) {
  e[e.Compressed = 0] = "Compressed", e[e.Uncompressed = 1] = "Uncompressed";
})(En || (En = {}));
var tc;
(function(e) {
  e[e.Equal = 1] = "Equal", e[e.Greater = 2] = "Greater", e[e.GreaterEqual = 3] = "GreaterEqual", e[e.Less = 4] = "Less", e[e.LessEqual = 5] = "LessEqual";
})(tc || (tc = {}));
var Eh;
(function(e) {
  e[e.Sends = 16] = "Sends", e[e.DoesNotSend = 17] = "DoesNotSend";
})(Eh || (Eh = {}));
var ta;
(function(e) {
  e[e.Origin = 1] = "Origin", e[e.Standard = 2] = "Standard", e[e.Contract = 3] = "Contract";
})(ta || (ta = {}));
var Oy;
(function(e) {
  e[e.STX = 0] = "STX", e[e.Fungible = 1] = "Fungible", e[e.NonFungible = 2] = "NonFungible";
})(Oy || (Oy = {}));
var Uy;
(function(e) {
  e.Serialization = "Serialization", e.Deserialization = "Deserialization", e.SignatureValidation = "SignatureValidation", e.FeeTooLow = "FeeTooLow", e.BadNonce = "BadNonce", e.NotEnoughFunds = "NotEnoughFunds", e.NoSuchContract = "NoSuchContract", e.NoSuchPublicFunction = "NoSuchPublicFunction", e.BadFunctionArgument = "BadFunctionArgument", e.ContractAlreadyExists = "ContractAlreadyExists", e.PoisonMicroblocksDoNotConflict = "PoisonMicroblocksDoNotConflict", e.PoisonMicroblockHasUnknownPubKeyHash = "PoisonMicroblockHasUnknownPubKeyHash", e.PoisonMicroblockIsInvalid = "PoisonMicroblockIsInvalid", e.BadAddressVersionByte = "BadAddressVersionByte", e.NoCoinbaseViaMempool = "NoCoinbaseViaMempool", e.ServerFailureNoSuchChainTip = "ServerFailureNoSuchChainTip", e.TooMuchChaining = "TooMuchChaining", e.ConflictingNonceInMempool = "ConflictingNonceInMempool", e.BadTransactionVersion = "BadTransactionVersion", e.TransferRecipientCannotEqualSender = "TransferRecipientCannotEqualSender", e.TransferAmountMustBePositive = "TransferAmountMustBePositive", e.ServerFailureDatabase = "ServerFailureDatabase", e.EstimatorError = "EstimatorError", e.TemporarilyBlacklisted = "TemporarilyBlacklisted", e.ServerFailureOther = "ServerFailureOther";
})(Uy || (Uy = {}));
function $h(e) {
  if (!Number.isSafeInteger(e) || e < 0)
    throw new Error(`Wrong positive integer: ${e}`);
}
function yI(e) {
  if (typeof e != "boolean")
    throw new Error(`Expected boolean, not ${e}`);
}
function bS(e, ...t) {
  if (!(e instanceof Uint8Array))
    throw new TypeError("Expected Uint8Array");
  if (t.length > 0 && !t.includes(e.length))
    throw new TypeError(`Expected Uint8Array of length ${t}, not of length=${e.length}`);
}
function mI(e) {
  if (typeof e != "function" || typeof e.create != "function")
    throw new Error("Hash should be wrapped by utils.wrapConstructor");
  $h(e.outputLen), $h(e.blockLen);
}
function wI(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function bI(e, t) {
  bS(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error(`digestInto() expects output buffer of length at least ${n}`);
}
const Oi = {
  number: $h,
  bool: yI,
  bytes: bS,
  hash: mI,
  exists: wI,
  output: bI
};
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
const Zd = (e) => new DataView(e.buffer, e.byteOffset, e.byteLength), Ro = (e, t) => e << 32 - t | e >>> t, SI = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
if (!SI)
  throw new Error("Non little-endian hardware is not supported");
Array.from({ length: 256 }, (e, t) => t.toString(16).padStart(2, "0"));
function xI(e) {
  if (typeof e != "string")
    throw new TypeError(`utf8ToBytes expected string, got ${typeof e}`);
  return new TextEncoder().encode(e);
}
function zp(e) {
  if (typeof e == "string" && (e = xI(e)), !(e instanceof Uint8Array))
    throw new TypeError(`Expected input type is Uint8Array (got ${typeof e})`);
  return e;
}
class SS {
  // Safe version that clones internal state
  clone() {
    return this._cloneInto();
  }
}
function ua(e) {
  const t = (r) => e().update(zp(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
function vI(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const s = BigInt(32), o = BigInt(4294967295), i = Number(n >> s & o), c = Number(n & o), u = r ? 4 : 0, d = r ? 0 : 4;
  e.setUint32(t + u, i, r), e.setUint32(t + d, c, r);
}
class Vp extends SS {
  constructor(t, n, r, s) {
    super(), this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = s, this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.buffer = new Uint8Array(t), this.view = Zd(this.buffer);
  }
  update(t) {
    Oi.exists(this);
    const { view: n, buffer: r, blockLen: s } = this;
    t = zp(t);
    const o = t.length;
    for (let i = 0; i < o; ) {
      const c = Math.min(s - this.pos, o - i);
      if (c === s) {
        const u = Zd(t);
        for (; s <= o - i; i += s)
          this.process(u, i);
        continue;
      }
      r.set(t.subarray(i, i + c), this.pos), this.pos += c, i += c, this.pos === s && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.output(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: s, isLE: o } = this;
    let { pos: i } = this;
    n[i++] = 128, this.buffer.subarray(i).fill(0), this.padOffset > s - i && (this.process(r, 0), i = 0);
    for (let l = i; l < s; l++)
      n[l] = 0;
    vI(r, s - 8, BigInt(this.length * 8), o), this.process(r, 0);
    const c = Zd(t), u = this.outputLen;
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
const kI = new Uint8Array([7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8]), xS = Uint8Array.from({ length: 16 }, (e, t) => t), AI = xS.map((e) => (9 * e + 5) % 16);
let Xp = [xS], Gp = [AI];
for (let e = 0; e < 4; e++)
  for (let t of [Xp, Gp])
    t.push(t[e].map((n) => kI[n]));
const vS = [
  [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
  [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
  [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
  [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
  [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5]
].map((e) => new Uint8Array(e)), EI = Xp.map((e, t) => e.map((n) => vS[t][n])), $I = Gp.map((e, t) => e.map((n) => vS[t][n])), II = new Uint32Array([0, 1518500249, 1859775393, 2400959708, 2840853838]), LI = new Uint32Array([1352829926, 1548603684, 1836072691, 2053994217, 0]), Hl = (e, t) => e << t | e >>> 32 - t;
function Dy(e, t, n, r) {
  return e === 0 ? t ^ n ^ r : e === 1 ? t & n | ~t & r : e === 2 ? (t | ~n) ^ r : e === 3 ? t & r | n & ~r : t ^ (n | ~r);
}
const Ol = new Uint32Array(16);
class CI extends Vp {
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
    for (let b = 0; b < 16; b++, n += 4)
      Ol[b] = t.getUint32(n, !0);
    let r = this.h0 | 0, s = r, o = this.h1 | 0, i = o, c = this.h2 | 0, u = c, d = this.h3 | 0, h = d, l = this.h4 | 0, g = l;
    for (let b = 0; b < 5; b++) {
      const v = 4 - b, x = II[b], L = LI[b], j = Xp[b], H = Gp[b], $ = EI[b], V = $I[b];
      for (let O = 0; O < 16; O++) {
        const D = Hl(r + Dy(b, o, c, d) + Ol[j[O]] + x, $[O]) + l | 0;
        r = l, l = d, d = Hl(c, 10) | 0, c = o, o = D;
      }
      for (let O = 0; O < 16; O++) {
        const D = Hl(s + Dy(v, i, u, h) + Ol[H[O]] + L, V[O]) + g | 0;
        s = g, g = h, h = Hl(u, 10) | 0, u = i, i = D;
      }
    }
    this.set(this.h1 + c + h | 0, this.h2 + d + g | 0, this.h3 + l + s | 0, this.h4 + r + i | 0, this.h0 + o + u | 0);
  }
  roundClean() {
    Ol.fill(0);
  }
  destroy() {
    this.destroyed = !0, this.buffer.fill(0), this.set(0, 0, 0, 0, 0);
  }
}
const TI = ua(() => new CI()), NI = (e, t, n) => e & t ^ ~e & n, BI = (e, t, n) => e & t ^ e & n ^ t & n, _I = new Uint32Array([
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
]), Ks = new Uint32Array([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), Ws = new Uint32Array(64);
class kS extends Vp {
  constructor() {
    super(64, 32, 8, !1), this.A = Ks[0] | 0, this.B = Ks[1] | 0, this.C = Ks[2] | 0, this.D = Ks[3] | 0, this.E = Ks[4] | 0, this.F = Ks[5] | 0, this.G = Ks[6] | 0, this.H = Ks[7] | 0;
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
      Ws[l] = t.getUint32(n, !1);
    for (let l = 16; l < 64; l++) {
      const g = Ws[l - 15], b = Ws[l - 2], v = Ro(g, 7) ^ Ro(g, 18) ^ g >>> 3, x = Ro(b, 17) ^ Ro(b, 19) ^ b >>> 10;
      Ws[l] = x + Ws[l - 7] + v + Ws[l - 16] | 0;
    }
    let { A: r, B: s, C: o, D: i, E: c, F: u, G: d, H: h } = this;
    for (let l = 0; l < 64; l++) {
      const g = Ro(c, 6) ^ Ro(c, 11) ^ Ro(c, 25), b = h + g + NI(c, u, d) + _I[l] + Ws[l] | 0, x = (Ro(r, 2) ^ Ro(r, 13) ^ Ro(r, 22)) + BI(r, s, o) | 0;
      h = d, d = u, u = c, c = i + b | 0, i = o, o = s, s = r, r = b + x | 0;
    }
    r = r + this.A | 0, s = s + this.B | 0, o = o + this.C | 0, i = i + this.D | 0, c = c + this.E | 0, u = u + this.F | 0, d = d + this.G | 0, h = h + this.H | 0, this.set(r, s, o, i, c, u, d, h);
  }
  roundClean() {
    Ws.fill(0);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), this.buffer.fill(0);
  }
}
class MI extends kS {
  constructor() {
    super(), this.A = -1056596264, this.B = 914150663, this.C = 812702999, this.D = -150054599, this.E = -4191439, this.F = 1750603025, this.G = 1694076839, this.H = -1090891868, this.outputLen = 28;
  }
}
const gd = ua(() => new kS());
ua(() => new MI());
const Ul = BigInt(2 ** 32 - 1), Ih = BigInt(32);
function AS(e, t = !1) {
  return t ? { h: Number(e & Ul), l: Number(e >> Ih & Ul) } : { h: Number(e >> Ih & Ul) | 0, l: Number(e & Ul) | 0 };
}
function PI(e, t = !1) {
  let n = new Uint32Array(e.length), r = new Uint32Array(e.length);
  for (let s = 0; s < e.length; s++) {
    const { h: o, l: i } = AS(e[s], t);
    [n[s], r[s]] = [o, i];
  }
  return [n, r];
}
const HI = (e, t) => BigInt(e >>> 0) << Ih | BigInt(t >>> 0), OI = (e, t, n) => e >>> n, UI = (e, t, n) => e << 32 - n | t >>> n, DI = (e, t, n) => e >>> n | t << 32 - n, FI = (e, t, n) => e << 32 - n | t >>> n, jI = (e, t, n) => e << 64 - n | t >>> n - 32, RI = (e, t, n) => e >>> n - 32 | t << 64 - n, zI = (e, t) => t, VI = (e, t) => e, XI = (e, t, n) => e << n | t >>> 32 - n, GI = (e, t, n) => t << n | e >>> 32 - n, YI = (e, t, n) => t << n - 32 | e >>> 64 - n, qI = (e, t, n) => e << n - 32 | t >>> 64 - n;
function KI(e, t, n, r) {
  const s = (t >>> 0) + (r >>> 0);
  return { h: e + n + (s / 2 ** 32 | 0) | 0, l: s | 0 };
}
const WI = (e, t, n) => (e >>> 0) + (t >>> 0) + (n >>> 0), JI = (e, t, n, r) => t + n + r + (e / 2 ** 32 | 0) | 0, ZI = (e, t, n, r) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0), QI = (e, t, n, r, s) => t + n + r + s + (e / 2 ** 32 | 0) | 0, e6 = (e, t, n, r, s) => (e >>> 0) + (t >>> 0) + (n >>> 0) + (r >>> 0) + (s >>> 0), t6 = (e, t, n, r, s, o) => t + n + r + s + o + (e / 2 ** 32 | 0) | 0, Ft = {
  fromBig: AS,
  split: PI,
  toBig: HI,
  shrSH: OI,
  shrSL: UI,
  rotrSH: DI,
  rotrSL: FI,
  rotrBH: jI,
  rotrBL: RI,
  rotr32H: zI,
  rotr32L: VI,
  rotlSH: XI,
  rotlSL: GI,
  rotlBH: YI,
  rotlBL: qI,
  add: KI,
  add3L: WI,
  add3H: JI,
  add4L: ZI,
  add4H: QI,
  add5H: t6,
  add5L: e6
}, [n6, r6] = Ft.split([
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
].map((e) => BigInt(e))), Js = new Uint32Array(80), Zs = new Uint32Array(80);
class yd extends Vp {
  constructor() {
    super(128, 64, 16, !1), this.Ah = 1779033703, this.Al = -205731576, this.Bh = -1150833019, this.Bl = -2067093701, this.Ch = 1013904242, this.Cl = -23791573, this.Dh = -1521486534, this.Dl = 1595750129, this.Eh = 1359893119, this.El = -1377402159, this.Fh = -1694144372, this.Fl = 725511199, this.Gh = 528734635, this.Gl = -79577749, this.Hh = 1541459225, this.Hl = 327033209;
  }
  // prettier-ignore
  get() {
    const { Ah: t, Al: n, Bh: r, Bl: s, Ch: o, Cl: i, Dh: c, Dl: u, Eh: d, El: h, Fh: l, Fl: g, Gh: b, Gl: v, Hh: x, Hl: L } = this;
    return [t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L];
  }
  // prettier-ignore
  set(t, n, r, s, o, i, c, u, d, h, l, g, b, v, x, L) {
    this.Ah = t | 0, this.Al = n | 0, this.Bh = r | 0, this.Bl = s | 0, this.Ch = o | 0, this.Cl = i | 0, this.Dh = c | 0, this.Dl = u | 0, this.Eh = d | 0, this.El = h | 0, this.Fh = l | 0, this.Fl = g | 0, this.Gh = b | 0, this.Gl = v | 0, this.Hh = x | 0, this.Hl = L | 0;
  }
  process(t, n) {
    for (let $ = 0; $ < 16; $++, n += 4)
      Js[$] = t.getUint32(n), Zs[$] = t.getUint32(n += 4);
    for (let $ = 16; $ < 80; $++) {
      const V = Js[$ - 15] | 0, O = Zs[$ - 15] | 0, D = Ft.rotrSH(V, O, 1) ^ Ft.rotrSH(V, O, 8) ^ Ft.shrSH(V, O, 7), ue = Ft.rotrSL(V, O, 1) ^ Ft.rotrSL(V, O, 8) ^ Ft.shrSL(V, O, 7), ne = Js[$ - 2] | 0, ee = Zs[$ - 2] | 0, w = Ft.rotrSH(ne, ee, 19) ^ Ft.rotrBH(ne, ee, 61) ^ Ft.shrSH(ne, ee, 6), E = Ft.rotrSL(ne, ee, 19) ^ Ft.rotrBL(ne, ee, 61) ^ Ft.shrSL(ne, ee, 6), R = Ft.add4L(ue, E, Zs[$ - 7], Zs[$ - 16]), U = Ft.add4H(R, D, w, Js[$ - 7], Js[$ - 16]);
      Js[$] = U | 0, Zs[$] = R | 0;
    }
    let { Ah: r, Al: s, Bh: o, Bl: i, Ch: c, Cl: u, Dh: d, Dl: h, Eh: l, El: g, Fh: b, Fl: v, Gh: x, Gl: L, Hh: j, Hl: H } = this;
    for (let $ = 0; $ < 80; $++) {
      const V = Ft.rotrSH(l, g, 14) ^ Ft.rotrSH(l, g, 18) ^ Ft.rotrBH(l, g, 41), O = Ft.rotrSL(l, g, 14) ^ Ft.rotrSL(l, g, 18) ^ Ft.rotrBL(l, g, 41), D = l & b ^ ~l & x, ue = g & v ^ ~g & L, ne = Ft.add5L(H, O, ue, r6[$], Zs[$]), ee = Ft.add5H(ne, j, V, D, n6[$], Js[$]), w = ne | 0, E = Ft.rotrSH(r, s, 28) ^ Ft.rotrBH(r, s, 34) ^ Ft.rotrBH(r, s, 39), R = Ft.rotrSL(r, s, 28) ^ Ft.rotrBL(r, s, 34) ^ Ft.rotrBL(r, s, 39), U = r & o ^ r & c ^ o & c, W = s & i ^ s & u ^ i & u;
      j = x | 0, H = L | 0, x = b | 0, L = v | 0, b = l | 0, v = g | 0, { h: l, l: g } = Ft.add(d | 0, h | 0, ee | 0, w | 0), d = c | 0, h = u | 0, c = o | 0, u = i | 0, o = r | 0, i = s | 0;
      const Q = Ft.add3L(w, R, W);
      r = Ft.add3H(Q, ee, E, U), s = Q | 0;
    }
    ({ h: r, l: s } = Ft.add(this.Ah | 0, this.Al | 0, r | 0, s | 0)), { h: o, l: i } = Ft.add(this.Bh | 0, this.Bl | 0, o | 0, i | 0), { h: c, l: u } = Ft.add(this.Ch | 0, this.Cl | 0, c | 0, u | 0), { h: d, l: h } = Ft.add(this.Dh | 0, this.Dl | 0, d | 0, h | 0), { h: l, l: g } = Ft.add(this.Eh | 0, this.El | 0, l | 0, g | 0), { h: b, l: v } = Ft.add(this.Fh | 0, this.Fl | 0, b | 0, v | 0), { h: x, l: L } = Ft.add(this.Gh | 0, this.Gl | 0, x | 0, L | 0), { h: j, l: H } = Ft.add(this.Hh | 0, this.Hl | 0, j | 0, H | 0), this.set(r, s, o, i, c, u, d, h, l, g, b, v, x, L, j, H);
  }
  roundClean() {
    Js.fill(0), Zs.fill(0);
  }
  destroy() {
    this.buffer.fill(0), this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  }
}
class o6 extends yd {
  constructor() {
    super(), this.Ah = -1942145080, this.Al = 424955298, this.Bh = 1944164710, this.Bl = -1982016298, this.Ch = 502970286, this.Cl = 855612546, this.Dh = 1738396948, this.Dl = 1479516111, this.Eh = 258812777, this.El = 2077511080, this.Fh = 2011393907, this.Fl = 79989058, this.Gh = 1067287976, this.Gl = 1780299464, this.Hh = 286451373, this.Hl = -1848208735, this.outputLen = 28;
  }
}
class s6 extends yd {
  constructor() {
    super(), this.Ah = 573645204, this.Al = -64227540, this.Bh = -1621794909, this.Bl = -934517566, this.Ch = 596883563, this.Cl = 1867755857, this.Dh = -1774684391, this.Dl = 1497426621, this.Eh = -1775747358, this.El = -1467023389, this.Fh = -1101128155, this.Fl = 1401305490, this.Gh = 721525244, this.Gl = 746961066, this.Hh = 246885852, this.Hl = -2117784414, this.outputLen = 32;
  }
}
class i6 extends yd {
  constructor() {
    super(), this.Ah = -876896931, this.Al = -1056596264, this.Bh = 1654270250, this.Bl = 914150663, this.Ch = -1856437926, this.Cl = 812702999, this.Dh = 355462360, this.Dl = -150054599, this.Eh = 1731405415, this.El = -4191439, this.Fh = -1900787065, this.Fl = 1750603025, this.Gh = -619958771, this.Gl = 1694076839, this.Hh = 1203062813, this.Hl = -1090891868, this.outputLen = 48;
  }
}
ua(() => new yd());
ua(() => new o6());
const a6 = ua(() => new s6());
ua(() => new i6());
function Yp(e) {
  if (bn(e).byteLength != pd)
    throw Error("Invalid signature");
  return {
    type: st.MessageSignature,
    data: e
  };
}
function c6(e, t) {
  switch (e) {
    case Qt.SerializeP2PKH:
      switch (t) {
        case qo.Mainnet:
          return oi.MainnetSingleSig;
        case qo.Testnet:
          return oi.TestnetSingleSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    case Qt.SerializeP2SH:
    case Qt.SerializeP2SHNonSequential:
    case Qt.SerializeP2WPKH:
    case Qt.SerializeP2WSH:
    case Qt.SerializeP2WSHNonSequential:
      switch (t) {
        case qo.Mainnet:
          return oi.MainnetMultiSig;
        case qo.Testnet:
          return oi.TestnetMultiSig;
        default:
          throw new Error(`Unexpected txVersion ${JSON.stringify(t)} for hashMode ${e}`);
      }
    default:
      throw new Error(`Unexpected hashMode ${JSON.stringify(e)}`);
  }
}
function Oa(e, t) {
  return { type: st.Address, version: e, hash160: t };
}
function si(e) {
  return aa.c32address(e.version, e.hash160);
}
function mi(e, t, n) {
  const r = t || 1, s = n || dI;
  if (zS(e, s))
    throw new Error(`String length exceeds maximum bytes ${s}`);
  return {
    type: st.LengthPrefixedString,
    content: e,
    lengthPrefixBytes: r,
    maxLengthBytes: s
  };
}
function sl(e) {
  const t = aa.c32addressDecode(e);
  return {
    type: st.Address,
    version: t[0],
    hash160: t[1]
  };
}
function l6(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return u6(t, n);
  } else
    return ES(e);
}
function u6(e, t) {
  const n = sl(e), r = mi(t);
  return {
    type: st.Principal,
    prefix: ta.Contract,
    address: n,
    contractName: r
  };
}
function ES(e) {
  const t = sl(e);
  return {
    type: st.Principal,
    prefix: ta.Standard,
    address: t
  };
}
var Te;
(function(e) {
  e[e.Int = 0] = "Int", e[e.UInt = 1] = "UInt", e[e.Buffer = 2] = "Buffer", e[e.BoolTrue = 3] = "BoolTrue", e[e.BoolFalse = 4] = "BoolFalse", e[e.PrincipalStandard = 5] = "PrincipalStandard", e[e.PrincipalContract = 6] = "PrincipalContract", e[e.ResponseOk = 7] = "ResponseOk", e[e.ResponseErr = 8] = "ResponseErr", e[e.OptionalNone = 9] = "OptionalNone", e[e.OptionalSome = 10] = "OptionalSome", e[e.List = 11] = "List", e[e.Tuple = 12] = "Tuple", e[e.StringASCII = 13] = "StringASCII", e[e.StringUTF8 = 14] = "StringUTF8";
})(Te || (Te = {}));
function d6(e) {
  if (e.type === Te.PrincipalStandard)
    return si(e.address);
  if (e.type === Te.PrincipalContract)
    return `${si(e.address)}.${e.contractName.content}`;
  throw new Error(`Unexpected principal data: ${JSON.stringify(e)}`);
}
function $S(e) {
  if (e.includes(".")) {
    const [t, n] = e.split(".");
    return h6(t, n);
  } else
    return qp(e);
}
function qp(e) {
  const t = sl(e);
  return { type: Te.PrincipalStandard, address: t };
}
function f6(e) {
  return { type: Te.PrincipalStandard, address: e };
}
function h6(e, t) {
  const n = sl(e), r = mi(t);
  return IS(n, r);
}
function IS(e, t) {
  if (fc(t.content).byteLength >= 128)
    throw new Error("Contract name must be less than 128 bytes");
  return { type: Te.PrincipalContract, address: e, contractName: t };
}
function Qd(e, t = !1) {
  switch (e.type) {
    case Te.BoolTrue:
      return !0;
    case Te.BoolFalse:
      return !1;
    case Te.Int:
    case Te.UInt:
      return t ? e.value.toString() : e.value;
    case Te.Buffer:
      return `0x${Xt(e.buffer)}`;
    case Te.OptionalNone:
      return null;
    case Te.OptionalSome:
      return Er(e.value);
    case Te.ResponseErr:
      return Er(e.value);
    case Te.ResponseOk:
      return Er(e.value);
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return d6(e);
    case Te.List:
      return e.list.map((r) => Er(r));
    case Te.Tuple:
      const n = {};
      return Object.keys(e.data).forEach((r) => {
        n[r] = Er(e.data[r]);
      }), n;
    case Te.StringASCII:
      return e.data;
    case Te.StringUTF8:
      return e.data;
  }
}
function Er(e) {
  switch (e.type) {
    case Te.ResponseErr:
      return { type: ni(e), value: Qd(e, !0), success: !1 };
    case Te.ResponseOk:
      return { type: ni(e), value: Qd(e, !0), success: !0 };
    default:
      return { type: ni(e), value: Qd(e, !0) };
  }
}
function ni(e) {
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
      return `(optional ${ni(e.value)})`;
    case Te.ResponseErr:
      return `(response UnknownType ${ni(e.value)})`;
    case Te.ResponseOk:
      return `(response ${ni(e.value)} UnknownType)`;
    case Te.PrincipalStandard:
    case Te.PrincipalContract:
      return "principal";
    case Te.List:
      return `(list ${e.list.length} ${e.list.length ? ni(e.list[0]) : "UnknownType"})`;
    case Te.Tuple:
      return `(tuple ${Object.keys(e.data).map((t) => `(${t} ${ni(e.data[t])})`).join(" ")})`;
    case Te.StringASCII:
      return `(string-ascii ${yS(e.data).length})`;
    case Te.StringUTF8:
      return `(string-utf8 ${fc(e.data).length})`;
  }
}
const LS = () => ({ type: Te.BoolTrue }), CS = () => ({ type: Te.BoolFalse }), p6 = (e) => e ? LS() : CS(), Fy = BigInt("0xffffffffffffffffffffffffffffffff"), g6 = BigInt(0), jy = BigInt("0x7fffffffffffffffffffffffffffffff"), Ry = BigInt("-170141183460469231731687303715884105728"), y6 = (e) => {
  const t = vr(e, !0);
  if (t > jy)
    throw new RangeError(`Cannot construct clarity integer from value greater than ${jy}`);
  if (t < Ry)
    throw new RangeError(`Cannot construct clarity integer form value less than ${Ry}`);
  return { type: Te.Int, value: t };
}, Fn = (e) => {
  const t = vr(e, !1);
  if (t < g6)
    throw new RangeError("Cannot construct unsigned clarity integer from negative value");
  if (t > Fy)
    throw new RangeError(`Cannot construct unsigned clarity integer greater than ${Fy}`);
  return { type: Te.UInt, value: t };
}, md = (e) => {
  if (e.byteLength > 1048576)
    throw new Error("Cannot construct clarity buffer that is greater than 1MB");
  return { type: Te.Buffer, buffer: e };
};
function TS() {
  return { type: Te.OptionalNone };
}
function NS(e) {
  return { type: Te.OptionalSome, value: e };
}
function m6(e) {
  return { type: Te.ResponseErr, value: e };
}
function w6(e) {
  return { type: Te.ResponseOk, value: e };
}
function Kp(e) {
  return { type: Te.List, list: e };
}
function hr(e) {
  for (const t in e)
    if (!iL(t))
      throw new Error(`"${t}" is not a valid Clarity name`);
  return { type: Te.Tuple, data: e };
}
const Gt = (e) => ({ type: Te.StringASCII, data: e }), b6 = (e) => ({ type: Te.StringUTF8, data: e });
class BS extends SS {
  constructor(t, n) {
    super(), this.finished = !1, this.destroyed = !1, Oi.hash(t);
    const r = zp(n);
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
    return Oi.exists(this), this.iHash.update(t), this;
  }
  digestInto(t) {
    Oi.exists(this), Oi.bytes(t, this.outputLen), this.finished = !0, this.iHash.digestInto(t), this.oHash.update(t), this.oHash.digestInto(t), this.destroy();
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
const _S = (e, t, n) => new BS(e, t).update(n).digest();
_S.create = (e, t) => new BS(e, t);
Dn.hmacSha256Sync = (e, ...t) => {
  const n = _S.create(gd, e);
  return t.forEach((r) => n.update(r)), n.digest();
};
function S6(e, t = qo.Mainnet) {
  e = typeof e == "string" ? e : Xt(e);
  const n = c6(Qt.SerializeP2PKH, t), r = Oa(n, VS(bn(e)));
  return si(r);
}
function nc(e) {
  return {
    type: st.PublicKey,
    data: bn(e)
  };
}
function MS(e, t, n = En.Compressed) {
  const r = nI(t.data), s = new Jr(Ny(r.r), Ny(r.s)), o = Vt.fromSignature(e, s, r.recoveryId), i = n === En.Compressed;
  return o.toHex(i);
}
function x6(e, t, n = En.Compressed) {
  return MS(e, { ...t, data: rI(t.data) }, n);
}
function v6(e) {
  return { type: st.PublicKey, data: e };
}
function hc(e) {
  return !Xt(e.data).startsWith("04");
}
function _u(e) {
  return e.data.slice();
}
function k6(e) {
  const t = $6(e), n = Qc(t.data.slice(0, 32), t.compressed);
  return nc(Xt(n));
}
function A6(e) {
  const t = typeof e == "string" ? e : Xt(e), n = Vt.fromHex(t).toHex(!0);
  return nc(n);
}
function E6(e) {
  const t = typeof e == "string" ? e : Xt(e), n = Vt.fromHex(t).toHex(!1);
  return nc(n);
}
function Lh(e) {
  const t = e.readUInt8(), n = t === 4 ? pI : hI;
  return v6(zn([t, e.readBytes(n)]));
}
function $6(e) {
  const t = oI(e), n = t.length == mS;
  return { data: t, compressed: n };
}
function I6(e, t) {
  const [n, r] = qu(t, e.data.slice(0, 32), {
    canonical: !0,
    recovered: !0
  });
  if (r == null)
    throw new Error("No signature recoveryId received");
  const o = rl(r, 1) + Jr.fromHex(n).toCompactHex();
  return Yp(o);
}
function L6(e) {
  return k6(e.data);
}
function C6(e, t, n) {
  return typeof e == "string" && (e = $S(e)), typeof n == "string" && (n = Xy(n)), {
    type: st.Payload,
    payloadType: zt.TokenTransfer,
    recipient: e,
    amount: vr(t, !1),
    memo: n ?? Xy("")
  };
}
function T6(e, t, n, r) {
  return typeof e == "string" && (e = sl(e)), typeof t == "string" && (t = mi(t)), typeof n == "string" && (n = mi(n)), {
    type: st.Payload,
    payloadType: zt.ContractCall,
    contractAddress: e,
    contractName: t,
    functionName: n,
    functionArgs: r
  };
}
function zy(e, t, n) {
  return typeof e == "string" && (e = mi(e)), typeof t == "string" && (t = D6(t)), typeof n == "number" ? {
    type: st.Payload,
    payloadType: zt.VersionedSmartContract,
    clarityVersion: n,
    contractName: e,
    codeBody: t
  } : {
    type: st.Payload,
    payloadType: zt.SmartContract,
    contractName: e,
    codeBody: t
  };
}
function N6() {
  return { type: st.Payload, payloadType: zt.PoisonMicroblock };
}
function Vy(e, t) {
  if (e.byteLength != Ri)
    throw Error(`Coinbase buffer size must be ${Ri} bytes`);
  return t != null ? {
    type: st.Payload,
    payloadType: zt.CoinbaseToAltRecipient,
    coinbaseBytes: e,
    recipient: t
  } : {
    type: st.Payload,
    payloadType: zt.Coinbase,
    coinbaseBytes: e
  };
}
function B6(e, t, n) {
  if (e.byteLength != Ri)
    throw Error(`Coinbase buffer size must be ${Ri} bytes`);
  if (n.byteLength != kh)
    throw Error(`VRF proof buffer size must be ${kh} bytes`);
  return {
    type: st.Payload,
    payloadType: zt.NakamotoCoinbase,
    coinbaseBytes: e,
    recipient: t.type === Te.OptionalSome ? t.value : void 0,
    vrfProof: n
  };
}
var Ch;
(function(e) {
  e[e.BlockFound = 0] = "BlockFound", e[e.Extended = 1] = "Extended";
})(Ch || (Ch = {}));
function _6(e, t, n, r, s, o, i) {
  return {
    type: st.Payload,
    payloadType: zt.TenureChange,
    tenureHash: e,
    previousTenureHash: t,
    burnViewHash: n,
    previousTenureEnd: r,
    previousTenureBlocks: s,
    cause: o,
    publicKeyHash: i
  };
}
function PS(e) {
  const t = [];
  switch (t.push(e.payloadType), e.payloadType) {
    case zt.TokenTransfer:
      t.push(Cn(e.recipient)), t.push(gi(e.amount, !1, 8)), t.push(us(e.memo));
      break;
    case zt.ContractCall:
      t.push(us(e.contractAddress)), t.push(us(e.contractName)), t.push(us(e.functionName));
      const n = new Uint8Array(4);
      ea(n, e.functionArgs.length, 0), t.push(n), e.functionArgs.forEach((r) => {
        t.push(Cn(r));
      });
      break;
    case zt.SmartContract:
      t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case zt.VersionedSmartContract:
      t.push(e.clarityVersion), t.push(us(e.contractName)), t.push(us(e.codeBody));
      break;
    case zt.PoisonMicroblock:
      break;
    case zt.Coinbase:
      t.push(e.coinbaseBytes);
      break;
    case zt.CoinbaseToAltRecipient:
      t.push(e.coinbaseBytes), t.push(Cn(e.recipient));
      break;
    case zt.NakamotoCoinbase:
      t.push(e.coinbaseBytes), t.push(Cn(e.recipient ? NS(e.recipient) : TS())), t.push(e.vrfProof);
      break;
    case zt.TenureChange:
      t.push(bn(e.tenureHash)), t.push(bn(e.previousTenureHash)), t.push(bn(e.burnViewHash)), t.push(bn(e.previousTenureEnd)), t.push(ea(new Uint8Array(4), e.previousTenureBlocks)), t.push(cI(new Uint8Array(1), e.cause)), t.push(bn(e.publicKeyHash));
      break;
  }
  return zn(t);
}
function M6(e) {
  switch (e.readUInt8Enum(zt, (n) => {
    throw new Error(`Cannot recognize PayloadType: ${n}`);
  })) {
    case zt.TokenTransfer:
      const n = lo(e), r = vr(e.readBytes(8), !1), s = OS(e);
      return C6(n, r, s);
    case zt.ContractCall:
      const o = rc(e), i = co(e), c = co(e), u = [], d = e.readUInt32BE();
      for (let $ = 0; $ < d; $++) {
        const V = lo(e);
        u.push(V);
      }
      return T6(o, i, c, u);
    case zt.SmartContract:
      const h = co(e), l = co(e, 4, 1e5);
      return zy(h, l);
    case zt.VersionedSmartContract: {
      const $ = e.readUInt8Enum(Ah, (D) => {
        throw new Error(`Cannot recognize ClarityVersion: ${D}`);
      }), V = co(e), O = co(e, 4, 1e5);
      return zy(V, O, $);
    }
    case zt.PoisonMicroblock:
      return N6();
    case zt.Coinbase: {
      const $ = e.readBytes(Ri);
      return Vy($);
    }
    case zt.CoinbaseToAltRecipient: {
      const $ = e.readBytes(Ri), V = lo(e);
      return Vy($, V);
    }
    case zt.NakamotoCoinbase: {
      const $ = e.readBytes(Ri), V = lo(e), O = e.readBytes(kh);
      return B6($, V, O);
    }
    case zt.TenureChange:
      const g = Xt(e.readBytes(20)), b = Xt(e.readBytes(20)), v = Xt(e.readBytes(20)), x = Xt(e.readBytes(32)), L = e.readUInt32BE(), j = e.readUInt8Enum(Ch, ($) => {
        throw new Error(`Cannot recognize TenureChangeCause: ${$}`);
      }), H = Xt(e.readBytes(20));
      return _6(g, b, v, x, L, j, H);
  }
}
class wd extends Error {
  constructor(t) {
    super(t), this.message = t, this.name = this.constructor.name, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
}
class Bi extends wd {
  constructor(t) {
    super(t);
  }
}
class Wr extends wd {
  constructor(t) {
    super(t);
  }
}
class Mu extends wd {
  constructor(t) {
    super(t);
  }
}
class Ui extends wd {
  constructor(t) {
    super(t);
  }
}
var Io;
(function(e) {
  e[e.PublicKeyCompressed = 0] = "PublicKeyCompressed", e[e.PublicKeyUncompressed = 1] = "PublicKeyUncompressed", e[e.SignatureCompressed = 2] = "SignatureCompressed", e[e.SignatureUncompressed = 3] = "SignatureUncompressed";
})(Io || (Io = {}));
function Th(e) {
  return Yp(Xt(e.readBytes(pd)));
}
function Ua(e, t) {
  return {
    pubKeyEncoding: e,
    type: st.TransactionAuthField,
    contents: t
  };
}
function P6(e) {
  const t = e.readUInt8Enum(Io, (n) => {
    throw new Wr(`Could not read ${n} as AuthFieldType`);
  });
  switch (t) {
    case Io.PublicKeyCompressed:
      return Ua(En.Compressed, Lh(e));
    case Io.PublicKeyUncompressed:
      return Ua(En.Uncompressed, E6(Lh(e).data));
    case Io.SignatureCompressed:
      return Ua(En.Compressed, Th(e));
    case Io.SignatureUncompressed:
      return Ua(En.Uncompressed, Th(e));
    default:
      throw new Error(`Unknown auth field type: ${JSON.stringify(t)}`);
  }
}
function Wp(e) {
  return bn(e.data);
}
function H6(e) {
  const t = [];
  switch (e.contents.type) {
    case st.PublicKey:
      t.push(e.pubKeyEncoding === En.Compressed ? Io.PublicKeyCompressed : Io.PublicKeyUncompressed), t.push(_u(A6(e.contents.data)));
      break;
    case st.MessageSignature:
      t.push(e.pubKeyEncoding === En.Compressed ? Io.SignatureCompressed : Io.SignatureUncompressed), t.push(Wp(e.contents));
      break;
  }
  return zn(t);
}
function us(e) {
  switch (e.type) {
    case st.Address:
      return il(e);
    case st.Principal:
      return HS(e);
    case st.LengthPrefixedString:
      return oc(e);
    case st.MemoString:
      return F6(e);
    case st.AssetInfo:
      return US(e);
    case st.PostCondition:
      return FS(e);
    case st.PublicKey:
      return _u(e);
    case st.LengthPrefixedList:
      return Qp(e);
    case st.Payload:
      return PS(e);
    case st.TransactionAuthField:
      return H6(e);
    case st.MessageSignature:
      return Wp(e);
  }
}
function O6() {
  return {
    type: st.Address,
    version: oi.MainnetSingleSig,
    hash160: "0".repeat(40)
  };
}
function Jp(e, t, n, r) {
  if (r.length === 0)
    throw Error("Invalid number of public keys");
  if ((t === Qt.SerializeP2PKH || t === Qt.SerializeP2WPKH) && (r.length !== 1 || n !== 1))
    throw Error("Invalid number of public keys or signatures");
  if ((t === Qt.SerializeP2WPKH || t === Qt.SerializeP2WSH || t === Qt.SerializeP2WSHNonSequential) && !r.every(hc))
    throw Error("Public keys must be compressed for segwit");
  switch (t) {
    case Qt.SerializeP2PKH:
      return Oa(e, VS(r[0].data));
    case Qt.SerializeP2WPKH:
      return Oa(e, rL(r[0].data));
    case Qt.SerializeP2SH:
    case Qt.SerializeP2SHNonSequential:
      return Oa(e, oL(n, r.map(_u)));
    case Qt.SerializeP2WSH:
    case Qt.SerializeP2WSHNonSequential:
      return Oa(e, sL(n, r.map(_u)));
  }
}
function il(e) {
  const t = [];
  return t.push(bn(rl(e.version, 1))), t.push(bn(e.hash160)), zn(t);
}
function rc(e) {
  const t = hd(Xt(e.readBytes(1))), n = Xt(e.readBytes(20));
  return { type: st.Address, version: t, hash160: n };
}
function HS(e) {
  const t = [];
  return t.push(e.prefix), t.push(il(e.address)), e.prefix === ta.Contract && t.push(oc(e.contractName)), zn(t);
}
function U6(e) {
  const t = e.readUInt8Enum(ta, (s) => {
    throw new Wr(`Unexpected Principal payload type: ${s}`);
  }), n = rc(e);
  if (t === ta.Standard)
    return { type: st.Principal, prefix: t, address: n };
  const r = co(e);
  return {
    type: st.Principal,
    prefix: t,
    address: n,
    contractName: r
  };
}
function oc(e) {
  const t = [], n = fc(e.content), r = n.byteLength;
  return t.push(bn(rl(r, e.lengthPrefixBytes))), t.push(n), zn(t);
}
function co(e, t, n) {
  t = t || 1;
  const r = hd(Xt(e.readBytes(t))), s = Rp(e.readBytes(r));
  return mi(s, t, n ?? 128);
}
function D6(e) {
  return mi(e, 4, 1e5);
}
function Xy(e) {
  if (e && zS(e, Bu))
    throw new Error(`Memo exceeds maximum length of ${Bu} bytes`);
  return { type: st.MemoString, content: e };
}
function F6(e) {
  const t = [], n = fc(e.content), r = nL(Xt(n), Bu * 2);
  return t.push(bn(r)), zn(t);
}
function OS(e) {
  let t = Rp(e.readBytes(Bu));
  return t = t.replace(/\u0000*$/, ""), { type: st.MemoString, content: t };
}
function US(e) {
  const t = [];
  return t.push(il(e.address)), t.push(oc(e.contractName)), t.push(oc(e.assetName)), zn(t);
}
function Nh(e) {
  return {
    type: st.AssetInfo,
    address: rc(e),
    contractName: co(e),
    assetName: co(e)
  };
}
function Zp(e, t) {
  return {
    type: st.LengthPrefixedList,
    lengthPrefixBytes: t || 4,
    values: e
  };
}
function Qp(e) {
  const t = e.values, n = [];
  n.push(bn(rl(t.length, e.lengthPrefixBytes)));
  for (const r of t)
    n.push(us(r));
  return zn(n);
}
function DS(e, t, n) {
  const r = hd(Xt(e.readBytes(4))), s = [];
  for (let o = 0; o < r; o++)
    switch (t) {
      case st.Address:
        s.push(rc(e));
        break;
      case st.LengthPrefixedString:
        s.push(co(e));
        break;
      case st.MemoString:
        s.push(OS(e));
        break;
      case st.AssetInfo:
        s.push(Nh(e));
        break;
      case st.PostCondition:
        s.push(j6(e));
        break;
      case st.PublicKey:
        s.push(Lh(e));
        break;
      case st.TransactionAuthField:
        s.push(P6(e));
        break;
    }
  return Zp(s, n);
}
function FS(e) {
  const t = [];
  if (t.push(e.conditionType), t.push(HS(e.principal)), (e.conditionType === Ar.Fungible || e.conditionType === Ar.NonFungible) && t.push(US(e.assetInfo)), e.conditionType === Ar.NonFungible && t.push(Cn(e.assetName)), t.push(e.conditionCode), e.conditionType === Ar.STX || e.conditionType === Ar.Fungible) {
    if (e.amount > BigInt("0xffffffffffffffff"))
      throw new Bi("The post-condition amount may not be larger than 8 bytes");
    t.push(gi(e.amount, !1, 8));
  }
  return zn(t);
}
function j6(e) {
  const t = e.readUInt8Enum(Ar, (i) => {
    throw new Wr(`Could not read ${i} as PostConditionType`);
  }), n = U6(e);
  let r, s, o;
  switch (t) {
    case Ar.STX:
      return r = e.readUInt8Enum(tc, (c) => {
        throw new Wr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Xt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: Ar.STX,
        principal: n,
        conditionCode: r,
        amount: o
      };
    case Ar.Fungible:
      return s = Nh(e), r = e.readUInt8Enum(tc, (c) => {
        throw new Wr(`Could not read ${c} as FungibleConditionCode`);
      }), o = BigInt(`0x${Xt(e.readBytes(8))}`), {
        type: st.PostCondition,
        conditionType: Ar.Fungible,
        principal: n,
        conditionCode: r,
        amount: o,
        assetInfo: s
      };
    case Ar.NonFungible:
      s = Nh(e);
      const i = lo(e);
      return r = e.readUInt8Enum(Eh, (c) => {
        throw new Wr(`Could not read ${c} as FungibleConditionCode`);
      }), {
        type: st.PostCondition,
        conditionType: Ar.NonFungible,
        principal: n,
        conditionCode: r,
        assetInfo: s,
        assetName: i
      };
  }
}
function Qo(e, t) {
  return zn([e, t]);
}
function R6(e) {
  return new Uint8Array([e.type]);
}
function z6(e) {
  return e.type === Te.OptionalNone ? new Uint8Array([e.type]) : Qo(e.type, Cn(e.value));
}
function V6(e) {
  const t = new Uint8Array(4);
  return ea(t, e.buffer.length, 0), Qo(e.type, ol(t, e.buffer));
}
function X6(e) {
  const t = jp(W8(e.value, BigInt(fI)), wS);
  return Qo(e.type, t);
}
function G6(e) {
  const t = jp(e.value, wS);
  return Qo(e.type, t);
}
function Y6(e) {
  return Qo(e.type, il(e.address));
}
function q6(e) {
  return Qo(e.type, ol(il(e.address), oc(e.contractName)));
}
function K6(e) {
  return Qo(e.type, Cn(e.value));
}
function W6(e) {
  const t = [], n = new Uint8Array(4);
  ea(n, e.list.length, 0), t.push(n);
  for (const r of e.list) {
    const s = Cn(r);
    t.push(s);
  }
  return Qo(e.type, zn(t));
}
function J6(e) {
  const t = [], n = new Uint8Array(4);
  ea(n, Object.keys(e.data).length, 0), t.push(n);
  const r = Object.keys(e.data).sort((s, o) => s.localeCompare(o));
  for (const s of r) {
    const o = mi(s);
    t.push(oc(o));
    const i = Cn(e.data[s]);
    t.push(i);
  }
  return Qo(e.type, zn(t));
}
function jS(e, t) {
  const n = [], r = t == "ascii" ? yS(e.data) : fc(e.data), s = new Uint8Array(4);
  return ea(s, r.length, 0), n.push(s), n.push(r), Qo(e.type, zn(n));
}
function Z6(e) {
  return jS(e, "ascii");
}
function Q6(e) {
  return jS(e, "utf8");
}
function Cn(e) {
  switch (e.type) {
    case Te.BoolTrue:
    case Te.BoolFalse:
      return R6(e);
    case Te.OptionalNone:
    case Te.OptionalSome:
      return z6(e);
    case Te.Buffer:
      return V6(e);
    case Te.UInt:
      return G6(e);
    case Te.Int:
      return X6(e);
    case Te.PrincipalStandard:
      return Y6(e);
    case Te.PrincipalContract:
      return q6(e);
    case Te.ResponseOk:
    case Te.ResponseErr:
      return K6(e);
    case Te.List:
      return W6(e);
    case Te.Tuple:
      return J6(e);
    case Te.StringASCII:
      return Z6(e);
    case Te.StringUTF8:
      return Q6(e);
    default:
      throw new Bi("Unable to serialize. Invalid Clarity Value.");
  }
}
function eL(e) {
  const t = Object.values(e).filter((r) => typeof r == "number"), n = new Set(t);
  return (r) => n.has(r);
}
const Gy = /* @__PURE__ */ new Map();
function RS(e, t) {
  const n = Gy.get(e);
  if (n !== void 0)
    return n(t);
  const r = eL(e);
  return Gy.set(e, r), RS(e, t);
}
class Mc {
  constructor(t) {
    this.consumed = 0, this.source = t;
  }
  readBytes(t) {
    const n = this.source.subarray(this.consumed, this.consumed + t);
    return this.consumed += t, n;
  }
  readUInt32BE() {
    return lI(this.readBytes(4), 0);
  }
  readUInt8() {
    return aI(this.readBytes(1), 0);
  }
  readUInt16BE() {
    return sI(this.readBytes(2), 0);
  }
  readBigUIntLE(t) {
    const n = this.readBytes(t).slice().reverse(), r = Xt(n);
    return BigInt(`0x${r}`);
  }
  readBigUIntBE(t) {
    const n = this.readBytes(t), r = Xt(n);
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
    if (RS(t, r))
      return r;
    throw n(r);
  }
}
function lo(e) {
  let t;
  if (typeof e == "string") {
    const r = e.slice(0, 2).toLowerCase() === "0x";
    t = new Mc(bn(r ? e.slice(2) : e));
  } else e instanceof Uint8Array ? t = new Mc(e) : t = e;
  switch (t.readUInt8Enum(Te, (r) => {
    throw new Wr(`Cannot recognize Clarity Type: ${r}`);
  })) {
    case Te.Int:
      return y6(t.readBytes(16));
    case Te.UInt:
      return Fn(t.readBytes(16));
    case Te.Buffer:
      const r = t.readUInt32BE();
      return md(t.readBytes(r));
    case Te.BoolTrue:
      return LS();
    case Te.BoolFalse:
      return CS();
    case Te.PrincipalStandard:
      const s = rc(t);
      return f6(s);
    case Te.PrincipalContract:
      const o = rc(t), i = co(t);
      return IS(o, i);
    case Te.ResponseOk:
      return w6(lo(t));
    case Te.ResponseErr:
      return m6(lo(t));
    case Te.OptionalNone:
      return TS();
    case Te.OptionalSome:
      return NS(lo(t));
    case Te.List:
      const c = t.readUInt32BE(), u = [];
      for (let x = 0; x < c; x++)
        u.push(lo(t));
      return Kp(u);
    case Te.Tuple:
      const d = t.readUInt32BE(), h = {};
      for (let x = 0; x < d; x++) {
        const L = co(t).content;
        if (L === void 0)
          throw new Wr('"content" is undefined');
        h[L] = lo(t);
      }
      return hr(h);
    case Te.StringASCII:
      const l = t.readUInt32BE(), g = eI(t.readBytes(l));
      return Gt(g);
    case Te.StringUTF8:
      const b = t.readUInt32BE(), v = Rp(t.readBytes(b));
      return b6(v);
    default:
      throw new Wr("Unable to deserialize Clarity Value from Uint8Array. Could not find valid Clarity Type.");
  }
}
const tL = (e) => e.length % 2 == 0 ? e : `0${e}`, nL = (e, t) => e.padEnd(t, "0"), zS = (e, t) => e ? fc(e).length > t : !1;
function Bh(e) {
  return a1(e);
}
const Gc = (e) => TI(gd(e)), e0 = (e) => Xt(a6(e)), VS = (e) => Xt(Gc(e)), rL = (e) => {
  const t = Gc(e), n = ol(new Uint8Array([0]), new Uint8Array([t.length]), t), r = Gc(n);
  return Xt(r);
}, oL = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2SH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((o) => {
    n.push(o.length), n.push(o);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = Gc(r);
  return Xt(s);
}, sL = (e, t) => {
  if (e > 15 || t.length > 15)
    throw Error("P2WSH multisig address can only contain up to 15 public keys");
  const n = [];
  n.push(80 + e), t.forEach((u) => {
    n.push(u.length), n.push(u);
  }), n.push(80 + t.length), n.push(174);
  const r = zn(n), s = gd(r), o = [];
  o.push(0), o.push(s.length), o.push(s);
  const i = zn(o), c = Gc(i);
  return Xt(c);
};
function iL(e) {
  return /^[a-zA-Z]([a-zA-Z0-9]|[-_!?+<>=/*])*$|^[-+=/*]$|^[<>]=?$/.test(e) && e.length < 128;
}
function XS(e) {
  const t = Cn(e);
  return `0x${Xt(t)}`;
}
function aL(e) {
  return lo(e);
}
const ui = (e) => {
  try {
    return aa.c32addressDecode(e), !0;
  } catch {
    return !1;
  }
};
function t0() {
  return {
    type: st.MessageSignature,
    data: Xt(new Uint8Array(pd))
  };
}
function GS(e, t, n, r) {
  const s = Jp(0, e, 1, [nc(t)]).hash160, o = hc(nc(t)) ? En.Compressed : En.Uncompressed;
  return {
    hashMode: e,
    signer: s,
    nonce: vr(n, !1),
    fee: vr(r, !1),
    keyEncoding: o,
    signature: t0()
  };
}
function Yc(e) {
  return "signature" in e;
}
function Yy(e) {
  return e === Qt.SerializeP2SH || e === Qt.SerializeP2WSH;
}
function cL(e) {
  return e === Qt.SerializeP2SHNonSequential || e === Qt.SerializeP2WSHNonSequential;
}
function qy(e) {
  const t = Bh(e);
  return t.nonce = 0, t.fee = 0, Yc(t) ? t.signature = t0() : t.fields = [], {
    ...t,
    nonce: BigInt(0),
    fee: BigInt(0)
  };
}
function lL(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    gi(e.nonce, !1, 8),
    gi(e.fee, !1, 8),
    e.keyEncoding,
    Wp(e.signature)
  ];
  return zn(t);
}
function uL(e) {
  const t = [
    e.hashMode,
    bn(e.signer),
    gi(e.nonce, !1, 8),
    gi(e.fee, !1, 8)
  ], n = Zp(e.fields);
  t.push(Qp(n));
  const r = new Uint8Array(2);
  return iI(r, e.signaturesRequired, 0), t.push(r), zn(t);
}
function dL(e, t) {
  const n = Xt(t.readBytes(20)), r = BigInt(`0x${Xt(t.readBytes(8))}`), s = BigInt(`0x${Xt(t.readBytes(8))}`), o = t.readUInt8Enum(En, (c) => {
    throw new Wr(`Could not parse ${c} as PubKeyEncoding`);
  });
  if (e === Qt.SerializeP2WPKH && o != En.Compressed)
    throw new Wr("Failed to parse singlesig spending condition: incomaptible hash mode and key encoding");
  const i = Th(t);
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    keyEncoding: o,
    signature: i
  };
}
function fL(e, t) {
  const n = Xt(t.readBytes(20)), r = BigInt("0x" + Xt(t.readBytes(8))), s = BigInt("0x" + Xt(t.readBytes(8))), o = DS(t, st.TransactionAuthField).values;
  let i = !1, c = 0;
  for (const d of o)
    switch (d.contents.type) {
      case st.PublicKey:
        hc(d.contents) || (i = !0);
        break;
      case st.MessageSignature:
        if (d.pubKeyEncoding === En.Uncompressed && (i = !0), c += 1, c === 65536)
          throw new Ui("Failed to parse multisig spending condition: too many signatures");
        break;
    }
  const u = t.readUInt16BE();
  if (i && (e === Qt.SerializeP2WSH || e === Qt.SerializeP2WSHNonSequential))
    throw new Ui("Uncompressed keys are not allowed in this hash mode");
  return {
    hashMode: e,
    signer: n,
    nonce: r,
    fee: s,
    fields: o,
    signaturesRequired: u
  };
}
function ef(e) {
  return Yc(e) ? lL(e) : uL(e);
}
function tf(e) {
  const t = e.readUInt8Enum(Qt, (n) => {
    throw new Wr(`Could not parse ${n} as AddressHashMode`);
  });
  return t === Qt.SerializeP2PKH || t === Qt.SerializeP2WPKH ? dL(t, e) : fL(t, e);
}
function YS(e, t, n, r) {
  const o = e + Xt(new Uint8Array([t])) + Xt(gi(n, !1, 8)) + Xt(gi(r, !1, 8));
  if (bn(o).byteLength !== 49)
    throw Error("Invalid signature hash length");
  return e0(bn(o));
}
function qS(e, t, n) {
  const r = 33 + pd, s = hc(t) ? En.Compressed : En.Uncompressed, o = e + tL(s.toString(16)) + n.data, i = bn(o);
  if (i.byteLength > r)
    throw Error("Invalid signature hash length");
  return e0(i);
}
function hL(e, t, n, r, s) {
  const o = YS(e, t, n, r), i = I6(s, o), c = L6(s), u = qS(o, c, i);
  return {
    nextSig: i,
    nextSigHash: u
  };
}
function KS(e, t, n, r, s, o) {
  const i = YS(e, t, n, r), c = nc(MS(i, o, s)), u = qS(i, c, o);
  return {
    pubKey: c,
    nextSigHash: u
  };
}
function pL() {
  const e = GS(Qt.SerializeP2PKH, "", 0, 0);
  return e.signer = O6().hash160, e.keyEncoding = En.Compressed, e.signature = t0(), e;
}
function Ky(e, t, n) {
  return Yc(e) ? gL(e, t, n) : yL(e, t, n);
}
function gL(e, t, n) {
  const { pubKey: r, nextSigHash: s } = KS(t, n, e.fee, e.nonce, e.keyEncoding, e.signature), o = Jp(0, e.hashMode, 1, [r]).hash160;
  if (o !== e.signer)
    throw new Ui(`Signer hash does not equal hash of public key(s): ${o} != ${e.signer}`);
  return s;
}
function yL(e, t, n) {
  const r = [];
  let s = t, o = !1, i = 0;
  for (const u of e.fields)
    switch (u.contents.type) {
      case st.PublicKey:
        hc(u.contents) || (o = !0), r.push(u.contents);
        break;
      case st.MessageSignature:
        u.pubKeyEncoding === En.Uncompressed && (o = !0);
        const { pubKey: d, nextSigHash: h } = KS(s, n, e.fee, e.nonce, u.pubKeyEncoding, u.contents);
        if (Yy(e.hashMode) && (s = h), r.push(d), i += 1, i === 65536)
          throw new Ui("Too many signatures");
        break;
    }
  if (Yy(e.hashMode) && i !== e.signaturesRequired || cL(e.hashMode) && i < e.signaturesRequired)
    throw new Ui("Incorrect number of signatures");
  if (o && (e.hashMode === Qt.SerializeP2WSH || e.hashMode === Qt.SerializeP2WSHNonSequential))
    throw new Ui("Uncompressed keys are not allowed in this hash mode");
  const c = Jp(0, e.hashMode, e.signaturesRequired, r).hash160;
  if (c !== e.signer)
    throw new Ui(`Signer hash does not equal hash of public key(s): ${c} != ${e.signer}`);
  return s;
}
function WS(e) {
  return {
    authType: Un.Standard,
    spendingCondition: e
  };
}
function JS(e, t) {
  return {
    authType: Un.Sponsored,
    spendingCondition: e,
    sponsorSpendingCondition: t || GS(Qt.SerializeP2PKH, "0".repeat(66), 0, 0)
  };
}
function Wy(e) {
  if (e.spendingCondition)
    switch (e.authType) {
      case Un.Standard:
        return WS(qy(e.spendingCondition));
      case Un.Sponsored:
        return JS(qy(e.spendingCondition), pL());
      default:
        throw new Mu("Unexpected authorization type for signing");
    }
  throw new Error("Authorization missing SpendingCondition");
}
function mL(e, t) {
  switch (e.authType) {
    case Un.Standard:
      return Ky(e.spendingCondition, t, Un.Standard);
    case Un.Sponsored:
      return Ky(e.spendingCondition, t, Un.Standard);
    default:
      throw new Mu("Invalid origin auth type");
  }
}
function wL(e, t) {
  switch (e.authType) {
    case Un.Standard:
      const n = {
        ...e.spendingCondition,
        fee: vr(t, !1)
      };
      return { ...e, spendingCondition: n };
    case Un.Sponsored:
      const r = {
        ...e.sponsorSpendingCondition,
        fee: vr(t, !1)
      };
      return { ...e, sponsorSpendingCondition: r };
  }
}
function bL(e, t) {
  const n = {
    ...e.spendingCondition,
    nonce: vr(t, !1)
  };
  return {
    ...e,
    spendingCondition: n
  };
}
function SL(e, t) {
  const n = {
    ...e.sponsorSpendingCondition,
    nonce: vr(t, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function xL(e, t) {
  const n = {
    ...t,
    nonce: vr(t.nonce, !1),
    fee: vr(t.fee, !1)
  };
  return {
    ...e,
    sponsorSpendingCondition: n
  };
}
function vL(e) {
  const t = [];
  switch (t.push(e.authType), e.authType) {
    case Un.Standard:
      t.push(ef(e.spendingCondition));
      break;
    case Un.Sponsored:
      t.push(ef(e.spendingCondition)), t.push(ef(e.sponsorSpendingCondition));
      break;
  }
  return zn(t);
}
function kL(e) {
  const t = e.readUInt8Enum(Un, (r) => {
    throw new Wr(`Could not parse ${r} as AuthType`);
  });
  let n;
  switch (t) {
    case Un.Standard:
      return n = tf(e), WS(n);
    case Un.Sponsored:
      n = tf(e);
      const r = tf(e);
      return JS(n, r);
  }
}
function AL(e, t, n) {
  return typeof e == "string" && (e = l6(e)), {
    type: st.PostCondition,
    conditionType: Ar.STX,
    principal: e,
    conditionCode: t,
    amount: vr(n, !1)
  };
}
class EL {
  constructor(t, n, r, s, o, i, c) {
    if (this.version = t, this.auth = n, "amount" in r ? this.payload = {
      ...r,
      amount: vr(r.amount, !1)
    } : this.payload = r, this.chainId = c ?? uI, this.postConditionMode = o ?? yi.Deny, this.postConditions = s ?? Zp([]), i)
      this.anchorMode = gI(i);
    else
      switch (r.payloadType) {
        case zt.Coinbase:
        case zt.CoinbaseToAltRecipient:
        case zt.NakamotoCoinbase:
        case zt.PoisonMicroblock:
        case zt.TenureChange:
          this.anchorMode = Or.OnChainOnly;
          break;
        case zt.ContractCall:
        case zt.SmartContract:
        case zt.VersionedSmartContract:
        case zt.TokenTransfer:
          this.anchorMode = Or.Any;
          break;
      }
  }
  signBegin() {
    const t = Bh(this);
    return t.auth = Wy(t.auth), t.txid();
  }
  verifyBegin() {
    const t = Bh(this);
    return t.auth = Wy(t.auth), t.txid();
  }
  verifyOrigin() {
    return mL(this.auth, this.verifyBegin());
  }
  signNextOrigin(t, n) {
    if (this.auth.spendingCondition === void 0)
      throw new Error('"auth.spendingCondition" is undefined');
    if (this.auth.authType === void 0)
      throw new Error('"auth.authType" is undefined');
    return this.signAndAppend(this.auth.spendingCondition, t, Un.Standard, n);
  }
  signNextSponsor(t, n) {
    if (this.auth.authType === Un.Sponsored)
      return this.signAndAppend(this.auth.sponsorSpendingCondition, t, Un.Sponsored, n);
    throw new Error('"auth.sponsorSpendingCondition" is undefined');
  }
  appendPubkey(t) {
    const n = this.auth.spendingCondition;
    if (n && !Yc(n)) {
      const r = hc(t);
      n.fields.push(Ua(r ? En.Compressed : En.Uncompressed, t));
    } else
      throw new Error("Can't append public key to a singlesig condition");
  }
  signAndAppend(t, n, r, s) {
    const { nextSig: o, nextSigHash: i } = hL(n, r, t.fee, t.nonce, s);
    return Yc(t) ? t.signature = o : t.fields.push(Ua(s.data.byteLength === mS ? En.Compressed : En.Uncompressed, o)), i;
  }
  txid() {
    const t = this.serialize();
    return e0(t);
  }
  setSponsor(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Mu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = xL(this.auth, t);
  }
  setFee(t) {
    this.auth = wL(this.auth, t);
  }
  setNonce(t) {
    this.auth = bL(this.auth, t);
  }
  setSponsorNonce(t) {
    if (this.auth.authType != Un.Sponsored)
      throw new Mu("Cannot sponsor sign a non-sponsored transaction");
    this.auth = SL(this.auth, t);
  }
  serialize() {
    if (this.version === void 0)
      throw new Bi('"version" is undefined');
    if (this.chainId === void 0)
      throw new Bi('"chainId" is undefined');
    if (this.auth === void 0)
      throw new Bi('"auth" is undefined');
    if (this.anchorMode === void 0)
      throw new Bi('"anchorMode" is undefined');
    if (this.payload === void 0)
      throw new Bi('"payload" is undefined');
    const t = [];
    t.push(this.version);
    const n = new Uint8Array(4);
    return ea(n, this.chainId, 0), t.push(n), t.push(vL(this.auth)), t.push(this.anchorMode), t.push(this.postConditionMode), t.push(Qp(this.postConditions)), t.push(PS(this.payload)), zn(t);
  }
}
function ei(e) {
  let t;
  typeof e == "string" ? e.slice(0, 2).toLowerCase() === "0x" ? t = new Mc(bn(e.slice(2))) : t = new Mc(bn(e)) : e instanceof Uint8Array ? t = new Mc(e) : t = e;
  const n = t.readUInt8Enum(qo, (d) => {
    throw new Error(`Could not parse ${d} as TransactionVersion`);
  }), r = t.readUInt32BE(), s = kL(t), o = t.readUInt8Enum(Or, (d) => {
    throw new Error(`Could not parse ${d} as AnchorMode`);
  }), i = t.readUInt8Enum(yi, (d) => {
    throw new Error(`Could not parse ${d} as PostConditionMode`);
  }), c = DS(t, st.PostCondition), u = M6(t);
  return new EL(n, s, u, c, i, o, r);
}
function $L(e, t, n) {
  return AL(ES(e), t, n);
}
const IL = p6, Pc = Fn, LL = md, CL = new Uint8Array([83, 73, 80, 48, 49, 56]);
function Jy(e) {
  return gd(Cn(e));
}
function TL(e) {
  return !(e.type !== Te.Tuple || !["name", "version", "chain-id"].every((t) => t in e.data) || !["name", "version"].every((t) => e.data[t].type === Te.StringASCII) || e.data["chain-id"].type !== Te.UInt);
}
function NL({ message: e, domain: t }) {
  const n = Jy(e);
  if (!TL(t))
    throw new Error("domain parameter must be a valid domain of type TupleCV with keys 'name', 'version', 'chain-id' with respective types StringASCII, StringASCII, UInt");
  const r = Jy(t);
  return ol(CL, r, n);
}
const ZS = (e) => {
  let t = "";
  for (const n of e)
    t += n.toString(16).padStart(2, "0");
  return t;
}, BL = /* @__PURE__ */ new Set([4001, -31001]), _L = [
  "XverseProviders.BitcoinProvider",
  "xverseProviders.BitcoinProvider",
  "BitcoinProvider"
], ML = ["result", "data", "payload", "response", "params"], Zy = [
  "txRaw",
  "txHex",
  "rawTx",
  "rawTransaction",
  "transaction",
  "signedTransaction",
  "hex",
  "serializedTx"
], bd = (e) => typeof e == "string" && e.toLowerCase().includes("xverse"), da = () => {
  if (!(typeof window > "u")) {
    try {
      const e = window.top;
      if (e && e !== window.self && e.location.origin === window.location.origin)
        return e;
    } catch {
    }
    return window;
  }
}, ps = (e, t) => {
  if (!(!e || !t))
    return t.split(".").reduce((n, r) => n == null ? void 0 : n[r], e);
}, PL = (e, t) => e.id === t.id || !!(e.name && t.name && e.name.toLowerCase() === t.name.toLowerCase()), QS = (e) => {
  if (!e)
    return [];
  const t = e, n = [
    ...t.btc_providers ?? [],
    ...t.webbtc_providers ?? [],
    ...t.webbtc_stx_providers ?? []
  ];
  return n.filter(
    (r, s) => !!(r != null && r.id) && n.findIndex((o) => PL(o, r)) === s
  );
}, e2 = (e) => e ? QS(da()).some(
  (t) => {
    var n;
    return t.id === e && (bd(t.id) || ((n = t.name) == null ? void 0 : n.toLowerCase().includes("xverse")));
  }
) : !1, t2 = () => {
  if (typeof window > "u")
    return;
  const e = da(), t = QS(e).filter(
    (n) => {
      var r;
      return bd(n.id) || ((r = n.name) == null ? void 0 : r.toLowerCase().includes("xverse"));
    }
  );
  for (const n of t) {
    const r = ps(e, n.id);
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
  for (const n of _L) {
    const r = ps(e, n) ?? (e === window ? void 0 : ps(window, n));
    if (typeof (r == null ? void 0 : r.request) == "function")
      return r;
  }
}, HL = (e) => {
  if (typeof window > "u" || !e)
    return;
  const t = da(), n = ps(t, e) ?? (t === window ? void 0 : ps(window, e)) ?? od(e);
  if (n)
    return n;
  if (bd(e) || e2(e))
    return t2();
}, ii = (e, t) => {
  try {
    e == null || e(t);
  } catch {
  }
}, OL = ["blockstack-session", "blockstack"], UL = () => {
  if (!(typeof window > "u" || !window.localStorage))
    for (const e of OL) {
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
UL();
const Sd = (e) => e.startsWith("0x") || e.startsWith("0X") ? e.slice(2) : e, Yr = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t.length > 0 ? t : null;
}, DL = (e) => {
  const t = Yr(e);
  if (!t)
    return null;
  const n = Sd(t);
  return !/^[0-9a-f]+$/i.test(n) || n.length !== 64 ? null : t.startsWith("0x") || t.startsWith("0X") ? t : `0x${n}`;
}, FL = (e) => {
  const t = Yr(e);
  if (!t)
    return null;
  const n = Sd(t);
  return n.length < 128 || n.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(n) ? null : n;
}, Pu = (e, t = "mainnet") => {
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
      return Pu(n.network, t);
    const r = typeof n.coreApiUrl == "string" && n.coreApiUrl || typeof n.url == "string" && n.url || "";
    if (r)
      return Pu(r, t);
  }
  return t;
}, Co = (e) => {
  if (typeof e > "u" || e === null)
    return;
  if (typeof e == "bigint")
    return e.toString(10);
  if (typeof e == "number")
    return Number.isFinite(e) ? String(e) : void 0;
  const t = String(e).trim();
  return t.length > 0 ? t : void 0;
}, jL = (e) => typeof e == "string" ? Sd(e) : ZS(Cn(e)), RL = (e) => typeof e == "string" ? Sd(e) : ZS(FS(e)), zL = (e) => e === yi.Allow ? "allow" : "deny", qc = (e, t = 0) => {
  if (t > 8)
    return null;
  if (typeof e == "string") {
    const s = e.trim();
    return ui(s) ? s : null;
  }
  if (!e)
    return null;
  if (Array.isArray(e)) {
    for (const s of e) {
      const o = qc(s, t + 1);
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
    const o = qc(n[s], t + 1);
    if (o)
      return o;
  }
  return typeof n.mainnet == "string" && ui(n.mainnet) ? n.mainnet.trim() : typeof n.testnet == "string" && ui(n.testnet) ? n.testnet.trim() : null;
}, _h = (e) => {
  const t = e && typeof e == "object" && "code" in e ? e.code : void 0, r = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || r.includes("method not found") || r.includes("not supported") || r.includes("unsupported") || r.includes("not available") || r.includes("not implemented") || r.includes("request function is not implemented");
}, n0 = (e) => {
  if (e && typeof e == "object") {
    const r = "code" in e ? e.code : void 0;
    if (typeof r == "number" && BL.has(r))
      return !0;
  }
  const n = (e instanceof Error ? e.message : String(e ?? "")).trim().toLowerCase();
  return /\buser (?:cancelled|canceled|rejected|denied|closed)\b/.test(n) || /\b(?:cancelled|canceled|rejected|denied) by (?:the )?user\b/.test(n) || /\b(?:wallet )?request (?:cancelled|canceled|rejected|denied)\b/.test(n) || n === "cancelled" || n === "canceled";
}, na = (e) => {
  if (e instanceof Error)
    return e;
  const t = e && typeof e == "object" ? e : {}, n = t.error && typeof t.error == "object" ? t.error : null, r = Yr(n == null ? void 0 : n.message) ?? Yr(t.message) ?? Yr(t.error) ?? Yr(e) ?? "Wallet provider request failed.", s = new Error(r);
  return s.code = (n == null ? void 0 : n.code) ?? t.code, s.data = (n == null ? void 0 : n.data) ?? t.data, s;
}, sc = (e) => {
  if (e && typeof e == "object") {
    const t = e;
    if (t.error)
      throw na(t);
    if (t.status === "error")
      throw na(t.result ?? t);
  }
  return e;
}, Mh = async (e, t, n) => {
  if (typeof e.request != "function")
    throw new Error(`Wallet provider does not support request("${t}").`);
  try {
    const r = await e.request(t, n);
    return sc(r);
  } catch (r) {
    throw na(r);
  }
}, r0 = () => t2(), o0 = () => {
  if (typeof window > "u")
    return;
  const e = da();
  for (const t of ["XverseProviders.StacksProvider", "xverseProviders.StacksProvider"]) {
    const n = ps(e, t) ?? (e === window ? void 0 : ps(window, t));
    if (n)
      return n;
  }
}, Qy = () => {
  if (typeof window > "u")
    return;
  const e = o0();
  if (typeof (e == null ? void 0 : e.transactionRequest) == "function")
    return e;
  const t = da();
  for (const n of ["StacksProvider", "BlockstackProvider"]) {
    const r = ps(t, n) ?? (t === window ? void 0 : ps(window, n));
    if (typeof (r == null ? void 0 : r.transactionRequest) == "function")
      return r;
  }
}, ja = (e) => {
  var r, s;
  const t = ys();
  if (bd(t) || e2(t))
    return !0;
  if (typeof window > "u")
    return !1;
  const n = da() ?? window;
  return e === ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) || e === ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) || e === r0();
}, nf = (e) => {
  const t = FL(e);
  if (!t)
    return null;
  try {
    const n = ei(t).txid();
    return n.startsWith("0x") ? n : `0x${n}`;
  } catch {
    return null;
  }
}, Hu = (e, t = 0) => {
  if (t > 6 || typeof e > "u" || e === null)
    return null;
  const n = nf(e), r = DL(e) ?? n;
  if (r)
    return {
      txId: r,
      txid: r,
      txRaw: n ? Yr(e) ?? void 0 : void 0
    };
  if (Array.isArray(e)) {
    for (const c of e) {
      const u = Hu(c, t + 1);
      if (u)
        return u;
    }
    return null;
  }
  if (typeof e != "object")
    return null;
  const s = e;
  let o = null;
  for (const c of Zy)
    if (nf(s[c])) {
      o = Yr(s[c]);
      break;
    }
  const i = Yr(s.txId) || Yr(s.txid) || Yr(s.transactionId);
  if (i)
    return {
      ...s,
      txId: i,
      txid: i,
      txRaw: o ?? Yr(s.txRaw) ?? void 0
    };
  for (const c of Zy) {
    const u = nf(s[c]);
    if (u)
      return {
        ...s,
        txId: u,
        txid: u,
        txRaw: Yr(s[c]) ?? void 0
      };
  }
  for (const c of ML) {
    const u = s[c], d = Hu(u, t + 1);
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
}, Hc = (e) => {
  const t = Hu(e);
  if (t)
    return t;
  throw new Error("Wallet response did not include a transaction id.");
}, VL = (e) => {
  const t = Hu(e);
  return t || (e && typeof e == "object" ? e : { result: e });
}, XL = (e) => ({
  ...e,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored === !0
}), GL = (e) => ({
  ...e,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored === !0
}), n2 = (e) => {
  const t = e.postConditions && e.postConditions.length > 0 ? e.postConditions.map((n) => RL(n)) : void 0;
  return {
    contract: `${e.contractAddress}.${e.contractName}`,
    functionName: e.functionName,
    functionArgs: e.functionArgs.map((n) => jL(n)),
    network: Pu(e.network),
    address: e.stxAddress,
    fee: Co(e.fee),
    nonce: Co(e.nonce),
    sponsored: e.sponsored ?? !1,
    postConditionMode: zL(e.postConditionMode),
    postConditions: t
  };
}, YL = (e) => {
  const t = n2(e);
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
}, em = (e) => ({
  recipient: e.recipient,
  amount: Co(e.amount) ?? "0",
  memo: e.memo,
  network: Pu(e.network),
  address: e.stxAddress,
  fee: Co(e.fee),
  nonce: Co(e.nonce),
  sponsored: e.sponsored ?? !1
}), r2 = "WALLET_ADDRESS_MISMATCH";
let tm = 9e4;
const qL = 45e3;
let Oc = null;
const Ph = (e) => {
  e && (Oc = { address: e, at: Date.now() });
}, KL = () => {
  Oc = null;
}, WL = () => Oc && Date.now() - Oc.at <= qL ? Oc.address : null, JL = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t.includes("network mismatch") || t.includes("mismatch") && t.includes("network");
}, ZL = async (e) => {
  KL();
  try {
    await e.request("wallet_disconnect");
  } catch {
  }
  const t = sc(await e.request("wallet_connect")), n = qc(t);
  return Ph(n), n;
}, o2 = async (e, t, n, r) => {
  try {
    return sc(await e.request(t, n));
  } catch (s) {
    const o = na(s);
    if (!JL(o))
      throw o;
    console.info("[wallet:xverse-preflight]", {
      stage: "NETWORK_MISMATCH_RECOVERY",
      method: t,
      message: o.message
    });
    let i = null;
    try {
      i = await ZL(e);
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
        { code: i ? r2 : void 0 }
      );
    console.info("[wallet:xverse-preflight]", { stage: "RECOVERY_RETRY", method: t, address: i });
    try {
      return sc(await e.request(t, n));
    } catch (c) {
      throw na(c);
    }
  }
};
let nm = 3e4;
const QL = (e, t) => {
  let n;
  const r = new Promise((s, o) => {
    n = setTimeout(() => {
      o(
        Object.assign(
          new Error(`Xverse did not answer ${t} within ${nm / 1e3}s.`),
          { code: "XVERSE_ACCOUNT_READ_TIMEOUT" }
        )
      );
    }, nm);
  });
  return Promise.race([e, r]).finally(() => {
    n && clearTimeout(n);
  });
}, s2 = async (e, t, n) => {
  const r = (u, d) => {
    if (t && u !== t)
      throw Object.assign(
        new Error(
          `Xverse active account ${u} (via ${d}) does not match the connected address ${t}. Disconnect and reconnect the wallet, or switch back to the connected account.`
        ),
        { code: r2 }
      );
    return u;
  }, s = WL();
  if (s)
    return ii(n, "account-cached"), console.info("[wallet:xverse-preflight]", { stage: "CACHED_SESSION", address: s }), r(s, "cached-session");
  let o = null;
  ii(n, "account-read");
  try {
    const u = sc(
      await QL(e.request("wallet_getAccount"), "wallet_getAccount")
    );
    o = qc(u), console.info("[wallet:xverse-preflight]", {
      stage: o ? "READ_OK" : "READ_EMPTY",
      method: "wallet_getAccount",
      address: o
    });
  } catch (u) {
    if (n0(u))
      throw na(u);
    ii(n, "account-read-failed"), console.info("[wallet:xverse-preflight]", {
      stage: "READ_FAILED",
      method: "wallet_getAccount",
      message: u instanceof Error ? u.message : String(u)
    });
  }
  if (o)
    return Ph(o), r(o, "wallet_getAccount");
  let i;
  ii(n, "account-reconnect");
  try {
    i = sc(await e.request("wallet_connect"));
  } catch (u) {
    throw console.info("[wallet:xverse-preflight]", {
      stage: "WALLET_CONNECT_FAILED",
      message: u instanceof Error ? u.message : String(u)
    }), na(u);
  }
  const c = qc(i);
  if (console.info("[wallet:xverse-preflight]", { stage: "WALLET_CONNECT_OK", address: c }), !c)
    throw Object.assign(new Error("Xverse did not return a Stacks account from wallet_connect."), {
      code: "WALLET_ACCOUNT_UNAVAILABLE"
    });
  return Ph(c), r(c, "wallet_connect");
}, eC = async (e, t) => {
  if (!ja(e)) {
    ii(t.onProgress, "signing-request");
    const u = await Mh(
      e,
      "stx_callContract",
      n2(t)
    );
    return Hc(u);
  }
  const n = r0();
  if (!n)
    throw Object.assign(new Error("Xverse modern request provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  let r = "account-preflight", s;
  const o = async () => {
    var h;
    s = await s2(n, t.stxAddress, t.onProgress), r = "stx_callContract", ii(t.onProgress, "signing-request");
    const u = YL(t);
    console.info("[wallet:contract-call]", {
      stage: "XVERSE_SIGNING_REQUEST",
      providerId: ys(),
      contract: u.contract,
      functionName: u.functionName,
      functionArgCount: u.functionArgs.length,
      postConditionMode: u.postConditionMode,
      postConditionCount: ((h = u.postConditions) == null ? void 0 : h.length) ?? 0,
      expectedAddress: t.stxAddress,
      activeAddress: s
    });
    const d = await o2(
      n,
      "stx_callContract",
      u,
      t.stxAddress ?? s
    );
    return Hc(d);
  };
  let i;
  const c = new Promise((u, d) => {
    i = setTimeout(() => {
      d(
        Object.assign(
          new Error(
            `Xverse did not answer the ${r} request within ${Math.round(
              tm / 1e3
            )}s (provider=${ys() ?? "unknown"}, expected=${t.stxAddress ?? "none"}, active=${s ?? "unknown"}, call=${t.contractAddress}.${t.contractName}::${t.functionName}). If Xverse showed an error toast, note its exact text; if you approved a transaction, it may still broadcast.`
          ),
          { code: "XVERSE_SIGNING_TIMEOUT", stage: r }
        )
      );
    }, tm);
  });
  try {
    return await Promise.race([o(), c]);
  } finally {
    i && clearTimeout(i);
  }
}, tC = async (e, t) => {
  if (!ja(e)) {
    const o = await Mh(
      e,
      "stx_transferStx",
      em(t)
    );
    return Hc(o);
  }
  const n = o0();
  if (typeof (n == null ? void 0 : n.request) == "function") {
    const o = await Mh(
      n,
      "stx_transferStx",
      em(t)
    );
    return Hc(o);
  }
  const r = r0();
  if (!r)
    throw Object.assign(new Error("Xverse payment provider is not available."), {
      code: "XVERSE_RPC_UNAVAILABLE"
    });
  await s2(r, t.stxAddress);
  const s = await o2(
    r,
    "stx_transferStx",
    {
      recipient: t.recipient,
      amount: Co(t.amount) ?? "0",
      ...t.memo ? { memo: t.memo } : {},
      ...t.fee !== void 0 ? { fee: Co(t.fee) } : {}
    },
    t.stxAddress
  );
  return Hc(s);
}, nC = () => ys(), s0 = () => {
  var r, s;
  if (typeof window > "u")
    return;
  const e = ys(), t = e ? HL(e) : void 0;
  if (t)
    return t;
  const n = da() ?? window;
  return n.LeatherProvider ?? ((r = n.XverseProviders) == null ? void 0 : r.StacksProvider) ?? ((s = n.xverseProviders) == null ? void 0 : s.StacksProvider) ?? n.StacksProvider ?? n.BlockstackProvider;
}, rC = (e, t) => {
  const n = s0(), r = XL(e);
  return ii(e.onProgress, "provider-selected"), !n || typeof n.request != "function" ? (ii(e.onProgress, "legacy-request"), Ty(r, t)) : void eC(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (_h(s) && !ja(n)) {
      Ty(r, n);
      return;
    }
    if (console.error("[wallet] contract call request failed", s), n0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, rm = (e, t) => {
  const n = s0(), r = GL({
    ...e,
    onFinish: (s) => {
      var o;
      (o = e.onFinish) == null || o.call(e, VL(s));
    }
  });
  if (!n || typeof n.request != "function")
    return Pl(r, t);
  if (ja(n) && !o0()) {
    const s = Qy();
    if (s)
      return console.info("[wallet:stx-transfer]", {
        stage: "PROVIDER_ROUTE",
        providerId: ys(),
        route: "legacy-transaction-request"
      }), Pl(r, s);
  }
  return void tC(n, e).then((s) => {
    var o;
    (o = e.onFinish) == null || o.call(e, s);
  }).catch((s) => {
    var o, i;
    if (_h(s) && ja(n)) {
      const c = Qy();
      if (c) {
        console.info("[wallet:stx-transfer]", {
          stage: "PROVIDER_ROUTE_RECOVERY",
          providerId: ys(),
          route: "legacy-transaction-request"
        }), Pl(r, c);
        return;
      }
    }
    if (_h(s) && !ja(n)) {
      Pl(r, n);
      return;
    }
    if (console.error("[wallet] STX transfer request failed", s), n0(s)) {
      (o = e.onCancel) == null || o.call(e);
      return;
    }
    if (e.onError) {
      e.onError(s);
      return;
    }
    (i = e.onCancel) == null || i.call(e);
  });
}, oC = () => ({ name: "Xtrata", icon: `${typeof location < "u" && location.origin && location.origin !== "null" ? location.origin : "https://xtrata.xyz"}/favicons/xtrata-apple-touch-icon.png` }), om = (e) => XS(e).replace(/^0x/, ""), sm = "This wallet cannot sign messages. Try Xverse or Leather.", im = (e) => typeof (e == null ? void 0 : e.request) == "function", am = (e) => typeof (e == null ? void 0 : e.structuredDataSignatureRequest) == "function", sC = (e) => {
  const t = e && typeof e == "object" ? e.code : void 0, n = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return t === -32601 || n.includes("method not found") || n.includes("not supported") || n.includes("unsupported") || n.includes("not implemented") || n.includes("not available");
}, iC = (e) => {
  const t = (e instanceof Error ? e.message : String(e ?? "")).toLowerCase();
  return /legacy (method|api|bridge)/.test(t) || t.includes("no longer supported") || t.includes("request() rpc") || t.includes("upgrade to the");
};
async function aC(e, t) {
  const n = await e.request("stx_signStructuredMessage", {
    message: om(t.message),
    domain: om(t.domain)
  });
  if (n != null && n.error)
    throw Object.assign(new Error(n.error.message || "The wallet rejected the signing request."), {
      code: n.error.code
    });
  const r = (n == null ? void 0 : n.result) ?? n;
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function cC(e, t) {
  const n = await V8({
    domain: t.domain,
    message: t.message,
    network: fd(t.network),
    stxAddress: t.stxAddress,
    appDetails: t.appDetails ?? oC()
  }), r = await e.structuredDataSignatureRequest(n);
  if (!(r != null && r.signature)) throw new Error("The wallet did not return a signature. Nothing changed.");
  return String(r.signature);
}
async function Dl(e) {
  var s, o;
  const t = nC() || "", n = /xverse/i.test(t);
  let r = s0();
  if (n && !am(r)) {
    const i = window;
    r = ((s = i.XverseProviders) == null ? void 0 : s.StacksProvider) ?? ((o = i.xverseProviders) == null ? void 0 : o.StacksProvider);
  }
  if (am(r))
    try {
      return await cC(r, e);
    } catch (i) {
      if (n || !im(r) || !iC(i)) throw i;
    }
  if (!n && im(r))
    try {
      return await aC(r, e);
    } catch (i) {
      throw sC(i) ? new Error(sm) : i;
    }
  throw new Error(sm);
}
const lC = "xtrata.xyz/radio/listening-wallet", uC = "Link a temporary listening wallet for pay-per-play; no spending permission", jn = (e) => typeof e == "string" && /^SP[0-9A-HJKMNP-TV-Z]{20,41}$/.test(e) && ui(e), dC = (e) => ({
  domain: hr({ name: Gt(lC), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({
    purpose: Gt(uC),
    main: Gt(e.main),
    listening: Gt(e.listening),
    issued: Fn(e.issued)
  })
}), cm = 1000000n, fs = 1000000n, Ou = 50n, Tn = 3000n, fo = 300n, vc = 3000n, fC = 50000n, hC = 300n, pC = 200n, xd = 15000n, Gn = (e) => e + Ou;
function io(e) {
  const t = e < 0n ? "-" : "", n = e < 0n ? -e : e;
  return `${t}${n / cm}.${(n % cm).toString().padStart(6, "0")}`;
}
function rf(e, t = fo) {
  return e <= Tn ? 0 : Number((e - Tn) / Gn(t));
}
function of(e, t = 0n) {
  const n = fs - e - t;
  return n > 0n ? n : 0n;
}
function gC(e, t = fo) {
  return e > fs ? "over" : e < Tn + Gn(t) ? "empty" : e < fC ? "low" : "ok";
}
const i2 = 10000n, i0 = 1000000n, Uu = 3000n, yC = (e, t) => `${e}#gift=${t}`, mC = 100, kc = (e, t = fo) => e <= Tn ? 0 : Number((e - Tn) / Gn(t)), lm = (e) => typeof e == "string" && /^[A-Za-z0-9_-]{22}$/.test(e), a0 = "xtrata.xyz/radio/gifts", um = 40, wC = "Create an Xtrata radio gift player", uu = (e) => typeof e == "string" && /^[0-9a-f]{16}$/.test(e), bC = /^[^\u0000-\u001f\u007f<>]+$/u;
function dm(e, t, n) {
  return typeof e != "string" ? !1 : e.length ? e.length <= t && e === e.trim() && bC.test(e) : !n;
}
function a2(e) {
  if (!e || typeof e != "object") throw new Error("A player needs a definition.");
  if (!dm(e.title, 60, !0)) throw new Error("Title: 1 to 60 plain characters.");
  if (!dm(e.subtitle ?? "", 80, !1)) throw new Error("Subtitle: up to 80 plain characters.");
  if (!Array.isArray(e.tracks) || e.tracks.length < 1 || e.tracks.length > um) throw new Error(`A player holds 1 to ${um} songs.`);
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
const c2 = (e) => {
  const t = [...new Set(e.explicit ?? [])].sort((n, r) => n - r);
  return uo.bytesToHex(ed(new TextEncoder().encode(JSON.stringify({ title: e.title, subtitle: e.subtitle ?? "", tracks: e.tracks, cover: e.cover ?? null, ...t.length ? { explicit: t } : {} }))));
}, SC = (e) => ({
  domain: hr({ name: Gt(a0), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({
    purpose: Gt(wC),
    admin: Gt(e.admin),
    player: Gt(e.hash),
    issued: Fn(e.issued)
  })
}), Ur = (e) => e.tracks.filter((t) => !t.hidden), xC = (e) => e.tracks.find((t) => t.hidden) ?? null, sf = [300, 500, 1e3], l2 = "xtrata.xyz/music/release", vC = "Release music on Xtrata Music; no spending permission", kC = (e) => ({
  domain: hr({ name: Gt(l2), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({ purpose: Gt(vC), artist: Gt(e.artist), release: Gt(e.hash), issued: Fn(e.issued) })
}), AC = "Set the price of my release on Xtrata Music; no spending permission", u2 = 100000n, d2 = 1000000000n, EC = (e) => e === 0n || e >= u2 && e <= d2, $C = (e) => ({
  domain: hr({ name: Gt(l2), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({ purpose: Gt(AC), artist: Gt(e.artist), release: Gt(e.release), price: Fn(BigInt(e.price)), issued: Fn(e.issued) })
}), du = (e, t) => [
  ...e.legs.map((n) => ({ to: n.to, ustx: BigInt(n.amount), memo: t })),
  ...e.playsTo && e.plays && e.plays !== "0" && e.playsMemo ? [{ to: e.playsTo, ustx: BigInt(e.plays), memo: e.playsMemo }] : []
];
function IC(e, t) {
  return [Kp(du(e, t).map((n) => hr({ to: qp(n.to), ustx: Fn(n.ustx), memo: md(new TextEncoder().encode(n.memo)) })))];
}
function LC(e) {
  const t = (n, r, s) => hr({ to: qp(n), ustx: Fn(BigInt(r)), memo: md(new TextEncoder().encode(s)) });
  return [Kp([t(e.artist, e.artistAmount, e.memo), t(e.playsTo, e.plays, e.playsMemo)])];
}
const Vr = (e) => {
  const t = BigInt(e), n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return r ? `${n}.${r}` : `${n}`;
}, CC = (e) => {
  const t = /^\s*(\d{1,6})(?:\.(\d{1,6}))?\s*$/.exec(e);
  return t ? BigInt(t[1]) * 1000000n + BigInt((t[2] ?? "").padEnd(6, "0") || "0") : null;
}, TC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X", NC = "b81f1a0e1de406102e739f78d200041a270f498edab1bb3320aec54f33cbbbe1", BC = ["xtrata-v1-1-1", "xtrata-v2-1-0", "xtrata-v3-2-3"];
function _C(e) {
  var n, r, s, o;
  const t = (e == null ? void 0 : e.success) === !0 ? (n = e.value) == null ? void 0 : n.value : null;
  return !t || ((r = t.version) == null ? void 0 : r.value) !== "1" || ((s = t["holder-payment"]) == null ? void 0 : s.value) !== "50" || ((o = t["receipt-bytes"]) == null ? void 0 : o.value) !== "16" || BC.some((i, c) => {
    var u;
    return ((u = t["core-" + (c + 1)]) == null ? void 0 : u.value) !== TC + "." + i;
  }) ? ["Deployed paid-play configuration does not match the release."] : [];
}
const f2 = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-plays-v1-0", af = 3, MC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-radio-likes-v1-0", PC = "SP3JNSEXAZP4BDSHV0DN3M8R3P0MY0EEBQQZX743X.xtrata-music-awards-v1-0", fm = 1, hm = (e) => 3000n + 1000n * BigInt(e), [Hh, h2] = f2.split("."), oo = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
function Oh(e) {
  if (!/^(?:[a-f0-9]{2})+$/i.test(e)) throw Error("Invalid encoded data.");
  return Uint8Array.from(e.match(/../g), (t) => parseInt(t, 16));
}
async function HC(e) {
  return oo(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(e))));
}
async function di(e, t = {}) {
  const n = await fetch("/hiro/mainnet" + e, { ...t, cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (!n.ok) throw Error(`Blockchain service HTTP ${n.status}; no automatic retry payment was made.`);
  return n.json();
}
async function p2(e, t = []) {
  const n = await di(`/v2/contracts/call-read/${Hh}/${h2}/${e}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sender: Hh, arguments: t.map((r) => "0x" + oo(Cn(r))) }) });
  if (!n.okay || !n.result) throw Error("Contract read unavailable.");
  return Er(lo(n.result));
}
async function OC() {
  const e = await di(`/v2/contracts/source/${Hh}/${h2}?proof=0`);
  if (typeof e.source != "string" || await HC(e.source) !== NC) throw Error("Deployed source does not match the tested helper.");
  if (_C(await p2("get-config")).length) throw Error("Paid-play contract configuration mismatch.");
}
function g2(e) {
  return e.startsWith("SP") && ui(e) && !e.includes(".");
}
async function UC(e) {
  var r;
  if (!g2(e)) throw Error("Invalid mainnet wallet address.");
  const t = await di(`/v2/accounts/${e}?proof=0`);
  if (!/^0x[0-9a-f]+$/i.test(t.balance) || !Number.isSafeInteger(t.nonce) || t.nonce < 0) throw Error("Malformed account data.");
  const n = await di(`/extended/v1/address/${e}/nonces`);
  if (!Number.isSafeInteger(n.possible_next_nonce) || n.possible_next_nonce !== t.nonce || (r = n.detected_missing_nonces) != null && r.length || n.last_mempool_tx_nonce !== null && n.last_mempool_tx_nonce !== void 0 && n.last_mempool_tx_nonce >= t.nonce) throw Error("This wallet has an unresolved transaction or nonce gap. Reconcile first.");
  return { balance: BigInt(t.balance), nonce: BigInt(t.nonce) };
}
async function DC(e) {
  const t = await di(`/v2/accounts/${e}?proof=0`);
  return BigInt(t.balance);
}
async function FC(e, t) {
  var s, o;
  const n = await p2("get-owner", [Pc(e), Pc(t)]), r = (n == null ? void 0 : n.success) === !0 ? (o = (s = n.value) == null ? void 0 : s.value) == null ? void 0 : o.value : null;
  if (typeof r != "string" || !g2(r)) throw Error("Master missing or held by an unsupported escrow contract.");
  return r;
}
async function jC(e, t) {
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
async function RC(e) {
  if (!/^(0x)?[0-9a-f]{64}$/i.test(e)) throw Error("Invalid transaction ID.");
  const t = await fetch(`/hiro/mainnet/extended/v1/tx/${e}?unanchored=false`, { cache: "no-store", signal: AbortSignal.timeout(15e3) });
  if (t.status === 404) return null;
  if (!t.ok) throw Error("Transaction lookup unavailable.");
  return t.json();
}
function zC(e) {
  if (!e.raw || e.raw.length > 16384 || !e.txid) throw Error("Missing or oversized signed transaction.");
  const t = ei(Oh(e.raw)), n = t.auth, r = t.payload, s = n.spendingCondition;
  if (t.version !== 0 || t.chainId !== 1 || n.authType !== 4 || s.hashMode !== 0 || si(Oa(oi.MainnetSingleSig, s.signer)) !== e.address || s.fee !== BigInt(e.fee) || s.nonce !== BigInt(e.nonce) || t.txid() !== e.txid.replace(/^0x/, "")) throw Error("Saved transaction does not match its approved terms.");
  if (t.verifyOrigin(), e.kind === "play") {
    const o = t.postConditions.values[0];
    if (r.payloadType !== 2 || si(r.contractAddress) + "." + r.contractName.content !== f2 || r.functionName.content !== "play" || r.functionArgs.length !== 3 || oo(Cn(r.functionArgs[0])) !== oo(Cn(Pc(e.core))) || oo(Cn(r.functionArgs[1])) !== oo(Cn(Pc(e.song))) || oo(Cn(r.functionArgs[2])) !== oo(Cn(LL(Oh(e.id)))) || e.amount !== "50" || t.postConditionMode !== yi.Deny || t.postConditions.values.length !== 1 || o.conditionType !== 0 || o.amount !== 50n || o.conditionCode !== tc.Equal || o.principal.prefix !== 2 || si(o.principal.address) !== e.address) throw Error("Saved play protection or master does not match.");
  } else if (e.kind === "like") {
    if (r.payloadType !== 2 || si(r.contractAddress) + "." + r.contractName.content !== MC || r.functionName.content !== "set-liked" || r.functionArgs.length !== 2 || oo(Cn(r.functionArgs[0])) !== oo(Cn(Pc(e.song))) || typeof e.liked != "boolean" || oo(Cn(r.functionArgs[1])) !== oo(Cn(IL(e.liked))) || e.amount !== "0" || t.postConditionMode !== yi.Deny || t.postConditions.values.length !== 0) throw Error("Saved like does not match.");
  } else if (r.payloadType !== 0 || Er(r.recipient).value !== e.recipient || r.amount !== BigInt(e.amount)) throw Error("Saved withdrawal does not match.");
}
const y2 = 100000n, VC = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function XC(e, t) {
  const n = e.filter((s) => !s || typeof s.sender != "string" || s.sender === t || !jn(s.sender) || !/^\d+$/.test(s.amount) ? !1 : BigInt(s.amount) >= y2).sort(VC);
  if (!n.length) return { ok: !0, funder: null, distinct: 0 };
  const r = n[0];
  return { ok: !0, funder: r.sender, txId: r.txId, amount: r.amount, distinct: new Set(n.map((s) => s.sender)).size };
}
const Fl = 50;
function Du(e) {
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
async function GC(e, t, n = 4) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = (i) => `/extended/v1/address/${e}/stx_inbound?limit=${Fl}&offset=${i}`, s = Du(await t(r(0)));
    if (!s || s.total > 0 && !s.transfers.length) return { ok: !1 };
    if (s.total === 0) return { ok: !0, funder: null, distinct: 0 };
    let o = Math.max(0, s.total - Fl);
    for (let i = 0; i < n; i++) {
      const c = o === 0 && s.total <= Fl ? s : Du(await t(r(o)));
      if (!c || !c.transfers.length) return { ok: !1 };
      const u = XC(c.transfers, e);
      if (u.ok && u.funder) return o > 0 ? { ...u, distinct: Math.max(u.distinct, 2) } : u;
      if (o === 0) return u;
      o = Math.max(0, o - Fl);
    }
    return { ok: !1 };
  } catch {
    return { ok: !1 };
  }
}
const as = 50, YC = 6, qC = 20, pm = (e, t) => e.blockHeight - t.blockHeight || e.txIndex - t.txIndex;
function gm(e, t) {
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
async function KC(e, t, n) {
  if (!jn(e)) return { ok: !1 };
  try {
    const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), o = (u) => {
      s.add(`${u.txId}:${u.txIndex}:${u.transferType ?? ""}`), r.set(`${u.txId}:${u.txIndex}:${u.sender}:${u.amount}`, u);
    }, i = Du(await t(`/extended/v1/address/${e}/stx_inbound?limit=${as}&offset=0`));
    if (!i || i.total > YC * as) return { ok: !1 };
    i.transfers.forEach(o);
    for (let u = as; u < i.total; u += as) {
      const d = Du(await t(`/extended/v1/address/${e}/stx_inbound?limit=${as}&offset=${u}`));
      if (!d || !d.transfers.length) return { ok: !1 };
      d.transfers.forEach(o);
    }
    if (s.size !== i.total) return { ok: !1 };
    const c = /* @__PURE__ */ new Map();
    if (n) {
      const u = (l) => `/extended/v1/address/${e}/transactions?limit=${as}&offset=${l}`, d = gm(await t(u(0)), e);
      if (!d || d.total > qC * as) return { ok: !1 };
      const h = new Set(d.rows);
      for (const l of d.sent) c.set(l.txId, l);
      for (let l = as; l < d.total; l += as) {
        const g = gm(await t(u(l)), e);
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
function WC(e) {
  const { self: t, balance: n, gift: r } = e;
  if (typeof n != "bigint" || n < 0n) return { ok: !1, reason: "balance" };
  const s = [...e.inbound].filter((l) => l && typeof l.sender == "string" && l.sender !== t && /^\d+$/.test(l.amount) && BigInt(l.amount) > 0n).sort(pm).map((l, g) => {
    const b = BigInt(l.amount);
    return r && l.sender === r.sender ? { sender: l.sender, left: b, kind: "gift", to: r.payer, at: g } : jn(l.sender) && b >= y2 ? { sender: l.sender, left: b, kind: "deposit", to: l.sender, at: g } : { sender: l.sender, left: b, kind: "dust", to: null, at: g };
  }), o = s.reduce((l, g) => l + g.left, 0n), i = [...e.outgoing].filter((l) => l && l.recipient !== t && jn(l.recipient) && l.amount > 0n).sort(pm), c = i.reduce((l, g) => l + g.amount, 0n), u = o - n - c;
  if (u < 0n) return { ok: !1, reason: "balance is higher than the deposits and returns account for" };
  const d = (l, g) => {
    let b = g;
    for (const v of l) {
      if (b <= 0n) break;
      const x = v.left < b ? v.left : b;
      v.left -= x, b -= x;
    }
    return b;
  };
  for (const l of i) {
    const g = d(s.filter((b) => b.to === l.recipient || !!e.chosen && l.recipient === e.chosen && b.kind === "deposit"), l.amount);
    g > 0n && d(s, g);
  }
  if (d(s, u) > 0n) return { ok: !1, reason: "more has left the wallet than was deposited" };
  if (s.reduce((l, g) => l + g.left, 0n) !== n) return { ok: !1, reason: "the ledger does not add up to the balance" };
  const h = /* @__PURE__ */ new Map();
  for (const l of s) {
    if (l.left <= 0n) continue;
    const g = `${l.kind}:${l.to ?? ""}`, b = h.get(g);
    b ? (b.amount += l.left, b.newest = Math.max(b.newest, l.at)) : h.set(g, { to: l.to, kind: l.kind, amount: l.left, newest: l.at });
  }
  return {
    ok: !0,
    parts: [...h.values()].sort((l, g) => l.newest - g.newest),
    hasTopUp: s.some((l) => l.kind === "deposit")
  };
}
function JC(e, t) {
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
function ym(e) {
  const t = e.filter((n) => n.kind === "deposit" && n.to).sort((n, r) => r.newest - n.newest)[0];
  return (t == null ? void 0 : t.to) ?? null;
}
const Ea = 1500n, cf = 3000n, lf = 6000n, fu = [100, 250, 500], ZC = (e, t) => BigInt(e) * Gn(t), $a = ["prepared", "signed", "unknown", "pending"], QC = 30 * 6e4, Fu = 6e4, Ia = (e) => {
  const t = e;
  return (t == null ? void 0 : t.feeRejected) === !0 || /\(400\)/.test((t == null ? void 0 : t.message) ?? "");
}, eT = 3e3, ju = "Your album keeps playing. Likes need a little STX in your main listener wallet, which is empty right now: top it up and your likes carry on.", uf = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (e) => e.toString(16).padStart(2, "0")).join("");
function tT(e) {
  let t = null, n = -1 / 0, r, s = null, o = null, i, c = -1 / 0, u = null, d = null, h = !1, l = !1, g = !1, b = null, v = !1, x = "", L = "", j = 0, H, $ = null, V, O = [], D, ue = -1 / 0;
  const ne = /* @__PURE__ */ new Set();
  let ee = null, w = !1, E = 0, R = null, U = null, W = !1, Q = null, ge = !1, Le = null, Je = !1, N = !1, M = !1, ce = !1, _e = !1, Be = 0, Ze = null, Yt = Promise.resolve();
  const et = () => BigInt((t == null ? void 0 : t.limits.playFee) ?? fo.toString()), ve = (S) => !!o && !(o.features ?? []).includes(S), Ne = (S, B) => `xtrata.ppp.v1.${S}:${B}`, he = "xtrata.ppp.v1.as-main", de = () => {
    if (e.main()) return;
    const S = e.store.get(he);
    return S && jn(S) ? S : void 0;
  }, A = () => e.main() ?? de(), P = (S = o == null ? void 0 : o.address) => {
    if (!S) return [];
    try {
      const B = JSON.parse(e.store.get(Ne("entries", S)) || "[]");
      return Array.isArray(B) ? B : [];
    } catch {
      return [];
    }
  }, X = (S) => {
    const B = [S, ...P(S.address).filter((y) => !(y.txid === S.txid && y.kind === S.kind))].slice(0, 200);
    e.store.set(Ne("entries", S.address), JSON.stringify(B));
  }, ye = (S = o == null ? void 0 : o.address) => !!S && e.store.get(Ne("on", S)) !== "0", be = (S) => {
    o != null && o.address && e.store.set(Ne("on", o.address), S ? "1" : "0");
  }, Xe = () => P().filter((S) => $a.includes(S.status)), at = () => ft() ? [...Xe(), ...P(gt()).filter((S) => $a.includes(S.status))] : Xe(), Ye = () => $e(o == null ? void 0 : o.address), $e = (S) => {
    if (!S) return null;
    try {
      return JSON.parse(e.store.get(Ne("deposit", S)) || "null");
    } catch {
      return null;
    }
  }, qe = (S, B = o == null ? void 0 : o.address) => {
    B && e.store.set(Ne("deposit", B), JSON.stringify(S));
  };
  let Fe = null;
  const It = (S = Fu) => {
    const B = e.now();
    Fe = { since: Fe && B < Fe.until ? Fe.since : B, until: Math.max((Fe == null ? void 0 : Fe.until) ?? 0, B + S) };
  }, Mt = () => !!Fe && e.now() < Fe.until && (i === void 0 || i < Tn + Gn(et())), xt = () => !!Ye() || Mt(), gt = () => ve("rootLike") ? o == null ? void 0 : o.address : (o == null ? void 0 : o.root) ?? (o == null ? void 0 : o.address), ft = () => !!(o != null && o.address) && gt() !== o.address, rn = () => ft() ? u && u.for === gt() ? u.value : void 0 : i, rt = () => ve("likeFee") ? pC : hC, _ = (S) => S !== void 0 && S < Tn + rt(), oe = () => Xe().filter((S) => e.now() - S.created > QC && ne.has(S.txid)), Z = () => (t == null ? void 0 : t.passkeyOnly) === !0 && (!A() || r === A() && !t.allowed), k = () => Z() && !(o != null && o.linked), C = () => {
    const S = A();
    return !k() && !!S && !!(o != null && o.linked) && o.linked !== S;
  }, q = (S) => Ne("return-to", S), re = (S = o == null ? void 0 : o.address) => {
    if (!S) return;
    const B = e.store.get(q(S));
    return B && jn(B) && B !== S ? B : void 0;
  }, fe = (S = o == null ? void 0 : o.address) => ee && ee.for === S ? ee.res : null;
  function Ae() {
    if (!(o != null && o.address)) return;
    if (o.linked) return { to: o.linked, kind: "linked" };
    const S = re();
    if (S) return { to: S, kind: "chosen" };
    const B = fe();
    if (B != null && B.ok && B.funder) return { to: B.funder, kind: "funder" };
  }
  const le = (S) => Ne("gift", S);
  function ke() {
    const S = o == null ? void 0 : o.address;
    if (!S) return null;
    if ((Q == null ? void 0 : Q.for) === S) return Q.info;
    try {
      const B = JSON.parse(e.store.get(le(S)) || "null");
      return B && typeof B.returnTo == "string" && typeof B.treasury == "string" ? B : null;
    } catch {
      return null;
    }
  }
  const Pe = () => (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : ((o == null ? void 0 : o.slot) ?? 0) === 0 ? o == null ? void 0 : o.address : void 0;
  let pe = null, Ce = null, ot = !1;
  const yt = (S) => Ne("award-claim", S), I = (S) => Ne("award-send", S), Y = (S) => {
    try {
      const B = JSON.parse(e.store.get(I(S)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  }, se = (S) => Ne("sent", S), J = (S) => {
    try {
      const B = JSON.parse(e.store.get(se(S)) || "{}");
      return Object.fromEntries(Object.entries(B && typeof B == "object" ? B : {}).filter(([y, T]) => /^\d+$/.test(y) && T && typeof T.txid == "string" && typeof T.to == "string" && e.now() - Number(T.at) < 24 * 36e5));
    } catch {
      return {};
    }
  }, te = (S) => {
    try {
      const B = JSON.parse(e.store.get(yt(S)) || "null");
      return B && typeof B.txid == "string" && e.now() - B.at < 2 * 36e5 ? B : null;
    } catch {
      return null;
    }
  };
  async function Ee(S = !1) {
    var He;
    const B = Pe();
    if (!B || !e.awardStatus || ot) return;
    const y = (pe == null ? void 0 : pe.for) === B ? pe : null, T = y == null ? void 0 : y.view.state, z = T === "not-a-player" && ((He = ke()) == null ? void 0 : He.drop) === "players", G = y ? z ? 2e4 : T === "off" || T === "not-a-player" ? 30 * 6e4 : te(B) || Y(B) ? 2e4 : T === "claimed" ? 10 * 6e4 : 6e4 : 0;
    if (!(y && !S && e.now() - y.at < G)) {
      ot = !0;
      try {
        const me = await e.awardStatus(B);
        if (pe = { for: B, view: me, at: e.now() }, me.state === "claimed" && e.store.set(yt(B), ""), me.state === "claimed" && me.holds === !1 && e.store.set(I(B), ""), me.state === "ready" && e.awardName && (Ce == null ? void 0 : Ce.for) !== B)
          try {
            Ce = { for: B, name: await e.awardName(B), at: e.now() };
          } catch {
            Ce = { for: B, name: void 0, at: e.now() };
          }
      } catch {
        pe = { for: B, view: y && y.view.state !== "off" && y.view.state !== "not-a-player" ? { ...y.view, state: "unavailable" } : { state: "unavailable" }, at: e.now() };
      } finally {
        ot = !1;
      }
    }
  }
  function ae() {
    const S = Pe();
    if (!S || (pe == null ? void 0 : pe.for) !== S) return null;
    const B = pe.view;
    if (B.state === "off" || B.state === "not-a-player") return null;
    const y = B.state === "claimed" ? null : te(S), T = B.state === "claimed" && B.holds !== !1 ? Y(S) : null;
    return { ...B, ...(Ce == null ? void 0 : Ce.for) === S ? { name: Ce.name } : {}, ...y ? { claimTx: y.txid } : {}, ...T ? { sendTx: T.txid } : {} };
  }
  async function Se() {
    var z;
    const S = o == null ? void 0 : o.address;
    if (!S || !e.giftInfo || !((z = t == null ? void 0 : t.gifts) != null && z.enabled) || ge) return;
    const B = (Q == null ? void 0 : Q.for) === S ? Q : null, y = B ? B.ok ? B.info ? 30 * 6e4 : 10 * 6e4 : 6e4 : 0;
    if (B && e.now() - B.at < y) return;
    ge = !0;
    const T = ke();
    try {
      const G = await e.giftInfo(S);
      Q = { for: S, info: G, ok: !0, at: e.now() }, e.store.set(le(S), JSON.stringify(G));
    } catch {
      Q = { for: S, info: T, ok: !1, at: e.now() };
    } finally {
      ge = !1;
    }
  }
  const Ie = (S) => S.reduce((B, y) => $a.includes(y.status) ? B + BigInt(y.amount || "0") + BigInt(y.fee || "0") : B, 0n), ht = () => Ie(P());
  function tt() {
    if (i === void 0) return 0;
    if (mt()) {
      const B = rn() - Ie(P(gt())) - BigInt(wn.length) * Gn(et());
      return B > 0n ? rf(B, et()) : 0;
    }
    const S = i - ht() - BigInt(wn.length) * Gn(et());
    return S > 0n ? rf(S, et()) : 0;
  }
  function mt() {
    if (!ft() || ve("rootPlay") || i === void 0 || i >= Tn + Gn(et())) return !1;
    const S = rn();
    return S !== void 0 && S - Ie(P(gt())) >= Tn + Gn(et());
  }
  const Bt = "OUT OF PLAYS — ADD MORE TO KEEP LISTENING", Ct = "EMPTY — ADD STX TO PLAY";
  function dt() {
    if (!(t != null && t.here)) return null;
    const S = (B, y) => ({ reason: B, text: y });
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
        return xt() ? S("arriving", "YOUR PLAYS ARE ARRIVING") : S("out", ft() ? Bt : Ct);
      case "ready":
        return !ye() || !(o != null && o.session) || o.session.playsLeft < 1 || o.session.expires <= e.now() ? S("off", "SWITCH ON MUSIC SUPPORT TO LISTEN") : M ? tt() < 1 ? S("out", ft() ? Bt : Ct) : null : S("tab", "PLAYING IN ANOTHER TAB");
      default:
        return null;
    }
  }
  const qt = () => {
    var S;
    return !!(o != null && o.address) && ft() && !!((S = ke()) != null && S.player);
  };
  function Sn() {
    return qt() ? { locked: !0, known: !0 } : null;
  }
  const hn = 3 * 6e4, No = () => !!ke() && !!e.history && !(o != null && o.linked);
  async function Fr() {
    const S = o.address, B = ke(), { balance: y, nonce: T } = await e.chain.account(S), z = await e.history(S, !0);
    if (!z.ok) return null;
    const G = re(), He = WC({ self: S, balance: y, inbound: z.inbound, outgoing: z.outgoing, gift: { sender: B.treasury, payer: B.returnTo }, ...G ? { chosen: G } : {} });
    if (!He.ok) return null;
    const me = He.parts.filter((wt) => wt.kind === "deposit"), We = G && me.length ? [...He.parts.filter((wt) => wt.kind !== "deposit"), { to: G, kind: "deposit", amount: me.reduce((wt, bt) => wt + bt.amount, 0n), newest: Math.max(...me.map((wt) => wt.newest)) }].sort((wt, bt) => wt.newest - bt.newest) : He.parts, Qe = JC(We, vc);
    return { balance: y, nonce: T, parts: We, steps: Qe.steps, tooSmall: Qe.tooSmall.length };
  }
  const fa = () => Je ? { state: "unavailable" } : !Le || e.now() - Le.at > hn || i !== void 0 && i !== Le.balance ? { state: "none" } : Le.plan;
  function Br() {
    if (!(t != null && t.enabled)) return "off";
    if (!t.here) return "elsewhere";
    const S = A();
    if (!k()) {
      if (!S) return "connect";
      if (!t.allowed) return "not-invited";
    }
    return o ? o.state === "unsupported" ? "unsupported" : o.state === "none" ? "intro" : C() ? "wrong-wallet" : o.state === "known" ? "locked" : !k() && o.linked !== S ? "link" : i === void 0 ? "loading" : i > fs && !o.backedUp ? "over" : i < Tn + Gn(et()) ? mt() ? "ready" : "fund" : "ready" : "loading";
  }
  const ha = () => {
    var S, B, y, T, z;
    return {
      step: Br(),
      busy: d,
      message: x,
      error: L,
      notice: Bo(),
      gate: t,
      main: A(),
      mainConnected: !!e.main(),
      standIn: de(),
      listening: o == null ? void 0 : o.address,
      linked: o == null ? void 0 : o.linked,
      award: ae(),
      unproven: !!(o != null && o.unproven),
      phrase: !!(o != null && o.hasBackup),
      backedUp: !!(o != null && o.backedUp),
      balance: i,
      balanceState: i === void 0 ? void 0 : ((G) => G === "over" && (o != null && o.backedUp) ? "ok" : G)(gC(i, et())),
      // backed up: over 1 STX reads as a healthy balance
      aboveTarget: i !== void 0 && i > fs && !!(o != null && o.backedUp),
      playsLeft: i === void 0 ? 0 : rf(i, et()),
      allowance: i === void 0 ? fs : of(i, BigInt(((S = Ye()) == null ? void 0 : S.amount) ?? "0")),
      session: (o == null ? void 0 : o.session) ?? null,
      payingOn: ye(),
      entries: P(),
      depositTxid: ((B = Ye()) == null ? void 0 : B.txid) ?? H,
      depositPending: xt(),
      arrival: xt() ? { since: ((y = Ye()) == null ? void 0 : y.at) ?? (Fe == null ? void 0 : Fe.since) ?? e.now(), graceMs: Fu } : null,
      walletOutdated: ve("like"),
      canAnother: !!o && !ve("another"),
      canForget: !!o && !ve("forget"),
      passkeyName: o == null ? void 0 : o.passkeyName,
      hadGift: o != null && o.address && (Q == null ? void 0 : Q.for) === o.address && Q.ok ? !!Q.info : null,
      linkedListening: D && D === A() ? O.map((G) => G.listening) : [],
      serverLinked: !!$ && V === `${A()}:${o == null ? void 0 : o.address}`,
      stuck: oe().length,
      armed: ce,
      queued: wn.length,
      solo: k(),
      returnTo: (T = Ae()) == null ? void 0 : T.to,
      returnToKind: (z = Ae()) == null ? void 0 : z.kind,
      funderState: (() => {
        const G = fe();
        return G ? G.ok ? G.funder ? "found" : "none" : "failed" : "unknown";
      })(),
      funderMultiple: (() => {
        const G = fe();
        return !!G && G.ok && G.distinct > 1;
      })(),
      walletCannotSolo: k() && ve("standalone"),
      walletCannotMulti: ve("multi"),
      others: ((o == null ? void 0 : o.others) ?? []).filter((G) => G !== A() && G !== (o == null ? void 0 : o.linked)),
      creditedTo: k() && (o != null && o.address) && (R == null ? void 0 : R.for) === o.address && R.main ? R.main : void 0,
      createdHere: !!(o != null && o.address) && e.store.get(Ne("created", o.address)) === "1",
      brandNew: !!(o != null && o.address) && i === 0n && (U == null ? void 0 : U.for) === o.address && U.unused,
      gift: (() => {
        const G = ke();
        return G ? { player: G.player, from: G.from, source: G.source, amount: G.amount, ...G.drop !== void 0 ? { drop: G.drop } : {} } : null;
      })(),
      giftPlays: ke() ? tt() : 0,
      albumFromMain: mt(),
      playCost: Gn(et()),
      giftStop: dt(),
      albumLock: Sn(),
      returnPlan: fa(),
      slot: (o == null ? void 0 : o.state) === "unlocked" ? o.slot ?? 0 : 0,
      root: (o == null ? void 0 : o.state) === "unlocked" ? o.root ?? o.address : void 0,
      walletCannotAlbums: ve("slots"),
      likeFunds: (() => {
        var me;
        const G = gt();
        if (!G || (o == null ? void 0 : o.state) !== "unlocked") return null;
        const He = rn();
        return { address: G, balance: He, low: _(He), album: ft(), pending: !!$e(G), txid: (me = $e(G)) == null ? void 0 : me.txid, main: A() };
      })()
    };
  }, Bo = () => j ? j < 3 ? "Checking the network…" : "The network is slow to answer. Still trying: nothing is lost." : "", Rt = (S, B = "") => {
    x = S, L = B, e.changed();
  };
  async function xn(S, B) {
    if (!d) {
      d = S, L = "", e.changed();
      try {
        await B();
      } catch (y) {
        const T = y instanceof Error ? y.message : String(y);
        L = /Cancelled in the listening wallet/.test(T) ? "" : T, L || (x = "Not now. Nothing was signed.", _e = !0);
      } finally {
        d = null, await Mr(!0);
      }
    }
  }
  const pa = () => !!(t != null && t.enabled) && t.here && (k() || !!A() && t.allowed), ga = () => pa() && !C(), _o = () => "This device's listening wallet belongs to another wallet. Connect that wallet to pay artists or like songs.", eo = () => {
    if (C()) throw new Error(_o());
  };
  async function vn() {
    if (!pa()) throw new Error("Pay-per-play is not open to this wallet yet.");
    if (!(t != null && t.walletOrigin)) throw new Error("Pay-per-play is switched off right now.");
    return s ?? (s = await e.bridge(t.walletOrigin)), s;
  }
  const Yn = (S) => {
    const B = A();
    return S.request("listening.status", B ? { main: B } : void 0);
  };
  async function _r(S = !1) {
    o != null && o.address && (!S && e.now() - c < 3e4 || (i = await e.chain.balance(o.address), c = e.now(), await F(S)));
  }
  async function F(S = !1) {
    const B = gt();
    if (!(!ft() || !B || (o == null ? void 0 : o.state) !== "unlocked") && !(!S && (u == null ? void 0 : u.for) === B && e.now() - u.at < 3e4))
      try {
        u = { for: B, value: await e.chain.balance(B), at: e.now() };
      } catch {
      }
  }
  async function vt(S) {
    if ((D !== S || e.now() - ue >= 6e4) && (O = await e.links(S), D = S, ue = e.now()), (o == null ? void 0 : o.state) !== "unlocked" || o.linked === S) return;
    const B = `${S}:${o.address}`;
    V === B && $ || ($ = O.find((y) => y.listening === o.address) ?? null, V = B);
  }
  async function Vn() {
    const S = o == null ? void 0 : o.address;
    if (!k() || !S || o != null && o.linked || !e.funder || w || !i || i <= 0n) return;
    const B = fe(S);
    if (B != null && B.ok && B.funder) return;
    const y = B != null && B.ok ? 3e4 : Math.min(6e4 * 2 ** Math.max(0, E - 1), 30 * 6e4);
    if (!(ee && ee.for === S && e.now() - ee.at < y)) {
      w = !0;
      try {
        ee = { for: S, res: await e.funder(S), at: e.now() };
      } catch {
        ee = { for: S, res: { ok: !1 }, at: e.now() };
      } finally {
        w = !1;
      }
      E = ee.res.ok ? 0 : E + 1;
    }
  }
  async function bi() {
    const S = o == null ? void 0 : o.address;
    if (!(!k() || !S || o != null && o.linked || !e.mainOf || W) && !(R && R.for === S && (R.ok || e.now() - R.at < 6e4))) {
      W = !0;
      try {
        R = { for: S, main: await e.mainOf(S), ok: !0, at: e.now() };
      } catch {
        R = { for: S, main: null, ok: !1, at: e.now() };
      } finally {
        W = !1;
      }
    }
  }
  async function ya() {
    const S = o == null ? void 0 : o.address;
    if (!(!S || (o == null ? void 0 : o.state) !== "unlocked" || i !== 0n || (U == null ? void 0 : U.for) === S) && e.store.get(Ne("created", S)) !== "1")
      try {
        U = { for: S, unused: await e.chain.confirmedNonce(S) === 0n };
      } catch {
      }
  }
  async function bs() {
    var z;
    const S = o == null ? void 0 : o.address;
    if (!S) return !1;
    let B, y = !1;
    const T = /* @__PURE__ */ new Map();
    for (const G of at())
      try {
        const He = await e.chain.transaction(G.txid);
        if (!He) {
          if (ne.add(G.txid), e.now() - G.created > 15 * 6e4 && !T.has(G.address) && T.set(G.address, await e.chain.confirmedNonce(G.address)), B = T.get(G.address), B !== void 0 && B > BigInt(G.nonce)) {
            X({ ...G, status: "failed", note: "nonce used by another transaction", raw: void 0 });
            continue;
          }
          if ((G.status === "unknown" || G.status === "signed") && G.raw)
            try {
              await e.chain.broadcast(G.raw, G.txid), X({ ...G, status: "pending" });
            } catch (We) {
              Ia(We) && X({ ...G, status: "failed", note: We.message, raw: void 0 });
            }
          continue;
        }
        ne.delete(G.txid);
        const me = String(He.tx_status);
        if (me === "success" && He.canonical !== !1 && He.is_unanchored === !1) {
          if (X({ ...G, status: "confirmed", confirmedAt: e.now(), actualFee: String(He.fee_rate ?? G.fee), raw: void 0 }), y = !0, G.kind === "like" && (v = !0, G.status !== "confirmed" && typeof G.liked == "boolean"))
            try {
              (z = e.likeConfirmed) == null || z.call(e, G.song, G.liked);
            } catch {
            }
        } else me.startsWith("abort_") || me.startsWith("dropped_") ? X({ ...G, status: "failed", note: me, raw: void 0 }) : G.status !== "pending" && X({ ...G, status: "pending" });
      } catch {
      }
    for (const G of ft() ? [S, gt()] : [S]) {
      const He = $e(G);
      if (He)
        try {
          const me = await e.chain.transaction(He.txid), We = String((me == null ? void 0 : me.tx_status) ?? "");
          (We === "success" && me.is_unanchored === !1 || We.startsWith("abort_") || We.startsWith("dropped_") || !me && e.now() - He.at > 2 * 36e5) && (qe(null, G), We === "success" && It(2e4), c = -1 / 0, u = null, /on its way/i.test(x) && (x = ""));
        } catch {
        }
    }
    return y;
  }
  async function Mr(S = !1) {
    var B;
    try {
      const y = A();
      if ((S || !t || r !== y || e.now() - n > 3e5) && (t = await e.config(y), n = e.now(), r = y), !t.enabled || !t.here || !k() && (!y || !t.allowed)) {
        s && (o != null && o.session) && await s.request("listening.stop").catch(() => {
        }), ce && xi(), e.changed();
        return;
      }
      await vn(), o = await Yn(s), C() && o.state === "unlocked" && (Bn(), await s.request("listening.lock").catch(() => {
      }), i = void 0, o = await Yn(s)), y && t.allowed && await vt(y), (o == null ? void 0 : o.state) !== "unlocked" && es.clear(), await Ss().catch(() => {
      }), await _r(S), await Vn(), await bi(), await ya(), await Se(), await Ee(), await bs() && await _r(!0), await F(), await gc(), j = 0;
    } catch {
      j++;
    }
    if (Br() === "locked" ? ts() : ce && xi(), v) {
      v = !1;
      try {
        (B = e.likesChanged) == null || B.call(e);
      } catch {
      }
    }
    e.changed(), wn.length && !go && mo();
  }
  const Mo = (S) => Ne("backup-sent", S), es = /* @__PURE__ */ new Map(), Si = 10 * 6e4;
  async function Ss() {
    if (!e.backups || (o == null ? void 0 : o.state) !== "unlocked" || !o.hasBackup || ve("backupProof") || !s) return;
    const S = o.root ?? o.address;
    if (S) {
      if (o.backedUp) {
        if (e.store.get(Mo(S)) === "1") return;
        await e.backups.save(await s.request("listening.backupProof")), e.store.set(Mo(S), "1");
        return;
      }
      if (!(e.now() - (es.get(S) ?? -1 / 0) < Si)) {
        es.set(S, e.now());
        try {
          const B = await e.backups.get(S);
          if (!B) return;
          await s.request("listening.restoreBackup", B), o = await Yn(s), o.backedUp && (e.store.set(Mo(S), "1"), x = "Your 24 backup words were checked on another device ✓ This player can hold more than 1 STX here too.");
        } catch (B) {
          throw es.delete(S), B;
        }
      }
    }
  }
  async function pc(S) {
    const B = o == null ? void 0 : o.root;
    if (!B || o != null && o.slot || !(o != null && o.address) || ve("slots")) return;
    const y = Number(e.store.get(Ne("slot", B)));
    if (!(!Number.isSafeInteger(y) || y < 1))
      try {
        const { balance: T } = await e.chain.account(o.address);
        if (T >= Tn + Gn(et())) return;
        await S.request("listening.openSlot", { slot: y }), o = await Yn(S), i = void 0, c = -1 / 0;
      } catch {
      }
  }
  async function Po(S, B) {
    var G;
    eo();
    const y = !(o != null && o.address) || ye(o.address), T = o != null && o.linked ? (G = e.nameOf) == null ? void 0 : G.call(e, o.linked) : void 0;
    await S.request("listening.unlock", { mode: "unlock", terms: y ? kt() : void 0, anyPasskey: B, ...A() ? { main: A() } : {}, ...T ? { label: T } : {} }), o = await Yn(S), y && (ye(o.address) ? await to() : await S.request("listening.stop")), await pc(S), Rt(y ? "Unlocked ✓" : "Unlocked ✓ Paying is off.");
    const z = b;
    b = null, z && e.now() - z.at < 12e4 && setTimeout(() => void Mr(!0).then(() => er(z)), 0);
  }
  function ts() {
    ce || d || _e || Be >= 3 || !s || !(o != null && o.address) || (ce = !0, Yt = (async () => {
      try {
        await Po(s, !1), Be = 0;
      } catch (S) {
        const B = S instanceof Error ? S.message : String(S);
        /Cancelled in the listening wallet/.test(B) ? Ze || (_e = !0, Rt("Not now. Nothing was signed.")) : /did not answer/.test(B) ? await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
        })) : (Be++, L = B);
      } finally {
        ce = !1;
        const S = Ze;
        Ze = null, S ? await S() : await Mr(!0);
      }
    })());
  }
  async function xi(S) {
    ce && (Ze = async () => {
    }, await (s == null ? void 0 : s.request("listening.cancel").catch(() => {
    })), await Yt), S && await S(), e.changed();
  }
  const kt = () => ({
    fee: et().toString(),
    maxPlays: t.limits.maxSessionPlays,
    budget: fs.toString(),
    expires: e.now() + t.limits.sessionHours * 36e5
  });
  async function to() {
    if (!(o != null && o.address)) return !1;
    if (M || (M = await e.tabLock(o.address)), !M)
      throw await (s == null ? void 0 : s.request("listening.stop").catch(() => {
      })), new Error("Pay-per-play is already running in another tab. Listen from that tab.");
    return !0;
  }
  async function xs(S, B) {
    const y = o.address, { balance: T, nonce: z } = B ?? await e.chain.account(y);
    i = T;
    const G = await s.request("listening.prepareReturn", {
      mode: S.mode,
      balance: T.toString(),
      nonce: z.toString(),
      fee: vc.toString(),
      ...S.amount !== void 0 ? { amount: S.amount.toString() } : {},
      ...S.linked ? {} : { destination: S.to }
    });
    if (G.recipient !== S.to) throw new Error("Return destination does not match what you approved. Nothing was sent.");
    const He = S.mode === "amount" ? S.amount : S.mode === "all" ? T - vc : T - fs - vc, me = ei(G.raw);
    if (Er(me.payload.recipient).value !== S.to || String(me.payload.amount) !== G.amount || He !== void 0 && G.amount !== He.toString())
      throw new Error("Signed return does not match what you approved. Nothing was sent.");
    const We = {
      id: uf(),
      address: y,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: G.recipient,
      amount: G.amount,
      fee: G.fee,
      nonce: z.toString(),
      created: e.now(),
      status: "signed",
      raw: G.raw,
      txid: G.txid
    };
    e.validate(We), X(We);
    try {
      await e.chain.broadcast(G.raw, G.txid), X({ ...We, status: "pending" });
    } catch (Qe) {
      throw X({ ...We, status: "unknown", note: Qe.message }), Qe;
    }
    return G;
  }
  const ho = xd, jr = vc;
  async function po(S, B, y) {
    if ((o == null ? void 0 : o.state) !== "unlocked" || !o.address) throw new Error("Unlock the listening wallet first.");
    if (ve("slots") || ve("move")) throw new Error("The listening wallet box needs an update before it can move funds. Try again shortly.");
    const T = o.slot ?? 0;
    if (S === B || ![S, B].includes(T) || ![S, B].includes(0)) throw new Error("Funds move between Your player and the open album only.");
    const z = o.root ?? o.address, G = S === 0 ? z : o.address, He = B === 0 ? z : o.address, { balance: me, nonce: We } = await e.chain.account(G);
    if (me < y + jr + Tn) throw new Error(S === 0 ? "Your player does not hold enough for that. Add STX to it first." : "This album does not hold enough to move.");
    const Qe = await s.request("listening.signMove", { from: S, to: B, amount: y.toString(), fee: jr.toString(), nonce: We.toString(), balance: me.toString() }), wt = ei(Qe.raw);
    if (Qe.from !== G || Qe.to !== He || Qe.amount !== y.toString() || Er(wt.payload.recipient).value !== He || String(wt.payload.amount) !== y.toString())
      throw new Error("Signed move does not match what was asked. Nothing was sent.");
    const bt = {
      id: uf(),
      address: G,
      kind: "withdraw",
      core: 0,
      song: 0,
      recipient: He,
      amount: Qe.amount,
      fee: Qe.fee,
      nonce: We.toString(),
      created: e.now(),
      status: "signed",
      raw: Qe.raw,
      txid: Qe.txid
    };
    e.validate(bt), X(bt);
    try {
      await e.chain.broadcast(Qe.raw, Qe.txid), X({ ...bt, status: "pending" });
    } catch ($n) {
      throw X({ ...bt, status: "unknown", note: $n.message }), $n;
    }
    return qe({ txid: Qe.txid, amount: Qe.amount, at: e.now() }, He), He === z && z !== o.address ? u = null : c = -1 / 0, Qe;
  }
  let pr = !1;
  const ns = /* @__PURE__ */ new Map(), vs = (S) => Ne("float", S);
  async function gc() {
    if (pr || (o == null ? void 0 : o.state) !== "unlocked" || !ft() || ve("move") || ve("rootLike") || !o.address) return;
    const S = o.address;
    if (e.store.get(vs(S)) === "1") return;
    const B = ke();
    if (!(B != null && B.player) || B.state !== "arrived") return;
    const y = rn();
    if (y === void 0 || i === void 0) return;
    if (!_(y)) {
      e.store.set(vs(S), "1");
      return;
    }
    if ($e(gt()) || rs() || at().length || i < ho * 4n + Tn + jr) return;
    const T = ns.get(S);
    if (!(T && (T.n >= 3 || e.now() - T.at < 5 * 6e4))) {
      pr = !0, ns.set(S, { n: ((T == null ? void 0 : T.n) ?? 0) + 1, at: e.now() });
      try {
        await po(o.slot ?? 0, 0, ho), e.store.set(vs(S), "1");
      } catch (z) {
        console.warn("[radio] likes float not sent yet", z);
      } finally {
        pr = !1;
      }
    }
  }
  async function yc(S) {
    if (Xe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
    if (ve("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
    const B = await Fr().catch(() => null);
    if (!B)
      throw Le = null, Je = !0, new Error("Could not check where the funds came from right now. Nothing was sent. Try again shortly.");
    Je = !1, i = B.balance;
    const y = { balance: B.balance, nonce: B.nonce };
    if (S === "excess") {
      const me = ym(B.parts) ?? re();
      if (!me) throw new Error("Choose where to send the excess first.");
      await xs({ mode: "excess", to: me, linked: !1 }, y), Le = null, Rt("Excess returned ✓ Switch paying back on to continue.");
      return;
    }
    const T = B.steps;
    if (!T.length) throw new Error("What is left is too small to return: the network fee would take all of it.");
    if (!(!!Le && Le.balance === B.balance && e.now() - Le.at <= hn && Le.steps.length === T.length && Le.steps.every((me, We) => me.to === T[We].to && me.mode === T[We].mode && me.send === T[We].send))) {
      Le = {
        at: e.now(),
        balance: B.balance,
        steps: T,
        parts: B.parts,
        plan: { state: "ready", steps: T.map((me) => ({ to: me.to, kind: me.kind, send: me.send.toString() })), kept: B.tooSmall, excess: ym(B.parts) }
      }, Rt(T.length > 1 ? `This goes back in ${T.length} parts, each to whoever it came from. Check below, then confirm.` : "Check where it goes, then confirm.");
      return;
    }
    const G = T[0], He = G.to ?? re();
    if (!He) throw new Error("Choose where to send the rest first.");
    if (G.mode === "amount" && ve("partial")) throw new Error("The listening wallet box needs an update before it can return in parts. Try again shortly.");
    await xs({ mode: G.mode, to: He, linked: !1, ...G.mode === "amount" ? { amount: G.send } : {} }, y), Le = null, T.length === 1 ? (be(!1), Rt("Returned ✓ Paying is off.")) : Rt(`Returned ✓ ${T.length - 1} more ${T.length === 2 ? "part" : "parts"} to go. Return again once this one confirms.`);
  }
  async function ar() {
    if (!(o != null && o.unproven)) return;
    const S = await vn();
    await S.request("listening.prove"), o = await Yn(S);
  }
  const kr = {
    forceRefresh: () => Mr(!0),
    /**
     * Use this device's listening wallet for `main` without connecting that Stacks wallet (the connect pop-up's
     * "Xtrata Music Wallet · jim.btc"). `null` goes back to asking for a Stacks wallet. Ignored while one is connected.
     */
    useLinked: async (S) => {
      if (!e.main() && !(S !== null && !jn(S))) {
        if (S === de()) return Mr(!0);
        e.store.set(he, S ?? ""), L = "", x = "", i = void 0, c = -1 / 0, u = null, await Mr(!0);
      }
    },
    /**
     * Remove the open player from this device (the wallet box asks in its own panel; the passkey is not touched). Only
     * the listener's own player, only when it is empty and nothing is on its way: checked here as well as on the page.
     */
    forget: () => xn("Check the listening wallet…", async () => {
      const S = await vn();
      if (ve("forget")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if ((o == null ? void 0 : o.state) !== "unlocked" || (o.slot ?? 0) !== 0) throw new Error("Unlock your own player first.");
      if (i === void 0) throw new Error("Could not read what this player holds. Nothing was removed.");
      if (i > BigInt((t == null ? void 0 : t.limits.returnFee) ?? "3000")) throw new Error("Empty this player first. Nothing was removed.");
      if (Xe().length) throw new Error("Wait for the pending payment to confirm. Nothing was removed.");
      Bn(), await S.request("listening.forget"), i = void 0, o = await Yn(S), be(!1), Rt("Removed from this device ✓");
    }),
    /** `quick`: a free starter player is being claimed, so the wallet box may put off its second passkey check. */
    create: (S) => xn("Waiting for your passkey…", async () => {
      const B = await vn(), y = !!(S != null && S.another) && !e.main() && !ve("another");
      y && (o == null ? void 0 : o.state) === "unlocked" && await B.request("listening.lock"), await B.request("listening.unlock", { mode: "create", terms: kt(), ...e.main() ? { main: e.main() } : {}, ...S != null && S.quick && !e.main() ? { quick: !0 } : {}, ...y ? { another: !0 } : {} }), o = await Yn(B), o.address && e.store.set(Ne("created", o.address), "1"), be(!0), Rt(k() ? "Wallet created ✓ Next: add 1 STX." : "Wallet created ✓ Next: link it."), await to();
    }),
    /**
     * A gift funded this wallet (the server sent it from the gift treasury): tracked exactly like a
     * deposit, so the panel says it is on its way and paying starts by itself once it confirms.
     */
    /** The intro song has started for someone claiming a new player: its play waits for the plays to land (30 minutes at most). */
    holdFirstPlay: () => {
      ki = e.now() + vi;
    },
    /** A gift claim started (true) or stopped for good (false): the plays are expected, so nothing reads as empty meanwhile. */
    giftClaiming: (S) => {
      S ? It() : Fe = null, e.changed();
    },
    giftSent: (S, B) => {
      !(o != null && o.address) || Ye() || (qe({ txid: S, amount: B.toString(), at: e.now() }), c = -1 / 0, Q = null, pe && (pe = { ...pe, at: -1 / 0 }), Rt("🎁 Gift on its way ✓ Usually arrives in a few minutes."));
    },
    /**
     * Albums live in numbered wallets of the open passkey. `bindAlbum` proves a number belongs to the passkey (both
     * signatures, no popup) so the server can credit its plays to this listener; the gift claim carries the proof.
     */
    bindAlbum: async (S) => {
      if (eo(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ve("slots")) throw new Error("The listening wallet box needs an update before it can hold albums. Try again shortly.");
      return (await vn()).request("listening.bindSlot", { slot: S, issued: e.now() });
    },
    /** An album's gift was sent to its wallet (the server sent it from the gift treasury): track it, and open the album. */
    albumArriving: async (S, B, y, T) => {
      qe({ txid: y, amount: T.toString(), at: e.now() }, B), Q = null, await kr.openAlbum(S), Rt("🎁 Album on its way ✓ Usually arrives in a few minutes.");
    },
    /** Make a numbered wallet the open one (0 = the listener's own). Plays, funds and the heart's album follow it. */
    openAlbum: (S) => xn("Opening…", async () => {
      if (eo(), (o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock the listening wallet first.");
      if (ve("slots")) throw new Error("The listening wallet box needs an update before it can open albums. Try again shortly.");
      if (h || l || g) throw new Error("Still sending a payment. Open the album again in a moment.");
      if ((o.slot ?? 0) === S) return;
      Bn(), await s.request("listening.openSlot", { slot: S }), o = await Yn(s), i = void 0, c = -1 / 0, Le = null, Je = !1;
      const B = o.root;
      B && S > 0 && e.store.set(Ne("slot", B), String(S)), Rt(S === 0 ? "Your player ✓" : "Album opened ✓");
    }),
    unlock: (S = !1) => {
      const B = () => xn("Waiting for your passkey…", async () => Po(await vn(), S));
      return ce ? S ? ve("cancel") ? (Rt("Tap Cancel in the listening wallet box first, then choose a different wallet."), Promise.resolve()) : xi(async () => {
        (Br() === "locked" || Br() === "intro") && await B();
      }) : Yt : B();
    },
    link: () => xn("Sign in your wallet…", async () => {
      eo();
      const S = e.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      const B = (await e.links(S)).find((y) => y.listening === o.address);
      if (B)
        await s.request("listening.link", { main: S, issued: B.issued, mainSignature: B.mainSignature });
      else {
        const y = { main: S, listening: o.address, issued: e.now() }, T = await e.signWithMain(S, dC(y)), z = await s.request("listening.link", { main: S, issued: y.issued, mainSignature: T });
        await e.saveLink({ ...y, mainSignature: T, listeningSignature: z.listeningSignature }), ue = -1 / 0;
      }
      Rt("Linked ✓");
    }),
    /**
     * Before the listener adds anything of their own: a starter player whose passkey was checked once gets its second
     * check now. Resolves true once the wallet is proven (or always was); false if the check failed or was closed.
     */
    prove: async () => o != null && o.unproven ? (await xn("One more passkey check…", ar), !(o != null && o.unproven)) : !0,
    deposit: () => xn("Approve the deposit in your wallet…", async () => {
      eo(), await ar();
      const S = e.main();
      if (!S || !(o != null && o.address)) throw new Error("Connect your main wallet first.");
      if (Ye()) throw new Error("A deposit is still confirming. Wait for it before adding more.");
      if (Mt()) throw new Error("Your plays are still arriving. There is nothing to add: wait for them, and add STX only once they are used up.");
      await _r(!0);
      const B = of(i ?? 0n);
      if (B <= 0n) throw new Error("This wallet already holds 1 STX. No deposit needed.");
      H = await e.deposit(S, o.address, B), H && qe({ txid: H, amount: B.toString(), at: e.now() }), Rt("Deposit sent ✓ Usually confirms in a few minutes.");
    }),
    /**
     * Top up the main listener wallet (the one that signs every like) from the connected main wallet. Works whichever
     * album is open; with the main listener wallet open it is the same deposit as `deposit`.
     */
    topUpLikes: () => xn("Approve the top-up in your wallet…", async () => {
      eo(), await ar();
      const S = e.main(), B = gt();
      if (!S || !B) throw new Error("Connect your main wallet first, or send STX to the address shown.");
      if ($e(B)) throw new Error("A top-up is still confirming. Wait for it before adding more.");
      const y = await e.chain.balance(B);
      ft() ? u = { for: B, value: y, at: e.now() } : (i = y, c = e.now());
      const T = of(y);
      if (T <= 0n) throw new Error("Your main listener wallet already holds 1 STX. No top-up needed.");
      const z = await e.deposit(S, B, T);
      z && qe({ txid: z, amount: T.toString(), at: e.now() }, B), Rt("Top-up sent ✓ Likes carry on once it confirms, usually a few minutes.");
    }),
    /** Add plays to the open album from Your player (the first wallet). One of `TOP_UP_PLAYS`. */
    topUpAlbum: (S) => xn("Adding plays…", async () => {
      if (eo(), !ft()) throw new Error("Open the album you want to add plays to first.");
      if (!fu.includes(S)) throw new Error("Choose one of the amounts offered.");
      const B = ZC(S, et());
      if (h || l || g) throw new Error("Still sending a payment. Try again in a moment.");
      if (at().length || Ye()) throw new Error("Wait for the pending payment to confirm, then add more.");
      await po(0, o.slot ?? 0, B), Rt("Plays added ✓ They arrive in a few minutes.");
    }),
    switchOn: () => xn("Confirm in the listening wallet…", async () => {
      if (!ga()) throw new Error("Connect your wallet first.");
      await to(), await s.request("listening.approveSession", kt()), be(!0), Rt("Paying is on ✓");
    }),
    /** Give up on payments the chain has never seen after 30 minutes. Their signed bytes are discarded. */
    clearStuck: () => xn("Clearing…", async () => {
      for (const S of oe())
        await e.chain.transaction(S.txid) || X({ ...S, status: "failed", note: "never seen on-chain; cleared by listener", raw: void 0 });
      Rt("Cleared ✓");
    }),
    switchOff: () => xn("Switching off…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.stop")), be(!1), Rt("Music support is off. Playback is paused.");
    }),
    /**
     * Write down the backup words. The wallet box shows them and asks three back; this page never sees a word, only
     * that it was done. For a player that has a phrase, while it is open.
     */
    backup: () => xn("Showing your backup words in the box…", async () => {
      if (!(o != null && o.hasBackup)) throw new Error("This player was made before backup words existed, so it has none.");
      const S = await vn(), B = await S.request("listening.backup");
      o = await Yn(S);
      const y = o.root ?? o.address;
      B != null && B.proof && y && e.backups && await e.backups.save(B.proof).then(() => e.store.set(Mo(y), "1"), () => {
      }), Rt("Backed up ✓ Keep those 24 words somewhere safe and private.");
    }),
    /**
     * The open player signs a request about the albums it keeps (releases.ts). No panel: it is a structured message
     * that can move nothing. Rejects when the player is locked or the wallet box is too old.
     */
    signShelf: async (S, B) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ve("shelf")) throw new Error("The listening wallet box needs an update before it can keep albums. Try again shortly.");
      return (await vn()).request("listening.signShelf", { action: S, ...B ? { release: B } : {} });
    },
    /**
     * The player's own wallet signs an edition, or new sale terms for one (claude/editions-design.md). The box shows
     * what is signed in its own panel and the listener confirms it there. Signatures only: nothing is spent or moved.
     */
    signEdition: async (S, B, y) => {
      var z, G;
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ve("edition")) throw new Error("The listening wallet box needs an update before it can sign editions. Try again shortly.");
      if (y.plays && y.plays !== "0" && ve("playsIncluded")) throw new Error("The listening wallet box needs an update before it can include plays. Try again shortly.");
      const T = B ?? {};
      if (((z = T.notes) != null && z.liner || (G = T.songNotes) != null && G.length || T.humanMade) && ve("editionWords")) throw new Error("The listening wallet box needs an update before it can print words or “human made” into an edition. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await vn()).request("listening.signEdition", { mode: S, content: B, terms: y });
      } finally {
        d = null, e.changed();
      }
    },
    /** A statement about an edition this player made: "human made" (once, for good) or its shop note. Shown in the box first. */
    signEditionStatement: async (S, B, y) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ve("editionWords")) throw new Error("The listening wallet box needs an update before it can sign this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await vn()).request("listening.signEditionStatement", { kind: S, content: B, ...y !== void 0 ? { note: y } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign for the wallets under the player (claude/listener-umbrella-plan.md). */
    canListener: () => (o == null ? void 0 : o.state) === "unlocked" && !ve("listener"),
    /** The player's side of a statement about a Stacks wallet under it. Shown in the box first; moves nothing. */
    signListener: async (S, B, y, T) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ve("listener")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await vn()).request("listening.signListener", { action: S, wallet: B, ...y ? { name: y } : {}, ...T !== void 0 ? { issued: T } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** Whether this box can sign an album made from the wallets under the player (stage 3). */
    canCompile: () => (o == null ? void 0 : o.state) === "unlocked" && !ve("compilation"),
    /** An album made from songs the wallets under this player hold, signed by the player. Shown in the box first. */
    signCompilation: async (S, B) => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first (under You), then try again.");
      if (ve("compilation")) throw new Error("The listening wallet box needs an update before it can do this. Try again shortly.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        return await (await vn()).request("listening.signCompilation", { definition: S, ...B ? { wallets: B } : {} });
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own signed read of the wallets under it (no panel). */
    listenerRead: async () => {
      if ((o == null ? void 0 : o.state) !== "unlocked") throw new Error("Unlock your player first.");
      if (ve("listener")) throw new Error("The listening wallet box needs an update first.");
      return (await vn()).request("listening.listenerRead");
    },
    /** Ask again where the player's record stands, and what name it would carry (after linking a wallet, say). */
    awardRefresh: async () => {
      Ce = null, await Ee(!0), e.changed();
    },
    /**
     * Claim the player's Music Hero record. The server signs the record (with the name, or the address alone); the
     * wallet box reads it, shows it and signs the claim; this page sends it. The player pays the network fee only.
     */
    claimAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var We, Qe, wt, bt;
      const B = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if (!e.awardNote) throw new Error("Awards are not available here.");
      if (ve("award")) throw new Error("The listening wallet box needs an update before it can claim a record. Try again shortly.");
      if (te(B)) throw new Error("Your claim is already on its way. It usually confirms in a minute or two.");
      if (h || l || g || at().length) throw new Error("A payment is still confirming. Claim as soon as it has.");
      await to();
      const y = await e.awardNote(B, S), { balance: T, nonce: z } = await e.chain.account(B);
      if (T < Ea) throw new Error("Your player needs a little STX for the network fee to claim. Add plays first.");
      const He = await (await vn()).request("listening.signAward", {
        cls: y.cls,
        number: y.number,
        plays: y.plays,
        record: y.record,
        signature: y.signature,
        fee: Ea.toString(),
        nonce: z.toString(),
        balance: T.toString()
      }), me = ei(He.raw);
      if (He.hero !== B || He.number !== y.number || ((Qe = (We = me.payload) == null ? void 0 : We.functionName) == null ? void 0 : Qe.content) !== "claim" || ((bt = (wt = me.payload) == null ? void 0 : wt.contractName) == null ? void 0 : bt.content) !== PC.split(".")[1])
        throw new Error("The signed claim does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(He.raw, He.txid), e.store.set(yt(B), JSON.stringify({ txid: He.txid, at: e.now() })), c = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Rt("Record claimed ✓ It is being made now: about a minute.");
    }),
    /**
     * Send the player's claimed record to another address. The wallet box shows the inscription and the full address
     * and the listener confirms there; the transaction can move that one inscription and nothing else.
     */
    sendAward: (S) => xn("Confirm in the listening wallet…", async () => {
      var Qe, wt, bt;
      const B = Pe(), y = ae();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !B) throw new Error("Unlock your player first.");
      if ((y == null ? void 0 : y.state) !== "claimed" || y.inscription === void 0) throw new Error("There is no record to send yet.");
      if (y.holds === !1) throw new Error("This record has already been sent.");
      if (y.holds !== !0) throw new Error("Could not check that your player still holds the record. Try again shortly.");
      if (Y(B)) throw new Error("Your record is already on its way.");
      const T = S.trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === B) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ve("sendRecord")) throw new Error("The listening wallet box needs an update before it can send a record. Try again shortly.");
      if (h || l || g || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: z, nonce: G } = await e.chain.account(B);
      if (z < Ea) throw new Error("Your player needs a little STX for the network fee. Add plays first.");
      const me = await (await vn()).request("listening.signSendRecord", { inscription: y.inscription, recipient: T, fee: Ea.toString(), nonce: G.toString(), balance: z.toString() }), We = ei(me.raw);
      if (me.from !== B || me.recipient !== T || me.inscription !== y.inscription || ((wt = (Qe = We.payload) == null ? void 0 : Qe.functionName) == null ? void 0 : wt.content) !== "transfer" || Er((bt = We.payload.functionArgs) == null ? void 0 : bt[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set(I(B), JSON.stringify({ txid: me.txid, at: e.now() })), c = -1 / 0, pe && (pe = { ...pe, at: -1 / 0 }), Rt("Record sent ✓ It arrives in a minute or two.");
    }),
    /**
     * Send one inscription this player holds (a song, a cover, its record) to another address, as when moving to a new
     * player (claude/player-migration-plan.md). The wallet box shows the number and the FULL address and the listener
     * confirms there; the transaction can move that one inscription and nothing else, and the network refuses it if the
     * player does not hold it. Signed as the passkey's own wallet.
     */
    sendInscription: (S, B) => xn("Confirm in the listening wallet…", async () => {
      var wt, bt, $n, qn;
      const y = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first.");
      if (!Number.isSafeInteger(S) || S < 0) throw new Error("That cannot be sent.");
      if (J(y)[String(S)]) throw new Error("That is already on its way.");
      const T = String(B ?? "").trim();
      if (!jn(T)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (T === y) throw new Error("That is your player itself. Enter the address to send it to.");
      if (ve("sendRecord")) throw new Error("The listening wallet box needs an update before it can send this. Try again shortly.");
      if (h || l || g || at().length) throw new Error("A payment is still confirming. Send as soon as it has.");
      await to();
      const { balance: z, nonce: G } = await e.chain.account(y);
      if (z < Ea) throw new Error("Your player needs a little STX for the network fee.");
      const me = await (await vn()).request("listening.signSendRecord", { inscription: S, recipient: T, fee: Ea.toString(), nonce: G.toString(), balance: z.toString() }), We = ei(me.raw);
      if (me.from !== y || me.recipient !== T || me.inscription !== S || ((bt = (wt = We.payload) == null ? void 0 : wt.functionName) == null ? void 0 : bt.content) !== "transfer" || Er(($n = We.payload.functionArgs) == null ? void 0 : $n[0]).value !== String(S) || Er((qn = We.payload.functionArgs) == null ? void 0 : qn[2]).value !== T)
        throw new Error("The signed send does not match what was asked. Nothing was sent.");
      await e.chain.broadcast(me.raw, me.txid), e.store.set(se(y), JSON.stringify({ ...J(y), [String(S)]: { txid: me.txid, at: e.now(), to: T } }));
      const Qe = ae();
      (Qe == null ? void 0 : Qe.state) === "claimed" && Qe.inscription === S && (e.store.set(I(y), JSON.stringify({ txid: me.txid, at: e.now() })), pe && (pe = { ...pe, at: -1 / 0 })), c = -1 / 0, Rt(`#${S} sent ✓ It arrives in a minute or two.`);
    }),
    /**
     * Buy an edition with the player's own STX (claude/radio-pay-from-player.md). The wallet box shows the artist's full
     * address, the amounts and the fee, and signs a transaction that can move exactly the price. Paid by the passkey's own
     * wallet ("Your player"), whichever album is open. Resolves with the txid, or rejects with why it cannot (not enough in
     * the player, a payment still confirming, an older box). Not a task: the shop shows its own progress.
     */
    payFromPlayer: async (S, B) => {
      var G, He;
      const y = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !y) throw new Error("Unlock your player first (under You).");
      if (ve("payFromPlayer")) throw new Error("The listening wallet box needs an update before your player can buy albums. Try again shortly, or pay from a Stacks wallet.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      if (h || l || g || at().length) throw new Error("A payment is still confirming. Buy as soon as it has.");
      if (S.shares && ve("perSong")) throw new Error("The listening wallet box needs an update before your player can buy this album. Try again shortly, or pay from a Stacks wallet.");
      const T = BigInt(S.amount), z = S.shares ? hm(du(S.shares, S.memo).length) : S.split ? lf : cf;
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        await to();
        const { balance: me, nonce: We } = await e.chain.account(y);
        if (me < T + z) {
          const cr = (Ho) => io(Ho).replace(/\.?0+$/, "");
          throw new Error(`Your player has ${cr(me)} STX: this costs ${cr(T)} STX plus a ${cr(z)} STX network fee. Add plays under You, or pay from a Stacks wallet.`);
        }
        const wt = await (await vn()).request("listening.signPurchase", {
          order: S.order,
          ...B ? { title: B } : {},
          to: S.to,
          amount: S.amount,
          memo: S.memo,
          ...S.shares ? { shares: S.shares } : S.split ? { split: S.split } : {},
          fee: z.toString(),
          nonce: We.toString(),
          balance: me.toString()
        }), bt = ei(wt.raw), $n = wt.from === y && wt.to === S.to && wt.amount === S.amount, qn = (cr) => {
          var Ho, wa, bo;
          return ((wa = (Ho = bt.payload) == null ? void 0 : Ho.functionName) == null ? void 0 : wa.content) === "send-many" && `${si(bt.payload.contractAddress)}.${(bo = bt.payload.contractName) == null ? void 0 : bo.content}` === cr;
        }, wo = () => {
          try {
            const cr = Er(bt.payload.functionArgs[0]).value, Ho = du(S.shares, S.memo), wa = (bo) => new TextDecoder().decode(Uint8Array.from((bo.replace(/^0x/, "").match(/../g) ?? []).map((As) => parseInt(As, 16))));
            return cr.length === Ho.length && Ho.every((bo, As) => cr[As].value.to.value === bo.to && String(cr[As].value.ustx.value) === bo.ustx.toString() && wa(String(cr[As].value.memo.value)) === bo.memo);
          } catch {
            return !1;
          }
        }, Ei = S.shares ? qn(S.shares.contract) && wo() : S.split ? qn(S.split.contract) : Er((G = bt.payload) == null ? void 0 : G.recipient).value === S.to && String((He = bt.payload) == null ? void 0 : He.amount) === S.amount;
        if (!$n || !Ei) throw new Error("The signed payment does not match the order. Nothing was paid.");
        return await e.chain.broadcast(wt.raw, wt.txid), c = -1 / 0, wt.txid;
      } finally {
        d = null, e.changed();
      }
    },
    /** The player's own balance (the wallet that buys), when known; and whether its wallet box can buy at all. */
    ownBalance: () => rn(),
    canPayFromPlayer: () => (o == null ? void 0 : o.state) === "unlocked" && !!Pe() && !ve("payFromPlayer"),
    /** The network fee for paying an order from the player: plain, split (plays included), or per song (more parts). */
    purchaseFee: (S) => typeof S == "boolean" ? S ? lf : cf : S.shares ? hm(du(S.shares, S.memo ?? "").length) : S.split ? lf : cf,
    /** What this player sent on in the last day (by inscription number): where, and its transaction. */
    sentInscriptions: () => {
      const S = Pe();
      return S ? J(S) : {};
    },
    /**
     * The open player signs a gift of its copy of an edition to another player (the server moves the copy). The wallet
     * box shows the FULL recipient and the listener confirms there. A signature, never a transaction: no money moves.
     */
    signGive: async (S, B, y = {}) => {
      var G;
      const T = Pe();
      if ((o == null ? void 0 : o.state) !== "unlocked" || !T) throw new Error("Unlock your player first.");
      if (ve("give")) throw new Error("The listening wallet box needs an update before it can give a copy. Try again shortly.");
      const z = String(B ?? "").trim();
      if (!jn(z)) throw new Error("Enter a Stacks address starting SP. A .btc name will not work here.");
      if (z === T) throw new Error("That is your player itself. Enter the player to give it to.");
      if (d) throw new Error("Your player is busy. Try again in a moment.");
      d = "Confirm in the listening wallet…", L = "", e.changed();
      try {
        const me = await (await vn()).request("listening.signGive", { release: S, to: z, ...y });
        if (((G = me == null ? void 0 : me.request) == null ? void 0 : G.release) !== S || me.request.to !== z || me.request.from !== T) throw new Error("The signed gift does not match what was asked. Nothing was given.");
        return me;
      } finally {
        d = null, e.changed();
      }
    },
    lock: () => xn("Locking…", async () => {
      Bn(), await (s == null ? void 0 : s.request("listening.lock")), i = void 0, Rt("Locked ✓");
    }),
    /** Passkey-only: send returns to this address instead of the funder. Public data, kept on this device. */
    setReturnAddress: (S) => {
      const B = String(S ?? "").trim();
      if (!(o != null && o.address)) return Rt("", "Unlock the listening wallet first.");
      if (!jn(B)) return Rt("", "Enter a standard mainnet address (it starts with SP).");
      if (B === o.address) return Rt("", "That is this listening wallet itself. Enter a different address.");
      e.store.set(q(o.address), B), Rt("Returns will go to that address. You confirm it in the listening wallet before anything is sent.");
    },
    clearReturnAddress: () => {
      o != null && o.address && e.store.set(q(o.address), ""), e.changed();
    },
    returnFunds: (S) => xn("Check the return in the listening wallet…", async () => {
      if (!ga()) throw new Error("Connect your wallet first.");
      if (!(o != null && o.address)) throw new Error("Unlock the listening wallet first.");
      if (No()) return yc(S);
      const B = Ae();
      if (!B) throw new Error(k() ? "Choose where to send the funds first." : "Link your main wallet first.");
      if (B.kind !== "linked" && ve("standalone")) throw new Error("The listening wallet box needs an update before it can return to another address. Try again shortly.");
      if (Xe().length) throw new Error("Wait for the pending payment to confirm, then return funds.");
      await xs({ mode: S, to: B.to, linked: B.kind === "linked" }), S === "all" && be(!1), Rt(S === "all" ? B.kind === "linked" ? "Returned to your wallet ✓ Paying is off." : "Returned ✓ Paying is off." : "Excess returned ✓ Switch paying back on to continue.");
    })
  }, wn = [], gr = 10, vi = 30 * 6e4;
  let go = !1, ki = 0;
  const yo = (S) => e.now() < ki && (S === "intro" || S === "locked" || S === "link" || S === "fund" && xt()), rs = () => h || !!d || l || g, Bn = () => {
    wn.length && (wn.length = 0, e.changed());
  };
  async function Ai(S) {
    if (!wn.some((B) => B.id === S.id) && !P().some((B) => B.id === S.id) && (wn.push({ ...S, at: e.now() }), wn.length > gr && wn.shift()), rs() || Xe().length) {
      const B = wn.length;
      x = `Queued ${B === 1 ? "this song" : B + " songs"}: paid as soon as the wallet is free.`, e.changed();
    }
    await mo();
  }
  async function mo() {
    if (!go) {
      go = !0;
      try {
        for (; wn.length; ) {
          for (; wn.length && e.now() - wn[0].at > vi; ) wn.shift();
          if (!wn.length || rs() || await ma(wn[0]) === "wait") return;
          wn.shift();
        }
      } finally {
        go = !1, e.changed();
      }
    }
  }
  async function ma(S) {
    var B;
    h = !0;
    try {
      await Mr();
      const y = Br();
      if (y === "loading" || yo(y)) return "wait";
      if (y !== "ready" || !ye() || !(o != null && o.session) || o.session.playsLeft < 1 || !M) return "done";
      const T = mt();
      if (T ? P(gt()).some((bt) => $a.includes(bt.status)) : Xe().length) return "wait";
      N || (await e.chain.verify(), N = !0);
      const z = T ? gt() : o.address, { balance: G, nonce: He } = await e.chain.account(z);
      T ? u = { for: z, value: G, at: e.now() } : (i = G, c = e.now());
      const me = await e.chain.owner(af, S.song);
      if (me === z || me === o.address || me === A()) return "done";
      const We = await s.request("listening.signPlay", {
        core: af,
        song: S.song,
        receipt: S.id,
        fee: et().toString(),
        nonce: He.toString(),
        balance: G.toString(),
        ...T ? { from: "root" } : {}
      }), Qe = {
        id: S.id,
        address: z,
        kind: "play",
        core: af,
        song: S.song,
        recipient: me,
        amount: "50",
        fee: et().toString(),
        nonce: He.toString(),
        created: e.now(),
        status: "signed",
        raw: We.raw,
        txid: We.txid,
        // Display only: the radio's title and artist for this song, kept with the public history.
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      e.validate(Qe), X(Qe);
      const wt = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`;
      try {
        await e.chain.broadcast(We.raw, We.txid), X({ ...Qe, status: "pending" }), x = `♪ Paid ${wt}${T ? " from your main credits" : ""}`, L = "";
      } catch (bt) {
        X({ ...Qe, status: Ia(bt) ? "failed" : "unknown", note: bt.message, ...Ia(bt) ? { raw: void 0 } : {} }), L = bt.message;
      }
      return o = await Yn(s), "done";
    } catch (y) {
      const T = y instanceof Error ? y.message : "payment unavailable";
      return (B = ke()) != null && B.player ? (x = "Payment is taking a moment: " + T, "wait") : (x = "This song played free: " + T, "done");
    } finally {
      h = !1, e.changed();
    }
  }
  function ks(S) {
    return !(t != null && t.here) || !["ready", "fund", "over", "locked", "link", "loading"].includes(Br()) || ve("like") ? !1 : (er(S), !0);
  }
  async function er(S) {
    const B = S.title ? `“${S.title}”` : `song #${S.song}`, y = (qn) => {
      var wo;
      L = qn, x = "";
      try {
        (wo = e.likeFailed) == null || wo.call(e, S.song);
      } catch {
      }
      e.changed();
    }, T = ft(), z = Br(), G = A(), He = T && (z === "fund" || z === "over") ? "ready" : z, me = k() ? gt() : G;
    if (He === "locked") {
      b = { ...S, at: e.now() }, Rt(`Unlock to like ${B}. It sends straight after.`);
      return;
    }
    if (He === "wrong-wallet") return y(_o());
    if (He === "link") return y("Link the listening wallet to your main wallet first, so your likes count for it.");
    if (k() && ve("standalone")) return y("The listening wallet box needs an update before it can like on its own. Try again shortly.");
    if (He === "fund") return y("Top up the listening wallet to like: each like or unlike costs 0.0003 STX.");
    if (He === "over") return y("Return the excess first: the listening wallet holds more than 1 STX.");
    if (T) {
      await F(!0);
      const qn = rn();
      if (_(qn))
        return e.changed(), y(ju);
    }
    if (He !== "ready" || !me) return y("Still checking the listening wallet. Try the heart again in a moment.");
    if (!(o != null && o.session)) return y("Paying is switched off. Switch it on to like from the listening wallet.");
    if (!M) return y("Pay-per-play is running in another tab. Like from that tab.");
    const We = P(gt()).find((qn) => qn.kind === "like" && qn.song === S.song);
    if (We && $a.includes(We.status))
      return y(`Your last like for ${B} is still on its way. It can change again once it confirms.`);
    if (l) return y("One like at a time: your last one is still being sent.");
    if ((We == null ? void 0 : We.status) === "confirmed" && e.now() - (We.confirmedAt ?? 0) < eT)
      return y(`Your like for ${B} has only just confirmed. Try again in a moment.`);
    let Qe;
    g = !0;
    try {
      Qe = e.likeState ? (await e.likeState(me, S.song)).by : S.likedBy ?? [];
    } catch {
      Qe = S.likedBy;
    } finally {
      g = !1;
    }
    if (!Qe) return y(`Could not check ${B} right now. Try the heart again.`);
    const wt = gt(), $n = ((We == null ? void 0 : We.status) === "confirmed" && typeof We.liked == "boolean" && e.now() - (We.confirmedAt ?? We.created) < 5 * 6e4 ? We.liked : void 0) ?? Qe.includes(wt);
    if (!$n && Qe.some((qn) => qn !== wt)) return y(k() ? `${B} was liked from another wallet of yours. Unlike it there.` : `${B} was liked from your main wallet${Qe.includes(G) ? "" : " or another listening wallet"}. Unlike it there (♥ ON-CHAIN).`);
    await os({ song: S.song, liked: !$n, title: S.title, artist: S.artist });
  }
  async function os(S) {
    var T, z, G;
    if (l) {
      Rt("Still sending your last like. Try again in a moment.");
      return;
    }
    l = !0;
    const B = S.title ? `“${S.title}”${S.artist ? ` by ${S.artist}` : ""}` : `song #${S.song}`, y = e.wait ?? ((He) => new Promise((me) => setTimeout(me, He)));
    try {
      Rt(`${S.liked ? "Liking" : "Unliking"} ${B}…`);
      const He = e.now() + 12e4;
      for (; h || (ft() ? P(gt()).some(($n) => $a.includes($n.status)) : Xe().length); ) {
        if (e.now() > He) throw new Error("An earlier payment is still confirming. Try the like again shortly.");
        await y(5e3), await Mr(!0);
      }
      if (!ft() && Br() !== "ready" || (o == null ? void 0 : o.state) !== "unlocked" || !o.session) throw new Error("Paying stopped before the like was sent.");
      const me = gt(), { balance: We, nonce: Qe } = await e.chain.account(me);
      if (ft() ? u = { for: me, value: We, at: e.now() } : (i = We, c = e.now()), _(We)) throw new Error(ju);
      const wt = await s.request("listening.signLike", {
        song: S.song,
        liked: S.liked,
        fee: rt().toString(),
        nonce: Qe.toString(),
        balance: We.toString()
      }), bt = {
        id: uf(),
        address: me,
        kind: "like",
        core: 0,
        song: S.song,
        liked: S.liked,
        recipient: "",
        amount: "0",
        fee: rt().toString(),
        nonce: Qe.toString(),
        created: e.now(),
        status: "signed",
        raw: wt.raw,
        txid: wt.txid,
        ...S.title ? { title: String(S.title).slice(0, 120) } : {},
        ...S.artist ? { artist: String(S.artist).slice(0, 120) } : {}
      };
      e.validate(bt), X(bt);
      try {
        await e.chain.broadcast(wt.raw, wt.txid), X({ ...bt, status: "pending" }), x = `${S.liked ? "♥ Liked" : "Unliked"} ${B}`, L = "";
        try {
          (T = e.likeSent) == null || T.call(e, S.song, S.liked);
        } catch {
        }
      } catch ($n) {
        if (X({ ...bt, status: Ia($n) ? "failed" : "unknown", note: $n.message, ...Ia($n) ? { raw: void 0 } : {} }), L = $n.message, Ia($n)) try {
          (z = e.likeFailed) == null || z.call(e, S.song);
        } catch {
        }
      }
      o = await Yn(s);
    } catch (He) {
      L = "Like not sent: " + (He instanceof Error ? He.message : "the listening wallet is unavailable");
      try {
        (G = e.likeFailed) == null || G.call(e, S.song);
      } catch {
      }
    } finally {
      l = !1, e.changed(), mo();
    }
  }
  return { snapshot: ha, refresh: Mr, onListened: Ai, heart: ks, toggleLike: er, ...kr };
}
const m2 = ["Connect", "Passkey", "Link & fund", "Listen"], w2 = ["Passkey", "Add 1 STX", "Listen"], Uh = (e) => e ? w2 : m2;
function nT(e) {
  if (e.solo) return rT(e);
  const t = m2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function rT(e) {
  const t = w2.length, n = (r, s, o = !1) => ({ at: r, blocked: o, caption: r >= t ? s : `Step ${r + 1} of ${t} · ${s}` });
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
function oT(e, t) {
  return !t || t.at >= Uh(!!e.solo).length || e.heard || e.step === "wrong-wallet" || e.entries.some((n) => n.kind === "play") || e.creditedTo ? !1 : !(e.step === "locked" && e.linked);
}
const sT = (e) => e && typeof e.player == "string" && Number.isSafeInteger(e.at) && typeof e.signature == "string" ? { player: e.player, at: e.at, signature: e.signature } : null, iT = (e) => typeof e == "string" && e.toLowerCase().includes("asigna");
function mm(e = typeof window > "u" ? void 0 : window) {
  if (!e) return !1;
  let t = e;
  try {
    const n = e;
    n.top && n.top !== n.self && n.top.location.origin === n.location.origin && (t = n.top);
  } catch {
  }
  return t.LeatherProvider || t.XverseProviders || t.HiroWalletProvider || t.StacksProvider ? !0 : [t.btc_providers, t.webbtc_providers, t.webbtc_stx_providers].some((n) => Array.isArray(n) && n.some((r) => (r == null ? void 0 : r.id) && !iT(r.id)));
}
const aT = {}, cT = {
  mainnet: [
    "https://stacks-node-api.mainnet.stacks.co",
    "https://api.mainnet.hiro.so"
  ],
  testnet: [
    "https://stacks-node-api.testnet.stacks.co",
    "https://api.testnet.hiro.so"
  ]
}, lT = (e) => {
  const t = aT;
  return e === "mainnet" ? t.VITE_STACKS_API_MAINNET : t.VITE_STACKS_API_TESTNET;
}, uT = (e) => `/hiro/${e}`, dT = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, b2 = (e) => {
  const t = lT(e);
  if (t)
    return [dT(t)];
  const n = cT[e];
  return typeof window < "u" ? [`${window.location.origin}${uT(e)}`, ...n.filter((s) => !s.includes("hiro.so"))] : n;
}, fT = {}, wm = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
}, hT = "xtrata.log.enabled", pT = "xtrata.log.level", gT = "xtrata.log.tags", yT = "xtrata.log.dedupe", jl = (e) => {
  try {
    return typeof localStorage > "u" ? null : localStorage.getItem(e);
  } catch {
    return null;
  }
}, mT = (e) => {
  if (!e)
    return !0;
  const t = e.toLowerCase();
  return t !== "false" && t !== "0" && t !== "off";
}, wT = (e) => {
  if (!e)
    return null;
  const t = e.toLowerCase();
  return t === "debug" || t === "info" || t === "warn" || t === "error" ? t : null;
}, bT = (e) => {
  if (!e)
    return !1;
  const t = e.toLowerCase();
  return t === "true" || t === "1" || t === "on";
}, ST = (e) => {
  if (!e)
    return null;
  const t = e.split(",").map((n) => n.trim().toLowerCase()).filter((n) => n.length > 0);
  return t.length === 0 ? null : t.includes("*") || t.includes("all") ? /* @__PURE__ */ new Set(["*"]) : new Set(t);
}, xT = () => {
  const e = fT ?? {}, t = jl(hT) ?? e.VITE_LOG_ENABLED, n = jl(pT) ?? e.VITE_LOG_LEVEL, r = jl(gT) ?? e.VITE_LOG_TAGS, s = jl(yT) ?? e.VITE_LOG_DEDUPE;
  return {
    enabled: mT(t),
    level: wT(n) ?? "warn",
    tags: ST(r),
    dedupe: bT(s)
  };
}, vT = (e, t, n) => !e.enabled || wm[n] < wm[e.level] ? !1 : !e.tags || e.tags.has("*") ? !0 : e.tags.has(t.toLowerCase()), S2 = (e, t, n, r) => {
  const s = xT();
  if (!vT(s, t, e) || $T(s.dedupe, e, t, n))
    return;
  const o = `[xtrata:${t}] ${n}`, i = console[e] ?? console.log;
  r !== void 0 ? i(o, r) : i(o);
}, Ac = /* @__PURE__ */ new Set();
let bm = null;
const kT = 800, AT = (e) => e.replace(/\s+/g, " ").trim(), ET = (e, t, n, r) => [
  `level:${e}`,
  `tag:${t}`,
  `msg:${AT(n)}`
].join("|"), $T = (e, t, n, r, s) => {
  if (bm !== e && (Ac.clear(), bm = e), !e || t === "debug")
    return !1;
  const o = ET(t, n, r);
  return Ac.has(o) ? !0 : (Ac.add(o), Ac.size > kT && Ac.clear(), !1);
}, Dh = (e, t, n) => S2("debug", e, t, n), Sm = (e, t, n) => S2("warn", e, t, n), c0 = {}, IT = "https://explorer.hiro.so", LT = {
  mainnet: ["https://api.bnsv2.com"],
  testnet: ["https://api.bnsv2.com/testnet"]
}, CT = {
  mainnet: "SP2QEZ06AGJ3RKJPBV14SY1V5BBFNAW33D96YPGZF.BNS-V2",
  testnet: null
}, TT = (e) => {
  const t = c0;
  return e === "testnet" ? t.VITE_STACKS_EXPLORER_BASE_TESTNET || t.VITE_STACKS_EXPLORER_BASE : t.VITE_STACKS_EXPLORER_BASE_MAINNET || t.VITE_STACKS_EXPLORER_BASE;
}, NT = (e) => {
  const t = c0;
  return e === "testnet" ? t.VITE_BNSV2_API_BASE_TESTNET || t.VITE_BNSV2_API_BASE : t.VITE_BNSV2_API_BASE_MAINNET || t.VITE_BNSV2_API_BASE;
}, BT = () => "/explorer", _T = (e) => `/bnsv2/${e}`, x2 = (e) => e.startsWith("/") && typeof window < "u" ? `${window.location.origin}${e}` : e, MT = (e) => {
  const t = TT(e);
  return t ? [x2(t)] : typeof window < "u" ? [`${window.location.origin}${BT()}`] : [IT];
}, PT = (e) => {
  const t = c0, n = e === "testnet" ? t.VITE_BNSV2_CONTRACT_TESTNET : t.VITE_BNSV2_CONTRACT_MAINNET, r = typeof n == "string" ? n.trim() : "";
  return r ? r.includes(".") ? r : null : CT[e];
}, HT = (e) => {
  const t = NT(e);
  if (t)
    return [x2(t)];
  const n = LT[e];
  if (typeof window < "u") {
    const r = `${window.location.origin}${_T(e)}`;
    return [r, ...n.filter((s) => s !== r)];
  }
  return n;
}, OT = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/, UT = "v5", DT = (e) => e.trim().toLowerCase(), v2 = (e) => {
  if (!e)
    return null;
  const t = e.trim();
  if (!t)
    return null;
  const n = t.toLowerCase();
  return OT.test(n) ? n : null;
}, FT = (e) => `xtrata.bns.${UT}.${e.network}.${e.kind}.${DT(
  e.value
)}`, jT = (e) => e.replace(/\/+$/, ""), RT = (e) => e instanceof Error ? e.message || e.name || "Error" : typeof e == "string" ? e : String(e), xm = (e) => {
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
}, La = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, zT = (e) => {
  var u, d;
  let t;
  try {
    t = Er(aL(e));
  } catch {
    return null;
  }
  const n = La(t);
  if (!n || n.success === !1)
    return null;
  const r = La(n.value), s = La(r == null ? void 0 : r.value), o = La(s == null ? void 0 : s.value);
  if (!o)
    return null;
  const i = xm((u = La(o.name)) == null ? void 0 : u.value), c = xm((d = La(o.namespace)) == null ? void 0 : d.value);
  return !i || !c ? null : v2(`${i}.${c}`);
}, VT = async (e) => {
  const [t, n] = e.contractId.split("."), r = `${jT(
    e.baseUrl
  )}/v2/contracts/call-read/${t}/${n}/get-primary`, s = await fetch(r, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: e.address,
      arguments: [XS($S(e.address))]
    }),
    signal: e.signal
  });
  if (!s.ok)
    throw new Error(`BNS primary lookup failed (${s.status})`);
  const o = await s.json();
  return !(o != null && o.okay) || typeof o.result != "string" ? null : zT(o.result);
}, XT = async (e) => {
  const t = e.address.trim();
  if (!ui(t))
    return null;
  const n = PT(e.network);
  if (!n)
    return null;
  let r = null;
  for (const s of b2(e.network))
    try {
      return await VT({
        baseUrl: s,
        contractId: n,
        address: t,
        signal: e.signal
      });
    } catch (o) {
      r = o;
    }
  return Dh("bns", "Primary BNS name lookup unavailable", {
    address: t,
    network: e.network,
    error: RT(r)
  }), null;
}, GT = 2, df = 2, YT = 400, qT = 1200, KT = 120, WT = 1e4, JT = 3, k2 = 1e4, ZT = 6e4, vm = 6 * 60 * 60 * 1e3, QT = (e) => new Promise((t) => {
  setTimeout(t, e);
}), fi = (e) => {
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
class ic extends Error {
  constructor(n, r) {
    super(`BNS calls paused for ${n}ms`);
    Ii(this, "retryAfterMs");
    Ii(this, "scope");
    this.name = "BnsBackoffError", this.retryAfterMs = n, this.scope = r;
  }
}
const A2 = (e) => {
  const t = fi(e).toLowerCase();
  return t.includes("429") || t.includes("too many requests") || t.includes("rate limit");
}, eN = (e) => {
  const n = fi(e).match(/\((\d{3})\)/);
  if (!n)
    return null;
  const r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}, tN = (e) => {
  const t = fi(e).toLowerCase();
  return t.includes("failed to fetch") || t.includes("networkerror") || t.includes("timeout") || t.includes("cors") || t.includes("access-control-allow-origin");
}, E2 = (e) => {
  if (e instanceof ic || A2(e) || tN(e))
    return !0;
  const t = eN(e);
  return t !== null && t >= 500 && t < 600;
}, km = /* @__PURE__ */ new Map(), nN = (e) => {
  var n;
  return ((n = e.split(":")[0]) == null ? void 0 : n.trim().toLowerCase()) || "default";
}, l0 = (e) => {
  const t = km.get(e);
  if (t)
    return t;
  const n = {
    failureCount: 0,
    failureWindowStart: 0,
    backoffUntil: 0,
    backoffMs: k2
  };
  return km.set(e, n), n;
}, Fh = (e) => Math.max(0, l0(e).backoffUntil - Date.now()), Am = (e) => Fh(e) > 0, rN = (e) => {
  const t = l0(e);
  t.failureCount = 0, t.failureWindowStart = 0, t.backoffUntil = 0, t.backoffMs = k2;
}, oN = (e, t) => {
  if (!E2(t))
    return;
  const n = l0(e), r = Date.now();
  r - n.failureWindowStart > WT && (n.failureWindowStart = r, n.failureCount = 0), n.failureCount += 1, !(n.failureCount < JT) && (n.failureCount = 0, n.failureWindowStart = r, !(r < n.backoffUntil) && (n.backoffUntil = r + n.backoffMs, n.backoffMs = Math.min(
    ZT,
    Math.floor(n.backoffMs * 1.6)
  )));
}, sN = (e, t, n) => {
  const r = t ? Math.max(n, qT) : n, s = Math.floor(Math.random() * KT);
  return r * Math.pow(2, e) + s;
};
let Rl = 0;
const Em = [], iN = async (e) => new Promise((t, n) => {
  const r = () => {
    Rl += 1, e().then(t).catch(n).finally(() => {
      Rl = Math.max(0, Rl - 1);
      const s = Em.shift();
      s && s();
    });
  };
  if (Rl < GT) {
    r();
    return;
  }
  Em.push(r);
}), u0 = async (e) => {
  var r;
  const t = nN(e.context);
  if (Am(t))
    throw new ic(Fh(t), t);
  let n = null;
  for (let s = 0; s <= df; s += 1) {
    if ((r = e.signal) != null && r.aborted)
      throw new Error("BNS request aborted");
    try {
      const o = await iN(e.task);
      return rN(t), o;
    } catch (o) {
      n = o;
      const i = A2(o);
      if (oN(t, o), (i || s >= df) && Dh("bns", "BNS request failed", {
        context: e.context,
        scope: t,
        attempt: s,
        rateLimited: i,
        error: fi(o)
      }), s >= df)
        break;
      const c = sN(s, i, YT);
      await QT(c);
    }
  }
  throw Dh("bns", "BNS request exhausted retries", {
    context: e.context,
    scope: t,
    error: fi(n)
  }), n && E2(n) && Am(t) ? new ic(Fh(t), t) : n instanceof Error ? n : new Error(fi(n));
}, zl = "bnsv2-api", $m = "hiro-names-api", ff = "explorer-html", Im = /\/address\/([A-Z0-9]{40,64})(?:[?"'/<#]|$)/gi, Lm = /"(?:address|owner|owner_address|principal)"\s*:\s*"([A-Z0-9.]+)"/gi, Cm = /\b(S[PTMN][A-Z0-9]{38})\b/g, $2 = (e) => e.replace(/\/+$/, ""), Di = (e) => {
  const t = e.trim();
  if (!t)
    return null;
  const n = t.split(".")[0] ?? t;
  return ui(n) ? n : null;
}, aN = (e) => {
  const t = /* @__PURE__ */ new Set();
  Im.lastIndex = 0;
  let n = null;
  for (; (n = Im.exec(e)) !== null; ) {
    const o = Di(n[1] ?? "");
    o && t.add(o);
  }
  Lm.lastIndex = 0;
  let r = null;
  for (; (r = Lm.exec(e)) !== null; ) {
    const o = Di(r[1] ?? "");
    o && t.add(o);
  }
  Cm.lastIndex = 0;
  let s = null;
  for (; (s = Cm.exec(e)) !== null; ) {
    const o = Di(s[1] ?? "");
    o && t.add(o);
  }
  return Array.from(t.values())[0] ?? null;
}, Uc = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : null, I2 = (e) => {
  const t = Uc(e);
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
    const i = Di(o);
    if (i)
      return i;
  }
  const r = (o) => {
    if (!o)
      return null;
    if (typeof o == "string") {
      const d = Di(o);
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
    const i = Uc(o);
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
      const h = Di(d);
      if (h)
        return h;
    }
    const u = i.addresses;
    if (Array.isArray(u))
      for (const d of u) {
        const h = Uc(d);
        if (!h || typeof h.address != "string")
          continue;
        const l = typeof h.network == "string" ? h.network.trim().toLowerCase() : "";
        if (l && l !== "stx" && l !== "stacks" && l !== "stacks-mainnet" && l !== "stacks-testnet")
          continue;
        const g = Di(
          h.address
        );
        if (g)
          return g;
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
}, L2 = async (e, t, n) => {
  const r = t.startsWith("/") ? t : `/${t}`, s = `${$2(e)}${r}`, o = await fetch(s, {
    method: "GET",
    headers: { accept: "application/json" },
    signal: n
  });
  if (o.status === 404)
    return { status: "not-found", json: null };
  if (!o.ok)
    throw new Error(`BNS API lookup failed (${o.status})`);
  return { status: "ok", json: await o.json() };
}, cN = async (e, t, n, r) => {
  const s = t.startsWith("/") ? t : `/${t}`, o = s.includes("?") ? "&" : "?", i = `${$2(e)}${s}${o}chain=${encodeURIComponent(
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
}, hu = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Map(), lN = (e) => {
  const t = Date.now(), n = hu.get(e);
  if (n) {
    if (t - n.updatedAt < vm)
      return n;
    hu.delete(e);
  }
  if (typeof window > "u" || !window.localStorage)
    return null;
  try {
    const r = window.localStorage.getItem(e);
    if (!r)
      return null;
    const s = JSON.parse(r);
    return !s || typeof s.updatedAt != "number" ? null : t - s.updatedAt >= vm ? (window.localStorage.removeItem(e), null) : (hu.set(e, s), s);
  } catch {
    return null;
  }
}, uN = (e, t) => {
  const n = { value: t, updatedAt: Date.now() };
  if (hu.set(e, n), !(typeof window > "u" || !window.localStorage))
    try {
      window.localStorage.setItem(e, JSON.stringify(n));
    } catch {
    }
}, dN = async (e, t) => {
  const n = hf.get(e);
  if (n)
    return n;
  const r = t().finally(() => hf.delete(e));
  return hf.set(e, r), r;
}, fN = async (e) => {
  let t = null;
  const n = b2(e.network);
  for (const r of n)
    try {
      const s = await u0({
        task: () => L2(
          r,
          `/v1/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${$m}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = I2(s.json);
      if (!o)
        continue;
      return {
        name: e.name,
        address: o,
        source: $m
      };
    } catch (s) {
      if (t = s, s instanceof ic)
        break;
    }
  if (t)
    throw t;
  return null;
}, hN = async (e) => {
  let t = null;
  const n = HT(e.network);
  for (const r of n)
    try {
      const s = await u0({
        task: () => L2(
          r,
          `/names/${encodeURIComponent(e.name)}`,
          e.signal
        ),
        context: `${zl}:name:${e.name}`,
        signal: e.signal
      });
      if (s.status === "not-found")
        continue;
      const o = Uc(s.json), i = Uc(o == null ? void 0 : o.data), c = i && typeof i.is_valid == "boolean" ? i.is_valid : !0, u = i && typeof i.revoked == "boolean" ? i.revoked : !1, d = o && typeof o.status == "string" ? o.status.trim().toLowerCase() : "";
      if (!c || u || d && d !== "active")
        return {
          name: e.name,
          address: null,
          source: zl
        };
      const h = I2(s.json);
      return h ? {
        name: e.name,
        address: h,
        source: zl
      } : {
        name: e.name,
        address: null,
        source: zl
      };
    } catch (s) {
      if (t = s, s instanceof ic)
        break;
    }
  if (t)
    throw t;
  return null;
}, pN = async (e) => {
  let t = null, n = !1;
  const r = MT(e.network);
  for (const s of r)
    try {
      const o = await u0({
        task: () => cN(
          s,
          `/name/${encodeURIComponent(e.name)}`,
          e.network,
          e.signal
        ),
        context: `${ff}:name:${e.name}`,
        signal: e.signal
      });
      if (o.status === "not-found") {
        n = !0;
        continue;
      }
      const i = aN(o.html);
      if (!i) {
        n = !0;
        continue;
      }
      if (!ui(i)) {
        Sm("bns", "Explorer name resolved to non-Stacks address", {
          name: e.name,
          address: i,
          source: ff
        }), n = !0;
        continue;
      }
      return {
        name: e.name,
        address: i,
        source: ff
      };
    } catch (o) {
      if (t = o, o instanceof ic)
        break;
      continue;
    }
  if (t)
    throw Sm("bns", "Explorer name lookup failed", {
      name: e.name,
      error: fi(t)
    }), t;
  return n ? { name: e.name, address: null, source: null } : { name: e.name, address: null, source: null };
}, gN = async (e) => {
  const t = v2(e.name);
  if (!t)
    return { name: e.name.trim(), address: null, source: null };
  const n = FT({
    network: e.network,
    kind: "name",
    value: t
  }), r = lN(n);
  return r ? r.value : dN(n, async () => {
    let s = null, o = null, i = null;
    try {
      s = await hN({
        name: t,
        network: e.network,
        signal: e.signal
      });
    } catch (c) {
      o = c;
    }
    if (!s)
      try {
        s = await fN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (c) {
        i = c;
      }
    if (!s)
      try {
        s = await pN({
          name: t,
          network: e.network,
          signal: e.signal
        });
      } catch (c) {
        throw o || i || c;
      }
    if (!s) {
      const c = o ?? i;
      throw c instanceof Error ? c : new Error(fi(c));
    }
    return uN(n, s), s;
  });
};
function yN(e, t, n = {}) {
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
const Tm = Object.freeze({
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
}), Nm = Object.freeze({ 139: "melophonic" });
function Bm(e, t = "") {
  const n = String(e);
  return Object.hasOwn(Tm, n) ? Tm[n] : Object.hasOwn(Nm, n) ? Nm[n] : t;
}
const _m = Object.freeze({ 139: "Subterranean (Extended Mix with Phil Hartnoll)", 312: "Smalltalk", 315: "Entertainment" });
function Mm(e, t = "") {
  return Object.hasOwn(_m, String(e)) ? _m[String(e)] : t;
}
const Cc = mC, mN = "Create a prefunded Xtrata radio gift batch", wN = (e) => ({
  domain: hr({ name: Gt(a0), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({
    purpose: Gt(mN),
    creator: Gt(e.creator),
    count: Fn(e.count),
    amount: Fn(BigInt(e.amount)),
    label: Gt(e.label),
    issued: Fn(e.issued),
    ...e.player ? { player: Gt(e.player) } : {}
  })
}), C2 = (e, t, n = fo) => Tn + BigInt(e) * Gn(n) + (t ? xd : 0n), bN = (e, t = fo) => Number((i0 - Tn - (e ? xd : 0n)) / Gn(t)), T2 = (e, t) => BigInt(e) * (t + Uu);
function SN(e, t, n, r = fo) {
  const s = n ? xd : 0n, o = t > Tn + s ? t - Tn - s : 0n, i = Number(o / Gn(r));
  return {
    plays: i,
    /** Of one copy: what goes to song holders, and what is network fee, if all its plays are used. */
    holders: BigInt(i) * Ou,
    fees: BigInt(i) * r,
    reserve: Tn,
    float: s,
    /** Network fee the treasury spends sending the copy (or refunding it). */
    sendFee: Uu,
    perCopy: t + Uu,
    total: T2(e, t)
  };
}
const xN = (e) => e >= i2 && e <= i0, vN = 90, Pm = [30, 90], kN = "Extend my prefunded Xtrata radio gift batches; no spending permission", AN = (e) => ({
  domain: hr({ name: Gt(a0), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({ purpose: Gt(kN), creator: Gt(e.creator), batch: Gt(e.batch), days: Fn(e.days), issued: Fn(e.issued) })
}), Dc = [
  { id: "diamond", name: "Diamond", min: 1e3, mark: "◆" },
  { id: "gold", name: "Gold", min: 500, mark: "★" },
  { id: "silver", name: "Silver", min: 250, mark: "✦" },
  { id: "bronze", name: "Bronze", min: 100, mark: "●" },
  { id: "classic", name: "Classic", min: 0, mark: "♪" }
], Vl = (e) => typeof e == "string" && Dc.some((t) => t.id === e), Fi = (e) => Dc.find((t) => t.id === e), EN = (e) => Dc.find((t) => e >= t.min) ?? Dc[Dc.length - 1];
function $N(e, t = fo) {
  return EN(e <= Tn ? 0 : Number((e - Tn) / Gn(t)));
}
const N2 = [
  { tier: "diamond", plays: 1e3, count: 5 },
  { tier: "gold", plays: 500, count: 10 },
  { tier: "silver", plays: 250, count: 20 },
  { tier: "bronze", plays: 100, count: 100 },
  { tier: "classic", plays: 50, count: 865 }
], IN = "1000 Players";
function d0(e = Cc) {
  const t = [];
  for (const n of N2) {
    const r = C2(n.plays, !1);
    for (let s = n.count; s > 0; s -= e) {
      const o = Math.min(s, e), i = t.length + 1;
      t.push({ n: i, tier: n.tier, plays: n.plays, count: o, label: `${IN} ${String(i).padStart(2, "0")}`, amount: r, deposit: T2(o, r) });
    }
  }
  return t;
}
const f0 = (e = d0()) => ({
  batches: e.length,
  players: e.reduce((t, n) => t + n.count, 0),
  deposit: e.reduce((t, n) => t + n.deposit, 0n),
  tiers: N2.map((t) => ({ id: t.tier, plays: t.plays, count: t.count }))
}), LN = 23 * 36e5, Hm = (e) => ["todo", "unpaid", "confirming", "touched", "live"].indexOf(e);
function CN(e, t) {
  const n = e.view;
  return (n == null ? void 0 : n.status) === "live" ? n.copies.waiting === e.count ? "live" : "touched" : e.txid ? "confirming" : t - e.at < LN ? "unpaid" : "todo";
}
function TN(e, t, n) {
  var c;
  const r = t.filter((u) => u.label === e.label && u.player === null && u.count === e.count && u.amount === e.amount.toString() && u.codes.length === e.count).map((u) => ({ b: u, state: CN(u, n) })).filter((u) => u.state !== "todo").sort((u, d) => Hm(d.state) - Hm(u.state) || d.b.at - u.b.at), s = r[0];
  if (!s) return { step: e, state: "todo", extras: 0, detail: "not made yet" };
  const o = (c = s.b.view) == null ? void 0 : c.copies, i = s.state === "live" ? `live · all ${e.count} waiting to be claimed` : s.state === "touched" ? `live, but only ${(o == null ? void 0 : o.waiting) ?? 0} of ${e.count} still waiting (${(o == null ? void 0 : o.claimed) ?? 0} claimed)` : s.state === "confirming" ? "paid · waiting for the payment to confirm" : "made · links saved · not paid yet";
  return { step: e, state: s.state, batch: s.b, extras: r.length - 1, detail: s.b.error ? `${i} (${s.b.error})` : i };
}
function Om(e, t, n = d0()) {
  var d;
  const r = n.map((h) => TN(h, e, t)), s = [];
  for (const h of r)
    h.extras && s.push(`Batch ${h.step.n} was made more than once. The extra ${h.extras === 1 ? "one is" : "ones are"} not part of the drop: leave ${h.extras === 1 ? "it" : "them"} unpaid, or if paid the money comes back when the copies run out.`), h.state === "touched" && s.push(`Batch ${h.step.n} has copies that are no longer waiting, so the wall would come up short.`);
  const o = r.every((h) => h.state === "live"), i = o ? r.flatMap((h) => h.batch.codes) : [], c = f0(n).players;
  o && new Set(i).size !== c && s.push(`The links do not add up: ${new Set(i).size} different links for ${c} players.`);
  const u = o && new Set(i).size === c;
  return { steps: r, next: ((d = r.find((h) => h.state === "todo")) == null ? void 0 : d.step) ?? null, done: r.filter((h) => h.state === "live").length, ready: u, codes: u ? i : [], problems: s };
}
function NN(e, t = d0()) {
  const n = e;
  if (!n || typeof n.total != "number") return { ok: !1, text: "The wall could not be read just now." };
  const r = f0(t);
  if (n.total === 0) return { ok: !1, text: "The wall is empty: nothing is loaded." };
  const s = n.total - (n.free ?? 0) - (n.held ?? 0) - (n.claimed ?? 0), o = r.tiers.map((d) => {
    var l;
    const h = (l = n.tiers) == null ? void 0 : l.find((g) => g.plays === d.plays);
    return { ...d, got: (h == null ? void 0 : h.total) ?? 0 };
  }), i = o.map((d) => `${d.got} ${Fi(d.id).name}`).join(", "), c = (n.tiers ?? []).filter((d) => !r.tiers.some((h) => h.plays === d.plays)), u = n.total === r.players && s === 0 && !!n.tiers && o.every((d) => d.got === d.count) && c.length === 0;
  return u ? { ok: u, text: `The wall holds ${n.total.toLocaleString("en-GB")} players: ${i}. ${n.claimed ?? 0} claimed so far${n.state === "paused" ? " · PAUSED" : ""}.` } : { ok: u, text: `The wall is not the 1,000 yet: ${n.total.toLocaleString("en-GB")} spots${n.tiers ? ` (${i}${c.length ? `, and ${c.reduce((d, h) => d + h.total, 0)} of another size` : ""})` : ""}${s ? `, ${s} no longer available` : ""}.` };
}
const Um = 1800, pf = /* @__PURE__ */ new Map();
async function B2(e) {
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
function BN(e, t, n, r, s) {
  const o = document.createElement("button");
  return o.type = "button", o.className = r, o.dataset.feedback = e, (() => {
    const c = pf.get(e), u = !!c && c.until > Date.now();
    o.textContent = u ? c.label : t, o.classList.toggle("is-done", u && c.ok), o.classList.toggle("is-failed", u && !c.ok);
  })(), o.onclick = async () => {
    const c = await n();
    if (c) {
      pf.set(e, { ...c, until: Date.now() + Um });
      for (const u of document.querySelectorAll("button[data-feedback]"))
        u.dataset.feedback === e && (u.textContent = c.label, u.classList.remove("is-done", "is-failed", "is-pop"), u.offsetWidth, u.classList.add(c.ok ? "is-done" : "is-failed", "is-pop"));
      setTimeout(() => {
        pf.delete(e), s();
      }, Um + 50);
    }
  }, o;
}
const qr = (e, t, n, r, s) => BN(e, t, async () => await B2(n()) ? { label: "Copied ✓", ok: !0 } : { label: "Copy failed", ok: !1 }, r, s);
function Ru() {
  var t;
  const e = window.XtrataRadioConnectStacks;
  e ? e() : (t = document.getElementById("radio-wallet-connect")) == null || t.click();
}
const Li = "xtrata.radio.gift.incoming.v1", Dm = (e) => "xtrata.radio.gift.mine.v1:" + e, Fm = (e) => "xtrata.radio.gift.batches.v1:" + e, ze = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Pn = (e, t, n = "") => {
  const r = ze("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Ec = (e, t) => {
  const n = document.createElement("option");
  return n.textContent = e, n.value = t, n;
}, Hr = (e) => io(e).replace(/\.?0+$/, "");
function _N(e) {
  let t = null;
  const n = (I) => [5e3, 1e4, 2e4, 3e4][I] ?? 6e4, r = (() => {
    try {
      const I = new URL(location.href), Y = new URLSearchParams(I.hash.slice(1)).get("gift") ?? I.searchParams.get("gift");
      return Y !== null && (I.searchParams.delete("gift"), history.replaceState(null, "", I.pathname + (I.search || ""))), lm(Y) ? Y : null;
    } catch {
      return null;
    }
  })(), s = (() => {
    try {
      const I = JSON.parse(e.store.get(Li) || "null");
      return lm(I == null ? void 0 : I.code) ? I.code : null;
    } catch {
      return null;
    }
  })(), o = r ?? s;
  if (o) {
    t = { code: o }, e.store.set(Li, JSON.stringify({ code: o, at: e.now() }));
    let I = 0;
    const Y = () => fetch("/radio/gift/status", { method: "POST", headers: { "content-type": "application/json" }, cache: "no-store", body: JSON.stringify({ code: o }), signal: AbortSignal.timeout(15e3) }).then(async (se) => {
      const J = await se.json().catch(() => ({}));
      if (se.status === 404) {
        e.store.set(Li, null), t = { ...t, error: (J == null ? void 0 : J.error) || "That gift link is not valid." }, e.changed();
        return;
      }
      if (!se.ok) throw new Error("busy");
      const te = J;
      t = { ...t, view: te, retry: void 0 }, ["claimed", "expired", "refunding", "refunded"].includes(te.status) && e.store.set(Li, null), e.changed();
    }).catch(() => {
      !t || t.view || (t = { ...t, retry: { text: "Still looking up your gift… the network is slow, trying again." } }, e.changed(), setTimeout(() => void Y(), n(I++)));
    });
    Y();
  }
  const i = () => !!(t != null && t.view) && t.view.status === "live" && !t.done, c = () => {
    const I = t == null ? void 0 : t.view;
    return !(I != null && I.player) || !i() ? null : { player: I.player, from: l(I), plays: kc(BigInt(I.amount)) };
  }, u = () => {
    const I = t == null ? void 0 : t.view;
    return !I || I.player || !i() ? null : { plays: kc(BigInt(I.amount)), from: I.from ? e.who(I.from) : null };
  }, d = () => {
    const I = t == null ? void 0 : t.code;
    if (!I) return [];
    const Y = `${location.origin}${location.pathname}#gift=${I}`;
    return [qr("gift-pass-on", "Copy the link to pass on", () => Y, "primary", e.changed)];
  }, h = () => {
    t = null, e.store.set(Li, null), e.changed();
  }, l = (I) => I.from ? e.who(I.from) : I.label ? `Xtrata Radio · ${I.label}` : "Xtrata Radio";
  let g = {};
  const b = (I) => {
    if (g.box) return g.box;
    const Y = ze("div", "", "ppp-gift-check");
    g.box = Y;
    const se = () => {
      const J = window.turnstile;
      !J || g.rendered || (g.rendered = !0, J.render(Y, { sitekey: I, callback: (te) => {
        g.token = te, e.changed();
      }, "expired-callback": () => {
        g.token = void 0;
      } }));
    };
    if (window.turnstile) se();
    else {
      const J = document.createElement("script");
      J.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", J.async = !0, J.onload = se, document.head.append(J);
    }
    return Y;
  }, v = (I) => {
    queueMicrotask(() => void I());
  };
  let x;
  async function L(I) {
    var J, te, Ee, ae, Se, Ie, ht, tt, mt;
    if (!t || t.claiming || !I.listening) return;
    const Y = !!((J = t.view) != null && J.player);
    if (Y && !I.root) return;
    t.claiming = !0, t.error = void 0, (te = e.claiming) == null || te.call(e, !0), e.changed();
    const se = async (Bt) => {
      const Ct = await fetch("/radio/gift/claim", {
        method: "POST",
        headers: { "content-type": "application/json" },
        cache: "no-store",
        signal: AbortSignal.timeout(3e4),
        body: JSON.stringify({ code: t.code, turnstile: g.token, ...Bt })
      });
      return { res: Ct, r: await Ct.json().catch(() => ({})) };
    };
    try {
      let Bt = 0, Ct = I.listening, dt;
      if (Y) {
        const hn = Number((Ee = await e.json("/radio/gift/slots?root=" + encodeURIComponent(I.root))) == null ? void 0 : Ee.next);
        if (!Number.isSafeInteger(hn) || hn < 1) throw new Error("Could not pick a wallet number for this album. Try again.");
        Bt = hn;
        for (let No = 0; ; No++) {
          const Fr = await e.album.bind(Bt);
          if (Ct = Fr.address, dt = await se({ wallet: Ct, binding: Fr }), dt.res.status === 409 && /just taken/.test(((ae = dt.r) == null ? void 0 : ae.error) || "") && No < 5) {
            Bt += 1;
            continue;
          }
          break;
        }
      } else dt = await se({ wallet: Ct });
      const { res: qt, r: Sn } = dt;
      if (qt.status === 503 && /sending another gift/.test((Sn == null ? void 0 : Sn.error) || "")) {
        t.waiting = !0, (Se = e.claiming) == null || Se.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.waiting = !1, e.changed());
        }, 12e3);
        return;
      }
      if (!qt.ok) {
        const hn = String((Sn == null ? void 0 : Sn.error) || "");
        if (qt.status === 404 || qt.status === 410 || qt.status === 409 && /already had a gift|brand-new|already have this album/.test(hn))
          throw e.store.set(Li, null), new Error(hn || "This gift cannot be opened.");
        if (qt.status === 429 || qt.status === 403 || qt.status === 400 && !/wallet number/i.test(hn)) throw new Error(hn || `Could not open the gift (${qt.status}).`);
        const Fr = /topping up/.test(hn) ? "Your gift is waiting for the gift fund to be topped up. It arrives by itself once it is: you can leave this page open." : /not paid for yet/.test(hn) ? "Your gift is waiting for its sender’s payment to confirm. It arrives by itself once it does." : /being sent to another wallet/.test(hn) ? "Your gift is busy for a moment. Checking again…" : "Still sending your gift… the network is slow, trying again.";
        throw Object.assign(new Error(Fr), { retry: !0, slow: /topping up|not paid for yet/.test(hn) });
      }
      t.done = !0, e.store.set(Li, null), Y ? await e.album.arrived(Bt, Ct, Sn.txid, BigInt(Sn.amount)) : e.giftSent(Sn.txid, BigInt(Sn.amount));
    } catch (Bt) {
      const Ct = Bt, dt = Ct.name === "TypeError" || Ct.name === "AbortError" || Ct.name === "TimeoutError" || /wallet number/i.test(Ct.message);
      if (Ct.retry || dt) {
        const qt = t.tries ?? 0;
        t.tries = qt + 1, t.retry = { text: Ct.retry ? Ct.message : "Still sending your gift… the network is slow, trying again." }, (Ie = e.claiming) == null || Ie.call(e, !0), clearTimeout(x), x = setTimeout(() => {
          t && (t.retry = void 0, e.changed());
        }, Ct.slow ? 6e4 : n(qt));
      } else
        t.error = Ct.message, (ht = e.claiming) == null || ht.call(e, !1);
      g.token = void 0;
      try {
        (mt = (tt = window.turnstile) == null ? void 0 : tt.reset) == null || mt.call(tt, g.box);
      } catch {
      }
    } finally {
      t.claiming = !1, e.changed();
    }
  }
  let j = null;
  function H(I) {
    if (!I.listening || !I.depositPending || I.step !== "fund")
      return j = null, [];
    if (!j || j.wallet !== I.listening || e.now() - j.at > 3e4) {
      const se = I.listening;
      j = { ...(j == null ? void 0 : j.wallet) === se ? j : {}, wallet: se, at: e.now() }, e.json("/radio/gift/for?wallet=" + encodeURIComponent(se)).then((J) => {
        var te, Ee;
        (j == null ? void 0 : j.wallet) === se && (j.state = (te = J == null ? void 0 : J.gift) == null ? void 0 : te.state, j.problem = ((Ee = J == null ? void 0 : J.gift) == null ? void 0 : Ee.problem) ?? null, e.changed());
      }).catch(() => {
      });
    }
    if (!(j.state === "sending" && j.problem)) return [];
    const Y = ze("p", "🎁 Your gift is taking a little longer than usual to go out. It is retried automatically: no need to do anything.", "ppp-warn");
    return Y.title = `Network reply: ${j.problem}`, [Y];
  }
  function $(I, Y, se = !1) {
    var Ie, ht;
    const J = Y.player, te = BigInt(Y.amount), Ee = se ? [] : [ze("p", `🎁 ${l(Y)} sent you “${J.title}”${J.subtitle ? ` by ${J.subtitle}` : ""}: ${Ur(J).length} ${Ur(J).length === 1 ? "song" : "songs"} and ${kc(te).toLocaleString()} plays of on-chain music.`, "ppp-gift")];
    if (!(!!I.root && ["fund", "ready", "over", "link"].includes(I.step))) {
      if (se) return Ee;
      if (Ee.push(ze("p", I.step === "intro" ? "Tap below and use your face or fingerprint. Your album arrives in a few seconds." : I.step === "locked" ? "Unlock your player and the album arrives." : "Open your player and the album arrives.", "ppp-mute")), I.step === "intro") {
        const tt = document.createElement("details");
        tt.className = "ppp-how";
        const mt = document.createElement("summary");
        mt.textContent = "How does this work?", tt.append(mt, ze("p", "Your device makes a passkey: a private key that never leaves it, and that works as your wallet on Stacks. Each album goes into its own numbered wallet under that passkey, so you can keep as many albums as you like.", "ppp-mute")), Ee.push(tt);
      }
      return Ee;
    }
    if (I.walletCannotAlbums)
      return Ee.push(ze("p", "The listening wallet box is still updating. The album arrives as soon as it has: reload in a few minutes.", "ppp-warn")), Ee;
    const Se = (ht = (Ie = I.gate) == null ? void 0 : Ie.gifts) == null ? void 0 : ht.turnstileSiteKey;
    return Se && !g.token ? Ee.push(ze("p", "One quick check and it is yours:", "ppp-mute"), b(Se)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => L(I)), Ee.push(...V(I, "Sending your album…")), Ee;
  }
  function V(I, Y) {
    const se = [];
    return t.claiming || t.waiting ? se.push(ze("p", t.waiting ? "Another gift is on its way out first. Yours is next…" : Y, "ppp-cyan")) : t.retry && se.push(ze("p", t.retry.text, "ppp-warn"), Pn("Try now", () => {
      clearTimeout(x), t.retry = void 0, L(I);
    }, "quiet")), t.error && /already have this album/i.test(t.error) ? se.push(ze("p", "You already have this album: it is in Your albums. This copy is still free, so pass it on to a friend who would love it.", "ppp-mute"), ...d(), Pn("Forget this gift link here", h, "quiet")) : t.error && se.push(ze("p", t.error, "ppp-bad"), Pn("Try again", () => {
      t.error = void 0, L(I);
    })), se;
  }
  const O = (I) => {
    var Y;
    return !!t && !t.done && !t.error && i() && !!I.listening && // A claim that is running (or waiting its turn, or retrying) is always a gift on its way, even for a wallet that
    // is already linked or has history: it is receiving the gift right now, so it must not read as empty.
    (!!(t.claiming || t.waiting || t.retry) || !I.linked && !I.creditedTo && (I.createdHere || I.brandNew || !!((Y = t.view) != null && Y.player)) && (I.balance ?? 0n) === 0n && !I.entries.length);
  };
  function D(I, Y = {}) {
    var Ct, dt, qt, Sn;
    const se = H(I);
    if (!t || ["off", "elsewhere"].includes(I.step)) return se;
    const J = t.view;
    if (t.error && !J) return [ze("p", `🎁 ${t.error}`, "ppp-warn")];
    if (!J) return [ze("p", t.retry ? `🎁 ${t.retry.text}` : "🎁 Checking your gift…", t.retry ? "ppp-warn" : "ppp-mute")];
    if (t.done) return se;
    if (J.status === "claimed" || J.status === "claiming") return [ze("p", "🎁 This gift link has already been used.", "ppp-mute")];
    if (["expired", "refunding", "refunded"].includes(J.status)) return [ze("p", "🎁 This gift link has expired.", "ppp-mute")];
    if (J.status === "pending-deposit") return [ze("p", `🎁 ${l(J)} is still sending this gift. Check back in a few minutes.`, "ppp-warn")];
    if (J.player) return [...$(I, J, !!Y.bare), ...se];
    const te = !!I.listening && (!(I.createdHere || I.brandNew) || !!I.linked || !!I.creditedTo || (I.balance ?? 0n) > 0n || I.entries.length > 0), Ee = te ? ((Ct = e.claimNew) == null ? void 0 : Ct.call(e, I)) ?? null : null, ae = Ee ? ((dt = e.replaceOld) == null ? void 0 : dt.call(e, I)) ?? null : null;
    if (Ee && ae)
      return [
        ze("p", "🎁 A free player is waiting, and this device already has a player you made before. Replace the old one to end up with a single player that has 24 backup words: its balance is sent back first, then it is removed from this device. Or keep both as two separate players.", "ppp-mute"),
        Pn("Replace your old player", ae, "primary"),
        Pn("Keep both players", Ee, "quiet"),
        Pn("Not now", h, "quiet")
      ];
    if (Ee)
      return [
        ze("p", "🎁 This device already has a player you made before. You can claim this free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is; you can switch between them with “Use a different listening wallet”.", "ppp-mute"),
        Pn("Claim it as a new player", Ee, "primary"),
        Pn("Not now", h, "quiet")
      ];
    if (te)
      return [ze("p", "🎁 You already have a player, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", h, "quiet")];
    const Se = BigInt(J.amount), Ie = kc(Se).toLocaleString(), ht = ze(
      "p",
      `🎁 ${l(J)} sent you ${Hr(Se)} STX of on-chain music: about ${Ie} paid plays.`,
      "ppp-gift"
    ), tt = Y.bare ? [] : [ht], mt = !!I.listening && (I.createdHere || I.brandNew) && !I.linked && !I.creditedTo && I.step === "fund" && (I.balance ?? 1n) === 0n && !I.depositPending && !I.entries.length, Bt = (Sn = (qt = I.gate) == null ? void 0 : qt.gifts) == null ? void 0 : Sn.turnstileSiteKey;
    return mt ? (Bt && !g.token ? tt.push(ze("p", "One quick check and it is yours:", "ppp-mute"), b(Bt)) : !t.claiming && !t.error && !t.waiting && !t.retry && v(() => L(I)), tt.push(...V(I, "Sending your gift…"))) : I.step === "intro" ? Y.bare || tt.push(ze("p", "Tap below and use your face or fingerprint. Your gift arrives in a few seconds.", "ppp-mute")) : I.listening && I.linked ? tt.push(ze("p", "You already have a player linked to your Stacks wallet, so this free one is for someone new. Know a friend who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", h, "quiet")) : I.listening && (I.balance ?? 0n) > 0n && tt.push(ze("p", "Your player already has plays, so this free one is for someone new. Know a friend or someone in your family who loves music? Pass it on and bring them in.", "ppp-mute"), ...d(), Pn("Forget this gift link here", h, "quiet")), tt;
  }
  async function ue(I, Y, se) {
    var J;
    try {
      const te = await e.json("/radio/gift/for?wallet=" + encodeURIComponent(I));
      if ((J = te == null ? void 0 : te.gift) != null && J.returnTo) return { ok: !0, funder: te.gift.returnTo, txId: te.gift.txid ?? void 0, amount: te.gift.amount, distinct: 1 };
    } catch {
      if (se) return { ok: !1 };
    }
    return Y();
  }
  const ne = ze("div", "", "ppp-gift-fold");
  let ee = 250000n, w = "", E = "";
  const R = (I) => {
    try {
      const Y = JSON.parse(e.store.get(Dm(I)) || "[]");
      return Array.isArray(Y) ? Y : [];
    } catch {
      return [];
    }
  }, U = (I, Y) => e.store.set(Dm(I), JSON.stringify(Y.slice(0, 50)));
  async function W(I) {
    const Y = R(I);
    for (const se of Y)
      if (!(se.view && ["claimed", "refunded", "expired"].includes(se.view.status)))
        try {
          se.view = !se.view || se.view.status === "pending-deposit" ? await e.json("/radio/gift/confirm", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: se.id, ...se.txid ? { txid: se.txid } : {} }) }) : await e.json("/radio/gift?id=" + se.id), se.error = void 0;
        } catch (J) {
          se.error = J.message;
        }
    U(I, Y), e.changed();
  }
  async function Q(I) {
    if (w) return;
    w = "Starting your gift…", E = "", e.changed();
    let Y = null;
    try {
      Y = await e.json("/radio/gift/create", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gifter: I, amount: ee.toString() }) });
      const se = R(I);
      se.unshift({ id: Y.id, code: Y.code, amount: ee.toString(), at: e.now() }), U(I, se), w = "Approve the gift in your wallet…", e.changed();
      const J = await e.pay(I, Y.depositTo, BigInt(Y.deposit), Y.memo), te = R(I), Ee = te.find((ae) => ae.id === Y.id);
      Ee && (Ee.txid = J, Ee.view = { status: "pending-deposit", amount: ee.toString(), source: "friend", from: I, label: "", expires: 0 }), U(I, te), E = "Sent ✓ Your link works as soon as the payment confirms (a few minutes).", W(I);
    } catch (se) {
      E = se.message || "Not sent.";
    } finally {
      w = "", e.changed();
    }
  }
  const ge = (I) => "xtrata.radio.gift.players.v1:" + I, Le = (I) => {
    try {
      const Y = JSON.parse(e.store.get(ge(I)) || "[]");
      return Array.isArray(Y) ? Y.filter((se) => se && /^[0-9a-f]{16}$/.test(se.id)) : [];
    } catch {
      return [];
    }
  };
  async function Je(I, Y) {
    var se;
    if (!w) {
      w = "Checking the player…", E = "", e.changed();
      try {
        const J = Y.tracks.split(/[\s,]+/).filter(Boolean).map((tt) => Number(tt.replace(/^#/, ""))), te = (Y.explicit ?? "").split(/[\s,]+/).map((tt) => tt.replace(/^#/, "")).filter(Boolean).map(Number), Ee = a2({ title: Y.title.trim(), subtitle: Y.subtitle.trim(), tracks: J, cover: (se = Y.cover) != null && se.trim() ? Number(Y.cover.trim().replace(/^#/, "")) : null, ...te.length ? { explicit: te } : {} });
        w = "Sign in your wallet…", e.changed();
        const ae = { admin: I, hash: c2(Ee), issued: e.now() }, Se = await e.sign(I, SC(ae));
        w = "Making the player…", e.changed();
        const Ie = await e.json("/radio/gift/player", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ definition: Ee, request: ae, signature: Se }) }), ht = Le(I).filter((tt) => tt.id !== Ie.id);
        ht.unshift({ id: Ie.id, title: Ie.title, tracks: Ie.tracks }), e.store.set(ge(I), JSON.stringify(ht.slice(0, 30))), E = `${Ie.existing ? "That player already exists" : "Player made"} ✓ “${Ie.title}” · ${Ie.tracks} songs. Pick it below for a batch.`;
      } catch (J) {
        E = J.message || "Not made.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const N = (I, Y) => yC(I || location.origin + "/radio.html", Y), M = (I) => {
    try {
      const Y = JSON.parse(e.store.get(Fm(I)) || "[]");
      return Array.isArray(Y) ? Y.filter((se) => se && /^[0-9a-f]{16}$/.test(se.id) && Array.isArray(se.codes)) : [];
    } catch {
      return [];
    }
  }, ce = (I, Y) => e.store.set(Fm(I), JSON.stringify([...Y.filter((se) => se.codes.length), ...Y.filter((se) => !se.codes.length)].slice(0, 80))), _e = (I) => !!I.view && I.view.status === "live" && I.view.copies.waiting + I.view.copies.claiming + I.view.copies.refunding === 0, Be = (I, Y) => e.json(I, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Y) });
  let Ze = 0;
  async function Yt(I) {
    const Y = M(I);
    for (const J of Y)
      if (!_e(J))
        try {
          J.view = !J.view || J.view.status === "pending-deposit" ? await Be("/radio/gift/batch/confirm", { id: J.id, ...J.txid ? { txid: J.txid } : {} }) : await e.json("/radio/gift/batch?id=" + J.id), J.error = void 0;
        } catch (te) {
          J.error = te.message;
        }
    try {
      const J = await e.json("/radio/gift/batches?creator=" + encodeURIComponent(I));
      for (const te of (J == null ? void 0 : J.batches) ?? []) {
        const Ee = Y.find((ae) => ae.id === te.id);
        if (Ee) {
          Ee.error || (Ee.view = te);
          continue;
        }
        Y.push({ id: te.id, codes: [], count: te.count, amount: te.amount, label: te.label, player: te.player, depositTo: "", deposit: te.deposit, memo: te.memo, at: 0, view: te });
      }
    } catch {
    }
    const se = /* @__PURE__ */ new Map();
    for (const J of M(I)) (!se.has(J.id) || J.codes.length > se.get(J.id).codes.length) && se.set(J.id, J);
    for (const J of Y) {
      const te = se.get(J.id);
      te ? se.set(J.id, { ...te, view: J.view ?? te.view, error: J.error, txid: te.txid ?? J.txid, codes: te.codes.length >= J.codes.length ? te.codes : J.codes, depositTo: te.depositTo || J.depositTo }) : se.set(J.id, J);
    }
    ce(I, [...se.values()]), e.changed();
  }
  async function et(I, Y) {
    const se = M(I).find((J) => J.id === Y);
    if (!(!se || !se.depositTo || w)) {
      w = "Approve the payment in your wallet…", E = "", e.changed();
      try {
        const J = await e.pay(I, se.depositTo, BigInt(se.deposit), se.memo), te = M(I), Ee = te.find((ae) => ae.id === Y);
        Ee && (Ee.txid = J), ce(I, te), E = "Paid ✓ Your links work as soon as the payment confirms (a few minutes).", w = "", Yt(I);
      } catch (J) {
        E = `${/cancel/i.test(J.message) ? "Payment cancelled." : J.message || "Not paid."} Your links are saved below. Tap Pay now when you are ready.`;
      } finally {
        w = "", e.changed();
      }
    }
  }
  async function ve(I, Y, se, J) {
    if (w) return;
    if (!Y.ok) {
      E = Y.reason, e.changed();
      return;
    }
    w = "Sign in your wallet…", E = "", e.changed();
    let te = null;
    try {
      const Ee = { creator: I, count: Y.count, amount: Y.amount.toString(), label: se, issued: e.now(), ...J ? { player: J } : {} }, ae = await e.sign(I, wN(Ee));
      w = "Making your links…", e.changed(), te = await Be("/radio/gift/batch", { request: Ee, signature: ae });
      const Se = M(I);
      Se.unshift({ id: te.id, codes: te.codes, count: Y.count, amount: te.amount, label: se, player: J ?? null, depositTo: te.depositTo, deposit: te.deposit, memo: te.memo, at: e.now() }), ce(I, Se);
    } catch (Ee) {
      E = Ee.message || "Not made.", w = "", e.changed();
      return;
    }
    w = "", e.changed(), await et(I, te.id);
  }
  async function Ne(I, Y, se) {
    if (!w) {
      w = "Sign in your wallet (nothing is spent)…", E = "", e.changed();
      try {
        const J = { creator: I, batch: Y, days: se, issued: e.now() }, te = await e.sign(I, AN(J));
        w = "Extending…", e.changed();
        const Ee = await Be("/radio/gift/batch/extend", { request: J, signature: te }), ae = M(I);
        for (const Se of (Ee == null ? void 0 : Ee.batches) ?? []) {
          const Ie = ae.find((ht) => ht.id === Se.id);
          Ie && (Ie.view = Se, Ie.error = void 0);
        }
        ce(I, ae), E = Ee != null && Ee.extended ? `Extended ✓ ${Ee.extended === 1 ? "That batch has" : `${Ee.extended} batches have`} ${se} more days.` : "There was nothing live to extend.";
      } catch (J) {
        E = /cancel/i.test(J.message || "") ? "Cancelled. Nothing changed." : J.message || "Not extended.";
      } finally {
        w = "", e.changed();
      }
    }
  }
  const he = (I) => Math.max(0, Math.ceil((I - e.now()) / 864e5));
  function de(I, Y) {
    const se = Y.filter((Ee) => {
      var ae;
      return ((ae = Ee.view) == null ? void 0 : ae.status) === "live" && Ee.view.copies.waiting > 0;
    });
    if (!se.length) return null;
    const J = Math.min(...se.map((Ee) => Ee.view.expires)), te = ze("p", "", "ppp-batch-extend");
    te.append(ze("span", `${se.length} live ${se.length === 1 ? "batch" : "batches"} · the first runs out in ${he(J)} days. Extend ${se.length === 1 ? "it" : "them all"}: `));
    for (const Ee of Pm) {
      const ae = Pn(`+${Ee} days`, () => void Ne(I, "all", Ee), "tiny");
      ae.disabled = !!w, te.append(ae);
    }
    return te;
  }
  const A = () => P(!!ft.value, rn.value, rt.value);
  function P(I, Y, se) {
    const J = Y === "max" ? bN(I) : Number(Y), te = C2(J, I), Ee = Number(se);
    return !Number.isInteger(Ee) || Ee < 1 || Ee > Cc ? { ok: !1, reason: `Make 1 to ${Cc} copies at a time.`, album: I, plays: J, amount: te, count: Ee } : xN(te) ? { ok: !0, reason: "", album: I, plays: J, amount: te, count: Ee, bill: SN(Ee, te, I) } : { ok: !1, reason: "Each copy must be 0.01 to 1 STX.", album: I, plays: J, amount: te, count: Ee };
  }
  const X = () => {
    var I;
    return ((I = e.batchDays) == null ? void 0 : I.call(e)) ?? vN;
  }, ye = (I = A()) => {
    if (!I.ok) return I.reason;
    const Y = I.bill;
    return `Each copy: ${I.plays.toLocaleString()} paid plays (${Hr(Y.holders)} to song holders, ${Hr(Y.fees)} network fees)${I.album ? `, ${Hr(Y.float)} for the album’s likes` : ""}, ${Hr(Y.reserve)} kept so a listener can return what is left, + ${Hr(Y.sendFee)} to send it = ${Hr(Y.perCopy)} STX. ${I.count} copies = ${Hr(Y.total)} STX, paid now in one payment. Copies nobody claims within ${X()} days come back to you, and you can extend that at any time.`;
  }, be = (I, Y) => Y.codes.map((se) => N(I, se)), Xe = ze("input");
  Xe.type = "range", Xe.min = String(i2), Xe.max = String(i0), Xe.step = "10000", Xe.value = String(ee), Xe.setAttribute("aria-label", "Gift amount");
  const at = ze("p", "", "ppp-gift-amount"), Ye = Pn("", () => {
    const I = e.main();
    I && Q(I);
  }, "primary"), $e = () => {
    at.textContent = qe(), Ye.textContent = `Gift ${Hr(ee)} STX`;
  };
  Xe.oninput = () => {
    ee = BigInt(Xe.value), $e();
  };
  const qe = () => `${Hr(ee)} STX · about ${kc(ee).toLocaleString()} paid plays · you pay ${Hr(ee + Uu)} STX with the network fee`;
  $e();
  const Fe = ze("input");
  Fe.maxLength = 60, Fe.placeholder = "Title, e.g. Proof of Sound", Fe.setAttribute("aria-label", "Player title");
  const It = ze("input");
  It.maxLength = 80, It.placeholder = "Artist (optional)", It.setAttribute("aria-label", "Player subtitle");
  const Mt = ze("textarea");
  Mt.rows = 3, Mt.placeholder = "Radio song numbers in play order, e.g. 1021, 1022, 1023", Mt.setAttribute("aria-label", "Songs");
  const xt = ze("input");
  xt.placeholder = "Explicit songs (optional): their numbers, e.g. 1022. Never played unless asked for, with a warning", xt.setAttribute("aria-label", "Explicit songs");
  const gt = ze("input");
  gt.inputMode = "numeric", gt.placeholder = "Cover inscription number (optional), shown when the album loads", gt.setAttribute("aria-label", "Cover inscription");
  const ft = ze("select");
  ft.setAttribute("aria-label", "Batch album");
  const rn = ze("select");
  rn.setAttribute("aria-label", "Plays per copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...sf])].sort((Y, se) => Y - se)) rn.append(Ec(`${I.toLocaleString()} plays`, String(I)));
  rn.append(Ec("Max (1 STX)", "max")), rn.value = String(sf[0]);
  const rt = ze("input");
  rt.type = "number", rt.min = "1", rt.max = String(Cc), rt.value = "10", rt.setAttribute("aria-label", "Copies");
  const _ = ze("input");
  _.maxLength = 40, _.placeholder = "Label, e.g. Opera launch", _.setAttribute("aria-label", "Batch label");
  const oe = ze("p", "", "ppp-mute"), Z = () => {
    oe.textContent = ye();
  };
  for (const I of [ft, rn, rt])
    I.oninput = Z, I.onchange = Z;
  Z();
  let k = null, C = 0;
  async function q() {
    C = e.now();
    try {
      k = NN(await e.json("/radio/giveaway/players"));
    } catch {
      k = { ok: !1, text: "The wall could not be read just now." };
    }
    e.changed();
  }
  const re = (I, Y) => {
    var J;
    if (((J = Om(M(I), e.now()).next) == null ? void 0 : J.n) !== Y.n) {
      E = "That batch is already made. Check again.", e.changed();
      return;
    }
    ve(I, P(!1, String(Y.plays), String(Y.count)), Y.label);
  };
  function fe(I) {
    var ae;
    const Y = Om(M(I), e.now()), se = f0(), J = ze("div", "", "ppp-drop");
    J.append(
      ze("p", `The ${se.players.toLocaleString("en-GB")} players (admin) · ${Y.done} of ${se.batches} batches live`, "ppp-cyan"),
      ze("p", `${se.tiers.map((Se) => `${Se.count} ${Fi(Se.id).name}`).join(", ")}. ${se.batches} batches, ${Hr(se.deposit)} STX in all, paid from this wallet. One batch at a time, top to bottom: each is a signature, then a payment. The links are saved on this device the moment they are made, so make every batch in this browser.`, "ppp-mute")
    );
    const te = ze("ol", "", "ppp-gift-list ppp-drop-steps");
    for (const Se of Y.steps) {
      const Ie = ze("li"), ht = Se.state === "live" ? "✓" : Se.state === "touched" ? "!" : Se.state === "todo" ? "○" : "…";
      if (Ie.append(ze("span", `${ht} ${Se.step.n}. ${Fi(Se.step.tier).name} · ${Se.step.count} × ${Se.step.plays.toLocaleString("en-GB")} plays · ${Hr(Se.step.deposit)} STX`, "t"), ze("span", Se.detail, Se.state === "live" ? "ppp-ok" : Se.state === "touched" ? "ppp-warn" : "ppp-mute")), Se.state === "todo" && ((ae = Y.next) == null ? void 0 : ae.n) === Se.step.n) {
        const tt = Pn("Sign and pay", () => re(I, Se.step), "tiny");
        tt.disabled = !!w, Ie.append(tt);
      }
      if (Se.state === "unpaid" && Se.batch) {
        const tt = Pn("Pay now", () => void et(I, Se.batch.id), "tiny");
        tt.disabled = !!w, Ie.append(tt);
      }
      te.append(Ie);
    }
    J.append(te);
    for (const Se of Y.problems) J.append(ze("p", Se, "ppp-warn"));
    Y.ready ? J.append(
      ze("p", `All ${se.batches} batches are live: ${Y.codes.length.toLocaleString("en-GB")} links, none claimed. Copy them, then in Terminal (in the xtrata-2.0 folder) run:  node scripts/load-players-wall.mjs`, "ppp-ok"),
      qr("drop-copy", `Copy the ${Y.codes.length.toLocaleString("en-GB")} links`, () => Y.codes.join(`
`), "tiny", e.changed)
    ) : J.append(ze("p", "The links can be copied for the wall once every batch is live.", "ppp-mute")), e.now() - C > 6e4 && q(), k && J.append(ze("p", k.text, k.ok ? "ppp-ok" : "ppp-mute"));
    const Ee = Pn("Check again", () => {
      Ze = e.now(), Yt(I), q();
    }, "tiny");
    return Ee.disabled = !!w, J.append(Ee), J;
  }
  function Ae(I, Y, se) {
    const J = Y.view, te = J == null ? void 0 : J.copies, Ee = Y.error ? Y.error : !J || J.status === "pending-deposit" ? Y.txid ? "payment confirming…" : "waiting for your payment" : `${te.claimed} of ${J.count} claimed${te.refunding + te.refunded ? ` · ${te.refunded} refunded${te.refunding ? `, ${te.refunding} on their way` : ""}` : ""}`, ae = ze("li");
    if (ae.append(ze("span", `${Y.label || "Batch"} · ${Y.count} × ${Hr(BigInt(Y.amount))} STX`, "t"), ze("span", Ee, "ppp-mute")), !Y.txid && Y.depositTo && (!J || J.status === "pending-deposit") && ae.append(Pn("Pay now", () => void et(I, Y.id), "tiny")), (J == null ? void 0 : J.status) === "live" && te.waiting > 0) {
      ae.append(ze("span", `${he(J.expires)} days left`, "ppp-mute"));
      for (const Se of Pm) {
        const Ie = Pn(`+${Se}`, () => void Ne(I, Y.id, Se), "tiny");
        Ie.title = `Extend this batch by ${Se} days (a signature, no payment)`, Ie.setAttribute("aria-label", `Extend ${Y.label || "this batch"} by ${Se} days`), Ie.disabled = !!w, ae.append(Ie);
      }
    }
    if (Y.codes.length && (J == null ? void 0 : J.status) === "live") {
      const Se = be(se, Y);
      ae.append(
        qr("batch-copy:" + Y.id, "Copy all links", () => Se.join(`
`), "tiny", e.changed),
        qr("batch-csv:" + Y.id, "Copy as CSV", () => ["copy,link", ...Se.map((Ie, ht) => `${ht + 1},${Ie}`)].join(`
`), "tiny", e.changed)
      );
    } else Y.codes.length || ae.append(ze("span", "links were made on another device", "ppp-mute"));
    return ae;
  }
  const le = ze("select");
  le.setAttribute("aria-label", "Plays in each copy");
  for (const I of [.../* @__PURE__ */ new Set([50, 100, 250, ...sf])].sort((Y, se) => Y - se)) le.append(Ec(`${I.toLocaleString()} plays`, String(I)));
  le.value = "50";
  const ke = ze("input");
  ke.type = "number", ke.min = "1", ke.max = String(Cc), ke.value = "10", ke.setAttribute("aria-label", "How many copies");
  const Pe = ze("input");
  Pe.maxLength = 40, Pe.placeholder = "A note recipients see, e.g. Launch week (optional)", Pe.setAttribute("aria-label", "Note for recipients");
  const pe = ze("p", "", "ppp-mute");
  function Ce(I, Y, se) {
    const J = () => P(!0, le.value, ke.value), te = () => {
      pe.textContent = ye(J());
    };
    for (const mt of [le, ke])
      mt.oninput = te, mt.onchange = te;
    te();
    const Ee = () => (Pe.value.trim() || Y.title).replace(/[^ -~]/g, "").slice(0, 40), ae = Pn("Sign, pay and make links", () => {
      ve(I, J(), Ee(), Y.id);
    }, "primary");
    ae.disabled = !!w;
    const Se = (mt, Bt) => {
      const Ct = ze("label", mt);
      return Ct.append(Bt), Ct;
    }, Ie = [
      ze("p", "Each copy is a link. Whoever opens it gets this album with its own plays, paid for by you. You pay for every copy now, in one payment; copies nobody claims come back to you when their time runs out, and you can extend that.", "ppp-mute"),
      Se("Plays in each ", le),
      Se("Copies ", ke),
      Pe,
      pe,
      ae
    ];
    e.now() - Ze > 3e4 && (Ze = e.now(), Yt(I));
    const ht = M(I).filter((mt) => mt.player === Y.id);
    if (ht.length) {
      const mt = ze("ul", "", "ppp-gift-list");
      for (const Bt of ht.slice(0, 10)) mt.append(Ae(I, Bt, se));
      Ie.push(mt);
    }
    const tt = de(I, M(I));
    return tt && Ie.push(tt), w && Ie.push(ze("p", w, "ppp-cyan")), E && Ie.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), Ie;
  }
  function ot(I) {
    var te, Ee;
    const Y = (te = I.gate) == null ? void 0 : te.gifts;
    if (!(Y != null && Y.enabled) || !Y.admin || ["off", "elsewhere", "unsupported"].includes(I.step)) return null;
    const se = e.main(), J = [ze("p", "Make an album and fund copies of it to give away.", "ppp-mute")];
    if (!se)
      J.push(ze("p", "Connect a Stacks wallet (Xverse or Leather) to make albums."), Pn("Connect Stacks wallet", Ru, "primary"));
    else if (Y.admin) {
      const ae = ze("div", "", "ppp-gift-admin"), Se = (Bt, Ct) => {
        const dt = ze("label", Bt);
        return dt.append(Ct), dt;
      }, Ie = Le(se);
      ae.append(
        ze("p", "Gift players (admin) · an album that comes with the gift", "ppp-cyan"),
        Fe,
        It,
        Mt,
        gt,
        xt,
        Pn("Sign and make player", () => void Je(se, { title: Fe.value, subtitle: It.value, tracks: Mt.value, cover: gt.value, explicit: xt.value }))
      );
      const ht = Pn("Sign, pay and make links", () => {
        ve(se, A(), _.value.trim(), ft.value || void 0);
      });
      ht.disabled = !!w;
      const tt = ft.value;
      ft.replaceChildren(Ec("No album (starter copies)", ""), ...Ie.map((Bt) => Ec(`${Bt.title} · ${Bt.tracks} songs`, Bt.id))), Ie.some((Bt) => Bt.id === tt) && (ft.value = tt), Z(), ae.append(
        ze("p", `Prefunded batch (admin) · you pay up front, unclaimed copies come back to you after ${X()} days unless you extend`, "ppp-cyan"),
        Se("Album ", ft),
        Se("Plays each ", rn),
        Se("Copies ", rt),
        _,
        oe,
        ht
      ), e.now() - Ze > 3e4 && (Ze = e.now(), Yt(se));
      const mt = M(se);
      if (mt.length) {
        const Bt = ze("ul", "", "ppp-gift-list");
        for (const dt of mt.slice(0, 20)) Bt.append(Ae(se, dt, ((Ee = I.gate) == null ? void 0 : Ee.radioUrl) ?? null));
        ae.append(Bt);
        const Ct = de(se, mt);
        Ct && ae.append(Ct);
      }
      ae.append(fe(se)), J.push(ae);
    }
    return w && J.push(ze("p", w, "ppp-cyan")), E && J.push(ze("p", E, /✓/.test(E) ? "ppp-ok" : "ppp-warn")), ne.replaceChildren(...J), ne;
  }
  return { banner: D, funder: ue, renderFold: ot, copies: Ce, liveGift: i, incomingAlbum: c, incomingStarter: u, setAside: h, pendingCode: () => t && !t.done && (!t.view || t.view.status === "live") ? t.code : null, inProgress: O };
}
const MN = [
  { value: "recent", label: "Recently played" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title", label: "Title A–Z" }
];
function PN(e) {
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
const HN = (e) => {
  var t, n, r;
  return [(t = e.player) == null ? void 0 : t.title, (n = e.player) == null ? void 0 : n.subtitle, e.label, `#${e.slot}`, ...(((r = e.player) == null ? void 0 : r.tracks) ?? []).filter((s) => !s.hidden).flatMap((s) => [s.title, s.artist])].filter(Boolean).join(" ").toLowerCase();
};
function ON(e, t) {
  const n = t.query.toLowerCase().split(/\s+/).filter(Boolean), r = e.filter((o) => (!t.pinnedOnly || t.pins.has(o.slot)) && (() => {
    const i = HN(o);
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
function UN(e, t = 100) {
  const n = Object.entries(e).sort((r, s) => s[1] - r[1]).slice(0, t);
  return Object.fromEntries(n.map(([r, s]) => [Number(r), s]));
}
const jh = /* @__PURE__ */ new Set(), Kc = (e) => (jh.add(e), () => {
  jh.delete(e);
}), zu = () => {
  for (const e of [...jh])
    try {
      e();
    } catch {
    }
}, jm = "xtrata:al-thumb:v1:", h0 = "-", $c = 96, DN = 24 * 1024 * 1024, ir = /* @__PURE__ */ new Map(), Rm = /* @__PURE__ */ new Set(), Rh = [];
let gf = !1, yf;
const Wc = (e, t) => {
  try {
    if (t === void 0) return window.localStorage.getItem(jm + e);
    window.localStorage.setItem(jm + e, t);
  } catch {
  }
  return null;
};
function p0(e) {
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
          r.width = r.height = $c, s.fillStyle = "#143a40", s.fillRect(0, 0, $c, $c), s.drawImage(o, (o.naturalWidth - c) / 2, (o.naturalHeight - c) / 2, c, c, 0, 0, $c, $c), t(r.toDataURL("image/jpeg", 0.82));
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
async function FN(e) {
  var u, d, h, l, g;
  const t = await fetch("/inscription/" + e, { signal: AbortSignal.timeout(6e4) }), n = (t.headers.get("content-type") || "").toLowerCase();
  if (!t.ok)
    return await ((u = t.body) == null ? void 0 : u.cancel()), null;
  if (n.startsWith("image/"))
    return await ((d = t.body) == null ? void 0 : d.cancel()), "/inscription/" + e;
  if (!n.includes("text/html"))
    return await ((h = t.body) == null ? void 0 : h.cancel()), "";
  let r = "", s = 0;
  const o = (b) => {
    let v = 0;
    for (; ; ) {
      const x = r.slice(v).search(/<img\b/i);
      if (x < 0)
        return r = b ? "" : r.slice(Math.max(0, r.length - 4)), null;
      const L = v + x, j = r.indexOf(">", L);
      if (j < 0)
        return r = r.slice(L), null;
      const H = r.slice(L, j + 1), $ = H.match(/\bsrc="(data:image\/[^"]+)"/i);
      if ($) return $[1].replace(/&amp;/g, "&");
      const V = H.match(/\bsrc=["'](?:https?:\/\/(?:radio\.)?xtrata\.xyz)?\/inscription\/(\d{1,9})["']/i);
      if (V) return "/inscription/" + V[1];
      v = j + 1;
    }
  }, i = (g = (l = t.body) == null ? void 0 : l.getReader) == null ? void 0 : g.call(l);
  if (!i)
    return r = await t.text(), o(!0) ?? "";
  const c = new TextDecoder();
  for (; ; ) {
    const { done: b, value: v } = await i.read();
    if (b) break;
    s += v.byteLength, r += c.decode(v, { stream: !0 });
    const x = o(!1);
    if (x)
      return await i.cancel(), x;
    if (s > DN)
      return await i.cancel(), null;
  }
  return r += c.decode(), o(!0) ?? "";
}
async function jN() {
  if (!gf) {
    gf = !0;
    try {
      for (; Rh.length; ) {
        const e = Rh.shift();
        if (!ir.has(e))
          try {
            const t = await FN(e);
            if (t === null) continue;
            if (!t) {
              ir.set(e, ""), Wc(e, h0), zu();
              continue;
            }
            const n = await p0(t);
            ir.set(e, n), n.startsWith("data:image/jpeg") && Wc(e, n), zu();
          } catch {
          }
      }
    } finally {
      gf = !1;
    }
  }
}
function Ao(e, t) {
  if (t && !ir.get(e) ? (ir.set(e, t), p0(t).then((r) => {
    r !== t && (ir.set(e, r), r.startsWith("data:image/jpeg") && Wc(e, r), zu());
  })) : t === "" && !ir.has(e) && ir.set(e, ""), ir.has(e)) return ir.get(e);
  const n = Wc(e);
  if (n != null) {
    const r = n === h0 ? "" : n;
    return ir.set(e, r), r;
  }
  return Rm.has(e) || (Rm.add(e), Rh.push(e), yf || (yf = setTimeout(() => {
    yf = void 0, jN();
  }, 1200))), "";
}
function Xl(e) {
  if (ir.has(e)) return ir.get(e);
  const t = Wc(e);
  if (t == null) return null;
  const n = t === h0 ? "" : t;
  return ir.set(e, n), n;
}
const mf = /* @__PURE__ */ new Map(), wf = /* @__PURE__ */ new Set();
function _a(e) {
  return !e || !Number.isSafeInteger(e) || e < 0 ? "" : mf.has(e) ? mf.get(e) : (wf.has(e) || (wf.add(e), fetch("/inscription/" + e, { signal: AbortSignal.timeout(2e4) }).then(async (t) => {
    var r, s, o, i;
    const n = (t.headers.get("content-type") || "").toLowerCase();
    if (!t.ok)
      throw await ((r = t.body) == null ? void 0 : r.cancel()), new Error("no cover");
    return n.startsWith("image/") ? (await ((s = t.body) == null ? void 0 : s.cancel()), "/inscription/" + e) : n.includes("text/html") ? (((o = (await t.text()).match(/<img[^>]+src="(data:image\/[^"]+)"/i)) == null ? void 0 : o[1]) ?? "").replace(/&amp;/g, "&") : (await ((i = t.body) == null ? void 0 : i.cancel()), "");
  }).then((t) => {
    mf.set(e, t), zu();
  }).catch(() => {
    wf.delete(e);
  })), "");
}
const Ca = 12, RN = 5e3, br = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Ta = (e, t, n = "") => {
  const r = br("button", e, n);
  return r.type = "button", r.onclick = t, r;
};
function zN(e) {
  let t, n = [], r = 0, s = !1, o = !1, i = -1 / 0, c = "", u = "recent", d = !1, h = Ca;
  const l = br("div", "", "ppp-shelf-box");
  Kc(() => e.changed());
  const g = (U) => "xtrata.radio.shelf.pins.v1:" + U, b = (U) => "xtrata.radio.shelf.recent.v1:" + U, v = (U, W) => {
    try {
      return JSON.parse(e.store.get(U) || "null") ?? W;
    } catch {
      return W;
    }
  }, x = (U) => new Set(v(g(U), []).filter((W) => Number.isSafeInteger(W))), L = (U) => {
    const W = v(b(U), {}), Q = {};
    for (const [ge, Le] of Object.entries(W)) Number.isSafeInteger(Number(ge)) && typeof Le == "number" && (Q[Number(ge)] = Le);
    return Q;
  };
  async function j(U) {
    if (!s) {
      s = !0, o = !1;
      try {
        const W = [];
        let Q = 0, ge = 0;
        for (let Le = 0; Le < RN / 100 + 1; Le++) {
          const Je = await e.json(`/radio/gift/shelf?root=${encodeURIComponent(U)}&after=${Q}&limit=100`);
          if (W.push(...PN(Je == null ? void 0 : Je.shelf)), ge = Number(Je == null ? void 0 : Je.total) || W.length, !(Je != null && Je.next) || !Number.isSafeInteger(Je.next)) break;
          Q = Je.next;
        }
        U === t && (n = W, r = ge, i = e.now());
      } catch {
        o = !0;
      } finally {
        s = !1, e.changed();
      }
    }
  }
  const H = () => {
    i = -1 / 0;
  }, $ = br("input");
  $.type = "search", $.placeholder = "Search title, artist or #", $.setAttribute("aria-label", "Search your albums"), $.oninput = () => {
    c = $.value, h = Ca, e.changed();
  };
  const V = br("select");
  V.setAttribute("aria-label", "Sort albums");
  for (const U of MN) {
    const W = document.createElement("option");
    W.value = U.value, W.textContent = U.label, V.append(W);
  }
  V.onchange = () => {
    u = V.value, h = Ca, e.changed();
  };
  const O = Ta("", () => {
    d = !d, h = Ca, e.changed();
  }, "tiny"), D = br("div", "", "ppp-shelf-tools");
  D.append($, V, O);
  const ue = br("div"), ne = br("div");
  function ee(U) {
    const W = U.step === "off" || U.step === "elsewhere" ? void 0 : U.root;
    if (W !== t && (t = W, n = [], r = 0, i = -1 / 0, h = Ca), !W || U.walletCannotAlbums) return null;
    if (!s && e.now() - i > 5 * 6e4 && j(W), !n.length)
      return o ? (ne.replaceChildren(br("p", "Could not read your albums right now. They are safe in your wallet.", "ppp-warn"), Ta("Try again", () => {
        i = -1 / 0, e.changed();
      }, "quiet")), l.replaceChildren(ne), l) : null;
    const Q = x(W), ge = L(W), Le = ON(n.filter((N) => {
      var M;
      return !((M = e.archived) != null && M.call(e, N.player.id));
    }), { query: c, sort: u, pinnedOnly: d, pins: Q, recents: ge });
    $.value !== c && ($.value = c), V.value = u, O.textContent = d ? "★ Pinned only" : "☆ Pinned only", O.setAttribute("aria-pressed", String(d));
    const Je = [];
    if (U.slot > 0 && Je.push(Ta("← Your player", () => e.open(0), "quiet")), !Le.length) Je.push(br("p", "No album matches that.", "ppp-mute"));
    else {
      const N = br("ul", "", "ppp-shelf-list");
      for (const M of Le.slice(0, h)) {
        const ce = br("li", "", M.slot === U.slot ? "now" : ""), _e = Q.has(M.slot), Be = Ta(_e ? "★" : "☆", () => {
          const P = new Set(Q);
          _e ? P.delete(M.slot) : P.add(M.slot), e.store.set(g(W), JSON.stringify([...P])), e.changed();
        }, "tiny");
        Be.setAttribute("aria-label", _e ? `Unpin ${M.player.title}` : `Pin ${M.player.title}`);
        const Ze = [M.player.subtitle, `${Ur(M.player).length} ${Ur(M.player).length === 1 ? "song" : "songs"}`, M.state === "sending" ? "arriving…" : ""].filter(Boolean).join(" · "), Yt = M.slot === U.slot, et = Ta(Yt ? "Playing" : "Select", () => {
          e.store.set(b(W), JSON.stringify(UN({ ...ge, [M.slot]: e.now() }))), e.open(M.slot);
        }, Yt ? "tiny ppp-pick" : "tiny primary ppp-pick");
        et.disabled = Yt, et.setAttribute("aria-label", Yt ? `${M.player.title}, playing now` : `Open ${M.player.title}`);
        const ve = Ur(M.player)[0], Ne = M.player.cover ?? (ve == null ? void 0 : ve.id), he = Ne ? Ao(String(Ne)) : "", de = br("span", "", "ppp-shelf-art");
        if (he) {
          const P = document.createElement("img");
          P.src = he, P.alt = "", P.decoding = "async", de.append(P);
        } else de.textContent = "💿";
        const A = br("span", "", "ppp-shelf-txt");
        A.append(br("span", M.player.title, "t"), br("span", Ze, "ppp-mute")), ce.append(Be, de, A, et), N.append(ce);
      }
      Je.push(N), Le.length > h && Je.push(Ta(`Show more (${Le.length - h} left)`, () => {
        h += Ca, e.changed();
      }, "quiet"));
    }
    return o && Je.push(br("p", "Could not refresh your albums just now. This is the last list read.", "ppp-mute")), ue.replaceChildren(...Je), l.firstChild !== D && l.replaceChildren(D, ue), l;
  }
  return { render: ee, invalidate: H, count: () => r || n.length, latest: () => {
    if (!t || !n.length) return null;
    const U = L(t), W = [...n].filter((Q) => Q.player).sort((Q, ge) => (U[ge.slot] ?? 0) - (U[Q.slot] ?? 0) || ge.slot - Q.slot)[0];
    return W ? { slot: W.slot, title: W.player.title } : null;
  }, all: () => n };
}
const zm = "http://www.w3.org/2000/svg", VN = [
  ["#ececec", "M17 65 18 66V191L243 192 424 391H427L609 192H729L730 191H833V66L834 65 833 64H558L426 209H424L292 64H18zM29 119 32 117 271 118 423 284H428L580 118H794L795 117 820 118 822 120V179L821 180H603L428 372 424 373 248 180H31L30 179zM29 77 31 75 287 76 425 227 447 205 564 76 816 75 822 77V105L820 107H582L574 107 426 268H424L277 107H31L29 105z"],
  ["#3a7db5", "M812 193 809 197 760 238H620L605 253 589 272 436 439 541 555 621 641H759L764 643 809 681 825 682 826 681 822 676 784 645V643L792 641H837L758 555 753 552H742L640 440V437L734 333 741 326 755 325 807 268 836 239V238H784L783 235 791 227 828 196V194L826 193zM657 326H719L720 329 667 387H664V390L625 433 621 439 674 498 704 529 721 549 720 552H657L555 441 556 437zM626 251H802L803 254 748 313H651L537 438V440L648 562 652 565H750L797 616 804 625 803 628H627L455 441V439L463 429zM23 193 34 205 69 235 68 238H15V239L19 241 94 323 101 326H110L211 436V440L113 548 109 552H99L94 554 17 638 16 641H63L67 643V645L28 678 26 681 27 682 43 681 90 641H230L309 556 354 505 384 474 399 456 406 450 414 441V439L231 238H92L41 196 40 193zM136 326H193L195 327 295 437V442L279 458 194 552H131L130 549 230 439 179 381 174 377 132 331V328zM49 251H226L344 380 395 438V442L224 628H48L47 625 101 565H199L299 457 314 439 300 422 199 313H103L48 255z"],
  ["#e98a32", "M834 687 831 684H822L817 686 812 684 811 685H606L427 490 423 491 413 501 246 685H28L27 684 18 685 17 689 18 791H288L291 790 424 644H427L562 791H831L833 790zM30 700 32 697H252L424 509H427L597 695 601 697H818L821 701V775L819 778H567L460 660 427 626 422 627 411 638 284 778H32L30 773z"]
];
function Vu(e = "", t = !1) {
  const n = document.createElementNS(zm, "svg");
  n.setAttribute("viewBox", "0 40 850 770"), n.setAttribute("aria-hidden", "true"), e && n.setAttribute("class", e);
  for (const [r, s] of VN) {
    const o = document.createElementNS(zm, "path");
    o.setAttribute("fill-rule", "evenodd"), o.setAttribute("fill", t ? "currentColor" : r), o.setAttribute("d", s), n.append(o);
  }
  return n;
}
const jt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, Jn = (e, t, n, r = !1) => {
  const s = jt("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, _2 = (e) => e.toLocaleString(), Vm = { gift: ["Picked", "Passkey", "Listen"], fresh: ["Welcome", "Passkey", "Listen"] }, XN = (e) => e === "gift" || e === "new" ? 1 : e === "arriving" ? 2 : e === "landed" ? 3 : -1;
function Xu(e, t) {
  const n = jt("ol", "al-steps");
  return n.setAttribute("aria-label", t >= e.length ? "All steps done" : `Step ${t + 1} of ${e.length}: ${e[t]}`), e.forEach((r, s) => {
    const o = jt("li", s < t ? "is-done" : s === t ? "is-now" : "");
    o.append(jt("i", "", s < t ? "✓" : String(s + 1)), jt("span", "", r)), n.append(o);
  }), n;
}
function GN() {
  const e = jt("div", "tier-disc tier-disc--mid");
  return e.dataset.tier = "mystery", e.setAttribute("role", "img"), e.setAttribute("aria-label", "A player waiting to be opened"), e.append(jt("span", "tier-disc__mark", "?")), e;
}
const or = {
  gift: { title: "Your disc is ready", primary: "Claim your free player", play: "Play", hint: "Free. Face ID or fingerprint.", returning: "Already have a player", full: "Look around first" },
  installedNew: { title: "Open your player", body: "Use your face or fingerprint to open the player you already have.", primary: "Open your player", hint: "Face ID or fingerprint.", fresh: "New here? Make your player" },
  new: {
    title: "Music that pays the artist",
    body: "Every play counts for whoever owns the song. Make your player once and you’re in.",
    primary: "Make your player",
    hint: "One tap with Face ID or your fingerprint. No app, no account, no password.",
    returning: "Listened here before?",
    full: "Look around first"
  },
  back: { title: "Welcome back", body: "Unlock your player and carry on listening.", primary: "Unlock your player", hint: "One tap with Face ID or your fingerprint.", returning: "Use a different passkey", full: "Look around first" },
  backClaim: {
    title: "A free player is waiting",
    body: "This device already has a player you made before. You can claim the free one as a new, separate player with its own passkey. Your existing player, and anything in it, stays exactly as it is.",
    primary: "Claim it as a new player",
    hint: "One tap with Face ID or your fingerprint. You can switch between your players at any time.",
    unlock: "Open your existing player instead",
    replace: "Replace your old player",
    replaceHint: "Its balance is sent back first, then it is removed from this device. You end up with one player that has 24 backup words.",
    both: "Keep both players"
  },
  arriving: { title: "Your player is made", body: "Your plays are on their way to it. This usually takes about a minute: keep this page open and it carries on by itself.", playing: "Your player is made" },
  landed: { title: "You’re in", primary: "Start listening", playing: "Keep listening" },
  empty: { title: "Your player is ready", body: "It has no plays yet. Add some and every song you hear pays its artist.", primary: "Add plays", full: "Look around the radio" },
  checking: "One moment…",
  asking: "Continue in the box below."
}, YN = (e) => e ? `Disc ${e} is yours` : or.gift.title, qN = (e, t, n = !1) => n ? "What is inside? Play it to find out." : e ? `${_2(e)} plays inside. Every play pays the artist.` : "Every play pays the artist.", KN = (e) => e ? `${_2(e)} plays. Every one pays the artist.` : "Every play pays the artist.";
function Xm(e, t = !1) {
  const n = jt("div", "al-now" + (t ? " al-now--big" : "")), r = jt("img", "al-now__art");
  r.src = e.art, r.alt = "";
  const s = jt("div", "al-now__t");
  s.append(jt("b", "", e.title || "Playing now"), jt("span", "", e.artist));
  const o = jt("i", "al-now__eq" + (e.playing ? " is-on" : ""));
  return o.setAttribute("aria-hidden", "true"), o.append(jt("s"), jt("s"), jt("s")), n.append(r, s, o), n.setAttribute("role", "group"), n.setAttribute("aria-label", `${e.playing ? "Playing" : "Starting"}: ${e.title || "your first song"}${e.artist ? ` by ${e.artist}` : ""}`), n;
}
const WN = (e) => e ? `You got a ${e.name} player` : or.landed.title;
function JN(e, t = !0) {
  const n = jt("div", "tier-disc" + (t ? " tier-disc--big" : ""));
  return n.dataset.tier = e.id, n.setAttribute("role", "img"), n.setAttribute("aria-label", `${e.name} player`), n.append(jt("span", "tier-disc__mark", e.mark)), n;
}
function ZN(e) {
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
      const o = jt("header", "al-top"), i = jt("a", "al-brand");
      i.href = "/radio", i.append(Vu("al-logo"), jt("span", "", "Xtrata "), jt("b", "", "Music")), o.append(i);
      const c = jt("div", "al-body al-body--welcome"), u = jt("div", "al-welcome"), d = r.mode;
      if (d === "checking")
        u.append(jt("p", "al-welcome-wait", or.checking));
      else {
        const g = XN(d);
        g >= 0 && u.append(Xu(d === "new" ? Vm.fresh : Vm.gift, g)), r.tier && (d === "landed" || d === "back" || d === "empty") ? u.append(JN(r.tier)) : d === "gift" || d === "arriving" ? u.append(GN()) : d === "new" && u.append(Vu("al-hero-mark"));
        const b = r.now && (d === "gift" || d === "arriving" || d === "landed") ? r.now : null, v = d === "new" && !!r.installed;
        if (u.append(jt("h1", "", d === "landed" ? WN(r.tier) : d === "back" && r.tier ? `Your ${r.tier.name} player` : d === "gift" ? YN(r.spot) : v ? or.installedNew.title : or[d].title)), b && d === "arriving" ? u.append(Xm(b, !0)) : u.append(jt("p", "", d === "gift" ? qN(r.plays, r.from, r.mystery) : d === "landed" ? KN(r.plays) : v ? or.installedNew.body : or[d].body)), b && d !== "arriving" && u.append(Xm(b)), r.status.length) {
          const x = jt("div", "al-status");
          x.setAttribute("role", "status"), x.append(...r.status), u.append(x);
        }
        if (r.asking) u.append(jt("p", "al-hint al-hint--ask", or.asking));
        else if (d === "back" && r.claimNew) {
          const x = or.backClaim;
          u.append(jt("p", "al-hint", x.body)), r.canStart && r.replaceOld ? u.append(Jn("al-primary", x.replace, r.replaceOld, r.busy), jt("p", "al-hint", x.replaceHint), Jn("al-link", x.both, r.claimNew, r.busy), Jn("al-link", x.unlock, r.unlock, r.busy)) : r.canStart && u.append(Jn("al-primary", x.primary, r.claimNew, r.busy), jt("p", "al-hint", x.hint), Jn("al-link", x.unlock, r.unlock, r.busy)), u.append(Jn("al-link", or.back.full, r.full));
        } else if (d === "gift") {
          const x = or.gift;
          if (r.canStart) {
            const L = Jn("al-primary" + (r.intro ? " al-primary--play" : ""), r.intro ? x.play : x.primary, r.start, r.busy);
            u.append(L, jt("p", "al-hint", x.hint));
          }
          r.canStart ? u.append(Jn("al-link", x.returning, r.returning, r.busy)) : u.append(Jn("al-link", x.full, r.full));
        } else if (d === "new" && r.installed) {
          const x = or.installedNew;
          r.canStart && u.append(Jn("al-primary", x.primary, r.returning, r.busy), jt("p", "al-hint", x.hint), Jn("al-link", x.fresh, r.start, r.busy)), u.append(Jn("al-link", or.new.full, r.full));
        } else if (d === "new" || d === "back") {
          const x = or[d];
          r.canStart && u.append(Jn("al-primary", x.primary, d === "back" ? r.unlock : r.start, r.busy), jt("p", "al-hint", x.hint)), r.canStart && u.append(Jn("al-link", x.returning, r.returning, r.busy)), u.append(Jn("al-link", x.full, r.full));
        } else if (d === "landed") {
          if (u.append(Jn("al-primary", (h = r.now) != null && h.playing ? or.landed.playing : or.landed.primary, r.full)), (l = r.albums) != null && l.length && !r.now) {
            u.append(jt("p", "al-hint", "Or start with an album that comes with your player:"));
            for (const x of r.albums) {
              const L = Jn("al-album", "", x.run);
              if (x.cover) {
                const H = jt("img", "al-album__art");
                H.src = x.cover, H.alt = "", L.classList.add("al-album--art"), L.append(H);
              }
              const j = jt("span", "al-album__t");
              j.append(jt("b", "", x.title), jt("span", "", x.by)), L.append(j), u.append(L);
            }
          }
        } else d === "empty" && u.append(Jn("al-primary", or.empty.primary, r.restock), Jn("al-link", or.empty.full, r.full));
      }
      c.append(u), e.hidden = !1, e.replaceChildren(o, c);
    }
  };
}
const QN = 20, eB = ["Album", "Passkey", "Listen"], lr = (e, t = 22, n = !1) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${n ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'} aria-hidden="true">${e}</svg>`, Hn = {
  grid: lr('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
  heart: lr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
  heartOn: lr('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', 22, !0),
  prev: lr('<rect x="5" y="6" width="2.4" height="12" rx="1"/><path d="M19 6.5v11a.8.8 0 0 1-1.2.7L9.5 12.7a.8.8 0 0 1 0-1.4l8.3-5.5a.8.8 0 0 1 1.2.7z"/>', 26, !0),
  next: lr('<rect x="16.6" y="6" width="2.4" height="12" rx="1"/><path d="M5 6.5v11a.8.8 0 0 0 1.2.7l8.3-5.5a.8.8 0 0 0 0-1.4L6.2 5.8A.8.8 0 0 0 5 6.5z"/>', 26, !0),
  play: lr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 26, !0),
  playSmall: lr('<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10-6.5a.8.8 0 0 0 0-1.4l-10-6.5A.8.8 0 0 0 8 5.5z"/>', 20, !0),
  pause: lr('<rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/>', 26, !0),
  eq: lr('<rect x="4" y="10" width="3" height="10" rx="1"/><rect x="10.5" y="5" width="3" height="15" rx="1"/><rect x="17" y="12" width="3" height="8" rx="1"/>', 16, !0),
  down: lr('<path d="M6 9l6 6 6-6"/>', 18),
  right: lr('<path d="M9 6l6 6-6 6"/>', 16),
  close: lr('<path d="M6 6l12 12M18 6L6 18"/>', 20),
  gift: lr('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M3.5 13h17M12 9v11M12 9c-1.5-3-5-3.5-5-1.2C7 9 9.5 9 12 9zM12 9c1.5-3 5-3.5 5-1.2C17 9 14.5 9 12 9z"/>', 18),
  radio: lr('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M7 9l10-5"/><circle cx="15.5" cy="14.5" r="2.5"/><path d="M6 13h4M6 16h4"/>', 18),
  device: lr('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 18),
  flip: lr('<path d="M7 7h11l-3-3M17 17H6l3 3"/>', 16),
  info: lr('<circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v5h1"/>', 18)
};
function Me(e, t = {}, ...n) {
  const r = document.createElement(e);
  for (const [s, o] of Object.entries(t))
    o == null || o === !1 || (s === "class" ? r.className = String(o) : s === "html" ? r.innerHTML = String(o) : s.startsWith("on") && typeof o == "function" ? r[s.toLowerCase()] = o : s === "disabled" ? r.disabled = !!o : r.setAttribute(s, o === !0 ? "" : String(o)));
  for (const s of n) s != null && s !== !1 && r.append(s);
  return r;
}
const wr = (e, ...t) => Me("button", { type: "button", ...e }, ...t), Gl = (e) => `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, "0")}`, Ic = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`, tB = { music: "Your music", device: "This device", gifts: "Albums (admin)" }, nB = { music: [".ppp-shelf"], device: [".ppp-wallets", ".ppp-recent", ".ppp-more"], gifts: [".ppp-gifts"] };
function Gm(e, t, n = {}) {
  const r = !!n.list;
  let s = null, o = "", i = !1;
  const c = document.documentElement;
  function u(w) {
    var R, U, W;
    if (!w || !Number.isSafeInteger(w)) return "";
    const E = (W = (U = (R = t.radio()) == null ? void 0 : R.getState) == null ? void 0 : U.call(R)) == null ? void 0 : W.albumCover;
    return E != null && E.url && Number(E.tokenId) === w ? E.url : _a(w);
  }
  Kc(() => ee());
  function d(w) {
    var R;
    o = w, w ? c.dataset.sheet = w : delete c.dataset.sheet;
    const E = document.querySelector(".side");
    if (w && w !== "more") {
      for (const Q of nB[w]) {
        const ge = E == null ? void 0 : E.querySelector(Q);
        ge && (ge.open = !0);
      }
      const U = document.getElementById("sheetTitle");
      U && (U.textContent = tB[w]);
      const W = document.getElementById("sheetExtra");
      W && W.replaceChildren(...w === "music" ? [l()] : []), (R = E == null ? void 0 : E.scrollTo) == null || R.call(E, { top: 0 });
    }
    ee();
  }
  const h = r ? null : document.getElementById("sheetClose");
  h && (h.onclick = () => d("")), r || document.addEventListener("keydown", (w) => {
    w.key === "Escape" && o && c.dataset.view === "album" && d("");
  });
  const l = () => wr(
    { class: "al-row", onClick: () => {
      d(""), t.openPlayer();
    } },
    Me("span", { class: "al-row-i", html: Hn.radio }),
    Me("span", { class: "al-row-t" }, Me("b", {}, "Xtrata Radio"), Me("small", {}, "Every song on-chain · FM, liked, all")),
    Me("span", { class: "al-row-go", html: Hn.right })
  );
  let g = null, b = !1;
  const v = () => {
    var E;
    const w = t.radio();
    b || !(w != null && w.subscribe) || (b = !0, w.subscribe((R) => {
      g = R, (s == null ? void 0 : s.mode) === "open" && ee();
    }), g = ((E = w.getState) == null ? void 0 : E.call(w)) ?? null);
  };
  r || setInterval(() => {
    var U, W;
    if ((s == null ? void 0 : s.mode) !== "open" || !(g != null && g.playing)) return;
    const w = (W = (U = t.radio()) == null ? void 0 : U.getPosition) == null ? void 0 : W.call(U), E = e.querySelector(".al-bar > i"), R = e.querySelectorAll(".al-times span");
    !w || !E || (E.style.width = w.duration ? `${Math.min(100, w.current / w.duration * 100)}%` : "0%", R.length === 2 && (R[0].textContent = Gl(w.current || 0), R[1].textContent = w.duration ? Gl(w.duration) : "–:––"));
  }, 500);
  let x = "", L = null;
  function j(w, E, R = {}) {
    const U = R.song || u(w.cover), Q = [U ? Me("img", { src: U, alt: R.song ? "Song artwork" : `${w.title} cover` }) : Me("div", { class: "al-cover-fallback" }, Me("b", {}, w.title), w.subtitle ? Me("span", {}, w.subtitle) : null), R.paused ? Me("span", { class: "al-paused" }, Me("i", { html: Hn.pause.replace(/width="\d+" height="\d+"/, 'width="14" height="14"') }), "Paused") : null], ge = "al-cover" + (E ? "" : " al-cover--small") + (R.paused ? " is-paused" : "");
    return R.flip ? (Q.push(Me("span", { class: "al-flip", "aria-hidden": "true", html: Hn.flip })), wr({ class: ge + " is-flippable", "aria-label": R.flipped ? "Show this song’s artwork" : `Show the ${w.title} cover`, onClick: R.flip }, ...Q)) : Me("div", { class: ge }, ...Q);
  }
  function H(w) {
    return w.plays === null || w.plays === void 0 ? Me("span", { class: "al-chip al-chip--quiet" }, w.playsComing ? "Plays on their way…" : "…") : w.plays === 0 ? Me("span", { class: "al-chip al-chip--out" }, w.playsComing ? "Plays on their way…" : "No plays left") : Me("span", { class: "al-chip" + (w.plays <= QN ? " al-chip--low" : "") }, `${Ic(w.plays, "play", "plays")} left`);
  }
  function $(w) {
    const E = w.player, R = E.tracks.filter((W) => !W.hidden), U = [];
    return w.step !== void 0 && U.push(Xu(eB, w.step)), w.mode === "arrive" && w.from && U.push(Me("p", { class: "al-from" }, Me("span", { html: Hn.gift }), Me("span", {}, Me("b", {}, w.from), " sent you an album"))), U.push(j(E, !0)), U.push(Me(
      "div",
      { class: "al-intro" },
      Me("h1", {}, E.title),
      E.subtitle ? Me("p", { class: "al-artist" }, E.subtitle) : null,
      R.length ? Me("p", { class: "al-songline" }, R.map((W) => W.title || `#${W.id}`).join(" · ")) : null,
      Me("span", { class: "al-chip" }, [Ic(R.length, "song", "songs"), w.offered ? Ic(w.offered, "play", "plays") : ""].filter(Boolean).join(" · "))
    )), w.status.length && U.push(Me("div", { class: "al-status", role: "status" }, ...w.status)), U.push(Me("div", { class: "al-grow" })), w.asking ? U.push(Me("p", { class: "al-hint al-hint--ask" }, "Continue in the box below.")) : w.primary && U.push(wr({ class: "al-primary", onClick: w.primary.run, disabled: w.busy }, Me("span", { html: Hn.playSmall }), w.primary.label)), w.hint && !w.asking && U.push(Me("p", { class: "al-hint" }, w.hint)), w.secondary && !w.asking && U.push(wr({ class: "al-link", onClick: w.secondary.run, disabled: w.busy }, w.secondary.label)), U;
  }
  function V(w, E) {
    const { songs: R, current: U, started: W, own: Q, out: ge, waiting: Le } = E, Je = w.player, N = t.radio(), M = [];
    M.push(Me("div", { class: "al-listhead" }, Me("span", {}, Me("b", {}, Je.title), ` · ${Ic(R.length, "song", "songs")}`), H(w)));
    const ce = u(Je.cover), _e = "album:" + Je.cover;
    ce && !ir.has(_e) && (ir.set(_e, ce), p0(ce).then((Ze) => {
      Ze !== ce && (ir.set(_e, Ze), ee());
    }));
    const Be = ce ? ir.get(_e) || ce : "";
    return M.push(Me("ol", { class: "al-tracks" }, ...R.map((Ze, Yt) => {
      const et = String(Ze.id) === U, ve = Ao(String(Ze.id), et && W ? Q : void 0);
      return Me("li", {}, wr(
        { class: "al-track" + (et ? " is-on" : ""), "aria-label": `Play ${Ze.title || "#" + Ze.id}`, "aria-current": et ? "true" : void 0, disabled: ge || Le, onClick: () => {
          var Ne;
          return (Ne = N == null ? void 0 : N.playToken) == null ? void 0 : Ne.call(N, Ze.id);
        } },
        Me(
          "span",
          { class: "al-th" + (ve ? "" : " is-blank") },
          ve ? Me("img", { src: ve, alt: "", decoding: "async" }) : Be ? Me("img", { src: Be, alt: "", decoding: "async" }) : null,
          ve ? null : Me("span", { class: "al-n" }, String(Yt + 1)),
          et ? Me("span", { class: "al-eq", html: Hn.eq }) : null
        ),
        Me("span", { class: "al-tt" }, Ze.title || `#${Ze.id}`, Ze.explicit ? Me("span", { class: "exp", title: "Explicit lyrics: only plays when you choose it" }, "E") : null)
      ));
    }))), M;
  }
  function O(w) {
    var ve;
    const E = w.player, R = E.tracks.filter((Ne) => !Ne.hidden), U = t.radio(), W = g == null ? void 0 : g.nowPlaying, Q = W && E.tracks.some((Ne) => String(Ne.id) === String(W.tokenId)) ? String(W.tokenId) : null, ge = Q ? E.tracks.find((Ne) => String(Ne.id) === Q) : null, Le = w.plays === 0 && !w.playsComing, Je = !!w.playsComing && !w.plays, N = !!(g != null && g.playing) && !!Q, M = g == null ? void 0 : g.heart, ce = Q ? (ve = U == null ? void 0 : U.getPosition) == null ? void 0 : ve.call(U) : null;
    Q && (N || ((ce == null ? void 0 : ce.current) ?? 0) > 0.5) && (x = E.id);
    const _e = !!Q && x === E.id;
    L && L !== Q && (L = null);
    const Be = _e ? String((W == null ? void 0 : W.cover) || "") : "", Ze = !!Be && L === Q, et = [j(E, !Le, { song: Ze ? "" : Be, paused: _e && !N, flip: Be ? () => {
      L = L === Q ? null : Q, ee();
    } : void 0, flipped: Ze })];
    if (et.push(Me(
      "div",
      { class: "al-now" },
      Me(
        "div",
        { class: "al-now-t" },
        Me("div", { class: "al-song" }, ge ? ge.title || (W == null ? void 0 : W.title) || `#${ge.id}` : E.title),
        Me("div", { class: "al-artist" }, ge ? ge.artist || (W == null ? void 0 : W.artist) || E.subtitle : E.subtitle || "Press play")
      ),
      Q ? wr({ class: "al-icon" + (M != null && M.liked ? " is-on" : ""), "aria-label": M != null && M.liked ? "Unlike this song" : "Like this song", "aria-pressed": String(!!(M != null && M.liked)), disabled: !!(M != null && M.pending) || !!(M != null && M.locked) || Je, onClick: () => {
        var Ne;
        return (Ne = U == null ? void 0 : U.toggleLike) == null ? void 0 : Ne.call(U);
      }, html: M != null && M.liked ? Hn.heartOn : Hn.heart }) : null
    )), Le)
      et.push(Me(
        "div",
        { class: "al-out" },
        Me("p", { class: "al-out-k" }, "0 PLAYS LEFT"),
        Me("p", { class: "al-out-t" }, "You've played this album out"),
        Me("p", { class: "al-out-s" }, "Add plays to keep listening."),
        D(w, !0)
      ));
    else {
      const Ne = ce != null && ce.duration ? Math.min(100, ce.current / ce.duration * 100) : 0;
      et.push(Me(
        "div",
        { class: "al-prog" },
        Me("div", { class: "al-bar" }, Me("i", { style: `width: ${Ne}%` })),
        Me("div", { class: "al-times" }, Me("span", {}, Gl((ce == null ? void 0 : ce.current) || 0)), Me("span", {}, ce != null && ce.duration ? Gl(ce.duration) : "–:––"))
      ));
    }
    return et.push(Me(
      "div",
      { class: "al-ctl" + (Le || Je ? " is-off" : "") },
      wr({ class: "al-icon al-icon--big", "aria-label": "Previous song", disabled: Le || Je, onClick: () => {
        var Ne;
        return (Ne = U == null ? void 0 : U.prev) == null ? void 0 : Ne.call(U);
      }, html: Hn.prev }),
      wr({ class: "al-play", "aria-label": N ? "Pause" : "Play", disabled: Le || Je, onClick: () => {
        var Ne;
        return (Ne = U == null ? void 0 : U.playPause) == null ? void 0 : Ne.call(U);
      }, html: N ? Hn.pause : Hn.play }),
      wr({ class: "al-icon al-icon--big", "aria-label": "Next song", disabled: Le || Je, onClick: () => {
        var Ne;
        return (Ne = U == null ? void 0 : U.next) == null ? void 0 : Ne.call(U);
      }, html: Hn.next })
    )), w.status.length && et.push(Me("div", { class: "al-status", role: "status" }, ...w.status)), et.push(...V(w, { songs: R, current: Q, started: _e, own: Be, out: Le, waiting: Je })), et.push(Me("div", { class: "al-grow" })), et.push(wr(
      { class: "al-more", "aria-expanded": String(o === "more"), onClick: () => d(o === "more" ? "" : "more") },
      Me("span", {}, "More ", Me("span", { class: "al-mute" }, "· add plays, send, radio, settings")),
      Me("span", { html: Hn.down })
    )), et;
  }
  function D(w, E) {
    const R = Me("div", { class: "al-topups" + (E ? " al-topups--primary" : "") }), U = E ? [w.topUps[1] ?? w.topUps[0]] : [...w.topUps];
    for (const W of U) {
      const Q = w.myPlays !== void 0 && w.myPlays >= W && !w.playsComing && !w.busy;
      R.append(wr({ class: "al-topup", disabled: !Q, onClick: () => t.topUp(W) }, E ? `Add ${W.toLocaleString()} plays` : `+${W.toLocaleString()}`));
    }
    return E && R.append(wr({ class: "al-link", onClick: () => d("more") }, "Other amounts")), R;
  }
  function ue(w) {
    const E = w.myPlays !== void 0 && w.myPlays >= (w.topUps[0] ?? 0), R = Me(
      "div",
      { class: "al-card" },
      Me("div", { class: "al-card-h" }, Me("b", {}, `Add plays to ${w.player.title}`), Me("span", { class: "al-mono" }, w.plays === null || w.plays === void 0 ? "" : `${w.plays.toLocaleString()} left`)),
      D(w, !1),
      Me("p", { class: "al-mute al-small" }, w.playsComing ? "Plays are on their way. Add more once they arrive." : w.myPlays === void 0 ? "Checking Your player…" : E ? `Moved from Your player · ${Ic(w.myPlays, "play", "plays")} there.` : "Your player needs plays first."),
      !E && !w.playsComing && w.myPlays !== void 0 ? wr({ class: "al-link", onClick: () => {
        d(""), t.openPlayer();
      } }, "Open Your player") : null
    ), U = (Q, ge, Le, Je) => wr(
      { class: "al-row", onClick: Je },
      Me("span", { class: "al-row-i", html: Q }),
      Me("span", { class: "al-row-t" }, Me("b", {}, ge), Me("small", {}, Le)),
      Me("span", { class: "al-row-go", html: Hn.right })
    ), W = Me(
      "div",
      { class: "al-how" + (i ? " is-open" : "") },
      U(Hn.info, "How plays work", "Every play counts for the song’s owner", () => {
        i = !i, ee();
      }),
      i ? Me("p", { class: "al-mute al-small" }, "A song counts as a play once you have heard 30 seconds of it, and that play goes to whoever owns the song, recorded on-chain for good. Skipping is free. When the plays run out the album waits for more: it never plays for free.") : null
    );
    return Me(
      "div",
      { class: "al-sheet", role: "dialog", "aria-label": "More" },
      Me("div", { class: "al-sheet-h" }, Me("b", {}, "More"), wr({ class: "al-icon", "aria-label": "Close", onClick: () => d(""), html: Hn.close })),
      w.mode === "open" ? R : null,
      Me(
        "div",
        { class: "al-rows" },
        U(Hn.grid, "Your music", "Your albums and the radio", () => d("music")),
        U(Hn.radio, "Xtrata Radio", "FM · Liked · every song", () => {
          d(""), t.openPlayer();
        }),
        w.canMake ? U(Hn.gift, "Albums (admin)", "Make an album and fund copies", () => d("gifts")) : null,
        U(Hn.device, "This device", "Backup, history, Stacks wallet, returns", () => d("device")),
        W
      )
    );
  }
  function ne(w) {
    var Le, Je;
    const E = w.player, R = g == null ? void 0 : g.nowPlaying, U = R && E.tracks.some((N) => String(N.id) === String(R.tokenId)) ? String(R.tokenId) : null, W = !!(g != null && g.playing) && !!U, Q = U ? (Je = (Le = t.radio()) == null ? void 0 : Le.getPosition) == null ? void 0 : Je.call(Le) : null;
    U && (W || ((Q == null ? void 0 : Q.current) ?? 0) > 0.5) && (x = E.id);
    const ge = !!U && x === E.id;
    return V(w, {
      songs: E.tracks.filter((N) => !N.hidden),
      current: U,
      started: ge,
      own: ge ? String((R == null ? void 0 : R.cover) || "") : "",
      out: w.plays === 0 && !w.playsComing,
      waiting: !!w.playsComing && !w.plays
    });
  }
  function ee() {
    const w = s;
    if (r) {
      if (!w || w.mode !== "open") {
        e.hidden = !0, e.replaceChildren(), delete c.dataset.albumlist;
        return;
      }
      v(), e.hidden = !1, c.dataset.albumlist = "1", e.replaceChildren(...ne(w));
      return;
    }
    if (!w) {
      e.hidden = !0, e.replaceChildren();
      return;
    }
    v(), e.hidden = !1;
    const E = Me(
      "header",
      { class: "al-top" },
      Me("a", { class: "al-brand", href: "/radio" }, Vu("al-logo"), "Xtrata ", Me("b", {}, "Music")),
      w.mode === "open" ? wr({ class: "al-icon", "aria-label": "Your music", onClick: () => d("music"), html: Hn.grid }) : null
    ), R = Me("div", { class: "al-body al-body--" + w.mode }, ...w.mode === "open" ? O(w) : $(w));
    e.replaceChildren(E, R, ...o === "more" ? [Me("div", { class: "al-scrim", onClick: () => d("") }), ue(w)] : []);
  }
  return {
    render(w) {
      if (r) {
        s = w, ee();
        return;
      }
      const E = !!s;
      s = w, !w && (E || o) && (o = "", delete c.dataset.sheet), w ? c.dataset.view = "album" : delete c.dataset.view, w != null && w.asking ? c.dataset.asking = "1" : delete c.dataset.asking, ee();
    },
    sheet: () => o,
    setSheet: d
  };
}
const rB = "(?:https?:\\/\\/(?:radio\\.)?xtrata\\.xyz)?", oB = (e, t) => {
  if (typeof t != "string") return null;
  const n = t.match(new RegExp(`<(?:${e})\\b[^>]*\\bsrc=["']${rB}\\/inscription\\/(\\d{1,9})["']`, "i"));
  return n ? Number(n[1]) : null;
}, sB = (e) => oB("source|audio", e), iB = 48 * 1024 * 1024;
function aB(e) {
  const t = /^data:(audio\/[^;,]+)[^,]*?(;base64)?,(.*)$/s.exec(e);
  if (!t) throw new Error("unreadable audio");
  if (!t[2]) return e;
  const n = atob(t[3].replace(/\s+/g, "")), r = new Uint8Array(n.length);
  for (let s = 0; s < n.length; s++) r[s] = n.charCodeAt(s);
  return URL.createObjectURL(new Blob([r], { type: t[1] }));
}
function cB(e) {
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
  async function u(h, l, g = 0) {
    var $, V, O;
    const b = "/inscription/" + h, v = await t(b, { signal: l }), x = (v.headers.get("content-type") || "").toLowerCase();
    if (!v.ok)
      throw await (($ = v.body) == null ? void 0 : $.cancel()), new Error("not found");
    if (x.startsWith("audio/"))
      return await ((V = v.body) == null ? void 0 : V.cancel()), b;
    if (!x.includes("text/html"))
      throw await ((O = v.body) == null ? void 0 : O.cancel()), new Error("not a song");
    const L = await v.text();
    if (L.length > iB) throw new Error("too large");
    const j = L.match(/<(?:source|audio)\b[^>]*\bsrc=["'](data:audio\/[^"']+)["']/i);
    if (j) return aB(j[1].replace(/&amp;/g, "&"));
    const H = g === 0 ? sB(L) : null;
    if (H) return u(Number(H), l, 1);
    throw new Error("no audio");
  }
  async function d(h) {
    var g;
    c();
    const l = o = new AbortController();
    i({ id: h, state: "loading" });
    try {
      const b = await u(h, l.signal);
      if (l.signal.aborted) {
        b.startsWith("blob:") && URL.revokeObjectURL(b);
        return;
      }
      if (s = b, r || (r = e.audio ? e.audio() : new Audio(), r.addEventListener("ended", () => {
        (n == null ? void 0 : n.state) === "playing" && (c(), i(null));
      }), r.addEventListener("error", () => {
        if ((n == null ? void 0 : n.state) === "playing") {
          const v = n.id;
          c(), i({ id: v, state: "error" });
        }
      })), (g = e.quiet) == null || g.call(e), r.src = b, await r.play(), l.signal.aborted) return;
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
const lB = ["Earned", "Claim", "Yours"], uB = ["Connect", "Link", "Name"], dn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, rr = (e, t, n, r = !1) => {
  const s = dn("button", e, t);
  return s.type = "button", s.disabled = r, s.onclick = n, s;
}, Ym = (e, t, n, r = !1) => {
  const s = rr("al-album", "", n, r), o = dn("span", "al-album__t");
  return o.append(dn("b", "", e), dn("span", "", t)), s.append(o), s;
}, dB = (e) => `No. ${String(e).padStart(4, "0")}`, fB = (e) => e.main ? e.linked ? 2 : 1 : 0;
function hB(e) {
  const t = document.documentElement;
  let n = !1, r = "", s = null;
  const o = (i) => {
    if (s && r === i.art) return s;
    r = i.art, s = dn("div", "aw-art");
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
      const u = dn("header", "al-top"), d = dn("a", "al-brand");
      d.href = "/radio", d.append(Vu("al-logo"), dn("span", "", "Xtrata "), dn("b", "", "Music")), u.append(d);
      const h = dn("div", "al-welcome"), l = i.screen, g = i.tier.name, b = typeof i.name == "string" && i.name ? i.name : null;
      if (h.append(l === "have" ? Xu(uB, fB(i)) : Xu(lB, l === "making" ? 2 : l === "yours" ? 3 : 1)), l === "making") {
        const H = dn("div", "tier-disc tier-disc--mid");
        H.dataset.tier = i.tier.id, H.append(dn("span", "tier-disc__mark", i.tier.mark)), h.append(H);
      } else if (l !== "have" && l !== "get") {
        const H = o(i);
        H.classList.toggle("aw-art--small", l === "name"), h.append(H);
      }
      const v = l === "ready" ? `Your ${g} record is ready` : l === "name" ? "Put your name on it?" : l === "have" ? "Use the name in your wallet" : l === "get" ? "Get a .btc name" : l === "making" ? "Making your record" : "It’s yours";
      h.append(dn("h1", "", v));
      const x = (H, $ = "") => h.append(dn("p", $, H)), L = [];
      if (l === "ready")
        x(`You’ve paid artists for ${i.need.toLocaleString()} plays. That makes you an Xtrata Music Hero.`), L.push(rr("al-primary", `Claim your ${g} record`, () => i.go("name"), i.busy), dn("p", "al-hint", "Free. One tap with Face ID or your fingerprint."), rr("al-link", "Later", i.later));
      else if (l === "name")
        b ? (x(`Your record will carry ${b} beside your player’s address.`), L.push(rr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy), rr("al-link", "Use your address only", () => i.claim("none"), i.busy))) : i.name === null ? (x("Right now it will carry your player’s address. A .btc name makes it yours at a glance."), L.push(
          Ym("Have a name in Leather or Xverse", "Connect that wallet and link your player to it", () => i.go("have"), i.busy),
          Ym("Get a name", "Where to get one, and how to put it on your player", () => i.go("get"), i.busy),
          rr("al-primary", "Claim with your address", () => i.claim("none"), i.busy)
        )) : (x("Could not check for a .btc name just now.", "ppp-warn"), L.push(rr("al-primary", "Check again", i.refresh, i.busy), rr("al-link", "Claim with your address only", () => i.claim("none"), i.busy))), L.push(dn("p", "al-hint", "What is on the plaque cannot be changed afterwards.")), L.push(rr("al-link", "Later", i.later));
      else if (l === "have")
        i.main ? !i.linked && i.canLink ? (x(`Link this player to ${i.main}. Your plays and likes are then credited to that wallet’s name. One signature in your wallet: nothing is spent.`), L.push(rr("al-primary", "Link your player", i.link, i.busy))) : i.linked ? b ? (x(`Found it: ${b}. It goes on your plaque beside your player’s address.`), L.push(rr("al-primary", `Claim with ${b}`, () => i.claim("auto"), i.busy))) : (x(i.name === null ? `${i.main} has no primary .btc name yet. Set one in your wallet, then check again.` : "Could not check for the name just now.", i.name === null ? "" : "ppp-warn"), L.push(rr("al-primary", "Check again", i.refresh, i.busy))) : (x(`Linking is not open for ${i.main} right now. You can send a name to your player instead.`, "ppp-warn"), L.push(rr("al-primary", "See how", () => i.go("get"), i.busy))) : (x("Connect the Leather or Xverse wallet that holds your .btc name."), L.push(rr("al-primary", "Connect your wallet", i.connect, i.busy))), L.push(rr("al-link", "Back", () => i.go("name")));
      else if (l === "get") {
        const H = dn("ol", "aw-steps"), $ = dn("li");
        $.append("Get a name at BNS One. You need a Stacks wallet (Leather or Xverse) with a little STX. ");
        const V = dn("a", "", "Open BNS One ↗");
        V.href = "https://bns.one", V.target = "_blank", V.rel = "noopener", $.append(V);
        const O = dn("li");
        O.append("Then come back and choose “Have a name in Leather or Xverse”. Or send the name to your player’s own address:", dn("span", "ppp-addr-full", i.player), i.copyAddress());
        const D = dn("li", "", "Check again, and your name shows on the preview before you claim.");
        H.append($, O, D), h.append(H), L.push(rr("al-primary", "Got the name? Check again", () => {
          i.refresh(), i.go("name");
        }, i.busy), rr("al-link", "Back", () => i.go("name")));
      } else if (l === "making") {
        if (x("It is being written to Xtrata with your plaque on it. About a minute: keep this page open and it carries on by itself."), i.claimLink) {
          const H = dn("p", "al-hint"), $ = dn("a", "", "See the claim on-chain ↗");
          $.href = i.claimLink, $.target = "_blank", $.rel = "noopener", H.append($), h.append(H);
        }
      } else if (x(`${g} record ${dB(i.number)}${i.inscription !== void 0 ? ` · Xtrata inscription #${i.inscription}` : ""}. In your player now, and yours for good.`), L.push(rr("al-primary", "See it in your player", i.done)), i.inscription !== void 0) {
        const H = dn("a", "al-link", "Open it full screen ↗");
        H.href = `/i/${i.inscription}`, H.target = "_blank", H.rel = "noopener", L.push(H);
      }
      if (i.status.length) {
        const H = dn("div", "al-status");
        H.setAttribute("role", "status"), H.append(...i.status), h.append(H);
      }
      i.asking ? h.append(dn("p", "al-hint al-hint--ask", "Continue in the box below.")) : h.append(...L);
      const j = dn("div", "al-body al-body--welcome");
      j.append(h), e.hidden = !1, e.replaceChildren(u, j);
    }
  };
}
const bf = (e) => {
  var t;
  return ((t = e.compilation) == null ? void 0 : t.primary) ?? e.artist;
}, je = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, In = (e, t, n = "") => {
  const r = je("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Yl = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), qm = (e) => {
  const t = Ur(e).length;
  return `${t} ${t === 1 ? "song" : "songs"}`;
};
function ql(e, t, n = "", r = "") {
  const s = je("span", "", "ppp-rel-art" + (e ? "" : " is-blank") + (r ? " " + r : "")), o = e || n;
  if (o) {
    const i = document.createElement("img");
    i.src = o, i.alt = "", i.decoding = "async", s.append(i);
  }
  return e || s.append(je("span", t)), s;
}
const Sf = (e) => !!e && uu(e.id) && typeof e.title == "string" && Array.isArray(e.tracks) && e.tracks.length > 0 && typeof e.artist == "string";
function pB(e) {
  let t = null, n = { copies: !1, sales: !1 }, r = !1, s = "", o = "";
  const i = (() => {
    try {
      const k = new URLSearchParams(location.search).get("release");
      return uu(k) ? k : null;
    } catch {
      return null;
    }
  })();
  let c = i ? { id: i } : null;
  const u = (k) => "xtrata.radio.releases.shelf.v1:" + k;
  let d = null;
  const h = (k) => "xtrata.radio.rack.archived.v1:" + k;
  let l = null;
  const g = (k, C, q) => {
    const re = Array.isArray(C) ? C.filter(uu) : [];
    l = { for: k, ids: new Set(re) }, q && e.store.set(h(k), re.length ? JSON.stringify(re) : null);
  }, b = () => {
    const k = e.player().address;
    if (!k) return /* @__PURE__ */ new Set();
    if ((l == null ? void 0 : l.for) !== k)
      try {
        g(k, JSON.parse(e.store.get(h(k)) || "[]"), !1);
      } catch {
        g(k, [], !1);
      }
    return l.ids;
  };
  let v = !1, x = -1 / 0;
  const L = (k, C, q) => {
    const re = Array.isArray(C) ? C.filter(Sf).map((fe) => ({ ...fe, hidden: !!fe.hidden })) : [];
    d = { for: k, albums: re, fresh: q }, q && e.store.set(u(k), JSON.stringify(re));
  }, j = (k) => {
    try {
      L(k, JSON.parse(e.store.get(u(k)) || "[]"), !1);
    } catch {
      L(k, [], !1);
    }
  }, H = () => {
    const k = e.player().address;
    return k && (d == null ? void 0 : d.for) === k ? d.albums : [];
  };
  async function $(k, C = "", q) {
    const re = e.player();
    if (!re.address || !re.unlocked)
      return o = "Unlock your player first.", e.changed(), !1;
    if (v) return !1;
    v = !0, o = "", e.changed();
    try {
      const fe = await e.signShelf(k, C), Ae = await e.json("/radio/release/shelf", Yl(q ? { ...fe, fund: q } : fe));
      return L(re.address, Ae == null ? void 0 : Ae.albums, !0), Array.isArray(Ae == null ? void 0 : Ae.archived) && g(re.address, Ae.archived, !0), O(Ae == null ? void 0 : Ae.pay) ? ue(re.address, Ae.pay) : k === "add" && ue(re.address, null, C), !0;
    } catch (fe) {
      return k !== "list" && (o = fe.message || "That did not work. Try again."), !1;
    } finally {
      v = !1, e.changed();
    }
  }
  const V = (k) => "xtrata.radio.releases.orders.v1:" + k, O = (k) => !!k && /^[0-9a-f]{16}$/.test(k.order) && uu(k.release) && typeof k.to == "string" && /^\d{1,12}$/.test(k.amount) && typeof k.memo == "string", D = (k) => {
    if (!k) return {};
    try {
      const C = JSON.parse(e.store.get(V(k)) || "{}");
      return C && typeof C == "object" ? Object.fromEntries(Object.entries(C).filter(([, q]) => O(q))) : {};
    } catch {
      return {};
    }
  };
  function ue(k, C, q = (C == null ? void 0 : C.release) ?? "") {
    var fe;
    const re = D(k);
    C ? re[C.release] = { ...((fe = re[C.release]) == null ? void 0 : fe.order) === C.order ? re[C.release] : {}, ...C } : delete re[q], e.store.set(V(k), Object.keys(re).length ? JSON.stringify(re) : null);
  }
  const ne = /* @__PURE__ */ new Set(), ee = /* @__PURE__ */ new Map();
  async function w(k, C, q = !1) {
    var re, fe, Ae;
    if (!ne.has(C.order)) {
      ne.add(C.order), ee.set(C.order, e.now()), q && (o = "", e.changed());
      try {
        const le = await e.json("/radio/release/paid", Yl({ order: C.order, ...C.txid ? { txid: C.txid } : {} }));
        (le == null ? void 0 : le.status) === "paid" ? (ue(k, null, C.release), (C.split || (re = C.shares) != null && re.plays && C.shares.plays !== "0") && ((fe = e.albumArrived) == null || fe.call(e)), ((Ae = c == null ? void 0 : c.view) == null ? void 0 : Ae.id) === C.release && (c.view = { ...c.view, added: c.view.added + 1 }), o = "", ne.delete(C.order), (d == null ? void 0 : d.for) === k && (d.fresh = !1), e.player().unlocked && await $("list")) : (O(le) && ue(k, { ...C, ...le }), q && (le == null ? void 0 : le.status) === "pending" && (o = "No payment found yet. If you have just paid, give it a minute and check again."));
      } catch (le) {
        /did not go through|does not pay this order/.test(le.message || "") && ue(k, { ...C, txid: void 0, status: "pending" }), (q || C.txid) && (o = le.message || "The payment could not be checked right now. Nothing is lost.");
      } finally {
        ne.delete(C.order), e.changed();
      }
    }
  }
  async function E(k, C, q) {
    if (!s) {
      s = "Approve the payment in your wallet…", o = "", e.changed();
      try {
        if ((q.split || q.shares) && !e.paySplit) throw new Error("Paying for this album is not available here.");
        const re = q.split || q.shares ? await e.paySplit(k, q) : await e.pay(k, q.to, BigInt(q.amount), q.memo), fe = { ...q, txid: re || void 0, status: "confirming" };
        ue(C, fe), s = "", w(C, fe);
      } catch (re) {
        o = /cancel/i.test(re.message || "") ? "Payment cancelled. Nothing was sent." : re.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function R(k, C, q) {
    if (!(s || !e.playerPay)) {
      s = "Confirm in the listening wallet box…", o = "", e.changed();
      try {
        const re = await e.playerPay.pay(C, q), fe = { ...C, txid: re || void 0, status: "confirming" };
        ue(k, fe), s = "", w(k, fe);
      } catch (re) {
        o = /cancel/i.test(re.message || "") ? "Payment cancelled. Nothing was paid." : re.message || "Not paid. Nothing was sent.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  async function U(k) {
    const C = e.player();
    if (ge(k) > 0n) {
      if (!await Le(k) || !C.address) return;
    } else if (!await $("add", k.id) || !C.address) return;
    const q = D(C.address)[k.id];
    q && await R(C.address, q, k.title);
  }
  const W = (k, C) => {
    const q = e.playerPay;
    if (!(q != null && q.can())) return null;
    const re = q.balance(), fe = k + q.fee(C);
    return re === void 0 ? { ok: !0 } : re >= fe ? { ok: !0 } : { ok: !1, has: re, needs: fe };
  };
  async function Q(k) {
    const C = e.player();
    if (ge(k) > 0n) {
      if (!await Le(k) || !C.address) return;
    } else if (!await $("add", k.id) || !C.address) return;
    const q = D(C.address)[k.id], re = e.main();
    q && re && await E(re, C.address, q);
  }
  const ge = (k) => {
    var q, re;
    const C = (re = (q = k.edition) == null ? void 0 : q.terms) == null ? void 0 : re.plays;
    return C && /^\d{1,12}$/.test(C) ? BigInt(C) : 0n;
  };
  async function Le(k) {
    const C = e.player();
    if (!C.address || !e.album)
      return o = "Your player needs an update before it can take this album. Try again shortly.", e.changed(), !1;
    let q;
    try {
      q = await e.album.next(C.address);
    } catch {
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    }
    if (!Number.isSafeInteger(q) || q < 1)
      return o = "Could not pick a wallet for this album right now. Try again.", e.changed(), !1;
    for (let re = 0; re < 5; re++, q++) {
      let fe;
      try {
        fe = await e.album.bind(q);
      } catch (Ae) {
        return o = Ae.message || "Your player could not make a wallet for this album.", e.changed(), !1;
      }
      if (await $("add", k.id, fe)) return !0;
      if (!/just taken/.test(o)) return !1;
    }
    return !1;
  }
  function Je() {
    if (r || (r = !0, e.json("/radio/release/config").then((C) => {
      t = (C == null ? void 0 : C.enabled) === !0, n = { copies: t && (C == null ? void 0 : C.copies) === !0, sales: t && (C == null ? void 0 : C.sales) === !0 };
    }, () => {
      t = !1, r = !1;
    }).finally(e.changed)), !t) return;
    if (c && !c.view && !c.error) {
      const C = c;
      C.error = "", e.json("/radio/release/view?id=" + C.id).then(
        (q) => {
          Sf(q) ? (C.view = q, delete C.error) : C.error = "This release could not be read.";
        },
        (q) => {
          C.error = q.message || "This release could not be opened right now.";
        }
      ).finally(e.changed);
    }
    const k = e.player();
    if (k.address) {
      (d == null ? void 0 : d.for) !== k.address && j(k.address), k.unlocked && !(d != null && d.fresh) && !v && e.now() - x > 6e4 && (x = e.now(), $("list"));
      for (const C of Object.values(D(k.address)))
        if ((C.txid || C.status === "confirming") && !ne.has(C.order) && e.now() - (ee.get(C.order) ?? -1 / 0) > 2e4) {
          const q = k.address;
          w(q, C).then(() => {
            setTimeout(() => e.changed(), 20500);
          });
        }
    }
  }
  const N = () => t ? H().filter((k) => !k.hidden) : [];
  function M(k, C) {
    const q = je("ol", "", "ppp-rel-songs");
    return k.forEach((re, fe) => {
      const Ae = je("li");
      Ae.append(ql(e.art.song(re.id, !0) || "", String(fe + 1), C), je("span", re.title)), q.append(Ae);
    }), q;
  }
  function ce() {
    if (!t || !c || c.dismissed) return [];
    if (!c.view) return c.error ? [je("p", `♫ ${c.error}`, "ppp-warn")] : [je("p", "♫ Opening this release…", "ppp-mute")];
    const k = c.view, C = je("div", "", "ppp-release-in"), q = je("p", "", "ppp-release-in__h"), re = BigInt(/^\d{1,12}$/.test(k.price ?? "") ? k.price : "0");
    q.append(je("b", k.title), je("span", `${k.subtitle || e.who(bf(k))} · ${qm(k)}${re > 0n ? ` · ${Vr(re)} STX` : ""}`));
    const fe = Ur(k), Ae = e.art.cover(k.cover) || (k.cover ? "" : fe[0] && e.art.song(fe[0].id, !0) || ""), le = je("div", "", "ppp-rel-top");
    le.append(ql(Ae, "💿", "", "is-cover"), q), C.append(le, M(fe.map((pe) => ({ id: pe.id, title: pe.title || `#${pe.id}` })), e.art.cover(k.cover))), C.append(je("p", `${k.compilation ? `Made by ${e.who(bf(k))} from their own collection` : `Released by ${e.who(k.artist)}`}. ${k.added === 1 ? "1 player has" : `${k.added.toLocaleString()} players have`} added it.`, "ppp-mute"));
    const { lines: ke, row: Pe } = _e(k, "above");
    return C.append(...ke), Pe.append(In("Not now", () => {
      c && (c.dismissed = !0), e.changed();
    }, "quiet")), C.append(Pe), s && C.append(je("p", s, "ppp-cyan")), o && C.append(je("p", o, "ppp-warn")), [C];
  }
  function _e(k, C) {
    var ke, Pe, pe, Ce, ot, yt, I, Y, se, J;
    const q = { lines: [], append(...te) {
      this.lines.push(...te);
    } }, re = BigInt(/^\d{1,12}$/.test(k.price ?? "") ? k.price : "0"), fe = e.player(), Ae = H().find((te) => te.id === k.id), le = je("div", "", "ppp-award__row");
    if (Ae)
      q.append(je("p", "In your player ✓ It stays there until you hide or remove it.", "ppp-ok")), le.append(In("Play it", () => e.open(k), "primary"));
    else if (!fe.address)
      q.append(je("p", `Make your player first (${C}), then add this album to it. It plays with your own plays, and every play pays the artist.`, "ppp-mute")), C !== "above" && le.append(In("Make your player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (!fe.unlocked)
      q.append(je("p", "Unlock your player to add this album to it.", "ppp-mute")), C !== "above" && le.append(In("Unlock your player", () => window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), "primary"));
    else if (re > 0n) {
      const te = D(fe.address)[k.id], Ee = e.main(), ae = `${Vr((te == null ? void 0 : te.amount) ?? re)} STX`;
      if (te != null && te.txid || (te == null ? void 0 : te.status) === "confirming") {
        q.append(je("p", "Payment sent ✓ Waiting for it to confirm (a few minutes). The album appears in your player by itself.", "ppp-ok"));
        const Se = In("Check now", () => void w(fe.address, te, !0));
        Se.disabled = ne.has(te.order), le.append(Se);
      } else {
        const Se = ge(k);
        if (((Pe = (ke = k.edition) == null ? void 0 : ke.content) == null ? void 0 : Pe.payout) === "per-song") {
          const ht = BigInt((te == null ? void 0 : te.amount) ?? re);
          q.append(je("p", `This album costs ${ae}, paid in one go${Se > 0n ? `: ${Vr(Se)} STX goes into a new album wallet in your player, as about ${(((Ce = (pe = k.edition) == null ? void 0 : pe.terms) == null ? void 0 : Ce.playsApprox) ?? 0).toLocaleString()} plays of this album, and the rest` : ", and it"} is split equally by song between the wallets that hold its songs (${Vr(ht - Se)} STX). Xtrata takes nothing and never holds the money.`, "ppp-mute"));
        } else if (Se > 0n) {
          const ht = BigInt((te == null ? void 0 : te.amount) ?? re);
          q.append(je("p", `This album costs ${ae}, paid in one go: ${Vr(ht - Se)} STX goes straight to ${e.who(k.artist)}, and ${Vr(Se)} STX goes into a new album wallet in your player, as about ${(((yt = (ot = k.edition) == null ? void 0 : ot.terms) == null ? void 0 : yt.playsApprox) ?? 0).toLocaleString()} plays of this album. Xtrata takes nothing and never holds the money. When those plays run out it plays from your own.`, "ppp-mute"));
        } else q.append(je("p", `This album costs ${ae}. You pay ${e.who(k.artist)} directly: Xtrata takes nothing, never holds the money and cannot refund it. Once paid it is in your player for good, and it plays with your own plays.`, "ppp-mute"));
        const Ie = W(BigInt((te == null ? void 0 : te.amount) ?? re), te ?? (Se > 0n || ((Y = (I = k.edition) == null ? void 0 : I.content) == null ? void 0 : Y.payout) === "per-song"));
        if (Ie && !Ie.ok && q.append(je("p", `Your player has ${Vr(Ie.has)} STX: not enough for ${ae} and the network fee (${Vr(Ie.needs)} STX in all). Add plays under You, or pay from a Stacks wallet.`, "ppp-warn")), !n.sales && !te) q.append(je("p", "Buying is paused right now.", "ppp-warn"));
        else if (te) {
          if (Ie != null && Ie.ok) {
            const tt = In(`Pay ${ae} from my player`, () => void R(fe.address, te, k.title), "primary");
            tt.disabled = !!s, le.append(tt);
          }
          if (Ee) {
            const tt = In(`Pay ${ae} from my wallet`, () => void E(Ee, fe.address, te), Ie != null && Ie.ok ? "" : "primary");
            tt.disabled = !!s, le.append(tt);
          } else if (te.split || te.shares) {
            const tt = te.shares ? "every song holder" : "the artist";
            q.append(je("p", Ie != null && Ie.ok ? `Or connect a Stacks wallet (Xverse or Leather): one approval pays ${tt}${te.split || (se = te.shares) != null && se.plays ? " and your album wallet" : ""} together.` : `Connect a Stacks wallet (Xverse or Leather) to pay: one approval pays ${tt}${te.split || (J = te.shares) != null && J.plays ? " and your album wallet" : ""} together.`, "ppp-mute")), le.append(In("Connect Stacks wallet", Ru, Ie != null && Ie.ok ? "" : "primary"));
          } else
            q.append(je("p", Ie != null && Ie.ok ? "Or connect a Stacks wallet, or pay from any wallet exactly like this:" : "Connect a Stacks wallet to pay here. Or pay from any wallet, exactly like this:", "ppp-mute")), le.append(In("Connect Stacks wallet", Ru, Ie != null && Ie.ok ? "" : "primary"));
          if (!te.split && !te.shares) {
            const tt = je("div", "", "ppp-rel-pay"), mt = (Bt, Ct, dt) => {
              const qt = je("p");
              return qt.append(je("span", Bt), je("code", Ct), qr(`order-${dt}:${te.order}`, "Copy", () => Ct, "tiny", e.changed)), qt;
            };
            tt.append(mt("Send", Vr(te.amount) + " STX", "amount"), mt("To", te.to, "to"), mt("Memo", te.memo, "memo")), q.append(tt, je("p", "The memo is what ties the payment to your player. Without it the album cannot be added.", "ppp-mute"));
          }
          const ht = In("Paid? Check now", () => void w(fe.address, te, !0));
          ht.disabled = ne.has(te.order), le.append(ht);
        } else {
          if (Ie != null && Ie.ok) {
            const tt = In(`Buy · ${ae} from my player`, () => void U(k), "primary");
            tt.disabled = v || !!s, le.append(tt);
          }
          const ht = In(Ie != null && Ie.ok ? "Pay from a Stacks wallet" : `Buy · ${ae}`, () => void Q(k), Ie != null && Ie.ok ? "" : "primary");
          ht.disabled = v || !!s, le.append(ht);
        }
      }
    } else {
      q.append(je("p", "Add it and it stays in your player. It plays with your own plays, and every play pays the artist.", "ppp-mute"));
      const te = In("Add to your player", () => {
        $("add", k.id).then((Ee) => {
          var ae;
          Ee && ((ae = c == null ? void 0 : c.view) == null ? void 0 : ae.id) === k.id && (c.view = { ...c.view, added: c.view.added + 1 });
        });
      }, "primary");
      te.disabled = v, le.append(te);
    }
    return { lines: q.lines, row: le };
  }
  function Be(k) {
    if (!t) return [je("p", "Buying is not open right now.", "ppp-mute")];
    const { lines: C, row: q } = _e(k, "under You");
    return [...C, ...q.childElementCount ? [q] : [], ...s ? [je("p", s, "ppp-cyan")] : [], ...o ? [je("p", o, "ppp-warn")] : []];
  }
  const Ze = () => {
    var k;
    return `${s}|${o}|${v}|${(k = e.playerPay) != null && k.can() ? String(e.playerPay.balance() ?? "?") : "-"}|${JSON.stringify(D(e.player().address))}|${H().map((C) => C.id + ":" + (C.copy ?? "")).join(",")}`;
  }, Yt = (k) => {
    const C = H().find((q) => q.id === k);
    return C ? C.copy ?? null : void 0;
  };
  let et = !1;
  function ve() {
    const k = t ? H() : [];
    if (!k.length) return null;
    const C = je("details", "", "ppp-release-manage");
    C.open = et, C.ontoggle = () => {
      et = C.open;
    };
    const q = k.filter((fe) => fe.hidden).length;
    C.append(je("summary", `Albums I added (${k.length}${q ? `, ${q} hidden` : ""})`));
    const re = e.player().unlocked;
    re || C.append(je("p", "Unlock your player to hide or remove an album.", "ppp-mute"));
    for (const fe of k) {
      const Ae = je("div", "", "ppp-release-row" + (fe.hidden ? " is-hidden" : "")), le = je("span", "", "ppp-release-row__t");
      le.append(je("b", fe.title), je("span", `${fe.subtitle || e.who(bf(fe))}${fe.hidden ? " · hidden" : ""}`));
      const ke = In(fe.hidden ? "Show" : "Hide", () => void $(fe.hidden ? "show" : "hide", fe.id), "tiny"), Pe = In("Remove", () => void $("remove", fe.id), "tiny");
      ke.disabled = Pe.disabled = !re || v, Ae.append(le, ke, Pe), C.append(Ae);
    }
    return C.append(je("p", "Hide keeps an album but out of sight. Remove takes it off your player; you can add it again from its link.", "ppp-mute")), o && !c && C.append(je("p", o, "ppp-warn")), C;
  }
  let Ne = null, he = [], de = null;
  const A = je("input");
  A.maxLength = 60, A.placeholder = "Title of the single, EP or album", A.setAttribute("aria-label", "Release title");
  const P = je("input");
  P.maxLength = 80, P.placeholder = "Artist name shown under the title", P.setAttribute("aria-label", "Artist name");
  const X = je("input");
  X.inputMode = "numeric", X.placeholder = "Cover: an inscription number (optional; the first song’s artwork if left empty)", X.setAttribute("aria-label", "Cover inscription number");
  const ye = je("input");
  ye.inputMode = "decimal", ye.placeholder = "Price in STX, e.g. 2 (0 makes it free)", ye.setAttribute("aria-label", "Price in STX");
  let be = null;
  const Xe = (k, C, q = "") => {
    be = (be == null ? void 0 : be.id) === k && be.what === C ? null : { id: k, what: C }, (be == null ? void 0 : be.what) === "price" && (ye.value = q), o = "", e.changed();
  };
  async function at(k, C) {
    if (s) return;
    const q = CC(ye.value);
    if (q === null || !EC(q)) {
      o = "A price is 0 (free), or 0.1 to 1,000 STX.", e.changed();
      return;
    }
    s = "Sign in your wallet (nothing is spent)…", o = "", e.changed();
    try {
      const re = { artist: k, release: C.id, price: q.toString(), issued: e.now() }, fe = await e.sign(k, $C(re));
      s = "Saving the price…", e.changed(), await e.json("/radio/release/price", Yl({ request: re, signature: fe })), o = q > 0n ? `Price set ✓ “${C.title}” now costs ${Vr(q)} STX, paid straight to this wallet.` : `“${C.title}” is free again ✓`, be = null, qe(k, !0);
    } catch (re) {
      o = re.message || "The price was not changed.";
    } finally {
      s = "", e.changed();
    }
  }
  const Ye = (k) => `${location.origin}${location.pathname}?release=${k}`;
  function $e(k) {
    Ne = { for: k, loading: !0 }, he = [], e.changed(), e.json("/radio/release/songs?wallet=" + encodeURIComponent(k)).then(
      (C) => {
        const q = Array.isArray(C == null ? void 0 : C.songs) ? C.songs.filter((re) => Number.isSafeInteger(re == null ? void 0 : re.id) && typeof re.title == "string") : null;
        Ne = q ? { for: k, songs: q, more: !!C.more } : { for: k, error: "Your songs could not be read right now." };
      },
      (C) => {
        Ne = { for: k, error: C.message || "Your songs could not be read right now." };
      }
    ).finally(e.changed);
  }
  function qe(k, C = !1) {
    !C && (de == null ? void 0 : de.for) === k && e.now() - de.at < 6e4 || (de = { for: k, list: (de == null ? void 0 : de.for) === k ? de.list : [], at: e.now() }, e.json("/radio/release/by?artist=" + encodeURIComponent(k)).then((q) => {
      Array.isArray(q == null ? void 0 : q.releases) && (de = { for: k, list: q.releases.filter(Sf), at: e.now() });
    }, () => {
    }).finally(e.changed));
  }
  async function Fe(k) {
    if (!s) {
      s = "Checking your release…", o = "", e.changed();
      try {
        const C = X.value.trim().replace(/^#/, ""), q = a2({ title: A.value.trim(), subtitle: P.value.trim(), tracks: [...he], cover: C ? Number(C) : null });
        s = "Sign in your wallet (nothing is spent)…", e.changed();
        const re = { artist: k, hash: c2(q), issued: e.now() }, fe = await e.sign(k, kC(re));
        s = "Releasing…", e.changed();
        const Ae = await e.json("/radio/release/create", Yl({ definition: q, request: re, signature: fe }));
        o = `${Ae.existing ? "Already released" : "Released"} ✓ “${Ae.title}”. Its link is below.`, he = [], A.value = "", X.value = "", e.audition.stop(), qe(k, !0);
      } catch (C) {
        o = C.message || "Not released.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  const It = () => {
    queueMicrotask(() => e.audition.stop());
  }, Mt = /* @__PURE__ */ new Set();
  function xt(k) {
    const C = he.map((I) => k.find((Y) => Y.id === I)).filter((I) => !!I), q = X.value.trim().replace(/^#/, ""), re = /^\d{1,9}$/.test(q) ? Number(q) : null, fe = e.art.cover(re), Ae = C[0] ? e.art.song(C[0].id, !0) : null, le = je("div", "", "ppp-release-preview");
    le.append(je("p", "How it will look", "ppp-featured__h"));
    const ke = je("p", "", "ppp-release-in__h"), Pe = je("b", A.value.trim() || "Untitled"), pe = je("span", `${P.value.trim() || e.who(e.main())} · ${C.length} ${C.length === 1 ? "song" : "songs"}`);
    ke.append(Pe, pe);
    const Ce = je("div", "", "ppp-rel-top");
    Ce.append(ql(re ? fe : Ae || "", "💿", "", "is-cover"), ke), le.append(Ce, M(C.map((I) => ({ id: I.id, title: I.title })), fe));
    const ot = C.filter((I) => e.art.song(I.id, !0) === null).length, yt = [];
    re && !fe && yt.push(`Looking for an image in #${re}… If none appears, that inscription is not a picture.`), ot && yt.push(`Finding artwork for ${ot} ${ot === 1 ? "song" : "songs"}…`), !ot && C.some((I) => e.art.song(I.id, !1) === "") && yt.push(`A numbered square is a song with no artwork of its own${fe ? ": it shows the cover, dimmed" : ""}.`);
    for (const I of yt) le.append(je("p", I, "ppp-mute"));
    return A.oninput = () => {
      Pe.textContent = A.value.trim() || "Untitled";
    }, P.oninput = () => {
      pe.textContent = `${P.value.trim() || e.who(e.main())} · ${C.length} ${C.length === 1 ? "song" : "songs"}`;
    }, X.onchange = () => e.changed(), le;
  }
  function gt() {
    var q;
    const k = e.main();
    if (!t || !k)
      return Ne && (Ne = null, he = [], It()), null;
    const C = [je("p", "Put your own songs out as a single, an EP or an album. Listeners add it to their player, and every play pays you. Nothing to pay, and no money passes through Xtrata.", "ppp-mute")];
    if (Ne && Ne.for !== k && (Ne = null, he = [], Mt.clear(), It()), !Ne) C.push(In("Show the songs in your wallet", () => $e(k), "primary"));
    else if (Ne.loading) C.push(je("p", "Reading your wallet…", "ppp-cyan"));
    else if (Ne.error) C.push(je("p", Ne.error, "ppp-warn"), In("Try again", () => $e(k)));
    else if (!Ne.songs.length) C.push(je("p", "No songs found in this wallet. A release is made by the wallet that holds its song masters.", "ppp-mute"));
    else {
      C.push(je("p", "Tap your songs in the order they should play. Tap one again to take it out.", "ppp-cyan"));
      const re = je("div", "", "ppp-release-songs");
      for (const le of Ne.songs) {
        const ke = he.indexOf(le.id), Pe = je("div", "", "ppp-release-song" + (ke >= 0 ? " is-on" : "")), pe = e.audition.state(le.id);
        pe !== "idle" && Mt.add(le.id);
        const Ce = In(pe === "playing" ? "❚❚" : pe === "loading" ? "…" : "▶", () => e.audition.toggle(le.id), "ppp-release-hear" + (pe === "playing" ? " is-on" : ""));
        Ce.setAttribute("aria-label", pe === "playing" ? `Stop ${le.title}` : `Listen to ${le.title}`), Ce.title = pe === "error" ? "This song could not be played just now" : pe === "playing" ? "Stop" : "Listen (free: it is your own song)";
        const ot = e.art.song(le.id, ke >= 0 || Mt.has(le.id)), yt = In("", () => {
          he = ke >= 0 ? he.filter((I) => I !== le.id) : [...he, le.id], e.changed();
        }, "ppp-release-pick");
        yt.setAttribute("aria-pressed", String(ke >= 0)), yt.append(je("i", ke >= 0 ? String(ke + 1) : "+"), je("b", le.title), je("span", pe === "error" ? "could not play" : `${le.artist ? le.artist + " · " : ""}#${le.id}`, pe === "error" ? "ppp-warn" : "")), Pe.append(Ce, ql(ot || "", ot === "" ? "♪" : "", ""), yt), re.append(Pe);
      }
      C.push(re), Ne.more && C.push(je("p", "This wallet holds a lot: only the first few hundred inscriptions were looked through.", "ppp-mute")), !P.value && he.length && (P.value = ((q = Ne.songs.find((le) => le.id === he[0])) == null ? void 0 : q.artist) || "");
      const fe = he.length === 0 ? "release" : he.length === 1 ? "single" : he.length <= 6 ? "EP" : "album", Ae = In(he.length ? `Sign and release this ${fe} · ${he.length} ${he.length === 1 ? "song" : "songs"}` : "Pick at least one song", () => void Fe(k), "primary");
      Ae.disabled = !he.length || !!s, C.push(A, P, X), he.length && C.push(xt(Ne.songs)), C.push(Ae);
    }
    if (s && C.push(je("p", s, "ppp-cyan")), o && !c && C.push(je("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), qe(k), (de == null ? void 0 : de.for) === k && de.list.length) {
      C.push(je("p", "Your releases", "ppp-featured__h"));
      for (const re of de.list) {
        const fe = je("div", "", "ppp-release-row"), Ae = je("span", "", "ppp-release-row__t"), le = BigInt(/^\d{1,12}$/.test(re.price ?? "") ? re.price : "0"), ke = le > 0n ? ` · ${Vr(le)} STX · ${(re.sold ?? 0).toLocaleString()} sold` : n.sales ? " · free" : "";
        if (Ae.append(je("b", re.title), je("span", `${qm(re)} · added by ${re.added.toLocaleString()} ${re.added === 1 ? "player" : "players"}${ke}`)), fe.append(Ae, qr("release-link:" + re.id, "Copy link", () => Ye(re.id), "tiny", e.changed)), n.sales) {
          const pe = In("Price", () => Xe(re.id, "price", le > 0n ? Vr(le) : ""), "tiny");
          pe.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === re.id && be.what === "price")), fe.append(pe);
        }
        if (n.copies && e.copies) {
          const pe = In("Send copies", () => Xe(re.id, "copies"), "tiny");
          pe.setAttribute("aria-expanded", String((be == null ? void 0 : be.id) === re.id && be.what === "copies")), fe.append(pe);
        }
        if (C.push(fe), (be == null ? void 0 : be.id) !== re.id) continue;
        const Pe = je("div", "", "ppp-release-way");
        if (be.what === "price" && n.sales) {
          const pe = In("Sign this price", () => void at(k, re), "primary");
          pe.disabled = !!s, Pe.append(
            je("p", "Put a price on this release. Each listener then pays you that price once to add it, straight to this wallet. Xtrata takes nothing, never holds the money and cannot refund a sale: a refund is between you and the buyer. Players that already have it keep it.", "ppp-mute"),
            ye,
            pe
          );
        } else be.what === "copies" && n.copies && e.copies && Pe.append(...e.copies(k, { id: re.id, title: re.title }));
        Pe.childNodes.length && C.push(Pe);
      }
    }
    return C;
  }
  const ft = () => t === !0 && (!!(c != null && c.view) && !c.dismissed || !!(Ne != null && Ne.songs) && !!e.main()), rn = () => t ? H() : [];
  return { sync: Je, albums: N, banner: ce, manage: ve, fold: gt, wantsArt: ft, enabled: () => t === !0, all: rn, isArchived: (k) => b().has(k) || rn().some((C) => C.id === k && C.hidden), putAway: (k, C) => $(C ? "hide" : "show", k), removeAlbum: (k) => $("remove", k), gave: (k, C) => {
    const q = e.player().address;
    q && (L(q, k, !0), Array.isArray(C) && g(q, C, !0), e.changed());
  }, buyBox: Be, buyState: Ze, owned: Yt, note: () => o, busy: () => v };
}
const xf = "xtrata.radio.replace.v1", dr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, cs = (e, t, n = "") => {
  const r = dr("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, Km = (e) => (Number(e) / 1e6).toLocaleString("en-GB", { maximumFractionDigits: 6 });
function gB(e) {
  let n = (() => {
    try {
      const v = JSON.parse(e.store.get(xf) || "null");
      return v && typeof v.old == "string" ? v : null;
    } catch {
      return null;
    }
  })();
  const r = (v) => {
    n = v, e.store.set(xf, v ? JSON.stringify(v) : null), e.changed();
  };
  let s = null, o = !1, i = "", c = !1;
  function u(v) {
    o || (s == null ? void 0 : s.for) === v && (s.n !== null || Date.now() - s.at < 3e4) || (o = !0, e.json("/radio/gift/shelf?root=" + encodeURIComponent(v) + "&limit=1").then(
      (x) => {
        s = { for: v, n: Number.isSafeInteger(x == null ? void 0 : x.total) ? x.total : null, at: Date.now() };
      },
      () => {
        s = { for: v, n: null, at: Date.now() };
      }
    ).finally(() => {
      o = !1, e.changed();
    }));
  }
  const d = () => !!n, h = () => !!(n != null && n.removed);
  function l(v) {
    v.listening && (i = "", r({ old: v.listening }));
  }
  const g = () => {
    i = "", r(null);
  };
  function b(v) {
    var O;
    if (!n) return null;
    n.removed && v.listening === n.old && (n = { old: n.old }, e.store.set(xf, JSON.stringify(n)));
    const x = [], L = (D, ue) => x.push(dr("p", `Replacing your old player · step ${D} of 3 · ${ue}`, "ppp-cyan")), j = () => cs("Stop · keep your old player", g, "quiet");
    if (v.listening && v.listening !== n.old) {
      if (!n.removed)
        return g(), null;
      x.push(dr("p", "Your new player is ready ✓ Your old one is empty and no longer on this device.", "ppp-ok")), v.phrase && !v.backedUp ? x.push(dr("p", "First, write down your new player’s 24 backup words. They are the only way back in if this passkey is ever lost."), cs("Back up your player · 24 words", e.backup, "primary")) : v.backedUp && x.push(dr("p", "Its 24 backup words are written down ✓", "ppp-ok"));
      const D = v.passkeyName ? `the one called “${v.passkeyName}”` : "the newest one";
      return x.push(dr("p", `Your phone still has the old player’s passkey. You can delete it in your phone’s saved passwords (search for “xtrata”) if you like: keep ${D}, which is this new player. Deleting a passkey cannot be undone, so do it only after the backup words are written down, and only if you are sure which is which. Leaving it there does no harm.`, "ppp-mute")), x.push(cs("Done", g, "quiet")), x;
    }
    if (!v.listening || n.removed)
      return n.removed ? (L(3, "claim your new player"), x.push(dr("p", "Old player removed from this device ✓ Now claim your free player: it is made with a new passkey and comes with 24 backup words.", "ppp-ok")), x.push(cs("Hide this", g, "quiet")), x) : null;
    if (u(n.old), v.step === "locked" || v.step === "intro")
      return L(1, "empty it"), x.push(dr("p", "Unlock your old player so it can be emptied."), cs("Unlock your old player", e.unlock, "primary"), j()), x;
    const H = e.keepBoth(v), $ = (D) => (L(1, "empty it"), x.push(dr("p", D, "ppp-warn")), H && x.push(cs("Keep both players instead", () => {
      g(), H();
    }, "primary")), x.push(j()), x);
    if (v.slot !== 0) return $("An album is open. Go back to your own player first.");
    if ((s == null ? void 0 : s.for) !== n.old)
      return L(1, "empty it"), x.push(dr("p", "Checking what this player has…", "ppp-mute"), j()), x;
    if (s.n === null) return $("Could not check whether this player has albums of its own, so it will not be removed. Try again shortly.");
    if (s.n > 0) return $(`This player has ${s.n === 1 ? "an album" : `${s.n} albums`} of its own. Replacing it would leave ${s.n === 1 ? "it" : "them"} behind, so it stays.`);
    if (((O = v.award) == null ? void 0 : O.state) === "claimed" && v.award.holds !== !1) return $("This player holds a Music Hero record. Send the record to another address first, or keep both players.");
    if (v.depositPending || v.entries.some((D) => ["prepared", "signed", "unknown", "pending"].includes(String(D.status))))
      return L(1, "empty it"), x.push(dr("p", "Something is still on its way in or out of this player. This carries on by itself once it has settled.", "ppp-mute"), j()), x;
    if (v.balance === void 0)
      return L(1, "empty it"), x.push(dr("p", "Checking what it holds…", "ppp-mute"), j()), x;
    if (v.balance > e.dust(v))
      return L(1, "empty it"), x.push(dr("p", `It holds ${Km(v.balance)} STX. Send it back${v.returnTo ? ` to ${e.who(v.returnTo)}` : ""} first: nothing may be left in a player you are about to remove.`)), v.returnTo || v.gift ? x.push(cs("Send everything back", e.returnAll, "primary")) : x.push(dr("p", "There is nowhere set to send it. Connect a Stacks wallet and link it to this player, then come back here.", "ppp-warn"), cs("Connect Stacks wallet", Ru, "primary")), x.push(j()), x;
    L(2, "remove it from this device"), x.push(dr("p", v.balance > 0n ? `Empty ✓ (the ${Km(v.balance)} STX left is less than the network fee to move it).` : "Empty ✓", "ppp-ok")), x.push(dr("p", "What stays behind with the old player: its likes, its play history and any progress toward a Music Hero award. Your new player starts fresh.", "ppp-mute"));
    const V = cs(c ? "Check the box below…" : "Remove your old player", () => {
      c || (c = !0, i = "", e.changed(), e.forget().then(() => {
        r({ old: n.old, removed: !0 });
      }, (D) => {
        i = /cancel/i.test((D == null ? void 0 : D.message) || "") ? "" : (D == null ? void 0 : D.message) || "It was not removed.";
      }).finally(() => {
        c = !1, e.changed();
      }));
    }, "primary");
    return V.disabled = c || !!v.busy, x.push(V, j()), i && x.push(dr("p", i, "ppp-warn")), x;
  }
  return { active: d, claiming: h, start: l, stop: g, lines: b };
}
const un = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, Na = (e, t, n = "") => {
  const r = un("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, yB = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) });
function mB(e) {
  const t = (g) => "xtrata.radio.move.to.v1:" + g;
  let n = null, r = !1, s = "", o = "", i = "", c = null;
  const u = (g) => {
    const b = (e.store.get(t(g)) || "").trim();
    return jn(b) && b !== g ? b : "";
  };
  async function d(g) {
    if (!r) {
      r = !0, e.changed();
      try {
        const b = encodeURIComponent(g), [v, x] = await Promise.all([e.json("/radio/release/songs?wallet=" + b), e.json("/radio/release/images?wallet=" + b)]);
        if (!Array.isArray(v == null ? void 0 : v.songs) || !Array.isArray(x == null ? void 0 : x.images)) throw new Error("unreadable");
        n = { for: g, at: Date.now(), error: "", view: {
          songs: v.songs.filter((L) => Number.isSafeInteger(L == null ? void 0 : L.id)).map((L) => ({ id: L.id, title: String(L.title ?? "") })),
          images: x.images.filter((L) => Number.isSafeInteger(L)),
          more: !!v.more || !!x.more
        } };
      } catch {
        n = { for: g, at: Date.now(), view: null, error: "Could not read what this player holds right now. Try again shortly." };
      } finally {
        r = !1, e.changed();
      }
    }
  }
  async function h(g, b) {
    if (!s) {
      s = g.id, o = "", e.changed();
      try {
        const v = await e.signGive(g.id, b, { title: g.title, copy: g.copy }), x = await e.json("/radio/release/give", yB(v));
        e.gave(x == null ? void 0 : x.albums, x == null ? void 0 : x.archived), o = `Given ✓ ${g.title} No. ${g.copy} is now in that player.`;
      } catch (v) {
        const x = (v == null ? void 0 : v.message) || "";
        o = /cancel/i.test(x) ? "" : x || "It was not given. Try again.";
      } finally {
        s = "", e.changed();
      }
    }
  }
  function l(g) {
    const b = e.player();
    if (!b.address) return null;
    const v = b.address, x = [];
    if (x.push(un("p", "For moving what this player holds to another player of yours, such as a new one with 24 backup words. Each thing goes only when you confirm it in the listening wallet box.", "ppp-mute")), !b.unlocked)
      return x.push(un("p", "Unlock your player first.", "ppp-warn")), x;
    const L = u(v);
    if (c || (c = un("input"), c.type = "text", c.placeholder = "SP… address of your other player", c.autocomplete = "off", c.spellcheck = !1, c.setAttribute("aria-label", "Address of the player to move to"), c.oninput = () => {
      i = c.value;
    }), !L) {
      c.value = i;
      const ne = Na("Move to this player", () => {
        const w = i.trim();
        if (!jn(w)) {
          o = "Enter a Stacks address starting SP (a .btc name will not work here).", e.changed();
          return;
        }
        if (w === v) {
          o = "That is this player itself. Enter the other player’s address.", e.changed();
          return;
        }
        e.store.set(t(v), w), i = "", o = "", e.changed();
      }, "tiny"), ee = un("div", "", "ppp-pick");
      return ee.append(c, " ", ne), x.push(ee), o && x.push(un("p", o, "ppp-warn")), x;
    }
    const j = un("p", "Moving to ", "");
    if (j.append(un("code", L, "ppp-addr-full"), " ", Na("Change", () => {
      e.store.set(t(v), null), e.changed();
    }, "tiny")), x.push(j), !g) return x;
    const H = e.busy() || !!s, $ = e.copies();
    x.push(un("p", "1 · Your copies of editions", "ppp-cyan")), $.length || x.push(un("p", "This player has no copies of editions.", "ppp-mute"));
    for (const ne of $) {
      const ee = un("p", `${ne.title} · No. ${ne.copy} `, "");
      if (ne.plays) ee.append(un("span", "stays: its plays are in an album wallet of this player", "ppp-mute"));
      else {
        const w = Na(s === ne.id ? "Confirm in the box below…" : "Give to that player", () => void h(ne, L), "tiny");
        w.disabled = H, ee.append(w);
      }
      x.push(ee);
    }
    x.push(un("p", "2 · Songs, covers and your record", "ppp-cyan")), ((n == null ? void 0 : n.for) !== v || n.error && Date.now() - n.at > 3e4) && (r || d(v));
    const V = e.sent(), O = e.record(), D = (ne, ee) => {
      const w = un("p", `#${ne} · ${ee} `, ""), E = V[String(ne)];
      if (E) {
        w.append(un("span", E.to === L ? "on its way ✓ " : `sent to ${E.to} `, "ppp-ok"));
        const R = un("a", "tx");
        R.href = e.explorer(E.txid), R.target = "_blank", R.rel = "noopener", w.append(R);
      } else {
        const R = Na("Send", () => void e.sendInscription(ne, L), "tiny");
        R.disabled = H, w.append(R);
      }
      return w;
    };
    if (!n || n.for !== v || r) x.push(un("p", "Checking what this player holds…", "ppp-mute"));
    else if (!n.view) x.push(un("p", n.error, "ppp-warn"), Na("Try again", () => void d(v), "tiny"));
    else {
      const ne = n.view;
      ne.songs.length && x.push(un("p", "Sending a song ends any edition made from it, for good (copies already made stay theirs). End your editions in Masters first if you would rather do it yourself. You can make new ones from the other player.", "ppp-warn"));
      for (const ee of ne.songs) x.push(D(ee.id, `${ee.title || "Song"} (song)`));
      for (const ee of ne.images) ee !== O && x.push(D(ee, "image"));
      ne.more && x.push(un("p", "This player holds more than fits here. Send these, then look again.", "ppp-mute"));
    }
    O !== null && x.push(D(O, "your Music Hero record")), n != null && n.view && !n.view.songs.length && !n.view.images.length && O === null && x.push(un("p", "Nothing to send: this player holds no songs, covers or record.", "ppp-mute")), x.push(un("p", "One at a time: send one, wait a minute or two for it to confirm, then the next. Each costs a small network fee from this player, so send these before the STX.", "ppp-mute")), x.push(un("p", "3 · Last, the STX", "ppp-cyan"));
    const ue = e.linked();
    if (ue) x.push(un("p", `This player is linked to ${ue}, so its STX can only go back there. Return all, then send it on from that wallet if you want it in the other player.`, "ppp-mute"));
    else if (e.returnTo() === L) x.push(un("p", "Returns now go to that player ✓ Once everything else has arrived, tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-ok"));
    else {
      x.push(un("p", "Point this player’s returns at that player, then tap Return all (or “Return what is left…”). If this player was a gift, the part of the gift not yet played goes back to whoever gave it; the rest goes to that player.", "ppp-mute"));
      const ne = Na("Send returns to that player", () => e.setReturnTo(L), "tiny");
      ne.disabled = H, x.push(ne);
    }
    return x.push(un("p", "What stays with this player: its likes, its play history and its place on the giveaway wall. Its record’s plaque keeps this player’s address for good.", "ppp-mute")), o && x.push(un("p", o, /✓/.test(o) ? "ppp-ok" : "ppp-warn")), x;
  }
  return { body: l };
}
const wB = "xtrata.xyz/radio/listener", bB = {
  join: "Join this wallet to an Xtrata Music player as the same holder; that player may sign compilations of its songs; no spending permission",
  leave: "Take this wallet out of an Xtrata Music player; no spending permission",
  primary: "Make this wallet the main name of an Xtrata Music player; no spending permission",
  hide: "Hide this wallet from the public list of an Xtrata Music player; no spending permission",
  show: "Show this wallet in the public list of an Xtrata Music player; no spending permission",
  read: "Read my own Xtrata Music player, hidden wallets included; no spending permission"
}, Kl = 10, Wm = 7 * 24 * 60 * 60 * 1e3, M2 = (e) => ({
  domain: hr({ name: Gt(wB), version: Gt("1"), "chain-id": Fn(1) }),
  message: hr({
    purpose: Gt(bB[e.action]),
    action: Gt(e.action),
    listener: Gt(e.listener),
    wallet: Gt(e.wallet),
    issued: Fn(e.issued)
  })
}), SB = (e) => uo.bytesToHex(ed(NL(M2(e))));
function xB(e, t) {
  try {
    if (typeof t != "string") return null;
    const n = t.replace(/^0x/, "");
    return /^[a-fA-F0-9]{130}$/.test(n) ? S6(x6(SB(e), Yp(n)), qo.Mainnet) : null;
  } catch {
    return null;
  }
}
function Jm(e) {
  if (!e || !jn(e.listener) || !Array.isArray(e.members)) return null;
  const t = e.members.filter((o) => jn(o == null ? void 0 : o.wallet) && Number.isSafeInteger(o == null ? void 0 : o.joinedAt)).map((o) => ({ wallet: o.wallet, joinedAt: o.joinedAt, ...o.hidden ? { hidden: !0 } : {} })), n = e.primary, r = n && jn(n.wallet) && (n.source === "chosen" || n.source === "linked") ? { wallet: n.wallet, source: n.source, setAt: Number.isSafeInteger(n.setAt) ? n.setAt : null } : null, s = e.previous && jn(e.previous.wallet) && Number.isSafeInteger(e.previous.until) ? { wallet: e.previous.wallet, until: e.previous.until } : null;
  return {
    listener: e.listener,
    linked: jn(e.linked) ? e.linked : null,
    members: t,
    hiddenCount: Number.isSafeInteger(e.hiddenCount) && e.hiddenCount > 0 ? e.hiddenCount : 0,
    primary: r,
    previous: s,
    nextPrimaryAt: Number.isSafeInteger(e.nextPrimaryAt) ? e.nextPrimaryAt : null,
    own: e.own === !0
  };
}
const Ve = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, ur = (e, t, n = "tiny") => {
  const r = Ve("button", e, n);
  return r.type = "button", r.onclick = t, r;
}, vf = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), Wl = (e) => new Date(e).toLocaleDateString(void 0, { day: "numeric", month: "short" }), Jl = (e) => /cancel|reject|denied|closed|not now/i.test(e), vB = /^[a-z0-9-]{1,48}\.[a-z]{2,16}$/i;
function kB(e) {
  let t = null, n = "", r = "", s = !1, o = 0;
  const i = /* @__PURE__ */ new Map();
  let c = !1, u = null, d = !1, h = null, l = "", g = "", b = "", v = !1, x = "", L = "", j = null, H = "", $ = "", V = !1, O = "", D = null, ue = null, ne = !1, ee = !1;
  const w = (he, de = !1) => {
    $ = he, V = de, e.changed();
  }, E = (he) => {
    x = he, e.changed();
  };
  async function R(he, de = !1) {
    if (!(s || !de && n === he && Date.now() - o < 6e4 && !r)) {
      s = !0, e.changed();
      try {
        let A;
        if (e.player().canSign) {
          const X = await e.readOwn();
          A = (await e.json("/radio/listener", vf({ request: X.request, listenerSignature: X.signature }))).view;
        } else A = (await e.json("/radio/listener?listener=" + encodeURIComponent(he))).view;
        const P = Jm(A);
        if (!P || P.listener !== he) throw new Error("unreadable");
        t = P, n = he, r = "";
      } catch {
        n = he, r = "Could not read the wallets under this player right now.";
      } finally {
        o = Date.now(), s = !1, e.changed();
      }
    }
  }
  const U = (he) => [he, ...t != null && t.linked ? [t.linked] : [], ...(t == null ? void 0 : t.members.map((de) => de.wallet)) ?? []];
  async function W(he) {
    if (!c) {
      c = !0, e.changed();
      try {
        await Promise.all(U(he).map(async (de) => {
          const A = i.get(de);
          if (!(A != null && A.songs && Date.now() - A.at < 12e4))
            try {
              const P = await e.json("/radio/release/songs?wallet=" + encodeURIComponent(de));
              if (!Array.isArray(P == null ? void 0 : P.songs)) throw new Error("unreadable");
              i.set(de, { at: Date.now(), more: !!P.more, songs: P.songs.filter((X) => Number.isSafeInteger(X == null ? void 0 : X.id)).map((X) => ({ id: X.id, title: String(X.title ?? ""), artist: String(X.artist ?? "") })) });
            } catch {
              i.set(de, { at: Date.now(), more: !1, songs: null });
            }
        }));
      } finally {
        c = !1, e.changed();
      }
    }
  }
  async function Q(he) {
    const de = await e.json("/radio/listener", vf(he)), A = Jm(de == null ? void 0 : de.view);
    A && A.listener === n ? t = A : n && await R(n, !0);
  }
  async function ge(he) {
    const de = await e.signWallet(he.wallet, M2(he)), A = xB(he, de);
    if (A === he.wallet) return de;
    if (!A) throw new Error("The wallet did not sign. Nothing changed.");
    return L = A, null;
  }
  const Le = (he = !1) => {
    u = he ? "choose" : "about", d = he, l = "", g = "", b = "", x = "", L = "", j = null, D && (D.value = ""), $ = "", e.changed();
  }, Je = () => {
    u = null, x = "", L = "", h = null, e.changed();
  };
  async function N(he) {
    const de = b.trim();
    x = "";
    let A = de, P = "";
    if (vB.test(de)) {
      v = !0, e.changed();
      try {
        A = await e.resolveName(de.toLowerCase()) ?? "";
      } catch {
        A = "";
      } finally {
        v = !1;
      }
      if (!A) {
        E(`Could not find a wallet for ${de}. Check the name, or paste its SP address instead.`);
        return;
      }
      P = de.toLowerCase();
    }
    if (!jn(A)) {
      E("Enter the wallet’s SP address, or its .btc name.");
      return;
    }
    if (A === he) {
      E("That is this player itself. Enter another wallet.");
      return;
    }
    if (U(he).includes(A)) {
      E(`${e.who(A)} is under this player already.`);
      return;
    }
    l = A, g = P || e.nameOf(A) || "", u = "sign", x = "", L = "", e.changed();
  }
  async function M(he) {
    if (!H) {
      H = "join", x = "", L = "", e.changed();
      try {
        const de = { action: "join", listener: he, wallet: l, issued: e.now() }, A = await ge(de);
        if (!A) return;
        u = "confirm", e.changed();
        const P = await e.signListener("join", l, g || e.nameOf(l), de.issued);
        if (P.request.issued !== de.issued || P.request.wallet !== l || P.request.listener !== he) throw new Error("The box signed something different. Nothing changed: try again.");
        await Q({ request: P.request, walletSignature: A, listenerSignature: P.signature }), j = l, u = "done", i.delete(l), W(he);
      } catch (de) {
        const A = (de == null ? void 0 : de.message) || "";
        u = "sign", x = Jl(A) ? "Stopped. Nothing changed. Sign again when you are ready." : A || "Nothing changed. Try again.";
      } finally {
        H = "", e.changed();
      }
    }
  }
  function ce(he, de) {
    const A = Ve("div", "", "ppp-walk"), P = { about: 1, choose: 2, sign: 3, confirm: 4, done: 4 }[u];
    A.append(Ve("p", u === "done" ? "Added ✓" : `Add a wallet · step ${P} of 4`, "ppp-walk-step"));
    const X = e.busy() || !!H, ye = () => ur(u === "done" ? "Finished" : "Cancel", Je, "tiny");
    if (u === "about") {
      A.append(
        Ve("p", "What joining means", "ppp-walk-title"),
        Ve("p", "⚠ Anyone can see that a joined wallet and this player belong to the same holder. You can hide it from your list later, and its songs still count.", "ppp-warn"),
        Ve("p", "This player can sign compilations of the songs a joined wallet holds."),
        Ve("p", "Either side can take the wallet out at any time. Nothing made before is undone, and its songs stop counting for anything new."),
        Ve("p", "Only add a wallet of yours, or of someone you make music with.", "ppp-mute")
      );
      const Fe = Ve("div", "", "ppp-walk-actions");
      return Fe.append(ur("Understood, continue", () => {
        u = "choose", e.changed();
      }, "primary"), " ", ye()), A.append(Fe), A;
    }
    if (u === "choose") {
      A.append(Ve("p", d ? "Which wallet next?" : "Which wallet?", "ppp-walk-title"));
      const Fe = Ve("ol", "", "ppp-walk-list");
      Fe.append(
        Ve("li", "Open Xverse or Leather from your browser’s toolbar and switch to the wallet you want to add. Use the extension’s own account menu: this page’s Switch button changes something else."),
        Ve("li", "Enter that wallet’s .btc name, or copy its address (starting SP) from the extension.")
      ), A.append(Fe), e.hasStacksWallet() || A.append(Ve("p", "This browser has no Xverse or Leather. Open the radio in the browser where you use them.", "ppp-warn")), D || (D = Ve("input"), D.type = "text", D.placeholder = "name.btc or SP… address", D.autocomplete = "off", D.spellcheck = !1, D.setAttribute("aria-label", "The .btc name or address of the wallet to add"), D.oninput = () => {
        b = D.value;
      }, D.onkeydown = (gt) => {
        gt.key === "Enter" && N(he);
      }), document.activeElement !== D && (D.value = b);
      const It = ur(v ? "Looking up…" : "Next", () => void N(he), "primary");
      It.disabled = v;
      const Mt = Ve("div", "", "ppp-pick");
      Mt.append(D, " ", It), A.append(Mt), x && A.append(Ve("p", x, "ppp-warn"));
      const xt = Ve("div", "", "ppp-walk-actions");
      return xt.append(ye()), A.append(xt), A;
    }
    const be = `${g ? g + " · " : ""}${l}`;
    if (u === "sign") {
      if (A.append(Ve("p", "Sign in Xverse or Leather", "ppp-walk-title"), Ve("p", "Adding:"), Ve("code", be, "ppp-addr-full")), L) {
        A.append(Ve("p", `Xverse or Leather signed as ${e.who(L)} (${L}), not the wallet above: it was still on that account. Nothing changed.`, "ppp-warn"));
        const xt = Ve("div", "", "ppp-walk-actions"), gt = ur(`Add ${e.who(L)} instead`, () => {
          if (L === he || U(he).includes(L)) {
            E(`${e.who(L)} is ${L === he ? "this player itself" : "under this player already"}. Switch the extension to the wallet above, then sign again.`);
            return;
          }
          l = L, g = e.nameOf(L) || "", L = "", x = "", e.changed();
        }, "tiny");
        return xt.append(ur("Switched? Sign again", () => void M(he), "primary"), " ", gt, " ", ye()), A.append(xt), x && A.append(Ve("p", x, "ppp-warn")), A;
      }
      A.append(Ve("p", "Make sure Xverse or Leather is on this wallet, then tap Sign. The extension asks you to sign “Join this wallet to an Xtrata Music player as the same holder…”. It is a signature, not a payment: nothing is spent.", "ppp-mute"));
      const Fe = Ve("div", "", "ppp-walk-actions"), It = ur(H ? "Waiting for Xverse or Leather…" : "Sign", () => void M(he), "primary");
      It.disabled = X;
      const Mt = ur("Change wallet", () => {
        u = "choose", x = "", e.changed();
      }, "tiny");
      return Mt.disabled = !!H, Fe.append(It, " ", Mt, " ", ye()), A.append(Fe), H && A.append(Ve("p", "Look for the Xverse or Leather window. If nothing opened, click the extension’s icon in the toolbar.", "ppp-mute")), x && A.append(Ve("p", x, "ppp-warn")), A;
    }
    if (u === "confirm") {
      A.append(
        Ve("p", "Now confirm in your player", "ppp-walk-title"),
        Ve("p", "Xverse or Leather signed ✓", "ppp-ok"),
        Ve("p", "Your player’s box is lit up higher on this page. Check the address there and tap “Add it”.")
      );
      const Fe = Ve("div", "", "ppp-walk-actions");
      return Fe.append(ur("Show the box", () => e.showBox(), "primary")), A.append(Fe), A;
    }
    const Xe = j, at = de.members.find((Fe) => Fe.wallet === Xe), Ye = i.get(Xe);
    A.append(Ve("p", `${e.who(Xe)} is under your player`, "ppp-walk-title")), A.append(Ve("p", Ye ? Ye.songs ? `${Ye.songs.length}${Ye.more ? "+" : ""} song${Ye.songs.length === 1 ? "" : "s"} now count as this player’s.` : "Its songs could not be read right now: they show below once they can." : "Checking its songs…", Ye != null && Ye.songs ? "ppp-ok" : "ppp-mute")), at && A.append(Ve("p", `It can be your main name from ${Wl(Math.max(at.joinedAt + Wm, de.nextPrimaryAt ?? 0))}.`, "ppp-mute"));
    const $e = Ve("div", "", "ppp-walk-actions"), qe = h;
    return qe && $e.append(ur(qe.label, () => {
      Je(), qe.go();
    }, "primary"), " "), de.members.length < Kl && $e.append(ur("Add another wallet", () => {
      const Fe = h;
      Le(!0), h = Fe;
    }, qe ? void 0 : "primary"), " "), $e.append(ye()), A.append($e), de.members.length < Kl && A.append(Ve("p", "For another wallet, switch Xverse or Leather to it first.", "ppp-mute")), A;
  }
  async function _e(he, de) {
    if (!H) {
      H = "primary" + de, L = "", w(`Step 1 of 2: sign in Xverse or Leather as ${e.who(de)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "primary", listener: he, wallet: de, issued: e.now() }, P = await ge(A);
        if (!P) {
          w(`Xverse or Leather signed as ${e.who(L)}, not ${e.who(de)}. Switch to ${e.who(de)} in the extension, then tap Make main name again.`);
          return;
        }
        w("Step 2 of 2: tap “Make it the main name” in your player’s box (lit up above).", !0);
        const X = await e.signListener("primary", de, e.nameOf(de), A.issued);
        await Q({ request: X.request, walletSignature: P, listenerSignature: X.signature }), w(`Main name set ✓ Your player now shows as ${e.who(de)}.`, !0);
      } catch (A) {
        const P = (A == null ? void 0 : A.message) || "";
        w(Jl(P) ? "Stopped. Nothing changed." : P || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  async function Be(he, de, A) {
    if (!H) {
      H = he + de, w("Tap to confirm in your player’s box (lit up above).", !0);
      try {
        const P = await e.signListener(he, de, e.nameOf(de));
        await Q({ request: P.request, listenerSignature: P.signature }), he === "leave" && i.delete(de), w(A, !0);
      } catch (P) {
        const X = (P == null ? void 0 : P.message) || "";
        w(Jl(X) ? "Stopped. Nothing changed." : X || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  async function Ze(he) {
    var de;
    if (!H) {
      H = "out" + he, L = "", w(`Sign in Xverse or Leather as ${e.who(he)}. Switch to that wallet in the extension first.`, !0);
      try {
        const A = { action: "leave", listener: "", wallet: he, issued: e.now() }, P = await ge(A);
        if (!P) {
          w(`Xverse or Leather signed as ${e.who(L)}, not ${e.who(he)}. Switch to it in the extension, then try again.`);
          return;
        }
        const X = await e.json("/radio/listener", vf({ request: A, walletSignature: P }));
        O = "", ue && (ue.value = ""), (de = X == null ? void 0 : X.view) != null && de.listener && X.view.listener === n && await R(n, !0), w(`Taken out ✓ ${e.who(he)} is no longer under that player.`, !0);
      } catch (A) {
        const P = (A == null ? void 0 : A.message) || "";
        w(Jl(P) ? "Stopped. Nothing changed." : P || "Nothing changed. Try again.");
      } finally {
        H = "", e.changed();
      }
    }
  }
  function Yt() {
    const he = e.player().root;
    if (!t || t.listener !== he) return "";
    const de = t.members.length, A = t.primary ? e.who(t.primary.wallet) : "";
    return A ? `${A}${de ? ` + ${de} wallet${de === 1 ? "" : "s"}` : ""}` : de ? `${de} wallet${de === 1 ? "" : "s"}` : "";
  }
  function et(he) {
    var rn;
    const de = e.player();
    if (!de.root) return null;
    const A = de.root;
    if (de.canSign && (n !== A || !s && r && Date.now() - o > 3e4 || Date.now() - o > 6e4) && R(A), !he) return [];
    const P = [];
    if (!de.unlocked)
      return P.push(Ve("p", "Unlock your player first.", "ppp-warn")), P;
    if (!de.canSign)
      return P.push(Ve("p", "The listening wallet box needs an update before wallets can be joined. Try again shortly.", "ppp-warn")), P;
    if (s && !t)
      return P.push(Ve("p", "Checking the wallets under this player…", "ppp-mute")), P;
    if (r || !t || t.listener !== A)
      return P.push(Ve("p", r || "Checking…", "ppp-warn"), ur("Try again", () => void R(A, !0))), P;
    const X = t, ye = e.busy() || !!H, be = e.now();
    if (u)
      return P.push(ce(A, X)), P;
    P.push(Ve("p", "Your other Stacks wallets, under this player: their names and songs in one place, as one holder.", "ppp-mute"));
    const Xe = Ve("p", "Main name: ");
    X.primary ? Xe.append(Ve("strong", e.who(X.primary.wallet)), X.primary.source === "linked" ? " (your linked wallet)" : "") : Xe.append(Ve("span", "none yet (the player shows under its own address)", "ppp-mute")), P.push(Xe), X.previous && P.push(Ve("p", `Previously ${e.who(X.previous.wallet)}, shown beside it until ${Wl(X.previous.until)}.`, "ppp-mute")), X.nextPrimaryAt && P.push(Ve("p", `The main name can change again from ${Wl(X.nextPrimaryAt)} (once a week).`, "ppp-mute"));
    const at = Ve("div", "", "ppp-umbrella-list"), Ye = (rt) => {
      var _;
      return ((_ = X.primary) == null ? void 0 : _.wallet) === rt;
    }, $e = (rt, _) => {
      if (Ye(rt)) return Ve("span", "main name ✓", "ppp-ok");
      const oe = Math.max(_ !== null ? _ + Wm : 0, X.nextPrimaryAt ?? 0);
      if (oe > be) return Ve("span", `main name from ${Wl(oe)}`, "ppp-mute");
      const Z = ur(H === "primary" + rt ? "Signing…" : "Make main name", () => void _e(A, rt));
      return Z.disabled = ye, Z;
    }, qe = (rt, _, oe) => {
      const Z = Ve("div", "", "ppp-umbrella-row"), k = Ve("div", "", "ppp-umbrella-who");
      k.append(Ve("strong", e.who(rt)), Ve("span", " · " + _, "ppp-mute"), Ve("code", rt, "ppp-addr-full"));
      const C = Ve("div", "", "ppp-umbrella-act");
      return C.append(...oe), Z.append(k, C), Z;
    };
    X.linked && at.append(qe(X.linked, "linked to this player", [$e(X.linked, null)]));
    for (const rt of X.members) {
      const _ = ur(rt.hidden ? "Show" : "Hide", () => void Be(rt.hidden ? "show" : "hide", rt.wallet, rt.hidden ? "Shown ✓ It is listed with your player again." : "Hidden ✓ It is off the public list, and still yours here."));
      _.disabled = ye || !rt.hidden && Ye(rt.wallet), !rt.hidden && Ye(rt.wallet) && (_.title = "The wallet with the main name is always shown.");
      const oe = ur(H === "leave" + rt.wallet ? "Confirm…" : "Take out", () => void Be("leave", rt.wallet, `Taken out ✓ ${e.who(rt.wallet)} is no longer under this player. Anything made before stays.`));
      oe.disabled = ye, at.append(qe(rt.wallet, rt.hidden ? "hidden" : "joined", [$e(rt.wallet, rt.joinedAt), _, oe]));
    }
    if (P.push(at), P.push(Ve("p", `${X.members.length} of ${Kl} wallets joined. Album wallets are part of your player already and never count.`, "ppp-mute")), P.push(Ve("p", ((rn = X.primary) == null ? void 0 : rn.source) === "chosen" ? `Your plays, likes and awards are credited to ${e.who(X.primary.wallet)}, your main name. Returns still go only to ${X.linked ? e.who(X.linked) : "where the money came from"}.` : "Choose a main name and your plays, likes and awards are credited to it. Returns never move: they still go only to your linked wallet.", "ppp-mute")), X.members.length < Kl) {
      const rt = ur("＋ Add a wallet", () => Le(), "primary ppp-umbrella-add");
      rt.disabled = ye, P.push(rt);
    }
    $ && P.push(Ve("p", $, V ? "ppp-ok" : "ppp-warn"));
    const Fe = Ve("details", "", "ppp-umbrella-fold");
    Fe.open = ne, Fe.ontoggle = () => {
      ne !== Fe.open && (ne = Fe.open, e.changed());
    };
    const It = U(A);
    let Mt = 0, xt = 0, gt = 0;
    for (const rt of It) {
      const _ = i.get(rt);
      _ && (gt++, _.songs ? Mt += _.songs.length : xt++);
    }
    if (Fe.append(Ve("summary", gt === It.length ? `Songs across your wallets (${Mt}${xt ? "+" : ""})` : "Songs across your wallets")), ne) {
      It.some((_) => !i.has(_)) && !c && W(A);
      for (const _ of It) {
        const oe = i.get(_), Z = _ === A ? "this player" : e.who(_);
        if (!oe) {
          Fe.append(Ve("p", `${Z}: checking…`, "ppp-mute"));
          continue;
        }
        if (!oe.songs) {
          Fe.append(Ve("p", `${Z}: unavailable right now`, "ppp-warn"));
          continue;
        }
        const k = Ve("p", "");
        if (k.append(Ve("strong", Z), ` · ${oe.songs.length}${oe.more ? "+" : ""} song${oe.songs.length === 1 ? "" : "s"}`), Fe.append(k), oe.songs.length) {
          const C = Ve("ul", "", "ppp-umbrella-songs");
          for (const q of oe.songs.slice(0, 40)) C.append(Ve("li", `#${q.id} · ${q.title || "Song"}${q.artist ? ` · ${q.artist}` : ""}`));
          oe.songs.length > 40 && C.append(Ve("li", `and ${oe.songs.length - 40} more`, "ppp-mute")), Fe.append(C);
        }
      }
      gt === It.length && Fe.append(Ve("p", xt ? `${Mt} songs so far; ${xt} wallet${xt === 1 ? "" : "s"} could not be read.` : `${Mt} songs in all, under one holder.`, "ppp-mute"));
      const rt = ur("Look again", () => {
        i.clear(), W(A);
      });
      rt.disabled = c, Fe.append(rt);
    }
    P.push(Fe);
    const ft = Ve("details", "", "ppp-umbrella-fold");
    if (ft.open = ee, ft.ontoggle = () => {
      ee !== ft.open && (ee = ft.open, e.changed());
    }, ft.append(Ve("summary", "A wallet of yours under someone else’s player?")), ee) {
      ft.append(Ve("p", "The wallet itself can step out. Switch Xverse or Leather to it, enter its address, and sign.", "ppp-mute")), ue || (ue = Ve("input"), ue.type = "text", ue.placeholder = "SP… address of your wallet", ue.autocomplete = "off", ue.spellcheck = !1, ue.setAttribute("aria-label", "Address of your wallet to take out"), ue.oninput = () => {
        O = ue.value;
      }), document.activeElement !== ue && (ue.value = O);
      const rt = ur(H.startsWith("out") ? "Signing…" : "Take it out", () => {
        const oe = O.trim();
        if (!jn(oe)) {
          w("Enter a Stacks address starting SP.");
          return;
        }
        Ze(oe);
      });
      rt.disabled = ye;
      const _ = Ve("div", "", "ppp-pick");
      _.append(ue, " ", rt), ft.append(_);
    }
    return P.push(ft), P;
  }
  function ve() {
    const he = e.player().root;
    return !he || !t || t.listener !== he ? null : U(he).map((de) => ({ wallet: de, songs: i.has(de) ? i.get(de).songs : void 0 }));
  }
  function Ne() {
    const he = e.player().root;
    he && (i.clear(), (t == null ? void 0 : t.listener) === he ? W(he) : R(he).then(() => {
      (t == null ? void 0 : t.listener) === he && W(he);
    }));
  }
  return {
    body: et,
    summary: Yt,
    songsByWallet: ve,
    readSongs: Ne,
    mainWallet: () => {
      var he;
      return (he = t == null ? void 0 : t.primary) == null ? void 0 : he.wallet;
    },
    /** The main name the player CHOSE (stage 2: plays, likes and awards are credited to it), or undefined. */
    chosenMain: () => {
      var de;
      const he = e.player().root;
      return he && (t == null ? void 0 : t.listener) === he && ((de = t.primary) == null ? void 0 : de.source) === "chosen" ? t.primary.wallet : void 0;
    },
    /** The player's other wallets (linked, then joined, hidden ones included), or null while not read yet. */
    otherWallets: () => {
      const he = e.player().root;
      return he && (t == null ? void 0 : t.listener) === he ? [...t.linked ? [t.linked] : [], ...t.members.map((de) => de.wallet)] : null;
    },
    walking: () => u !== null,
    /** Start the walk from elsewhere (Release music); once the wallet is in, `back` is offered to return there. */
    addWallet: (he) => {
      u || Le(), h = he ?? null;
    },
    refresh: () => {
      n = "", i.clear(), e.changed();
    }
  };
}
const De = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, nr = (e, t, n, r) => {
  const s = De("button", e, t);
  return s.type = "button", s.onclick = (o) => {
    o.stopPropagation(), n(o);
  }, r && s.setAttribute("aria-label", r), s;
}, AB = (e) => [...e].reduce((t, n) => t * 31 + n.charCodeAt(0) >>> 0, 7) % 360, Zl = (e) => String(e).padStart(2, "0"), Zm = (e) => e <= 1 ? 1 : e <= 4 ? 2 : e <= 9 ? 3 : Math.ceil(Math.sqrt(e)), EB = (e) => e <= 8 ? 1 : 2;
function $B(e) {
  let t = [...e].reduce((r, s) => r * 33 + s.charCodeAt(0) >>> 0, 5381);
  const n = [];
  for (let r = 0; r < 34; r++)
    t = t * 1103515245 + 12345 >>> 0, n.push(1 + (t >>> 16) % 4);
  return n;
}
const Qm = () => {
  try {
    return window.matchMedia("(min-width: 700px)").matches;
  } catch {
    return !1;
  }
}, IB = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
}, kf = (e, t, n) => Math.min(n, Math.max(t, e)), LB = (e, t) => {
  const n = t ? 180 : 0;
  return n + Math.round((e - n) / 360) * 360;
}, Ql = (e) => Math.cos(e * Math.PI / 180) > 0;
function P2(e) {
  const t = e.layout === "shop", n = De("section", t ? "rk rk--shop" : "rk");
  n.setAttribute("aria-label", t ? "Shop" : "Your albums");
  let r = "", s = null, o = "front", i = "book", c = !1, u = "", d = !1;
  const h = () => ({ yaw: 0, pitch: 0, lid: 0, rec: 0.3, shift: 0, zoom: 1, panX: 0, panY: 0 });
  let l = h(), g = h(), b = 0, v = 0, x = null;
  function L() {
    if (!x) return;
    const A = l, { body: P, zoom: X, faces: ye } = x;
    if (X.style.transform = `translate(${A.panX.toFixed(1)}px, ${A.panY.toFixed(1)}px) scale(${A.zoom.toFixed(3)})`, x.cd) {
      P.style.transformOrigin = `${(50 - 50 * A.lid).toFixed(2)}% 50%`, P.style.transform = `translateX(${(A.shift * 100).toFixed(2)}%) rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const be = -178 * A.lid;
      ye.lid && (ye.lid.style.transform = `translateZ(6px) rotateY(${be.toFixed(2)}deg)`);
      const Xe = Ql(A.yaw), at = Ql(A.yaw + be);
      j(ye.tray, Xe), j(ye.rear, !Xe), j(ye.out, at && (A.lid > 0.02 || Xe)), j(ye.in, !at && A.lid > 0.02);
    } else {
      P.style.transform = `rotateX(${A.pitch.toFixed(2)}deg) rotateY(${A.yaw.toFixed(2)}deg)`;
      const be = Ql(A.yaw);
      j(ye.front, be), j(ye.back, !be), ye.rec && (ye.rec.style.transform = `translateX(${(A.rec * 100).toFixed(2)}%) translateZ(0)`), ye.wrap && (ye.wrap.style.transform = `translateX(${(-40 * Math.max(0, A.rec - 0.3)).toFixed(2)}%)`);
    }
  }
  const j = (A, P) => {
    if (!A) return;
    const X = P ? "" : "hidden";
    A.style.visibility !== X && (A.style.visibility = X);
  };
  function H(A) {
    b = 0;
    const P = v ? Math.min(0.05, (A - v) / 1e3) : 1 / 60;
    v = A;
    const X = IB() ? 1 : 1 - Math.exp(-P * 9);
    let ye = !1;
    for (const be of Object.keys(l)) {
      const Xe = g[be] - l[be];
      Math.abs(Xe) < (be === "zoom" || be === "lid" || be === "rec" || be === "shift" ? 1e-3 : 0.05) ? l[be] = g[be] : (l[be] += Xe * X, ye = !0);
    }
    L(), ye ? b = requestAnimationFrame(H) : v = 0;
  }
  const $ = () => {
    b || (v = 0, b = requestAnimationFrame(H));
  }, V = () => {
    l = { ...g }, L();
  };
  function O(A) {
    const P = /* @__PURE__ */ new Map();
    let X = null, ye = !1, be = 0;
    const Xe = () => {
      const [$e, qe] = [...P.values()];
      return $e && qe ? Math.hypot($e.x - qe.x, $e.y - qe.y) : 0;
    }, at = () => {
      const [$e] = [...P.values()];
      X = { x: $e.x, y: $e.y, yaw: g.yaw, pitch: g.pitch, panX: g.panX, panY: g.panY, dist: Xe(), zoom: g.zoom };
    };
    A.addEventListener("pointerdown", ($e) => {
      P.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), P.size === 1 && (ye = !1), at();
    }), A.addEventListener("pointermove", ($e) => {
      if (!P.has($e.pointerId) || !X) return;
      if (P.set($e.pointerId, { x: $e.clientX, y: $e.clientY }), P.size >= 2) {
        const It = Xe();
        X.dist > 0 && (g.zoom = kf(X.zoom * (It / X.dist), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), ye = !0, V());
        return;
      }
      const qe = $e.clientX - X.x, Fe = $e.clientY - X.y;
      if (!(!ye && Math.hypot(qe, Fe) < 6)) {
        if (!ye) {
          ye = !0;
          try {
            A.setPointerCapture($e.pointerId);
          } catch {
          }
        }
        g.zoom > 1.02 ? (g.panX = X.panX + qe, g.panY = X.panY + Fe) : (g.yaw = X.yaw + qe * 0.6, $e.pointerType === "mouse" && (g.pitch = kf(X.pitch - Fe * 0.3, -35, 35))), V();
      }
    });
    const Ye = ($e) => {
      if (P.delete($e.pointerId), P.size) {
        at();
        return;
      }
      if (X = null, ye) {
        ue();
        return;
      }
      if ($e.pointerType !== "mouse") {
        const qe = Date.now();
        qe - be < 320 ? (D(g.zoom > 1.02 ? 1 : 2.2), be = 0, ye = !0) : be = qe;
      }
    };
    A.addEventListener("pointerup", Ye), A.addEventListener("pointercancel", Ye), A.addEventListener("click", ($e) => {
      ye && ($e.stopPropagation(), $e.preventDefault(), ye = !1);
    }, !0), A.addEventListener("dblclick", ($e) => {
      $e.preventDefault(), D(g.zoom > 1.02 ? 1 : 2.2);
    }), A.addEventListener("wheel", ($e) => {
      $e.ctrlKey && ($e.preventDefault(), g.zoom = kf(g.zoom * Math.exp(-$e.deltaY / 200), 1, 3), g.zoom === 1 && (g.panX = 0, g.panY = 0), V());
    }, { passive: !1 });
  }
  function D(A) {
    g.zoom = A, A === 1 && (g.panX = 0, g.panY = 0), $();
  }
  function ue() {
    const A = w();
    if (!A) return;
    const P = !Ql(g.yaw);
    P && o !== "back" ? (o = "back", Be(A)) : !P && o === "back" && (o = "front", Be(A));
  }
  const ne = (A, P, X) => (P ? A.style.backgroundImage = `url("${P.replace(/"/g, "%22")}")` : A.style.backgroundColor = `hsl(${AB(X)} 45% 32%)`, A), ee = (A, P) => ne(De("span", P), e.art(A), A.id), w = () => s ? e.albums().find((A) => A.key === s) : void 0;
  function E(A) {
    const P = nr(`rk-sp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => W(A.key), `${A.title}${A.by ? ", " + A.by : ""}${A.playing ? ", playing now" : ""}`), X = De("span", "rk-sp-band");
    return X.append(De("span", "rk-sp-t", A.title), ...A.by ? [De("span", "rk-sp-b", A.by)] : []), P.append(ee(A, "rk-sp-art"), X), P.setAttribute("aria-expanded", String(s === A.key)), P;
  }
  function R(A) {
    const P = nr(`rk-lp${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`, "", () => W(A.key), `${A.title}${A.by ? ", " + A.by : ""}, vinyl${A.playing ? ", playing now" : ""}`);
    return P.append(ee(A, "rk-lp-art")), P.setAttribute("aria-expanded", String(s === A.key)), P;
  }
  function U(A) {
    const P = nr(
      `rk-fc rk-fc--${A.format}${A.playing ? " is-on" : ""}${s === A.key ? " is-out" : ""}`,
      "",
      () => W(A.key),
      [A.title, A.by, A.format === "vinyl" ? "vinyl" : "CD", A.tag, A.badge].filter(Boolean).join(", ")
    ), X = ee(A, "rk-fc-art");
    return A.badge && X.append(De("span", "rk-fc-badge", A.badge)), P.append(X, De("b", "rk-fc-t", A.title), ...A.by ? [De("span", "rk-fc-b", A.by)] : [], ...A.tag ? [De("span", "rk-fc-tag", A.tag)] : [], ...A.mark ? [De("span", "rk-fc-mark", A.mark)] : []), P.setAttribute("aria-haspopup", "dialog"), P;
  }
  function W(A) {
    if (A === null || s === A) {
      s = null, ve(!0);
      return;
    }
    s = A, o = "front", c = !1, d = !0, l = h(), g = h(), ve(!0), requestAnimationFrame(t ? () => {
      var P;
      return (P = n.querySelector(".rk-out .rk-close")) == null ? void 0 : P.focus({ preventScroll: !0 });
    } : () => {
      var P;
      return (P = n.querySelector(".rk-out")) == null ? void 0 : P.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }
  function Q(A, P) {
    const X = De("div", `rk-rear ${P}`);
    X.append(De("b", "rk-rear-t", A.title), De("span", "rk-rear-b", [A.by, `${A.songs.length} ${A.songs.length === 1 ? "song" : "songs"}`, A.copy].filter(Boolean).join(" · ")));
    const ye = De("ol", "rk-songs"), be = EB(A.songs.length);
    ye.style.setProperty("--cols", String(be)), ye.style.setProperty("--rows", String(Math.ceil(A.songs.length / be))), A.songs.forEach((Ye, $e) => {
      const qe = De("li"), Fe = nr("rk-song", "", () => e.play(A, Ye.id), `Play ${Ye.title}`);
      Fe.dataset.song = String(Ye.id), Fe.append(De("span", "rk-n", Zl($e + 1)), De("span", "rk-st", Ye.title)), qe.append(Fe), ye.append(qe);
    });
    const Xe = De("div", "rk-rear-f"), at = De("span", "rk-bars");
    at.setAttribute("aria-hidden", "true");
    for (const Ye of $B(A.id)) {
      const $e = De("i");
      $e.style.width = `${Ye}px`, at.append($e);
    }
    return Xe.append(De("span", "rk-mark", A.format === "vinyl" ? "XTRATA MUSIC · PERMANENT RECORDS" : "XTRATA MUSIC · PERMANENT RECORDS & CDS"), at), X.append(ye, Xe), X;
  }
  function ge(A) {
    const P = nr("rk-cdisc", "", () => e.play(A), `Play ${A.title}`), X = ne(De("span", "rk-cdisc-face"), e.art(A), A.id);
    return X.append(De("b", "rk-cdisc-t", A.title), De("span", "rk-cdisc-b", A.by), De("span", "rk-cdisc-m", "XTRATA MUSIC · COMPACT DISC"), De("span", "rk-hub")), P.append(X), P;
  }
  function Le(A) {
    const P = De("div", "rk-book"), X = De("div", "rk-book-h");
    X.append(De("b", "", A.title), De("span", "", A.by));
    const ye = De("div", "rk-tiles");
    return ye.style.setProperty("--cols", String(Zm(A.songs.length))), ye.style.setProperty("--rows", String(Math.ceil(A.songs.length / Zm(A.songs.length)))), A.songs.forEach((be, Xe) => {
      const at = nr("rk-tile", "", () => e.play(A, be.id), `Play ${be.title}`);
      at.dataset.song = String(be.id);
      const Ye = De("span", "rk-tile-art"), $e = e.songArt(be.id);
      $e ? ne(Ye, $e, A.id) : (ne(Ye, e.art(A), A.id), Ye.append(De("span", "rk-tile-no", Zl(Xe + 1)))), Ye.append(De("span", "rk-tile-now", "▶ PLAYING")), at.append(Ye, De("span", "rk-tile-t", `${Zl(Xe + 1)} · ${be.title}`)), ye.append(at);
    }), P.append(X, ye), P;
  }
  function Je(A) {
    const P = De("div", "rk-stage rk-cdstage"), X = De("div", "rk-zoom"), ye = De("div", "rk-case"), be = De("div", "rk-face rk-tray");
    be.append(ge(A));
    const Xe = Q(A, "rk-face rk-cd-rear"), at = De("div", "rk-lid"), Ye = De("div", "rk-face rk-lid-out");
    Ye.append(ee(A, "rk-front-art"), De("span", "rk-hinge")), A.copy && Ye.append(De("span", "rk-sticker", `${A.copy} · CD`)), Ye.addEventListener("click", () => _e(A, "open"));
    const $e = De("div", "rk-face rk-lid-in");
    return $e.append(Le(A)), at.append(Ye, $e), ye.append(be, Xe, at), X.append(ye), P.append(X), O(P), x = { stage: P, zoom: X, body: ye, faces: { tray: be, rear: Xe, lid: at, out: Ye, in: $e }, cd: !0 }, P;
  }
  function N(A) {
    const P = De("div", "rk-stage rk-lpstage"), X = De("div", "rk-zoom"), ye = De("div", "rk-lpwrap"), be = De("div", "rk-jacket"), Xe = nr("rk-rec", "", () => e.play(A), `Play ${A.title}`), at = De("span", "rk-rec-spin");
    at.append(ne(De("span", "rk-rec-label"), e.art(A), A.id), De("span", "rk-rec-hole")), Xe.append(at);
    const Ye = De("div", "rk-face rk-jk-front");
    Ye.append(ee(A, "rk-front-art")), A.copy && Ye.append(De("span", "rk-sticker", `${A.copy} · Vinyl`)), Ye.addEventListener("click", () => _e(A, o === "out" ? "front" : "out"));
    const $e = Q(A, "rk-face rk-jk-back");
    return be.append(Xe, Ye, $e), ye.append(be), X.append(ye), P.append(X), O(P), x = { stage: P, zoom: X, body: be, faces: { front: Ye, back: $e, rec: Xe, wrap: ye }, cd: !1 }, P;
  }
  function M(A) {
    const P = De("div", "rk-acts"), X = A.format === "cd", ye = [nr("rk-play", A.playing ? "▶ Playing · go to it" : "▶ Play album", () => e.play(A))];
    A.playing && ye.push(nr("rk-btn", "Back to the radio", () => e.stop(A)));
    const be = nr("rk-btn", o === "back" ? "Front" : "Turn over", () => _e(A, o === "back" ? "front" : "back"));
    if (X ? ye.push(nr("rk-btn", o === "open" ? "Close case" : "Open case", () => _e(A, o === "open" ? "front" : "open")), be) : ye.push(nr("rk-btn", o === "out" ? "Record back in" : "Take record out", () => _e(A, o === "out" ? "front" : "out")), be), !t) {
      const $e = nr("rk-btn", "Put away", () => {
        s = null, e.archive(A, !0), ve(!0);
      });
      $e.disabled = e.busy(), ye.push($e);
    }
    P.append(...ye);
    const Xe = [];
    if (X && o === "open") {
      const $e = De("div", "rk-parts");
      $e.setAttribute("role", "group"), $e.setAttribute("aria-label", "What to look at");
      const qe = [["book", "Booklet"], ["disc", "Disc"], ...Qm() ? [["both", "Both"]] : []];
      for (const [Fe, It] of qe) {
        const Mt = nr("rk-part", It, () => {
          i = Fe, ce(), Be(A);
        });
        Mt.setAttribute("aria-pressed", String(i === Fe)), $e.append(Mt);
      }
      Xe.push($e);
    }
    Xe.push(P, De("p", "rk-tip", "Drag to turn it · pinch or double-tap to zoom"));
    const at = X ? o === "open" : o === "out", Ye = A.songs.filter(($e) => {
      var qe;
      return (qe = A.songNotes) == null ? void 0 : qe[$e.id];
    });
    if (at && (A.liner || Ye.length)) {
      const $e = De("div", "rk-words");
      if ($e.append(De("h4", "rk-words-h", X ? "In the booklet" : "On the inner sleeve")), A.liner) for (const qe of A.liner.split(/\n{2,}/)) $e.append(De("p", "rk-liner", qe));
      if (Ye.length) {
        const qe = De("ol", "rk-snotes");
        for (const Fe of Ye) {
          const It = De("li");
          It.dataset.song = String(Fe.id), It.append(De("b", "", `${Zl(A.songs.indexOf(Fe) + 1)} · ${Fe.title}`), De("p", "", A.songNotes[Fe.id])), qe.append(It);
        }
        $e.append(qe);
      }
      Xe.push($e);
    }
    return Xe;
  }
  function ce() {
    const A = w();
    g.pitch = 0, g.zoom = 1, g.panX = 0, g.panY = 0, g.yaw = LB(g.yaw, o === "back"), g.lid = o === "open" ? 1 : 0, g.rec = o === "out" ? 0.78 : 0.3, g.shift = o === "open" && (A == null ? void 0 : A.format) === "cd" ? i === "book" ? 1 : i === "both" ? 0.5 : 0 : 0, $();
  }
  function _e(A, P) {
    P === "open" && o !== "open" && (i = Qm() ? "both" : "book"), o = P, ce(), Be(A);
  }
  function Be(A, P) {
    const X = n.querySelector(".rk-out");
    if (!X) return;
    X.dataset.view = o, X.dataset.part = i, X.querySelectorAll(".rk-parts, .rk-acts, .rk-tip, .rk-words").forEach((be) => be.remove());
    const ye = X.querySelector(".rk-detail") ?? X.querySelector(".rk-close");
    for (const be of M(A)) X.insertBefore(be, ye);
    Yt();
  }
  function Ze(A) {
    var ye;
    const P = De("div", `rk-out rk-${A.format}${d ? " is-enter" : ""}${t ? " rk-sheet" : ""}`);
    d = !1, P.dataset.view = o, P.dataset.part = i, t && (P.setAttribute("role", "dialog"), P.setAttribute("aria-modal", "true"), P.setAttribute("aria-label", A.title));
    const X = (ye = e.detail) == null ? void 0 : ye.call(e, A);
    return X && X.classList.add("rk-detail"), P.append(
      A.format === "cd" ? Je(A) : N(A),
      ...M(A),
      ...X ? [X] : [],
      nr("rk-close", "✕", () => {
        s = null, ve(!0);
      }, t ? "Back to the shelves" : "Put it back on the rack")
    ), t && P.addEventListener("keydown", (be) => {
      be.key === "Escape" && (s = null, ve(!0));
    }), P;
  }
  function Yt() {
    const A = e.now(), P = w(), X = !!(P != null && P.playing) && A.playing;
    n.querySelectorAll("[data-song]").forEach((ye) => ye.classList.toggle("is-now", !!(P != null && P.playing) && Number(ye.dataset.song) === A.id)), n.querySelectorAll(".rk-cdisc, .rk-rec").forEach((ye) => ye.classList.toggle("is-spin", X));
  }
  function et(A) {
    const P = De("div", "rk-arc");
    if (!A.length)
      return P.append(De("p", "rk-mute", "Nothing put away.")), P;
    for (const X of A) {
      const ye = De("div", "rk-arc-row"), be = De("span", "rk-arc-t");
      be.append(De("b", "", X.title), De("small", "", [X.by, X.format === "vinyl" ? "Vinyl" : "", X.copy].filter(Boolean).join(" · "))), ye.append(ee(X, "rk-arc-art"), be, nr("rk-btn", "Back on the rack", () => e.archive(X, !1))), X.removable && ye.append(nr("rk-btn rk-rm", "Remove", () => e.remove(X), `Remove ${X.title} from your player`));
      for (const Xe of ye.querySelectorAll("button")) Xe.disabled = e.busy();
      P.append(ye);
    }
    return P.append(De("p", "rk-mute", "Put away is not gone: an album stays yours, out of sight, until you bring it back. Remove takes an album you added off your player; its link adds it again.")), P;
  }
  function ve(A = !1) {
    var ft, rn, rt, _, oe;
    const P = e.albums(), X = s ? P.find((Z) => Z.key === s) : void 0, ye = JSON.stringify([P.map((Z) => [Z.key, Z.archived, Z.playing, Z.copy, Z.format, Z.tag, Z.badge, Z.mark, !!Z.liner, Z.songNotes ? Object.keys(Z.songNotes).length : 0, !!e.art(Z)]), s, X == null ? void 0 : X.songs.map((Z) => !!e.songArt(Z.id)), c, e.note(), e.busy(), P.length ? "" : ((ft = e.empty) == null ? void 0 : ft.call(e)) ?? ""]), be = ((rn = e.stamp) == null ? void 0 : rn.call(e)) ?? "";
    if (!A && ye === u) {
      if (be !== r && X) {
        r = be;
        const Z = n.querySelector(".rk-out .rk-detail"), k = (rt = e.detail) == null ? void 0 : rt.call(e, X);
        k && k.classList.add("rk-detail"), Z && k ? Z.replaceWith(k) : Z ? Z.remove() : k && ((_ = n.querySelector(".rk-out .rk-close")) == null || _.before(k));
      }
      Yt();
      return;
    }
    u = ye, r = be;
    const Xe = P.filter((Z) => !Z.archived), at = P.filter((Z) => Z.archived);
    s && !Xe.some((Z) => Z.key === s) && (s = null), b && (cancelAnimationFrame(b), b = 0), x = null;
    const Ye = [], $e = De("div", "rk-head"), qe = e.heading === void 0 ? "Your albums" : e.heading;
    if (qe && $e.append(De("h3", "rk-h", qe)), !t && (at.length || c)) {
      const Z = nr("rk-arc-btn", `Archived (${at.length})`, () => {
        c = !c, s = null, ve(!0);
      });
      Z.setAttribute("aria-expanded", String(c)), $e.append(Z);
    }
    $e.childElementCount && Ye.push($e);
    const Fe = e.note();
    Fe && Ye.push(De("p", "rk-warn", Fe)), c && Ye.push(et(at));
    const It = Xe.filter((Z) => Z.format === "cd"), Mt = Xe.filter((Z) => Z.format === "vinyl");
    Xe.length || Ye.push(De("p", "rk-mute", ((oe = e.empty) == null ? void 0 : oe.call(e)) ?? (at.length ? "Your rack is empty. The albums you put away are under Archived." : "No albums yet.")));
    const xt = (Z, k, C, q) => {
      if (!k.length) return;
      const re = De("div", `rk-shelf ${q}`);
      re.setAttribute("role", "list"), re.setAttribute("aria-label", Z);
      for (const Ae of k) {
        const le = C(Ae);
        le.setAttribute("role", "listitem"), re.append(le);
      }
      Ye.push(De("p", "rk-lab", `${Z} · ${k.length.toLocaleString()}`), re);
      const fe = k.find((Ae) => Ae.key === s);
      fe && Ye.push(Ze(fe));
    };
    t ? (xt("CDs", It, U, "rk-faces"), xt("Vinyl", Mt, U, "rk-faces rk-faces--lp")) : (xt("CDs", It, E, "rk-cds"), xt("Vinyl", Mt, R, "rk-crate")), t && document.documentElement.classList.toggle("rk-sheet-open", !!s);
    const gt = [...n.querySelectorAll(".rk-shelf")].map((Z) => Z.scrollLeft);
    n.replaceChildren(...Ye), [...n.querySelectorAll(".rk-shelf")].forEach((Z, k) => {
      gt[k] && (Z.scrollLeft = gt[k]);
    }), x && (L(), JSON.stringify(l) !== JSON.stringify(g) && $()), Yt();
  }
  function Ne() {
    return !t && !e.albums().length ? null : (ve(), n);
  }
  return { render: Ne, takeOut: (A) => W(A), current: () => s };
}
const ew = [["new", "Newest"], ["price", "Price"], ["left", "Fewest left"]], tw = "xtrata.radio.shop.format.v1", nw = "xtrata.radio.shop.human.v1", CB = 6e4, TB = { single: "Single", ep: "EP", album: "Album" }, Kt = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.textContent = t), n && (r.className = n), r;
}, rw = (e) => Number.isSafeInteger(e) && e >= 0;
function NB(e) {
  const t = e == null ? void 0 : e.edition, n = t == null ? void 0 : t.content, r = t == null ? void 0 : t.terms;
  return !e || typeof e.id != "string" || typeof e.title != "string" || !Array.isArray(e.tracks) || !e.tracks.length || typeof e.artist != "string" || !n || n.format !== "cd" && n.format !== "vinyl" || !rw(n.size) || n.size < 1 || !r || typeof r.price != "string" || !/^\d{1,12}$/.test(r.price) || !["on-sale", "paused", "ended"].includes(r.status) || ![t.sold, t.reserved, t.remaining].every(rw) || typeof t.name != "string" ? null : { ...e, createdAt: Number(e.createdAt) || 0, edition: { ...t, soldOut: !!t.soldOut || t.sold >= n.size } };
}
const BB = (e) => e.edition.terms.inShop !== !1 && !(e.edition.terms.status === "ended" && !e.edition.soldOut && e.edition.terms.endedReason !== "sold-out"), _B = (e) => e.edition.terms.status === "on-sale" && !e.edition.soldOut, ow = (e) => BigInt(e.edition.terms.price) === 0n ? "Free" : `${Vr(e.edition.terms.price)} STX`, sw = (e) => {
  const t = e.edition.terms.plays;
  return t && /^\d{1,12}$/.test(t) ? BigInt(t) : 0n;
};
function MB(e, t) {
  const n = [...e];
  return t === "price" ? n.sort((r, s) => Number(BigInt(r.edition.terms.price) - BigInt(s.edition.terms.price)) || s.createdAt - r.createdAt) : t === "left" ? n.sort((r, s) => Number(r.edition.soldOut) - Number(s.edition.soldOut) || r.edition.remaining - s.edition.remaining || s.createdAt - r.createdAt) : n.sort((r, s) => s.createdAt - r.createdAt), n;
}
function PB(e) {
  let t = { items: null, at: -1 / 0, error: "" }, n = !1, r = e.store.get(tw) === "vinyl" ? "vinyl" : "cd", s = "", o = "new", i = e.store.get(nw) === "1", c = (() => {
    try {
      const N = new URLSearchParams(location.search), M = N.get("release");
      return M && N.get("buy") === "1" ? M : null;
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
        t = { items: N.editions.map(NB).filter((M) => !!M && BB(M)), at: Date.now(), error: "" };
      } catch {
        t = { items: t.items, at: Date.now(), error: "The shop can’t be shown right now. Try again shortly." };
      } finally {
        n = !1, e.changed();
      }
    }
  }
  const l = (N) => {
    var M;
    return [N.title, N.subtitle, e.who(N.artist), ((M = N.edition.content.notes) == null ? void 0 : M.genre) ?? "", N.edition.name].join(" ").toLowerCase();
  }, g = () => {
    const N = t.items ?? [], M = s.trim().toLowerCase();
    return MB(N.filter((ce) => ce.edition.content.format === r && (!i || !!ce.edition.human) && (!M || M.split(/\s+/).every((_e) => l(ce).includes(_e)))), o);
  }, b = (N) => {
    if (e.owned(N.id) !== void 0) return "In your rack";
    if (N.edition.soldOut) return "Sold out";
    if (N.edition.terms.status === "paused") return "Not on sale";
    if (N.edition.remaining <= 5) return N.edition.remaining === 0 ? "Being bought" : `${N.edition.remaining} left`;
  }, v = (N) => {
    var _e, Be;
    const M = e.owned(N.id), ce = N.edition.content.size;
    return {
      key: "e:" + N.id,
      id: N.id,
      title: N.title,
      by: N.subtitle || e.who(N.artist),
      format: N.edition.content.format,
      songs: Ur(N).map((Ze) => ({ id: Ze.id, title: Ze.title || `#${Ze.id}` })),
      ...typeof M == "number" ? { copy: `No. ${M} of ${ce.toLocaleString()}` } : {},
      removable: !1,
      archived: !1,
      playing: e.playing(N),
      tag: ow(N) + (sw(N) > 0n ? " · plays incl." : ""),
      ...b(N) ? { badge: b(N) } : {},
      ...N.edition.human ? { mark: "Human made" } : {},
      ...(_e = N.edition.content.notes) != null && _e.liner ? { liner: N.edition.content.notes.liner } : {},
      ...(Be = N.edition.content.songNotes) != null && Be.length ? { songNotes: Object.fromEntries(N.edition.content.songNotes.map((Ze) => [Ze.id, Ze.note])) } : {}
    };
  }, x = () => (u.clear(), g().map((N) => (u.set("e:" + N.id, N), v(N))));
  function L(N) {
    var Ne, he;
    const M = u.get(N.key);
    if (!M) return null;
    const ce = M.edition, _e = ce.content.size, Be = Kt("div", "", "shp-deal");
    if (Be.append(Kt("p", [ce.name, ce.content.format === "vinyl" ? "Vinyl" : "CD", TB[ce.content.kind ?? ""] ?? ""].filter(Boolean).join(" · "), "shp-ed")), Be.append(Kt("h3", M.title, "shp-t")), Be.append(Kt("p", `Released by ${M.subtitle ? `${M.subtitle} · ` : ""}${e.who(M.artist)}`, "shp-by")), ce.human) {
      const de = Kt("details", "", "shp-human"), A = ce.human.how === "declared" && ce.human.at ? ` · declared later, ${new Date(ce.human.at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : "";
      de.append(Kt("summary", `✋ Human made${A}`), Kt("p", `Declared and signed by the artist. ${ce.human.definition ?? ""} Xtrata does not check it: it is the artist’s own word, signed for good.`.trim())), Be.append(de);
    }
    const Ze = Kt("p", "", "shp-price");
    Ze.append(Kt("b", ow(M))), sw(M) > 0n && Ze.append(Kt("span", ` + about ${(ce.terms.playsApprox ?? 0).toLocaleString()} plays of it included`)), Be.append(Ze);
    const Yt = ce.soldOut ? `Sold out · all ${_e.toLocaleString()} copies have gone` : `${ce.sold.toLocaleString()} of ${_e.toLocaleString()} sold · ${ce.remaining.toLocaleString()} left${ce.reserved ? ` (${ce.reserved.toLocaleString()} being paid for)` : ""}`;
    Be.append(Kt("p", Yt, ce.soldOut ? "shp-count is-out" : "shp-count"));
    const et = e.owned(M.id);
    if (ce.terms.status === "paused" && et === void 0) Be.append(Kt("p", "Not on sale right now. The artist can put it back on sale.", "shp-warn"));
    else if (et !== void 0 || _B(M)) {
      const de = Kt("div", "", "shp-buy");
      de.append(...e.buyBox(M)), Be.append(de);
    }
    const ve = ce.content.notes ?? {};
    if ((Ne = ce.shopNote) != null && Ne.text) {
      const de = Kt("div", "", "shp-words shp-note");
      de.append(Kt("h4", "From the artist"), ...ce.shopNote.text.split(/\n{2,}/).map((A) => Kt("p", A))), Be.append(de);
    }
    if (ve.genre && Be.append(Kt("p", ve.genre, "shp-genre")), ve.description) {
      const de = Kt("div", "", "shp-words");
      de.append(Kt("h4", "About it"), ...ve.description.split(/\n{2,}/).map((A) => Kt("p", A))), Be.append(de);
    }
    if (ve.credits) {
      const de = Kt("div", "", "shp-words");
      de.append(Kt("h4", "Credits"), ...ve.credits.split(/\n+/).map((A) => Kt("p", A))), Be.append(de);
    }
    return (ve.liner || (he = ce.content.songNotes) != null && he.length) && Be.append(Kt("p", ce.content.format === "vinyl" ? "Take the record out to read the words on its inner sleeve." : "Open the case to read the words in its booklet.", "shp-hint")), Be;
  }
  const j = P2({
    layout: "shop",
    heading: null,
    albums: x,
    art: (N) => {
      const M = u.get(N.key);
      return M ? e.coverArt(M) : "";
    },
    songArt: e.songArt,
    now: e.now,
    play: (N, M) => {
      const ce = u.get(N.key);
      ce && e.play(ce, M);
    },
    stop: (N) => {
      const M = u.get(N.key);
      M && e.stop(M);
    },
    archive: () => {
    },
    remove: () => {
    },
    note: () => "",
    busy: () => !1,
    detail: L,
    stamp: () => `${e.buyState()}|${t.at}`,
    empty: () => t.items ? t.error ? t.error : s.trim() ? `Nothing on the ${r === "cd" ? "CD" : "vinyl"} shelves matches “${s.trim()}”${i ? " and is human made" : ""}.` : i ? `No ${r === "cd" ? "CDs" : "vinyl"} declared human made yet. Turn “Human made only” off to see everything.` : r === "cd" ? "No CDs in the shop yet." : "No vinyl in the shop yet." : t.error || "Opening the shop…"
  }), H = Kt("div", "", "shp"), $ = Kt("div", "", "shp-top"), V = Kt("p", "Editions artists have pressed. Take one out to look inside, play it, and buy it if you love it.", "shp-intro"), O = Kt("div", "", "shp-fmt");
  O.setAttribute("role", "tablist"), O.setAttribute("aria-label", "Shelves");
  const D = (N) => {
    const M = Kt("button", "", "shp-fmt-b");
    return M.type = "button", M.setAttribute("role", "tab"), M.dataset.f = N, M.onclick = () => {
      r !== N && (r = N, e.store.set(tw, N), j.takeOut(null), ge(), e.changed());
    }, M;
  }, ue = D("cd"), ne = D("vinyl");
  O.append(ue, ne);
  const ee = Kt("div", "", "shp-find"), w = Kt("input");
  w.type = "search", w.placeholder = "Search the shop", w.autocomplete = "off", w.spellcheck = !1, w.setAttribute("aria-label", "Search the shop"), w.oninput = () => {
    s = w.value, j.takeOut(null), e.changed();
  };
  const E = Kt("select");
  E.setAttribute("aria-label", "Sort");
  for (const [N, M] of ew) {
    const ce = Kt("option", M);
    ce.value = N, E.append(ce);
  }
  E.onchange = () => {
    var N;
    o = ((N = ew.find(([M]) => M === E.value)) == null ? void 0 : N[0]) ?? "new", e.changed();
  };
  const R = Kt("label", "", "shp-hm"), U = Kt("input");
  U.type = "checkbox", U.checked = i, U.onchange = () => {
    i = U.checked, e.store.set(nw, i ? "1" : null), j.takeOut(null), ge(), e.changed();
  }, R.append(U, document.createTextNode(" Human made only")), R.title = "Only editions whose artist declared and signed that the music is human made", ee.append(w, E);
  const W = Kt("a", "Walk into the 3D record shop ↗", "shp-walk");
  W.href = e.walkUrl, W.target = "_blank", W.rel = "noopener", $.append(V, O, ee, R);
  const Q = Kt("div", "", "shp-body");
  H.append($, Q, W);
  function ge() {
    const N = t.items ?? [], M = (ce) => N.filter((_e) => _e.edition.content.format === ce && (!i || !!_e.edition.human)).length;
    ue.textContent = t.items ? `CDs · ${M("cd")}` : "CDs", ne.textContent = t.items ? `Vinyl · ${M("vinyl")}` : "Vinyl";
    for (const ce of [ue, ne]) ce.setAttribute("aria-selected", String(ce.dataset.f === r));
  }
  function Le(N) {
    if (!N) {
      const ce = j.current();
      return ce && (d = ce, j.takeOut(null)), H;
    }
    if (d) {
      const ce = d;
      d = null, (u.has(ce) || g().some((_e) => "e:" + _e.id === ce)) && (j.render(), j.takeOut(ce));
    }
    if (!n && Date.now() - t.at > (t.error ? 15e3 : CB) && h(), c && t.items) {
      const ce = t.items.find((_e) => _e.id === c);
      if (c = null, ce) {
        r = ce.edition.content.format, s = "", w.value = "", ge();
        const _e = j.render();
        _e && Q.firstChild !== _e && Q.replaceChildren(_e), j.takeOut("e:" + ce.id);
      }
    }
    ge();
    const M = j.render();
    return M && Q.firstChild !== M && Q.replaceChildren(M), H;
  }
  return { render: Le, wants: () => !!c };
}
const iw = (e) => {
  if (e.step === "off" || e.step === "elsewhere" || e.step === "not-invited" || e.step === "unsupported") return;
  const t = e.root ?? e.listening;
  return t && /^S[PM][0-9A-Z]{20,60}$/.test(t) ? t : void 0;
}, HB = (e) => e.length > 12 ? `${e.slice(0, 6)}…${e.slice(-4)}` : e, OB = (e, t = 16) => {
  const n = [...e];
  if (n.length <= t) return e;
  const r = Math.min(7, Math.max(4, Math.floor((t - 1) / 2)));
  return n.slice(0, t - 1 - r).join("") + "…" + n.slice(-r).join("");
}, aw = { cd: "CD", vinyl: "Vinyl" }, Af = 1e4, Ci = { description: 1e3, credits: 1e3, genre: 40, liner: 4e3 }, Ef = 500, UB = 1e3, $f = {
  v1: "Human made: the music, the melodies and the words come from people. Using tools along the way is fine, AI tools included, as long as a person wrote and shaped it. Music generated by an AI from a prompt is not human made."
}, If = "v1", DB = {
  "per-song": "Each sale, after the plays share, is split equally by song and paid to whoever holds each song’s master at the time of the sale. A master is for holding, not trading: if any song’s master is listed for sale, sales of this edition pause for everyone until it is back in a wallet, and no share is paid while it is listed."
}, FB = 10000n, jB = (e) => Number(e / Gn(fo)), RB = 3e4, ie = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, an = (e, t, n, r) => {
  const s = ie("button", e, t);
  return s.type = "button", s.onclick = n, r && (s.dataset.k = r), s;
}, zB = 5 * 6e4, eu = (e) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(e) }), VB = (e) => e <= 1 ? "Single" : e <= 5 ? "EP" : "Album", cw = { single: "Single", ep: "EP", album: "Album" }, Ti = (e) => {
  if (!/^\d{1,18}$/.test(e)) return "Price unavailable";
  const t = BigInt(e);
  if (t === 0n) return "Free";
  const n = t / 1000000n, r = (t % 1000000n).toString().padStart(6, "0").replace(/0+$/, "");
  return `${n}${r ? "." + r : ""} STX`;
}, tu = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r === 0n || r >= u2 && r <= d2 ? r.toString() : null;
}, lw = (e) => e === "0" ? "" : Ti(e).replace(/ STX$/, ""), Lf = (e) => {
  const t = e.trim().replace(/,/g, ""), n = /^(\d{0,4})(?:\.(\d{1,6}))?$/.exec(t);
  if (!n || !n[1] && !n[2]) return null;
  const r = BigInt(n[1] || "0") * 1000000n + BigInt((n[2] ?? "").padEnd(6, "0") || "0");
  return r >= FB ? r.toString() : null;
}, xo = (e, t, n = t + "s") => `${e.toLocaleString()} ${e === 1 ? t : n}`, XB = { artist: "Ended by you", "sold-out": "Sold out", "master-moved": "Ended: a song or the cover left this player" }, Cf = () => ({ tracks: [], title: "", format: "vinyl", cover: null, size: "100", free: !1, price: "1", genre: "", description: "", credits: "", inShop: !0, start: "on-sale", withPlays: !1, plays: "0.1", liner: "", songNotes: {}, human: !1 }), Tf = (e) => `about ${jB(BigInt(e)).toLocaleString()} plays`;
function GB(e, t) {
  let n, r = null, s = null, o = null, i = !1, c = !1, u = !1, d = !1, h = "";
  const l = /* @__PURE__ */ new Map();
  let g = "", b = [];
  const v = (_) => {
    var oe;
    return (((oe = t.others) == null ? void 0 : oe.call(t)) ?? []).filter((Z, k, C) => Z !== _ && C.indexOf(Z) === k);
  }, x = (_) => {
    var oe;
    return ((oe = t.who) == null ? void 0 : oe.call(t, _)) ?? `${_.slice(0, 6)}…${_.slice(-4)}`;
  }, L = (_) => {
    var Z;
    const oe = (Z = r == null ? void 0 : r.find((k) => k.id === _)) == null ? void 0 : Z.holder;
    return oe && oe !== n ? oe : null;
  };
  let j = null, H = -1 / 0, $ = !1, V, O = "closed", D = Cf(), ue = null, ne = "", ee = "", w = "", E = null, R = !1, U = !1, W = 0, Q = "";
  Kc(() => {
    r != null && r.length && (W++, xt());
  });
  const ge = () => {
    W++, xt();
  }, Le = (_, oe) => {
    const Z = `${_}:${oe}`;
    Z !== V && (V = Z, window.dispatchEvent(new CustomEvent("xtrata:radio-masters", { detail: { has: oe, release: _ } })));
  };
  async function Je(_) {
    var Ae, le, ke;
    if ($) return;
    $ = !0, U || (U = !0, t.json("/radio/release/config").then((Pe) => {
      R = (Pe == null ? void 0 : Pe.playsIncluded) === !0, W++, t.changed();
    }, () => {
      U = !1;
    }));
    const oe = v(_);
    g = oe.join(",");
    const [Z, k, C, q, re] = await Promise.allSettled([
      t.json(`/radio/release/songs?wallet=${encodeURIComponent(_)}`),
      t.json(`/radio/release/by?artist=${encodeURIComponent(_)}`),
      j ? Promise.resolve(null) : t.json("/radio/counts?range=all&chainLikes=0"),
      O !== "closed" ? N(_) : Promise.resolve(null),
      Promise.allSettled(oe.map((Pe) => t.json(`/radio/release/songs?wallet=${encodeURIComponent(Pe)}`)))
    ]);
    if ($ = !1, _ !== n) return;
    H = t.now();
    const fe = (Pe, pe) => Pe.songs.filter((Ce) => Number.isSafeInteger(Ce == null ? void 0 : Ce.id) && typeof (Ce == null ? void 0 : Ce.title) == "string").map((Ce) => ({ id: Ce.id, title: Ce.title, artist: typeof Ce.artist == "string" ? Ce.artist : "", holder: pe }));
    if (Z.status === "fulfilled" && Array.isArray((Ae = Z.value) == null ? void 0 : Ae.songs)) {
      const Pe = fe(Z.value, _);
      b = [], re.status === "fulfilled" && re.value.forEach((pe, Ce) => {
        var ot;
        if (pe.status === "fulfilled" && Array.isArray((ot = pe.value) == null ? void 0 : ot.songs))
          for (const yt of fe(pe.value, oe[Ce])) Pe.some((I) => I.id === yt.id) || Pe.push(yt);
        else b.push(oe[Ce]);
      }), r = Pe, i = !1;
    } else i = !0;
    if (k.status === "fulfilled" && Array.isArray((le = k.value) == null ? void 0 : le.releases) ? (s = k.value.releases, c = !1) : c = !0, C.status === "fulfilled" && C.value) {
      const Pe = /* @__PURE__ */ new Map();
      for (const pe of Array.isArray((ke = C.value) == null ? void 0 : ke.tracks) ? C.value.tracks : []) {
        const Ce = Number(pe == null ? void 0 : pe.id);
        Number.isSafeInteger(Ce) && Pe.set(Ce, { plays: Number.isFinite(pe == null ? void 0 : pe.paid_plays) ? pe.paid_plays : null, likes: Number.isFinite(pe == null ? void 0 : pe.onchain_likes) ? pe.onchain_likes : null });
      }
      j = Pe, u = !1;
    } else C.status === "rejected" && (u = !0);
    q.status === "fulfilled" && q.value ? (o = q.value, d = !1) : q.status === "rejected" && (d = !0), W++, t.changed();
  }
  async function N(_) {
    const oe = async (C) => {
      const q = await t.json(`/radio/release/images?wallet=${encodeURIComponent(C)}`);
      if (!Array.isArray(q == null ? void 0 : q.images)) throw new Error("unreadable");
      return q.images.filter((re) => Number.isSafeInteger(re));
    }, Z = await oe(_), k = await Promise.allSettled(v(_).map(oe));
    return [.../* @__PURE__ */ new Set([...Z, ...k.flatMap((C) => C.status === "fulfilled" ? C.value : [])])];
  }
  const M = () => {
    H = -1 / 0, t.changed();
  }, ce = (_) => /Cancelled in the listening wallet|cancel/i.test((_ == null ? void 0 : _.message) ?? "");
  async function _e(_, oe) {
    var Z;
    if (!ne) {
      if (!t.signEdition) {
        w = "Signing is not available here.", ge();
        return;
      }
      ne = _, w = "", ee = "", ge();
      try {
        return await oe();
      } catch (k) {
        w = ce(k) ? "Not signed. Nothing changed." : (k == null ? void 0 : k.message) || "Something went wrong. Nothing changed.";
        return;
      } finally {
        ne = "", (Z = t.show) == null || Z.call(t, "masters"), ge();
      }
    }
  }
  function Be() {
    const _ = D, oe = Number(_.size), Z = _.free ? "0" : tu(_.price), k = (Ae) => (w = Ae, ge(), null);
    if (!_.tracks.length) return k("Choose at least one song.");
    if (!_.title.trim()) return k("Give it a title.");
    if (_.cover === null) return k("Choose a cover.");
    if (!Number.isSafeInteger(oe) || oe < 1 || oe > Af) return k(`Copies: 1 to ${Af.toLocaleString()}.`);
    if (Z === null) return k("A price is free, or 0.1 to 1,000 STX.");
    const C = R && _.withPlays && Z !== "0" ? Lf(_.plays) : "0";
    if (C === null || C !== "0" && BigInt(C) >= BigInt(Z)) return k("Plays included: at least 0.01 STX, and less than the price.");
    const q = Object.fromEntries(["genre", "description", "credits"].map((Ae) => [Ae, _[Ae].trim()]).filter(([, Ae]) => Ae));
    if (_.liner.trim() && (q.liner = _.liner.trim()), _.liner.trim().length > Ci.liner) return k(`Liner notes: up to ${Ci.liner.toLocaleString()} characters.`);
    const re = _.tracks.filter((Ae) => (_.songNotes[Ae] ?? "").trim()).map((Ae) => ({ id: Ae, note: _.songNotes[Ae].trim() }));
    if (re.some((Ae) => Ae.note.length > Ef)) return k(`A song note: up to ${Ef} characters.`);
    const fe = _.tracks.some((Ae) => L(Ae));
    return {
      draft: {
        artist: n,
        title: _.title.trim(),
        format: _.format,
        tracks: _.tracks,
        cover: _.cover,
        explicit: [],
        size: oe,
        notes: q,
        ...re.length ? { songNotes: re } : {},
        ..._.human ? { humanMade: If } : {},
        ...fe ? { payout: "per-song" } : {}
      },
      terms: { price: Z, status: _.start, inShop: _.inShop, ...C !== "0" ? { plays: C } : {} }
    };
  }
  async function Ze() {
    const _ = Be();
    if (!(!_ || ne)) {
      ne = "Checking your edition…", w = "", ge();
      try {
        ue = await t.json("/radio/release/edition/prepare", eu({ draft: _.draft })), O = "review";
      } catch (oe) {
        w = (oe == null ? void 0 : oe.message) || "Your edition could not be checked just now.";
      } finally {
        ne = "", ge();
      }
    }
  }
  async function Yt() {
    var k;
    const _ = Be();
    if (!_ || !ue) return;
    const oe = ue.content, Z = await _e("Waiting for your player…", async () => {
      var q;
      (q = t.show) == null || q.call(t, "you");
      const C = await t.signEdition("create", oe, _.terms);
      return ne = "Saving your edition…", ge(), t.json("/radio/release/edition/create", eu({ content: C.content, signature: C.signature, terms: C.terms, termsSignature: C.termsSignature }));
    });
    if (!Z) {
      w && /changed since|would now be/.test(w) && (O = "form");
      return;
    }
    ee = `Made ✓ ${((k = Z == null ? void 0 : Z.edition) == null ? void 0 : k.label) ?? ue.name}. ${_.terms.status === "on-sale" ? "It is on sale now." : "It is paused until you put it on sale."}`, O = "closed", D = Cf(), ue = null, M();
  }
  async function et(_, oe) {
    var re, fe;
    const Z = _.edition, k = { price: Z.terms.price, status: Z.terms.status, inShop: Z.terms.inShop, ...Z.terms.plays && Z.terms.plays !== "0" ? { plays: Z.terms.plays } : {}, ...oe };
    k.plays === "0" && delete k.plays;
    const C = await _e("Waiting for your player…", async () => {
      var le;
      (le = t.show) == null || le.call(t, "you");
      const Ae = await t.signEdition("terms", Z.content, k);
      return ne = "Saving…", ge(), t.json("/radio/release/edition/terms", eu({ request: Ae.terms, signature: Ae.termsSignature }));
    });
    if (!C) return;
    E = null;
    const q = ((fe = (re = C == null ? void 0 : C.edition) == null ? void 0 : re.terms) == null ? void 0 : fe.status) ?? k.status;
    ee = q === "ended" ? `${Z.label} has ended. No more copies will be sold.` : `Saved ✓ ${Z.label}: ${Ti(k.price)}, ${q === "on-sale" ? "on sale" : "paused"}${k.inShop ? ", in the shop" : ""}.`, M();
  }
  async function ve(_, oe, Z) {
    const k = _.edition;
    if (!t.signStatement) {
      w = "Signing is not available here.", ge();
      return;
    }
    await _e("Waiting for your player…", async () => {
      var re;
      (re = t.show) == null || re.call(t, "you");
      const q = await t.signStatement(oe, k.content, Z);
      return ne = "Saving…", ge(), t.json(oe === "human" ? "/radio/release/edition/human" : "/radio/release/edition/note", eu({ request: q.request, signature: q.signature }));
    }) && (E = null, ee = oe === "human" ? `Declared ✓ ${k.label} is human made, for good.` : Z ? `Saved ✓ The shop note for ${k.label} is up.` : `Saved ✓ The shop note for ${k.label} is gone.`, M());
  }
  function Ne(_) {
    const oe = ie("span", "mst-art"), Z = _ ? Ao(String(_)) : "";
    if (Z) {
      const k = document.createElement("img");
      k.src = Z, k.alt = "", k.decoding = "async", oe.append(k);
    }
    return oe;
  }
  function he(_) {
    const oe = ie("li", "mst-song"), Z = an("mst-play", "", () => t.play(_.id));
    Z.setAttribute("aria-label", `Play ${_.title}`);
    const k = ie("span", "mst-txt");
    k.append(ie("b", "", _.title), ie("small", "", [_.artist, `#${_.id}`, _.holder && _.holder !== n ? `in ${x(_.holder)}` : ""].filter(Boolean).join(" · ")));
    const C = j == null ? void 0 : j.get(_.id), q = ie("span", "mst-stats");
    return j && C ? (q.append(ie("span", "", C.plays === null ? "▶ –" : `▶ ${C.plays.toLocaleString()}`), ie("span", "", C.likes === null ? "♥ –" : `♥ ${C.likes.toLocaleString()}`)), q.title = `${C.plays === null ? "Paid plays unavailable" : xo(C.plays, "paid play")} · ${C.likes === null ? "likes unavailable" : xo(C.likes, "like")}`) : (u || j) && q.append(ie("span", "mst-mute", "Plays unavailable")), Z.append(Ne(_.id), k, q), oe.append(Z), oe;
  }
  function de(_) {
    var q;
    const oe = ie("li", "mst-rel"), Z = ie("span", "mst-txt"), k = _.tracks.length;
    Z.append(ie("b", "", _.title), ie("small", "", `${VB(k)} · ${xo(k, "song")}`));
    const C = ie("span", "mst-facts");
    return C.append(ie("span", "mst-price", Ti(_.price))), _.price !== "0" && C.append(ie("span", "", `${xo(_.sold, "sold", "sold")}`)), C.append(ie("span", "", `In ${xo(_.added, "player")}`)), oe.append(Ne(_.cover ?? ((q = _.tracks[0]) == null ? void 0 : q.id)), Z, C), oe;
  }
  function A(_) {
    var Pe, pe;
    const oe = _.edition, Z = oe.content, k = oe.terms, C = ie("li", "mst-ed");
    C.dataset.ed = _.id;
    const q = ie("div", "mst-rel"), re = ie("span", "mst-txt");
    re.append(ie("b", "", Z.title), ie("small", "", `${oe.name} · ${aw[Z.format]} · ${cw[Z.kind]} · ${xo(Z.tracks.length, "song")}`));
    const fe = ie("span", "mst-facts");
    fe.append(ie("span", "mst-price", Ti(k.price)), ie("span", "", `${oe.sold.toLocaleString()} of ${Z.size.toLocaleString()} sold`));
    const Ae = k.status === "ended" ? XB[k.endedReason ?? "artist"] : k.status === "on-sale" ? k.inShop ? "On sale · in the shop" : "On sale" : "Paused";
    if (k.plays && k.plays !== "0" && fe.append(ie("span", "", `+ ${Tf(k.plays)}`)), oe.human && fe.append(ie("span", "mst-human", oe.human.how === "declared" ? "Human made · declared later" : "Human made")), fe.append(ie("span", `mst-state mst-${k.status}`, Ae)), q.append(Ne(Z.cover), re, fe), C.append(q), (Pe = oe.shopNote) != null && Pe.text && k.status !== "ended" && C.append(ie("p", "mst-note", `Shop note: “${oe.shopNote.text}”`)), k.status === "ended") return C;
    const le = ie("div", "mst-acts"), ke = !!ne;
    if ((E == null ? void 0 : E.id) === _.id && E.step === "price") {
      const Ce = ie("label", "mst-inline"), ot = ie("input", "mst-in");
      ot.inputMode = "decimal", ot.value = E.price, ot.dataset.k = `price-${_.id}`, ot.placeholder = "0 = free", ot.setAttribute("aria-label", "New price in STX (0 for free)"), ot.oninput = () => {
        E && (E.price = ot.value);
      }, Ce.append(ot, ie("span", "mst-unit", "STX"));
      const yt = [];
      if (R || k.plays && k.plays !== "0") {
        const I = ie("label", "mst-inline"), Y = ie("input", "mst-in");
        Y.inputMode = "decimal", Y.value = E.plays, Y.dataset.k = `plays-${_.id}`, Y.placeholder = "0 = album only", Y.setAttribute("aria-label", "Plays included in STX (0 for the album only)"), Y.oninput = () => {
          E && (E.plays = Y.value);
        }, I.append(ie("span", "mst-unit", "of it as plays"), Y, ie("span", "mst-unit", "STX")), yt.push(I);
      }
      le.append(Ce, ...yt, an("mst-go", "Sign new price", () => {
        const I = (E == null ? void 0 : E.price.trim()) ?? "", Y = I === "" || I === "0" ? "0" : tu(I);
        if (Y === null) {
          w = "A price is free (0), or 0.1 to 1,000 STX.", ge();
          return;
        }
        const se = (E == null ? void 0 : E.plays.trim()) ?? "", J = !yt.length || se === "" || se === "0" || Y === "0" ? "0" : Lf(se);
        if (J === null || J !== "0" && BigInt(J) >= BigInt(Y)) {
          w = "Plays included: at least 0.01 STX, and less than the price.", ge();
          return;
        }
        et(_, { price: Y, plays: J });
      }, `save-${_.id}`), an("mst-ghost", "Keep it", () => {
        E = null, ge();
      }));
    } else if ((E == null ? void 0 : E.id) === _.id && E.step === "human")
      le.append(
        ie("span", "mst-warn", `Declare it human made, for good? ${$f[If]} Once declared it can never be taken back; the shop shows it as declared after pressing.`),
        an("mst-go", "Declare human made", () => void ve(_, "human"), `human-${_.id}`),
        an("mst-ghost", "Not now", () => {
          E = null, ge();
        })
      );
    else if ((E == null ? void 0 : E.id) === _.id && E.step === "note") {
      const Ce = ie("textarea", "mst-in");
      Ce.maxLength = UB, Ce.value = E.note ?? "", Ce.dataset.k = `note-${_.id}`, Ce.placeholder = "A few words beside it in the shop: news, a story, a thank you. You can change it any time.", Ce.setAttribute("aria-label", "Shop note"), Ce.oninput = () => {
        E && (E.note = Ce.value);
      }, le.append(
        Ce,
        an("mst-go", (E.note ?? "").trim() || !oe.shopNote ? "Sign note" : "Take the note away", () => void ve(_, "note", ((E == null ? void 0 : E.note) ?? "").trim()), `note-save-${_.id}`),
        an("mst-ghost", "Keep it", () => {
          E = null, ge();
        })
      );
    } else (E == null ? void 0 : E.id) === _.id && E.step === "end" ? le.append(
      ie("span", "mst-warn", `End it for good? The ${oe.remaining.toLocaleString()} unsold ${oe.remaining === 1 ? "copy" : "copies"} can never be sold.`),
      an("mst-danger", "End for good", () => void et(_, { status: "ended" })),
      an("mst-ghost", "Keep it", () => {
        E = null, ge();
      })
    ) : le.append(
      an("mst-ghost", "Change price", () => {
        E = { id: _.id, step: "price", price: lw(k.price) || "0", plays: k.plays && k.plays !== "0" ? lw(k.plays) : "0" }, w = "", ge();
      }, `price-open-${_.id}`),
      an("mst-ghost", k.status === "on-sale" ? "Pause" : "Put on sale", () => void et(_, { status: k.status === "on-sale" ? "paused" : "on-sale" })),
      an("mst-ghost", k.inShop ? "Take out of shop" : "Put in shop", () => void et(_, { inShop: !k.inShop })),
      an("mst-ghost", (pe = oe.shopNote) != null && pe.text ? "Change shop note" : "Add shop note", () => {
        var Ce;
        E = { id: _.id, step: "note", price: "", plays: "", note: ((Ce = oe.shopNote) == null ? void 0 : Ce.text) ?? "" }, w = "", ge();
      }, `note-open-${_.id}`),
      ...oe.human ? [] : [an("mst-ghost", "Declare human made…", () => {
        E = { id: _.id, step: "human", price: "", plays: "" }, w = "", ge();
      }, `human-open-${_.id}`)],
      an("mst-ghost mst-end", "End…", () => {
        E = { id: _.id, step: "end", price: "", plays: "" }, w = "", ge();
      })
    );
    for (const Ce of le.querySelectorAll("button")) Ce.disabled = ke;
    return C.append(le), C;
  }
  function P(_, oe, Z) {
    const k = ie("div", "mst-f");
    return _ && k.append(ie("span", "mst-fl", _)), k.append(Z), oe && k.append(ie("small", "mst-hint", oe)), k;
  }
  function X(_, oe, Z = "", k = !1) {
    const C = ie(k ? "textarea" : "input", "mst-in");
    return C.maxLength = oe, C.value = String(D[_]), C.placeholder = Z, C.dataset.k = `d-${_}`, C.oninput = () => {
      D[_] = C.value;
    }, C;
  }
  function ye(_, oe) {
    const Z = ie("div", "mst-seg");
    Z.setAttribute("role", "radiogroup");
    for (const [k, C] of oe) {
      const q = an("mst-segb", C, () => {
        D[_] = k, ge();
      }, `d-${_}-${k}`);
      q.setAttribute("role", "radio"), q.setAttribute("aria-checked", String(D[_] === k)), Z.append(q);
    }
    return Z;
  }
  const be = (_, oe) => ((_ == null ? void 0 : _.title) || "").trim() || `Untitled #${oe}`;
  function Xe() {
    return [n, ...v(n)].map((Z) => ({ wallet: Z, songs: (r ?? []).filter((k) => (k.holder ?? n) === Z) })).filter((Z) => Z.songs.length);
  }
  const at = (_) => _ === n ? "This player" : x(_), Ye = (_) => {
    const oe = D.tracks.indexOf(_);
    D.tracks = oe >= 0 ? D.tracks.filter((Z) => Z !== _) : [...D.tracks, _], D.cover !== null && !D.tracks.includes(D.cover) && !(o ?? []).includes(D.cover) && (D.cover = null), D.cover === null && D.tracks.length && !(o ?? []).length && (D.cover = D.tracks[0]), w = "", ge();
  }, $e = (_, oe) => {
    const Z = _ + oe;
    if (Z < 0 || Z >= D.tracks.length) return;
    const k = [...D.tracks];
    [k[_], k[Z]] = [k[Z], k[_]], D.tracks = k, ge();
  };
  let qe = null;
  function Fe(_) {
    const oe = t.audition, Z = oe.state(_.id), k = an(`mst-hear${Z === "playing" ? " on" : ""}`, Z === "playing" ? "❚❚" : Z === "loading" ? "…" : "▶", () => {
      const C = oe.state(_.id);
      oe.toggle(_.id), qe && (clearTimeout(qe), qe = null), (C === "idle" || C === "error") && (qe = setTimeout(() => {
        oe.state(_.id) !== "idle" && oe.stop(), qe = null;
      }, RB));
    }, `hear-${_.id}`);
    return k.setAttribute("aria-label", `${Z === "playing" ? "Stop" : "Hear"} ${be(_, _.id)}`), Z === "error" && (k.title = "This song could not be played just now"), k;
  }
  function It() {
    const _ = ie("div", "mst-picker");
    if (D.tracks.length) {
      const re = ie("ol", "mst-order");
      D.tracks.forEach((fe, Ae) => {
        const le = r == null ? void 0 : r.find((I) => I.id === fe), ke = L(fe), Pe = ie("li", "mst-ord"), pe = ie("span", "mst-ordt");
        pe.append(ie("b", "", be(le, fe)), ie("small", "", [le == null ? void 0 : le.artist, ke ? `in ${x(ke)}` : ""].filter(Boolean).join(" · ")));
        const Ce = an("mst-ordb", "↑", () => $e(Ae, -1), `ord-up-${fe}`);
        Ce.disabled = Ae === 0, Ce.setAttribute("aria-label", `Move ${be(le, fe)} up`);
        const ot = an("mst-ordb", "↓", () => $e(Ae, 1), `ord-down-${fe}`);
        ot.disabled = Ae === D.tracks.length - 1, ot.setAttribute("aria-label", `Move ${be(le, fe)} down`);
        const yt = an("mst-ordb", "✕", () => Ye(fe), `ord-out-${fe}`);
        yt.setAttribute("aria-label", `Take ${be(le, fe)} out`), Pe.append(ie("span", "mst-no", String(Ae + 1)), Ne(fe), pe, Ce, ot, yt), re.append(Pe);
      }), _.append(ie("p", "mst-sub", `Running order · ${xo(D.tracks.length, "song")}`), re);
    }
    const oe = ie("input", "mst-in mst-search");
    oe.type = "search", oe.placeholder = "Search by title, artist, wallet or #number", oe.value = h, oe.dataset.k = "song-search", oe.setAttribute("aria-label", "Search your songs"), oe.oninput = () => {
      h = oe.value, ge();
    }, _.append(oe);
    const Z = h.trim().toLowerCase().replace(/^#/, ""), k = ie("div", "mst-pickbox");
    k.dataset.scroll = "songs";
    let C = 0;
    const q = Xe();
    for (const [re, fe] of q.entries()) {
      const Ae = (ot) => !Z || `${be(ot, ot.id)} ${ot.artist} ${at(fe.wallet)} ${ot.id}`.toLowerCase().includes(Z), le = fe.songs.filter(Ae);
      if (!le.length) continue;
      C += le.length;
      const ke = fe.songs.filter((ot) => D.tracks.includes(ot.id)).length, Pe = ie("details", "mst-grp");
      Pe.dataset.g = fe.wallet, Pe.open = Z ? !0 : l.get(fe.wallet) ?? (re === 0 || ke > 0 || q.length === 1), Pe.ontoggle = () => {
        Z || l.set(fe.wallet, Pe.open);
      };
      const pe = ie("summary", "mst-grph");
      pe.append(ie("b", "", at(fe.wallet)), ie("span", "", ` · ${xo(fe.songs.length, "song")}${ke ? ` · ${ke} picked` : ""}`));
      const Ce = ie("ol", "mst-pick");
      for (const ot of le) {
        const yt = D.tracks.indexOf(ot.id), I = an(`mst-pk${yt >= 0 ? " on" : ""}`, "", () => Ye(ot.id), `pick-${ot.id}`);
        I.setAttribute("aria-pressed", String(yt >= 0));
        const Y = ie("span", "mst-pkt");
        Y.append(ie("b", "", be(ot, ot.id)), ie("small", "", [ot.artist, `#${ot.id}`].filter(Boolean).join(" · "))), I.append(ie("span", "mst-no", yt >= 0 ? String(yt + 1) : "+"), Ne(ot.id), Y);
        const se = ie("li", "mst-pkrow");
        se.append(I), t.audition && se.append(Fe(ot)), Ce.append(se);
      }
      Pe.append(pe, Ce), k.append(Pe);
    }
    return C || k.append(ie("p", "mst-mute", Z ? `No songs match “${h.trim()}”.` : "No songs to choose from.")), _.append(k), _;
  }
  function Mt() {
    var se, J, te, Ee;
    const _ = ie("section", "mst-make");
    if (_.setAttribute("aria-label", "Make an edition"), O === "review" && ue) {
      const ae = ue.content, Se = D, Ie = Se.free ? "Free" : Ti(tu(Se.price) ?? "x");
      _.append(ie("h4", "mst-mh", "Review your release"));
      const ht = ie("div", "mst-rel"), tt = ie("span", "mst-txt");
      tt.append(ie("b", "", ae.title), ie("small", "", `${ue.name} · ${aw[ae.format]} · ${cw[ae.kind]}`)), ht.append(Ne(ae.cover), tt);
      const mt = ie("ol", "mst-tl");
      for (const dt of ae.tracks) {
        const qt = L(dt);
        mt.append(ie("li", "", `${((se = r == null ? void 0 : r.find((Sn) => Sn.id === dt)) == null ? void 0 : se.title) ?? `#${dt}`}${qt ? ` · in ${x(qt)}` : ""}`));
      }
      const Bt = ie("ul", "mst-sum");
      for (const dt of [
        `${ae.size.toLocaleString()} ${ae.size === 1 ? "copy" : "copies"}, numbered 1 to ${ae.size.toLocaleString()}. One per player.`,
        (() => {
          const qt = R && Se.withPlays && !Se.free ? Lf(Se.plays) : null, Sn = ae.payout ? "split equally by song between the wallets that hold them" : "paid straight to this player";
          return `${Ie === "Free" ? "Free" : qt ? `${Ie} each: ${Ti((BigInt(tu(Se.price) ?? "0") - BigInt(qt)).toString())} ${Sn}, and ${Ti(qt)} into the buyer's player as ${Tf(qt)} of this album` : `${Ie} each, ${Sn}`}. ${Se.start === "on-sale" ? "On sale as soon as it is made" : "Paused until you put it on sale"}${Se.inShop ? ", in the Xtrata record shop" : ""}.`;
        })(),
        ae.art.length ? `Includes ${xo(ae.art.length, "piece")} of artwork this player holds.` : "",
        ae.notes.liner || (J = ae.songNotes) != null && J.length ? `Printed in it: ${[ae.notes.liner ? "liner notes" : "", (te = ae.songNotes) != null && te.length ? xo(ae.songNotes.length, "song note") : ""].filter(Boolean).join(" and ")}.` : "",
        ae.humanMade ? `You declare it human made. ${$f[ae.humanMade]}` : "",
        ae.payout ? `Paid per song: ${ae.tracks.filter((qt) => L(qt)).length} of its songs are in your other wallets (${[...new Set(ae.tracks.map(L).filter((qt) => !!qt))].map(x).join(", ")}). ${DB[ae.payout]}` : "",
        "Once signed, the songs, cover, format, size, notes and words are fixed for good, like a pressing. Only the price, pausing and ending can change, and the shop note any time."
      ].filter(Boolean)) Bt.append(ie("li", "", dt));
      _.append(ht, mt, Bt, ie("p", "mst-hint", "Next, your player shows this and asks you to sign it. A signature, not a payment: nothing is spent."));
      const Ct = ie("div", "mst-acts");
      return Ct.append(an("mst-go", "Sign in your player", () => void Yt(), "sign"), an("mst-ghost", "Back", () => {
        O = "form", ue = null, w = "", ge();
      })), _.append(Ct), _;
    }
    const oe = (ae, Se) => _.append(ie("h5", "mst-step", `${ae} · ${Se}`));
    oe(1, "Songs"), _.append(P("", D.tracks.some((ae) => L(ae)) ? "Tap ▶ to hear the opening, tap a song to add it. With songs from your other wallets, each sale is split equally by song between the wallets that hold them. Masters are for holding: listing one for sale pauses this release." : "Tap ▶ to hear the opening, tap a song to add it. One song is a single, a few an EP, more an album.", It())), b.length && _.append(ie("p", "mst-warn", `Songs in ${b.map(x).join(", ")} could not be read just now, so they are not offered.`)), oe(2, "Title and artwork"), _.append(P("Title", "", X("title", 60, "Name of the release")));
    const Z = ie("div", "mst-covers");
    Z.dataset.scroll = "covers";
    const k = [.../* @__PURE__ */ new Set([...D.tracks, ...o ?? []])];
    for (const ae of k) {
      const Se = an(`mst-cv${D.cover === ae ? " on" : ""}`, "", () => {
        D.cover = ae, w = "", ge();
      }, `cover-${ae}`);
      Se.setAttribute("aria-pressed", String(D.cover === ae)), Se.setAttribute("aria-label", D.tracks.includes(ae) ? `Cover: the artwork of song #${ae}` : `Cover: image #${ae}`), Se.append(Ne(ae), ie("small", "", `#${ae}`)), Z.append(Se);
    }
    const C = d ? "Your images could not be read just now, so only the songs’ own artwork is offered." : o === null ? "Reading the images this player holds…" : k.length ? "Covers must be held by this player or a wallet under it." : "Choose a song first. Covers must be held by this player or a wallet under it.";
    _.append(P("Cover", C, Z)), oe(3, "Format and copies"), _.append(P("Format", "CD and vinyl are separate editions, each numbered on its own.", ye("format", [["vinyl", "Vinyl"], ["cd", "CD"]])));
    const q = X("size", 5);
    q.inputMode = "numeric", _.append(P("Copies", `1 to ${Af.toLocaleString()}. Each copy is numbered. Fixed for good.`, q));
    const re = ie("div", "mst-inline"), fe = ie("label", "mst-check"), Ae = ie("input");
    if (Ae.type = "checkbox", Ae.checked = D.free, Ae.dataset.k = "d-free", Ae.onchange = () => {
      D.free = Ae.checked, ge();
    }, fe.append(Ae, document.createTextNode(" Free")), !D.free) {
      const ae = X("price", 12, "1");
      ae.inputMode = "decimal", re.append(ae, ie("span", "mst-unit", "STX"));
    }
    if (re.append(fe), oe(4, "Price"), _.append(P("Price each", `Free, or 0.1 to 1,000 STX, ${D.tracks.some((ae) => L(ae)) ? "split by song between the wallets that hold them" : "paid straight to this player"}. You can change it later. A free release still has numbered copies on the shelves.`, re)), R && !D.free) {
      const ae = ie("div", "mst-f"), Se = ie("label", "mst-check"), Ie = ie("input");
      if (Ie.type = "checkbox", Ie.checked = D.withPlays, Ie.dataset.k = "d-withPlays", Ie.onchange = () => {
        D.withPlays = Ie.checked, ge();
      }, Se.append(Ie, document.createTextNode(" Include plays with each copy")), ae.append(Se), D.withPlays) {
        const ht = ie("div", "mst-inline"), tt = X("plays", 12, "0.1");
        tt.inputMode = "decimal", ht.append(tt, ie("span", "mst-unit", "STX of each price")), ae.append(ht, ie("small", "mst-hint", `Goes into the buyer's player for this album only (0.1 STX is ${Tf("100000")}); the rest of the price is yours. A buyer with no player gets one. When these plays run out, the album plays from their own credits.`));
      } else ae.append(ie("small", "mst-hint", "Off: the album only, played with the buyer's own plays."));
      _.append(ae);
    }
    oe(5, "About it");
    const le = ie("details", "mst-more");
    le.dataset.k = "d-more", le.append(
      ie("summary", "", "Notes (optional)"),
      P("Genre", "", X("genre", Ci.genre, "e.g. Chiptune")),
      P("About it", "", X("description", Ci.description, "A few words for the shop", !0)),
      P("Credits", "", X("credits", Ci.credits, "Who made it", !0))
    ), (D.genre || D.description || D.credits) && (le.open = !0), _.append(le);
    const ke = ie("details", "mst-more");
    ke.dataset.k = "d-words";
    const Pe = X("liner", Ci.liner, D.format === "vinyl" ? "Printed on the inner sleeve: the story of the record, thanks, whatever you want to say" : "Printed inside the booklet: the story of the record, thanks, whatever you want to say", !0);
    Pe.rows = 6, ke.append(
      ie("summary", "", "Words on the record (optional)"),
      P("Liner notes", `Up to ${Ci.liner.toLocaleString()} characters. Paragraphs are kept.`, Pe)
    );
    for (const ae of D.tracks) {
      const Se = ie("textarea", "mst-in");
      Se.maxLength = Ef, Se.rows = 2, Se.value = D.songNotes[ae] ?? "", Se.dataset.k = `d-sn-${ae}`, Se.placeholder = "Its story, or a line of its words", Se.oninput = () => {
        D.songNotes[ae] = Se.value;
      }, ke.append(P(`${D.tracks.indexOf(ae) + 1}. ${((Ee = r == null ? void 0 : r.find((Ie) => Ie.id === ae)) == null ? void 0 : Ee.title) ?? `#${ae}`}`, "", Se));
    }
    D.tracks.length || ke.append(ie("small", "mst-hint", "Choose songs above to add a note to each.")), ke.append(ie("small", "mst-hint", "Printed into the edition: fixed for good, like the rest of a pressing. A shop note you can change comes later, on the edition itself.")), (D.liner || Object.values(D.songNotes).some((ae) => ae.trim())) && (ke.open = !0), _.append(ke);
    const pe = ie("label", "mst-check"), Ce = ie("input");
    Ce.type = "checkbox", Ce.checked = D.human, Ce.dataset.k = "d-human", Ce.onchange = () => {
      D.human = Ce.checked;
    }, pe.append(Ce, document.createTextNode(" This music is human made")), _.append(P("Human made", `${$f[If]} Signed with the edition, shown in the shop, and fixed for good.`, pe));
    const ot = ie("label", "mst-check"), yt = ie("input");
    yt.type = "checkbox", yt.checked = D.inShop, yt.dataset.k = "d-shop", yt.onchange = () => {
      D.inShop = yt.checked;
    }, ot.append(yt, document.createTextNode(" List it in the Xtrata record shop")), oe(6, "In the shop"), _.append(ot, P("Start", "", ye("start", [["on-sale", "On sale now"], ["paused", "Paused"]])));
    const I = ie("div", "mst-acts"), Y = an("mst-go", "Review release", () => void Ze(), "check");
    return Y.disabled = !!ne, I.append(Y, an("mst-ghost", "Cancel", () => {
      var ae;
      (ae = t.audition) == null || ae.stop(), O = "closed", w = "", ge();
    })), _.append(I), _;
  }
  function xt() {
    const _ = t.audition && O === "form" ? (r ?? []).map((ke) => t.audition.state(ke.id)[0]).join("") : "", oe = JSON.stringify([W, n, !!r, i, c, g, _]);
    if (oe === Q && e.childElementCount) return;
    Q = oe;
    const Z = document.activeElement, k = Z && e.contains(Z) ? Z.dataset.k : void 0, C = Z instanceof HTMLInputElement || Z instanceof HTMLTextAreaElement ? [Z.selectionStart, Z.selectionEnd] : null, q = [...e.querySelectorAll("details[data-k]")].filter((ke) => ke.open).map((ke) => ke.dataset.k), re = [...e.querySelectorAll("details[data-k]")].filter((ke) => !ke.open).map((ke) => ke.dataset.k), fe = new Map([...e.querySelectorAll("[data-scroll]")].map((ke) => [ke.dataset.scroll, ke.scrollTop])), Ae = window.scrollY, le = [];
    if (ne && le.push(ie("p", "mst-work", ne)), w && le.push(ie("p", "mst-warn", w)), ee && !ne && le.push(ie("p", "mst-ok", ee)), O !== "closed")
      le.unshift(ie("h3", "mst-h", "Release music")), le.push(r != null && r.length ? Mt() : gt());
    else {
      le.unshift(ie("h3", "mst-h", "Your releases"));
      {
        const pe = an("mst-go mst-new", "♫ Release music", () => ft(), "new");
        t.signEdition || (pe.disabled = !0), le.push(pe);
      }
      const ke = (s ?? []).filter((pe) => pe.edition), Pe = (s ?? []).filter((pe) => !pe.edition);
      if (c && !s) le.push(ie("p", "mst-warn", "Your releases could not be read just now."));
      else if (ke.length) {
        const pe = ie("ol", "mst-eds");
        for (const Ce of ke) pe.append(A(Ce));
        le.push(pe);
      } else s && le.push(ie("p", "mst-mute", "None yet. Release a single, EP or album: numbered copies on CD or vinyl, free or with a price, in the Xtrata record shop."));
      if (Pe.length) {
        const pe = ie("ol", "mst-rels");
        for (const Ce of Pe) pe.append(de(Ce));
        le.push(ie("h3", "mst-h", "Earlier releases"), pe);
      }
      if (i && !r) {
        const pe = ie("p", "mst-warn", "Your masters could not be read just now. ");
        pe.append(an("mst-again", "Try again", M)), le.push(pe);
      } else if (r && !r.length)
        b.length && le.push(ie("p", "mst-warn", `Songs in ${b.map(x).join(", ")} could not be read just now.`)), le.push(ie("p", "mst-mute", "No songs under this player right now. Release music shows how to add the wallet that holds them."));
      else if (r) {
        b.length && le.push(ie("p", "mst-warn", `Songs in ${b.map(x).join(", ")} could not be read just now.`)), le.push(
          ie("h3", "mst-h", `Your masters · ${r.length.toLocaleString()}`),
          ie("p", "mst-lead", "The songs you hold the master of. Every play of them, by anyone on Xtrata, pays the wallet that holds it.")
        );
        for (const pe of Xe()) {
          const Ce = ie("details", "mst-grp");
          Ce.dataset.k = `mg-${pe.wallet}`;
          const ot = ie("summary", "mst-grph");
          ot.append(ie("b", "", at(pe.wallet)), ie("span", "", ` · ${xo(pe.songs.length, "song")}`));
          const yt = ie("ol", "mst-songs");
          for (const I of pe.songs) yt.append(he(I));
          Ce.append(ot, yt), le.push(Ce);
        }
      }
    }
    e.replaceChildren(...le);
    for (const ke of q) {
      const Pe = e.querySelector(`details[data-k="${ke}"]`);
      Pe && (Pe.open = !0);
    }
    for (const ke of re) {
      const Pe = e.querySelector(`details[data-k="${ke}"]`);
      Pe && (Pe.open = !1);
    }
    for (const [ke, Pe] of fe) {
      const pe = e.querySelector(`[data-scroll="${ke}"]`);
      pe && (pe.scrollTop = Pe);
    }
    if (Math.abs(window.scrollY - Ae) > 1 && window.scrollTo({ top: Ae }), k) {
      const ke = e.querySelector(`[data-k="${CSS.escape(k)}"]`);
      if (ke == null || ke.focus({ preventScroll: !0 }), C && (ke instanceof HTMLInputElement || ke instanceof HTMLTextAreaElement))
        try {
          ke.setSelectionRange(C[0], C[1]);
        } catch {
        }
    }
  }
  function gt() {
    const _ = ie("div", "mst-none");
    if (i && !r) {
      const oe = ie("p", "mst-warn", "Your songs could not be read just now. ");
      return oe.append(an("mst-again", "Try again", M)), _.append(oe), _;
    }
    return r ? (b.length && _.append(ie("p", "mst-warn", `Songs in ${b.map(x).join(", ")} could not be read just now.`)), _.append(
      ie("p", "mst-lead", "No songs under this player yet. A song is released from the wallet that holds it, in Xverse or Leather."),
      ie("p", "mst-mute", "Add that wallet under your player first. It stays yours and nothing moves: its songs then show here, ready to release.")
    ), t.addWallet && _.append(an("mst-go", "＋ Add the wallet with your songs", () => t.addWallet(), "add-wallet")), _) : (_.append(ie("p", "mst-work", "Looking for your songs…")), _);
  }
  function ft() {
    O = "form", ee = "", w = "", ue = null, n && (o === null || d) && N(n).then((_) => {
      o = _, d = !1;
    }, () => {
      d = !0;
    }).finally(ge), ge();
  }
  function rn(_) {
    var oe;
    _ === "new" ? O === "closed" && ft() : O !== "review" && ((oe = t.audition) == null || oe.stop(), O = "closed", ge());
  }
  function rt(_) {
    if (_ !== n && (n = _, r = null, s = null, o = null, i = c = d = !1, H = -1 / 0, O = "closed", D = Cf(), ue = null, E = null, ee = w = "", W++, e.replaceChildren()), !_) {
      Le(!1, !1);
      return;
    }
    !$ && !ne && (t.now() - H > zB || v(_).join(",") !== g) && Je(_), Le(!0, !!(r != null && r.length) || !!(s != null && s.length)), (r != null && r.length || s != null && s.length || O !== "closed") && xt();
  }
  return { render: rt, open: rn, releasing: () => O !== "closed" };
}
const YB = [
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
function qB(e) {
  for (const [t, n] of YB) if (n.test(e)) return t;
  return null;
}
const H2 = (e) => /iP(hone|ad|od)/.test(e) || /Macintosh/.test(e) && /Mobile\//.test(e), O2 = (e) => /Android/.test(e);
function KB(e, t) {
  const n = new URL(e);
  return n.protocol !== "https:" ? null : H2(t) ? "x-safari-" + n.href : O2(t) ? `intent://${n.host}${n.pathname}${n.search}${n.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(n.href)};end` : null;
}
const WB = (e) => H2(e) ? "Safari" : O2(e) ? "Chrome" : "your browser", Ba = "Xtrata Music player", JB = /* @__PURE__ */ new Set(["fund", "over", "ready", "link", "wrong-wallet"]);
function uw(e, t = (n) => n) {
  var o, i, c;
  if (e.mainConnected ?? !!e.main) return [];
  if (e.step === "off" || e.step === "elsewhere") return [];
  if (e.gate && (e.gate.enabled === !1 || e.gate.here === !1)) return [];
  if (e.step === "unsupported")
    return ((o = e.gate) == null ? void 0 : o.passkeyOnly) || e.linked || ((i = e.others) == null ? void 0 : i.length) ? [{ action: null, label: Ba, detail: "This browser can't use one. Open the page in Safari or Chrome.", disabled: !0 }] : [];
  const r = [], s = [...new Set([e.standIn, e.linked, ...e.others ?? []].filter((u) => !!u))];
  for (const u of s) {
    const d = e.standIn === u && JB.has(e.step);
    r.push({
      action: "linked",
      main: u,
      label: `${Ba} · ${t(u)}`,
      detail: d ? "Open on this device." : `Face ID or your fingerprint. Plays and likes count for ${t(u)}.`
    });
  }
  if ((c = e.gate) != null && c.passkeyOnly && e.solo)
    switch (e.step) {
      case "intro":
        r.push({ action: "create", label: Ba, detail: "Make one with Face ID or your fingerprint. Nothing to install." });
        break;
      case "locked":
        r.push({ action: "unlock", label: Ba, detail: "Open the one on this device with Face ID or your fingerprint." });
        break;
      case "loading":
        r.push({ action: "show", label: Ba, detail: "Face ID or your fingerprint. Nothing to install." });
        break;
      case "connect":
      case "not-invited":
        break;
      default:
        r.push({ action: "show", label: Ba, detail: "Open on this device." });
    }
  return r;
}
const Nf = "xtrata.radio.novice", U2 = "xtrata.radio.novice.previewed.v1", dw = 6 * 6e4;
function ZB(e, t) {
  let n = null;
  try {
    const r = new URLSearchParams(e).get("novice");
    if (r === "1" || r === "preview")
      t.set(Nf, r), n = r;
    else {
      if (r === "0")
        return t.set(Nf, null), { on: !1, preview: !1 };
      n = t.get(Nf);
    }
  } catch {
    n = null;
  }
  return { on: n === "1" || n === "preview", preview: n === "preview" };
}
const QB = /\b(?:STX|wallets?|address(?:es)?|seed(?: phrase)?|sign(?:s|ed|ing|ature|atures)?)\b/i, fw = (e) => QB.test(e ?? ""), e_ = {
  "Start listening · no wallet needed": "Start listening",
  "Claim your gift · no wallet needed": "Open your gift",
  "Already have a listening wallet": "Listened here before?",
  "Use a different listening wallet": "Use a different passkey"
}, t_ = {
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
}, n_ = (e, t) => t_[e] ?? t;
function r_(e, t) {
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
const o_ = "Make your player once, with Face ID or your fingerprint, and the music starts.", s_ = "Checking your player…", zh = () => ({ album: null, phase: "idle", track: null, since: 0, heard: 0 });
function D2(e) {
  try {
    const t = JSON.parse(e.get(U2) || "[]");
    return Array.isArray(t) ? t.filter((n) => typeof n == "string").slice(-50) : [];
  } catch {
    return [];
  }
}
function i_(e, t) {
  const n = D2(e).filter((r) => r !== t);
  n.push(t), e.set(U2, JSON.stringify(n.slice(-50)));
}
function Bf(e, t) {
  switch (t.kind) {
    case "offer":
      return e.album === t.album && e.phase !== "idle" ? e : { ...zh(), album: t.album, phase: t.already ? "done" : "open" };
    case "withdraw":
      return e.phase === "idle" ? e : zh();
    case "now":
      return e.phase === "open" && t.playing && t.track ? { ...e, phase: "playing", track: t.track, since: t.at } : e.phase === "playing" && t.track && t.track !== e.track ? { ...e, phase: "done" } : e.phase === "playing" && t.at - e.since > dw ? { ...e, phase: "done" } : e;
    case "listened":
      return e.phase !== "playing" ? e : e.heard >= 1 ? { ...e, phase: "done" } : { ...e, heard: e.heard + 1 };
    case "tick":
      return e.phase === "playing" && t.at - e.since > dw ? { ...e, phase: "done" } : e;
  }
}
const nu = (e) => e.phase === "open" || e.phase === "playing";
function a_(e = {}) {
  return [
    { id: "stx", label: "STX", blurb: "Send STX straight to your player.", unit: "microSTX", settles: "direct", on: !0 },
    { id: "card", label: "Card", blurb: "Pay by card or Apple Pay.", unit: "pence", settles: "converted", on: e.card === !0 },
    { id: "sbtc", label: "Bitcoin", blurb: "Pay with sBTC.", unit: "sats", settles: "converted", on: e.sbtc === !0 }
  ];
}
const c_ = [100, 250, 500, 1e3], l_ = (e, t = fo) => BigInt(e) * Gn(t);
function u_(e, t = fo, n = 0n) {
  const r = fs - e - n;
  return r > 0n ? Number(r / Gn(t)) : 0;
}
function d_(e, t = fo, n = 0n) {
  const r = e === void 0 ? 0 : u_(e, t, n);
  return c_.map((s) => ({ plays: s, stx: l_(s, t), fits: e !== void 0 && s <= r }));
}
const f_ = {
  microSTX: (e) => `${e / 1000000n}.${(e % 1000000n).toString().padStart(6, "0").replace(/0+$/, "").padEnd(2, "0")} STX`,
  sats: (e) => `${e.toLocaleString("en-GB")} sats`,
  pence: (e) => `£${e / 100n}.${(e % 100n).toString().padStart(2, "0")}`
}, h_ = (e) => f_[e.unit](e.amount), Ln = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, pu = (e, t, n) => `${e.toLocaleString()} ${e === 1 ? t : n}`;
function p_(e) {
  if (!e || e.plays < 1) return "";
  const t = [`paid for ${pu(e.plays, "play", "plays")}${e.artists > 0 ? ` to ${pu(e.artists, "artist", "artists")}` : ""}`];
  return e.likes > 0 && t.push(`saved ${pu(e.likes, "like", "likes")}`), `So far your player has ${t.join(" and ")}, all on the public record.`;
}
function g_(e) {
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
    var b;
    if (!t) return;
    const i = e.input();
    if (!i) {
      t.close();
      return;
    }
    const c = d_(i.balance, i.fee, i.incoming);
    s(c);
    const u = a_(i.switches);
    (b = u.find((v) => v.id === r)) != null && b.on || (r = "stx");
    const d = [], h = Ln("h2", "ppp-connect__title", "Add plays");
    h.id = "ppp-restock-title", d.push(h), d.push(Ln("p", "ppp-restock__left", i.playsLeft === null ? "Checking your player…" : i.playsLeft === 0 ? "Your player is out of plays." : `Your player has ${pu(i.playsLeft, "play", "plays")} left.`));
    const l = p_(i.done);
    if (l && d.push(Ln("p", "ppp-restock__done", l)), i.arriving)
      d.push(Ln("p", "ppp-restock__wait", "Plays are already on their way to your player. They start by themselves when they land, so there is nothing to add right now."));
    else if (i.balance === void 0)
      d.push(Ln("p", "ppp-restock__wait", "Your player’s balance is unavailable right now, so nothing can be worked out. Try again in a moment."));
    else if (!c.some((v) => v.fits))
      d.push(Ln("p", "ppp-restock__wait", "Your player is full: it holds as many plays as one player can. Come back when you have used some."));
    else {
      const v = Ln("div", "ppp-restock__packs");
      v.setAttribute("role", "group"), v.setAttribute("aria-label", "How many plays");
      for (const j of c) {
        const H = Ln("button", "ppp-restock__pack" + (j.plays === n ? " is-on" : ""));
        H.type = "button", H.disabled = !j.fits, H.setAttribute("aria-pressed", String(j.plays === n)), H.append(Ln("b", "", j.plays.toLocaleString()), Ln("span", "", "plays")), H.onclick = () => {
          n = j.plays, o();
        }, v.append(H);
      }
      d.push(v);
      const x = Ln("div", "ppp-restock__ways");
      x.setAttribute("role", "group"), x.setAttribute("aria-label", "How to pay");
      for (const j of u) {
        const H = Ln("button", "ppp-restock__way" + (j.id === r ? " is-on" : ""));
        H.type = "button", H.disabled = !j.on, H.setAttribute("aria-pressed", String(j.id === r)), H.append(Ln("b", "", j.label), Ln("span", "", j.on ? j.blurb : "Soon")), H.onclick = () => {
          r = j.id, o();
        }, x.append(H);
      }
      d.push(x);
      const L = c.find((j) => j.plays === n);
      if (L && r === "stx") {
        const j = Ln("div", "ppp-restock__pay"), H = h_({ unit: "microSTX", amount: L.stx }), $ = Ln("p", "ppp-restock__amount");
        $.append("Send ", Ln("b", "", H), " to your player:"), j.append($, Ln("p", "ppp-addr-full ppp-restock__addr", i.address));
        const V = Ln("div", "ppp-restock__row");
        V.append(e.copyButton("restock-address", "Copy address", () => i.address, "primary"), e.copyButton("restock-amount", "Copy amount", () => io(L.stx), "")), j.append(V), j.append(Ln("p", "ppp-restock__note", `From any Stacks wallet or an exchange, on the Stacks network. A different amount is fine: ${i.backedUp ? "your player is backed up, though larger amounts are safer in your main wallet" : "your player holds up to 1 STX"}. The plays appear here by themselves, usually within a few minutes, so you can close this.`)), d.push(j);
      }
    }
    d.push(Ln("p", "ppp-restock__why", "Every play pays whoever owns the song, directly. Nobody sits in between, and anyone can check it."));
    const g = Ln("button", "quiet ppp-connect__cancel", "Close");
    g.type = "button", g.onclick = () => t == null ? void 0 : t.close(), d.push(g), t.replaceChildren(...d);
  }
  return {
    isOpen: () => !!t,
    open() {
      if (t || !e.input()) return;
      t = Ln("dialog", "ppp-connect ppp-restock"), t.setAttribute("aria-labelledby", "ppp-restock-title");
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
const Eo = (e) => e.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(), y_ = (e) => !e || /^(?:Inscription )?#\d+$/.test(e.trim());
function m_(e, t) {
  const n = /* @__PURE__ */ new Set(), r = [];
  for (const s of Array.isArray(e) ? e : []) {
    const o = Number(s == null ? void 0 : s.id);
    if (!Number.isSafeInteger(o) || o < 0 || n.has(o)) continue;
    n.add(o);
    const i = t(o, { title: typeof s.title == "string" ? s.title : void 0, artist: typeof s.artist == "string" ? s.artist : void 0 });
    r.push({ id: o, title: y_(i.title) ? `#${o}` : i.title.trim(), artist: (i.artist || "").trim() });
  }
  return r.sort((s, o) => s.id - o.id);
}
function w_(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (!n.artist) continue;
    const r = Eo(n.artist), s = t.get(r);
    s ? s.songs++ : t.set(r, { name: n.artist, songs: 1 });
  }
  return [...t.values()].sort((n, r) => r.songs - n.songs || n.name.localeCompare(r.name));
}
function b_(e, t = Vh) {
  return e.slice().sort((n, r) => r.id - n.id).slice(0, Math.max(0, t));
}
const Vh = 10, hw = 50;
function S_(e, t, n = "", r = 60) {
  const s = Eo(t).split(/\s+/).filter(Boolean), o = Eo(n);
  if (!s.length && !o) return { songs: [], total: 0 };
  const i = [];
  for (const c of e) {
    const u = Eo(c.artist), d = Eo(c.title), h = String(c.id);
    if (o && u !== o) continue;
    let l = 0, g = !0;
    for (const b of s) {
      const v = b.replace(/^#/, "");
      if (d.includes(b)) l += d.startsWith(b) ? 0 : 1;
      else if (/^\d+$/.test(v) && h === v) l += 0;
      else if (u.includes(b)) l += 2;
      else if (/^\d+$/.test(v) && h.startsWith(v)) l += 3;
      else {
        g = !1;
        break;
      }
    }
    g && i.push({ s: c, rank: l });
  }
  return i.sort((c, u) => c.rank - u.rank || c.s.id - u.s.id), { songs: i.slice(0, r).map((c) => c.s), total: i.length };
}
const Zn = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, pw = 12, x_ = 14, gw = (e) => [...e.trim()].length <= x_;
function v_(e, t) {
  let n = null, r = "idle", s = "", o = "", i = !1;
  const c = Zn("input", "find-q");
  c.type = "search", c.placeholder = "Search songs, artists or #", c.setAttribute("aria-label", "Search all music"), c.autocomplete = "off";
  const u = Zn("div", "hint"), d = Zn("div", "find-artists" + (t.grid ? " find-artists--grid" : "")), h = Zn("ol", "likesList find-list");
  u.setAttribute("role", "status");
  const l = Zn("div", "likesTools");
  l.append(c);
  const g = Zn("section", "find-latest");
  g.id = "latest", g.setAttribute("aria-label", "Latest releases");
  const b = Zn("div", "find-latest-head"), v = Zn("ol", "likesList find-list find-latest-list"), x = Zn("button", "find-latest-more");
  x.type = "button", g.append(b, v, x);
  let L = Vh;
  x.onclick = () => {
    L = Math.min(hw, L + Vh), H();
  }, t.artistsMount ? (e.replaceChildren(l, u, g, h), t.artistsMount.replaceChildren(d)) : e.replaceChildren(l, u, g, d, h), g.hidden = !0, c.oninput = () => {
    s = c.value, H();
  };
  function j() {
    r === "loading" || r === "ready" || (r = "loading", H(), t.load().then(($) => {
      n = $, r = "ready", H();
    }, () => {
      r = "failed", H();
    }));
  }
  function H() {
    const $ = t.locked();
    if (c.disabled = $, $) {
      if (u.textContent = "An album is open and plays only its own songs. Go back to Your player to find other music.", t.leaveAlbum) {
        const E = Zn("button", "find-back", "Back to Your player");
        E.type = "button", E.onclick = () => t.leaveAlbum(), u.append(" ", E);
      }
      d.replaceChildren(), h.replaceChildren(), g.hidden = !0, v.replaceChildren();
      return;
    }
    if (r === "idle") {
      u.textContent = "", g.hidden = !0, v.replaceChildren();
      return;
    }
    if (r === "loading") {
      u.textContent = "Loading the catalogue…", g.hidden = !0, v.replaceChildren();
      return;
    }
    if (r === "failed" || !n) {
      u.textContent = "The catalogue is unavailable right now. ";
      const E = Zn("button", "", "Try again");
      E.type = "button", E.onclick = () => {
        r = "idle", j();
      }, u.append(E), d.replaceChildren(), h.replaceChildren(), g.hidden = !0, v.replaceChildren();
      return;
    }
    const V = w_(n), O = (E, R, U, W = "", Q = "") => {
      const ge = Zn("button", "find-chip" + (Q ? " " + Q : "") + (R ? " is-on" : ""), E);
      return ge.type = "button", ge.setAttribute("aria-pressed", String(R)), W && (ge.title = W), ge.onclick = U, ge;
    }, D = (E, R, U = "") => O(R, Eo(E.name) === Eo(o), () => {
      var W;
      o = Eo(E.name) === Eo(o) ? "" : E.name, H(), o && t.artistsMount && ((W = e.scrollIntoView) == null || W.call(e, { block: "start", behavior: "smooth" }));
    }, `Show ${E.name}’s ${E.songs === 1 ? "song" : `${E.songs} songs`}`, U);
    if (t.grid) {
      const E = V.filter((W) => gw(W.name)), R = V.filter((W) => !gw(W.name)), U = i ? R : R.filter((W) => Eo(W.name) === Eo(o));
      d.replaceChildren(
        ...E.map((W) => D(W, W.name)),
        ...R.length ? [O(i ? "Fewer artists" : `${R.length} more ${R.length === 1 ? "artist" : "artists"}`, !1, () => {
          i = !i, H();
        }, "", "find-more")] : [],
        ...U.map((W) => D(W, `${W.name} · ${W.songs}`, "find-chip--long"))
      );
    } else {
      const E = i ? V : V.slice(0, pw);
      d.replaceChildren(
        ...E.map((R) => D(R, `${R.name} · ${R.songs}`)),
        ...V.length > pw ? [O(i ? "Fewer artists" : `All ${V.length} artists`, !1, () => {
          i = !i, H();
        })] : []
      );
    }
    const ue = S_(n, s, o), ne = t.current(), ee = (E, R, U) => {
      var ge, Le;
      const W = Zn("li", "lrow" + (E.id === ne ? " now" : "")), Q = Zn("button", "lt", E.title);
      if (Q.type = "button", Q.title = U, Q.onclick = R, (ge = t.explicit) != null && ge.call(t, E.id)) {
        const Je = Zn("span", "exp", "E");
        Je.title = "Explicit lyrics: only plays when you choose it", Q.append(" ", Je);
      }
      if ((Le = t.liked) != null && Le.call(t, E.id)) {
        const Je = Zn("span", "find-liked", "♥");
        Je.title = "You like this song", Je.setAttribute("role", "img"), Je.setAttribute("aria-label", "Liked"), W.append(Q, Je);
      } else W.append(Q);
      return W.append(Zn("span", "find-by", `${E.artist ? E.artist + " · " : ""}#${E.id}`)), W;
    };
    h.replaceChildren(...ue.songs.map((E) => ee(E, () => t.play(E.id), `Play “${E.title}”${E.artist ? ` by ${E.artist}` : ""}`)));
    const w = !s.trim() && !o;
    if (g.hidden = !w || !n.length, g.hidden)
      b.replaceChildren(), v.replaceChildren();
    else {
      const E = (Q) => t.playLatest ? t.playLatest(Q) : Q != null ? t.play(Q) : void 0, R = b_(n, L), U = Zn("button", "find-latest-play", "▶ Play newest first");
      U.type = "button", U.title = "Start at the newest release and work back through older ones", U.onclick = () => {
        var Q;
        return E(t.playLatest || (Q = R[0]) == null ? void 0 : Q.id);
      }, b.replaceChildren(Zn("h4", "find-latest-title", "Latest releases"), U), v.replaceChildren(...R.map((Q) => ee(
        Q,
        () => E(Q.id),
        `Play “${Q.title}”${Q.artist ? ` by ${Q.artist}` : ""}${t.playLatest ? ", then older releases" : ""}`
      )));
      const W = Math.min(hw, n.length) > L;
      x.hidden = !W, x.textContent = "Show more";
    }
    u.textContent = !s.trim() && !o ? `${n.length.toLocaleString()} songs by ${V.length.toLocaleString()} artists. Search, or pick an artist.` : ue.total === 0 ? "Nothing matches. Try fewer words, or pick an artist." : ue.total > ue.songs.length ? `Showing ${ue.songs.length} of ${ue.total.toLocaleString()}. Type more to narrow it down.` : `${ue.total} ${ue.total === 1 ? "song" : "songs"}${o ? ` by ${o}` : ""}. Tap one to play it.`;
  }
  return { load: j, refresh: H };
}
function k_(e) {
  return /(CriOS|FxiOS|EdgiOS|OPiOS)\//.test(e) || /iP(hone|ad|od)/.test(e) ? !0 : /AppleWebKit\//.test(e) && /Safari\//.test(e) && !/(Chrome|Chromium|Edg|OPR|Firefox)\//.test(e);
}
const yw = (e, t, n) => uo.bytesToHex(ed(new TextEncoder().encode(`xtrata-music-hero:${e}:${t}:${n}`))).slice(0, 8), A_ = 317, E_ = (e) => typeof e == "number" && Number.isSafeInteger(e) && e >= 1 && e <= 999999999, $_ = 15 * 6e4, I_ = (e) => /iPhone|iPad|iPod/.test(e.userAgent) || /Macintosh/.test(e.userAgent) && e.maxTouchPoints > 1;
function _f(e, t) {
  return e.standalone ? null : t ? "prompt" : I_(e) ? "ios" : null;
}
const Da = {
  label: "Add to Home Screen",
  title: "Add it to your Home Screen",
  body: "Your phone only lets you do this from its own menu. It takes a few taps:",
  close: "Got it"
};
function L_(e) {
  var n;
  return /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(e) ? "other" : Number(((n = /Version\/(\d+)/.exec(e)) == null ? void 0 : n[1]) ?? 0) >= 26 ? "safari-dots" : "safari";
}
function C_(e) {
  return e === "safari-dots" ? { steps: ["Tap ••• at the bottom right of your screen", "Tap Share", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom-right" } : e === "safari" ? { steps: ["Tap the Share button at the bottom of your screen (a square with an arrow)", "Scroll down and tap “Add to Home Screen”", "Tap Add"], where: "bottom" } : { steps: ["Tap the Share button beside the address bar (a square with an arrow)", "Tap “Add to Home Screen”", "Tap Add"], where: "top-right" };
}
const zr = (e, t = "", n = "") => {
  const r = document.createElement(e);
  return t && (r.className = t), n && (r.textContent = n), r;
}, T_ = (e) => {
  const t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  t.setAttribute("viewBox", "0 0 26 26"), t.setAttribute("aria-hidden", "true");
  const n = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return n.setAttribute("d", e), t.append(n), t;
};
function N_(e, t, n = "safari") {
  const r = C_(n), s = zr("div", "a2hs-sheet a2hs-sheet--" + r.where);
  s.setAttribute("role", "dialog"), s.setAttribute("aria-modal", "true"), s.setAttribute("aria-label", Da.title);
  const o = zr("div", "a2hs-card"), i = zr("div", "a2hs-head"), c = zr("img", "a2hs-icon");
  c.src = e, c.alt = "";
  const u = zr("div");
  u.append(zr("h2", "", Da.title), zr("p", "", Da.body)), i.append(c, u);
  const d = zr("ol", "a2hs-steps");
  r.steps.forEach((g, b) => {
    const v = zr("li");
    v.append(zr("i", "", String(b + 1)), zr("span", "", g)), d.append(v);
  });
  const h = zr("div", "a2hs-arrow");
  h.setAttribute("aria-hidden", "true"), h.append(T_(r.where === "top-right" ? "M13 22V5M6 12l7-7 7 7" : "M13 4v17M6 14l7 7 7-7"));
  const l = zr("button", "a2hs-close", Da.close);
  return l.type = "button", l.onclick = t, o.append(i, d, l), s.append(o, h), s.onclick = (g) => {
    g.target === s && t();
  }, s;
}
function B_(e) {
  let t = null, n = null, r = !1;
  const s = () => {
    n == null || n.remove(), n = null, e.button.focus();
  }, o = () => {
    const i = r ? null : _f(e.env(), !!t);
    e.button.hidden = !i, e.button.dataset.kind = i ?? "";
  };
  return e.button.setAttribute("aria-label", Da.label), e.button.title = Da.label, e.button.onclick = () => {
    var c;
    const i = _f(e.env(), !!t);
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
    i === "ios" && !n && (n = N_(e.icon, s, L_(e.env().userAgent)), e.mount.append(n), (c = n.querySelector(".a2hs-close")) == null || c.focus());
  }, e.target.addEventListener("beforeinstallprompt", (i) => {
    i.preventDefault(), t = i, o();
  }), e.target.addEventListener("appinstalled", () => {
    r = !0, t = null, s(), o();
  }), o(), { sync: o, kind: () => r ? null : _f(e.env(), !!t) };
}
const mw = document.getElementById("ppp");
mw && __(mw);
function __(e) {
  var E0, $0;
  const t = document.documentElement.dataset.radioPaidOnly === "true", n = document.getElementById("paidRadioStatus"), r = vx(), s = (a) => e.querySelector(a), o = s(".ppp-frame"), i = /in the listening wallet|One more passkey check|backup words in the box/;
  let c = "";
  function u(a) {
    o.getClientRects().length || window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), requestAnimationFrame(() => {
      const f = o.getBoundingClientRect(), m = f.height > 0 && f.top >= 0 && f.bottom <= (window.innerHeight || document.documentElement.clientHeight);
      (a || !m) && o.scrollIntoView({ behavior: "smooth", block: "center" }), o.classList.remove("ppp-flash"), o.offsetWidth, o.classList.add("ppp-flash");
    });
  }
  let d = null;
  const h = async (a, f) => {
    const m = await fetch(a, { cache: "no-store", ...f, signal: AbortSignal.timeout(15e3) }), p = await m.json().catch(() => ({}));
    if (!m.ok) throw new Error((p == null ? void 0 : p.error) || `Request failed (${m.status}).`);
    return p;
  }, l = tT({
    now: Date.now,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    config: (a) => h("/radio/listening-wallet/config?main=" + encodeURIComponent(a || "")),
    links: async (a) => (await h("/radio/listening-wallet/link?main=" + encodeURIComponent(a))).links ?? [],
    mainOf: async (a) => {
      var m;
      const f = (await h("/radio/listening-wallet/link?listening=" + encodeURIComponent(a))).links;
      return ((m = f == null ? void 0 : f.find((p) => p.listening === a)) == null ? void 0 : m.main) ?? null;
    },
    saveLink: async (a) => {
      await h("/radio/listening-wallet/link", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(a) });
    },
    bridge: async (a) => {
      d = document.createElement("iframe"), d.title = "Xtrata listening wallet", d.setAttribute("allow", `publickey-credentials-get ${a}; publickey-credentials-create ${a}`), d.referrerPolicy = "no-referrer";
      const f = new Promise((we, Oe) => {
        d.addEventListener("load", () => we(), { once: !0 }), setTimeout(() => Oe(new Error("The listening wallet did not load.")), 15e3);
      });
      d.src = a + "/", o.replaceChildren(d), await f;
      const m = new hx({ walletOrigin: a, frame: d, timeoutMs: 30 * 6e4 }), p = /* @__PURE__ */ new Set([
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
      ]), K = (we, Oe) => p.has(we) ? m.request(we, Oe) : Promise.race([
        m.request(we, Oe),
        new Promise((Ue, pt) => setTimeout(() => pt(new Error("The listening wallet is not answering.")), 1e4))
      ]);
      return await K("listening.status"), { request: K };
    },
    chain: {
      verify: OC,
      balance: DC,
      account: UC,
      owner: FC,
      broadcast: jC,
      transaction: RC,
      confirmedNonce: async (a) => {
        const f = await di(`/v2/accounts/${a}?proof=0`);
        if (!Number.isSafeInteger(f == null ? void 0 : f.nonce) || f.nonce < 0) throw new Error("Malformed account data.");
        return BigInt(f.nonce);
      }
    },
    signWithMain: (a, f) => Dl({ ...f, network: "mainnet", stxAddress: a }),
    deposit: (a, f, m) => new Promise((p, K) => rm({
      recipient: f,
      amount: m.toString(),
      memo: "Xtrata listening wallet",
      stxAddress: a,
      network: new ru(),
      appDetails: { name: "Xtrata Radio · pay-per-play", icon: "/favicon.svg" },
      onFinish: (we) => p(we.txId || ""),
      onCancel: () => K(new Error("Deposit cancelled. Nothing was sent.")),
      onError: K
    })),
    validate: zC,
    tabLock: (a) => new Promise((f) => {
      const m = navigator.locks;
      if (!(m != null && m.request)) {
        f(!0);
        return;
      }
      m.request("xtrata-ppp:" + a, { ifAvailable: !0 }, async (p) => {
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
    changed: () => Lt(l.snapshot()),
    // A gifted wallet returns to whoever paid for the gift (the gift record), else to its first funder.
    funder: (a) => {
      var f, m;
      return H.funder(a, () => GC(a, di), !!((m = (f = l.snapshot().gate) == null ? void 0 : f.gifts) != null && m.enabled));
    },
    // Was this wallet gifted, and with which album? A failed request throws: it is never read as "not a gift".
    // Backup proofs (claude/radio-backup-proof.md): kept by the server so another device's wallet box can take one back.
    backups: {
      get: async (a) => {
        var f;
        return sT((f = await h("/radio/listening-wallet/backup?player=" + encodeURIComponent(a))) == null ? void 0 : f.backup);
      },
      save: async (a) => {
        await h("/radio/listening-wallet/backup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(a) });
      }
    },
    giftInfo: async (a) => {
      const f = await h("/radio/gift/for?wallet=" + encodeURIComponent(a)), m = f == null ? void 0 : f.gift;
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
      const m = await h("/radio/awards/note", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ address: a, name: f }) });
      if (typeof (m == null ? void 0 : m.record) != "string" || typeof (m == null ? void 0 : m.signature) != "string" || !Number.isSafeInteger(m == null ? void 0 : m.cls) || !Number.isSafeInteger(m == null ? void 0 : m.number) || !Number.isSafeInteger(m == null ? void 0 : m.plays)) throw new Error("Unreadable award note.");
      return { cls: m.cls, number: m.number, plays: m.plays, record: m.record, signature: m.signature, name: typeof m.name == "string" ? m.name : null };
    },
    history: (a, f) => KC(a, (m) => di(m), f),
    likesChanged: () => {
      var a, f;
      (f = (a = window.XtrataRadio) == null ? void 0 : a.refreshLikes) == null || f.call(a);
    },
    likeState: async (a, f) => {
      const m = await h("/radio/chain-likes?" + new URLSearchParams({ wallet: a, ids: String(f) })), p = Array.isArray(m == null ? void 0 : m.rows) ? m.rows.find((K) => (K == null ? void 0 : K.id) === f) : null;
      if (!p || typeof p.liked != "boolean") throw new Error("Like state unavailable.");
      return { liked: p.liked, by: Array.isArray(p.by) ? p.by.filter((K) => typeof K == "string") : p.liked ? [a] : [] };
    },
    likeSent: (a, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-sent", { detail: { song: a, liked: f } })),
    nameOf: (a) => Po(a) ?? void 0,
    likeConfirmed: (a, f) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-confirmed", { detail: { song: a, liked: f } })),
    likeFailed: (a) => window.dispatchEvent(new CustomEvent("xtrata:radio-like-failed", { detail: { song: a } }))
  }), g = (a, f, m, p, K, we) => new Promise((Oe, Ue) => rm({
    recipient: p,
    amount: K.toString(),
    memo: we,
    stxAddress: m,
    network: new ru(),
    appDetails: { name: a, icon: "/favicon.svg" },
    onFinish: (pt) => Oe(pt.txId || ""),
    onCancel: () => Ue(new Error(f)),
    onError: Ue
  })), b = (a, f) => new Promise((m, p) => {
    var Ue, pt;
    const K = ((Ue = f.shares) == null ? void 0 : Ue.contract) ?? ((pt = f.split) == null ? void 0 : pt.contract);
    if (!K) {
      p(new Error("That order is paid in one go to the artist."));
      return;
    }
    const [we, Oe] = K.split(".");
    rC({
      contractAddress: we,
      contractName: Oe,
      functionName: "send-many",
      // Paid per song: every holder's part, then the plays; plays included: the artist, then the plays.
      functionArgs: f.shares ? IC(f.shares, f.memo) : LC({ ...f.split, memo: f.memo }),
      postConditionMode: yi.Deny,
      postConditions: [$L(a, tc.Equal, BigInt(f.amount))],
      network: new ru(),
      stxAddress: a,
      appDetails: { name: "Xtrata Music · album", icon: "/favicon.svg" },
      onFinish: (tn) => m(tn.txId || ""),
      onCancel: () => p(new Error("Payment cancelled. Nothing was sent.")),
      onError: p
    });
  }), v = (a) => H.incomingStarter() && a.canAnother && a.hadGift === !1 && !a.main && a.listening && !a.createdHere && !a.brandNew && ["locked", "ready", "fund", "over", "link"].includes(a.step) && !a.busy ? () => void l.create({ quick: !0, another: !0 }) : null, x = (a) => v(a) && a.canForget ? () => {
    L.start(a), Lt(l.snapshot());
  } : null, L = gB({
    json: h,
    unlock: () => void l.unlock(),
    returnAll: () => void l.returnFunds("all"),
    forget: () => l.forget(),
    backup: () => void l.backup(),
    keepBoth: (a) => v(a),
    who: (a) => kt(a),
    changed: () => Lt(l.snapshot()),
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
  }), j = () => ({ quick: !!H.incomingStarter(), ...L.claiming() ? { another: !0 } : {} }), H = _N({
    json: h,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    pay: (a, f, m, p) => g("Xtrata Radio · gift", "Gift cancelled. Nothing was sent.", a, f, m, p),
    sign: (a, f) => Dl({ ...f, network: "mainnet", stxAddress: a }),
    giftSent: (a, f) => l.giftSent(a, f),
    claiming: (a) => l.giftClaiming(a),
    batchDays: () => {
      var a, f;
      return (f = (a = l.snapshot().gate) == null ? void 0 : a.gifts) == null ? void 0 : f.batchDays;
    },
    claimNew: (a) => v(a),
    replaceOld: (a) => x(a),
    album: { bind: (a) => l.bindAlbum(a), arrived: async (a, f, m, p) => {
      ee.invalidate(), await l.albumArriving(a, f, m, p);
    } },
    who: (a) => kt(a),
    changed: () => Lt(l.snapshot()),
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
  }), $ = (a) => {
    Promise.resolve(l.openAlbum(a)).then(() => {
      if (!al()) return;
      const f = l.snapshot();
      window.dispatchEvent(new CustomEvent(f.slot === a && !f.error ? "xtrata:radio-listen" : "xtrata:radio-panel"));
    });
  };
  let V;
  const O = (a) => {
    a !== V && (V = a, window.dispatchEvent(new CustomEvent("xtrata:radio-albums", { detail: { has: a } })));
  }, D = cB({
    changed: () => Lt(l.snapshot()),
    quiet: () => {
      var f;
      const a = window.XtrataRadio;
      try {
        (f = a == null ? void 0 : a.getState) != null && f.call(a).playing && a.playPause();
      } catch {
      }
    }
  }), ue = document.getElementById("mastersBox"), ne = ue ? GB(ue, {
    json: h,
    now: Date.now,
    changed: () => Lt(l.snapshot()),
    signEdition: (a, f, m) => l.signEdition(a, f, m),
    signStatement: (a, f, m) => l.signEditionStatement(a, f, m),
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
      a && (a.open = !0), window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), Lt(l.snapshot()), requestAnimationFrame(() => a == null ? void 0 : a.scrollIntoView({ block: "start", behavior: "smooth" }));
    },
    play: (a) => {
      var f, m;
      (m = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || m.call(f, a), window.dispatchEvent(new CustomEvent("xtrata:radio-listen"));
    }
  }) : null;
  window.addEventListener("xtrata:radio-release", (a) => {
    var f;
    return ne == null ? void 0 : ne.open(((f = a.detail) == null ? void 0 : f.mode) === "list" ? "list" : "new");
  });
  {
    const a = document.getElementById("youRel"), f = e.querySelector(".ppp-paid");
    a && f && f.before(a);
  }
  const ee = zN({
    json: h,
    open: $,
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
    changed: () => Lt(l.snapshot()),
    archived: (a) => Le.isArchived(a)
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
  }, E = ZB(location.search, w);
  E.on && (document.documentElement.dataset.novice = E.preview ? "preview" : "1");
  const R = (a) => E.on && a.solo, U = E.on || (() => {
    try {
      return /[?&]albumpage=1\b/.test(location.search) || localStorage.getItem("xtrata.radio.albumpage") === "1";
    } catch {
      return !1;
    }
  })(), W = U ? document.getElementById("album") : null, Q = {
    radio: () => window.XtrataRadio ?? null,
    topUp: (a) => void l.topUpAlbum(a),
    openPlayer: () => void l.openAlbum(0)
  }, ge = W ? Gm(W, Q) : null, Le = pB({
    json: h,
    main: () => {
      const a = r.load();
      return a.isConnected && a.network === "mainnet" ? a.address : void 0;
    },
    sign: (a, f) => Dl({ ...f, network: "mainnet", stxAddress: a }),
    signShelf: (a, f) => l.signShelf(a, f),
    pay: (a, f, m, p) => g("Xtrata Music · album", "Payment cancelled. Nothing was sent.", a, f, m, p),
    paySplit: b,
    // Paying with the player's own STX (claude/radio-pay-from-player.md): the wallet box shows and signs it.
    // The wallet box lives under You: from the Shop, go there while it asks, then back to the same edition.
    playerPay: {
      can: () => l.canPayFromPlayer(),
      balance: () => l.ownBalance(),
      fee: (a) => l.purchaseFee(a),
      pay: async (a, f) => {
        const m = document.documentElement.getAttribute("data-tab") === "shop";
        m && window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
        try {
          return await l.payFromPlayer(a, f);
        } finally {
          m && window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open"));
        }
      }
    },
    album: { next: async (a) => {
      var f;
      return Number((f = await h("/radio/gift/slots?root=" + encodeURIComponent(a))) == null ? void 0 : f.next);
    }, bind: (a) => l.bindAlbum(a) },
    albumArrived: () => {
      ee.invalidate(), Lt(l.snapshot());
    },
    copies: (a, f) => {
      var m;
      return H.copies(a, f, ((m = l.snapshot().gate) == null ? void 0 : m.radioUrl) ?? null);
    },
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(a.step) };
    },
    open: (a) => J(a, !0),
    who: (a) => kt(a),
    art: { song: (a, f) => f && Ao(String(a)) || Xl(String(a)), cover: (a) => _a(a) },
    audition: D,
    changed: () => Lt(l.snapshot()),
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
  }), Je = mB({
    json: h,
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root;
      return { address: f, unlocked: !!f && ["ready", "fund", "over", "link"].includes(a.step) };
    },
    record: () => {
      const a = l.snapshot().award;
      return (a == null ? void 0 : a.state) === "claimed" && a.holds === !0 && !a.sendTx && Number.isSafeInteger(a.inscription) ? a.inscription : null;
    },
    copies: () => Le.all().filter((a) => Number.isSafeInteger(a.copy) && !!a.edition).map((a) => {
      var f, m;
      return { id: a.id, title: a.title, copy: a.copy, plays: !!((m = (f = a.edition) == null ? void 0 : f.terms) != null && m.plays) && a.edition.terms.plays !== "0" };
    }),
    sendInscription: (a, f) => l.sendInscription(a, f),
    sent: () => l.sentInscriptions(),
    signGive: (a, f, m) => l.signGive(a, f, m),
    gave: (a, f) => Le.gave(a, f),
    returnTo: () => {
      const a = l.snapshot();
      return a.returnToKind === "chosen" ? a.returnTo : void 0;
    },
    linked: () => l.snapshot().linked,
    setReturnTo: (a) => l.setReturnAddress(a),
    busy: () => !!l.snapshot().busy,
    changed: () => Lt(l.snapshot()),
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
  }), N = kB({
    json: h,
    player: () => {
      const a = l.snapshot(), f = a.slot === 0 ? a.listening : a.root, m = !!f && ["ready", "fund", "over", "link"].includes(a.step);
      return { root: f, unlocked: m, canSign: m && l.canListener() };
    },
    hasStacksWallet: () => mm(),
    signWallet: (a, f) => Dl({ ...f, network: "mainnet", stxAddress: a }),
    signListener: (a, f, m, p) => l.signListener(a, f, m, p),
    readOwn: () => l.listenerRead(),
    resolveName: async (a) => {
      var f;
      return ((f = await gN({ name: a, network: "mainnet" })) == null ? void 0 : f.address) ?? null;
    },
    showBox: () => u(!0),
    nameOf: (a) => Po(a) ?? void 0,
    who: (a) => kt(a),
    busy: () => !!l.snapshot().busy,
    changed: () => Lt(l.snapshot()),
    now: () => Date.now()
  }), M = W ? hB(W) : null, ce = "xtrata.radio.award.later.v1";
  let _e = "ready", Be = !1, Ze = (() => {
    try {
      return Date.now() - Number(localStorage.getItem(ce) || 0) < 24 * 36e5;
    } catch {
      return !1;
    }
  })(), Yt = !1;
  const et = "xtrata.radio.tier.v1";
  let ve = (() => {
    const a = w.get(et);
    return Vl(a) ? Fi(a) : null;
  })();
  const Ne = (() => {
    try {
      return new URLSearchParams(location.search).get("mystery") === "1" && sessionStorage.setItem("xtrata.radio.mystery", "1"), sessionStorage.getItem("xtrata.radio.mystery") === "1";
    } catch {
      return !1;
    }
  })();
  function he(a) {
    var K;
    if (a.listening && a.slot === 0 && ["fund", "ready", "over"].includes(a.step) && !(a.gift && a.gift.drop === void 0)) {
      let we = null;
      try {
        we = a.gift && !a.gift.player && a.gift.drop === "players" ? $N(BigInt(a.gift.amount)) : null;
      } catch {
        we = null;
      }
      ((K = a.award) == null ? void 0 : K.state) === "claimed" && a.award.holds === !1 && (we = null), ((we == null ? void 0 : we.id) ?? null) !== ((ve == null ? void 0 : ve.id) ?? null) && (ve = we, w.set(et, we ? we.id : null));
    }
    const f = document.documentElement;
    ve ? f.dataset.tier = ve.id : delete f.dataset.tier;
    const m = document.querySelector("#ppp .ppp-head h3");
    if (!m) return;
    let p = m.querySelector(".ppp-tier");
    if (!ve) {
      p == null || p.remove();
      return;
    }
    p || (p = F("span", "", "ppp-tier"), m.append(p)), p.dataset.tier = ve.id, p.textContent = `${ve.mark} ${ve.name.toUpperCase()} PLAYER`, p.title = `A ${ve.name} player from the Xtrata Music giveaway`;
  }
  const de = (() => {
    var a;
    try {
      return !!((a = window.matchMedia) != null && a.call(window, "(display-mode: standalone)").matches) || navigator.standalone === !0;
    } catch {
      return !1;
    }
  })(), A = document.getElementById("a2hs");
  A && B_({
    button: A,
    icon: "/radio/icons/app-192.png",
    mount: document.body,
    target: window,
    env: () => ({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints || 0, standalone: de })
  });
  let P = E.on ? A_ : null, X = !1, ye = 0, be = "";
  E.on && h("/radio/giveaway/players/intro").then((a) => {
    const f = a && a.song === null ? null : E_(a == null ? void 0 : a.song) ? a.song : P;
    f !== P && !X && (P = f, Lt(l.snapshot()));
  }).catch(() => {
  });
  const Xe = (() => {
    try {
      const a = Number(new URLSearchParams(location.search).get("n"));
      Number.isSafeInteger(a) && a >= 1 && a <= 1e5 && sessionStorage.setItem("xtrata.radio.spot", String(a));
      const f = Number(sessionStorage.getItem("xtrata.radio.spot"));
      return Number.isSafeInteger(f) && f >= 1 ? f : null;
    } catch {
      return null;
    }
  })(), at = (a) => {
    var p, K, we;
    if (!X || P === null) return !1;
    if (Date.now() - ye > $_ || a.step === "ready")
      return a.step !== "ready" && (X = !1), !1;
    const f = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), m = Number((we = f == null ? void 0 : f.nowPlaying) == null ? void 0 : we.tokenId);
    return Date.now() - ye < 2e4 && !Number.isSafeInteger(m) ? !0 : m !== P ? (X = !1, !1) : !0;
  };
  function Ye() {
    const a = window.XtrataRadio;
    if (!(P === null || !(a != null && a.playToken))) {
      X = !0, ye = Date.now(), l.holdFirstPlay(), Lt(l.snapshot());
      try {
        a.playToken(P);
      } catch {
        X = !1;
      }
    }
  }
  const $e = () => {
    var p, K;
    if (!X || P === null) return null;
    const a = (K = (p = window.XtrataRadio) == null ? void 0 : p.getState) == null ? void 0 : K.call(p), f = a != null && a.nowPlaying && Number(a.nowPlaying.tokenId) === P ? a.nowPlaying : null, m = Ed.get(P);
    return { title: (f == null ? void 0 : f.title) || (m == null ? void 0 : m.title) || "", artist: (f == null ? void 0 : f.artist) || (m == null ? void 0 : m.artist) || "", art: `/radio/artwork?id=${P}`, playing: !!(a != null && a.playing) };
  }, qe = E.on && W ? ZN(W) : null, Fe = Date.now();
  let It = !1, Mt = null, xt = (() => {
    try {
      return sessionStorage.getItem("xtrata.radio.novice.full") === "1";
    } catch {
      return !1;
    }
  })();
  const gt = () => {
    xt = !0;
    try {
      sessionStorage.setItem("xtrata.radio.novice.full", "1");
    } catch {
    }
    Lt(l.snapshot());
  }, ft = (a, f) => {
    var we;
    if (!qe || f || xt) return null;
    if (!a.gate || a.step === "loading" || (It = !0), !It) return Date.now() - Fe < 1e4 ? "checking" : null;
    if (!R(a) || L.active() && a.step !== "intro") return null;
    if (a.step === "intro" || a.step === "unsupported") return H.incomingStarter() ? "gift" : "new";
    if (a.step === "locked") return "back";
    const p = a.slot === 0 && !((we = a.gift) != null && we.player), K = p && !a.entries.some((Oe) => Oe.kind === "play");
    return a.step === "fund" && K ? a.depositPending ? "arriving" : "empty" : a.step === "ready" && p && (Mt === "landed" || Mt === "arriving" && (K || X)) ? "landed" : a.step === "loading" && Mt !== "checking" ? Mt : null;
  };
  let rn = !1;
  const rt = (() => {
    try {
      return k_(navigator.userAgent);
    } catch {
      return !1;
    }
  })();
  function _(a, f, m = [], p) {
    if (!qe) return;
    const K = p !== void 0 ? p : ft(a, f);
    if (Mt = K, delete document.documentElement.dataset.noviceBoot, !K) {
      qe.render(null, f);
      return;
    }
    const we = [...m];
    K === "arriving" && a.arrival && we.push(vd(a.arrival)), a.step === "unsupported" ? we.push(F("p", "This browser cannot make a player. Open this page in Safari or Chrome.", "ppp-warn")) : a.error && we.push(F("p", a.error, "ppp-warn"));
    const Oe = K === "gift" ? H.incomingStarter() : null;
    Oe && (P === null || rt) && !rn && a.step === "intro" && !a.busy && !a.armed && !a.error && !ts && (rn = !0, l.create({ quick: !0, ...L.claiming() ? { another: !0 } : {} })), qe.render({
      mode: K,
      status: we,
      asking: !!a.busy || a.armed,
      busy: !!a.busy,
      canStart: (a.step === "intro" || a.step === "locked") && !ts,
      plays: Oe ? Oe.plays : K === "landed" ? a.playsLeft : null,
      from: (Oe == null ? void 0 : Oe.from) ?? null,
      tier: ve,
      mystery: Ne,
      spot: Xe,
      installed: de,
      intro: Oe && P !== null && !rt && a.step === "intro" ? { ready: !0 } : null,
      now: $e(),
      albums: K === "landed" ? Ce.map((Ue) => ({ title: Ue.title, by: Ue.subtitle, cover: _a(Ue.cover), run: () => {
        gt(), J(Ue, !0);
      } })) : [],
      claimNew: K === "back" ? v(a) : null,
      replaceOld: K === "back" ? x(a) : null,
      start: () => {
        Oe && P !== null && !rt && Ye(), l.create(j());
      },
      unlock: () => void l.unlock(),
      returning: () => void l.unlock(!0),
      restock: () => k(),
      full: () => {
        var tn, Tt, At;
        const Ue = window.XtrataRadio, pt = K === "landed" && !((Tt = (tn = Ue == null ? void 0 : Ue.getState) == null ? void 0 : tn.call(Ue)) != null && Tt.playing);
        X = !1, gt(), pt && ((At = Ue == null ? void 0 : Ue.playPause) == null || At.call(Ue));
      }
    });
  }
  qe && setTimeout(() => {
    It || Lt(l.snapshot());
  }, 10100), Kc(() => {
    (qe != null && qe.showing() || document.documentElement.dataset.asking || Le.wantsArt()) && Lt(l.snapshot());
  });
  const Z = g_({
    input: () => {
      var K, we, Oe, Ue;
      const a = l.snapshot();
      if (!["fund", "ready", "over"].includes(a.step)) return null;
      const f = a.slot === 0 ? { address: a.listening, balance: a.balance } : { address: a.root, balance: (K = a.likeFunds) == null ? void 0 : K.balance };
      if (!f.address) return null;
      const m = a.slot === 0 ? a.entries : [], p = m.filter((pt) => pt.kind === "play" && pt.status === "confirmed");
      return {
        playsLeft: f.balance === void 0 ? null : eo(f.balance),
        balance: f.balance,
        incoming: 0n,
        fee: BigInt(((we = a.gate) == null ? void 0 : we.limits.playFee) ?? "300"),
        address: f.address,
        switches: ((Oe = a.gate) == null ? void 0 : Oe.restock) ?? {},
        backedUp: a.backedUp,
        done: p.length ? { plays: p.length, artists: new Set(p.map((pt) => pt.recipient)).size, likes: m.filter((pt) => pt.kind === "like" && pt.status === "confirmed" && pt.liked).length } : null,
        arriving: a.slot === 0 ? a.depositPending : !!((Ue = a.likeFunds) != null && Ue.pending)
      };
    },
    copyButton: (a, f, m, p) => qr(a, f, m, p, () => {
      Lt(l.snapshot());
    })
  }), k = () => {
    if (!l.snapshot().unproven) {
      Z.open();
      return;
    }
    l.prove().then((a) => {
      a && Z.open();
    });
  }, C = document.getElementById("albumList"), q = C ? Gm(C, Q, { list: !0 }) : null, re = "xtrata.radio.album.last.v1", fe = () => {
    try {
      const a = JSON.parse(localStorage.getItem(re) || "null");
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
        localStorage.setItem(re, f);
      } catch {
      }
    }
  };
  let ke = null;
  window.XtrataRadioLikeHandler = (a) => {
    var m;
    if (!a || !Number.isSafeInteger(a.song) || a.song < 0) return !1;
    (m = l.snapshot().likeFunds) != null && m.album && (Rt = !0), po();
    const f = pr(a.song, { title: a.title, artist: a.artist });
    return l.heart({ song: a.song, title: f.title || void 0, artist: f.artist || void 0, likedBy: Array.isArray(a.likedBy) ? a.likedBy : void 0 });
  };
  let Pe;
  window.XtrataRadioListeningIdentity = () => {
    const a = l.snapshot();
    return a.solo && a.step !== "off" && a.step !== "elsewhere" ? a.listening : void 0;
  };
  const pe = (a) => {
    var m, p;
    const f = window.XtrataRadioListeningIdentity();
    f !== Pe && (Pe = f, (p = (m = window.XtrataRadio) == null ? void 0 : m.refreshLikes) == null || p.call(m));
  };
  let Ce = [], ot = 0, yt = !1, I = null;
  const Y = (a) => {
    var f, m;
    yt || !((m = (f = a.gate) == null ? void 0 : f.gifts) != null && m.enabled) || Date.now() - ot < 6e4 || (ot = Date.now(), h("/radio/gift/featured").then((p) => {
      Ce = (Array.isArray(p == null ? void 0 : p.players) ? p.players : []).filter((K) => K && typeof K.id == "string" && typeof K.title == "string" && Array.isArray(K.tracks) && K.tracks.length > 0).slice(0, 6), yt = !0, Ce.length && Lt(l.snapshot());
    }).catch(() => {
    }));
  }, se = (a) => {
    var f;
    return I && a.slot === 0 && !((f = a.gift) != null && f.player) && ["ready", "fund", "loading"].includes(a.step) ? I : null;
  }, J = (a, f = !1) => {
    var p, K;
    I = a, Lt(l.snapshot());
    const m = a && f ? Ur(a)[0] : null;
    m && ((K = (p = window.XtrataRadio) == null ? void 0 : p.playToken) == null || K.call(p, m.id));
  }, te = /* @__PURE__ */ new Map(), Ee = () => {
    var pt, tn, Tt, At, Nt, nt, Wt, St, _n;
    const a = l.snapshot(), f = [], m = /* @__PURE__ */ new Set(), p = (it) => Ur(it).map((Jt) => ({ id: Jt.id, title: Jt.title })), K = (it) => {
      var Kn, ss;
      const Jt = (Kn = it == null ? void 0 : it.edition) == null ? void 0 : Kn.content, Mn = typeof ((ss = Jt == null ? void 0 : Jt.notes) == null ? void 0 : ss.liner) == "string" && Jt.notes.liner ? Jt.notes.liner : "", no = Array.isArray(Jt == null ? void 0 : Jt.songNotes) ? Jt.songNotes.filter((tr) => Number.isSafeInteger(tr == null ? void 0 : tr.id) && typeof (tr == null ? void 0 : tr.note) == "string") : [];
      return { ...Mn ? { liner: Mn } : {}, ...no.length ? { songNotes: Object.fromEntries(no.map((tr) => [tr.id, tr.note])) } : {} };
    };
    te.clear();
    const we = a.slot === 0 && !((pt = a.gift) != null && pt.player);
    for (const it of Ce)
      m.add(it.id), te.set(it.id, it), f.push({ key: "f:" + it.id, id: it.id, title: it.title, by: it.subtitle, format: "cd", songs: p(it), removable: !1, archived: Le.isArchived(it.id), playing: we && (I == null ? void 0 : I.id) === it.id });
    const Oe = new Set(ee.all().map((it) => {
      var Jt;
      return (Jt = it.player) == null ? void 0 : Jt.id;
    }).filter(Boolean)), Ue = new Map(Le.all().map((it) => [it.id, it]));
    for (const it of Le.all()) {
      if (m.has(it.id) || Oe.has(it.id)) continue;
      m.add(it.id), te.set(it.id, it);
      const Jt = (Tt = (tn = it.edition) == null ? void 0 : tn.content) == null ? void 0 : Tt.size;
      f.push({
        key: "r:" + it.id,
        id: it.id,
        title: it.title,
        by: it.subtitle || kt(it.artist),
        format: ((Nt = (At = it.edition) == null ? void 0 : At.content) == null ? void 0 : Nt.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(it),
        ...K(it),
        ...it.copy ? { copy: Jt ? `No. ${it.copy} of ${Jt.toLocaleString()}` : `No. ${it.copy}` } : {},
        removable: !0,
        archived: Le.isArchived(it.id),
        playing: we && (I == null ? void 0 : I.id) === it.id
      });
    }
    for (const it of ee.all()) {
      const Jt = it.player;
      if (!Jt) continue;
      te.set("s:" + it.slot, Jt);
      const Mn = Ue.get(Jt.id), no = (Wt = (nt = Mn == null ? void 0 : Mn.edition) == null ? void 0 : nt.content) == null ? void 0 : Wt.size;
      f.push({
        key: "s:" + it.slot,
        id: Jt.id,
        title: Jt.title,
        by: Jt.subtitle,
        format: ((_n = (St = Mn == null ? void 0 : Mn.edition) == null ? void 0 : St.content) == null ? void 0 : _n.format) === "vinyl" ? "vinyl" : "cd",
        songs: p(Jt),
        ...K(Mn),
        ...Mn != null && Mn.copy ? { copy: no ? `No. ${Mn.copy} of ${no.toLocaleString()}` : `No. ${Mn.copy}` } : {},
        removable: !1,
        archived: Le.isArchived(Jt.id),
        playing: a.slot === it.slot
      });
    }
    return f;
  }, ae = () => window.dispatchEvent(new CustomEvent("xtrata:radio-listen")), Se = (a) => {
    var f, m;
    a && ((m = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || m.call(f, a));
  }, Ie = P2({
    albums: Ee,
    songArt: (a) => Ao(String(a)) || Xl(String(a)) || "",
    now: () => {
      var m, p, K;
      const a = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), f = Number((K = a == null ? void 0 : a.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(a != null && a.playing) };
    },
    art: (a) => {
      var p;
      const f = te.get(a.key.startsWith("s:") ? a.key : a.id), m = f ? (p = Ur(f)[0]) == null ? void 0 : p.id : void 0;
      return (f == null ? void 0 : f.cover) != null && _a(f.cover) || ((f == null ? void 0 : f.cover) != null ? Ao(String(f.cover)) : "") || (m ? Ao(String(m)) : "");
    },
    play: (a, f) => {
      const m = l.snapshot();
      if (a.key.startsWith("s:")) {
        const we = Number(a.key.slice(2));
        if (m.slot === we) {
          Se(f), ae();
          return;
        }
        Promise.resolve(l.openAlbum(we)).then(() => {
          const Oe = l.snapshot();
          if (Oe.slot !== we || Oe.error) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-panel"));
            return;
          }
          setTimeout(() => Se(f), 300), ae();
        });
        return;
      }
      const p = te.get(a.id);
      if (!p) return;
      const K = () => {
        if (a.playing && !f) {
          ae();
          return;
        }
        J(p, !f), Se(f), ae();
      };
      m.slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && K();
      }) : K();
    },
    stop: (a) => {
      a.key.startsWith("s:") ? l.openAlbum(0) : J(null);
    },
    archive: (a, f) => void Le.putAway(a.id, f),
    remove: (a) => void Le.removeAlbum(a.id),
    note: () => Le.note(),
    busy: () => Le.busy()
  }), ht = document.getElementById("shopBox"), tt = () => document.documentElement.getAttribute("data-tab");
  let mt = !1;
  const Bt = ht ? PB({
    json: h,
    who: (a) => kt(a),
    coverArt: (a) => {
      var m;
      const f = (m = Ur(a)[0]) == null ? void 0 : m.id;
      return a.cover != null && _a(a.cover) || (a.cover != null ? Ao(String(a.cover)) : "") || (f ? Ao(String(f)) : "");
    },
    songArt: (a) => Ao(String(a)) || Xl(String(a)) || "",
    now: () => {
      var m, p, K;
      const a = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m), f = Number((K = a == null ? void 0 : a.nowPlaying) == null ? void 0 : K.tokenId);
      return { id: Number.isSafeInteger(f) ? f : null, playing: !!(a != null && a.playing) };
    },
    playing: (a) => {
      var m;
      const f = l.snapshot();
      return f.slot === 0 && !((m = f.gift) != null && m.player) && (I == null ? void 0 : I.id) === a.id;
    },
    // Played from the listener's own player, with their own plays (as any album on the rack), staying in the shop.
    play: (a, f) => {
      const m = () => {
        if (!f && (I == null ? void 0 : I.id) === a.id) {
          ae();
          return;
        }
        J(a, !f), Se(f);
      };
      l.snapshot().slot > 0 ? Promise.resolve(l.openAlbum(0)).then(() => {
        l.snapshot().slot === 0 && m();
      }) : m();
    },
    stop: () => J(null),
    buyBox: (a) => Le.buyBox(a),
    buyState: () => Le.buyState(),
    owned: (a) => Le.owned(a),
    changed: () => Lt(l.snapshot()),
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
  }) : null, Ct = () => {
    if (!Bt || !ht) return;
    const a = Bt.render(tt() === "shop");
    ht.firstChild !== a && ht.replaceChildren(a), Bt.wants() && tt() !== "shop" && !mt && (mt = !0, window.dispatchEvent(new CustomEvent("xtrata:radio-shop-open")));
  };
  window.addEventListener("xtrata:radio-tab", () => Lt(l.snapshot())), Bt && ((E0 = document.querySelector("#browseSeg [data-t=shop]")) == null || E0.removeAttribute("hidden"));
  let dt = zh(), qt = null;
  const Sn = (a) => {
    const f = E.preview && !ts && a.step === "intro" ? H.incomingAlbum() : null;
    return f ? (dt = Bf(dt, { kind: "offer", album: f.player.id, already: D2(w).includes(f.player.id) }), nu(dt) ? f.player : null) : (dt = Bf(dt, { kind: "withdraw" }), null);
  }, hn = (a) => {
    const f = dt.phase;
    dt = Bf(dt, a), dt.phase !== f && (dt.album && (dt.phase === "playing" || dt.phase === "done") && i_(w, dt.album), Lt(l.snapshot()));
  };
  setInterval(() => {
    dt.phase === "playing" && hn({ kind: "tick", at: Date.now() });
  }, 5e3);
  let No = "", Fr, fa = !1, Br = !1, ha;
  const Bo = (a, f) => {
    var it, Jt, Mn, no, Kn, ss, tr, ct, on, ln;
    const m = window.XtrataRadio;
    if (!(m != null && m.setGiftPlayer) || !(m != null && m.setGiftStop)) return;
    const p = f.depositPending && a.step === "fund" && ((it = a.giftStop) == null ? void 0 : it.reason) === "out" ? { reason: "arriving", text: "YOUR PLAYS ARE ARRIVING" } : a.giftStop, K = qt, we = at(a), Oe = p ? R(a) ? n_(p.reason, p.text) : p.text : null, Ue = K || we ? null : Oe ?? (t && (!((Jt = a.gate) != null && Jt.here) || a.step === "off") ? "PAID RADIO IS UNAVAILABLE" : null), pt = a.slot === 0 && !((Mn = a.gift) != null && Mn.player) && !a.entries.some((Wn) => Wn.kind === "play"), tn = !!qe && !xt && R(a) && (a.step === "intro" || a.step === "unsupported" || a.step === "locked" || a.step === "fund" && pt), Tt = (p == null ? void 0 : p.reason) === "arriving" || (p == null ? void 0 : p.reason) === "tab" || tn, At = !!Ue && !Tt, Nt = At ? null : Ue;
    At !== ha && ((no = m.setSample) == null || no.call(m, At), ha = At), Nt && Nt !== Fr && (m.setGiftStop(Nt), Fr = Nt);
    const nt = a.step === "off" || a.step === "elsewhere" ? null : ((Kn = a.gift) == null ? void 0 : Kn.player) ?? K ?? se(a) ?? null, Wt = nt ? nt.id + ":" + nt.cover + ":" + nt.tracks.map((Wn) => Wn.id).join(",") : "";
    Wt !== No && (m.setGiftPlayer(nt ? { id: nt.id, title: nt.title, subtitle: nt.subtitle, tracks: Ur(nt).map((Wn) => Wn.id), hidden: ((ss = xC(nt)) == null ? void 0 : ss.id) ?? null, cover: nt.cover } : null), No = Wt), Nt !== Fr && (m.setGiftStop(Nt), Fr = Nt);
    const St = !we && (p == null ? void 0 : p.reason) === "arriving";
    St !== Br && ((tr = m.setGiftWait) == null || tr.call(m, St), Br = St);
    const _n = !!nt && (!!K || !!((ct = a.albumLock) != null && ct.locked));
    _n !== fa && ((on = m.setGiftLock) == null || on.call(m, _n), fa = _n), ["locked", "intro", "wrong-wallet", "unsupported", "connect", "not-invited", "off", "elsewhere"].includes(a.step) && ((ln = m.forgetWallets) == null || ln.call(m));
  };
  let Rt = !1;
  const xn = /* @__PURE__ */ new Map(), pa = (a) => {
    if (!(a.step === "fund" && !a.depositPending && !!a.gift && !!a.listening && a.balance === 0n && !a.entries.some((p) => p.kind === "play") && (a.brandNew || a.createdHere))) return null;
    let m = xn.get(a.listening);
    return m === void 0 && (m = Date.now(), xn.set(a.listening, m)), Date.now() - m < Fu ? m : null;
  }, ga = (a) => a.step === "fund" && !a.depositPending && !!a.gift && a.balance === 0n && !a.entries.some((f) => f.kind === "play") && !!a.listening && xn.has(a.listening), _o = (a) => a ? a.slice(0, 6) + "…" + a.slice(-4) : "", eo = (a) => {
    const f = l.snapshot().playCost || 350n;
    return a > Tn ? Number((a - Tn) / f) : 0;
  }, vn = (a) => (Number(a) / 1e6).toFixed(a < 1000n ? 6 : 4), Yn = (a) => {
    const f = Math.round((Date.now() - a) / 6e4);
    return f < 1 ? "now" : f < 60 ? `${f}m` : f < 1440 ? `${Math.round(f / 60)}h` : `${Math.round(f / 1440)}d`;
  }, _r = (a) => `https://explorer.hiro.so/txid/${a}?chain=mainnet`, F = (a, f = "", m = "") => {
    const p = document.createElement(a);
    return f && (p.textContent = f), m && (p.className = m), p;
  }, vt = (a, f, m = "") => {
    const p = F("button", a, m);
    return p.type = "button", p.onclick = f, p;
  }, Vn = (a, f) => {
    const m = F("a", a);
    return m.href = f, m.target = "_blank", m.rel = "noopener", m;
  }, bi = 6, ya = 20;
  let bs = !1, Mr = !1;
  const Mo = (a) => {
    const f = Math.round((Date.now() - a) / 6e4);
    return f < 1 ? "just now" : f < 60 ? `${f} min ago` : f < 1440 ? `${Math.round(f / 60)} h ago` : `${Math.round(f / 1440)} ${Math.round(f / 1440) === 1 ? "day" : "days"} ago`;
  };
  Kc(() => {
    Mr && Lt(l.snapshot());
  });
  let es = null, Si = location.hash === "#give";
  Si && history.replaceState(null, "", location.pathname + location.search);
  let Ss = !1;
  const pc = yN((a) => XT({ address: a, network: "mainnet" }), () => Lt(l.snapshot())), Po = (a) => pc.get(a), ts = qB(navigator.userAgent), xi = (a, f) => {
    const m = navigator.userAgent, p = WB(m), K = `${location.origin}${location.pathname}${f ? `#gift=${f}` : ""}`, we = [F("p", `You are in ${a}'s built-in browser, where passkeys often do not work. Open this page in ${p} to make your ${E.on ? "player" : "listening wallet"}${f ? E.on ? " and open your gift" : " and claim your gift" : ""}.`, "ppp-warn")], Oe = F("div", "", "ppp-open-row"), Ue = KB(K, m);
    if (Ue) {
      const pt = F("a", `Open in ${p}`, "primary ppp-open-in");
      pt.href = Ue, pt.dataset.homeAction = "radio:open-in-browser", Oe.append(pt);
    }
    return Oe.append(qr("copy-page-link", "Copy link", () => K, Ue ? "" : "primary", () => Lt(l.snapshot()))), we.push(Oe, F("p", `If that does not open ${p}, use ${a}'s menu (••• or ⋮) and choose "Open in ${p === "your browser" ? "browser" : p}", or paste the copied link there.`, "ppp-mute")), we;
  }, kt = (a) => Po(a) ?? _o(a), to = (a) => a.slice(0, 2).map(kt).join(" and ") + (a.length > 2 ? ` and ${a.length - 2} more` : ""), xs = /* @__PURE__ */ new Map();
  let ho = !1;
  const jr = (a) => !a || /^(?:Inscription )?#\d+$/.test(a.trim()), po = () => {
    ho || (ho = !0, fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((a) => a.ok ? a.json() : null).then((a) => {
      for (const f of Array.isArray(a == null ? void 0 : a.tracks) ? a.tracks : []) {
        const m = Number(f == null ? void 0 : f.id);
        Number.isSafeInteger(m) && xs.set(m, { title: typeof f.title == "string" ? f.title : void 0, artist: typeof f.artist == "string" ? f.artist : void 0 });
      }
      Lt(l.snapshot());
    }).catch(() => {
      ho = !1;
    }));
  }, pr = (a, f) => {
    const m = xs.get(a), p = Mm(a, [m == null ? void 0 : m.title, f == null ? void 0 : f.title].find((we) => !jr(we)) || ""), K = Bm(a, (m == null ? void 0 : m.artist) || (f == null ? void 0 : f.artist) || "");
    return { title: p, artist: K };
  }, ns = (a) => {
    const { title: f, artist: m } = pr(a.song, a);
    return f ? `“${f}”${m ? ` — ${m}` : ""}` : `Song #${a.song}${m ? ` — ${m}` : ""}`;
  }, vs = { confirmed: "ppp-ok", pending: "ppp-warn", signed: "ppp-warn", unknown: "ppp-warn", prepared: "ppp-warn", failed: "ppp-bad", cancelled: "ppp-mute" }, gc = { confirmed: "confirmed", pending: "confirming", signed: "sending", unknown: "checking", prepared: "preparing", failed: "failed", cancelled: "cancelled" };
  function yc(a) {
    return ["elsewhere", "connect", "not-invited", "unsupported", "loading"].includes(a.step) ? ["", ""] : a.step === "wrong-wallet" ? ["WRONG WALLET", "warn"] : a.step === "over" ? ["TOO MUCH", "bad"] : a.step === "locked" ? ["LOCKED", "mute"] : a.step === "intro" || a.step === "link" ? ["", ""] : a.step === "fund" ? a.depositPending ? ["ON ITS WAY", "warn"] : a.entries.length ? ["NO PLAYS", "bad"] : ["ADD PLAYS", "warn"] : a.payingOn && a.session && a.session.playsLeft > 0 ? ["ON", "ok"] : ["OFF", "mute"];
  }
  function ar(a, f, m = "", p) {
    const K = F("dt", a), we = F("dd", f, m);
    return p && we.append(" ", p), [K, we];
  }
  const kr = document.getElementById("ppp-top"), wn = () => {
    window.dispatchEvent(new CustomEvent("xtrata:radio-panel")), (o.hidden || o.classList.contains("ppp-frame--rest") ? e : o).scrollIntoView({ behavior: "smooth", block: "center" }), e.classList.remove("ppp-flash"), e.offsetWidth, e.classList.add("ppp-flash");
  }, gr = () => {
    var f;
    const a = window.XtrataRadioConnectStacks;
    a ? a() : (f = document.getElementById("radio-wallet-connect")) == null || f.click();
  }, vi = () => {
    var f, m;
    const a = l.snapshot();
    if (a.step === "connect" || a.step === "wrong-wallet") {
      gr();
      return;
    }
    if (a.step === "elsewhere" && ((f = a.gate) != null && f.radioUrl)) {
      location.href = a.gate.radioUrl;
      return;
    }
    if (a.step === "locked" && !a.armed && !a.busy && l.unlock(), a.step === "ready" && ((m = a.giftStop) == null ? void 0 : m.reason) === "off" && !a.busy && l.switchOn(), a.step === "fund" && a.solo && !a.depositPending && !a.busy) {
      k();
      return;
    }
    wn();
  };
  kr && (kr.onclick = vi);
  const go = (a, f, m, p = "") => a.standIn && !a.mainConnected ? vt(`Connect ${kt(a.standIn)} to add STX`, gr, p) : vt(f, m, p), ki = (a) => {
    l.useLinked(a).then(() => wn());
  };
  let yo = null;
  const rs = () => {
    const a = uw(l.snapshot(), kt);
    return a.length ? yo || (yo = new Promise((f) => {
      var Tt;
      const m = F("dialog", "", "ppp-connect");
      m.setAttribute("aria-labelledby", "ppp-connect-title");
      let p = null;
      const K = (At) => {
        p = At, m.close();
      };
      m.addEventListener("close", () => {
        m.remove(), yo = null, f(p);
      }), m.addEventListener("click", (At) => {
        At.target === m && K(null);
      });
      const we = (At, Nt, nt, Wt, St = !1) => {
        const _n = F("button", "", "ppp-connect__opt " + nt);
        return _n.type = "button", _n.disabled = St, _n.onclick = Wt, _n.append(F("b", At), F("span", Nt)), _n;
      }, Oe = F("h2", "Connect to Xtrata Music", "ppp-connect__title");
      Oe.id = "ppp-connect-title";
      const Ue = a.map((At) => we(At.label, At.detail, "is-music", () => {
        if (K("music"), At.action === "linked" && At.main) {
          ki(At.main);
          return;
        }
        const Nt = uw(l.snapshot(), kt).find((nt) => nt.action !== "linked");
        (Nt == null ? void 0 : Nt.action) === "create" ? l.create() : (Nt == null ? void 0 : Nt.action) === "unlock" && l.unlock(), wn();
      }, !!At.disabled)), pt = we("Xverse or Leather", "If you already use one.", "is-stacks", () => K("stacks")), tn = vt("Cancel", () => K(null), "quiet ppp-connect__cancel");
      m.append(Oe, ...Ue, pt, tn), document.body.appendChild(m), m.showModal(), (Tt = Ue.find((At) => !At.disabled)) == null || Tt.focus();
    }), yo) : Promise.resolve("stacks");
  };
  window.XtrataRadioConnectChooser = rs;
  const Bn = document.getElementById("playerId");
  let Ai = 0, mo = "";
  Bn && (Bn.onclick = async () => {
    const a = Bn.dataset.address;
    if (!a) return;
    const f = await B2(a);
    Ai = Date.now(), Bn.classList.toggle("is-copied", f), Bn.querySelector(".who-t").textContent = f ? "Copied ✓" : "Copy failed", setTimeout(() => {
      Date.now() - Ai >= 1400 && (Bn.classList.remove("is-copied"), mo = "", ma(l.snapshot()));
    }, 1500);
  });
  function ma(a) {
    if (!Bn) return;
    const f = iw(a);
    if (Bn.hidden = !f, !f) {
      delete Bn.dataset.address, mo = "";
      return;
    }
    if (Date.now() - Ai < 1400) return;
    const m = Po(f), p = m ? OB(m) : HB(f);
    if (p + f === mo) return;
    mo = p + f, Bn.dataset.address = f, Bn.classList.toggle("is-name", !!m), Bn.querySelector(".who-t").textContent = p;
    const K = `Your player${m ? ` · ${m}` : ""} · ${f}. Tap to copy the address.`;
    Bn.title = K, Bn.setAttribute("aria-label", K);
  }
  function ks(a) {
    if (ma(a), !kr) return;
    const f = (K, we, Oe) => {
      kr.hidden = !1, kr.className = "ppp-top" + (we ? " is-" + we : ""), kr.replaceChildren(F("span", "", "dot"), document.createTextNode(K)), kr.title = Oe;
    }, m = (K) => {
      f("", "on", "Every play counts for the song’s owner");
      const we = F("span");
      we.append(`${K.toLocaleString()} plays`, F("span", " left", "ppp-top-left")), kr.append(we);
    }, p = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0;
    switch (a.step) {
      case "off":
      case "not-invited":
      case "unsupported":
        kr.hidden = !0;
        return;
      case "elsewhere":
        return f("Xtrata Music", "quiet", "Open Xtrata Music");
      case "connect":
        kr.hidden = !0;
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
        return a.depositPending ? f("Plays on their way", "quiet", "Plays start by themselves when they land") : f(a.entries.some((K) => K.kind === "play") ? "No plays left · add plays" : "Add plays", "warn", "Add plays to keep listening");
      case "over":
        return a.phrase ? f("Back up your player", "warn", "Write down your 24 backup words to hold more than 1 STX and keep playing") : f("Too much in your player", "warn", "Return the extra to keep counting plays");
      case "loading":
        return f("Xtrata Music", "quiet", "Checking your player");
      case "ready":
        return a.payingOn && p > 0 && !a.giftStop ? m(p) : f("Plays off · switch on", "off", "Plays are switched off");
    }
  }
  const er = document.getElementById("pppNudge"), os = document.getElementById("onair");
  ($0 = er == null ? void 0 : er.querySelector("button")) == null || $0.addEventListener("click", () => vi());
  const S = {
    connect: "Connect your player to hear whole songs",
    intro: "Set up your player to hear whole songs",
    locked: "Unlock your player to hear whole songs",
    "wrong-wallet": "Switch wallets to hear whole songs",
    link: "Finish setup to hear whole songs",
    fund: "Previews only: no plays left",
    over: "Return the excess to hear whole songs",
    ready: "Music support is paused"
  }, B = {
    elsewhere: "Open",
    connect: "Connect",
    "wrong-wallet": "Switch wallet",
    intro: "Set up",
    locked: "Unlock",
    link: "Finish setup",
    fund: "Add plays",
    over: "Fix it",
    ready: "Switch on"
  }, y = document.getElementById("claimCard");
  let T = !1, z = 0, G = 0;
  function He(a) {
    if (!y) return;
    const f = (a.step === "intro" || a.step === "connect" || a.step === "elsewhere") && !a.gift;
    f && !T && (T = !0, h("/radio/giveaway/players").then((p) => {
      (p == null ? void 0 : p.state) !== "open" || typeof p.free != "number" || typeof p.total != "number" || p.free <= 0 || (z = p.free, G = p.total, He(l.snapshot()));
    }).catch(() => {
    })), y.hidden = !(f && z > 0);
    const m = y.querySelector(".claim-n");
    m && z > 0 && (m.textContent = `${z.toLocaleString()} of ${G.toLocaleString()} left`);
  }
  const me = document.getElementById("youStatus");
  function We(a) {
    if (!me || a.step === "loading") return;
    const f = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0, m = a.step === "ready" && a.payingOn && f > 0 && !a.giftStop, p = a.step === "intro" || a.step === "connect" || a.step === "elsewhere";
    me.dataset.on = m ? "1" : "0";
    const K = me.querySelector("b"), we = me.querySelector(".you-status__t > span");
    !K || !we || (K.textContent = m ? "Connected to Xtrata Music" : p ? "No player connected" : "Your player is not connected", we.textContent = m ? "Every play goes to the artist, and your likes are saved." : p ? "Connect a player to play songs and pay the artists you listen to." : a.step === "locked" ? "Unlock it below to carry on listening." : "See below for what it needs.");
  }
  function Qe(a) {
    if (a.step === "loading") return;
    const f = a.session ? Math.min(a.session.playsLeft, a.playsLeft) : 0, m = a.step === "ready" && a.payingOn && f > 0 && !a.giftStop, p = a.step === "fund" && a.depositPending, K = a.step === "elsewhere" && !t, we = m || p || K ? "" : S[a.step] ?? "", Oe = m ? "on" : K ? "free" : we ? "off" : "";
    Oe ? document.documentElement.dataset.ppp = Oe : delete document.documentElement.dataset.ppp, os && (os.hidden = !Oe || Oe === "free", os.querySelector(".onair-sub").textContent = m ? `${f.toLocaleString()} plays left` : "Plays off"), er && (er.hidden = Oe !== "off" && Oe !== "free", er.classList.toggle("is-free", Oe === "free"), Oe === "free" ? (er.querySelector(".nudge-t").textContent = "You’re on the free player", er.querySelector(".nudge-s").textContent = "This one doesn’t pay anyone. To join the new music economy, where every play pays the artist on-chain, get yourself an album player.", er.querySelector("button").textContent = "Get a player") : Oe === "off" && (er.querySelector(".nudge-t").textContent = we, er.querySelector(".nudge-s").textContent = R(a) && a.step === "intro" ? o_ : "Until then you hear the first 30 seconds of each song.", er.querySelector("button").textContent = B[a.step] ?? "Start"));
  }
  let wt = "";
  function bt(a) {
    var we;
    let f = e.querySelector(".ppp-move");
    if (!f) {
      const Oe = e.querySelector(".ppp-wallets");
      if (!Oe) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-move", f.append(F("summary", "⇄ Move to another player"), F("div", "", "ppp-move-body")), Oe.after(f);
    }
    f.ontoggle ?? (f.ontoggle = () => Lt(l.snapshot()));
    const m = a.slot === 0 && !!a.listening && ["ready", "fund", "over", "link"].includes(a.step);
    if (f.hidden = !m, !m) return;
    const p = f.querySelector(".ppp-move-body"), K = Je.body(f.open);
    p.contains(document.activeElement) && ((we = document.activeElement) == null ? void 0 : we.tagName) === "INPUT" || p.replaceChildren(...K ?? []);
  }
  function $n(a) {
    let f = e.querySelector(".ppp-umbrella");
    if (!f) {
      const Ue = e.querySelector(".ppp-folds");
      if (!Ue) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-umbrella", f.append(F("summary", "👥 Your wallets"), F("div", "", "ppp-umbrella-body")), Ue.prepend(f);
    }
    N.walking() && (f.open = !0), f.ontoggle ?? (f.ontoggle = () => Lt(l.snapshot()));
    const m = a.slot === 0 && !!a.listening && ["ready", "fund", "over", "link"].includes(a.step);
    if (f.hidden = !m, !m) return;
    const p = f.querySelector(".ppp-umbrella-body"), K = N.body(f.open), we = N.summary();
    f.querySelector("summary").textContent = "👥 Your wallets" + (we ? " · " + we : "");
    const Oe = document.activeElement;
    Oe && p.contains(Oe) && Oe.tagName === "INPUT" && Oe.type === "text" || p.replaceChildren(...K ?? []);
  }
  function qn(a) {
    let f = e.querySelector(".ppp-collab");
    if (!f) {
      const m = e.querySelector(".ppp-umbrella");
      if (!m) return;
      f = document.createElement("details"), f.className = "ppp-fold ppp-collab";
      const p = F("div", "", "ppp-umbrella-body");
      p.append(
        F("p", "Coming soon: invite other artists to a release with you. You set it all up (songs, format, copies, price), each artist signs to let their songs in, and it goes on sale once everyone has. Each sale is split equally by song.", "ppp-mute"),
        F("p", "Proposals other artists send you will wait here for you to accept or decline.", "ppp-mute")
      ), f.append(F("summary", "🤝 Collaborations · coming soon"), p), m.after(f);
    }
    f.hidden = !(a.slot === 0 && a.listening && ["ready", "fund", "over", "link"].includes(a.step));
  }
  function wo(a) {
    const f = F("div", "", "ppp-pick");
    a.funderMultiple && a.returnToKind === "funder" && f.append(F("p", "More than one address has sent funds. Returns go to the first. Choose another below if that is not right.", "ppp-warn")), a.returnToKind === "funder" && f.append(F("p", "If the funds came from an exchange, choose your own address instead: exchanges often cannot take a refund.", "ppp-mute"));
    const m = F("input");
    m.type = "text", m.placeholder = "SP… address to send returns to", m.autocomplete = "off", m.spellcheck = !1, m.setAttribute("aria-label", "Address to return funds to"), m.value = wt, m.oninput = () => {
      wt = m.value;
    };
    const p = vt(a.returnToKind === "chosen" ? "Change address" : "Use this address", () => {
      l.setReturnAddress(m.value), wt = "";
    }, "tiny");
    return f.append(m, " ", p), a.returnToKind === "chosen" && f.append(" ", vt("Back to the funder", () => l.clearReturnAddress(), "tiny")), f;
  }
  const Ei = "Your plays and likes are listed under this listening address. To keep them under a wallet of your own, get Xverse or Leather (both free), connect it here, and link this listening wallet to it.";
  function cr() {
    const a = F("p", Ei + " ", "ppp-mute");
    return a.append(Vn("Xverse", "https://www.xverse.app/download"), " · ", Vn("Leather", "https://leather.io/install-extension")), a;
  }
  let Ho = "";
  const wa = (a) => {
    const f = document.documentElement, m = a.solo && !a.main ? a.listening ? _o(a.listening) : "new" : "", p = mm() ? "1" : "", K = a.standIn && !a.mainConnected ? kt(a.standIn) : "";
    `${m}|${p}|${K}` !== Ho && (Ho = `${m}|${p}|${K}`, m ? f.dataset.pppSolo = m : delete f.dataset.pppSolo, K ? f.dataset.pppAs = K : delete f.dataset.pppAs, p ? f.dataset.pppWalletInstalled = p : delete f.dataset.pppWalletInstalled, window.dispatchEvent(new Event("xtrata:ppp-header")));
  };
  for (const a of [1500, 4e3, 9e3]) setTimeout(() => Lt(l.snapshot()), a);
  function bo(a, f = "") {
    const m = F("div", "", "ppp-topup"), p = As(a);
    m.append(F("span", "Add plays from Your player: ", "ppp-mute"));
    for (const K of fu) {
      const we = vt(`+${K.toLocaleString()}`, () => void l.topUpAlbum(K), f);
      we.disabled = p === void 0 || p < K || a.depositPending || !!a.busy, m.append(we);
    }
    return p !== void 0 && p < fu[0] && m.append(F("p", "Your player needs plays first (switch to Your player above).", "ppp-mute")), m;
  }
  const As = (a) => {
    var p;
    const f = (p = a.likeFunds) == null ? void 0 : p.balance;
    if (f === void 0 || !a.playCost) return;
    const m = f - Tn - 6000n;
    return m > 0n ? Number(m / a.playCost) : 0;
  };
  function j2(a) {
    const f = a.likeFunds;
    if (!f || !f.album || !f.low && !f.pending) return [];
    if (f.low || (Rt = !1), f.low && !Rt) return [];
    const m = F("div", "", "ppp-pick ppp-lowbox");
    if (!f.low) {
      if (!f.txid) return [];
      const K = F("p", "Top-up for liking songs is on its way. ", "ppp-warn");
      return f.txid && K.append(Vn("View", _r(f.txid))), m.append(K), [m];
    }
    m.append(F("p", "♥ Liking songs needs a little STX", "ppp-warn ppp-lowtitle")), m.append(F("p", "Your album keeps playing as normal. Likes are signed by your main listener wallet, which is empty right now. 0.1 STX there is hundreds of likes, for all your albums.")), m.append(F("p", f.address, "ppp-addr-full"));
    const p = F("div", "", "ppp-open-row");
    if (p.append(qr("copy-likes-address", "Copy address", () => f.address, "primary", () => Lt(l.snapshot()))), f.main && !a.solo) {
      const K = fs - (f.balance ?? 0n);
      K > 0n && p.append(go(a, `Pay ${io(K)} STX from my wallet`, () => void l.topUpLikes(), "primary"));
    }
    return m.append(p), m.append(F("p", "Send STX to that address from any Stacks wallet or an exchange. Likes carry on by themselves once it arrives.", "ppp-mute")), [m];
  }
  const vd = (a) => {
    const f = F("div", "", "ppp-wait");
    f.dataset.since = String(a.since), f.dataset.grace = String(a.graceMs), f.setAttribute("role", "progressbar"), f.setAttribute("aria-label", "Your plays are arriving");
    const m = F("p", "", "ppp-wait-t"), p = F("div", "", "ppp-wait-track");
    return p.append(F("div", "", "ppp-wait-fill")), f.append(m, p), g0(f), f;
  };
  function g0(a) {
    const f = Number(a.dataset.since), m = Number(a.dataset.grace) || 6e4, p = Math.max(0, Date.now() - f), K = a.querySelector(".ppp-wait-fill"), we = a.querySelector(".ppp-wait-t");
    if (p < m) {
      const Oe = Math.ceil((m - p) / 1e3);
      K.style.width = Math.max(4, Math.min(95, p / m * 100)).toFixed(0) + "%", we.textContent = `Loading your plays · ${Oe}s`, a.classList.remove("is-long"), a.setAttribute("aria-valuenow", String(Math.round(p / m * 100)));
    } else
      K.style.width = "", we.textContent = "Your plays are taking longer than usual to arrive. Still watching for them: keep this page open and it starts by itself.", a.classList.add("is-long"), a.removeAttribute("aria-valuenow");
  }
  let y0 = 0;
  setInterval(() => {
    const a = document.querySelectorAll(".ppp-wait");
    if (!a.length) {
      y0 = 0;
      return;
    }
    a.forEach(g0), ++y0 % 10 === 0 && Lt(l.snapshot());
  }, 1e3);
  let kd = null;
  function R2(a) {
    if (a.step === "loading" && kd !== null) return;
    const m = ["intro", "locked", "link", "connect", "wrong-wallet", "unsupported"].includes(a.step) || !!a.busy || a.armed || !!H.pendingCode() && !["ready", "fund", "over"].includes(a.step);
    m !== kd && (kd = m, m ? document.documentElement.dataset.pppFirst = "1" : delete document.documentElement.dataset.pppFirst);
  }
  function Lt(a) {
    var M0, P0, H0, O0, U0, D0, F0, j0, R0, z0, V0, X0, G0, Y0, q0, K0, W0;
    if (Le.sync(), ke && ["ready", "fund", "over"].includes(a.step) && !a.busy) {
      const xe = ke;
      ke = null, a.root === xe.root && a.slot !== xe.slot && l.openAlbum(xe.slot);
    }
    const f = H.inProgress(a), m = pa(a), p = f && a.step === "fund" ? { ...a, depositPending: !0 } : m !== null ? { ...a, depositPending: !0, arrival: { since: m, graceMs: Fu } } : a, K = p.error === ju;
    if (pe(), Y(a), he(a), qt = Sn(a), Bo(a, p), R2(p), wa(p), !f && H.inProgress(a)) return;
    if (ks(p), ne == null || ne.render(iw(p)), Ct(), Qe(p), He(p), We(p), t && n && (n.hidden = !["off", "elsewhere", "loading"].includes(p.step), n.textContent = p.step === "loading" || !p.gate ? E.on ? s_ : "Checking your listening wallet…" : E.on ? "Xtrata Music is unavailable here. Reload to check again." : "Paid radio is unavailable. Reload to check again."), e.hidden = p.step === "off", e.hidden) {
      _(p, !1);
      return;
    }
    const [we, Oe] = yc(p), Ue = s(".ppp-state");
    Ue.textContent = we, Ue.className = "ppp-state" + (Oe ? " ppp-state--" + Oe : ""), Ue.hidden = !we;
    const pt = !!p.busy || p.armed, tn = !["elsewhere", "connect", "wrong-wallet", "not-invited", "unsupported", "off"].includes(p.step) && (pt || !["intro", "loading"].includes(p.step));
    o.hidden = !tn, o.classList.toggle("ppp-frame--rest", !pt && !Ss);
    const Tt = p.busy && i.test(p.busy) ? p.busy : "";
    o.classList.toggle("ppp-frame--ask", !!Tt), Tt && Tt !== c && requestAnimationFrame(() => u(!1)), c = Tt;
    const At = s(".ppp-frame-label");
    At.hidden = !0;
    const Nt = nT(p) ?? es;
    es = Nt;
    const nt = "xtrata.radio.ppp.heard.v1", Wt = (() => {
      try {
        return localStorage.getItem(nt) === "1";
      } catch {
        return !1;
      }
    })();
    if (!Wt && p.entries.some((xe) => xe.kind === "play"))
      try {
        localStorage.setItem(nt, "1");
      } catch {
      }
    const St = Wt || p.slot > 0 && ((((M0 = p.likeFunds) == null ? void 0 : M0.balance) ?? 0n) > 0n || ee.count() > 1), _n = R(p), it = !_n && oT({ ...p, heard: St }, Nt);
    s(".ppp-badge").hidden = !it;
    const Jt = s(".ppp-steps"), Mn = s(".ppp-stage");
    Jt.hidden = Mn.hidden = !it, Nt && it && (Jt.replaceChildren(...Uh(p.solo).map((xe, Re) => {
      const Et = F("li", "", Re < Nt.at ? "done" : Re === Nt.at ? Nt.blocked ? "now blocked" : "now" : "");
      return Et.append(F("span", Re < Nt.at ? "✓" : String(Re + 1), "n"), xe), Re === Nt.at && Et.setAttribute("aria-current", "step"), Et;
    })), Mn.textContent = Nt.caption, Mn.className = "ppp-stage " + (Nt.at >= Uh(p.solo).length ? "ppp-ok" : Nt.blocked ? "ppp-bad" : "ppp-cyan"));
    const no = s(".ppp-facts"), Kn = [];
    p.main && ((P0 = p.gate) != null && P0.here) && !p.solo && Kn.push(...ar("Your wallet", kt(p.main), "ppp-addr-short"));
    const ss = () => {
      if (!p.listening) return;
      const xe = qr("copy-listening", "Copy", () => p.listening || "", "tiny", () => Lt(l.snapshot()));
      Kn.push(...ar(p.slot > 0 ? "Album wallet" : p.linked ? "Your player (technical)" : "Your player wallet", _o(p.listening), "ppp-addr-short", xe));
    };
    if (p.linked || ss(), p.listening && p.step !== "intro") {
      const xe = (() => {
        try {
          return N.chosenMain();
        } catch {
          return;
        }
      })();
      if (p.linked && xe && xe !== p.linked)
        Kn.push(...ar("Credited to", `${kt(xe)} · plays, likes and awards (your main name)`, "ppp-ok")), Kn.push(...ar("Returns go to", `${kt(p.linked)} · your linked wallet`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), ss();
      else if (p.linked)
        Kn.push(...ar("Credited to", `${kt(p.linked)} · plays, likes and returns`, p.linked === p.main || p.solo ? "ppp-ok" : "ppp-warn")), ss();
      else if (p.solo) {
        p.creditedTo && Kn.push(...ar("Credited to", `${kt(p.creditedTo)} · plays and likes`, "ppp-ok"));
        const Re = p.gift ? "to whoever it came from: the unused gift to the sender, your own top-ups to you" : p.returnTo ? `${kt(p.returnTo)} · ${p.returnToKind === "chosen" ? "chosen by you" : "sent the first funds"}` : p.funderState === "failed" ? "could not check who funded it right now" : "set when it is funded";
        Kn.push(...ar("Returns go to", p.gift ? Re : p.returnTo && !Po(p.returnTo) ? Re.replace(_o(p.returnTo), p.returnTo) : Re, p.returnTo && !p.gift ? "ppp-addr-full" : "ppp-mute"));
      } else Kn.push(...ar("Linked to", "not linked yet", "ppp-warn"));
    }
    if (p.linkedListening.length && ((H0 = p.gate) != null && H0.here)) {
      const xe = p.linkedListening.map((Re) => _o(Re) + (Re === p.listening ? " (this one)" : "")).join(", ");
      Kn.push(...ar(p.linkedListening.length === 1 ? "Listening wallet linked to you" : "Listening wallets linked to you", xe, "ppp-addr-short"));
    }
    if (p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step)) {
      const xe = p.step === "fund" && p.depositPending ? "ppp-mute" : p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad";
      Kn.push(...ar("Balance", `${io(p.balance)} STX · about ${p.playsLeft.toLocaleString()} plays`, xe));
    }
    const tr = p.entries.find((xe) => xe.kind === "play");
    tr && po(), tr && Kn.push(...ar("Last paid song", `${ns(tr)} → ${kt(tr.recipient)}`, vs[tr.status] || "")), no.replaceChildren(...Kn), no.hidden = !Kn.length;
    const ct = [], on = [], ln = [], Wn = [], I0 = Gn(BigInt(((O0 = p.gate) == null ? void 0 : O0.limits.playFee) ?? "300")), L0 = `After 30 seconds of audible listening (half the length for songs under a minute), an eligible play sends ${io(Ou)} STX to the song holder, plus a ${io(I0 - Ou)} STX network fee.`, C0 = !!p.busy;
    switch (p.step) {
      case "elsewhere": {
        if (ct.push(F("p", "Pay artists as you listen.")), (U0 = p.gate) != null && U0.radioUrl) {
          const Re = F("p");
          Re.append(Vn("Open the pay-per-play radio →", p.gate.radioUrl)), ct.push(Re);
        }
        on.push(F("p", "Pay-per-play has its own address, where nothing else on Xtrata can reach your listening wallet."));
        break;
      }
      case "connect":
        if (p.linked) {
          const Re = [p.linked, ...p.others];
          ct.push(F("p", Re.length > 1 ? `This device has listening wallets for ${to(Re)}.` : `This device has a listening wallet for ${kt(p.linked)}.`)), on.push(F("p", "Open it with your passkey, or connect a different Stacks wallet to set up a separate player.")), Re.slice(0, 3).forEach((Et, gn) => ln.push(vt(`Open ${kt(Et)}`, () => ki(Et), gn === 0 ? "primary" : "")));
        } else
          ct.push(F("p", "Connect your wallet to pay artists as you listen.")), on.push(F("p", "Every payment is recorded on-chain."));
        break;
      case "wrong-wallet":
        ct.push(F("p", `This device's listening wallet belongs to ${kt(p.linked)}. Connect that wallet to pay artists or like songs.`, "ppp-warn")), on.push(F("p", `You are connected as ${kt(p.main)}. Switch to the linked wallet to continue listening.`)), on.push(F("p", "The listening wallet box is updating. Once it has, each wallet address gets its own listening wallet on this device.", "ppp-mute")), ln.push(vt("Switch wallet", gr, "primary"));
        break;
      case "not-invited":
        ct.push(F("p", "Paid radio access is unavailable for this wallet.", "ppp-mute"));
        break;
      case "unsupported":
        ct.push(F("p", "Needs a passkey this browser cannot make. Try Chrome or Safari.", "ppp-warn"));
        break;
      case "intro":
        ct.push(F("p", "Every play counts for the song’s owner, on-chain.")), on.push(F("p", L0)), on.push(F("p", "Once your wallet is funded and music support is on, eligible plays pay automatically.", "ppp-ok")), on.push(F("p", p.solo ? "You get a small listening wallet made from a passkey on this device: no app or Stacks wallet needed, and no key stored anywhere. Keep no more than 1 STX in it. Anything left can be sent back to whoever funded it." : "You get a small listening wallet made from a passkey on this device: nothing to install, and no key stored anywhere. Keep no more than 1 STX in it. You can return everything to your main wallet at any time.", "ppp-warn")), !p.solo && p.main && p.others.length ? (ct.push(F("p", `This device already has a listening wallet for ${to(p.others)}. If you meant to use that one, switch to that wallet.`, "ppp-warn")), on.push(F("p", `Otherwise, set up a new listening wallet for ${kt(p.main)} below. Each address keeps its own plays, likes and funds, like a playlist per profile.`))) : !p.solo && p.main && on.push(F("p", `This is the listening wallet for ${kt(p.main)}. Each wallet address you connect gets its own on this device, so plays and likes stay separate, like a playlist per profile.`, "ppp-mute")), p.solo && on.push(F("p", "Already have a Stacks wallet? Connect it first (the Connect button at the bottom of this page) so your plays and likes count for it. No wallet? Carry on: you do not need one.", "ppp-mute"));
        const xe = H.liveGift();
        ln.push(vt(xe ? "Claim your gift · no wallet needed" : p.solo ? "Start listening · no wallet needed" : p.others.length && p.main ? `Set up for ${kt(p.main)}` : "Start listening", () => void l.create(L.claiming() ? { another: !0 } : void 0), "primary")), !xe && !p.solo && p.main && p.others.length && ln.push(vt("Switch wallet", gr)), !xe && p.solo && ln.push(vt("Use a Stacks wallet", gr)), ln.push(vt("Already have a listening wallet", () => void l.unlock(!0))), xe && ln.push(vt("Not now", () => H.setAside(), "quiet"));
        break;
      case "locked":
        p.armed || (ct.push(F("p", "Locked.", "ppp-mute")), ln.push(vt("Unlock", () => void l.unlock(), "primary"))), p.standIn ? Wn.push(vt("Use a different listening wallet", () => void rs().then((Re) => {
          Re === "stacks" && gr();
        }), "quiet")) : Wn.push(vt("Use a different listening wallet", () => void l.unlock(!0), "quiet"));
        break;
      case "link":
        ct.push(F("p", `Link to ${kt(p.main)} · free`)), on.push(F("p", "Linking is a signature, not a transaction: no fee and no spending permission. Afterwards, funds can only be returned to this main wallet, and your likes and paid plays count for it.")), on.push(F("p", "The listening wallet will show the full address. Check it is yours before confirming.", "ppp-warn")), ln.push(vt(p.serverLinked ? "Confirm your wallet" : "Link to your wallet", () => void l.link(), "primary"));
        break;
      case "loading":
        ct.push(F("p", "Checking the listening wallet balance…", "ppp-mute"));
        break;
      case "fund": {
        if (p.depositPending ? p.arrival && ct.push(vd(p.arrival)) : ga(p) ? ct.push(F("p", "Your plays have not arrived yet. Keep this page open: they start by themselves when they land. If nothing happens in a few minutes, open your album link again.", "ppp-bad")) : (D0 = p.gift) != null && D0.player ? ct.push(F("p", "Out of plays · add more to keep listening", "ppp-bad")) : p.entries.length ? ct.push(F("p", "No plays left · add plays to keep counting", "ppp-bad")) : ct.push(F("p", `Add plays · 1 STX ≈ ${Math.floor(Number(1000000n / I0)).toLocaleString()} plays`)), p.entries.length && on.push(F("p", "Playback is paused until your top-up confirms.")), p.payingOn && !p.entries.length && on.push(F("p", "Paying is switched on. Once funds arrive it starts with the next song you listen to for 30 seconds.", "ppp-ok")), f ? on.push(F("p", "Your gift is on its way, so there is nothing to add. STX is only needed once these plays are used up.", "ppp-mute")) : p.depositPending ? on.push(F("p", "Nothing to add: your plays are on their way. Add STX only once they are used up.", "ppp-mute")) : p.solo ? (on.push(F("p", "Ask a friend, or send from an exchange or any Stacks wallet, to this address. About 1 STX is plenty. Whatever is left can be returned to whoever sent it.")), on.push(F("p", p.listening || "", "ppp-addr-full")), p.listening && !p.depositPending && ln.push(qr("copy-address", "Copy your address", () => p.listening || "", "primary", () => Lt(l.snapshot())))) : on.push(F("p", "Or send STX from an exchange to the listening wallet address (Copy above).", "ppp-mute")), p.depositPending && p.depositTxid) {
          const Re = F("p", "Funds on their way · paying starts by itself when they land. ", "ppp-warn");
          Re.append(Vn("View", _r(p.depositTxid))), ct.push(Re);
        } else p.allowance > 0n && !p.solo && !p.depositPending && ln.push(go(p, `Deposit ${io(p.allowance)} STX from my wallet`, () => void l.deposit(), "primary"));
        break;
      }
      case "over":
        p.phrase ? (ct.push(F("p", "Over 1 STX · back up your player to keep playing", "ppp-bad")), ct.push(F("p", "Write down your 24 backup words and this player can hold more than 1 STX from then on. Or return the extra instead.", "ppp-mute")), ln.push(vt("Back up your player · 24 words", () => void l.backup(), "primary"))) : (ct.push(F("p", "Over 1 STX · return the excess to keep paying", "ppp-bad")), ct.push(F("p", "This player was made before backup words existed, so it cannot hold more than 1 STX: a lost passkey would be lost money. Return the extra to your wallet.", "ppp-mute"))), p.solo && !p.returnTo && (ct.push(F("p", p.funderState === "failed" ? "Could not check who funded this wallet. Enter an address to send the excess to." : "Enter an address to send the excess to.")), ct.push(wo(p))), (!p.solo || p.returnTo) && ln.push(vt("Return excess", () => void l.returnFunds("excess"), p.phrase ? "" : "primary"), vt("Return all", () => void l.returnFunds("all")));
        break;
      case "ready":
        if (p.payingOn && p.session && p.session.playsLeft > 0 && ((F0 = p.giftStop) == null ? void 0 : F0.reason) !== "off") {
          const Re = Math.min(p.session.playsLeft, p.playsLeft);
          ct.push(F("p", `${Re.toLocaleString()} plays left`, "ppp-ok")), on.push(F("p", L0 + " The heart likes or unlikes from this wallet for 0.0003 STX.")), ln.push(vt("Switch off", () => void l.switchOff()));
        } else
          ct.push(F("p", "Switch on music support to listen.", "ppp-mute")), ln.push(vt("Switch plays on", () => void l.switchOn(), "primary"));
        p.queued && ct.push(F("p", p.queued === 1 ? "1 song waiting to be paid · sends as soon as the last transaction confirms" : `${p.queued} songs waiting to be paid · sent one at a time as each transaction confirms`, "ppp-warn")), p.balanceState === "low" && ct.push(F("p", "Running low on plays", "ppp-warn")), p.aboveTarget && ct.push(F("p", "More than 1 STX here · backed up ✓ This player pays from this page as you listen, so keep larger amounts in your main wallet.", "ppp-mute")), p.depositPending ? ct.push(F("p", "Plays on their way…", "ppp-warn")) : p.allowance > 0n && p.balanceState !== "ok" && !p.solo && ln.push(go(p, `Top up ${io(p.allowance)} STX`, () => void l.deposit()));
        break;
    }
    if (p.solo && p.listening && !p.depositPending) {
      const xe = p.step === "fund", Re = p.step === "ready" && (p.balanceState === "low" || !!p.gift && p.giftPlays <= 20);
      xe ? ln.unshift(vt("Add plays", () => k(), "primary")) : Re ? ln.push(vt("Add plays", () => k(), "primary")) : p.step === "ready" && Wn.push(vt("Add plays", () => k(), "quiet"));
    }
    if (p.solo && p.walletCannotSolo && on.push(F("p", "The listening wallet box is still updating. Paid plays work; returning to another address and likes start working once it has.", "ppp-warn")), p.solo && ["fund", "ready"].includes(p.step) && ((p.balance ?? 0n) > 0n && p.slot === 0 && on.push(wo(p)), on.push(cr()), p.slot === 0 && p.step === "ready" && p.entries.some((xe) => xe.kind === "play" && xe.status === "confirmed"))) {
      const xe = F("p", "New to Stacks? ", "ppp-mute");
      xe.append(Vn("Get Xverse or Leather", "https://www.xverse.app/download"), " (free) to keep your plays and likes under a wallet of your own."), ct.push(xe);
    }
    if (p.walletOutdated && on.push(F("p", "The listening wallet box is an older version, so likes go through your main wallet for now. Paid plays work as normal.", "ppp-warn")), p.stuck && (ct.push(F("p", p.stuck === 1 ? "1 payment has not appeared on-chain after 30 minutes." : `${p.stuck} payments have not appeared on-chain after 30 minutes.`, "ppp-warn")), ln.push(vt("Clear stuck payments", () => void l.clearStuck()))), ["ready", "fund"].includes(p.step) && (p.returnTo || p.gift) && (p.balance ?? 0n) > 0n && Wn.push(vt(p.linked ? "Return all to your wallet" : p.gift ? "Return what is left…" : `Return all to ${kt(p.returnTo)}`, () => void l.returnFunds("all"), "quiet")), p.slot > 0 && ((j0 = p.gift) != null && j0.player) && ["ready", "fund"].includes(p.step) && p.giftPlays > 20 && Wn.push(bo(p, "quiet")), p.phrase && ["ready", "fund", "over"].includes(p.step) && Wn.push(vt(p.backedUp ? "Show your 24 backup words again" : "Back up your player · 24 words", () => void l.backup(), "quiet")), ["ready", "fund", "link", "over"].includes(p.step) && Wn.push(vt("Lock", () => void l.lock(), "quiet")), tn && !pt && Wn.push(vt(Ss ? "Hide listening wallet box" : "Show listening wallet box", () => {
      Ss = !Ss, Lt(l.snapshot());
    }, "quiet")), [...ln, ...Wn].forEach((xe) => xe.disabled = C0), C0 && (ln.length = 0), !_n && p.balance !== void 0 && ["fund", "ready", "over"].includes(p.step) && !(p.step === "fund" && p.depositPending && p.balance === 0n) && !((R0 = p.gift) != null && R0.player)) {
      const xe = p.balanceState === "ok" ? "ppp-ok" : p.balanceState === "low" ? "ppp-warn" : "ppp-bad", Re = ct.at(0);
      p.step === "ready" && Re ? Re.append(F("span", ` · ${vn(p.balance)} STX`, xe)) : ct.push(F("p", `Balance ${vn(p.balance)} STX`, xe));
    }
    if (_n) {
      for (const Et of [...ln, ...Wn]) {
        const gn = e_[Et.textContent ?? ""];
        gn && (Et.textContent = gn);
      }
      for (let Et = ct.length - 1; Et >= 0; Et--) fw(ct[Et].textContent) && on.unshift(...ct.splice(Et, 1));
      for (let Et = ln.length - 1; Et >= 0; Et--) fw(ln[Et].textContent) && Wn.unshift(...ln.splice(Et, 1));
      const xe = p.entries.some((Et) => Et.kind === "play"), Re = r_(p.step, { played: xe, arriving: p.depositPending });
      Re.length && ct.length && Re.shift(), ct.push(...Re.map((Et) => F("p", Et, "ppp-mute")));
    }
    if ((z0 = p.gift) != null && z0.player && ["fund", "ready", "over", "locked", "link", "loading"].includes(p.step)) {
      const xe = F("p", "", "ppp-gift");
      xe.append(`💿 Album · ${p.gift.player.title}`), p.gift.player.subtitle && xe.append(" · ", p.gift.player.subtitle);
      const Re = ["ready", "fund", "over"].includes(p.step) && p.balance !== void 0 ? p.giftPlays === 0 && p.depositPending ? F("span", " · plays on their way", "ppp-warn") : F("span", p.giftPlays === 0 ? " · no plays left" : ` · ${p.giftPlays.toLocaleString()} ${p.giftPlays === 1 ? "play" : "plays"} left`, p.giftPlays === 0 ? "ppp-bad" : p.giftPlays <= 20 ? "ppp-warn" : "ppp-ok") : null;
      Re && xe.append(Re);
      const Et = (V0 = ct.at(0)) == null ? void 0 : V0.querySelector(":scope > span.ppp-ok, :scope > span.ppp-warn, :scope > span.ppp-bad");
      if (p.step === "ready" && Et && /STX/.test(Et.textContent ?? "") && Et.remove(), ct.unshift(xe), p.giftPlays <= 20 && ["ready", "fund"].includes(p.step) && !p.depositPending)
        if (p.slot > 0)
          ct.splice(1, 0, F("p", p.giftPlays === 0 ? "This album is out of plays." : "Running low on plays for this album.", "ppp-mute"), bo(p, "primary"));
        else {
          const gn = F("p", p.giftPlays === 0 ? "Your gift plays are all used. " : "Running low. ", "ppp-mute");
          gn.append("To keep going, send STX to your listening address (shown below) from any Stacks wallet or an exchange. "), gn.append(Vn("Xverse", "https://www.xverse.app/download"), " and ", Vn("Leather", "https://leather.io/install-extension"), " are free and make it one tap."), ct.splice(1, 0, gn);
        }
    }
    if (p.gift && !p.linked && ["fund", "ready", "over"].includes(p.step) && p.returnPlan.state === "ready") {
      const xe = p.returnPlan, Re = F("div", "", "ppp-pick");
      Re.append(F("p", xe.steps.length > 1 ? "This goes back in parts, each to whoever it came from:" : "This goes back to whoever it came from:", "ppp-cyan"));
      const Et = F("ul", "", "ppp-gift-list");
      xe.steps.forEach((gn, wc) => {
        const Cs = gn.kind === "gift" ? "the unused gift" : gn.kind === "deposit" ? "what was added to it" : "the rest", Pr = F("li");
        Pr.append(F("span", `${wc + 1}. ${io(BigInt(gn.send))} STX · ${Cs}`, "t"), F("span", gn.to ? ` → ${kt(gn.to)}` : " → choose an address below", gn.to ? "ppp-mute" : "ppp-warn")), Et.append(Pr);
      }), Re.append(Et), xe.kept && Re.append(F("p", "A very small part is not worth its network fee, so it stays in the wallet or travels with the last part.", "ppp-mute")), xe.steps.some((gn) => !gn.to) && Re.append(wo(p)), Re.append(vt(xe.steps.length > 1 ? `Confirm part 1 of ${xe.steps.length}` : "Confirm and return", () => void l.returnFunds("all"), "primary")), ct.push(Re);
    }
    const $s = z2(p), is = U ? $s : null, ba = ft(p, !!is), W2 = ba === "gift" || ba === "arriving" || ba === "new", $d = is ? null : L.lines(a), Id = $d && !L.claiming() ? $d : [...$d ?? [], ...H.banner(a, { bare: !!is || ba === "gift" || ba === "arriving" })], cl = ts && (H.pendingCode() || ["intro", "locked", "unsupported"].includes(p.step)) ? xi(ts, H.pendingCode()) : [];
    is || (ct.unshift(...Id), ct.push(...j2(p)), ct.unshift(...cl)), p.solo && p.creditedTo && p.listening && !["intro", "off", "elsewhere", "loading"].includes(p.step) && ct.unshift(F("p", `This is ${kt(p.creditedTo)}'s listening wallet. Plays and likes count for ${kt(p.creditedTo)}. Connect its Stacks wallet (the button at the bottom of this page) to see its likes here too.`, "ppp-ok")), s(".ppp-key").replaceChildren(...ct);
    const Ld = document.querySelector(".ppp-switch");
    if (Ld) {
      const xe = ee.latest(), Re = p.slot > 0, Et = ["fund", "ready", "over"].includes(p.step) && (Re || !!xe);
      if (Ld.hidden = !Et, Et) {
        const gn = (Pr, ul, dl, _d) => {
          const ka = vt("", _d, "ppp-tab");
          return ka.setAttribute("aria-pressed", String(dl)), ka.append(F("span", Pr, "tt"), F("span", ul === void 0 ? "…" : `${eo(ul).toLocaleString()} plays`, "ts")), ka.disabled = !!p.busy, ka;
        }, wc = Re ? ((G0 = (X0 = p.gift) == null ? void 0 : X0.player) == null ? void 0 : G0.title) ?? "Album" : xe.title, Cs = vt("View all albums" + (ee.count() > 1 ? ` (${ee.count()})` : ""), () => {
          if (al()) {
            window.dispatchEvent(new CustomEvent("xtrata:radio-browse", { detail: { tab: "albums" } }));
            return;
          }
          const Pr = document.querySelector(".ppp-shelf");
          Pr && (Pr.hidden = !1, Pr.open = !Pr.open, Cs.setAttribute("aria-expanded", String(Pr.open)), Pr.open && requestAnimationFrame(() => Pr.scrollIntoView({ block: "nearest", behavior: "smooth" })));
        }, "ppp-all-albums");
        Cs.setAttribute("aria-expanded", String(!!((Y0 = document.querySelector(".ppp-shelf")) != null && Y0.open))), Ld.replaceChildren(
          gn("🎧 Your player", Re ? (q0 = p.likeFunds) == null ? void 0 : q0.balance : p.balance, !Re, () => {
            Re && l.openAlbum(0);
          }),
          gn("💿 " + wc, Re ? p.balance : void 0, Re, () => {
            !Re && xe && l.openAlbum(xe.slot);
          }),
          Cs
        );
      }
    }
    const Is = ee.render(p), Sa = document.querySelector(".ppp-shelf"), xa = al() ? document.getElementById("shelfBox") : null;
    if (xa)
      ee.count() > 6 ? xa.dataset.many = "1" : delete xa.dataset.many, Is ? xa.firstChild !== Is && xa.replaceChildren(Is) : xa.replaceChildren(), Sa && (Sa.hidden = !0), O(!!Is);
    else if (Sa) {
      Sa.hidden = !Is;
      const xe = Sa.querySelector("summary");
      xe && (xe.textContent = ee.count() > 0 ? `♪ Your albums (${ee.count()})` : "♪ Your albums");
      const Re = Sa.querySelector(".ppp-shelf-body");
      Is && Re && !Re.contains(Is) && Re.replaceChildren(Is);
    }
    const mc = H.renderFold(a);
    if (s(".ppp-gifts").hidden = !mc, mc && !s(".ppp-gift-body").contains(mc) && s(".ppp-gift-body").replaceChildren(mc), mc && Si) {
      Si = !1;
      const xe = s(".ppp-gifts");
      xe.open = !0, requestAnimationFrame(() => xe.scrollIntoView({ block: "center", behavior: "smooth" }));
    }
    const Ls = document.querySelector("#ppp .ppp-featured"), ll = al() ? document.getElementById("rackBox") : null, $i = p.step === "ready" ? Ie.render() : null;
    ll ? ($i ? ll.firstChild !== $i && ll.replaceChildren($i) : ll.replaceChildren(), Ls && (Ls.hidden = !0, Ls.firstChild && Ls.replaceChildren())) : Ls && (Ls.hidden = !$i, $i && Ls.firstChild !== $i && Ls.replaceChildren($i));
    const Cd = document.querySelector("#ppp .ppp-release-in-slot");
    if (Cd) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) ? [] : Le.banner();
      Cd.hidden = !xe.length, Cd.replaceChildren(...xe);
    }
    const va = document.querySelector("#ppp .ppp-release");
    if (va) {
      const xe = ["off", "elsewhere", "unsupported"].includes(p.step) || ne ? null : Le.fold();
      if (va.hidden = !xe, xe) {
        const Re = document.activeElement instanceof HTMLElement && va.contains(document.activeElement) ? document.activeElement : null, Et = ((K0 = va.querySelector(".ppp-release-songs")) == null ? void 0 : K0.scrollTop) ?? 0;
        (W0 = va.querySelector(".ppp-release-body")) == null || W0.replaceChildren(...xe);
        const gn = va.querySelector(".ppp-release-songs");
        gn && Et && (gn.scrollTop = Et), Re && Re.isConnected && document.activeElement !== Re && Re.focus({ preventScroll: !0 });
      }
    }
    q2(p);
    const Td = document.querySelector("#ppp .ppp-yours");
    if (Td) {
      const xe = p.solo && !!p.listening && p.slot === 0 && ["fund", "ready"].includes(p.step);
      Td.hidden = !xe;
      const Re = Td.querySelector(".ppp-yours-body");
      if (xe && Re && Re.getAttribute("data-for") !== p.listening) {
        Re.setAttribute("data-for", p.listening);
        const Et = (_d, ...ka) => {
          const J0 = F("details", "", "ppp-yours-item");
          return J0.append(F("summary", _d), ...ka), J0;
        }, gn = F("p", "Your player is a real account on Stacks, the network built on Bitcoin that Xtrata runs on. Right now it is known by a long code. A ");
        gn.append(F("b", ".btc name"), " (for example yourname.btc) is a name you own on that network. Give your player one and your plays, likes and station show under that name everywhere on Xtrata.");
        const wc = F("p", "Names are registered at BNS One. You need a little STX and a Stacks wallet to buy one; then send the name to your player using the code below.", "ppp-mute"), Cs = F("p");
        Cs.append(Vn("Find a name at BNS One →", "https://bns.one"));
        const Pr = F("p", "Already have a Stacks wallet with a name (Xverse or Leather)? Connect it (the button at the bottom of this page) and link this player to it. The player stays on this device and keeps its plays; everything it does is then credited to your name, like a second device on one account."), ul = F("p", "Know someone who loves music? When there is a giveaway on, send them the page and they can claim a free player of their own."), dl = F("p");
        dl.append(Vn("See the giveaway →", "https://xtrata.xyz/giveaway")), Re.replaceChildren(
          Et("Give your player a name", gn, wc, F("p", p.listening, "ppp-addr-full"), qr("copy-yours-address", "Copy your player’s code", () => l.snapshot().listening || "", "tiny", () => Lt(l.snapshot())), Cs),
          Et("Link it to a wallet you already have", Pr),
          Et("Bring a friend in", ul, dl)
        );
      }
    }
    s(".ppp-body").replaceChildren(...on), s(".ppp-actions").replaceChildren(...ln), s(".ppp-actions2").replaceChildren(...Wn);
    const Nd = p.busy || p.message || "", T0 = s(".ppp-msg"), Bd = Nd && ct.some((xe) => (xe.textContent ?? "").startsWith(Nd.replace(/[.✓\s]+$/, ""))) ? "" : Nd, N0 = !Bd && !p.error ? p.notice : K && !Bd ? p.error : "";
    T0.textContent = Bd || N0, T0.classList.toggle("is-warn", !!N0), s(".ppp-err").textContent = K ? "" : p.error;
    const J2 = p.entries.filter((xe) => xe.kind === "play");
    s(".ppp-recent").hidden = !p.entries.length, s(".ppp-recent-list").replaceChildren(...J2.slice(0, 5).map((xe) => {
      const Re = F("li"), Et = xe.status === "confirmed" ? "ok" : xe.status === "failed" ? "bad" : "warn";
      return Re.append(F("span", "", "d " + Et), F("span", ns(xe), "t"), F("span", Yn(xe.created), "ppp-mute")), xe.txid && Re.append(Vn("tx", _r(xe.txid))), Re;
    })), Y2(p), s(".ppp-wallets").hidden = !(no.childElementCount || Wn.length), $n(p), qn(p), bt(p), s(".ppp-more").hidden = !on.length;
    const B0 = s(".ppp-history");
    B0.hidden = !p.entries.length, p.entries.length && po(), B0.replaceChildren(F("summary", `All activity (${p.entries.length})`), ...p.entries.slice(0, 20).map((xe) => {
      const Re = F("div", "", "ppp-row"), Et = xe.kind === "play" ? [F("span", ns(xe), "ppp-song"), F("span", ` · ${io(BigInt(xe.amount))} STX to ${kt(xe.recipient)}`, "ppp-mute")] : xe.kind === "like" ? [F("span", `${xe.liked ? "♥ Liked" : "Unliked"} ${ns(xe)}`, "ppp-song"), F("span", ` · for ${p.linked ? kt(p.linked) : "this listening wallet"}`, "ppp-mute")] : [F("span", `Returned ${io(BigInt(xe.amount))} STX`, "ppp-song"), F("span", ` to ${kt(xe.recipient)}`, "ppp-mute")];
      return Re.append(
        F("span", gc[xe.status] || xe.status, "ppp-status " + (vs[xe.status] || "")),
        ...Et,
        F("span", ` · ${new Date(xe.created).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} `, "ppp-mute")
      ), xe.txid && Re.append(Vn("tx ↗", _r(xe.txid))), Re;
    })), ge == null || ge.render(is ? Ad(p, is, [...cl, ...Id]) : null), _(p, !!is, W2 ? [...cl, ...Id] : cl, ba), G2(p, !!is || !!(qe != null && qe.showing())), K2(p, is), Z.isOpen() && Z.refresh(), x0();
    const _0 = ($s == null ? void 0 : $s.mode) === "open" ? null : se(p);
    q == null || q.render(($s == null ? void 0 : $s.mode) === "open" ? Ad(p, $s, []) : _0 ? { ...Ad(p, { mode: "open", player: _0 }, []), plays: p.balance === void 0 ? null : p.playsLeft } : null);
  }
  function al() {
    const a = document.documentElement;
    return a.hasAttribute("data-skin") && !a.hasAttribute("data-view") && !!document.getElementById("shelfBox");
  }
  function z2(a) {
    var p;
    if (["off", "elsewhere", "not-invited"].includes(a.step)) return null;
    if (a.slot > 0 && ((p = a.gift) != null && p.player) && ["fund", "ready", "over", "link", "loading"].includes(a.step))
      return a.root && le({ root: a.root, slot: a.slot, player: a.gift.player }), { mode: "open", player: a.gift.player };
    const f = H.incomingAlbum();
    if (f) return { mode: "arrive", player: f.player, from: f.from, offered: f.plays };
    const m = fe();
    return m && (a.step === "locked" || ke && a.step === "loading") ? { mode: "locked", player: m.player } : null;
  }
  const V2 = (a, f, m, p, K) => `/awards/${a.id}#${new URLSearchParams({ n: String(f), a: m, ...K ? { b: K } : {}, p: String(p), s: yw(fm, f, m) })}`;
  function X2(a) {
    const f = a.award;
    return !f || !["ready", "fund", "over", "link"].includes(a.step) ? null : f.claimTx ? Be ? "making" : null : f.state === "claimed" ? Be && f.inscription !== void 0 ? "yours" : null : f.state !== "ready" || Ze || a.step === "link" && _e !== "have" ? null : _e === "making" || _e === "yours" ? "ready" : _e;
  }
  function G2(a, f) {
    if (!M) return;
    const m = a.award, p = m != null && m.cls && Vl(m.cls) ? Fi(m.cls) : null, K = a.slot === 0 ? a.listening : a.root, we = f || !m || !p || !K || m.number === void 0 ? null : X2(a);
    if (!we || !m || !p || !K) {
      M.render(null, f);
      return;
    }
    we === "have" && a.linked && !Yt && (Yt = !0, l.awardRefresh());
    const Oe = typeof m.name == "string" && m.name ? m.name : null, Ue = [];
    a.error && Ue.push(F("p", a.error, "ppp-warn"));
    const pt = (tn) => {
      _e = tn, tn === "name" && (Be = !0), Lt(l.snapshot());
    };
    M.render({
      screen: we,
      tier: p,
      number: m.number,
      need: m.need ?? 0,
      player: K,
      name: m.name,
      inscription: m.inscription,
      art: we === "yours" && m.inscription !== void 0 ? `/i/${m.inscription}` : V2(p, m.number, K, m.need ?? 0, Oe),
      claimLink: m.claimTx ? _r(m.claimTx) : void 0,
      status: Ue,
      asking: !!a.busy || a.armed,
      busy: !!a.busy,
      main: a.main ? kt(a.main) : null,
      canLink: a.step === "link",
      linked: !!a.linked,
      copyAddress: () => qr("award-player-address", "Copy your player’s address", () => K, "tiny", () => Lt(l.snapshot())),
      go: pt,
      claim: (tn) => {
        Be = !0, l.claimAward(tn);
      },
      refresh: () => void l.awardRefresh(),
      connect: () => {
        var tn;
        return (tn = document.getElementById("radio-wallet-connect")) == null ? void 0 : tn.click();
      },
      link: () => void l.link(),
      later: () => {
        Ze = !0;
        try {
          localStorage.setItem(ce, String(Date.now()));
        } catch {
        }
        Lt(l.snapshot());
      },
      done: () => {
        Be = !1, _e = "ready", Lt(l.snapshot());
      }
    }, f);
  }
  function Y2(a) {
    const f = document.querySelector("#ppp .ppp-paid");
    if (!f) return;
    const m = document.documentElement, p = a.entries.filter((Ue) => Ue.kind === "play" && !["failed", "cancelled"].includes(Ue.status)), K = m.hasAttribute("data-skin") && !m.hasAttribute("data-view") && p.length > 0;
    if (Mr = K, f.hidden = !K, !K) {
      f.replaceChildren();
      return;
    }
    po();
    const we = F("ol");
    for (const Ue of p.slice(0, bs ? ya : bi)) {
      const { title: pt, artist: tn } = pr(Ue.song, Ue), Tt = pt || `Song #${Ue.song}`, At = F("li", "", "ppp-paid__row"), Nt = F("span", "", "ppp-paid__art"), nt = Ao(String(Ue.song));
      if (nt) {
        const St = document.createElement("img");
        St.src = nt, St.alt = "", St.decoding = "async", Nt.append(St);
      } else
        Nt.textContent = "♪", Nt.setAttribute("aria-hidden", "true");
      const Wt = F("span", "", "ppp-paid__t");
      if (Wt.append(F("b", Tt), F("span", [tn, Mo(Ue.created)].filter(Boolean).join(" · "))), At.append(Nt, Wt), Ue.status === "confirmed" && Ue.txid) {
        const St = Vn("Receipt", _r(Ue.txid));
        St.className = "ppp-paid__r", St.setAttribute("aria-label", `Receipt for ${Tt}`), At.append(St);
      } else At.append(F("span", Ue.status === "unknown" ? "Checking…" : "Paying…", "ppp-paid__r ppp-mute"));
      we.append(At);
    }
    const Oe = [F("h4", "Who you have paid"), we];
    if (p.length > bi) {
      const Ue = vt(bs ? "Show fewer" : `Show more (${Math.min(p.length, ya) - bi})`, () => {
        bs = !bs, Lt(l.snapshot());
      }, "ppp-paid__more");
      Oe.push(Ue);
    }
    Oe.push(F("p", "Every play pays the artist, and anyone can check it.", "ppp-paid__note")), f.replaceChildren(...Oe);
  }
  let m0 = !1;
  function q2(a) {
    var Nt;
    const f = document.querySelector("#ppp .ppp-award");
    if (!f) return;
    const m = a.award, p = a.slot === 0 ? a.listening : a.root, K = m != null && m.cls && Vl(m.cls) ? Fi(m.cls) : null, we = !!m && !!K && !!p && ["ready", "fund", "over"].includes(a.step) && !(m.state === "unavailable" && m.number === void 0);
    if (f.hidden = !we, !we || !m || !K || !p) {
      f.replaceChildren();
      return;
    }
    const Oe = JSON.stringify([m, p, !!a.busy]);
    if (f.getAttribute("data-sig") === Oe) return;
    f.setAttribute("data-sig", Oe);
    const Ue = (nt) => {
      const Wt = F("p", "", "ppp-award__h");
      return Wt.append(F("b", `${K.mark} Music Hero award`), F("span", nt)), Wt;
    }, pt = `No. ${String(m.number ?? 0).padStart(4, "0")}`, tn = (nt) => {
      const Wt = F("div", "", "ppp-award__art"), St = document.createElement("iframe");
      return St.src = nt, St.title = `${K.name} record`, St.setAttribute("sandbox", "allow-scripts"), St.setAttribute("loading", "lazy"), Wt.append(St), Wt;
    }, Tt = [];
    let At = null;
    if (m.state === "claimed") {
      At = F("details", "", "ppp-award__fold"), At.open = m0, At.ontoggle = () => {
        m0 = At.open;
      };
      const nt = F("summary");
      if (nt.append(Ue(`${K.name} record · ${pt}`)), At.append(nt), m.inscription !== void 0 && Tt.push(tn(`/i/${m.inscription}`)), Tt.push(F("p", m.holds === !1 ? "You sent this record to another wallet, so your player has gone back to plain. Whoever holds it keeps a record that still names you." : m.holds === null || m.holds === void 0 ? `Yours: Xtrata inscription #${m.inscription}.` : `Yours for good: Xtrata inscription #${m.inscription}. It gives your player its ${K.name} colours.`, m.holds === !1 ? "ppp-mute" : "ppp-ok")), m.inscription !== void 0) {
        const Wt = F("p");
        Wt.append(Vn("Open it full screen ↗", `/i/${m.inscription}`)), Tt.push(Wt);
      }
      if (m.sendTx) {
        const Wt = F("p", "Your record is on its way to its new address. About a minute. ", "ppp-cyan");
        Wt.append(Vn("View", _r(m.sendTx))), Tt.push(Wt);
      } else if (m.holds === !0 && m.inscription !== void 0) {
        const Wt = F("details", "", "ppp-award__send"), St = document.createElement("input");
        St.type = "text", St.placeholder = "SP… address to send it to", St.autocomplete = "off", St.spellcheck = !1, St.setAttribute("aria-label", "Address to send your record to");
        const _n = vt("Send your record…", () => void l.sendAward(St.value), "");
        _n.disabled = !!a.busy, Wt.append(
          F("summary", "Send this record to someone"),
          F("p", "It is yours to give or sell. Whoever holds it keeps a record that still names you, and your player goes back to plain without it. This cannot be undone.", "ppp-mute"),
          St,
          _n
        ), Tt.push(Wt);
      }
    } else if (m.claimTx) {
      Tt.push(Ue(`${K.name} record · ${pt}`));
      const nt = F("p", "Your record is being made: written to Xtrata with your plaque on it. About a minute. ", "ppp-cyan");
      nt.append(Vn("View", _r(m.claimTx))), Tt.push(nt);
    } else if (m.state === "ready") {
      Tt.push(Ue(`${K.name} record · ${pt}`));
      const nt = typeof m.name == "string" && m.name ? m.name : null, Wt = new URLSearchParams({ n: String(m.number), a: p, ...nt ? { b: nt } : {}, p: String(m.need), s: yw(fm, m.number, p) });
      Tt.push(tn(`/awards/${K.id}#${Wt}`)), Tt.push(F("p", `Your ${K.name} record is ready. You have paid artists for ${(Nt = m.need) == null ? void 0 : Nt.toLocaleString()} plays: that makes you an Xtrata Music Hero.`));
      const St = F("div", "", "ppp-award__row");
      nt ? (Tt.push(F("p", `Its plaque will carry ${nt} beside your player’s address. What is on it cannot be changed afterwards.`, "ppp-mute")), St.append(vt("Claim your record", () => {
        Be = !0, l.claimAward("auto");
      }, "primary"), vt("Use your address only", () => {
        Be = !0, l.claimAward("none");
      }, "quiet"))) : m.name === null ? (Tt.push(F("p", "Its plaque will carry your player’s address. Want a .btc name on it? Link a wallet that has one (see “Make it yours” below), then check again. What is on it cannot be changed afterwards.", "ppp-mute")), St.append(vt("Claim your record", () => {
        Be = !0, l.claimAward("none");
      }, "primary"), vt("Check for a name again", () => void l.awardRefresh(), "quiet"))) : (Tt.push(F("p", "Could not check for a .btc name just now. Check again, or claim with your player’s address alone.", "ppp-warn")), St.append(vt("Check for a name again", () => void l.awardRefresh(), "primary"), vt("Claim with your address only", () => void l.claimAward("none"), "quiet"))), St.querySelectorAll("button").forEach((_n) => {
        _n.disabled = !!a.busy;
      }), Tt.push(St, F("p", "Free to claim: your player pays only a tiny network fee.", "ppp-mute"));
    } else if (m.state === "earning" && m.have !== void 0 && m.need) {
      Tt.push(Ue(`${m.have.toLocaleString()} of ${m.need.toLocaleString()} paid plays`));
      const nt = F("div", "", "ppp-award__bar"), Wt = document.createElement("i");
      Wt.style.width = `${Math.min(100, Math.round(m.have / m.need * 100))}%`, nt.append(Wt);
      const St = m.need - m.have;
      Tt.push(nt, F("p", `${St.toLocaleString()} more ${St === 1 ? "play" : "plays"} and your ${K.name} record is yours to claim.`, "ppp-mute"));
    } else
      Tt.push(Ue(`${K.name} record · ${pt}`)), Tt.push(F("p", m.state === "paused" ? "Claiming is paused for a moment. Your record is safe: try again later." : m.state === "class-full" || m.state === "not-open" ? "Claiming is not open for this record right now." : "Can’t check your award right now. Your plays still count: this updates by itself.", "ppp-mute"));
    At ? (At.append(...Tt), f.replaceChildren(At)) : f.replaceChildren(...Tt);
  }
  function K2(a, f) {
    var Ue;
    const m = document.querySelector(".ppp-skin");
    if (!m) return;
    if (!f && (M != null && M.showing()) && ((Ue = a.award) != null && Ue.cls) && Vl(a.award.cls) && (a.busy || a.armed)) {
      const pt = Fi(a.award.cls), tn = F("span", "", "ppp-skin__t");
      tn.append(F("b", `${pt.name} record · No. ${String(a.award.number ?? 0).padStart(4, "0")}`), F("span", "Xtrata Music Hero")), m.hidden = !1, m.replaceChildren(F("span", pt.mark, "ppp-skin__art ppp-skin__art--none"), tn);
      return;
    }
    const p = !!f && (!!a.busy || a.armed);
    if (m.hidden = !p, !p || !f) {
      m.replaceChildren();
      return;
    }
    const K = _a(f.player.cover), we = K ? F("img", "", "ppp-skin__art") : F("span", "♪", "ppp-skin__art ppp-skin__art--none");
    K && (we.src = K, we.alt = "");
    const Oe = F("span", "", "ppp-skin__t");
    Oe.append(F("b", f.player.title), F("span", f.mode === "arrive" && f.from ? `A gift from ${f.from}` : f.player.subtitle || "Your album")), m.replaceChildren(we, Oe);
  }
  function Ad(a, f, m) {
    var pt, tn, Tt, At, Nt;
    const p = !!a.busy || a.armed, K = [...m];
    a.depositPending && a.arrival && K.push(vd(a.arrival)), a.error ? K.push(F("p", a.error, a.error === ju ? "ppp-warn" : "ppp-bad")) : a.message && !p ? K.push(F("p", a.message, "ppp-cyan")) : a.notice && K.push(F("p", a.notice, "ppp-warn")), f.mode === "open" && Rt && ((pt = a.likeFunds) != null && pt.album) && a.likeFunds.low && !a.likeFunds.pending && K.push(F("p", "Likes are paused: Your player needs a few plays to sign them.", "ppp-warn"));
    let we = "Kept on this device with Face ID or your passkey. No app or account needed.", Oe = null, Ue = null;
    if (f.mode === "locked")
      Oe = { label: "Continue listening", run: () => {
        ke = fe(), l.unlock();
      } }, Ue = { label: "Use a different passkey", run: () => {
        ke = null, l.unlock(!0);
      } };
    else if (f.mode === "arrive")
      if (a.step === "intro" && nu(dt) && dt.album === f.player.id) {
        const nt = window.XtrataRadio, Wt = Ur(f.player)[0], St = dt.phase === "playing";
        Oe = { label: St && !!((Tt = (tn = nt == null ? void 0 : nt.getState) == null ? void 0 : tn.call(nt)) != null && Tt.playing) ? "Pause" : St ? "Carry on" : "Play the first song", run: () => {
          var it, Jt;
          St ? (it = nt == null ? void 0 : nt.playPause) == null || it.call(nt) : Wt && ((Jt = nt == null ? void 0 : nt.playToken) == null || Jt.call(nt, Wt.id));
        } }, Ue = { label: "Make your player and hear it all", run: () => void l.create() }, we = "The first song is free. Nothing to set up yet.";
      } else if (a.step === "intro") {
        const nt = dt.phase === "done" && dt.album === f.player.id;
        nt && !K.length && K.push(F("p", "That was the first song. Make your player to hear the rest: one tap with Face ID or your fingerprint.", "ppp-cyan")), Oe = { label: nt ? "Keep listening" : "Open album", run: () => void l.create() }, Ue = { label: "Used Xtrata Music here before?", run: () => void l.unlock(!0) };
      } else a.step === "locked" ? (Oe = { label: "Open album", run: () => void l.unlock() }, Ue = { label: "Use a different passkey", run: () => void l.unlock(!0) }) : a.step === "unsupported" ? K.push(F("p", "This browser cannot keep albums. Open the link in Safari or Chrome.", "ppp-warn")) : K.length || K.push(F("p", "Opening your album…", "ppp-cyan"));
    return {
      mode: f.mode,
      player: f.player,
      from: f.from,
      offered: f.offered,
      // A newcomer opening a gifted album: where they are, as three lights. Not for someone who already has a player.
      step: f.mode === "arrive" && a.step === "intro" ? 1 : void 0,
      plays: f.mode === "open" ? a.balance === void 0 ? null : a.giftPlays : void 0,
      playsComing: a.depositPending,
      status: K,
      primary: Oe,
      secondary: Ue,
      hint: Oe ? we : void 0,
      asking: p,
      busy: !!a.busy,
      myPlays: As(a),
      topUps: fu,
      canMake: !!((Nt = (At = a.gate) == null ? void 0 : At.gifts) != null && Nt.admin)
    };
  }
  const So = document.getElementById("findBox"), w0 = document.getElementById("findBody"), Es = So && w0 ? v_(w0, {
    load: () => fetch("/radio/counts?range=all&chainLikes=0", { cache: "no-store", signal: AbortSignal.timeout(2e4) }).then((a) => a.ok ? a.json() : Promise.reject(new Error("catalogue unavailable"))).then((a) => m_(a == null ? void 0 : a.tracks, (f, m) => ({ title: Mm(f, jr(m.title) ? "" : m.title), artist: Bm(f, m.artist || "") }))),
    play: (a) => {
      var f, m;
      (m = (f = window.XtrataRadio) == null ? void 0 : f.playToken) == null || m.call(f, a);
    },
    // Latest releases: the radio's "Newest first" (src/home/radio.js playLatest), or just the song on an older radio.
    playLatest: (a) => {
      var m;
      const f = window.XtrataRadio;
      f != null && f.playLatest ? f.playLatest(a) : a != null && ((m = f == null ? void 0 : f.playToken) == null || m.call(f, a));
    },
    current: () => {
      var f, m, p, K;
      const a = Number((K = (p = (m = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : m.call(f)) == null ? void 0 : p.nowPlaying) == null ? void 0 : K.tokenId);
      return Number.isSafeInteger(a) ? a : null;
    },
    locked: () => {
      var a;
      return !!((a = l.snapshot().albumLock) != null && a.locked);
    },
    explicit: (a) => {
      var f, m;
      return !!((m = (f = window.XtrataRadio) == null ? void 0 : f.isExplicit) != null && m.call(f, a));
    },
    liked: (a) => S0().has(a),
    grid: document.documentElement.hasAttribute("data-skin"),
    // the new look lists artist names three across
    // ...and draws them in their own section of Browse, under the listener's albums
    artistsMount: document.documentElement.hasAttribute("data-skin") && document.getElementById("artistBox") || void 0,
    leaveAlbum: () => $(0)
  }) : null;
  So == null || So.addEventListener("toggle", () => {
    So.open && (Es == null || Es.load());
  }), So != null && So.open && (Es == null || Es.load());
  let b0 = "";
  const S0 = () => {
    var f, m, p;
    const a = (p = (m = (f = window.XtrataRadio) == null ? void 0 : f.getState) == null ? void 0 : m.call(f)) == null ? void 0 : p.likes;
    return new Set(Array.isArray(a) ? a.map((K) => Number(K == null ? void 0 : K.tokenId)).filter(Number.isSafeInteger) : []);
  }, x0 = () => {
    var f, m, p, K, we;
    if (!Es || !(So != null && So.open)) return;
    const a = `${!!((f = l.snapshot().albumLock) != null && f.locked)}|${((we = (K = (p = (m = window.XtrataRadio) == null ? void 0 : m.getState) == null ? void 0 : p.call(m)) == null ? void 0 : K.nowPlaying) == null ? void 0 : we.tokenId) ?? ""}|${[...S0()].sort((Oe, Ue) => Oe - Ue).join(",")}`;
    a !== b0 && (b0 = a, Es.refresh());
  }, Ed = /* @__PURE__ */ new Map();
  let v0 = !1, k0 = "";
  const A0 = () => {
    const a = window.XtrataRadio;
    return a != null && a.subscribe ? (a.subscribe((f) => {
      const m = f == null ? void 0 : f.nowPlaying;
      m && Number.isSafeInteger(Number(m.tokenId)) && Ed.set(Number(m.tokenId), { title: m.title || void 0, artist: m.artist || void 0 });
      const p = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
      if (p !== k0 && (k0 = p, Ie.render(), Ct()), x0(), X) {
        const K = `${(m == null ? void 0 : m.tokenId) ?? ""}|${!!(f != null && f.playing)}`;
        K !== be && (be = K, Lt(l.snapshot()));
      }
      if (nu(dt)) {
        const K = !!(f != null && f.playing);
        hn({ kind: "now", track: m && m.tokenId != null ? String(m.tokenId) : null, playing: K, at: Date.now() }), K !== v0 && (v0 = K, Lt(l.snapshot()));
      }
    }), !0) : !1;
  };
  if (!A0()) {
    const a = setInterval(() => {
      A0() && clearInterval(a);
    }, 500);
    setTimeout(() => clearInterval(a), 6e4);
  }
  window.addEventListener("xtrata:radio-listened", (a) => {
    const f = a.detail;
    if (nu(dt) && hn({ kind: "listened", at: Date.now() }), f && Number.isSafeInteger(f.song) && typeof f.id == "string" && /^[0-9a-f]{32}$/.test(f.id)) {
      po();
      const m = pr(f.song, Ed.get(f.song));
      l.onListened({ song: f.song, id: f.id, title: m.title || void 0, artist: m.artist || void 0 });
    }
  }), window.addEventListener("xtrata:wallet-changed", () => void l.refresh()), document.addEventListener("visibilitychange", () => {
    document.hidden || l.refresh();
  }), setInterval(() => {
    !document.hidden && (t || l.snapshot().step !== "off") && l.refresh();
  }, 15e3), l.refresh();
}
const M_ = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0ibTcgNyAxMCAxME0xNyA3IDcgMTciIHN0cm9rZT0iIzI0MjYyOSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPg==", P_ = () => {
  const e = !!window.chrome, t = window.navigator, n = t.vendor, r = typeof window.opr < "u", s = t.userAgent.includes("Edge"), o = /CriOS/.exec(t.userAgent), i = t.userAgent.includes("Mobile");
  return o ? !1 : e !== null && typeof e < "u" && n === "Google Inc." && r === !1 && s === !1 && i === !1;
}, H_ = () => P_() ? "Chrome" : window.navigator.userAgent.includes("Firefox") ? "Firefox" : null, O_ = () => window.navigator.userAgent.includes("Mobile") ? window.navigator.userAgent.includes("iPhone") ? "IOS" : "Android" : null, U_ = '*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;border:0 solid #e5e7eb;box-sizing:border-box}::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scroll-snap-strictness:proximity;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;}/*! tailwindcss v3.4.14 | MIT License | https://tailwindcss.com*/:after,:before{--tw-content:""}:host,html{-webkit-text-size-adjust:100%;font-feature-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-variation-settings:normal;line-height:1.5;-moz-tab-size:4;tab-size:4}body{line-height:inherit;margin:0}hr{border-top-width:1px;color:inherit;height:0}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-feature-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em;font-variation-settings:normal}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{border-collapse:collapse;border-color:inherit;text-indent:0}button,input,optgroup,select,textarea{font-feature-settings:inherit;color:inherit;font-family:inherit;font-size:100%;font-variation-settings:inherit;font-weight:inherit;letter-spacing:inherit;line-height:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,fieldset,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{color:#9ca3af;opacity:1}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{height:auto;max-width:100%}[hidden]:where(:not([hidden=until-found])){display:none}:host{all:initial}.modal-container{color:#74777d;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol}.modal-body{-ms-overflow-style:none;scrollbar-width:none}.modal-body::-webkit-scrollbar{display:none}.sr-only{clip:rect(0,0,0,0);border-width:0;height:1px;margin:-1px;overflow:hidden;padding:0;position:absolute;white-space:nowrap;width:1px}.static{position:static}.fixed{position:fixed}.inset-0{inset:0}.z-\\[8999\\]{z-index:8999}.z-\\[9000\\]{z-index:9000}.mx-auto{margin-left:auto;margin-right:auto}.mb-4{margin-bottom:1rem}.mb-5{margin-bottom:1.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.box-border{box-sizing:border-box}.flex{display:flex}.aspect-square{aspect-ratio:1/1}.h-full{height:100%}.max-h-\\[calc\\(100\\%-24px\\)\\]{max-height:calc(100% - 24px)}.w-full{width:100%}.max-w-full{max-width:100%}.flex-1{flex:1 1 0%}.basis-9{flex-basis:2.25rem}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.flex-col{flex-direction:column}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-between{justify-content:space-between}.gap-3{gap:.75rem}.space-x-\\[5px\\]>:not([hidden])~:not([hidden]){--tw-space-x-reverse:0;margin-left:calc(5px*(1 - var(--tw-space-x-reverse)));margin-right:calc(5px*var(--tw-space-x-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(.75rem*var(--tw-space-y-reverse));margin-top:calc(.75rem*(1 - var(--tw-space-y-reverse)))}.space-y-\\[10px\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse:0;margin-bottom:calc(10px*var(--tw-space-y-reverse));margin-top:calc(10px*(1 - var(--tw-space-y-reverse)))}.overflow-hidden{overflow:hidden}.overflow-y-scroll{overflow-y:scroll}.rounded-2xl{border-radius:1rem}.rounded-\\[10px\\]{border-radius:10px}.rounded-full{border-radius:9999px}.rounded-xl{border-radius:.75rem}.rounded-b-none{border-bottom-left-radius:0;border-bottom-right-radius:0}.border{border-width:1px}.border-\\[\\#333\\]{--tw-border-opacity:1;border-color:rgb(51 51 51/var(--tw-border-opacity))}.border-\\[\\#EFEFF2\\]{--tw-border-opacity:1;border-color:rgb(239 239 242/var(--tw-border-opacity))}.bg-\\[\\#00000040\\]{background-color:#00000040}.bg-\\[\\#323232\\]{--tw-bg-opacity:1;background-color:rgb(50 50 50/var(--tw-bg-opacity))}.bg-gray-200{--tw-bg-opacity:1;background-color:rgb(229 231 235/var(--tw-bg-opacity))}.bg-gray-700{--tw-bg-opacity:1;background-color:rgb(55 65 81/var(--tw-bg-opacity))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity))}.p-1{padding:.25rem}.p-6{padding:1.5rem}.p-\\[14px\\]{padding:14px}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.py-1\\.5{padding-bottom:.375rem;padding-top:.375rem}.py-2{padding-bottom:.5rem;padding-top:.5rem}.align-text-bottom{vertical-align:text-bottom}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.leading-snug{line-height:1.375}.text-\\[\\#242629\\]{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.text-\\[\\#EFEFEF\\]{--tw-text-opacity:1;color:rgb(239 239 239/var(--tw-text-opacity))}.text-gray-500{--tw-text-opacity:1;color:rgb(107 114 128/var(--tw-text-opacity))}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-\\[0_1px_2px_0_\\#0000000A\\]{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-\\[0_1px_2px_0_\\#0000000A\\]{--tw-shadow:0 1px 2px 0 #0000000a;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-\\[0_4px_5px_0_\\#00000005\\2c 0_16px_40px_0_\\#00000014\\]{--tw-shadow:0 4px 5px 0 #00000005,0 16px 40px 0 #00000014;--tw-shadow-colored:0 4px 5px 0 var(--tw-shadow-color),0 16px 40px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.outline-\\[\\#FFBD7A\\]{outline-color:#ffbd7a}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-duration:.15s;transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1)}.transition-colors{transition-duration:.15s;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1)}@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0) scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1)) rotate(var(--tw-enter-rotate,0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity,1);transform:translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0) scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1)) rotate(var(--tw-exit-rotate,0))}}.animate-in{--tw-enter-opacity:initial;--tw-enter-scale:initial;--tw-enter-rotate:initial;--tw-enter-translate-x:initial;--tw-enter-translate-y:initial;animation-duration:.15s;animation-name:enter}.fade-in{--tw-enter-opacity:0}.slide-in-from-bottom{--tw-enter-translate-y:100%}.hover\\:bg-\\[\\#0C0C0D\\]:hover{--tw-bg-opacity:1;background-color:rgb(12 12 13/var(--tw-bg-opacity))}.hover\\:bg-gray-100:hover{--tw-bg-opacity:1;background-color:rgb(243 244 246/var(--tw-bg-opacity))}.hover\\:text-\\[\\#242629\\]:hover{--tw-text-opacity:1;color:rgb(36 38 41/var(--tw-text-opacity))}.hover\\:text-white:hover{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover{--tw-shadow:0 1px 2px 0 #00000010;--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.hover\\:shadow-\\[0_1px_2px_0_\\#00000010\\]:hover,.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.hover\\:shadow-\\[0_8px_16px_0_\\#00000020\\]:hover{--tw-shadow:0 8px 16px 0 #00000020;--tw-shadow-colored:0 8px 16px 0 var(--tw-shadow-color)}.focus\\:underline:focus{text-decoration-line:underline}.focus\\:outline:focus{outline-style:solid}.focus\\:outline-\\[3px\\]:focus{outline-width:3px}.active\\:scale-95:active{--tw-scale-x:.95;--tw-scale-y:.95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@media (min-width:768px){.md\\:max-h-\\[calc\\(100\\%-48px\\)\\]{max-height:calc(100% - 48px)}.md\\:w-\\[400px\\]{width:400px}.md\\:items-center{align-items:center}.md\\:justify-center{justify-content:center}.md\\:rounded-b-2xl{border-bottom-left-radius:1rem;border-bottom-right-radius:1rem}.md\\:zoom-in-50{--tw-enter-scale:.5}.md\\:slide-in-from-bottom-0{--tw-enter-translate-y:0px}}', F2 = class {
  constructor(e) {
    k8(this, e), this.defaultProviders = void 0, this.installedProviders = void 0, this.persistSelection = void 0, this.callback = void 0, this.cancelCallback = void 0;
  }
  handleSelectProvider(e) {
    this.persistSelection && zE(e), this.callback(od(e));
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
    var r, s, o, i, c, u, d, h, l, g;
    return n === "IOS" ? (s = (r = e.iOSAppStoreUrl) !== null && r !== void 0 ? r : this.getBrowserUrl(e)) !== null && s !== void 0 ? s : e.webUrl : t === "Chrome" ? (i = (o = e.chromeWebStoreUrl) !== null && o !== void 0 ? o : this.getMobileUrl(e)) !== null && i !== void 0 ? i : e.webUrl : t === "Firefox" ? (u = (c = e.mozillaAddOnsUrl) !== null && c !== void 0 ? c : this.getMobileUrl(e)) !== null && u !== void 0 ? u : e.webUrl : n === "Android" ? (h = (d = e.googlePlayStoreUrl) !== null && d !== void 0 ? d : this.getBrowserUrl(e)) !== null && h !== void 0 ? h : e.webUrl : (g = (l = this.getBrowserUrl(e)) !== null && l !== void 0 ? l : e.webUrl) !== null && g !== void 0 ? g : this.getMobileUrl(e);
  }
  render() {
    const e = H_(), t = O_(), n = this.defaultProviders.filter(
      (o) => this.installedProviders.findIndex((i) => i.id === o.id) === -1
      // keep providers NOT already in installed list
    ), r = this.installedProviders.length > 0, s = n.length > 0;
    return _t("div", { class: "modal-container animate-in fade-in fixed inset-0 z-[8999] box-border flex h-full w-full items-end bg-[#00000040] md:items-center md:justify-center" }, _t("div", { class: "fixed inset-0 z-[8999]", onClick: () => this.handleCloseModal() }), _t("div", { class: "modal-body animate-in md:zoom-in-50 slide-in-from-bottom md:slide-in-from-bottom-0 z-[9000] box-border flex max-h-[calc(100%-24px)] w-full max-w-full cursor-default flex-col overflow-y-scroll rounded-2xl rounded-b-none bg-white p-6 text-sm leading-snug shadow-[0_4px_5px_0_#00000005,0_16px_40px_0_#00000014] md:max-h-[calc(100%-48px)] md:w-[400px] md:rounded-b-2xl" }, _t("div", { class: "flex flex-col space-y-[10px]" }, _t("div", { class: "flex items-center" }, _t("div", { class: "flex-1 text-xl font-medium text-[#242629]" }, "Connect a wallet"), _t("button", { class: "rounded-full bg-transparent p-1 transition-colors hover:bg-gray-100 active:scale-95", onClick: () => this.handleCloseModal() }, _t("span", { class: "sr-only" }, "Close popup"), _t("img", { src: M_ }))), r ? _t("p", null, "Select the wallet you want to connect to.") : _t("p", null, "You don't have any wallets in your browser that support this app. You need to install a wallet to proceed.")), !t && !e && _t("div", { class: "mx-auto mt-4 rounded-xl bg-gray-200 px-3 py-1.5 text-sm font-medium text-gray-500" }, "Unfortunately, your browser isn't supported"), r && _t("div", { class: "mt-6" }, _t("p", { class: "mb-4 text-sm font-medium" }, "Installed wallets"), _t("ul", { class: "space-y-3" }, this.installedProviders.map((o) => _t("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, _t("div", { class: "aspect-square basis-9 overflow-hidden" }, _t("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), _t("div", { class: "flex-1" }, _t("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && _t("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), _t("button", { class: "rounded-[10px] border border-[#333] bg-[#323232] px-4 py-2 text-sm font-medium text-[#EFEFEF] shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-all hover:bg-[#0C0C0D] hover:text-white hover:shadow-[0_8px_16px_0_#00000020] focus:outline focus:outline-[3px] active:scale-95", onClick: () => this.handleSelectProvider(o.id) }, "Connect"))))), s && _t("div", { class: "mt-6" }, r ? _t("p", { class: "mb-4 text-sm font-medium" }, "Other wallets") : _t("div", { class: "mb-5 flex justify-between" }, _t("p", { class: "text-sm font-medium" }, "Recommended wallets"), _t("a", { class: "flex cursor-pointer items-center space-x-[5px] text-xs transition-colors hover:text-[#242629] hover:underline focus:underline", href: "https://docs.hiro.so/what-is-a-wallet", rel: "noopener noreferrer", target: "_blank" }, _t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "14", height: "14", viewBox: "0 0 16 16", fill: "none" }, _t("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M8.006 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z" }), _t("path", { stroke: "#74777D", "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-width": "1.2", d: "M5.97 5.9a2.1 2.1 0 0 1 4.08.7c0 1.4-2.1 2.1-2.1 2.1M8.006 11.5h.01" })), _t("p", null, "What is a wallet? ", _t("span", { class: "align-text-bottom text-[9px]" }, "↗")))), _t("ul", { class: "space-y-3" }, n.map((o) => _t("li", { class: "flex items-center gap-3 rounded-[10px] border border-[#EFEFF2] p-[14px]" }, _t("div", { class: "aspect-square basis-9 overflow-hidden" }, _t("img", { src: o.icon, class: "h-full w-full rounded-[10px] bg-gray-700" })), _t("div", { class: "flex-1" }, _t("div", { class: "text-sm font-medium text-[#242629]" }, o.name), o.webUrl && _t("a", { href: o.webUrl, class: "text-sm", rel: "noopener noreferrer" }, new URL(o.webUrl).hostname)), this.getInstallUrl(o, e, t) && _t("a", { class: "rounded-[10px] border border-[#EFEFF2] px-4 py-2 text-sm font-medium shadow-[0_1px_2px_0_#0000000A] outline-[#FFBD7A] transition-colors hover:text-[#242629] hover:shadow-[0_1px_2px_0_#00000010] focus:outline focus:outline-[3px] active:scale-95", href: this.getInstallUrl(o, e, t), rel: "noopener noreferrer", target: "_blank" }, o.id === "AsignaProvider" ? "Open" : "Install", " →")))))));
  }
  static get assetsDirs() {
    return ["assets"];
  }
  get modalEl() {
    return o8(this);
  }
};
F2.style = U_;
const D_ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  connect_modal: F2
}, Symbol.toStringTag, { value: "Module" }));
